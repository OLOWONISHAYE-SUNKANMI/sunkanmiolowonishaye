export const BUDGET_OPTIONS = [
  { value: "undecided", label: "Not decided yet / Exploring scope" },
  { value: "under-1000", label: "Under $1,000 (Diagnostic / Small Sprint)" },
  { value: "1000-5000", label: "$1,000 – $5,000" },
  { value: "5000-10000", label: "$5,000 – $10,000" },
  { value: "10000-25000", label: "$10,000 – $25,000" },
  { value: "25000-plus", label: "$25,000+ (Full Platform / Retainer)" },
] as const;

export const TIMELINE_OPTIONS = [
  { value: "flexible", label: "Flexible / Exploring" },
  { value: "immediate", label: "Immediate (Within 2 weeks)" },
  { value: "30-days", label: "Within 30 days" },
  { value: "90-days", label: "Within 90 days" },
] as const;

export type BudgetBand = (typeof BUDGET_OPTIONS)[number]["value"];
export type TimelineOption = (typeof TIMELINE_OPTIONS)[number]["value"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_BUDGETS = new Set<string>(BUDGET_OPTIONS.map((b) => b.value));
const VALID_TIMELINES = new Set<string>(TIMELINE_OPTIONS.map((t) => t.value));

export function stripHeaderInjection(str: string): string {
  return str.replace(/[\r\n]+/g, " ").trim();
}

export function getBudgetLabel(value?: string): string | undefined {
  return BUDGET_OPTIONS.find((b) => b.value === value)?.label;
}

export function getTimelineLabel(value?: string): string | undefined {
  return TIMELINE_OPTIONS.find((t) => t.value === value)?.label;
}

export interface ValidatedInquiry {
  requestId: string;
  name: string;
  email: string;
  company?: string;
  subject: string;
  budget?: BudgetBand;
  timeline?: TimelineOption;
  projectSlug?: string;
  source?: string;
  message: string;
  consentMarketing: boolean;
}

export function validateInquiryPayload(raw: Record<string, unknown>):
  | { ok: true; data: ValidatedInquiry; isHoneypot?: boolean }
  | { ok: false; error: string; fieldErrors: Record<string, string> } {
  const honeypot = typeof raw.website === "string" ? raw.website.trim() : "";
  if (honeypot) {
    return {
      ok: true,
      isHoneypot: true,
      data: {
        requestId: "honeypot",
        name: "",
        email: "",
        subject: "",
        message: "",
        consentMarketing: false,
      },
    };
  }

  const fieldErrors: Record<string, string> = {};

  const name = typeof raw.name === "string" ? stripHeaderInjection(raw.name) : "";
  const email = typeof raw.email === "string" ? stripHeaderInjection(raw.email).toLowerCase() : "";
  const company = typeof raw.company === "string" ? stripHeaderInjection(raw.company) : "";
  const subject =
    typeof raw.subject === "string" && raw.subject.trim()
      ? stripHeaderInjection(raw.subject)
      : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const rawBudget = typeof raw.budget === "string" ? raw.budget.trim() : "";
  const rawTimeline = typeof raw.timeline === "string" ? raw.timeline.trim() : "";
  const rawProjectSlug = typeof raw.projectSlug === "string" ? raw.projectSlug.trim() : "";
  const rawSource = typeof raw.source === "string" ? raw.source.trim() : "";
  const rawRequestId = typeof raw.requestId === "string" ? raw.requestId.trim() : "";
  const consentMarketing = raw.consentMarketing === true;

  if (!name || name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter a valid name (2–100 characters).";
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!subject || subject.length < 2 || subject.length > 150) {
    fieldErrors.subject = "Please select a project scope.";
  }

  if (!message || message.length < 10 || message.length > 3000) {
    fieldErrors.message = "Please enter a message between 10 and 3,000 characters.";
  }

  if (company.length > 150) {
    fieldErrors.company = "Company name must be 150 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError = Object.values(fieldErrors)[0];
    return { ok: false, error: firstError, fieldErrors };
  }

  const budget = VALID_BUDGETS.has(rawBudget) ? (rawBudget as BudgetBand) : undefined;
  const timeline = VALID_TIMELINES.has(rawTimeline)
    ? (rawTimeline as TimelineOption)
    : undefined;
  const projectSlug = /^[a-z0-9-]{2,80}$/i.test(rawProjectSlug)
    ? rawProjectSlug
    : undefined;
  const source = /^[a-z0-9_-]{1,60}$/i.test(rawSource) ? rawSource : undefined;
  const requestId =
    /^[a-zA-Z0-9_-]{8,80}$/.test(rawRequestId)
      ? rawRequestId
      : `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  return {
    ok: true,
    data: {
      requestId,
      name,
      email,
      company: company || undefined,
      subject,
      budget,
      timeline,
      projectSlug,
      source,
      message,
      consentMarketing,
    },
  };
}

// --- Lightweight server-side sliding-window rate limiter & idempotency cache ---
// Note: In serverless deployments, each warm instance enforces this locally;
// for strict global distributed limits, connect Upstash Redis / Vercel KV in a later phase.

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = rateBuckets.get(key) || [];
  const recent = existing.filter((ts) => now - ts < RATE_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(key, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  rateBuckets.set(key, recent);

  // Periodic cleanup to prevent unbounded growth
  if (rateBuckets.size > 500) {
    for (const [k, timestamps] of rateBuckets.entries()) {
      const active = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (active.length === 0) rateBuckets.delete(k);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

interface IdempotencyEntry {
  fingerprint: string;
  referenceId: string;
  emailId?: string;
  createdAt: number;
}

const IDEMPOTENCY_TTL_MS = 15 * 60 * 1000; // 15 minutes
const idempotencyStore = new Map<string, IdempotencyEntry>();

export function getIdempotentResult(
  requestId: string,
  fingerprint: string
): { hit: true; conflict: boolean; entry?: IdempotencyEntry } | { hit: false } {
  const now = Date.now();
  const entry = idempotencyStore.get(requestId);
  if (!entry) return { hit: false };

  if (now - entry.createdAt > IDEMPOTENCY_TTL_MS) {
    idempotencyStore.delete(requestId);
    return { hit: false };
  }

  if (entry.fingerprint !== fingerprint) {
    return { hit: true, conflict: true };
  }

  return { hit: true, conflict: false, entry };
}

export function storeIdempotentResult(
  requestId: string,
  fingerprint: string,
  referenceId: string,
  emailId?: string
): void {
  const now = Date.now();
  idempotencyStore.set(requestId, {
    fingerprint,
    referenceId,
    emailId,
    createdAt: now,
  });

  if (idempotencyStore.size > 500) {
    for (const [k, v] of idempotencyStore.entries()) {
      if (now - v.createdAt > IDEMPOTENCY_TTL_MS) idempotencyStore.delete(k);
    }
  }
}

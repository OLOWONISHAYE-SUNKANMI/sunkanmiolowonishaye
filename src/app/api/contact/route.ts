import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  buildAdminInquiryEmail,
  buildSenderConfirmationEmail,
} from "@/lib/emailTemplates";
import {
  checkRateLimit,
  getBudgetLabel,
  getIdempotentResult,
  getTimelineLabel,
  storeIdempotentResult,
  validateInquiryPayload,
} from "@/lib/inquiryValidation";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16 * 1024; // 16 KiB

function cleanEnvValue(val?: string): string {
  return (val || "").trim().replace(/^["']+|["']+$/g, "").trim();
}

function generateReferenceId(): string {
  const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `SO-${datePart}-${randomPart}`;
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const ua = request.headers.get("user-agent") || "unknown";
  const ip = (forwarded?.split(",")[0] || realIp || "local").trim();
  return `${ip}:${ua.slice(0, 48)}`;
}

export async function POST(request: Request) {
  try {
    // 1. Body size limit guard (16 KiB)
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          code: "INVALID",
          error: "Request payload exceeds the 16 KiB limit.",
        },
        { status: 413 }
      );
    }

    const rawText = await request.text();
    if (new TextEncoder().encode(rawText).length > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          code: "INVALID",
          error: "Request payload exceeds the 16 KiB limit.",
        },
        { status: 413 }
      );
    }

    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "INVALID",
          error: "Malformed JSON request body.",
        },
        { status: 400 }
      );
    }

    if (!parsedBody || typeof parsedBody !== "object") {
      return NextResponse.json(
        { ok: false, code: "INVALID", error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // 2. Validate & sanitize payload
    const validation = validateInquiryPayload(parsedBody as Record<string, unknown>);
    if (!validation.ok) {
      return NextResponse.json(
        {
          ok: false,
          code: "INVALID",
          error: validation.error,
          fieldErrors: validation.fieldErrors,
        },
        { status: 422 }
      );
    }

    // Silently accept honeypot bot submissions without sending emails
    if (validation.isHoneypot) {
      return NextResponse.json(
        { ok: true, success: true, referenceId: "SO-VERIFIED" },
        { status: 200 }
      );
    }

    const data = validation.data;

    // 3. Idempotency check (prevents duplicate emails on double-click or retry)
    const fingerprint = `${data.email}|${data.subject}|${data.message.length}`;
    const idempotent = getIdempotentResult(data.requestId, fingerprint);
    if (idempotent.hit) {
      if (idempotent.conflict) {
        return NextResponse.json(
          {
            ok: false,
            code: "INVALID",
            error: "Conflicting submission for this request ID. Please refresh and try again.",
          },
          { status: 409 }
        );
      }
      return NextResponse.json(
        {
          ok: true,
          success: true,
          id: idempotent.entry?.emailId,
          referenceId: idempotent.entry?.referenceId,
          deduplicated: true,
        },
        { status: 200 }
      );
    }

    // 4. Server-side rate limit
    const rateCheck = checkRateLimit(getClientKey(request));
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMIT",
          error: `Too many inquiries submitted recently. Please wait ${rateCheck.retryAfterSec} seconds or email info@sunkanmiolowonishaye.dev directly.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSec) },
        }
      );
    }

    // 5. Verify Resend configuration
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("[/api/contact] Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        {
          ok: false,
          code: "TEMPORARY",
          error: "Email service is temporarily unavailable. Please email info@sunkanmiolowonishaye.dev directly.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const rawFrom = cleanEnvValue(process.env.CONTACT_FROM_EMAIL);
    const rawTo = cleanEnvValue(process.env.CONTACT_TO_EMAIL);

    const isValidFrom =
      EMAIL_REGEX.test(rawFrom) || /^[^<>]+<[^\s@]+@[^\s@]+\.[^\s@]+>$/.test(rawFrom);

    const fromAddress = isValidFrom
      ? rawFrom
      : "Sunkanmi Olowonishaye <info@sunkanmiolowonishaye.dev>";
    const toAddress = EMAIL_REGEX.test(rawTo)
      ? rawTo
      : "info@sunkanmiolowonishaye.dev";

    const referenceId = generateReferenceId();
    const payload = {
      name: data.name,
      email: data.email,
      company: data.company,
      subject: data.subject,
      budgetLabel: getBudgetLabel(data.budget),
      timelineLabel: getTimelineLabel(data.timeline),
      projectSlug: data.projectSlug,
      source: data.source,
      consentMarketing: data.consentMarketing,
      message: data.message,
      submittedAt: new Date().toUTCString(),
      referenceId,
    };

    const adminTemplate = buildAdminInquiryEmail(payload);
    const senderTemplate = buildSenderConfirmationEmail(payload);

    // 6. Send branded receiving notification to info@sunkanmiolowonishaye.dev
    const adminEmailResult = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: data.email,
      subject: adminTemplate.subject,
      text: adminTemplate.text,
      html: adminTemplate.html,
    });

    if (adminEmailResult.error) {
      console.error("[/api/contact] Resend delivery error:", adminEmailResult.error.name);
      return NextResponse.json(
        {
          ok: false,
          code: "TEMPORARY",
          error:
            adminEmailResult.error.message ||
            "Failed to deliver inquiry. Please email info@sunkanmiolowonishaye.dev directly.",
        },
        { status: 502 }
      );
    }

    // Store idempotency record immediately after durable admin notification
    storeIdempotentResult(
      data.requestId,
      fingerprint,
      referenceId,
      adminEmailResult.data?.id
    );

    // 7. Send branded confirmation auto-reply to sender
    const confirmationResult = await resend.emails.send({
      from: fromAddress,
      to: [data.email],
      replyTo: toAddress,
      subject: senderTemplate.subject,
      text: senderTemplate.text,
      html: senderTemplate.html,
    });

    if (confirmationResult.error) {
      console.warn(
        `[/api/contact] Admin alert delivered (${referenceId}), but sender confirmation returned error:`,
        confirmationResult.error.name
      );
    }

    return NextResponse.json(
      {
        ok: true,
        success: true,
        id: adminEmailResult.data?.id,
        referenceId,
        confirmationSent: !confirmationResult.error,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[/api/contact] Unexpected server error:", err instanceof Error ? err.name : "unknown");
    return NextResponse.json(
      {
        ok: false,
        code: "TEMPORARY",
        error: "Unable to send your message right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}

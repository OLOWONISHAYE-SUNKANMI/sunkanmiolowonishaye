import { portfolioConfig } from "@/data/portfolioData";

export interface InquiryServiceOption {
  slug: string;
  label: string;
  value: string;
}

export const INQUIRY_SERVICE_OPTIONS: InquiryServiceOption[] = [
  {
    slug: "saas-mvp",
    label: "SaaS Platform & MVP Development",
    value: "SaaS Platform & MVP Development",
  },
  {
    slug: "construction-tech",
    label: "Construction Intelligence & IoT Telemetry Systems",
    value: "Construction Intelligence & IoT Systems",
  },
  {
    slug: "chat-ops",
    label: "WhatsApp / Telegram Field Automation & Chat-Ops",
    value: "Conversational Field System (WhatsApp/Telegram)",
  },
  {
    slug: "mobile-app",
    label: "Mobile Application Development (Web-to-Mobile / React Native)",
    value: "Mobile Application Development",
  },
  {
    slug: "ai-automation",
    label: "AI Integration & Workflow Automation (LLM / n8n)",
    value: "AI Integration & Workflow Automation",
  },
  {
    slug: "software-audit",
    label: "Software Audit, Architecture Review & Codebase Rescue",
    value: "Software Audit & Codebase Rescue",
  },
  {
    slug: "fractional-cto",
    label: "Fractional CTO & Technical Project Management",
    value: "CTO Advisory / Strategic Retainer",
  },
  {
    slug: "construction-branding",
    label: "Construction Branding, Hoardings & Fleet Livery (SK PROJECTS)",
    value: "Construction Branding",
  },
  {
    slug: "website-redesign",
    label: "Commercial Website & Conversion Redesign",
    value: "Commercial Website & Conversion Redesign",
  },
  {
    slug: "other",
    label: "Other / Not Sure Yet",
    value: "Other / General Project Inquiry",
  },
];

const PROJECT_TO_SERVICE_SLUG: Record<string, string> = {
  "construction-intelligence-platform": "construction-tech",
  "field-chatops-construction-saas": "chat-ops",
  "enterprise-client-rbac-suite": "saas-mvp",
  "sk-projects-agency": "website-redesign",
  "construction-branding-systems": "construction-branding",
};

const ALLOWED_PROJECT_IDS = new Set(portfolioConfig.projects.map((p) => p.id));
const ALLOWED_SERVICE_SLUGS = new Set(INQUIRY_SERVICE_OPTIONS.map((s) => s.slug));

export function getInquiryHref(options?: {
  projectSlug?: string;
  serviceSlug?: string;
  source?: string;
}): string {
  const params = new URLSearchParams();

  if (options?.projectSlug && ALLOWED_PROJECT_IDS.has(options.projectSlug)) {
    params.set("project", options.projectSlug);
  }

  if (options?.serviceSlug && ALLOWED_SERVICE_SLUGS.has(options.serviceSlug)) {
    params.set("service", options.serviceSlug);
  }

  if (options?.source && /^[a-z0-9_-]{1,40}$/i.test(options.source)) {
    params.set("source", options.source);
  }

  const query = params.toString();
  return query ? `/contact?${query}#contact-form` : "/contact#contact-form";
}

export function resolveInquiryPrefill(
  projectSlug: string | null,
  serviceSlug: string | null
): {
  matchedProjectTitle: string | null;
  matchedServiceValue: string;
} {
  let matchedProjectTitle: string | null = null;
  let resolvedServiceSlug: string | null = null;

  if (projectSlug && ALLOWED_PROJECT_IDS.has(projectSlug)) {
    const project = portfolioConfig.projects.find((p) => p.id === projectSlug);
    if (project) {
      matchedProjectTitle = project.title;
      resolvedServiceSlug = PROJECT_TO_SERVICE_SLUG[project.id] || null;
    }
  }

  if (serviceSlug && ALLOWED_SERVICE_SLUGS.has(serviceSlug)) {
    resolvedServiceSlug = serviceSlug;
  }

  const matchedService = resolvedServiceSlug
    ? INQUIRY_SERVICE_OPTIONS.find((s) => s.slug === resolvedServiceSlug)
    : undefined;

  return {
    matchedProjectTitle,
    matchedServiceValue: matchedService?.value || "",
  };
}

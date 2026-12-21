export interface InsightArticle {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string; // ISO YYYY-MM-DD
  updatedAt: string; // ISO YYYY-MM-DD
  readingTime: string;
  published: boolean;
  relatedServiceSlug: string;
  relatedProjectSlug: string;
  inquiryServiceSlug: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "saas-mvp-architecture-and-scope-planning",
    title: "SaaS MVP Planning: How to Scope Multi-Tenant Architecture Without Over-Engineering",
    description:
      "A practical engineering framework for founders and product leads scoping a multi-tenant SaaS MVP: data isolation, RBAC, billing boundaries, and milestone sequencing.",
    category: "SaaS Architecture",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-21",
    readingTime: "6 min read",
    published: true,
    relatedServiceSlug: "saas-development",
    relatedProjectSlug: "enterprise-client-rbac-suite",
    inquiryServiceSlug: "saas-mvp",
    keyTakeaways: [
      "Start with a modular monolith (Next.js + PostgreSQL) rather than premature microservices.",
      "Model tenant boundaries and Role-Based Access Control (RBAC) in sprint one—retrofitting authorization later is expensive.",
      "Sequence milestones around one complete paid workflow before adding secondary dashboards.",
    ],
    sections: [
      {
        heading: "Why Most First-Version SaaS Builds Stall Before Launch",
        paragraphs: [
          "Early-stage SaaS products typically fail in one of two ways: either they are over-engineered with distributed queues and microservices before the first paying customer arrives, or they skip foundational tenant isolation and role boundaries and have to be rewritten the moment an enterprise buyer asks for an audit.",
          "The sweet spot is a clean modular monolith backed by a normalized relational database (such as PostgreSQL) with strict server-side authorization checks from day one.",
        ],
      },
      {
        heading: "Four Foundations Worth Getting Right in Sprint One",
        paragraphs: [
          "You can defer fancy charts and secondary integrations, but four architectural boundaries are costly to retrofit later:",
        ],
        bullets: [
          "Tenant & Organization Scoping: Every core table carries an explicit tenant/organization key enforced at the query layer.",
          "Granular Role-Based Access Control (RBAC): Separate Owner, Manager, Staff/Consultant, and Read-Only Auditor roles on the server—never rely solely on hiding UI buttons.",
          "Audit & Activity Logging: Record who changed critical records and when, especially in B2B, consulting, or construction compliance workflows.",
          "Idempotent Billing & Webhook Handling: Treat Stripe or Paystack webhooks as event-driven state transitions with deduplication keys.",
        ],
      },
      {
        heading: "Sequencing Milestones for Predictable Delivery",
        paragraphs: [
          "Structure delivery into bi-weekly Agile sprints tied to verifiable staging previews. Sprint 1 establishes schema, authentication, and RBAC; Sprints 2–3 ship the single highest-value customer workflow end-to-end; Sprint 4 hardens validation, error recovery, analytics, and deployment runbooks.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-telegram-construction-field-reporting-tradeoffs",
    title: "WhatsApp & Telegram vs. Custom Mobile Apps for Construction Field Reporting",
    description:
      "An architectural comparison of conversational chat-ops bots versus dedicated native mobile apps for civil engineering site diaries, photo proof, and milestone automation.",
    category: "Construction Tech",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-21",
    readingTime: "5 min read",
    published: true,
    relatedServiceSlug: "construction-technology",
    relatedProjectSlug: "field-chatops-construction-saas",
    inquiryServiceSlug: "chat-ops",
    keyTakeaways: [
      "Field software fails primarily on adoption friction, not missing desktop features.",
      "WhatsApp and Telegram webhooks excel when site engineers already live in chat and need fast daily updates with photo proof.",
      "Dedicated mobile apps (React Native / PWA) win when heavy offline inspection forms, local hardware Bluetooth/NDT sync, or CAD markups are required.",
    ],
    sections: [
      {
        heading: "The Real Bottleneck on Active Construction Sites",
        paragraphs: [
          "Most construction management platforms are designed for office project managers rather than site engineers standing in bright sun with intermittent cellular reception. When daily logging requires six nested screens and a password reset, field teams quietly revert to informal WhatsApp groups—leaving executives blind until weekly meetings.",
        ],
      },
      {
        heading: "When Conversational Chat-Ops Bots Win",
        paragraphs: [
          "Connecting WhatsApp Business API or Telegram bot webhooks to a FastAPI/PostgreSQL ingestion backend turns an existing habit into structured data:",
        ],
        bullets: [
          "Zero app-store install friction or login fatigue for subcontractors.",
          "Natural capture of voice notes, short text updates, and timestamped site photos.",
          "Automatic compilation into weekly or milestone PDF reports for stakeholders.",
        ],
      },
      {
        heading: "When You Actually Need a Dedicated Mobile App",
        paragraphs: [
          "Chat bots are not a silver bullet. If field crews must complete long multi-section QA/QC checklists completely offline, pair directly with local inspection hardware (such as ultrasonic testers or GPR units), or annotate BIM drawings on a tablet, a dedicated React Native or offline-first PWA is the right engineering choice—often paired with chat notifications for executive approvals.",
        ],
      },
    ],
  },
  {
    slug: "software-rescue-and-relaunch-checklist",
    title: "The Codebase Rescue Checklist: Stabilizing an Inherited SaaS App Without a Full Rewrite",
    description:
      "How to audit, stabilize, and return an inherited or stalled Next.js, Node.js, or Python web application to predictable shipping without burning months on a rewrite.",
    category: "Engineering Leadership",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-21",
    readingTime: "6 min read",
    published: true,
    relatedServiceSlug: "software-audit",
    relatedProjectSlug: "enterprise-client-rbac-suite",
    inquiryServiceSlug: "software-audit",
    keyTakeaways: [
      "Full rewrites rarely fix organizational or architectural ambiguity—stabilize incrementally on a feature branch first.",
      "Audit four areas in week one: reproducible builds, authorization boundaries, data integrity, and critical conversion paths.",
      "Establish a baseline commit, automated smoke checks, and a clear rollback plan before shipping new features.",
    ],
    sections: [
      {
        heading: "Why Incremental Stabilization Beats a Blank-Slate Rewrite",
        paragraphs: [
          "When founders inherit an unstable codebase from a previous vendor, the first instinct is often to throw everything away and rebuild. In practice, a full rewrite freezes business momentum for months while re-introducing edge-case bugs the old system had already solved.",
        ],
      },
      {
        heading: "The 5-Point Technical Triage Audit",
        paragraphs: [
          "Before touching feature requests, run a structured diagnostic across five layers:",
        ],
        bullets: [
          "Reproducible Build & CI: Verify lockfiles, TypeScript compilation, lint rules, and environment variable inventory (never committing secrets).",
          "Critical User Flows: Test signup, login, checkout, and inquiry submission end-to-end—broken P0 conversion paths get fixed first.",
          "Authorization & Security Boundaries: Audit every API route for server-side role checks, input validation, rate limiting, and safe headers.",
          "Database & Backup Posture: Verify migrations are backward-compatible and confirm backup/restore procedures work.",
          "Observability & Rollback: Ensure errors surface without leaking PII and that every release can roll back to the previous known-good commit.",
        ],
      },
      {
        heading: "Transitioning Back to Predictable Sprints",
        paragraphs: [
          "Once P0/P1 blockers are resolved and preview deployments are working, convert the remaining tech debt into prioritized backlog tickets tackled alongside revenue-generating features.",
        ],
      },
    ],
  },
  {
    slug: "evaluating-ai-workflow-automation-in-operations",
    title: "Practical AI Workflow Automation: Guardrails, Evals, and Human Approval Gates",
    description:
      "How B2B and construction teams deploy OpenAI, Gemini, and n8n automations reliably in production using typed schemas, deterministic fallbacks, and human review.",
    category: "AI & Automation",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-21",
    readingTime: "5 min read",
    published: true,
    relatedServiceSlug: "ai-automation",
    relatedProjectSlug: "construction-intelligence-platform",
    inquiryServiceSlug: "ai-automation",
    keyTakeaways: [
      "Use LLMs for unstructured-to-structured parsing, drafting, and triage—keep financial math and permissions deterministic.",
      "Enforce strict JSON schemas and validation rules on every model output before writing to your database.",
      "Place human approval gates on external emails, compliance sign-offs, and irreversible state changes.",
    ],
    sections: [
      {
        heading: "Moving Past Demo-Grade AI Wrappers",
        paragraphs: [
          "Most AI automation pilots look impressive in a five-minute screen share and fail in week two of real operations because edge cases—missing fields, ambiguous messages, or API timeouts—corrupt downstream records.",
        ],
      },
      {
        heading: "Engineering Reliable Production Automations",
        paragraphs: [
          "Production-grade AI pipelines combine LLM flexibility with traditional software engineering discipline:",
        ],
        bullets: [
          "Typed Structured Outputs: Require schema-validated JSON responses and reject or retry malformed payloads automatically.",
          "Deterministic Fallbacks: If an LLM provider times out or returns low-confidence output, route the item cleanly to a human review queue instead of dropping the record.",
          "Human-in-the-Loop Gates: Draft milestone summaries, client replies, or audit flags automatically, but require explicit operator sign-off before external distribution.",
          "Regression Evals: Maintain a small golden set of real anonymized inputs so prompt or model updates are tested before deployment.",
        ],
      },
    ],
  },
];

export function getPublishedInsights(): InsightArticle[] {
  return INSIGHT_ARTICLES.filter((a) => a.published);
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((a) => a.slug === slug && a.published);
}

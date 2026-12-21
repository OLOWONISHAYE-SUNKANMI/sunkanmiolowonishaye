export interface CommercialService {
  slug: string;
  inquiryServiceSlug: string;
  shortTitle: string;
  title: string;
  tagline: string;
  audience: string;
  buyerProblem: string;
  outcomes: string[];
  deliverables: string[];
  exclusions: string[];
  recommendedModels: ("diagnostic" | "milestone" | "hourly" | "retainer")[];
  relatedProjectSlugs: string[];
  relatedWorkflowHref?: { label: string; href: string };
  ctaLabel: string;
  accent: "amber" | "cyan" | "emerald" | "indigo" | "purple";
  faqs: { question: string; answer: string }[];
}

export interface EngagementModel {
  id: "diagnostic" | "milestone" | "hourly" | "retainer";
  title: string;
  bestFor: string;
  structure: string;
  notes: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "diagnostic",
    title: "Paid Technical Diagnostic",
    bestFor: "Teams needing an architecture blueprint, codebase audit, or clear MVP scope before committing to a full build.",
    structure: "Fixed-scope discovery sprint with written architecture specs, risk register, and prioritized roadmap.",
    notes: "Scope, fees, and IP ownership are confirmed in writing prior to kickoff.",
  },
  {
    id: "milestone",
    title: "Milestone-Based Delivery",
    bestFor: "Founders and businesses shipping an MVP, SaaS product, mobile app, or commercial website with defined stages.",
    structure: "Bi-weekly Agile sprints tied to verifiable deliverables, staging reviews, and acceptance checklists.",
    notes: "Available via direct contract, Upwork milestone escrow, or SK PROJECTS.",
  },
  {
    id: "hourly",
    title: "Targeted Engineering Support",
    bestFor: "Existing engineering teams needing senior full-stack execution, API integrations, or urgent stabilization.",
    structure: "Flexible weekly capacity with transparent progress logs, PR reviews, and clean documentation.",
    notes: "Ideal for Upwork hourly contracts or short-term technical sprints.",
  },
  {
    id: "retainer",
    title: "Fractional CTO & Advisory Retainer",
    bestFor: "Growing companies needing ongoing technical leadership, vendor oversight, and architectural governance.",
    structure: "Recurring monthly cadence covering roadmap planning, code/security reviews, and sprint alignment.",
    notes: "Tailored to stage and operational complexity; maintenance terms defined per agreement.",
  },
];

export const COMMERCIAL_SERVICES: CommercialService[] = [
  {
    slug: "custom-software-development",
    inquiryServiceSlug: "saas-mvp",
    shortTitle: "Custom Software",
    title: "Custom Software & Internal Operations Platforms",
    tagline: "Replace fragmented spreadsheets and manual approvals with secure, role-governed web platforms.",
    audience: "Operations-heavy businesses, consulting groups, and growing enterprises outgrowing spreadsheets and off-the-shelf tools.",
    buyerProblem:
      "Manual handoffs, disconnected databases, and uncontrolled spreadsheet workflows create data silos, slow approvals, and audit gaps across teams.",
    outcomes: [
      "Centralized web portal tailored to your real operational workflow",
      "Granular Role-Based Access Control (RBAC) across staff, contractors, and management",
      "Clean relational data architecture with traceable activity logs",
    ],
    deliverables: [
      "Domain data model & relational PostgreSQL / Supabase schema",
      "Full-stack web portal (Next.js, TypeScript, Node.js / FastAPI)",
      "Role-scoped dashboards, approval workflows, and REST APIs",
      "Automated CI/CD deployment, documentation, and team handover",
    ],
    exclusions: [
      "Third-party cloud hosting or SaaS license fees (billed directly to client accounts)",
      "Legacy on-premise ERP hardware procurement",
    ],
    recommendedModels: ["diagnostic", "milestone", "retainer"],
    relatedProjectSlugs: ["enterprise-client-rbac-suite", "construction-intelligence-platform"],
    ctaLabel: "Discuss Your Workflow",
    accent: "cyan",
    faqs: [
      {
        question: "Do we own the source code and infrastructure?",
        answer:
          "Yes. Upon agreed milestone completion, full repository and infrastructure ownership is transferred to your organization per our engagement contract.",
      },
      {
        question: "Can you integrate with our existing databases or Google Workspace?",
        answer:
          "Yes. Custom platforms are engineered with clean REST APIs and webhooks to connect with PostgreSQL, Google Workspace, payment gateways, and existing internal tools.",
      },
    ],
  },
  {
    slug: "saas-development",
    inquiryServiceSlug: "saas-mvp",
    shortTitle: "SaaS & MVP",
    title: "SaaS Platform & MVP Development",
    tagline: "Go from product specification to a launchable, multi-tenant SaaS application engineered to scale.",
    audience: "Technical and non-technical founders, funded startups, and B2B operators launching a commercial software product.",
    buyerProblem:
      "Over-engineered prototypes stall before launch, while rushed no-code MVPs break as soon as paying multi-tenant customers onboard.",
    outcomes: [
      "Production-ready multi-tenant foundation without premature complexity",
      "Clear authentication, role boundaries, and billing-ready architecture",
      "Structured milestone visibility from architecture spec to staging release",
    ],
    deliverables: [
      "Technical architecture & MVP scope prioritization",
      "Multi-tenant Next.js + TypeScript frontend and Node.js / FastAPI backend",
      "Authentication (OAuth / JWT), RBAC, and Stripe / Paystack billing integration where required",
      "Staging preview environment, regression checks, and launch runbook",
    ],
    exclusions: [
      "Paid ad campaigns or ongoing customer support operations",
      "Unscoped post-launch feature additions outside the agreed milestone list",
    ],
    recommendedModels: ["diagnostic", "milestone"],
    relatedProjectSlugs: ["enterprise-client-rbac-suite", "field-chatops-construction-saas"],
    ctaLabel: "Validate Your MVP Scope",
    accent: "amber",
    faqs: [
      {
        question: "Can you start with a technical specification before we commit to a full build?",
        answer:
          "Yes. A Paid Technical Diagnostic defines the exact data model, sprint milestones, and risk register before full implementation begins.",
      },
      {
        question: "How are MVP builds structured?",
        answer:
          "Work is organized into bi-weekly Agile sprints with live staging previews so you can validate real features early rather than waiting until the end.",
      },
    ],
  },
  {
    slug: "mobile-development",
    inquiryServiceSlug: "mobile-app",
    shortTitle: "Mobile Apps",
    title: "Mobile Application & Field Companion Development",
    tagline: "Extend your web platform to iOS and Android—or build offline-resilient field companions.",
    audience: "Product teams expanding a web SaaS to mobile and field-service companies needing reliable on-site mobile workflows.",
    buyerProblem:
      "Field users and on-the-go customers abandon clunky desktop portals, especially in low-connectivity environments.",
    outcomes: [
      "Shared API and data synchronization between web dashboards and mobile clients",
      "Offline-aware state and low-friction mobile UX tailored to field constraints",
      "Clean release preparation and backend readiness for app store submission",
    ],
    deliverables: [
      "Mobile architecture & web-to-mobile API integration plan",
      "Cross-platform mobile UI (React Native / Expo or responsive PWA)",
      "Secure auth, media upload pipelines, and push/messaging notifications",
      "Test build distribution and release-readiness checklist",
    ],
    exclusions: [
      "Apple Developer / Google Play store account registration fees",
      "App Store review approval timelines controlled by Apple or Google",
    ],
    recommendedModels: ["diagnostic", "milestone"],
    relatedProjectSlugs: ["field-chatops-construction-saas", "construction-intelligence-platform"],
    ctaLabel: "Discuss Your Mobile App",
    accent: "emerald",
    faqs: [
      {
        question: "Should we build a native mobile app, React Native, or a WhatsApp/PWA field flow?",
        answer:
          "During discovery we evaluate user frequency, offline needs, and adoption friction—sometimes a conversational WhatsApp/Telegram bot or PWA reaches higher field adoption at lower cost than a full store app.",
      },
    ],
  },
  {
    slug: "ai-automation",
    inquiryServiceSlug: "ai-automation",
    shortTitle: "AI & Automation",
    title: "AI Integration & Business Workflow Automation",
    tagline: "Eliminate repetitive reporting and manual triage with evaluated LLM pipelines and n8n webhooks.",
    audience: "Operations leaders, SaaS teams, and agencies spending hours weekly on manual document parsing, summaries, and cross-tool data entry.",
    buyerProblem:
      "Teams waste skilled engineering and operations hours on repetitive reporting, while naive AI wrappers hallucinate without human review or fallbacks.",
    outcomes: [
      "Practical automation tied to measurable operational bottlenecks",
      "Structured LLM extraction and generation with human-in-the-loop review gates",
      "Resilient webhook pipelines with deterministic fallbacks and audit logs",
    ],
    deliverables: [
      "Workflow audit & automation architecture map",
      "OpenAI / Gemini API integrations with structured JSON schemas and prompt evals",
      "n8n / webhook pipelines connecting WhatsApp, Telegram, Email, and PostgreSQL",
      "Error handling, rate-limit protection, and operator runbook",
    ],
    exclusions: [
      "Training custom foundation models from scratch",
      "Third-party LLM token usage costs (billed to client API keys)",
    ],
    recommendedModels: ["diagnostic", "milestone", "hourly"],
    relatedProjectSlugs: ["field-chatops-construction-saas", "construction-intelligence-platform"],
    ctaLabel: "Assess Your Automation",
    accent: "purple",
    faqs: [
      {
        question: "How do you prevent AI hallucinations in business-critical workflows?",
        answer:
          "We constrain outputs to typed schemas, ground prompts in verified database records, add deterministic validation rules, and keep human approval gates on high-stakes actions.",
      },
    ],
  },
  {
    slug: "construction-technology",
    inquiryServiceSlug: "construction-tech",
    shortTitle: "Construction Tech",
    title: "Construction Technology & Field Intelligence Systems",
    tagline: "Unify site inspection hardware, field reporting, and executive oversight in one secure platform.",
    audience: "Civil engineering contractors, infrastructure developers, project management consultancies, and public-sector oversight teams.",
    buyerProblem:
      "Delayed site diaries, siloed NDT/BIM inspection data, and unverified contractor updates create costly schedule drift and compliance exposure.",
    outcomes: [
      "Unified telemetry ingestion from field inspection devices and BIM tools",
      "Zero-friction field reporting via WhatsApp and Telegram bot webhooks",
      "Automated milestone PDF reports and role-governed compliance trails",
    ],
    deliverables: [
      "Construction management or oversight platform tailored to site workflows",
      "Hardware/API integration pipelines (Trimble Connect, PUNDIT PL 200, GPR)",
      "Conversational WhatsApp/Telegram field bots and digital site diary logs",
      "Multi-role RBAC (Client, Site Engineer, Contractor, Auditor) & audit logs",
    ],
    exclusions: [
      "Physical procurement or calibration of field NDT/GPR hardware units",
      "On-site civil engineering sign-off or statutory structural certification",
    ],
    recommendedModels: ["diagnostic", "milestone", "retainer"],
    relatedProjectSlugs: [
      "construction-intelligence-platform",
      "field-chatops-construction-saas",
      "construction-branding-systems",
    ],
    relatedWorkflowHref: {
      label: "Explore Technical Construction Systems Workflow",
      href: "/workflow/construction-systems",
    },
    ctaLabel: "Discuss Site Workflow",
    accent: "cyan",
    faqs: [
      {
        question: "How does this page differ from the Construction Systems Workflow?",
        answer:
          "This page outlines commercial engagement scope and deliverables. Visit the Construction Systems Workflow for deeper technical detail on telemetry pipelines, chat-ops bots, and RBAC tiers.",
      },
      {
        question: "Can you also support physical site hoardings and construction branding?",
        answer:
          "Yes—construction branding, hoardings, fleet livery, and tender decks are delivered through our studio, SK PROJECTS.",
      },
    ],
  },
  {
    slug: "website-development",
    inquiryServiceSlug: "website-redesign",
    shortTitle: "Commercial Websites",
    title: "High-Converting Commercial Websites & Brand Platforms",
    tagline: "Fast, accessible, SEO-ready Next.js websites engineered to turn visitors into qualified inquiries.",
    audience: "B2B founders, engineering firms, creative studios, and executives whose current site looks dated or fails to generate leads.",
    buyerProblem:
      "Slow, generic template sites with unclear positioning and broken inquiry flows waste referral and search traffic.",
    outcomes: [
      "Fast Next.js architecture engineered for Core Web Vitals and mobile usability",
      "Clear buyer positioning, accessible WCAG 2.2 AA components, and reliable email delivery",
      "Technical SEO, structured JSON-LD schema, and GA4 lead-event instrumentation",
    ],
    deliverables: [
      "Information architecture, responsive UI, and reusable Tailwind design tokens",
      "Next.js App Router implementation with canonical SEO, sitemap, and Open Graph",
      "Validated contact/lead backend with branded Resend email notifications",
      "GA4 / GTM event setup and deployment handover",
    ],
    exclusions: [
      "Ongoing paid media buying or third-party domain registrar renewals",
    ],
    recommendedModels: ["milestone", "retainer"],
    relatedProjectSlugs: ["sk-projects-agency", "construction-branding-systems"],
    relatedWorkflowHref: {
      label: "Explore Construction Branding Workflow (SK PROJECTS)",
      href: "/workflow/construction-branding",
    },
    ctaLabel: "Request Website Scope",
    accent: "amber",
    faqs: [
      {
        question: "Can you redesign our existing site without losing SEO rankings?",
        answer:
          "Yes. We audit all existing routes, preserve canonical URLs, implement permanent 301 redirects for any changed paths, and validate sitemaps and structured data before launch.",
      },
    ],
  },
  {
    slug: "software-audit",
    inquiryServiceSlug: "software-audit",
    shortTitle: "Audit & Rescue",
    title: "Software Audit, Architecture Review & Codebase Rescue",
    tagline: "Stabilize stalled, buggy, or poorly documented codebases and get back to predictable shipping.",
    audience: "Founders and CTOs inheriting an unfinished agency build, struggling with regressions, or preparing an app for enterprise buyers.",
    buyerProblem:
      "Unstable deployments, tangled state, missing authorization checks, and slow pages stall growth and erode customer trust.",
    outcomes: [
      "Clear, prioritized remediation roadmap separating critical risks from nice-to-haves",
      "Stabilized build, TypeScript/lint hygiene, and security/RBAC verification",
      "Actionable release and testing plan your team can sustain",
    ],
    deliverables: [
      "Repository, dependency, database, and security architecture audit",
      "Prioritized P0/P1/P2 defect and performance remediation report",
      "Hands-on stabilization sprint (optional follow-on milestone)",
      "CI/CD, backup, and rollback runbook",
    ],
    exclusions: [
      "Unplanned full-application rewrites without explicit owner approval",
    ],
    recommendedModels: ["diagnostic", "hourly", "milestone"],
    relatedProjectSlugs: ["enterprise-client-rbac-suite", "construction-intelligence-platform"],
    ctaLabel: "Book a Codebase Audit",
    accent: "indigo",
    faqs: [
      {
        question: "Will you recommend a full rewrite?",
        answer:
          "Only as a last resort. We prioritize incremental, reversible stabilization that protects existing business logic and gets you shipping safely faster.",
      },
    ],
  },
  {
    slug: "fractional-cto",
    inquiryServiceSlug: "fractional-cto",
    shortTitle: "Fractional CTO",
    title: "Fractional CTO & Technical Project Management",
    tagline: "Senior technical leadership, sprint governance, and architecture oversight without full-time executive overhead.",
    audience: "Funded startups, construction-tech ventures, and B2B companies needing hands-on CTO guidance and structured delivery management.",
    buyerProblem:
      "Non-technical founders and lean teams struggle to evaluate vendors, enforce architecture quality, and keep engineering sprints aligned with business milestones.",
    outcomes: [
      "Disciplined Agile & Critical Path sprint governance backed by a B.Tech. in Project Management Technology",
      "Clear architecture decisions, PR reviews, and vendor/hiring evaluation",
      "Transparent executive progress briefs and proactive risk management",
    ],
    deliverables: [
      "Technical roadmap, stack selection, and architecture reviews",
      "Bi-weekly sprint planning, backlog prioritization, and milestone verification",
      "Code review standards, security governance, and deployment sign-off",
      "Executive stakeholder reporting and risk register maintenance",
    ],
    exclusions: [
      "24/7 on-call SRE paging unless explicitly contracted in an SLA addendum",
    ],
    recommendedModels: ["retainer", "hourly"],
    relatedProjectSlugs: [
      "construction-intelligence-platform",
      "field-chatops-construction-saas",
      "enterprise-client-rbac-suite",
    ],
    relatedWorkflowHref: {
      label: "Explore Project Management Workflow",
      href: "/workflow/project-management",
    },
    ctaLabel: "Discuss Fractional CTO Support",
    accent: "indigo",
    faqs: [
      {
        question: "Can we engage through Upwork for Fractional CTO or TPM retainers?",
        answer:
          "Yes. Upwork-origin clients stay strictly on Upwork using platform-compliant hourly or milestone contracts, while direct and agency clients can engage via direct retainer or SK PROJECTS.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): CommercialService | undefined {
  return COMMERCIAL_SERVICES.find((s) => s.slug === slug);
}

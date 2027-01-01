export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "construction-branding" | "management-system" | "creative-agency" | "all";
  categoryLabel: string;
  sector: string;
  status: "confidential-production" | "live" | "delivered";
  statusLabel: string;
  year: string;
  client?: string;
  role: string;
  ownership: string;
  summary: string;
  description: string;
  challenge?: string;
  solution?: string;
  architectureLayers?: {
    layer: string;
    stack: string;
    detail: string;
  }[];
  features?: string[];
  metrics?: { label: string; value: string }[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  agencyAffiliation?: string;
  relatedServiceSlug: string;
  ndaProtected?: boolean;
  ndaNotice?: string;
  featured: boolean;
  accentColor?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  deliverables: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
  bullets?: string[];
  badge?: string;
  group?: "experience" | "international" | "education";
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const portfolioConfig = {
  siteUrl: "https://www.sunkanmiolowonishaye.dev", // Primary canonical domain
  analytics: {
    gtmId: "GTM-W5DZPK72",
    gaMeasurementId: "G-DWP92WGK1R",
    gaStreamId: "16488197152",
    googleSiteVerification: "o8-NJyhcQPkFJexiiN-LzgsmZF8fNUWrLBKKbAsPFFk",
  },
  personal: {
    name: "Sunkanmi Olowonishaye",
    role: "Software Engineer & CTO | Construction Tech & Enterprise Systems Architect",
    headline: "Engineering Scalable Construction Intelligence Platforms & High-Impact Brand Systems.",
    bio: "Software Engineer and technical leader with 5+ years of experience building scalable web platforms, enterprise SaaS, and AI-powered applications. Currently serving as CTO on construction technology products for government and industry stakeholders, combining software engineering depth with technical project management.",
    location: "Lagos, Nigeria",
    statusBadge: "CTO & Technical Architect | Available for Strategic Engagements",
    contactEmail: "info@sunkanmiolowonishaye.dev",
    emailUrl: "mailto:info@sunkanmiolowonishaye.dev?subject=Project%20Inquiry%20-%20Sunkanmi%20Olowonishaye",
    phone: "08031680058",
    phoneCallUrl: "tel:+2348031680058",
    whatsapp: "08158896523",
    whatsappUrl: "https://wa.me/2348158896523?text=Hello%20Sunkanmi,%20I'm%20reaching%20out%20from%20your%20portfolio.",
    github: "https://github.com/OLOWONISHAYE-SUNKANMI",
    upwork: "https://www.upwork.com/freelancers/~016e0112602d07ca42",
    education: {
      degree: "Bachelor of Technology (B.Tech.), Project Management Technology",
      institution: "Lagos State University, Lagos, Nigeria",
      year: "2026",
      period: "July 2021 – August 2026",
    },
    stats: [
      { label: "Years Experience", value: "5+" },
      { label: "Enterprise & Gov Systems", value: "3+" },
      { label: "Hardware & IoT APIs Connected", value: "10+" },
    ],
    socials: [
      { name: "WhatsApp (08158896523)", url: "https://wa.me/2348158896523?text=Hello%20Sunkanmi,%20I'm%20reaching%20out%20from%20your%20portfolio.", icon: "MessageCircle" },
      { name: "Direct Call (08031680058)", url: "tel:+2348031680058", icon: "PhoneCall" },
      { name: "Email", url: "mailto:info@sunkanmiolowonishaye.dev?subject=Project%20Inquiry%20-%20Sunkanmi%20Olowonishaye", icon: "Mail" },
      { name: "GitHub", url: "https://github.com/OLOWONISHAYE-SUNKANMI", icon: "Github" },
      { name: "Upwork Profile", url: "https://www.upwork.com/freelancers/~016e0112602d07ca42", icon: "Briefcase" },
      { name: "SK PROJECTS", url: "https://skprojects.tech/", icon: "Globe" },
    ],
  },

  // Partnership details: Upwork & SK PROJECTS
  partnership: {
    headline: "Two Engagement Channels: Independent Advisory & Full Studio Execution",
    description:
      "Depending on the scale and nature of your project, I operate across two primary channels: specialized independent technical consulting via Upwork, and multi-disciplinary creative and digital agency delivery via SK PROJECTS.",
    upwork: {
      platform: "Upwork",
      badge: "Vetted Independent Consulting",
      role: "Lead Full-Stack Software Engineer & Fractional CTO / TPM",
      tagline: "Agile, direct technical execution and system architecture for startups, enterprises, and global contractors.",
      profileUrl: "https://www.upwork.com/freelancers/~016e0112602d07ca42",
      focusAreas: [
        "Full-Stack Web Development (Next.js, TypeScript, React, Tailwind CSS)",
        "Backend & Microservices Architecture (Node.js, Express, FastAPI, Django, PostgreSQL)",
        "Hardware & Telemetry API Integrations (Trimble Connect, PUNDIT PL 200, GPR)",
        "Conversational Chat-Ops Bots (WhatsApp Business API & Telegram Webhooks)",
        "Enterprise Role-Based Access Control (RBAC) & Audit Logging",
        "Technical Project Management & Sprint Delivery (Agile / Scrum)",
      ],
      engagementTypes: [
        { title: "Fractional CTO & Architecture", desc: "High-level system design, tech stack selection, and engineering team leadership." },
        { title: "Milestone-Based MVP Builds", desc: "End-to-end development of custom SaaS, ERPs, and management platforms with clear deliverables." },
        { title: "Technical Audits & API Integrations", desc: "Connecting 3rd-party hardware, sensors, payment gateways, and regulatory reporting pipelines." },
      ],
      benefits: [
        "Direct engineer-to-client communication with zero agency overhead",
        "Transparent time tracking, milestone escrow, and global contract compliance",
        "Rapid turnaround on critical software features and bug resolutions",
      ],
    },
    agency: {
      name: "SK PROJECTS",
      badge: "Studio & Agency Partner",
      role: "Co-Founder & Technical Director / Brand Strategist",
      tagline: "Multidisciplinary creative agency engineering brand culture, spatial identities, and digital products.",
      websiteUrl: "https://skprojects.tech/",
      focusAreas: [
        "Civil & Construction Brand Identity Systems",
        "Site Perimeter Hoardings & Architectural Wayfinding",
        "Heavy Plant Machinery & Commercial Vehicle Fleet Livery",
        "Executive Public Procurement & Tender Presentation Decks",
        "Proprietary Construction Intelligence & Enterprise SaaS Platforms",
        "Full Brand Guidelines, Vector CAD Assets & Print Specifications",
      ],
      engagementTypes: [
        { title: "Full Brand & Spatial Overhaul", desc: "Complete visual identity, site boundary hoardings, fleet livery, and compliance signage." },
        { title: "Enterprise Platform Incubation", desc: "End-to-end product design, brand identity, and software delivery for funded tech ventures." },
        { title: "Agency Retainers & Direction", desc: "Ongoing creative direction, digital infrastructure maintenance, and marketing campaigns." },
      ],
      benefits: [
        "Full creative studio team spanning brand designers, spatial graphics, and engineers",
        "Turnkey delivery of print-ready vector specifications and contractor manuals",
        "Holistic brand cohesion across physical environmental graphics and digital UI",
      ],
    },
  },

  // SK PROJECTS Creative Agency Integration
  agency: {
    name: "SK PROJECTS",
    shortName: "SKP",
    tagline: "Engineering brand systems, digital experiences, and enterprise-grade tech products.",
    websiteUrl: "https://skprojects.tech/",
    badge: "Creative & Tech Agency",
    description:
      "SK PROJECTS is our digital engineering and creative agency where we design resilient brand identities, construction technology platforms, and custom software systems for high-growth enterprises and industrial leaders.",
    coreDisciplines: [
      "Construction Branding & Visual Identity",
      "Enterprise SaaS & Management Platforms",
      "Hardware, IoT & API Integrations (Trimble, NDT, GPR)",
      "Automated Milestone & Chat-Ops Systems (WhatsApp/Telegram)",
    ],
    ctaText: "Visit skprojects.tech",
    collaborationNote:
      "All strategic brand direction, digital product architecture, and enterprise software contracts are delivered under SK PROJECTS.",
  },

  // SEO Keywords & Meta Defaults
  seo: {
    title: "Sunkanmi Olowonishaye | Construction Software Engineer & CTO | SK PROJECTS",
    description:
      "Official portfolio of Sunkanmi Olowonishaye — Construction Software Engineer, CTO, and Enterprise Systems Architect. Specializing in construction intelligence platforms, IoT hardware integrations (Trimble Connect, PUNDIT PL 200, GPR), WhatsApp/Telegram field bots, technical project management, and construction branding via SK PROJECTS.",
    keywords: [
      "Sunkanmi Olowonishaye",
      "Olowonishaye Sunkanmi",
      "sunkanmiolowonishaye.dev",
      "Construction Software Engineer",
      "Construction Management System",
      "Construction Technology CTO",
      "SK PROJECTS",
      "Trimble Connect Integration",
      "PUNDIT PL 200 Integration",
      "Ground Penetrating Radar GPR Software",
      "WhatsApp Telegram Construction Bot",
      "Construction Branding Designer",
      "Site Hoardings Design",
      "Fleet Livery Construction",
      "Enterprise SaaS Architect Lagos",
      "Role Based Access Control RBAC Construction",
      "Project Management Technology LASU",
      "Fractional CTO Nigeria",
      "Upwork Construction Software Engineer",
    ],
  },

  // AEO / GEO Citation-Ready Frequently Asked Questions (Homepage & FAQPage Schema)
  faqs: [
    {
      category: "Identity & Credentials",
      question: "Who is Sunkanmi Olowonishaye?",
      answer:
        "Sunkanmi Olowonishaye is a Lagos-based Construction Software Engineer, Chief Technology Officer (CTO), and Enterprise Systems Architect with 5+ years of experience. He holds a B.Tech. in Project Management Technology from Lagos State University (2025) and co-founded SK PROJECTS, bridging civil construction operations with scalable software, IoT telemetry, and industrial branding.",
    },
    {
      category: "Construction Systems",
      question: "What construction software and hardware telemetry systems does Sunkanmi Olowonishaye build?",
      answer:
        "He engineers government-grade and enterprise construction intelligence platforms featuring real-time hardware telemetry pipelines for Trimble Connect BIM models, PUNDIT PL 200 ultrasonic concrete testers, and Ground-Penetrating Radar (GPR) units, alongside conversational WhatsApp and Telegram field-reporting bots, automated PDF milestone engines, and fine-grained Role-Based Access Control (RBAC).",
    },
    {
      category: "Engagement Models",
      question: "Should I hire Sunkanmi Olowonishaye on Upwork or partner through SK PROJECTS?",
      answer:
        "Hire Sunkanmi directly on Upwork for independent Fractional CTO advisory, full-stack engineering (Next.js, TypeScript, Node.js, FastAPI, PostgreSQL), API integrations, and milestone-based MVP builds. Partner with SK PROJECTS (skprojects.tech) when you need a full multidisciplinary studio for construction branding, site hoardings, fleet livery, and turnkey digital product delivery.",
    },
    {
      category: "Construction Branding",
      question: "What construction branding deliverables are provided via SK PROJECTS?",
      answer:
        "Through SK PROJECTS, Sunkanmi delivers print-ready vector brand systems engineered for civil contractors and developers—including modular perimeter site hoardings, reflective heavy plant and vehicle fleet livery, HSE/OSHA-compliant architectural wayfinding signage, and executive public procurement bid and tender decks.",
    },
    {
      category: "Project Management",
      question: "How does Sunkanmi Olowonishaye approach Technical Project Management?",
      answer:
        "Grounded in a B.Tech. in Project Management Technology (LASU), his workflow combines Critical Path Method (CPM) scheduling with bi-weekly Agile/Scrum sprints, automated stakeholder milestone reporting, tamper-evident audit trails, and structured risk governance to align engineering teams with on-site field operations.",
    },
    {
      category: "Contact & Availability",
      question: "How can I contact Sunkanmi Olowonishaye for a project or CTO consultation?",
      answer:
        "You can reach Sunkanmi directly via email at info@sunkanmiolowonishaye.dev, by direct phone call on 08031680058 (+234 803 168 0058), via WhatsApp messaging on 08158896523 (+234 815 889 6523), or by initiating a contract through his verified Upwork profile.",
    },
  ] as FaqItem[],

  // Core Technical Skills Categorized from CV
  skillCategories: [
    {
      title: "Languages & Frontend",
      skills: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      title: "Backend & Databases",
      skills: ["Node.js", "Express.js", "NestJS", "Django", "FastAPI", "PostgreSQL", "MongoDB", "Prisma ORM", "Supabase"],
    },
    {
      title: "Integrations & Hardware APIs",
      skills: ["REST APIs", "Trimble Connect", "PUNDIT PL 200", "Ground-Penetrating Radar (GPR)", "WhatsApp Integration", "Telegram Integration", "Google Workspace APIs", "Webhooks", "OAuth", "JWT", "Stripe", "Paystack"],
    },
    {
      title: "AI, Automation & DevOps",
      skills: ["LLM Integration", "OpenAI APIs", "Gemini APIs", "AI Agents", "Prompt Engineering", "n8n", "Workflow Automation", "Docker", "Git", "GitHub Actions", "CI/CD", "Google Cloud Platform", "Vercel", "Render"],
    },
    {
      title: "Engineering Practices",
      skills: ["Agile & Scrum", "Technical Project Management", "System Architecture", "Role-Based Access Control (RBAC)", "Microservices", "Clean Architecture", "Code Reviews"],
    },
  ],

  // Services offered
  services: [
    {
      id: "construction-tech-systems",
      title: "Construction Intelligence & Management Platforms",
      description:
        "Custom, mission-critical construction software connecting field inspection devices (Trimble Connect, PUNDIT PL 200, GPR) with government and industry executive dashboards.",
      iconName: "LayoutDashboard",
      deliverables: [
        "Government-grade oversight platforms",
        "Hardware & sensor data pipeline integration",
        "WhatsApp & Telegram bot field reporting",
        "Automated PDF milestone and audit reporting",
      ],
    },
    {
      id: "construction-branding",
      title: "Construction & Industrial Branding",
      description:
        "High-impact visual identity systems, site hoardings, machinery fleet graphics, and bid tender decks engineered through SK PROJECTS for civil and structural contractors.",
      iconName: "HardHat",
      deliverables: [
        "Brand Identity & Architectural Guidelines",
        "Site Perimeter Hoardings & Wayfinding",
        "Plant Machinery & Vehicle Fleet Livery",
        "Executive Public Procurement Bid Decks",
      ],
    },
    {
      id: "enterprise-saas-rbac",
      title: "Enterprise SaaS & Client Management Systems",
      description:
        "Custom web platforms featuring granular Role-Based Access Control (RBAC), multi-tenant data architecture, automated scheduling, and tamper-evident audit trails.",
      iconName: "Cpu",
      deliverables: [
        "Custom ERP & Client Management Hubs",
        "Granular RBAC (Admin, PM, Consultant, Auditor)",
        "Email Audit Logging & Document Traceability",
        "High-performance REST API architecture",
      ],
    },
    {
      id: "ai-automation-agents",
      title: "AI Integrations & Workflow Automation",
      description:
        "Embedding generative AI, autonomous LLM agents, and n8n webhook automations into business processes to eliminate manual report generation and field data entry.",
      iconName: "Palette",
      deliverables: [
        "OpenAI & Gemini API Integrations",
        "Autonomous AI Agents & Task Pipelines",
        "n8n Workflow & Webhook Automation",
        "Real-time Conversational Bot Operations",
      ],
    },
  ] as Service[],

  // Project portfolio items focused on Construction & SaaS Engineering impact (NDA-safe & evidence-verified)
  projects: [
    {
      id: "construction-intelligence-platform",
      slug: "construction-intelligence-platform",
      title: "Enterprise Construction Intelligence Platform",
      subtitle: "Public & Commercial Construction Oversight with Hardware Telemetry",
      category: "management-system",
      categoryLabel: "Construction SaaS",
      sector: "Construction Technology & Regulatory Oversight",
      status: "confidential-production",
      statusLabel: "Production • Confidential (NDA)",
      year: "2026",
      client: "Confidential (Enterprise Construction Tech)",
      role: "Chief Technology Officer (CTO)",
      ownership:
        "Owned end-to-end technical strategy, cloud architecture, hardware/BIM telemetry ingestion pipelines, RBAC security design, and CI/CD release governance.",
      summary:
        "A scalable construction intelligence SaaS engineered for enterprise and regulatory stakeholders to oversee structural integrity, inspection workflows, and field execution in real time.",
      description:
        "Led technical strategy, cloud architecture, and full-stack delivery as CTO. Designed high-resilience telemetry pipelines connecting structural inspection workflows and BIM spatial models into a unified executive command center—eliminating fragmented reporting and streamlining compliance approvals.",
      challenge:
        "Infrastructure stakeholders faced fragmented inspection records, delayed safety sign-offs, and disconnected field testing data trapped across isolated hardware units.",
      solution:
        "Architected a secure, multi-tenant cloud and REST telemetry platform that consolidates non-destructive testing inputs, spatial BIM data, and compliance reviews into a role-governed dashboard.",
      architectureLayers: [
        {
          layer: "Field & Hardware Ingestion",
          stack: "REST Telemetry APIs • Trimble Connect • NDT / GPR Parsers",
          detail: "Normalizes field inspection outputs and spatial references into structured, validated JSON payloads.",
        },
        {
          layer: "Core Cloud Engine",
          stack: "Next.js • Node.js • PostgreSQL • Docker • GCP",
          detail: "Multi-tenant relational data model with transactional approval workflows and versioned compliance records.",
        },
        {
          layer: "Governance & Oversight",
          stack: "Granular RBAC • Tamper-Evident Audit Trails",
          detail: "Segregates inspector, contractor, and executive permissions with chronological verification logs.",
        },
      ],
      features: [
        "Unified BIM and field inspection data ingestion pipelines",
        "Real-time structural compliance tracking & approval workflows",
        "Multi-stakeholder executive oversight portal with audit logging",
        "Scalable microservices with Docker & automated CI/CD delivery",
      ],
      metrics: [
        { label: "Data Pipeline", value: "Telemetry + BIM" },
        { label: "Access Model", value: "Multi-Tenant RBAC" },
        { label: "Deployment", value: "Docker + GCP" },
      ],
      tags: ["Construction Tech", "System Architecture", "IoT Telemetry", "Next.js", "Node.js", "PostgreSQL", "Docker", "GCP"],
      agencyAffiliation: "Enterprise SaaS Delivery",
      relatedServiceSlug: "construction-tech",
      ndaProtected: true,
      ndaNotice:
        "Client identity, live URLs, and proprietary schematics are withheld to maintain strict confidentiality. High-level architecture patterns and engineering scope are shared.",
      featured: true,
      accentColor: "from-blue-600 to-cyan-500",
    },
    {
      id: "field-chatops-construction-saas",
      slug: "field-chatops-construction-saas",
      title: "Field-First Construction Management SaaS",
      subtitle: "Conversational Site Reporting & Automated Milestone Engine",
      category: "management-system",
      categoryLabel: "Construction SaaS",
      sector: "Construction Operations & Field Automation",
      status: "confidential-production",
      statusLabel: "Production • Confidential (NDA)",
      year: "2026",
      client: "Confidential (Construction Operations)",
      role: "Chief Technology Officer (CTO)",
      ownership:
        "Architected and shipped the full-stack platform, WhatsApp/Telegram webhook ingestion workers, automated PDF milestone engine, and stakeholder dashboards.",
      summary:
        "An agile construction management SaaS enabling project engineers and stakeholders to log on-site progress through instant messaging bots with automated milestone reporting.",
      description:
        "Architected and delivered a low-friction construction management platform built to solve poor site software adoption. Built conversational messaging webhooks (WhatsApp & Telegram) that ingest field updates, photos, and progress milestones directly into a centralized cloud database.",
      challenge:
        "On-site teams routinely bypassed complex mobile forms, leading to stale progress reports, missed schedule milestones, and poor stakeholder visibility.",
      solution:
        "Engineered an event-driven FastAPI and PostgreSQL backend connected to messaging bot webhooks that parses field updates, generates executive PDF milestone reports automatically, and tracks completion metrics.",
      architectureLayers: [
        {
          layer: "Conversational Field Capture",
          stack: "WhatsApp Business API • Telegram Bot Webhooks",
          detail: "Site engineers submit structured updates and timestamped site photos directly from familiar chat threads.",
        },
        {
          layer: "Parsing & Milestone Engine",
          stack: "FastAPI • Python • PostgreSQL • Automated PDF Builder",
          detail: "Validates incoming field messages, links media assets to project stages, and compiles milestone briefs.",
        },
        {
          layer: "Stakeholder Visibility",
          stack: "React • Scheduled Executive Digests",
          detail: "Delivers live progress tracking and downloadable milestone reports to project leads and investors.",
        },
      ],
      features: [
        "WhatsApp & Telegram bot webhooks for zero-friction field updates",
        "Automated PDF milestone report generation and distribution",
        "Live budget, schedule, and completion tracking dashboards",
        "Timestamped photo verification for digital daily site diaries",
      ],
      metrics: [
        { label: "Field Channel", value: "WhatsApp + Telegram" },
        { label: "Reporting", value: "Automated PDFs" },
        { label: "Backend Stack", value: "FastAPI + Postgres" },
      ],
      tags: ["Construction SaaS", "WhatsApp API", "Telegram Bot", "FastAPI", "React", "PostgreSQL", "Workflow Automation"],
      agencyAffiliation: "Enterprise SaaS Delivery",
      relatedServiceSlug: "chat-ops",
      ndaProtected: true,
      ndaNotice:
        "Client identity and live URLs are withheld under confidentiality. Architectural patterns and delivered capabilities are shared.",
      featured: true,
      accentColor: "from-emerald-500 to-teal-600",
    },
    {
      id: "enterprise-client-rbac-suite",
      slug: "enterprise-client-rbac-suite",
      title: "Multi-Tenant Client & Project Management SaaS",
      subtitle: "Granular RBAC Governance & Tamper-Evident Audit Architecture",
      category: "management-system",
      categoryLabel: "Enterprise SaaS",
      sector: "B2B Consulting & Operations SaaS",
      status: "confidential-production",
      statusLabel: "Production • Confidential (NDA)",
      year: "2026",
      client: "Confidential (International Consulting Group)",
      role: "Software Engineer & Technical Project Manager",
      ownership:
        "Led full-stack development and Agile sprint delivery, implementing role-based permission matrices, meeting coordination workflows, and email audit logging.",
      summary:
        "A secure enterprise SaaS platform enabling international consultants and project managers to govern client engagements, schedules, and traceable communications.",
      description:
        "Engineered a scalable multi-role client management platform for distributed consulting teams. Implemented strict Role-Based Access Control (RBAC), automated meeting coordination, and a tamper-evident email audit engine for regulatory compliance.",
      challenge:
        "Distributed consulting teams lacked strict role isolation between external consultants and internal managers, creating compliance risk and fragmented client communication records.",
      solution:
        "Designed a clean relational schema and RBAC middleware enforcing strict permission boundaries, paired with an automated scheduling hub and auditable email record ledger.",
      architectureLayers: [
        {
          layer: "Role-Scoped Web Portal",
          stack: "Next.js • TypeScript • Tailwind CSS",
          detail: "Dedicated workspaces tailored to Consultant, Technical Project Manager, and Administrator permissions.",
        },
        {
          layer: "RBAC & Audit Middleware",
          stack: "Node.js • PostgreSQL • Email Audit Engine",
          detail: "Enforces server-side authorization checks and logs every client communication event with timestamps.",
        },
        {
          layer: "Delivery Governance",
          stack: "Agile / Scrum • Technical Project Management",
          detail: "Delivered via structured bi-weekly sprints with acceptance criteria and regression verification.",
        },
      ],
      features: [
        "Fine-grained Role-Based Access Control (RBAC)",
        "Automated meeting scheduling & consultant calendar sync",
        "Custom email audit logging for full communication traceability",
        "Optimized relational PostgreSQL architecture for high concurrency",
      ],
      metrics: [
        { label: "Access Control", value: "Granular RBAC" },
        { label: "Compliance", value: "Email Audit Trail" },
        { label: "Delivery Model", value: "Agile / TPM" },
      ],
      tags: ["Enterprise SaaS", "RBAC", "TypeScript", "Node.js", "PostgreSQL", "Audit Engine", "Next.js"],
      relatedServiceSlug: "saas-mvp",
      ndaProtected: true,
      ndaNotice:
        "Client identity and live URLs are withheld under confidentiality.",
      featured: true,
      accentColor: "from-indigo-600 to-purple-600",
    },
    {
      id: "sk-projects-agency",
      slug: "sk-projects-agency",
      title: "SK PROJECTS Digital & Brand Architecture",
      subtitle: "Creative Agency Platform, Brand Systems & Technical Direction",
      category: "creative-agency",
      categoryLabel: "SK PROJECTS Agency",
      sector: "Creative & Technology Studio",
      status: "live",
      statusLabel: "Live Platform",
      year: "2026",
      client: "SK PROJECTS (skprojects.tech)",
      role: "Technical Lead & Co-Founder",
      ownership:
        "Co-founded the studio and directed web architecture, design system engineering, and technical positioning across digital and industrial brand engagements.",
      summary:
        "The flagship agency website and design platform showcasing multidisciplinary brand culture, web applications, and construction technology products.",
      description:
        "Directed the full technical and digital brand strategy for SK PROJECTS (skprojects.tech). Positioned as a focused creative and software engineering studio producing construction branding, high-visibility identity systems, and custom software infrastructure.",
      challenge:
        "Needed a cohesive digital flagship capable of communicating both high-precision software engineering and physical industrial brand craft to enterprise buyers.",
      solution:
        "Built a fast, Next.js-powered agency platform with reusable design tokens, structured service pathways, and clear consultation intake.",
      architectureLayers: [
        {
          layer: "Brand & Design System",
          stack: "Figma • Tailwind CSS • Modular Component Tokens",
          detail: "Unified typography, contrast rules, and visual language spanning web UI and print deliverables.",
        },
        {
          layer: "Edge Web Delivery",
          stack: "Next.js • TypeScript • SEO Metadata",
          detail: "Statically optimized routes engineered for fast initial paint and clean search crawlability.",
        },
        {
          layer: "Client Intake",
          stack: "Consultation Routing • Studio Retainer Model",
          detail: "Separates independent technical engagements from turnkey multi-disciplinary studio commissions.",
        },
      ],
      features: [
        "Modern industrial-minimalist aesthetic and performance architecture",
        "Integrated portfolio and client consultation intake pipelines",
        "Design systems spanning physical environmental graphics and digital UI",
        "Fast edge-rendered pages with structured metadata",
      ],
      metrics: [
        { label: "Platform Status", value: "Live" },
        { label: "Domain", value: "skprojects.tech" },
        { label: "Role", value: "Co-Founder & Lead" },
      ],
      tags: ["Next.js", "Tailwind CSS", "Brand Strategy", "Creative Agency", "Design Systems"],
      liveUrl: "https://skprojects.tech/",
      agencyAffiliation: "SK PROJECTS Flagship",
      relatedServiceSlug: "website-redesign",
      featured: true,
      accentColor: "from-amber-400 to-orange-500",
    },
    {
      id: "construction-branding-systems",
      slug: "construction-branding-systems",
      title: "Civil & Construction Brand Identity Suite",
      subtitle: "Site Hoardings, Equipment Livery & Public Bid Presentations",
      category: "construction-branding",
      categoryLabel: "Construction Branding",
      sector: "Civil Engineering & Contracting",
      status: "delivered",
      statusLabel: "Delivered • Studio Portfolio",
      year: "2025 - 2026",
      client: "Civil Engineering & Contracting Partners",
      role: "Lead Brand & Spatial Strategist",
      ownership:
        "Directed visual identity systems, print-ready 1:1 vector hoarding layouts, reflective fleet livery templates, and executive bid presentation systems via SK PROJECTS.",
      summary:
        "High-durability visual identity systems, site hoardings, machinery fleet graphics, and bid presentation decks for civil contractors.",
      description:
        "Delivered end-to-end industrial branding for contracting leaders. Developed modular acoustic hoarding graphics, high-visibility reflective vehicle livery, site safety sign frameworks, and executive bid proposal templates that communicate technical competence.",
      challenge:
        "Civil contractors often operate with inconsistent site signage, unbranded heavy plant fleets, and dated tender documents that understate their engineering capability.",
      solution:
        "Engineered a standardized physical-to-digital brand kit covering perimeter hoardings, machinery vinyl specifications, HSE wayfinding boards, and reusable tender pitch decks.",
      architectureLayers: [
        {
          layer: "Perimeter & Spatial Graphics",
          stack: "1:1 Vector CAD Specs • Weather-Rated Vinyl Guidelines",
          detail: "Modular hoarding panels engineered for high legibility across pedestrian and vehicular sightlines.",
        },
        {
          layer: "Fleet & Safety Wayfinding",
          stack: "Reflective Livery Templates • HSE Signage Frameworks",
          detail: "Consistent branding across heavy equipment, logistics vehicles, PPE boards, and site zoning.",
        },
        {
          layer: "Commercial Bid Collateral",
          stack: "Figma / InDesign Tender & Pitch Deck Systems",
          detail: "Structured proposal templates presenting methodology, safety posture, and project credentials clearly.",
        },
      ],
      features: [
        "Heavy plant machinery & vehicle fleet livery specs",
        "Modular construction site hoardings and perimeter wraps",
        "HSE-aligned safety and wayfinding signage frameworks",
        "Executive bid & tender presentation decks (InDesign / Figma)",
      ],
      metrics: [
        { label: "Production Specs", value: "1:1 Print Vectors" },
        { label: "Safety Alignment", value: "HSE Signage" },
        { label: "Delivered Via", value: "SK PROJECTS" },
      ],
      tags: ["Construction Branding", "Site Hoardings", "Fleet Livery", "Spatial Graphics", "Signage"],
      agencyAffiliation: "Delivered via SK PROJECTS",
      relatedServiceSlug: "construction-branding",
      featured: true,
      accentColor: "from-amber-500 to-yellow-600",
    },
  ] as Project[],

  // Professional Experience & International Contract Engagements (from updated ATS CV)
  timeline: [
    {
      period: "June 2026 – Present",
      title: "Software Engineer / Chief Technology Officer (CTO)",
      organization: "Nexucon",
      location: "Lagos, Nigeria",
      badge: "Executive Leadership",
      group: "experience",
      description:
        "Leading technical strategy, technology roadmap, system architecture, and engineering delivery for scalable digital solutions in the construction and infrastructure technology sector.",
      bullets: [
        "Lead the company's technical strategy, technology roadmap, system architecture, and engineering delivery.",
        "Oversee the design and development of scalable digital solutions within the construction and infrastructure technology sector.",
        "Drive digital transformation initiatives supporting operational efficiency, regulatory compliance, and data-driven decision-making.",
        "Establish engineering standards, architectural principles, security practices, and quality assurance processes.",
        "Oversee product development, system performance, technical innovation, and long-term platform scalability.",
      ],
    },
    {
      period: "2026",
      title: "Full-Stack Software Engineer",
      organization: "Civora",
      location: "Lagos, Nigeria",
      badge: "Construction Tech",
      group: "experience",
      description:
        "Designing and developing scalable web and mobile solutions within the construction and project management sector, applying AI and workflow automation to improve operational transparency.",
      bullets: [
        "Design and develop scalable web and mobile solutions within the construction and project management sector.",
        "Architect application components supporting workflow automation, operational transparency, and stakeholder collaboration.",
        "Apply artificial intelligence and automation principles to improve business processes and decision-making.",
        "Contribute to end-to-end software development, including requirements analysis, architecture, implementation, testing, and deployment.",
      ],
    },
    {
      period: "2026",
      title: "Full-Stack Software Engineer / Technical Project Manager",
      organization: "ORR Solutions",
      location: "Malta (Remote)",
      badge: "Enterprise Consulting",
      group: "experience",
      description:
        "Leading software engineering and technical project management within the business consulting and professional services sector, building scalable enterprise operations and CRM platforms.",
      bullets: [
        "Lead software engineering and technical project management activities within the business consulting and professional services sector.",
        "Design and develop scalable enterprise applications supporting business operations and client relationship management.",
        "Oversee system architecture, enterprise integrations, data management, and application security.",
        "Manage cloud infrastructure, deployment processes, quality assurance, and application performance.",
      ],
    },
    {
      period: "December 2026 – Present",
      title: "Full-Stack Software Engineer / Technical Lead",
      organization: "Her Artsy Social! — SpotlightGo!",
      location: "United States (Remote)",
      badge: "International Contract",
      group: "international",
      description:
        "Leading software engineering, product enhancement, and technical delivery within the digital marketplace and creative experiences sector.",
      bullets: [
        "Lead software engineering, product enhancement, and technical delivery within the digital marketplace and creative experiences sector.",
        "Oversee frontend and backend development, system integrations, and architectural improvements.",
        "Manage cloud infrastructure, application deployments, and production environment stability.",
        "Establish quality assurance, security validation, and performance optimization practices.",
      ],
    },
    {
      period: "July 2026 – Present",
      title: "Software Engineer / Technical Solutions Architect",
      organization: "The Pot Unlimited",
      location: "United States (Remote)",
      badge: "International Contract • Fintech",
      group: "international",
      description:
        "Contributing to solution architecture, technical strategy, and software development within the financial technology sector with strict standards for data integrity and security.",
      bullets: [
        "Contribute to solution architecture, technical strategy, and software development within the financial technology sector.",
        "Design secure, scalable, and maintainable software architectures aligned with business and operational requirements.",
        "Establish technical standards for data integrity, application security, system reliability, and scalability.",
        "Define infrastructure, system integration, and deployment strategies to support long-term product growth.",
      ],
    },
    {
      period: "December 2026 – Present",
      title: "Software Engineer — Application Security & Remediation",
      organization: "Khrimisay",
      location: "Remote",
      badge: "International Contract • Security",
      group: "international",
      description:
        "Conducting application security assessments, technical audits, and structured vulnerability remediation across enterprise software systems.",
      bullets: [
        "Conduct application security assessments, technical audits, and vulnerability remediation across enterprise software systems.",
        "Evaluate software architecture, application security controls, and engineering practices against established security standards.",
        "Implement security-focused engineering practices, automated testing, and regression validation processes.",
        "Produce technical assessment reports, security documentation, and recommendations for continuous improvement.",
      ],
    },
    {
      period: "July 2021 – August 2026",
      title: "Bachelor of Technology (B.Tech.), Project Management Technology",
      organization: "Lagos State University",
      location: "Lagos, Nigeria",
      badge: "Education",
      group: "education",
      description:
        "Bachelor of Technology in Project Management Technology, uniting formal project governance with full-stack software engineering and technical leadership.",
    },
    {
      period: "January 2019 – September 2021",
      title: "National Diploma (ND), Software Engineering",
      organization: "Daleware Institute of Technology",
      location: "Lagos, Nigeria",
      badge: "Education",
      group: "education",
      description:
        "Foundational diploma in Software Engineering covering core programming, database systems, web development, and software design principles.",
    },
  ] as TimelineItem[],
};

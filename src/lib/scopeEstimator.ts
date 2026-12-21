export type ProjectTypeId =
  | "saas-mvp"
  | "construction-tech"
  | "custom-software"
  | "mobile-app"
  | "ai-automation"
  | "website-redesign"
  | "software-audit";

export type ComplexityLevel = "standard" | "advanced" | "enterprise";

export type CapabilityId =
  | "rbac"
  | "integrations"
  | "chatops"
  | "billing"
  | "ai_pipeline"
  | "offline_mobile"
  | "migration";

export interface EstimatorInput {
  projectType: ProjectTypeId;
  complexity: ComplexityLevel;
  capabilities: CapabilityId[];
}

export interface ScopeEstimateResult {
  tierName: string;
  tierBadge: string;
  indicativeSprints: string;
  recommendedModel: string;
  inquiryServiceSlug: string;
  assumptions: string[];
  summaryPoints: string[];
}

export const PROJECT_TYPES: {
  id: ProjectTypeId;
  label: string;
  baseWeight: number;
  serviceSlug: string;
}[] = [
  { id: "saas-mvp", label: "SaaS Platform / MVP", baseWeight: 3, serviceSlug: "saas-mvp" },
  { id: "construction-tech", label: "Construction Intelligence / Field System", baseWeight: 4, serviceSlug: "construction-tech" },
  { id: "custom-software", label: "Custom Internal Operations Portal", baseWeight: 3, serviceSlug: "saas-mvp" },
  { id: "mobile-app", label: "Mobile App / Field Companion", baseWeight: 3, serviceSlug: "mobile-app" },
  { id: "ai-automation", label: "AI & Workflow Automation", baseWeight: 2, serviceSlug: "ai-automation" },
  { id: "website-redesign", label: "Commercial Website & Conversion Redesign", baseWeight: 2, serviceSlug: "website-redesign" },
  { id: "software-audit", label: "Software Audit & Codebase Rescue", baseWeight: 1, serviceSlug: "software-audit" },
];

export const COMPLEXITY_LEVELS: {
  id: ComplexityLevel;
  label: string;
  description: string;
  multiplier: number;
}[] = [
  {
    id: "standard",
    label: "Standard",
    description: "Focused single-team workflow with clear core screens.",
    multiplier: 1.0,
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "Multiple user roles, third-party APIs, and automated reporting.",
    multiplier: 1.35,
  },
  {
    id: "enterprise",
    label: "Enterprise / Multi-Tenant",
    description: "Strict RBAC, audit logging, hardware/BIM telemetry, or multi-org governance.",
    multiplier: 1.75,
  },
];

export const CAPABILITY_OPTIONS: {
  id: CapabilityId;
  label: string;
  weight: number;
}[] = [
  { id: "rbac", label: "Multi-role permissions (RBAC) & audit trail", weight: 1.5 },
  { id: "integrations", label: "3rd-party / hardware / BIM API integrations", weight: 2.0 },
  { id: "chatops", label: "WhatsApp / Telegram field reporting bots", weight: 1.5 },
  { id: "billing", label: "Stripe / Paystack subscriptions & invoicing", weight: 1.5 },
  { id: "ai_pipeline", label: "Evaluated LLM / n8n automation workflows", weight: 1.5 },
  { id: "offline_mobile", label: "Offline-resilient mobile or PWA sync", weight: 2.0 },
  { id: "migration", label: "Legacy codebase or data migration", weight: 1.5 },
];

export function calculateScopeEstimate(input: EstimatorInput): ScopeEstimateResult {
  const typeConfig =
    PROJECT_TYPES.find((t) => t.id === input.projectType) || PROJECT_TYPES[0];
  const complexityConfig =
    COMPLEXITY_LEVELS.find((c) => c.id === input.complexity) || COMPLEXITY_LEVELS[0];

  const uniqueCaps = Array.from(new Set(input.capabilities));
  const selectedCapabilities = CAPABILITY_OPTIONS.filter((c) =>
    uniqueCaps.includes(c.id)
  );
  const featureWeight = selectedCapabilities.reduce((sum, cap) => sum + cap.weight, 0);
  const score = Math.round((typeConfig.baseWeight + featureWeight) * complexityConfig.multiplier * 10) / 10;

  let tierName: string;
  let tierBadge: string;
  let indicativeSprints: string;
  let recommendedModel: string;

  if (score <= 3.5) {
    tierName = "Tier 1 — Focused Diagnostic or Rapid Sprint";
    tierBadge = "Lightweight Scope";
    indicativeSprints = "1 – 2 weeks (1 Sprint)";
    recommendedModel = "Paid Technical Diagnostic or Targeted Engineering Sprint";
  } else if (score <= 7.5) {
    tierName = "Tier 2 — Core MVP / Commercial Launch Build";
    tierBadge = "Standard Delivery";
    indicativeSprints = "3 – 6 weeks (2 – 3 Sprints)";
    recommendedModel = "Milestone-Based Delivery (Direct, Upwork, or SK PROJECTS)";
  } else if (score <= 12.5) {
    tierName = "Tier 3 — Multi-Role Production Platform";
    tierBadge = "Advanced Architecture";
    indicativeSprints = "6 – 10 weeks (3 – 5 Sprints)";
    recommendedModel = "Paid Diagnostic followed by Phased Milestone Delivery";
  } else {
    tierName = "Tier 4 — Enterprise Multi-Tenant & Telemetry Ecosystem";
    tierBadge = "Enterprise Scale";
    indicativeSprints = "10+ weeks (Phased Releases)";
    recommendedModel = "Architecture Blueprint + Phased Milestones / Fractional CTO";
  }

  const summaryPoints = [
    `Primary focus: ${typeConfig.label}`,
    `Complexity profile: ${complexityConfig.label}`,
    selectedCapabilities.length > 0
      ? `Selected capabilities (${selectedCapabilities.length}): ${selectedCapabilities.map((c) => c.label).join("; ")}`
      : "No add-on capabilities selected yet (core foundation only)",
  ];

  const assumptions = [
    "Qualitative scope tier only — not a binding quote, fixed price, or delivery guarantee.",
    "Excludes third-party cloud hosting, LLM token usage, payment gateway fees, and app-store fees.",
    "Exact budget, timeline, IP transfer, and maintenance terms are finalized after a written scope review.",
  ];

  return {
    tierName,
    tierBadge,
    indicativeSprints,
    recommendedModel,
    inquiryServiceSlug: typeConfig.serviceSlug,
    assumptions,
    summaryPoints,
  };
}

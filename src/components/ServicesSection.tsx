"use client";

import { useState } from "react";
import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import { PillButton, SectionEyebrow, FourPointStar } from "@/components/IgnitexUI";
import { MaskedReveal } from "@/components/IgnitexMotion";
import {
  HardHat,
  LayoutDashboard,
  Palette,
  Cpu,
  ChevronRight,
  Clock,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

const SERVICE_HREF_MAP: Record<string, string> = {
  "construction-tech-systems": "/services/construction-technology",
  "construction-branding": "/workflow/construction-branding",
  "enterprise-saas-rbac": "/services/saas-development",
  "ai-automation-agents": "/services/ai-automation",
};

const SERVICE_META: Record<string, { cadence: string; tag: string; spec: string[] }> = {
  "construction-tech-systems": {
    cadence: "4 – 12 weeks",
    tag: "BIM & Field Telemetry",
    spec: ["Trimble Connect API", "PUNDIT PL 200 NDT", "GPR Subsurface Sync", "Multi-Tenant Oversight"],
  },
  "construction-branding": {
    cadence: "2 – 6 weeks",
    tag: "SK PROJECTS Spatial",
    spec: ["1:1 Vector Hoardings", "Reflective Fleet Livery", "HSE Safety Signage", "Public Tender Decks"],
  },
  "enterprise-saas-rbac": {
    cadence: "4 – 10 weeks",
    tag: "Enterprise Architecture",
    spec: ["Granular RBAC Matrix", "PostgreSQL + Prisma", "Tamper-Evident Audit", "CI/CD Cloud Delivery"],
  },
  "ai-automation-agents": {
    cadence: "2 – 5 weeks",
    tag: "AI & Chat-Ops",
    spec: ["WhatsApp / Telegram Bots", "OpenAI & Gemini APIs", "n8n Webhook Pipelines", "Automated PDF Digests"],
  },
};

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const iconMap: Record<string, LucideIcon> = {
    HardHat,
    LayoutDashboard,
    Palette,
    Cpu,
  };

  const activeService = portfolioConfig.services[activeIndex];
  const ActiveIcon = iconMap[activeService.iconName] || Cpu;
  const activeHref = SERVICE_HREF_MAP[activeService.id] || "/services";
  const activeMeta = SERVICE_META[activeService.id] || {
    cadence: "2 – 8 weeks",
    tag: "Custom Engineering",
    spec: activeService.deliverables,
  };

  return (
    <section
      id="services"
      className="bg-ignitex-noise text-white py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Top Row: Eyebrow Left + Oversized Mixed-Font H2 Right */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start pb-14 sm:pb-20">
          <div className="lg:col-span-5 pt-2">
            <SectionEyebrow theme="dark">What I craft</SectionEyebrow>
          </div>
          <div className="lg:col-span-7">
            <MaskedReveal>
              <h2 className="text-4xl sm:text-6xl lg:text-[84px] font-medium leading-[1.06] tracking-[-0.04em] text-white">
                Solutions that{" "}
                <span className="font-script text-[1.08em] font-normal leading-[0.8] px-1">
                  Drive
                </span>{" "}
                <br className="hidden sm:block" />
                results
              </h2>
            </MaskedReveal>
          </div>
        </div>

        {/* Bottom Row: Interactive 4-Row Tab List Left + Dark Detail Card Right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Interactive List */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div role="tablist" aria-label="Core engineering services">
              {portfolioConfig.services.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`group flex w-full items-center justify-between gap-4 border-b py-6 text-left transition-all ${
                      isActive
                        ? "border-white text-white"
                        : "border-white/10 text-[#666666] hover:text-white/80 hover:border-white/30"
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-script text-2xl leading-none ${
                          isActive ? "text-white" : "text-[#666666]"
                        }`}
                      >
                        (0{index + 1})
                      </span>
                      <span className="text-lg sm:text-xl font-medium tracking-[-0.02em]">
                        {service.title}
                      </span>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
                        isActive
                          ? "bg-[#22252a] text-white"
                          : "bg-transparent text-transparent group-hover:text-white/60"
                      }`}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-10">
              <PillButton href="/services" variant="white">
                Explore all 8 services
              </PillButton>
            </div>
          </div>

          {/* Right Active Detail Card */}
          <div className="lg:col-span-7">
            <div
              key={activeService.id}
              className="rounded-[20px] border border-white/[0.08] bg-[#121417] p-6 sm:p-8 animate-ignitex-panel"
            >
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-stretch">
                {/* Card Left: Icon, Description, Deliverables, Cadence */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white">
                      <ActiveIcon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-white">
                      {activeService.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#aaa9ad] leading-relaxed">
                      {activeService.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-white/90"
                        >
                          <span className="mt-2 h-1 w-1 rounded-full bg-white shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="inline-flex items-center gap-2 text-xs text-[#aaa9ad]">
                      <Clock className="h-3.5 w-3.5 text-white" />
                      <span>Typical cycle: {activeMeta.cadence}</span>
                    </div>
                    <Link
                      href={activeHref}
                      className="inline-flex items-center gap-1 text-xs font-medium text-white hover:underline"
                    >
                      <span>Service details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Card Right: Monochrome Architectural Spec Panel */}
                <div className="md:col-span-5 flex flex-col justify-between rounded-[14px] border border-white/10 bg-[#080a0e] p-5 relative overflow-hidden min-h-[280px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/[0.04] blur-2xl"
                  />

                  <div className="flex items-center justify-between text-xs text-[#aaa9ad]">
                    <span className="font-script text-2xl text-white leading-none">
                      0{activeIndex + 1}
                    </span>
                    <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/80">
                      {activeMeta.tag}
                    </span>
                  </div>

                  <div className="my-6 space-y-2.5">
                    {activeMeta.spec.map((line) => (
                      <div
                        key={line}
                        className="flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-white/90"
                      >
                        <FourPointStar className="h-2.5 w-2.5 text-white/70" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#aaa9ad] border-t border-white/10 pt-3">
                    <span>Sunkanmi Olowonishaye</span>
                    <span className="text-white">Production Grade</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

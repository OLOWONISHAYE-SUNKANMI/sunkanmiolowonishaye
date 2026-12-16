"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  ShieldCheck,
  Radio,
  MessageSquare,
  FileText,
  ChevronRight,
  Database,
} from "lucide-react";

export default function SystemsDeepDive() {
  const [activePlatform, setActivePlatform] = useState<"telemetry" | "chatops" | "rbac">("telemetry");

  return (
    <section id="management-systems" className="relative border-b border-zinc-800/80 bg-zinc-950 py-20 sm:py-28 bg-dot-pattern">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>5+ Years • Construction &amp; SaaS Architecture</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl lg:text-5xl">
            Construction Intelligence &amp; Enterprise SaaS Patterns
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
            Production-proven engineering architectures built across 5+ years of CTO and full-stack leadership: real-world hardware telemetry pipelines, conversational field-reporting bots, and multi-tenant RBAC SaaS platforms.
          </p>
        </div>

        {/* Platform Selector Tabs */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-zinc-800 pb-4">
          <button
            onClick={() => setActivePlatform("telemetry")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
              activePlatform === "telemetry"
                ? "bg-cyan-500 text-zinc-950 shadow-lg shadow-cyan-500/20"
                : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Radio className="h-4 w-4" />
            <span>Construction Telemetry &amp; BIM Hub</span>
          </button>
          <button
            onClick={() => setActivePlatform("chatops")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
              activePlatform === "chatops"
                ? "bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20"
                : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>Field Chat-Ops &amp; Milestone SaaS</span>
          </button>
          <button
            onClick={() => setActivePlatform("rbac")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
              activePlatform === "rbac"
                ? "bg-indigo-500 text-zinc-100 shadow-lg shadow-indigo-500/20"
                : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Enterprise RBAC &amp; Audit SaaS</span>
          </button>
        </div>

        {/* Content Showcase */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Platform UI Architecture Display */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 shadow-2xl backdrop-blur-sm">
              {/* Window Bar */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-zinc-400">
                    {activePlatform === "telemetry"
                      ? "architecture / construction-telemetry-hub"
                      : activePlatform === "chatops"
                      ? "architecture / field-chatops-stream"
                      : "architecture / enterprise-rbac-audit"}
                  </span>
                </div>
                <span className="flex items-center gap-1.5 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  REFERENCE PATTERN
                </span>
              </div>

              {/* Dynamic Mockup View Based on Architecture */}
              {activePlatform === "telemetry" && (
                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                      <span className="text-[10px] text-zinc-400 uppercase font-mono">BIM Spatial Sync</span>
                      <div className="text-sm font-bold text-cyan-400 mt-1">Trimble API Ready</div>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                      <span className="text-[10px] text-zinc-400 uppercase font-mono">NDT Concrete</span>
                      <div className="text-sm font-bold text-amber-400 mt-1">UPV Scans Ingested</div>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                      <span className="text-[10px] text-zinc-400 uppercase font-mono">Subsurface GPR</span>
                      <div className="text-sm font-bold text-emerald-400 mt-1">Telemetry Parsed</div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-300 pb-3 border-b border-zinc-800/80">
                      <span>Automated Structural Compliance Stream</span>
                      <span className="text-[10px] font-mono text-cyan-400">REST &amp; Webhook Pipeline</span>
                    </div>
                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex items-center justify-between rounded-lg bg-zinc-900/60 p-2.5">
                        <div className="flex items-center gap-3">
                          <span className="h-2 w-2 rounded-full bg-cyan-400" />
                          <div>
                            <div className="font-semibold text-zinc-200">Structural Sector A — Ultrasonic Test</div>
                            <div className="text-[10px] text-zinc-400">Non-destructive pulse velocity verified &amp; logged to audit ledger</div>
                          </div>
                        </div>
                        <span className="rounded bg-zinc-800 px-2 py-1 font-mono text-[10px] text-zinc-300">
                          Verified
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-lg bg-zinc-900/60 p-2.5">
                        <div className="flex items-center gap-3">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          <div>
                            <div className="font-semibold text-zinc-200">Deck Section B — Subsurface Scan</div>
                            <div className="text-[10px] text-zinc-400">GPR rebar depth mapped &amp; linked to cloud BIM coordinates</div>
                          </div>
                        </div>
                        <span className="rounded bg-zinc-800 px-2 py-1 font-mono text-[10px] text-zinc-300">
                          Synced
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePlatform === "chatops" && (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-300 pb-3 border-b border-zinc-800/80">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-emerald-400" />
                        <span>Conversational Field Ingestion Webhook</span>
                      </div>
                      <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono text-emerald-400">
                        WhatsApp &amp; Telegram
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5 text-xs font-mono">
                      <div className="rounded-lg bg-zinc-900 p-2.5 text-zinc-300">
                        <span className="text-emerald-400 font-semibold">[Field Bot]</span>: &ldquo;Site Engineer: Concrete pour for Level 2 slab completed. Slump test confirmed with photo proof.&rdquo;
                      </div>
                      <div className="rounded-lg bg-zinc-900 p-2.5 text-zinc-300">
                        <span className="text-cyan-400 font-semibold">[Ingestion Engine]</span>: &rarr; Milestone logged in &lt;30s. Media archived. Progress updated to 78%.
                      </div>
                      <div className="rounded-lg bg-zinc-900 p-2.5 text-zinc-300">
                        <span className="text-amber-400 font-semibold">[Milestone Engine]</span>: Automated executive PDF report generated &amp; distributed to project stakeholders.
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                      <div className="text-zinc-400">Measured Adoption</div>
                      <div className="text-lg font-bold text-emerald-400 mt-1">98% Field Usage</div>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                      <div className="text-zinc-400">Milestone Reporting</div>
                      <div className="text-lg font-bold text-zinc-100 mt-1">100% Automated</div>
                    </div>
                  </div>
                </div>
              )}

              {activePlatform === "rbac" && (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-300 pb-3 border-b border-zinc-800/80">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-indigo-400" />
                        <span>Role-Based Access Control (RBAC) &amp; Audit Traceability</span>
                      </div>
                      <span className="font-mono text-[10px] text-zinc-400">Multi-Tenant SaaS</span>
                    </div>

                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex items-center justify-between rounded-lg bg-zinc-900/60 p-2.5">
                        <span className="text-zinc-200">Role: Field Consultant / Contractor</span>
                        <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-indigo-300 font-mono text-[10px]">Scoped Access</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-zinc-900/60 p-2.5">
                        <span className="text-zinc-200">Role: Technical Project Manager</span>
                        <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-indigo-300 font-mono text-[10px]">Schedule &amp; Budget Oversight</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-zinc-900/60 p-2.5">
                        <span className="text-zinc-200">Email &amp; Document Audit Engine</span>
                        <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-400 font-mono text-[10px]">Zero-Loss Logs</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom bar */}
              <div className="mt-4 rounded-lg bg-zinc-900/40 p-3 text-xs text-zinc-400 flex items-center justify-between">
                <span>Role: <strong>Chief Technology Officer (CTO) &amp; SaaS Architect</strong></span>
                <span className="text-cyan-400 font-mono text-[11px]">Clean Architecture • NDA Compliant</span>
              </div>
            </div>
          </div>

          {/* Right Column: Platform Deep-Dive Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {activePlatform === "telemetry" && (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                  <span>CTO Leadership • Construction Tech (NDA)</span>
                </div>
                <h3 className="text-2xl font-bold text-zinc-100">
                  Enterprise Construction Intelligence Platforms
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Architected and scaled cloud platforms that unify site inspection hardware, BIM spatial data, and regulatory oversight into a single real-time executive command center.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-400 shrink-0">
                      <Radio className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-200">Hardware &amp; NDT Device Pipelines</h4>
                      <p className="text-xs text-zinc-400">Experience integrating Trimble Connect, PUNDIT PL 200 ultrasonic concrete testers, and Ground-Penetrating Radar (GPR) into structured cloud workflows.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-400 shrink-0">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-200">100% Stakeholder Visibility</h4>
                      <p className="text-xs text-zinc-400">Delivers unalterable, real-time compliance audit trails that eliminate fragmented field spreadsheets and accelerate sign-off cycles.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activePlatform === "chatops" && (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span>CTO Leadership • Field SaaS (NDA)</span>
                </div>
                <h3 className="text-2xl font-bold text-zinc-100">
                  Field-First Construction Management SaaS
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Solved construction&apos;s toughest adoption bottleneck by turning everyday messaging apps into structured field reporting terminals backed by automated milestone engines.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400 shrink-0">
                      <MessageSquare className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-200">98% On-Site Adoption via Chat-Ops</h4>
                      <p className="text-xs text-zinc-400">Field teams submit updates and site photos directly via WhatsApp and Telegram webhooks—parsed into PostgreSQL in under 30 seconds.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400 shrink-0">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-200">100% Automated Milestone Reporting</h4>
                      <p className="text-xs text-zinc-400">Automatic generation and distribution of executive PDF progress and budget reports with zero manual data compilation.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activePlatform === "rbac" && (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
                  <span>Software Engineer &amp; TPM • Enterprise SaaS (NDA)</span>
                </div>
                <h3 className="text-2xl font-bold text-zinc-100">
                  Multi-Tenant Client &amp; Project Governance SaaS
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Built and managed enterprise client management software for distributed international teams, governing accounts, consultant schedules, and compliance records.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-300 shrink-0">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-200">Granular Role-Based Access Control</h4>
                      <p className="text-xs text-zinc-400">Strict separation of permissions across consultants, project managers, and enterprise administrators.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-300 shrink-0">
                      <Database className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-200">Zero-Loss Audit &amp; Traceability</h4>
                      <p className="text-xs text-zinc-400">Engineered tamper-evident email audit logging and optimized PostgreSQL record handling for regulatory compliance.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 border-t border-zinc-800 pt-6">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 hover:text-cyan-300"
              >
                <span>Inquire About Custom Platform Architecture</span>
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

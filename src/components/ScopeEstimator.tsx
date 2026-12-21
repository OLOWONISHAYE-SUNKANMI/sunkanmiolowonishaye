"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CAPABILITY_OPTIONS,
  COMPLEXITY_LEVELS,
  PROJECT_TYPES,
  calculateScopeEstimate,
  type CapabilityId,
  type ComplexityLevel,
  type ProjectTypeId,
} from "@/lib/scopeEstimator";
import { getInquiryHref } from "@/lib/routes";
import { trackLeadEvent } from "@/lib/analytics";
import { ArrowRight, CheckCircle2, Info, RotateCcw, Sliders } from "lucide-react";

export default function ScopeEstimator() {
  const [projectType, setProjectType] = useState<ProjectTypeId>("saas-mvp");
  const [complexity, setComplexity] = useState<ComplexityLevel>("standard");
  const [capabilities, setCapabilities] = useState<CapabilityId[]>(["rbac"]);
  const [hasInteracted, setHasInteracted] = useState(false);

  const toggleCapability = (id: CapabilityId) => {
    setHasInteracted(true);
    setCapabilities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const result = calculateScopeEstimate({
    projectType,
    complexity,
    capabilities,
  });

  const inquiryHref = getInquiryHref({
    serviceSlug: result.inquiryServiceSlug,
    source: "scope_estimator",
  });

  const handleProceedClick = () => {
    trackLeadEvent("calculator_completed", {
      project_type: projectType,
      complexity,
      tier: result.tierBadge,
      capability_count: capabilities.length,
    });
  };

  const handleReset = () => {
    setProjectType("saas-mvp");
    setComplexity("standard");
    setCapabilities([]);
    setHasInteracted(false);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Accessible Controls */}
      <div className="lg:col-span-7 space-y-8">
        {/* Step 1: Project Type */}
        <fieldset className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
          <legend className="px-2 text-xs font-bold uppercase tracking-wider text-amber-400">
            1. Primary Project Type
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {PROJECT_TYPES.map((item) => {
              const selected = projectType === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setProjectType(item.id);
                    setHasInteracted(true);
                  }}
                  className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    selected
                      ? "border-amber-400 bg-amber-500/15 text-amber-200"
                      : "border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 2: Complexity */}
        <fieldset className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
          <legend className="px-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
            2. Operational Complexity
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {COMPLEXITY_LEVELS.map((level) => {
              const selected = complexity === level.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setComplexity(level.id);
                    setHasInteracted(true);
                  }}
                  className={`rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    selected
                      ? "border-cyan-400 bg-cyan-500/15 text-zinc-100"
                      : "border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  <div className="text-xs font-bold">{level.label}</div>
                  <p className="mt-1 text-[11px] text-zinc-400 leading-relaxed">
                    {level.description}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 3: Capabilities */}
        <fieldset className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
          <legend className="px-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            3. Key Capabilities Needed (Optional)
          </legend>
          <div className="mt-3 space-y-2.5">
            {CAPABILITY_OPTIONS.map((cap) => {
              const checked = capabilities.includes(cap.id);
              return (
                <label
                  key={cap.id}
                  htmlFor={`cap-${cap.id}`}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-xs transition-colors ${
                    checked
                      ? "border-emerald-500/40 bg-emerald-500/10 text-zinc-100"
                      : "border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  <input
                    id={`cap-${cap.id}`}
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCapability(cap.id)}
                    className="h-4 w-4 rounded border-zinc-700 bg-zinc-950 text-amber-500 focus:ring-amber-400"
                  />
                  <span className="font-medium">{cap.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Right: Transparent Qualitative Output */}
      <div className="lg:col-span-5">
        <div
          aria-live="polite"
          className="sticky top-24 rounded-2xl border border-amber-500/30 bg-zinc-900/60 p-6 sm:p-7 space-y-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
              <Sliders className="h-3 w-3" />
              <span>{result.tierBadge}</span>
            </span>
            {hasInteracted && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-zinc-200"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-zinc-100 leading-snug">
              {result.tierName}
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Indicative qualitative sizing based on your selected architecture inputs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-800 bg-zinc-950/80 p-4 text-xs">
            <div>
              <span className="text-zinc-400 block">Indicative Delivery Horizon</span>
              <span className="mt-0.5 block font-mono text-sm font-bold text-cyan-400">
                {result.indicativeSprints}
              </span>
            </div>
            <div className="border-t border-zinc-800 pt-3">
              <span className="text-zinc-400 block">Recommended Engagement Model</span>
              <span className="mt-0.5 block font-semibold text-zinc-100">
                {result.recommendedModel}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-300">
              Scope Summary
            </h3>
            <ul className="mt-2 space-y-1.5">
              {result.summaryPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-xs text-zinc-300">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-300">
              <Info className="h-3.5 w-3.5 text-amber-400" />
              <span>Transparent Assumptions</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[11px] text-zinc-400 leading-relaxed">
              {result.assumptions.map((a) => (
                <li key={a}>• {a}</li>
              ))}
            </ul>
          </div>

          <Link
            href={inquiryHref}
            onClick={handleProceedClick}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/15"
          >
            <span>Request a Tailored Scope Review</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

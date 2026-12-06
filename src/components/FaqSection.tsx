"use client";

import { useState } from "react";
import { portfolioConfig } from "@/data/portfolioData";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { faqs } = portfolioConfig;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-zinc-800/80 bg-zinc-950 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Quick Answers &amp; Engagement Guide</span>
          </div>
          <h2
            id="faq-heading"
            className="mt-4 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
            Direct answers on construction technology systems, hardware telemetry integrations,
            project management workflows, and how to engage via Upwork or SK PROJECTS.
          </p>
        </div>

        {/* Semantic FAQ List (AEO & Accessibility Optimized) */}
        <dl className="mt-12 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 transition-colors hover:border-zinc-700"
              >
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400/90">
                        {faq.category}
                      </span>
                      <span className="text-sm font-semibold text-zinc-100 sm:text-base">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-amber-400" : ""
                      }`}
                    />
                  </button>
                </dt>
                {/* Keep answer in DOM for search & AI crawlers; animate visibility cleanly */}
                <dd
                  id={`faq-answer-${idx}`}
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-t border-zinc-800/60 px-5 pb-5 pt-3 text-xs leading-relaxed text-zinc-300 sm:px-6 sm:text-sm">
                    {faq.answer}
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Footer CTA inside FAQ */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/30 px-6 py-4">
          <p className="text-xs text-zinc-400 sm:text-sm">
            Have a specific architectural brief, IoT hardware integration, or branding scope?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>Start a Direct Conversation</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

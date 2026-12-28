"use client";

import { useState } from "react";
import { portfolioConfig } from "@/data/portfolioData";
import { ChevronDown, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { faqs } = portfolioConfig;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-zinc-800/80 bg-zinc-950 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Ignitex-Style 2-Column Sticky FAQ Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
                Common Questions
              </span>
              <h2
                id="faq-heading"
                className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-zinc-100 sm:text-4xl leading-tight"
              >
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                Direct answers on construction technology systems, SaaS architecture, project management workflows, and engagement models.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>Ask a Specific Question</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Numbered Hairline Accordion */}
          <div className="lg:col-span-8">
            <dl className="divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                const num = `0${idx + 1}`;
                return (
                  <div key={faq.question} className="py-2">
                    <dt>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${idx}`}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs font-bold text-amber-400/90 shrink-0">
                            {num}
                          </span>
                          <div>
                            <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                              {faq.category}
                            </span>
                            <span className="mt-0.5 block text-sm font-bold text-zinc-100 sm:text-base">
                              {faq.question}
                            </span>
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-amber-400" : ""
                          }`}
                        />
                      </button>
                    </dt>
                    <dd
                      id={`faq-answer-${idx}`}
                      className={`overflow-hidden transition-all duration-200 ${
                        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pb-5 pl-8 pr-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                        {faq.answer}
                      </div>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { portfolioConfig } from "@/data/portfolioData";
import { PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { ChevronDown } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { faqs } = portfolioConfig;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#f5f5f5] text-[#05080c] border-t border-[#e5e5e5] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionEyebrow theme="light">Common questions</SectionEyebrow>
            <h2
              id="faq-heading"
              className="mt-5 text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.08] tracking-[-0.04em] text-[#05080c]"
            >
              Answers that{" "}
              <span className="font-script text-[1.12em] font-normal leading-[0.8] px-1">
                Clarify
              </span>{" "}
              scope
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5b5b5b] leading-relaxed">
              Direct answers on construction technology systems, SaaS architecture, project management workflows, and engagement models.
            </p>
            <div className="mt-7">
              <PillButton href="#contact" variant="black">
                Ask a specific question
              </PillButton>
            </div>
          </div>

          {/* Right Numbered Hairline Accordion */}
          <div className="lg:col-span-8">
            <dl className="divide-y divide-[#dcdcdc] border-t border-b border-[#dcdcdc]">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                const num = `(0${idx + 1})`;
                return (
                  <div key={faq.question} className="py-2">
                    <dt>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${idx}`}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05080c] rounded-lg"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-script text-2xl text-[#5b5b5b] shrink-0">
                            {num}
                          </span>
                          <div>
                            <span className="block text-[11px] font-medium uppercase tracking-wider text-[#5b5b5b]">
                              {faq.category}
                            </span>
                            <span className="mt-0.5 block text-base sm:text-lg font-medium tracking-[-0.02em] text-[#05080c]">
                              {faq.question}
                            </span>
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#5b5b5b] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#05080c]" : ""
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
                      <div className="pb-6 pl-12 pr-4 text-sm sm:text-[15px] leading-relaxed text-[#5b5b5b]">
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

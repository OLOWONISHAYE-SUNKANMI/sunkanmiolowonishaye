import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { getPublishedInsights } from "@/data/insightsData";
import { getInquiryHref } from "@/lib/routes";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { MaskedReveal, StaggerReveal } from "@/components/IgnitexMotion";
import { ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering Insights & Architecture Guides",
  description:
    "Practical technical guides by Sunkanmi Olowonishaye covering SaaS MVP architecture, construction field-reporting automation, codebase rescue checklists, and production AI workflow guardrails.",
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsHubPage() {
  const articles = getPublishedInsights();
  const articleCount = String(articles.length).padStart(2, "0");

  return (
    <div className="flex min-h-screen flex-col bg-[#05080c] text-white">
      <BreadcrumbJsonLd items={[{ name: "Insights", path: "/insights" }]} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 01. Ignitex Dark Editorial Hero */}
        <section className="relative overflow-hidden bg-ignitex-noise text-white pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
            {/* Top 3-Column Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 text-sm tracking-[-0.02em] pb-10 sm:pb-14 border-b border-white/10">
              <div>
                <SectionEyebrow theme="dark">Technical Insights &amp; Playbooks</SectionEyebrow>
              </div>
              <div className="sm:text-center text-[#aaa9ad]">
                ({articleCount} Published Guides)
              </div>
              <div className="sm:text-right text-[#aaa9ad]">
                Architecture &bull; Construction Tech &bull; SaaS
              </div>
            </div>

            {/* Oversized Mixed-Font Lockup */}
            <div className="pt-10 sm:pt-14">
              <MaskedReveal>
                <h1 className="select-none">
                  <span className="block text-[clamp(3.25rem,11vw,9.5rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#f0f0f0]">
                    Engineering
                  </span>
                  <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 -mt-2 sm:-mt-5">
                    <span className="font-script text-[clamp(4.5rem,14vw,13rem)] leading-[0.8] tracking-[-0.03em] text-[#aaa9ad]">
                      Journal
                    </span>
                  </span>
                </h1>
              </MaskedReveal>
            </div>

            {/* Bottom Split */}
            <div className="mt-12 sm:mt-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-start gap-3 max-w-2xl">
                <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
                <p className="text-base sm:text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-white/90">
                  Practical, field-tested guidance on scoping SaaS MVPs, automating construction operations, rescuing stalled codebases, and deploying reliable AI workflows.
                </p>
              </div>

              <div className="shrink-0">
                <PillButton
                  href={getInquiryHref({ source: "insights_hub_hero" })}
                  variant="white"
                >
                  Discuss your architecture
                </PillButton>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Light Editorial Article Grid */}
        <section className="bg-[#f5f5f5] text-[#05080c] py-20 sm:py-28 border-b border-[#e5e5e5]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {articles.map((article, idx) => (
                <StaggerReveal key={article.slug} delayMs={idx * 70}>
                  <article className="group h-full flex flex-col justify-between rounded-[20px] border border-[#e5e5e5] bg-white p-7 sm:p-9 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#e5e5e5] text-xs text-[#5b5b5b]">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-script text-2xl text-[#05080c]">
                            (0{idx + 1})
                          </span>
                          <span className="rounded-full border border-[#e5e5e5] bg-[#f5f5f5] px-3 py-0.5 text-[11px] font-medium text-[#05080c]">
                            {article.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[11px]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {article.publishedAt}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {article.readingTime}
                          </span>
                        </div>
                      </div>

                      <h2 className="mt-5 text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#05080c] leading-snug group-hover:underline decoration-[#05080c]/30 underline-offset-4">
                        <Link href={`/insights/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h2>

                      <p className="mt-3 text-sm text-[#5b5b5b] leading-relaxed">
                        {article.description}
                      </p>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#e5e5e5] flex items-center justify-between gap-4">
                      <Link
                        href={`/insights/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#05080c] hover:opacity-70 transition-opacity"
                      >
                        <span>Read Guide</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href={`/services/${article.relatedServiceSlug}`}
                        className="inline-flex items-center gap-1 text-xs text-[#5b5b5b] hover:text-[#05080c] transition-colors"
                      >
                        <span>Related Service</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </StaggerReveal>
              ))}
            </div>

            {/* Bottom Dark Conversion Banner */}
            <div className="mt-16 rounded-[20px] bg-ignitex-noise text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border border-white/10">
              <div className="max-w-xl">
                <SectionEyebrow theme="dark">Direct technical advisory</SectionEyebrow>
                <h2 className="mt-4 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-white leading-tight">
                  Have a specific architecture or{" "}
                  <span className="font-script text-[1.15em] font-normal">
                    Delivery
                  </span>{" "}
                  challenge?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#aaa9ad] leading-relaxed">
                  Send your brief and get a direct technical perspective from Sunkanmi Olowonishaye within 24 hours.
                </p>
              </div>
              <PillButton
                href={getInquiryHref({ source: "insights_hub" })}
                variant="white"
              >
                Start a project inquiry
              </PillButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

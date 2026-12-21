import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { getPublishedInsights } from "@/data/insightsData";
import { getInquiryHref } from "@/lib/routes";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";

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

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <BreadcrumbJsonLd items={[{ name: "Insights", path: "/insights" }]} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Header */}
        <section className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24 bg-grid-pattern">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Technical Insights &amp; Playbooks</span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
              Architecture Notes for Founders &amp; Construction Leaders
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
              Practical, field-tested guidance on scoping SaaS MVPs, automating construction operations, rescuing stalled codebases, and deploying reliable AI workflows.
            </p>
          </div>
        </section>

        {/* Article List */}
        <section className="py-16 sm:py-20 border-b border-zinc-800/80">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {articles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-7 transition-all hover:border-amber-500/40 hover:bg-zinc-900/70"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-300">
                        {article.category}
                      </span>
                      <div className="flex items-center gap-3 text-[11px] text-zinc-400">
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

                    <h2 className="mt-4 text-xl font-bold text-zinc-100 leading-snug group-hover:text-amber-400 transition-colors">
                      <Link href={`/insights/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {article.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href={`/services/${article.relatedServiceSlug}`}
                      className="text-[11px] text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      Related Service &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-14 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-zinc-900 to-cyan-500/10 p-7 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-xl font-bold text-zinc-100">
                  Have a specific architecture or delivery challenge?
                </h2>
                <p className="mt-1.5 text-sm text-zinc-300 max-w-xl">
                  Send your brief and get a direct technical perspective from Sunkanmi Olowonishaye within 24 hours.
                </p>
              </div>
              <Link
                href={getInquiryHref({ source: "insights_hub" })}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors"
              >
                <span>Start a Project Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

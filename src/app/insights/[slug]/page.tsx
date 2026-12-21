import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { getInsightBySlug, getPublishedInsights } from "@/data/insightsData";
import { getServiceBySlug } from "@/data/servicesData";
import { portfolioConfig } from "@/data/portfolioData";
import { getInquiryHref } from "@/lib/routes";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Lightbulb,
} from "lucide-react";

export function generateStaticParams() {
  return getPublishedInsights().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/insights/${article.slug}`,
    },
    openGraph: {
      title: `${article.title} | Sunkanmi Olowonishaye`,
      description: article.description,
      url: `${portfolioConfig.siteUrl}/insights/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [portfolioConfig.personal.name],
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedService = getServiceBySlug(article.relatedServiceSlug);
  const relatedProject = portfolioConfig.projects.find(
    (p) => p.slug === article.relatedProjectSlug
  );
  const inquiryHref = getInquiryHref({
    serviceSlug: article.inquiryServiceSlug,
    projectSlug: article.relatedProjectSlug,
    source: `insight_${article.slug}`,
  });

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `${portfolioConfig.siteUrl}/insights/${article.slug}`,
    author: {
      "@type": "Person",
      "@id": `${portfolioConfig.siteUrl}/#person`,
      name: portfolioConfig.personal.name,
      url: portfolioConfig.siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: portfolioConfig.personal.name,
      url: portfolioConfig.siteUrl,
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ]}
      />
      <Navbar />

      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Insights</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-zinc-400">
              <Calendar className="h-3.5 w-3.5" />
              Updated {article.updatedAt}
            </span>
            <span className="inline-flex items-center gap-1 text-zinc-400">
              <Clock className="h-3.5 w-3.5" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
            {article.description}
          </p>

          <div className="mt-4 text-xs text-zinc-400 border-b border-zinc-800 pb-6">
            Written by{" "}
            <Link href="/about" className="text-zinc-200 font-semibold hover:text-amber-400">
              {portfolioConfig.personal.name}
            </Link>{" "}
            • Construction &amp; Enterprise SaaS CTO
          </div>

          {/* Executive Key Takeaways */}
          <div className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Lightbulb className="h-4 w-4" />
              <span>Key Takeaways</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Sections */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-100">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Related Service & Case Study Internal Links */}
          <div className="mt-12 pt-8 border-t border-zinc-800 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedService && (
              <Link
                href={`/services/${relatedService.slug}`}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-amber-500/40 transition-colors"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                  Related Service
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-zinc-100 group-hover:text-amber-400">
                  {relatedService.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-zinc-300">
                  Explore Service Scope <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            )}

            {relatedProject && (
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-cyan-500/40 transition-colors"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                  Related Case Study
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-zinc-100 group-hover:text-cyan-300">
                  {relatedProject.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-zinc-300">
                  Read Architecture Case Study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            )}
          </div>

          {/* Contextual Conversion Banner */}
          <div className="mt-8 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-zinc-900 to-cyan-500/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <h2 className="text-lg font-bold text-zinc-100">
                Applying this to an active build?
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-zinc-300">
                Discuss your requirements directly with Sunkanmi Olowonishaye.
              </p>
            </div>
            <Link
              href={inquiryHref}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

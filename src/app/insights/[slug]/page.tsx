import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { getInsightBySlug, getPublishedInsights } from "@/data/insightsData";
import { getServiceBySlug } from "@/data/servicesData";
import { portfolioConfig } from "@/data/portfolioData";
import { getInquiryHref } from "@/lib/routes";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { MaskedReveal, StaggerReveal } from "@/components/IgnitexMotion";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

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
  const moreArticles = getPublishedInsights()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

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
    <div className="flex min-h-screen flex-col bg-[#05080c] text-white">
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

      <main id="main-content" className="flex-1">
        {/* 01. Ignitex Dark Editorial Article Hero */}
        <section className="relative overflow-hidden bg-ignitex-noise text-white pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
            {/* Top 3-Column Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 text-sm tracking-[-0.02em] pb-10 sm:pb-12 border-b border-white/10">
              <div>
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to All Insights</span>
                </Link>
              </div>
              <div className="sm:text-center text-[#aaa9ad]">
                {article.category}
              </div>
              <div className="sm:text-right flex sm:justify-end items-center gap-4 text-[#aaa9ad]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Updated {article.updatedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readingTime}
                </span>
              </div>
            </div>

            {/* Article Headline */}
            <div className="pt-10 sm:pt-14 max-w-5xl">
              <div className="mb-5">
                <SectionEyebrow theme="dark">Engineering Guide</SectionEyebrow>
              </div>
              <MaskedReveal>
                <h1 className="text-3xl sm:text-5xl lg:text-[64px] font-medium leading-[1.06] tracking-[-0.04em] text-white">
                  {article.title}
                </h1>
              </MaskedReveal>
            </div>

            {/* Bottom Split: Lead Summary Left + Author Chip Right */}
            <div className="mt-10 sm:mt-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-start gap-3 max-w-2xl">
                <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
                <p className="text-base sm:text-lg text-[#aaa9ad] leading-relaxed">
                  {article.description}
                </p>
              </div>

              <Link
                href="/about"
                className="group inline-flex items-center gap-3.5 rounded-full border border-white/15 bg-[#121417] pl-2 pr-5 py-2 hover:border-white/40 transition-colors shrink-0 w-fit"
              >
                <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/15 shrink-0">
                  <Image
                    src="/images/sunkanmi-hero.jpg"
                    alt={portfolioConfig.personal.name}
                    fill
                    sizes="40px"
                    className="object-cover object-top grayscale"
                  />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-sm font-medium text-white group-hover:underline">
                    {portfolioConfig.personal.name}
                  </div>
                  <div className="text-[11px] text-[#aaa9ad]">
                    Construction &amp; Enterprise SaaS CTO
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 02. Light Editorial Reading Canvas */}
        <section className="bg-white text-[#05080c] py-16 sm:py-24 border-b border-[#e5e5e5]">
          <article className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
              {/* Left Sticky Key Takeaways Sidebar */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <StaggerReveal>
                  <div className="rounded-[20px] bg-[#f5f5f5] p-6 sm:p-8 border border-[#e5e5e5]">
                    <SectionEyebrow theme="light">Key Takeaways</SectionEyebrow>
                    <ul className="mt-5 space-y-4">
                      {article.keyTakeaways.map((point, idx) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-[#05080c] leading-relaxed"
                        >
                          <span className="font-script text-2xl text-[#5b5b5b] leading-none shrink-0">
                            (0{idx + 1})
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerReveal>

                <div className="rounded-[20px] bg-ignitex-noise text-white p-6 sm:p-7 border border-white/10">
                  <div className="text-xs uppercase tracking-widest text-[#aaa9ad]">
                    Applying this to a build?
                  </div>
                  <h2 className="mt-2.5 text-xl font-medium tracking-[-0.02em] text-white">
                    Discuss your architecture directly with Sunkanmi.
                  </h2>
                  <div className="mt-6">
                    <PillButton href={inquiryHref} variant="white">
                      Discuss your project
                    </PillButton>
                  </div>
                </div>
              </aside>

              {/* Right Main Editorial Body */}
              <div className="lg:col-span-8 lg:pl-6 space-y-12">
                {article.sections.map((section, idx) => (
                  <StaggerReveal key={section.heading} delayMs={idx * 50}>
                    <section className="border-b border-[#e5e5e5] pb-10 last:border-b-0 last:pb-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-script text-3xl text-[#5b5b5b] leading-none shrink-0">
                          (0{idx + 1})
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#05080c] leading-snug">
                          {section.heading}
                        </h2>
                      </div>

                      <div className="mt-5 space-y-4 text-base sm:text-[17px] leading-[1.75] text-[#444448]">
                        {section.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>

                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="mt-6 space-y-3 rounded-[16px] border border-[#e5e5e5] bg-[#f5f5f5] p-6">
                          {section.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-3 text-sm sm:text-[15px] text-[#05080c] leading-relaxed"
                            >
                              <FourPointStar className="h-3 w-3 shrink-0 text-[#05080c] mt-1.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  </StaggerReveal>
                ))}

                {/* Related Service & Case Study Cards */}
                <div className="pt-6 border-t border-[#e5e5e5] grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {relatedService && (
                    <Link
                      href={`/services/${relatedService.slug}`}
                      className="group rounded-[20px] border border-[#e5e5e5] bg-[#f5f5f5] p-6 hover:border-[#05080c] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#5b5b5b]">
                          Related Service
                        </span>
                        <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-[#05080c] group-hover:underline">
                          {relatedService.title}
                        </h3>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#05080c]">
                        <span>Explore Service Scope</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  )}

                  {relatedProject && (
                    <Link
                      href={`/projects/${relatedProject.slug}`}
                      className="group rounded-[20px] border border-[#e5e5e5] bg-[#f5f5f5] p-6 hover:border-[#05080c] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#5b5b5b]">
                          Related Case Study
                        </span>
                        <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-[#05080c] group-hover:underline">
                          {relatedProject.title}
                        </h3>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#05080c]">
                        <span>Read Architecture Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* 03. Dark More Insights Strip */}
        {moreArticles.length > 0 && (
          <section className="bg-ignitex-noise text-white py-20 sm:py-24">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-10">
                <div>
                  <SectionEyebrow theme="dark">Continue reading</SectionEyebrow>
                  <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
                    More from the{" "}
                    <span className="font-script text-[1.15em] font-normal">
                      Journal
                    </span>
                  </h2>
                </div>
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-1.5 text-sm text-[#aaa9ad] hover:text-white transition-colors"
                >
                  <span>View all insights</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {moreArticles.map((item, idx) => (
                  <Link
                    key={item.slug}
                    href={`/insights/${item.slug}`}
                    className="group rounded-[20px] border border-white/[0.08] bg-[#121417] p-6 sm:p-7 hover:border-white/30 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#aaa9ad]">
                        <span className="font-script text-2xl text-white">
                          (0{idx + 1})
                        </span>
                        <span>{item.readingTime}</span>
                      </div>
                      <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-white group-hover:underline decoration-white/30 underline-offset-4">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm text-[#aaa9ad] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

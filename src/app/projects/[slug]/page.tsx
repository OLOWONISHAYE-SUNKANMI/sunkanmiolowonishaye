import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { portfolioConfig } from "@/data/portfolioData";
import { getInquiryHref } from "@/lib/routes";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";

export function generateStaticParams() {
  return portfolioConfig.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioConfig.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: `${project.summary} Role: ${project.role}. Sector: ${project.sector}.`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Sunkanmi Olowonishaye`,
      description: project.summary,
      url: `${portfolioConfig.siteUrl}/projects/${project.slug}`,
      type: "article",
    },
  };
}

function splitTitle(title: string) {
  const words = title.split(" ");
  if (words.length <= 2) return { first: words[0], second: words[1] || "" };
  const mid = Math.ceil(words.length / 2);
  return {
    first: words.slice(0, mid).join(" "),
    second: words.slice(mid).join(" "),
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioConfig.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = portfolioConfig.projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  const inquiryHref = getInquiryHref({
    projectSlug: project.slug,
    serviceSlug: project.relatedServiceSlug,
    source: "case_study_page",
  });

  const titleParts = splitTitle(project.title);

  return (
    <div className="flex min-h-screen flex-col bg-[#05080c] text-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Portfolio", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 01. Ignitex Dark Editorial Case Study Hero */}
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
                  href="/projects"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to All Projects</span>
                </Link>
              </div>
              <div className="sm:text-center text-[#aaa9ad]">
                {project.categoryLabel}
              </div>
              <div className="sm:text-right text-[#aaa9ad]">
                {project.year} &bull; {project.statusLabel}
              </div>
            </div>

            {/* Oversized Mixed-Font Case Study Title */}
            <div className="pt-10 sm:pt-14">
              <div className="mb-5">
                <SectionEyebrow theme="dark">Case Study</SectionEyebrow>
              </div>
              <h1 className="text-[clamp(2.5rem,7.5vw,6.25rem)] font-medium leading-[1.02] tracking-[-0.04em] text-white">
                <span className="block">{titleParts.first}</span>
                {titleParts.second && (
                  <span className="block sm:pl-10 font-script text-[1.12em] font-normal text-[#aaa9ad] leading-[0.92] mt-1">
                    {titleParts.second}
                  </span>
                )}
              </h1>
            </div>

            {/* Bottom Split: Left Summary + CTAs / Right Metadata Hairline Rows */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="flex items-start gap-3 max-w-2xl">
                  <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
                  <div>
                    <p className="text-lg sm:text-xl font-medium leading-[1.35] tracking-[-0.02em] text-white">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-[#aaa9ad] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <PillButton href={inquiryHref} variant="white">
                    Inquire about a similar build
                  </PillButton>

                  {project.liveUrl && !project.ndaProtected && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-medium text-white hover:bg-white hover:text-[#05080c] transition-colors"
                    >
                      <span>Visit Live Platform</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right Metadata Rows */}
              <div className="lg:col-span-5 divide-y divide-white/10 border-t border-b border-white/10">
                <div className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                  <span className="text-[#aaa9ad]">Role</span>
                  <span className="font-medium text-white text-right">{project.role}</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                  <span className="text-[#aaa9ad]">Sector</span>
                  <span className="font-medium text-white text-right">{project.sector}</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                  <span className="text-[#aaa9ad]">Disclosure</span>
                  <span className="font-medium text-white text-right">
                    {project.client || "Confidential (NDA)"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Light Overview, Challenge & Solution */}
        <section className="bg-[#f5f5f5] text-[#05080c] py-20 sm:py-28 border-b border-[#e5e5e5]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            {/* Ownership & Engineering Scope */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start pb-16 border-b border-[#dcdcdc]">
              <div className="lg:col-span-5">
                <SectionEyebrow theme="light">Ownership &amp; scope</SectionEyebrow>
                <h2 className="mt-4 text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[#05080c]">
                  Engineered with{" "}
                  <span className="font-script text-[1.15em] font-normal">
                    Precision
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4 text-base sm:text-lg leading-relaxed text-[#5b5b5b]">
                <p className="font-medium text-[#05080c]">{project.ownership}</p>
                <p>{project.description}</p>
              </div>
            </div>

            {/* Business Challenge & Engineering Solution */}
            {(project.challenge || project.solution) && (
              <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.challenge && (
                  <div className="rounded-[20px] border border-[#e5e5e5] bg-white p-7 sm:p-9">
                    <div className="flex items-baseline gap-3">
                      <span className="font-script text-3xl text-[#5b5b5b]">(01)</span>
                      <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#05080c]">
                        Business &amp; Operational Challenge
                      </h2>
                    </div>
                    <p className="mt-4 text-sm sm:text-base text-[#5b5b5b] leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div className="rounded-[20px] border border-[#e5e5e5] bg-white p-7 sm:p-9">
                    <div className="flex items-baseline gap-3">
                      <span className="font-script text-3xl text-[#5b5b5b]">(02)</span>
                      <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#05080c]">
                        Engineering Strategy &amp; Solution
                      </h2>
                    </div>
                    <p className="mt-4 text-sm sm:text-base text-[#5b5b5b] leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 03. Dark Illustrative Architecture Blueprint */}
        {project.architectureLayers && project.architectureLayers.length > 0 && (
          <section className="bg-ignitex-noise text-white py-20 sm:py-28 border-b border-white/10">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-12 sm:pb-16">
                <div>
                  <SectionEyebrow theme="dark">System architecture</SectionEyebrow>
                  <h2 className="mt-4 text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.04em] text-white leading-tight">
                    Illustrative{" "}
                    <span className="font-script text-[1.12em] font-normal">
                      Blueprint
                    </span>
                  </h2>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-[#aaa9ad]">
                  <ShieldCheck className="h-3.5 w-3.5 text-white" />
                  <span>Illustrative Pattern &bull; Proprietary Schematics Withheld</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {project.architectureLayers.map((tier, idx) => (
                  <div
                    key={tier.layer}
                    className="rounded-[20px] border border-white/[0.08] bg-[#121417] p-7 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-script text-3xl text-[#aaa9ad] leading-none">
                        (0{idx + 1})
                      </span>
                      <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-white">
                        {tier.layer}
                      </h3>
                      <div className="mt-2.5 text-xs font-mono text-white/80">
                        {tier.stack}
                      </div>
                      <p className="mt-4 text-sm text-[#aaa9ad] leading-relaxed">
                        {tier.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 04. Light Deliverables, Specifications, Stack & Conversion CTA */}
        <section className="bg-white text-[#05080c] py-20 sm:py-28 border-b border-[#e5e5e5]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
              {/* Left: Delivered Capabilities */}
              {project.features && (
                <div className="lg:col-span-7">
                  <SectionEyebrow theme="light">Delivered capabilities</SectionEyebrow>
                  <h2 className="mt-4 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#05080c]">
                    Key deliverables &amp;{" "}
                    <span className="font-script text-[1.15em] font-normal">
                      Outcomes
                    </span>
                  </h2>

                  <ul className="mt-8 divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
                    {project.features.map((feature, idx) => (
                      <li
                        key={feature}
                        className="flex items-start gap-4 py-5 text-sm sm:text-base text-[#05080c]"
                      >
                        <span className="font-script text-2xl text-[#5b5b5b] leading-none shrink-0">
                          (0{idx + 1})
                        </span>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Right: Key Specs + Tech Stack */}
              <div className="lg:col-span-5 space-y-5">
                {project.metrics && project.metrics.length > 0 && (
                  <div className="rounded-[20px] bg-[#f5f5f5] p-6 sm:p-7">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-[#05080c]">
                      Key Specifications
                    </h2>
                    <div className="mt-4 divide-y divide-[#e5e5e5]">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex items-center justify-between py-3.5 text-sm"
                        >
                          <span className="text-[#5b5b5b]">{m.label}</span>
                          <span className="font-semibold text-[#05080c]">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-[20px] bg-[#f5f5f5] p-6 sm:p-7">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#05080c]">
                    Technologies Used
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#dcdcdc] bg-white px-3.5 py-1.5 text-xs font-medium text-[#05080c]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* NDA Confidentiality Notice */}
            {project.ndaProtected && project.ndaNotice && (
              <div className="rounded-[16px] border border-[#e5e5e5] bg-[#f5f5f5] p-6 flex items-start gap-3.5">
                <ShieldCheck className="h-5 w-5 text-[#05080c] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#5b5b5b] leading-relaxed">
                  <strong className="text-[#05080c]">
                    Confidentiality &amp; Verification Notice:
                  </strong>{" "}
                  {project.ndaNotice} Private architecture walkthroughs and references are available upon request during a discovery conversation.
                </div>
              </div>
            )}

            {/* Dark Ignitex Conversion Callout */}
            <div className="rounded-[20px] bg-ignitex-noise text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border border-white/10">
              <div className="max-w-xl">
                <SectionEyebrow theme="dark">Start a similar build</SectionEyebrow>
                <h2 className="mt-4 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-white leading-tight">
                  Planning a similar platform or{" "}
                  <span className="font-script text-[1.15em] font-normal">
                    Upgrade?
                  </span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#aaa9ad] leading-relaxed">
                  Share your requirements and receive a direct technical response within 24 hours.
                </p>
              </div>
              <PillButton href={inquiryHref} variant="white">
                Start a project inquiry
              </PillButton>
            </div>
          </div>
        </section>

        {/* 05. Dark Related Case Studies */}
        <section className="bg-ignitex-noise text-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-10">
              <div>
                <SectionEyebrow theme="dark">Continue exploring</SectionEyebrow>
                <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
                  Related{" "}
                  <span className="font-script text-[1.15em] font-normal">
                    Case
                  </span>{" "}
                  studies
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm text-[#aaa9ad] hover:text-white transition-colors"
              >
                <span>View all projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedProjects.map((rel, idx) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="group rounded-[20px] border border-white/[0.08] bg-[#121417] p-6 sm:p-7 hover:border-white/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#aaa9ad]">
                      <span className="font-script text-2xl text-white">
                        (0{idx + 1})
                      </span>
                      <span>{rel.categoryLabel}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-white group-hover:underline decoration-white/30 underline-offset-4">
                      {rel.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#aaa9ad] line-clamp-2 leading-relaxed">
                      {rel.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                    <span>Read Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { portfolioConfig } from "@/data/portfolioData";
import { getInquiryHref } from "@/lib/routes";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Cpu,
} from "lucide-react";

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

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <BreadcrumbJsonLd
        items={[
          { name: "Portfolio", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero Header */}
        <section className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-20 bg-grid-pattern">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-amber-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to All Projects</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                  project.category === "construction-branding"
                    ? "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                    : project.category === "management-system"
                    ? "border border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                    : "border border-purple-500/30 bg-purple-500/10 text-purple-300"
                }`}
              >
                {project.categoryLabel}
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-medium text-emerald-300">
                {project.statusLabel}
              </span>
              <span className="text-xs font-mono text-zinc-400">{project.year}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl lg:text-5xl leading-tight">
              {project.title}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
              {project.subtitle}
            </p>

            {/* Key Metadata Bar */}
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:grid-cols-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Role
                </span>
                <div className="mt-1 text-sm font-bold text-zinc-100">{project.role}</div>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Sector
                </span>
                <div className="mt-1 text-sm font-bold text-zinc-100">{project.sector}</div>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Client / Disclosure
                </span>
                <div className="mt-1 text-sm font-bold text-zinc-100">
                  {project.client || "Confidential (NDA)"}
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={inquiryHref}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/15"
              >
                <span>Inquire About a Similar Build</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              {project.liveUrl && !project.ndaProtected && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-xs font-semibold text-zinc-200 hover:border-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span>Visit Live Platform</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Body Content */}
        <section className="py-14 sm:py-20 border-b border-zinc-800/80">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Ownership & Scope Boundary */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <UserCheck className="h-4 w-4" />
                <span>Ownership &amp; Engineering Scope</span>
              </div>
              <p className="mt-3 text-sm sm:text-base text-zinc-200 leading-relaxed">
                {project.ownership}
              </p>
              <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Problem & Solution Grid */}
            {(project.challenge || project.solution) && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.challenge && (
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                      Business &amp; Operational Challenge
                    </h2>
                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                      Engineering Strategy &amp; Solution
                    </h2>
                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Illustrative System Architecture Diagram (NDA-Safe Visual Proof) */}
            {project.architectureLayers && project.architectureLayers.length > 0 && (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-cyan-400" />
                    <h2 className="text-base font-bold text-zinc-100">
                      Illustrative Architecture Blueprint
                    </h2>
                  </div>
                  <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-[10px] font-mono text-zinc-300">
                    Illustrative Pattern • Proprietary Schematics Withheld
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {project.architectureLayers.map((tier, idx) => (
                    <div
                      key={tier.layer}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/90 p-5 flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
                          Layer 0{idx + 1}
                        </span>
                        <h3 className="mt-1.5 text-sm font-bold text-zinc-100">
                          {tier.layer}
                        </h3>
                        <div className="mt-2 text-[11px] font-mono text-cyan-300">
                          {tier.stack}
                        </div>
                        <p className="mt-3 text-xs text-zinc-300 leading-relaxed">
                          {tier.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Deliverables & Capabilities */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              {project.features && (
                <div className="md:col-span-7 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300">
                    <Briefcase className="h-4 w-4 text-amber-400" />
                    <h2>Delivered Capabilities</h2>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="md:col-span-5 space-y-6">
                {/* Summary Highlights */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                      Key Specifications
                    </h2>
                    <div className="mt-4 space-y-3">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-xs"
                        >
                          <span className="text-zinc-400">{m.label}</span>
                          <span className="font-bold text-amber-400">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300">
                    <Cpu className="h-4 w-4 text-cyan-400" />
                    <h2>Technologies Used</h2>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* NDA / Evidence Notice */}
            {project.ndaProtected && project.ndaNotice && (
              <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-5 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  <strong className="text-amber-300">Confidentiality &amp; Verification Notice:</strong>{" "}
                  {project.ndaNotice} Private architecture walkthroughs and references are available upon request during a discovery conversation.
                </div>
              </div>
            )}

            {/* Bottom Conversion Banner */}
            <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-zinc-900 to-cyan-500/10 p-7 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-xl font-bold text-zinc-100">
                  Planning a similar build or architecture upgrade?
                </h2>
                <p className="mt-1.5 text-sm text-zinc-300 max-w-xl">
                  Share your requirements and receive a direct technical response within 24 hours.
                </p>
              </div>
              <Link
                href={inquiryHref}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors"
              >
                <span>Start a Project Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Related Case Studies */}
        <section className="py-14 sm:py-16 bg-zinc-950">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-bold text-zinc-100">Related Case Studies</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-amber-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                      {rel.categoryLabel}
                    </span>
                    <h3 className="mt-1.5 text-sm font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs text-zinc-400 line-clamp-2">
                      {rel.summary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 group-hover:text-amber-400">
                    <span>Read Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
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

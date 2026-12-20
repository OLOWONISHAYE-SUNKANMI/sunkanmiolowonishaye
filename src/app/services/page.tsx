import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { COMMERCIAL_SERVICES, ENGAGEMENT_MODELS } from "@/data/servicesData";
import { portfolioConfig } from "@/data/portfolioData";
import { getInquiryHref } from "@/lib/routes";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Layers,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Software, SaaS & Construction Tech Services",
  description:
    "Explore 8 specialized engineering and advisory services by Sunkanmi Olowonishaye: Custom Software, SaaS & MVP Development, Mobile Apps, AI Automation, Construction Tech, Commercial Websites, Codebase Audits, and Fractional CTO leadership.",
  alternates: {
    canonical: "/services",
  },
};

const accentBorderMap = {
  amber: "border-amber-500/30 hover:border-amber-400/70",
  cyan: "border-cyan-500/30 hover:border-cyan-400/70",
  emerald: "border-emerald-500/30 hover:border-emerald-400/70",
  indigo: "border-indigo-500/30 hover:border-indigo-400/70",
  purple: "border-purple-500/30 hover:border-purple-400/70",
};

const accentBadgeMap = {
  amber: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  indigo: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  purple: "border-purple-500/30 bg-purple-500/10 text-purple-300",
};

export default function ServicesHubPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }]} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero Header */}
        <section className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24 bg-grid-pattern">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Commercial Engineering &amp; Advisory Offers</span>
              </div>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
                Services Built to Help Your Business Ship &amp; Scale.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed">
                From multi-tenant SaaS platforms, AI workflow automation, and codebase rescues to specialized construction intelligence systems—backed by 5+ years of CTO and full-stack delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={getInquiryHref({ source: "services_hub_hero" })}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
                >
                  <span>Discuss Your Scope</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3.5 text-xs font-semibold text-zinc-200 hover:border-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span>View Case Studies</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8-Service Commercial Grid */}
        <section className="border-b border-zinc-800/80 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight text-zinc-100 sm:text-3xl">
                Choose the Engagement That Fits Your Stage
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Each service includes clear deliverables, explicit scope boundaries, and direct architectural oversight.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {COMMERCIAL_SERVICES.map((service) => (
                <article
                  key={service.slug}
                  className={`flex flex-col justify-between rounded-2xl border bg-zinc-900/40 p-6 transition-all hover:-translate-y-0.5 hover:bg-zinc-900/70 ${accentBorderMap[service.accent]}`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider ${accentBadgeMap[service.accent]}`}
                    >
                      {service.shortTitle}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-zinc-100 leading-snug">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-amber-400 transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
                      {service.tagline}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amber-400 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={getInquiryHref({
                        serviceSlug: service.inquiryServiceSlug,
                        source: `services_card_${service.slug}`,
                      })}
                      className="text-[11px] font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      Inquire &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Engagement Models */}
        <section className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                <Layers className="h-4 w-4" />
                <span>How We Structure Engagements</span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-100 sm:text-3xl">
                Four Flexible Engagement Models
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Every scope, fee, IP transfer, and maintenance expectation is defined clearly in writing before work begins—no surprise retainers or hidden charges.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {ENGAGEMENT_MODELS.map((model, idx) => (
                <div
                  key={model.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-amber-400">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-zinc-100">
                      {model.title}
                    </h3>
                    <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
                      <strong className="text-zinc-100">Best for:</strong> {model.bestFor}
                    </p>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                      {model.structure}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-400">
                    {model.notes}
                  </p>
                </div>
              ))}
            </div>

            {/* Channel Compliance Strip */}
            <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  <strong className="text-zinc-100">Platform-Compliant Engagement Channels:</strong>{" "}
                  Upwork-origin leads engage strictly via{" "}
                  <a
                    href={portfolioConfig.personal.upwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline font-semibold"
                  >
                    Upwork
                  </a>
                  . Direct commercial contracts and multi-disciplinary creative studio builds are delivered directly or through{" "}
                  <Link href="/partnership" className="text-amber-400 hover:underline font-semibold">
                    SK PROJECTS
                  </Link>
                  .
                </p>
              </div>
              <Link
                href={getInquiryHref({ source: "services_hub_bottom" })}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors"
              >
                <span>Start a Project</span>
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

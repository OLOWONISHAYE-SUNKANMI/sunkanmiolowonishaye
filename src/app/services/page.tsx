import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { COMMERCIAL_SERVICES, ENGAGEMENT_MODELS } from "@/data/servicesData";
import { portfolioConfig } from "@/data/portfolioData";
import { getInquiryHref } from "@/lib/routes";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Software, SaaS & Construction Tech Services",
  description:
    "Explore 8 specialized engineering and advisory services by Sunkanmi Olowonishaye: Custom Software, SaaS & MVP Development, Mobile Apps, AI Automation, Construction Tech, Commercial Websites, Codebase Audits, and Fractional CTO leadership.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesHubPage() {
  const heroHighlights = [
    { num: "(01)", label: "Custom Software & SaaS MVPs" },
    { num: "(02)", label: "Construction Tech & IoT Telemetry" },
    { num: "(03)", label: "AI Agents & Chat-Ops Automation" },
    { num: "(04)", label: "Fractional CTO & Codebase Audits" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#05080c] text-white">
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }]} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Ignitex Dark Editorial Hero */}
        <section className="relative overflow-hidden bg-ignitex-noise text-white pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
            {/* Top Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 text-sm tracking-[-0.02em] pb-10 sm:pb-14 border-b border-white/10">
              <div>
                <SectionEyebrow theme="dark">Commercial Engineering &amp; Advisory</SectionEyebrow>
              </div>
              <div className="sm:text-center text-[#aaa9ad]">
                (0{COMMERCIAL_SERVICES.length} Specialized Offers)
              </div>
              <div className="sm:text-right text-[#aaa9ad]">
                Direct &bull; Upwork &bull; SK PROJECTS
              </div>
            </div>

            {/* Oversized Mixed-Font Lockup */}
            <div className="pt-10 sm:pt-14">
              <h1 className="select-none">
                <span className="block text-[clamp(3.25rem,11vw,9.5rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#f0f0f0]">
                  Services
                </span>
                <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 -mt-1 sm:-mt-5">
                  <span className="text-[clamp(3.25rem,11vw,9.5rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-white">
                    that
                  </span>
                  <span className="font-script text-[clamp(4.5rem,14vw,12.5rem)] leading-[0.8] tracking-[-0.03em] text-[#aaa9ad]">
                    Scale
                  </span>
                </span>
              </h1>
            </div>

            {/* Bottom Split */}
            <div className="mt-12 sm:mt-16 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <div className="flex items-start gap-3">
                  <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
                  <p className="text-base sm:text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-white/90">
                    From multi-tenant SaaS platforms, AI workflow automation, and codebase rescues to specialized construction intelligence systems—backed by 5+ years of CTO and full-stack delivery.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <PillButton
                    href={getInquiryHref({ source: "services_hub_hero" })}
                    variant="white"
                  >
                    Discuss your scope
                  </PillButton>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#aaa9ad] hover:text-white transition-colors px-2 py-2"
                  >
                    <span>View case studies</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <ul className="space-y-2 text-left lg:text-right">
                {heroHighlights.map((item) => (
                  <li
                    key={item.num}
                    className="flex items-baseline gap-2.5 lg:justify-end"
                  >
                    <span className="font-script text-2xl leading-none text-[#aaa9ad]">
                      {item.num}
                    </span>
                    <span className="text-base font-medium tracking-[-0.02em] text-white">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Light 8-Service Commercial Grid */}
        <section className="bg-[#f5f5f5] text-[#05080c] py-20 sm:py-28 border-b border-[#e5e5e5]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-12">
              <div className="max-w-2xl">
                <SectionEyebrow theme="light">Service Catalogue</SectionEyebrow>
                <h2 className="mt-4 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#05080c] leading-tight">
                  Choose the engagement that fits your{" "}
                  <span className="font-script text-[1.15em] font-normal">Stage</span>
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-[#5b5b5b] leading-relaxed">
                Each service includes clear deliverables, explicit scope boundaries, and direct architectural oversight.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {COMMERCIAL_SERVICES.map((service, idx) => (
                <article
                  key={service.slug}
                  className="flex flex-col justify-between rounded-[20px] border border-[#e5e5e5] bg-white p-6 transition-shadow hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-script text-2xl text-[#5b5b5b]">
                        (0{idx + 1})
                      </span>
                      <span className="rounded-full border border-[#e5e5e5] bg-[#f5f5f5] px-3 py-0.5 text-[11px] font-medium text-[#05080c]">
                        {service.shortTitle}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-[#05080c] leading-snug">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:underline"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs text-[#5b5b5b] leading-relaxed">
                      {service.tagline}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#e5e5e5] pt-4">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#05080c]"
                        >
                          <FourPointStar className="h-2.5 w-2.5 shrink-0 text-[#05080c] mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#e5e5e5] flex items-center justify-between gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#05080c] hover:opacity-70 transition-opacity"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={getInquiryHref({
                        serviceSlug: service.inquiryServiceSlug,
                        source: `services_card_${service.slug}`,
                      })}
                      className="text-[11px] font-medium text-[#5b5b5b] hover:text-[#05080c] transition-colors"
                    >
                      Inquire &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Dark 4 Engagement Models */}
        <section className="bg-ignitex-noise text-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div className="max-w-2xl pb-12">
              <SectionEyebrow theme="dark">How we structure engagements</SectionEyebrow>
              <h2 className="mt-4 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-white leading-tight">
                Four flexible{" "}
                <span className="font-script text-[1.15em] font-normal">Models</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#aaa9ad] leading-relaxed">
                Every scope, fee, IP transfer, and maintenance expectation is defined clearly in writing before work begins—no surprise retainers or hidden charges.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {ENGAGEMENT_MODELS.map((model, idx) => (
                <div
                  key={model.id}
                  className="rounded-[20px] border border-white/[0.08] bg-[#121417] p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-script text-2xl text-[#aaa9ad]">
                      (0{idx + 1})
                    </span>
                    <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-white">
                      {model.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-[#aaa9ad] leading-relaxed">
                      <strong className="text-white">Best for:</strong> {model.bestFor}
                    </p>
                    <p className="mt-2 text-xs text-[#aaa9ad] leading-relaxed">
                      {model.structure}
                    </p>
                  </div>
                  <p className="mt-5 pt-4 border-t border-white/10 text-[11px] text-[#aaa9ad]">
                    {model.notes}
                  </p>
                </div>
              ))}
            </div>

            {/* Channel Compliance Strip */}
            <div className="mt-10 rounded-[20px] border border-white/10 bg-[#121417] p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-start gap-3.5 max-w-3xl">
                <ShieldCheck className="h-5 w-5 text-white shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#aaa9ad] leading-relaxed">
                  <strong className="text-white">Platform-Compliant Engagement Channels:</strong>{" "}
                  Upwork-origin leads engage strictly via{" "}
                  <a
                    href={portfolioConfig.personal.upwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white font-medium"
                  >
                    Upwork
                  </a>
                  . Direct commercial contracts and multi-disciplinary creative studio builds are delivered directly or through{" "}
                  <Link
                    href="/partnership"
                    className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white font-medium"
                  >
                    SK PROJECTS
                  </Link>
                  .
                </p>
              </div>
              <PillButton
                href={getInquiryHref({ source: "services_hub_bottom" })}
                variant="white"
              >
                Start a project
              </PillButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

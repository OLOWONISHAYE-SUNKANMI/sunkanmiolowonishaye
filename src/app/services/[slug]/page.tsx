import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import {
  COMMERCIAL_SERVICES,
  ENGAGEMENT_MODELS,
  getServiceBySlug,
} from "@/data/servicesData";
import { portfolioConfig } from "@/data/portfolioData";
import { getInquiryHref } from "@/lib/routes";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { MaskedReveal, StaggerReveal } from "@/components/IgnitexMotion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus } from "lucide-react";

export function generateStaticParams() {
  return COMMERCIAL_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: `${service.tagline} ${service.audience}`,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Sunkanmi Olowonishaye`,
      description: service.tagline,
      url: `${portfolioConfig.siteUrl}/services/${service.slug}`,
      type: "website",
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

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedProjects = portfolioConfig.projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );
  const matchingModels = ENGAGEMENT_MODELS.filter((m) =>
    service.recommendedModels.includes(m.id)
  );
  const inquiryHref = getInquiryHref({
    serviceSlug: service.inquiryServiceSlug,
    source: `service_${service.slug}`,
  });

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.tagline,
    url: `${portfolioConfig.siteUrl}/services/${service.slug}`,
    provider: {
      "@type": "Person",
      name: portfolioConfig.personal.name,
      url: portfolioConfig.siteUrl,
    },
    areaServed: "Global",
    serviceType: service.shortTitle,
  };

  const titleParts = splitTitle(service.title);

  return (
    <div className="flex min-h-screen flex-col bg-[#05080c] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Services", path: "/services" },
          { name: service.shortTitle, path: `/services/${service.slug}` },
        ]}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 01. Ignitex Dark Editorial Service Hero */}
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
                  href="/services"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Commercial Services</span>
                </Link>
              </div>
              <div className="sm:text-center text-[#aaa9ad]">
                {service.shortTitle}
              </div>
              <div className="sm:text-right text-[#aaa9ad]">
                Direct &bull; Upwork &bull; SK PROJECTS
              </div>
            </div>

            {/* Oversized Mixed-Font Lockup */}
            <div className="pt-10 sm:pt-14">
              <div className="mb-5">
                <SectionEyebrow theme="dark">Commercial Service Offer</SectionEyebrow>
              </div>
              <MaskedReveal>
                <h1 className="text-[clamp(2.5rem,7.2vw,6rem)] font-medium leading-[1.03] tracking-[-0.04em] text-white">
                  <span className="block">{titleParts.first}</span>
                  {titleParts.second && (
                    <span className="block sm:pl-10 font-script text-[1.12em] font-normal text-[#aaa9ad] leading-[0.92] mt-1">
                      {titleParts.second}
                    </span>
                  )}
                </h1>
              </MaskedReveal>
            </div>

            {/* Bottom Split: Tagline + CTAs Left / Outcomes Preview Right */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="flex items-start gap-3 max-w-2xl">
                  <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
                  <p className="text-base sm:text-[19px] font-medium leading-[1.38] tracking-[-0.02em] text-white/90">
                    {service.tagline}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <PillButton href={inquiryHref} variant="white">
                    {service.ctaLabel}
                  </PillButton>

                  {service.relatedWorkflowHref && (
                    <Link
                      href={service.relatedWorkflowHref.href}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-medium text-white hover:bg-white hover:text-[#05080c] transition-colors"
                    >
                      <span>{service.relatedWorkflowHref.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>

              <ul className="lg:col-span-5 space-y-2.5 border-t border-white/10 pt-5 lg:border-t-0 lg:pt-0">
                {service.outcomes.map((outcome, idx) => (
                  <li
                    key={outcome}
                    className="flex items-baseline gap-3 text-sm text-[#aaa9ad]"
                  >
                    <span className="font-script text-2xl text-white leading-none shrink-0">
                      (0{idx + 1})
                    </span>
                    <span className="text-white/90">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02. Light Audience, Operational Problem & Deliverables */}
        <section className="bg-[#f5f5f5] text-[#05080c] py-20 sm:py-28 border-b border-[#e5e5e5]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-12">
            {/* Audience vs Operational Problem */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <StaggerReveal>
                <div className="h-full rounded-[20px] border border-[#e5e5e5] bg-white p-7 sm:p-9">
                  <div className="flex items-baseline gap-3">
                    <span className="font-script text-3xl text-[#5b5b5b]">(01)</span>
                    <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#05080c]">
                      Who This Is Built For
                    </h2>
                  </div>
                  <p className="mt-4 text-sm sm:text-base text-[#5b5b5b] leading-relaxed">
                    {service.audience}
                  </p>
                </div>
              </StaggerReveal>

              <StaggerReveal delayMs={80}>
                <div className="h-full rounded-[20px] border border-[#e5e5e5] bg-white p-7 sm:p-9">
                  <div className="flex items-baseline gap-3">
                    <span className="font-script text-3xl text-[#5b5b5b]">(02)</span>
                    <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#05080c]">
                      The Operational Problem
                    </h2>
                  </div>
                  <p className="mt-4 text-sm sm:text-base text-[#5b5b5b] leading-relaxed">
                    {service.buyerProblem}
                  </p>
                </div>
              </StaggerReveal>
            </div>

            {/* Deliverables vs Explicit Scope Boundaries */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 rounded-[20px] border border-[#e5e5e5] bg-white p-7 sm:p-9">
                <SectionEyebrow theme="light">Scope of delivery</SectionEyebrow>
                <h2 className="mt-4 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#05080c]">
                  Typical{" "}
                  <span className="font-script text-[1.15em] font-normal">
                    Deliverables
                  </span>
                </h2>

                <ul className="mt-6 divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
                  {service.deliverables.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 py-4 text-sm sm:text-base text-[#05080c]"
                    >
                      <span className="font-script text-2xl text-[#5b5b5b] leading-none shrink-0">
                        (0{idx + 1})
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5b5b5b]">
                    Target Capabilities &amp; Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {service.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm text-[#05080c]"
                      >
                        <FourPointStar className="h-3 w-3 shrink-0 text-[#05080c] mt-1.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                {/* Explicit Scope Boundaries */}
                <div className="rounded-[20px] border border-[#e5e5e5] bg-white p-7">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#05080c]">
                    Explicit Scope Boundaries
                  </h2>
                  <p className="mt-2 text-xs text-[#5b5b5b] leading-relaxed">
                    To keep expectations transparent before kickoff, the following are outside standard engineering scope unless contracted separately:
                  </p>
                  <ul className="mt-4 space-y-3">
                    {service.exclusions.map((ex) => (
                      <li
                        key={ex}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5b5b5b]"
                      >
                        <Minus className="h-4 w-4 shrink-0 text-[#05080c] mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Engagement Models */}
                <div className="rounded-[20px] bg-ignitex-noise text-white p-7 border border-white/10">
                  <SectionEyebrow theme="dark">Engagement Models</SectionEyebrow>
                  <div className="mt-5 space-y-3.5">
                    {matchingModels.map((model, idx) => (
                      <div
                        key={model.id}
                        className="rounded-[14px] border border-white/[0.08] bg-[#121417] p-4"
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-script text-xl text-[#aaa9ad]">
                            (0{idx + 1})
                          </span>
                          <div className="text-sm font-medium text-white">
                            {model.title}
                          </div>
                        </div>
                        <p className="mt-1.5 text-xs text-[#aaa9ad] leading-relaxed">
                          {model.structure}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03. Dark Related Case Studies */}
        {relatedProjects.length > 0 && (
          <section className="bg-ignitex-noise text-white py-20 sm:py-28 border-b border-white/10">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-12">
                <div>
                  <SectionEyebrow theme="dark">Proof of execution</SectionEyebrow>
                  <h2 className="mt-4 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-white">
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

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((project, idx) => (
                  <StaggerReveal key={project.slug} delayMs={idx * 70}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group h-full rounded-[20px] border border-white/[0.08] bg-[#121417] p-6 sm:p-7 hover:border-white/30 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#aaa9ad]">
                          <span className="font-script text-2xl text-white">
                            (0{idx + 1})
                          </span>
                          <span>{project.statusLabel}</span>
                        </div>
                        <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-white group-hover:underline decoration-white/30 underline-offset-4">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-sm text-[#aaa9ad] line-clamp-2 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                        <span>Read Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </StaggerReveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 04. Light Service FAQs & Dark Conversion CTA */}
        <section className="bg-white text-[#05080c] py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-14">
            {service.faqs.length > 0 && (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
                <div className="lg:col-span-4">
                  <SectionEyebrow theme="light">Common questions</SectionEyebrow>
                  <h2 className="mt-4 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#05080c] leading-tight">
                    Answers that{" "}
                    <span className="font-script text-[1.15em] font-normal">
                      Clarify
                    </span>{" "}
                    scope
                  </h2>
                </div>

                <dl className="lg:col-span-8 divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
                  {service.faqs.map((faq, idx) => (
                    <div key={faq.question} className="py-6">
                      <dt className="flex items-baseline gap-3 text-base sm:text-lg font-medium tracking-[-0.02em] text-[#05080c]">
                        <span className="font-script text-2xl text-[#5b5b5b] shrink-0">
                          (0{idx + 1})
                        </span>
                        <span>{faq.question}</span>
                      </dt>
                      <dd className="mt-2.5 pl-10 text-sm sm:text-[15px] text-[#5b5b5b] leading-relaxed">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Bottom Conversion Callout */}
            <div className="rounded-[20px] bg-ignitex-noise text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border border-white/10">
              <div className="max-w-xl">
                <SectionEyebrow theme="dark">Start your engagement</SectionEyebrow>
                <h2 className="mt-4 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-white leading-tight">
                  Ready to scope your{" "}
                  <span className="font-script text-[1.15em] font-normal">
                    {service.shortTitle}
                  </span>{" "}
                  build?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#aaa9ad] leading-relaxed">
                  Submit a brief with your goals and timeline—your selected service is automatically prefilled for a faster response within 24 hours.
                </p>
              </div>
              <PillButton href={inquiryHref} variant="white">
                {service.ctaLabel}
              </PillButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

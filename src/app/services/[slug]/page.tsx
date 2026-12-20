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
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MinusCircle,
  Users,
  AlertTriangle,
  HelpCircle,
  Workflow,
} from "lucide-react";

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

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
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
        {/* Hero */}
        <section className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-20 bg-grid-pattern">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-amber-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Commercial Services</span>
            </Link>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-300">
              <span>{service.shortTitle}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl lg:text-5xl leading-tight">
              {service.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
              {service.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={inquiryHref}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              {service.relatedWorkflowHref && (
                <Link
                  href={service.relatedWorkflowHref.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-3.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-colors"
                >
                  <Workflow className="h-4 w-4" />
                  <span>{service.relatedWorkflowHref.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Audience, Problem & Expected Outcomes */}
        <section className="border-b border-zinc-800/80 py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                  <Users className="h-4 w-4" />
                  <h2>Who This Is Built For</h2>
                </div>
                <p className="mt-3 text-sm text-zinc-200 leading-relaxed">
                  {service.audience}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <AlertTriangle className="h-4 w-4" />
                  <h2>The Operational Problem</h2>
                </div>
                <p className="mt-3 text-sm text-zinc-200 leading-relaxed">
                  {service.buyerProblem}
                </p>
              </div>
            </div>

            {/* Deliverables vs Explicit Scope Exclusions */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                  Typical Deliverables
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 pt-5 border-t border-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Target Capabilities &amp; Outcomes
                </h3>
                <ul className="mt-3 space-y-2">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-xs text-zinc-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5 space-y-6">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Explicit Scope Boundaries
                  </h2>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    To keep expectations transparent before kickoff, the following are outside standard engineering scope unless contracted separately:
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {service.exclusions.map((ex) => (
                      <li key={ex} className="flex items-start gap-2 text-xs text-zinc-300">
                        <MinusCircle className="h-4 w-4 shrink-0 text-zinc-500 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Recommended Engagement Models
                  </h2>
                  <div className="mt-3 space-y-3">
                    {matchingModels.map((model) => (
                      <div key={model.id} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5">
                        <div className="text-xs font-bold text-zinc-100">{model.title}</div>
                        <p className="mt-1 text-[11px] text-zinc-400 leading-relaxed">
                          {model.structure}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Related Case Studies */}
            {relatedProjects.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-zinc-100">
                  Related Architecture &amp; Case Studies
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-amber-500/40 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                          {project.statusLabel}
                        </span>
                        <h3 className="mt-1.5 text-sm font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-xs text-zinc-400 line-clamp-2">
                          {project.summary}
                        </p>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
                        <span>Read Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Service FAQs */}
            {service.faqs.length > 0 && (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <HelpCircle className="h-4 w-4" />
                  <h2>Common Questions</h2>
                </div>
                <dl className="mt-5 space-y-5">
                  {service.faqs.map((faq) => (
                    <div key={faq.question} className="border-t border-zinc-800/80 pt-4 first:border-t-0 first:pt-0">
                      <dt className="text-sm font-bold text-zinc-100">{faq.question}</dt>
                      <dd className="mt-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Bottom CTA */}
            <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-zinc-900 to-cyan-500/10 p-7 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-xl font-bold text-zinc-100">
                  Ready to scope your {service.shortTitle.toLowerCase()} engagement?
                </h2>
                <p className="mt-1.5 text-sm text-zinc-300 max-w-xl">
                  Submit a brief with your goals and timeline—your selected service is automatically prefilled for a faster response within 24 hours.
                </p>
              </div>
              <Link
                href={inquiryHref}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors"
              >
                <span>{service.ctaLabel}</span>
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

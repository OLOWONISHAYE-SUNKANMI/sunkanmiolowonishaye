import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import {
  HardHat,
  LayoutDashboard,
  Palette,
  Cpu,
  ArrowRight,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

const SERVICE_HREF_MAP: Record<string, string> = {
  "construction-tech-systems": "/services/construction-technology",
  "construction-branding": "/workflow/construction-branding",
  "enterprise-saas-rbac": "/services/saas-development",
  "ai-automation-agents": "/services/ai-automation",
};

export default function ServicesSection() {
  const iconMap: Record<string, LucideIcon> = {
    HardHat,
    LayoutDashboard,
    Palette,
    Cpu,
  };

  return (
    <section id="services" className="border-b border-zinc-800/80 bg-zinc-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Ignitex-Style Sticky Left Editorial Column + Right Numbered Rows */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span>Capabilities &amp; Services</span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-zinc-100 sm:text-4xl leading-tight">
                How I Help Businesses Ship &amp; Scale.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                From multi-tenant SaaS, AI automation, and codebase rescues to construction intelligence platforms and industrial branding via{" "}
                <span className="text-zinc-200 font-medium">{portfolioConfig.agency.name}</span>.
              </p>

              <div className="mt-7">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-amber-300 hover:bg-amber-500/20 transition-colors"
                >
                  <span>Explore All 8 Services</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Stacked Editorial Service Rows */}
          <div className="lg:col-span-8 divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
            {portfolioConfig.services.map((service, index) => {
              const Icon = iconMap[service.iconName] || Palette;
              const targetHref = SERVICE_HREF_MAP[service.id] || "/services";
              const indexLabel = `0${index + 1}`;
              return (
                <article
                  key={service.id}
                  className="group py-7 sm:py-9 transition-colors hover:bg-zinc-900/30 sm:px-5 rounded-xl"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span className="font-mono text-sm font-bold tracking-widest text-amber-400/90 pt-1 shrink-0">
                        ({indexLabel})
                      </span>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-cyan-400 shrink-0" />
                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-100 group-hover:text-amber-400 transition-colors">
                            <Link href={targetHref}>{service.title}</Link>
                          </h3>
                        </div>
                        <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed max-w-xl">
                          {service.description}
                        </p>

                        {/* Compact Deliverable Pills */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {service.deliverables.map((d) => (
                            <span
                              key={d}
                              className="rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-[11px] font-medium text-zinc-300"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Link
                      href={targetHref}
                      aria-label={`Explore ${service.title}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition-all group-hover:border-amber-400 group-hover:bg-amber-500 group-hover:text-zinc-950"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

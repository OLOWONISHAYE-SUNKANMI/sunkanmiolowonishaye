import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import {
  HardHat,
  LayoutDashboard,
  Palette,
  Cpu,
  CheckCircle,
  ArrowRight,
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
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>Core Capabilities &amp; Services</span>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl">
              How I Create Value
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              From multi-tenant SaaS, AI automation, and codebase audits to construction intelligence platforms and industrial branding via {portfolioConfig.agency.name}.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-amber-300 hover:bg-amber-500/20 transition-colors"
          >
            <span>Explore All 8 Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {portfolioConfig.services.map((service, index) => {
            const Icon = iconMap[service.iconName] || Palette;
            const targetHref = SERVICE_HREF_MAP[service.id] || "/services";
            const indexLabel = `0${index + 1}`;
            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900/60 to-zinc-950 p-6 transition-all hover:border-amber-500/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-amber-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-widest text-zinc-400 group-hover:text-amber-400 transition-colors">
                      ({indexLabel})
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-zinc-100">
                    <Link
                      href={targetHref}
                      className="hover:text-amber-400 transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-800/80 pt-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Key Deliverables
                  </span>
                  <ul className="mt-2 space-y-1.5">
                    {service.deliverables.map((d, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={targetHref}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>View Service Scope</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

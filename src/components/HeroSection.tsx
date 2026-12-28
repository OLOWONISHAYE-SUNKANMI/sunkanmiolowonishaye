"use client";

import Image from "next/image";
import { portfolioConfig } from "@/data/portfolioData";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackLeadEvent } from "@/lib/analytics";

export default function HeroSection() {
  const { personal } = portfolioConfig;

  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 bg-zinc-950 min-h-[88vh] flex flex-col justify-between pt-16 pb-10 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-16">
      {/* Full Background Image Container */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <Image
          src="/images/sunkanmi-hero.jpg"
          alt="Sunkanmi Olowonishaye - CTO & Construction SaaS Software Engineer"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_2%] sm:object-[75%_0%] md:object-[80%_0%] lg:object-[82%_0%] animate-photo-reveal"
        />

        {/* Gradient Overlays: dark on left for crisp text legibility, clear on right for portrait */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/92 to-zinc-950/25 sm:via-zinc-950/82 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/60" />
        <div className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          {/* Name & Role Eyebrow */}
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-sm sm:text-base font-bold tracking-tight text-zinc-100 drop-shadow-md">
              {personal.name}
            </span>
            <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="text-xs sm:text-sm font-mono tracking-wide text-amber-400 font-semibold drop-shadow-md">
              Software Engineer &middot; Solutions Architect &middot; Fractional CTO
            </span>
          </div>

          {/* Oversized Ignitex-Style Display Headline */}
          <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-zinc-100 sm:text-6xl lg:text-[4.25rem] leading-[1.04] drop-shadow-lg">
            I Build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Software
            </span>{" "}
            That Helps Businesses{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              Scale
            </span>
            .
          </h1>

          {/* Concise Editorial Subheadline */}
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-zinc-200 leading-relaxed max-w-xl font-normal drop-shadow">
            I help startups, construction companies and growing enterprises transform complex business challenges into scalable SaaS platforms, mobile applications and AI-powered solutions.
          </p>

          {/* Primary Action Bar */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              onClick={() =>
                trackLeadEvent("contact_cta_click", { location: "hero_primary" })
              }
              className="group inline-flex items-center gap-2.5 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-95 shadow-lg shadow-amber-500/25"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={personal.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackLeadEvent("whatsapp_click", { location: "hero_secondary" })
              }
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-emerald-300 transition-all hover:bg-emerald-500/25 active:scale-95"
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </a>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-200 hover:text-amber-400 px-3 py-2 transition-colors drop-shadow"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Editorial Rail: Trust SLA + Numbered Proof Stats */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full mt-12">
        <div className="border-t border-zinc-800/80 pt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between backdrop-blur-[2px]">
          <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-2xl">
            {personal.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400/90">
                  0{idx + 1}
                </span>
                <span className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-100 lg:text-3xl drop-shadow">
                  {stat.value}
                </span>
                <span className="mt-0.5 text-xs text-zinc-300 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              Direct CTO response &lt;24h
            </span>
            <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">
              •
            </span>
            <span>B.Tech. Project Management (LASU)</span>
            <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">
              •
            </span>
            <span>NDA-Safe Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}

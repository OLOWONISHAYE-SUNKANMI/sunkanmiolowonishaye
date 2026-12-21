"use client";

import Image from "next/image";
import { portfolioConfig } from "@/data/portfolioData";
import { ArrowRight, ArrowUpRight, Sparkles, Clock } from "lucide-react";
import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackLeadEvent } from "@/lib/analytics";

export default function HeroSection() {
  const { personal, agency } = portfolioConfig;

  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-20 lg:py-24 min-h-[82vh] flex items-center">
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
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/20 sm:via-zinc-950/80 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/60" />
        <div className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      </div>

      {/* Main Content Area — Streamlined for Immediate Above-the-Fold Conversion */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Identity, Role & Live Availability */}
          <div className="flex flex-wrap items-center gap-2.5 pb-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-zinc-950/90 backdrop-blur-md px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <span>Available for new projects</span>
            </div>

            <Link
              href="/partnership"
              className="group inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-zinc-950/90 backdrop-blur-md px-3 py-1 text-xs font-medium text-amber-300 transition-colors hover:bg-amber-500/20"
            >
              <Sparkles className="h-3 w-3 text-amber-400" />
              <span>Upwork &amp; {agency.name}</span>
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Name & Role Eyebrow */}
          <div className="mb-3">
            <div className="text-sm sm:text-base font-bold tracking-tight text-zinc-100 drop-shadow-md">
              {personal.name}
            </div>
            <div className="mt-0.5 text-xs sm:text-sm font-mono tracking-wide text-amber-400 font-semibold drop-shadow-md">
              Software Engineer &middot; Solutions Architect &middot; Fractional CTO
            </div>
          </div>

          {/* Main Outcome-Driven Headline */}
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl lg:text-[3.4rem] leading-[1.1] drop-shadow-lg">
            I Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Software</span> That Helps Businesses{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Scale</span>.
          </h1>

          {/* Subheadline */}
          <p className="mt-4 text-base sm:text-lg text-zinc-200 leading-relaxed max-w-xl font-normal drop-shadow">
            I help startups, construction companies and growing enterprises transform complex business challenges into scalable SaaS platforms, mobile applications and AI-powered solutions.
          </p>

          {/* Contact-First Primary CTA Group (Sits Cleanly Above the Fold) */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              onClick={() =>
                trackLeadEvent("contact_cta_click", { location: "hero_primary" })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-95 shadow-lg shadow-amber-500/25"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={personal.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackLeadEvent("whatsapp_click", { location: "hero_secondary" })
              }
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 backdrop-blur-md px-5 py-3.5 text-sm font-semibold text-emerald-300 transition-all hover:bg-emerald-500/25 active:scale-95"
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </a>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-200 hover:text-amber-400 px-3 py-2 transition-colors drop-shadow"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Fast Trust & Response SLA Micro-Bar */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              Direct CTO response in &lt;24 hours
            </span>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span>B.Tech. Project Management (LASU)</span>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span>NDA-Safe Enterprise Delivery</span>
          </div>
        </div>

        {/* Compact Stats Strip */}
        <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-7 lg:gap-8 backdrop-blur-[2px] max-w-3xl">
          {personal.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-zinc-100 lg:text-2xl drop-shadow">
                {stat.value}
              </span>
              <span className="mt-0.5 text-xs text-zinc-300 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

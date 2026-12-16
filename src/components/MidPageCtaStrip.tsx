"use client";

import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import { ArrowRight, ArrowUpRight, PhoneCall, Sparkles } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackLeadEvent } from "@/lib/analytics";

export default function MidPageCtaStrip() {
  const { personal } = portfolioConfig;

  return (
    <section
      aria-label="Start a project inquiry"
      className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-zinc-900/90 to-cyan-500/10 p-7 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3 w-3" />
                <span>Direct CTO &amp; Engineering Consultation</span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-100 sm:text-3xl">
                Ready to Build Your Construction Platform or Enterprise SaaS?
              </h2>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                Share your scope and get a direct technical response from Sunkanmi Olowonishaye within 24 hours — available via direct contract, Upwork, or SK PROJECTS.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#contact"
                onClick={() =>
                  trackLeadEvent("contact_cta_click", { location: "mid_page_strip" })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-all hover:bg-amber-400 active:scale-95 shadow-lg shadow-amber-500/20"
              >
                <span>Send Project Brief</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLeadEvent("whatsapp_click", { location: "mid_page_strip" })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-3 text-xs font-bold uppercase tracking-wider text-emerald-300 transition-all hover:bg-emerald-500/25 active:scale-95"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href={personal.phoneCallUrl}
                onClick={() =>
                  trackLeadEvent("phone_call_click", { location: "mid_page_strip" })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-cyan-300 transition-all hover:bg-cyan-500/20 active:scale-95"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Call</span>
              </a>

              <Link
                href="/partnership"
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 hover:text-amber-400 px-2 py-2 transition-colors"
              >
                <span>Hire on Upwork</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

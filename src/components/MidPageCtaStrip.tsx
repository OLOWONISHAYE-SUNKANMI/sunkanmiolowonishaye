"use client";

import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import { ArrowRight, ArrowUpRight, PhoneCall } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackLeadEvent } from "@/lib/analytics";

export default function MidPageCtaStrip() {
  const { personal } = portfolioConfig;

  return (
    <section
      aria-label="Start a project inquiry"
      className="border-b border-zinc-800/80 bg-zinc-950 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-8 sm:p-14 lg:p-16">
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
          />

          <div className="relative z-10 max-w-4xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
              Start a Conversation
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-zinc-100 sm:text-5xl lg:text-6xl leading-[1.06]">
              Have a Bold Product or{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                Platform in Mind?
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
              Share your scope and get a direct technical response from Sunkanmi Olowonishaye within 24 hours — available via direct contract, Upwork, or SK PROJECTS.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                onClick={() =>
                  trackLeadEvent("contact_cta_click", { location: "mid_page_strip" })
                }
                className="group inline-flex items-center gap-2.5 rounded-full bg-amber-500 px-7 py-4 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-all hover:bg-amber-400 active:scale-95 shadow-lg shadow-amber-500/20"
              >
                <span>Send Project Brief</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLeadEvent("whatsapp_click", { location: "mid_page_strip" })
                }
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-6 py-4 text-xs font-bold uppercase tracking-wider text-emerald-300 transition-all hover:bg-emerald-500/25 active:scale-95"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href={personal.phoneCallUrl}
                onClick={() =>
                  trackLeadEvent("phone_call_click", { location: "mid_page_strip" })
                }
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-6 py-4 text-xs font-bold uppercase tracking-wider text-cyan-300 transition-all hover:bg-cyan-500/20 active:scale-95"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Direct Call</span>
              </a>

              <Link
                href="/partnership"
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 hover:text-amber-400 px-3 py-2 transition-colors"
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

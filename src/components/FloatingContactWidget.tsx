"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import { Mail, PhoneCall, X, MessageSquare, ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackLeadEvent } from "@/lib/analytics";

export default function FloatingContactWidget() {
  const [open, setOpen] = useState(false);
  const { personal } = portfolioConfig;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 sm:left-6 z-40 flex flex-col items-start gap-2.5">
      {open && (
        <div className="w-72 rounded-2xl border border-zinc-800 bg-zinc-950/95 p-4 shadow-2xl backdrop-blur-xl ring-1 ring-white/10 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div>
              <div className="text-xs font-bold text-zinc-100">
                Contact Sunkanmi Directly
              </div>
              <div className="text-[11px] text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Typically replies within 24h</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
              aria-label="Close quick contact menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <a
              href={personal.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackLeadEvent("whatsapp_click", { location: "floating_widget" });
                setOpen(false);
              }}
              className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp ({personal.whatsapp})</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={personal.phoneCallUrl}
              onClick={() => {
                trackLeadEvent("phone_call_click", { location: "floating_widget" });
                setOpen(false);
              }}
              className="flex items-center justify-between rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-cyan-400" />
                <span>Direct Call ({personal.phone})</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <Link
              href="/contact"
              onClick={() => {
                trackLeadEvent("contact_cta_click", { location: "floating_widget" });
                setOpen(false);
              }}
              className="flex items-center justify-between rounded-xl bg-amber-500 px-3.5 py-2.5 text-xs font-bold text-zinc-950 hover:bg-amber-400 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <Mail className="h-4 w-4" />
                <span>Send Project Brief</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open quick contact options"
        className="group inline-flex items-center gap-2.5 rounded-full border border-amber-500/40 bg-zinc-950/95 px-4 py-2.5 text-xs font-bold text-zinc-100 shadow-2xl backdrop-blur-md transition-all hover:border-amber-400 hover:scale-105 active:scale-95"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
        </span>
        <MessageSquare className="h-3.5 w-3.5 text-amber-400" />
        <span>Quick Contact</span>
      </button>
    </div>
  );
}

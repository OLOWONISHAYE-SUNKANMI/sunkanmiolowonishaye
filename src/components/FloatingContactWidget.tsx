"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import { Mail, PhoneCall, X, MessageSquare, ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackLeadEvent } from "@/lib/analytics";

export default function FloatingContactWidget() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const { personal } = portfolioConfig;

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!visible && !open) return null;

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 sm:left-6 z-40 flex flex-col items-start gap-2.5">
      {open && (
        <div className="w-72 rounded-[20px] border border-white/15 bg-[#05080c]/95 p-4 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-white">
                Contact Sunkanmi Directly
              </div>
              <div className="text-[11px] text-[#aaa9ad] flex items-center gap-1.5 mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span>Typically replies within 24h</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-[#aaa9ad] hover:bg-white/10 hover:text-white"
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
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121417] px-3.5 py-2.5 text-xs font-medium text-white hover:border-white/30 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <WhatsAppIcon className="h-4 w-4 text-white" />
                <span>WhatsApp ({personal.whatsapp})</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#aaa9ad]" />
            </a>

            <a
              href={personal.phoneCallUrl}
              onClick={() => {
                trackLeadEvent("phone_call_click", { location: "floating_widget" });
                setOpen(false);
              }}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121417] px-3.5 py-2.5 text-xs font-medium text-white hover:border-white/30 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-white" />
                <span>Direct Call ({personal.phone})</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#aaa9ad]" />
            </a>

            <Link
              href="/contact"
              onClick={() => {
                trackLeadEvent("contact_cta_click", { location: "floating_widget" });
                setOpen(false);
              }}
              className="flex items-center justify-between rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#05080c] hover:bg-neutral-200 transition-colors"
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
        aria-label={open ? "Close quick contact options" : "Open quick contact options"}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#05080c]/90 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md transition-all hover:bg-white hover:text-[#05080c] active:scale-95"
      >
        <MessageSquare className="h-3.5 w-3.5" />
        <span>Quick Contact</span>
      </button>
    </div>
  );
}

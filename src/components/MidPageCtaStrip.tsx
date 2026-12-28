"use client";

import { useState } from "react";
import Image from "next/image";
import { portfolioConfig } from "@/data/portfolioData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { MaskedReveal } from "@/components/IgnitexMotion";
import { Check, Copy, Send } from "lucide-react";
import { trackLeadEvent } from "@/lib/analytics";

export default function MidPageCtaStrip() {
  const [channel, setChannel] = useState<"upwork" | "agency">("upwork");
  const [copied, setCopied] = useState(false);
  const { personal, partnership } = portfolioConfig;

  const activeData =
    channel === "upwork"
      ? {
          title: `${partnership.upwork.platform} — ${partnership.upwork.badge}`,
          role: partnership.upwork.role,
          tagline: partnership.upwork.tagline,
          focusAreas: partnership.upwork.focusAreas,
          footerLabel: "Independent Advisory & MVP Builds",
          footerSub: "Milestone escrow & direct engineer access",
          ctaLabel: "Hire on Upwork",
          ctaHref: partnership.upwork.profileUrl,
        }
      : {
          title: `${partnership.agency.name} — ${partnership.agency.badge}`,
          role: partnership.agency.role,
          tagline: partnership.agency.tagline,
          focusAreas: partnership.agency.focusAreas,
          footerLabel: "Full Multidisciplinary Studio",
          footerSub: "Spatial branding, fleet livery & custom SaaS",
          ctaLabel: "Visit skprojects.tech",
          ctaHref: partnership.agency.websiteUrl,
        };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = personal.emailUrl;
    }
  };

  return (
    <section
      aria-label="Engagement channels and partnership"
      className="bg-ignitex-noise text-white py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Header */}
        <div className="max-w-3xl pb-12 sm:pb-16">
          <SectionEyebrow theme="dark">No hidden friction</SectionEyebrow>
          <MaskedReveal>
            <h2 className="mt-5 text-4xl sm:text-6xl lg:text-[78px] font-medium leading-[1.06] tracking-[-0.04em] text-white">
              Clear{" "}
              <span className="font-script text-[1.12em] font-normal leading-[0.8] px-1">
                Channels,
              </span>{" "}
              clear results
            </h2>
          </MaskedReveal>
        </div>

        {/* Ignitex 2-Column Dark Bento (~65% / ~35%) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
          {/* Left Main Engagement Plan Card */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-[20px] border border-white/[0.08] bg-[#121417] p-6 sm:p-9">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <h3 className="text-2xl sm:text-[28px] font-medium tracking-[-0.02em] text-white">
                    {activeData.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#aaa9ad]">
                    {activeData.tagline}
                  </p>
                </div>

                {/* Interactive Pill Toggle */}
                <div
                  role="tablist"
                  aria-label="Engagement channel toggle"
                  className="inline-flex shrink-0 rounded-full border border-white/10 bg-[#080a0c] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={channel === "upwork"}
                    onClick={() => setChannel("upwork")}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                      channel === "upwork"
                        ? "bg-white text-[#05080c]"
                        : "text-[#aaa9ad] hover:text-white"
                    }`}
                  >
                    Upwork / Direct
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={channel === "agency"}
                    onClick={() => setChannel("agency")}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                      channel === "agency"
                        ? "bg-white text-[#05080c]"
                        : "text-[#aaa9ad] hover:text-white"
                    }`}
                  >
                    SK PROJECTS
                  </button>
                </div>
              </div>

              <div key={channel} className="mt-6 animate-ignitex-panel">
                <div className="text-xs font-medium uppercase tracking-widest text-[#aaa9ad]">
                  What&apos;s included
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeData.focusAreas.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/90"
                    >
                      <FourPointStar className="h-3 w-3 mt-1 text-white" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Nested Dark Footer Bar */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[14px] border border-white/[0.06] bg-[#080a0c] p-5">
              <div>
                <div className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-white">
                  {activeData.footerLabel}
                </div>
                <div className="text-xs text-[#aaa9ad] mt-0.5">
                  {activeData.footerSub}
                </div>
              </div>

              <PillButton
                href={activeData.ctaHref}
                external={true}
                variant="white"
                onClick={() =>
                  trackLeadEvent(
                    channel === "upwork" ? "upwork_click" : "agency_click",
                    { location: "engagement_bento" }
                  )
                }
              >
                {activeData.ctaLabel}
              </PillButton>
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {/* Top Card: Discovery / Direct Consultation */}
            <div className="flex-1 flex flex-col justify-between rounded-[20px] border border-white/[0.08] bg-[#121417] p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/15 shrink-0">
                    <Image
                      src="/images/sunkanmi-hero.jpg"
                      alt={personal.name}
                      fill
                      sizes="44px"
                      className="object-cover object-top grayscale"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Available for Engagements
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-white">
                  Schedule a technical scoping call
                </h3>
                <p className="mt-2 text-sm text-[#aaa9ad] leading-relaxed">
                  Share your architecture goals or brand brief and get a direct response within 24 hours.
                </p>
              </div>

              <div className="mt-7">
                <PillButton
                  href="#contact"
                  variant="white"
                  onClick={() =>
                    trackLeadEvent("contact_cta_click", {
                      location: "engagement_bento_call",
                    })
                  }
                >
                  Send project brief
                </PillButton>
              </div>
            </div>

            {/* Bottom Card: Email Click-to-Copy */}
            <div className="rounded-[20px] border border-white/[0.08] bg-[#121417] p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
                <Send className="h-4 w-4" />
              </div>
              <h3 className="mt-5 text-lg font-medium tracking-[-0.02em] text-white">
                Do you prefer email?
              </h3>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-2 inline-flex items-center gap-2 text-sm text-[#aaa9ad] hover:text-white transition-colors break-all text-left"
              >
                <span>{personal.contactEmail}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-white shrink-0" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                )}
              </button>
              {copied && (
                <div className="mt-1 text-[11px] text-white">
                  Email copied to clipboard
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

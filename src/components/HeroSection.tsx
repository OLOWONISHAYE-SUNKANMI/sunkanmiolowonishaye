"use client";

import Image from "next/image";
import { portfolioConfig } from "@/data/portfolioData";
import { FourPointStar, PillButton } from "@/components/IgnitexUI";
import { trackLeadEvent } from "@/lib/analytics";

export default function HeroSection() {
  const { personal, agency } = portfolioConfig;

  const capabilities = [
    { num: "(01)", label: "Construction intelligence" },
    { num: "(02)", label: "Enterprise SaaS & RBAC" },
    { num: "(03)", label: "IoT & hardware telemetry" },
    { num: "(04)", label: "Construction branding" },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#05080c] text-white flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-12">
      {/* Full-Bleed Moody Monochrome Editorial Portrait Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/sunkanmi-hero.jpg"
          alt="Sunkanmi Olowonishaye — Software Engineer, CTO & Systems Architect"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_8%] sm:object-[76%_4%] grayscale contrast-125 brightness-[0.52] animate-photo-reveal"
        />
        {/* Ignitex dramatic monochrome dark vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05080c] via-[#05080c]/75 to-[#05080c]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05080c] via-transparent to-[#05080c]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,transparent_0%,rgba(5,8,12,0.75)_72%)]" />
      </div>

      {/* Top/Mid Display Lockup */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 pt-4 sm:pt-8">
        <h1 className="select-none">
          <span className="block text-[clamp(3.75rem,13vw,12rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#f0f0f0]">
            Systems
          </span>
          <span className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-6 -mt-2 sm:-mt-6 lg:-mt-10">
            <span className="font-script text-[clamp(5.25rem,18vw,17.5rem)] leading-[0.78] tracking-[-0.04em] text-[#aaa9ad]">
              &amp;
            </span>
            <span className="text-[clamp(3.75rem,13vw,12rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-white">
              Strategy
            </span>
          </span>
        </h1>
      </div>

      {/* Bottom Split: Left Star + Lead Statement / Right Numbered Capabilities + Pill CTA */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 mt-14 sm:mt-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          {/* Bottom-Left */}
          <div className="max-w-[420px]">
            <div className="flex items-start gap-3">
              <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
              <p className="text-base sm:text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-white/90">
                I help startups, construction companies and growing enterprises transform complex business challenges into scalable SaaS platforms, mobile applications and AI-powered solutions.
              </p>
            </div>
            <p className="mt-6 text-xs sm:text-sm text-[#aaa9ad] tracking-[-0.01em]">
              &copy; 2026 {personal.name} &bull; {agency.name}
            </p>
          </div>

          {/* Bottom-Right */}
          <div className="flex flex-col items-start lg:items-end gap-7">
            <ul className="space-y-2 text-left lg:text-right">
              {capabilities.map((cap) => (
                <li
                  key={cap.num}
                  className="flex items-baseline gap-2.5 lg:justify-end"
                >
                  <span className="font-script text-2xl leading-none text-[#aaa9ad]">
                    {cap.num}
                  </span>
                  <span className="text-base sm:text-lg font-medium tracking-[-0.02em] text-white">
                    {cap.label}
                  </span>
                </li>
              ))}
            </ul>

            <PillButton
              href="#contact"
              variant="white"
              onClick={() =>
                trackLeadEvent("contact_cta_click", { location: "hero_primary" })
              }
            >
              Let&apos;s work together
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { MaskedReveal, StaggerReveal } from "@/components/IgnitexMotion";
import { getInquiryHref } from "@/lib/routes";
import { Building2, Compass, Shield, Truck } from "lucide-react";

export default function BrandingShowcase() {
  const { agency, personal } = portfolioConfig;

  return (
    <section
      id="construction-branding"
      className="bg-white text-[#05080c] py-20 sm:py-28 lg:py-36 border-t border-[#e5e5e5]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Centered Ignitex Header */}
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow theme="light">Why teams partner with us</SectionEyebrow>
          <MaskedReveal>
            <h2 className="mt-5 text-4xl sm:text-6xl lg:text-[78px] font-medium leading-[1.06] tracking-[-0.04em] text-[#05080c]">
              Your brand{" "}
              <span className="font-script text-[1.12em] font-normal leading-[0.8] px-1">
                Deserves
              </span>{" "}
              <br className="hidden sm:block" />
              precision
            </h2>
          </MaskedReveal>
          <p className="mt-5 text-base text-[#5b5b5b] leading-relaxed">
            Industrial construction branding, spatial site identity, and turnkey digital product engineering delivered through{" "}
            <strong className="font-semibold text-[#05080c]">{agency.name}</strong>.
          </p>
        </div>

        {/* Exact Ignitex Asymmetric 3-Column Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Left 2 Columns Wrapper */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            {/* Top Row: 2 Equal Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Card 1: Site Hoardings & Perimeter Graphics */}
              <div className="flex flex-col justify-between rounded-[16px] bg-[#f5f5f5] p-6 sm:p-7 min-h-[290px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#5b5b5b]">01 / Spatial Identity</span>
                    <Building2 className="h-5 w-5 text-[#05080c]" />
                  </div>
                  <h3 className="mt-4 text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#05080c]">
                    Site Hoardings &amp; Perimeter Graphics
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5b5b5b] leading-relaxed">
                    Monumental perimeter hoardings, acoustic barrier wraps, and pedestrian wayfinding engineered for high-traffic civil sites.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {["Acoustic Wraps", "3D Lettering", "Wayfinding", "1:1 Print Vectors"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white border border-[#e5e5e5] px-3 py-1 text-[11px] font-medium text-[#05080c]"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Card 2: Machinery & Fleet Livery + Concentric Studio Radar */}
              <div className="relative overflow-hidden flex flex-col justify-between rounded-[16px] bg-[#f5f5f5] p-6 sm:p-7 min-h-[290px]">
                {/* Subtle concentric circles motif */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -bottom-14 h-56 w-56 rounded-full border border-black/[0.08] animate-ignitex-radar"
                />
                <div
                  aria-hidden="true"
                  style={{ animationDelay: "1.2s" }}
                  className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 rounded-full border border-black/[0.08] animate-ignitex-radar"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#5b5b5b]">02 / Heavy Plant</span>
                    <Truck className="h-5 w-5 text-[#05080c]" />
                  </div>
                  <h3 className="mt-4 text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#05080c]">
                    Machinery &amp; Fleet Livery Systems
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5b5b5b] leading-relaxed">
                    Weather-resistant reflective livery for vans, flatbeds, excavators, and tower cranes projecting undeniable scale.
                  </p>
                </div>

                <div className="mt-6 relative z-10 flex items-center justify-between border-t border-[#e5e5e5] pt-4">
                  <span className="text-xs font-black uppercase tracking-tight text-[#05080c]">
                    {agency.name}™
                  </span>
                  <span className="text-xs text-[#5b5b5b]">Class R2 Reflective Specs</span>
                </div>
              </div>
            </div>

            {/* Bottom Row under Cols 1-2: 3 Equal Sub-Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* Sub-card 1: Regulatory & HSE Signage */}
              <div className="flex flex-col justify-between rounded-[16px] bg-[#f5f5f5] p-5 min-h-[210px]">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e5e5e5] text-[#05080c]">
                  <Shield className="h-4 w-4" />
                </div>
                <div className="mt-6">
                  <h3 className="text-base font-medium tracking-[-0.02em] text-[#05080c]">
                    HSE &amp; Site Signage
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5b5b5b] leading-relaxed">
                    High-contrast PPE mandatory boards, evacuation maps, and zoned site signage.
                  </p>
                </div>
              </div>

              {/* Sub-card 2: Moody Dark "Reliable & Future-ready" Card */}
              <div className="relative overflow-hidden flex flex-col items-center justify-center rounded-[16px] bg-[#05080c] text-white p-6 text-center min-h-[210px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.12)_0%,transparent_70%)]"
                />
                <Compass className="h-5 w-5 text-white/70 mb-3 relative z-10" />
                <div className="relative z-10 text-xl font-medium tracking-[-0.02em] leading-tight">
                  Reliable &amp; <br />
                  <span className="font-script text-3xl font-normal text-white">
                    Future-ready
                  </span>
                </div>
                <p className="relative z-10 mt-2 text-[11px] text-[#aaa9ad]">
                  Public bid &amp; tender decks
                </p>
              </div>

              {/* Sub-card 3: Direct CTO Access Mini Chat UI */}
              <div className="flex flex-col justify-between rounded-[16px] bg-[#f5f5f5] p-5 min-h-[210px]">
                <h3 className="text-base font-medium tracking-[-0.02em] text-[#05080c]">
                  Direct CTO Support
                </h3>
                <div className="mt-4 space-y-2">
                  <div className="w-fit rounded-2xl rounded-bl-sm bg-[#05080c] px-3.5 py-2 text-[11px] text-white">
                    Need a site rebrand or SaaS build?
                  </div>
                  <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-white border border-[#e5e5e5] px-3.5 py-2 text-[11px] text-[#05080c]">
                    Direct reply &lt;24h on WhatsApp
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Full-Height Dark Strategic Card */}
          <StaggerReveal delayMs={140} className="h-full">
            <div className="h-full flex flex-col justify-between rounded-[16px] bg-ignitex-noise text-white p-7 sm:p-8 border border-white/10 transition-colors hover:border-white/25">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest text-[#aaa9ad]">
                {agency.badge}
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-medium tracking-[-0.03em] leading-tight text-white">
                Strategic studio delivery via {agency.name}
              </h3>

              <ul className="mt-7 space-y-3.5 border-t border-white/10 pt-6">
                {[
                  ...agency.coreDisciplines,
                  "1:1 Print-ready vectors & contractor manuals",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/90"
                  >
                    <FourPointStar className="h-3.5 w-3.5 mt-1 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <PillButton
                  href={agency.websiteUrl}
                  external={true}
                  variant="white"
                >
                  {agency.ctaText}
                </PillButton>
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-5 flex items-center justify-between text-xs text-[#aaa9ad]">
              <Link
                href={getInquiryHref({
                  serviceSlug: "construction-branding",
                  source: "branding_showcase",
                })}
                className="text-white hover:underline"
              >
                Discuss a brand rollout &rarr;
              </Link>
              <span>&copy; 2026 {personal.name.split(" ")[0]}</span>
            </div>
            </div>
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import ProjectsSection from "@/components/ProjectsSection";
import { portfolioConfig } from "@/data/portfolioData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Work & Project Portfolio | Construction Tech & Enterprise SaaS",
  description:
    "Explore Construction Tech and Enterprise SaaS platforms engineered by Sunkanmi Olowonishaye over 5+ years: hardware telemetry architectures, conversational field-reporting SaaS, RBAC client suites, and SK PROJECTS brand systems.",
  keywords: [
    "Construction Tech Portfolio",
    "Construction SaaS Engineer",
    "Enterprise SaaS Architecture",
    "Sunkanmi Olowonishaye Projects",
    "Construction Software Case Studies",
    "IoT Telemetry Architecture",
    "SK PROJECTS Portfolio",
  ],
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  const projectCount = String(portfolioConfig.projects.length).padStart(2, "0");

  return (
    <div className="flex min-h-screen flex-col bg-[#05080c] text-white">
      <BreadcrumbJsonLd items={[{ name: "Portfolio", path: "/projects" }]} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Ignitex Dark Editorial Hero */}
        <section className="relative overflow-hidden bg-ignitex-noise text-white pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
            {/* Top Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 text-sm tracking-[-0.02em] pb-10 sm:pb-14 border-b border-white/10">
              <div>
                <SectionEyebrow theme="dark">
                  5+ Years &bull; Construction &amp; SaaS Impact
                </SectionEyebrow>
              </div>
              <div className="sm:text-center text-[#aaa9ad]">
                ({projectCount} Featured Builds)
              </div>
              <div className="sm:text-right text-[#aaa9ad]">
                NDA-Safe Architecture Portfolio
              </div>
            </div>

            {/* Oversized Mixed-Font Lockup */}
            <div className="pt-10 sm:pt-14">
              <h1 className="select-none">
                <span className="block text-[clamp(3.25rem,11vw,9.5rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#f0f0f0]">
                  Selected
                </span>
                <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 -mt-2 sm:-mt-5">
                  <span className="font-script text-[clamp(4.5rem,14vw,13rem)] leading-[0.78] tracking-[-0.04em] text-[#aaa9ad]">
                    &amp;
                  </span>
                  <span className="text-[clamp(3.25rem,11vw,9.5rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-white">
                    Shipped
                  </span>
                </span>
              </h1>
            </div>

            {/* Bottom Split */}
            <div className="mt-12 sm:mt-16 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-start gap-3">
                  <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
                  <p className="text-base sm:text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-white/90">
                    A curated overview of construction intelligence platforms, conversational field-reporting SaaS, enterprise RBAC systems, and industrial brand architectures delivered across 5+ years of engineering leadership.
                  </p>
                </div>

                {/* NDA Compliance Notice */}
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-[#aaa9ad]">
                  <ShieldCheck className="h-3.5 w-3.5 text-white shrink-0" />
                  <span>Client identities &amp; proprietary URLs are withheld to honor NDA agreements</span>
                </div>
              </div>

              {/* Right Verified Channels & CTA */}
              <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
                <PillButton href="/contact" variant="white">
                  Start a project
                </PillButton>
                <div className="flex flex-wrap items-center gap-5 text-xs text-[#aaa9ad]">
                  <a
                    href={portfolioConfig.agency.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>SK PROJECTS (skprojects.tech)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={portfolioConfig.personal.upwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Verified Upwork Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section with Full Filtering and Case Study Links / Quick Preview */}
        <ProjectsSection />

        {/* NDA-Safe Verification & Private Reference Note */}
        <section className="bg-ignitex-noise text-white border-t border-white/10 py-16">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div className="rounded-[20px] border border-white/10 bg-[#121417] p-6 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-2xl">
                <SectionEyebrow theme="dark">
                  Verified Delivery &amp; Private References
                </SectionEyebrow>
                <p className="mt-3 text-sm text-[#aaa9ad] leading-relaxed">
                  To protect client confidentiality and NDA commitments, proprietary screenshots, client logos, and private URLs are not published publicly. Architecture walkthroughs, code samples, and verified Upwork history are available during discovery calls.
                </p>
              </div>
              <PillButton
                href={portfolioConfig.personal.upwork}
                external={true}
                variant="white"
              >
                View Upwork history
              </PillButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

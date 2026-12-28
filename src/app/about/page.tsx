import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import AboutSection from "@/components/AboutSection";
import { portfolioConfig } from "@/data/portfolioData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import GithubIcon from "@/components/GithubIcon";

export const metadata: Metadata = {
  title: "About & Curriculum Vitae",
  description:
    "Curriculum Vitae and professional summary of Sunkanmi Olowonishaye: Construction & SaaS Software Engineer, CTO, and B.Tech. in Project Management Technology graduate (LASU) with 5+ years building scalable platforms.",
  keywords: [
    "Sunkanmi Olowonishaye CV",
    "Olowonishaye Sunkanmi Resume",
    "Construction SaaS Engineer",
    "Construction CTO Lagos",
    "Enterprise SaaS Architect Nigeria",
    "Lagos State University Project Management Technology",
  ],
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { personal, agency } = portfolioConfig;

  return (
    <div className="flex min-h-screen flex-col bg-[#05080c] text-white">
      <BreadcrumbJsonLd items={[{ name: "About & CV", path: "/about" }]} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Ignitex Dark Editorial Hero */}
        <section className="relative overflow-hidden bg-[#05080c] text-white pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10">
          {/* Subtle Monochrome Portrait Backdrop */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/images/sunkanmi-hero.jpg"
              alt={personal.name}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_8%] sm:object-[80%_4%] grayscale contrast-125 brightness-[0.38]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05080c] via-[#05080c]/85 to-[#05080c]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05080c] via-transparent to-[#05080c]/75" />
          </div>

          <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
            {/* Top 3-Column Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 text-sm tracking-[-0.02em] pb-10 sm:pb-14 border-b border-white/10">
              <div>
                <SectionEyebrow theme="dark">Curriculum Vitae &amp; Background</SectionEyebrow>
              </div>
              <div className="sm:text-center text-[#aaa9ad]">
                (&copy;21&ndash;26)
              </div>
              <div className="sm:text-right text-[#aaa9ad]">
                {personal.location}
              </div>
            </div>

            {/* Oversized Mixed-Font Lockup */}
            <div className="pt-10 sm:pt-14">
              <h1 className="select-none">
                <span className="block text-[clamp(3rem,10vw,8.75rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#f0f0f0]">
                  Sunkanmi
                </span>
                <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 -mt-1 sm:-mt-4">
                  <span className="font-script text-[clamp(3.75rem,12vw,11rem)] leading-[0.82] tracking-[-0.03em] text-[#aaa9ad]">
                    Olowonishaye
                  </span>
                </span>
              </h1>
              <p className="mt-5 text-sm sm:text-base font-medium tracking-[-0.01em] text-[#aaa9ad]">
                {personal.role}
              </p>
            </div>

            {/* Bottom Split */}
            <div className="mt-12 sm:mt-16 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-start gap-3">
                  <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
                  <p className="text-base sm:text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-white/90">
                    {personal.bio}
                  </p>
                </div>

                {/* Monochrome Quick Info Pills */}
                <div className="mt-7 flex flex-wrap gap-2.5 text-xs text-white/90">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#aaa9ad]" />
                    <span>{personal.location}</span>
                  </span>
                  <a
                    href={personal.phoneCallUrl}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 hover:border-white/40 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#aaa9ad]" />
                    <span>Call: {personal.phone}</span>
                  </a>
                  <a
                    href={personal.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 hover:border-white/40 transition-colors"
                  >
                    <span>WhatsApp: {personal.whatsapp}</span>
                  </a>
                  <a
                    href={personal.emailUrl}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 hover:border-white/40 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#aaa9ad]" />
                    <span>{personal.contactEmail}</span>
                  </a>
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
                <PillButton href={personal.emailUrl} variant="white">
                  Contact for CTO / Advisory
                </PillButton>
                <div className="flex flex-wrap items-center gap-5 text-xs text-[#aaa9ad]">
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={agency.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>{agency.name} (skprojects.tech)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed CV Timeline & Skills */}
        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}

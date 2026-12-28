import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { portfolioConfig } from "@/data/portfolioData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";

export const metadata: Metadata = {
  title: "Contact & Project Inquiries",
  description:
    "Direct contact page for Sunkanmi Olowonishaye: CTO roles, construction technology advisory, enterprise software builds, construction branding, and studio commissions via SK PROJECTS.",
  keywords: [
    "Contact Sunkanmi Olowonishaye",
    "Hire Construction Software Engineer",
    "Construction Tech CTO Consulting",
    "SK PROJECTS Contact",
    "Lagos Construction Tech Consultant",
  ],
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const { personal } = portfolioConfig;

  const directChannels = [
    { num: "(01)", label: personal.contactEmail, href: personal.emailUrl },
    { num: "(02)", label: `WhatsApp: ${personal.whatsapp}`, href: personal.whatsappUrl, external: true },
    { num: "(03)", label: `Voice: ${personal.phone}`, href: personal.phoneCallUrl },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#05080c] text-white">
      <BreadcrumbJsonLd items={[{ name: "Contact", path: "/contact" }]} />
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
                <SectionEyebrow theme="dark">Direct Inquiries</SectionEyebrow>
              </div>
              <div className="sm:text-center text-[#aaa9ad]">
                Direct CTO Response &lt;24h
              </div>
              <div className="sm:text-right text-[#aaa9ad]">
                {personal.location} &bull; Global Remote
              </div>
            </div>

            {/* Oversized Mixed-Font Lockup */}
            <div className="pt-10 sm:pt-14">
              <h1 className="select-none">
                <span className="block text-[clamp(3.25rem,11vw,9.5rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#f0f0f0]">
                  Get In
                </span>
                <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 -mt-2 sm:-mt-5">
                  <span className="font-script text-[clamp(4.5rem,15vw,13.5rem)] leading-[0.8] tracking-[-0.03em] text-[#aaa9ad]">
                    Touch
                  </span>
                </span>
              </h1>
            </div>

            {/* Bottom Split */}
            <div className="mt-12 sm:mt-16 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <div className="flex items-start gap-3">
                  <FourPointStar className="h-3.5 w-3.5 text-white mt-1.5" />
                  <p className="text-base sm:text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-white/90">
                    Reach out for CTO leadership, enterprise software architecture, hardware telemetry integration (Trimble / NDT), or construction branding via SK PROJECTS.
                  </p>
                </div>

                <div className="mt-8">
                  <PillButton href="#contact-form" variant="white">
                    Jump to inquiry form
                  </PillButton>
                </div>
              </div>

              <ul className="space-y-2.5 text-left lg:text-right">
                {directChannels.map((ch) => (
                  <li key={ch.num} className="flex items-baseline gap-2.5 lg:justify-end">
                    <span className="font-script text-2xl leading-none text-[#aaa9ad]">
                      {ch.num}
                    </span>
                    <a
                      href={ch.href}
                      target={ch.external ? "_blank" : undefined}
                      rel={ch.external ? "noopener noreferrer" : undefined}
                      className="text-base font-medium tracking-[-0.02em] text-white hover:opacity-75 transition-opacity break-all"
                    >
                      {ch.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section Form & Details */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

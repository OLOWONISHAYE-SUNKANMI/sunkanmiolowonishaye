"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { portfolioConfig } from "@/data/portfolioData";
import { MaskedReveal } from "@/components/IgnitexMotion";
import { ArrowRight, ArrowUpRight, Briefcase, Globe, MessageCircle } from "lucide-react";
import GithubIcon from "@/components/GithubIcon";

export default function Footer() {
  const router = useRouter();
  const [quickEmail, setQuickEmail] = useState("");
  const currentYear = 2026;
  const { personal, agency } = portfolioConfig;

  const handleStayConnected = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/contact#contact-form");
  };

  const mainLinksCol1 = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About & CV" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/insights", label: "Insights" },
    { href: "/resources", label: "Resources" },
  ];

  const mainLinksCol2 = [
    { href: "/workflow", label: "Workflow Hub" },
    { href: "/workflow/construction-branding", label: "Branding" },
    { href: "/workflow/construction-systems", label: "Systems & IoT" },
    { href: "/workflow/project-management", label: "PM Delivery" },
    { href: "/partnership", label: "Partnership" },
    { href: "/contact", label: "Contact" },
  ];

  const socialRows = [
    {
      label: "WhatsApp",
      href: personal.whatsappUrl,
      icon: MessageCircle,
    },
    {
      label: "GitHub",
      href: personal.github,
      icon: GithubIcon,
    },
    {
      label: "Upwork",
      href: personal.upwork,
      icon: Briefcase,
    },
    {
      label: "SK PROJECTS",
      href: agency.websiteUrl,
      icon: Globe,
    },
  ];

  return (
    <footer className="bg-ignitex-noise border-t border-white/10 text-white pt-20 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-16 border-b border-white/10">
          {/* Col 1: Stay Connected */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-medium tracking-[-0.02em] text-white">
              Stay connected
            </h3>
            <p className="mt-2.5 text-sm text-[#aaa9ad] leading-relaxed max-w-xs">
              Start a conversation on construction intelligence platforms, enterprise SaaS, or branding via {agency.name}.
            </p>
            <form onSubmit={handleStayConnected} className="mt-5 max-w-sm">
              <div className="flex items-center rounded-[10px] border border-white/10 bg-[#121417] p-1.5 pl-4 focus-within:border-white/30 transition-colors">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Enter your email to start a project inquiry"
                  className="w-full bg-transparent text-sm text-white placeholder-[#aaa9ad] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Proceed to contact form"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#05080c] transition-transform hover:scale-95"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Col 2: Main Links in 2 Sub-Columns */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-medium tracking-[-0.02em] text-white">
              Main links
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
              <ul className="space-y-2.5">
                {mainLinksCol1.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#aaa9ad] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {mainLinksCol2.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#aaa9ad] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: Get in touch + Base */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-lg font-medium tracking-[-0.02em] text-white">
                Get in touch
              </h3>
              <div className="mt-3 space-y-1.5">
                <a
                  href={personal.phoneCallUrl}
                  className="block text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white hover:opacity-80 transition-opacity"
                >
                  {personal.phone}
                </a>
                <a
                  href={personal.emailUrl}
                  className="block text-base sm:text-lg font-medium tracking-[-0.02em] text-white hover:opacity-80 transition-opacity break-all"
                >
                  {personal.contactEmail}
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-[#aaa9ad]">
                Base of operations
              </h4>
              <p className="mt-1 text-sm text-white">
                {personal.location} &bull; Global Remote
              </p>
              <p className="mt-0.5 text-xs text-[#aaa9ad]">
                WhatsApp: {personal.whatsapp}
              </p>
            </div>
          </div>
        </div>

        {/* Middle Row: 30% Social Link Rows / 70% Giant Condensed Wordmark */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-end py-12">
          {/* Left 4 Bordered Social Rows */}
          <div className="lg:col-span-4 divide-y divide-white/10 border-t border-b border-white/10">
            {socialRows.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-3.5 text-sm text-[#aaa9ad] hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-white/70 group-hover:text-white transition-colors" />
                    <span className="font-medium tracking-[-0.01em]">{item.label}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              );
            })}
          </div>

          {/* Right Oversized Condensed Wordmark with Ignitex Masked Rise */}
          <div
            aria-hidden="true"
            className="lg:col-span-8 flex items-end lg:justify-end select-none overflow-hidden"
          >
            <MaskedReveal delayMs={80}>
              <span className="block text-[15vw] sm:text-[12vw] lg:text-[9.5vw] font-black uppercase leading-[0.84] tracking-[-0.05em] text-white">
                SUNKANMI<sup className="text-[0.28em] font-semibold align-super ml-1">™</sup>
              </span>
            </MaskedReveal>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#aaa9ad]">
          <div className="flex items-center gap-1.5">
            <span>Powered by</span>
            <a
              href={agency.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white font-medium hover:underline"
            >
              <span>{agency.name} (skprojects.tech)</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span>&copy;{currentYear} {personal.name}. All rights reserved</span>
            <span aria-hidden="true">&bull;</span>
            <Link href="/privacy" className="text-white/80 hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

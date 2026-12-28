"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolioConfig } from "@/data/portfolioData";
import { ArrowUpRight, X } from "lucide-react";
import { FourPointStar, PillButton } from "@/components/IgnitexUI";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const projectCount = String(portfolioConfig.projects.length).padStart(2, "0");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (drawerOpen) setDrawerOpen(false);
  }

  const primaryLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects", count: projectCount },
    { href: "/contact", label: "Contact" },
  ];

  const workflowLinks = [
    { href: "/workflow", label: "All Workflows Hub" },
    { href: "/workflow/construction-branding", label: "Construction Branding" },
    { href: "/workflow/construction-systems", label: "Construction Systems & IoT" },
    { href: "/workflow/project-management", label: "Technical Project Management" },
  ];

  const secondaryLinks = [
    { href: "/insights", label: "Insights & Journal" },
    { href: "/partnership", label: "Partnership (Upwork & SK PROJECTS)" },
    { href: "/resources", label: "Resources & Scope Estimator" },
    { href: "/privacy", label: "Privacy Policy" },
  ];

  return (
    <>
      <header
        className={`${
          isHome ? "fixed" : "sticky"
        } top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || !isHome
            ? "bg-[#05080c]/90 backdrop-blur-md border-b border-white/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#05080c] focus:outline-none"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-10">
          {/* Left: Condensed Bold Wordmark */}
          <Link
            href="/"
            className="text-lg sm:text-xl font-black uppercase tracking-[-0.04em] text-white transition-opacity hover:opacity-80"
          >
            SUNKANMI<sup className="text-[10px] font-semibold ml-0.5 align-super">™</sup>
          </Link>

          {/* Center: Location */}
          <div className="hidden lg:flex items-center gap-1.5 text-sm tracking-[-0.02em]">
            <span className="text-[#aaa9ad]">Based in:</span>
            <span className="text-white font-medium">
              {portfolioConfig.personal.location}
            </span>
          </div>

          {/* Right: Inline Links + Minimalist 3-Line Staggered Hamburger */}
          <div className="flex items-center gap-6 lg:gap-8">
            <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
              {primaryLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`inline-flex items-center gap-1.5 text-[15px] tracking-[-0.02em] transition-colors ${
                      isActive
                        ? "text-white font-medium"
                        : "text-[#aaa9ad] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-white"
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.label}</span>
                    {link.count && (
                      <sup className="text-[10px] text-[#aaa9ad] font-normal ml-0.5">
                        ({link.count})
                      </sup>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Staggered 3-line menu trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="ignitex-nav-drawer"
              aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
              className="group flex h-9 w-9 flex-col items-end justify-center gap-[5px] rounded-full text-white transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="block h-[1.5px] w-6 bg-white transition-all group-hover:w-7" />
              <span className="block h-[1.5px] w-4 bg-white transition-all group-hover:w-7" />
              <span className="block h-[1.5px] w-6 bg-white transition-all group-hover:w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Ignitex Editorial Drawer */}
      {drawerOpen && (
        <div
          id="ignitex-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          className="fixed inset-0 z-[60] bg-[#05080c]/98 backdrop-blur-xl text-white overflow-y-auto animate-in fade-in duration-200"
        >
          <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col justify-between px-5 sm:px-10 py-6">
            {/* Drawer Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="text-lg sm:text-xl font-black uppercase tracking-[-0.04em] text-white"
              >
                SUNKANMI<sup className="text-[10px] font-semibold ml-0.5 align-super">™</sup>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121417] text-white hover:bg-white hover:text-[#05080c] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Drawer Main Grid */}
            <div className="my-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Primary Navigation */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#aaa9ad] mb-4">
                  <FourPointStar className="h-3 w-3 text-white" />
                  <span>Main Navigation</span>
                </div>
                {primaryLinks.map((link, idx) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-white/10 py-3 transition-colors hover:border-white"
                  >
                    <span className="font-script text-2xl text-[#aaa9ad] group-hover:text-white">
                      (0{idx + 1})
                    </span>
                    <span className="text-3xl sm:text-5xl font-medium tracking-[-0.04em] text-white group-hover:translate-x-2 transition-transform">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Workflows, Insights & Channels */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-10 lg:pl-10">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#aaa9ad] mb-4">
                    <FourPointStar className="h-3 w-3 text-white" />
                    <span>Specialized Workflows</span>
                  </div>
                  <ul className="space-y-3">
                    {workflowLinks.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          className="text-base text-[#aaa9ad] hover:text-white transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#aaa9ad] mt-9 mb-4">
                    <FourPointStar className="h-3 w-3 text-white" />
                    <span>More Pages</span>
                  </div>
                  <ul className="space-y-3">
                    {secondaryLinks.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          className="text-base text-[#aaa9ad] hover:text-white transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-[20px] border border-white/10 bg-[#121417] p-6">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#aaa9ad]">
                      Direct Channels
                    </span>
                    <div className="mt-4 space-y-2.5 text-sm">
                      <a
                        href={portfolioConfig.personal.emailUrl}
                        className="block text-white hover:underline break-all"
                      >
                        {portfolioConfig.personal.contactEmail}
                      </a>
                      <a
                        href={portfolioConfig.personal.phoneCallUrl}
                        className="block text-[#aaa9ad] hover:text-white"
                      >
                        Call: {portfolioConfig.personal.phone}
                      </a>
                      <a
                        href={portfolioConfig.personal.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[#aaa9ad] hover:text-white"
                      >
                        WhatsApp: {portfolioConfig.personal.whatsapp}
                      </a>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-2.5 text-sm">
                      <a
                        href={portfolioConfig.personal.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between text-[#aaa9ad] hover:text-white"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={portfolioConfig.personal.upwork}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between text-[#aaa9ad] hover:text-white"
                      >
                        <span>Upwork Profile</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={portfolioConfig.agency.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between text-[#aaa9ad] hover:text-white"
                      >
                        <span>SK PROJECTS Studio</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-8">
                    <PillButton
                      href="/contact"
                      variant="white"
                      onClick={() => setDrawerOpen(false)}
                      className="w-full"
                    >
                      Start a project
                    </PillButton>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#aaa9ad]">
              <span>Based in: {portfolioConfig.personal.location} • Global Remote</span>
              <span>© 2026 {portfolioConfig.personal.name} • {portfolioConfig.agency.name}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

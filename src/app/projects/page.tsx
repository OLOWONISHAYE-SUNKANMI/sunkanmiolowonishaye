import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import ProjectsSection from "@/components/ProjectsSection";
import { portfolioConfig } from "@/data/portfolioData";
import { Briefcase, ShieldCheck, ArrowUpRight } from "lucide-react";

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
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <BreadcrumbJsonLd items={[{ name: "Portfolio", path: "/projects" }]} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Page Header */}
        <section className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24 bg-grid-pattern">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <Briefcase className="h-3.5 w-3.5" />
                <span>5+ Years • Construction &amp; SaaS Engineering Impact</span>
              </div>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
                Project Portfolio &amp; Architecture Impact
              </h1>
              <p className="mt-6 text-lg text-zinc-300 leading-relaxed">
                A curated overview of construction intelligence platforms, conversational field-reporting SaaS, enterprise RBAC systems, and industrial brand architectures delivered across 5+ years of engineering leadership.
              </p>
            </div>

            {/* NDA Compliance Notice & Verified Channels */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs text-zinc-300">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Client identities &amp; proprietary URLs are withheld to honor NDA agreements</span>
              </div>

              <a
                href={portfolioConfig.agency.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
              >
                <span>SK PROJECTS (skprojects.tech)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={portfolioConfig.personal.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20"
              >
                <span>Verified Upwork Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Projects Section with Full Filtering and Case Study Links / Quick Preview */}
        <ProjectsSection />

        {/* NDA-Safe Verification & Private Reference Note */}
        <section className="border-b border-zinc-800/80 bg-zinc-950 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Verified Delivery &amp; Private References</span>
                </div>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  To protect client confidentiality and NDA commitments, proprietary screenshots, client logos, and private URLs are not published publicly. Architecture walkthroughs, code samples, and verified Upwork history are available during discovery calls.
                </p>
              </div>
              <a
                href={portfolioConfig.personal.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-cyan-300 hover:bg-cyan-500/20 transition-colors"
              >
                <span>View Verified Upwork History</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

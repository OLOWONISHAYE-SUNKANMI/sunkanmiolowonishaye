import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { getInquiryHref } from "@/lib/routes";
import { ArrowRight, CheckSquare, Sliders, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering Resources & Planning Checklists",
  description:
    "Ungated engineering checklists and interactive project scope estimator for founders and construction teams planning SaaS MVPs, digital field reporting, or codebase rescues.",
  alternates: {
    canonical: "/resources",
  },
};

const CHECKLISTS = [
  {
    title: "SaaS MVP Launch Readiness Checklist",
    audience: "Founders & Product Leads",
    items: [
      "Single core paid workflow defined before secondary dashboards",
      "Tenant scoping & server-side Role-Based Access Control (RBAC) in place",
      "Transactional email, error logging (without PII), and backup policy verified",
      "Staging preview environment and rollback commit SHA documented",
    ],
    serviceHref: "/services/saas-development",
  },
  {
    title: "Construction Digital Field Reporting Checklist",
    audience: "Civil Contractors & Site PMs",
    items: [
      "Field reporting channel matched to crew habits (WhatsApp/Telegram vs. offline app)",
      "Photo proof, timestamps, and site sector tags enforced on every log",
      "Hardware inspection exports (Trimble / NDT / GPR) mapped to structured schemas",
      "Automated weekly or milestone PDF reports configured for executive stakeholders",
    ],
    serviceHref: "/services/construction-technology",
  },
  {
    title: "Software Rescue Pre-Audit Checklist",
    audience: "Teams Inheriting an Existing App",
    items: [
      "Confirm clean repository access, lockfile integrity, and reproducible local build",
      "Inventory all environment variable names and third-party provider accounts",
      "Test P0 revenue/inquiry paths and server-side auth guards before adding features",
      "Establish an isolated feature branch and staging preview before touching production",
    ],
    serviceHref: "/services/software-audit",
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <BreadcrumbJsonLd items={[{ name: "Resources", path: "/resources" }]} />
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24 bg-grid-pattern">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <FileText className="h-3.5 w-3.5" />
              <span>Ungated Planning Tools &amp; Checklists</span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
              Practical Planning Resources
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
              Immediately readable architecture checklists and a qualitative scope tier estimator—no email gate required.
            </p>

            {/* Featured Interactive Tool Card */}
            <div className="mt-10 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-zinc-900 to-cyan-500/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Sliders className="h-4 w-4" />
                  <span>Interactive Tool</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-zinc-100">
                  Project Scope &amp; Complexity Estimator
                </h2>
                <p className="mt-1.5 text-sm text-zinc-300 max-w-xl">
                  Select your project type, complexity, and required capabilities to see an indicative qualitative scope tier, delivery horizon, and recommended engagement model.
                </p>
              </div>
              <Link
                href="/resources/project-estimator"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/15"
              >
                <span>Open Scope Estimator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Ungated Checklists */}
        <section className="py-16 sm:py-20 border-b border-zinc-800/80">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-zinc-100">
              Engineering Readiness Checklists
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CHECKLISTS.map((list) => (
                <article
                  key={list.title}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                      {list.audience}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-zinc-100">
                      {list.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {list.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed">
                          <CheckSquare className="h-3.5 w-3.5 shrink-0 text-amber-400 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-zinc-800/80">
                    <Link
                      href={list.serviceHref}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300"
                    >
                      <span>View Related Service</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href={getInquiryHref({ source: "resources_hub" })}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3 text-xs font-semibold text-zinc-200 hover:border-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>Need a custom technical diagnostic? Start an inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

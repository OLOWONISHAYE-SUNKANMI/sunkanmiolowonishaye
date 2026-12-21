import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import ScopeEstimator from "@/components/ScopeEstimator";
import { ArrowLeft, Sliders } from "lucide-react";

export const metadata: Metadata = {
  title: "Project Scope & Complexity Estimator",
  description:
    "Interactive qualitative scope tier estimator for SaaS MVPs, construction intelligence systems, mobile apps, AI automation, and codebase rescues.",
  alternates: {
    canonical: "/resources/project-estimator",
  },
};

export default function ProjectEstimatorPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <BreadcrumbJsonLd
        items={[
          { name: "Resources", path: "/resources" },
          { name: "Project Scope Estimator", path: "/resources/project-estimator" },
        ]}
      />
      <Navbar />

      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Resources</span>
          </Link>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Sliders className="h-3.5 w-3.5" />
              <span>Qualitative Scope Sizing</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl">
              Project Scope &amp; Complexity Estimator
            </h1>
            <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Use this interactive planner to match your requirements to an indicative engineering tier and engagement model before requesting a formal written scope.
            </p>
          </div>

          <div className="mt-10">
            <ScopeEstimator />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Footer from "@/components/Footer";
import { portfolioConfig } from "@/data/portfolioData";
import { ShieldCheck, Mail, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy & Inquiry Data Notice",
  description:
    "How Sunkanmi Olowonishaye handles contact inquiries, transactional email notifications, and website analytics on sunkanmiolowonishaye.dev.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  const { personal } = portfolioConfig;

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <BreadcrumbJsonLd items={[{ name: "Privacy Notice", path: "/privacy" }]} />
      <Navbar />

      <main id="main-content" className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Plain-Language Data &amp; Privacy Notice</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl">
            Privacy &amp; Inquiry Data Notice
          </h1>
          <p className="mt-3 text-sm text-zinc-400">
            Last updated: December 2026 • Applies to{" "}
            <span className="font-mono text-zinc-300">www.sunkanmiolowonishaye.dev</span>
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-zinc-300">
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h2 className="text-base font-bold text-zinc-100">
                1. Information You Provide via the Contact Form
              </h2>
              <p className="mt-2">
                When you submit an inquiry on this website, we collect the details you enter: your name, email address, selected project scope, message, and any optional fields you choose to share (company name, estimated budget range, or target timeline).
              </p>
              <p className="mt-2">
                These details are used <strong className="text-zinc-100">solely to review and respond to your project inquiry</strong> and send you an automated confirmation email. We never sell, rent, or trade your personal information.
              </p>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h2 className="text-base font-bold text-zinc-100">
                2. Email Processing &amp; Optional Updates
              </h2>
              <p className="mt-2">
                Contact form submissions are delivered via{" "}
                <strong className="text-zinc-100">Resend</strong> transactional email to{" "}
                <a
                  href={`mailto:${personal.contactEmail}`}
                  className="text-amber-400 hover:underline font-mono"
                >
                  {personal.contactEmail}
                </a>{" "}
                so Sunkanmi Olowonishaye can reply directly.
              </p>
              <p className="mt-2">
                You are <strong className="text-zinc-100">never subscribed to marketing emails</strong> automatically. Occasional technical notes or availability updates are only sent if you explicitly check the separate optional consent box.
              </p>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h2 className="text-base font-bold text-zinc-100">
                3. Website Analytics
              </h2>
              <p className="mt-2">
                This portfolio uses Google Analytics 4, Google Tag Manager, and Vercel Web Analytics to measure aggregate page traffic and high-level button clicks (such as clicking WhatsApp or submitting a form). <strong className="text-zinc-100">No personal contact fields</strong> (names, email addresses, phone numbers, or message contents) are ever sent to analytics.
              </p>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h2 className="text-base font-bold text-zinc-100">
                4. Confidentiality, Retention &amp; Deletion Requests
              </h2>
              <p className="mt-2">
                Project briefs shared through this site are treated as confidential and retained only as long as needed to evaluate or manage an active business relationship.
              </p>
              <p className="mt-2">
                To request a copy of your inquiry correspondence or ask for it to be permanently deleted, email{" "}
                <a
                  href={`mailto:${personal.contactEmail}?subject=Data%20Deletion%20Request`}
                  className="inline-flex items-center gap-1 text-amber-400 hover:underline font-mono"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{personal.contactEmail}</span>
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { portfolioConfig } from "@/data/portfolioData";
import { Mail, PhoneCall, MapPin, Send, CheckCircle2, ArrowUpRight, Sparkles, Loader2, AlertCircle, BookmarkCheck, Calendar } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackLeadEvent } from "@/lib/analytics";
import { INQUIRY_SERVICE_OPTIONS, resolveInquiryPrefill } from "@/lib/routes";
import { BUDGET_OPTIONS, TIMELINE_OPTIONS } from "@/lib/inquiryValidation";

function createRequestId(): string {
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

function ContactPrefillReader({
  onPrefill,
}: {
  onPrefill: (data: {
    projectSlug: string | null;
    projectTitle: string | null;
    serviceValue: string;
    source: string | null;
  }) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const projectSlug = searchParams.get("project");
    const serviceSlug = searchParams.get("service");
    const source = searchParams.get("source");
    const { matchedProjectTitle, matchedServiceValue } = resolveInquiryPrefill(
      projectSlug,
      serviceSlug
    );

    if (matchedProjectTitle || matchedServiceValue || source) {
      onPrefill({
        projectSlug,
        projectTitle: matchedProjectTitle,
        serviceValue: matchedServiceValue,
        source,
      });
    }
  }, [searchParams, onPrefill]);

  return null;
}

export default function ContactSection() {
  const { personal, agency } = portfolioConfig;
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "";
  const nameInputRef = useRef<HTMLInputElement>(null);
  const requestIdRef = useRef<string>("");
  const [referencedProject, setReferencedProject] = useState<string | null>(null);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    budget: "undecided",
    timeline: "flexible",
    projectSlug: "",
    source: "",
    message: "",
    consentMarketing: false,
    website: "", // honeypot field
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handlePrefill = useCallback(
    ({
      projectSlug,
      projectTitle,
      serviceValue,
      source,
    }: {
      projectSlug: string | null;
      projectTitle: string | null;
      serviceValue: string;
      source: string | null;
    }) => {
      if (projectTitle) {
        setReferencedProject(projectTitle);
      }
      setFormData((prev) => ({
        ...prev,
        projectSlug: projectSlug || prev.projectSlug,
        source: source || prev.source,
        subject: prev.subject || serviceValue,
        message:
          !prev.message && projectTitle
            ? `Hi Sunkanmi, I'm interested in discussing a project similar to "${projectTitle}".\n\nProject goals / timeline:\n`
            : prev.message,
      }));
      if (typeof window !== "undefined" && window.location.hash === "#contact-form") {
        setTimeout(() => nameInputRef.current?.focus({ preventScroll: false }), 120);
      }
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    if (!formData.subject) {
      setFieldErrors({ subject: "Please select a project scope." });
      setErrorMessage("Please select a project scope before sending your inquiry.");
      return;
    }

    if (!requestIdRef.current) {
      requestIdRef.current = createRequestId();
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          requestId: requestIdRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSubmittedReference(data.referenceId || null);
      setIsSubmitted(true);
      requestIdRef.current = createRequestId();
      trackLeadEvent("contact_form_submit", {
        subject: formData.subject,
        budget: formData.budget,
        timeline: formData.timeline,
        location: "contact_section",
      });
    } catch {
      setErrorMessage(
        "Network error while sending your inquiry. Your entries are preserved — please retry or email info@sunkanmiolowonishaye.dev directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-b border-zinc-800/80 bg-zinc-950 py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Contact Info from CV */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>Direct Inquiries</span>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl">
              Let&apos;s Build Resilient Platforms &amp; Brands.
            </h2>
            <p className="mt-4 text-base text-zinc-400 leading-relaxed">
              Available for CTO roles, technical advisory, custom enterprise software builds, construction branding, and creative studio engagements through {agency.name}.
            </p>

            {/* Direct Quick Action Buttons */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={personal.emailUrl}
                onClick={() => trackLeadEvent("email_click", { location: "contact_quick_bar" })}
                className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-all hover:bg-amber-400 active:scale-95 shadow-md shadow-amber-500/10 text-center"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>

              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLeadEvent("whatsapp_click", { location: "contact_quick_bar" })}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-all hover:bg-emerald-400 active:scale-95 shadow-md shadow-emerald-500/10 text-center"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={personal.phoneCallUrl}
                onClick={() => trackLeadEvent("phone_call_click", { location: "contact_quick_bar" })}
                className="flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-all hover:bg-cyan-400 active:scale-95 shadow-md shadow-cyan-500/10 text-center"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call Me</span>
              </a>
            </div>

            {/* Detailed Contact Cards */}
            <div className="mt-6 space-y-4">
              {/* Card 1: Email */}
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 transition-all hover:border-zinc-700">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs text-zinc-400">Direct Email</span>
                      <div className="text-sm font-semibold text-zinc-200">{personal.contactEmail}</div>
                    </div>
                  </div>
                  <a
                    href={personal.emailUrl}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition-colors"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Card 2: WhatsApp (WhatsApp Only: 08158896523) */}
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 transition-all hover:border-emerald-500/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
                      <WhatsAppIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-emerald-400 font-semibold">WhatsApp</span>
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-mono font-medium text-emerald-300">
                          WhatsApp Only
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-zinc-100 font-mono mt-0.5">{personal.whatsapp}</div>
                    </div>
                  </div>
                  <a
                    href={personal.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition-colors shrink-0 shadow-sm"
                  >
                    <span>Open WhatsApp</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Card 3: Phone Call (08031680058) */}
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4 transition-all hover:border-cyan-500/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 shrink-0">
                      <PhoneCall className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-cyan-400 font-semibold">Voice Phone Line</span>
                        <span className="rounded bg-cyan-500/20 px-2 py-0.5 text-[10px] font-mono font-medium text-cyan-300">
                          Calls Only
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-zinc-100 font-mono mt-0.5">{personal.phone}</div>
                    </div>
                  </div>
                  <a
                    href={personal.phoneCallUrl}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-xs font-bold text-zinc-950 hover:bg-cyan-400 transition-colors shrink-0 shadow-sm"
                  >
                    <span>Call Now</span>
                    <PhoneCall className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Card 4: Location */}
              <div className="flex items-center gap-3.5 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800 text-zinc-400 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-zinc-400">Base of Operations</span>
                  <div className="text-sm font-semibold text-zinc-200">{personal.location}</div>
                </div>
              </div>

              {/* Optional Feature-Flagged Booking Link (Active only when NEXT_PUBLIC_BOOKING_URL is configured) */}
              {bookingUrl && (
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLeadEvent("contact_cta_click", { location: "booking_card" })}
                  className="flex items-center justify-between rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 transition-colors hover:border-amber-400 hover:bg-amber-500/15"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 shrink-0">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs text-amber-400 font-semibold">30-Min Discovery Session</span>
                      <div className="text-sm font-semibold text-zinc-100">Book a Discovery Call</div>
                      <div className="text-[11px] text-zinc-300">Africa/Lagos (WAT) • Converted to your timezone</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-amber-400 shrink-0" />
                </a>
              )}

              {/* Card 5: Upwork Profile Direct Link */}
              <a
                href={personal.upwork}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLeadEvent("upwork_click", { location: "contact_section" })}
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 transition-colors hover:border-cyan-400 hover:bg-zinc-900"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 shrink-0">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-cyan-400 font-semibold">Direct Freelance &amp; Consulting</span>
                    <div className="text-sm font-semibold text-zinc-100">Hire on Upwork</div>
                    <div className="text-[11px] text-zinc-400 font-mono">upwork.com/freelancers/~016e0112602d07ca42</div>
                  </div>
                </div>
                <span className="hidden sm:inline-flex text-xs font-semibold text-cyan-400">View Profile &rarr;</span>
              </a>

              {/* Card 6: SK PROJECTS Agency Direct Link */}
              <div className="rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-zinc-900 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                  <Sparkles className="h-4 w-4" />
                  <span>Looking for Full Agency Engagements?</span>
                </div>
                <p className="mt-2 text-xs text-zinc-300">
                  For brand identity systems, high-visibility hoardings, or larger software product engineering, visit {agency.name}.
                </p>
                <a
                  href={agency.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLeadEvent("agency_click", { location: "contact_section" })}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-amber-400 transition-colors"
                >
                  <span>Visit {agency.websiteUrl.replace("https://", "").replace("/", "")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div id="contact-form" className="lg:col-span-7 scroll-mt-24">
            <Suspense fallback={null}>
              <ContactPrefillReader onPrefill={handlePrefill} />
            </Suspense>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
              {isSubmitted ? (
                <div role="status" aria-live="polite" className="py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-zinc-100">
                    Message Sent Successfully
                  </h3>
                  {submittedReference && (
                    <div className="mt-2 inline-block rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 font-mono text-xs text-amber-400">
                      Reference: {submittedReference}
                    </div>
                  )}
                  <p className="mt-3 text-sm text-zinc-300 max-w-md mx-auto">
                    Thank you for reaching out. A confirmation email has been sent to{" "}
                    <span className="text-zinc-100 font-medium">{formData.email}</span>, and Sunkanmi Olowonishaye will respond from{" "}
                    <span className="text-amber-400 font-mono text-xs">{personal.contactEmail}</span> within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setErrorMessage(null);
                      setFieldErrors({});
                      setReferencedProject(null);
                      setSubmittedReference(null);
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        subject: "",
                        budget: "undecided",
                        timeline: "flexible",
                        projectSlug: "",
                        source: "",
                        message: "",
                        consentMarketing: false,
                        website: "",
                      });
                    }}
                    className="mt-6 rounded-lg border border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-zinc-100">
                      Send a Project or Advisory Inquiry
                    </h3>
                    {referencedProject && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
                        <BookmarkCheck className="h-3.5 w-3.5" />
                        <span>Ref: {referencedProject}</span>
                      </span>
                    )}
                  </div>

                  {/* Hidden honeypot field for spam protection */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="sr-only"
                    aria-hidden="true"
                  />

                  {errorMessage && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-200 mb-1.5">
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={120}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-200 mb-1.5">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={200}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-200 mb-1.5">
                      Subject / Project Scope
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      aria-invalid={Boolean(fieldErrors.subject)}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                    >
                      <option value="" disabled>
                        Select a project scope...
                      </option>
                      {INQUIRY_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.slug} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Optional Qualification Fields */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Company <span className="text-zinc-500">(Optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        maxLength={150}
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company or studio"
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-budget" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Budget Band <span className="text-zinc-500">(Optional)</span>
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-100 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-timeline" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Target Start <span className="text-zinc-500">(Optional)</span>
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-100 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-200 mb-1.5">
                      Message / Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={3000}
                      rows={4}
                      aria-invalid={Boolean(fieldErrors.message)}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your goals, current architecture challenges, or scope of work..."
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20 resize-none"
                    />
                  </div>

                  {/* Separate Unchecked Optional Updates Consent (Never Bundled) */}
                  <div className="flex items-start gap-2.5">
                    <input
                      id="contact-consent-marketing"
                      name="consentMarketing"
                      type="checkbox"
                      checked={formData.consentMarketing}
                      onChange={(e) =>
                        setFormData({ ...formData, consentMarketing: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-zinc-700 bg-zinc-950 text-amber-500 focus:ring-amber-400"
                    />
                    <label htmlFor="contact-consent-marketing" className="text-xs text-zinc-300 leading-relaxed">
                      <span className="text-zinc-400">(Optional)</span> Send me occasional technical insights or availability updates. You can opt out anytime.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-all hover:bg-amber-400 active:scale-[0.99] shadow-lg shadow-amber-500/10 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Inquiry to Sunkanmi</span>
                      </>
                    )}
                  </button>

                  <p className="text-xs text-zinc-400 text-center leading-relaxed">
                    Your details are used solely to review and respond to your inquiry. Read our{" "}
                    <Link href="/privacy" className="text-amber-400 hover:underline font-medium">
                      Privacy &amp; Inquiry Data Notice
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

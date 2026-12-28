"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { portfolioConfig } from "@/data/portfolioData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import CustomSelect from "@/components/CustomSelect";
import {
  CheckCircle2,
  Loader2,
  AlertCircle,
  BookmarkCheck,
  Copy,
  Check,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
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

const INPUT_CLASS =
  "h-[46px] w-full rounded-[12px] border border-[#e2e2e5] bg-[#fafafa] px-4 text-sm text-[#05080c] placeholder-[#8e8e93] transition-all hover:border-[#b8b8be] hover:bg-white focus:border-[#05080c] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#05080c]/[0.06]";

export default function ContactSection() {
  const { personal, agency } = portfolioConfig;
  const nameInputRef = useRef<HTMLInputElement>(null);
  const requestIdRef = useRef<string>("");
  const [referencedProject, setReferencedProject] = useState<string | null>(null);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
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
    website: "",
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = personal.emailUrl;
    }
  };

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

  const scopeOptions = INQUIRY_SERVICE_OPTIONS.map((opt) => ({
    value: opt.value,
    label: opt.label,
  }));

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#05080c] text-white py-20 sm:py-28 lg:py-36"
    >
      {/* Atmospheric Monochrome Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.12)_0%,rgba(5,8,12,0.92)_62%,#05080c_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-ignitex-noise opacity-80"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center pb-14 sm:pb-16">
          <SectionEyebrow theme="dark">Start the conversation today</SectionEyebrow>
          <h2 className="mt-5 text-4xl sm:text-6xl lg:text-[80px] font-medium leading-[1.06] tracking-[-0.04em] text-white">
            Start your <br />
            <span className="font-script text-[1.12em] font-normal leading-[0.8] pr-1">
              Project
            </span>{" "}
            today
          </h2>
        </div>

        {/* Centered 2-Column Split: White Form Card Left + Transparent Direct Connect Right */}
        <div className="mx-auto max-w-6xl grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
          {/* Left: Pure White Form Card */}
          <div
            id="contact-form"
            className="lg:col-span-7 scroll-mt-24 rounded-[24px] bg-white text-[#05080c] p-6 sm:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
          >
            <Suspense fallback={null}>
              <ContactPrefillReader onPrefill={handlePrefill} />
            </Suspense>

            {isSubmitted ? (
              <div role="status" aria-live="polite" className="py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#05080c] text-white">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-[#05080c]">
                  Message Sent Successfully
                </h3>
                {submittedReference && (
                  <div className="mt-2 inline-block rounded-full border border-[#e5e5e5] bg-[#f5f5f5] px-3.5 py-1 font-mono text-xs text-[#05080c]">
                    Reference: {submittedReference}
                  </div>
                )}
                <p className="mt-3 text-sm text-[#5b5b5b] max-w-md mx-auto">
                  Thank you for reaching out. A confirmation email has been sent to{" "}
                  <span className="text-[#05080c] font-medium">{formData.email}</span>, and {personal.name} will respond from{" "}
                  <span className="font-mono text-xs text-[#05080c]">{personal.contactEmail}</span> within 24 hours.
                </p>
                <div className="mt-7">
                  <PillButton
                    variant="black"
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
                  >
                    Send another inquiry
                  </PillButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-[#efefef]">
                  <div>
                    <h3 className="text-2xl sm:text-[28px] font-medium tracking-[-0.03em] text-[#05080c]">
                      Let&apos;s work together
                    </h3>
                    <p className="mt-1 pb-3 text-xs sm:text-sm text-[#6b6b70]">
                      Share your project goals and get a direct response within 24 hours.
                    </p>
                  </div>
                  {referencedProject && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e5e5] bg-[#f5f5f5] px-3 py-1 text-[11px] font-medium text-[#05080c]">
                      <BookmarkCheck className="h-3.5 w-3.5" />
                      <span>Ref: {referencedProject}</span>
                    </span>
                  )}
                </div>

                {/* Honeypot */}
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
                    className="flex items-start gap-2.5 rounded-[12px] border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Row 1: Full Name + Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#05080c] mb-1.5"
                    >
                      Full name*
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
                      placeholder="John Doe"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#05080c] mb-1.5"
                    >
                      Email address*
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
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Row 2: Project Scope (CustomSelect) + Company */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <CustomSelect
                    id="contact-subject"
                    name="subject"
                    label="Project scope"
                    required
                    invalid={Boolean(fieldErrors.subject)}
                    value={formData.subject}
                    options={scopeOptions}
                    placeholder="Select a project scope..."
                    onChange={(val) => {
                      setFormData({ ...formData, subject: val });
                      if (fieldErrors.subject) {
                        setFieldErrors((prev) => ({ ...prev, subject: "" }));
                      }
                    }}
                  />

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium text-[#05080c] mb-1.5"
                    >
                      Company{" "}
                      <span className="text-[#8a8a8a] font-normal">(Optional)</span>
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
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Row 3: Budget + Timeline (2-col balanced CustomSelects — zero truncation) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <CustomSelect
                    id="contact-budget"
                    name="budget"
                    label="Budget"
                    optionalTag
                    value={formData.budget}
                    options={BUDGET_OPTIONS}
                    onChange={(val) => setFormData({ ...formData, budget: val })}
                  />

                  <CustomSelect
                    id="contact-timeline"
                    name="timeline"
                    label="Timeline"
                    optionalTag
                    value={formData.timeline}
                    options={TIMELINE_OPTIONS}
                    onChange={(val) => setFormData({ ...formData, timeline: val })}
                  />
                </div>

                {/* Row 4: Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#05080c] mb-1.5"
                  >
                    Message*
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
                    placeholder="Share your goals, architecture requirements, or scope of work..."
                    className="w-full rounded-[12px] border border-[#e2e2e5] bg-[#fafafa] p-4 text-sm text-[#05080c] placeholder-[#8e8e93] transition-all hover:border-[#b8b8be] hover:bg-white focus:border-[#05080c] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#05080c]/[0.06] resize-none"
                  />
                </div>

                {/* Custom Light Monochrome Checkbox */}
                <label
                  htmlFor="contact-consent-marketing"
                  className="group flex cursor-pointer items-start gap-3 pt-1 select-none"
                >
                  <span className="relative mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                    <input
                      id="contact-consent-marketing"
                      name="consentMarketing"
                      type="checkbox"
                      checked={formData.consentMarketing}
                      onChange={(e) =>
                        setFormData({ ...formData, consentMarketing: e.target.checked })
                      }
                      className="peer sr-only"
                    />
                    <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border border-[#cfcfd4] bg-white transition-all peer-checked:border-[#05080c] peer-checked:bg-[#05080c] peer-focus-visible:ring-2 peer-focus-visible:ring-[#05080c] peer-focus-visible:ring-offset-1 group-hover:border-[#05080c]">
                      {formData.consentMarketing && (
                        <Check className="h-3 w-3 text-white stroke-[3]" />
                      )}
                    </span>
                  </span>
                  <span className="text-xs text-[#5b5b5b] leading-relaxed">
                    (Optional) Send me occasional technical insights or availability updates.
                  </span>
                </label>

                {/* Submit Row: Ignitex Black Pill Button + Email Copy */}
                <div className="pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#efefef]">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex h-[46px] items-center justify-between gap-4 rounded-full bg-[#05080c] pl-6 pr-[2px] py-[2px] text-[15px] font-medium tracking-[-0.02em] text-white transition-all hover:bg-[#1a1e24] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="inline-flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </span>
                        <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-[#05080c]">
                          <Loader2 className="h-4 w-4 animate-spin" />
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="ignitex-pill-label">
                          <span>Submit inquiry</span>
                          <span aria-hidden="true">Submit inquiry</span>
                        </span>
                        <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-white text-[#05080c] transition-transform duration-300 group-hover:scale-95">
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </>
                    )}
                  </button>

                  <div className="text-xs text-[#5b5b5b]">
                    <span className="block sm:inline">Do you prefer email? </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 font-medium text-[#05080c] hover:underline mt-0.5 sm:mt-0"
                    >
                      <span>{personal.contactEmail}</span>
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[#05080c]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#5b5b5b]" />
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-[#7a7a80]">
                  Used solely to review and respond to your inquiry.{" "}
                  <Link href="/privacy" className="text-[#05080c] underline underline-offset-2">
                    Privacy &amp; Inquiry Data Notice
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>

          {/* Right: Transparent Atmospheric Direct Connect Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:pl-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
                How do we connect?
              </h3>
              <ul className="mt-6 space-y-4 text-sm sm:text-base text-white/90">
                <li className="flex items-start gap-3">
                  <FourPointStar className="h-3.5 w-3.5 mt-1.5 text-white" />
                  <span>
                    Direct technical response from {personal.name} within 24 hours.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FourPointStar className="h-3.5 w-3.5 mt-1.5 text-white" />
                  <span>
                    WhatsApp:{" "}
                    <a
                      href={personal.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackLeadEvent("whatsapp_click", { location: "contact_right" })
                      }
                      className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                    >
                      {personal.whatsapp}
                    </a>{" "}
                    &bull; Voice:{" "}
                    <a
                      href={personal.phoneCallUrl}
                      onClick={() =>
                        trackLeadEvent("phone_call_click", { location: "contact_right" })
                      }
                      className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                    >
                      {personal.phone}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FourPointStar className="h-3.5 w-3.5 mt-1.5 text-white" />
                  <span>
                    Available via direct contract,{" "}
                    <a
                      href={personal.upwork}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                    >
                      Upwork
                    </a>
                    , or{" "}
                    <a
                      href={agency.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                    >
                      {agency.name}
                    </a>
                    .
                  </span>
                </li>
              </ul>

              {/* Direct External Links */}
              <div className="mt-8 space-y-2.5 border-t border-white/10 pt-6 text-sm">
                <a
                  href={personal.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLeadEvent("upwork_click", { location: "contact_section" })}
                  className="flex items-center justify-between text-[#aaa9ad] hover:text-white transition-colors"
                >
                  <span>Hire directly on Upwork</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={agency.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLeadEvent("agency_click", { location: "contact_section" })}
                  className="flex items-center justify-between text-[#aaa9ad] hover:text-white transition-colors"
                >
                  <span>Explore SK PROJECTS Studio</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Bottom Leader Card + White Pill CTA */}
            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="flex items-center gap-3.5">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/20 shrink-0">
                  <Image
                    src="/images/sunkanmi-hero.jpg"
                    alt={personal.name}
                    fill
                    sizes="48px"
                    className="object-cover object-top grayscale"
                  />
                </div>
                <div>
                  <div className="text-base font-medium text-white">
                    {personal.name}
                  </div>
                  <div className="text-xs text-[#aaa9ad]">
                    Software Engineer &amp; CTO &bull; {personal.location}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <PillButton
                  href={personal.whatsappUrl}
                  external={true}
                  variant="white"
                  onClick={() =>
                    trackLeadEvent("whatsapp_click", { location: "contact_cta_pill" })
                  }
                >
                  Chat on WhatsApp
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

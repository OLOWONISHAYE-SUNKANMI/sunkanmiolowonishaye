"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { portfolioConfig, Project } from "@/data/portfolioData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { ArrowLeft, ArrowRight, CheckCircle, X } from "lucide-react";
import { getInquiryHref } from "@/lib/routes";
import { trackLeadEvent } from "@/lib/analytics";

export default function ProjectsSection({ isHomepage = false }: { isHomepage?: boolean }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const projects = portfolioConfig.projects;
  const currentProject = projects[activeSlide] || projects[0];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const openProjectModal = (project: Project, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl || (document.activeElement as HTMLElement | null);
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeProjectModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "management-system", label: "Management Systems" },
    { id: "construction-branding", label: "Construction Branding" },
    { id: "creative-agency", label: "SK PROJECTS Agency" },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  // Split title cleanly into 2 visual lines for Ignitex full-bleed header
  const splitProjectTitle = (title: string) => {
    const words = title.split(" ");
    if (words.length <= 2) return { first: words[0], second: words[1] || "" };
    const mid = Math.ceil(words.length / 2);
    return {
      first: words.slice(0, mid).join(" "),
      second: words.slice(mid).join(" "),
    };
  };

  const titleParts = splitProjectTitle(currentProject.title);

  return (
    <section id="projects" className="w-full">
      {/* PART A: Pure White Ignitex Editorial Intro */}
      <div className="bg-white text-[#05080c] pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          {/* Top-Right Eyebrow */}
          <div className="flex justify-start sm:justify-end pb-10 sm:pb-14">
            <SectionEyebrow theme="light">Selected builds &amp; case studies</SectionEyebrow>
          </div>

          {/* Giant Staggered Typographic Lockup: Ideas & Execution */}
          <div className="relative select-none py-4 sm:py-8">
            <div className="text-[clamp(3.5rem,12vw,10.5rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-[#05080c]">
              Ideas
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 -my-3 sm:-my-8">
              <span
                aria-hidden="true"
                className="font-script text-[clamp(5.5rem,17vw,15rem)] leading-[0.75] text-[#c4c4c8] mx-auto"
              >
                &amp;
              </span>
            </div>
            <div className="text-right text-[clamp(3.5rem,12vw,10.5rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-[#05080c]">
              Execution
            </div>
          </div>

          {/* Bottom Row: (@2K26) Left + Editorial Description Right */}
          <div className="mt-10 sm:mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-t border-[#e5e5e5] pt-8">
            <div className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#05080c]">
              (@2K26)
            </div>
            <p className="max-w-[560px] text-base sm:text-lg leading-relaxed text-[#5b5b5b]">
              From construction intelligence platforms and IoT telemetry pipelines to spatial contractor branding,{" "}
              <strong className="font-semibold text-[#05080c]">every piece of work</strong> is{" "}
              <strong className="font-semibold text-[#05080c]">built with precision</strong>, role-governed security, and measurable operational impact.
            </p>
          </div>
        </div>
      </div>

      {/* PART B: Full-Bleed Dark Editorial Project Slider (Homepage) */}
      {isHomepage ? (
        <div className="relative min-h-[82vh] w-full overflow-hidden bg-[#05080c] text-white flex flex-col justify-between py-12 sm:py-16">
          {/* Moody Architectural Dark Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-ignitex-noise"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(255,255,255,0.08)_0%,rgba(5,8,12,0.94)_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-10 gap-10">
            {/* Top-Left 2-Line Mixed Font Project Title + Status */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div className="max-w-3xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs text-[#aaa9ad]">
                  <FourPointStar className="h-3 w-3 text-white" />
                  <span>{currentProject.categoryLabel}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span>{currentProject.statusLabel}</span>
                </div>

                <h3 className="text-4xl sm:text-6xl lg:text-[70px] font-medium leading-[1.02] tracking-[-0.04em] text-white">
                  <span className="block">{titleParts.first}</span>
                  {titleParts.second && (
                    <span className="block sm:pl-12 font-script text-[1.1em] font-normal text-white/90 leading-[0.95] mt-1">
                      {titleParts.second}
                    </span>
                  )}
                </h3>

                <p className="mt-5 max-w-xl text-sm sm:text-base text-[#aaa9ad] leading-relaxed">
                  {currentProject.summary}
                </p>
              </div>

              {/* Architectural Spec Preview Card */}
              <div className="w-full lg:w-[440px] shrink-0 rounded-[20px] border border-white/10 bg-[#121417]/85 backdrop-blur-md p-6">
                <div className="flex items-center justify-between text-xs text-[#aaa9ad] pb-4 border-b border-white/10">
                  <span>Role: {currentProject.role}</span>
                  <span className="font-mono text-white">{currentProject.year}</span>
                </div>

                {currentProject.metrics && currentProject.metrics.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-3 pb-4 border-b border-white/10">
                    {currentProject.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-xs sm:text-sm font-semibold text-white">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-[#aaa9ad] mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentProject.architectureLayers && (
                  <div className="mt-4 space-y-2.5">
                    {currentProject.architectureLayers.slice(0, 3).map((layer) => (
                      <div
                        key={layer.layer}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5"
                      >
                        <div className="text-xs font-medium text-white">
                          {layer.layer}
                        </div>
                        <div className="text-[11px] text-[#aaa9ad] mt-0.5">
                          {layer.stack}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Overlay Bar: Tags Left | ← 01 / 05 → Center | CTA Right */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-t border-white/10 pt-6">
              {/* Left: Frosted Glass Tags */}
              <div className="flex flex-wrap gap-2">
                {currentProject.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-black/40 backdrop-blur-md px-3.5 py-1.5 text-xs text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Center: Slider Controls */}
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-[#05080c] transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="text-sm font-medium tracking-widest text-white">
                  0{activeSlide + 1}{" "}
                  <span className="text-[#aaa9ad]">/ 0{projects.length}</span>
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-[#05080c] transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Right: Quick Preview + View Project Pill CTA */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => openProjectModal(currentProject, e.currentTarget)}
                  className="rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/15 transition-colors"
                >
                  Quick Preview
                </button>
                <PillButton href={`/projects/${currentProject.slug}`} variant="white">
                  View project
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Full Portfolio Page Grid (/projects) */
        <div className="bg-[#f5f5f5] text-[#05080c] py-16 sm:py-24 border-t border-[#e5e5e5]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            {/* Monochrome Filter Pills */}
            <div
              className="flex flex-wrap gap-2 pb-12"
              role="group"
              aria-label="Filter projects by category"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-5 py-2 text-xs font-medium transition-all ${
                      isActive
                        ? "bg-[#05080c] text-white"
                        : "border border-[#d4d4d4] bg-white text-[#5b5b5b] hover:border-[#05080c] hover:text-[#05080c]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((project, index) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-[20px] border border-[#e5e5e5] bg-white p-7 sm:p-9 transition-shadow hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#5b5b5b] pb-4 border-b border-[#e5e5e5]">
                      <span className="flex items-baseline gap-2">
                        <span className="font-script text-2xl text-[#05080c]">
                          (0{index + 1})
                        </span>
                        <span className="font-medium uppercase tracking-wider">
                          {project.categoryLabel}
                        </span>
                      </span>
                      <span className="font-mono">{project.year}</span>
                    </div>

                    <h3 className="mt-5 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#05080c]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:underline"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#5b5b5b]">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm text-[#5b5b5b] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#e5e5e5] pt-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#e5e5e5] bg-[#f5f5f5] px-3 py-1 text-[11px] text-[#05080c]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => openProjectModal(project, e.currentTarget)}
                        className="text-xs font-medium text-[#5b5b5b] hover:text-[#05080c] underline underline-offset-4"
                      >
                        Quick Preview
                      </button>
                      <PillButton href={`/projects/${project.slug}`} variant="black">
                        Case study
                      </PillButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Accessible Case Study Dialog */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in"
          onClick={closeProjectModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[20px] border border-white/15 bg-[#05080c] p-6 sm:p-8 shadow-2xl text-left text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeProjectModal}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#121417] text-white hover:bg-white hover:text-[#05080c] transition-colors"
              aria-label="Close case study dialog"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#aaa9ad]">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-white">
                {selectedProject.categoryLabel}
              </span>
              <span className="font-mono">Year: {selectedProject.year}</span>
              <span>{selectedProject.statusLabel}</span>
            </div>

            <h3
              id="case-study-modal-title"
              className="mt-4 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-white"
            >
              {selectedProject.title}
            </h3>
            <p className="text-sm text-[#aaa9ad] mt-1">{selectedProject.subtitle}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-[14px] border border-white/10 bg-[#121417] p-4 text-xs sm:grid-cols-4">
              <div>
                <span className="text-[#aaa9ad]">Client</span>
                <p className="font-medium text-white mt-0.5">
                  {selectedProject.client || "Confidential"}
                </p>
              </div>
              <div>
                <span className="text-[#aaa9ad]">Role</span>
                <p className="font-medium text-white mt-0.5">{selectedProject.role}</p>
              </div>
              <div>
                <span className="text-[#aaa9ad]">Sector</span>
                <p className="font-medium text-white mt-0.5">
                  {selectedProject.categoryLabel}
                </p>
              </div>
              <div>
                <span className="text-[#aaa9ad]">Affiliation</span>
                <p className="font-medium text-white mt-0.5">
                  {portfolioConfig.agency.shortName}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5 text-sm text-[#aaa9ad]">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Overview
                </h4>
                <p className="mt-2 leading-relaxed">{selectedProject.description}</p>
              </div>

              {selectedProject.challenge && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                    The Challenge
                  </h4>
                  <p className="mt-2 leading-relaxed">{selectedProject.challenge}</p>
                </div>
              )}

              {selectedProject.solution && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                    The Architecture &amp; Solution
                  </h4>
                  <p className="mt-2 leading-relaxed">{selectedProject.solution}</p>
                </div>
              )}

              {selectedProject.features && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                    Key Deliverables &amp; Features
                  </h4>
                  <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {selectedProject.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-white/90">
                        <CheckCircle className="h-4 w-4 shrink-0 text-white mt-0.5" />
                        <span className="text-xs">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.ndaProtected && selectedProject.ndaNotice && (
                <div className="rounded-xl border border-white/10 bg-[#121417] p-3.5 text-xs text-[#aaa9ad]">
                  <strong className="text-white">Confidentiality Notice:</strong>{" "}
                  {selectedProject.ndaNotice}
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <PillButton
                href={`/projects/${selectedProject.slug}`}
                variant="white"
                onClick={() => setSelectedProject(null)}
              >
                Open full case study
              </PillButton>
              <Link
                href={getInquiryHref({
                  projectSlug: selectedProject.slug,
                  serviceSlug: selectedProject.relatedServiceSlug,
                  source: "case_study_modal",
                })}
                onClick={() => {
                  trackLeadEvent("contact_cta_click", {
                    location: "case_study_modal",
                    project_slug: selectedProject.slug,
                  });
                  setSelectedProject(null);
                }}
                className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-white hover:bg-white hover:text-[#05080c] transition-colors"
              >
                Inquire about this build
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

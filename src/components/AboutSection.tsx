import Image from "next/image";
import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { ScrollWordReveal, StaggerReveal } from "@/components/IgnitexMotion";
import { ArrowUpRight, GraduationCap } from "lucide-react";

export default function AboutSection({ isHomepage = false }: { isHomepage?: boolean }) {
  const { personal, agency, timeline, skillCategories } = portfolioConfig;

  return (
    <section
      id="about"
      className="bg-ignitex-rays text-[#05080c] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Top 3-Column Metadata Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 text-sm tracking-[-0.02em] pb-14 sm:pb-20">
          <div>
            <SectionEyebrow theme="light">Inside the Practice</SectionEyebrow>
          </div>
          <div className="sm:text-center text-[#5b5b5b] font-medium">
            (&copy;21&ndash;26)
          </div>
          <div className="sm:text-right text-[#5b5b5b] font-medium">
            (6.5244&deg; N, 3.3792&deg; E)
          </div>
        </div>

        {/* Giant Centered Mixed-Font Statement with Ignitex Scroll-Driven Word Opacity Reveal */}
        <ScrollWordReveal
          segments={[
            { text: "Driven by" },
            { text: "Engineering,", script: true },
            {
              text: "fueled by architecture. Building scalable construction intelligence platforms & high-impact brand systems that stand out and scale",
            },
          ]}
          className="mx-auto max-w-5xl text-center text-3xl sm:text-5xl lg:text-[58px] font-medium leading-[1.12] tracking-[-0.03em] text-[#05080c]"
        />

        {/* Centered 2-Item Credentials Strip (Separated by Hairline) */}
        <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#05080c] text-white shrink-0">
              <FourPointStar className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-[#05080c]">
                5+ Years Production Delivery
              </div>
              <div className="text-xs text-[#5b5b5b]">
                CTO &amp; Enterprise Systems Architect
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden sm:block h-9 w-px bg-[#d4d4d4]"
          />

          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#05080c] text-white shrink-0">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-[#05080c]">
                B.Tech. Project Management
              </div>
              <div className="text-xs text-[#5b5b5b]">
                {personal.education.institution} ({personal.education.year})
              </div>
            </div>
          </div>
        </div>

        {/* Framed Editorial Portrait Card with Floating White Pill */}
        <StaggerReveal delayMs={80} className="mt-14 sm:mt-16 mx-auto max-w-[600px]">
          <div className="relative rounded-[20px] border border-white bg-white/75 p-3 shadow-[0_24px_60px_rgba(5,8,12,0.08)]">
            <div className="relative aspect-square w-full overflow-hidden rounded-[14px] bg-[#121417] group">
              <Image
                src="/images/sunkanmi-hero.jpg"
                alt={`${personal.name} — Construction Software Engineer & CTO`}
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover object-top grayscale contrast-110 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05080c]/40 via-transparent to-transparent" />
            </div>

            {/* Floating Bottom Center Pill */}
            <Link
              href="#contact"
              className="group absolute bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-3 rounded-full bg-white pl-2 pr-5 py-2 shadow-xl border border-black/5 whitespace-nowrap transition-all duration-300 hover:scale-[1.03] hover:-translate-y-0.5"
            >
              <div className="relative h-9 w-9 overflow-hidden rounded-full bg-[#05080c] shrink-0">
                <Image
                  src="/images/sunkanmi-hero.jpg"
                  alt={personal.name}
                  fill
                  sizes="36px"
                  className="object-cover object-top grayscale"
                />
              </div>
              <div className="text-left leading-tight">
                <div className="text-xs font-semibold text-[#05080c]">
                  Discuss your project
                </div>
                <div className="text-[11px] text-[#5b5b5b]">
                  Speak with {personal.name.split(" ")[0]} directly
                </div>
              </div>
            </Link>
          </div>
        </StaggerReveal>

        {/* Closing Narrative + Black Pill CTA */}
        <div className="mt-14 mx-auto max-w-2xl text-center">
          <p className="text-base sm:text-lg leading-relaxed text-[#5b5b5b]">
            {personal.bio}{" "}
            Combining hands-on depth in{" "}
            <strong className="font-semibold text-[#05080c]">
              Next.js, Node.js, FastAPI, PostgreSQL &amp; IoT hardware telemetry
            </strong>{" "}
            with formal training in{" "}
            <strong className="font-semibold text-[#05080c]">
              Project Management Technology
            </strong>{" "}
            and studio direction at{" "}
            <a
              href={agency.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#05080c] underline decoration-[#05080c]/30 underline-offset-4 hover:decoration-[#05080c]"
            >
              {agency.name}
            </a>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PillButton href={isHomepage ? "#projects" : "/projects"} variant="black">
              View our work
            </PillButton>
            {isHomepage && (
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#05080c] hover:opacity-70 transition-opacity px-3 py-2"
              >
                <span>Full CV &amp; Experience</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Experience Timeline (Full on /about, concise editorial strip on homepage) */}
        <div className="mt-20 sm:mt-24 border-t border-[#e5e5e5] pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionEyebrow theme="light">Career Trajectory</SectionEyebrow>
              <h3 className="mt-4 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#05080c] leading-tight">
                Leadership &amp;{" "}
                <span className="font-script text-[1.15em] font-normal">
                  Delivery
                </span>
              </h3>
              <p className="mt-3 text-sm text-[#5b5b5b] leading-relaxed max-w-sm">
                Full-Stack Software Engineer and Technical Lead across construction technology, fintech, SaaS, business consulting, application security, and marketplace ecosystems.
              </p>
              {!isHomepage && (
                <p className="mt-6 rounded-[14px] border border-[#e5e5e5] bg-white p-4 text-xs text-[#5b5b5b] leading-relaxed">
                  <strong className="text-[#05080c]">Confidentiality Notice:</strong>{" "}
                  Selected professional engagements are governed by non-disclosure agreements (NDAs). Descriptions are restricted to professional responsibilities, technical competencies, and general business contributions.
                </p>
              )}
            </div>

            <div className="lg:col-span-8 divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
              {timeline.map((item, idx) => (
                <div key={`${item.organization}-${item.title}`} className="py-6 sm:py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-script text-2xl text-[#5b5b5b] shrink-0">
                        (0{idx + 1})
                      </span>
                      <h4 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#05080c]">
                        {item.title}
                      </h4>
                    </div>
                    <span className="text-xs font-medium text-[#5b5b5b]">
                      {item.period}
                    </span>
                  </div>
                  <div className="mt-1.5 pl-10 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5b5b5b]">
                    <span className="text-[#05080c] font-semibold">{item.organization}</span>
                    {item.location && <span>&bull; {item.location}</span>}
                    {item.badge && (
                      <span className="rounded-full border border-[#dcdcdc] bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#05080c]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 pl-10 text-sm text-[#5b5b5b] leading-relaxed">
                    {item.description}
                  </p>
                  {!isHomepage && item.bullets && item.bullets.length > 0 && (
                    <ul className="mt-3 pl-10 space-y-1.5">
                      {item.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#05080c]"
                        >
                          <FourPointStar className="h-3 w-3 mt-1 text-[#05080c]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Full Skills Inventory on /about page */}
          {!isHomepage && (
            <div className="mt-16 rounded-[20px] border border-[#e5e5e5] bg-white p-6 sm:p-10">
              <SectionEyebrow theme="light">Technical Skills Inventory</SectionEyebrow>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {skillCategories.map((cat, idx) => (
                  <div key={idx}>
                    <h4 className="text-sm font-semibold text-[#05080c] mb-2.5">
                      {cat.title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#e5e5e5] bg-[#f5f5f5] px-3 py-1 text-xs text-[#05080c]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

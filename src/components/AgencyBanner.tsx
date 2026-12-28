import { portfolioConfig } from "@/data/portfolioData";
import { PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { AnimatedCounter, MaskedReveal, StaggerReveal } from "@/components/IgnitexMotion";

export default function AgencyBanner() {
  const { personal } = portfolioConfig;

  const metrics = [
    {
      num: "5",
      suffix: "+",
      description:
        "Years of production software engineering, enterprise SaaS, and technical leadership across civil and B2B industries.",
    },
    {
      num: "3",
      suffix: "+",
      description:
        "Enterprise and government-grade construction intelligence platforms architected and delivered under strict NDA.",
    },
    {
      num: "10",
      suffix: "+",
      description:
        "Hardware, BIM, and IoT APIs connected—including Trimble Connect, PUNDIT PL 200 concrete testers, and GPR units.",
    },
    {
      num: "24",
      suffix: "h",
      description:
        "Direct CTO response window for technical scoping, Fractional CTO advisory, and studio briefs via SK PROJECTS.",
    },
  ];

  return (
    <section
      aria-labelledby="track-record-heading"
      className="relative overflow-hidden bg-white text-[#05080c] py-20 sm:py-28 lg:py-36 border-t border-[#e5e5e5]"
    >
      {/* Subtle pale architectural curve watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 -translate-y-1/2 h-[620px] w-[620px] rounded-full border border-black/[0.04]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left 50%: Eyebrow + Mixed-Font H2 + Black Pill CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionEyebrow theme="light">Our track record</SectionEyebrow>
            <MaskedReveal>
              <h2
                id="track-record-heading"
                className="mt-5 text-4xl sm:text-6xl lg:text-[78px] font-medium leading-[1.06] tracking-[-0.04em] text-[#05080c]"
              >
                Metrics that{" "}
                <span className="font-script text-[1.12em] font-normal leading-[0.8] px-1">
                  Prove
                </span>{" "}
                <br />
                value
              </h2>
            </MaskedReveal>
            <p className="mt-5 max-w-md text-base text-[#5b5b5b] leading-relaxed">
              Grounded in a {personal.education.degree} ({personal.education.year}) and hands-on engineering execution across Africa and Europe.
            </p>
            <div className="mt-8">
              <PillButton href="/about" variant="black">
                Know more about me
              </PillButton>
            </div>
          </div>

          {/* Right 50%: 4 Stacked Metric Rows Separated by Hairlines */}
          <div className="lg:col-span-7 divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
            {metrics.map((m, idx) => (
              <StaggerReveal key={m.description} delayMs={idx * 80}>
                <div className="grid grid-cols-1 sm:grid-cols-12 items-baseline gap-4 py-7 sm:py-9">
                  <div className="sm:col-span-5 flex items-baseline leading-none text-[#05080c]">
                    <span className="text-6xl sm:text-[76px] font-medium tracking-[-0.04em]">
                      <AnimatedCounter target={Number(m.num)} />
                    </span>
                    <span className="font-script text-6xl sm:text-[76px] text-[#5b5b5b]">
                      {m.suffix}
                    </span>
                  </div>
                  <p className="sm:col-span-7 text-sm sm:text-base text-[#5b5b5b] leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

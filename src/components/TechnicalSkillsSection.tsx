import Link from "next/link";
import { portfolioConfig } from "@/data/portfolioData";
import { SectionEyebrow } from "@/components/IgnitexUI";
import { AnimatedCounter, StaggerReveal } from "@/components/IgnitexMotion";
import { ArrowRight } from "lucide-react";

export default function TechnicalSkillsSection() {
  // 10 core stack & hardware telemetry tiles + 1 transparent stat cell (Row 1 Col 4) + 1 CTA tile (Row 2 Col 6) = exact 6x2 Ignitex grid
  const gridCells = [
    { type: "tech" as const, name: "Next.js 16", sub: "Full-Stack Web" },
    { type: "tech" as const, name: "TypeScript", sub: "Strict Systems" },
    { type: "tech" as const, name: "Trimble Connect", sub: "BIM Telemetry" },
    { type: "stat" as const, value: "10", suffix: "+", label: "Hardware & IoT APIs" },
    { type: "tech" as const, name: "PUNDIT PL 200", sub: "Concrete NDT" },
    { type: "tech" as const, name: "GPR Radar", sub: "Subsurface IoT" },
    { type: "tech" as const, name: "FastAPI & Python", sub: "Backend Engine" },
    { type: "tech" as const, name: "Node.js & NestJS", sub: "Microservices" },
    { type: "tech" as const, name: "PostgreSQL", sub: "Prisma / Supabase" },
    { type: "tech" as const, name: "WhatsApp / TG", sub: "Chat-Ops Bots" },
    { type: "tech" as const, name: "OpenAI & Gemini", sub: "AI Agents & n8n" },
    { type: "cta" as const, label: "Start a build", href: "#contact" },
  ];

  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="bg-ignitex-noise text-white border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Top Row: Eyebrow Left + Indented Statement Right */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start pb-14 sm:pb-16">
          <div className="lg:col-span-4 pt-1">
            <SectionEyebrow theme="dark">Core stack &amp; telemetry</SectionEyebrow>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="tech-stack-heading"
              className="text-2xl sm:text-3xl lg:text-[34px] font-medium leading-[1.25] tracking-[-0.03em] text-[#8a8a8a]"
            >
              <span className="text-white">
                Engineered across modern web frameworks, enterprise databases, and field inspection hardware.
              </span>{" "}
              From Next.js and FastAPI cloud backends to Trimble Connect BIM models, PUNDIT PL 200 sensors, and WhatsApp field bots.
            </h2>
          </div>
        </div>

        {/* Ignitex 6-Column x 2-Row Dark Bento Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {gridCells.map((cell, idx) => {
            if (cell.type === "stat") {
              return (
                <StaggerReveal key={`stat-${idx}`} delayMs={idx * 40}>
                  <div className="flex h-[132px] flex-col items-center justify-center rounded-[14px] p-4 text-center">
                    <div className="flex items-baseline leading-none text-white">
                      <span className="text-5xl font-semibold tracking-[-0.04em]">
                        <AnimatedCounter target={Number(cell.value)} />
                      </span>
                      <span className="font-script text-5xl text-[#aaa9ad]">
                        {cell.suffix}
                      </span>
                    </div>
                    <span className="mt-2 text-xs text-[#aaa9ad]">
                      {cell.label}
                    </span>
                  </div>
                </StaggerReveal>
              );
            }

            if (cell.type === "cta") {
              return (
                <StaggerReveal key={`cta-${idx}`} delayMs={idx * 40}>
                  <Link
                    href={cell.href}
                    className="group flex h-[132px] flex-col items-center justify-center gap-3 rounded-[14px] border border-white/15 bg-[#121417] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-[#181b20]"
                  >
                    <span className="text-sm font-medium text-white">
                      {cell.label}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#05080c] transition-transform group-hover:scale-95">
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </StaggerReveal>
              );
            }

            return (
              <StaggerReveal key={cell.name} delayMs={idx * 40}>
                <div className="flex h-[132px] flex-col items-center justify-center rounded-[14px] border border-white/[0.08] bg-[#121417] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#171a1f]">
                  <span className="text-sm sm:text-[15px] font-semibold tracking-[-0.02em] text-white">
                    {cell.name}
                  </span>
                  <span className="mt-1.5 text-[11px] text-[#aaa9ad]">
                    {cell.sub}
                  </span>
                </div>
              </StaggerReveal>
            );
          })}
        </div>

        {/* Compact 5-Pillar Categorized Inventory Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 border-t border-white/10 pt-10">
          {portfolioConfig.skillCategories.map((cat, idx) => (
            <div key={cat.title} className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="font-script text-xl text-[#aaa9ad]">
                  (0{idx + 1})
                </span>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  {cat.title}
                </h3>
              </div>
              <p className="text-xs text-[#aaa9ad] leading-relaxed">
                {cat.skills.join(" • ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

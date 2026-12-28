import Link from "next/link";
import { INSIGHT_ARTICLES } from "@/data/insightsData";
import { FourPointStar, PillButton, SectionEyebrow } from "@/components/IgnitexUI";
import { MaskedReveal, StaggerReveal } from "@/components/IgnitexMotion";
import { ArrowUpRight } from "lucide-react";

export default function InsightsPreviewSection() {
  const latestArticles = INSIGHT_ARTICLES.filter((a) => a.published).slice(0, 3);

  return (
    <section
      aria-labelledby="journal-heading"
      className="bg-white text-[#05080c] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Exact Ignitex 2-Column Journal Split (~38% / ~62%) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionEyebrow theme="light">Insights &amp; Architecture</SectionEyebrow>
            <MaskedReveal>
              <h2
                id="journal-heading"
                className="mt-5 text-4xl sm:text-6xl lg:text-[76px] font-medium leading-[1.06] tracking-[-0.04em] text-[#05080c]"
              >
                Explore our <br />
                <span className="font-script text-[1.12em] font-normal leading-[0.8] pr-1">
                  Latest
                </span>{" "}
                journal
              </h2>
            </MaskedReveal>
            <p className="mt-5 max-w-sm text-base text-[#5b5b5b] leading-relaxed">
              Practical engineering playbooks on multi-tenant SaaS, construction field chat-ops, and stabilizing production codebases.
            </p>
            <div className="mt-8">
              <PillButton href="/insights" variant="black">
                View all insights
              </PillButton>
            </div>
          </div>

          {/* Right 3 Stacked Horizontal Article Cards */}
          <div className="lg:col-span-7 space-y-4">
            {latestArticles.map((article, idx) => (
              <StaggerReveal key={article.slug} delayMs={idx * 90}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="group flex flex-col sm:flex-row items-stretch gap-5 rounded-[14px] bg-[#f5f5f5] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ececec]"
                >
                {/* Left Monochrome Editorial Thumbnail */}
                <div className="flex sm:w-[210px] shrink-0 flex-col justify-between rounded-[10px] bg-[#05080c] p-4 text-white min-h-[120px]">
                  <div className="flex items-center justify-between text-[11px] text-[#aaa9ad]">
                    <span className="font-script text-2xl text-white leading-none">
                      0{idx + 1}
                    </span>
                    <FourPointStar className="h-3 w-3 text-white/70" />
                  </div>
                  <div className="mt-4 text-xs font-medium text-white/90">
                    {article.category}
                  </div>
                </div>

                {/* Right Metadata + Title */}
                <div className="flex flex-1 flex-col justify-between py-1 pr-2">
                  <div className="flex items-center gap-2 text-xs text-[#5b5b5b]">
                    <span>{article.publishedAt}</span>
                    <span aria-hidden="true">&bull;</span>
                    <span>{article.readingTime}</span>
                  </div>

                  <h3 className="mt-2 text-lg sm:text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-[#05080c] group-hover:underline decoration-[#05080c]/30 underline-offset-4">
                    {article.title}
                  </h3>

                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#05080c]">
                    <span>Read article</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
                </Link>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

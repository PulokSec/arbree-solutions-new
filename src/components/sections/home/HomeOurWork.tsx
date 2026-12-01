import { RichText } from "@/components/RichText";
import type { HomePageContent } from "@/lib/page-content";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { FALLBACK_PORTFOLIO_GRID } from "@/components/sections/portfolio/PortfolioGrid";
import { ProjectCarousel } from "./ProjectCarousel";

export type PortfolioCardData = {
  id: string;
  title: string;
  slug: string;
  countryCode: string;
  summary: string;
  coverImage: string | null;
  tags: string[];
};

// Same projects (and countries) as the /portfolio page fallback, so the two never disagree.
const FALLBACK_PORTFOLIO: PortfolioCardData[] = FALLBACK_PORTFOLIO_GRID;

export function HomeOurWork({
  items = FALLBACK_PORTFOLIO,
  content,
}: {
  items?: PortfolioCardData[];
  content?: HomePageContent["ourWork"];
}) {
  return (
    <section id="our-work" className="bg-[#f8f8f8] px-[30px] py-12 sm:py-16 lg:p-[60px]">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-[60px]">
        <Reveal className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row">
          <h2 className="text-[28px] font-semibold leading-none text-ink sm:text-[48px]">
            Partnership
            <br />
            <span className="text-primary">Success</span> Stories
          </h2>
          <div className="flex w-full max-w-[644px] flex-col items-start gap-8 lg:items-end">
            <RichText
              className="text-base sm:text-lg lg:text-right"
              html={
                content?.intro ??
                "Great solutions begin with great partnerships. Discover how our collaborative approach has helped businesses overcome challenges and achieve breakthrough results"
              }
            />
            <Link
              href="/portfolio"
              className="flex h-11 sm:h-[52px] items-center justify-center gap-1 rounded-[58px] bg-primary px-6 text-base font-medium text-white transition-opacity hover:opacity-90"
            >
              See All
            </Link>
          </div>
        </Reveal>

        <Reveal className="w-full">
          <ProjectCarousel items={items} />
        </Reveal>
      </div>
    </section>
  );
}

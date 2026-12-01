"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectCover } from "@/components/sections/portfolio/ProjectCover";
import { countryCodeToFlagEmoji } from "@/components/sections/portfolio/PortfolioGrid";
import type { PortfolioCardData } from "./HomeOurWork";

const AUTOPLAY_MS = 5000;

/** Horizontally scrolling, snap-aligned project carousel with arrows, dots and gentle autoplay. */
export function ProjectCarousel({ items }: { items: PortfolioCardData[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const [paused, setPaused] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const pages = Math.max(1, Math.round(track.scrollWidth / track.clientWidth));
    setPageCount(pages);
    setPage(Math.min(pages - 1, Math.round(track.scrollLeft / track.clientWidth)));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, items.length]);

  const goTo = useCallback((target: number, count: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = ((target % count) + count) % count;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || pageCount < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => goTo(page + 1, pageCount), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, page, pageCount, goTo]);

  const hasPages = pageCount > 1;

  return (
    <div
      className="flex w-full flex-col items-center gap-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Partnership success stories"
    >
      <div
        ref={trackRef}
        onScroll={measure}
        className="-mx-3 flex w-[calc(100%+24px)] snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="w-full shrink-0 snap-start px-3 py-3 sm:w-1/2 lg:w-1/3"
          >
            <PortfolioCard item={item} />
          </div>
        ))}
      </div>

      {hasPages && (
        <div className="flex items-center gap-6">
          <button
            type="button"
            aria-label="Previous projects"
            onClick={() => goTo(page - 1, pageCount)}
            className="flex size-12 items-center justify-center rounded-full border border-[#e9eaeb] bg-white text-ink transition-colors hover:bg-ink/5"
          >
            <ArrowLeft className="size-5" strokeWidth={1.75} />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === page}
                onClick={() => goTo(i, pageCount)}
                className={`h-2 rounded-full transition-all ${
                  i === page ? "w-6 bg-primary" : "w-2 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next projects"
            onClick={() => goTo(page + 1, pageCount)}
            className="flex size-12 items-center justify-center rounded-full border border-primary bg-primary text-white transition-opacity hover:opacity-90"
          >
            <ArrowRight className="size-5" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </div>
  );
}

function PortfolioCard({ item }: { item: PortfolioCardData }) {
  return (
    <div className="flex h-full w-full flex-col items-center gap-10 rounded-[20px] border border-ink/10 bg-white p-5 shadow-[34.854px_29.626px_48.34px_rgba(6,186,181,0.05)] transition-transform duration-300 hover:-translate-y-2">
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-primary-soft">
        <ProjectCover src={item.coverImage} title={item.title} />
      </div>

      <div className="flex w-full flex-1 flex-col items-center gap-6">
        <div className="flex w-full flex-1 flex-col items-start gap-3">
          <div className="flex w-full items-start justify-between gap-3">
            <p className="line-clamp-1 text-[28px] font-medium leading-[32px] text-ink">
              {item.title}
            </p>
            <span className="shrink-0 text-2xl leading-none" aria-hidden>
              {countryCodeToFlagEmoji(item.countryCode)}
            </span>
          </div>
          <div className="flex min-h-[42px] flex-wrap items-center gap-[10px]">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[44px] border border-primary/30 px-4 py-2 text-base text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="line-clamp-2 text-sm leading-7 text-body sm:text-base sm:leading-8">
            {item.summary}
          </p>
        </div>

        <Link
          href={`/portfolio/${item.slug}`}
          className="mt-auto flex h-[52px] w-full items-center justify-center gap-1 rounded-[58px] bg-primary text-base font-medium text-white transition-opacity hover:opacity-90"
        >
          View Project
          <ArrowRight className="size-6" strokeWidth={1.75} />
        </Link>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { PORTFOLIO_CATEGORIES, type PortfolioCategory } from "@/lib/portfolio-categories";
import { FALLBACK_PORTFOLIO_GRID, PortfolioGrid, type PortfolioGridItem } from "./PortfolioGrid";

type Filter = "all" | PortfolioCategory;

const TABS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  ...PORTFOLIO_CATEGORIES,
];

/** Category tabs plus the project grid they filter. */
export function PortfolioFilterTabs({
  items = FALLBACK_PORTFOLIO_GRID,
}: {
  items?: PortfolioGridItem[];
}) {
  const [active, setActive] = useState<Filter>("all");
  const visible = active === "all" ? items : items.filter((item) => item.category === active);

  return (
    <>
      <section className="bg-white px-5 pb-8 sm:px-[30px] sm:pb-10 lg:px-[60px]">
        <div className="mx-auto flex w-full max-w-[1320px] justify-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex w-full flex-wrap items-center justify-center gap-3 sm:inline-flex sm:w-auto sm:gap-2 sm:rounded-full sm:border sm:border-ink/10 sm:bg-[#f8f8f8] sm:p-2"
          >
            {TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active === tab.value}
                onClick={() => setActive(tab.value)}
                className={`h-[52px] flex-1 basis-[45%] rounded-full px-5 text-sm font-semibold uppercase transition-colors sm:h-auto sm:flex-none sm:basis-auto sm:py-2.5 sm:text-sm sm:font-medium sm:normal-case ${
                  active === tab.value
                    ? "bg-primary text-white"
                    : "bg-white text-ink sm:bg-transparent sm:hover:bg-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>
      <PortfolioGrid items={visible} />
    </>
  );
}

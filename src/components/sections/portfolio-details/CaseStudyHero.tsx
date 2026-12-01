import { Fragment } from "react";
import { ProjectCover } from "@/components/sections/portfolio/ProjectCover";

export type CaseStudyMeta = {
  client: string;
  duration: string;
  teamSize: string;
};

export function CaseStudyHero({
  title,
  subtitle,
  meta,
  tags,
  image,
}: {
  title: string;
  subtitle: string;
  meta: CaseStudyMeta;
  tags: string[];
  image: string;
}) {
  // Only show the facts we actually have; a row of dashes reads as a broken page.
  const metaItems = [
    { label: "Client", value: meta.client },
    { label: "Duration", value: meta.duration },
    { label: "Team Size", value: meta.teamSize },
  ].filter((item) => item.value && item.value.trim() !== "" && item.value !== "—");

  return (
    <section className="bg-white px-[30px] pb-10 pt-[140px] lg:px-[60px] lg:pb-[60px] lg:pt-[168px]">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex w-full max-w-[561px] flex-col items-start gap-6">
        <div className="flex flex-col items-start gap-3">
          <h1 className="text-[28px] font-bold leading-[1.3] text-primary sm:text-[52px] lg:text-[64px]">
            {title}
          </h1>
          <p className="text-sm leading-7 sm:text-base sm:leading-8 text-body">{subtitle}</p>
        </div>

        {metaItems.length > 0 && (
          <div className="flex w-full flex-col items-stretch gap-4 border-y border-ink/10 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
            {metaItems.map((item, i) => (
              <Fragment key={item.label}>
                {i > 0 && <span className="h-px w-full bg-ink/10 sm:h-10 sm:w-px" aria-hidden />}
                <div className="flex flex-col items-start gap-2">
                  <p className="text-sm text-body">{item.label}</p>
                  <p className="text-base font-medium text-ink">{item.value}</p>
                </div>
              </Fragment>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[44px] border border-primary/30 px-4 py-2 text-base text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="aspect-[699/456] w-full max-w-[699px] overflow-hidden rounded-[20px]">
        <ProjectCover src={image || null} title={title} />
      </div>
      </div>
    </section>
  );
}

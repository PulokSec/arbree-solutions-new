"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export type TestimonialData = {
  id: string;
  quote: string;
  authorName: string;
  authorTitle: string;
  authorAvatar: string | null;
  rating: number;
};

const FALLBACK_TESTIMONIALS: TestimonialData[] = [
  {
    id: "1",
    quote: "Arbree helped us at every step of the process setting up our new project.",
    authorName: "Sienna Hewitt",
    authorTitle: "Project Manager, Warpspeed",
    authorAvatar: "/images/home/testimonial-avatar.png",
    rating: 5,
  },
];

// TODO(content): add 5 distinct team/client photos here to bring back the collage layout.
// With fewer, a single photo is shown rather than repeating the same image.
const COLLAGE_IMAGES: string[] = ["/images/home/testimonial-photo.jpg"];

const AUTOPLAY_MS = 7000;

export function HomeTestimonial({
  testimonials = FALLBACK_TESTIMONIALS,
  heading = "Testimonial",
}: {
  testimonials?: TestimonialData[];
  heading?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = testimonials[index] ?? testimonials[0];
  const hasMultiple = testimonials.length > 1;
  const count = testimonials.length;

  useEffect(() => {
    if (!hasMultiple || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [hasMultiple, paused, count]);

  return (
    <section
      className="px-[30px] py-12 sm:py-16 lg:px-[60px] lg:py-[60px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Reveal className="mx-auto flex max-w-[1320px] flex-col items-center gap-16 rounded-2xl bg-white p-8 lg:flex-row lg:gap-16 lg:p-[60px]">
        <div className="flex w-full max-w-[628px] flex-col items-start gap-8 lg:gap-12">
          <h2 className="text-[28px] font-semibold text-ink sm:text-[48px]">{heading}</h2>
          <div
            key={current.id}
            aria-live="polite"
            className="testimonial-slide flex w-full flex-col items-start gap-8 lg:gap-12"
          >
            <p className="text-xl font-medium leading-[1.6] tracking-[-0.02em] text-ink sm:text-[36px]">
              &ldquo;{current.quote}&rdquo;
            </p>
            <div className="flex w-full items-start gap-4">
              <div className="size-14 shrink-0 overflow-hidden rounded-full border border-black/[0.08] bg-[#e9dcbb]">
                {current.authorAvatar && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={current.authorAvatar}
                    alt={current.authorName}
                    className="size-full object-cover"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col items-start gap-0.5">
                <p className="text-base font-semibold text-ink sm:text-lg">{current.authorName}</p>
                <p className="text-base text-body sm:text-lg">{current.authorTitle}</p>
                <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      aria-hidden
                      className={`size-5 ${
                        i < current.rating ? "fill-amber-400 text-amber-400" : "text-ink/10"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {hasMultiple && (
            <div className="flex w-full flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show testimonial ${i + 1} of ${count}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? "w-6 bg-primary" : "w-2 bg-ink/20 hover:bg-ink/40"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-8">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => setIndex((i) => (i - 1 + count) % count)}
                  className="flex size-14 items-center justify-center rounded-full border border-[#e9eaeb] text-ink transition-colors hover:bg-ink/5"
                >
                  <ArrowLeft className="size-6" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setIndex((i) => (i + 1) % count)}
                  className="flex size-14 items-center justify-center rounded-full border border-primary bg-primary text-white transition-opacity hover:opacity-90"
                >
                  <ArrowRight className="size-6" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Photo collage (needs 5 distinct photos; otherwise one photo) */}
        {COLLAGE_IMAGES.length >= 5 ? (
          <div className="grid w-full max-w-[628px] grid-cols-3 gap-4">
            {/* eslint-disable @next/next/no-img-element */}
            <img src={COLLAGE_IMAGES[0]} alt="" aria-hidden className="col-span-1 aspect-[2/3] w-full rounded-2xl object-cover" />
            <img src={COLLAGE_IMAGES[1]} alt="" aria-hidden className="col-span-1 row-span-2 mt-8 aspect-[2/3] w-full rounded-2xl object-cover" />
            <img src={COLLAGE_IMAGES[2]} alt="" aria-hidden className="col-span-1 aspect-[2/3] w-full rounded-2xl object-cover" />
            <img src={COLLAGE_IMAGES[3]} alt="" aria-hidden className="col-span-1 aspect-square w-full rounded-2xl object-cover" />
            <img src={COLLAGE_IMAGES[4]} alt="" aria-hidden className="col-span-1 aspect-square w-full rounded-2xl object-cover" />
            {/* eslint-enable @next/next/no-img-element */}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={COLLAGE_IMAGES[0]}
            alt=""
            aria-hidden
            className="aspect-[4/3] w-full max-w-[628px] rounded-2xl object-cover"
          />
        )}
      </Reveal>
    </section>
  );
}

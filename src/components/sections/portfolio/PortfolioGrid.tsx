import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PortfolioCategory } from "@/lib/portfolio-categories";
import { ProjectCover } from "./ProjectCover";

export type PortfolioGridItem = {
  id: string;
  slug: string;
  title: string;
  countryCode: string;
  summary: string;
  coverImage: string | null;
  tags: string[];
  category?: PortfolioCategory | null;
};

export function countryCodeToFlagEmoji(countryCode: string) {
  if (!/^[A-Za-z]{2}$/.test(countryCode)) return "🏳️";
  const codePoints = [...countryCode.toUpperCase()].map(
    (char) => 127397 + char.charCodeAt(0),
  );
  return String.fromCodePoint(...codePoints);
}

export const FALLBACK_PORTFOLIO_GRID: PortfolioGridItem[] = [
  {
    id: "1",
    slug: "enterprise-crm-system",
    title: "Enterprise CRM System",
    countryCode: "BD",
    summary:
      "A comprehensive customer relationship management system built for large enterprises with advanced analytics and automation features.",
    coverImage: null,
    tags: ["Python", "Django", "PostgreSQL"],
    category: "software",
  },
  {
    id: "2",
    slug: "inventory-management-tool",
    title: "Inventory Management Tool",
    countryCode: "BD",
    summary:
      "A comprehensive customer relationship management system built for large enterprises with advanced analytics and automation features.",
    coverImage: null,
    tags: ["Java", "Spring Boot", "MySQL"],
    category: "software",
  },
  {
    id: "3",
    slug: "fitness-tracking-app",
    title: "Fitness Tracking App",
    countryCode: "BD",
    summary:
      "A comprehensive fitness app with workout plans, nutrition tracking, and social features to keep users motivated.",
    coverImage: null,
    tags: ["React Native", "Firebase", "Node.js"],
    category: "mobile",
  },
  {
    id: "4",
    slug: "ecommerce-mobile-app",
    title: "E-commerce Mobile App",
    countryCode: "BD",
    summary:
      "Feature-rich shopping app with secure payments, real-time order tracking, and personalized recommendations.",
    coverImage: null,
    tags: ["Flutter", "Dart", "Stripe API"],
    category: "mobile",
  },
  {
    id: "5",
    slug: "corporate-website",
    title: "Corporate Website",
    countryCode: "BD",
    summary:
      "Modern, responsive corporate website with content management system and integrated analytics dashboard.",
    coverImage: null,
    tags: ["React", "WordPress", "PHP"],
    category: "website",
  },
  {
    id: "6",
    slug: "educational-platform",
    title: "Educational Platform",
    countryCode: "BD",
    summary:
      "Interactive learning platform with video courses, quizzes, and progress tracking for students and educators.",
    coverImage: null,
    tags: ["Vue.js", "Laravel", "MongoDB"],
    category: "website",
  },
];

export function PortfolioGrid({ items = FALLBACK_PORTFOLIO_GRID }: { items?: PortfolioGridItem[] }) {
  return (
    <section className="bg-white px-5 py-8 sm:px-[30px] sm:py-10 lg:px-[60px] lg:py-5">
      {items.length === 0 && (
        <p className="mx-auto max-w-[1320px] py-16 text-center text-base text-body">
          No projects in this category yet.
        </p>
      )}
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 sm:gap-8 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex h-full flex-col items-center gap-5 rounded-[20px] border border-ink/10 bg-white p-5 shadow-[34.854px_29.626px_48.34px_rgba(6,186,181,0.05)] transition-transform duration-300 hover:-translate-y-2"
          >
            <div className="aspect-square w-full overflow-hidden rounded-[20px] bg-primary-soft sm:aspect-[604/345]">
              <ProjectCover src={item.coverImage} title={item.title} />
            </div>

            <div className="flex w-full flex-col items-start gap-6">
              <div className="flex w-full flex-col items-start gap-3">
                <div className="flex w-full items-start justify-between gap-3">
                  <p className="text-[28px] font-medium leading-[1.15] text-ink">{item.title}</p>
                  <span className="text-xl sm:text-2xl leading-none" aria-hidden>
                    {countryCodeToFlagEmoji(item.countryCode)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-[10px]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[44px] border border-primary/30 px-4 py-2 text-base text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm leading-7 sm:text-base sm:leading-8 text-body">{item.summary}</p>
              </div>

              <Link
                href={`/portfolio/${item.slug}`}
                className="flex h-11 sm:h-[52px] w-full items-center justify-center gap-1 rounded-[58px] bg-primary text-base font-medium text-white transition-opacity hover:opacity-90"
              >
                View Project
                <ArrowRight className="size-6" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

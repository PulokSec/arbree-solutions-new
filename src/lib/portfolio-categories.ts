/** Portfolio project categories, shared by the public filter tabs and the admin form. */
export const PORTFOLIO_CATEGORIES = [
  { value: "ui-ux", label: "UI/UX" },
  { value: "website", label: "Website" },
  { value: "mobile", label: "Mobile Application" },
  { value: "software", label: "Software" },
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number]["value"];

export function isPortfolioCategory(value: unknown): value is PortfolioCategory {
  return PORTFOLIO_CATEGORIES.some((c) => c.value === value);
}

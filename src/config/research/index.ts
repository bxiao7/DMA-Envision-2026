/**
 * ─────────────────────────────────────────────────────────────
 *  TARGET COMPANIES
 *  Each company has its own file in this folder. To add one:
 *  copy _template.ts, fill it in, import it here and add it to the list.
 *  Each enabled company gets a page at /for/<slug>.
 * ─────────────────────────────────────────────────────────────
 */
import type { CompanyResearch } from "./types";
import { northpeak } from "./northpeak";
import { timHortons } from "./tim-hortons";

export const companies: CompanyResearch[] = [
  timHortons,
  northpeak,
  // brandname,
];

export function getCompany(slug: string): CompanyResearch | undefined {
  return companies.find((c) => c.enabled && c.slug === slug);
}

export function enabledCompanies(): CompanyResearch[] {
  return companies.filter((c) => c.enabled);
}

export type { CompanyResearch };
export type { ResearchFact, ResearchSection } from "./types";

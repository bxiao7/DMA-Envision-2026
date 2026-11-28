/**
 * ─────────────────────────────────────────────────────────────
 *  PRE-WRITTEN PLAYBOOKS FOR THE WEBSITE GENERATOR (/studio, /kiosk)
 *
 *  Used when:
 *   • DEMO_MODE=true in .env.local (no scraping, no AI, works offline), or
 *   • a live run fails or takes too long (automatic fallback).
 *
 *  These are built automatically from the researched companies in
 *  src/config/research/ (their "noticed" cards + pre-written fallback),
 *  so there is nothing to edit here: add or edit a company file instead.
 * ─────────────────────────────────────────────────────────────
 */

import type { PlaybookData } from "@/lib/types";
import { enabledCompanies, type CompanyResearch } from "@/config/research";

export interface DemoPlaybook {
  /** Words that, if found in the typed website, select this playbook. */
  matchDomains: string[];
  url: string;
  note?: string;
  enabled: boolean;
  data: PlaybookData;
}

function fromResearch(c: CompanyResearch): DemoPlaybook | null {
  if (!c.noticed || c.noticed.length < 3) return null;
  let host = c.slug;
  try {
    host = new URL(c.website).hostname.replace(/^www\./, "").split(".")[0];
  } catch {
    /* keep slug */
  }
  return {
    matchDomains: Array.from(new Set([host, c.slug])),
    url: c.website,
    note: c.note,
    enabled: true,
    data: {
      company: c.company,
      headline: c.fallback.headline,
      noticed: c.noticed.slice(0, 3),
      opportunity: c.fallback.opportunity,
      concepts: c.fallback.concepts,
      mockPost: c.fallback.mockPost,
    },
  };
}

export const demoPlaybooks: DemoPlaybook[] = enabledCompanies()
  .map(fromResearch)
  .filter((p): p is DemoPlaybook => p !== null);

/** Pick a playbook for a typed URL (falls back to the first researched company). */
export function pickDemoPlaybook(input: string): DemoPlaybook {
  const needle = input.toLowerCase();
  return demoPlaybooks.find((p) => p.matchDomains.some((d) => d && needle.includes(d.toLowerCase()))) ?? demoPlaybooks[0];
}

/** The playbook used as an automatic fallback when a live run fails. */
export const fallbackPlaybook: DemoPlaybook = demoPlaybooks[0];

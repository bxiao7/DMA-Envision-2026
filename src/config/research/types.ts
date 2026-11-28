import type { Suggestion } from "@/lib/types";

/** Research sections. See docs/research/RESEARCH_TEMPLATE.md for what goes in each. */
export type ResearchSection =
  | "overview"
  | "trigger"
  | "audience"
  | "brand"
  | "product"
  | "marketing"
  | "community"
  | "partnerships"
  | "goals"
  /** Text read live from the company's own website (used by the Engine). */
  | "website";

/** One public, sourced fact. The backend retrieves the most relevant facts for each visitor's answer. */
export interface ResearchFact {
  /** Short unique id within the company, e.g. "t1", "aud3". */
  id: string;
  section: ResearchSection;
  /** One specific fact, in a plain sentence. */
  fact: string;
  /** Public URL the fact came from. */
  source: string;
  /** Optional extra keywords that help retrieval (e.g. ["gen z", "matcha"]). */
  tags?: string[];
}

/**
 * One target company's research dossier.
 * Everything here is written ahead of time (by research), then reviewed by the team.
 */
export interface CompanyResearch {
  /** Used in the link: /for/<slug>. Lowercase, no spaces (e.g. "northpeak"). */
  slug: string;
  /** Set to false to hide the page until the research has been reviewed. */
  enabled: boolean;
  company: string;
  website: string;
  /** Optional banner at the top of the page (e.g. "This brand is fictional"). */
  note?: string;
  /** Optional: who the link is for. Shown as "Prepared for Jane Doe, CMO". */
  recipient?: { name?: string; title?: string };

  /** One line about their moment. Shown on Envision's internal index (/), not on the company page. */
  headline: string;
  /** Optional: one or two sentences under "We've done our research on …". Defaults to content.forPage.defaultIntro. */
  intro?: string;
  /** Optional: when the research was done, e.g. "November 2026". Shown on the page. */
  researchedOn?: string;
  /** Optional: best 3 trigger facts as cards. Kept for reference and outreach emails; not shown on the page. */
  noticed?: { observation: string; detail: string; sourceUrl: string }[];

  /**
   * The research knowledge base: one public, sourced fact per entry.
   * The visitor never sees this list directly. For each answer, the backend
   * retrieves the most relevant facts and passes only those to the AI.
   */
  facts: ResearchFact[];

  /** Optional: replace the default "what are you after?" quick picks for this company. */
  needOptions?: string[];

  /** Pre-written suggestion, shown if the live AI is off, slow or fails. */
  fallback: Suggestion;
}

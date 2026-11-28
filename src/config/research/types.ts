import type { Suggestion } from "@/lib/types";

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

  /** Big line at the top of the page. */
  headline: string;
  /** One or two sentences under the headline. */
  intro: string;
  /** Exactly 3 public facts shown as "What we noticed", each with a source link. */
  noticed: { observation: string; detail: string; sourceUrl: string }[];

  /**
   * The deep research the AI reads (the visitor never sees this directly).
   * Plain sentences or bullets. Put the source URL after each fact.
   * Only public information. No invented numbers.
   */
  research: string;

  /** Optional: replace the default "what are you after?" quick picks for this company. */
  needOptions?: string[];

  /** Pre-written suggestion, shown if the live AI is off, slow or fails. */
  fallback: Suggestion;
}

import { z } from "zod";

/** The exact JSON shape the AI must return (and that demo playbooks follow). */
export const PlaybookDataSchema = z.object({
  company: z.string().min(1),
  headline: z.string().min(1),
  noticed: z
    .array(
      z.object({
        observation: z.string().min(1),
        detail: z.string().min(1),
        sourceUrl: z.string().min(1),
      }),
    )
    .min(3)
    .transform((a) => a.slice(0, 3)),
  opportunity: z.string().min(1),
  concepts: z
    .array(
      z.object({
        name: z.string().min(1),
        idea: z.string().min(1),
        howTheyTakePart: z.string().min(1),
        whyItFits: z.string().min(1),
      }),
    )
    .min(3)
    .transform((a) => a.slice(0, 3)),
  mockPost: z.object({
    conceptName: z.string().min(1),
    eyebrow: z.string().min(1),
    headline: z.string().min(1),
    caption: z.string().min(1),
  }),
});

export type PlaybookData = z.infer<typeof PlaybookDataSchema>;

/** "ai" = generated live, "demo" = DEMO_MODE, "fallback" = live run failed, sample shown. */
export type PlaybookSource = "ai" | "demo" | "fallback";

export interface PlaybookRecord {
  id: string;
  createdAt: string;
  url: string;
  source: PlaybookSource;
  /** Optional note shown at the top of the page (e.g. "this brand is fictional"). */
  note?: string;
  data: PlaybookData;
}

export interface ViewRecord {
  /** A playbook id, or "for:<slug>" for a personalized research page. */
  playbookId: string;
  at: string;
}

export interface LeadRecord {
  id: string;
  /** Set for leads from a generated playbook (/p/[id]). */
  playbookId?: string;
  /** Set for leads from a personalized research page (/for/[slug]). */
  slug?: string;
  responseId?: string;
  type: "sprint" | "nomination";
  createdAt: string;
  name?: string;
  role?: string;
  email?: string;
  concept?: string;
  brandName?: string;
  website?: string;
}

/** What the AI returns for a personalized page, after the visitor says what they're after. */
export const SuggestionSchema = z.object({
  headline: z.string().min(1),
  /** Ids of the research facts the AI says it used. */
  factIds: z.array(z.string()).optional().default([]),
  opportunity: z.string().min(1),
  concepts: z
    .array(
      z.object({
        name: z.string().min(1),
        idea: z.string().min(1),
        howTheyTakePart: z.string().min(1),
        whyItFits: z.string().min(1),
      }),
    )
    .min(2)
    .transform((a) => a.slice(0, 3)),
  mockPost: z.object({
    conceptName: z.string().min(1),
    eyebrow: z.string().min(1),
    headline: z.string().min(1),
    caption: z.string().min(1),
  }),
});
export type Suggestion = z.infer<typeof SuggestionSchema>;

/** A visitor's answer on a personalized page, plus the suggestion we showed them. */
export interface ResponseRecord {
  id: string;
  slug: string;
  createdAt: string;
  needs: string[];
  message: string;
  source: "ai" | "fallback" | "demo";
  suggestion: Suggestion;
  /** Ids of the facts retrieval selected for this answer. */
  retrieved?: string[];
  /** Engine only: the website they entered, the brand name we detected, where they came from (utm_source) and the facts we used. */
  website?: string;
  companyName?: string;
  channel?: string;
  campaign?: string;
  facts?: { id: string; section: string; fact: string; source: string }[];
}

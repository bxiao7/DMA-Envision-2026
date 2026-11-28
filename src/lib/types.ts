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
  playbookId: string;
  at: string;
}

export interface LeadRecord {
  id: string;
  playbookId: string;
  type: "sprint" | "nomination";
  createdAt: string;
  name?: string;
  role?: string;
  email?: string;
  concept?: string;
  brandName?: string;
  website?: string;
}

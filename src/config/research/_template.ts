/**
 * TEMPLATE FOR A NEW TARGET COMPANY
 * 1. Copy this file and rename it (e.g. brandname.ts).
 * 2. Rename the export below (e.g. export const brandname).
 * 3. Fill in every field with PUBLIC, sourced information.
 * 4. Add it to the list in index.ts.
 * 5. Set enabled: true once the team has reviewed it.
 * The page will be at /for/<slug>.
 */
import type { CompanyResearch } from "./types";

export const template: CompanyResearch = {
  slug: "[company-slug]",
  enabled: false,
  company: "[Company Name]",
  website: "https://[company].com",
  recipient: { name: "[First Last]", title: "[CMO / VP Marketing]" },

  headline: "[One warm line about their moment, max ~14 words]",
  intro: "[1–2 sentences: we did our homework, here's a quick way to see what Envision would do]",

  noticed: [
    { observation: "[Fact 1 title]", detail: "[1–2 sentences]", sourceUrl: "https://[source-1]" },
    { observation: "[Fact 2 title]", detail: "[1–2 sentences]", sourceUrl: "https://[source-2]" },
    { observation: "[Fact 3 title]", detail: "[1–2 sentences]", sourceUrl: "https://[source-3]" },
  ],

  research: `
COMPANY OVERVIEW
- [fact] ([source url])

TRIGGER EVENTS (new product, new market, rebrand, leadership change, anniversary)
- [fact] ([source url])

BRAND AND VOICE
- [fact] ([source url])

AUDIENCE
- [fact] ([source url])

CURRENT MARKETING (PUBLIC)
- [fact] ([source url])
`.trim(),

  fallback: {
    headline: "[Fallback headline]",
    opportunity: "[Fallback opportunity, 1–2 sentences]",
    concepts: [
      { name: "[Concept 1]", idea: "[idea]", howTheyTakePart: "[how]", whyItFits: "[why]" },
      { name: "[Concept 2]", idea: "[idea]", howTheyTakePart: "[how]", whyItFits: "[why]" },
      { name: "[Concept 3]", idea: "[idea]", howTheyTakePart: "[how]", whyItFits: "[why]" },
    ],
    mockPost: {
      conceptName: "[Concept 1]",
      eyebrow: "[Company] · [Concept 1]",
      headline: "[Big on-image line]",
      caption: "[Caption]",
    },
  },
};

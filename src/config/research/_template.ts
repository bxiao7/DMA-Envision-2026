/**
 * TEMPLATE FOR A NEW TARGET COMPANY
 * 1. Copy this file and rename it (e.g. brandname.ts).
 * 2. Rename the export below (e.g. export const brandname).
 * 3. Fill in every field with PUBLIC, sourced information (checklist: docs/research/RESEARCH_TEMPLATE.md).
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

  // Shown on the page under "We've done our research on [Company]." Name 2–3 specific things you read.
  intro: "[We've read your … from [specific thing] to [specific thing]. Tell us what you're working on and we'll show you where Envision would start.]",
  researchedOn: "[Mon YYYY, e.g. Nov 2026]",

  // Six quick picks for "What are you after?", in the CMO's own language (optional; defaults exist).
  needOptions: ["[Need 1]", "[Need 2]", "[Need 3]", "[Need 4]", "[Need 5]", "[Need 6]"],

  // Internal only (index page and outreach emails), not shown on the company page.
  headline: "[One warm line about their moment, max ~14 words]",

  noticed: [
    { observation: "[Fact 1 title]", detail: "[1–2 sentences]", sourceUrl: "https://[source-1]" },
    { observation: "[Fact 2 title]", detail: "[1–2 sentences]", sourceUrl: "https://[source-2]" },
    { observation: "[Fact 3 title]", detail: "[1–2 sentences]", sourceUrl: "https://[source-3]" },
  ],

  // One public, sourced fact per entry. See docs/research/RESEARCH_TEMPLATE.md.
  // Sections: overview, trigger, audience, brand, product, marketing, community, partnerships, goals.
  facts: [
    { id: "o1", section: "overview", fact: "[What they sell, size, HQ]", source: "https://[source]" },
    { id: "t1", section: "trigger", fact: "[A recent launch / new market / leadership change]", source: "https://[source]", tags: ["launch"] },
    { id: "a1", section: "audience", fact: "[Who they serve or want to win]", source: "https://[source]" },
    { id: "b1", section: "brand", fact: "[Voice, rituals, distinctive assets]", source: "https://[source]" },
    { id: "m1", section: "marketing", fact: "[A recent campaign, agency, channel]", source: "https://[source]" },
    { id: "c1", section: "community", fact: "[Charity, local, employee story]", source: "https://[source]" },
    { id: "g1", section: "goals", fact: "[What leadership has said they want]", source: "https://[source]" },
  ],

  fallback: {
    factIds: ["t1"],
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

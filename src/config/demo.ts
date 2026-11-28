/**
 * ─────────────────────────────────────────────────────────────
 *  PRE-WRITTEN DEMO PLAYBOOKS
 *
 *  Used when:
 *   • DEMO_MODE=true in .env.local (no scraping, no AI, works offline), or
 *   • a live run fails or takes too long (automatic fallback).
 *
 *  In demo mode, the playbook is picked by matching the typed website
 *  against "matchDomains". If nothing matches, the FIRST playbook in
 *  the list is used.
 *
 *  Edit the text between the quotes. Keep the structure:
 *  exactly 3 "noticed" items and exactly 3 "concepts".
 * ─────────────────────────────────────────────────────────────
 */

import type { PlaybookData } from "@/lib/types";

export interface DemoPlaybook {
  /** Words that, if found in the typed website, select this playbook. */
  matchDomains: string[];
  /** The website shown as "generated from". */
  url: string;
  /** Optional note shown at the top of the playbook page. */
  note?: string;
  /** Set to false to hide this playbook from demo mode until it's ready. */
  enabled: boolean;
  data: PlaybookData;
}

// ─── 1. NORTHPEAK OUTFITTERS (FICTIONAL BRAND) ──────────────────
const northpeak: DemoPlaybook = {
  matchDomains: ["northpeak"],
  url: "https://northpeakoutfitters.example",
  note: "Northpeak Outfitters is a fictional brand created for this demo. All details are invented.",
  enabled: true,
  data: {
    company: "Northpeak Outfitters",
    headline: "Your trail line is arriving in the US. Let runners bring it in.",
    noticed: [
      {
        observation: "The trail-running line is heading south",
        detail:
          "Your newsroom announces that the Ridgeline trail-running collection is launching in the US this spring. A new market is the perfect moment to be introduced by the people who'll actually wear it.",
        sourceUrl: "https://northpeakoutfitters.example/news/ridgeline-us-launch",
      },
      {
        observation: "Built and tested on home trails",
        detail:
          "Your About page talks about every piece being field-tested by a crew of local runners before it ships. That runner-first story is exactly what US trail communities respond to.",
        sourceUrl: "https://northpeakoutfitters.example/about",
      },
      {
        observation: "A repair-and-reuse promise",
        detail:
          "Your blog highlights the free repair program and the goal of keeping gear on the trail longer. It's a generous idea, and one people can take part in rather than just read about.",
        sourceUrl: "https://northpeakoutfitters.example/blog/repair-program",
      },
    ],
    opportunity:
      "Don't launch Ridgeline to US runners. Launch it with them: invite trail communities to name, test and pass on the gear, so the line arrives with a story they wrote.",
    concepts: [
      {
        name: "Name the Trail",
        idea: "Each launch city's runners nominate and vote on a local, unnamed trail segment. Northpeak officially names it with them and marks it with a trailhead sign.",
        howTheyTakePart:
          "Runners drop a pin on their favourite unofficial loop and vote for a name. The winning segment gets a launch-day group run.",
        whyItFits:
          "It turns a market entry into a local gift, and it puts your field-tested, runner-first story right where runners already gather.",
      },
      {
        name: "First Miles",
        idea: "A program that kits out first-time trail runners and pairs them with a local crew for their first ten miles off-road.",
        howTheyTakePart:
          "People apply with a one-line story about why they want to start. Selected runners log their first miles and share them with the community.",
        whyItFits:
          "A new market means new runners. Owning the very first trail experience makes Northpeak the brand people start with.",
      },
      {
        name: "Trail Swap",
        idea: "Pop-up swap stations at trailheads where runners trade in worn gear, get it repaired, and pass it to someone just starting out.",
        howTheyTakePart:
          "Bring a piece of used gear, get a repair or a swap, and tag where it's headed next.",
        whyItFits:
          "It brings your repair promise to life in public and makes sustainability something runners do together.",
      },
    ],
    mockPost: {
      conceptName: "Name the Trail",
      eyebrow: "Northpeak · Name the Trail",
      headline: "This trail has no name. Yet.",
      caption:
        "Ridgeline is coming to US trails, and we want you to name the first one. Drop a pin on your favourite unmarked loop and vote for what we call it.",
    },
  },
};

// ─── 2. [DEMO BRAND] — YOUR TEAM FILLS THIS IN ─────────────────
// 1. Set "matchDomains" to a word from the brand's website (e.g. ["brandname"]).
// 2. Set "url" to the brand's website.
// 3. Replace every [DEMO BRAND] placeholder below with real, public facts.
// 4. Change "enabled" to true.
const demoBrand: DemoPlaybook = {
  matchDomains: ["[demo-brand-domain]"],
  url: "https://[demo-brand-website].com",
  enabled: false,
  data: {
    company: "[DEMO BRAND]",
    headline: "[DEMO BRAND headline: one warm line, max ~12 words]",
    noticed: [
      {
        observation: "[Observation 1 title]",
        detail: "[1–2 sentences, based on something public on their site]",
        sourceUrl: "https://[demo-brand-website].com/about",
      },
      {
        observation: "[Observation 2 title]",
        detail: "[1–2 sentences]",
        sourceUrl: "https://[demo-brand-website].com/news",
      },
      {
        observation: "[Observation 3 title]",
        detail: "[1–2 sentences]",
        sourceUrl: "https://[demo-brand-website].com/blog",
      },
    ],
    opportunity: "[The opportunity: one bold statement, 1–2 sentences]",
    concepts: [
      {
        name: "[Concept 1 name]",
        idea: "[The idea]",
        howTheyTakePart: "[How people take part]",
        whyItFits: "[Why it fits]",
      },
      {
        name: "[Concept 2 name]",
        idea: "[The idea]",
        howTheyTakePart: "[How people take part]",
        whyItFits: "[Why it fits]",
      },
      {
        name: "[Concept 3 name]",
        idea: "[The idea]",
        howTheyTakePart: "[How people take part]",
        whyItFits: "[Why it fits]",
      },
    ],
    mockPost: {
      conceptName: "[Concept 1 name]",
      eyebrow: "[DEMO BRAND] · [Concept]",
      headline: "[Big on-image line]",
      caption: "[Post caption, 1–3 sentences]",
    },
  },
};

/** Order matters: the first enabled playbook is the default. */
export const demoPlaybooks: DemoPlaybook[] = [northpeak, demoBrand];

/** Pick a demo playbook for a typed URL (falls back to the first enabled one). */
export function pickDemoPlaybook(input: string): DemoPlaybook {
  const enabled = demoPlaybooks.filter((p) => p.enabled);
  const needle = input.toLowerCase();
  return enabled.find((p) => p.matchDomains.some((d) => d && needle.includes(d.toLowerCase()))) ?? enabled[0] ?? northpeak;
}

/** The playbook used as an automatic fallback when a live run fails. */
export const fallbackPlaybook: DemoPlaybook = northpeak;

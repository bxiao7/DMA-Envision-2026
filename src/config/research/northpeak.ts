/**
 * NORTHPEAK OUTFITTERS — FICTIONAL EXAMPLE
 * Use this file as the model for real companies. Copy _template.ts to start one.
 */
import type { CompanyResearch } from "./types";

export const northpeak: CompanyResearch = {
  slug: "northpeak",
  enabled: true,
  company: "Northpeak Outfitters",
  website: "https://northpeakoutfitters.example",
  note: "Northpeak Outfitters is a fictional brand created for this demo. All details are invented.",
  recipient: { name: "Alex Morgan", title: "VP Marketing" },

  headline: "Ridgeline is heading to US trails. We have some ideas about the welcome.",
  intro:
    "We spent some time with Northpeak's public story before writing to you. Here's what stood out, and a quick way to see what Envision would do with it.",

  noticed: [
    {
      observation: "The trail-running line is heading south",
      detail:
        "Your newsroom announces the Ridgeline trail-running collection launches in the US this spring. A new market is the perfect moment to be introduced by the people who'll wear it.",
      sourceUrl: "https://northpeakoutfitters.example/news/ridgeline-us-launch",
    },
    {
      observation: "Built and tested on home trails",
      detail:
        "Every piece is field-tested by a crew of local runners before it ships. That runner-first story is exactly what US trail communities respond to.",
      sourceUrl: "https://northpeakoutfitters.example/about",
    },
    {
      observation: "A repair-and-reuse promise",
      detail:
        "The free repair program aims to keep gear on the trail longer. It's a generous idea, and one people can take part in rather than just read about.",
      sourceUrl: "https://northpeakoutfitters.example/blog/repair-program",
    },
  ],

  research: `
COMPANY OVERVIEW
- Northpeak Outfitters is an outdoor apparel brand founded in the mountains of British Columbia, known for durable hiking and running gear. (https://northpeakoutfitters.example/about)
- Product lines: hiking shells, insulated layers, and the Ridgeline trail-running collection. (https://northpeakoutfitters.example/shop)

TRIGGER EVENTS
- Ridgeline launches in the US this spring, starting with Colorado, Utah and the Pacific Northwest. (https://northpeakoutfitters.example/news/ridgeline-us-launch)
- New Head of US Growth hired to lead the expansion. (https://northpeakoutfitters.example/news/us-team)

BRAND AND VOICE
- Voice: understated, practical, a little wry. Talks about "miles, not marketing". (https://northpeakoutfitters.example/about)
- Every product is field-tested by the Northpeak Trail Crew, a group of local runners and guides. (https://northpeakoutfitters.example/about)

AUDIENCE
- Core: experienced trail runners and hikers aged 25–45 who value durability over trends. (https://northpeakoutfitters.example/about)
- Growing: newer runners moving from road to trail. (https://northpeakoutfitters.example/blog/road-to-trail)

SUSTAINABILITY AND COMMUNITY
- Free lifetime repair program; repaired gear is resold through Northpeak Second Miles. (https://northpeakoutfitters.example/blog/repair-program)
- Sponsors local trail clean-up days in Canada. (https://northpeakoutfitters.example/community)

CURRENT MARKETING (PUBLIC)
- Instagram focuses on product photography and athlete profiles; little user-generated content. (https://northpeakoutfitters.example)
- Almost no US community presence yet.
`.trim(),

  fallback: {
    headline: "Don't launch Ridgeline to US runners. Launch it with them.",
    opportunity:
      "Northpeak arrives in the US as a stranger. Invite trail communities to name, test and pass on the gear, so Ridgeline shows up with a story they helped write.",
    concepts: [
      {
        name: "Name the Trail",
        idea: "Runners in each launch city nominate and vote on a local, unnamed trail segment. Northpeak officially names it with them and marks it with a trailhead sign.",
        howTheyTakePart: "Drop a pin on a favourite unofficial loop and vote for a name. The winner gets a launch-day group run.",
        whyItFits: "It turns a market entry into a local gift and puts the field-tested, runner-first story where runners already gather.",
      },
      {
        name: "First Miles",
        idea: "Kit out first-time trail runners and pair them with a local crew for their first ten miles off-road.",
        howTheyTakePart: "Apply with a one-line story about why you want to start. Selected runners log and share their first miles.",
        whyItFits: "A new market means new runners. Owning the first trail experience makes Northpeak the brand people start with.",
      },
      {
        name: "Trail Swap",
        idea: "Pop-up swap stations at trailheads where runners trade worn gear, get it repaired, and pass it to someone starting out.",
        howTheyTakePart: "Bring a piece of used gear, get a repair or a swap, and tag where it's headed next.",
        whyItFits: "It brings the repair promise to life in public and makes sustainability something runners do together.",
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

/**
 * GARMIN — researched November 28, 2026 from public sources.
 * Brief with contacts: docs/research/garmin.md. Review before sending.
 */
import type { CompanyResearch } from "./types";

export const garmin: CompanyResearch = {
  slug: "garmin",
  enabled: true,
  company: "Garmin",
  website: "https://www.garmin.com",
  recipient: { title: "VP, Global Consumer Sales & Marketing" },
  researchedOn: "Nov 2026",

  intro:
    "We've read your Q3 earnings coverage, newsroom and running research, from the Fenix 9 launch to the new runners joining Garmin Connect. Tell us what you're working on and we'll show you where Envision would start.",

  needOptions: [
    "Turning new runners into lifelong Garmin users",
    "Launching our next flagship watch",
    "Making Garmin Connect feel like a community",
    "Standing out in a crowded smartwatch market",
    "Reaching a younger audience",
    "Growing beyond running: golf, cycling, outdoor",
  ],

  // Internal only (index page and outreach emails)
  headline: "Your community is already moving. Let them shape what Garmin does next.",
  noticed: [
    {
      observation: "Outdoor and fitness both growing fast",
      detail: "Q3 2026 outdoor revenue rose about 20%, led by the Fenix 9, and fitness rose about 16% on wearable demand.",
      sourceUrl: "https://www.fool.com/earnings/call-transcripts/2026/10/28/garmin-grmn-q3-2026-earnings-call-transcript/",
    },
    {
      observation: "A wave of brand-new runners",
      detail: "Garmin's 2026 running report found 20% of respondents started running within the last six to 11 months.",
      sourceUrl: "https://www.garmin.com/en-CA/blog/?p=32891",
    },
    {
      observation: "Challenges people opt into every month",
      detail: "Garmin Connect badge challenges, plus a 2026 Ahotu Marathon challenge with global event organizers.",
      sourceUrl: "https://www.endurancesportswire.com/ahotu-marathon-challenge-launched-as-official-garmin-connect-badge-challenge-this-september/",
    },
  ],

  facts: [
    // overview
    { id: "o1", section: "overview", fact: "Garmin reports five segments: fitness, outdoor, aviation, marine and auto OEM.", source: "https://www.sec.gov/Archives/edgar/data/0001121788/000119312526435070/grmn-20260926.htm", tags: ["segments", "company"] },
    { id: "o2", section: "overview", fact: "Garmin's Q3 2026 consolidated revenue was about $1.99 billion, up 12%, and management raised full-year 2026 revenue guidance to about $8.15 billion.", source: "https://finance.yahoo.com/markets/stocks/articles/garmin-shares-rise-3-q3-151127432.html", tags: ["growth", "earnings"] },

    // trigger
    { id: "t1", section: "trigger", fact: "In Q3 2026 Garmin's outdoor segment revenue rose about 20%, with adventure watches leading and the Fenix 9 series cited as the main driver.", source: "https://www.fool.com/earnings/call-transcripts/2026/10/28/garmin-grmn-q3-2026-earnings-call-transcript/", tags: ["fenix", "outdoor", "growth", "flagship", "launch"] },
    { id: "t2", section: "trigger", fact: "In Q3 2026 Garmin's fitness segment revenue rose about 16%, driven by demand for wearables.", source: "https://www.sec.gov/Archives/edgar/data/0001121788/000119312526435066/grmn-ex99_1.htm", tags: ["fitness", "wearables", "running", "growth"] },
    { id: "t3", section: "trigger", fact: "Garmin launched the Fenix 9 and Fenix 9 Pro on August 25, 2026, with a brighter display (about 2,000 nits) and a titanium caseback.", source: "https://watchfacekit.com/guides/new-garmin-watches-2026/", tags: ["fenix", "launch", "flagship", "outdoor", "adventure"] },
    { id: "t4", section: "trigger", fact: "In May 2026 Garmin announced the Forerunner 70 and Forerunner 170, new entry-level AMOLED running watches.", source: "https://watchfacekit.com/guides/new-garmin-watches-2026/", tags: ["forerunner", "launch", "running", "beginners", "entry", "younger"] },

    // product
    { id: "p1", section: "product", fact: "Garmin's Q4 2026 software update added dog profiles, a beginner cycling coach, GroupRide and Garmin Locate to select watches and cycling computers.", source: "https://www.garmin.com/en-US/newsroom/press-release/sports-fitness/garmin-rolls-out-new-feature-updates-for-select-smartwatches-and-cycling-computers/", tags: ["launch", "update", "cycling", "dogs", "group", "community", "beginners"] },
    { id: "p2", section: "product", fact: "The Venu 4 is Garmin's current lifestyle smartwatch and gained fall detection in a 2026 update.", source: "https://www.garmin.com/en-US/newsroom/press-release/sports-fitness/garmin-rolls-out-new-feature-updates-for-select-smartwatches-and-cycling-computers/", tags: ["venu", "lifestyle", "smartwatch", "everyday"] },

    // audience
    { id: "a1", section: "audience", fact: "Garmin's June 2026 running and cycling report found 20% of respondents started running within the last six to 11 months.", source: "https://www.garmin.com/en-CA/blog/?p=32891", tags: ["new runners", "beginners", "younger", "running", "growth", "audience"] },

    // community
    { id: "c1", section: "community", fact: "Garmin Connect runs monthly badge challenges that users opt into, such as logging a set running distance in a month.", source: "https://www.garmin.com/en-US/blog/fitness/garmin-connect/", tags: ["challenges", "badges", "community", "app", "participation", "connect"] },
    { id: "c2", section: "community", fact: "Garmin Connect users can create their own challenges and invite friends to compete.", source: "https://www.garmin.com/en-US/blog/fitness/creating-connect-challenges/", tags: ["challenges", "friends", "community", "user created", "connect", "social"] },
    { id: "c3", section: "community", fact: "In September 2026 Garmin and Ahotu launched the Ahotu Marathon badge challenge in Garmin Connect, bringing together leading international event organizers to celebrate the global endurance community.", source: "https://www.endurancesportswire.com/ahotu-marathon-challenge-launched-as-official-garmin-connect-badge-challenge-this-september/", tags: ["marathon", "events", "partnership", "community", "challenges"] },
    { id: "c4", section: "community", fact: "Running clubs and race organizers use Garmin Connect groups to run their own leaderboards and challenges.", source: "https://runsignup.com/Race/Events/IA/DesMoines/MakingTheMiles", tags: ["clubs", "local", "groups", "community", "leaderboard"] },

    // brand
    { id: "b1", section: "brand", fact: "Garmin's brand guidelines say the company does not run standalone brand campaigns; it builds the brand through each marketing project instead.", source: "https://static.garmin.com/en/logo/GarminGuidelines_LGO_527.pdf", tags: ["brand", "positioning", "distinctive"] },
    { id: "b2", section: "brand", fact: "Garmin publishes global running and cycling data reports about how its community trains.", source: "https://www.garmin.com/en-CA/blog/?p=32891", tags: ["data", "insights", "community", "stories"] },

    // marketing
    { id: "m1", section: "marketing", fact: "Garmin's \"We've Got Your Game\" campaign in Canada (April 2025) promoted its golf watches, rangefinders and launch monitors.", source: "https://www.adsoftheworld.com/campaigns/we-ve-got-your-game", tags: ["golf", "campaign", "canada"] },
    { id: "m2", section: "marketing", fact: "Garmin advertised on more than 250 media properties over the past year and launched four new products in that period.", source: "https://advertisers.mediaradar.com/garmin-advertising-profile", tags: ["media", "advertising", "channels"] },

    // goals
    { id: "g1", section: "goals", fact: "On the Q3 2026 call Garmin pointed to strong demand across fitness and adventure wearables and raised its full-year outlook.", source: "https://www.fool.com/earnings/call-transcripts/2026/10/28/garmin-grmn-q3-2026-earnings-call-transcript/", tags: ["goal", "growth", "wearables"] },
  ],

  fallback: {
    factIds: ["a1", "c1", "c2", "t3"],
    headline: "Turn Garmin's newest runners into its loudest community.",
    opportunity:
      "One in five runners in Garmin's report started in the last year, and they already join challenges every month. Let the community design the challenges, celebrate each other's firsts, and become the campaign.",
    concepts: [
      {
        name: "First Finish",
        idea: "Celebrate every new runner's first 5K as a public moment: a Garmin Connect badge, a shareable route card and a shout-out from their local club.",
        howTheyTakePart: "Finish your first 5K with any Garmin, share your route card and tag the person who got you started.",
        whyItFits: "20% of runners in Garmin's report are brand new, and entry watches like the Forerunner 70 and 170 are built for them.",
      },
      {
        name: "Badge Builders",
        idea: "Hand the monthly badge challenge to the community: users pitch a challenge, everyone votes, and the winner goes live worldwide with the creator's name on it.",
        howTheyTakePart: "Pitch a challenge idea in one line in Garmin Connect and vote for next month's badge.",
        whyItFits: "Monthly opt-in badge challenges are already a Garmin ritual; this makes users the authors.",
      },
      {
        name: "Fenix Field Notes",
        idea: "Adventurers log a real trip on the Fenix 9 and submit the story. The best become short films made with the people who lived them.",
        howTheyTakePart: "Share one photo, one stat and one sentence from your toughest day out.",
        whyItFits: "The Fenix 9 is driving outdoor growth, and Garmin builds its brand through projects rather than standalone campaigns.",
      },
    ],
    mockPost: {
      conceptName: "First Finish",
      eyebrow: "Garmin · First Finish",
      headline: "Your first 5K deserves a finish line.",
      caption: "Just started running? Finish your first 5K with Garmin, share your route card and tag the person who got you out the door.",
    },
  },
};

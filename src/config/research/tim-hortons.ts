/**
 * TIM HORTONS — researched November 28, 2026 from public sources.
 * Full brief with contacts and notes: docs/research/tim-hortons.md
 * Review before sending. Facts older than ~12 months are marked by date.
 */
import type { CompanyResearch } from "./types";

export const timHortons: CompanyResearch = {
  slug: "tim-hortons",
  enabled: true,
  company: "Tim Hortons",
  website: "https://www.timhortons.ca",
  // Title only on the page. The current CMO (per 2026 press releases) is named in docs/research/tim-hortons.md.
  recipient: { title: "Chief Marketing Officer" },

  headline: "Canada already has its Tims rituals. Let's invite the next generation to start theirs.",
  intro:
    "We've read your newsroom, coverage of your Q3 earnings call and the trade press, from matcha's afternoon crowd to Team Canada and 40 years of Roll Up To Win. Tell us what you're working on and we'll show you where Envision would start.",
  researchedOn: "Nov 2026",

  noticed: [
    {
      observation: "Cold drinks are bringing in new guests",
      detail:
        "Cold beverage sales in Canada climbed nearly five per cent last quarter, with matcha drawing newer guests who skew younger and visit in the afternoon. That's a whole new set of rituals waiting to be built.",
      sourceUrl:
        "https://www.cp24.com/news/money/2026/10/29/tim-hortons-sales-improve-as-cold-drinks-like-matcha-attract-younger-customers/",
    },
    {
      observation: "Everyday Canadians cast as the heroes",
      detail:
        "GOATRs, the campaign behind the Tims Run Club collection with adidas, celebrates the people who make the Tims run. It's a brand that already treats its guests as the main characters.",
      sourceUrl: "https://news.designrush.com/tim-hortons-adidas-tims-run-club-goatrs-gut-toronto-national-coffee-day",
    },
    {
      observation: "Forty years of rolling the rim",
      detail:
        "Roll Up To Win marked its 40th year in 2026, with rim-rolling cups promised for years to come. Few brands have a tradition this many people take part in every spring.",
      sourceUrl: "https://www.todocanada.ca/tim-hortons-2026-roll-up-to-win-returns-with-30-million-prizes-begins-feb-23/",
    },
  ],

  needOptions: [
    "Winning over younger guests",
    "Growing afternoon and evening visits",
    "Launching new menu items",
    "Getting more from our Team Canada partnership",
    "Keeping our traditions feeling fresh",
    "Turning Tims Rewards members into a community",
  ],

  facts: [
    // ── overview ────────────────────────────────────────────────
    { id: "o1", section: "overview", fact: "The first Tim Hortons restaurant opened in Hamilton, Ontario on May 17, 1964.", source: "https://www.newswire.ca/news-releases/tims-turns-60-today-may-17th-marks-the-60th-anniversary-of-the-first-tim-hortons-restaurant-opening-in-hamilton-ont--893954257.html", tags: ["heritage", "history", "hamilton", "canadian"] },
    { id: "o2", section: "overview", fact: "Tim Hortons is owned by Restaurant Brands International (RBI), alongside Burger King and Popeyes; Axel Schwan is President of Tim Hortons Canada, U.S. and Latin America.", source: "https://www.cnbc.com/2026/10/29/restaurant-brands-international-qsr-q3-2026-earnings.html", tags: ["parent company", "leadership"] },
    { id: "o3", section: "overview", fact: "Tim Hortons renovated almost 300 Canadian restaurants in 2025 and expects to update about 400 more in 2026, plus open dozens of new locations.", source: "https://news.timhortons.ca/en/articles/what-s-brewing-for-2026--five-tim-hortons-priorities-for-serving", tags: ["restaurants", "investment", "renovation"] },

    // ── trigger events (last 12 months) ─────────────────────────
    { id: "t1", section: "trigger", fact: "In Q3 2026, cold beverage sales at Tim Hortons in Canada rose nearly 5%, and RBI's CEO said new guests skew younger, more female, visit more in the afternoon and spend a little more per visit.", source: "https://www.cp24.com/news/money/2026/10/29/tim-hortons-sales-improve-as-cold-drinks-like-matcha-attract-younger-customers/", tags: ["younger", "gen z", "afternoon", "cold", "matcha", "growth", "new guests"] },
    { id: "t2", section: "trigger", fact: "In September 2026 Tim Hortons and adidas launched a nine-piece Tims Run Club footwear and apparel collection for National Coffee Day, with early access for Tims Rewards members on TimShop.ca.", source: "https://retail-insider.com/retail-insider/2026/09/tim-hortons-teams-up-with-adidas-with-a-new-footwear-and-apparel-collection/", tags: ["collab", "launch", "merch", "adidas", "rewards"] },
    { id: "t3", section: "trigger", fact: "In January 2026 Tim Hortons became Team Canada's Official Coffee and Quick Service Restaurant through an eight-year partnership with the Canadian Olympic Committee and a three-year deal with the Canadian Paralympic Committee: its first Olympic and Paralympic partnerships.", source: "https://www.campaigncanada.ca/article/tim-hortons-joins-team-canada-with-its-first-olympic-and-paralympic-partnership/45awjj5zer2c4y9r85qv99wbwf", tags: ["team canada", "olympic", "paralympic", "sport", "partnership"] },
    { id: "m5", section: "marketing", fact: "In September 2026 Tim Hortons renewed Gut as its creative agency of record in English Canada after a competitive review.", source: "https://strategyonline.ca/2026/09/24/tim-hortons-gut-renewal/", tags: ["agency"] },
    { id: "t5", section: "trigger", fact: "Roll Up To Win ran February 23 to March 22, 2026, marking the contest's 40th year, with both physical cup rolls and digital rolls in the Tims app.", source: "https://www.todocanada.ca/tim-hortons-2026-roll-up-to-win-returns-with-30-million-prizes-begins-feb-23/", tags: ["tradition", "contest", "anniversary", "app", "rewards"] },

    // ── audience ────────────────────────────────────────────────
    { id: "a1", section: "audience", fact: "Matcha, launched in July 2026, peaks on weekends, which RBI's CEO described as a very different pattern from traditional morning hot coffee.", source: "https://www.cp24.com/news/money/2026/10/29/tim-hortons-sales-improve-as-cold-drinks-like-matcha-attract-younger-customers/", tags: ["younger", "weekend", "matcha", "cold", "new occasion"] },
    { id: "a2", section: "audience", fact: "Canadians share their Tim Hortons orders and menu hacks on TikTok, and some custom orders have become trends.", source: "https://www.narcity.com/canadian-tiktokers-tim-hortons-menu-hacks-change-your-order/coffee-crisp-drink", tags: ["social", "tiktok", "younger", "hack", "custom", "share"] },
    { id: "a3", section: "audience", fact: "Tim Hortons restaurant owners are a leading employer of youth: about 45% of team members are aged 15 to 24.", source: "https://news.timhortons.ca/en/articles/tim-hortons-is-committed-to-local-hiring-launching-national-camp", tags: ["younger", "employees", "team members", "people", "local"] },
    { id: "a4", section: "audience", fact: "In January 2026 Tim Hortons published Canada's top orders of 2025.", source: "https://retail-insider.com/retail-insider/2026/01/tim-hortons-reveals-canadas-top-orders-of-2025/", tags: ["orders", "data", "favourites", "share"] },

    // ── brand ───────────────────────────────────────────────────
    { id: "b1", section: "brand", fact: "The GOATRs (Greatest Of All Tims Runners) campaign by Gut Toronto uses the language of sports documentaries to celebrate everyday Canadians who make the Tims run, treating it as a national ritual.", source: "https://news.designrush.com/tim-hortons-adidas-tims-run-club-goatrs-gut-toronto-national-coffee-day", tags: ["ritual", "everyday", "people", "humour", "tims run", "human"] },
    { id: "b2", section: "brand", fact: "In September 2025 Tim Hortons revived vintage cup designs in an out-of-home campaign, pairing each cup with a signature look from its decade.", source: "https://www.thedrum.com/news/2025/09/26/ad-the-day-tim-hortons-brings-back-bell-bottoms-and-mullets-retro-ooh", tags: ["retro", "nostalgia", "heritage", "tradition", "packaging"] },
    { id: "b3", section: "brand", fact: "For its 60th anniversary in 2024, Tim Hortons staged The Last Timbit, a musical inspired by people stranded in a Sarnia Tims during a 2010 blizzard, and ran a contest inviting Canadians to share how Tims played a role in their lives.", source: "https://toronto.ctvnews.ca/the-last-timbit-tim-hortons-musical-coming-to-toronto-1.6861322", tags: ["stories", "anniversary", "heritage", "human", "contest", "participation"] },
    { id: "b4", section: "brand", fact: "Tim Hortons said the iconic rim-rolling cups will keep returning for future Roll Up To Win contests after Canadians asked for them.", source: "https://news.timhortons.ca/en/articles/we-heard-you--canada--the-iconic-tim-hortons---tradition-of-roll", tags: ["tradition", "listening", "iconic", "ritual"] },

    // ── product ─────────────────────────────────────────────────
    { id: "p1", section: "product", fact: "Five handcrafted matcha drinks launched nationally in Canada in July 2026.", source: "https://www.cp24.com/news/money/2026/10/29/tim-hortons-sales-improve-as-cold-drinks-like-matcha-attract-younger-customers/", tags: ["launch", "matcha", "cold", "new menu"] },
    { id: "p2", section: "product", fact: "In summer 2026 Tim Hortons ran a Harry Potter-themed menu, with the CMO quoted on the launch.", source: "https://www.gcrmag.com/tim-hortons-announces-new-branded-partnership-campaign/", tags: ["launch", "collab", "entertainment", "fandom", "limited time"] },
    { id: "p3", section: "product", fact: "In November 2026 Tim Hortons launched an Elf-themed holiday menu, including an ELF Hot Chocolate.", source: "https://www.tasteofhome.com/article/tim-hortons-elf-menu/", tags: ["holiday", "launch", "collab", "entertainment", "limited time"] },
    { id: "p4", section: "product", fact: "In January 2026 Tim Hortons kicked off the year with chocolate pistachio beverages and brought back the Oatmeal Raisin Cookie.", source: "https://www.newswire.ca/news-releases/tim-hortons-r-kicks-off-the-new-year-with-a-lineup-of-chocolate-pistachio-beverages-and-the-return-of-the-oatmeal-raisin-cookie-824316843.html", tags: ["launch", "return", "classic", "nostalgia", "fan favourite"] },
    { id: "p5", section: "product", fact: "Tim Hortons plans to bring back more old favourites in the first quarter of 2027.", source: "https://www.cp24.com/news/money/2026/10/29/tim-hortons-sales-improve-as-cold-drinks-like-matcha-attract-younger-customers/", tags: ["return", "fan favourite", "tradition", "nostalgia", "launch"] },

    // ── marketing ───────────────────────────────────────────────
    { id: "m1", section: "marketing", fact: "The Team Canada launch campaign featured a TV spot with Sidney Crosby, Nathan MacKinnon, Brad Marchand, Sarah Nurse and Marie-Philip Poulin, Olympic-themed cups and Timbits boxes, collectible trading cards and viewing parties in Toronto, Montreal, Vancouver and Calgary.", source: "https://www.campaigncanada.ca/article/tim-hortons-joins-team-canada-with-its-first-olympic-and-paralympic-partnership/45awjj5zer2c4y9r85qv99wbwf", tags: ["team canada", "hockey", "athletes", "events", "packaging", "sport"] },
    { id: "m2", section: "marketing", fact: "When Team Canada won its first gold of the 2026 Winter Games, Tims Rewards members got a digital offer for a free 10-pack of Timbits.", source: "https://www.newswire.ca/news-releases/tim-hortons-r-celebrates-team-canada-s-first-gold-medal-with-a-digital-offer-for-a-free-10-pack-of-timbits-with-5-minimum-purchase-802503496.html", tags: ["rewards", "app", "real time", "team canada", "offers", "members"] },
    { id: "m3", section: "marketing", fact: "Tims Rewards members got exclusive early access to the adidas Tims Run Club collection before it opened to all shoppers.", source: "https://retail-insider.com/retail-insider/2026/09/tim-hortons-teams-up-with-adidas-with-a-new-footwear-and-apparel-collection/", tags: ["rewards", "members", "loyalty", "exclusive", "community"] },
    { id: "m4", section: "marketing", fact: "Roll Up To Win 2026 gave guests digital rolls in the Tims app alongside cup rolls, encouraging them to scan Tims Rewards when ordering.", source: "https://www.todocanada.ca/tim-hortons-2026-roll-up-to-win-returns-with-30-million-prizes-begins-feb-23/", tags: ["app", "rewards", "digital", "loyalty"] },

    // ── community ───────────────────────────────────────────────
    { id: "c1", section: "community", fact: "The 2026 Smile Cookie campaign raised a record $23.3 million for nearly 700 local charities and community groups chosen by Tim Hortons restaurant owners.", source: "https://retail-insider.com/retail-insider/2026/05/tim-hortons-smile-cookie-campaign-raises-record-23-3-million-for-local-charities/", tags: ["charity", "local", "owners", "community", "record", "human"] },
    { id: "c2", section: "community", fact: "Tims charitable campaigns raised over $50 million in 2025, setting records for Smile Cookie, the Special Olympics Donut and Holiday Smile Cookie.", source: "https://news.timhortons.ca/en/articles/what-s-brewing-for-2026--five-tim-hortons-priorities-for-serving", tags: ["charity", "community", "record"] },
    { id: "c3", section: "community", fact: "The Tim Hortons Foundation is bringing its summer camp model into schools and expects to serve a record 26,000 youth through camp and school programs in 2026.", source: "https://news.timhortons.ca/en/articles/what-s-brewing-for-2026--five-tim-hortons-priorities-for-serving", tags: ["youth", "foundation", "camps", "schools", "community", "younger"] },
    { id: "c4", section: "community", fact: "Tim Hortons is raising its scholarship investment to $500,000 for post-secondary education for team members and their children or grandchildren.", source: "https://news.timhortons.ca/en/articles/what-s-brewing-for-2026--five-tim-hortons-priorities-for-serving", tags: ["employees", "team members", "education", "people", "human"] },

    // ── partnerships ────────────────────────────────────────────
    { id: "pt1", section: "partnerships", fact: "Through the Paralympic partnership, Tim Hortons plans to share Canadian Paralympic athletes' stories through digital channels, social media and community activations.", source: "https://retail-insider.com/retail-insider/2026/03/tim-hortons-partners-with-canadian-paralympic-team/", tags: ["paralympic", "stories", "social", "athletes", "team canada", "community"] },
    { id: "pt2", section: "partnerships", fact: "Tim Hortons and adidas have collaborated before: a 2022 Tims Run Club capsule and a 2024 Tims-inspired Samba sneaker contest.", source: "https://retail-insider.com/retail-insider/2026/09/tim-hortons-teams-up-with-adidas-with-a-new-footwear-and-apparel-collection/", tags: ["adidas", "collab", "merch", "contest"] },

    // ── goals (stated publicly) ─────────────────────────────────
    { id: "g1", section: "goals", fact: "RBI management said it wants Tim Hortons Canada same-store sales to grow faster than the current ~2%, focusing on the afternoon and evening dayparts and on cold beverages.", source: "https://www.gurufocus.com/news/9153553/restaurant-brands-international-lp-rstrf-q3-2026-earnings-call-highlights-burger-king-us-momentum-tim-hortons-recovery-and-popeyes-headwinds", tags: ["afternoon", "evening", "daypart", "cold", "growth", "goal"] },
    { id: "g2", section: "goals", fact: "Tim Hortons' stated 2026 priorities include food and beverage innovation, restaurant investment, charitable impact, youth programs and team member scholarships.", source: "https://news.timhortons.ca/en/articles/what-s-brewing-for-2026--five-tim-hortons-priorities-for-serving", tags: ["priorities", "innovation", "goal"] },
  ],

  fallback: {
    factIds: ["t1", "a2", "b1", "c1"],
    headline: "Give the afternoon crowd a Tims ritual of their own.",
    opportunity:
      "Morning coffee is already a national habit. The new cold-drink, afternoon crowd is still writing their Tims story. Hand them the pen, and let their orders, their people and their causes become the campaign.",
    concepts: [
      {
        name: "Name Your Order",
        idea: "Canadians build and name their own cold-drink creation. The community's favourites go on the menu as limited-time Fan Orders, credited to the person who made them.",
        howTheyTakePart: "Build your go-to iced drink, give it a name and share it. Vote for the next Fan Order.",
        whyItFits: "Younger guests are coming in for cold drinks, and Canadians already trade Tims orders and hacks online.",
      },
      {
        name: "Nominate a GOATR",
        idea: "Extend GOATRs from a film into a nationwide nomination: people put forward the everyday Tims runner in their life, and the best stories star in the next spots.",
        howTheyTakePart: "Nominate the coworker, coach or friend who always does the Tims run, in one sentence and one photo.",
        whyItFits: "It builds on a campaign that already celebrates everyday Canadians as the heroes of the Tims run.",
      },
      {
        name: "Smile Cookie Picks",
        idea: "Guests help choose which local cause each restaurant's next Smile Cookie week supports, from a shortlist chosen by the owner.",
        howTheyTakePart: "Scan in the app, pick the local group you want to back, and see the neighbourhood total grow.",
        whyItFits: "Smile Cookie just set a record. Giving guests a vote makes a beloved tradition feel like theirs.",
      },
    ],
    mockPost: {
      conceptName: "Name Your Order",
      eyebrow: "Tims · Name Your Order",
      headline: "Your order deserves a name.",
      caption:
        "Build your go-to iced drink, give it a name and share it. The most-loved fan creations land on the menu, with your name on them.",
    },
  },
};

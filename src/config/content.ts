/**
 * ─────────────────────────────────────────────────────────────
 *  ALL USER-FACING COPY LIVES HERE.
 *  Edit the text between the quotes. Don't remove the quotes,
 *  commas or curly braces. Save the file and the page updates.
 * ─────────────────────────────────────────────────────────────
 */

export const content = {
  // [TOOL NAME] — replace with your team's final tool name.
  toolName: "Participation Playbook",
  agencyName: "Envision",

  // ── Generator page (/) ──────────────────────────────────────
  generator: {
    eyebrow: "Envision · Participation Playbooks",
    headline: "See how your brand could get people involved.",
    subhead:
      "Drop in a company website. We read what's public and draft a short playbook of participation ideas, made for that brand.",
    inputLabel: "Company website",
    inputPlaceholder: "northpeakoutfitters.com",
    button: "Generate playbook",
    buttonBusy: "Generating…",
    loadingSteps: [
      "Reading public site…",
      "Finding signals…",
      "Spotting the moment…",
      "Drafting concepts…",
      "Laying out the playbook…",
    ],
    finePrint: "Uses public information only. No logins, no social platforms, no internal data.",
    demoBadge: "Demo mode",
    sampleLink: "Or open the sample playbook",
    // Errors (friendly, never technical)
    errorInvalidUrl: "That doesn't look like a website address. Try something like brandname.com.",
    errorSocial:
      "We only read a company's own website, not social platforms. Try the brand's main site instead.",
    errorThin:
      "We couldn't find enough public text on that site to write something useful. Some sites load everything with JavaScript. Try another page or brand.",
    errorGeneric: "Something went sideways on our end. Give it another go.",
    errorSampleCta: "View a sample playbook instead",
  },

  // ── Kiosk (/kiosk) ──────────────────────────────────────────
  kiosk: {
    eyebrow: "Envision Pop-Up",
    headline: "Type your brand. Get your playbook.",
    subhead: "Three participation ideas, written for your brand in seconds.",
    button: "Make my playbook",
    resetLabel: "Start over",
    resetCountdown: "Back to start in",
    /** Seconds a result stays on screen before the kiosk resets. */
    resetAfterSeconds: 90,
  },

  // ── Playbook page (/p/[id]) ─────────────────────────────────
  playbook: {
    preparedFor: "A participation playbook for",
    preparedBy: "Prepared by Envision",
    sections: {
      noticed: { number: "01", title: "What we noticed" },
      opportunity: { number: "02", title: "The opportunity" },
      concepts: { number: "03", title: "Three starting ideas" },
      firstLook: { number: "04", title: "A first look" },
      nextStep: { number: "05", title: "Next step" },
    },
    sourceLabel: "Source",
    conceptLabels: {
      idea: "The idea",
      howTheyTakePart: "How people take part",
      whyItFits: "Why it fits",
    },
    firstLookCaption: "A rough first frame for",
    firstLookNote: "Mock-up for illustration. Built in minutes, not a final creative.",
    nextStep: {
      headline: "Like where one of these is going?",
      body: "Let's build it together. Our team will run a free two-week sprint with yours: we'll pick one idea, shape it, and test it with real people before you commit a dollar of media.",
      bullets: ["Two weeks, no cost", "One concept, sharpened and tested", "Your team in the room the whole time"],
      bookButton: "Book your sprint",
      forwardButton: "Forward to your team",
      forwardCopied: "Link copied",
    },
    footer: "Built only from public information; we haven't seen your internal data.",
    fallbackBanner:
      "We couldn't finish this one live, so here's a sample playbook to show how it works.",
  },

  // ── Personalized research page (/for/[company]) ─────────────
  forPage: {
    preparedFor: "Prepared for",
    preparedBy: "Prepared by Envision",
    sections: {
      ask: { number: "01", title: "What are you after?" },
      concepts: { number: "02", title: "Three starting ideas" },
      firstLook: { number: "03", title: "A first look" },
      nextStep: { number: "04", title: "Next step" },
    },
    /** Top of the page. {company} is replaced with the company name. */
    heroTitle: "We've done our research on {company}.",
    /** Used when a company file has no intro of its own. */
    defaultIntro:
      "We've read your newsroom, earnings calls and trade press, so there's nothing to brief us on. Tell us what you're working on and we'll show you where Envision would start.",
    proofFacts: "facts gathered",
    proofSources: "public sources",
    proofDate: "Researched",
    coversLabel: "Covers",
    /** Friendly names for research sections, shown as "Covers" chips. */
    sectionLabels: {
      trigger: "Recent moves",
      product: "Menu & launches",
      audience: "Audience",
      brand: "Brand & rituals",
      marketing: "Campaigns",
      community: "Community",
      partnerships: "Partnerships",
      goals: "Stated goals",
      overview: "Company",
    } as Record<string, string>,
    askIntro: "Pick what fits, or tell us in a sentence. We'll answer with three ideas built on what we already know about you.",
    needLabel: "Pick any that fit",
    /** Default quick picks. A company file can override these with needOptions. */
    needOptions: [
      "Standing out in a crowded category",
      "Launching something new",
      "Reaching a new or younger audience",
      "Turning customers into a community",
      "Getting more out of social",
      "Making the brand feel more human",
    ],
    messageLabel: "In your own words (optional)",
    messagePlaceholder: "e.g. We're launching in the US next spring and nobody there knows us yet.",
    submit: "Show me what Envision would do",
    submitBusy: "Thinking…",
    errorEmpty: "Pick at least one option or tell us a little about what you're after.",
    errorGeneric: "That didn't go through. Please try again.",
    loadingSteps: [
      "Reading your answer…",
      "Matching it to our research…",
      "Finding the participation angle…",
      "Drafting ideas…",
      "Laying out your page…",
    ],
    youSaid: "You told us",
    /** Collapsed sources line under the ideas. {cited} and {total} are replaced. */
    groundedSummary: "Built on {cited} of {total} facts from our research",
    groundedShow: "Show sources",
    groundedHide: "Hide sources",
    howItWorksLink: "How this page was made",
    tryAgain: "Ask about something else",
    resultIntro: "Here's where we'd start.",
    nextStep: {
      headline: "Want to build this together?",
      body: "Our team will run a free two-week sprint with yours: we'll take one of these ideas, shape it around your goals, and test it with real people before you commit a dollar of media.",
      bullets: ["Two weeks, no cost", "One idea, sharpened and tested", "Your team in the room the whole time"],
      bookButton: "Work with Envision",
    },
    footer: "Built only from public information and what you shared here; we haven't seen your internal data.",
  },

  // ── Home (/) : index of prepared pages ─────────────────────
  home: {
    eyebrow: "Envision · Signals",
    headline: "Every brand gets a page built for them.",
    subhead:
      "We research each company's public story, send its marketing lead a personal link, and let them tell us what they need. Envision answers with ideas in seconds.",
    listTitle: "Prepared pages",
    openLabel: "Open page",
    adminLink: "View pipeline",
    studioLink: "Try the website generator",
    howLink: "How it works",
  },

  // ── How it works (/how-it-works) ────────────────────────────
  howItWorks: {
    eyebrow: "Under the hood",
    headline: "Research once. Personalize every answer.",
    subhead:
      "Each page runs on a small retrieval-augmented generation (RAG) pipeline: the AI only writes from facts we researched and stored, and it shows its sources.",
    steps: [
      {
        title: "Research",
        body: "AI-assisted research (Claude with web search), guided by our research template, sweeps public sources: newsrooms, earnings calls and trade press. Our team reviews every fact.",
        detail: "Public sources only · every fact cited",
      },
      {
        title: "Knowledge base",
        body: "Each fact is stored in the backend as its own record: a section (trigger event, audience, brand, product…), the sentence, the source URL and search tags.",
        detail: "Structured, tagged, versioned in code",
      },
      {
        title: "Retrieve",
        body: "When a marketer tells us what they're after, the backend ranks every fact against their answer with BM25 (the ranking function behind classic search engines) plus query expansion, and keeps the best matches and recent trigger events.",
        detail: "Top 8 facts + always-on context",
      },
      {
        title: "Generate",
        body: "Claude writes an Envision-style answer using only the retrieved facts. It returns structured JSON that is validated against a schema and cites the ids of the facts it used.",
        detail: "Schema-validated · retry on bad output",
      },
      {
        title: "Guardrails",
        body: "Citations the model wasn't given are dropped. No invented numbers, no criticism, no internal data. If the AI is slow or fails, a pre-written answer appears instead, so the page never breaks.",
        detail: "Grounded · fail-safe",
      },
      {
        title: "Pipeline",
        body: "Every open, answer and sprint request is logged, so Envision sees exactly what each marketer said they need and who's ready to talk.",
        detail: "Cold → Warm → Hot",
      },
    ],
    statsTitle: "Knowledge base right now",
    stackTitle: "Built with",
    stack: ["Next.js + TypeScript", "Claude Sonnet 5.5", "BM25 retrieval", "Zod schema validation", "Server-side only API calls"],
    tryLink: "See it on a live page",
  },

  // ── Sprint form (modal) ─────────────────────────────────────
  sprintForm: {
    title: "Book your free sprint",
    intro: "Tell us who you are and which idea caught your eye. We'll be in touch within one business day.",
    nameLabel: "Name",
    roleLabel: "Role",
    rolePlaceholder: "e.g. VP Marketing",
    emailLabel: "Work email",
    conceptLabel: "Which idea interests you most?",
    conceptOther: "Not sure yet, let's talk",
    submit: "Request my sprint",
    submitting: "Sending…",
    cancel: "Cancel",
    errorRequired: "Please fill in your name, role and work email.",
    errorEmail: "Please use a valid work email.",
    errorGeneric: "That didn't go through. Please try again.",
    confirmTitle: "You're on the list.",
    confirmBody:
      "Thanks. Someone from Envision's team will reach out within one business day to set up your two-week sprint.",
    confirmClose: "Back to the playbook",
  },

  // ── Nominate a brand (bottom of playbook page) ──────────────
  nominate: {
    title: "Know a brand that should get one of these?",
    body: "Nominate them and we'll send a playbook their way.",
    brandLabel: "Brand name",
    websiteLabel: "Website",
    submit: "Nominate",
    thanks: "Thanks, nomination received.",
    error: "Please add a brand name and website.",
  },

  // ── Admin (/admin) ──────────────────────────────────────────
  admin: {
    title: "Playbook pipeline",
    subtitle: "Every playbook sent, who opened it, and who's ready to talk.",
    columns: {
      company: "Company",
      created: "Created",
      opened: "Opened",
      views: "Views",
      sprint: "Sprint requested",
      score: "Lead score",
    },
    scoreHelp: "Cold: sent, not opened · Warm: opened · Hot: sprint requested",
    seedNote: "Rows marked “sample” are seeded demo data.",
    nominationsTitle: "Nominated brands",
  },
};

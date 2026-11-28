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
      "We couldn't finish reading that site in time, so here's a sample playbook to show how it works.",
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

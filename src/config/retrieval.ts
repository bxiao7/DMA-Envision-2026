/**
 * ─────────────────────────────────────────────────────────────
 *  RETRIEVAL SETTINGS (the "R" in RAG)
 *  When a marketer answers "What are you after?", the backend ranks every
 *  research fact against their answer and sends only the best ones to the AI.
 * ─────────────────────────────────────────────────────────────
 */

/** How many facts are retrieved for each answer (best matches). */
export const TOP_K = 8;

/** Facts from these sections are always included for context (up to this many each). */
export const ALWAYS_INCLUDE: { section: string; max: number }[] = [
  { section: "trigger", max: 2 },
  { section: "goals", max: 1 },
];

/**
 * Query expansion: when a visitor picks a quick option (or types these words),
 * we also search for related terms. Keys are matched case-insensitively.
 */
export const QUERY_EXPANSION: Record<string, string[]> = {
  "crowded category": ["distinctive", "icon", "ritual", "heritage", "tradition", "positioning", "brand", "unique", "differentiate"],
  "standing out": ["distinctive", "icon", "ritual", "heritage", "brand", "positioning", "differentiate"],
  "launching": ["launch", "new", "product", "menu", "innovation", "collab", "collection", "market", "expansion"],
  "new": ["launch", "innovation", "product", "menu"],
  "younger": ["young", "youth", "gen z", "student", "afternoon", "cold", "social", "tiktok", "trend", "matcha"],
  "audience": ["guest", "customer", "demographic", "audience"],
  "community": ["community", "charity", "local", "fundraising", "loyalty", "rewards", "members", "camp", "foundation"],
  "social": ["social", "tiktok", "instagram", "video", "content", "influencer", "creator", "share", "hack"],
  "human": ["people", "story", "stories", "employees", "team", "owners", "franchise", "local", "everyday", "community"],
  "tradition": ["tradition", "heritage", "iconic", "classic", "nostalgia", "retro", "anniversary", "ritual"],
  "afternoon": ["afternoon", "evening", "daypart", "cold", "snack", "food", "matcha"],
  "evening": ["afternoon", "evening", "daypart", "dinner", "food"],
  "rewards": ["rewards", "loyalty", "app", "members", "digital", "offers"],
  "sport": ["olympic", "paralympic", "team canada", "hockey", "athletes", "sport"],
  "team canada": ["olympic", "paralympic", "team canada", "athletes", "gold", "sport"],
};

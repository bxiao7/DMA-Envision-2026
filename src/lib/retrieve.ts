import "server-only";
import type { CompanyResearch, ResearchFact } from "@/config/research";
import { ALWAYS_INCLUDE, QUERY_EXPANSION, TOP_K } from "@/config/retrieval";

/**
 * Retrieval step of our RAG pipeline.
 * Ranks a company's research facts against a visitor's answer with BM25
 * (a standard search-engine ranking function) plus query expansion,
 * then adds a few always-on context facts (recent trigger events, stated goals).
 */

const STOPWORDS = new Set(
  "a an and are as at be but by for from has have i in into is it its of on or our so that the their them they this to us was we were what with you your more most than then just about how get".split(" "),
);

function stem(w: string) {
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map(stem);
}

function expandQuery(raw: string): string {
  const lower = raw.toLowerCase();
  const extra: string[] = [];
  for (const [key, terms] of Object.entries(QUERY_EXPANSION)) {
    if (lower.includes(key)) extra.push(...terms);
  }
  return `${raw} ${extra.join(" ")}`;
}

function docText(f: ResearchFact) {
  return `${f.fact} ${(f.tags ?? []).join(" ")} ${f.section}`;
}

export interface RetrievalResult {
  facts: (ResearchFact & { score: number; pinned: boolean })[];
  totalFacts: number;
  queryTerms: string[];
}

export function retrieveFacts(company: CompanyResearch, needs: string[], message: string): RetrievalResult {
  const facts = company.facts ?? [];
  const query = expandQuery([...needs, message].join(" "));
  const qTerms = Array.from(new Set(tokenize(query)));

  // BM25
  const docs = facts.map((f) => tokenize(docText(f)));
  const N = docs.length || 1;
  const avgdl = docs.reduce((n, d) => n + d.length, 0) / N || 1;
  const df = new Map<string, number>();
  for (const d of docs) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);
  const k1 = 1.2;
  const b = 0.75;

  const scored = facts.map((f, i) => {
    const d = docs[i];
    const tf = new Map<string, number>();
    for (const t of d) tf.set(t, (tf.get(t) ?? 0) + 1);
    let score = 0;
    for (const q of qTerms) {
      const freq = tf.get(q);
      if (!freq) continue;
      const n = df.get(q) ?? 0;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      score += idf * ((freq * (k1 + 1)) / (freq + k1 * (1 - b + (b * d.length) / avgdl)));
    }
    return { ...f, score, pinned: false };
  });

  const ranked = [...scored].sort((a, b2) => b2.score - a.score);
  const picked = ranked.filter((f) => f.score > 0).slice(0, TOP_K);

  // Always-on context facts
  for (const rule of ALWAYS_INCLUDE) {
    const have = picked.filter((f) => f.section === rule.section).length;
    const extra = ranked.filter((f) => f.section === rule.section && !picked.includes(f)).slice(0, Math.max(0, rule.max - have));
    picked.push(...extra.map((f) => ({ ...f, pinned: true })));
  }

  // If the answer matched nothing (e.g. empty), fall back to the first facts
  if (picked.length < 4) {
    for (const f of scored) {
      if (picked.length >= TOP_K) break;
      if (!picked.some((p) => p.id === f.id)) picked.push({ ...f, pinned: true });
    }
  }

  return { facts: picked, totalFacts: facts.length, queryTerms: qTerms };
}

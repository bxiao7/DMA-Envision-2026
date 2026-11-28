import { NextResponse } from "next/server";
import { companies, type CompanyResearch, type ResearchFact } from "@/config/research";
import { DEMO_DELAY_MS, DEMO_MODE, LIVE_TIMEOUT_MS } from "@/lib/config";
import { generateSuggestion } from "@/lib/generate";
import { chunkPages, retrieveFromFacts } from "@/lib/retrieve";
import { ScrapeError, normaliseUrl, scrapeCompanyWithMeta } from "@/lib/scrape";
import { saveResponse } from "@/lib/store";
import type { Suggestion } from "@/lib/types";

/**
 * The Envision Engine (LinkedIn ad landing page).
 * No prior research: read the visitor's public website live, chunk it into
 * citable facts, retrieve the chunks that match what they're after, and
 * have Claude write an Envision-style answer from those chunks only.
 * If we HAVE researched the company already, use that deeper research instead.
 */

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const bare = (h: string) => h.toLowerCase().replace(/^www\./, "");
const publicFacts = (facts: ResearchFact[]) => facts.map(({ id, section, fact, source }) => ({ id, section, fact, source }));

function researchedMatch(host: string): CompanyResearch | undefined {
  return companies.find((c) => {
    if (!c.enabled) return false;
    try {
      return bare(new URL(c.website).hostname) === bare(host);
    } catch {
      return false;
    }
  });
}

export async function POST(req: Request) {
  let url = "";
  let needs: string[] = [];
  let message = "";
  let channel = "";
  let campaign = "";
  try {
    const b = await req.json();
    url = s(b.url, 300);
    needs = Array.isArray(b.needs) ? b.needs.filter((n: unknown) => typeof n === "string").map((n: string) => n.slice(0, 120)).slice(0, 8) : [];
    message = s(b.message, 1500);
    channel = s(b.utm_source, 40);
    campaign = s(b.utm_campaign, 80);
  } catch {
    /* empty body */
  }

  let host = "";
  try {
    host = normaliseUrl(url).hostname;
  } catch (err) {
    return NextResponse.json({ error: err instanceof ScrapeError ? err.code : "invalid_url" }, { status: 400 });
  }

  const save = (args: {
    source: "ai" | "fallback" | "demo";
    companyName: string;
    website: string;
    suggestion: Suggestion;
    facts: ReturnType<typeof publicFacts>;
    retrieved: string[];
  }) => {
    const rec = saveResponse({
      slug: `engine:${bare(host)}`,
      needs,
      message,
      source: args.source,
      suggestion: args.suggestion,
      retrieved: args.retrieved,
      website: args.website,
      companyName: args.companyName,
      channel: channel || undefined,
      campaign: campaign || undefined,
      facts: args.facts,
    });
    return NextResponse.json({
      id: rec.id,
      source: rec.source,
      suggestion: rec.suggestion,
      retrievedIds: args.retrieved,
      facts: args.facts,
      companyName: args.companyName,
    });
  };

  const defaultSample = companies.find((c) => c.enabled) as CompanyResearch;
  const sample = (source: "demo" | "fallback", research: CompanyResearch = defaultSample) =>
    save({
      source,
      companyName: research.company,
      website: research.website,
      suggestion: research.fallback,
      facts: publicFacts(research.facts),
      retrieved: research.fallback.factIds ?? [],
    });

  const known = researchedMatch(host);

  if (DEMO_MODE) {
    await sleep(DEMO_DELAY_MS);
    return sample("demo", known ?? defaultSample);
  }

  const ctrl = new AbortController();
  const live = (async () => {
    // Already researched? Use the deeper, reviewed research.
    if (known) {
      const r = retrieveFromFacts(known.facts, needs, message);
      const suggestion = await generateSuggestion(known, r.facts, needs, message, ctrl.signal);
      return { companyName: known.company, website: known.website, suggestion, facts: known.facts, retrieved: r.facts.map((f) => f.id) };
    }
    // Otherwise read their public website live.
    const { pages, companyName } = await scrapeCompanyWithMeta(url);
    const chunks = chunkPages(pages);
    const r = retrieveFromFacts(chunks, needs, message, { topK: 10, alwaysInclude: [] });
    const suggestion = await generateSuggestion(
      { company: companyName, website: pages[0].url },
      r.facts,
      needs,
      message,
      ctrl.signal,
      "FACTS (excerpts from the company's own public website, retrieved for this answer)",
    );
    return { companyName, website: pages[0].url, suggestion, facts: r.facts, retrieved: r.facts.map((f) => f.id) };
  })();
  const timeout = sleep(LIVE_TIMEOUT_MS).then(() => {
    ctrl.abort();
    throw new Error("timeout");
  });

  try {
    const out = await Promise.race([live, timeout]);
    return save({ source: "ai", ...out, facts: publicFacts(out.facts) });
  } catch (err) {
    live.catch(() => {});
    if (err instanceof ScrapeError) {
      return NextResponse.json({ error: err.code }, { status: 422 });
    }
    console.error("[engine] live run failed, showing sample:", err instanceof Error ? err.message : err);
    try {
      return sample("fallback");
    } catch {
      return NextResponse.json({ error: "generic" }, { status: 500 });
    }
  }
}

import { NextResponse } from "next/server";
import { getCompany } from "@/config/research";
import { DEMO_DELAY_MS, DEMO_MODE, LIVE_TIMEOUT_MS } from "@/lib/config";
import { generateSuggestion } from "@/lib/generate";
import { retrieveFacts } from "@/lib/retrieve";
import { saveResponse } from "@/lib/store";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST(req: Request) {
  let slug = "";
  let needs: string[] = [];
  let message = "";
  try {
    const b = await req.json();
    slug = typeof b.slug === "string" ? b.slug : "";
    needs = Array.isArray(b.needs) ? b.needs.filter((n: unknown) => typeof n === "string").map((n: string) => n.slice(0, 120)).slice(0, 8) : [];
    message = typeof b.message === "string" ? b.message.slice(0, 1500) : "";
  } catch {
    /* empty body */
  }

  const company = getCompany(slug);
  if (!company) return NextResponse.json({ error: "not_found" }, { status: 404 });

  // 1. Retrieve: rank the research facts against the visitor's answer.
  const retrieval = retrieveFacts(company, needs, message);
  const retrievedIds = retrieval.facts.map((f) => f.id);
  const meta = { retrieved: retrievedIds.length, totalFacts: retrieval.totalFacts };

  const respond = (source: "ai" | "fallback" | "demo", suggestion: typeof company.fallback) => {
    const rec = saveResponse({ slug, needs, message, source, suggestion, retrieved: retrievedIds });
    return NextResponse.json({ id: rec.id, source, suggestion: rec.suggestion, retrievedIds, ...meta });
  };

  if (DEMO_MODE) {
    await sleep(DEMO_DELAY_MS);
    return respond("demo", company.fallback);
  }

  // 2. Generate: the AI writes the answer from the retrieved facts only.
  const ctrl = new AbortController();
  const live = generateSuggestion(company, retrieval.facts, needs, message, ctrl.signal);
  const timeout = sleep(LIVE_TIMEOUT_MS).then(() => {
    ctrl.abort();
    throw new Error("timeout");
  });

  try {
    const suggestion = await Promise.race([live, timeout]);
    return respond("ai", suggestion);
  } catch (err) {
    live.catch(() => {});
    console.error("[suggest] live run failed, using pre-written suggestion:", err instanceof Error ? err.message : err);
    try {
      return respond("fallback", company.fallback);
    } catch {
      return NextResponse.json({ error: "generic" }, { status: 500 });
    }
  }
}

import { NextResponse } from "next/server";
import { DEMO_DELAY_MS, DEMO_MODE, LIVE_TIMEOUT_MS } from "@/lib/config";
import { demoPlaybooks, fallbackPlaybook, pickDemoPlaybook } from "@/config/demo";
import { ScrapeError, normaliseUrl, scrapeCompany } from "@/lib/scrape";
import { generatePlaybook } from "@/lib/generate";
import { savePlaybook } from "@/lib/store";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function saveDemo(input: string, source: "demo" | "fallback") {
  const demo = source === "demo" ? pickDemoPlaybook(input) : fallbackPlaybook;
  return savePlaybook({ url: demo.url, source, note: demo.note, data: demo.data });
}

export async function POST(req: Request) {
  let input = "";
  try {
    const body = await req.json();
    input = typeof body?.url === "string" ? body.url.slice(0, 500) : "";
  } catch {
    /* empty body */
  }

  // Explicit sample request (e.g. "View a sample playbook" button)
  if (input === "__sample__") {
    const rec = saveDemo("", "demo");
    return NextResponse.json({ id: rec.id, source: rec.source });
  }

  // ── DEMO MODE: no network at all ───────────────────────────
  if (DEMO_MODE) {
    await sleep(DEMO_DELAY_MS);
    const rec = saveDemo(input, "demo");
    return NextResponse.json({ id: rec.id, source: rec.source });
  }

  // Pre-written brands (e.g. the fictional Northpeak) are served directly, even in live mode
  const lower = input.toLowerCase();
  if (demoPlaybooks.some((p) => p.enabled && p.matchDomains.some((d) => d && lower.includes(d.toLowerCase())))) {
    await sleep(DEMO_DELAY_MS);
    const rec = saveDemo(input, "demo");
    return NextResponse.json({ id: rec.id, source: rec.source });
  }

  // Validate input up front so typos get a friendly message, not a fallback
  try {
    normaliseUrl(input);
  } catch (err) {
    const code = err instanceof ScrapeError ? err.code : "invalid_url";
    return NextResponse.json({ error: code }, { status: 400 });
  }

  // ── LIVE: scrape + generate, raced against a hard timeout ──
  const ctrl = new AbortController();
  const live = (async () => {
    const pages = await scrapeCompany(input);
    const data = await generatePlaybook(pages, ctrl.signal);
    return { pages, data };
  })();
  const timeout = sleep(LIVE_TIMEOUT_MS).then(() => {
    ctrl.abort();
    throw new Error("timeout");
  });

  try {
    const { pages, data } = await Promise.race([live, timeout]);
    const rec = savePlaybook({ url: pages[0].url, source: "ai", data });
    return NextResponse.json({ id: rec.id, source: rec.source });
  } catch (err) {
    live.catch(() => {}); // swallow late rejections
    if (err instanceof ScrapeError && (err.code === "thin" || err.code === "social" || err.code === "invalid_url")) {
      return NextResponse.json({ error: err.code }, { status: 422 });
    }
    console.error("[generate] live run failed, using fallback:", err instanceof Error ? err.message : err);
    try {
      const rec = saveDemo(input, "fallback");
      return NextResponse.json({ id: rec.id, source: rec.source });
    } catch {
      return NextResponse.json({ error: "generic" }, { status: 500 });
    }
  }
}

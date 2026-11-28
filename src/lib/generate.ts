import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { ANTHROPIC_MODEL } from "./config";
import { PlaybookDataSchema, type PlaybookData } from "./types";
import { RETRY_MESSAGE, SYSTEM_PROMPT, buildUserMessage } from "@/config/prompt";
import type { ScrapedPage } from "./scrape";

function parsePlaybook(raw: string, allowedUrls: string[]): PlaybookData | null {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  let json: unknown;
  try {
    json = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
  const result = PlaybookDataSchema.safeParse(json);
  if (!result.success) return null;
  const data = result.data;
  // Grounding guard: every source link must be one of the pages we actually read.
  const fallbackUrl = allowedUrls[0];
  data.noticed = data.noticed.map((n) => ({
    ...n,
    sourceUrl: allowedUrls.includes(n.sourceUrl)
      ? n.sourceUrl
      : allowedUrls.find((u) => u.replace(/\/$/, "") === n.sourceUrl.replace(/\/$/, "")) ?? fallbackUrl,
  }));
  return data;
}

function textOf(msg: Anthropic.Message): string {
  return msg.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
}

/** Ask Claude for a playbook. Retries once if the JSON is malformed. Throws on failure. */
export async function generatePlaybook(pages: ScrapedPage[], signal?: AbortSignal): Promise<PlaybookData> {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is not set");
  const client = new Anthropic({ maxRetries: 0, timeout: 24000 });
  const allowedUrls = pages.map((p) => p.url);
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: buildUserMessage(pages) }];

  for (let attempt = 0; attempt < 2; attempt++) {
    const msg = await client.messages.create(
      {
        model: ANTHROPIC_MODEL,
        max_tokens: 4000,
        system: SYSTEM_PROMPT,
        messages,
        output_config: { effort: "low" },
      },
      { signal },
    );
    if (msg.stop_reason === "refusal") throw new Error("model refused");
    const raw = textOf(msg);
    const parsed = parsePlaybook(raw, allowedUrls);
    if (parsed) return parsed;
    console.warn(`[generate] malformed JSON on attempt ${attempt + 1}`);
    messages.push({ role: "assistant", content: raw || "{}" }, { role: "user", content: RETRY_MESSAGE });
  }
  throw new Error("model returned malformed JSON twice");
}

import "server-only";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { AI_PROVIDER, ANTHROPIC_MODEL, CLI_MODEL } from "./config";
import { PlaybookDataSchema, SuggestionSchema, type PlaybookData, type Suggestion } from "./types";
import {
  RETRY_MESSAGE,
  SUGGESTION_SYSTEM_PROMPT,
  SYSTEM_PROMPT,
  buildSuggestionMessage,
  buildUserMessage,
} from "@/config/prompt";
import type { ScrapedPage } from "./scrape";
import type { CompanyResearch, ResearchFact } from "@/config/research";

/** Which backend generates text: the Anthropic API (key) or the local Claude Code CLI (your login). */
export function activeProvider(): "api" | "claude-cli" {
  if (AI_PROVIDER === "api") return "api";
  if (AI_PROVIDER === "claude-cli") return "claude-cli";
  return process.env.ANTHROPIC_API_KEY ? "api" : "claude-cli";
}

function extractJson(raw: string): unknown {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
}

// ── Generated playbook from a scraped website (/ and /kiosk) ────────────────

function parsePlaybook(raw: string, allowedUrls: string[]): PlaybookData | null {
  const result = PlaybookDataSchema.safeParse(extractJson(raw));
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

export async function generatePlaybook(pages: ScrapedPage[], signal?: AbortSignal): Promise<PlaybookData> {
  const allowedUrls = pages.map((p) => p.url);
  return generateStructured(SYSTEM_PROMPT, buildUserMessage(pages), (raw) => parsePlaybook(raw, allowedUrls), signal);
}

// ── Personalized suggestion from research + the visitor's need (/for/[slug]) ─

export async function generateSuggestion(
  research: Pick<CompanyResearch, "company" | "website">,
  facts: ResearchFact[],
  needs: string[],
  message: string,
  signal?: AbortSignal,
  factsLabel?: string,
): Promise<Suggestion> {
  const user = buildSuggestionMessage({
    company: research.company,
    website: research.website,
    facts,
    needs,
    message,
    factsLabel,
  });
  const allowed = new Set(facts.map((f) => f.id));
  return generateStructured(
    SUGGESTION_SYSTEM_PROMPT,
    user,
    (raw) => {
      const r = SuggestionSchema.safeParse(extractJson(raw));
      if (!r.success) return null;
      // Citation guard: only keep fact ids that were actually retrieved.
      return { ...r.data, factIds: r.data.factIds.filter((id) => allowed.has(id)) };
    },
    signal,
  );
}

// ── Shared: call the model, parse, retry once ───────────────────────────────

async function generateStructured<T>(
  system: string,
  user: string,
  parse: (raw: string) => T | null,
  signal?: AbortSignal,
): Promise<T> {
  let raw = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    raw = await runModel(system, user, attempt === 0 ? null : raw, signal);
    const parsed = parse(raw);
    if (parsed) return parsed;
    console.warn(`[generate] malformed JSON on attempt ${attempt + 1}`);
  }
  throw new Error("model returned malformed JSON twice");
}

/** One model call. `previous` is set on the retry after a malformed reply. */
async function runModel(system: string, user: string, previous: string | null, signal?: AbortSignal): Promise<string> {
  return activeProvider() === "api" ? runApi(system, user, previous, signal) : runCli(system, user, previous, signal);
}

function textOf(msg: Anthropic.Message): string {
  return msg.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
}

async function runApi(system: string, user: string, previous: string | null, signal?: AbortSignal): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is not set");
  const client = new Anthropic({ maxRetries: 0, timeout: 40000 });
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: user }];
  if (previous !== null) {
    messages.push({ role: "assistant", content: previous || "{}" }, { role: "user", content: RETRY_MESSAGE });
  }
  const msg = await client.messages.create(
    { model: ANTHROPIC_MODEL, max_tokens: 4000, system, messages, output_config: { effort: "low" } },
    { signal },
  );
  if (msg.stop_reason === "refusal") throw new Error("model refused");
  return textOf(msg);
}

// Local Claude Code CLI (uses the Claude Code login on this machine)

function cliPath(): string {
  if (process.env.CLAUDE_CLI_PATH) return process.env.CLAUDE_CLI_PATH;
  const local = path.join(os.homedir(), ".local", "bin", "claude");
  return fs.existsSync(local) ? local : "claude";
}

function runCli(system: string, user: string, previous: string | null, signal?: AbortSignal): Promise<string> {
  const prompt = previous === null ? user : `${user}\n\n${RETRY_MESSAGE}`;
  return new Promise((resolve, reject) => {
    const args = [
      "-p",
      "--output-format", "json",
      "--model", CLI_MODEL,
      "--effort", "low",
      "--tools", "",
      "--strict-mcp-config",
      "--setting-sources", "",
      "--no-session-persistence",
      "--system-prompt", system,
    ];
    const child = spawn(cliPath(), args, { cwd: os.tmpdir(), env: process.env, stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    let err = "";
    const onAbort = () => child.kill("SIGTERM");
    signal?.addEventListener("abort", onAbort, { once: true });
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (err += d));
    child.on("error", (e) => {
      signal?.removeEventListener("abort", onAbort);
      reject(new Error(`could not start claude CLI: ${e.message}`));
    });
    child.on("close", (code) => {
      signal?.removeEventListener("abort", onAbort);
      if (signal?.aborted) return reject(new Error("aborted"));
      try {
        const json = JSON.parse(out);
        if (json.is_error || typeof json.result !== "string") {
          return reject(new Error(`claude CLI error: ${String(json.result ?? json.subtype ?? "unknown").slice(0, 200)}`));
        }
        resolve(json.result);
      } catch {
        reject(new Error(`claude CLI exited ${code}: ${(err || out).slice(0, 300)}`));
      }
    });
    child.stdin.end(prompt);
  });
}

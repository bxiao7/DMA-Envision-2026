import "server-only";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { AI_PROVIDER, ANTHROPIC_MODEL, CLI_MODEL } from "./config";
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

/** Which backend generates playbooks: the Anthropic API (key) or the local Claude Code CLI (your login). */
export function activeProvider(): "api" | "claude-cli" {
  if (AI_PROVIDER === "api") return "api";
  if (AI_PROVIDER === "claude-cli") return "claude-cli";
  return process.env.ANTHROPIC_API_KEY ? "api" : "claude-cli";
}

/** Ask Claude for a playbook. Retries once if the JSON is malformed. Throws on failure. */
export async function generatePlaybook(pages: ScrapedPage[], signal?: AbortSignal): Promise<PlaybookData> {
  return activeProvider() === "api" ? generateViaApi(pages, signal) : generateViaCli(pages, signal);
}

async function generateViaApi(pages: ScrapedPage[], signal?: AbortSignal): Promise<PlaybookData> {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is not set");
  const client = new Anthropic({ maxRetries: 0, timeout: 40000 });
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

// ── Local Claude Code CLI (uses the Claude Code login on this machine) ──────

function cliPath(): string {
  if (process.env.CLAUDE_CLI_PATH) return process.env.CLAUDE_CLI_PATH;
  const local = path.join(os.homedir(), ".local", "bin", "claude");
  return fs.existsSync(local) ? local : "claude";
}

function runCli(prompt: string, signal?: AbortSignal): Promise<string> {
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
      "--system-prompt", SYSTEM_PROMPT,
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

async function generateViaCli(pages: ScrapedPage[], signal?: AbortSignal): Promise<PlaybookData> {
  const allowedUrls = pages.map((p) => p.url);
  const base = buildUserMessage(pages);
  let prompt = base;
  for (let attempt = 0; attempt < 2; attempt++) {
    const raw = await runCli(prompt, signal);
    const parsed = parsePlaybook(raw, allowedUrls);
    if (parsed) return parsed;
    console.warn(`[generate:cli] malformed JSON on attempt ${attempt + 1}`);
    prompt = `${base}\n\n${RETRY_MESSAGE}`;
  }
  throw new Error("model returned malformed JSON twice");
}

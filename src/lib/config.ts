/** Server-side runtime flags read from .env.local */
export const DEMO_MODE = (process.env.DEMO_MODE ?? "").toLowerCase() === "true";

/**
 * Which AI backend writes playbooks when DEMO_MODE=false:
 *  "auto" (default) = Anthropic API if ANTHROPIC_API_KEY is set, otherwise the local Claude Code CLI
 *  "api"            = always the Anthropic API
 *  "claude-cli"     = always the local `claude` CLI (uses this machine's Claude Code login)
 */
export const AI_PROVIDER = (process.env.AI_PROVIDER || "auto").toLowerCase();
export const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
export const CLI_MODEL = process.env.CLAUDE_CLI_MODEL || "sonnet";

/** Total time budget for a live run before we fall back to a sample playbook. */
export const LIVE_TIMEOUT_MS = Number(process.env.LIVE_TIMEOUT_MS || 45000);
/** How long the fake loading sequence lasts in demo mode. */
export const DEMO_DELAY_MS = Number(process.env.DEMO_DELAY_MS || 4200);
/** Pace of the loading steps in live mode (ms per step). */
export const LIVE_STEP_MS = Number(process.env.LIVE_STEP_MS || 4500);

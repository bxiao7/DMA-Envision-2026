/** Server-side runtime flags read from .env.local */
export const DEMO_MODE = (process.env.DEMO_MODE ?? "").toLowerCase() === "true";
export const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
/** Total time budget for a live run before we fall back to a sample playbook. */
export const LIVE_TIMEOUT_MS = Number(process.env.LIVE_TIMEOUT_MS || 25000);
/** How long the fake loading sequence lasts in demo mode. */
export const DEMO_DELAY_MS = Number(process.env.DEMO_DELAY_MS || 4200);

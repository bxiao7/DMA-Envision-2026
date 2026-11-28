# Envision · Participation Playbook

A demo prototype for the DMA Envision 2026 case. You enter a company's website. The tool reads the company's **public** site and uses AI to write a short, personalized "participation playbook": what we noticed, the opportunity, three participatory campaign ideas, a mock social post, and an offer for a free two-week sprint. Each playbook gets its own link, so Envision can see who opened it.

Built with Next.js (App Router) + TypeScript + Tailwind. Data is stored in a local JSON file. There are no external services and no auth.

---

## Setup

```bash
npm install
cp .env.example .env.local     # then edit .env.local
npm run dev                    # http://localhost:3000
```

For the live presentation, use a production build (faster and more stable):

```bash
npm run build && npm start
```

Node 20 or newer is required.

## Environment variables (`.env.local`)

| Variable | What it does |
|---|---|
| `DEMO_MODE` | `false` (default): live, scrapes the site and generates with Claude. `true`: no scraping and no AI, returns a pre-written playbook after a ~4s fake loading sequence. **Works fully offline.** |
| `AI_PROVIDER` | `auto` (default): uses the Anthropic API if `ANTHROPIC_API_KEY` is set, otherwise the local **Claude Code CLI**. Can also be `api` or `claude-cli`. |
| `ANTHROPIC_API_KEY` | Optional. An Anthropic API key, used server-side only. Not needed if Claude Code is installed and logged in on the demo laptop. |
| `ANTHROPIC_MODEL` / `CLAUDE_CLI_MODEL` | Optional. Defaults to `claude-sonnet-5-5` for the API and `sonnet` for the CLI. |
| `CLAUDE_CLI_PATH` | Optional. Path to the `claude` binary. Defaults to `~/.local/bin/claude`, then `claude` on PATH. |
| `LIVE_TIMEOUT_MS` | Optional. If a live run takes longer than this (default 45000), a sample playbook is shown instead. |
| `LIVE_STEP_MS` / `DEMO_DELAY_MS` | Optional. How fast the loading steps move in live mode (default 4500ms per step) and the length of the demo-mode loading sequence (default 4200ms). |

`.env.local` and `data/*.json` are git-ignored.

### Running live without an API key (Claude Code CLI)

If Claude Code is installed and logged in on the laptop running the demo, live mode works with no API key. The server runs `claude -p` in headless mode: no tools, no MCP servers, no settings files, and Envision's system prompt. A playbook takes about 15–20 seconds, using your Claude Code login. This is for running the demo on your own machine. A deployed product should use an API key.

## Toggling demo mode

1. Open `.env.local`.
2. Set `DEMO_MODE=false` (live) or `DEMO_MODE=true` (safe, offline).
3. Restart the server (`Ctrl+C`, then `npm run dev` or `npm start`).

Pre-written playbooks (Northpeak, and `[DEMO BRAND]` once enabled) are served whenever the typed website contains one of their `matchDomains`, in **both** modes. So `northpeakoutfitters.com` always shows the fictional Northpeak playbook, and any real site is generated live. In demo mode, any other website shows the first pre-written playbook. The home page footer shows a small "Demo mode" marker when demo mode is on.

**Safety nets in live mode.** Typos, social links (LinkedIn etc.) and sites with too little readable text get a friendly message plus a "View a sample playbook instead" button. If the site can't be reached, the AI fails, or the run takes over ~45 seconds, the app automatically shows the Northpeak sample with a small banner. If the venue Wi-Fi is down, switch to `DEMO_MODE=true`.

## Where to edit things (no coding needed)

All files are in `src/config/`. Edit only the text inside the quotes.

| What | File |
|---|---|
| All on-screen wording (headlines, buttons, form labels, errors, footer, kiosk text, tool name) | `src/config/content.ts` |
| The AI system prompt, including the **`[ENVISION'S CREATIVE PRINCIPLES]`** section for your team to write | `src/config/prompt.ts` |
| Pre-written demo playbooks: **Northpeak Outfitters** (fictional) and the **`[DEMO BRAND]`** slot | `src/config/demo.ts` |
| Fake rows on the admin dashboard | `src/config/seed.ts` |

**To fill in `[DEMO BRAND]`:** open `src/config/demo.ts` and find the `demoBrand` block. Replace the placeholders, set `matchDomains` to a word from the brand's site (e.g. `["brandname"]`), and set `enabled: true`. Then typing that brand's website in demo mode shows your playbook.

**Tool name:** change `toolName` at the top of `src/config/content.ts` (currently "Participation Playbook", replacing the `[TOOL NAME]` placeholder).

## Pages

| URL | What |
|---|---|
| `/` | Generator: type a website and get a playbook |
| `/p/[id]` | The shareable playbook. Each open is recorded as a view; the creator's own first view is skipped. |
| `/admin` | Pipeline dashboard: every playbook, opened yes/no, view count, sprint requested, and lead score (Cold / Warm / Hot). Includes 12 sample rows. |
| `/kiosk` | Big-screen generator for the pop-up event. Results reset to the start screen after 90s of no interaction (set in `content.ts`). |

## How it works

- **Scraper** (`src/lib/scrape.ts`): fetches the homepage plus up to 3 same-domain pages that look like about/news/press/blog. It checks `robots.txt`, uses an 8s timeout per page, strips nav/footer/scripts, and caps text at ~15k characters. It never scrapes LinkedIn or social platforms.
- **Generation** (`src/lib/generate.ts`): sends the scraped text and source URLs to Claude, through the API or the local Claude Code CLI, with the system prompt and requires strict JSON. The JSON is validated with zod and retried once if malformed. Source links are forced to pages that were actually read.
- **Storage** (`src/lib/store.ts`): playbooks, views and leads live in `data/db.json`. Delete that file to reset.
- **API routes**: `POST /api/generate`, `POST /api/view`, `POST /api/lead` (sprint requests and brand nominations).

## Before the demo: checklist

- [ ] Check the venue Wi-Fi with one live run. If it's flaky, set `DEMO_MODE=true`.
- [ ] `npm run build && npm start` and run through it once.
- [ ] Optional: delete `data/db.json` for a clean admin table (sample rows still show).
- [ ] Browser zoom at 100–125% on the projector.

# Envision · Participation Playbook

A demo prototype for the DMA Envision 2026 case. Envision researches each target company ahead of time and sends its marketing lead a personal link. On that page the CMO or VP Marketing sees what Envision noticed about their brand, with sources, and says what they're missing or looking for. Claude then combines the research with their answer and writes an Envision-style response: the opportunity, three participation ideas and a mock social post. The page ends with an invitation to book a 30-minute call with Envision's strategy team. Every open, answer and call request shows up in the admin pipeline.

A second tool, the **website generator** at `/studio` (also used by `/kiosk`), builds a playbook live from any company's public website.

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
| **Target company research** (one file per company: "What we noticed" cards, the tagged fact knowledge base, a pre-written fallback suggestion) | `src/config/research/` |
| **What to research for each company** (checklist and sections) | `docs/research/RESEARCH_TEMPLATE.md` |
| Research briefs with contacts and agency notes (not shown on pages) | `docs/research/<company>.md` |
| Retrieval settings (how many facts, query expansion) | `src/config/retrieval.ts` |
| How it works page copy | `content.howItWorks` in `src/config/content.ts` |
| All on-screen wording (headlines, buttons, quick-pick needs, form labels, errors, footer, kiosk text, tool name) | `src/config/content.ts` |
| The AI prompts: the personalized-page prompt (`SUGGESTION_SYSTEM_PROMPT`) and the website-generator prompt, sharing the **`[ENVISION'S CREATIVE PRINCIPLES]`** section for your team to write | `src/config/prompt.ts` |
| Pre-written playbooks for the website generator: **Northpeak Outfitters** (fictional) and the **`[DEMO BRAND]`** slot | `src/config/demo.ts` |
| Fake rows on the admin dashboard | `src/config/seed.ts` |

**To add a target company:** research it using `docs/research/RESEARCH_TEMPLATE.md`, then copy `src/config/research/_template.ts` to a new file (e.g. `brandname.ts`) and fill in every field from public, sourced information. Import it in `src/config/research/index.ts`, add it to the `companies` list, and set `enabled: true` once the team has reviewed it. Its page is `/for/<slug>`. `tim-hortons.ts` is a complete real example (33 sourced facts) and `northpeak.ts` a fictional one.

**To fill in `[DEMO BRAND]` (website generator):** open `src/config/demo.ts` and find the `demoBrand` block. Replace the placeholders, set `matchDomains` to a word from the brand's site (e.g. `["brandname"]`), and set `enabled: true`. Then typing that brand's website in demo mode shows your playbook.

**Tool name:** change `toolName` at the top of `src/config/content.ts` (currently "Participation Playbook", replacing the `[TOOL NAME]` placeholder).

## Pages

| URL | What |
|---|---|
| `/` | Index of prepared company pages (Envision's internal view) |
| `/for/[slug]` | **The personal link sent to a target company's marketing lead.** It shows what we noticed, asks what they're after, and answers with AI ideas. Each open is recorded. An answer adds `?r=<id>` so the result can be reopened. |
| `/engine` | **The Envision Engine, the landing page for the LinkedIn ads.** No prior research: the visitor enters their website and what they're after. The engine reads the site live, splits it into passages, retrieves the ones that match their answer, and Claude writes three ideas citing them. Already-researched companies (e.g. timhortons.ca) use the deeper research instead. Add `?utm_source=linkedin&utm_campaign=<name>` to ad links and the admin page tags each lead with its source. |
| `/how-it-works` | Explains the research and RAG pipeline, with live knowledge-base stats |
| `/admin` | Pipeline: every page with opened yes/no, views, **what they told us they're after**, call requested and lead score (Cold / Warm / Hot). Includes 12 sample rows. |
| `/studio` | Website generator: type any website and get a playbook (`/p/[id]`) |
| `/kiosk` | Big-screen version of the generator for the pop-up event. Resets after 90s of no interaction. |

## How it works

### Personalized pages: a small RAG pipeline

1. **Research (offline):** AI-assisted research (Claude with web search), guided by the research template, produces sourced facts. The team reviews them.
2. **Knowledge base:** each fact is stored as its own record (`id`, `section`, `fact`, `source`, `tags`) in `src/config/research/<company>.ts`.
3. **Retrieve** (`src/lib/retrieve.ts`): the visitor's quick picks and words are expanded with related terms (`src/config/retrieval.ts`). Every fact is ranked with **BM25**, and the top 8 are kept, plus the most relevant recent trigger events and stated goals.
4. **Generate** (`src/lib/generate.ts`, prompt in `src/config/prompt.ts`): Claude gets Envision's principles and **only the retrieved facts**. It returns JSON validated with zod, including `factIds`, the facts it relied on. Malformed output is retried once.
5. **Guardrails:** cited ids not in the retrieved set are dropped. The page lists the cited facts with source links ("What this is built on"). If the AI fails or takes more than 45s, the company's pre-written `fallback` is shown.

### The Engine (`/engine`, `src/app/api/engine/route.ts`)

The same pipeline, without prior research. The visitor's website is read live (`scrapeCompanyWithMeta`), split into ~400-character passages (`chunkPages`) and ranked with BM25 against their answer (top 10). Claude then writes from those passages only. If the site can't be read, they get a friendly message. If the AI fails or times out, a clearly labelled sample is shown.

### Website generator and shared pieces

- **Scraper** (`src/lib/scrape.ts`): fetches the homepage plus up to 3 same-domain pages that look like about/news/press/blog. It checks `robots.txt`, uses an 8s timeout per page, strips nav/footer/scripts, and caps text at ~15k characters. It never scrapes LinkedIn or social platforms.
- **Generation** (`src/lib/generate.ts`): sends the scraped text and source URLs to Claude, through the API or the local Claude Code CLI, with the system prompt and requires strict JSON. The JSON is validated with zod and retried once if malformed. Source links are forced to pages that were actually read.
- **Storage** (`src/lib/store.ts`): playbooks, views, answers and leads live in `data/db.json`. Delete that file to reset.
- **API routes**: `POST /api/suggest` (personalized answer from research plus need, falling back to the company's pre-written suggestion), `POST /api/generate` (website generator), `POST /api/view`, `POST /api/lead` (call requests and brand nominations).
- In demo mode, `/for/<slug>` answers with the company's pre-written `fallback` suggestion after the fake loading sequence.

## Before the demo: checklist

- [ ] Check the venue Wi-Fi with one live run. If it's flaky, set `DEMO_MODE=true`.
- [ ] `npm run build && npm start` and run through it once.
- [ ] Optional: delete `data/db.json` for a clean admin table (sample rows still show).
- [ ] Browser zoom at 100–125% on the projector.

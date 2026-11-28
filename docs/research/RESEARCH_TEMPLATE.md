# Research template: what to find for every target company

Use this checklist for each company before adding it to `src/config/research/`. Every fact needs a **public source URL**. If you can't source it, leave it out.

The app stores each fact separately and tags it. When a marketer answers "What are you after?", the backend **retrieves the facts most relevant to their answer** and gives only those to the AI (see the How it works page, `/how-it-works`). Good, specific, well-tagged facts are what make the answers feel personal.

---

## Rules

- **Public sources only:** the company newsroom, earnings releases, annual reports, trade press (Strategy, Marketing Mag, Campaign, The Drum, Ad Age), and mainstream news.
- **One fact per entry.** Keep it short, specific and dated where possible ("In July 2026…").
- **No invented numbers.** Only use a statistic if the source states it.
- **No criticism.** Record challenges neutrally (e.g. "management is focused on growing afternoon visits"), never as "they're failing at X".
- **Newer is better.** Prioritize the last 12 months. Older facts are fine for heritage and brand traditions.
- **No social-platform scraping.** Don't scrape LinkedIn or other social platforms. It's fine to cite a news article *about* a social campaign.

## The sections (and why each one matters)

Each section maps to the questions a CMO might pick on the page. The tags in brackets help retrieval find the right facts.

| Section | What to find | Answers needs like… |
|---|---|---|
| **overview** | What they sell, size and footprint, HQ, parent company | All of them (baseline context) |
| **trigger** | Events from the last 12 months: new product, new market, rebrand, leadership change, anniversary, big partnership, earnings news | "Launching something new", and the "What we noticed" cards |
| **audience** | Who buys today, who they're trying to win (age, region, daypart, occasion), any stated audience shift | "Reaching a new or younger audience" |
| **brand** | Voice, distinctive assets (slogans, rituals, icons, packaging), positioning, heritage | "Standing out", "Keeping traditions fresh" |
| **product** | Recent and upcoming launches, hero products, limited-time offers, collabs | "Launching something new" |
| **marketing** | Recent campaigns, agency of record, channels, loyalty program, social activity (as reported by press) | "Getting more out of social", and context on what they already do |
| **community** | Charity programs, local or franchise stories, events, sponsorships, employees | "Turning customers into a community", "Feeling more human" |
| **partnerships** | Sports, entertainment and brand collabs | Ideas that build on assets they already own |
| **goals** | What leadership has said publicly they want (earnings calls, interviews, priorities posts) | Grounding ideas in their stated strategy |

**Aim for:** 25–40 facts per company, at least 3 trigger facts, and at least 3 facts for each need the company is likely to pick.

## Also prepare (not shown to the AI)

- **Contacts:** names and titles of marketing leaders from press releases, company leadership pages and trade press, plus official business contact channels (media relations, partnerships). **Don't** pull personal emails or phone numbers from data-broker sites, and don't guess email formats. Use LinkedIn by hand to find and message people.
- **Agency situation:** the agency of record and any recent agency review. Envision should present itself as a complementary participation specialist, not as a replacement.
- **Watch-outs:** sensitive topics to avoid (recent controversies, layoffs, legal issues).

## The page every company gets (short, for busy execs)

Every `/for/<slug>` page uses the same short layout. Only the research changes:

1. **"We've done our research on <Company>."** A compact card with a one-sentence `intro`, a "Sources we read" list of the publications you cited (most-cited first; add friendly names in `src/config/research/publishers.ts`), the research date, and "Covers" chips generated from the sections in your facts.
2. **01 What are you after?** Quick picks (`needOptions`) plus a free-text box.
3. **02 Three starting ideas.** The AI's ideas, led by a one-line headline, with a small collapsed "Built on X of Y facts" sources drawer underneath.
4. **03 A first look.** A mock social post for one idea.
5. **04 Next step.** An invitation to book a 30-minute call with Envision's strategy team (Book a call, Forward to your team).

## Then fill in the page file

Copy `src/config/research/_template.ts` and fill in:
1. `intro`: one or two sentences naming 2–3 specific things you read, to prove the homework (e.g. "from matcha's afternoon crowd to Team Canada"). Optional. There's a generic default.
2. `researchedOn`, short, e.g. "Nov 2026".
3. `needOptions` (optional, recommended): six quick picks in the CMO's own language, tied to what leadership has said publicly.
4. `facts`: everything from the sections above, tagged. This drives the "Sources we read" list, the "Covers" chips and the AI's answers.
5. `fallback`: one pre-written answer shown if the live AI is off or fails.
6. `headline` and `noticed`: used on Envision's internal index and in outreach emails, not on the company page.

See `src/config/research/tim-hortons.ts` for a complete real example and `docs/research/tim-hortons.md` for the matching brief with contacts.

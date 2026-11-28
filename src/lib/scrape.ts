import "server-only";
import * as cheerio from "cheerio";

export class ScrapeError extends Error {
  constructor(
    public code: "invalid_url" | "social" | "thin" | "unreachable",
    message?: string,
  ) {
    super(message ?? code);
  }
}

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 EnvisionPlaybookBot/1.0";
const FETCH_TIMEOUT_MS = 8000;
const MAX_EXTRA_PAGES = 3;
const PER_PAGE_CHARS = 6000;
const TOTAL_CHARS = 15000;
const MIN_TOTAL_CHARS = 400;

const SOCIAL_HOSTS = [
  "linkedin.com", "facebook.com", "instagram.com", "twitter.com", "x.com", "tiktok.com",
  "youtube.com", "threads.net", "pinterest.com", "reddit.com", "snapchat.com", "medium.com",
];

const USEFUL_PATH = /(about|our-story|story|company|who-we-are|news|press|newsroom|media|blog|stories|journal|announcement)/i;

/** Normalise user input ("brand.com", "https://brand.com/x") into a URL. */
export function normaliseUrl(input: string): URL {
  let raw = input.trim();
  if (!raw) throw new ScrapeError("invalid_url");
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new ScrapeError("invalid_url");
  }
  const host = url.hostname.toLowerCase();
  if (!host.includes(".") || /^(localhost|127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(host) || host.endsWith(".local")) {
    throw new ScrapeError("invalid_url");
  }
  if (SOCIAL_HOSTS.some((s) => host === s || host.endsWith(`.${s}`))) throw new ScrapeError("social");
  return url;
}

const bareHost = (h: string) => h.toLowerCase().replace(/^www\./, "");

async function fetchText(url: string, accept = "text/html"): Promise<{ body: string; finalUrl: string; type: string } | null> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: accept, "Accept-Language": "en-US,en;q=0.9" },
      redirect: "follow",
      signal: ctrl.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const type = res.headers.get("content-type") ?? "";
    const body = await res.text();
    return { body, finalUrl: res.url || url, type };
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

interface RobotRule { allow: boolean; pattern: string; re: RegExp }

/** Minimal robots.txt: Allow/Disallow rules for "User-agent: *" (longest match wins). */
async function loadDisallowed(origin: string): Promise<RobotRule[]> {
  const r = await fetchText(`${origin}/robots.txt`, "text/plain");
  if (!r || r.type.includes("html")) return [];
  const rules: RobotRule[] = [];
  let applies = false;
  let lastWasAgent = false;
  for (const rawLine of r.body.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*/, "").trim();
    if (!line) continue;
    const [k, ...rest] = line.split(":");
    const key = k.trim().toLowerCase();
    const val = rest.join(":").trim();
    if (key === "user-agent") {
      const agentMatches = val === "*" || /envision/i.test(val);
      applies = lastWasAgent ? applies || agentMatches : agentMatches;
      lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (applies && (key === "disallow" || key === "allow") && val) {
        const anchored = val.endsWith("$");
        const body = (anchored ? val.slice(0, -1) : val)
          .split("*")
          .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
          .join(".*");
        try {
          rules.push({ allow: key === "allow", pattern: val, re: new RegExp(`^${body}${anchored ? "$" : ""}`) });
        } catch {
          /* ignore bad rule */
        }
      }
    }
  }
  return rules;
}

function isAllowed(path: string, rules: RobotRule[]): boolean {
  let best: RobotRule | null = null;
  for (const rule of rules) {
    if (rule.re.test(path) && (!best || rule.pattern.length > best.pattern.length || (rule.pattern.length === best.pattern.length && rule.allow))) {
      best = rule;
    }
  }
  return best ? best.allow : true;
}

function extract(html: string): { text: string; title: string; siteName: string; links: { href: string; label: string }[] } {
  const $ = cheerio.load(html);
  const title = $("title").first().text().trim();
  const siteName = ($('meta[property="og:site_name"]').attr("content") ?? "").trim();
  const metaDesc = $('meta[name="description"]').attr("content")?.trim() ?? "";
  const links = $("a[href]")
    .map((_, el) => ({ href: $(el).attr("href") ?? "", label: $(el).text().trim() }))
    .get();

  $("script, style, noscript, svg, iframe, form, nav, footer, header, template, canvas, [aria-hidden='true'], [role='navigation'], [role='banner'], [role='contentinfo']").remove();
  $("[class*='cookie'], [id*='cookie'], [class*='newsletter'], [class*='modal']").remove();

  const root = $("main").length ? $("main") : $("body");
  const blocks: string[] = [];
  root.find("h1, h2, h3, h4, p, li, blockquote, figcaption").each((_, el) => {
    const t = $(el).text().replace(/\s+/g, " ").trim();
    if (t.length > 2) blocks.push(t);
  });
  let text = Array.from(new Set(blocks)).join("\n");
  if (text.length < 200) text = root.text().replace(/\s+/g, " ").trim();
  if (metaDesc) text = `${metaDesc}\n${text}`;
  if (title) text = `${title}\n${text}`;
  return { text: text.slice(0, PER_PAGE_CHARS), title, siteName, links };
}

export interface ScrapedPage {
  url: string;
  text: string;
}

/** Fetch the homepage + up to 3 useful same-domain pages. Throws ScrapeError. */
export async function scrapeCompany(input: string): Promise<ScrapedPage[]> {
  return (await scrapeCompanyWithMeta(input)).pages;
}

/** Best guess at a brand's display name from og:site_name, the <title>, or the domain. */
function guessName(siteName: string, title: string, host: string): string {
  if (siteName && siteName.length <= 40) return siteName;
  const parts = title.split(/\s[|\-–—:·]\s/).map((p) => p.trim()).filter(Boolean);
  const short = parts.filter((p) => p.length >= 2 && p.length <= 30).sort((a, b) => a.length - b.length)[0];
  if (short) return short;
  const base = host.replace(/^www\./, "").split(".")[0];
  return base.charAt(0).toUpperCase() + base.slice(1);
}

export async function scrapeCompanyWithMeta(input: string): Promise<{ pages: ScrapedPage[]; companyName: string; host: string }> {
  const start = normaliseUrl(input);
  const disallowed = await loadDisallowed(start.origin);

  if (!isAllowed(start.pathname, disallowed)) throw new ScrapeError("thin", "robots disallow");

  const home = await fetchText(start.toString());
  if (!home) throw new ScrapeError("unreachable");
  if (!home.type.includes("html")) throw new ScrapeError("thin");

  const finalHome = new URL(home.finalUrl);
  const siteHost = bareHost(finalHome.hostname);
  const homeExtract = extract(home.body);
  const companyName = guessName(homeExtract.siteName, homeExtract.title, finalHome.hostname);
  const pages: ScrapedPage[] = [{ url: finalHome.toString(), text: homeExtract.text }];

  // Pick candidate pages from homepage links
  const seen = new Set<string>([finalHome.origin + finalHome.pathname]);
  const candidates: { url: string; score: number }[] = [];
  for (const { href, label } of homeExtract.links) {
    if (!href || href.startsWith("#") || /^(mailto|tel|javascript):/i.test(href)) continue;
    let u: URL;
    try {
      u = new URL(href, finalHome);
    } catch {
      continue;
    }
    if (!/^https?:$/.test(u.protocol) || bareHost(u.hostname) !== siteHost) continue;
    if (/\.(pdf|jpg|jpeg|png|gif|zip|mp4|svg)$/i.test(u.pathname)) continue;
    const key = u.origin + u.pathname.replace(/\/$/, "");
    if (seen.has(key)) continue;
    const pathHit = USEFUL_PATH.test(u.pathname);
    const labelHit = USEFUL_PATH.test(label);
    if (!pathHit && !labelHit) continue;
    if (!isAllowed(u.pathname, disallowed)) continue;
    seen.add(key);
    const depth = u.pathname.split("/").filter(Boolean).length;
    candidates.push({ url: u.origin + u.pathname, score: (pathHit ? 2 : 0) + (labelHit ? 1 : 0) - depth * 0.3 });
  }
  candidates.sort((a, b) => b.score - a.score);

  // Prefer variety: one of each kind (about / news / blog) where possible
  const picked: string[] = [];
  const kinds = [/about|story|company|who-we-are/i, /news|press|newsroom|media|announcement/i, /blog|stories|journal/i];
  for (const k of kinds) {
    const c = candidates.find((c) => k.test(c.url) && !picked.includes(c.url));
    if (c && picked.length < MAX_EXTRA_PAGES) picked.push(c.url);
  }
  for (const c of candidates) {
    if (picked.length >= MAX_EXTRA_PAGES) break;
    if (!picked.includes(c.url)) picked.push(c.url);
  }

  const extras = await Promise.all(
    picked.map(async (url) => {
      const r = await fetchText(url);
      if (!r || !r.type.includes("html")) return null;
      if (bareHost(new URL(r.finalUrl).hostname) !== siteHost) return null;
      const { text } = extract(r.body);
      return text.length > 150 ? { url: r.finalUrl, text } : null;
    }),
  );
  for (const e of extras) if (e) pages.push(e);

  // Cap total text
  let budget = TOTAL_CHARS;
  const capped: ScrapedPage[] = [];
  for (const p of pages) {
    if (budget <= 0) break;
    const text = p.text.slice(0, budget);
    budget -= text.length;
    capped.push({ url: p.url, text });
  }

  const total = capped.reduce((n, p) => n + p.text.length, 0);
  if (total < MIN_TOTAL_CHARS) throw new ScrapeError("thin");
  return { pages: capped, companyName, host: finalHome.hostname };
}

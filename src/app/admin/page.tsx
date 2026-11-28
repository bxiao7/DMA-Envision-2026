import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/config/content";
import { SHOW_SEED_ROWS, seedRows } from "@/config/seed";
import { companies } from "@/config/research";
import { getAll } from "@/lib/store";
import { Wordmark } from "@/components/Wordmark";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: `Admin · ${content.toolName}` };

type Score = "Hot" | "Warm" | "Cold";

interface Row {
  key: string;
  company: string;
  website: string;
  kind: "research" | "engine" | "generator" | "sample";
  /** Optional extra label, e.g. the utm_source for Engine leads. */
  tag?: string;
  created: Date | null;
  views: number;
  need: string;
  sprint: boolean;
  href?: string;
}

/** Server-rendered per request (force-dynamic), so reading the clock here is fine. */
function requestTime() {
  return Date.now();
}

const scoreOf = (r: Row): Score => (r.sprint ? "Hot" : r.views > 0 || r.need ? "Warm" : "Cold");

const SCORE_STYLE: Record<Score, string> = {
  Hot: "bg-accent text-ink",
  Warm: "bg-[#f3e2c8] text-ink",
  Cold: "bg-[#e6e8ec] text-muted",
};

const KIND_LABEL: Record<Row["kind"], string> = {
  research: "research page",
  engine: "engine",
  generator: "generator",
  sample: "sample",
};

function fmtDate(d: Date | null) {
  if (!d) return "Ready to send";
  return d.toLocaleDateString("en-CA", { month: "short", day: "numeric" }) + ", " + d.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" });
}

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function AdminPage() {
  const db = getAll();
  const t = content.admin;
  const now = requestTime();

  const researchRows: Row[] = companies
    .filter((c) => c.enabled)
    .map((c) => {
      const key = `for:${c.slug}`;
      const views = db.views.filter((v) => v.playbookId === key);
      const responses = db.responses.filter((r) => r.slug === c.slug);
      const latest = responses[responses.length - 1];
      const firstSeen = [...views.map((v) => v.at), ...responses.map((r) => r.createdAt)].sort()[0];
      return {
        key,
        company: c.company,
        website: host(c.website),
        kind: "research" as const,
        created: firstSeen ? new Date(firstSeen) : null,
        views: views.length,
        need: latest ? [...latest.needs, latest.message.trim()].filter(Boolean).join(" · ") : "",
        sprint: db.leads.some((l) => l.slug === c.slug && l.type === "sprint"),
        href: `/for/${c.slug}`,
      };
    });

  const engineRows: Row[] = db.responses
    .filter((r) => r.slug.startsWith("engine:"))
    .map((r) => ({
      key: `engine-${r.id}`,
      company: r.companyName || host(r.website ?? r.slug.slice(7)),
      website: host(r.website ?? r.slug.slice(7)),
      kind: "engine" as const,
      tag: r.channel,
      created: new Date(r.createdAt),
      views: 1,
      need: [...r.needs, r.message.trim()].filter(Boolean).join(" · "),
      sprint: db.leads.some((l) => l.responseId === r.id && l.type === "sprint"),
      href: `/engine?r=${r.id}`,
    }));

  const generatorRows: Row[] = db.playbooks.map((p) => ({
    key: p.id,
    company: p.data.company,
    website: host(p.url),
    kind: "generator",
    created: new Date(p.createdAt),
    views: db.views.filter((v) => v.playbookId === p.id).length,
    need: "",
    sprint: db.leads.some((l) => l.playbookId === p.id && l.type === "sprint"),
    href: `/p/${p.id}`,
  }));

  const seeded: Row[] = SHOW_SEED_ROWS
    ? seedRows.map((s, i) => ({
        key: `seed-${i}`,
        company: s.company,
        website: s.website,
        kind: "sample",
        created: new Date(now - s.sentDaysAgo * 86400000 - i * 3600000),
        views: s.views,
        need: s.need ?? "",
        sprint: s.sprintRequested,
      }))
    : [];

  const rows = [...researchRows, ...engineRows, ...generatorRows, ...seeded].sort(
    (a, b) => (b.created?.getTime() ?? Infinity) - (a.created?.getTime() ?? Infinity),
  );

  const opened = rows.filter((r) => r.views > 0).length;
  const told = rows.filter((r) => r.need).length;
  const hot = rows.filter((r) => r.sprint).length;
  const stats = [
    { label: "Pages sent", value: rows.length },
    { label: "Opened", value: `${rows.length ? Math.round((opened / rows.length) * 100) : 0}%` },
    { label: "Told us their need", value: told },
    { label: "Calls requested", value: hot },
  ];

  const companyName = (l: { playbookId?: string; slug?: string; responseId?: string }) =>
    (!l.slug && !l.playbookId && l.responseId && db.responses.find((r) => r.id === l.responseId)?.companyName) ||
    (l.slug && companies.find((c) => c.slug === l.slug)?.company) ||
    (l.playbookId && db.playbooks.find((p) => p.id === l.playbookId)?.data.company) ||
    "—";
  const sprintLeads = db.leads.filter((l) => l.type === "sprint").reverse();
  const nominations = db.leads.filter((l) => l.type === "nomination").reverse();
  const responses = [...db.responses].reverse().slice(0, 12);

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark />
        <Link href="/" className="font-display text-sm font-semibold text-muted hover:text-ink">← Prepared pages</Link>
      </header>

      <main className="mx-auto w-full max-w-7xl px-6 pb-20 sm:px-10">
        <h1 className="font-display text-5xl font-bold tracking-tight">{t.title}</h1>
        <p className="mt-3 text-xl text-muted">{t.subtitle}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl bg-white p-6 ring-1 ring-line">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{s.label}</p>
              <p className="mt-2 font-display text-5xl font-bold tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-x-auto rounded-3xl bg-white ring-1 ring-line">
          <table className="w-full min-w-[960px] text-left">
            <thead>
              <tr className="border-b border-line text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                <th className="px-6 py-4">{t.columns.company}</th>
                <th className="px-6 py-4">{t.columns.created}</th>
                <th className="px-6 py-4">{t.columns.opened}</th>
                <th className="px-6 py-4 text-right">{t.columns.views}</th>
                <th className="px-6 py-4">What they&apos;re after</th>
                <th className="px-6 py-4">{t.columns.sprint}</th>
                <th className="px-6 py-4">{t.columns.score}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const score = scoreOf(r);
                return (
                  <tr key={r.key} className="border-b border-line align-top last:border-0">
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {r.href ? (
                          <Link href={r.href} className="font-display text-lg font-semibold underline-offset-4 hover:underline">{r.company}</Link>
                        ) : (
                          <span className="font-display text-lg font-semibold">{r.company}</span>
                        )}
                        <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${r.kind === "research" ? "bg-ink text-paper ring-ink" : "bg-paper text-muted ring-line"}`}>
                          {KIND_LABEL[r.kind]}
                          {r.tag ? ` · ${r.tag}` : ""}
                        </span>
                      </div>
                      <p className="text-sm text-muted">{r.website}</p>
                    </td>
                    <td className="px-6 py-4 text-base text-muted">{fmtDate(r.created)}</td>
                    <td className="px-6 py-4 text-base">{r.views > 0 ? "Yes" : "No"}</td>
                    <td className="px-6 py-4 text-right font-display text-lg tabular-nums">{r.views}</td>
                    <td className="max-w-[280px] px-6 py-4 text-sm leading-snug text-ink">{r.need || <span className="text-muted">—</span>}</td>
                    <td className="px-6 py-4 text-base">{r.sprint ? "Yes" : "—"}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block rounded-full px-3 py-1 font-display text-sm font-semibold ${SCORE_STYLE[score]}`}>{score}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          Cold: sent, not opened · Warm: opened or told us their need · Hot: call requested
          {SHOW_SEED_ROWS && <> · {t.seedNote}</>}
        </p>

        {responses.length > 0 && (
          <section className="mt-12 rounded-3xl bg-white p-6 ring-1 ring-line">
            <h2 className="font-display text-2xl font-bold">What marketers told us</h2>
            <ul className="mt-4 divide-y divide-line">
              {responses.map((r) => (
                <li key={r.id} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                  <Link
                    href={r.slug.startsWith("engine:") ? `/engine?r=${r.id}` : `/for/${r.slug}?r=${r.id}`}
                    className="w-48 shrink-0 font-display font-semibold underline-offset-4 hover:underline"
                  >
                    {r.slug.startsWith("engine:") ? `${r.companyName || r.slug.slice(7)} (engine${r.channel ? ` · ${r.channel}` : ""})` : companyName({ slug: r.slug })}
                  </Link>
                  <p className="flex-1 text-base text-ink">
                    {[...r.needs, r.message.trim() ? `“${r.message.trim()}”` : ""].filter(Boolean).join(" · ")}
                  </p>
                  <span className="text-sm text-muted">{fmtDate(new Date(r.createdAt))}{r.source !== "ai" ? " · pre-written" : ""}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(sprintLeads.length > 0 || nominations.length > 0) && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {sprintLeads.length > 0 && (
              <section className="rounded-3xl bg-white p-6 ring-1 ring-line">
                <h2 className="font-display text-2xl font-bold">Call requests</h2>
                <ul className="mt-4 divide-y divide-line">
                  {sprintLeads.map((l) => (
                    <li key={l.id} className="py-3">
                      <p className="font-semibold">{l.name} <span className="font-normal text-muted">· {l.role}</span></p>
                      <p className="text-sm text-muted">{companyName(l)} · {l.concept} · {l.email}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {nominations.length > 0 && (
              <section className="rounded-3xl bg-white p-6 ring-1 ring-line">
                <h2 className="font-display text-2xl font-bold">{t.nominationsTitle}</h2>
                <ul className="mt-4 divide-y divide-line">
                  {nominations.map((l) => (
                    <li key={l.id} className="py-3">
                      <p className="font-semibold">{l.brandName}</p>
                      <p className="text-sm text-muted">{l.website} · nominated from {companyName(l)}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

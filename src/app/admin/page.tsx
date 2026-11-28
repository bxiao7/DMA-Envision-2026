import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/config/content";
import { SHOW_SEED_ROWS, seedRows } from "@/config/seed";
import { getAll } from "@/lib/store";
import { Wordmark } from "@/components/Wordmark";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: `Admin · ${content.toolName}` };

type Score = "Hot" | "Warm" | "Cold";

interface Row {
  key: string;
  company: string;
  website: string;
  created: Date;
  views: number;
  sprint: boolean;
  sample: boolean;
  href?: string;
}

/** Server-rendered per request (force-dynamic), so reading the clock here is fine. */
function requestTime() {
  return Date.now();
}

const scoreOf = (r: Row): Score => (r.sprint ? "Hot" : r.views > 0 ? "Warm" : "Cold");

const SCORE_STYLE: Record<Score, string> = {
  Hot: "bg-accent text-ink",
  Warm: "bg-[#f3e2c8] text-ink",
  Cold: "bg-[#e6e8ec] text-muted",
};

function fmtDate(d: Date) {
  return d.toLocaleDateString("en-CA", { month: "short", day: "numeric" }) + ", " + d.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" });
}

export default function AdminPage() {
  const db = getAll();
  const t = content.admin;
  const now = requestTime();

  const real: Row[] = db.playbooks.map((p) => ({
    key: p.id,
    company: p.data.company,
    website: p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    created: new Date(p.createdAt),
    views: db.views.filter((v) => v.playbookId === p.id).length,
    sprint: db.leads.some((l) => l.playbookId === p.id && l.type === "sprint"),
    sample: false,
    href: `/p/${p.id}`,
  }));
  const seeded: Row[] = SHOW_SEED_ROWS
    ? seedRows.map((s, i) => ({
        key: `seed-${i}`,
        company: s.company,
        website: s.website,
        created: new Date(now - s.sentDaysAgo * 86400000 - i * 3600000),
        views: s.views,
        sprint: s.sprintRequested,
        sample: true,
      }))
    : [];
  const rows = [...real, ...seeded].sort((a, b) => b.created.getTime() - a.created.getTime());

  const opened = rows.filter((r) => r.views > 0).length;
  const hot = rows.filter((r) => r.sprint).length;
  const stats = [
    { label: "Playbooks sent", value: rows.length },
    { label: "Opened", value: `${rows.length ? Math.round((opened / rows.length) * 100) : 0}%` },
    { label: "Sprints requested", value: hot },
  ];

  const sprintLeads = db.leads.filter((l) => l.type === "sprint");
  const nominations = db.leads.filter((l) => l.type === "nomination");
  const companyOf = (id: string) => db.playbooks.find((p) => p.id === id)?.data.company ?? "—";

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark />
        <Link href="/" className="font-display text-sm font-semibold text-muted hover:text-ink">← Generator</Link>
      </header>

      <main className="mx-auto w-full max-w-7xl px-6 pb-20 sm:px-10">
        <h1 className="font-display text-5xl font-bold tracking-tight">{t.title}</h1>
        <p className="mt-3 text-xl text-muted">{t.subtitle}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl bg-white p-6 ring-1 ring-line">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{s.label}</p>
              <p className="mt-2 font-display text-5xl font-bold tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-x-auto rounded-3xl bg-white ring-1 ring-line">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-line text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                <th className="px-6 py-4">{t.columns.company}</th>
                <th className="px-6 py-4">{t.columns.created}</th>
                <th className="px-6 py-4">{t.columns.opened}</th>
                <th className="px-6 py-4 text-right">{t.columns.views}</th>
                <th className="px-6 py-4">{t.columns.sprint}</th>
                <th className="px-6 py-4">{t.columns.score}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const score = scoreOf(r);
                return (
                  <tr key={r.key} className="border-b border-line last:border-0">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {r.href ? (
                          <Link href={r.href} className="font-display text-lg font-semibold underline-offset-4 hover:underline">{r.company}</Link>
                        ) : (
                          <span className="font-display text-lg font-semibold">{r.company}</span>
                        )}
                        {r.sample && <span className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line">sample</span>}
                      </div>
                      <p className="text-sm text-muted">{r.website}</p>
                    </td>
                    <td className="px-6 py-4 text-base text-muted">{fmtDate(r.created)}</td>
                    <td className="px-6 py-4 text-base">{r.views > 0 ? "Yes" : "No"}</td>
                    <td className="px-6 py-4 text-right font-display text-lg tabular-nums">{r.views}</td>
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
          {t.scoreHelp}
          {SHOW_SEED_ROWS && <> · {t.seedNote}</>}
        </p>

        {(sprintLeads.length > 0 || nominations.length > 0) && (
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {sprintLeads.length > 0 && (
              <section className="rounded-3xl bg-white p-6 ring-1 ring-line">
                <h2 className="font-display text-2xl font-bold">Sprint requests</h2>
                <ul className="mt-4 divide-y divide-line">
                  {sprintLeads.map((l) => (
                    <li key={l.id} className="py-3">
                      <p className="font-semibold">{l.name} <span className="font-normal text-muted">· {l.role}</span></p>
                      <p className="text-sm text-muted">{companyOf(l.playbookId)} · {l.concept} · {l.email}</p>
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
                      <p className="text-sm text-muted">{l.website} · nominated from {companyOf(l.playbookId)}</p>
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

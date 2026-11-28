import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/config/content";
import { enabledCompanies } from "@/config/research";
import { TOP_K } from "@/config/retrieval";
import { Wordmark } from "@/components/Wordmark";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: `How it works · ${content.agencyName}` };

const host = (u: string) => {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
};

export default function HowItWorks() {
  const h = content.howItWorks;
  const companies = enabledCompanies();
  const first = companies[0];

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark />
        <Link href="/" className="font-display text-sm font-semibold text-muted hover:text-ink">← Prepared pages</Link>
      </header>

      <main className="mx-auto w-full max-w-7xl px-6 pb-24 sm:px-10">
        <section className="rise max-w-4xl pt-8">
          <p className="mb-6 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent-dark">{h.eyebrow}</p>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">{h.headline}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted">{h.subhead}</p>
        </section>

        {/* Pipeline */}
        <section className="mt-16">
          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {h.steps.map((s, i) => (
              <li
                key={s.title}
                className={`rise relative flex flex-col rounded-3xl p-7 ring-1 ${i === 2 || i === 3 ? "bg-ink text-paper ring-ink" : "bg-white ring-line"}`}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full font-display text-lg font-bold ${i === 2 || i === 3 ? "bg-accent text-ink" : "bg-paper text-accent-dark ring-1 ring-line"}`}>
                    {i + 1}
                  </span>
                  <h2 className="font-display text-2xl font-bold">{s.title}</h2>
                  {(i === 2 || i === 3) && (
                    <span className="ml-auto rounded-full border border-white/25 px-2.5 py-0.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                      {i === 2 ? "R" : "AG"}
                    </span>
                  )}
                </div>
                <p className={`mt-4 flex-1 text-base leading-relaxed ${i === 2 || i === 3 ? "text-white/80" : "text-muted"}`}>{s.body}</p>
                <p className={`mt-5 text-xs font-semibold uppercase tracking-[0.14em] ${i === 2 || i === 3 ? "text-accent" : "text-accent-dark"}`}>{s.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Flow diagram */}
        <section className="mt-12 overflow-x-auto rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8">
          <div className="flex min-w-[820px] items-stretch gap-3 font-display text-sm font-semibold">
            {[
              { k: "Marketer's answer", v: "quick picks + own words" },
              { k: "BM25 retrieval", v: `top ${TOP_K} of the facts` },
              { k: "Prompt", v: "Envision principles + retrieved facts" },
              { k: "Claude", v: "JSON answer + cited fact ids" },
              { k: "Validate", v: "schema + citation check" },
              { k: "Page", v: "ideas, mock post, sources" },
            ].map((n, i, arr) => (
              <div key={n.k} className="flex flex-1 items-center gap-3">
                <div className={`flex-1 rounded-2xl px-4 py-4 ${i === 1 || i === 3 ? "bg-accent text-ink" : "bg-paper text-ink ring-1 ring-line"}`}>
                  <p>{n.k}</p>
                  <p className="mt-1 text-xs font-medium opacity-70">{n.v}</p>
                </div>
                {i < arr.length - 1 && <span aria-hidden className="text-xl text-muted">→</span>}
              </div>
            ))}
          </div>
        </section>

        {/* Live stats */}
        <section className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-3xl bg-white p-7 ring-1 ring-line">
            <h2 className="font-display text-2xl font-bold">{h.statsTitle}</h2>
            <div className="mt-5 divide-y divide-line">
              {companies.map((c) => {
                const sections = new Set(c.facts.map((f) => f.section)).size;
                const sources = new Set(c.facts.map((f) => host(f.source))).size;
                return (
                  <div key={c.slug} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                    <Link href={`/for/${c.slug}`} className="font-display text-xl font-semibold underline-offset-4 hover:underline">{c.company}</Link>
                    <p className="font-display text-base tabular-nums text-muted">
                      <span className="text-2xl font-bold text-ink">{c.facts.length}</span> facts ·{" "}
                      <span className="text-2xl font-bold text-ink">{sections}</span> sections ·{" "}
                      <span className="text-2xl font-bold text-ink">{sources}</span> source sites
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-3xl bg-ink p-7 text-paper">
            <h2 className="font-display text-2xl font-bold">{h.stackTitle}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {h.stack.map((s) => (
                <li key={s} className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/85">{s}</li>
              ))}
            </ul>
            {first && (
              <Link href={`/for/${first.slug}`} className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 font-display font-semibold text-ink hover:bg-paper">
                {h.tryLink} →
              </Link>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

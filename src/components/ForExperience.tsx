"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/config/content";
import type { Suggestion } from "@/lib/types";
import { SectionHeading } from "./SectionHeading";
import { LoadingSteps } from "./LoadingSteps";
import { MockPost } from "./MockPost";
import { SprintBooking } from "./SprintBooking";
import { ForwardButton } from "./ForwardButton";
import { sourceHost } from "./SourceLink";

interface Result {
  id: string;
  needs: string[];
  message: string;
  suggestion: Suggestion;
  retrieved: string[];
  source?: string;
  website?: string;
  companyName?: string;
  facts?: PublicFact[];
}

export interface PublicFact {
  id: string;
  section: string;
  fact: string;
  source: string;
}

const hostOf = sourceHost;

export function ForExperience({
  slug,
  company,
  needOptions,
  stepMs,
  initial,
  facts,
  mode = "research",
}: {
  mode?: "research" | "engine";
  slug: string;
  company: string;
  needOptions: string[];
  stepMs: number;
  initial: Result | null;
  facts: PublicFact[];
}) {
  const engine = mode === "engine";
  const t = content.forPage;
  const e = content.engine;
  const s = t.sections;
  const askHeading = engine ? { ...s.ask, title: e.askTitle } : s.ask;
  const steps = engine ? e.loadingSteps : t.loadingSteps;
  const [website, setWebsite] = useState(initial?.website ?? "");
  const [needs, setNeeds] = useState<string[]>(initial?.needs ?? []);
  const [message, setMessage] = useState(initial?.message ?? "");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(initial);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const toggle = (n: string) => setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (busy) return;
    if (engine && !website.trim()) return setError(e.errorWebsite);
    if (needs.length === 0 && !message.trim()) return setError(t.errorEmpty);
    setError(null);
    setBusy(true);
    setStep(0);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setStep((x) => Math.min(x + 1, steps.length - 1)), stepMs);

    const ctrl = new AbortController();
    const hardStop = setTimeout(() => ctrl.abort(), 70000);
    try {
      const params = new URLSearchParams(window.location.search);
      const res = await fetch(engine ? "/api/engine" : "/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          engine
            ? { url: website, needs, message, utm_source: params.get("utm_source") ?? "", utm_campaign: params.get("utm_campaign") ?? "" }
            : { slug, needs, message },
        ),
        signal: ctrl.signal,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.suggestion) {
        if (engine && json.error && e.errors[json.error as keyof typeof e.errors]) {
          setError(e.errors[json.error as keyof typeof e.errors]);
          return;
        }
        throw new Error();
      }
      setResult({
        id: json.id,
        needs,
        message,
        suggestion: json.suggestion,
        retrieved: json.retrievedIds ?? [],
        source: json.source,
        website,
        companyName: json.companyName,
        facts: json.facts,
      });
      params.set("r", json.id);
      window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch {
      setError(t.errorGeneric);
    } finally {
      clearTimeout(hardStop);
      if (timer.current) clearInterval(timer.current);
      setBusy(false);
    }
  }

  function reset() {
    setResult(null);
    setError(null);
    const params = new URLSearchParams(window.location.search);
    params.delete("r");
    const qs = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  }

  const sg = result?.suggestion;
  const allFacts = result?.facts?.length ? result.facts : facts;
  const displayCompany = result?.companyName || company;
  const byId = new Map(allFacts.map((f) => [f.id, f]));
  const citedIds = sg ? (sg.factIds?.length ? sg.factIds : (result?.retrieved ?? []).slice(0, 5)) : [];
  const cited = citedIds.map((id) => byId.get(id)).filter((f): f is PublicFact => Boolean(f));

  return (
    <>
      {/* 01 What are you after? */}
      <section className="pb-12 pt-10">
        <SectionHeading {...askHeading} />
        <div className="rounded-[32px] bg-white p-7 ring-1 ring-line sm:p-10">
          {result ? (
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.youSaid}</p>
                {engine && result.website && <p className="mt-2 font-display text-2xl font-bold">{result.companyName || result.website}</p>}
                {result.needs.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {result.needs.map((n) => (
                      <li key={n} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper">{n}</li>
                    ))}
                  </ul>
                )}
                {result.message.trim() && <p className="mt-4 max-w-3xl text-xl leading-relaxed text-ink">&ldquo;{result.message.trim()}&rdquo;</p>}
              </div>
              <button type="button" onClick={reset} className="shrink-0 self-start rounded-full border border-line px-5 py-3 font-display font-semibold text-ink hover:border-ink">
                {t.tryAgain}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="max-w-3xl text-xl leading-relaxed text-muted">{engine ? e.askIntro : t.askIntro}</p>
              {engine && (
                <label className="mt-8 block">
                  <span className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{e.websiteLabel}</span>
                  <input
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={website}
                    disabled={busy}
                    onChange={(ev) => setWebsite(ev.target.value)}
                    placeholder={e.websitePlaceholder}
                    className="mt-3 w-full rounded-2xl border border-line bg-paper px-5 py-4 font-display text-xl text-ink placeholder:text-[#a9a8a2] focus:border-ink focus:outline-none disabled:opacity-60"
                  />
                </label>
              )}
              <fieldset className="mt-8" disabled={busy}>
                <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{t.needLabel}</legend>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {needOptions.map((n) => {
                    const on = needs.includes(n);
                    return (
                      <button
                        key={n}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(n)}
                        className={`rounded-full px-5 py-3 text-base font-semibold transition ${on ? "bg-ink text-paper" : "bg-paper text-ink ring-1 ring-line hover:ring-ink"}`}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <label className="mt-8 block">
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{t.messageLabel}</span>
                <textarea
                  value={message}
                  disabled={busy}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder={t.messagePlaceholder}
                  className="mt-3 w-full resize-y rounded-2xl border border-line bg-paper px-5 py-4 text-lg text-ink placeholder:text-[#a9a8a2] focus:border-ink focus:outline-none disabled:opacity-60"
                />
              </label>
              {error && !busy && <p className="mt-4 font-medium text-accent-dark" role="alert">{error}</p>}
              {busy ? (
                <div className="mt-8">
                  <LoadingSteps steps={steps} step={step} />
                </div>
              ) : (
                <button type="submit" className="mt-8 rounded-full bg-ink px-8 py-4 font-display text-lg font-semibold text-paper transition hover:bg-accent hover:text-ink">
                  {engine ? e.submit : t.submit}
                </button>
              )}
            </form>
          )}
        </div>
      </section>

      {sg && result && (
        <div ref={resultsRef} key={result.id} className="scroll-mt-6">
          {result.source === "fallback" && engine && (
            <div className="rounded-2xl bg-ink px-5 py-3 text-center text-sm text-paper">{e.sampleNote}</div>
          )}
          {/* 02 Three starting ideas */}
          <section className="py-12">
            <SectionHeading {...s.concepts} />
            <p className="-mt-3 mb-8 max-w-3xl font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">{sg.headline}</p>
            <div className="grid gap-5 lg:grid-cols-3">
              {sg.concepts.map((c, i) => (
                <article key={i} className="rise flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line sm:p-8" style={{ animationDelay: `${i * 90}ms` }}>
                  <span className="font-display text-sm font-semibold text-accent-dark">Idea {i + 1}</span>
                  <h3 className="mt-2 font-display text-3xl font-bold leading-tight">{c.name}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink">{c.idea}</p>
                  <dl className="mt-6 space-y-5 border-t border-line pt-6">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{content.playbook.conceptLabels.howTheyTakePart}</dt>
                      <dd className="mt-1.5 text-base leading-relaxed text-ink">{c.howTheyTakePart}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{content.playbook.conceptLabels.whyItFits}</dt>
                      <dd className="mt-1.5 text-base leading-relaxed text-ink">{c.whyItFits}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            {/* Sources: small and collapsed by default */}
            {cited.length > 0 && (
              <details className="group mt-5 rounded-2xl bg-white/60 ring-1 ring-line open:bg-white">
                <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-3.5 text-sm [&::-webkit-details-marker]:hidden">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper ring-1 ring-line">
                    <svg viewBox="0 0 12 12" className="h-3 w-3 transition group-open:rotate-90" aria-hidden>
                      <path d="M4.5 2.5L8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="font-medium text-ink">
                    {(engine && result.source === "ai" && !allFacts.some((f) => f.section !== "website") ? e.groundedSummary : t.groundedSummary)
                      .replace("{cited}", String(cited.length))
                      .replace("{total}", String(allFacts.length))}
                  </span>
                  <span className="ml-auto font-semibold text-accent-dark group-open:hidden">{t.groundedShow}</span>
                  <span className="ml-auto hidden font-semibold text-accent-dark group-open:inline">{t.groundedHide}</span>
                </summary>
                <ul className="grid gap-2 px-5 pb-5 md:grid-cols-2">
                  {cited.map((f) => (
                    <li key={f.id} className="flex gap-3 rounded-xl bg-paper/60 p-3 ring-1 ring-line">
                      <span className="mt-0.5 h-fit shrink-0 rounded-full bg-white px-2 py-0.5 font-display text-[10px] font-semibold uppercase tracking-[0.1em] text-accent-dark ring-1 ring-line">
                        {t.sectionLabels[f.section] ?? f.section}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm leading-relaxed text-ink">{f.fact}</p>
                        <a href={f.source} target="_blank" rel="noopener noreferrer" title={f.source} className="mt-1 block max-w-full truncate text-xs font-semibold text-muted underline-offset-2 hover:text-ink hover:underline">
                          {hostOf(f.source)} ↗
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>

          {/* 03 A first look */}
          <section className="py-12">
            <SectionHeading {...s.firstLook} />
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{content.playbook.firstLookCaption}</p>
                <p className="mt-2 font-display text-4xl font-bold leading-tight">{sg.mockPost.conceptName}</p>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{content.playbook.firstLookNote}</p>
              </div>
              <MockPost post={sg.mockPost} company={displayCompany} />
            </div>
          </section>

          {/* 04 Next step */}
          <section className="py-12">
            <div className="rounded-[32px] bg-ink px-8 py-14 text-paper sm:px-14 sm:py-16">
              <SectionHeading {...s.nextStep} light />
              <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                <div>
                  <p className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{t.nextStep.headline}</p>
                  <p className="mt-5 max-w-2xl text-xl leading-relaxed text-white/75">{t.nextStep.body}</p>
                  <ul className="mt-8 flex flex-wrap gap-3">
                    {t.nextStep.bullets.map((b) => (
                      <li key={b} className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/85">{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                  <SprintBooking target={engine ? { responseId: result.id } : { slug, responseId: result.id }} concepts={sg.concepts.map((c) => c.name)} buttonLabel={t.nextStep.bookButton} />
                  <ForwardButton />
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

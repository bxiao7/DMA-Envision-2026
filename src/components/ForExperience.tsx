"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/config/content";
import type { Suggestion } from "@/lib/types";
import { SectionHeading } from "./SectionHeading";
import { LoadingSteps } from "./LoadingSteps";
import { MockPost } from "./MockPost";
import { SprintBooking } from "./SprintBooking";
import { ForwardButton } from "./ForwardButton";

interface Result {
  id: string;
  needs: string[];
  message: string;
  suggestion: Suggestion;
  retrieved: string[];
}

export interface PublicFact {
  id: string;
  section: string;
  fact: string;
  source: string;
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ForExperience({
  slug,
  company,
  needOptions,
  stepMs,
  initial,
  facts,
}: {
  slug: string;
  company: string;
  needOptions: string[];
  stepMs: number;
  initial: Result | null;
  facts: PublicFact[];
}) {
  const t = content.forPage;
  const s = t.sections;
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

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (needs.length === 0 && !message.trim()) return setError(t.errorEmpty);
    setError(null);
    setBusy(true);
    setStep(0);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setStep((x) => Math.min(x + 1, t.loadingSteps.length - 1)), stepMs);

    const ctrl = new AbortController();
    const hardStop = setTimeout(() => ctrl.abort(), 70000);
    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, needs, message }),
        signal: ctrl.signal,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.suggestion) throw new Error();
      setResult({ id: json.id, needs, message, suggestion: json.suggestion, retrieved: json.retrievedIds ?? [] });
      window.history.replaceState(null, "", `${window.location.pathname}?r=${json.id}`);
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
    window.history.replaceState(null, "", window.location.pathname);
  }

  const sg = result?.suggestion;
  const byId = new Map(facts.map((f) => [f.id, f]));
  const citedIds = sg ? (sg.factIds?.length ? sg.factIds : (result?.retrieved ?? []).slice(0, 5)) : [];
  const cited = citedIds.map((id) => byId.get(id)).filter((f): f is PublicFact => Boolean(f));

  return (
    <>
      {/* 02 What are you after? */}
      <section className="py-12">
        <SectionHeading {...s.ask} />
        <div className="rounded-[32px] bg-white p-7 ring-1 ring-line sm:p-10">
          {result ? (
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.youSaid}</p>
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
              <p className="max-w-3xl text-xl leading-relaxed text-muted">{t.askIntro}</p>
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
                  <LoadingSteps steps={t.loadingSteps} step={step} />
                </div>
              ) : (
                <button type="submit" className="mt-8 rounded-full bg-ink px-8 py-4 font-display text-lg font-semibold text-paper transition hover:bg-accent hover:text-ink">
                  {t.submit}
                </button>
              )}
            </form>
          )}
        </div>
      </section>

      {sg && result && (
        <div ref={resultsRef} key={result.id} className="scroll-mt-6">
          {/* 03 The opportunity */}
          <section className="rise py-12">
            <SectionHeading {...s.opportunity} />
            <div className="rounded-[32px] bg-accent px-8 py-14 sm:px-14 sm:py-20">
              <p className="font-display text-xl font-semibold text-ink/75 sm:text-2xl">{sg.headline}</p>
              <p className="mt-4 max-w-5xl font-display text-3xl font-bold leading-[1.15] tracking-tight text-ink sm:text-[2.6rem]">{sg.opportunity}</p>
            </div>
          </section>

          {/* 04 Ideas */}
          <section className="py-12">
            <SectionHeading {...s.concepts} />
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
          </section>

          {/* Grounding: which research facts this answer was built from */}
          {cited.length > 0 && (
            <section className="pb-6">
              <div className="rounded-3xl border border-line bg-white/60 p-6 sm:p-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-xl font-bold">{t.groundedTitle}</h3>
                  <p className="text-sm text-muted">
                    {t.groundedStats
                      .replace("{total}", String(facts.length))
                      .replace("{retrieved}", String(result.retrieved.length || cited.length))
                      .replace("{cited}", String(cited.length))}
                  </p>
                </div>
                <ul className="mt-5 grid gap-3 md:grid-cols-2">
                  {cited.map((f) => (
                    <li key={f.id} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                      <span className="mt-0.5 h-fit shrink-0 rounded-full bg-paper px-2 py-0.5 font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-dark ring-1 ring-line">
                        {f.section}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm leading-relaxed text-ink">{f.fact}</p>
                        <a href={f.source} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-semibold text-muted underline-offset-2 hover:text-ink hover:underline">
                          {hostOf(f.source)}
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* 05 A first look */}
          <section className="py-12">
            <SectionHeading {...s.firstLook} />
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{content.playbook.firstLookCaption}</p>
                <p className="mt-2 font-display text-4xl font-bold leading-tight">{sg.mockPost.conceptName}</p>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{content.playbook.firstLookNote}</p>
              </div>
              <MockPost post={sg.mockPost} company={company} />
            </div>
          </section>

          {/* 06 Next step */}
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
                  <SprintBooking target={{ slug, responseId: result.id }} concepts={sg.concepts.map((c) => c.name)} buttonLabel={t.nextStep.bookButton} />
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

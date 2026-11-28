"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { content } from "@/config/content";

type Variant = "page" | "kiosk";

const ERRORS: Record<string, string> = {
  invalid_url: content.generator.errorInvalidUrl,
  social: content.generator.errorSocial,
  thin: content.generator.errorThin,
  generic: content.generator.errorGeneric,
};

export function Generator({ variant = "page", stepMs }: { variant?: Variant; stepMs: number }) {
  const router = useRouter();
  const kiosk = variant === "kiosk";
  const steps = content.generator.loadingSteps;
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  async function run(input: string) {
    setError(null);
    setBusy(true);
    setStep(0);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), stepMs);

    const ctrl = new AbortController();
    const hardStop = setTimeout(() => ctrl.abort(), 45000);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: input }),
        signal: ctrl.signal,
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.id) {
        setStep(steps.length);
        router.push(`/p/${json.id}?from=gen${kiosk ? "&kiosk=1" : ""}`);
        return; // keep loading state while navigating
      }
      setError(ERRORS[json.error] ?? ERRORS.generic);
    } catch {
      setError(ERRORS.generic);
    } finally {
      clearTimeout(hardStop);
    }
    if (timer.current) clearInterval(timer.current);
    setBusy(false);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!url.trim()) {
      setError(ERRORS.invalid_url);
      return;
    }
    run(url.trim());
  }

  const g = content.generator;
  const progress = busy ? Math.min(100, ((step + 1) / steps.length) * 100) : 0;

  return (
    <div className={kiosk ? "w-full max-w-5xl" : "w-full max-w-2xl"}>
      <form onSubmit={onSubmit} className="w-full" noValidate>
        <label htmlFor="company-url" className={`mb-3 block font-medium text-muted ${kiosk ? "text-2xl" : "text-sm uppercase tracking-[0.14em]"}`}>
          {g.inputLabel}
        </label>
        <div
          className={`flex flex-col gap-3 rounded-[28px] bg-white p-2 shadow-[0_1px_0_rgba(22,22,26,0.06),0_12px_40px_-16px_rgba(22,22,26,0.18)] ring-1 ring-line focus-within:ring-2 focus-within:ring-ink sm:flex-row ${kiosk ? "p-3" : ""}`}
        >
          <input
            id="company-url"
            type="text"
            inputMode="url"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={url}
            disabled={busy}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={g.inputPlaceholder}
            className={`min-w-0 flex-1 bg-transparent px-5 font-display text-ink placeholder:text-[#a9a8a2] focus:outline-none disabled:opacity-60 ${kiosk ? "py-6 text-4xl" : "py-4 text-xl"}`}
          />
          <button
            type="submit"
            disabled={busy}
            className={`shrink-0 rounded-[22px] bg-ink font-display font-semibold text-paper transition hover:bg-accent hover:text-ink disabled:cursor-wait disabled:bg-ink disabled:text-paper ${kiosk ? "px-10 py-6 text-3xl" : "px-7 py-4 text-lg"}`}
          >
            {busy ? g.buttonBusy : kiosk ? content.kiosk.button : g.button}
          </button>
        </div>
      </form>

      <div aria-live="polite" className="min-h-[1px]">
        {error && !busy && (
          <div className={`rise mt-5 rounded-2xl border border-line bg-white px-5 py-4 ${kiosk ? "text-2xl" : "text-base"}`}>
            <p className="text-ink">{error}</p>
            <button type="button" onClick={() => run("__sample__")} className="mt-2 font-semibold text-accent-dark underline underline-offset-4 hover:text-ink">
              {g.errorSampleCta}
            </button>
          </div>
        )}

        {busy && (
          <div className={`rise mt-8 ${kiosk ? "mt-12" : ""}`}>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out" style={{ width: `${progress}%` }} />
            </div>
            <ol className={`mt-6 space-y-3 ${kiosk ? "space-y-5 text-3xl" : "text-lg"}`}>
              {steps.map((label, i) => {
                const done = i < step;
                const current = i === step;
                return (
                  <li
                    key={label}
                    className={`flex items-center gap-3 font-display transition-opacity duration-500 ${i > step ? "opacity-25" : "opacity-100"}`}
                  >
                    <span className={`flex shrink-0 items-center justify-center rounded-full ${kiosk ? "h-9 w-9" : "h-6 w-6"} ${done ? "bg-ink text-paper" : current ? "bg-accent" : "bg-line"}`}>
                      {done ? (
                        <svg viewBox="0 0 16 16" className={kiosk ? "h-5 w-5" : "h-3.5 w-3.5"} aria-hidden>
                          <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : current ? (
                        <span className={`pulse-dot rounded-full bg-ink ${kiosk ? "h-3 w-3" : "h-2 w-2"}`} />
                      ) : null}
                    </span>
                    <span className={done ? "text-muted" : "text-ink"}>{label}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

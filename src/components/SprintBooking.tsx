"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/config/content";

export interface LeadTarget {
  playbookId?: string;
  slug?: string;
  responseId?: string;
}

export function SprintBooking({ target, concepts, buttonLabel }: { target: LeadTarget; concepts: string[]; buttonLabel?: string }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", role: "", email: "", concept: concepts[0] ?? "" });
  const firstField = useRef<HTMLInputElement>(null);
  const t = content.sprintForm;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    firstField.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.name.trim() || !form.role.trim() || !form.email.trim()) return setError(t.errorRequired);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError(t.errorEmail);
    setBusy(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...target, type: "sprint" }),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setError(t.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  const field =
    "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-lg text-ink placeholder:text-[#a9a8a2] focus:border-ink focus:outline-none";
  const label = "block text-sm font-semibold text-ink";

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setDone(false);
        }}
        className="rounded-full bg-accent px-8 py-4 font-display text-lg font-semibold text-ink transition hover:bg-paper"
      >
        {buttonLabel ?? content.playbook.nextStep.bookButton}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sprint-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="rise max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-7 text-ink sm:rounded-3xl sm:p-9">
            {done ? (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                  <svg viewBox="0 0 16 16" className="h-8 w-8" aria-hidden>
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h2 id="sprint-title" className="mt-6 font-display text-3xl font-bold">{t.confirmTitle}</h2>
                <p className="mx-auto mt-3 max-w-sm text-lg leading-relaxed text-muted">{t.confirmBody}</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-8 rounded-full bg-ink px-7 py-3.5 font-display font-semibold text-paper hover:bg-accent hover:text-ink"
                >
                  {t.confirmClose}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 id="sprint-title" className="font-display text-3xl font-bold">{t.title}</h2>
                <p className="mt-2 text-base leading-relaxed text-muted">{t.intro}</p>
                <div className="mt-6 space-y-4">
                  <label className={label}>
                    {t.nameLabel}
                    <input ref={firstField} className={field} value={form.name} autoComplete="name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </label>
                  <label className={label}>
                    {t.roleLabel}
                    <input className={field} value={form.role} placeholder={t.rolePlaceholder} autoComplete="organization-title" onChange={(e) => setForm({ ...form, role: e.target.value })} />
                  </label>
                  <label className={label}>
                    {t.emailLabel}
                    <input className={field} type="email" value={form.email} autoComplete="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </label>
                  <fieldset>
                    <legend className={label}>{t.conceptLabel}</legend>
                    <div className="mt-2 grid gap-2">
                      {[...concepts, t.conceptOther].map((c) => (
                        <label
                          key={c}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-base transition ${form.concept === c ? "border-ink bg-paper" : "border-line hover:border-[#c9c7bf]"}`}
                        >
                          <input type="radio" name="concept" value={c} checked={form.concept === c} onChange={() => setForm({ ...form, concept: c })} className="accent-[#ff7a45]" />
                          <span className="font-medium">{c}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
                {error && <p className="mt-4 text-base font-medium text-accent-dark" role="alert">{error}</p>}
                <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button type="button" onClick={() => setOpen(false)} className="rounded-full px-6 py-3.5 font-display font-semibold text-muted hover:text-ink">
                    {t.cancel}
                  </button>
                  <button type="submit" disabled={busy} className="rounded-full bg-ink px-7 py-3.5 font-display font-semibold text-paper hover:bg-accent hover:text-ink disabled:opacity-60">
                    {busy ? t.submitting : t.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

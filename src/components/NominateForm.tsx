"use client";

import { useState } from "react";
import { content } from "@/config/content";

export function NominateForm({ playbookId, slug }: { playbookId?: string; slug?: string }) {
  const [brandName, setBrandName] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const t = content.nominate;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!brandName.trim() || !website.trim()) return setState("error");
    setState("busy");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playbookId, slug, type: "nomination", brandName, website }),
      });
      if (!res.ok) throw new Error();
      setState("done");
      setBrandName("");
      setWebsite("");
    } catch {
      setState("error");
    }
  }

  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-[#a9a8a2] focus:border-ink focus:outline-none";
  return (
    <div className="rounded-3xl border border-line bg-white/60 p-7 sm:p-9">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <h3 className="font-display text-2xl font-bold">{t.title}</h3>
          <p className="mt-1 text-base text-muted">{t.body}</p>
        </div>
        {state === "done" ? (
          <p className="font-display text-lg font-semibold" role="status">{t.thanks}</p>
        ) : (
          <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]" noValidate>
            <input aria-label={t.brandLabel} placeholder={t.brandLabel} className={input} value={brandName} onChange={(e) => setBrandName(e.target.value)} />
            <input aria-label={t.websiteLabel} placeholder={t.websiteLabel} className={input} value={website} onChange={(e) => setWebsite(e.target.value)} />
            <button type="submit" disabled={state === "busy"} className="rounded-xl bg-ink px-6 py-3 font-display font-semibold text-paper hover:bg-accent hover:text-ink disabled:opacity-60">
              {t.submit}
            </button>
            {state === "error" && <p className="text-sm font-medium text-accent-dark sm:col-span-3" role="alert">{t.error}</p>}
          </form>
        )}
      </div>
    </div>
  );
}

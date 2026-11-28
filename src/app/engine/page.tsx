import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/config/content";
import { DEMO_DELAY_MS, DEMO_MODE, LIVE_STEP_MS } from "@/lib/config";
import { getResponse } from "@/lib/store";
import { Wordmark } from "@/components/Wordmark";
import { TopoPattern } from "@/components/TopoPattern";
import { ForExperience } from "@/components/ForExperience";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: `Envision Engine · Get a campaign idea for your brand`,
  description: content.engine.subhead,
};

type Props = { searchParams: Promise<{ r?: string }> };

/** Landing page for the LinkedIn ads: no prior research, the engine reads the visitor's site live. */
export default async function EnginePage({ searchParams }: Props) {
  const { r } = await searchParams;
  const e = content.engine;
  const existing = r ? getResponse(r) : undefined;
  const initial =
    existing && existing.slug.startsWith("engine:")
      ? {
          id: existing.id,
          needs: existing.needs,
          message: existing.message,
          suggestion: existing.suggestion,
          retrieved: existing.retrieved ?? [],
          source: existing.source,
          website: existing.website,
          companyName: existing.companyName,
          facts: existing.facts ?? [],
        }
      : null;
  const stepMs = DEMO_MODE ? Math.round(DEMO_DELAY_MS / e.loadingSteps.length) : LIVE_STEP_MS;

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark href="/engine" />
        <Link href="/how-it-works" className="font-display text-sm font-medium text-muted hover:text-ink">{e.howLink}</Link>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10">
        <section className="rise pt-6 sm:pt-10">
          <div className="relative overflow-hidden rounded-[28px] bg-forest p-8 text-paper sm:p-12">
            <TopoPattern className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] text-white/[0.10]" />
            <p className="relative font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">{e.eyebrow}</p>
            <h1 className="relative mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">{e.headline}</h1>
            <p className="relative mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{e.subhead}</p>
            <ul className="relative mt-6 flex flex-wrap gap-2">
              {e.trust.map((x) => (
                <li key={x} className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm font-medium text-white/85">{x}</li>
              ))}
            </ul>
          </div>
        </section>

        <ForExperience
          mode="engine"
          slug=""
          company=""
          needOptions={content.forPage.needOptions}
          stepMs={stepMs}
          initial={initial}
          facts={[]}
        />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>Uses only your public website and what you share here.</p>
          <p>{content.agencyName}</p>
        </div>
      </footer>
    </div>
  );
}

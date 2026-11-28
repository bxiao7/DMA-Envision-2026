import Link from "next/link";
import { content } from "@/config/content";
import { DEMO_DELAY_MS, DEMO_MODE, LIVE_STEP_MS } from "@/lib/config";
import { Generator } from "@/components/Generator";
import { Wordmark } from "@/components/Wordmark";
import { TopoPattern } from "@/components/TopoPattern";

export const dynamic = "force-dynamic";

export default function Studio() {
  const g = content.generator;
  const stepMs = DEMO_MODE ? Math.round(DEMO_DELAY_MS / g.loadingSteps.length) : LIVE_STEP_MS;
  const sections = Object.values(content.playbook.sections);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark />
        <span className="font-display text-sm font-medium text-muted">{content.toolName}</span>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-14 px-6 pb-16 pt-6 sm:px-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <section className="rise">
          <p className="mb-6 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent-dark">{g.eyebrow}</p>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl xl:text-7xl">{g.headline}</h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted">{g.subhead}</p>
          <div className="mt-10">
            <Generator stepMs={stepMs} />
          </div>
          <p className="mt-6 text-sm text-muted">{g.finePrint}</p>
        </section>

        <aside aria-hidden className="rise hidden lg:block" style={{ animationDelay: "120ms" }}>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[32px] bg-accent" />
            <div className="relative overflow-hidden rounded-[32px] bg-white p-8 ring-1 ring-line">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{content.playbook.preparedFor}</p>
              <p className="mt-1 font-display text-2xl font-bold">Your brand</p>
              <ul className="mt-6 space-y-3">
                {sections.map((s) => (
                  <li key={s.number} className="flex items-baseline gap-4 border-t border-line pt-3">
                    <span className="font-display text-sm font-semibold text-accent-dark">{s.number}</span>
                    <span className="font-display text-lg font-medium">{s.title}</span>
                  </li>
                ))}
              </ul>
              <div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-2xl bg-forest p-5 text-paper">
                <TopoPattern className="absolute inset-0 h-full w-full text-white/15" />
                <p className="relative text-xs font-semibold uppercase tracking-[0.16em] text-accent">A first look</p>
                <p className="relative mt-2 max-w-[14ch] font-display text-2xl font-bold leading-tight">Ideas people can join.</p>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <footer className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 text-sm text-muted sm:px-10">
        <Link href="/admin" className="hover:text-ink">© {content.agencyName}</Link>
        {DEMO_MODE && (
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {g.demoBadge}
          </span>
        )}
      </footer>
    </div>
  );
}

import type { Metadata } from "next";
import { content } from "@/config/content";
import { DEMO_DELAY_MS, DEMO_MODE, LIVE_STEP_MS } from "@/lib/config";
import { Generator } from "@/components/Generator";
import { Wordmark } from "@/components/Wordmark";
import { TopoPattern } from "@/components/TopoPattern";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: `Kiosk · ${content.toolName}` };

export default function KioskPage() {
  const k = content.kiosk;
  const stepMs = DEMO_MODE ? Math.round(DEMO_DELAY_MS / content.generator.loadingSteps.length) : LIVE_STEP_MS;
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <TopoPattern className="pointer-events-none absolute -right-40 -top-40 h-[900px] w-[900px] text-ink/[0.05]" />
      <header className="relative flex items-center justify-between px-12 py-10">
        <div className="scale-150 origin-left">
          <Wordmark href="/kiosk" />
        </div>
        <span className="font-display text-xl font-semibold text-muted">{k.eyebrow}</span>
      </header>
      <main className="relative flex flex-1 flex-col justify-center px-12 pb-20">
        <h1 className="max-w-6xl font-display text-7xl font-bold leading-[0.98] tracking-tight xl:text-8xl">{k.headline}</h1>
        <p className="mt-8 max-w-3xl text-3xl leading-snug text-muted">{k.subhead}</p>
        <div className="mt-14">
          <Generator variant="kiosk" stepMs={stepMs} />
        </div>
      </main>
    </div>
  );
}

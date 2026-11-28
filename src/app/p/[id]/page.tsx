import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/config/content";
import { getPlaybook } from "@/lib/store";
import { Wordmark } from "@/components/Wordmark";
import { MockPost } from "@/components/MockPost";
import { ForwardButton } from "@/components/ForwardButton";
import { SprintBooking } from "@/components/SprintBooking";
import { NominateForm } from "@/components/NominateForm";
import { ViewTracker } from "@/components/ViewTracker";
import { KioskReset } from "@/components/KioskReset";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ kiosk?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const rec = getPlaybook(id);
  return { title: rec ? `${rec.data.company} · ${content.toolName} by ${content.agencyName}` : content.toolName };
}

function shortSource(url: string) {
  try {
    const u = new URL(url);
    const path = u.pathname.replace(/\/$/, "");
    const s = u.hostname.replace(/^www\./, "") + (path || "");
    return s.length > 42 ? `${s.slice(0, 40)}…` : s;
  } catch {
    return url;
  }
}

function SectionHeading({ number, title, light = false }: { number: string; title: string; light?: boolean }) {
  return (
    <div className="mb-8 flex items-baseline gap-5">
      <span className={`font-display text-lg font-semibold ${light ? "text-accent" : "text-accent-dark"}`}>{number}</span>
      <h2 className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-paper" : "text-ink"}`}>{title}</h2>
    </div>
  );
}

export default async function PlaybookPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { kiosk } = await searchParams;
  const rec = getPlaybook(id);
  if (!rec) notFound();

  const d = rec.data;
  const t = content.playbook;
  const s = t.sections;
  const isKiosk = kiosk === "1";

  return (
    <div className="min-h-screen">
      <ViewTracker id={rec.id} />
      {isKiosk && <KioskReset />}

      {rec.source === "fallback" && (
        <div className="bg-ink px-6 py-3 text-center text-sm text-paper">{t.fallbackBanner}</div>
      )}
      {rec.note && (
        <div className="border-b border-line bg-white px-6 py-3 text-center text-sm font-medium text-muted">{rec.note}</div>
      )}

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark href={isKiosk ? "/kiosk" : "/"} />
        <span className="hidden font-display text-sm font-medium text-muted sm:inline">{t.preparedBy}</span>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10">
        {/* Hero */}
        <section className="rise pb-16 pt-10 sm:pt-16">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted">{t.preparedFor}</p>
          <p className="mt-2 font-display text-2xl font-bold text-accent-dark sm:text-3xl">{d.company}</p>
          <h1 className="mt-6 max-w-5xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{d.headline}</h1>
        </section>

        {/* 01 What we noticed */}
        <section className="py-12">
          <SectionHeading {...s.noticed} />
          <div className="grid gap-5 md:grid-cols-3">
            {d.noticed.map((n, i) => (
              <article key={i} className="rise flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line" style={{ animationDelay: `${i * 80}ms` }}>
                <h3 className="font-display text-2xl font-bold leading-snug">{n.observation}</h3>
                <p className="mt-3 flex-1 text-lg leading-relaxed text-muted">{n.detail}</p>
                <a
                  href={n.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink ring-1 ring-line hover:ring-ink"
                >
                  <span className="uppercase tracking-[0.12em] text-accent-dark">{t.sourceLabel}</span>
                  <span className="text-muted">{shortSource(n.sourceUrl)}</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 02 The opportunity */}
        <section className="py-12">
          <SectionHeading {...s.opportunity} />
          <div className="rounded-[32px] bg-accent px-8 py-14 sm:px-14 sm:py-20">
            <p className="max-w-5xl font-display text-3xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl">{d.opportunity}</p>
          </div>
        </section>

        {/* 03 Three starting ideas */}
        <section className="py-12">
          <SectionHeading {...s.concepts} />
          <div className="grid gap-5 lg:grid-cols-3">
            {d.concepts.map((c, i) => (
              <article key={i} className="flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line sm:p-8">
                <span className="font-display text-sm font-semibold text-accent-dark">Idea {i + 1}</span>
                <h3 className="mt-2 font-display text-3xl font-bold leading-tight">{c.name}</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink">{c.idea}</p>
                <dl className="mt-6 space-y-5 border-t border-line pt-6">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.conceptLabels.howTheyTakePart}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-ink">{c.howTheyTakePart}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.conceptLabels.whyItFits}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-ink">{c.whyItFits}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        {/* 04 A first look */}
        <section className="py-12">
          <SectionHeading {...s.firstLook} />
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{t.firstLookCaption}</p>
              <p className="mt-2 font-display text-4xl font-bold leading-tight">{d.mockPost.conceptName}</p>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{t.firstLookNote}</p>
            </div>
            <MockPost post={d.mockPost} company={d.company} />
          </div>
        </section>

        {/* 05 Next step */}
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
                <SprintBooking target={{ playbookId: rec.id }} concepts={d.concepts.map((c) => c.name)} />
                <ForwardButton />
              </div>
            </div>
          </div>
        </section>

        {!isKiosk && (
          <section className="pt-6">
            <NominateForm playbookId={rec.id} />
          </section>
        )}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>{t.footer}</p>
          <p>
            {content.toolName} · {content.agencyName}
          </p>
        </div>
      </footer>
    </div>
  );
}

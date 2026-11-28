import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/config/content";
import { getCompany } from "@/config/research";
import { DEMO_DELAY_MS, DEMO_MODE, LIVE_STEP_MS } from "@/lib/config";
import { getResponse } from "@/lib/store";
import { Wordmark } from "@/components/Wordmark";
import { SectionHeading } from "@/components/SectionHeading";
import { ViewTracker } from "@/components/ViewTracker";
import { ForExperience } from "@/components/ForExperience";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ r?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCompany(slug);
  return { title: c ? `For ${c.company} · ${content.agencyName}` : content.agencyName };
}

function shortSource(url: string) {
  try {
    const u = new URL(url);
    const s = u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/$/, "");
    return s.length > 42 ? `${s.slice(0, 40)}…` : s;
  } catch {
    return url;
  }
}

export default async function ForCompanyPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { r } = await searchParams;
  const c = getCompany(slug);
  if (!c) notFound();

  const t = content.forPage;
  const existing = r ? getResponse(r) : undefined;
  const initial = existing && existing.slug === c.slug
    ? { id: existing.id, needs: existing.needs, message: existing.message, suggestion: existing.suggestion, retrieved: existing.retrieved ?? [] }
    : null;
  const stepMs = DEMO_MODE ? Math.round(DEMO_DELAY_MS / t.loadingSteps.length) : LIVE_STEP_MS;
  const recipient = [c.recipient?.name, c.recipient?.title].filter(Boolean).join(", ");

  return (
    <div className="min-h-screen">
      <ViewTracker id={`for:${c.slug}`} />
      {c.note && <div className="border-b border-line bg-white px-6 py-3 text-center text-sm font-medium text-muted">{c.note}</div>}

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark href={`/for/${c.slug}`} />
        <span className="hidden font-display text-sm font-medium text-muted sm:inline">{t.preparedBy}</span>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10">
        <section className="rise pb-12 pt-10 sm:pt-16">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted">
            {t.preparedFor} {recipient ? `${recipient}` : ""}
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-accent-dark sm:text-3xl">{c.company}</p>
          <h1 className="mt-6 max-w-5xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{c.headline}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted">{c.intro}</p>
        </section>

        <section className="py-12">
          <SectionHeading {...t.sections.noticed} />
          <div className="grid gap-5 md:grid-cols-3">
            {c.noticed.slice(0, 3).map((n, i) => (
              <article key={i} className="rise flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line" style={{ animationDelay: `${i * 80}ms` }}>
                <h3 className="font-display text-2xl font-bold leading-snug">{n.observation}</h3>
                <p className="mt-3 flex-1 text-lg leading-relaxed text-muted">{n.detail}</p>
                <a
                  href={n.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink ring-1 ring-line hover:ring-ink"
                >
                  <span className="uppercase tracking-[0.12em] text-accent-dark">{content.playbook.sourceLabel}</span>
                  <span className="text-muted">{shortSource(n.sourceUrl)}</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <ForExperience
          slug={c.slug}
          company={c.company}
          needOptions={c.needOptions?.length ? c.needOptions : t.needOptions}
          stepMs={stepMs}
          initial={initial}
          facts={c.facts.map(({ id, section, fact, source }) => ({ id, section, fact, source }))}
        />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>{t.footer}</p>
          <Link href="/how-it-works" className="hover:text-ink">{t.howItWorksLink}</Link>
        </div>
      </footer>
    </div>
  );
}

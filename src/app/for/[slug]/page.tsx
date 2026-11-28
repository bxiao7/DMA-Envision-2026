import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/config/content";
import { getCompany } from "@/config/research";
import { DEMO_DELAY_MS, DEMO_MODE, LIVE_STEP_MS } from "@/lib/config";
import { getResponse } from "@/lib/store";
import { Wordmark } from "@/components/Wordmark";
import { sourceHost } from "@/components/SourceLink";
import { ViewTracker } from "@/components/ViewTracker";
import { ForExperience } from "@/components/ForExperience";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ r?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCompany(slug);
  return { title: c ? `For ${c.company} · ${content.agencyName}` : content.agencyName };
}

/** Order the "Covers" chips appear in. */
const SECTION_ORDER = ["trigger", "product", "audience", "brand", "marketing", "community", "partnerships", "goals"];

export default async function ForCompanyPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { r } = await searchParams;
  const c = getCompany(slug);
  if (!c) notFound();

  const t = content.forPage;
  const existing = r ? getResponse(r) : undefined;
  const initial =
    existing && existing.slug === c.slug
      ? { id: existing.id, needs: existing.needs, message: existing.message, suggestion: existing.suggestion, retrieved: existing.retrieved ?? [] }
      : null;
  const stepMs = DEMO_MODE ? Math.round(DEMO_DELAY_MS / t.loadingSteps.length) : LIVE_STEP_MS;
  const recipient = [c.recipient?.name, c.recipient?.title].filter(Boolean).join(", ");

  // Research proof
  const sourceCount = new Set(c.facts.map((f) => sourceHost(f.source))).size;
  const present = new Set<string>(c.facts.map((f) => f.section));
  const covers = SECTION_ORDER.filter((s) => present.has(s)).map((s) => t.sectionLabels[s] ?? s);

  return (
    <div className="min-h-screen">
      <ViewTracker id={`for:${c.slug}`} />
      {c.note && <div className="border-b border-line bg-white px-6 py-3 text-center text-sm font-medium text-muted">{c.note}</div>}

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark href={`/for/${c.slug}`} />
        <span className="hidden font-display text-sm font-medium text-muted sm:inline">{t.preparedBy}</span>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10">
        {/* Research proof: short, so busy execs get to the question fast */}
        <section className="rise pb-4 pt-6 sm:pt-10">
          <div className="rounded-[28px] bg-white p-7 ring-1 ring-line sm:p-9">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {t.preparedFor} {recipient ? `${recipient} · ` : ""}
              <span className="text-accent-dark">{c.company}</span>
            </p>
            <div className="mt-4 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
              <div>
                <h1 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  {t.heroTitle.replace("{company}", c.company)}
                </h1>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{c.intro || t.defaultIntro}</p>
              </div>
              <dl className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-line">
                  <dt className="sr-only">{t.proofFacts}</dt>
                  <dd className="font-display text-3xl font-bold tabular-nums">{c.facts.length}</dd>
                  <p className="text-xs font-medium text-muted">{t.proofFacts}</p>
                </div>
                <div className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-line">
                  <dt className="sr-only">{t.proofSources}</dt>
                  <dd className="font-display text-3xl font-bold tabular-nums">{sourceCount}</dd>
                  <p className="text-xs font-medium text-muted">{t.proofSources}</p>
                </div>
                <div className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-line">
                  <dt className="sr-only">{t.proofDate}</dt>
                  <dd className="font-display text-base font-bold leading-tight">{c.researchedOn ?? "Recently"}</dd>
                  <p className="text-xs font-medium text-muted">{t.proofDate}</p>
                </div>
              </dl>
            </div>
            {covers.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                <span className="mr-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.coversLabel}</span>
                {covers.map((label) => (
                  <span key={label} className="rounded-full bg-paper px-3 py-1 text-sm font-medium text-ink ring-1 ring-line">
                    {label}
                  </span>
                ))}
              </div>
            )}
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

import Link from "next/link";
import { content } from "@/config/content";
import { enabledCompanies } from "@/config/research";
import { DEMO_MODE } from "@/lib/config";
import { Wordmark } from "@/components/Wordmark";

export const dynamic = "force-dynamic";

export default function Home() {
  const h = content.home;
  const companies = enabledCompanies();
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Wordmark />
        <nav className="flex items-center gap-6 font-display text-sm font-semibold text-muted">
          <Link href="/engine" className="hover:text-ink">Engine (LinkedIn)</Link>
          <Link href="/how-it-works" className="hover:text-ink">{h.howLink}</Link>
          <Link href="/admin" className="hover:text-ink">{h.adminLink}</Link>
          <Link href="/studio" className="hover:text-ink">{h.studioLink}</Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 pb-20 pt-8 sm:px-10">
        <section className="rise max-w-4xl">
          <p className="mb-6 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent-dark">{h.eyebrow}</p>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">{h.headline}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{h.subhead}</p>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-muted">{h.listTitle}</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {companies.map((c, i) => (
              <Link
                key={c.slug}
                href={`/for/${c.slug}`}
                className="rise group flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-ink"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <p className="text-sm text-muted">{c.website.replace(/^https?:\/\/(www\.)?/, "")}</p>
                <p className="mt-1 font-display text-3xl font-bold">{c.company}</p>
                {c.recipient?.name && (
                  <p className="mt-1 text-base text-muted">
                    For {c.recipient.name}
                    {c.recipient.title ? `, ${c.recipient.title}` : ""}
                  </p>
                )}
                <p className="mt-5 flex-1 text-lg leading-snug text-ink">{c.headline}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-accent-dark">
                  {h.openLabel}
                  <span aria-hidden className="transition group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 text-sm text-muted sm:px-10">
        <span>© {content.agencyName}</span>
        {DEMO_MODE && (
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {content.generator.demoBadge}
          </span>
        )}
      </footer>
    </div>
  );
}

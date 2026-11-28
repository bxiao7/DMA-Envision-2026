import { content } from "@/config/content";

/** Publisher name only (e.g. "cp24.com"), always one line, never wider than its card. */
export function sourceHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^(www|news|m)\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").split("/")[0];
  }
}

export function SourceLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={url}
      className="mt-6 inline-flex max-w-full items-center gap-2 self-start whitespace-nowrap rounded-full bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink ring-1 ring-line hover:ring-ink"
    >
      <span className="shrink-0 uppercase tracking-[0.12em] text-accent-dark">{content.playbook.sourceLabel}</span>
      <span className="min-w-0 truncate text-muted">{sourceHost(url)}</span>
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0 text-muted" aria-hidden>
        <path d="M4 2h6v6M10 2L3 9" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

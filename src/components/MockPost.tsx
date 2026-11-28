import { TopoPattern } from "./TopoPattern";
import type { PlaybookData } from "@/lib/types";

export function MockPost({ post, company }: { post: PlaybookData["mockPost"]; company: string }) {
  const handle = company.toLowerCase().replace(/[^a-z0-9]+/g, "");
  return (
    <figure className="mx-auto w-full max-w-[520px] overflow-hidden rounded-3xl bg-white ring-1 ring-line shadow-[0_24px_60px_-30px_rgba(22,22,26,0.35)]">
      <div className="flex items-center gap-3 px-5 py-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest font-display text-base font-bold text-paper">
          {company.charAt(0).toUpperCase()}
        </span>
        <div className="leading-tight">
          <p className="font-display text-[15px] font-semibold text-ink">{handle}</p>
          <p className="text-xs text-muted">{post.conceptName}</p>
        </div>
      </div>
      <div className="relative aspect-square overflow-hidden bg-forest text-paper">
        <TopoPattern className="absolute inset-0 h-full w-full text-white/[0.13]" />
        <div className="relative flex h-full flex-col justify-between p-8 sm:p-10">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">{post.eyebrow}</p>
          <p className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">{post.headline}</p>
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-white/60">
            <span>{company}</span>
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          </div>
        </div>
      </div>
      <figcaption className="px-5 py-4 text-[15px] leading-relaxed text-ink">
        <span className="font-semibold">{handle}</span> {post.caption}
      </figcaption>
    </figure>
  );
}

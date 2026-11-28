import Link from "next/link";
import { content } from "@/config/content";

export function Wordmark({ light = false, href = "/" }: { light?: boolean; href?: string }) {
  return (
    <Link href={href} className={`inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight ${light ? "text-paper" : "text-ink"}`}>
      <span aria-hidden className="inline-block h-3 w-3 rounded-full bg-accent" />
      {content.agencyName}
    </Link>
  );
}

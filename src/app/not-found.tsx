import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <Wordmark />
      <h1 className="font-display text-4xl font-bold">This playbook isn&apos;t here.</h1>
      <p className="max-w-md text-lg text-muted">The link may be mistyped, or the playbook was removed.</p>
      <Link href="/" className="rounded-full bg-ink px-7 py-3.5 font-display font-semibold text-paper hover:bg-accent hover:text-ink">
        Make a new playbook
      </Link>
    </div>
  );
}

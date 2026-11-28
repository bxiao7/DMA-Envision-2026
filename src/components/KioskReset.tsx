"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { content } from "@/config/content";

/** Floating bar on kiosk results: counts down, then returns to /kiosk. Any interaction restarts the timer. */
export function KioskReset() {
  const router = useRouter();
  const total = content.kiosk.resetAfterSeconds;
  const [left, setLeft] = useState(total);

  useEffect(() => {
    const bump = () => setLeft(total);
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, bump, { passive: true }));
    const iv = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, bump));
      clearInterval(iv);
    };
  }, [total]);

  useEffect(() => {
    if (left <= 0) router.push("/kiosk");
  }, [left, router]);

  return (
    <div className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-5 rounded-full bg-ink py-3 pl-7 pr-3 text-paper shadow-2xl">
      <span className="font-display text-lg">
        {content.kiosk.resetCountdown} <span className="tabular-nums font-semibold text-accent">{Math.max(0, left)}s</span>
      </span>
      <button type="button" onClick={() => router.push("/kiosk")} className="rounded-full bg-accent px-6 py-3 font-display text-lg font-semibold text-ink">
        {content.kiosk.resetLabel}
      </button>
    </div>
  );
}

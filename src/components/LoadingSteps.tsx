"use client";

/** Animated checklist used while the AI works. */
export function LoadingSteps({ steps, step, large = false }: { steps: string[]; step: number; large?: boolean }) {
  const progress = Math.min(100, ((step + 1) / steps.length) * 100);
  return (
    <div className="rise">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out" style={{ width: `${progress}%` }} />
      </div>
      <ol className={`mt-6 space-y-3 ${large ? "space-y-5 text-3xl" : "text-lg"}`}>
        {steps.map((label, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={label} className={`flex items-center gap-3 font-display transition-opacity duration-500 ${i > step ? "opacity-25" : "opacity-100"}`}>
              <span className={`flex shrink-0 items-center justify-center rounded-full ${large ? "h-9 w-9" : "h-6 w-6"} ${done ? "bg-ink text-paper" : current ? "bg-accent" : "bg-line"}`}>
                {done ? (
                  <svg viewBox="0 0 16 16" className={large ? "h-5 w-5" : "h-3.5 w-3.5"} aria-hidden>
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : current ? (
                  <span className={`pulse-dot rounded-full bg-ink ${large ? "h-3 w-3" : "h-2 w-2"}`} />
                ) : null}
              </span>
              <span className={done ? "text-muted" : "text-ink"}>{label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

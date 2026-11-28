export function SectionHeading({ number, title, light = false }: { number: string; title: string; light?: boolean }) {
  return (
    <div className="mb-8 flex items-baseline gap-5">
      <span className={`font-display text-lg font-semibold ${light ? "text-accent" : "text-accent-dark"}`}>{number}</span>
      <h2 className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-paper" : "text-ink"}`}>{title}</h2>
    </div>
  );
}

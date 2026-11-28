/** Subtle topographic contour lines, drawn as nested wobbly rings. */
function ring(cx: number, cy: number, r: number, wobble: number, seed: number) {
  const pts: string[] = [];
  const n = 28;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = r + Math.sin(a * 3 + seed) * wobble + Math.cos(a * 5 + seed * 1.7) * wobble * 0.5;
    pts.push(`${(cx + Math.cos(a) * k).toFixed(1)},${(cy + Math.sin(a) * k * 0.82).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
}

export function TopoPattern({ className = "" }: { className?: string }) {
  const paths: string[] = [];
  for (let i = 1; i <= 11; i++) paths.push(ring(330, 110, i * 26, 6 + i * 1.2, i * 0.6));
  for (let i = 1; i <= 7; i++) paths.push(ring(40, 380, i * 30, 5 + i, i * 0.9 + 2));
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={1} />
      ))}
    </svg>
  );
}

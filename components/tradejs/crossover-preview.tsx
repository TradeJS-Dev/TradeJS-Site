import report from '@/public/marketplace/reports/trading-signals.json';

// Render the two lines on the server. Keep the full replay data off the landing page.
export function CrossoverPreview() {
  const values = report.averages.slice(0, 96);
  const low = Math.min(...values.flat());
  const high = Math.max(...values.flat());
  const points = (column: number) => values.map((pair, i) => {
    const x = 440 * i / (values.length - 1);
    const y = 104 - 96 * (pair[column] - low) / (high - low || 1);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div aria-hidden="true" className="mt-4 font-mono text-[0.7rem]">
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        <span className="mr-auto text-muted-foreground">{report.symbol} · {report.interval}m</span>
        <span className="text-[#38bdf8]">SMA 9</span>
        <span className="text-[#fbbf24]">SMA 21</span>
      </div>
      <svg viewBox="0 0 440 112" className="mt-2 w-full" fill="none">
        <path stroke="var(--border)" d="M0 16H440 M0 56H440 M0 96H440" strokeDasharray="3 5" />
        <polyline stroke="#38bdf8" points={points(0)} strokeWidth="2.4" strokeLinejoin="round" />
        <polyline stroke="#fbbf24" points={points(1)} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

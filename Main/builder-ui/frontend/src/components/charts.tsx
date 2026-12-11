/** Small dependency-free SVG charts used on dashboards. */
export function LineChart({ data, compare, labels, height = 180, max = 600 }: { data: number[]; compare?: number[]; labels: string[]; height?: number; max?: number }) {
  const W = 560, H = 170, x0 = 30, y0 = 150, top = 20;
  const pt = (v: number, i: number, arr: number[]) => [x0 + (i * (W - x0)) / (arr.length - 1), y0 - (v / max) * (y0 - top)] as const;
  const path = (arr: number[]) => arr.map((v, i) => (i ? "L" : "M") + pt(v, i, arr).join(" ")).join(" ");
  const last = pt(data[data.length - 3], data.length - 3, data);
  return (
    <svg viewBox={`0 0 ${W} ${H + 16}`} style={{ width: "100%", height }} fontFamily="var(--font-jakarta)" role="img" aria-label="Line chart">
      <defs><linearGradient id="lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C3AED" stopOpacity=".18" /><stop offset="1" stopColor="#7C3AED" stopOpacity="0" /></linearGradient></defs>
      {[20, 65, 110, 150].map((y) => <line key={y} x1={x0} x2={W} y1={y} y2={y} stroke="#EFEDF5" />)}
      {[max, (max * 2) / 3, max / 3, 0].map((v, i) => <text key={i} x={0} y={[23, 68, 113, 153][i]} fontSize="9" fill="#9A97AE">{Math.round(v)}</text>)}
      {labels.map((l, i) => <text key={l} x={x0 + (i * (W - x0 - 40)) / (labels.length - 1)} y={H + 2} fontSize="9" fill="#9A97AE">{l}</text>)}
      <path d={`${path(data)} L${W} ${y0} L${x0} ${y0}Z`} fill="url(#lc)" />
      <path d={path(data)} fill="none" stroke="#7C3AED" strokeWidth="2.2" strokeLinejoin="round" />
      {compare && <path d={path(compare)} fill="none" stroke="#C4B5FD" strokeWidth="1.6" strokeDasharray="4 4" />}
      <circle cx={last[0]} cy={last[1]} r="4.5" fill="#fff" stroke="#7C3AED" strokeWidth="2.2" />
    </svg>
  );
}

export function Bars({ data, data2, height = 190, budget }: { data: number[]; data2?: number[]; height?: number; budget?: number }) {
  const W = 600, y0 = 150, scale = 0.86;
  const bw = (W - 40) / data.length;
  return (
    <svg viewBox="0 0 600 170" style={{ width: "100%", height }} role="img" aria-label="Bar chart" fontFamily="var(--font-jakarta)">
      {[20, 85, 150].map((y) => <line key={y} x1="20" x2="600" y1={y} y2={y} stroke="#EFEDF5" />)}
      {budget && <><line x1="20" x2="600" y1={y0 - budget * scale} y2={y0 - budget * scale} stroke="#F59E0B" strokeDasharray="5 4" strokeWidth="1.5" /><text x="530" y={y0 - budget * scale - 5} fontSize="9" fill="#D97706">Daily budget</text></>}
      {data.map((v, i) => {
        const x = 30 + i * bw;
        const v2 = data2?.[i];
        return (
          <g key={i}>
            <rect x={x} y={y0 - v * scale} width={data2 ? bw * 0.38 : bw * 0.6} height={v * scale} rx="2" fill="#7C3AED" />
            {v2 !== undefined && <rect x={x + bw * 0.42} y={y0 - v2 * scale} width={bw * 0.38} height={v2 * scale} rx="2" fill="#C4B5FD" />}
          </g>
        );
      })}
    </svg>
  );
}

export function HBar({ label, value, pct, color = "#7C3AED", width = 120 }: { label: React.ReactNode; value: string; pct: number; color?: string; width?: number }) {
  return (
    <div className="row g10 sm" style={{ padding: "5px 0" }}>
      <span style={{ width }}>{label}</span>
      <div className="f1 pbar" style={{ height: 8 }}><div style={{ width: `${pct}%`, background: color }} /></div>
      <b style={{ width: 50, textAlign: "right" }}>{value}</b>
    </div>
  );
}

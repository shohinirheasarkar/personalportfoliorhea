/* Small schematic figures drawn in the page's own ink, for projects
   that have no figure of their own to show. All use a 480 × 270 canvas
   so they fill the same 16:9 frame as the paper figures. */

const INK = "#262626";
const MUTED = "#7a756c";
const BLUE = "#24427f";
const PALE = "#d3dae8";
const TRACK = "#eeece6";

const label = { fontSize: 18, fill: MUTED, fontStyle: "italic" as const };

function ThesisFigure() {
  const rows = [
    { label: "No one dissents", value: 79, hollow: 0 },
    { label: "One agent says no", value: 64, hollow: 1 },
    { label: "One says no, with a reason", value: 53, hollow: 1 },
  ];
  const x0 = 112;
  const W = 290;
  return (
    <svg viewBox="0 0 460 250" role="img" aria-labelledby="thesis-fig-t">
      <title id="thesis-fig-t">
        Share of agents that went along with the group: 79% with no dissent, 64% with one dissent, 53% with a reasoned dissent
      </title>
      {rows.map((r, i) => {
        const y = 6 + i * 80;
        const w = (r.value / 100) * W;
        return (
          <g key={r.label}>
            {[0, 1, 2, 3, 4].map((k) => (
              <circle
                key={k}
                cx={14 + k * 19}
                cy={y + 41}
                r={6.5}
                fill={r.hollow && k === 4 ? "#fff" : INK}
                stroke={r.hollow && k === 4 ? BLUE : INK}
                strokeWidth={1.8}
              />
            ))}
            <text x={x0} y={y + 18} {...label}>
              {r.label}
            </text>
            <rect x={x0} y={y + 28} width={W} height={26} fill={TRACK} />
            <rect x={x0} y={y + 28} width={w} height={26} fill={i === 0 ? INK : BLUE} />
            <text x={x0 + w + 9} y={y + 47} fontSize={22} fill={INK} fontWeight={700}>
              {r.value}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* deterministic pseudo-random numbers */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function GtpsFigure() {
  const r = rand(7);
  const pts = Array.from({ length: 54 }, (_, i) => {
    const persistent = i % 2 === 0;
    const cx = persistent ? 300 : 175;
    const cy = persistent ? 100 : 140;
    return { x: cx + (r() - 0.5) * 230, y: cy + (r() - 0.5) * 140, persistent };
  });
  const q = { x: 246, y: 118 };
  const near = pts
    .map((p) => ({ ...p, d: Math.hypot(p.x - q.x, p.y - q.y) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 6);
  return (
    <svg viewBox="0 0 480 270" role="img" aria-labelledby="gtps-fig-t">
      <title id="gtps-fig-t">A new patient and its nearest past patients in a learned embedding</title>
      <circle cx={q.x} cy={q.y} r={near[near.length - 1].d + 8} fill="none" stroke={PALE} strokeDasharray="4 4" />
      {near.map((p, i) => (
        <line key={i} x1={q.x} y1={q.y} x2={p.x} y2={p.y} stroke={BLUE} strokeWidth={1.4} />
      ))}
      {pts.map((p, i) =>
        p.persistent ? (
          <circle key={i} cx={p.x} cy={p.y} r={4.4} fill={INK} />
        ) : (
          <circle key={i} cx={p.x} cy={p.y} r={4.2} fill="#fff" stroke={INK} strokeWidth={1.4} />
        ),
      )}
      <circle cx={q.x} cy={q.y} r={9} fill="#fff" stroke={BLUE} strokeWidth={2.6} />
      <circle cx={q.x} cy={q.y} r={3} fill={BLUE} />
      <g {...label}>
        <circle cx={18} cy={252} r={4.4} fill={INK} />
        <text x={28} y={257}>pain persisted</text>
        <circle cx={168} cy={252} r={4.2} fill="#fff" stroke={INK} strokeWidth={1.4} />
        <text x={178} y={257}>resolved</text>
        <circle cx={282} cy={252} r={6} fill="#fff" stroke={BLUE} strokeWidth={2.2} />
        <text x={294} y={257}>new patient</text>
      </g>
    </svg>
  );
}

function TelescopeFigure() {
  const r = rand(5);
  const cx = 240;
  const cy = 236;
  const R = 210;
  const targets = Array.from({ length: 30 }, () => {
    const a = Math.PI * (0.1 + r() * 0.8);
    const d = R * (0.28 + r() * 0.66);
    return { x: cx - Math.cos(a) * d, y: cy - Math.sin(a) * d * 0.98 };
  });
  // a sweep from east to west, as the agent might choose
  const chosen = [...targets.keys()]
    .sort((a, b) => targets[a].x - targets[b].x)
    .filter((_, i) => i % 5 === 1)
    .slice(0, 6);
  return (
    <svg viewBox="0 0 480 270" role="img" aria-labelledby="tel-fig-t">
      <title id="tel-fig-t">A sky dome with candidate targets and the sequence of pointings the agent chose</title>
      {[0.36, 0.68, 1].map((f) => (
        <path
          key={f}
          d={`M ${cx - R * f} ${cy} A ${R * f} ${R * f} 0 0 1 ${cx + R * f} ${cy}`}
          fill="none"
          stroke={PALE}
          strokeWidth={1.2}
        />
      ))}
      {[30, 60, 90, 120, 150].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={cx}
            y1={cy}
            x2={cx - Math.cos(a) * R}
            y2={cy - Math.sin(a) * R}
            stroke={PALE}
            strokeWidth={1.2}
          />
        );
      })}
      <line x1={14} x2={466} y1={cy} y2={cy} stroke={MUTED} strokeWidth={1} />
      {targets.map((t, i) => (
        <circle key={i} cx={t.x} cy={t.y} r={3.4} fill={MUTED} />
      ))}
      <polyline
        points={chosen.map((i) => `${targets[i].x},${targets[i].y}`).join(" ")}
        fill="none"
        stroke={BLUE}
        strokeWidth={2}
      />
      {chosen.map((i, k) => (
        <g key={i}>
          <circle cx={targets[i].x} cy={targets[i].y} r={11} fill="#fff" stroke={BLUE} strokeWidth={1.8} />
          <text
            x={targets[i].x}
            y={targets[i].y + 5}
            fontSize={14}
            textAnchor="middle"
            fill={BLUE}
            fontWeight={700}
          >
            {k + 1}
          </text>
        </g>
      ))}
      <text x={16} y={258} {...label}>
        horizon
      </text>
    </svg>
  );
}

function VqeFigure() {
  // Morse-like energy curve: steep wall, minimum, slow rise to a plateau
  const plot = { x0: 270, x1: 466, y0: 28, y1: 222 };
  const pts: { x: number; y: number }[] = [];
  for (let k = 0; k <= 80; k++) {
    const rr = 0.55 + (k / 80) * 2.6;
    const e = Math.pow(1 - Math.exp(-1.7 * (rr - 1.1)), 2) - 1; // −1 at minimum
    if (e > 0.9) continue;
    pts.push({
      x: plot.x0 + ((rr - 0.55) / 2.6) * (plot.x1 - plot.x0),
      y: plot.y0 + ((0.9 - e) / 1.9) * (plot.y1 - plot.y0 - 10),
    });
  }
  return (
    <svg viewBox="0 0 480 270" role="img" aria-labelledby="vqe-fig-t">
      <title id="vqe-fig-t">The VQE loop between a quantum computer and a classical optimizer, and the energy curve it traces</title>
      <defs>
        <marker id="vqe-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={BLUE} />
        </marker>
      </defs>
      <g fontSize={16} fill={INK}>
        <rect x={14} y={40} width={176} height={48} fill="#fff" stroke={INK} strokeWidth={1.2} />
        <text x={102} y={69} textAnchor="middle">quantum computer</text>
        <rect x={14} y={170} width={176} height={48} fill="#fff" stroke={INK} strokeWidth={1.2} />
        <text x={102} y={199} textAnchor="middle">classical optimizer</text>
      </g>
      <g fill="none" stroke={BLUE} strokeWidth={1.8} markerEnd="url(#vqe-arrow)">
        <path d="M 170 90 C 205 115, 205 145, 170 168" />
        <path d="M 34 168 C 0 145, 0 115, 34 92" />
      </g>
      <g {...label}>
        <text x={204} y={134}>energy</text>
        <text x={20} y={134} textAnchor="start">θ</text>
      </g>
      <line x1={plot.x0} y1={plot.y0 - 8} x2={plot.x0} y2={plot.y1} stroke={MUTED} strokeWidth={1} />
      <line x1={plot.x0} y1={plot.y1} x2={plot.x1} y2={plot.y1} stroke={MUTED} strokeWidth={1} />
      <polyline points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={INK} strokeWidth={2} />
      {pts
        .filter((_, i) => i % 8 === 3)
        .map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={4} fill="#fff" stroke={BLUE} strokeWidth={1.8} />
        ))}
      <g {...label}>
        <text x={(plot.x0 + plot.x1) / 2} y={248} textAnchor="middle">
          interatomic distance
        </text>
        <text x={plot.x0 - 8} y={plot.y0 + 4} textAnchor="end">
          E
        </text>
      </g>
    </svg>
  );
}

export function DrawnFigure({ name }: { name: "thesis" | "gtps" | "telescope" | "vqe" }) {
  switch (name) {
    case "thesis":
      return <ThesisFigure />;
    case "gtps":
      return <GtpsFigure />;
    case "telescope":
      return <TelescopeFigure />;
    case "vqe":
      return <VqeFigure />;
  }
}

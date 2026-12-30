/* Explainer figures for each project, drawn in the page's own ink.
   Each one should make sense to someone with no technical background:
   a few shapes, a few words, one idea. All share a 480 × 270 canvas. */

import type { FigureName } from "@/data/cv";

import s from "./minimal.module.css";

const INK = "#2a2723";
const MUTED = "#857e72";
const BLUE = "#2b4a86";
const PALE = "#d9dfeb";
const SOFT = "#ece7dc";
const RED = "#9b3b32";

const T = { fill: INK, fontSize: 21 };
const L = { fill: MUTED, fontSize: 19, fontStyle: "italic" as const };

function Svg({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 270" role="img" aria-label={title}>
      {children}
    </svg>
  );
}

function Arrow({ x1, y1, x2, y2, color = INK }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 9;
  const p1 = `${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)}`;
  const p2 = `${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}`;
  return (
    <g stroke={color} fill={color} strokeWidth={1.8}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} stroke="none" />
    </g>
  );
}

/** A small robot head: rounded square with two eyes. */
function Bot({ x, y, color, hollow, delay = 0 }: { x: number; y: number; color: string; hollow?: boolean; delay?: number }) {
  return (
    <g className={s.bob} style={{ animationDelay: `${delay}s` }}>
      <line x1={x} y1={y - 17} x2={x} y2={y - 23} stroke={color} strokeWidth={1.8} />
      <circle cx={x} cy={y - 25} r={2.6} fill={color} />
      <rect x={x - 15} y={y - 17} width={30} height={26} rx={7} fill={hollow ? "#fff" : color} stroke={color} strokeWidth={2} />
      <circle cx={x - 6} cy={y - 5} r={2.6} fill={hollow ? color : "#fff"} />
      <circle cx={x + 6} cy={y - 5} r={2.6} fill={hollow ? color : "#fff"} />
    </g>
  );
}

function Bubble({ x, y, text, color }: { x: number; y: number; text: string; color: string }) {
  return (
    <g>
      <rect x={x - 18} y={y - 16} width={36} height={24} rx={8} fill="#fff" stroke={color} strokeWidth={1.6} />
      <polygon points={`${x - 4},${y + 8} ${x + 4},${y + 8} ${x},${y + 14}`} fill={color} />
      <text x={x} y={y + 2} textAnchor="middle" fontSize={16} fontWeight={700} fill={color}>
        {text}
      </text>
    </g>
  );
}

function Person({ x, y, color = INK, hollow }: { x: number; y: number; color?: string; hollow?: boolean }) {
  return (
    <g fill={hollow ? "#fff" : color} stroke={color} strokeWidth={2}>
      <circle cx={x} cy={y - 14} r={8} />
      <path d={`M ${x - 13} ${y + 12} Q ${x - 13} ${y - 3} ${x} ${y - 3} Q ${x + 13} ${y - 3} ${x + 13} ${y + 12} Z`} />
    </g>
  );
}

/* ---------- 1. Peer pressure among agents ---------- */
function Thesis() {
  const xs = [36, 78, 120, 162, 204];
  return (
    <Svg title="Four AI agents say yes and one says no. Afterwards, the one who said no usually switches to yes.">
      <text x={120} y={30} textAnchor="middle" {...L}>
        One agent disagrees…
      </text>
      {xs.map((x, i) => (
        <g key={x}>
          <Bubble x={x} y={92} text={i === 4 ? "No" : "Yes"} color={i === 4 ? RED : BLUE} />
          <Bot x={x} y={150} color={i === 4 ? RED : BLUE} delay={i * 0.3} />
        </g>
      ))}
      <Arrow x1={226} y1={130} x2={258} y2={130} color={MUTED} />
      <text x={370} y={30} textAnchor="middle" {...L}>
        …then gives in
      </text>
      {xs.map((x, i) => (
        <g key={`r${x}`}>
          {i === 4 ? (
            <>
              <Bubble x={x + 246} y={92} text="No" color={RED} />
              <g className={s.flip}>
                <Bubble x={x + 246} y={92} text="Yes" color={BLUE} />
              </g>
            </>
          ) : (
            <Bubble x={x + 246} y={92} text="Yes" color={BLUE} />
          )}
          <Bot x={x + 246} y={150} color={i === 4 ? RED : BLUE} delay={0.15 + i * 0.3} />
        </g>
      ))}
      <text x={240} y={206} textAnchor="middle" fontSize={24} fontWeight={700} fill={INK}>
        16 out of 28 times
      </text>
      <text x={240} y={240} textAnchor="middle" {...L} fontSize={18}>
        Is the dissenting agent actually convinced,
      </text>
      <text x={240} y={262} textAnchor="middle" {...L} fontSize={18}>
        or just going along with the majority?
      </text>
    </Svg>
  );
}

/* ---------- 2. Think earlier, not longer ---------- */
function Think() {
  const row = (y: number, label: string, thinkW: number, ok: boolean) => (
    <g>
      <text x={14} y={y - 18} {...T} fontWeight={700}>
        {label}
      </text>
      <rect x={14} y={y - 8} width={thinkW} height={26} rx={5} fill={SOFT} stroke={MUTED} strokeDasharray="4 3" />
      <text x={14 + thinkW / 2} y={y + 10} textAnchor="middle" {...L} fontSize={18}>
        {thinkW > 100 ? "thinking…" : "think"}
      </text>
      {Array.from({ length: ok ? 6 : 1 }).map((_, k) => (
        <Arrow key={k} x1={24 + thinkW + k * 36} y1={y + 5} x2={50 + thinkW + k * 36} y2={y + 5} color={BLUE} />
      ))}
      {ok ? (
        <text x={466} y={y + 12} textAnchor="end" fontSize={20} fontWeight={700} fill={BLUE}>
          made it ✓
        </text>
      ) : (
        <g>
          <g>
          <rect x={360} y={y - 6} width={44} height={20} rx={6} fill={RED} />
          <circle cx={370} cy={y + 16} r={4.5} fill={INK} />
          <circle cx={394} cy={y + 16} r={4.5} fill={INK} />
          </g>
          <text x={466} y={y + 12} textAnchor="end" fontSize={20} fontWeight={700} fill={RED}>
            hit ✗
          </text>
        </g>
      )}
    </g>
  );
  return (
    <Svg title="Thinking for a long time gets the AI hit by a car. Thinking briefly, early, lets it cross safely.">
      <text x={240} y={26} textAnchor="middle" {...L}>
        The cars keep moving while the AI thinks
      </text>
      {row(92, "Think longer", 300, false)}
      {row(190, "Think earlier", 70, true)}
      <Arrow x1={14} y1={252} x2={466} y2={252} color={MUTED} />
      <text x={466} y={242} textAnchor="end" {...L} fontSize={17}>
        time
      </text>
    </Svg>
  );
}

/* ---------- 3. Memory: check or fix ---------- */
function Memory() {
  return (
    <Svg title="An assistant's note says the user lives in Boston, but they moved to Seattle. It can check every time it is asked, or fix the note once.">
      <rect x={136} y={6} width={208} height={86} rx={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <text x={150} y={30} {...L} fontSize={17}>
        assistant’s note
      </text>
      <text x={150} y={58} {...T}>
        Lives in Boston
      </text>
      <line x1={220} y1={51} x2={283} y2={51} stroke={RED} strokeWidth={2.4} />
      <text x={226} y={84} fontSize={20} fontWeight={700} fill={RED}>
        → Seattle
      </text>
      <Arrow x1={200} y1={98} x2={124} y2={130} color={MUTED} />
      <Arrow x1={280} y1={98} x2={356} y2={130} color={MUTED} />
      <text x={120} y={156} textAnchor="middle" {...T} fontWeight={700}>
        Check every time
      </text>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} transform={`translate(${46 + k * 30} 176)`} stroke={BLUE} strokeWidth={2.2} fill="none">
          <circle cx={9} cy={9} r={8} />
          <line x1={15} y1={15} x2={22} y2={22} />
        </g>
      ))}
      <text x={120} y={228} textAnchor="middle" {...L} fontSize={18}>
        small cost, over and over
      </text>
      <text x={360} y={156} textAnchor="middle" {...T} fontWeight={700}>
        Fix the note once
      </text>
      <g transform="translate(344 178) rotate(30)">
        <rect x={0} y={0} width={34} height={10} rx={2} fill={BLUE} />
        <polygon points="34,0 44,5 34,10" fill={INK} />
      </g>
      <text x={360} y={228} textAnchor="middle" {...L} fontSize={18}>
        bigger cost, one time
      </text>
      <text x={240} y={260} textAnchor="middle" fontSize={18} fill={INK}>
        The best choice depends on how often it will be asked.
      </text>
    </Svg>
  );
}

/* ---------- 4. Ground station siting ---------- */
function Ground() {
  return (
    <Svg title="A satellite dish's view of a satellite is blocked by a tall tree. The model predicts how tall the tree and nearby buildings are.">
      <line x1={0} y1={226} x2={480} y2={226} stroke={MUTED} strokeWidth={1.4} />
      <g transform="translate(410 40)">
        <rect x={-10} y={-8} width={20} height={16} fill={INK} />
        <rect x={-36} y={-5} width={22} height={10} fill={BLUE} />
        <rect x={14} y={-5} width={22} height={10} fill={BLUE} />
      </g>
      <g transform="translate(60 226)">
        <line x1={0} y1={0} x2={0} y2={-30} stroke={INK} strokeWidth={3} />
        <path d="M -24 -44 Q 0 -10 24 -50 Z" fill="#fff" stroke={INK} strokeWidth={2.4} />
      </g>
      <line className={s.dash} x1={68} y1={182} x2={392} y2={48} stroke={BLUE} strokeWidth={2} strokeDasharray="6 5" />
      <rect x={196} y={164} width={10} height={62} fill={INK} />
      <circle cx={201} cy={140} r={34} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <text x={192} y={150} fontSize={26} fontWeight={700} fill={RED}>
        ✗
      </text>
      <rect x={300} y={154} width={56} height={72} fill="#fff" stroke={INK} strokeWidth={2.2} />
      {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={310 + c * 24} y={166 + r * 24} width={12} height={12} fill={PALE} />))}
      <Arrow x1={254} y1={226} x2={254} y2={110} color={RED} />
      <text x={262} y={130} fontSize={20} fontWeight={700} fill={RED}>
        how tall?
      </text>
      <text x={240} y={256} textAnchor="middle" {...L}>
        predicted from geodata, without a physical site visit
      </text>
    </Svg>
  );
}

/* ---------- 5. Similar patients ---------- */
function Gtps() {
  const past = [
    { y: 58, outcome: "pain lasted", bad: true },
    { y: 130, outcome: "pain lasted", bad: true },
    { y: 202, outcome: "got better", bad: false },
  ];
  return (
    <Svg title="A new patient is matched with similar past patients; most of their pain lasted, so the model predicts it will last.">
      <g transform="translate(46 124) scale(1.25) translate(-46 -124)">
        <Person x={46} y={124} color={BLUE} />
      </g>
      <text x={46} y={176} textAnchor="middle" fontSize={20} fontWeight={700} fill={INK}>
        New
      </text>
      <text x={46} y={199} textAnchor="middle" fontSize={20} fontWeight={700} fill={INK}>
        patient
      </text>
      {past.map((p) => (
        <g key={p.y}>
          <line x1={76} y1={120} x2={140} y2={p.y - 4} stroke={MUTED} strokeWidth={1.6} />
          <Person x={160} y={p.y} hollow />
          <text x={182} y={p.y + 6} fontSize={20} fill={p.bad ? RED : BLUE}>
            {p.outcome}
          </text>
        </g>
      ))}
      <text x={210} y={256} textAnchor="middle" {...L} fontSize={18}>
        most similar past patients
      </text>
      <Arrow x1={304} y1={130} x2={334} y2={130} color={MUTED} />
      <rect x={342} y={78} width={128} height={104} rx={10} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <text x={406} y={106} textAnchor="middle" {...L} fontSize={17}>
        prediction
      </text>
      <text x={406} y={136} textAnchor="middle" fontSize={22} fontWeight={700} fill={RED}>
        likely
      </text>
      <text x={406} y={162} textAnchor="middle" fontSize={22} fontWeight={700} fill={RED}>
        to last
      </text>
    </Svg>
  );
}

/* ---------- 6. DualStream ---------- */
function DualStream() {
  const n = [
    { x: 70, y: 70 },
    { x: 190, y: 46 },
    { x: 140, y: 150 },
    { x: 290, y: 112 },
    { x: 410, y: 56 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [1, 3],
    [2, 3],
    [3, 4],
  ];
  return (
    <Svg title="Brain cells drawn as circles, with arrows showing which cells influence which, and a star-shaped helper cell whose slow signal is filtered out.">
      {edges.map(([a, b]) => {
        const A = n[a];
        const B = n[b];
        const d = Math.hypot(B.x - A.x, B.y - A.y);
        const ux = (B.x - A.x) / d;
        const uy = (B.y - A.y) / d;
        return <Arrow key={`${a}${b}`} x1={A.x + ux * 20} y1={A.y + uy * 20} x2={B.x - ux * 22} y2={B.y - uy * 22} color={BLUE} />;
      })}
      {n.map((c, i) => (
        <g key={i}>
          <circle cx={c.x} cy={c.y} r={17} fill="#fff" stroke={INK} strokeWidth={2.2} />
          {i === 1 || i === 3 ? <circle cx={c.x} cy={c.y} r={7} fill={BLUE} /> : null}
        </g>
      ))}
      <g transform="translate(400 170)">
        {Array.from({ length: 8 }).map((_, k) => {
          const a = (k * Math.PI) / 4;
          return <line key={k} x1={0} y1={0} x2={Math.cos(a) * 26} y2={Math.sin(a) * 26} stroke={MUTED} strokeWidth={2} strokeDasharray="3 3" />;
        })}
        <circle r={10} fill="#fff" stroke={MUTED} strokeWidth={2} strokeDasharray="3 3" />
      </g>
      <text x={400} y={220} textAnchor="middle" {...L} fontSize={17}>
        helper cell
      </text>
      <text x={14} y={226} {...T} fontWeight={700}>
        Who influences whom?
      </text>
      <text x={14} y={252} {...L}>
        while ignoring slow helper-cell signals
      </text>
    </Svg>
  );
}

/* ---------- 7. ARL pipeline ---------- */
function Arl() {
  return (
    <Svg title="Three steps: raw microscope video, then the activity of each brain cell over time, then a map of which cells influence which.">
      <rect x={14} y={60} width={120} height={90} rx={6} fill={INK} />
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={`t${k}`} x={22 + k * 23} y={66} width={10} height={7} fill="#fff" />
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={`b${k}`} x={22 + k * 23} y={137} width={10} height={7} fill="#fff" />
      ))}
      {[
        [44, 94],
        [90, 108],
        [66, 120],
        [106, 88],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={5} fill="#ffe9a8" />
      ))}
      <Arrow x1={142} y1={105} x2={170} y2={105} color={MUTED} />
      {[0, 1, 2].map((k) => (
        <polyline
          key={k}
          points={Array.from({ length: 14 })
            .map((_, i) => {
              const spike = (i + k * 3) % 6 === 2;
              return `${180 + i * 9},${80 + k * 28 - (spike ? 18 : 0)}`;
            })
            .join(" ")}
          fill="none"
          stroke={BLUE}
          strokeWidth={2}
        />
      ))}
      <Arrow x1={312} y1={105} x2={340} y2={105} color={MUTED} />
      {[
        [370, 70],
        [442, 80],
        [404, 140],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={13} fill="#fff" stroke={INK} strokeWidth={2} />
      ))}
      <Arrow x1={384} y1={72} x2={426} y2={78} color={BLUE} />
      <Arrow x1={376} y1={84} x2={396} y2={124} color={BLUE} />
      <g {...L} fontSize={18} textAnchor="middle">
        <text x={74} y={180}>microscope video</text>
        <text x={240} y={180}>each cell’s activity</text>
        <text x={405} y={180}>who affects whom</text>
      </g>
      <text x={240} y={236} textAnchor="middle" fontSize={22} fontWeight={700} fill={INK}>
        2 TB+ of video processed
      </text>
    </Svg>
  );
}

/* ---------- 8. Satellite parked vs working ---------- */
function Satellite() {
  const pts = "34,196 90,196 130,186 160,124 175,116 250,116 280,108 300,62 320,54 466,54";
  return (
    <Svg title="A satellite's height over time: low and flat while parked, then climbing to a higher working orbit. The model labels each stage.">
      <rect x={34} y={30} width={140} height={190} fill={SOFT} />
      <rect x={292} y={30} width={174} height={190} fill="#e6ecf5" />
      <line x1={34} y1={220} x2={466} y2={220} stroke={MUTED} />
      <line x1={34} y1={30} x2={34} y2={220} stroke={MUTED} />
      <polyline points={pts} fill="none" stroke={INK} strokeWidth={3} />
      <text x={104} y={64} textAnchor="middle" fontSize={20} fontWeight={700} fill={INK}>
        parked
      </text>
      <text x={380} y={96} textAnchor="middle" fontSize={20} fontWeight={700} fill={BLUE}>
        station keeping
      </text>
      <circle cx={302} cy={60} r={7} fill="#fff" stroke={RED} strokeWidth={2.4} />
      <line x1={296} y1={182} x2={301} y2={70} stroke={RED} strokeWidth={1.2} />
      <text x={290} y={198} textAnchor="end" fontSize={18} fill={RED}>
        changed state here
      </text>
      <text x={250} y={246} textAnchor="middle" {...L}>
        time →
      </text>
      <text x={40} y={22} {...L} fontSize={17}>
        height
      </text>
    </Svg>
  );
}

/* ---------- 9. Airport outline ---------- */
function Airport() {
  const outline = "150,90 260,62 330,88 360,150 300,196 190,206 132,160";
  return (
    <Svg title="An airport with a loose dashed box around it that also covers farms and houses, and a tight traced outline from the model.">
      {[
        [126, 60],
        [370, 66],
        [370, 214],
        [130, 214],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 10} y={y - 8} width={20} height={16} fill={SOFT} stroke={MUTED} />
          <polygon points={`${x - 13},${y - 8} ${x},${y - 18} ${x + 13},${y - 8}`} fill={MUTED} />
        </g>
      ))}
      <rect x={106} y={40} width={280} height={186} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="7 6" />
      <polygon points={outline} fill="#e6ecf5" stroke={BLUE} strokeWidth={3} />
      <line x1={170} y1={170} x2={320} y2={100} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <line x1={170} y1={170} x2={320} y2={100} stroke="#fff" strokeWidth={1.5} strokeDasharray="8 8" />
      <text x={106} y={30} {...L} fontSize={18}>
        rough box (also covers houses)
      </text>
      <text x={240} y={256} textAnchor="middle" fontSize={19} fontWeight={700} fill={BLUE}>
        our exact outline
      </text>
    </Svg>
  );
}

/* ---------- 10. Telescope ---------- */
function Telescope() {
  const stars = [
    [70, 150],
    [120, 70],
    [190, 120],
    [250, 50],
    [320, 100],
    [400, 60],
    [430, 150],
    [150, 180],
    [360, 170],
    [290, 168],
  ];
  const order = [0, 2, 3, 4, 5];
  return (
    <Svg title="A telescope under the night sky, with numbered stars showing the order the AI chose to look at them.">
      <rect x={0} y={0} width={480} height={228} fill="#1f2a44" rx={6} />
      {stars.map(([x, y], i) => (
        <circle key={i} className={s.twinkle} style={{ animationDelay: `${(i * 0.37) % 3}s` }} cx={x} cy={y} r={3} fill="#e8e2cf" />
      ))}
      <polyline points={order.map((i) => stars[i].join(",")).join(" ")} fill="none" stroke="#9fb6e3" strokeWidth={2} strokeDasharray="5 5" className={s.dash} />
      {order.map((i, k) => (
        <g key={i}>
          <circle cx={stars[i][0]} cy={stars[i][1]} r={13} fill="#1f2a44" stroke="#e8e2cf" strokeWidth={1.8} />
          <text x={stars[i][0]} y={stars[i][1] + 5} textAnchor="middle" fontSize={17} fontWeight={700} fill="#e8e2cf">
            {k + 1}
          </text>
        </g>
      ))}
      <g transform="translate(240 228)">
        <rect x={-30} y={-18} width={60} height={18} rx={8} fill="#e8e2cf" />
        <g transform="rotate(-35)">
          <rect x={-7} y={-58} width={16} height={50} rx={3} fill="#e8e2cf" />
        </g>
      </g>
      <text x={240} y={256} textAnchor="middle" {...L}>
        the AI picks what to look at next, all night
      </text>
    </Svg>
  );
}

/* ---------- 11. VQE ---------- */
function Vqe() {
  const plot = { x0: 290, x1: 466, y0: 52, y1: 206 };
  const pts: string[] = [];
  let min = { x: 0, y: 0 };
  for (let k = 0; k <= 60; k++) {
    const r = 0.6 + (k / 60) * 2.4;
    const e = Math.pow(1 - Math.exp(-1.7 * (r - 1.2)), 2) - 1;
    if (e > 0.8) continue;
    const x = plot.x0 + ((r - 0.6) / 2.4) * (plot.x1 - plot.x0);
    const y = plot.y0 + ((0.8 - e) / 1.8) * 108;
    pts.push(`${x},${y}`);
    if (y > min.y) min = { x, y };
  }
  return (
    <Svg title="A quantum computer measures energy and a regular computer improves the guess, back and forth, until they find the molecule's lowest-energy shape.">
      <rect x={16} y={40} width={196} height={54} rx={8} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <text x={114} y={64} textAnchor="middle" fontSize={18} fontWeight={700} fill={INK}>
        Quantum computer
      </text>
      <text x={114} y={84} textAnchor="middle" {...L} fontSize={15}>
        measures the energy
      </text>
      <rect x={16} y={176} width={196} height={54} rx={8} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <text x={114} y={200} textAnchor="middle" fontSize={18} fontWeight={700} fill={INK}>
        Regular computer
      </text>
      <text x={114} y={220} textAnchor="middle" {...L} fontSize={15}>
        improves the guess
      </text>
      <Arrow x1={160} y1={100} x2={160} y2={170} color={BLUE} />
      <Arrow x1={68} y1={170} x2={68} y2={100} color={BLUE} />
      <text x={114} y={140} textAnchor="middle" {...L} fontSize={15}>
        repeat
      </text>
      <line x1={plot.x0} y1={plot.y0 - 12} x2={plot.x0} y2={plot.y1} stroke={MUTED} />
      <line x1={plot.x0} y1={plot.y1} x2={plot.x1} y2={plot.y1} stroke={MUTED} />
      <polyline points={pts.join(" ")} fill="none" stroke={INK} strokeWidth={2.4} />
      <circle cx={min.x} cy={min.y} r={6} fill="#fff" stroke={RED} strokeWidth={2.4} />
      <text x={min.x + 12} y={min.y + 22} fontSize={15} fontWeight={700} fill={RED}>
        lowest energy
      </text>
      <text x={min.x + 12} y={min.y + 38} fontSize={14} fill={RED} fontStyle="italic">
        = most stable
      </text>
      <text x={(plot.x0 + plot.x1) / 2} y={232} textAnchor="middle" {...L} fontSize={15}>
        distance between atoms
      </text>
      <text x={plot.x0 + 6} y={plot.y0 - 18} {...L} fontSize={15}>
        energy
      </text>
    </Svg>
  );
}

export function DrawnFigure({ name }: { name: FigureName }) {
  switch (name) {
    case "thesis":
      return <Thesis />;
    case "think":
      return <Think />;
    case "memory":
      return <Memory />;
    case "ground":
      return <Ground />;
    case "gtps":
      return <Gtps />;
    case "dualstream":
      return <DualStream />;
    case "arl":
      return <Arl />;
    case "satellite":
      return <Satellite />;
    case "airport":
      return <Airport />;
    case "telescope":
      return <Telescope />;
    case "vqe":
      return <Vqe />;
  }
}

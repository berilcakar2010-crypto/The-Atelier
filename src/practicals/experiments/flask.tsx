import { Plot, pathFrom } from '../../components/Plot';
import { scoreByError, type RunCtx } from '../kit';
import { makePractical, type RunRecord } from '../PracticalLab';

/**
 * Filling vessels at a constant rate (related rates). For any vessel,
 * dV/dt = A(h)·dh/dt, so with constant inflow Q the level rises at
 * dh/dt = Q / A(h): fast where the vessel is narrow, slow where it is wide.
 */

export const Q = 20; // cm³/s
export const VESSELS = [
  { value: 0, label: 'Cylinder', H: 12, r: () => 4, probeH: 6 },
  { value: 1, label: 'Vase (widening)', H: 12, r: (h: number) => 0.6 + 0.45 * h, probeH: 6 },
  { value: 2, label: 'Round flask', H: 14, r: (h: number) => (h <= 9.82 ? Math.max(0.8, Math.sqrt(Math.max(0, 25 - (h - 5) ** 2))) : 1.3), probeH: 5 },
];

/** Integrate dh/dt = Q(t)/(π r(h)²). `wobble` (0..1) adds unsteady flow. */
export function fillCurve(v: number, wobble = 0, seed = 1): [number, number][] {
  const ves = VESSELS[v];
  const pts: [number, number][] = [[0, 0]];
  let h = 0;
  let t = 0;
  const dt = 0.05;
  while (h < ves.H && t < 60) {
    const q = Q * (1 + wobble * 0.6 * Math.sin(t * 1.7 + seed) * Math.sin(t * 0.43 + 2 * seed));
    const r = ves.r(h);
    h += (q / (Math.PI * r * r)) * dt;
    t += dt;
    pts.push([t, Math.min(h, ves.H)]);
  }
  return pts;
}

export const neckTime = () => {
  const c = fillCurve(2);
  return c.find(([, h]) => h >= 9.82)?.[0] ?? 0;
};

function VesselProfile({ v, level }: { v: number; level: number }) {
  const ves = VESSELS[v];
  const s = 14; // px per cm
  const cx = 110;
  const base = 230;
  const hs = Array.from({ length: 121 }, (_, i) => (ves.H * i) / 120);
  const pt = (h: number, side: 1 | -1) => `${cx + side * ves.r(h) * s} ${base - h * s}`;
  const outline = `M${[...hs].reverse().map((h) => pt(h, -1)).join(' L')} L${hs.map((h) => pt(h, 1)).join(' L')}`;
  const wh = hs.filter((h) => h <= level);
  const water = `M${[...wh].reverse().map((h) => pt(h, -1)).join(' L')} L${wh.map((h) => pt(h, 1)).join(' L')} Z`;
  const rl = ves.r(level);
  return (
    <svg viewBox="0 0 260 250" width="100%" style={{ maxWidth: 280 }} aria-label={`${ves.label} profile`}>
      {wh.length > 1 && <path d={water} fill="rgba(133,139,114,0.45)" />}
      <path d={outline} fill="none" stroke="#292723" strokeWidth="1.8" />
      {level > 0 && (
        <g>
          <line x1={cx} x2={cx + rl * s} y1={base - level * s - 6} y2={base - level * s - 6} stroke="#74313d" strokeWidth="1.4" markerEnd="url(#arrow-burgundy)" />
          <text x={cx + (rl * s) / 2} y={base - level * s - 10} fontSize="11" textAnchor="middle" fill="#74313d" fontStyle="italic">
            r = {rl.toFixed(1)} cm
          </text>
          <line x1={cx - ves.r(level) * s - 20} x2={cx - ves.r(level) * s - 20} y1={base} y2={base - level * s} stroke="#292723" markerEnd="url(#arrow)" />
          <text x={cx - ves.r(level) * s - 26} y={base - (level * s) / 2} fontSize="11" textAnchor="end" fontStyle="italic">
            h = {level} cm
          </text>
        </g>
      )}
    </svg>
  );
}

const SHAPES = ['A straight line: the level rises at a constant rate', 'Fast at first, then slower and slower (concave down)', 'Slow at first, then faster and faster (concave up)', 'Fast, slower around the middle, then very fast at the end'];
const CORRECT = [0, 1, 3];

export const FillingFlask = makePractical({
  id: 'filling-flask',
  recordTitle: 'Filling vessels: related rates',
  conditionLabel: 'Vessel',
  conditions: VESSELS.map((v) => ({ value: v.value, label: v.label })),
  intro: (
    <p style={{ margin: 0 }}>
      Water flows in at a steady 20 cm³ every second. How fast does the <em>level</em> rise? That depends on the shape: the same volume makes a thin layer in a wide part and a tall one in a narrow part. Predict the height-versus-time graph, pour, then do the related-rates calculation.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'predict',
      kind: 'choice',
      title: 'Predict the graph',
      instruction: (
        <div className="row" style={{ alignItems: 'center' }}>
          <div style={{ width: 160 }}>
            <VesselProfile v={ctx.cond} level={0} />
          </div>
          <span>Water pours into this {ctx.condLabel.toLowerCase()} at a constant rate. Which graph of height against time will you see?</span>
        </div>
      ),
      why: 'Because dV/dt = A(h)·dh/dt, the level rises at dh/dt = (dV/dt)/A(h). Where the cross-section A is small, the level shoots up; where it is large, it creeps.',
      options: SHAPES.map((text, i) => ({ text, score: i === CORRECT[ctx.cond] ? 1 : 0.3, why: i === CORRECT[ctx.cond] ? 'Good prediction! Now test it.' : `Not quite. The answer is: “${SHAPES[CORRECT[ctx.cond]]}”. Watch the pour to see why.` })),
    }),
    () => ({
      id: 'flow',
      kind: 'band',
      title: 'Pour steadily',
      instruction: 'Open the tap and keep the flow at 20 cm³/s (±2) for 8 seconds.',
      why: 'The related-rates argument assumes dV/dt is constant. An unsteady pour adds wiggles to the height curve that have nothing to do with the shape.',
      label: 'Flow',
      unit: 'cm³/s',
      min: 0,
      max: 40,
      target: 20,
      band: 2,
      seconds: 8,
      start: 0,
      drift: 4,
      control: 'Tap ←close · open→',
    }),
    (ctx) => {
      const wobble = 1 - (ctx.results.flow?.aux ?? 1);
      const curve = fillCurve(ctx.cond, wobble, 3);
      const tEnd = curve[curve.length - 1][0];
      const tn = neckTime();
      return {
        id: 'fastest',
        kind: 'mark',
        title: 'When was it rising fastest?',
        instruction: 'Here is the height of the water against time for your pour. Tap the moment when the level was rising fastest, then confirm.',
        why: 'The rate of rise is the slope of the h–t graph, which is steepest where the vessel is narrowest.',
        xDomain: [0, Math.ceil(tEnd + 1)],
        yDomain: [0, VESSELS[ctx.cond].H + 1],
        series: [curve],
        xLabel: 'time t (s)',
        yLabel: 'height h (cm)',
        scoreAt: (x) => (ctx.cond === 0 ? 1 : ctx.cond === 1 ? scoreByError(x, 2) : x >= tn - 0.5 ? 1 : scoreByError(tn - x, 2)),
        describe: (x) => {
          const p = curve.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a));
          return `t = ${x.toFixed(1)} s, h ≈ ${p[1].toFixed(1)} cm`;
        },
      };
    },
    (ctx) => {
      const ves = VESSELS[ctx.cond];
      const r = ves.r(ves.probeH);
      return {
        id: 'rate',
        kind: 'read',
        title: 'Related rates',
        instruction: (
          <span>
            When the water is {ves.probeH} cm deep, its surface is a circle of radius {r.toFixed(1)} cm. With dV/dt = 20 cm³/s and dV/dt = A·dh/dt, how fast is the level rising at that moment? Give dh/dt in cm/s to 3 decimal places.
          </span>
        ),
        why: 'At any instant, the thin layer of water added in time dt has volume A·dh, so dV/dt = A·dh/dt. Solving for dh/dt is the whole related-rates step.',
        art: <VesselProfile v={ctx.cond} level={ves.probeH} />,
        truth: Q / (Math.PI * r * r),
        tolerance: 0.004,
        unit: 'cm/s',
      };
    },
  ],
  outcome: (ctx) => {
    const ves = VESSELS[ctx.cond];
    const r = ves.r(ves.probeH);
    const truth = Q / (Math.PI * r * r);
    return {
      row: { predicted: (ctx.results.predict?.score ?? 0) === 1 ? 'yes' : 'no', steady: (ctx.results.flow?.aux ?? 0) * 100, rate: ctx.results.rate?.value ?? 0, truth },
      headline: (
        <p style={{ margin: 0 }}>
          For the {ves.label.toLowerCase()} at h = {ves.probeH} cm: dh/dt = 20 / (π · {r.toFixed(1)}²) = <strong>{truth.toFixed(3)} cm/s</strong>. You answered {(ctx.results.rate?.value ?? 0).toFixed(3)}. Try another vessel and compare the curves.
        </p>
      ),
    };
  },
  columns: [
    { key: 'predicted', label: 'Prediction right' },
    { key: 'steady', label: 'Flow steady (% time)', digits: 0 },
    { key: 'rate', label: 'Your dh/dt (cm/s)', digits: 3 },
    { key: 'truth', label: 'Exact dh/dt', digits: 3 },
  ],
  chart: (runs: RunRecord[]) => {
    const played = [...new Set(runs.map((r) => r.cond))];
    return (
      <Plot xDomain={[0, 32]} yDomain={[0, 15]} width={560} height={280} xLabel="time (s)" yLabel="height (cm)" ariaLabel="Height against time for the vessels you filled">
        {(s) => (
          <g>
            {played.map((v) => {
              const c = fillCurve(v);
              const [lx, ly] = c[c.length - 1];
              return (
                <g key={v}>
                  <path d={pathFrom(c, s)} fill="none" stroke={['#292723', '#74313d', '#858b72'][v]} strokeWidth="2.2" />
                  <text x={s.x(lx) + 4} y={s.y(ly) - 4} fontSize="11" fill="#292723">
                    {VESSELS[v].label}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </Plot>
    );
  },
});

export const _test = { CORRECT, ctxFor: (cond: number): RunCtx => ({ cond, condLabel: VESSELS[cond].label, results: {}, seed: 0 }) };

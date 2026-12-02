/**
 * Statistics practicals: ruler-drop reaction time (a real measurement of
 * the learner), paper helicopters, a sweet-colour chi-square test, Buffon's
 * needle and arm span against height.
 */
import { Plot } from '../../components/Plot';
import { HRuler, rng, gauss, scatter, condChart, range, linFit, INK, WINE, CAMEL, PAPER, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical, type RunRecord } from '../PracticalLab';
import { CHI_CRIT, chiSquare } from './bio2';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};
const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / Math.max(1, v.length);
const sd = (v: number[]) => {
  const m = mean(v);
  return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, v.length - 1));
};

/* ================================================================== */
/* 1. Ruler-drop reaction time                                         */
/* ================================================================== */

export const dropTime = (cm: number) => Math.sqrt((2 * cm) / 100 / 9.81);

/** Welch two-sample t statistic and approximate df. */
export function welch(a: number[], b: number[]) {
  const va = sd(a) ** 2 / a.length;
  const vb = sd(b) ** 2 / b.length;
  const t = (mean(a) - mean(b)) / Math.sqrt(va + vb);
  const df = (va + vb) ** 2 / (va ** 2 / (a.length - 1) + vb ** 2 / (b.length - 1));
  return { t, df };
}

const trial = (n: number) => (ctx: RunCtx) => ({
  id: `r${n}`,
  kind: 'react' as const,
  title: `Catch ${n} of 3`,
  instruction: ctx.cond === 1 ? 'Use your other (non-dominant) hand: tap with that hand only.' : ctx.cond === 2 ? 'Keep half an eye on the moving dots and count them as they pass while you wait.' : 'Use your dominant hand.',
  why: 'Repeated trials average out the chance variation in each catch. Your first trial may be slower while you learn the task: a practice effect.',
  length: 60,
  distractor: ctx.cond === 2,
});

export const RulerDrop = makePractical({
  id: 'ruler-drop',
  recordTitle: 'Reaction time by ruler drop',
  conditionLabel: 'Condition',
  conditions: [
    { value: 0, label: 'Dominant hand' },
    { value: 1, label: 'Other hand' },
    { value: 2, label: 'Distracted' },
  ],
  summaryKey: 'mean',
  intro: (
    <p style={{ margin: 0 }}>
      This one measures <strong>you</strong>. A ruler falls from between your fingers; the distance it drops before you catch it gives your reaction time through s = ½gt², so t = √(2s/g). Collect data in each condition, then test whether the difference is statistically significant.
    </p>
  ),
  steps: [
    trial(1),
    trial(2),
    trial(3),
    (ctx) => {
      const d = [1, 2, 3].map((k) => num(ctx, `r${k}`, NaN)).find((x) => Number.isFinite(x)) ?? 20;
      return {
        id: 'conv',
        kind: 'read',
        title: 'From distance to time',
        instruction: `One catch was at ${d.toFixed(1)} cm. Convert it to a reaction time in seconds (g = 9.81 m/s²).`,
        why: 'The ruler starts from rest, so s = ½gt². Remember to convert cm to m first.',
        art: <div className="pk-formula">t = √(2 × {(d / 100).toFixed(3)} / 9.81) = ?</div>,
        truth: dropTime(d),
        tolerance: 0.004,
        unit: 's',
      };
    },
  ],
  outcome: (ctx) => {
    const ts = [1, 2, 3].map((k) => ctx.results[`r${k}`]).filter((r) => r && Number.isFinite(r.value) && r.score === 1).map((r) => r!.aux as number);
    const m = ts.length ? mean(ts) : NaN;
    return {
      row: { mean: m, t1: ts[0] ?? NaN, t2: ts[1] ?? NaN, t3: ts[2] ?? NaN },
      headline: (
        <p style={{ margin: 0 }}>
          {ctx.condLabel}: mean reaction time <strong>{Number.isFinite(m) ? `${(m * 1000).toFixed(0)} ms` : 'not measured (no clean catches)'}</strong> over {ts.length} clean catches. Typical values are 150–300 ms.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mean', label: 'Mean time (s)', digits: 3 },
    { key: 't1', label: 'Trial 1', digits: 3 },
    { key: 't2', label: 'Trial 2', digits: 3 },
    { key: 't3', label: 'Trial 3', digits: 3 },
  ],
  analysis: (runs) => {
    const pick = (c: number) => runs.filter((r) => r.cond === c && !r.simulated).flatMap((r) => ['t1', 't2', 't3'].map((k) => Number(r.row[k]))).filter(Number.isFinite);
    const a = pick(0);
    const b = pick(1);
    const c = pick(2);
    const other = b.length >= 2 ? { name: 'other hand', v: b } : c.length >= 2 ? { name: 'distracted', v: c } : null;
    if (a.length < 2 || !other) return <p className="muted">Collect at least two runs (6 catches) in the dominant-hand condition and in one other condition to run a two-sample t-test.</p>;
    const w = welch(other.v, a);
    return (
      <p>
        Two-sample t-test ({other.name} − dominant): x̄ difference = {((mean(other.v) - mean(a)) * 1000).toFixed(0)} ms, <strong>t = {w.t.toFixed(2)}</strong>, df ≈ {w.df.toFixed(1)}. {Math.abs(w.t) > 2.1 ? 'Roughly |t| > 2: the difference is unlikely to be chance alone (p < 0.05 for moderate df).' : 'The difference is small relative to your trial-to-trial variation: not significant. More trials would give more power.'} Caveat: the trials are all from one person, so the conclusion is about you, not people in general.
      </p>
    );
  },
});

/* ================================================================== */
/* 2. Paper helicopters                                                */
/* ================================================================== */

/** Mean flight time (s) from 2.0 m against rotor length (cm). */
export const heliTime = (L: number, h = 2) => (h / 2) * (0.9 + 0.17 * L);

function Heli({ y, L }: { y: number; L: number }) {
  return (
    <g transform={`translate(100 ${y})`}>
      <path d={`M0 0 L${-L * 3} -6 L${-L * 3} -2 Z M0 0 L${L * 3} -6 L${L * 3} -2 Z`} fill={PAPER} stroke={INK} />
      <rect x="-3" y="0" width="6" height="22" fill={PAPER} stroke={INK} />
      <rect x="-3" y="18" width="6" height="4" fill={WINE} />
    </g>
  );
}

export const PaperHelicopter = makePractical({
  id: 'paper-helicopter',
  recordTitle: 'Paper helicopters: rotor length and flight time',
  conditionLabel: 'Rotor length',
  conditions: [5, 7, 9, 11].map((L) => ({ value: L, label: `${L} cm` })),
  summaryKey: 'time',
  intro: (
    <p style={{ margin: 0 }}>
      Paper helicopters spin as they fall. Do longer rotors keep them in the air longer? Cut rotors to the treatment length, drop from 2.0 m and time the flight. Replicate, randomise the order, and fit a regression line of time on rotor length.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'cut',
      kind: 'drag',
      axis: 'x',
      title: 'Cut the rotors',
      instruction: `Slide the scissors to ${ctx.cond} cm and let go.`,
      why: 'Rotor length is the explanatory variable. Everything else (paper, clip, body length) is held the same.',
      width: 340,
      height: 140,
      start: { x: 300, y: 50 },
      targets: [{ x: 30 + ctx.cond * 20, y: 50, r: 3 }],
      showTarget: false,
      measure: (x) => Math.max(2, Math.min(14, (x - 30) / 20)),
      scene: (
        <g>
          <rect x="30" y="30" width="280" height="40" fill={PAPER} stroke={INK} />
          <HRuler x={30} y={80} mm={140} px={2} />
        </g>
      ),
      item: (
        <g>
          <line x1="0" x2="0" y1="-30" y2="40" stroke={WINE} strokeDasharray="3 2" />
          <circle cx="-7" cy="-40" r="5" fill="none" stroke={INK} strokeWidth="1.5" />
          <circle cx="7" cy="-40" r="5" fill="none" stroke={INK} strokeWidth="1.5" />
        </g>
      ),
    }),
    () => ({
      id: 'order',
      kind: 'choice',
      title: 'Plan the drops',
      instruction: 'You will drop helicopters of four lengths, several times each. In what order?',
      why: 'A draught, a tired arm, or getting better at timing can drift over the session. Random order spreads such effects across all treatments instead of confounding them with length.',
      options: [
        { text: 'A random order, decided by drawing lots', score: 1, why: 'Randomisation: the backbone of a sound experiment.' },
        { text: 'All 5 cm first, then 7 cm, then 9, then 11', score: 0.3, why: 'If anything drifts during the session, it changes with length too: confounded.' },
      ],
    }),
    () => ({
      id: 'height',
      kind: 'drag',
      axis: 'y',
      title: 'Hold it at 2.0 m',
      instruction: 'Raise the helicopter until the bottom of its body is level with the 2.0 m tape mark, then let go of the drag.',
      why: 'Drop height must be the same every time; a higher drop gives a longer flight whatever the rotor length.',
      width: 220,
      height: 260,
      start: { x: 110, y: 230 },
      targets: [{ x: 110, y: 40, r: 4 }],
      showTarget: false,
      measure: (_x, y) => 2 * ((240 - y) / 200),
      scene: (
        <g>
          <rect x="20" y="20" width="16" height="225" fill="#efe5cf" stroke={INK} />
          {range(23).map((i) => (
            <g key={i}>
              <line x1="20" x2={i % 5 === 0 ? 34 : 28} y1={240 - i * 10} y2={240 - i * 10} stroke={INK} strokeWidth="0.7" />
              {i % 5 === 0 && (
                <text x="40" y={243 - i * 10} fontSize="8" fill={INK}>
                  {(i / 10).toFixed(1)} m
                </text>
              )}
            </g>
          ))}
          <line x1="0" x2="220" y1="240" y2="240" stroke={INK} strokeWidth="1.5" />
        </g>
      ),
      item: (
        <g>
          <path d="M0 -24 L-24 -30 L-24 -26 Z M0 -24 L24 -30 L24 -26 Z" fill={PAPER} stroke={INK} />
          <rect x="-3" y="-24" width="6" height="22" fill={PAPER} stroke={INK} />
          <line x1="-30" x2="30" y1="0" y2="0" stroke={WINE} strokeDasharray="2 2" />
        </g>
      ),
    }),
    (ctx) => {
      const L = num(ctx, 'cut', ctx.cond);
      const h = num(ctx, 'height', 2);
      const order = (ctx.results.order?.value ?? 0) === 0 ? 0 : 0.08 * (L - 8) / 3; // drift confounded with length
      const T = heliTime(L, h) + 0.07 * gauss(rng(ctx.seed)) + order;
      return {
        id: 'time',
        kind: 'timer',
        title: 'Drop and time',
        instruction: 'Let go and stop the clock the instant the helicopter touches the floor. (Real time.)',
        why: 'Hand timing adds random reaction-time error. Repeating each length and averaging reduces its effect on the means.',
        target: T,
        tolerance: 0.1,
        speed: 1,
        max: 6,
        unit: 's',
        startLabel: 'Release',
        render: (v) => {
          const frac = Math.min(1, v / T);
          return (
            <div style={{ textAlign: 'center' }}>
              <svg viewBox="0 0 200 260" width="200" height="260" aria-label="Falling helicopter">
                <line x1="0" x2="200" y1="240" y2="240" stroke={INK} strokeWidth="1.5" />
                <Heli y={20 + 196 * frac} L={L} />
              </svg>
              <div className="pk-readout">{v.toFixed(2)} s</div>
            </div>
          );
        },
      };
    },
  ],
  outcome: (ctx) => {
    const t = num(ctx, 'time', 0);
    return {
      row: { time: t, L: num(ctx, 'cut', ctx.cond), h: num(ctx, 'height', 2) },
      headline: (
        <p style={{ margin: 0 }}>
          Rotor {num(ctx, 'cut', ctx.cond).toFixed(1)} cm, dropped from {num(ctx, 'height', 2).toFixed(2)} m: flight time <strong>{t.toFixed(2)} s</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'time', label: 'Flight time (s)', digits: 2 },
    { key: 'L', label: 'Rotor (cm)', digits: 1 },
    { key: 'h', label: 'Drop height (m)', digits: 2 },
  ],
  chart: (runs) => {
    const fit = linFit(runs.map((r) => [Number(r.row.L), Number(r.row.time)]));
    return (
      <Plot xDomain={[3, 13]} yDomain={[1, 3.5]} width={560} height={280} xLabel="rotor length (cm)" yLabel="flight time (s)" ariaLabel="Flight time against rotor length">
        {(s) => (
          <g>
            {fit && <line x1={s.x(3)} x2={s.x(13)} y1={s.y(fit.b + fit.m * 3)} y2={s.y(fit.b + fit.m * 13)} stroke={SAGE} strokeWidth="2" strokeDasharray="6 4" />}
            {runs.map((r, i) => (
              <circle key={i} cx={s.x(Number(r.row.L))} cy={s.y(Number(r.row.time))} r="5" fill={WINE} stroke={INK} />
            ))}
          </g>
        )}
      </Plot>
    );
  },
  analysis: (runs) => {
    const fit = linFit(runs.map((r) => [Number(r.row.L), Number(r.row.time)]));
    if (!fit || runs.length < 4) return <p className="muted">Drop at least four helicopters (two lengths or more) to fit a line.</p>;
    return (
      <p>
        Least-squares line: <strong>time = {fit.b.toFixed(2)} + {fit.m.toFixed(3)} × length</strong>, r = {fit.r.toFixed(2)}. Each extra centimetre of rotor adds about {(fit.m * 1000).toFixed(0)} ms of flight, on average. Because lengths were assigned by you and drops randomised, a cause-and-effect conclusion is reasonable for helicopters like these.
      </p>
    );
  },
});

/* ================================================================== */
/* 3. Sweet colours: chi-square goodness of fit                        */
/* ================================================================== */

export const CANDY = [
  { name: 'blue', color: '#4a6c9b', p: 0.24 },
  { name: 'orange', color: '#d98a3a', p: 0.2 },
  { name: 'green', color: '#5f8f4e', p: 0.16 },
  { name: 'yellow', color: '#e2c24a', p: 0.14 },
  { name: 'red', color: '#a8343f', p: 0.13 },
  { name: 'brown', color: '#6b4a32', p: 0.13 },
];
const BAG_P = [CANDY.map((c) => c.p), CANDY.map((c) => c.p), [0.12, 0.3, 0.16, 0.14, 0.15, 0.13]];

function bag(ctx: RunCtx) {
  const r = rng(ctx.seed);
  const p = BAG_P[ctx.cond];
  const n = 60;
  const kinds = range(n).map(() => {
    let u = r();
    let k = 0;
    while (k < p.length - 1 && u > p[k]) {
      u -= p[k];
      k++;
    }
    return k;
  });
  const counts = CANDY.map((_, i) => kinds.filter((k) => k === i).length);
  return { kinds, counts, n, pts: scatter(r, n, 330, 250, 20) };
}

export const CandyChiSquare = makePractical({
  id: 'candy-chi-square',
  recordTitle: 'Sweet colours: chi-square goodness-of-fit test',
  conditionLabel: 'Bag',
  conditions: [
    { value: 0, label: 'Bag 1 (factory A)' },
    { value: 1, label: 'Bag 2 (factory A)' },
    { value: 2, label: 'Bag 3 (factory B)' },
  ],
  summaryKey: 'chi2',
  intro: (
    <p style={{ margin: 0 }}>
      The company claims its sweets are 24% blue, 20% orange, 16% green, 14% yellow, 13% red and 13% brown. Pour out a bag, count the colours and run a χ² goodness-of-fit test. H₀: the claimed distribution is correct.
    </p>
  ),
  steps: [
    () => ({
      id: 'shake',
      kind: 'scrub',
      axis: 'y',
      title: 'Shake the bag',
      instruction: '6 shakes in 4 seconds, then pour out.',
      why: 'The test treats the bag as a random sample of the factory’s output.',
      strokes: 6,
      seconds: 4,
      width: 300,
      height: 200,
      art: (progress, p) => (
        <g transform={`translate(0 ${p ? (p.y - 100) * 0.3 : 0})`}>
          <path d="M100 30 h100 l15 150 h-130 z" fill="#e7d6b4" stroke={INK} strokeWidth="1.6" />
          {range(14).map((i) => (
            <circle key={i} cx={115 + ((i * 29 + progress * 40) % 70)} cy={110 + ((i * 41) % 60)} r="7" fill={CANDY[i % 6].color} stroke={INK} strokeWidth="0.6" />
          ))}
        </g>
      ),
    }),
    (ctx) => {
      const { kinds, pts } = bag(ctx);
      return {
        id: 'blue',
        kind: 'tap',
        title: 'Count the blue ones',
        instruction: 'Your lab partner is counting the other colours. Tap every blue sweet.',
        why: 'A miscount moves a sweet between categories and changes χ². Ticking each one as you count avoids counting twice.',
        width: 330,
        height: 250,
        targetName: 'blue sweets',
        background: <rect x="2" y="2" width="326" height="246" rx="10" fill={PAPER} stroke={INK} />,
        items: pts.map((p, i) => ({ x: p.x, y: p.y, r: 9, fill: CANDY[kinds[i]].color, isTarget: kinds[i] === 0 })),
      };
    },
    () => ({
      id: 'exp',
      kind: 'read',
      title: 'Expected blue',
      instruction: 'There are 60 sweets. How many blue would you expect if the claim is true?',
      why: 'Expected count = n × claimed proportion. The test needs all expected counts ≥ 5 (here the smallest is 60 × 0.13 = 7.8).',
      art: <div className="pk-formula">E = 60 × 0.24 = ?</div>,
      truth: 14.4,
      tolerance: 0.05,
      unit: 'sweets',
    }),
    (ctx) => {
      const { counts } = bag(ctx);
      const obs = [...counts];
      const yourBlue = num(ctx, 'blue', counts[0]);
      obs[0] = yourBlue;
      const chi = chiSquare(obs, CANDY.map((c) => c.p));
      const n = obs.reduce((a, b) => a + b, 0);
      return {
        id: 'chi',
        kind: 'read',
        title: 'Compute χ²',
        instruction: (
          <table className="data small">
            <thead>
              <tr>
                <th>Colour</th>
                {CANDY.map((c) => (
                  <th key={c.name}>{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Observed</td>
                {obs.map((o, i) => (
                  <td key={i}>{o}</td>
                ))}
              </tr>
              <tr>
                <td>Expected</td>
                {CANDY.map((c) => (
                  <td key={c.name}>{(n * c.p).toFixed(1)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        ),
        why: 'χ² adds up the squared differences, each scaled by its expected count, so a miss of 5 matters more for a rare colour than a common one.',
        art: <div className="pk-formula">χ² = Σ (O − E)² / E</div>,
        truth: chi,
        tolerance: Math.max(0.1, chi * 0.04),
        unit: '',
      };
    },
    (ctx) => {
      const chi = num(ctx, 'chi', 0);
      const reject = chi > CHI_CRIT[5];
      return {
        id: 'decide',
        kind: 'choice',
        title: 'Conclusion',
        instruction: `df = 6 − 1 = 5, critical value 11.07 at α = 0.05. χ² = ${chi.toFixed(2)}.`,
        why: 'Write the conclusion in context, and remember: failing to reject is not proving the claim.',
        options: [
          { text: 'Reject H₀: convincing evidence the claim is wrong for this factory', score: reject ? 1 : 0, why: reject ? 'Correct.' : 'χ² is below 11.07: the deviations are consistent with chance.' },
          { text: 'Fail to reject H₀: no convincing evidence against the claim', score: reject ? 0 : 1, why: reject ? 'χ² exceeds 11.07: such large deviations are unlikely if the claim is true.' : 'Correct.' },
        ],
      };
    },
  ],
  outcome: (ctx) => {
    const chi = num(ctx, 'chi', 0);
    return {
      row: { chi2: chi, verdict: chi > CHI_CRIT[5] ? 'reject' : 'fail to reject' },
      headline: (
        <p style={{ margin: 0 }}>
          {ctx.condLabel}: χ² = <strong>{chi.toFixed(2)}</strong> ({chi > CHI_CRIT[5] ? 'reject the claim' : 'consistent with the claim'}). {ctx.cond === 2 ? 'Factory B really does use a different mix (more orange, fewer blue); with only 60 sweets the test sometimes misses it, which is a Type II error.' : 'Factory A really does follow the claim; about 1 bag in 20 will still be rejected by chance, a Type I error.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'chi2', label: 'χ²', digits: 2 },
    { key: 'verdict', label: 'Decision' },
  ],
});

/* ================================================================== */
/* 4. Buffon's needle                                                  */
/* ================================================================== */

function needles(ctx: RunCtx) {
  const r = rng(ctx.seed);
  const n = ctx.cond;
  const gap = 50; // line spacing = needle length
  const W = 340;
  const H = 300;
  return range(n).map(() => {
    const cx = 15 + r() * (W - 30);
    const cy = 15 + r() * (H - 30);
    const th = r() * Math.PI;
    const dx = (gap / 2) * Math.cos(th);
    const dy = (gap / 2) * Math.sin(th);
    const y1 = cy - dy;
    const y2 = cy + dy;
    const cross = Math.floor(y1 / gap) !== Math.floor(y2 / gap);
    return { cx, cy, dx, dy, cross };
  });
}

export const BuffonNeedle = makePractical({
  id: 'buffon-needle',
  recordTitle: 'Buffon’s needle: estimating π by experiment',
  conditionLabel: 'Needles dropped',
  conditions: [20, 40, 60].map((n) => ({ value: n, label: `${n} needles` })),
  summaryKey: 'pi',
  intro: (
    <p style={{ margin: 0 }}>
      Drop needles on a floor ruled with parallel lines, as far apart as a needle is long. The probability that a needle crosses a line is 2/π. So π̂ = 2n / (number crossing). Probability turns a random experiment into a measurement of π.
    </p>
  ),
  steps: [
    () => ({
      id: 'toss',
      kind: 'scrub',
      title: 'Toss the needles',
      instruction: 'Shake the tin and scatter the needles: 6 shakes in 4 seconds.',
      why: 'Each needle’s position and angle must be random and independent. Placing them carefully would destroy the probability model.',
      strokes: 6,
      seconds: 4,
      width: 300,
      height: 160,
      art: (progress, p) => (
        <g>
          <rect x={(p?.x ?? 150) - 30} y={(p?.y ?? 80) - 40} width="60" height="80" rx="8" fill="#c9c2b0" stroke={INK} />
          {range(8).map((i) => (
            <line key={i} x1={(p?.x ?? 150) - 20 + i * 5} y1={(p?.y ?? 80) - 30 + progress * 10} x2={(p?.x ?? 150) - 10 + i * 4} y2={(p?.y ?? 80) + 20} stroke={INK} />
          ))}
        </g>
      ),
    }),
    (ctx) => {
      const ns = needles(ctx);
      return {
        id: 'cross',
        kind: 'tap',
        title: 'Count the crossings',
        instruction: 'Tap the middle of every needle that touches or crosses a line.',
        why: 'Every miscount changes π̂. A needle that only just touches a line counts as crossing.',
        width: 340,
        height: 300,
        targetName: 'crossing needles',
        background: (
          <g>
            <rect width="340" height="300" fill="#f1e7d0" />
            {range(7).map((i) => (
              <line key={i} x1="0" x2="340" y1={i * 50} y2={i * 50} stroke="#8b6d4a" strokeWidth="1.4" />
            ))}
          </g>
        ),
        items: ns.map((s) => ({
          x: s.cx,
          y: s.cy,
          r: 10,
          fill: 'transparent',
          isTarget: s.cross,
          art: (
            <g>
              <line x1={-s.dx} y1={-s.dy} x2={s.dx} y2={s.dy} stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx={s.dx} cy={s.dy} r="1.8" fill={WINE} />
            </g>
          ),
        })),
      };
    },
    (ctx) => {
      const c = Math.max(1, num(ctx, 'cross', 1));
      return {
        id: 'pi',
        kind: 'read',
        title: 'Estimate π',
        instruction: `${c} of ${ctx.cond} needles crossed a line.`,
        why: 'P(cross) = 2/π, so the crossing fraction c/n estimates 2/π, and π̂ = 2n/c.',
        art: <div className="pk-formula">π̂ = 2 × {ctx.cond} / {c} = ?</div>,
        truth: (2 * ctx.cond) / c,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const pi = num(ctx, 'pi', 0);
    return {
      row: { pi, cross: num(ctx, 'cross', 0), err: pi - Math.PI },
      headline: (
        <p style={{ margin: 0 }}>
          π̂ = <strong>{pi.toFixed(3)}</strong> (error {(pi - Math.PI).toFixed(3)}). Estimates from few needles scatter widely; pool your runs and the estimate settles, but slowly: the error shrinks like 1/√n.
        </p>
      ),
    };
  },
  columns: [
    { key: 'pi', label: 'π̂', digits: 3 },
    { key: 'cross', label: 'Crossings', digits: 0 },
  ],
  chart: (runs: RunRecord[]) => condChart(runs, 'pi', { xDomain: [0, 70], yDomain: [2, 5], xLabel: 'needles per run', yLabel: 'estimate of π', curve: [[0, Math.PI], [70, Math.PI]] }),
  analysis: (runs) => {
    const c = runs.reduce((a, r) => a + Number(r.row.cross), 0);
    const n = runs.reduce((a, r) => a + r.cond, 0);
    if (!c) return null;
    return (
      <p>
        Pooling all {runs.length} runs: {c} crossings in {n} needles gives π̂ = <strong>{((2 * n) / c).toFixed(3)}</strong>.
      </p>
    );
  },
});

/* ================================================================== */
/* 5. Arm span against height                                          */
/* ================================================================== */

function people(ctx: RunCtx) {
  const r = rng(ctx.seed);
  return range(12).map(() => {
    const h = 150 + r() * 40;
    return { h: Math.round(h), span: Math.round(1.02 * h - 2 + 3.5 * gauss(r)) };
  });
}

function Tape({ span }: { span: number }) {
  const px = 4.5;
  const lo = 130;
  const x0 = 12;
  const X = (cm: number) => x0 + (cm - lo) * px;
  return (
    <svg viewBox="0 0 345 140" width="100%" style={{ maxWidth: 460 }} aria-label="Arm span against a tape">
      <rect x={x0 - 4} y="80" width="330" height="26" fill="#f3e9cf" stroke={INK} />
      {range(71).map((i) => (
        <line key={i} x1={X(lo + i)} x2={X(lo + i)} y1="80" y2={80 + (i % 10 === 0 ? 13 : i % 5 === 0 ? 9 : 5)} stroke={INK} strokeWidth={i % 10 === 0 ? 1 : 0.5} />
      ))}
      {range(8).map((i) => (
        <text key={i} x={X(lo + i * 10)} y="103" fontSize="7.5" textAnchor="middle" fill={INK}>
          {lo + i * 10}
        </text>
      ))}
      <g stroke={INK} strokeWidth="2" fill="none">
        <line x1={x0 - 4} x2={X(span)} y1="60" y2="60" />
        <circle cx={(x0 + X(span)) / 2} cy="40" r="9" fill={PAPER} />
        <line x1={(x0 + X(span)) / 2} x2={(x0 + X(span)) / 2} y1="49" y2="78" />
      </g>
      <line x1={X(span)} x2={X(span)} y1="56" y2="110" stroke={WINE} strokeDasharray="2 2" />
      <text x="172" y="130" fontSize="8" textAnchor="middle" fontStyle="italic" fill={INK}>
        cm · only the end of the tape (from {lo} cm) is shown; read at the right fingertip
      </text>
    </svg>
  );
}

export const ArmSpan = makePractical({
  id: 'arm-span',
  recordTitle: 'Arm span against height: least-squares regression',
  conditionLabel: 'Class',
  conditions: [0, 1, 2].map((c) => ({ value: c, label: `Class ${String.fromCharCode(65 + c)}` })),
  summaryKey: 'b',
  intro: (
    <p style={{ margin: 0 }}>
      Leonardo’s <em>Vitruvian Man</em> claims arm span equals height. Measure two classmates, add the rest of the class, and fit the least-squares line ŷ = a + bx. Is the slope close to 1?
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'm1',
      kind: 'read',
      title: 'Measure student 1',
      instruction: `Height ${people(ctx)[0].h} cm. Read the arm span from the tape (to the nearest cm).`,
      why: 'Measure fingertip to fingertip with arms level and fully stretched. Inconsistent technique adds noise that weakens the correlation.',
      art: <Tape span={people(ctx)[0].span} />,
      truth: people(ctx)[0].span,
      tolerance: 1.2,
      unit: 'cm',
    }),
    (ctx) => ({
      id: 'm2',
      kind: 'read',
      title: 'Measure student 2',
      instruction: `Height ${people(ctx)[1].h} cm. Read the arm span.`,
      why: 'Each measurement is one point (x = height, y = span) in the scatterplot.',
      art: <Tape span={people(ctx)[1].span} />,
      truth: people(ctx)[1].span,
      tolerance: 1.2,
      unit: 'cm',
    }),
    (ctx) => {
      const ps = people(ctx).map((p, i) => (i === 0 ? { ...p, span: num(ctx, 'm1', p.span) } : i === 1 ? { ...p, span: num(ctx, 'm2', p.span) } : p));
      const x = ps.map((p) => p.h);
      const y = ps.map((p) => p.span);
      const fit = linFit(ps.map((p) => [p.h, p.span]))!;
      return {
        id: 'b',
        kind: 'read',
        title: 'The slope',
        instruction: (
          <div>
            With your two measurements and the other ten students: x̄ = {mean(x).toFixed(1)} cm, s<sub>x</sub> = {sd(x).toFixed(2)}, ȳ = {mean(y).toFixed(1)} cm, s<sub>y</sub> = {sd(y).toFixed(2)}, r = {fit.r.toFixed(3)}. Compute the slope b = r·s<sub>y</sub>/s<sub>x</sub> (3 decimal places).
          </div>
        ),
        why: 'The slope is the predicted change in y per unit increase in x: here, cm of arm span per cm of height.',
        art: (
          <Plot xDomain={[145, 195]} yDomain={[140, 200]} width={420} height={260} xLabel="height (cm)" yLabel="arm span (cm)" ariaLabel="Scatterplot of arm span against height">
            {(s) => (
              <g>
                {ps.map((p, i) => (
                  <circle key={i} cx={s.x(p.h)} cy={s.y(p.span)} r="4.5" fill={i < 2 ? WINE : CAMEL} stroke={INK} />
                ))}
              </g>
            )}
          </Plot>
        ),
        truth: (fit.r * sd(y)) / sd(x),
        tolerance: 0.01,
        unit: 'cm per cm',
      };
    },
    (ctx) => {
      const ps = people(ctx).map((p, i) => (i === 0 ? { ...p, span: num(ctx, 'm1', p.span) } : i === 1 ? { ...p, span: num(ctx, 'm2', p.span) } : p));
      const x = ps.map((p) => p.h);
      const y = ps.map((p) => p.span);
      const b = num(ctx, 'b', 1);
      const a = mean(y) - b * mean(x);
      const res = ps[0].span - (a + b * ps[0].h);
      return {
        id: 'res',
        kind: 'read',
        title: 'Residual for student 1',
        instruction: `Intercept a = ȳ − b·x̄ = ${a.toFixed(2)}. Student 1 is ${ps[0].h} cm tall with span ${ps[0].span} cm. Residual = actual − predicted?`,
        why: 'A positive residual means the line under-predicts this student’s span. Residuals that show no pattern support a linear model.',
        art: <div className="pk-formula">residual = {ps[0].span} − ({a.toFixed(2)} + {b.toFixed(3)} × {ps[0].h})</div>,
        truth: res,
        tolerance: 0.3,
        unit: 'cm',
      };
    },
    () => ({
      id: 'interp',
      kind: 'choice',
      title: 'Interpret the slope',
      instruction: 'Which is the correct interpretation of b?',
      why: 'Slopes describe predicted change on average, not what happens to one person, and not causation.',
      options: [
        { text: 'For each extra cm of height, predicted arm span increases by about b cm', score: 1, why: 'Correct, in context and as a prediction.' },
        { text: 'Growing 1 cm taller makes your arms grow b cm', score: 0.2, why: 'This is cross-sectional data on different people: it doesn’t describe one person growing.' },
        { text: 'b% of arm span is explained by height', score: 0, why: 'That is r², not the slope.' },
      ],
    }),
  ],
  outcome: (ctx) => {
    const b = num(ctx, 'b', 0);
    return {
      row: { b, res: num(ctx, 'res', 0) },
      headline: (
        <p style={{ margin: 0 }}>
          {ctx.condLabel}: slope <strong>b = {b.toFixed(3)}</strong>. {Math.abs(b - 1) < 0.15 ? 'Close to 1: Leonardo was roughly right.' : 'With only 12 students the slope varies a lot from class to class: compare classes.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'b', label: 'Slope b', digits: 3 },
    { key: 'res', label: 'Residual student 1 (cm)', digits: 1 },
  ],
});

export const _statsTest = { needles, bag, people, SAGE };

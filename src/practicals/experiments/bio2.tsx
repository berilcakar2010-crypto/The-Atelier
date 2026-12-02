/**
 * Second set of Biology practicals: photosynthesis (floating leaf discs),
 * yeast respiration, onion root-tip mitosis, a fruit-fly cross with
 * chi-square, agar-cube diffusion, bacterial transformation and
 * mark–recapture. Every model is idealised and says so in its assumptions.
 */
import { Plot } from '../../components/Plot';
import { Thermometer, ScopeField, Dish, HRuler, rng, gauss, noisyCount, scatter, condChart, range, INK, WINE, CAMEL, SAGE, PAPER, linFit } from '../art';
import type { RunCtx } from '../kit';
import { makePractical, type RunRecord } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Floating leaf discs                                              */
/* ================================================================== */

/** Relative light intensity at distance d (cm), inverse square, 1 at 10 cm. */
export const lightAt = (d: number) => (10 / d) ** 2;
/** Rate of O₂ release (discs per minute reaching half-float), a saturating light curve. */
export const discRate = (intensity: number, bicarb = true) => (bicarb ? 1 : 0.15) * (0.2 * intensity) / (intensity + 0.3);

function discTimes(ctx: RunCtx) {
  const r = rng(ctx.seed);
  const bicarb = (ctx.results.medium?.value ?? 0) === 0;
  const infil = ctx.results.vacuum?.value ?? 1;
  const d = num(ctx, 'lamp', ctx.cond);
  const heat = (ctx.results.shield?.value ?? 0) === 0 ? 1 : 1.12;
  const et50 = 1 / (discRate(lightAt(d), bicarb) * heat);
  // Ten discs float at times spread around ET50; poorly infiltrated discs never sank.
  const pre = Math.round(10 * (1 - infil) * 0.6);
  const times = range(10)
    .map((i) => (i < pre ? 0 : et50 * Math.exp(0.28 * gauss(r))))
    .sort((a, b) => a - b);
  return { times, et50: (times[4] + times[5]) / 2, d };
}

function DiscCup({ t, times }: { t: number; times: number[] }) {
  return (
    <svg viewBox="0 0 220 200" width="100%" style={{ maxWidth: 260 }} aria-label="Cup of leaf discs">
      <path d="M30 30 L45 185 H175 L190 30" fill="rgba(133,139,114,0.18)" stroke={INK} strokeWidth="1.8" />
      <line x1="34" x2="186" y1="58" y2="58" stroke={INK} opacity="0.5" />
      {times.map((ft, i) => {
        const up = Math.min(1, Math.max(0, (t - ft) / 1.2 + 1));
        const floating = t >= ft;
        const y = floating ? 64 : 172 - (t > ft - 1.2 ? up * 100 : 0);
        return <ellipse key={i} cx={58 + i * 11.5} cy={y} rx="7" ry="2.6" fill={floating ? '#6f8a4a' : '#4d5f37'} stroke={INK} strokeWidth="0.7" />;
      })}
      <text x="110" y="198" fontSize="10" textAnchor="middle" fontStyle="italic" fill={INK}>
        floating: {times.filter((ft) => t >= ft).length} / 10
      </text>
    </svg>
  );
}

export const LeafDiscs = makePractical({
  id: 'leaf-discs',
  recordTitle: 'Floating leaf discs: light intensity and the rate of photosynthesis',
  conditionLabel: 'Lamp distance',
  conditions: [10, 15, 20, 30, 45].map((d) => ({ value: d, label: `${d} cm` })),
  predict: {
    question: 'As the lamp moves closer, the discs will float…',
    options: ['sooner', 'later', 'at the same time'],
    answer: 0,
    explain: 'More light drives faster light-dependent reactions, so O₂ fills the air spaces sooner. Close to the lamp the curve flattens: something other than light (CO₂ or enzymes) becomes limiting.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Leaf discs whose air spaces are filled with solution sink. As they photosynthesise, oxygen collects in the spongy mesophyll and they float again. The time for half the discs to float (ET₅₀) is a measure of rate: rate ≈ 1/ET₅₀. Move the lamp and see how light intensity changes the rate.
    </p>
  ),
  steps: [
    () => ({
      id: 'medium',
      kind: 'choice',
      title: 'Choose the solution',
      instruction: 'The discs will sit in a cup of liquid. Which one?',
      why: 'Photosynthesis needs CO₂. Sodium hydrogencarbonate (bicarbonate) solution supplies dissolved CO₂, so light is the factor you are testing, not CO₂ supply.',
      options: [
        { text: '0.2% sodium bicarbonate with a drop of soap', score: 1, why: 'Right: a CO₂ source, and the soap helps the solution wet the leaf.' },
        { text: 'Tap water', score: 0.2, why: 'Very little dissolved CO₂: your discs will barely float, whatever the light.' },
      ],
    }),
    () => ({
      id: 'vacuum',
      kind: 'scrub',
      axis: 'y',
      title: 'Infiltrate the discs',
      instruction: 'Discs and solution are in a syringe with the tip sealed. Pull the plunger up and down 8 times in 6 seconds to draw the air out of the leaves.',
      why: 'The vacuum pulls air out of the air spaces and solution flows in, so the discs sink. Discs that keep air float before they have made any oxygen and spoil the timing.',
      strokes: 8,
      seconds: 6,
      width: 300,
      height: 200,
      art: (progress, p) => (
        <g>
          <rect x="120" y="30" width="60" height="150" rx="4" fill={PAPER} stroke={INK} strokeWidth="1.6" />
          <rect x="121" y="110" width="58" height="69" fill="rgba(133,139,114,0.35)" />
          {range(10).map((i) => (
            <ellipse key={i} cx={130 + (i % 5) * 10} cy={progress > i / 10 ? 168 - (i % 2) * 6 : 118 + (i % 3) * 8} rx="5" ry="2" fill="#4d5f37" />
          ))}
          <rect x="128" y={Math.min(100, Math.max(20, (p?.y ?? 60) - 20))} width="44" height="8" fill={CAMEL} stroke={INK} />
          <rect x="146" y={Math.min(100, Math.max(20, (p?.y ?? 60) - 20)) - 40} width="8" height="40" fill={CAMEL} stroke={INK} />
          <text x="150" y="196" textAnchor="middle" fontSize="10" fontStyle="italic" fill={INK}>
            {progress >= 1 ? 'All discs sunk!' : 'pull and push'}
          </text>
        </g>
      ),
    }),
    (ctx) => ({
      id: 'lamp',
      kind: 'drag',
      axis: 'x',
      title: 'Place the lamp',
      instruction: `Slide the lamp along the bench so its bulb is exactly ${ctx.cond} cm from the cup.`,
      why: 'Light intensity falls with the square of distance (I ∝ 1/d²). Halving the distance gives four times the light, so small placing errors matter close to the cup.',
      width: 360,
      height: 150,
      start: { x: 330, y: 60 },
      targets: [{ x: 40 + ctx.cond * 6, y: 60, r: 4 }],
      showTarget: false,
      measure: (x) => Math.max(5, (x - 40) / 6),
      scene: (
        <g>
          <path d="M14 40 L20 92 H44 L50 40" fill="rgba(133,139,114,0.3)" stroke={INK} strokeWidth="1.4" />
          <HRuler x={40} y={100} mm={50} px={6} />
          <text x="40" y="140" fontSize="8" fill={INK} fontStyle="italic">
            distance from cup (×10 = cm)
          </text>
        </g>
      ),
      item: (
        <g>
          <circle r="13" fill="#f3e2a6" stroke={INK} strokeWidth="1.4" />
          <path d="M-6 -14 L-12 -34 H12 L6 -14" fill={WINE} stroke={INK} />
          <line x1="0" x2="0" y1="14" y2="40" stroke={WINE} strokeDasharray="2 2" />
        </g>
      ),
    }),
    () => ({
      id: 'shield',
      kind: 'choice',
      title: 'The lamp is warm',
      instruction: 'Close to the cup, the bulb also heats the solution. What do you do?',
      why: 'Temperature also changes the rate of photosynthesis. A water heat shield (or an LED) keeps temperature controlled, so only light varies.',
      options: [
        { text: 'Put a beaker of water between lamp and cup', score: 1, why: 'Good: the water absorbs heat and lets light through.' },
        { text: 'Nothing, warmth won’t matter', score: 0.3, why: 'Close runs will now be warmer too, so you cannot tell how much of the effect is light. (Your discs float about 12% faster than light alone explains.)' },
      ],
    }),
    (ctx) => {
      const { times, et50 } = discTimes(ctx);
      const max = Math.min(90, Math.max(12, et50 * 2.2));
      return {
        id: 'et50',
        kind: 'timer',
        title: 'Watch the discs',
        instruction: 'Switch on the lamp. Stop the clock when the 5th disc floats (half of the ten).',
        why: 'ET₅₀, the median floating time, is less affected by one odd disc than the first or last disc would be.',
        target: et50,
        tolerance: Math.max(0.4, et50 * 0.08),
        speed: max / 18,
        max,
        unit: 'minutes',
        startLabel: 'Lamp on',
        render: (v) => (
          <div style={{ textAlign: 'center' }}>
            <DiscCup t={v} times={times} />
            <div className="pk-readout">{v.toFixed(1)} min</div>
          </div>
        ),
      };
    },
  ],
  outcome: (ctx) => {
    const t = Math.max(0.1, num(ctx, 'et50', 10));
    const d = num(ctx, 'lamp', ctx.cond);
    return {
      row: { d, I: lightAt(d), et50: t, rate: 1 / t },
      headline: (
        <p style={{ margin: 0 }}>
          At {d.toFixed(0)} cm (relative light {lightAt(d).toFixed(2)}) half the discs floated after <strong>{t.toFixed(1)} min</strong>, a rate of <strong>{(1 / t).toFixed(3)} min⁻¹</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'rate', label: 'Rate 1/ET₅₀ (min⁻¹)', digits: 3 },
    { key: 'et50', label: 'ET₅₀ (min)', digits: 1 },
    { key: 'd', label: 'Actual distance (cm)', digits: 1 },
    { key: 'I', label: 'Relative light', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'rate', {
      xDomain: [0, 1.1],
      yDomain: [0, 0.2],
      xLabel: 'relative light intensity (1 at 10 cm)',
      yLabel: 'rate (1/ET₅₀, min⁻¹)',
      x: (c) => lightAt(c),
      curve: range(56).map((i) => [i / 50, discRate(i / 50)]),
    }),
});

/* ================================================================== */
/* 2. Yeast respiration                                                */
/* ================================================================== */

/** CO₂ production by yeast relative to the maximum: optimum near 35 °C, enzymes denature above ~45 °C. */
export const yeastFactor = (T: number) => Math.exp(-(((T - 35) / 13) ** 2)) / (1 + Math.exp((T - 46) / 2.2));
const YEAST_MAX = 1.6; // mL CO₂ per minute at optimum

export const YeastRespiration = makePractical({
  id: 'yeast-respiration',
  recordTitle: 'Yeast respiration: temperature and CO₂ production',
  conditionLabel: 'Water-bath temperature',
  conditions: [10, 20, 30, 40, 50].map((t) => ({ value: t, label: `${t} °C` })),
  summaryKey: 'rate',
  predict: {
    question: 'Which temperature will give the most gas?',
    options: ['10 °C', '30–40 °C', '50 °C'],
    answer: 1,
    explain: 'Respiration is a chain of enzyme-catalysed steps, so its rate rises with temperature up to an optimum and falls when enzymes denature.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Yeast respires glucose and releases CO₂: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ (anaerobically). Collect the gas in a syringe for 5 minutes at different temperatures and compare the rates.
    </p>
  ),
  steps: [
    () => ({
      id: 'glucose',
      kind: 'pour',
      vessel: 'tube',
      title: 'Glucose solution',
      instruction: 'Pour 10 mL of 5% glucose solution into the boiling tube.',
      why: 'The substrate volume and concentration are controlled variables. Too little glucose and the yeast may run out; different volumes change how much gas dissolves.',
      max: 20,
      target: 10,
      tolerance: 0.8,
      unit: 'mL',
      rate: 4,
      liquid: 'rgba(216,197,167,0.6)',
      label: 'glucose',
    }),
    (ctx) => ({
      id: 'bath',
      kind: 'band',
      title: 'Warm the tube',
      instruction: `Keep the water bath at ${ctx.cond} °C while the tube equilibrates (8 s).`,
      why: 'If the yeast is added before the tube reaches temperature, the first minutes run at the wrong temperature.',
      label: 'Bath',
      unit: '°C',
      min: 0,
      max: 70,
      target: ctx.cond,
      band: 2,
      seconds: 8,
      start: 22,
      drift: 2.5,
      control: 'Heater / ice',
    }),
    () => ({
      id: 'yeast',
      kind: 'drag',
      title: 'Add the yeast',
      instruction: 'Tip a spatula of yeast suspension into the tube, then fit the bung and syringe.',
      why: 'Adding yeast starts the reaction. The bung must seal or gas escapes past it instead of moving the syringe.',
      width: 320,
      height: 220,
      start: { x: 60, y: 50 },
      targets: [{ x: 210, y: 70, r: 16 }],
      scene: (
        <g>
          <path d="M190 60 V190 a20 20 0 0 0 40 0 V60" fill={PAPER} stroke={INK} strokeWidth="1.6" />
          <rect x="191" y="120" width="38" height="90" fill="rgba(216,197,167,0.6)" />
        </g>
      ),
      item: (
        <g>
          <rect x="-40" y="-3" width="50" height="6" fill={CAMEL} stroke={INK} />
          <ellipse cx="14" cy="0" rx="10" ry="6" fill="#e9dcc0" stroke={INK} />
        </g>
      ),
    }),
    (ctx) => ({
      id: 'clock',
      kind: 'timer',
      title: 'Collect the gas',
      instruction: 'Time-lapse: stop the clock at 5 minutes.',
      why: 'Every temperature gets the same collection time, so the gas volumes are comparable as rates.',
      target: 5,
      tolerance: 0.25,
      speed: 0.5,
      max: 10,
      unit: 'minutes',
      startLabel: 'Start collecting',
      render: (v) => {
        const vol = gasVol(ctx, v);
        return (
          <div style={{ textAlign: 'center' }}>
            <Syringe ml={vol} />
            <div className="pk-readout">{v.toFixed(2)} min</div>
          </div>
        );
      },
    }),
    (ctx) => {
      const vol = gasVol(ctx, num(ctx, 'clock', 5));
      return {
        id: 'read',
        kind: 'read',
        title: 'Read the syringe',
        instruction: 'Read the gas volume from the syringe scale (to the nearest 0.1 mL).',
        why: 'Reading at eye level with the plunger edge avoids parallax error.',
        art: <Syringe ml={vol} />,
        truth: vol,
        tolerance: 0.15,
        unit: 'mL',
      };
    },
  ],
  outcome: (ctx) => {
    const vol = num(ctx, 'read', 0);
    const t = num(ctx, 'clock', 5);
    return {
      row: { vol, rate: vol / t, Tbath: ctx.cond },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.condLabel} the yeast released <strong>{vol.toFixed(1)} mL</strong> of CO₂ in {t.toFixed(1)} min: <strong>{(vol / t).toFixed(2)} mL/min</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'rate', label: 'Rate (mL/min)', digits: 2 },
    { key: 'vol', label: 'Gas (mL)', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'rate', { xDomain: [0, 60], yDomain: [0, 2], xLabel: 'temperature (°C)', yLabel: 'CO₂ (mL/min)', curve: range(61).map((t) => [t, YEAST_MAX * yeastFactor(t)]) }),
});

function gasVol(ctx: RunCtx, minutes: number) {
  const r = ctx.results;
  const frac = r.bath?.aux ?? 1;
  const tEff = ctx.cond * frac + (r.bath?.value ?? ctx.cond) * (1 - frac);
  const sub = Math.min(1, (r.glucose?.value ?? 10) / 10);
  const seal = (r.yeast?.aux ?? 0) > 1.5 ? 0.85 : 1;
  const rr = rng(ctx.seed);
  return Math.max(0, YEAST_MAX * yeastFactor(tEff) * sub * seal * minutes * (1 + 0.05 * gauss(rr)));
}

function Syringe({ ml }: { ml: number }) {
  const px = 18;
  const x0 = 30;
  return (
    <svg viewBox="0 0 300 90" width="100%" style={{ maxWidth: 340 }} aria-label="Gas syringe">
      <rect x={x0} y="30" width={px * 12} height="26" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x={x0 + Math.min(12, ml) * px} y="32" width="6" height="22" fill={CAMEL} stroke={INK} />
      <rect x={x0 + Math.min(12, ml) * px + 6} y="40" width={260 - Math.min(12, ml) * px} height="6" fill={CAMEL} stroke={INK} />
      <path d={`M${x0} 43 H10`} stroke={INK} strokeWidth="3" />
      {range(121).map((i) => (
        <line key={i} x1={x0 + (i * px) / 10} x2={x0 + (i * px) / 10} y1="30" y2={30 + (i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4)} stroke={INK} strokeWidth={i % 10 === 0 ? 1 : 0.5} />
      ))}
      {range(13).map((i) => (
        <text key={i} x={x0 + i * px} y="24" fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fill={INK}>
          {i}
        </text>
      ))}
      <text x="150" y="80" fontSize="9" textAnchor="middle" fontStyle="italic" fill={INK}>
        mL
      </text>
    </svg>
  );
}

/* ================================================================== */
/* 3. Onion root-tip mitosis                                           */
/* ================================================================== */

/** Expected mitotic index by distance from the root tip (mm). */
export const MITOTIC_INDEX: Record<number, number> = { 1: 0.22, 3: 0.1, 6: 0.02 };

function rootCells(ctx: RunCtx) {
  const r = rng(ctx.seed);
  const cols = 7;
  const rows = 5;
  const n = cols * rows;
  const goodSquash = (ctx.results.squash?.value ?? 1) > 0.6;
  const mi = MITOTIC_INDEX[ctx.cond] ?? 0.1;
  const k = Math.min(n, noisyCount(r, mi * n));
  const ids = new Set<number>();
  while (ids.size < k) ids.add(Math.floor(r() * n));
  return range(n).map((i) => {
    const x = 26 + (i % cols) * 44 + (goodSquash ? 0 : (r() - 0.5) * 10);
    const y = 26 + Math.floor(i / cols) * 44 + (goodSquash ? 0 : (r() - 0.5) * 10);
    const stage = ids.has(i) ? 1 + Math.floor(r() * 4) : 0;
    return { x, y, stage };
  });
}

function RootCell({ stage }: { stage: number }) {
  const body = <rect x="-20" y="-19" width="40" height="38" rx="4" fill="#efdcc0" stroke={INK} strokeWidth="0.8" />;
  if (stage === 0)
    return (
      <g>
        {body}
        <circle r="7" fill="#c99aa0" stroke={INK} strokeWidth="0.6" />
        <circle r="1.6" cx="2" cy="-1" fill={WINE} />
      </g>
    );
  const chrom = (x: number, y: number, rot: number, k: number) => <path key={k} d="M-4 0 Q0 -3 4 0" transform={`translate(${x} ${y}) rotate(${rot})`} stroke={WINE} strokeWidth="2.2" fill="none" />;
  return (
    <g>
      {body}
      {stage === 1 && range(6).map((k) => chrom(-6 + (k % 3) * 6, -4 + Math.floor(k / 3) * 8, k * 50, k))}
      {stage === 2 && range(6).map((k) => chrom(0, -10 + k * 4, 90, k))}
      {stage === 3 && range(6).map((k) => chrom(k < 3 ? -11 : 11, -6 + (k % 3) * 6, k < 3 ? 20 : -20, k))}
      {stage === 4 && (
        <g>
          <line x1="-20" x2="20" y1="0" y2="0" stroke={INK} strokeWidth="1" />
          <circle cy="-9" r="5" fill="#c99aa0" stroke={WINE} />
          <circle cy="9" r="5" fill="#c99aa0" stroke={WINE} />
        </g>
      )}
    </g>
  );
}

export const RootTipMitosis = makePractical({
  id: 'root-tip-mitosis',
  recordTitle: 'Onion root-tip squash: mitotic index by region',
  conditionLabel: 'Distance from the root tip',
  conditions: [1, 3, 6].map((d) => ({ value: d, label: `${d} mm` })),
  summaryKey: 'mi',
  predict: {
    question: 'Where will you find the most dividing cells?',
    options: ['Right behind the tip (1 mm)', 'Evenly along the root', 'Further back (6 mm)'],
    answer: 0,
    explain: 'The apical meristem sits just behind the root cap. Further back, cells stop dividing and elongate, so the mitotic index falls.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Stain a squashed onion root tip, focus the microscope and count the cells in a stage of mitosis. The <strong>mitotic index</strong> = cells in mitosis ÷ total cells. Compare regions at different distances from the tip.
    </p>
  ),
  steps: [
    () => ({
      id: 'hcl',
      kind: 'choice',
      title: 'Soften the tip',
      instruction: 'Before staining, the root tip goes into warm 1 M hydrochloric acid for a few minutes. Why?',
      why: 'Acid hydrolysis breaks down the pectin middle lamella that glues plant cells together, so the cells separate into a single layer when squashed. It also stops division, fixing the cells at the stage they were in.',
      options: [
        { text: 'It separates the cells and stops them dividing', score: 1, why: 'Right.' },
        { text: 'It stains the chromosomes', score: 0, why: 'No: the stain (toluidine blue or orcein) does that. Acid separates the cells.' },
        { text: 'It kills bacteria on the root', score: 0.2, why: 'Not the purpose. The acid’s job is to separate the cells.' },
      ],
    }),
    () => ({
      id: 'squash',
      kind: 'scrub',
      axis: 'y',
      title: 'Squash',
      instruction: 'Cover slip on, press firmly with your thumb through filter paper: 6 presses in 5 seconds. Don’t twist!',
      why: 'A good squash spreads the cells into one layer so each is seen once and none overlap.',
      strokes: 6,
      seconds: 5,
      width: 300,
      height: 170,
      art: (progress, p) => (
        <g>
          <rect x="20" y="90" width="260" height="40" fill="#eef1ec" stroke={INK} />
          <rect x="110" y="84" width="80" height="6" fill="#fbfbf7" stroke={INK} />
          <ellipse cx="150" cy="96" rx={10 + progress * 28} ry={3 + progress * 3} fill="rgba(116,49,61,0.4)" />
          <ellipse cx={p?.x ?? 150} cy={Math.min(80, p?.y ?? 50)} rx="22" ry="16" fill="#e7c9a9" stroke={INK} />
        </g>
      ),
    }),
    (ctx) => {
      const focus = 20 + rng(ctx.seed + 7)() * 60;
      const cells = rootCells(ctx);
      return {
        id: 'focus',
        kind: 'tune',
        hideValue: true,
        title: 'Focus',
        instruction: 'At ×400, turn the fine-focus knob until the chromosomes are crisp, then confirm.',
        why: 'Only a sharp image lets you tell prophase chromatin from an interphase nucleus. Use the fine focus at high power so the objective never hits the slide.',
        min: 0,
        max: 100,
        step: 0.5,
        start: 0,
        unit: '',
        control: 'Fine focus',
        truth: focus,
        tolerance: 4,
        describe: (v) => (Math.abs(v - focus) < 4 ? 'Sharp!' : Math.abs(v - focus) < 10 ? 'Nearly sharp: details are a little soft.' : 'Still blurry.'),
        art: (v) => (
          <ScopeField id="mitosis-focus" blur={Math.abs(v - focus) / 4} label="Microscope field">
            {cells.map((c, i) => (
              <g key={i} transform={`translate(${22 + c.x * 0.82} ${50 + c.y * 0.82}) scale(0.82)`}>
                <RootCell stage={c.stage} />
              </g>
            ))}
          </ScopeField>
        ),
      };
    },
    (ctx) => {
      const cells = rootCells(ctx);
      const blur = Math.max(0, (ctx.results.focus?.score ?? 1) < 0.6 ? 2.2 : 0);
      return {
        id: 'count',
        kind: 'tap',
        title: 'Count dividing cells',
        instruction: `Tap every cell in a stage of mitosis (condensed chromosomes, a metaphase plate, separating chromatids or two new nuclei). There are ${cells.length} cells in view.`,
        why: 'Interphase nuclei have diffuse chromatin and a nucleolus. Any cell with visible chromosomes, or two nuclei forming, counts as dividing.',
        width: 320,
        height: 240,
        targetName: 'dividing cells',
        blur,
        background: <rect x="0" y="0" width="320" height="240" fill="#fbf6ea" />,
        items: cells.map((c) => ({ x: c.x, y: c.y, r: 19, fill: 'transparent', isTarget: c.stage > 0, art: <RootCell stage={c.stage} /> })),
      };
    },
    (ctx) => {
      const k = num(ctx, 'count', 0);
      return {
        id: 'mi',
        kind: 'read',
        title: 'Mitotic index',
        instruction: `You counted ${k} dividing cells out of 35. Enter the mitotic index as a decimal.`,
        why: 'The mitotic index estimates the fraction of the cell cycle spent in mitosis, and so how actively the tissue is growing.',
        art: <div className="pk-formula">MI = {k} / 35 = ?</div>,
        truth: k / 35,
        tolerance: 0.006,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const mi = num(ctx, 'mi', 0);
    return {
      row: { mi, dividing: num(ctx, 'count', 0) },
      headline: (
        <p style={{ margin: 0 }}>
          {ctx.condLabel} from the tip: mitotic index <strong>{mi.toFixed(2)}</strong> ({(mi * 100).toFixed(0)}% of cells dividing).
        </p>
      ),
    };
  },
  columns: [
    { key: 'mi', label: 'Mitotic index', digits: 3 },
    { key: 'dividing', label: 'Dividing cells', digits: 0 },
  ],
  chart: (runs) => condChart(runs, 'mi', { xDomain: [0, 7], yDomain: [0, 0.4], xLabel: 'distance from tip (mm)', yLabel: 'mitotic index' }),
});

/* ================================================================== */
/* 4. Fruit-fly cross and chi-square                                   */
/* ================================================================== */

export const CROSSES = [
  { label: 'Monohybrid F₂ (Vg/vg × Vg/vg)', classes: ['normal wings', 'vestigial wings'], ratio: [3, 1] },
  { label: 'Dihybrid F₂ (unlinked)', classes: ['normal, red', 'normal, sepia', 'vestigial, red', 'vestigial, sepia'], ratio: [9, 3, 3, 1] },
  { label: 'Test cross (unlinked)', classes: ['normal, red', 'normal, sepia', 'vestigial, red', 'vestigial, sepia'], ratio: [1, 1, 1, 1] },
  { label: 'Test cross (linked genes?)', classes: ['normal, red', 'normal, sepia', 'vestigial, red', 'vestigial, sepia'], ratio: [1, 1, 1, 1], truth: [0.41, 0.09, 0.09, 0.41] },
];
/** Critical χ² values at α = 0.05. */
export const CHI_CRIT: Record<number, number> = { 1: 3.841, 2: 5.991, 3: 7.815, 4: 9.488, 5: 11.07 };
export function chiSquare(obs: number[], ratio: number[]) {
  const n = obs.reduce((a, b) => a + b, 0);
  const tot = ratio.reduce((a, b) => a + b, 0);
  return obs.reduce((s, o, i) => {
    const e = (n * ratio[i]) / tot;
    return s + (o - e) ** 2 / e;
  }, 0);
}

function flyCounts(ctx: RunCtx) {
  const c = CROSSES[ctx.cond];
  const r = rng(ctx.seed);
  const p = c.truth ?? c.ratio.map((x) => x / c.ratio.reduce((a, b) => a + b, 0));
  const N = 160;
  const counts = p.map(() => 0);
  const flies: number[] = [];
  for (let i = 0; i < N; i++) {
    let u = r();
    let k = 0;
    while (k < p.length - 1 && u > p[k]) {
      u -= p[k];
      k++;
    }
    counts[k]++;
    flies.push(k);
  }
  return { counts, flies, c };
}

export const FlyCross = makePractical({
  id: 'fly-cross',
  recordTitle: 'Drosophila crosses: chi-square goodness of fit',
  conditionLabel: 'Cross',
  conditions: CROSSES.map((c, i) => ({ value: i, label: c.label })),
  summaryKey: 'chi2',
  intro: (
    <p style={{ margin: 0 }}>
      Anaesthetise the offspring of a cross, sort them by phenotype, and test whether the counts fit the Mendelian ratio with a chi-square test: χ² = Σ (O − E)² / E, df = classes − 1.
    </p>
  ),
  steps: [
    () => ({
      id: 'ether',
      kind: 'timer',
      title: 'Anaesthetise',
      instruction: 'The flies are in the anaesthetiser. Stop at 40 seconds: long enough to stop them moving, not so long that they die.',
      why: 'Over-anaesthetised flies die and their wings stick out at 45°, which makes wing phenotypes hard to score. Under-anaesthetised flies escape while you sort.',
      target: 40,
      tolerance: 6,
      speed: 4,
      max: 120,
      unit: 'seconds',
      startLabel: 'Start',
    }),
    (ctx) => {
      const { flies, c } = flyCounts(ctx);
      const pick = flies.slice(0, 8);
      return {
        id: 'sort',
        kind: 'sort',
        title: 'Score the phenotypes',
        instruction: 'Sort these eight flies under the stereo microscope. Wing shape: normal wings reach past the abdomen; vestigial wings are crumpled stubs. Eye colour: red is bright; sepia is dark brown.',
        why: 'Scoring errors move flies between classes and inflate χ². Each fly is scored on every trait before it is moved.',
        bins: c.classes,
        items: pick.map((k, i) => ({
          label: `Fly ${i + 1}: ${describeFly(c.classes[k])}`,
          answer: k,
          why: `Fly ${i + 1} was ${c.classes[k]}.`,
        })),
      };
    },
    (ctx) => {
      const { counts, c } = flyCounts(ctx);
      const errs = 8 - (ctx.results.sort?.value ?? 8);
      const obs = counts.map((x) => x);
      // Mis-scored flies end up in a neighbouring class.
      for (let e = 0; e < errs; e++) {
        const from = e % obs.length;
        if (obs[from] > 0) {
          obs[from]--;
          obs[(from + 1) % obs.length]++;
        }
      }
      const n = obs.reduce((a, b) => a + b, 0);
      const tot = c.ratio.reduce((a, b) => a + b, 0);
      const chi = chiSquare(obs, c.ratio);
      return {
        id: 'chi',
        kind: 'read',
        title: 'Compute χ²',
        instruction: (
          <div>
            <p style={{ marginTop: 0 }}>Your group’s tallies for {n} flies (expected ratio {c.ratio.join(' : ')}):</p>
            <table className="data small">
              <thead>
                <tr>
                  <th>Phenotype</th>
                  <th>Observed</th>
                  <th>Expected</th>
                </tr>
              </thead>
              <tbody>
                {c.classes.map((cl, i) => (
                  <tr key={cl}>
                    <td>{cl}</td>
                    <td>{obs[i]}</td>
                    <td>{((n * c.ratio[i]) / tot).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="tiny muted" style={{ marginBottom: 0 }}>Hidden in the tallies: {ctx.results.sort?.value ?? 8}/8 of your sorted flies were scored right.</p>
          </div>
        ),
        why: 'Each class contributes (O − E)²/E. Big contributions show which class departs most from the hypothesis.',
        art: <div className="pk-formula">χ² = Σ (O − E)² / E</div>,
        truth: chi,
        tolerance: Math.max(0.08, chi * 0.04),
        unit: '',
        // stash for the next step
      };
    },
    (ctx) => {
      const c = CROSSES[ctx.cond];
      const df = c.classes.length - 1;
      const chi = num(ctx, 'chi', 0);
      const reject = chi > CHI_CRIT[df];
      return {
        id: 'decide',
        kind: 'choice',
        title: 'Conclude',
        instruction: `df = ${df}, critical value at α = 0.05 is ${CHI_CRIT[df]}. Your χ² = ${chi.toFixed(2)}. What do you conclude?`,
        why: 'χ² larger than the critical value means differences this big would happen less than 5% of the time by chance if the ratio were right, so we reject the hypothesis. A small χ² does not prove the ratio, it only fails to reject it.',
        options: [
          { text: 'Reject the Mendelian ratio', score: reject ? 1 : 0, why: reject ? 'Correct: χ² exceeds the critical value.' : 'χ² is below the critical value, so the deviations are small enough to be chance.' },
          { text: 'Fail to reject: the data fit the ratio', score: reject ? 0 : 1, why: reject ? 'χ² exceeds the critical value: the deviation is unlikely to be chance alone.' : 'Correct: the data are consistent with the ratio (not proof of it).' },
        ],
      };
    },
  ],
  outcome: (ctx) => {
    const c = CROSSES[ctx.cond];
    const df = c.classes.length - 1;
    const chi = num(ctx, 'chi', 0);
    return {
      row: { chi2: chi, df, crit: CHI_CRIT[df], verdict: chi > CHI_CRIT[df] ? 'reject' : 'fit' },
      headline: (
        <p style={{ margin: 0 }}>
          χ² = <strong>{chi.toFixed(2)}</strong> with {df} df ({chi > CHI_CRIT[df] ? 'above' : 'below'} the critical {CHI_CRIT[df]}).{' '}
          {ctx.cond === 3 ? 'In this cross the parental combinations are far too common: the genes are linked, and recombinants make up only about 18% of offspring.' : ''}
        </p>
      ),
    };
  },
  columns: [
    { key: 'chi2', label: 'χ²', digits: 2 },
    { key: 'df', label: 'df', digits: 0 },
    { key: 'verdict', label: 'Verdict' },
  ],
});

function describeFly(cls: string) {
  const wing = cls.startsWith('vestigial') ? 'crumpled stubs for wings' : 'long wings past the abdomen';
  const eye = cls.includes('sepia') ? 'dark brown eyes' : cls.includes('red') ? 'bright red eyes' : '';
  return [wing, eye].filter(Boolean).join(', ');
}

/* ================================================================== */
/* 5. Agar cubes: size and diffusion                                   */
/* ================================================================== */

/** Depth (cm) that acid diffuses into agar in t minutes: d = k√t. */
export const diffDepth = (t: number) => 0.13 * Math.sqrt(t);
export const pctDiffused = (side: number, d: number) => 100 * (1 - Math.max(0, (side - 2 * d) / side) ** 3);

export const AgarCubes = makePractical({
  id: 'agar-cubes',
  recordTitle: 'Agar cubes: surface area to volume ratio and diffusion',
  conditionLabel: 'Cube side',
  conditions: [0.5, 1, 2, 3].map((s) => ({ value: s, label: `${s} cm` })),
  summaryKey: 'pct',
  predict: {
    question: 'Which cube will be most completely reached by the acid in 10 minutes?',
    options: ['The smallest', 'The largest', 'All the same'],
    answer: 0,
    explain: 'Acid enters at the same depth per minute in every cube, but a small cube has much more surface per unit volume, so a larger fraction of it is reached. That is why cells stay small.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Agar made pink with phenolphthalein and alkali turns colourless where acid diffuses in. Cut cubes of different sizes, soak them in vinegar for 10 minutes, and measure how much of each cube the acid reached.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'cut',
      kind: 'drag',
      axis: 'x',
      title: 'Cut the cube',
      instruction: `Slide the knife and let go at ${ctx.cond} cm to cut a cube of that side.`,
      why: 'The size of the cube is the independent variable: it must be right for the SA:V calculation to describe your cube.',
      width: 340,
      height: 150,
      start: { x: 300, y: 60 },
      targets: [{ x: 40 + ctx.cond * 80, y: 60, r: 3 }],
      showTarget: false,
      measure: (x) => Math.max(0.2, (x - 40) / 80),
      scene: (
        <g>
          <rect x="40" y="40" width="270" height="40" fill="#e8a8b0" stroke={INK} />
          <rect x="40" y="40" width="270" height="40" fill="url(#stipple)" opacity="0.3" />
          <HRuler x={40} y={90} mm={33} px={8} />
        </g>
      ),
      item: (
        <g>
          <path d="M-3 -40 H3 V30 H-3 Z" fill="#d8d8d0" stroke={INK} />
          <rect x="-6" y="-62" width="12" height="22" fill={WINE} stroke={INK} />
        </g>
      ),
    }),
    () => ({
      id: 'soak',
      kind: 'timer',
      title: 'Soak in vinegar',
      instruction: 'Time-lapse: stop the clock at 10 minutes.',
      why: 'All cubes soak for the same time. Depth grows with √t, so a longer soak would reach further into every cube.',
      target: 10,
      tolerance: 0.5,
      speed: 1,
      max: 20,
      unit: 'minutes',
      startLabel: 'Drop them in',
    }),
    (ctx) => {
      const side = num(ctx, 'cut', ctx.cond);
      const d = Math.min(side / 2, diffDepth(num(ctx, 'soak', 10)));
      const px = 200 / 3.2;
      const s = side * px;
      const inner = Math.max(0, (side - 2 * d) * px);
      return {
        id: 'depth',
        kind: 'read',
        title: 'Measure the clear zone',
        instruction: 'The cube is cut in half. Measure the depth of the colourless edge (to 0.01 cm).',
        why: 'The colourless border shows how far the acid diffused. If the cube is clear right through, the depth is half the side.',
        art: (
          <svg viewBox="0 0 260 260" width="100%" style={{ maxWidth: 300 }} aria-label="Cut cube cross-section">
            <rect x="30" y="20" width={s} height={s} fill="#f6f1e6" stroke={INK} strokeWidth="1.4" />
            {inner > 0 && <rect x={30 + (s - inner) / 2} y={20 + (s - inner) / 2} width={inner} height={inner} fill="#e8a8b0" />}
            <g transform="translate(0 0)">
              <rect x="24" y="226" width="216" height="22" fill="#efe5cf" stroke={INK} />
              {range(33).map((i) => (
                <g key={i}>
                  <line x1={30 + (i * px) / 10} x2={30 + (i * px) / 10} y1="226" y2={226 + (i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4)} stroke={INK} strokeWidth={i % 10 === 0 ? 1 : 0.5} />
                  {i % 10 === 0 && (
                    <text x={30 + (i * px) / 10} y="246" fontSize="8" textAnchor="middle" fill={INK}>
                      {i / 10}
                    </text>
                  )}
                </g>
              ))}
            </g>
          </svg>
        ),
        truth: d,
        tolerance: 0.03,
        unit: 'cm',
      };
    },
    (ctx) => {
      const side = num(ctx, 'cut', ctx.cond);
      const d = num(ctx, 'depth', 0.4);
      return {
        id: 'pct',
        kind: 'read',
        title: 'Percentage reached',
        instruction: `Side ${side.toFixed(2)} cm, depth ${d.toFixed(2)} cm. What percentage of the cube’s volume did the acid reach?`,
        why: 'The untouched core is a cube of side (s − 2d). % reached = (1 − ((s − 2d)/s)³) × 100.',
        art: <div className="pk-formula">% = (1 − ((s − 2d)/s)³) × 100</div>,
        truth: pctDiffused(side, d),
        tolerance: 2,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const side = num(ctx, 'cut', ctx.cond);
    const pct = num(ctx, 'pct', 0);
    return {
      row: { side, sav: 6 / side, pct },
      headline: (
        <p style={{ margin: 0 }}>
          A {side.toFixed(2)} cm cube (SA:V = {(6 / side).toFixed(1)} cm⁻¹) was <strong>{pct.toFixed(0)}%</strong> reached by the acid in 10 minutes.
        </p>
      ),
    };
  },
  columns: [
    { key: 'pct', label: '% volume reached', digits: 0 },
    { key: 'sav', label: 'SA:V (cm⁻¹)', digits: 1 },
    { key: 'side', label: 'Side cut (cm)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'pct', { xDomain: [0, 13], yDomain: [0, 105], xLabel: 'surface area : volume (cm⁻¹)', yLabel: '% volume reached', x: (c) => 6 / c, curve: range(60).map((i) => { const s = 0.46 + i * 0.05; return [6 / s, pctDiffused(s, diffDepth(10))]; }) }),
});

/* ================================================================== */
/* 6. Bacterial transformation (pGLO-style)                            */
/* ================================================================== */

/** Relative transformation efficiency against heat-shock duration (s), best near 50 s. */
export const shockEfficiency = (s: number) => Math.exp(-(((s - 50) / 35) ** 2));
const MAX_EFF = 8000; // transformants per µg at the best shock
const DNA_UG = 0.008; // µg of plasmid spread on the plate

export const Transformation = makePractical({
  id: 'transformation',
  recordTitle: 'Bacterial transformation: heat-shock time and efficiency',
  conditionLabel: 'Heat shock at 42 °C',
  conditions: [10, 30, 50, 90, 150].map((s) => ({ value: s, label: `${s} s` })),
  summaryKey: 'eff',
  intro: (
    <p style={{ margin: 0 }}>
      Bacteria in cold calcium chloride take up a plasmid carrying ampicillin resistance and the green fluorescent protein gene (switched on by arabinose). A brief heat shock helps the plasmid in. Plate on LB + ampicillin + arabinose and count the glowing colonies. Transformation efficiency = transformed colonies ÷ µg of DNA spread.
    </p>
  ),
  steps: [
    () => ({
      id: 'cacl',
      kind: 'pour',
      vessel: 'tube',
      title: 'Transformation solution',
      instruction: 'Pipette 0.25 mL of ice-cold CaCl₂ into the micro test tube.',
      why: 'Ca²⁺ ions neutralise the negative charges on DNA and on the membrane’s phospholipids, so the plasmid can get close to the cell surface.',
      max: 1,
      target: 0.25,
      tolerance: 0.03,
      unit: 'mL',
      rate: 0.12,
      liquid: 'rgba(196,164,124,0.35)',
      label: 'CaCl₂',
    }),
    () => ({
      id: 'loop',
      kind: 'drag',
      title: 'Pick a colony',
      instruction: 'Touch the sterile loop to a single colony on the starter plate, then drag it into the tube.',
      why: 'One well-isolated colony gives a known, healthy population of cells. Touch nothing else with the loop, or you add contaminants.',
      width: 340,
      height: 220,
      start: { x: 80, y: 120 },
      targets: [{ x: 270, y: 70, r: 16 }],
      scene: (
        <g>
          <circle cx="80" cy="140" r="64" fill="#efe3c4" stroke={INK} strokeWidth="1.5" />
          {[[60, 120], [95, 150], [70, 165], [104, 118]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5" fill="#f5efdf" stroke={INK} strokeWidth="0.7" />
          ))}
          <path d="M255 40 V120 a15 15 0 0 0 30 0 V40" fill={PAPER} stroke={INK} strokeWidth="1.5" />
          <rect x="256" y="100" width="28" height="34" fill="rgba(196,164,124,0.35)" />
        </g>
      ),
      item: (
        <g>
          <circle r="5" fill="none" stroke={INK} strokeWidth="1.5" />
          <line x1="4" y1="-4" x2="40" y2="-40" stroke={INK} strokeWidth="1.5" />
        </g>
      ),
    }),
    () => ({
      id: 'ice',
      kind: 'choice',
      title: 'Before the shock',
      instruction: 'Plasmid added. Now what?',
      why: 'The ice–heat–ice sequence matters: the sudden temperature change briefly makes the membrane more permeable.',
      options: [
        { text: 'Ice for 10 minutes, then the heat shock', score: 1, why: 'Right: cold first, then the shock.' },
        { text: 'Straight into the 42 °C bath', score: 0.3, why: 'Without the cold step the temperature jump is smaller and fewer cells take up the plasmid.' },
      ],
    }),
    (ctx) => ({
      id: 'shock',
      kind: 'timer',
      title: 'Heat shock',
      instruction: `Tube in the 42 °C bath: stop at exactly ${ctx.cond} seconds, then back on ice.`,
      why: 'Too short a shock does little; too long kills cells. The timing changes efficiency several-fold.',
      target: ctx.cond,
      tolerance: Math.max(2, ctx.cond * 0.08),
      speed: ctx.cond > 60 ? 8 : 4,
      max: Math.max(60, ctx.cond * 2),
      unit: 'seconds',
      startLabel: 'Into the bath',
    }),
    () => ({
      id: 'incubate',
      kind: 'band',
      title: 'Incubate overnight',
      instruction: 'Keep the incubator at 37 °C (time-lapse, 8 s).',
      why: 'Bacteria grow fastest near body temperature, and the GFP protein folds properly there.',
      label: 'Incubator',
      unit: '°C',
      min: 20,
      max: 50,
      target: 37,
      band: 2,
      seconds: 8,
      start: 25,
      drift: 1.5,
      control: 'Thermostat',
    }),
    (ctx) => {
      const r = rng(ctx.seed);
      const shock = num(ctx, 'shock', ctx.cond);
      const iceF = (ctx.results.ice?.value ?? 0) === 0 ? 1 : 0.35;
      const volF = Math.min(1, num(ctx, 'cacl', 0.25) / 0.25);
      const loopF = (ctx.results.loop?.aux ?? 0) > 1.5 ? 0.6 : 1;
      const mean = MAX_EFF * DNA_UG * shockEfficiency(shock) * iceF * volF * loopF;
      const k = Math.min(70, noisyCount(r, mean));
      const pts = scatter(r, k + 4, 300, 300, 18, true);
      return {
        id: 'count',
        kind: 'tap',
        title: 'Count glowing colonies',
        instruction: 'Under the UV lamp, tap every green, glowing colony. Ignore the pale non-glowing specks (satellite colonies).',
        why: 'Only transformed cells survive ampicillin and glow on arabinose. Tiny satellite colonies grow where ampicillin has been broken down, not because they carry the plasmid.',
        width: 300,
        height: 300,
        targetName: 'glowing colonies',
        background: (
          <g>
            <circle cx="150" cy="150" r="146" fill="#2d2f2a" stroke={INK} strokeWidth="2" />
            <circle cx="150" cy="150" r="140" fill="#3a3d33" />
          </g>
        ),
        items: pts.map((p, i) => ({ x: p.x, y: p.y, r: i < k ? 6.5 : 3, fill: i < k ? '#9fe07a' : '#8c8a7e', isTarget: i < k })),
      };
    },
    (ctx) => {
      const k = num(ctx, 'count', 0);
      return {
        id: 'eff',
        kind: 'read',
        title: 'Transformation efficiency',
        instruction: `You counted ${k} colonies. ${DNA_UG} µg of plasmid was spread on the plate. Efficiency = colonies ÷ µg DNA.`,
        why: 'Efficiency lets labs compare methods regardless of how much DNA they used.',
        art: <div className="pk-formula">{k} ÷ {DNA_UG} µg = ? transformants/µg</div>,
        truth: k / DNA_UG,
        tolerance: Math.max(20, (k / DNA_UG) * 0.02),
        unit: 'per µg',
      };
    },
  ],
  outcome: (ctx) => {
    const e = num(ctx, 'eff', 0);
    return {
      row: { eff: e, colonies: num(ctx, 'count', 0), shock: num(ctx, 'shock', ctx.cond) },
      headline: (
        <p style={{ margin: 0 }}>
          A {num(ctx, 'shock', ctx.cond).toFixed(0)} s heat shock gave <strong>{num(ctx, 'count', 0)}</strong> glowing colonies: <strong>{e.toFixed(0)} transformants/µg</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'eff', label: 'Efficiency (per µg)', digits: 0 },
    { key: 'colonies', label: 'Colonies', digits: 0 },
    { key: 'shock', label: 'Actual shock (s)', digits: 0 },
  ],
  chart: (runs) => condChart(runs, 'eff', { xDomain: [0, 160], yDomain: [0, 10000], xLabel: 'heat shock (s)', yLabel: 'transformants per µg', curve: range(81).map((i) => [i * 2, MAX_EFF * shockEfficiency(i * 2)]) }),
});

/* ================================================================== */
/* 7. Mark–recapture                                                   */
/* ================================================================== */

export const MEADOWS = [
  { label: 'Meadow A', N: 90 },
  { label: 'Meadow B', N: 160 },
  { label: 'Meadow C', N: 260 },
];
export const lincoln = (M: number, n: number, m: number) => (m > 0 ? (M * n) / m : NaN);

function Beetle({ dot }: { dot: boolean }) {
  return (
    <g>
      <ellipse rx="7" ry="9" fill="#4a3b2c" stroke={INK} strokeWidth="0.8" />
      <line x1="0" x2="0" y1="-8" y2="9" stroke="#2b2219" strokeWidth="0.8" />
      <circle cy="-10" r="3.5" fill="#2b2219" />
      {dot && <circle cx="2.5" cy="2" r="3" fill="#f3e9cf" stroke={INK} strokeWidth="0.6" />}
    </g>
  );
}

function recapture(ctx: RunCtx) {
  const meadow = MEADOWS[ctx.cond];
  const r = rng(ctx.seed);
  const M = 30;
  const n = 30;
  const mix = ctx.results.mix?.value ?? 1;
  const trap = (ctx.results.wait?.value ?? 0) === 0 ? 1 : 1.6; // trap-happy marked beetles if re-trapped at once
  const pMarked = Math.min(0.95, (M / meadow.N) * (1 + (1 - mix) * 1.5) * trap);
  const marks = range(n).map(() => r() < pMarked);
  if (!marks.some(Boolean)) marks[0] = true;
  return { M, n, marks, pts: scatter(r, n, 320, 240, 22) };
}

export const MarkRecapture = makePractical({
  id: 'mark-recapture',
  recordTitle: 'Mark–recapture: estimating a beetle population',
  conditionLabel: 'Site',
  conditions: MEADOWS.map((m, i) => ({ value: i, label: m.label })),
  summaryKey: 'Nhat',
  intro: (
    <p style={{ margin: 0 }}>
      Catch 30 ground beetles, mark each with a dot of paint and release them. Later, catch another 30 and count how many are marked. If marked beetles have mixed back in, the marked fraction in the second sample matches the marked fraction in the whole population: N̂ = M × n ÷ m (Lincoln–Petersen).
    </p>
  ),
  steps: [
    () => {
      const pts = scatter(rng(11), 30, 320, 240, 22);
      return {
        id: 'mark',
        kind: 'tap',
        title: 'Mark the first catch',
        instruction: 'Tap all 30 beetles in the tray to give each one a small paint dot.',
        why: 'The mark must not harm the animal or make it easier for predators (or you) to spot, or marked animals will be under- or over-represented later.',
        width: 320,
        height: 240,
        targetName: 'beetles',
        background: <rect x="2" y="2" width="316" height="236" rx="10" fill="#efe5cf" stroke={INK} strokeWidth="1.4" />,
        items: pts.map((p) => ({ x: p.x, y: p.y, r: 11, fill: 'transparent', isTarget: true, art: <Beetle dot={false} /> })),
      };
    },
    () => ({
      id: 'mix',
      kind: 'scrub',
      title: 'Release them across the meadow',
      instruction: 'Scatter the marked beetles widely: sweep side to side 8 times in 6 seconds.',
      why: 'If all marked beetles are released in one spot, the next trap there catches too many of them and N̂ comes out too small.',
      strokes: 8,
      seconds: 6,
      width: 320,
      height: 160,
      art: (progress, p) => (
        <g>
          <rect x="4" y="20" width="312" height="130" fill="#c9d1a8" stroke={INK} />
          {range(30).map((i) => (
            <circle key={i} cx={160 + ((i * 37) % 140 - 70) * (0.2 + progress)} cy={85 + ((i * 53) % 90 - 45) * (0.3 + progress * 0.7)} r="3" fill="#4a3b2c" />
          ))}
          {p && <circle cx={p.x} cy={p.y} r="12" fill="none" stroke={WINE} />}
        </g>
      ),
    }),
    () => ({
      id: 'wait',
      kind: 'choice',
      title: 'When do you resample?',
      instruction: 'The pitfall traps are set again. When do you collect the second sample?',
      why: 'Marked animals need time to resume normal behaviour and mix through the population. The population must also stay closed: few births, deaths or migrations between samples.',
      options: [
        { text: 'After two days', score: 1, why: 'Good: time to mix, too short for many births or deaths.' },
        { text: 'Ten minutes later, same traps', score: 0.2, why: 'The marked beetles are still near the traps: too many will be recaptured.' },
      ],
    }),
    (ctx) => {
      const { marks, pts } = recapture(ctx);
      return {
        id: 'recap',
        kind: 'tap',
        title: 'Count the recaptures',
        instruction: 'Second catch: 30 beetles. Tap only the beetles that carry a paint dot.',
        why: 'm, the number of marked beetles recaptured, sits in the denominator of N̂, so every miscount changes the estimate a lot.',
        width: 320,
        height: 240,
        targetName: 'marked beetles',
        background: <rect x="2" y="2" width="316" height="236" rx="10" fill="#efe5cf" stroke={INK} strokeWidth="1.4" />,
        items: pts.map((p, i) => ({ x: p.x, y: p.y, r: 11, fill: 'transparent', isTarget: marks[i], art: <Beetle dot={marks[i]} /> })),
      };
    },
    (ctx) => {
      const m = Math.max(1, num(ctx, 'recap', 1));
      return {
        id: 'Nhat',
        kind: 'read',
        title: 'Estimate the population',
        instruction: `M = 30 marked, n = 30 in the second sample, m = ${m} recaptured. Estimate N.`,
        why: 'M/N ≈ m/n, so N̂ = Mn/m. It assumes a closed population, marks that stay on, and equal catchability.',
        art: <div className="pk-formula">N̂ = (30 × 30) / {m} = ?</div>,
        truth: lincoln(30, 30, m),
        tolerance: 2,
        unit: 'beetles',
      };
    },
  ],
  outcome: (ctx) => {
    const Nhat = num(ctx, 'Nhat', 0);
    const N = MEADOWS[ctx.cond].N;
    return {
      row: { Nhat, m: num(ctx, 'recap', 0), N },
      headline: (
        <p style={{ margin: 0 }}>
          Your estimate for {ctx.condLabel}: <strong>N̂ ≈ {Nhat.toFixed(0)}</strong>. The simulated meadow really holds <strong>{N}</strong> beetles ({(((Nhat - N) / N) * 100).toFixed(0)}% off). Small m makes estimates jumpy: repeat to see the spread.
        </p>
      ),
    };
  },
  columns: [
    { key: 'Nhat', label: 'N̂', digits: 0 },
    { key: 'm', label: 'Recaptured m', digits: 0 },
    { key: 'N', label: 'True N', digits: 0 },
  ],
  chart: (runs: RunRecord[]) => (
    <Plot xDomain={[-0.5, 2.5]} yDomain={[0, 500]} width={560} height={260} xLabel="site (A, B, C)" yLabel="estimate N̂" xTicks={[0, 1, 2]} tickFormat={(v) => MEADOWS[v]?.label.slice(-1) ?? ''} ariaLabel="Population estimates by site">
      {(s) => (
        <g>
          {MEADOWS.map((m, i) => (
            <line key={i} x1={s.x(i - 0.3)} x2={s.x(i + 0.3)} y1={s.y(m.N)} y2={s.y(m.N)} stroke={SAGE} strokeWidth="2" strokeDasharray="5 3" />
          ))}
          {runs.map((r, i) => (
            <circle key={i} cx={s.x(r.cond + ((i % 5) - 2) * 0.05)} cy={s.y(Math.min(500, Number(r.row.Nhat)))} r="5" fill={WINE} stroke={INK} />
          ))}
        </g>
      )}
    </Plot>
  ),
});

export const _bioTest = { discTimes, gasVol, flyCounts, recapture, linFit, Thermometer, Dish };

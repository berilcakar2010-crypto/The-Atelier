/**
 * Neuroscience practicals: the resting potential against extracellular K⁺,
 * nerve conduction velocity against limb temperature, and two-point
 * discrimination thresholds across the body.
 */
import { rng, gauss, condChart, INK, WINE, CAMEL, PAPER, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Resting potential against extracellular K⁺                       */
/* ================================================================== */

/** RT/F at 37 °C (mV). */
export const RT_F = (8.314462618 * 310.15) / 96485.33212 * 1000;
export const K_IN = 140;
/** Nernst potential for K⁺ (mV). */
export const eK = (kOut: number) => RT_F * Math.log(kOut / K_IN);
/** Goldman–Hodgkin–Katz membrane potential with P_Na/P_K = 0.05 (Na⁺ 145 out, 12 in). */
export const ghkVm = (kOut: number) => RT_F * Math.log((kOut + 0.05 * 145) / (K_IN + 0.05 * 12));

const ELECTRODE = [
  { text: 'Zero the electrode in the bath before impaling the cell', score: 1, why: 'The tip and junction potentials are subtracted, so the reading is the membrane potential itself.' },
  { text: 'Skip the zeroing step', score: 0.4, why: 'An uncorrected offset, here +5 mV, shifts every reading.' },
  { text: 'Use the electrode even though its tip is chipped', score: 0.3, why: 'A broken tip leaks around the membrane and shunts the potential: readings come out about 20% too small.' },
];
const applyElectrode = (v: number, k: number) => (k === 1 ? v + 5 : k === 2 ? 0.8 * v : v);

function Galvanometer({ off }: { off: number }) {
  const a = Math.max(-50, Math.min(50, off * 2)) * (Math.PI / 180);
  return (
    <svg viewBox="0 0 260 160" width="100%" style={{ maxWidth: 320 }} aria-label="Null galvanometer">
      <rect x="20" y="10" width="220" height="140" rx="10" fill={PAPER} stroke={INK} />
      <path d="M 70 110 A 60 60 0 0 1 190 110" fill="none" stroke={INK} />
      <line x1="130" y1="50" x2="130" y2="58" stroke={INK} strokeWidth="1.5" />
      <line x1="130" y1="120" x2={130 + 62 * Math.sin(a)} y2={120 - 62 * Math.cos(a)} stroke={WINE} strokeWidth="2" />
      <circle cx="130" cy="120" r="4" fill={INK} />
      <text x="130" y="142" fontSize="9" textAnchor="middle" fill={INK}>
        null when the backing-off voltage equals Vm
      </text>
    </svg>
  );
}

export const RestingPotentialK = makePractical({
  id: 'resting-potential-k',
  recordTitle: 'Resting potential against extracellular potassium',
  conditionLabel: '[K⁺] outside',
  conditions: [2.5, 5, 10, 20, 40].map((k) => ({ value: k, label: `${k} mM` })),
  summaryKey: 'Vm',
  predict: {
    question: 'You raise extracellular K⁺ from 5 to 40 mM. What happens to the resting potential?',
    options: ['It becomes less negative (depolarises)', 'It becomes more negative', 'It does not change'],
    answer: 0,
    explain: 'E_K moves toward zero as the K⁺ gradient shrinks, and the resting potential follows it, most closely at high K⁺.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Impale a neuron with a glass microelectrode in salines of different K⁺ concentration. Turn a calibrated backing-off voltage until the galvanometer reads zero: that voltage is the membrane potential. Compare it with the Nernst potential for K⁺ and plot both against log [K⁺]. This repeats the logic of Hodgkin and Katz (1949).
    </p>
  ),
  steps: [
    () => ({
      id: 'zero',
      kind: 'choice',
      title: 'Prepare the electrode',
      instruction: 'How will you set up the microelectrode?',
      why: 'Junction and tip potentials of a few millivolts are as large as the effects you want to see.',
      options: ELECTRODE,
    }),
    (ctx) => {
      const k = num(ctx, 'zero', 0);
      const truth = applyElectrode(ghkVm(ctx.cond) + 0.5 * gauss(rng(ctx.seed)), k);
      return {
        id: 'Vm',
        kind: 'tune',
        title: 'Null the galvanometer',
        instruction: 'Turn the backing-off voltage until the needle stands at zero.',
        why: 'A null method draws no current from the cell, so it does not disturb the potential being measured.',
        min: -110,
        max: 0,
        step: 0.1,
        start: 0,
        unit: 'mV',
        control: 'Backing-off voltage',
        truth,
        tolerance: 1,
        art: (v) => <Galvanometer off={truth - v} />,
      };
    },
    (ctx) => ({
      id: 'EK',
      kind: 'read',
      title: 'Nernst potential for K⁺',
      instruction: `E_K = 26.73 ln([K⁺]out / 140) with [K⁺]out = ${ctx.cond} mM.`,
      why: 'E_K is where K⁺ would be at equilibrium if the membrane were permeable only to K⁺.',
      art: <div className="pk-formula">E_K = 26.73 × ln({ctx.cond} / 140) = ?</div>,
      truth: eK(ctx.cond),
      tolerance: 0.3,
      unit: 'mV',
    }),
    (ctx) => {
      const Vm = num(ctx, 'Vm', 0);
      const E = num(ctx, 'EK', eK(ctx.cond));
      return {
        id: 'gap',
        kind: 'read',
        title: 'Distance from E_K',
        instruction: `Vm − E_K with Vm = ${Vm.toFixed(1)} mV and E_K = ${E.toFixed(1)} mV.`,
        why: 'A positive gap means the small Na⁺ leak pulls the membrane above E_K.',
        art: <div className="pk-formula">{Vm.toFixed(1)} − ({E.toFixed(1)}) = ?</div>,
        truth: Vm - E,
        tolerance: 0.3,
        unit: 'mV',
      };
    },
  ],
  outcome: (ctx) => {
    const Vm = num(ctx, 'Vm', 0);
    const E = num(ctx, 'EK', eK(ctx.cond));
    return {
      row: { Vm, EK: E, gap: Vm - E },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} mM K⁺ you measured <strong>Vm = {Vm.toFixed(1)} mV</strong>, {(Vm - E).toFixed(1)} mV above E_K = {E.toFixed(1)} mV. The gap shrinks at high K⁺, where K⁺ dominates the GHK equation; at low K⁺ the Na⁺ leak matters more.
        </p>
      ),
    };
  },
  columns: [
    { key: 'Vm', label: 'Vm (mV)', digits: 1 },
    { key: 'EK', label: 'E_K (mV)', digits: 1 },
    { key: 'gap', label: 'Vm − E_K (mV)', digits: 1 },
  ],
  chart: (runs) => condChart(runs, 'Vm', { xDomain: [0.3, 1.7], yDomain: [-120, -10], xLabel: 'log₁₀ [K⁺]out (mM)', yLabel: 'Vm (mV)', x: (c) => Math.log10(c), curve: [[0.3, eK(10 ** 0.3)], [1.7, eK(10 ** 1.7)]] }),
});

/* ================================================================== */
/* 2. Nerve conduction velocity against temperature                    */
/* ================================================================== */

/** Elbow-to-wrist distance (mm). */
export const SEG = 250;
/** Illustrative ulnar motor conduction velocity (m/s) at limb temperature T (°C): 55 m/s at 34 °C, +1.8 m/s per °C. */
export const ncv = (T: number) => 55 + 1.8 * (T - 34);
/** Wrist (distal) latency in ms: 1.0 ms of junction delay plus 70 mm of nerve. */
export const distalLat = (T: number) => 1 + 70 / ncv(T);

const PREP_NCV = [
  { text: 'Warm the limb and check skin temperature with a probe', score: 1, why: 'Conduction slows by roughly 1.5–2.5 m/s for each °C of cooling, so temperature must be known.' },
  { text: 'Assume the limb is at the set temperature without checking', score: 0.5, why: 'Here the skin was 2 °C cooler than you thought, so the velocity comes out low.' },
  { text: 'Stimulate the elbow at a just-visible, submaximal strength', score: 0.4, why: 'A submaximal stimulus recruits fewer, slower fibres and delays the onset at the elbow by about 0.4 ms.' },
];

function Trace({ onset, cursor, label }: { onset: number; cursor: number; label: string }) {
  const W = 240;
  const X = (ms: number) => 10 + (ms / 15) * W;
  const pts: string[] = [];
  for (let i = 0; i <= 300; i++) {
    const t = (i / 300) * 15;
    const u = t - onset;
    const y = u < 0 ? 0 : -30 * Math.sin(Math.min(u, 6) * (Math.PI / 3)) * Math.exp(-u / 3);
    pts.push(`${i ? 'L' : 'M'}${X(t).toFixed(1)} ${(70 + y).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 260 130" width="100%" style={{ maxWidth: 340 }} aria-label={`Muscle response after ${label} stimulation`}>
      <rect x="5" y="5" width="250" height="110" rx="6" fill="#203028" />
      <path d={pts.join(' ')} fill="none" stroke="#bfe3a0" strokeWidth="1.6" />
      <line x1={X(cursor)} y1="10" x2={X(cursor)} y2="110" stroke={CAMEL} strokeWidth="1.4" />
      {[0, 5, 10, 15].map((t) => (
        <text key={t} x={X(t)} y="126" fontSize="8" textAnchor="middle" fill={INK}>{t} ms</text>
      ))}
    </svg>
  );
}

export const NerveConduction = makePractical({
  id: 'nerve-conduction',
  recordTitle: 'Ulnar nerve conduction velocity and limb temperature',
  conditionLabel: 'Limb temperature',
  conditions: [28, 31, 34, 37].map((t) => ({ value: t, label: `${t} °C` })),
  summaryKey: 'v',
  predict: {
    question: 'The arm cools from 34 °C to 28 °C. What happens to conduction velocity?',
    options: ['It falls by roughly 10 m/s', 'It stays the same', 'It rises'],
    answer: 0,
    explain: 'Channel gating slows in the cold, so each node takes longer to reach threshold; velocity falls by about 1.5–2.5 m/s per °C.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Stimulate the ulnar nerve at the wrist and then at the elbow, 250 mm higher, and record the hand muscle’s response. Mark the onset of each response. The difference in latency is the time to conduct along the 250 mm segment, so the junction delay cancels out.
    </p>
  ),
  steps: [
    () => ({
      id: 'prep',
      kind: 'choice',
      title: 'Prepare the recording',
      instruction: 'How will you set up?',
      why: 'Temperature and stimulus strength are the two classic sources of error in nerve conduction studies.',
      options: PREP_NCV,
    }),
    (ctx) => {
      const k = num(ctx, 'prep', 0);
      const T = k === 1 ? ctx.cond - 2 : ctx.cond;
      const L1 = distalLat(T) + 0.03 * gauss(rng(ctx.seed));
      return {
        id: 'L1',
        kind: 'tune',
        title: 'Wrist stimulation: mark the onset',
        instruction: 'Move the cursor to where the response first leaves the baseline.',
        why: 'Onset latency reflects the fastest fibres.',
        min: 0,
        max: 15,
        step: 0.05,
        start: 0,
        unit: 'ms',
        control: 'Cursor',
        truth: L1,
        tolerance: 0.1,
        art: (v) => <Trace onset={L1} cursor={v} label="wrist" />,
      };
    },
    (ctx) => {
      const k = num(ctx, 'prep', 0);
      const T = k === 1 ? ctx.cond - 2 : ctx.cond;
      const L1 = num(ctx, 'L1', distalLat(T));
      const L2 = L1 + SEG / ncv(T) + (k === 2 ? 0.4 : 0) + 0.03 * gauss(rng(ctx.seed + 7));
      return {
        id: 'L2',
        kind: 'tune',
        title: 'Elbow stimulation: mark the onset',
        instruction: 'Move the cursor to the onset of the response to elbow stimulation.',
        why: 'The extra delay is the conduction time over the elbow–wrist segment.',
        min: 0,
        max: 15,
        step: 0.05,
        start: 0,
        unit: 'ms',
        control: 'Cursor',
        truth: L2,
        tolerance: 0.1,
        art: (v) => <Trace onset={L2} cursor={v} label="elbow" />,
      };
    },
    (ctx) => {
      const L1 = num(ctx, 'L1', 0);
      const L2 = num(ctx, 'L2', 1);
      const dt = Math.max(L2 - L1, 0.1);
      return {
        id: 'v',
        kind: 'read',
        title: 'Conduction velocity',
        instruction: `v = ${SEG} mm / (${L2.toFixed(2)} − ${L1.toFixed(2)}) ms. (mm per ms equals m per s.)`,
        why: 'Subtracting latencies removes the junction and muscle delays.',
        art: <div className="pk-formula">v = {SEG} / {dt.toFixed(2)} = ?</div>,
        truth: SEG / dt,
        tolerance: 0.3,
        unit: 'm/s',
      };
    },
  ],
  outcome: (ctx) => {
    const v = num(ctx, 'v', 0);
    return {
      row: { v, model: ncv(ctx.cond) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} °C you measured <strong>{v.toFixed(1)} m/s</strong>; the model value is {ncv(ctx.cond).toFixed(1)} m/s. Clinics warm cold limbs before testing so that slowing from cold is not mistaken for demyelination.
        </p>
      ),
    };
  },
  columns: [
    { key: 'v', label: 'v (m/s)', digits: 1 },
    { key: 'model', label: 'model (m/s)', digits: 1 },
  ],
  chart: (runs) => condChart(runs, 'v', { xDomain: [27, 38], yDomain: [35, 70], xLabel: 'limb temperature (°C)', yLabel: 'v (m/s)', curve: [[27, ncv(27)], [38, ncv(38)]] }),
});

/* ================================================================== */
/* 3. Two-point discrimination                                         */
/* ================================================================== */

/** Illustrative two-point thresholds (mm) by site; real values vary between people and studies. */
export const SITES = [
  { name: 'Fingertip', thr: 3 },
  { name: 'Palm', thr: 10 },
  { name: 'Forearm', thr: 35 },
  { name: 'Back', thr: 40 },
];
/** Fraction of trials reported as “two” at separation s for threshold t (75% at s = t). */
export const pTwo = (s: number, t: number) => 1 / (1 + Math.exp(-(s - t) / (0.12 * t)) / 3);

const METHOD = [
  { text: 'Subject’s eyes closed; one-point and two-point touches mixed at random', score: 1, why: 'Catch trials with one point reveal guessing, and the subject cannot see the caliper.' },
  { text: 'Always touch with two points', score: 0.4, why: 'The subject learns that “two” is always right, so the threshold comes out about 30% too small.' },
  { text: 'Let the subject watch the caliper', score: 0.2, why: 'Vision tells the answer; the threshold comes out about half the true value.' },
];
const methodBias = (k: number) => (k === 1 ? 0.7 : k === 2 ? 0.5 : 1);

function Caliper({ s, p }: { s: number; p: number }) {
  const px = 3;
  const w = Math.min(s * px, 200);
  return (
    <svg viewBox="0 0 260 150" width="100%" style={{ maxWidth: 320 }} aria-label={`Caliper at ${s.toFixed(1)} mm`}>
      <rect x="20" y="20" width="220" height="14" fill={CAMEL} stroke={INK} />
      <line x1={130 - w / 2} y1="34" x2={130 - w / 2} y2="80" stroke={INK} strokeWidth="2" />
      <line x1={130 + w / 2} y1="34" x2={130 + w / 2} y2="80" stroke={INK} strokeWidth="2" />
      <circle cx={130 - w / 2} cy="82" r="2.5" fill={WINE} />
      <circle cx={130 + w / 2} cy="82" r="2.5" fill={WINE} />
      <rect x="40" y="100" width="180" height="12" fill={PAPER} stroke={INK} />
      <rect x="40" y="100" width={180 * p} height="12" fill={SAGE} />
      <line x1={40 + 180 * 0.75} y1="96" x2={40 + 180 * 0.75} y2="116" stroke={WINE} strokeDasharray="2 2" />
      <text x="130" y="134" fontSize="9" textAnchor="middle" fill={INK}>
        reported “two” on {(100 * p).toFixed(0)}% of trials (dashed line: 75%)
      </text>
    </svg>
  );
}

export const TwoPoint = makePractical({
  id: 'two-point-threshold',
  recordTitle: 'Two-point discrimination across the body',
  conditionLabel: 'Body site',
  conditions: SITES.map((s, i) => ({ value: i, label: s.name })),
  summaryKey: 'thr',
  predict: {
    question: 'Where will two points need to be furthest apart to feel like two?',
    options: ['On the back', 'On the fingertip', 'The same everywhere'],
    answer: 0,
    explain: 'The back has sparse receptors with large receptive fields and a small cortical map; the fingertip is the opposite.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Touch the skin with a two-point caliper and ask whether the subject feels one point or two. Adjust the separation until they say “two” on about 75% of trials: that is the two-point threshold. Compare sites and relate the differences to receptor density and the somatosensory map.
    </p>
  ),
  steps: [
    () => ({
      id: 'method',
      kind: 'choice',
      title: 'Plan the trials',
      instruction: 'How will you run the test?',
      why: 'Psychophysical thresholds are easily biased by expectation and cues.',
      options: METHOD,
    }),
    (ctx) => {
      const site = SITES[ctx.cond] ?? SITES[0];
      const k = num(ctx, 'method', 0);
      const truth = site.thr * methodBias(k) * (1 + 0.05 * gauss(rng(ctx.seed)));
      return {
        id: 'thr',
        kind: 'tune',
        title: 'Find the threshold',
        instruction: `On the ${site.name.toLowerCase()}, set the caliper so the subject says “two” on about 75% of trials.`,
        why: 'Below threshold both points fall within overlapping receptive fields and feel like one.',
        min: 0.5,
        max: 60,
        step: 0.1,
        start: 0.5,
        unit: 'mm',
        control: 'Separation',
        truth,
        tolerance: Math.max(0.2, 0.04 * truth),
        art: (v) => <Caliper s={v} p={pTwo(v, truth)} />,
      };
    },
    (ctx) => {
      const thr = num(ctx, 'thr', 3);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with the fingertip',
        instruction: `How many times larger is ${thr.toFixed(1)} mm than the fingertip value of 3 mm?`,
        why: 'Ratios show how unevenly the body surface is represented.',
        art: <div className="pk-formula">{thr.toFixed(1)} / 3 = ?</div>,
        truth: thr / 3,
        tolerance: 0.05,
        unit: '×',
      };
    },
    () => ({
      id: 'why',
      kind: 'choice',
      title: 'Explain the difference',
      instruction: 'Why is the fingertip so much finer than the back?',
      why: 'Acuity depends on receptor density, receptive-field size and the size of the cortical representation.',
      options: [
        { text: 'Dense receptors with small receptive fields and a large cortical map', score: 1, why: 'Yes: the homunculus devotes far more cortex to the fingers.' },
        { text: 'Thinner skin on the fingertip', score: 0.2, why: 'Fingertip skin is not especially thin; the difference is neural.' },
        { text: 'The back has no touch receptors', score: 0, why: 'It has them, but sparsely, with large fields.' },
      ],
    }),
  ],
  outcome: (ctx) => {
    const thr = num(ctx, 'thr', 0);
    const site = SITES[ctx.cond] ?? SITES[0];
    return {
      row: { thr, ratio: thr / 3 },
      headline: (
        <p style={{ margin: 0 }}>
          Threshold on the {site.name.toLowerCase()}: <strong>{thr.toFixed(1)} mm</strong> ({(thr / 3).toFixed(1)}× the fingertip). The illustrative value for this site is {site.thr} mm.
        </p>
      ),
    };
  },
  columns: [
    { key: 'thr', label: 'threshold (mm)', digits: 1 },
    { key: 'ratio', label: '× fingertip', digits: 1 },
  ],
  chart: (runs) => condChart(runs, 'thr', { xDomain: [-0.5, 3.5], yDomain: [0, 50], xLabel: 'site (0 fingertip, 1 palm, 2 forearm, 3 back)', yLabel: 'threshold (mm)' }),
});

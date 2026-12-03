/**
 * World History practicals: the methods historians and archaeologists use
 * to date and to weigh evidence. Each one simulates measurements in the
 * browser on seeded data: radiocarbon counting, tree-ring cross-dating and
 * the survival of written sources. The models are stated in the
 * assumptions; nothing is presented as real data.
 */
import { rng, gauss, condChart, INK, WINE, CAMEL, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Radiocarbon dating                                               */
/* ================================================================== */

export const C14_HALF = 5730;
/** Mean life of carbon-14 in years (half-life / ln 2). */
export const C14_TAU = C14_HALF / Math.LN2;
/** Decays a modern sample gives in one counting period. */
export const MODERN_COUNTS = 10000;

/**
 * Counts the decays of a sample of true age T for one counting period
 * (Poisson counts, normal approximation) and returns the age estimate
 * t = τ ln(N₀/N) and its one-sigma counting uncertainty τ/√N.
 */
export function c14Measure(T: number, seed: number) {
  const r = rng(seed);
  const mu = MODERN_COUNTS * Math.exp(-T / C14_TAU);
  const counts = Math.max(1, Math.round(mu + Math.sqrt(mu) * gauss(r)));
  const age = C14_TAU * Math.log(MODERN_COUNTS / counts);
  const sigma = C14_TAU / Math.sqrt(counts);
  return { counts, expected: mu, age, sigma, rel: sigma / T };
}
/** Expected counting uncertainty (years) at true age T. */
export const c14SigmaTheory = (T: number) => C14_TAU / Math.sqrt(MODERN_COUNTS * Math.exp(-T / C14_TAU));

const C14_SAMPLE = [
  { text: 'Charcoal from a hearth sealed under an undisturbed layer', score: 1, why: 'A sealed context ties the sample to the event you want to date.' },
  { text: 'Plant roots that grew down into the layer', score: 0.2, why: 'Roots are younger than the layer and would make it look too recent.' },
  { text: 'A wooden beam reused from an older building', score: 0.4, why: 'Reused or long-lived wood dates the tree, not the building (the “old wood” problem).' },
];

function Decay({ T, cursor }: { T: number; cursor: number }) {
  const X = (t: number) => 30 + (t / 50000) * 250;
  const Y = (f: number) => 130 - f * 110;
  const pts = Array.from({ length: 101 }, (_, i) => i * 500).map((t, i) => `${i ? 'L' : 'M'}${X(t)} ${Y(Math.exp(-t / C14_TAU))}`).join(' ');
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="Carbon-14 remaining against age">
      <line x1="30" y1="130" x2="282" y2="130" stroke={INK} />
      <line x1="30" y1="18" x2="30" y2="130" stroke={INK} />
      {[0, 10000, 20000, 30000, 40000, 50000].map((t) => <text key={t} x={X(t)} y="142" fontSize="7" textAnchor="middle" fill={INK}>{t / 1000}k</text>)}
      <path d={pts} fill="none" stroke={SAGE} strokeWidth="1.6" />
      <line x1={X(T)} y1="18" x2={X(T)} y2="130" stroke={CAMEL} strokeDasharray="4 3" />
      <circle cx={X(Math.min(50000, Math.max(0, cursor)))} cy={Y(Math.exp(-Math.min(50000, Math.max(0, cursor)) / C14_TAU))} r="4" fill={WINE} stroke={INK} />
      <text x="34" y="156" fontSize="8" fill={INK}>curve: fraction of carbon-14 left · years before present</text>
      <text x="282" y="12" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`age ${cursor.toFixed(0)}`}</text>
    </svg>
  );
}

export const Radiocarbon = makePractical({
  id: 'radiocarbon',
  recordTitle: 'Radiocarbon age and its uncertainty',
  conditionLabel: 'true age',
  conditions: [2000, 5000, 10000, 20000, 40000].map((t) => ({ value: t, label: `${t.toLocaleString('en-GB')} years` })),
  summaryKey: 'sigma',
  predict: {
    question: 'With the same counting time, how does the uncertainty of a radiocarbon date change for older samples?',
    options: ['It grows, because fewer carbon-14 atoms are left to count', 'It stays the same number of years', 'It shrinks, because older samples are more stable'],
    answer: 0,
    explain: 'Counting error is about √N decays, so as N falls the relative error rises, and beyond about 50,000 years too little carbon-14 is left.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Living things take in carbon-14 until they die; then it decays with a half-life of 5,730 years. A modern sample gives 10,000 decays in your counting period. Your browser counts the decays from a sample of the given age, with the random scatter that real counting has. Choose a sample, turn the count into an age, and work out how precise it is.
    </p>
  ),
  steps: [
    () => ({ id: 'sample', kind: 'choice', title: 'Choose the sample', instruction: 'You want to date when a hearth was last used. Which sample do you send to the laboratory?', why: 'A date is only as good as the link between sample and event.', options: C14_SAMPLE }),
    (ctx) => {
      const m = c14Measure(ctx.cond, ctx.seed);
      return {
        id: 'age',
        kind: 'tune',
        title: 'Turn counts into an age',
        instruction: `The sample gave ${m.counts.toLocaleString('en-GB')} decays (a modern sample gives 10,000). The age is t = 8,267 × ln(10,000 / N) years. Set the dial to the age.`,
        why: 'Each 5,730 years halves the count.',
        min: 0,
        max: 50000,
        step: 10,
        start: 25000,
        unit: 'years',
        control: 'Age',
        truth: m.age,
        tolerance: 10,
        art: (v) => <Decay T={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const m = c14Measure(ctx.cond, ctx.seed);
      return {
        id: 'sigma',
        kind: 'read',
        title: 'How precise is it?',
        instruction: `Counting N decays has an uncertainty of about √N, which gives an age uncertainty of 8,267 / √N years. With N = ${m.counts.toLocaleString('en-GB')}, what is the one-sigma uncertainty in years?`,
        why: 'Fewer counts mean a larger relative error.',
        art: <div className="pk-formula">σ(t) = τ / √N, with τ = 5,730 / ln 2 ≈ 8,267 years</div>,
        truth: m.sigma,
        tolerance: 1,
        unit: 'years',
      };
    },
  ],
  outcome: (ctx) => {
    const m = c14Measure(ctx.cond, ctx.seed);
    return {
      row: { age: num(ctx, 'age', m.age), sigma: m.sigma, rel: m.rel },
      headline: (
        <p style={{ margin: 0 }}>
          True age {ctx.cond.toLocaleString('en-GB')} years: measured <strong>{m.age.toFixed(0)} ± {m.sigma.toFixed(0)}</strong> years ({(100 * m.rel).toFixed(2)}% of the age). {ctx.cond >= 40000 ? 'Only about 1% of the carbon-14 is left, so the date is far less precise; this is why radiocarbon stops near 50,000 years.' : 'Try older samples to see the uncertainty grow.'} Real dates are also calibrated against tree rings, because atmospheric carbon-14 has varied.
        </p>
      ),
    };
  },
  columns: [
    { key: 'age', label: 'measured age (years)', digits: 0 },
    { key: 'sigma', label: 'σ (years)', digits: 0 },
    { key: 'rel', label: 'σ / age', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'sigma', {
      xDomain: [0, 42000],
      yDomain: [0, 1000],
      xLabel: 'true age (years)',
      yLabel: 'counting uncertainty σ (years)',
      curve: Array.from({ length: 101 }, (_, i) => [i * 420, c14SigmaTheory(i * 420)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Tree-ring cross-dating                                            */
/* ================================================================== */

export const MASTER_START = 1500;
export const MASTER_YEARS = 400;
export const DENDRO_TRIALS = 200;
const CLIMATE_SEED = 1815;

/** The shared year-to-year climate signal (fixed for every run). */
export const climate: number[] = (() => {
  const r = rng(CLIMATE_SEED);
  return Array.from({ length: MASTER_YEARS }, () => gauss(r));
})();
/** The master chronology: the average of many trees, so little noise remains. */
export const master: number[] = (() => {
  const r = rng(CLIMATE_SEED + 1);
  return climate.map((c) => c + 0.3 * gauss(r));
})();

function corr(a: number[], b: number[]) {
  const n = a.length;
  const ma = a.reduce((s, v) => s + v, 0) / n;
  const mb = b.reduce((s, v) => s + v, 0) / n;
  let sab = 0;
  let saa = 0;
  let sbb = 0;
  for (let i = 0; i < n; i++) {
    sab += (a[i] - ma) * (b[i] - mb);
    saa += (a[i] - ma) ** 2;
    sbb += (b[i] - mb) ** 2;
  }
  return sab / Math.sqrt(saa * sbb);
}

/** A timber sample of `len` rings whose last ring grew in a random year; one tree adds its own noise (SD 1). */
export function timber(len: number, r: () => number) {
  const endIdx = len - 1 + Math.floor(r() * (MASTER_YEARS - len + 1));
  const rings = Array.from({ length: len }, (_, i) => climate[endIdx - len + 1 + i] + gauss(r));
  return { endIdx, rings };
}

/** Slides the sample along the master and returns the end index with the highest correlation. */
export function crossdate(rings: number[]) {
  const len = rings.length;
  let best = len - 1;
  let bestR = -Infinity;
  for (let e = len - 1; e < MASTER_YEARS; e++) {
    const rr = corr(rings, master.slice(e - len + 1, e + 1));
    if (rr > bestR) {
      bestR = rr;
      best = e;
    }
  }
  return { endIdx: best, r: bestR };
}

/** One sample for the run, plus the share of 200 samples of the same length that cross-date to the right year. */
export function dendroRun(len: number, seed: number) {
  const r = rng(seed);
  const s = timber(len, r);
  const fit = crossdate(s.rings);
  let ok = 0;
  for (let k = 0; k < DENDRO_TRIALS; k++) {
    const t = timber(len, r);
    if (crossdate(t.rings).endIdx === t.endIdx) ok++;
  }
  return { rings: s.rings, trueYear: MASTER_START + s.endIdx, fitYear: MASTER_START + fit.endIdx, r: fit.r, success: ok / DENDRO_TRIALS };
}

const DENDRO_RULE = [
  { text: 'Compare the whole sequence of wide and narrow rings at every position', score: 1, why: 'A long pattern is far less likely to match by chance than one ring.' },
  { text: 'Find the single widest ring and match it to the wettest year', score: 0.2, why: 'Many years were wet; a single ring cannot fix a date.' },
];

function Rings({ rings, cursor }: { rings: number[]; cursor: number }) {
  const len = rings.length;
  const end = Math.round(cursor) - MASTER_START;
  const w = 260 / len;
  const Y1 = (v: number) => 60 - v * 12;
  const Y2 = (v: number) => 120 - v * 12;
  const mPts = rings.map((_, i) => {
    const idx = end - len + 1 + i;
    return idx >= 0 && idx < MASTER_YEARS ? master[idx] : 0;
  });
  const path = (vals: number[], Y: (v: number) => number) => vals.map((v, i) => `${i ? 'L' : 'M'}${20 + i * w + w / 2} ${Y(Math.max(-3.5, Math.min(3.5, v)))}`).join(' ');
  const rr = end - len + 1 >= 0 && end < MASTER_YEARS ? corr(rings, mPts) : NaN;
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="Your timber's ring widths above the master chronology at the chosen position">
      <line x1="20" y1="60" x2="280" y2="60" stroke={INK} strokeWidth="0.4" />
      <line x1="20" y1="120" x2="280" y2="120" stroke={INK} strokeWidth="0.4" />
      <path d={path(rings, Y1)} fill="none" stroke={WINE} strokeWidth="1.4" />
      <path d={path(mPts, Y2)} fill="none" stroke={SAGE} strokeWidth="1.4" />
      <text x="22" y="16" fontSize="8" fill={INK}>your timber (ring width index)</text>
      <text x="22" y="150" fontSize="8" fill={INK}>master chronology at this position</text>
      <text x="280" y="16" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`last ring ${Math.round(cursor)} · r = ${Number.isFinite(rr) ? rr.toFixed(2) : '–'}`}</text>
    </svg>
  );
}

export const TreeRings = makePractical({
  id: 'tree-rings',
  recordTitle: 'Cross-dating a timber against a master chronology',
  conditionLabel: 'rings in the sample',
  conditions: [10, 20, 40, 80].map((n) => ({ value: n, label: `${n} rings` })),
  summaryKey: 'success',
  predict: {
    question: 'How does the number of rings in a timber affect the chance of dating it to the right year?',
    options: ['More rings make a false match much less likely', 'The number of rings does not matter', 'Fewer rings are better because there is less to match'],
    answer: 0,
    explain: 'A short pattern can match the master by chance at some wrong position; a long one almost never does.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Trees in one region grow wide rings in good years and narrow rings in bad ones, so they share a pattern. A master chronology built from many dated trees covers 1500–1899. A beam from a building has the given number of rings, each affected by the shared climate and by the tree’s own noise. Slide it along the master to find the year its last ring grew, then see how often samples of this length date correctly.
    </p>
  ),
  steps: [
    () => ({ id: 'rule', kind: 'choice', title: 'How will you match?', instruction: 'What do you compare with the master chronology?', why: 'Cross-dating uses the whole pattern.', options: DENDRO_RULE }),
    (ctx) => {
      const d = dendroRun(ctx.cond, ctx.seed);
      return {
        id: 'year',
        kind: 'tune',
        title: 'Find the best match',
        instruction: `Your timber has ${ctx.cond} rings. Slide the last ring along the master until the correlation r is highest, and set the dial to that year.`,
        why: 'The best-matching position gives the felling date (if the outer ring survives).',
        min: MASTER_START + ctx.cond - 1,
        max: MASTER_START + MASTER_YEARS - 1,
        step: 1,
        start: MASTER_START + ctx.cond - 1,
        unit: '',
        control: 'Last ring',
        truth: d.fitYear,
        tolerance: 0.5,
        art: (v) => <Rings rings={d.rings} cursor={v} />,
      };
    },
    (ctx) => {
      const d = dendroRun(ctx.cond, ctx.seed);
      const ok = Math.round(d.success * DENDRO_TRIALS);
      return {
        id: 'success',
        kind: 'read',
        title: 'How reliable is it?',
        instruction: `Your browser cross-dated ${DENDRO_TRIALS} more timbers with ${ctx.cond} rings each; ${ok} of them matched at the year in which their last ring really grew. What share is that?`,
        why: 'The reliability of a method is the share of cases it gets right.',
        art: <div className="pk-formula">success rate = correct dates / {DENDRO_TRIALS}</div>,
        truth: d.success,
        tolerance: 0.005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const d = dendroRun(ctx.cond, ctx.seed);
    const right = d.fitYear === d.trueYear;
    return {
      row: { success: d.success, r: d.r, error: Math.abs(d.fitYear - d.trueYear) },
      headline: (
        <p style={{ margin: 0 }}>
          Best match: last ring in <strong>{d.fitYear}</strong> (r = {d.r.toFixed(2)}); it really grew in {d.trueYear}, so this date is {right ? 'right' : `wrong by ${Math.abs(d.fitYear - d.trueYear)} years`}. Samples of {ctx.cond} rings dated correctly {(100 * d.success).toFixed(1)}% of the time. {ctx.cond <= 20 ? 'Short samples often match by chance somewhere else, which is why laboratories ask for long sequences and several timbers.' : 'Long sequences are dated reliably.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'success', label: 'success rate', digits: 3 },
    { key: 'r', label: 'best r', digits: 2 },
    { key: 'error', label: 'error (years)', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'success', {
      xDomain: [0, 90],
      yDomain: [0, 1],
      xLabel: 'rings in the sample',
      yLabel: 'share dated correctly',
    }),
});

/* ================================================================== */
/* 3. Which sources survive?                                            */
/* ================================================================== */

export const ELITE_DOCS = 5000;
export const COMMON_DOCS = 9500;
export const ELITE_KEEP = 0.9;
export const COMMON_KEEP = 0.6;
export const ELITE_POP_SHARE = 0.05;

/**
 * A society of 10,000 people: 500 in the elite write 10 documents each, the
 * other 9,500 write one each. Each century an elite document (kept in an
 * archive) survives with probability 0.9 and a common one with probability
 * 0.6. Returns the survivors and the elite share among them after `centuries`.
 */
export function survival(centuries: number, seed: number) {
  const r = rng(seed);
  const pe = ELITE_KEEP ** centuries;
  const pc = COMMON_KEEP ** centuries;
  let elite = 0;
  let common = 0;
  for (let i = 0; i < ELITE_DOCS; i++) if (r() < pe) elite++;
  for (let i = 0; i < COMMON_DOCS; i++) if (r() < pc) common++;
  const share = elite / (elite + common);
  return { elite, common, share, overrep: share / ELITE_POP_SHARE };
}
/** Expected elite share of surviving documents. */
export const survivalTheory = (c: number) => (ELITE_DOCS * ELITE_KEEP ** c) / (ELITE_DOCS * ELITE_KEEP ** c + COMMON_DOCS * COMMON_KEEP ** c);

const SURVIVAL_USE = [
  { text: 'Ask who wrote the surviving documents, and weight or supplement them for what was lost', score: 1, why: 'Knowing how an archive was formed lets you correct for its bias.' },
  { text: 'Treat the surviving documents as a fair sample of everyone', score: 0.1, why: 'Survival is not random: some groups wrote more and kept their papers better.' },
];

function Archive({ elite, common, cursor }: { elite: number; common: number; cursor: number }) {
  const total = elite + common;
  const we = total ? (elite / total) * 260 : 0;
  return (
    <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 400 }} aria-label="Share of surviving documents written by the elite">
      <rect x="20" y="40" width={we} height="30" fill={WINE} stroke={INK} strokeWidth="0.5" />
      <rect x={20 + we} y="40" width={260 - we} height="30" fill={CAMEL} stroke={INK} strokeWidth="0.5" />
      <line x1={20 + 260 * Math.max(0, Math.min(1, cursor))} y1="30" x2={20 + 260 * Math.max(0, Math.min(1, cursor))} y2="80" stroke={SAGE} strokeWidth="2" />
      <line x1={20 + 260 * ELITE_POP_SHARE} y1="84" x2={20 + 260 * ELITE_POP_SHARE} y2="92" stroke={INK} />
      <text x={22 + 260 * ELITE_POP_SHARE} y="102" fontSize="8" fill={INK}>elite share of people (5%)</text>
      <text x="20" y="24" fontSize="8" fill={INK}>{`surviving: ${elite.toLocaleString('en-GB')} elite (dark) · ${common.toLocaleString('en-GB')} others (light)`}</text>
      <text x="280" y="116" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const SourceSurvival = makePractical({
  id: 'source-survival',
  recordTitle: 'Which voices survive in the archive?',
  conditionLabel: 'centuries',
  conditions: [1, 2, 5, 10].map((c) => ({ value: c, label: `${c} ${c === 1 ? 'century' : 'centuries'}` })),
  summaryKey: 'share',
  predict: {
    question: 'The elite are 5% of the people. After several centuries, what share of the surviving documents will they have written?',
    options: ['Far more than 5%, and the share keeps rising', 'About 5%', 'Less than 5%'],
    answer: 0,
    explain: 'They wrote more, and their papers were kept in archives that lost less each century, so the record tilts further towards them over time.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A model society has 10,000 people. The 500 in the elite each write 10 documents, kept in family and state archives; the other 9,500 each write one, kept at home. Each century an archived document survives with probability 0.9 and a household one with probability 0.6. Your browser follows every document through the given number of centuries. These rates are illustrative, not measured.
    </p>
  ),
  steps: [
    () => ({ id: 'use', kind: 'choice', title: 'How will you use the archive?', instruction: 'You want to describe how ordinary people lived, using the surviving documents. What do you do first?', why: 'Historians ask how a body of sources came to exist.', options: SURVIVAL_USE }),
    (ctx) => {
      const s = survival(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Measure the tilt',
        instruction: `After ${ctx.cond} ${ctx.cond === 1 ? 'century' : 'centuries'}, ${s.elite.toLocaleString('en-GB')} elite and ${s.common.toLocaleString('en-GB')} other documents survive. Set the dial to the elite share of the surviving documents.`,
        why: 'The share of survivors is what a historian actually sees.',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.05,
        unit: '',
        control: 'Elite share',
        truth: s.share,
        tolerance: 0.002,
        art: (v) => <Archive elite={s.elite} common={s.common} cursor={v} />,
      };
    },
    (ctx) => {
      const s = survival(ctx.cond, ctx.seed);
      return {
        id: 'overrep',
        kind: 'read',
        title: 'How over-represented?',
        instruction: `The elite were 5% of the people and wrote ${(100 * s.share).toFixed(1)}% of the surviving documents. By what factor are they over-represented (share ÷ 0.05)?`,
        why: 'A factor above 1 means their voices are louder in the record than in the society.',
        art: <div className="pk-formula">over-representation = share of documents / share of people</div>,
        truth: s.overrep,
        tolerance: 0.05,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = survival(ctx.cond, ctx.seed);
    return {
      row: { share: s.share, overrep: num(ctx, 'overrep', s.overrep), theory: survivalTheory(ctx.cond) },
      headline: (
        <p style={{ margin: 0 }}>
          After {ctx.cond} {ctx.cond === 1 ? 'century' : 'centuries'} the elite wrote <strong>{(100 * s.share).toFixed(1)}%</strong> of the surviving documents (expected {(100 * survivalTheory(ctx.cond)).toFixed(1)}%), {s.overrep.toFixed(1)} times their share of the population. Archaeology, oral history and records kept about ordinary people (such as court and tax records) help correct the tilt.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'elite share (simulated)', digits: 3 },
    { key: 'theory', label: 'elite share (expected)', digits: 3 },
    { key: 'overrep', label: 'over-representation', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0, 11],
      yDomain: [0, 1],
      xLabel: 'centuries',
      yLabel: 'elite share of surviving documents',
      curve: Array.from({ length: 111 }, (_, i) => [i / 10, survivalTheory(i / 10)] as [number, number]),
    }),
});

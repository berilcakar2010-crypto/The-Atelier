/**
 * Microbiology practicals. Each one runs the real computation in the browser:
 * replicate plate counts from a serial dilution, with colonies drawn from the
 * Poisson law; a one-step growth experiment in which each infected cell lyses
 * at its own time and releases its own burst; and a Luria–Delbrück fluctuation
 * test in which mutations arise at random during growth and the resulting
 * clones are carried forward to the end of the culture.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Standard normal draws from a uniform generator (Box–Muller, one value per call). */
const gauss = (rnd: () => number) => () => {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

/** Poisson draws by Knuth's product method, exact for the small means used here. */
const poisson = (rnd: () => number) => (lam: number) => {
  const limit = Math.exp(-lam);
  let k = 0;
  let p = 1;
  for (;;) {
    p *= rnd();
    if (p <= limit) return k;
    k += 1;
    if (k > 100000) return k;
  }
};

/* ================================================================== */
/* 1. Serial dilution and plate counts                                  */
/* ================================================================== */

export const PC = { trueCfu: 1.5e8, plated: 0.1, plates: 200, seed: 6101 };

/**
 * A culture at 1.5 × 10⁸ CFU/mL is diluted by a factor d and 0.1 mL is
 * spread on each of 200 plates. The colonies on a plate are Poisson with
 * mean trueCfu × plated / d; each plate's estimate is its count scaled back
 * up. The run reports the mean estimate, its coefficient of variation and
 * the share of plates landing in the countable range of 30 to 300.
 */
export function dilutionRun(d: number) {
  const rnd = parkMiller(PC.seed + Math.round(Math.log10(d)));
  const pois = poisson(rnd);
  const lam = (PC.trueCfu * PC.plated) / d;
  let sum = 0;
  let sumSq = 0;
  let countable = 0;
  for (let i = 0; i < PC.plates; i++) {
    const n = pois(lam);
    const est = (n / PC.plated) * d;
    sum += est;
    sumSq += est * est;
    if (n >= 30 && n <= 300) countable += 1;
  }
  const mean = sum / PC.plates;
  const varr = Math.max(0, sumSq / PC.plates - mean * mean);
  return { lam, mean, cv: (100 * Math.sqrt(varr)) / mean, cvTheory: 100 / Math.sqrt(lam), countable: (100 * countable) / PC.plates };
}

const PC_WAY = [
  { text: 'Choose the dilution that puts the count in the 30 to 300 range', score: 1, why: 'Poisson error is 1/√n, and crowded plates bias the count downward.' },
  { text: 'Always plate the least dilute sample, to see the most colonies', score: 0, why: 'Colonies merge and the count is biased low.' },
];

function PcArt({ lam }: { lam: number }) {
  const n = Math.min(120, Math.round(lam));
  const rnd = parkMiller(17);
  const dots: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) dots.push({ x: 20 + rnd() * 80, y: 15 + rnd() * 80 });
  return (
    <svg viewBox="0 0 140 110" width="100%" style={{ maxWidth: 240 }} aria-label="Colonies on a plate">
      <circle cx="60" cy="55" r="48" fill="none" stroke={INK} />
      {dots.filter((p) => (p.x - 60) ** 2 + (p.y - 55) ** 2 < 2000).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="1.8" fill={WINE} />
      ))}
      <text x="4" y="107" fontSize="8" fill={INK}>a plate with a mean of {lam.toFixed(2)} colonies</text>
    </svg>
  );
}

const pcCache = new Map<number, ReturnType<typeof dilutionRun>>();
const pcr = (x: number) => {
  if (!pcCache.has(x)) pcCache.set(x, dilutionRun(x));
  return pcCache.get(x) as ReturnType<typeof dilutionRun>;
};

export const PlateCounts = makePractical({
  id: 'serial-dilution-counting',
  recordTitle: 'Serial dilution and plate counts',
  conditionLabel: 'dilution',
  conditions: [1e5, 1e6, 1e7, 1e8].map((x) => ({ value: x, label: `10⁻${Math.round(Math.log10(x))}` })),
  summaryKey: 'cv',
  predict: {
    question: 'A tenfold greater dilution is plated. What happens to the relative error of the estimate?',
    options: ['It rises, by about √10', 'It falls, by about √10', 'It does not change'],
    answer: 0,
    explain: 'Counts are Poisson, so the relative error is 1/√n and fewer colonies means a noisier estimate.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser spreads {PC.plated} mL of a diluted culture on each of {PC.plates} plates and draws each plate’s colony count from the Poisson law. The true titre is {(PC.trueCfu / 1e8).toFixed(1)} × 10⁸ CFU/mL throughout.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the dilution', instruction: 'Which dilution should be counted?', why: 'Precision and crowding pull in opposite directions.', options: PC_WAY }),
    (ctx) => {
      const g = pcr(ctx.cond);
      return {
        id: 'cv',
        kind: 'tune',
        title: 'Measure the scatter',
        instruction: `Across the ${PC.plates} plates the estimates have a coefficient of variation of ${g.cv.toFixed(2)} %. Set the dial to it.`,
        why: 'The scatter of the estimate is the scatter of the count.',
        min: 0,
        max: 300,
        step: 0.01,
        start: 50,
        unit: '%',
        control: 'CV',
        truth: g.cv,
        tolerance: 0.05,
        art: () => <PcArt lam={g.lam} />,
      };
    },
    (ctx) => {
      const g = pcr(ctx.cond);
      return {
        id: 'cvTheory',
        kind: 'read',
        title: 'Predict the scatter',
        instruction: `With a mean of ${g.lam.toFixed(2)} colonies per plate, what does 100/√n predict for the coefficient of variation? (Two decimals.)`,
        why: 'A Poisson count has variance equal to its mean.',
        art: <div className="pk-formula">100 / √{g.lam.toFixed(2)} = ?</div>,
        truth: g.cvTheory,
        tolerance: 0.1,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = pcr(ctx.cond);
    return {
      row: { lam: g.lam, mean: g.mean / 1e8, cv: g.cv, cvTheory: g.cvTheory, countable: g.countable, yours: num(ctx, 'cvTheory', g.cvTheory) },
      headline: (
        <p style={{ margin: 0 }}>
          The mean estimate is <strong>{(g.mean / 1e8).toFixed(3)} × 10⁸ CFU/mL</strong> against a true 1.5, with a coefficient of variation of {g.cv.toFixed(1)} % and {g.countable.toFixed(0)} % of plates in the countable range.
        </p>
      ),
    };
  },
  columns: [
    { key: 'lam', label: 'mean colonies', digits: 2 },
    { key: 'mean', label: 'estimate (10⁸ CFU/mL)', digits: 3 },
    { key: 'cv', label: 'CV (%)', digits: 2 },
    { key: 'cvTheory', label: '100/√n (%)', digits: 2 },
    { key: 'countable', label: 'plates 30–300 (%)', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'cv', {
      xDomain: [0, 1.1e8],
      yDomain: [0, 300],
      xLabel: 'dilution factor',
      yLabel: 'coefficient of variation (%)',
    }),
});

/* ================================================================== */
/* 2. One-step growth and burst size                                    */
/* ================================================================== */

export const OS = { cells: 500, latent: 25, sdLatent: 3, span: 60, dt: 5, seed: 7211 };

/**
 * Five hundred cells are infected at once. Each lyses at its own time, drawn
 * from a normal distribution with a mean of 25 minutes and a standard
 * deviation of 3, and releases a Poisson number of phage with the stated
 * mean burst size. The titre is sampled every five minutes: unlysed cells
 * count as one infective centre each, lysed ones as their progeny. The burst
 * size is read from the plateau and the latent period from the first sample
 * at which the titre has risen by a tenth.
 */
export function oneStepRun(burst: number) {
  const rnd = parkMiller(OS.seed + Math.round(burst));
  const z = gauss(rnd);
  const pois = poisson(rnd);
  const times: number[] = [];
  const bursts: number[] = [];
  for (let i = 0; i < OS.cells; i++) {
    times.push(OS.latent + OS.sdLatent * z());
    bursts.push(pois(burst));
  }
  const curve: { t: number; titre: number }[] = [];
  for (let t = 0; t <= OS.span; t += OS.dt) {
    let titre = 0;
    for (let i = 0; i < OS.cells; i++) titre += times[i] <= t ? bursts[i] : 1;
    curve.push({ t, titre });
  }
  const final = curve[curve.length - 1].titre;
  let latent = OS.span;
  for (const p of curve) {
    if (p.titre > OS.cells * 1.1) {
      latent = p.t;
      break;
    }
  }
  return { curve, estBurst: final / OS.cells, latent, final };
}

const OS_WAY = [
  { text: 'Divide the final titre by the number of infective centres', score: 1, why: 'Each infective centre is one infected cell, so the ratio is the progeny per cell.' },
  { text: 'Divide the final titre by the volume plated', score: 0, why: 'That gives a titre, not a burst size.' },
];

function OsArt({ curve }: { curve: { t: number; titre: number }[] }) {
  const max = Math.max(...curve.map((p) => p.titre));
  const pts = curve.map((p, i) => `${i === 0 ? 'M' : 'L'}${(20 + (p.t * 265) / OS.span).toFixed(1)} ${(96 - (80 * p.titre) / max).toFixed(1)}`);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="One-step growth curve">
      <line x1="20" y1="96" x2="285" y2="96" stroke={INK} />
      <path d={pts.join(' ')} fill="none" stroke={WINE} strokeWidth="1.3" />
      <line x1="20" y1="96" x2="285" y2="96" stroke={SAGE} strokeDasharray="3 3" />
      <text x="8" y="106" fontSize="8" fill={INK}>titre against time, 0 to {OS.span} minutes</text>
    </svg>
  );
}

const osCache = new Map<number, ReturnType<typeof oneStepRun>>();
const osr = (x: number) => {
  if (!osCache.has(x)) osCache.set(x, oneStepRun(x));
  return osCache.get(x) as ReturnType<typeof oneStepRun>;
};

export const OneStepGrowth = makePractical({
  id: 'phage-one-step-growth',
  recordTitle: 'One-step growth of a phage',
  conditionLabel: 'burst size',
  conditions: [50, 100, 200, 400].map((x) => ({ value: x, label: `${x} per cell` })),
  summaryKey: 'estBurst',
  predict: {
    question: 'The burst size is doubled and the lysis time is unchanged. What happens to the latent period on the curve?',
    options: ['It stays where it is', 'It halves', 'It doubles'],
    answer: 0,
    explain: 'The latent period is set by when cells lyse, not by how much each one releases.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser infects {OS.cells} cells, draws each cell’s lysis time from a normal distribution about {OS.latent} minutes and its progeny from the Poisson law, and samples the titre every {OS.dt} minutes.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you obtain the burst size?', why: 'An infective centre is one infected cell.', options: OS_WAY }),
    (ctx) => {
      const g = osr(ctx.cond);
      return {
        id: 'estBurst',
        kind: 'tune',
        title: 'Read the plateau',
        instruction: `The final titre divided by the ${OS.cells} infective centres gives ${g.estBurst.toFixed(2)}. Set the dial to it.`,
        why: 'The plateau per infected cell is the burst size.',
        min: 0,
        max: 600,
        step: 0.01,
        start: 10,
        unit: 'per cell',
        control: 'burst',
        truth: g.estBurst,
        tolerance: 0.05,
        art: () => <OsArt curve={g.curve} />,
      };
    },
    (ctx) => {
      const g = osr(ctx.cond);
      return {
        id: 'latent',
        kind: 'read',
        title: 'Read the latent period',
        instruction: 'At which sample time has the titre first risen by more than a tenth? (In minutes.)',
        why: 'Nothing is released until the first cells lyse.',
        art: <div className="pk-formula">first t with titre &gt; {Math.round(OS.cells * 1.1)}</div>,
        truth: g.latent,
        tolerance: 0.5,
        unit: 'min',
      };
    },
  ],
  outcome: (ctx) => {
    const g = osr(ctx.cond);
    return {
      row: { estBurst: g.estBurst, nominal: ctx.cond, err: 100 * (g.estBurst / ctx.cond - 1), latent: g.latent, yours: num(ctx, 'latent', g.latent) },
      headline: (
        <p style={{ margin: 0 }}>
          The measured burst size is <strong>{g.estBurst.toFixed(1)} per cell</strong> against {ctx.cond} set, with the latent period read at {g.latent} minutes.
        </p>
      ),
    };
  },
  columns: [
    { key: 'nominal', label: 'set burst', digits: 0 },
    { key: 'estBurst', label: 'measured burst', digits: 2 },
    { key: 'err', label: 'difference (%)', digits: 2 },
    { key: 'latent', label: 'latent period (min)', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'estBurst', {
      xDomain: [0, 450],
      yDomain: [0, 450],
      xLabel: 'burst size set',
      yLabel: 'burst size measured',
    }),
});

/* ================================================================== */
/* 3. Luria–Delbrück fluctuation test                                   */
/* ================================================================== */

export const LD = { gens: 30, cultures: 200, seed: 8317 };

/**
 * Each of 100 parallel cultures grows from one cell for 30 generations, so
 * it ends with 2³⁰ cells. In generation g there are 2^(g−1) divisions, and
 * the mutations arising in them are drawn from the Poisson law; each one
 * then founds a clone that doubles for the remaining generations. The run
 * reports the mean and variance of the mutant counts, their ratio, and the
 * mutation rate estimated from the share of cultures with no mutant at all.
 */
export function fluctuationRun(mu: number) {
  const rnd = parkMiller(LD.seed + Math.round(mu * 1e10));
  const pois = poisson(rnd);
  const counts: number[] = [];
  for (let c = 0; c < LD.cultures; c++) {
    let total = 0;
    for (let g = 1; g <= LD.gens; g++) {
      const divisions = 2 ** (g - 1);
      const n = pois(mu * divisions);
      total += n * 2 ** (LD.gens - g);
    }
    counts.push(total);
  }
  const N = 2 ** LD.gens;
  const mean = counts.reduce((a, b) => a + b, 0) / LD.cultures;
  const varr = counts.reduce((a, b) => a + (b - mean) ** 2, 0) / LD.cultures;
  const zero = counts.filter((x) => x === 0).length / LD.cultures;
  return { mean, varr, ratio: varr / mean, zero: 100 * zero, p0Mu: zero > 0 ? -Math.log(zero) / N : NaN, maxCount: Math.max(...counts), counts: counts.slice(0, 40) };
}

const LD_WAY = [
  { text: 'Compare the variance of the counts with their mean', score: 1, why: 'A Poisson process gives a ratio of one; pre-existing mutation gives far more.' },
  { text: 'Compare the mean count between cultures', score: 0, why: 'Both hypotheses predict the same mean.' },
];

function LdArt({ counts }: { counts: number[] }) {
  const max = Math.max(...counts, 1);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Mutant counts across parallel cultures">
      <line x1="20" y1="96" x2="285" y2="96" stroke={INK} />
      {counts.slice(0, 40).map((c, i) => (
        <rect key={i} x={20 + i * 6.5} y={96 - (80 * c) / max} width="4" height={(80 * c) / max} fill={c > max / 4 ? WINE : SAGE} />
      ))}
      <text x="8" y="106" fontSize="8" fill={INK}>mutants in the first 40 cultures (largest {max})</text>
    </svg>
  );
}

const ldCache = new Map<number, ReturnType<typeof fluctuationRun>>();
const ldr = (x: number) => {
  if (!ldCache.has(x)) ldCache.set(x, fluctuationRun(x));
  return ldCache.get(x) as ReturnType<typeof fluctuationRun>;
};

export const FluctuationTest = makePractical({
  id: 'luria-delbruck-fluctuation',
  recordTitle: 'Luria–Delbrück fluctuation test',
  conditionLabel: 'mutation rate',
  conditions: [0.25e-9, 0.5e-9, 1e-9, 2e-9].map((x) => ({ value: x, label: `${(x * 1e9).toFixed(2)} × 10⁻⁹` })),
  summaryKey: 'ratio',
  predict: {
    question: 'If mutations were induced by the selection rather than arising during growth, what would the variance of the counts look like?',
    options: ['About equal to the mean', 'Far larger than the mean', 'Zero'],
    answer: 0,
    explain: 'Induced mutations would be an independent draw per cell at the moment of plating, which is Poisson.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser grows {LD.cultures} parallel cultures from one cell for {LD.gens} generations, draws the mutations in each generation from the Poisson law and carries each clone forward to the end.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the statistic', instruction: 'What will distinguish mutation during growth from mutation induced by selection?', why: 'The two hypotheses differ in spread, not in mean.', options: LD_WAY }),
    (ctx) => {
      const g = ldr(ctx.cond);
      return {
        id: 'ratio',
        kind: 'tune',
        title: 'Measure the overdispersion',
        instruction: `Across the ${LD.cultures} cultures the variance divided by the mean is ${g.ratio.toFixed(1)}. Set the dial to it.`,
        why: 'A Poisson process would give one.',
        min: 0,
        max: 1000,
        step: 0.1,
        start: 1,
        unit: '',
        control: 'variance/mean',
        truth: g.ratio,
        tolerance: 1,
        art: () => <LdArt counts={g.counts} />,
      };
    },
    (ctx) => {
      const g = ldr(ctx.cond);
      return {
        id: 'zero',
        kind: 'read',
        title: 'Count the empty cultures',
        instruction: `What percentage of the ${LD.cultures} cultures contained no mutant at all?`,
        why: 'The zero class estimates the rate without using the heavy tail.',
        art: <div className="pk-formula">cultures with 0 mutants / {LD.cultures}</div>,
        truth: g.zero,
        tolerance: 0.5,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = ldr(ctx.cond);
    return {
      row: { mu: ctx.cond * 1e9, mean: g.mean, ratio: g.ratio, zero: g.zero, p0Mu: g.p0Mu * 1e9, yours: num(ctx, 'zero', g.zero) },
      headline: (
        <p style={{ margin: 0 }}>
          The variance is <strong>{g.ratio.toFixed(0)} times</strong> the mean, which a Poisson process could not produce; {g.zero.toFixed(0)} % of cultures held no mutant, giving a rate estimate of {(g.p0Mu * 1e9).toFixed(2)} × 10⁻⁹.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mu', label: 'rate set (10⁻⁹)', digits: 2 },
    { key: 'mean', label: 'mean mutants', digits: 1 },
    { key: 'ratio', label: 'variance / mean', digits: 0 },
    { key: 'zero', label: 'empty cultures (%)', digits: 0 },
    { key: 'p0Mu', label: 'rate from p₀ (10⁻⁹)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'zero', {
      xDomain: [0, 2.2e-9],
      yDomain: [0, 100],
      xLabel: 'mutation rate per division',
      yLabel: 'cultures with no mutant (%)',
    }),
});

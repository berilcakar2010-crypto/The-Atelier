/**
 * Structural Biology practicals. Each one runs the real computation in the
 * browser: a one-dimensional Fourier experiment that separates what the
 * amplitudes of a diffraction pattern carry from what the phases carry; an
 * averaging experiment that recovers an image from noise and tests the
 * square-root law; and a modelling experiment that turns a sequence
 * identity into a coordinate error and reads the accuracy off it.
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

/** Pearson correlation of two equal-length series. */
function correlate(a: number[], b: number[]) {
  const n = a.length;
  let sa = 0;
  let sb = 0;
  for (let i = 0; i < n; i++) {
    sa += a[i];
    sb += b[i];
  }
  const ma = sa / n;
  const mb = sb / n;
  let num2 = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i] - ma;
    const y = b[i] - mb;
    num2 += x * y;
    da += x * x;
    db += y * y;
  }
  return num2 / Math.sqrt(da * db);
}

/* ================================================================== */
/* 1. Amplitudes against phases                                         */
/* ================================================================== */

export const PH = {
  n: 128,
  width: 0.012,
  seed: 3301,
  reps: 40,
  a: { pos: [0.12, 0.27, 0.45, 0.62, 0.81], w: [1, 0.8, 1.2, 0.9, 1.1] },
  b: { pos: [0.05, 0.33, 0.5, 0.71, 0.92], w: [1.1, 0.9, 1, 1.2, 0.8] },
};

/** A one-dimensional density of Gaussian atoms on a periodic box of N points. */
export function density(spec: { pos: number[]; w: number[] }) {
  const out = new Array<number>(PH.n).fill(0);
  for (let j = 0; j < PH.n; j++) {
    const x = j / PH.n;
    let v = 0;
    for (let k = 0; k < spec.pos.length; k++) {
      let d = x - spec.pos[k];
      d -= Math.round(d);
      v += spec.w[k] * Math.exp(-(d * d) / (2 * PH.width * PH.width));
    }
    out[j] = v;
  }
  return out;
}

/** The discrete Fourier transform, written out so that any other language can match it term by term. */
export function dft(rho: number[]) {
  const re = new Array<number>(PH.n).fill(0);
  const im = new Array<number>(PH.n).fill(0);
  for (let k = 0; k < PH.n; k++) {
    let sr = 0;
    let si = 0;
    for (let j = 0; j < PH.n; j++) {
      const ang = (-2 * Math.PI * k * j) / PH.n;
      sr += rho[j] * Math.cos(ang);
      si += rho[j] * Math.sin(ang);
    }
    re[k] = sr;
    im[k] = si;
  }
  return { re, im };
}

/** The inverse transform, returning the real part. */
export function idft(re: number[], im: number[]) {
  const out = new Array<number>(PH.n).fill(0);
  for (let j = 0; j < PH.n; j++) {
    let s = 0;
    for (let k = 0; k < PH.n; k++) {
      const ang = (2 * Math.PI * k * j) / PH.n;
      s += re[k] * Math.cos(ang) - im[k] * Math.sin(ang);
    }
    out[j] = s / PH.n;
  }
  return out;
}

/**
 * Two one-dimensional "structures" are transformed. One hybrid keeps the
 * amplitudes of A and the phases of B; a second keeps A's amplitudes and
 * A's phases with a random error of the given root-mean-square size added,
 * Friedel symmetry preserved so that the map stays real. The run reports
 * how well each reconstruction correlates with the true density.
 */
export function phaseRun(sigmaDeg: number) {
  const rhoA = density(PH.a);
  const rhoB = density(PH.b);
  const FA = dft(rhoA);
  const FB = dft(rhoB);
  const n = PH.n;
  const half = n / 2;

  // hybrid: amplitudes of A, phases of B
  const hr = new Array<number>(n).fill(0);
  const hi = new Array<number>(n).fill(0);
  for (let k = 0; k < n; k++) {
    const amp = Math.hypot(FA.re[k], FA.im[k]);
    const ph = Math.atan2(FB.im[k], FB.re[k]);
    hr[k] = amp * Math.cos(ph);
    hi[k] = amp * Math.sin(ph);
  }
  hi[0] = 0;
  hi[half] = 0;
  for (let k = half + 1; k < n; k++) {
    hr[k] = hr[n - k];
    hi[k] = -hi[n - k];
  }
  const rhoH = idft(hr, hi);

  // A's own phases, perturbed, averaged over PH.reps noise realisations
  const rnd = parkMiller(PH.seed + Math.round(sigmaDeg));
  const z = gauss(rnd);
  const sigma = (sigmaDeg * Math.PI) / 180;
  let rhoE = rhoA;
  let corrSum = 0;
  for (let rep = 0; rep < PH.reps; rep++) {
    const er = new Array<number>(n).fill(0);
    const ei = new Array<number>(n).fill(0);
    for (let k = 0; k <= half; k++) {
      const amp = Math.hypot(FA.re[k], FA.im[k]);
      const ph = Math.atan2(FA.im[k], FA.re[k]) + (k === 0 || k === half ? 0 : sigma * z());
      er[k] = amp * Math.cos(ph);
      ei[k] = k === 0 || k === half ? 0 : amp * Math.sin(ph);
    }
    for (let k = half + 1; k < n; k++) {
      er[k] = er[n - k];
      ei[k] = -ei[n - k];
    }
    const rho = idft(er, ei);
    if (rep === 0) rhoE = rho;
    corrSum += correlate(rho, rhoA);
  }

  return {
    sigmaDeg,
    rhoA,
    rhoB,
    rhoH,
    rhoE,
    hybridWithA: correlate(rhoH, rhoA),
    hybridWithB: correlate(rhoH, rhoB),
    noisyWithA: corrSum / PH.reps,
  };
}

const PH_WAY = [
  { text: 'Compare a map built from A’s amplitudes and B’s phases with each original', score: 1, why: 'Swapping one and keeping the other is the only way to see which carries the structure.' },
  { text: 'Compare the amplitudes of A and B directly', score: 0, why: 'That compares the two patterns, not what each component contributes to a map.' },
];

function PhArt({ g }: { g: ReturnType<typeof phaseRun> }) {
  const line = (rho: number[], y0: number, h: number) => {
    const max = Math.max(...rho.map(Math.abs), 1e-9);
    return rho.map((v, i) => `${i === 0 ? 'M' : 'L'}${(10 + (i * 280) / PH.n).toFixed(1)} ${(y0 - (h * v) / max).toFixed(1)}`).join(' ');
  };
  return (
    <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 440 }} aria-label="Densities of the true and reconstructed maps">
      <path d={line(g.rhoA, 34, 24)} fill="none" stroke={WINE} strokeWidth="1.2" />
      <path d={line(g.rhoE, 74, 24)} fill="none" stroke={SAGE} strokeWidth="1.2" />
      <path d={line(g.rhoH, 112, 24)} fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="4" y="12" fontSize="7" fill={INK}>top: the true density. middle: one realisation of A’s amplitudes with phases in error by {g.sigmaDeg}°. bottom: A’s amplitudes, B’s phases.</text>
    </svg>
  );
}

const phCache = new Map<number, ReturnType<typeof phaseRun>>();
const phr = (x: number) => {
  if (!phCache.has(x)) phCache.set(x, phaseRun(x));
  return phCache.get(x) as ReturnType<typeof phaseRun>;
};

export const PhaseSwap = makePractical({
  id: 'phase-amplitude-swap',
  recordTitle: 'Amplitudes against phases',
  conditionLabel: 'phase error',
  conditions: [15, 30, 45, 60].map((x) => ({ value: x, label: `${x}°` })),
  summaryKey: 'noisyWithA',
  predict: {
    question: 'A map is built from one structure’s diffraction amplitudes and another’s phases. Which structure will it look like?',
    options: ['The one that supplied the phases', 'The one that supplied the amplitudes', 'Neither, equally'],
    answer: 0,
    explain: 'Phases carry the positional information; amplitudes mostly set the overall scale and sharpness.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds two one-dimensional “structures” of five Gaussian atoms each on a {PH.n}-point box, transforms both, and recombines them: once with one structure’s amplitudes and the other’s phases, and once with the right phases disturbed by the error you choose.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the comparison', instruction: 'How will you find out which component carries the structure?', why: 'A swap is the only clean test.', options: PH_WAY }),
    (ctx) => {
      const g = phr(ctx.cond);
      return {
        id: 'noisyWithA',
        kind: 'tune',
        title: 'Measure the damage',
        instruction: `With a root-mean-square phase error of ${g.sigmaDeg}°, the recovered map correlates with the true density at ${g.noisyWithA.toFixed(4)} on average over ${PH.reps} noise realisations. Set the dial to it.`,
        why: 'Amplitudes are perfect here, so everything lost is lost to the phases.',
        min: -1,
        max: 1,
        step: 0.0001,
        start: 0,
        unit: '',
        control: 'correlation',
        truth: g.noisyWithA,
        tolerance: 0.002,
        art: () => <PhArt g={g} />,
      };
    },
    (ctx) => {
      const g = phr(ctx.cond);
      return {
        id: 'hybridWithB',
        kind: 'read',
        title: 'Read the swap',
        instruction: 'The hybrid map carries A’s amplitudes and B’s phases. What is its correlation with B, the phase donor? (Four decimals.)',
        why: 'If phases carry the structure, the hybrid should resemble the phase donor.',
        art: <div className="pk-formula">corr(ρ_hybrid, ρ_B) = ?</div>,
        truth: g.hybridWithB,
        tolerance: 0.005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = phr(ctx.cond);
    return {
      row: { sigmaDeg: g.sigmaDeg, noisyWithA: g.noisyWithA, hybridWithA: g.hybridWithA, hybridWithB: g.hybridWithB, yours: num(ctx, 'hybridWithB', g.hybridWithB) },
      headline: (
        <p style={{ margin: 0 }}>
          A {g.sigmaDeg}° phase error leaves a correlation of <strong>{g.noisyWithA.toFixed(3)}</strong> with the truth, while the amplitude-swapped hybrid correlates {g.hybridWithB.toFixed(3)} with its phase donor against {g.hybridWithA.toFixed(3)} with the structure whose amplitudes it used.
        </p>
      ),
    };
  },
  columns: [
    { key: 'sigmaDeg', label: 'phase error (°)', digits: 0 },
    { key: 'noisyWithA', label: 'corr with truth', digits: 4 },
    { key: 'hybridWithB', label: 'hybrid vs phase donor', digits: 4 },
    { key: 'hybridWithA', label: 'hybrid vs amplitude donor', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'noisyWithA', {
      xDomain: [0, 70],
      yDomain: [0, 1],
      xLabel: 'root-mean-square phase error (°)',
      yLabel: 'correlation with the true density',
    }),
});

/* ================================================================== */
/* 2. Averaging particles out of noise                                  */
/* ================================================================== */

export const AV = { side: 16, noise: 6, seed: 7703 };

/** A 16 by 16 "projection": two Gaussian blobs of unequal weight. */
export function projection() {
  const s = AV.side;
  const out = new Array<number>(s * s).fill(0);
  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const d1 = (x - 5.5) ** 2 + (y - 7.5) ** 2;
      const d2 = (x - 10.5) ** 2 + (y - 6.5) ** 2;
      out[y * s + x] = Math.exp(-d1 / 8) + 0.7 * Math.exp(-d2 / 5);
    }
  }
  return out;
}

/**
 * N noisy copies of the projection are averaged, each pixel carrying
 * independent Gaussian noise of standard deviation AV.noise. The run
 * reports the correlation of the average with the truth, the measured
 * signal-to-noise ratio of the average, and what the square-root law
 * predicts for it.
 */
export function averageRun(n: number) {
  const truth = projection();
  const px = truth.length;
  const rnd = parkMiller(AV.seed + Math.round(n / 100));
  const z = gauss(rnd);
  const sum = new Array<number>(px).fill(0);
  for (let i = 0; i < n; i++) {
    for (let p = 0; p < px; p++) sum[p] += truth[p] + AV.noise * z();
  }
  const avg = sum.map((v) => v / n);
  let sig = 0;
  let mt = 0;
  for (const v of truth) mt += v;
  mt /= px;
  for (const v of truth) sig += (v - mt) ** 2;
  const signalSd = Math.sqrt(sig / px);
  let resid = 0;
  for (let p = 0; p < px; p++) resid += (avg[p] - truth[p]) ** 2;
  const noiseSd = Math.sqrt(resid / px);
  return {
    n,
    avg,
    truth,
    corr: correlate(avg, truth),
    snr: signalSd / noiseSd,
    snrTheory: (signalSd / AV.noise) * Math.sqrt(n),
    signalSd,
  };
}

const AV_WAY = [
  { text: 'Average the images and compare the result with the known truth', score: 1, why: 'The point of averaging is that independent noise cancels while signal does not.' },
  { text: 'Pick the single cleanest image and use that', score: 0, why: 'No single image carries enough signal, however it is chosen.' },
];

function AvArt({ g }: { g: ReturnType<typeof averageRun> }) {
  const s = AV.side;
  const lo = Math.min(...g.avg);
  const hi = Math.max(...g.avg);
  const cells = g.avg.map((v, i) => {
    const t = (v - lo) / Math.max(hi - lo, 1e-9);
    return <rect key={i} x={20 + (i % s) * 8} y={6 + Math.floor(i / s) * 8} width="8" height="8" fill={WINE} opacity={(0.08 + 0.9 * t).toFixed(3)} />;
  });
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 360 }} aria-label="The averaged image">
      {cells}
      <text x="4" y="146" fontSize="8" fill={INK}>the average of {g.n.toLocaleString('en-GB')} noisy copies</text>
    </svg>
  );
}

const avCache = new Map<number, ReturnType<typeof averageRun>>();
const avr = (x: number) => {
  if (!avCache.has(x)) avCache.set(x, averageRun(x));
  return avCache.get(x) as ReturnType<typeof averageRun>;
};

export const ParticleAveraging = makePractical({
  id: 'particle-averaging-snr',
  recordTitle: 'Averaging particles out of noise',
  conditionLabel: 'particles',
  conditions: [100, 400, 1600, 3200].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'snr',
  predict: {
    question: 'The number of averaged images is multiplied by four. What happens to the signal-to-noise ratio of the average?',
    options: ['It doubles', 'It quadruples', 'It does not change'],
    answer: 0,
    explain: 'Signal adds as N and independent noise as √N, so the ratio goes as √N.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser adds independent Gaussian noise of standard deviation {AV.noise} to every pixel of a {AV.side} by {AV.side} projection, repeats that the chosen number of times, and averages. The signal itself has a standard deviation of about 0.3.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the approach', instruction: 'How will you recover the image?', why: 'Independent noise is the only kind that averages away.', options: AV_WAY }),
    (ctx) => {
      const g = avr(ctx.cond);
      return {
        id: 'snr',
        kind: 'tune',
        title: 'Measure the ratio',
        instruction: `The average of ${g.n.toLocaleString('en-GB')} copies has a signal-to-noise ratio of ${g.snr.toFixed(3)}. Set the dial to it.`,
        why: 'The residual against the truth is the noise that survived.',
        min: 0,
        max: 10,
        step: 0.001,
        start: 1,
        unit: '',
        control: 'SNR',
        truth: g.snr,
        tolerance: 0.01,
        art: () => <AvArt g={g} />,
      };
    },
    (ctx) => {
      const g = avr(ctx.cond);
      return {
        id: 'snrTheory',
        kind: 'read',
        title: 'Predict the ratio',
        instruction: `With a signal standard deviation of ${g.signalSd.toFixed(4)} and pixel noise of ${AV.noise}, what does (signal/noise)·√N predict for ${g.n.toLocaleString('en-GB')} particles? (Three decimals.)`,
        why: 'Averaging N independent images divides the noise by √N and leaves the signal alone.',
        art: <div className="pk-formula">({g.signalSd.toFixed(4)} / {AV.noise}) × √{g.n} = ?</div>,
        truth: g.snrTheory,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = avr(ctx.cond);
    return {
      row: { n: g.n, corr: g.corr, snr: g.snr, snrTheory: g.snrTheory, err: 100 * (g.snr / g.snrTheory - 1), yours: num(ctx, 'snrTheory', g.snrTheory) },
      headline: (
        <p style={{ margin: 0 }}>
          Averaging {g.n.toLocaleString('en-GB')} copies gives a signal-to-noise ratio of <strong>{g.snr.toFixed(2)}</strong> against {g.snrTheory.toFixed(2)} predicted, and a correlation with the truth of {g.corr.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'n', label: 'particles', digits: 0 },
    { key: 'snr', label: 'measured SNR', digits: 3 },
    { key: 'snrTheory', label: '√N prediction', digits: 3 },
    { key: 'err', label: 'difference (%)', digits: 1 },
    { key: 'corr', label: 'correlation', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'snr', {
      xDomain: [0, 3500],
      yDomain: [0, 6],
      xLabel: 'particles averaged',
      yLabel: 'signal-to-noise ratio',
    }),
});

/* ================================================================== */
/* 3. How good is a homology model                                      */
/* ================================================================== */

export const HM = { atoms: 400, seed: 5107, cutoff: 2 };

/**
 * A model is built on a template of the given sequence identity. Each of
 * the 400 Cα atoms is displaced from its true position by an isotropic
 * Gaussian error whose per-axis standard deviation follows the empirical
 * rule RMSD = 0.4 exp(1.87(1-f)), with RMSD the three-dimensional
 * root-mean-square deviation. The run reports the realised RMSD and the
 * share of atoms within 2 Å, against what the chi-squared law predicts.
 */
export function modelRun(identityPct: number) {
  const rnd = parkMiller(HM.seed + Math.round(identityPct));
  const z = gauss(rnd);
  const target = 0.4 * Math.exp(1.87 * (1 - identityPct / 100));
  const sigma = target / Math.sqrt(3);
  let sumSq = 0;
  let within = 0;
  const dists: number[] = [];
  for (let i = 0; i < HM.atoms; i++) {
    const dx = sigma * z();
    const dy = sigma * z();
    const dz = sigma * z();
    const d2 = dx * dx + dy * dy + dz * dz;
    sumSq += d2;
    const d = Math.sqrt(d2);
    dists.push(d);
    if (d <= HM.cutoff) within += 1;
  }
  return {
    identityPct,
    target,
    sigma,
    rmsd: Math.sqrt(sumSq / HM.atoms),
    within: (100 * within) / HM.atoms,
    dists: dists.slice(0, 60),
  };
}

const HM_WAY = [
  { text: 'Report both the root-mean-square deviation and the share of atoms within a cutoff', score: 1, why: 'An RMSD is dominated by the worst atoms; a share within a cutoff is not.' },
  { text: 'Report the root-mean-square deviation alone', score: 0, why: 'A few badly placed atoms can make an otherwise good model look bad.' },
];

function HmArt({ g }: { g: ReturnType<typeof modelRun> }) {
  const bars = g.dists.map((d, i) => {
    const h = Math.min(60, (60 * d) / 4);
    return <rect key={i} x={16 + i * 4.6} y={76 - h} width="3.4" height={h} fill={d <= HM.cutoff ? SAGE : WINE} opacity="0.85" />;
  });
  return (
    <svg viewBox="0 0 300 100" width="100%" style={{ maxWidth: 420 }} aria-label="Per-atom deviations">
      <line x1="16" y1="76" x2="290" y2="76" stroke={INK} />
      <line x1="16" y1={(76 - (60 * HM.cutoff) / 4).toFixed(1)} x2="290" y2={(76 - (60 * HM.cutoff) / 4).toFixed(1)} stroke={INK} strokeDasharray="3 3" />
      {bars}
      <text x="4" y="94" fontSize="8" fill={INK}>deviation of the first 60 atoms; the dashed line is the {HM.cutoff} Å cutoff</text>
    </svg>
  );
}

const hmCache = new Map<number, ReturnType<typeof modelRun>>();
const hmr = (x: number) => {
  if (!hmCache.has(x)) hmCache.set(x, modelRun(x));
  return hmCache.get(x) as ReturnType<typeof modelRun>;
};

export const HomologyAccuracy = makePractical({
  id: 'homology-model-accuracy',
  recordTitle: 'How good is a homology model',
  conditionLabel: 'sequence identity',
  conditions: [20, 40, 60, 80].map((x) => ({ value: x, label: `${x} %` })),
  summaryKey: 'within',
  predict: {
    question: 'Sequence identity falls from 60 % to 20 %. What happens to the share of atoms within 2 Å of the truth?',
    options: ['It falls sharply, because the error grows exponentially', 'It falls in proportion to the identity', 'It does not change'],
    answer: 0,
    explain: 'The empirical rule is exponential in the fraction of non-identical residues, so accuracy collapses rather than degrading linearly.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser displaces each of {HM.atoms} Cα atoms by an isotropic Gaussian error whose size follows 0.4·exp(1.87(1 − f)) Å, then measures the deviation it actually achieved and the share of atoms within {HM.cutoff} Å.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the measure', instruction: 'How will you report the accuracy of the model?', why: 'One number can hide the distribution behind it.', options: HM_WAY }),
    (ctx) => {
      const g = hmr(ctx.cond);
      return {
        id: 'within',
        kind: 'tune',
        title: 'Count the good atoms',
        instruction: `At ${g.identityPct} % identity, ${g.within.toFixed(2)} % of atoms fall within ${HM.cutoff} Å. Set the dial to it.`,
        why: 'This is the quantity a GDT-style score reports.',
        min: 0,
        max: 100,
        step: 0.01,
        start: 50,
        unit: '%',
        control: 'within cutoff',
        truth: g.within,
        tolerance: 0.05,
        art: () => <HmArt g={g} />,
      };
    },
    (ctx) => {
      const g = hmr(ctx.cond);
      return {
        id: 'rmsd',
        kind: 'read',
        title: 'Read the deviation',
        instruction: `What root-mean-square deviation did the run actually achieve, in Å? (Four decimals; the rule asked for ${g.target.toFixed(4)}.)`,
        why: 'A finite sample never lands exactly on the value it was drawn for.',
        art: <div className="pk-formula">√( Σ|Δ|² / {HM.atoms} ) = ?</div>,
        truth: g.rmsd,
        tolerance: 0.005,
        unit: 'Å',
      };
    },
  ],
  outcome: (ctx) => {
    const g = hmr(ctx.cond);
    return {
      row: { identityPct: g.identityPct, target: g.target, rmsd: g.rmsd, within: g.within, err: 100 * (g.rmsd / g.target - 1), yours: num(ctx, 'rmsd', g.rmsd) },
      headline: (
        <p style={{ margin: 0 }}>
          At {g.identityPct} % identity the model reaches an RMSD of <strong>{g.rmsd.toFixed(2)} Å</strong> against {g.target.toFixed(2)} Å asked for, with {g.within.toFixed(1)} % of atoms inside {HM.cutoff} Å.
        </p>
      ),
    };
  },
  columns: [
    { key: 'identityPct', label: 'identity (%)', digits: 0 },
    { key: 'target', label: 'rule RMSD (Å)', digits: 4 },
    { key: 'rmsd', label: 'achieved RMSD (Å)', digits: 4 },
    { key: 'err', label: 'difference (%)', digits: 2 },
    { key: 'within', label: 'within 2 Å (%)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'within', {
      xDomain: [0, 100],
      yDomain: [0, 100],
      xLabel: 'sequence identity (%)',
      yLabel: 'atoms within 2 Å (%)',
    }),
});

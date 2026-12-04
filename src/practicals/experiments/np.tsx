/**
 * Nuclear & Particle Physics practicals. Each one runs the real computation
 * in the browser: 20 000 seeded parent nuclei decaying through an unstable
 * daughter, counted against the Bateman solution; alpha-decay half-lives
 * from the WKB tunnelling integral through the Coulomb barrier, integrated
 * by Simpson’s rule; and seeded charged-particle tracks in a magnetic field,
 * fitted with circles to measure momentum resolution. Randomness comes from
 * a seeded Park–Miller generator, so every run of a condition gives the
 * same numbers.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

function gauss(rnd: () => number) {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
}

/* ================================================================== */
/* 1. A decay chain                                                     */
/* ================================================================== */

export const CHAIN = { N0: 20000, dt: 0.02, tEnd: 8 };

/** Seeded parent → daughter → stable chain (parent t½ = 1 h, daughter t½ = ratio h). */
export function decayChain(ratio: number) {
  const { N0, dt, tEnd } = CHAIN;
  const l1 = Math.LN2;
  const l2 = Math.LN2 / ratio;
  const steps = Math.round(tEnd / dt);
  const diff = new Float64Array(steps + 2);
  const rnd = parkMiller(1400 + Math.round(ratio * 100));
  for (let i = 0; i < N0; i++) {
    const t1 = -Math.log(1 - rnd()) / l1;
    const t2 = t1 - Math.log(1 - rnd()) / l2;
    // alive as daughter on grid points k with t1 <= k dt < t2
    const a = Math.ceil(t1 / dt - 1e-12);
    const b = Math.ceil(t2 / dt - 1e-12);
    if (a > steps) continue;
    diff[a] += 1;
    diff[Math.min(b, steps + 1)] -= 1;
  }
  const counts: number[] = [];
  let run = 0;
  for (let k = 0; k <= steps; k++) {
    run += diff[k];
    counts.push(run);
  }
  let kPeak = 0;
  for (let k = 1; k <= steps; k++) if (counts[k] > counts[kPeak]) kPeak = k;
  const tMax = Math.log(l1 / l2) / (l1 - l2);
  const bateman = (t: number) => ((N0 * l1) / (l2 - l1)) * (Math.exp(-l1 * t) - Math.exp(-l2 * t));
  const kTh = Math.round(tMax / dt);
  const nTh = bateman(kTh * dt);
  const p = nTh / N0;
  return { counts, tPeak: kPeak * dt, nPeak: counts[kPeak], tMax, kTh, nSim: counts[kTh], nTh, ratio: counts[kTh] / nTh, se: Math.sqrt(N0 * p * (1 - p)) / nTh };
}

const CHAIN_WAY = [
  { text: 'Draw an exponential decay time for each parent, then one for its daughter, and count daughters alive at each time', score: 1, why: 'Each nucleus decays independently, so this follows every atom.' },
  { text: 'Assume the daughter grows linearly until the parent is gone', score: 0.3, why: 'The daughter decays while it is being made, so it peaks and falls.' },
];

function ChainArt({ counts }: { counts: number[] }) {
  const top = Math.max(...counts, 1);
  const pts = counts.map((c, k) => `${10 + (280 * k) / (counts.length - 1)},${70 - (60 * c) / top}`).join(' ');
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="Number of daughter nuclei against time">
      <line x1="10" y1="70" x2="290" y2="70" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.4" points={pts} />
    </svg>
  );
}

const chainCache = new Map<number, ReturnType<typeof decayChain>>();
const chain = (r: number) => {
  if (!chainCache.has(r)) chainCache.set(r, decayChain(r));
  return chainCache.get(r) as ReturnType<typeof decayChain>;
};

export const DecayChain = makePractical({
  id: 'decay-chain',
  recordTitle: 'A parent and its unstable daughter',
  conditionLabel: 'daughter half-life (parent half-lives)',
  conditions: [0.25, 0.5, 2, 4].map((r) => ({ value: r, label: `t½ ratio ${r}` })),
  summaryKey: 'tPeak',
  predict: {
    question: '20 000 parent nuclei (t½ = 1 h) decay into an unstable daughter. If the daughter lives longer, what happens to the time at which the daughter count peaks?',
    options: ['It comes earlier', 'It comes later', 'It does not change'],
    answer: 1,
    explain: 't_max = ln(λ₁/λ₂)/(λ₁ − λ₂) grows as λ₂ falls.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws a seeded decay time for each of {CHAIN.N0.toLocaleString('en')} parent nuclei (half-life 1 h), then a decay time for each daughter, and counts the daughters alive every {CHAIN.dt} h up to {CHAIN.tEnd} h.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you follow the chain?', why: 'Radioactive decay is random nucleus by nucleus.', options: CHAIN_WAY }),
    (ctx) => {
      const g = chain(ctx.cond);
      return {
        id: 'tPeak',
        kind: 'tune',
        title: 'Read the peak time',
        instruction: `The daughter count is largest at t = ${g.tPeak.toFixed(2)} h (${g.nPeak} nuclei). Set the dial to that time.`,
        why: 'This is where production by the parent and loss by decay balance.',
        min: 0,
        max: 8,
        step: 0.01,
        start: 6,
        unit: 'h',
        control: 't',
        truth: g.tPeak,
        tolerance: 0.02,
        art: () => <ChainArt counts={g.counts} />,
      };
    },
    (ctx) => {
      const g = chain(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with Bateman',
        instruction: `At the Bateman peak t = ${(g.kTh * CHAIN.dt).toFixed(2)} h the simulation has ${g.nSim} daughters; the Bateman equation predicts ${g.nTh.toFixed(1)}. Enter their ratio (three decimals).`,
        why: `The binomial standard error of that ratio is ${g.se.toFixed(4)}.`,
        art: <div className="pk-formula">{g.nSim} / {g.nTh.toFixed(1)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = chain(ctx.cond);
    return {
      row: { tPeak: g.tPeak, tMax: g.tMax, ratio: g.ratio, yours: num(ctx, 'tPeak', g.tPeak) },
      headline: (
        <p style={{ margin: 0 }}>
          With a daughter half-life of {ctx.cond} h the daughters peak at <strong>{g.tPeak.toFixed(2)} h</strong>; Bateman gives {g.tMax.toFixed(3)} h.
        </p>
      ),
    };
  },
  columns: [
    { key: 'tPeak', label: 'peak time (h)', digits: 2 },
    { key: 'tMax', label: 'Bateman t_max (h)', digits: 3 },
    { key: 'ratio', label: 'N_sim / N_Bateman', digits: 3 },
    { key: 'yours', label: 'your reading (h)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'tPeak', {
      xDomain: [0, 4.2],
      yDomain: [0, 4],
      xLabel: 'daughter half-life, h (dashed: Bateman t_max)',
      yLabel: 'peak time, h',
      curve: Array.from({ length: 40 }, (_, i) => {
        const r = 0.1 + i * 0.1;
        const l1 = Math.LN2;
        const l2 = Math.LN2 / r;
        return [r, Math.abs(r - 1) < 1e-9 ? 1 / l1 : Math.log(l1 / l2) / (l1 - l2)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Alpha tunnelling                                                  */
/* ================================================================== */

export const ALPHA = { Zd: 90, Ad: 234, mu: (4.002603 * 234.043601 * 931.494) / 238.050788, hbarc: 197.327, k: 1.44, c: 2.99792458e23, yr: 3.15576e7, n: 400 };

/** WKB alpha decay of a Z = 92, A = 238 parent with energy release Q (MeV). */
export function alphaWkb(Q: number) {
  const { Zd, Ad, mu, hbarc, k, c, yr, n } = ALPHA;
  const R = 1.2 * (Math.cbrt(Ad) + Math.cbrt(4));
  const kz = 2 * Zd * k;
  const b = kz / Q;
  // r = b − (b − R)u², u ∈ [0, 1]: the integrand becomes smooth at the outer turning point
  const f = (u: number) => {
    const r = b - (b - R) * u * u;
    return (Math.sqrt((2 * mu * Q * (b - r)) / r) / hbarc) * 2 * (b - R) * u;
  };
  let s = f(0) + f(1);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(i / n);
  const G = s / (3 * n);
  const x = R / b;
  const Gexact = Math.sqrt((2 * mu) / Q) * (kz / hbarc) * (Math.acos(Math.sqrt(x)) - Math.sqrt(x * (1 - x)));
  const v = Math.sqrt((2 * Q) / mu) * c;
  const freq = v / (2 * R);
  const tHalf = Math.LN2 / (freq * Math.exp(-2 * G));
  return { R, b, G, Gexact, freq, logT: Math.log10(tHalf / yr), gn: (Zd + 2) / Math.sqrt(Q) };
}

const ALPHA_WAY = [
  { text: 'Integrate √(2μ(V − Q))/ħ from the nuclear surface to the outer turning point, and multiply e^(−2G) by the rate of hits on the wall', score: 1, why: 'This is the WKB tunnelling estimate Gamow used.' },
  { text: 'Compare Q with the barrier top and say the alpha escapes only if Q is higher', score: 0, why: 'Q is far below the 28 MeV barrier; escape is purely by tunnelling.' },
];

function BarrierArt({ Q }: { Q: number }) {
  const { R, b } = alphaWkb(Q);
  const top = (2 * ALPHA.Zd * ALPHA.k) / R;
  const X = (r: number) => 10 + (280 * r) / 80;
  const Y = (E: number) => 70 - (60 * E) / 32;
  const pts = Array.from({ length: 60 }, (_, i) => {
    const r = R + (i / 59) * (80 - R);
    return `${X(r)},${Y((2 * ALPHA.Zd * ALPHA.k) / r)}`;
  });
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="Coulomb barrier with the alpha particle’s energy">
      <polyline fill="none" stroke={INK} strokeWidth="1" points={`${X(0)},${Y(-4)} ${X(R)},${Y(-4)} ${X(R)},${Y(top)} ${pts.join(' ')}`} />
      <line x1={X(R)} x2={X(Math.min(b, 80))} y1={Y(Q)} y2={Y(Q)} stroke={WINE} strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1={X(Math.min(b, 80))} x2={X(80)} y1={Y(Q)} y2={Y(Q)} stroke={SAGE} strokeWidth="1.4" />
    </svg>
  );
}

const alphaCache = new Map<number, ReturnType<typeof alphaWkb>>();
const alpha = (q: number) => {
  if (!alphaCache.has(q)) alphaCache.set(q, alphaWkb(q));
  return alphaCache.get(q) as ReturnType<typeof alphaWkb>;
};

export const AlphaTunnelling = makePractical({
  id: 'alpha-tunnelling',
  recordTitle: 'Alpha particles tunnelling out of uranium',
  conditionLabel: 'energy release Q (MeV)',
  conditions: [4.27, 5, 6, 7].map((q) => ({ value: q, label: `Q = ${q} MeV` })),
  summaryKey: 'logT',
  predict: {
    question: 'An alpha particle inside a Z = 92 nucleus tunnels through the Coulomb barrier. If Q rises from 4.27 to 7 MeV, how does the half-life change?',
    options: ['It halves', 'It falls by about a factor of 2', 'It falls by more than ten orders of magnitude'],
    answer: 2,
    explain: 'The tunnelling probability e^(−2G) is exponentially sensitive to Q.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the Gamow factor G = ∫√(2μ(V − Q))/ħ dr from the surface R = 1.2(234^(1/3) + 4^(1/3)) fm to the outer turning point by Simpson’s rule with {ALPHA.n} intervals, then multiplies e^(−2G) by the rate v/2R at which the alpha hits the wall.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate the half-life?', why: 'Classically the alpha could never leave.', options: ALPHA_WAY }),
    (ctx) => {
      const g = alpha(ctx.cond);
      return {
        id: 'G',
        kind: 'tune',
        title: 'Read the Gamow factor',
        instruction: `Simpson’s rule gives G = ${g.G.toFixed(4)}. Set the dial to it.`,
        why: `The closed-form WKB integral gives ${g.Gexact.toFixed(4)}.`,
        min: 0,
        max: 60,
        step: 0.0001,
        start: 30,
        unit: '',
        control: 'G',
        truth: g.G,
        tolerance: 0.001,
        art: () => <BarrierArt Q={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = alpha(ctx.cond);
      return {
        id: 'logT',
        kind: 'read',
        title: 'Find the half-life',
        instruction: `The alpha hits the wall ${g.freq.toExponential(3)} times per second. Enter log₁₀ of the half-life in years, ln2/(f e^(−2G)) (two decimals).`,
        why: 'Each hit escapes with probability e^(−2G).',
        art: <div className="pk-formula">log₁₀[ln2 / ({g.freq.toExponential(3)} × e^(−{(2 * g.G).toFixed(3)}))/1 y] = ?</div>,
        truth: g.logT,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = alpha(ctx.cond);
    return {
      row: { logT: g.logT, G: g.G, gn: g.gn, yours: num(ctx, 'G', g.G) },
      headline: (
        <p style={{ margin: 0 }}>
          At Q = {ctx.cond} MeV the half-life is about <strong>10^{g.logT.toFixed(2)} years</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'logT', label: 'log₁₀ t½ (years)', digits: 2 },
    { key: 'G', label: 'Gamow factor G', digits: 4 },
    { key: 'gn', label: 'Z/√Q', digits: 3 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'logT', {
      xDomain: [4, 7.2],
      yDomain: [-8, 12],
      xLabel: 'Q, MeV (dashed: the WKB estimate at every Q)',
      yLabel: 'log₁₀ half-life, years',
      curve: Array.from({ length: 33 }, (_, i) => {
        const q = 4 + i * 0.1;
        return [q, alphaWkb(q).logT] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Measuring momentum from tracks                                    */
/* ================================================================== */

export const TRACK = { B: 1, layers: 20, dx: 0.05, sigma: 2e-4, tracks: 300 };

/** Algebraic (Kåsa) circle fit: x D + y E + F = −(x² + y²). Returns the radius. */
export function kasaRadius(xs: number[], ys: number[]) {
  const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const v = [0, 0, 0];
  for (let i = 0; i < xs.length; i++) {
    const row = [xs[i], ys[i], 1];
    const rhs = -(xs[i] * xs[i] + ys[i] * ys[i]);
    for (let a = 0; a < 3; a++) {
      v[a] += row[a] * rhs;
      for (let b = 0; b < 3; b++) M[a][b] += row[a] * row[b];
    }
  }
  // Gaussian elimination with partial pivoting
  for (let c = 0; c < 3; c++) {
    let p = c;
    for (let r = c + 1; r < 3; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    [v[c], v[p]] = [v[p], v[c]];
    for (let r = c + 1; r < 3; r++) {
      const f = M[r][c] / M[c][c];
      for (let k = c; k < 3; k++) M[r][k] -= f * M[c][k];
      v[r] -= f * v[c];
    }
  }
  const s = [0, 0, 0];
  for (let c = 2; c >= 0; c--) {
    let t = v[c];
    for (let k = c + 1; k < 3; k++) t -= M[c][k] * s[k];
    s[c] = t / M[c][c];
  }
  const [D, E, F] = s;
  return Math.sqrt((D * D) / 4 + (E * E) / 4 - F);
}

/** Seeded tracks of momentum p (GeV/c) measured in 20 layers with 200 μm resolution. */
export function trackFit(p: number) {
  const { B, layers, dx, sigma, tracks } = TRACK;
  const rho = p / (0.299792458 * B);
  const xs = Array.from({ length: layers }, (_, i) => dx * (i + 1));
  const rnd = parkMiller(1500 + Math.round(p * 10));
  const rel: number[] = [];
  for (let t = 0; t < tracks; t++) {
    const ys = xs.map((x) => rho - Math.sqrt(rho * rho - x * x) + sigma * gauss(rnd));
    rel.push(kasaRadius(xs, ys) / rho - 1);
  }
  const mean = rel.reduce((a, b) => a + b, 0) / tracks;
  const rms = Math.sqrt(rel.reduce((a, b) => a + (b - mean) ** 2, 0) / (tracks - 1));
  const L = dx * (layers - 1);
  const gluck = ((sigma * p) / (0.299792458 * B * L * L)) * Math.sqrt(720 / (layers + 4));
  return { rho, mean, rms, gluck, ratio: rms / gluck };
}

const TRACK_WAY = [
  { text: 'Fit a circle to the hits by linear least squares and convert the radius with p = 0.2998Bρ', score: 1, why: 'A charged track in a uniform field is a circle.' },
  { text: 'Use the angle between the first and last hits only', score: 0.4, why: 'Two points throw away most of the measurements.' },
];

function TrackArt({ p }: { p: number }) {
  const rho = p / 0.299792458;
  const pts = Array.from({ length: 21 }, (_, i) => {
    const x = i * 0.05;
    const y = rho - Math.sqrt(rho * rho - x * x);
    return `${10 + 270 * x},${70 - Math.min(60, 400 * y)}`;
  });
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="A curved track through twenty detector layers">
      {Array.from({ length: 20 }, (_, i) => (
        <line key={i} x1={10 + 270 * 0.05 * (i + 1)} x2={10 + 270 * 0.05 * (i + 1)} y1="8" y2="72" stroke={SAGE} strokeWidth="0.5" />
      ))}
      <polyline fill="none" stroke={WINE} strokeWidth="1.4" points={pts.join(' ')} />
    </svg>
  );
}

const trackCache = new Map<number, ReturnType<typeof trackFit>>();
const trk = (p: number) => {
  if (!trackCache.has(p)) trackCache.set(p, trackFit(p));
  return trackCache.get(p) as ReturnType<typeof trackFit>;
};

export const TrackMomentum = makePractical({
  id: 'track-momentum',
  recordTitle: 'Momentum from curved tracks',
  conditionLabel: 'track momentum p (GeV/c)',
  conditions: [0.5, 1, 2, 5].map((p) => ({ value: p, label: `p = ${p} GeV/c` })),
  summaryKey: 'rms',
  predict: {
    question: 'A tracker with 200 μm hits in a 1 T field measures tracks of 0.5 to 5 GeV/c. How does the relative momentum error change with p?',
    options: ['It stays the same', 'It grows in proportion to p', 'It shrinks as p grows'],
    answer: 1,
    explain: 'The sagitta falls as 1/p while the hit error is fixed, so σ_p/p grows as p.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws {TRACK.tracks} seeded tracks of momentum p through {TRACK.layers} layers spaced {TRACK.dx * 100} cm apart in a {TRACK.B} T field, smears each hit by 200 μm, fits a circle to each track by linear least squares and compares the fitted momentum with the true one.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure each track’s momentum?', why: 'The field bends the track into an arc of radius p/(0.2998B).', options: TRACK_WAY }),
    (ctx) => {
      const g = trk(ctx.cond);
      return {
        id: 'rms',
        kind: 'tune',
        title: 'Read the resolution',
        instruction: `The spread of p_fit/p − 1 over ${TRACK.tracks} tracks is ${(g.rms * 100).toFixed(3)} %. Set the dial to it.`,
        why: `The mean of p_fit/p − 1 is ${(g.mean * 100).toFixed(3)} %.`,
        min: 0,
        max: 5,
        step: 0.001,
        start: 4,
        unit: '%',
        control: 'σ_p/p',
        truth: g.rms * 100,
        tolerance: 0.002,
        art: () => <TrackArt p={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = trk(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with Gluckstern',
        instruction: `The Gluckstern formula σ x p/(0.3BL²) √(720/(N + 4)) predicts ${(g.gluck * 100).toFixed(3)} %. Enter the ratio of the measured spread to it (three decimals).`,
        why: 'The formula assumes a nearly straight track, equally spaced layers and no multiple scattering, so it overestimates the spread for the long arcs of slow tracks.',
        art: <div className="pk-formula">{(g.rms * 100).toFixed(3)} / {(g.gluck * 100).toFixed(3)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = trk(ctx.cond);
    return {
      row: { rms: g.rms * 100, gluck: g.gluck * 100, ratio: g.ratio, yours: num(ctx, 'rms', g.rms * 100) },
      headline: (
        <p style={{ margin: 0 }}>
          At p = {ctx.cond} GeV/c the tracker measures momentum to <strong>{(g.rms * 100).toFixed(3)} %</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'rms', label: 'σ_p/p (%)', digits: 3 },
    { key: 'gluck', label: 'Gluckstern (%)', digits: 3 },
    { key: 'ratio', label: 'measured / formula', digits: 3 },
    { key: 'yours', label: 'your reading (%)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'rms', {
      xDomain: [0, 5.5],
      yDomain: [0, 2.2],
      xLabel: 'p, GeV/c (dashed: Gluckstern formula)',
      yLabel: 'momentum resolution, %',
      curve: [
        [0, 0],
        [5.5, ((2e-4 * 5.5) / (0.299792458 * 0.95 * 0.95)) * Math.sqrt(30) * 100],
      ],
    }),
});

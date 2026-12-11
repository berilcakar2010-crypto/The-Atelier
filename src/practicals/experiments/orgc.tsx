/**
 * Organic chemistry practicals. Each one runs the real computation in the
 * browser: four hundred simulated titrations per noise level, to show how
 * precisely a pKa can be read out of the buffer region and that the
 * Henderson–Hasselbalch fit keeps a small bias no matter how good the pH
 * meter is; a pair of competing substitution pathways, to show that the
 * measured order in nucleophile is a mixture ratio rather than a
 * mechanism; and an AB spin system simulated as a Lorentzian spectrum,
 * to show how badly a first-order reading of the splitting fails at low
 * field and how the AB formula repairs it.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Standard normal draws (Box–Muller, one value per call, two uniforms consumed). */
const gauss = (rnd: () => number) => () => {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

/* ================================================================== */
/* 1. Reading a pKa out of the buffer region                           */
/* ================================================================== */

export const TI = {
  pKa: 4.76,
  cAcid: 0.1,
  cBase: 0.1,
  vAcid: 50,
  kw: 1e-14,
  reps: 400,
  seed: 5419,
  fracs: [0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9],
};

/**
 * The exact pH of the titration mixture at a fraction `f` of the acid
 * neutralised, from the full charge balance
 *   [Na⁺] + [H⁺] − [OH⁻] − [A⁻] = 0,
 * solved by bisection on [H⁺]. No Henderson–Hasselbalch approximation
 * is used here: that approximation is what the practical measures.
 */
export function exactPh(f: number) {
  const ka = Math.pow(10, -TI.pKa);
  const vb = (f * TI.cAcid * TI.vAcid) / TI.cBase;
  const vt = TI.vAcid + vb;
  const cna = (TI.cBase * vb) / vt;
  const cha = (TI.cAcid * TI.vAcid) / vt;
  const bal = (h: number) => cna + h - TI.kw / h - (cha * ka) / (ka + h);
  let lo = 1e-14;
  let hi = 1;
  for (let i = 0; i < 200; i++) {
    const mid = Math.sqrt(lo * hi);
    if (bal(mid) > 0) hi = mid;
    else lo = mid;
  }
  return -Math.log10(Math.sqrt(lo * hi));
}

/**
 * Runs `TI.reps` titrations whose pH readings carry Gaussian noise of
 * standard deviation `sigma`, fits a pKa from each by averaging
 * pH − log(f/(1−f)) over the buffer points, and reports the root mean
 * square error against the true pKa together with the noise-free bias.
 */
export function titrationFit(sigma: number) {
  const exact = TI.fracs.map(exactPh);
  const hh = TI.fracs.map((f) => Math.log10(f / (1 - f)));
  const noiseFree = exact.reduce((t, p, i) => t + (p - hh[i]), 0) / exact.length;
  const rnd = parkMiller(TI.seed + Math.round(sigma * 10000));
  const g = gauss(rnd);
  let sq = 0;
  let sum = 0;
  let firstFit = 0;
  const firstCurve: number[] = [];
  for (let r = 0; r < TI.reps; r++) {
    let tot = 0;
    for (let i = 0; i < exact.length; i++) {
      const obs = exact[i] + sigma * g();
      if (r === 0) firstCurve.push(obs);
      tot += obs - hh[i];
    }
    const fit = tot / exact.length;
    if (r === 0) firstFit = fit;
    sum += fit;
    sq += (fit - TI.pKa) ** 2;
  }
  return {
    sigma,
    rms: Math.sqrt(sq / TI.reps),
    mean: sum / TI.reps,
    biasPct: ((sum / TI.reps - TI.pKa) / TI.pKa) * 100,
    noiseFreeBias: noiseFree - TI.pKa,
    theory: sigma / Math.sqrt(exact.length),
    points: exact.length,
    firstFit,
    firstCurve,
    exact,
  };
}

const TI_WAY = [
  { text: 'Fit every point in the buffer region and report the root mean square error over many repeats', score: 1, why: 'Averaging over the buffer region beats any single point, and only repetition separates random scatter from a systematic offset.' },
  { text: 'Read the pH at the half-equivalence point and call it the pKa', score: 0, why: 'One reading throws away sixteen others and carries the full measurement noise, while keeping the same systematic offset.' },
];

function TiArt({ g }: { g: ReturnType<typeof titrationFit> }) {
  const sx = (i: number) => 20 + (i * 270) / (g.exact.length - 1);
  const sy = (p: number) => 95 - ((p - 3.4) * 78) / 2.8;
  const clamp = (v: number) => Math.max(14, Math.min(100, v));
  const d = g.exact.map((p, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${clamp(sy(p)).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="pH across the buffer region with the noisy readings">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1={clamp(sy(TI.pKa)).toFixed(1)} x2="292" y2={clamp(sy(TI.pKa)).toFixed(1)} stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={INK} strokeWidth="1" />
      {g.firstCurve.map((p, i) => (
        <circle key={i} cx={sx(i).toFixed(1)} cy={clamp(sy(p)).toFixed(1)} r="1.5" fill={WINE} />
      ))}
      <text x="20" y="106" fontSize="7" fill={INK}>10 % to 90 % neutralised →</text>
      <text x="150" y="106" fontSize="7" fill={INK}>noise σ = {g.sigma}, this run fitted {g.firstFit.toFixed(3)}</text>
    </svg>
  );
}

const tiCache = new Map<number, ReturnType<typeof titrationFit>>();
const tir = (x: number) => {
  if (!tiCache.has(x)) tiCache.set(x, titrationFit(x));
  return tiCache.get(x) as ReturnType<typeof titrationFit>;
};

export const PkaBufferFit = makePractical({
  id: 'pka-buffer-fit',
  recordTitle: 'How well a pKa can be measured',
  conditionLabel: 'pH meter noise (σ)',
  conditions: [0.2, 0.1, 0.05, 0.02].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'rms',
  predict: {
    question: 'A pKa is fitted from seventeen pH readings across the buffer region. What happens to the error of the fit as the pH meter is improved?',
    options: ['The random part falls as σ/√17, but a small systematic offset survives however good the meter is', 'The error falls to zero in proportion to σ', 'The error stops falling once σ is below 0.1, because pH cannot be read more finely than that'],
    answer: 0,
    explain: 'Averaging seventeen independent readings divides the random error by √17. The offset is different: Henderson–Hasselbalch assumes the acid and its conjugate base are present in exactly the ratio the titrant delivers, and the real solution has a little extra H⁺ from the acid’s own dissociation. That error does not shrink with a better meter.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser titrates {TI.vAcid.toFixed(2)} mL of {TI.cAcid.toFixed(4)} M acid of pKa {TI.pKa} with {TI.cBase.toFixed(4)} M base, computing the pH at each of {TI.fracs.length} buffer points from the full charge balance, then repeats the whole titration {TI.reps} times with this much noise on every reading.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how well the pKa can be determined?', why: 'A measurement’s error has a random part and a systematic part, and they behave differently.', options: TI_WAY }),
    (ctx) => {
      const g = tir(ctx.cond);
      return {
        id: 'rms',
        kind: 'tune',
        title: 'Record the root mean square error',
        instruction: `With σ = ${g.sigma}, the ${TI.reps} fitted pKa values are off by ${g.rms.toFixed(5)} in root mean square. Set the dial to that figure.`,
        why: 'The root mean square error is the quantity a better instrument is supposed to improve, so it is the one to watch as σ falls.',
        min: 0,
        max: 0.1,
        step: 0.00001,
        start: 0.08,
        unit: 'pKa units',
        control: 'root mean square error',
        truth: g.rms,
        tolerance: 0.0008,
        art: () => <TiArt g={g} />,
      };
    },
    (ctx) => {
      const g = tir(ctx.cond);
      return {
        id: 'thy',
        kind: 'read',
        title: 'Compare with the averaging prediction',
        instruction: `Seventeen independent readings of noise σ = ${g.sigma} are averaged. What random error does that predict for the fitted pKa? (Four decimals.)`,
        why: 'If the measured error sits above this prediction, something other than noise is contributing.',
        art: <div className="pk-formula">σ_fit = σ / √n</div>,
        truth: g.theory,
        tolerance: 0.0005,
        unit: 'pKa units',
      };
    },
  ],
  outcome: (ctx) => {
    const g = tir(ctx.cond);
    return {
      row: { sigma: g.sigma, rms: g.rms, theory: g.theory, mean: g.mean, bias: g.noiseFreeBias, yours: num(ctx, 'rms', g.rms) },
      headline: (
        <p style={{ margin: 0 }}>
          At σ = {g.sigma} the fitted pKa is off by <strong>{g.rms.toFixed(4)}</strong> against the σ/√{TI.fracs.length} prediction of {g.theory.toFixed(4)}. With the noise switched off entirely the fit still reads {g.noiseFreeBias >= 0 ? '+' : ''}{g.noiseFreeBias.toFixed(5)} high — the Henderson–Hasselbalch approximation, not the meter.
        </p>
      ),
    };
  },
  columns: [
    { key: 'sigma', label: 'pH noise σ', digits: 3 },
    { key: 'rms', label: 'root mean square error of the fit', digits: 5 },
    { key: 'theory', label: 'σ/√n prediction', digits: 5 },
    { key: 'mean', label: 'mean fitted pKa', digits: 5 },
    { key: 'bias', label: 'noise-free bias', digits: 5 },
  ],
  chart: (runs) =>
    condChart(runs, 'rms', {
      xDomain: [0, 0.2],
      yDomain: [0, 0.06],
      xLabel: 'pH noise σ',
      yLabel: 'root mean square error of the fitted pKa',
    }),
});

/* ================================================================== */
/* 2. What an apparent order in nucleophile is measuring                */
/* ================================================================== */

export const SB = { k1: 2.0e-4, rx: 0.05, nuLo: 0.02, nuHi: 0.2, nuRef: 0.1 };

/**
 * The total rate of a substrate consumed by a first-order (SN1) and a
 * second-order (SN2) pathway at once, in mol L⁻¹ s⁻¹.
 */
export const totalRate = (k2: number, nu: number) => SB.k1 * SB.rx + k2 * SB.rx * nu;

/**
 * Measures the apparent order in nucleophile by the finite difference of
 * log rate against log concentration between `SB.nuLo` and `SB.nuHi`, and
 * reports the SN2 fraction and the stereochemistry it implies.
 */
export function orderRun(k2: number) {
  const rLo = totalRate(k2, SB.nuLo);
  const rHi = totalRate(k2, SB.nuHi);
  const order = (Math.log(rHi) - Math.log(rLo)) / (Math.log(SB.nuHi) - Math.log(SB.nuLo));
  const nuMid = Math.sqrt(SB.nuLo * SB.nuHi);
  const exactLocal = (k2 * nuMid) / (SB.k1 + k2 * nuMid);
  const f2 = (k2 * SB.nuRef) / (SB.k1 + k2 * SB.nuRef);
  const curve = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5].map((nu) => ({ nu, rate: totalRate(k2, nu) }));
  return {
    k2,
    order,
    exactLocal,
    f2,
    invPct: 50 + 50 * f2,
    halfNu: SB.k1 / k2,
    rLo,
    rHi,
    curve,
  };
}

const SB_WAY = [
  { text: 'Measure the initial rate at two nucleophile concentrations and take the slope of log rate against log concentration', score: 1, why: 'An apparent order is defined as that slope, and initial rates keep the substrate concentration fixed while it is measured.' },
  { text: 'Follow one reaction to completion and read the order off the shape of the decay curve', score: 0, why: 'A single run mixes the two pathways and a changing substrate concentration, so the shape cannot separate the order in nucleophile from anything else.' },
];

function SbArt({ g }: { g: ReturnType<typeof orderRun> }) {
  const sx = (nu: number) => 20 + ((Math.log(nu) + 4.7) * 270) / 4.7;
  const sy = (r: number) => 95 - ((Math.log(r) + 12) * 78) / 7;
  const clamp = (v: number) => Math.max(14, Math.min(100, v));
  const d = g.curve.map((p, i) => `${i ? 'L' : 'M'}${sx(p.nu).toFixed(1)} ${clamp(sy(p.rate)).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Rate against nucleophile concentration on logarithmic axes">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <line x1={sx(g.halfNu).toFixed(1)} y1="14" x2={sx(g.halfNu).toFixed(1)} y2="95" stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.2" />
      <text x="20" y="106" fontSize="7" fill={INK}>log [Nu⁻] →</text>
      <text x="140" y="106" fontSize="7" fill={INK}>k₂ = {g.k2}, pathways equal at {g.halfNu.toFixed(3)} M</text>
    </svg>
  );
}

const sbCache = new Map<number, ReturnType<typeof orderRun>>();
const sbr = (x: number) => {
  if (!sbCache.has(x)) sbCache.set(x, orderRun(x));
  return sbCache.get(x) as ReturnType<typeof orderRun>;
};

export const SubstitutionOrder = makePractical({
  id: 'substitution-order-kinetics',
  recordTitle: 'What an apparent order measures',
  conditionLabel: 'second-order rate constant k₂ (L mol⁻¹ s⁻¹)',
  conditions: [0.0005, 0.002, 0.01, 0.05].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'order',
  predict: {
    question: 'A substrate reacts by SN1 and SN2 at the same time. What order in nucleophile will a rate measurement return?',
    options: ['Anything between zero and one, set by which pathway carries more of the flux at the concentrations used', 'Exactly one, because the SN2 pathway is first order in nucleophile', 'Exactly zero, because the slow step of SN1 does not involve the nucleophile'],
    answer: 0,
    explain: 'The total rate is k₁[RX] + k₂[RX][Nu⁻]. Its logarithmic slope against [Nu⁻] is the SN2 share of the flux, which runs smoothly from 0 to 1 as that share grows. A fractional order is not a strange mechanism; it is two ordinary ones running together.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs a substrate at {SB.rx} M through an SN1 pathway of k₁ = {SB.k1} s⁻¹ and an SN2 pathway of this k₂ at once, measures the initial rate at {SB.nuLo} M and {SB.nuHi} M nucleophile, and takes the slope of log rate against log concentration.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the order in nucleophile?', why: 'An order is a logarithmic slope measured at a fixed substrate concentration.', options: SB_WAY }),
    (ctx) => {
      const g = sbr(ctx.cond);
      return {
        id: 'ord',
        kind: 'tune',
        title: 'Record the apparent order',
        instruction: `With k₂ = ${g.k2}, the rate rises from ${g.rLo.toExponential(3)} to ${g.rHi.toExponential(3)} mol L⁻¹ s⁻¹, an apparent order of ${g.order.toFixed(4)}. Set the dial to that value.`,
        why: 'This is the number a kinetics paper reports, so it is worth seeing what it is actually a measure of.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: 'apparent order in nucleophile',
        truth: g.order,
        tolerance: 0.005,
        art: () => <SbArt g={g} />,
      };
    },
    (ctx) => {
      const g = sbr(ctx.cond);
      return {
        id: 'inv',
        kind: 'read',
        title: 'Predict the stereochemistry',
        instruction: `At ${SB.nuRef} M nucleophile the SN2 pathway carries ${(g.f2 * 100).toFixed(2)} % of the flux. If SN2 inverts every centre and SN1 gives a racemic product, what percentage of the product is inverted? (Two decimals.)`,
        why: 'Stereochemistry and kinetics are measuring the same mixture, so each one predicts the other.',
        art: <div className="pk-formula">inverted = 100 f₂ + 50 (1 − f₂)</div>,
        truth: g.invPct,
        tolerance: 0.3,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = sbr(ctx.cond);
    return {
      row: { k2: g.k2, order: g.order, exactLocal: g.exactLocal, f2: g.f2 * 100, invPct: g.invPct, halfNu: g.halfNu, yours: num(ctx, 'ord', g.order) },
      headline: (
        <p style={{ margin: 0 }}>
          With k₂ = {g.k2} the apparent order is <strong>{g.order.toFixed(3)}</strong>, and the two pathways carry equal flux at {g.halfNu.toFixed(3)} M nucleophile. Nothing about the mechanism changed between conditions; only the mixture did.
        </p>
      ),
    };
  },
  columns: [
    { key: 'k2', label: 'k₂ (L mol⁻¹ s⁻¹)', digits: 4 },
    { key: 'order', label: 'apparent order in nucleophile', digits: 4 },
    { key: 'exactLocal', label: 'local order at the mid concentration', digits: 4 },
    { key: 'f2', label: 'SN2 share of the flux at 0.1 M (%)', digits: 2 },
    { key: 'invPct', label: 'product inverted (%)', digits: 2 },
    { key: 'halfNu', label: 'nucleophile for equal flux (M)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'order', {
      xDomain: [0, 0.05],
      yDomain: [0, 1],
      xLabel: 'k₂ (L mol⁻¹ s⁻¹)',
      yLabel: 'apparent order in nucleophile',
    }),
});

/* ================================================================== */
/* 3. When a first-order reading of a splitting fails                   */
/* ================================================================== */

export const AB = { j: 7, dDelta: 0.1, halfWidth: 0.6, grid: 120001 };

/**
 * Simulates the four-line Lorentzian spectrum of an AB spin system at a
 * given spectrometer frequency, locates its four maxima on a fine grid,
 * and compares a first-order reading of the chemical-shift difference
 * with the AB formula √((ν₁−ν₄)(ν₂−ν₃)).
 */
export function abRun(fieldMhz: number) {
  const dNu = AB.dDelta * fieldMhz;
  const c = Math.sqrt(dNu * dNu + AB.j * AB.j);
  const pos = [-(c + AB.j) / 2, -(c - AB.j) / 2, (c - AB.j) / 2, (c + AB.j) / 2];
  const amp = [1 - AB.j / c, 1 + AB.j / c, 1 + AB.j / c, 1 - AB.j / c];
  const span = (c + AB.j) / 2 + 6 * AB.halfWidth;
  const inten = (x: number) => {
    let s = 0;
    for (let i = 0; i < 4; i++) {
      const d = x - pos[i];
      s += (amp[i] * AB.halfWidth * AB.halfWidth) / (d * d + AB.halfWidth * AB.halfWidth);
    }
    return s;
  };
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < AB.grid; i++) {
    const x = -span + (2 * span * i) / (AB.grid - 1);
    xs.push(x);
    ys.push(inten(x));
  }
  const peaks: { x: number; y: number }[] = [];
  for (let i = 1; i < AB.grid - 1; i++) {
    if (ys[i] > ys[i - 1] && ys[i] >= ys[i + 1]) peaks.push({ x: xs[i], y: ys[i] });
  }
  peaks.sort((a, b) => a.x - b.x);
  const found = peaks.length;
  const p = found === 4 ? peaks : [0, 1, 2, 3].map((i) => ({ x: pos[i], y: inten(pos[i]) }));
  const naive = (p[2].x + p[3].x) / 2 - (p[0].x + p[1].x) / 2;
  const abEst = Math.sqrt(Math.max((p[3].x - p[0].x) * (p[2].x - p[1].x), 0));
  const trace: [number, number][] = [];
  for (let i = 0; i < AB.grid; i += Math.floor(AB.grid / 300)) trace.push([xs[i], ys[i]]);
  return {
    fieldMhz,
    dNu,
    c,
    naive,
    errPct: (Math.abs(naive - dNu) / dNu) * 100,
    abEst,
    abErrPct: (Math.abs(abEst - dNu) / dNu) * 100,
    ratio: p[0].y / p[1].y,
    found,
    jMeasured: p[1].x - p[0].x,
    ppmErr: Math.abs(naive - dNu) / fieldMhz,
    trace,
    peaks: p,
  };
}

const AB_WAY = [
  { text: 'Simulate the spectrum, find the four peak positions, and compare both readings against the shift difference that went in', score: 1, why: 'Only a simulation lets you know the right answer in advance, which is what makes the size of each reading’s error visible.' },
  { text: 'Read the two doublet centres off the spectrum and report their separation as the shift difference', score: 0, why: 'That is the first-order reading itself, so it cannot tell you how wrong the first-order reading is.' },
];

function AbArt({ g }: { g: ReturnType<typeof abRun> }) {
  const xMax = g.trace.length ? Math.abs(g.trace[0][0]) : 1;
  const yMax = Math.max(...g.trace.map((t) => t[1]), 1e-9);
  const sx = (x: number) => 156 + (x * 136) / xMax;
  const sy = (y: number) => 95 - (y * 78) / yMax;
  const d = g.trace.map((pt, i) => `${i ? 'L' : 'M'}${sx(pt[0]).toFixed(1)} ${sy(pt[1]).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Four-line AB spectrum with the true shift difference marked">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1={sx(-g.dNu / 2).toFixed(1)} y1="14" x2={sx(-g.dNu / 2).toFixed(1)} y2="95" stroke={SAGE} strokeDasharray="2 2" />
      <line x1={sx(g.dNu / 2).toFixed(1)} y1="14" x2={sx(g.dNu / 2).toFixed(1)} y2="95" stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.1" />
      <text x="20" y="106" fontSize="7" fill={INK}>frequency offset (Hz) →</text>
      <text x="150" y="106" fontSize="7" fill={INK}>{g.fieldMhz} MHz, true Δν = {g.dNu.toFixed(2)} Hz</text>
    </svg>
  );
}

const abCache = new Map<number, ReturnType<typeof abRun>>();
const abr = (x: number) => {
  if (!abCache.has(x)) abCache.set(x, abRun(x));
  return abCache.get(x) as ReturnType<typeof abRun>;
};

export const AbFirstOrder = makePractical({
  id: 'ab-system-first-order',
  recordTitle: 'When a splitting cannot be read off',
  conditionLabel: 'spectrometer frequency (MHz)',
  conditions: [60, 100, 300, 600].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'errPct',
  predict: {
    question: 'Two coupled protons differ by 0.10 ppm with J = 7 Hz. How wrong is a first-order reading of their shift difference, and how does that change with field?',
    options: ['Badly wrong at low field and almost right at high field, because the error depends on the ratio of J to Δν in hertz', 'Equally wrong at every field, because the shift difference in ppm does not change', 'Worse at high field, because the lines are further apart'],
    answer: 0,
    explain: 'A shift difference is fixed in ppm but grows in hertz with the field, while J does not. At 60 MHz, 0.10 ppm is 6 Hz against a 7 Hz coupling and the two protons are strongly coupled; at 600 MHz it is 60 Hz and the first-order picture is nearly exact.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds the four-line AB spectrum of two protons {AB.dDelta} ppm apart with J = {AB.j} Hz at this spectrometer frequency, as Lorentzians of {AB.halfWidth} Hz half-width on a {AB.grid}-point grid, locates the four maxima, and compares a first-order reading with the AB formula.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the error of a first-order reading?', why: 'Measuring an error needs the true value, which only a simulation supplies.', options: AB_WAY }),
    (ctx) => {
      const g = abr(ctx.cond);
      return {
        id: 'err',
        kind: 'tune',
        title: 'Record the first-order error',
        instruction: `At ${g.fieldMhz} MHz the true Δν is ${g.dNu.toFixed(2)} Hz, and the separation of the two doublet centres reads ${g.naive.toFixed(3)} Hz — an error of ${g.errPct.toFixed(3)} %. Set the dial to that percentage.`,
        why: 'This is the error carried into any shift difference quoted from a strongly coupled pair.',
        min: 0,
        max: 80,
        step: 0.001,
        start: 60,
        unit: '%',
        control: 'first-order error',
        truth: g.errPct,
        tolerance: 0.3,
        art: () => <AbArt g={g} />,
      };
    },
    (ctx) => {
      const g = abr(ctx.cond);
      return {
        id: 'ab',
        kind: 'read',
        title: 'Apply the AB formula',
        instruction: `Using the four peak positions you found, the AB formula √((ν₁−ν₄)(ν₂−ν₃)) gives a shift difference in hertz. What is it? (Two decimals.)`,
        why: 'The repair is arithmetic on the same four numbers, which is why a strongly coupled pair is not a lost cause.',
        art: <div className="pk-formula">Δν = √((ν₁−ν₄)(ν₂−ν₃))</div>,
        truth: g.abEst,
        tolerance: 0.3,
        unit: 'Hz',
      };
    },
  ],
  outcome: (ctx) => {
    const g = abr(ctx.cond);
    return {
      row: { fieldMhz: g.fieldMhz, dNu: g.dNu, naive: g.naive, errPct: g.errPct, abErrPct: g.abErrPct, ratio: g.ratio, yours: num(ctx, 'err', g.errPct) },
      headline: (
        <p style={{ margin: 0 }}>
          At {g.fieldMhz} MHz the first-order reading is <strong>{g.errPct.toFixed(2)} %</strong> out, while the AB formula recovers Δν to {g.abErrPct.toFixed(3)} %. The outer lines carry {(g.ratio * 100).toFixed(1)} % of the inner ones’ height, which is the visual warning that the first-order reading has failed.
        </p>
      ),
    };
  },
  columns: [
    { key: 'fieldMhz', label: 'spectrometer frequency (MHz)', digits: 0 },
    { key: 'dNu', label: 'true Δν (Hz)', digits: 2 },
    { key: 'naive', label: 'first-order reading (Hz)', digits: 3 },
    { key: 'errPct', label: 'first-order error (%)', digits: 3 },
    { key: 'abErrPct', label: 'AB formula error (%)', digits: 4 },
    { key: 'ratio', label: 'outer/inner peak height', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'errPct', {
      xDomain: [0, 600],
      yDomain: [0, 60],
      xLabel: 'spectrometer frequency (MHz)',
      yLabel: 'first-order error (%)',
    }),
});

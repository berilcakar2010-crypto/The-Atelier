/**
 * Optics & Photonics practicals. Each one runs the real computation in the
 * browser: a two-slit pattern built by summing Huygens wavelets across both
 * slits at exact path lengths; the intensity of a diffraction grating lit by
 * the sodium doublet for different numbers of illuminated lines; and Malus’s
 * law fitted to seeded photon counts. Randomness comes from a seeded
 * Park–Miller generator, so every run of a condition gives the same numbers.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Young’s two slits from Huygens wavelets                           */
/* ================================================================== */

export const YOUNG = { d: 0.25e-3, a: 0.04e-3, L: 1, M: 100, yMax: 5e-3, dy: 0.5e-6 };

/** Intensity at screen position y (m), summing M wavelets across each slit at exact distances. */
export function youngIntensity(lambda: number, y: number) {
  const { d, a, L, M } = YOUNG;
  const k = (2 * Math.PI) / lambda;
  let re = 0;
  let im = 0;
  for (const c of [-d / 2, d / 2]) {
    for (let j = 0; j < M; j++) {
      const x = c - a / 2 + (a * (j + 0.5)) / M;
      const rr = Math.hypot(L, y - x);
      re += Math.cos(k * rr) / rr;
      im += Math.sin(k * rr) / rr;
    }
  }
  return re * re + im * im;
}

/** First bright fringe beyond the centre (mm), found on a 0.5 μm grid and refined by a parabola. */
export function youngFringe(lambdaNm: number) {
  const lambda = lambdaNm * 1e-9;
  const { d, L, yMax, dy } = YOUNG;
  const n = Math.round(yMax / dy);
  const I = Array.from({ length: n + 1 }, (_, i) => youngIntensity(lambda, i * dy));
  let i = 1;
  while (i < n && !(I[i] < I[i - 1] && I[i] <= I[i + 1])) i++; // first minimum
  while (i < n && !(I[i] > I[i - 1] && I[i] >= I[i + 1])) i++; // next maximum
  const den = I[i - 1] - 2 * I[i] + I[i + 1];
  const y = (i + (den !== 0 ? (0.5 * (I[i - 1] - I[i + 1])) / den : 0)) * dy;
  const theory = (lambda * L) / d;
  return { y: y * 1e3, theory: theory * 1e3, ratio: y / theory, profile: I.filter((_, j) => j % 50 === 0) };
}

const YOUNG_WAY = [
  { text: 'Add a wavelet from every point of both slits at its exact distance, then square the total field', score: 1, why: 'Huygens’s principle: every point of the aperture is a source.' },
  { text: 'Add the intensities of the two slits', score: 0.2, why: 'Adding intensities loses the phase, so there are no fringes.' },
];

function ProfileArt({ p }: { p: number[] }) {
  const n = p.length;
  const top = Math.max(...p);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="Intensity across the screen from the centre outward">
      <line x1="10" y1="70" x2="290" y2="70" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.2" points={p.map((x, i) => `${10 + (280 * i) / (n - 1)},${70 - (60 * x) / top}`).join(' ')} />
    </svg>
  );
}

const youngCache = new Map<number, ReturnType<typeof youngFringe>>();
const young = (l: number) => {
  if (!youngCache.has(l)) youngCache.set(l, youngFringe(l));
  return youngCache.get(l) as ReturnType<typeof youngFringe>;
};

export const YoungHuygens = makePractical({
  id: 'young-huygens',
  recordTitle: 'Two-slit fringes from Huygens wavelets',
  conditionLabel: 'wavelength λ (nm)',
  conditions: [450, 532, 633, 700].map((l) => ({ value: l, label: `λ = ${l} nm` })),
  summaryKey: 'y',
  predict: {
    question: 'Slits 0.25 mm apart, screen 1 m away. As the wavelength goes from 450 to 700 nm, how does the first bright fringe move?',
    options: ['It stays put', 'It moves outward in proportion to λ', 'It moves inward'],
    answer: 1,
    explain: 'y₁ ≈ λL/d grows linearly with the wavelength.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser places {YOUNG.M} point sources across each of two slits 0.04 mm wide and 0.25 mm apart, adds their waves at a screen 1 m away using the exact distance from every source, and finds the first bright fringe on a 0.5 μm grid.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the intensity on the screen?', why: 'Fringes come from adding fields with their phases.', options: YOUNG_WAY }),
    (ctx) => {
      const g = young(ctx.cond);
      return {
        id: 'y',
        kind: 'tune',
        title: 'Read the first bright fringe',
        instruction: `The first bright fringe beyond the centre is at ${g.y.toFixed(4)} mm. Set the dial to it.`,
        why: 'This is the measured fringe spacing.',
        min: 0,
        max: 4,
        step: 0.0001,
        start: 2,
        unit: 'mm',
        control: 'y₁',
        truth: g.y,
        tolerance: 0.0005,
        art: () => <ProfileArt p={g.profile} />,
      };
    },
    (ctx) => {
      const g = young(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with λL/d',
        instruction: `The small-angle formula gives λL/d = ${g.theory.toFixed(4)} mm. Enter the ratio y₁/(λL/d) (four decimals).`,
        why: 'The single-slit envelope pulls each fringe slightly toward the centre, by the same fraction at every wavelength.',
        art: <div className="pk-formula">{g.y.toFixed(4)} / {g.theory.toFixed(4)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = young(ctx.cond);
    return {
      row: { y: g.y, theory: g.theory, ratio: g.ratio, yours: num(ctx, 'y', g.y) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} nm the first bright fringe is at <strong>{g.y.toFixed(4)} mm</strong>, against λL/d = {g.theory.toFixed(4)} mm.
        </p>
      ),
    };
  },
  columns: [
    { key: 'y', label: 'y₁ (mm)', digits: 4 },
    { key: 'theory', label: 'λL/d (mm)', digits: 4 },
    { key: 'ratio', label: 'ratio', digits: 4 },
    { key: 'yours', label: 'your reading (mm)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'y', {
      xDomain: [400, 750],
      yDomain: [1.5, 3.1],
      xLabel: 'wavelength λ, nm (dashed: λL/d)',
      yLabel: 'first bright fringe y₁, mm',
      curve: [
        [400, 1.6],
        [750, 3],
      ],
    }),
});

/* ================================================================== */
/* 2. Resolving the sodium doublet with a grating                       */
/* ================================================================== */

export const DOUBLET = { d: 1e-3 / 600, l1: 589.0e-9, l2: 589.6e-9, grid: 6000 };

/** Grating intensity (sum of both lines, each normalised to 1 at its peak) at s = sin θ. */
export function gratingI(N: number, s: number) {
  let tot = 0;
  for (const l of [DOUBLET.l1, DOUBLET.l2]) {
    const half = (Math.PI * DOUBLET.d * s) / l;
    const den = Math.sin(half);
    tot += Math.abs(den) < 1e-12 ? 1 : (Math.sin(N * half) / (N * den)) ** 2;
  }
  return tot;
}

/** Dip between the two first-order lines: intensity at the midpoint over the maximum nearby. */
export function doubletDip(N: number) {
  const s1 = DOUBLET.l1 / DOUBLET.d;
  const s2 = DOUBLET.l2 / DOUBLET.d;
  const w = DOUBLET.l1 / (N * DOUBLET.d);
  const lo = s1 - 2 * w;
  const hi = s2 + 2 * w;
  const n = DOUBLET.grid;
  let top = 0;
  const profile: number[] = [];
  for (let i = 0; i <= n; i++) {
    const v = gratingI(N, lo + ((hi - lo) * i) / n);
    if (v > top) top = v;
    if (i % 60 === 0) profile.push(v);
  }
  const mid = gratingI(N, (s1 + s2) / 2);
  return { dip: mid / top, mid, top, rayleigh: (DOUBLET.l1 + DOUBLET.l2) / 2 / (DOUBLET.l2 - DOUBLET.l1), profile };
}

const DOUBLET_WAY = [
  { text: 'Add the intensities of the two lines, each from the N-slit pattern (sin Nφ/2 / N sin φ/2)²', score: 1, why: 'The two wavelengths are incoherent with each other; each forms its own N-slit pattern.' },
  { text: 'Add the fields of the two lines', score: 0.2, why: 'Different wavelengths do not keep a fixed phase, so their intensities add.' },
];

export const GratingDoublet = makePractical({
  id: 'grating-doublet',
  recordTitle: 'Resolving the sodium doublet with a grating',
  conditionLabel: 'illuminated lines N',
  conditions: [250, 500, 1000, 2000].map((n) => ({ value: n, label: `N = ${n}` })),
  summaryKey: 'dip',
  predict: {
    question: 'A 600 lines/mm grating is lit by sodium light (589.0 and 589.6 nm). As more lines are illuminated, from 250 to 2000, what happens between the two first-order peaks?',
    options: ['Nothing; the lines always merge', 'A dip appears once N passes about λ/Δλ ≈ 982 and deepens', 'The peaks move apart in angle'],
    answer: 1,
    explain: 'Resolving power is mN; the peak positions do not depend on N, only their widths.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser computes the first-order intensity of an N-line grating for each sodium line, adds the two, and compares the intensity midway between the lines with the brightest point nearby.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you combine the two wavelengths?', why: 'Coherence decides whether fields or intensities add.', options: DOUBLET_WAY }),
    (ctx) => {
      const g = doubletDip(ctx.cond);
      return {
        id: 'dip',
        kind: 'tune',
        title: 'Read the dip',
        instruction: `The midpoint intensity divided by the maximum is ${g.dip.toFixed(4)}. Set the dial to it.`,
        why: 'A value near 1 means one merged peak; below about 0.81 the lines are resolved by Rayleigh’s criterion.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: 'dip',
        truth: g.dip,
        tolerance: 0.0005,
        art: () => <ProfileArt p={g.profile} />,
      };
    },
    (ctx) => ({
      id: 'mn',
      kind: 'read',
      title: 'Compare with the resolving power',
      instruction: `In first order the resolving power is mN = ${ctx.cond}. Enter mN divided by λ/Δλ = ${doubletDip(ctx.cond).rayleigh.toFixed(1)} (three decimals).`,
      why: 'Lines are resolved when this ratio exceeds 1.',
      art: <div className="pk-formula">{ctx.cond} / {doubletDip(ctx.cond).rayleigh.toFixed(1)} = ?</div>,
      truth: ctx.cond / doubletDip(ctx.cond).rayleigh,
      tolerance: 0.001,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const g = doubletDip(ctx.cond);
    return {
      row: { dip: g.dip, mn: ctx.cond / g.rayleigh, yours: num(ctx, 'dip', g.dip) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} lines the midpoint is <strong>{g.dip.toFixed(4)}</strong> of the peak: {g.dip < 0.9 ? 'two lines are visible' : 'the lines merge into one'}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'dip', label: 'midpoint / maximum', digits: 4 },
    { key: 'mn', label: 'mN ÷ (λ/Δλ)', digits: 3 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'dip', {
      xDomain: [0, 2100],
      yDomain: [0, 1.05],
      xLabel: 'illuminated lines N (dashed: Rayleigh’s 982)',
      yLabel: 'midpoint / maximum',
      curve: [
        [982, 0],
        [982, 1.05],
      ],
    }),
});

/* ================================================================== */
/* 3. Malus’s law from photon counts                                    */
/* ================================================================== */

export const MALUS_ANGLES = Array.from({ length: 13 }, (_, i) => i * 15);

/** Seeded counts through a polariser at each angle (normal approximation to Poisson), and the least-squares I₀. */
export function malusFit(N0: number) {
  const rand = parkMiller(700 + Math.round(Math.log10(N0)));
  const normal = () => {
    const u1 = Math.max(rand(), 1e-12);
    const u2 = rand();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };
  const c2 = MALUS_ANGLES.map((t) => Math.cos((t * Math.PI) / 180) ** 2);
  const counts = c2.map((c) => {
    const mu = N0 * c;
    return Math.max(0, Math.round(mu + Math.sqrt(mu) * normal()));
  });
  const s4 = c2.reduce((s, c) => s + c * c, 0);
  const I0 = counts.reduce((s, n, i) => s + n * c2[i], 0) / s4;
  const se = Math.sqrt(c2.reduce((s, c) => s + I0 * c * c * c, 0)) / s4;
  return { counts, I0, ratio: I0 / N0, relErr: Math.abs(I0 / N0 - 1), relSe: se / N0 };
}

const MALUS_WAY = [
  { text: 'Fit I₀ cos²θ to the counts at all angles by least squares', score: 1, why: 'Every angle carries information about I₀.' },
  { text: 'Read the count at 0° alone', score: 0.4, why: 'One count has the largest single noise and wastes the other angles.' },
];

function CountArt({ n }: { n: number[] }) {
  const top = Math.max(...n, 1);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="Photon counts against polariser angle">
      <line x1="10" y1="70" x2="290" y2="70" stroke={INK} strokeWidth="0.6" />
      {n.map((v, i) => (
        <circle key={i} cx={10 + (280 * i) / (n.length - 1)} cy={70 - (60 * v) / top} r="2.4" fill={WINE} />
      ))}
      <polyline fill="none" stroke={SAGE} strokeDasharray="3 2" points={Array.from({ length: 61 }, (_, i) => `${10 + (280 * i) / 60},${70 - 60 * Math.cos((i * 3 * Math.PI) / 180) ** 2}`).join(' ')} />
    </svg>
  );
}

export const MalusPhotons = makePractical({
  id: 'malus-photons',
  recordTitle: 'Malus’s law from photon counts',
  conditionLabel: 'photons at 0°, N₀',
  conditions: [100, 1000, 10000, 100000].map((n) => ({ value: n, label: `N₀ = ${n}` })),
  summaryKey: 'relErr',
  predict: {
    question: 'Counts through a polariser are taken every 15° from 0° to 180°, with N₀ photons expected at 0°. As N₀ grows from 100 to 100 000, how does the error of the fitted I₀ behave?',
    options: ['It stays the same', 'It falls roughly as 1/√N₀', 'It falls as 1/N₀'],
    answer: 1,
    explain: 'Photon counts have Poisson noise √N, so the relative error falls as 1/√N₀.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws seeded photon counts with mean N₀ cos²θ at 13 polariser angles, fits I₀ cos²θ by least squares, and compares the fitted I₀ with N₀.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate I₀ from the counts?', why: 'Use all the data.', options: MALUS_WAY }),
    (ctx) => {
      const g = malusFit(ctx.cond);
      return {
        id: 'ratio',
        kind: 'tune',
        title: 'Read the fitted I₀',
        instruction: `The fit gives I₀ = ${g.I0.toFixed(2)}. Set the dial to I₀/N₀ = ${g.ratio.toFixed(4)}.`,
        why: 'A perfect measurement would give exactly 1.',
        min: 0.5,
        max: 1.5,
        step: 0.0001,
        start: 1.2,
        unit: '',
        control: 'I₀/N₀',
        truth: g.ratio,
        tolerance: 0.0005,
        art: () => <CountArt n={g.counts} />,
      };
    },
    (ctx) => {
      const g = malusFit(ctx.cond);
      return {
        id: 'se',
        kind: 'read',
        title: 'Read the standard error',
        instruction: `The fit’s relative standard error is ${g.relSe.toFixed(5)}. Enter |I₀/N₀ − 1| divided by it (two decimals).`,
        why: 'For honest error bars this is usually below 2 and almost always below 3.',
        art: <div className="pk-formula">{g.relErr.toFixed(5)} / {g.relSe.toFixed(5)} = ?</div>,
        truth: g.relErr / g.relSe,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = malusFit(ctx.cond);
    return {
      row: { relErr: g.relErr, relSe: g.relSe, ratio: g.ratio, yours: num(ctx, 'ratio', g.ratio) },
      headline: (
        <p style={{ margin: 0 }}>
          With N₀ = {ctx.cond} the fit gives I₀/N₀ = <strong>{g.ratio.toFixed(4)}</strong> ± {g.relSe.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'ratio', label: 'I₀/N₀', digits: 4 },
    { key: 'relErr', label: '|I₀/N₀ − 1|', digits: 5 },
    { key: 'relSe', label: 'standard error', digits: 5 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'relErr', {
      xDomain: [1.8, 5.2],
      yDomain: [0, 0.1],
      x: (c) => Math.log10(c),
      xLabel: 'log₁₀ N₀ (dashed: standard error)',
      yLabel: 'relative error of I₀',
      curve: Array.from({ length: 35 }, (_, i) => {
        const L = 1.8 + i * 0.1;
        const c2 = MALUS_ANGLES.map((t) => Math.cos((t * Math.PI) / 180) ** 2);
        const s4 = c2.reduce((a, c) => a + c * c, 0);
        const s6 = c2.reduce((a, c) => a + c ** 3, 0);
        return [L, Math.sqrt(s6) / (s4 * Math.sqrt(10 ** L))] as [number, number];
      }),
    }),
});

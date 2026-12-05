/**
 * Quantum Field Theory practicals. Each one runs the real computation in
 * the browser: a Klein–Gordon field on a one-dimensional lattice, stepped
 * in time, whose wave packet’s energy centroid is timed; the zero-point
 * energy of a one-dimensional cavity summed mode by mode with a cutoff,
 * whose divergent part is subtracted to leave the Casimir energy; and a
 * zero-dimensional φ⁴ “field theory”, integrated exactly and compared with
 * its Feynman-diagram series. Natural units throughout (ħ = c = 1).
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. A Klein–Gordon wave packet on a lattice                           */
/* ================================================================== */

export const KG = { sites: 480, k: 0.5, sigma: 12, start: 120, dt: 0.2, steps: 750 };

/** Group velocity of the leapfrog lattice Klein–Gordon equation (spacing 1, step dt). */
export function latticeGroupVelocity(m: number, k = KG.k, dt = KG.dt) {
  const Om = Math.sqrt(m * m + 4 * Math.sin(k / 2) ** 2);
  const w = (2 / dt) * Math.asin((dt * Om) / 2);
  return { w, v: (dt * Math.sin(k)) / Math.sin(w * dt) };
}

/** Energy centroid of the lattice field at the middle time of (prev, cur, next). */
function centroid(prev: Float64Array, cur: Float64Array, next: Float64Array, m: number, dt: number) {
  const N = cur.length;
  let num_ = 0;
  let den = 0;
  for (let j = 0; j < N; j++) {
    const v = (next[j] - prev[j]) / (2 * dt);
    const g = j + 1 < N ? cur[j + 1] - cur[j] : -cur[j];
    const e = 0.5 * v * v + 0.5 * g * g + 0.5 * m * m * cur[j] * cur[j];
    num_ += e * j;
    den += e;
  }
  return num_ / den;
}

/**
 * A Gaussian packet with carrier k on a lattice of 480 sites, stepped by
 * φ_next = 2φ − φ_prev + dt²(Δφ − m²φ). Returns the measured centroid speed,
 * the lattice group velocity and the continuum k/√(k² + m²).
 */
export function kgPacket(m: number) {
  const { sites: N, k, sigma, start, dt, steps } = KG;
  const { w, v: vLat } = latticeGroupVelocity(m);
  const env = (x: number) => Math.exp(-((x - start) ** 2) / (2 * sigma * sigma));
  let prev = new Float64Array(N);
  let cur = new Float64Array(N);
  for (let j = 0; j < N; j++) {
    cur[j] = env(j) * Math.cos(k * j);
    prev[j] = env(j + vLat * dt) * Math.cos(k * j + w * dt);
  }
  const marks: [number, number][] = [];
  const snaps: number[][] = [];
  for (let s = 0; s <= steps; s++) {
    const next = new Float64Array(N);
    for (let j = 0; j < N; j++) {
      const lap = (j + 1 < N ? cur[j + 1] : 0) - 2 * cur[j] + (j > 0 ? cur[j - 1] : 0);
      next[j] = 2 * cur[j] - prev[j] + dt * dt * (lap - m * m * cur[j]);
    }
    if (s === 1 || s === steps) marks.push([s * dt, centroid(prev, cur, next, m, dt)]);
    if (s === 0 || s === steps) snaps.push(Array.from(cur, (x) => x));
    prev = cur;
    cur = next;
  }
  const speed = (marks[1][1] - marks[0][1]) / (marks[1][0] - marks[0][0]);
  return { speed, vLat, vCont: k / Math.sqrt(k * k + m * m), ratio: speed / vLat, x0: marks[0][1], x1: marks[1][1], snaps };
}

const KG_WAY = [
  { text: 'Step the lattice field in time and follow the centre of its energy density', score: 1, why: 'Energy travels at the group velocity, so the energy centroid measures it directly.' },
  { text: 'Follow one crest of the carrier wave', score: 0, why: 'Crests move at the phase velocity ω/k, which exceeds 1 for a massive field.' },
];

function PacketArt({ snaps }: { snaps: number[][] }) {
  const N = snaps[0].length;
  const line = (f: number[], y0: number) => f.map((v, j) => `${10 + (j / (N - 1)) * 280},${y0 - v * 22}`).join(' ');
  return (
    <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 420 }} aria-label="The wave packet at the start and at the end of the run">
      <line x1="10" y1="35" x2="290" y2="35" stroke={INK} strokeWidth="0.4" />
      <line x1="10" y1="90" x2="290" y2="90" stroke={INK} strokeWidth="0.4" />
      <polyline fill="none" stroke={SAGE} strokeWidth="0.8" points={line(snaps[0], 35)} />
      <polyline fill="none" stroke={WINE} strokeWidth="0.8" points={line(snaps[1], 90)} />
      <text x="12" y="10" fontSize="8" fill={INK}>start</text>
      <text x="12" y="66" fontSize="8" fill={INK}>after t = {KG.steps * KG.dt}</text>
    </svg>
  );
}

const kgCache = new Map<number, ReturnType<typeof kgPacket>>();
const kgRun = (m: number) => {
  if (!kgCache.has(m)) kgCache.set(m, kgPacket(m));
  return kgCache.get(m) as ReturnType<typeof kgPacket>;
};

export const KgPacket = makePractical({
  id: 'kg-packet',
  recordTitle: 'A Klein–Gordon wave packet on a lattice',
  conditionLabel: 'field mass m',
  conditions: [0, 0.25, 0.5, 1].map((m) => ({ value: m, label: `m = ${m}` })),
  summaryKey: 'speed',
  predict: {
    question: 'A wave packet with fixed wavenumber travels along a Klein–Gordon field. As the field’s mass grows, what happens to the packet’s speed?',
    options: ['It grows above 1', 'It falls', 'It stays at 1'],
    answer: 1,
    explain: 'The group velocity k/√(k² + m²) falls as m grows.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser puts a real Klein–Gordon field on a line of {KG.sites} lattice sites (spacing 1), starts a Gaussian wave packet with wavenumber {KG.k}, and steps the field equation forward {KG.steps} times with a step of {KG.dt}. It then times the centre of the packet’s energy.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how fast the packet moves?', why: 'Phase and group velocity differ for a massive field.', options: KG_WAY }),
    (ctx) => {
      const g = kgRun(ctx.cond);
      return {
        id: 'speed',
        kind: 'tune',
        title: 'Read the packet speed',
        instruction: `The energy centroid moved from site ${g.x0.toFixed(2)} to ${g.x1.toFixed(2)}, a speed of ${g.speed.toFixed(5)}. Set the dial to it.`,
        why: `The continuum formula k/√(k² + m²) gives ${g.vCont.toFixed(5)}; the lattice is slightly slower.`,
        min: 0,
        max: 1.2,
        step: 0.00001,
        start: 1.1,
        unit: 'c',
        control: 'v',
        truth: g.speed,
        tolerance: 0.0005,
        art: () => <PacketArt snaps={g.snaps} />,
      };
    },
    (ctx) => {
      const g = kgRun(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with the lattice group velocity',
        instruction: `On this lattice, with this time step, dω/dk = ${g.vLat.toFixed(5)}. Enter the measured speed divided by it (four decimals).`,
        why: 'A lattice changes the dispersion to (2/dt)² sin²(ω dt/2) = m² + 4 sin²(k/2); its group velocity is what the packet should follow.',
        art: <div className="pk-formula">{g.speed.toFixed(5)} / {g.vLat.toFixed(5)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = kgRun(ctx.cond);
    return {
      row: { speed: g.speed, vLat: g.vLat, vCont: g.vCont, yours: num(ctx, 'speed', g.speed) },
      headline: (
        <p style={{ margin: 0 }}>
          With m = {ctx.cond} the packet moves at <strong>{g.speed.toFixed(4)}</strong>; the lattice group velocity is {g.vLat.toFixed(4)} and the continuum one {g.vCont.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'speed', label: 'measured speed', digits: 5 },
    { key: 'vLat', label: 'lattice dω/dk', digits: 5 },
    { key: 'vCont', label: 'k/√(k² + m²)', digits: 5 },
    { key: 'yours', label: 'your reading', digits: 5 },
  ],
  chart: (runs) =>
    condChart(runs, 'speed', {
      xDomain: [0, 1.1],
      yDomain: [0, 1.05],
      xLabel: 'field mass m (dashed: continuum k/√(k² + m²))',
      yLabel: 'packet speed',
      curve: Array.from({ length: 23 }, (_, i) => {
        const m = i * 0.05;
        return [m, KG.k / Math.sqrt(KG.k * KG.k + m * m)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. The Casimir energy from a regulated mode sum                      */
/* ================================================================== */

/**
 * Zero-point energy of a massless scalar between walls a = 1 apart, with
 * modes ω_n = nπ and a cutoff factor e^(−ω/Λ), summed term by term.
 */
export function casimirSum(L: number, a = 1) {
  let E = 0;
  let n = 1;
  for (;;) {
    const w = (n * Math.PI) / a;
    const t = 0.5 * w * Math.exp(-w / L);
    E += t;
    if (t < 1e-18 * E && w > L) break;
    n++;
  }
  const bulk = (a * L * L) / (2 * Math.PI);
  const finite = E - bulk;
  return { E, bulk, finite, modes: n, ratio: finite / (-Math.PI / (24 * a)) };
}

const CAS_WAY = [
  { text: 'Sum ½ω over the modes with a smooth cutoff, then subtract the part that grows with the cavity like a bulk energy density', score: 1, why: 'Only the part that does not scale with the size of the cavity can push on its walls.' },
  { text: 'Sum ½ω over all modes with no cutoff', score: 0, why: 'The sum diverges; it has no finite value to read.' },
];

function ModesArt({ L }: { L: number }) {
  const bars = Array.from({ length: 40 }, (_, i) => {
    const w = (i + 1) * Math.PI;
    const h = 0.5 * w * Math.exp(-w / L);
    return h;
  });
  const top = Math.max(...bars);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="The regulated zero-point energy of each mode">
      <line x1="10" y1="95" x2="290" y2="95" stroke={INK} strokeWidth="0.6" />
      {bars.map((h, i) => (
        <rect key={i} x={12 + i * 7} y={95 - (h / top) * 80} width="5" height={(h / top) * 80} fill={i % 2 ? WINE : SAGE} />
      ))}
      <text x="12" y="107" fontSize="8" fill={INK}>mode n → (½ω e^(−ω/Λ), Λ = {L})</text>
    </svg>
  );
}

const casCache = new Map<number, ReturnType<typeof casimirSum>>();
const cas = (L: number) => {
  if (!casCache.has(L)) casCache.set(L, casimirSum(L));
  return casCache.get(L) as ReturnType<typeof casimirSum>;
};

export const CasimirModes = makePractical({
  id: 'casimir-modes',
  recordTitle: 'The Casimir energy from a sum over modes',
  conditionLabel: 'cutoff Λ',
  conditions: [5, 10, 20, 40].map((L) => ({ value: L, label: `Λ = ${L}` })),
  summaryKey: 'finite',
  predict: {
    question: 'The zero-point energy of a cavity is summed with a cutoff Λ, and the part that grows with the cavity size is subtracted. As Λ is raised, what happens to what is left?',
    options: ['It grows like Λ²', 'It settles to a fixed value', 'It falls to zero'],
    answer: 1,
    explain: 'The remainder tends to −π/24a, independent of the cutoff.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser adds up ½ω for every mode ω_n = nπ of a massless field between two walls one unit apart, each damped by e^(−ω/Λ), until the terms are negligible. It then subtracts aΛ²/2π, the energy the same length of empty space would hold.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you get a finite answer from the zero-point energy?', why: 'This is renormalisation in its simplest form.', options: CAS_WAY }),
    (ctx) => {
      const g = cas(ctx.cond);
      return {
        id: 'finite',
        kind: 'tune',
        title: 'Read the Casimir energy',
        instruction: `Over ${g.modes.toLocaleString('en')} modes the sum is ${g.E.toFixed(6)}; the bulk part is ${g.bulk.toFixed(6)}. Set the dial to the difference.`,
        why: 'The bulk part grows as Λ²; the difference is what pushes on the walls.',
        min: -0.3,
        max: 0.1,
        step: 0.00001,
        start: 0,
        unit: '',
        control: 'E_C',
        truth: g.finite,
        tolerance: 0.0002,
        art: () => <ModesArt L={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = cas(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with −π/24a',
        instruction: `The cutoff-free Casimir energy is −π/24 = ${(-Math.PI / 24).toFixed(6)}. Enter your difference divided by it (four decimals).`,
        why: 'The next term of the expansion is (π/2a)(π/aΛ)²/240, which vanishes as Λ grows.',
        art: <div className="pk-formula">{g.finite.toFixed(6)} / {(-Math.PI / 24).toFixed(6)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = cas(ctx.cond);
    return {
      row: { finite: g.finite, E: g.E, ratio: g.ratio, yours: num(ctx, 'finite', g.finite) },
      headline: (
        <p style={{ margin: 0 }}>
          With Λ = {ctx.cond} the regulated sum is {g.E.toFixed(3)}, but the finite remainder is <strong>{g.finite.toFixed(5)}</strong>, against −π/24 = −0.13090.
        </p>
      ),
    };
  },
  columns: [
    { key: 'finite', label: 'finite remainder', digits: 6 },
    { key: 'E', label: 'regulated sum', digits: 3 },
    { key: 'ratio', label: 'remainder / (−π/24)', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'finite', {
      xDomain: [0, 45],
      yDomain: [-0.15, -0.12],
      xLabel: 'cutoff Λ (dashed: −π/24)',
      yLabel: 'finite Casimir energy',
      curve: [
        [0, -Math.PI / 24],
        [45, -Math.PI / 24],
      ],
    }),
});

/* ================================================================== */
/* 3. Zero-dimensional φ⁴: exact answer against the diagram series      */
/* ================================================================== */

export const Z0 = { half: 12, intervals: 4800, orders: 16 };

const dfact = (n: number) => {
  let p = 1;
  for (let k = n - 1; k > 1; k -= 2) p *= k;
  return p;
};
const fact = (n: number) => {
  let p = 1;
  for (let k = 2; k <= n; k++) p *= k;
  return p;
};

/** Coefficients c_n of ⟨x²⟩ = Σ c_n λⁿ for the action x²/2 + λx⁴/24 (Gaussian moments and series division). */
export function z0Coefficients(K = Z0.orders + 1) {
  const Zs = Array.from({ length: K }, (_, n) => ((-1 / 24) ** n / fact(n)) * dfact(4 * n));
  const Ns = Array.from({ length: K }, (_, n) => ((-1 / 24) ** n / fact(n)) * dfact(4 * n + 2));
  const c: number[] = [];
  for (let n = 0; n < K; n++) {
    let s = Ns[n];
    for (let k = 0; k < n; k++) s -= c[k] * Zs[n - k];
    c.push(s / Zs[0]);
  }
  return c;
}

/** ⟨x²⟩ by Simpson’s rule on [−12, 12], its partial sums and the best truncation order. */
export function z0Run(lam: number) {
  const { half, intervals: M } = Z0;
  const h = (2 * half) / M;
  let Z = 0;
  let X = 0;
  for (let i = 0; i <= M; i++) {
    const x = -half + i * h;
    const w = i === 0 || i === M ? 1 : i % 2 ? 4 : 2;
    const f = Math.exp(-(x * x) / 2 - (lam * x ** 4) / 24);
    Z += w * f;
    X += w * x * x * f;
  }
  const exact = X / Z;
  const c = z0Coefficients();
  const partial: number[] = [];
  let s = 0;
  for (let n = 0; n < c.length; n++) {
    s += c[n] * lam ** n;
    partial.push(s);
  }
  let best = 0;
  for (let n = 1; n < partial.length; n++) if (Math.abs(partial[n] - exact) < Math.abs(partial[best] - exact)) best = n;
  return { exact, first: partial[1], best, bestValue: partial[best], bestErr: Math.abs(partial[best] - exact), partial };
}

const Z0_WAY = [
  { text: 'Integrate the weight e^(−x²/2 − λx⁴/24) numerically for the exact answer, and compare it with the diagram series order by order', score: 1, why: 'In zero dimensions the “path integral” is an ordinary integral, so the exact answer is available.' },
  { text: 'Add more and more diagrams until the series converges', score: 0, why: 'The series diverges for every λ > 0: the number of diagrams grows factorially.' },
];

function SeriesArt({ partial, exact }: { partial: number[]; exact: number }) {
  const ys = partial.map((p) => Math.max(-1, Math.min(3, p)));
  const sy = (y: number) => 100 - ((y + 1) / 4) * 90;
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Partial sums of the diagram series against the exact value">
      <line x1="10" y1={sy(exact)} x2="290" y2={sy(exact)} stroke={SAGE} strokeWidth="1" strokeDasharray="4 3" />
      <polyline fill="none" stroke={WINE} strokeWidth="1" points={ys.map((y, n) => `${14 + n * 16},${sy(y)}`).join(' ')} />
      {ys.map((y, n) => <circle key={n} cx={14 + n * 16} cy={sy(y)} r="1.8" fill={WINE} />)}
      <text x="12" y="108" fontSize="8" fill={INK}>order n → (dashed: exact ⟨x²⟩; clipped to −1…3)</text>
    </svg>
  );
}

const z0Cache = new Map<number, ReturnType<typeof z0Run>>();
const z0 = (l: number) => {
  if (!z0Cache.has(l)) z0Cache.set(l, z0Run(l));
  return z0Cache.get(l) as ReturnType<typeof z0Run>;
};

export const ZeroDimPhi4 = makePractical({
  id: 'zero-dim-phi4',
  recordTitle: 'Feynman diagrams against an exact answer',
  conditionLabel: 'coupling λ',
  conditions: [0.1, 0.2, 0.3, 0.5].map((l) => ({ value: l, label: `λ = ${l}` })),
  summaryKey: 'exact',
  predict: {
    question: 'The diagram series for ⟨x²⟩ in zero-dimensional φ⁴ theory is summed order by order. As the coupling λ grows, what happens to the order at which the partial sums come closest to the exact answer?',
    options: ['It grows', 'It falls', 'It stays the same'],
    answer: 1,
    explain: 'The terms start growing sooner when λ is larger, so the series must be cut off earlier.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      In zero dimensions a “field” is a single number x, and the path integral is the ordinary integral ∫dx e^(−x²/2 − λx⁴/24). Your browser computes ⟨x²⟩ exactly by Simpson’s rule ({Z0.intervals} intervals on [−{Z0.half}, {Z0.half}]) and builds the perturbation series to order {Z0.orders} from Gaussian moments, which is exactly what Feynman diagrams count.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you test the diagram series?', why: 'Here the exact answer is computable, unlike in four dimensions.', options: Z0_WAY }),
    (ctx) => {
      const g = z0(ctx.cond);
      return {
        id: 'exact',
        kind: 'tune',
        title: 'Read the exact ⟨x²⟩',
        instruction: `The integral gives ⟨x²⟩ = ${g.exact.toFixed(6)}; the first-order (one tadpole diagram) result 1 − λ/2 is ${g.first.toFixed(6)}. Set the dial to the exact value.`,
        why: 'The quartic term squeezes the distribution, lowering ⟨x²⟩ below its free value 1.',
        min: 0.5,
        max: 1.1,
        step: 0.00001,
        start: 1.05,
        unit: '',
        control: '⟨x²⟩',
        truth: g.exact,
        tolerance: 0.0002,
        art: () => <SeriesArt partial={g.partial} exact={g.exact} />,
      };
    },
    (ctx) => {
      const g = z0(ctx.cond);
      return {
        id: 'best',
        kind: 'read',
        title: 'Find the best order',
        instruction: `The partial sums for orders 0 to 4 are ${g.partial.slice(0, 5).map((p) => p.toFixed(4)).join(', ')}. At which order (0 to ${Z0.orders}) does the series come closest to the exact value?`,
        why: `The best order gives ${g.bestValue.toFixed(6)}, off by ${g.bestErr.toExponential(2)}; beyond it the terms grow.`,
        art: <div className="pk-formula">best order = ?</div>,
        truth: g.best,
        tolerance: 0,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = z0(ctx.cond);
    return {
      row: { exact: g.exact, first: g.first, best: g.best, yours: num(ctx, 'exact', g.exact) },
      headline: (
        <p style={{ margin: 0 }}>
          With λ = {ctx.cond}, ⟨x²⟩ = <strong>{g.exact.toFixed(5)}</strong>; the series does best at order {g.best}, then diverges.
        </p>
      ),
    };
  },
  columns: [
    { key: 'exact', label: 'exact ⟨x²⟩', digits: 6 },
    { key: 'first', label: '1 − λ/2', digits: 6 },
    { key: 'best', label: 'best order', digits: 0 },
    { key: 'yours', label: 'your reading', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'exact', {
      xDomain: [0, 0.6],
      yDomain: [0.6, 1.05],
      xLabel: 'coupling λ (dashed: first order 1 − λ/2)',
      yLabel: 'exact ⟨x²⟩',
      curve: [
        [0, 1],
        [0.6, 0.7],
      ],
    }),
});

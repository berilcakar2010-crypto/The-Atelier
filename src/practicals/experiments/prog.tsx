/**
 * Programming Fundamentals practicals. Unlike the physical experiments, these
 * measure real computations: the browser runs the same IEEE 754 double
 * arithmetic as Python, counts real comparisons in two search algorithms, and
 * integrates the logistic equation with Euler’s method. Nothing is simulated
 * except the choice of measurement method.
 */
import { rng, condChart, INK, WINE, CAMEL } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { logisticEuler, logisticExact } from '../../bench/specs/prog2';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. How rounding error grows when 0.1 is added N times                */
/* ================================================================== */

/** total = 0.0; for _ in range(n): total += 0.1 — the same doubles as Python. */
export function loopSum(n: number): number {
  let s = 0;
  for (let i = 0; i < n; i++) s += 0.1;
  return s;
}
/** |loop sum − n/10|. */
export const driftErr = (n: number) => Math.abs(loopSum(n) - n / 10);

const SHOW = [
  { text: 'Print the full repr of the sum (17 significant digits)', score: 1, why: 'repr shows every digit the float carries, so the error is visible.' },
  { text: 'Print it with f"{total:.6f}"', score: 0.3, why: 'Six decimals round the error away for small N: the output looks exact although it is not.' },
];

function Readout({ n, sum, hide, cursor }: { n: number; sum: number; hide: boolean; cursor: number }) {
  const shown = hide ? sum.toFixed(6) : sum.toPrecision(17);
  const X = (e: number) => 20 + ((e + 17) / 13) * 240;
  return (
    <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 380 }} aria-label="Printed sum and an error scale">
      <rect x="5" y="5" width="270" height="52" rx="6" fill="#1f2a33" />
      <text x="14" y="25" fontSize="9" fill="#cfe3f2" fontFamily="monospace">{`>>> total   # ${n.toLocaleString('en-GB')} additions`}</text>
      <text x="14" y="44" fontSize="11" fill="#cfe3f2" fontFamily="monospace">{shown}</text>
      <line x1={X(-17)} y1="88" x2={X(-4)} y2="88" stroke={INK} strokeWidth="1" />
      {[-16, -14, -12, -10, -8, -6, -4].map((e) => (
        <g key={e}>
          <line x1={X(e)} y1="84" x2={X(e)} y2="92" stroke={INK} strokeWidth="0.8" />
          <text x={X(e)} y="104" fontSize="7.5" textAnchor="middle" fill={INK}>1e{e}</text>
        </g>
      ))}
      <line x1={X(cursor)} y1="72" x2={X(cursor)} y2="96" stroke={CAMEL} strokeWidth="2" />
      <text x="140" y="117" fontSize="7.5" textAnchor="middle" fill={INK}>set the cursor to the size of the error |total − N/10|</text>
    </svg>
  );
}

export const FloatDrift = makePractical({
  id: 'float-drift',
  recordTitle: 'Rounding error against the number of additions',
  conditionLabel: 'Additions N',
  conditions: [10, 100, 1000, 10000, 100000, 1000000].map((n) => ({ value: n, label: n.toLocaleString('en-GB') })),
  summaryKey: 'logErr',
  predict: {
    question: 'You add 0.1 to a float one million times. How far from 100000 will the total be?',
    options: ['Exactly 100000', 'Off by about a millionth', 'Off by about 0.1'],
    answer: 1,
    explain: 'Each addition rounds to the nearest double. The errors are tiny but they pile up: after 10⁶ additions the total is about 1.3 × 10⁻⁶ too large.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Run <code>total += 0.1</code> N times, exactly as Python would (your browser uses the same IEEE 754 doubles), and measure how far the total is from N/10. Plot the error against N to see how rounding error accumulates.
    </p>
  ),
  steps: [
    () => ({ id: 'show', kind: 'choice', title: 'Choose how to display the total', instruction: 'How will you print the result so the error can be read?', why: 'Formatting can hide exactly what you are trying to measure.', options: SHOW }),
    (ctx) => {
      const sum = loopSum(ctx.cond);
      const truth = Math.log10(Math.max(driftErr(ctx.cond), 1e-17));
      const hide = num(ctx, 'show', 0) === 1;
      return {
        id: 'logErr',
        kind: 'tune',
        title: 'Read the error',
        instruction: `The exact answer is ${(ctx.cond / 10).toLocaleString('en-GB')}. Compare it with the printed total and set the cursor to the size of the difference (a power of ten).`,
        why: 'Orders of magnitude are what matter here; the error spans eleven of them.',
        min: -17,
        max: -4,
        step: 0.05,
        start: -10,
        unit: 'log₁₀',
        control: 'Error exponent',
        truth,
        tolerance: 0.3,
        art: (v) => <Readout n={ctx.cond} sum={sum} hide={hide} cursor={v} />,
      };
    },
    (ctx) => {
      const le = num(ctx, 'logErr', Math.log10(driftErr(ctx.cond)));
      return {
        id: 'rel',
        kind: 'read',
        title: 'Relative error',
        instruction: `Relative error = error / (N/10) with error 10^${le.toFixed(2)} and N/10 = ${ctx.cond / 10}. Give log₁₀ of it.`,
        why: 'The relative error shows how many trustworthy digits remain.',
        art: <div className="pk-formula">{le.toFixed(2)} − log₁₀({ctx.cond / 10}) = ?</div>,
        truth: le - Math.log10(ctx.cond / 10),
        tolerance: 0.05,
        unit: 'log₁₀',
      };
    },
  ],
  outcome: (ctx) => {
    const logErr = num(ctx, 'logErr', Math.log10(driftErr(ctx.cond)));
    const rel = num(ctx, 'rel', logErr - Math.log10(ctx.cond / 10));
    return {
      row: { logErr, rel },
      headline: (
        <p style={{ margin: 0 }}>
          After {ctx.cond.toLocaleString('en-GB')} additions the total was <strong>{loopSum(ctx.cond).toPrecision(17)}</strong>: an error of {driftErr(ctx.cond).toExponential(2)} (you read 10^{logErr.toFixed(2)}). The fix in practice is <code>math.fsum</code>, or integers (count tenths, not 0.1s).
        </p>
      ),
    };
  },
  columns: [
    { key: 'logErr', label: 'log₁₀ error', digits: 2 },
    { key: 'rel', label: 'log₁₀ relative error', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'logErr', {
      xDomain: [0.8, 6.2],
      yDomain: [-17, -4],
      xLabel: 'log₁₀ N',
      yLabel: 'log₁₀ |error|',
      x: (n) => Math.log10(n),
      curve: [10, 100, 1000, 10000, 100000, 1000000].map((n) => [Math.log10(n), Math.log10(driftErr(n))] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Linear against binary search: counting comparisons               */
/* ================================================================== */

/** Comparisons made by a linear scan of range(n) to find t (t + 1, or n if absent). */
export const linearCount = (n: number, t: number) => (t >= 0 && t < n ? t + 1 : n);
/** Loop passes of a standard binary search of range(n) for t. */
export function binaryCount(n: number, t: number): number {
  let lo = 0;
  let hi = n - 1;
  let c = 0;
  while (lo <= hi) {
    c++;
    const mid = (lo + hi) >> 1;
    if (mid === t) return c;
    if (mid < t) lo = mid + 1;
    else hi = mid - 1;
  }
  return c;
}
/** Targets for one run: 100 seeded random values, the first element, or a missing value. */
function targets(n: number, mode: number, seed: number): number[] {
  if (mode === 1) return [0];
  if (mode === 2) return [n];
  const g = rng(seed);
  return Array.from({ length: 100 }, () => Math.floor(g() * n));
}
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
export const searchCounts = (n: number, mode: number, seed: number) => {
  const ts = targets(n, mode, seed);
  return { linear: avg(ts.map((t) => linearCount(n, t))), binary: avg(ts.map((t) => binaryCount(n, t))) };
};

const TARGETS = [
  { text: 'Average over 100 random targets from the list', score: 1, why: 'A fair, typical case: linear search needs about n/2 comparisons, binary about log₂ n − 1.' },
  { text: 'Always search for the first element', score: 0.3, why: 'Linear search finds it in one step, which makes it look unbeatable: a best case, not a typical one.' },
  { text: 'Search for a value that is not in the list', score: 0.7, why: 'A fair worst case: linear search must check all n items. It answers a different question from the average case.' },
];

function Counters({ n, linear, binary, cursor }: { n: number; linear: number; binary: number; cursor: number }) {
  const X = (e: number) => 20 + (e / 7) * 240;
  return (
    <svg viewBox="0 0 280 130" width="100%" style={{ maxWidth: 380 }} aria-label="Comparison counters for two searches">
      <rect x="5" y="5" width="270" height="56" rx="6" fill="#1f2a33" />
      <text x="14" y="24" fontSize="9" fill="#cfe3f2" fontFamily="monospace">{`n = ${n.toLocaleString('en-GB')}`}</text>
      <text x="14" y="40" fontSize="9" fill="#cfe3f2" fontFamily="monospace">{`linear: ${linear.toLocaleString('en-GB', { maximumFractionDigits: 1 })} comparisons (mean)`}</text>
      <text x="14" y="54" fontSize="9" fill="#cfe3f2" fontFamily="monospace">{`binary: ${binary.toFixed(2)} comparisons (mean)`}</text>
      <rect x={X(0)} y="76" width={Math.max(1, X(Math.log10(Math.max(1, linear))) - X(0))} height="10" fill={WINE} opacity="0.8" />
      <rect x={X(0)} y="90" width={Math.max(1, X(Math.log10(Math.max(1, binary))) - X(0))} height="10" fill={CAMEL} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((e) => (
        <text key={e} x={X(e)} y="114" fontSize="7.5" textAnchor="middle" fill={INK}>1e{e}</text>
      ))}
      <line x1={X(cursor)} y1="70" x2={X(cursor)} y2="104" stroke={INK} strokeWidth="1.6" strokeDasharray="3 2" />
      <text x="140" y="126" fontSize="7.5" textAnchor="middle" fill={INK}>log scale; set the dashed cursor to the end of the linear bar</text>
    </svg>
  );
}

export const SearchRace = makePractical({
  id: 'search-race',
  recordTitle: 'Comparisons against list size',
  conditionLabel: 'List size n',
  conditions: [1000, 10000, 100000, 1000000].map((n) => ({ value: n, label: n.toLocaleString('en-GB') })),
  summaryKey: 'ratio',
  predict: {
    question: 'The list grows 1000-fold, from a thousand to a million items. How much more work does binary search do?',
    options: ['About 1000 times more', 'About twice as much', 'The same'],
    answer: 1,
    explain: 'Binary search needs about log₂ n comparisons: about 9 for a thousand and 19 for a million, roughly double.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Search a sorted list <code>range(n)</code> with a linear scan and with binary search, and count the comparisons each makes. The counts are real: your browser runs both algorithms. Comparisons, unlike seconds, are the same on every computer.
    </p>
  ),
  steps: [
    () => ({ id: 'targets', kind: 'choice', title: 'Choose the targets', instruction: 'Which values will you search for?', why: 'An algorithm’s cost depends on the input: best, average and worst cases differ.', options: TARGETS }),
    (ctx) => {
      const mode = num(ctx, 'targets', 0);
      const { linear, binary } = searchCounts(ctx.cond, mode, ctx.seed);
      return {
        id: 'logLinear',
        kind: 'tune',
        title: 'Read the linear count',
        instruction: 'Set the cursor to the end of the linear-search bar (log scale).',
        why: 'On a log scale, a factor of 10 is one step.',
        min: 0,
        max: 7,
        step: 0.02,
        start: 3,
        unit: 'log₁₀',
        control: 'Cursor',
        truth: Math.log10(Math.max(1, linear)),
        tolerance: 0.1,
        art: (v) => <Counters n={ctx.cond} linear={linear} binary={binary} cursor={v} />,
      };
    },
    (ctx) => {
      const mode = num(ctx, 'targets', 0);
      const { linear, binary } = searchCounts(ctx.cond, mode, ctx.seed);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Speed-up',
        instruction: `Speed-up = linear / binary = ${linear.toFixed(1)} / ${binary.toFixed(2)}. Give log₁₀ of it.`,
        why: 'The ratio grows like n / log₂ n: the bigger the data, the bigger the advantage.',
        art: <div className="pk-formula">log₁₀({linear.toFixed(1)} / {binary.toFixed(2)}) = ?</div>,
        truth: Math.log10(linear / binary),
        tolerance: 0.03,
        unit: 'log₁₀',
      };
    },
  ],
  outcome: (ctx) => {
    const mode = num(ctx, 'targets', 0);
    const { linear, binary } = searchCounts(ctx.cond, mode, ctx.seed);
    const ratio = num(ctx, 'ratio', Math.log10(linear / binary));
    return {
      row: { linear, binary, ratio },
      headline: (
        <p style={{ margin: 0 }}>
          For n = {ctx.cond.toLocaleString('en-GB')}: linear search averaged <strong>{linear.toFixed(1)}</strong> comparisons and binary search <strong>{binary.toFixed(2)}</strong>, a speed-up of 10^{ratio.toFixed(2)} ≈ {(linear / binary).toFixed(0)}×. log₂ n = {Math.log2(ctx.cond).toFixed(1)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'linear', label: 'linear (mean)', digits: 1 },
    { key: 'binary', label: 'binary (mean)', digits: 2 },
    { key: 'ratio', label: 'log₁₀ speed-up', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'ratio', {
      xDomain: [2.8, 6.2],
      yDomain: [0, 5],
      xLabel: 'log₁₀ n',
      yLabel: 'log₁₀ speed-up',
      x: (n) => Math.log10(n),
      curve: Array.from({ length: 35 }, (_, i) => 3 + (i * 3) / 34).map((e) => [e, Math.log10(10 ** e / 2 / (e * Math.log2(10) - 1))] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Euler’s method converges: error against step size                  */
/* ================================================================== */

/** Max |Euler(dt) − reference| over the run, for a chosen reference. */
export function eulerErrAgainst(dt: number, ref: number): number {
  const run = logisticEuler(dt);
  if (ref === 1) {
    const fine = logisticEuler(0.001);
    return Math.max(...run.map(([t, N]) => Math.abs(N - fine[Math.round(t / 0.001)][1])));
  }
  if (ref === 2) {
    const half = logisticEuler(dt / 2);
    return Math.max(...run.map(([t, N]) => Math.abs(N - half[Math.round(t / (dt / 2))][1])));
  }
  return Math.max(...run.map(([t, N]) => Math.abs(N - logisticExact(t))));
}

const REFS = [
  { text: 'The exact solution K / (1 + (K − N₀)/N₀ · e^(−rt))', score: 1, why: 'The true error, with nothing else mixed in.' },
  { text: 'A very fine run with Δt = 0.001', score: 0.8, why: 'A good stand-in when no exact solution exists; its own error (about 0.2 here) is small but not zero.' },
  { text: 'The run with half the step, Δt/2', score: 0.5, why: 'Measures the difference between two approximations: about half the true error for a first-order method.' },
];

function ErrorTrace({ dt, ref, cursor }: { dt: number; ref: number; cursor: number }) {
  const run = logisticEuler(dt);
  const fine = ref === 1 ? logisticEuler(0.001) : null;
  const half = ref === 2 ? logisticEuler(dt / 2) : null;
  const errs = run.map(([t, N]) => [t, Math.abs(N - (fine ? fine[Math.round(t / 0.001)][1] : half ? half[Math.round(t / (dt / 2))][1] : logisticExact(t)))] as [number, number]);
  const top = 90;
  const X = (t: number) => 20 + (t / 20) * 240;
  const Y = (e: number) => 100 - (Math.min(e, top) / top) * 80;
  return (
    <svg viewBox="0 0 280 125" width="100%" style={{ maxWidth: 380 }} aria-label="Error of Euler's method over time">
      <rect x="5" y="5" width="270" height="105" rx="6" fill="#1f2a33" />
      <path d={errs.map(([t, e], i) => `${i ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(e).toFixed(1)}`).join(' ')} fill="none" stroke="#cfe3f2" strokeWidth="1.3" />
      <line x1="20" y1={Y(cursor)} x2="260" y2={Y(cursor)} stroke={CAMEL} strokeWidth="1.4" strokeDasharray="5 3" />
      {[0, 30, 60, 90].map((e) => (
        <text key={e} x="16" y={Y(e) + 3} fontSize="7" textAnchor="end" fill="#cfe3f2">{e}</text>
      ))}
      <text x="140" y="121" fontSize="7.5" textAnchor="middle" fill={INK}>|error| against time (0 to 20); set the dashed line to the peak</text>
    </svg>
  );
}

export const EulerConvergence = makePractical({
  id: 'euler-convergence',
  recordTitle: 'Maximum error against step size',
  conditionLabel: 'Step Δt',
  conditions: [0.4, 0.2, 0.1, 0.05, 0.025].map((d) => ({ value: d, label: `Δt = ${d}` })),
  summaryKey: 'ratio',
  predict: {
    question: 'You halve the step size of Euler’s method. What happens to the maximum error?',
    options: ['It roughly halves', 'It roughly quarters', 'It stays the same'],
    answer: 0,
    explain: 'Euler’s method is first order: the global error is proportional to Δt.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Simulate logistic growth (N₀ = 10, r = 0.5, K = 1000, to t = 20) with Euler’s method at five step sizes, measure the largest error, and check that error ÷ Δt stays constant, the signature of a first-order method. The simulation is real: your browser runs the same update rule as the Python in topic 8.3.
    </p>
  ),
  steps: [
    () => ({ id: 'ref', kind: 'choice', title: 'Choose the reference', instruction: 'What will you compare the simulation with?', why: 'An error is only as good as the answer it is measured against.', options: REFS }),
    (ctx) => {
      const ref = num(ctx, 'ref', 0);
      const truth = eulerErrAgainst(ctx.cond, ref);
      return {
        id: 'err',
        kind: 'tune',
        title: 'Read the peak error',
        instruction: 'Move the dashed line to the peak of the error curve.',
        why: 'The largest error occurs during the fast-growth phase, near the inflection point.',
        min: 0,
        max: 90,
        step: 0.1,
        start: 45,
        unit: 'individuals',
        control: 'Level',
        truth,
        tolerance: Math.max(0.3, 0.03 * truth),
        art: (v) => <ErrorTrace dt={ctx.cond} ref={ref} cursor={v} />,
      };
    },
    (ctx) => {
      const err = num(ctx, 'err', eulerErrAgainst(ctx.cond, 0));
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Error per unit step',
        instruction: `error / Δt = ${err.toFixed(2)} / ${ctx.cond}.`,
        why: 'For a first-order method this ratio settles to a constant as Δt shrinks.',
        art: <div className="pk-formula">{err.toFixed(2)} / {ctx.cond} = ?</div>,
        truth: err / ctx.cond,
        tolerance: 0.5,
        unit: 'per unit Δt',
      };
    },
  ],
  outcome: (ctx) => {
    const err = num(ctx, 'err', eulerErrAgainst(ctx.cond, 0));
    const ratio = num(ctx, 'ratio', err / ctx.cond);
    return {
      row: { err, ratio },
      headline: (
        <p style={{ margin: 0 }}>
          At Δt = {ctx.cond} the peak error was <strong>{err.toFixed(2)}</strong>, so error / Δt = <strong>{ratio.toFixed(1)}</strong>. Against the exact solution the true value is {(eulerErrAgainst(ctx.cond, 0) / ctx.cond).toFixed(1)}; it approaches a constant near 200 as Δt shrinks.
        </p>
      ),
    };
  },
  columns: [
    { key: 'err', label: 'peak error', digits: 2 },
    { key: 'ratio', label: 'error / Δt', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'ratio', {
      xDomain: [0, 0.42],
      yDomain: [0, 300],
      xLabel: 'step Δt',
      yLabel: 'peak error / Δt',
      curve: Array.from({ length: 40 }, (_, i) => 0.02 + i * 0.01).map((d) => [d, eulerErrAgainst(d, 0) / d] as [number, number]),
    }),
});

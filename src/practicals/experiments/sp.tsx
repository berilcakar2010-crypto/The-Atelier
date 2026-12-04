/**
 * Stochastic Processes practicals. Each one runs a real simulation in the
 * browser with a fixed-seed Park–Miller generator: 4,000 gambler’s-ruin
 * games against the exact ruin formula; an M/M/1 queue simulated event by
 * event for 50,000 time units against ρ/(1 − ρ); and 2,000 random-walk
 * approximations of Brownian paths against the reflection principle.
 * Nothing is faked; only the condition and the learner’s choices change
 * between runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';
import { normCdf } from '../../bench/specs/ms2';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Gambler’s ruin                                                    */
/* ================================================================== */

export const RUIN_P = 0.45;
export const RUIN_N = 10;
export const RUIN_GAMES = 4000;

/** Exact probability of reaching N before 0 from i, with win probability p per round. */
export function edgeRuinExact(i: number, p = RUIN_P, n = RUIN_N): number {
  const k = (1 - p) / p;
  return (1 - k ** i) / (1 - k ** n);
}
/** Exact expected number of rounds from i. */
export function edgeRuinDuration(i: number, p = RUIN_P, n = RUIN_N): number {
  const d = 1 - 2 * p;
  return i / d - (n / d) * edgeRuinExact(i, p, n);
}

/** Simulated share of wins and mean duration over RUIN_GAMES seeded games. */
export function edgeRuinSim(i: number, games = RUIN_GAMES, seed = 500 + i): { win: number; rounds: number } {
  const rnd = parkMiller(seed);
  let wins = 0;
  let total = 0;
  for (let g = 0; g < games; g++) {
    let x = i;
    while (x > 0 && x < RUIN_N) {
      x += rnd() < RUIN_P ? 1 : -1;
      total++;
    }
    if (x === RUIN_N) wins++;
  }
  return { win: wins / games, rounds: total / games };
}

const ruinCache = new Map<number, { win: number; rounds: number }>();
const ruin = (i: number) => {
  if (!ruinCache.has(i)) ruinCache.set(i, edgeRuinSim(i));
  return ruinCache.get(i) as { win: number; rounds: number };
};

const RUIN_WAY = [
  { text: 'Play thousands of games with a fixed-seed generator and count how many reach 10', score: 1, why: 'The share of wins estimates the probability, and the formula checks it.' },
  { text: 'Play one game and record whether it wins', score: 0.2, why: 'One game gives 0 or 1, not a probability.' },
];

function Track({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 300 50" width="100%" style={{ maxWidth: 400 }} aria-label={`A fortune of ${i} between 0 and ${RUIN_N}`}>
      <line x1="20" y1="25" x2="280" y2="25" stroke={INK} strokeWidth="0.8" />
      {Array.from({ length: RUIN_N + 1 }, (_, k) => (
        <circle key={k} cx={20 + 26 * k} cy="25" r={k === i ? 6 : 3} fill={k === i ? WINE : k === 0 || k === RUIN_N ? SAGE : 'none'} stroke={INK} strokeWidth="0.8" />
      ))}
      <text x="20" y="46" fontSize="9" textAnchor="middle" fill={INK} fontFamily="monospace">0</text>
      <text x="280" y="46" fontSize="9" textAnchor="middle" fill={INK} fontFamily="monospace">{RUIN_N}</text>
    </svg>
  );
}

export const UnfavourableGame = makePractical({
  id: 'unfavourable-game',
  recordTitle: 'Gambler’s ruin by simulation',
  conditionLabel: 'starting fortune i',
  conditions: [2, 4, 6, 8].map((i) => ({ value: i, label: `i = ${i}` })),
  summaryKey: 'win',
  predict: {
    question: `A gambler wins each round with probability ${RUIN_P} and stops at 0 or ${RUIN_N}. Starting from 5, the middle, how likely is reaching ${RUIN_N}?`,
    options: ['About 50%, since 5 is half way', 'About 27%: a small edge against you adds up', 'Under 1%'],
    answer: 1,
    explain: 'With q/p = 11/9, the chance from 5 is (1 − (11/9)⁵)/(1 − (11/9)¹⁰) ≈ 0.27.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser plays {RUIN_GAMES.toLocaleString('en')} games from the chosen fortune, each round won with probability {RUIN_P}, until the fortune reaches 0 or {RUIN_N}, and compares the share of wins with the exact formula.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate the chance of reaching 10?', why: 'A probability is a long-run frequency.', options: RUIN_WAY }),
    (ctx) => {
      const s = ruin(ctx.cond);
      return {
        id: 'win',
        kind: 'tune',
        title: 'Read the share of wins',
        instruction: `${Math.round(s.win * RUIN_GAMES)} of ${RUIN_GAMES} games reached ${RUIN_N}: a share of ${s.win.toFixed(4)}. Set the dial to it.`,
        why: 'The exact value is (1 − (q/p)^i)/(1 − (q/p)^N).',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.5,
        unit: '',
        control: 'Share of wins',
        truth: s.win,
        tolerance: 0.002,
        art: () => <Track i={ctx.cond} />,
      };
    },
    (ctx) => {
      const s = ruin(ctx.cond);
      const e = edgeRuinExact(ctx.cond);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Compare with the formula',
        instruction: `The formula gives ${e.toFixed(4)}. Compute simulation − formula (four decimals).`,
        why: 'With 4000 games the sampling error is about 0.008.',
        art: <div className="pk-formula">{s.win.toFixed(4)} − {e.toFixed(4)} = ?</div>,
        truth: s.win - e,
        tolerance: 0.0002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = ruin(ctx.cond);
    const e = edgeRuinExact(ctx.cond);
    return {
      row: { win: s.win, exact: e, rounds: s.rounds, duration: edgeRuinDuration(ctx.cond), yours: num(ctx, 'win', s.win) },
      headline: (
        <p style={{ margin: 0 }}>
          From {ctx.cond}, <strong>{(100 * s.win).toFixed(1)}%</strong> of games reached {RUIN_N} (formula {(100 * e).toFixed(1)}%), after {s.rounds.toFixed(1)} rounds on average (formula {edgeRuinDuration(ctx.cond).toFixed(1)}).
        </p>
      ),
    };
  },
  columns: [
    { key: 'win', label: 'share of wins', digits: 4 },
    { key: 'exact', label: 'formula', digits: 4 },
    { key: 'rounds', label: 'mean rounds', digits: 2 },
    { key: 'duration', label: 'formula rounds', digits: 2 },
    { key: 'yours', label: 'your share', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'win', {
      xDomain: [0, 10],
      yDomain: [0, 1],
      xLabel: 'starting fortune i',
      yLabel: 'Pr(reach 10)',
      curve: Array.from({ length: 11 }, (_, i) => [i, edgeRuinExact(i)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. An M/M/1 queue                                                    */
/* ================================================================== */

export const QUEUE_LAMBDA = 1;
export const QUEUE_T = 50000;

/** Time-average number in an M/M/1 system with λ = 1, simulated event by event to time QUEUE_T. */
export function queueSim(mu: number, horizon = QUEUE_T, seed = 900 + Math.round(100 * mu)): { L: number; busy: number } {
  const rnd = parkMiller(seed);
  const exp = (rate: number) => -Math.log(1 - rnd()) / rate;
  let t = 0;
  let n = 0;
  let area = 0;
  let busy = 0;
  while (t < horizon) {
    const rate = QUEUE_LAMBDA + (n > 0 ? mu : 0);
    const dt = Math.min(exp(rate), horizon - t);
    area += n * dt;
    if (n > 0) busy += dt;
    t += dt;
    if (t >= horizon) break;
    if (rnd() < QUEUE_LAMBDA / rate) n++;
    else n--;
  }
  return { L: area / horizon, busy: busy / horizon };
}

export const queueTheory = (mu: number) => QUEUE_LAMBDA / mu / (1 - QUEUE_LAMBDA / mu);

const queueCache = new Map<number, { L: number; busy: number }>();
const queue = (mu: number) => {
  if (!queueCache.has(mu)) queueCache.set(mu, queueSim(mu));
  return queueCache.get(mu) as { L: number; busy: number };
};

const QUEUE_WAY = [
  { text: 'Simulate arrivals and services with exponential clocks for a long time and average the number present', score: 1, why: 'The long-run time average estimates L.' },
  { text: 'Assume the queue holds λ/μ customers', score: 0.2, why: 'That is the busy fraction ρ, not the mean number present.' },
];

function Line({ mu }: { mu: number }) {
  const rho = QUEUE_LAMBDA / mu;
  const k = Math.min(8, Math.round(queueTheory(mu)));
  return (
    <svg viewBox="0 0 300 50" width="100%" style={{ maxWidth: 400 }} aria-label={`A single server with utilisation ${rho.toFixed(2)}`}>
      <rect x="240" y="12" width="40" height="26" fill="none" stroke={INK} strokeWidth="1" />
      <text x="260" y="29" fontSize="9" textAnchor="middle" fill={INK} fontFamily="monospace">μ</text>
      {Array.from({ length: k }, (_, j) => (
        <circle key={j} cx={225 - 22 * j} cy="25" r="7" fill="none" stroke={WINE} strokeWidth="1" />
      ))}
      <text x="10" y="46" fontSize="9" fill={INK} fontFamily="monospace">{`ρ = ${rho.toFixed(2)}`}</text>
    </svg>
  );
}

export const QueueSimulation = makePractical({
  id: 'mm1-queue',
  recordTitle: 'An M/M/1 queue near capacity',
  conditionLabel: 'service rate μ',
  conditions: [1.25, 1.5, 2, 3].map((m) => ({ value: m, label: `μ = ${m}` })),
  summaryKey: 'L',
  predict: {
    question: 'Customers arrive at rate 1. If the server works at rate 1.25, so it is busy 80% of the time, how many customers are present on average?',
    options: ['Less than 1', 'About 4', 'About 0.8'],
    answer: 1,
    explain: 'L = ρ/(1 − ρ) = 0.8/0.2 = 4: queues grow sharply as utilisation nears 1.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs the queue event by event for {QUEUE_T.toLocaleString('en')} time units: exponential clocks decide whether the next event is an arrival or a departure, and the number present is averaged over time.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the mean number in the system?', why: 'L is a long-run time average.', options: QUEUE_WAY }),
    (ctx) => {
      const s = queue(ctx.cond);
      return {
        id: 'L',
        kind: 'tune',
        title: 'Read the mean number present',
        instruction: `Averaged over time, ${s.L.toFixed(3)} customers were present, and the server was busy ${(100 * s.busy).toFixed(1)}% of the time. Set the dial to the mean number.`,
        why: 'Theory says ρ/(1 − ρ).',
        min: 0,
        max: 6,
        step: 0.001,
        start: 1,
        unit: '',
        control: 'Mean number L',
        truth: s.L,
        tolerance: 0.005,
        art: () => <Line mu={ctx.cond} />,
      };
    },
    (ctx) => {
      const s = queue(ctx.cond);
      const th = queueTheory(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with theory',
        instruction: `Theory gives L = ${th.toFixed(3)}. Compute simulated ÷ theory (three decimals).`,
        why: 'Near capacity the queue has long memory, so the simulation converges slowly.',
        art: <div className="pk-formula">{s.L.toFixed(4)} ÷ {th.toFixed(4)} = ?</div>,
        truth: s.L / th,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = queue(ctx.cond);
    const th = queueTheory(ctx.cond);
    return {
      row: { L: s.L, theory: th, busy: s.busy, rho: QUEUE_LAMBDA / ctx.cond, yours: num(ctx, 'L', s.L) },
      headline: (
        <p style={{ margin: 0 }}>
          At μ = {ctx.cond}, on average <strong>{s.L.toFixed(2)}</strong> customers were present (theory {th.toFixed(2)}), and the server was busy {(100 * s.busy).toFixed(1)}% of the time (theory {(100 / ctx.cond).toFixed(1)}%).
        </p>
      ),
    };
  },
  columns: [
    { key: 'L', label: 'simulated L', digits: 3 },
    { key: 'theory', label: 'ρ/(1 − ρ)', digits: 3 },
    { key: 'busy', label: 'busy fraction', digits: 3 },
    { key: 'rho', label: 'ρ', digits: 3 },
    { key: 'yours', label: 'your L', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'L', {
      xDomain: [1, 3.2],
      yDomain: [0, 6],
      xLabel: 'service rate μ (λ = 1)',
      yLabel: 'mean number in system',
      curve: Array.from({ length: 21 }, (_, i) => 1.2 + i * 0.1).map((m) => [m, queueTheory(m)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. The maximum of Brownian motion                                    */
/* ================================================================== */

export const BM_PATHS = 2000;
export const BM_STEPS = 500;

/** Running maxima over [0, 1] of BM_PATHS random-walk approximations with normal steps (Box–Muller). */
export function brownianMaxima(paths = BM_PATHS, steps = BM_STEPS, seed = 2718): number[] {
  const rnd = parkMiller(seed);
  const sd = Math.sqrt(1 / steps);
  const out: number[] = [];
  for (let k = 0; k < paths; k++) {
    let b = 0;
    let m = 0;
    for (let j = 0; j < steps; j += 2) {
      const u1 = 1 - rnd();
      const u2 = rnd();
      const rad = Math.sqrt(-2 * Math.log(u1));
      b += sd * rad * Math.cos(2 * Math.PI * u2);
      if (b > m) m = b;
      if (j + 1 < steps) {
        b += sd * rad * Math.sin(2 * Math.PI * u2);
        if (b > m) m = b;
      }
    }
    out.push(m);
  }
  return out;
}

let maxima: number[] | null = null;
const getMaxima = () => {
  if (!maxima) maxima = brownianMaxima();
  return maxima;
};
export const shareAbove = (a: number, ms: number[] = getMaxima()) => ms.filter((m) => m >= a).length / ms.length;
export const reflectionExact = (a: number) => 2 * (1 - normCdf(a));

const BM_WAY = [
  { text: 'Simulate many fine random-walk paths and count those whose maximum reaches a', score: 1, why: 'The share estimates Pr(max ≥ a).' },
  { text: 'Use Pr(B₁ ≥ a), the chance of ending above a', score: 0.2, why: 'Paths can reach a and come back: that undercounts by half.' },
];

function Path({ a }: { a: number }) {
  const rnd = parkMiller(31);
  let b = 0;
  const pts: string[] = [];
  for (let j = 0; j <= 100; j++) {
    pts.push(`${20 + 2.6 * j},${60 - 18 * b}`);
    b += 0.1 * Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
  }
  return (
    <svg viewBox="0 0 300 90" width="100%" style={{ maxWidth: 400 }} aria-label={`A Brownian path and the level ${a}`}>
      <line x1="20" y1="60" x2="280" y2="60" stroke={INK} strokeWidth="0.5" />
      <line x1="20" y1={60 - 18 * a} x2="280" y2={60 - 18 * a} stroke={SAGE} strokeDasharray="4 3" />
      <polyline points={pts.join(' ')} fill="none" stroke={WINE} strokeWidth="1" />
      <text x="285" y={63 - 18 * a} fontSize="9" fill={INK} fontFamily="monospace">{`a = ${a}`}</text>
    </svg>
  );
}

export const BrownianMaximum = makePractical({
  id: 'brownian-maximum',
  recordTitle: 'The maximum of Brownian motion',
  conditionLabel: 'level a',
  conditions: [0.5, 1, 1.5, 2].map((a) => ({ value: a, label: `a = ${a}` })),
  summaryKey: 'share',
  predict: {
    question: 'About 16% of Brownian paths end above 1 at time 1. What share reach 1 at some time in [0, 1]?',
    options: ['About 16%', 'About 32%', 'About 50%'],
    answer: 1,
    explain: 'By the reflection principle, Pr(max ≥ 1) = 2 Pr(B₁ ≥ 1) ≈ 0.317.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds {BM_PATHS.toLocaleString('en')} paths on [0, 1], each from {BM_STEPS} independent normal steps with a fixed seed, records each path’s maximum, and counts the share that reaches the level a.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate Pr(max ≥ a)?', why: 'The maximum is a property of the whole path.', options: BM_WAY }),
    (ctx) => {
      const s = shareAbove(ctx.cond);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Read the share of paths',
        instruction: `${Math.round(s * BM_PATHS)} of ${BM_PATHS} paths reached ${ctx.cond}: a share of ${s.toFixed(4)}. Set the dial to it.`,
        why: 'The reflection principle predicts 2(1 − Φ(a)).',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.5,
        unit: '',
        control: 'Share reaching a',
        truth: s,
        tolerance: 0.002,
        art: () => <Path a={ctx.cond} />,
      };
    },
    (ctx) => {
      const s = shareAbove(ctx.cond);
      const e = reflectionExact(ctx.cond);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Compare with the reflection principle',
        instruction: `The reflection principle gives ${e.toFixed(4)}. Compute simulation − theory (four decimals).`,
        why: 'Checking only at the grid times misses brief excursions, so the simulation runs slightly low.',
        art: <div className="pk-formula">{s.toFixed(4)} − {e.toFixed(4)} = ?</div>,
        truth: s - e,
        tolerance: 0.0002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = shareAbove(ctx.cond);
    const e = reflectionExact(ctx.cond);
    return {
      row: { share: s, exact: e, end: 1 - normCdf(ctx.cond), yours: num(ctx, 'share', s) },
      headline: (
        <p style={{ margin: 0 }}>
          <strong>{(100 * s).toFixed(1)}%</strong> of paths reached {ctx.cond} (reflection principle {(100 * e).toFixed(1)}%), twice the {(100 * (1 - normCdf(ctx.cond))).toFixed(1)}% that end above it.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'share reaching a', digits: 4 },
    { key: 'exact', label: '2(1 − Φ(a))', digits: 4 },
    { key: 'end', label: 'Pr(B₁ ≥ a)', digits: 4 },
    { key: 'yours', label: 'your share', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0, 2.5],
      yDomain: [0, 1],
      xLabel: 'level a',
      yLabel: 'Pr(max over [0, 1] ≥ a)',
      curve: Array.from({ length: 26 }, (_, i) => i * 0.1).map((a) => [a, reflectionExact(a)] as [number, number]),
    }),
});

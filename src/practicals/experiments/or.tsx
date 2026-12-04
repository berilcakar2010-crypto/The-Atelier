/**
 * Optimization & Operations Research practicals. Each one runs the real
 * computation in the browser: depth-first branch and bound against dynamic
 * programming and the LP relaxation on 0/1 knapsack instances; minibatch
 * stochastic gradient descent on a least-squares fit, averaged over twenty
 * runs; and a Monte Carlo newsvendor that searches every order quantity.
 * All randomness comes from seeded Park–Miller generators, so every run of a
 * condition gives the same numbers.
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
/* 1. Branch and bound on a knapsack                                   */
/* ================================================================== */

export type Knap = { w: number[]; v: number[]; cap: number };

/** A seeded 0/1 knapsack with n items, weights 5–30, values 10–50 and capacity half the total weight. */
export function knapInstance(n: number): Knap {
  const rnd = parkMiller(1000 + n);
  const w: number[] = [];
  const v: number[] = [];
  for (let i = 0; i < n; i++) {
    w.push(5 + Math.floor(rnd() * 26));
    v.push(10 + Math.floor(rnd() * 41));
  }
  return { w, v, cap: Math.floor(w.reduce((a, b) => a + b, 0) / 2) };
}

export type KnapResult = { lp: number; greedy: number; opt: number; nodes: number; bb: number };

/**
 * LP-relaxation bound, greedy value, dynamic-programming optimum, and the
 * number of nodes depth-first branch and bound visits (items by value per
 * weight, “take” branch first, a node pruned when its LP bound is no better
 * than the best value found).
 */
export function knapSolve(k: Knap): KnapResult {
  const n = k.w.length;
  const idx = [...Array(n).keys()].sort((a, b) => k.v[b] / k.w[b] - k.v[a] / k.w[a] || a - b);
  const W = idx.map((i) => k.w[i]);
  const V = idx.map((i) => k.v[i]);
  const bound = (j: number, cap: number, val: number) => {
    let c = cap;
    let b = val;
    for (let i = j; i < n; i++) {
      if (W[i] <= c) {
        c -= W[i];
        b += V[i];
      } else {
        b += (V[i] * c) / W[i];
        break;
      }
    }
    return b;
  };
  const lp = bound(0, k.cap, 0);
  let greedy = 0;
  let c = k.cap;
  for (let i = 0; i < n; i++) {
    if (W[i] <= c) {
      c -= W[i];
      greedy += V[i];
    }
  }
  const dp: number[] = new Array(k.cap + 1).fill(0);
  for (let i = 0; i < n; i++) for (let cc = k.cap; cc >= W[i]; cc--) dp[cc] = Math.max(dp[cc], dp[cc - W[i]] + V[i]);
  let best = 0;
  let nodes = 0;
  const dfs = (j: number, cap: number, val: number) => {
    nodes++;
    if (val > best) best = val;
    if (j === n || bound(j, cap, val) <= best) return;
    if (W[j] <= cap) dfs(j + 1, cap - W[j], val + V[j]);
    dfs(j + 1, cap, val);
  };
  dfs(0, k.cap, 0);
  return { lp, greedy, opt: dp[k.cap], nodes, bb: best };
}

const knapCache = new Map<number, KnapResult>();
const knap = (n: number) => {
  if (!knapCache.has(n)) knapCache.set(n, knapSolve(knapInstance(n)));
  return knapCache.get(n) as KnapResult;
};

const KNAP_WAY = [
  { text: 'Solve exactly by branch and bound, and compare the optimum with the LP bound and the greedy answer', score: 1, why: 'Only an exact optimum shows how far the bound and the heuristic are from the truth.' },
  { text: 'Round the LP relaxation’s fractional item down and report that', score: 0.3, why: 'That is the greedy answer, which can miss the optimum.' },
];

function KnapBars({ r }: { r: KnapResult }) {
  const rows: [string, number][] = [['LP bound', r.lp], ['optimum', r.opt], ['greedy', r.greedy]];
  const top = r.lp;
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label="LP bound, optimum and greedy value">
      {rows.map(([name, v], i) => (
        <g key={name}>
          <text x="4" y={18 + 20 * i} fontSize="9" fill={INK} fontFamily="monospace">{name}</text>
          <rect x="70" y={9 + 20 * i} width={(180 * v) / top} height="11" fill={i === 1 ? WINE : SAGE} opacity="0.7" />
          <text x={74 + (180 * v) / top} y={18 + 20 * i} fontSize="9" fill={INK} fontFamily="monospace">{v.toFixed(1)}</text>
        </g>
      ))}
    </svg>
  );
}

export const KnapsackBound = makePractical({
  id: 'knapsack-bound',
  recordTitle: 'Branch and bound, the LP bound and the greedy answer on a knapsack',
  conditionLabel: 'number of items n',
  conditions: [10, 15, 20, 25].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'nodes',
  predict: {
    question: 'A knapsack with 25 items has 2²⁵ ≈ 33 million subsets. About how many nodes does branch and bound with an LP bound visit to prove the optimum?',
    options: ['All 33 million', 'About a hundred', 'About a million'],
    answer: 1,
    explain: 'The LP bound prunes almost every branch: on these instances fewer than a hundred nodes are visited.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds a seeded knapsack with n items, computes the LP-relaxation bound and the greedy value, finds the optimum by dynamic programming, and runs depth-first branch and bound, counting the nodes it visits.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you judge the bound and the heuristic?', why: 'A bound and a heuristic bracket the optimum; only an exact method finds it.', options: KNAP_WAY }),
    (ctx) => {
      const s = knap(ctx.cond);
      return {
        id: 'opt',
        kind: 'tune',
        title: 'Read the optimum',
        instruction: `Branch and bound visited ${s.nodes} nodes and proved the best total value is ${s.opt}. Set the dial to that value.`,
        why: 'The optimum lies between the greedy value and the LP bound.',
        min: 0,
        max: 600,
        step: 1,
        start: 100,
        unit: '',
        control: 'Optimal value',
        truth: s.opt,
        tolerance: 0.4,
        art: () => <KnapBars r={s} />,
      };
    },
    (ctx) => {
      const s = knap(ctx.cond);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Measure the integrality gap',
        instruction: `The LP bound is ${s.lp.toFixed(3)} and the optimum ${s.opt}. What is the gap (LP − optimum) as a percentage of the optimum (two decimals)?`,
        why: 'A small gap is why the bound prunes so well.',
        art: <div className="pk-formula">100 × ({s.lp.toFixed(3)} − {s.opt}) ÷ {s.opt} = ?</div>,
        truth: (100 * (s.lp - s.opt)) / s.opt,
        tolerance: 0.01,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const s = knap(ctx.cond);
    return {
      row: { lp: s.lp, opt: s.opt, greedy: s.greedy, gap: (100 * (s.lp - s.opt)) / s.opt, nodes: s.nodes, yours: num(ctx, 'opt', s.opt) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} items the optimum is <strong>{s.opt}</strong>, between the greedy {s.greedy} and the LP bound {s.lp.toFixed(2)}; branch and bound proved it after {s.nodes} of the {2 ** (ctx.cond + 1) - 1} nodes of the full tree.
        </p>
      ),
    };
  },
  columns: [
    { key: 'lp', label: 'LP bound', digits: 2 },
    { key: 'opt', label: 'optimum', digits: 0 },
    { key: 'greedy', label: 'greedy', digits: 0 },
    { key: 'gap', label: 'gap %', digits: 2 },
    { key: 'nodes', label: 'B&B nodes', digits: 0 },
    { key: 'yours', label: 'your value', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'nodes', {
      xDomain: [8, 27],
      yDomain: [0, 110],
      xLabel: 'number of items n',
      yLabel: 'branch-and-bound nodes visited',
    }),
});

/* ================================================================== */
/* 2. Minibatch size in stochastic gradient descent                    */
/* ================================================================== */

export const SGD_RUNS = 20;
export const SGD_STEPS = 300;
export const SGD_RATE = 0.5;

/** The seeded data set: 100 points with x uniform on [0, 1] and y = 2x + 1 plus uniform noise on [−0.5, 0.5]. */
export function sgdData() {
  const rnd = parkMiller(4242);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < 100; i++) {
    const x = rnd();
    xs.push(x);
    ys.push(2 * x + 1 + (rnd() - 0.5));
  }
  return { xs, ys };
}

/** One SGD run (300 steps of size 0.5 from (0, 0), batch b drawn with replacement); returns the final line and its excess loss over least squares. */
export function sgdRun(b: number, run: number) {
  const { xs, ys } = sgdData();
  const N = xs.length;
  const loss = (a: number, c: number) => xs.reduce((s, x, i) => s + (a * x + c - ys[i]) ** 2, 0) / (2 * N);
  const mx = xs.reduce((s, x) => s + x, 0) / N;
  const my = ys.reduce((s, y) => s + y, 0) / N;
  const sxy = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0);
  const sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
  const aS = sxy / sxx;
  const cS = my - aS * mx;
  const pick = parkMiller(77 + b + 1000 * run);
  let a = 0;
  let c = 0;
  for (let t = 0; t < SGD_STEPS; t++) {
    let ga = 0;
    let gc = 0;
    for (let j = 0; j < b; j++) {
      const i = Math.floor(pick() * N);
      const r = a * xs[i] + c - ys[i];
      ga += r * xs[i];
      gc += r;
    }
    a -= (SGD_RATE * ga) / b;
    c -= (SGD_RATE * gc) / b;
  }
  return { a, c, aS, cS, excess: loss(a, c) - loss(aS, cS) };
}

/** Mean excess loss over 20 seeded runs with batch size b. */
export function sgdMeanExcess(b: number) {
  let m = 0;
  for (let r = 0; r < SGD_RUNS; r++) m += sgdRun(b, r).excess;
  return m / SGD_RUNS;
}

const sgdCache = new Map<number, number>();
const sgdEx = (b: number) => {
  if (!sgdCache.has(b)) sgdCache.set(b, sgdMeanExcess(b));
  return sgdCache.get(b) as number;
};

function SgdFit({ b }: { b: number }) {
  const { xs, ys } = sgdData();
  const run = sgdRun(b, 0);
  const X = (x: number) => 20 + 260 * x;
  const Y = (y: number) => 110 - 30 * y;
  return (
    <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 400 }} aria-label={`Data, least-squares line and one SGD line for batch size ${b}`}>
      {xs.map((x, i) => <circle key={i} cx={X(x)} cy={Y(ys[i])} r="1.6" fill={INK} opacity="0.5" />)}
      <line x1={X(0)} y1={Y(run.cS)} x2={X(1)} y2={Y(run.aS + run.cS)} stroke={SAGE} strokeWidth="1.6" strokeDasharray="5 3" />
      <line x1={X(0)} y1={Y(run.c)} x2={X(1)} y2={Y(run.a + run.c)} stroke={WINE} strokeWidth="1.4" />
    </svg>
  );
}

const SGD_WAY = [
  { text: 'Run the same number of steps with each batch size, repeat with 20 seeds, and average the excess loss over the least-squares fit', score: 1, why: 'Averaging over seeds separates the effect of the batch size from luck.' },
  { text: 'Run each batch size once and compare the final lines by eye', score: 0.2, why: 'One noisy run can mislead.' },
];

export const SgdBatch = makePractical({
  id: 'sgd-batch',
  recordTitle: 'Minibatch size and the noise floor of stochastic gradient descent',
  conditionLabel: 'batch size b',
  conditions: [1, 4, 16, 64].map((b) => ({ value: b, label: `b = ${b}` })),
  summaryKey: 'logEx',
  predict: {
    question: 'SGD with a fixed step size fits a line to 100 points. After 300 steps, how does the leftover error change as the batch grows from 1 to 64?',
    options: ['It does not change: the gradient is unbiased either way', 'It falls about a hundredfold', 'It grows, because big batches take fewer steps'],
    answer: 1,
    explain: 'A batch of b averages b noisy gradients, cutting their variance by b; the iterate settles in a tighter cloud around the optimum.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser fits y ≈ ax + c to 100 seeded points by stochastic gradient descent: {SGD_STEPS} steps of size {SGD_RATE}, each using b points drawn at random. It repeats this with {SGD_RUNS} seeds and averages the excess loss over the exact least-squares line.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you compare batch sizes?', why: 'SGD is random, so one run is one sample.', options: SGD_WAY }),
    (ctx) => {
      const e = sgdEx(ctx.cond);
      return {
        id: 'logEx',
        kind: 'tune',
        title: 'Read the excess loss',
        instruction: `The mean excess loss is ${e.toExponential(3)}, so its base-10 logarithm is ${Math.log10(e).toFixed(3)}. Set the dial to that logarithm.`,
        why: 'A logarithm puts losses that differ a hundredfold on one scale.',
        min: -5,
        max: 0,
        step: 0.001,
        start: -0.5,
        unit: '',
        control: 'log₁₀ excess loss',
        truth: Math.log10(e),
        tolerance: 0.005,
        art: () => <SgdFit b={ctx.cond} />,
      };
    },
    (ctx) => {
      const e = sgdEx(ctx.cond);
      const e1 = sgdEx(1);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with batch size 1',
        instruction: `With b = 1 the mean excess loss is ${e1.toExponential(3)}. How many times smaller is the loss with b = ${ctx.cond} (one decimal)?`,
        why: 'Theory for a fixed step predicts a noise floor roughly proportional to 1/b.',
        art: <div className="pk-formula">{e1.toExponential(3)} ÷ {e.toExponential(3)} = ?</div>,
        truth: e1 / e,
        tolerance: 0.1,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const e = sgdEx(ctx.cond);
    return {
      row: { excess: e, logEx: Math.log10(e), ratio: sgdEx(1) / e, grads: SGD_STEPS * ctx.cond, yours: num(ctx, 'logEx', Math.log10(e)) },
      headline: (
        <p style={{ margin: 0 }}>
          With batches of {ctx.cond} the mean excess loss after {SGD_STEPS} steps is <strong>{e.toExponential(2)}</strong>, {(sgdEx(1) / e).toFixed(1)} times smaller than with single points, at {SGD_STEPS * ctx.cond} gradient evaluations.
        </p>
      ),
    };
  },
  columns: [
    { key: 'excess', label: 'mean excess loss', digits: 6 },
    { key: 'logEx', label: 'log₁₀', digits: 3 },
    { key: 'ratio', label: 'b = 1 ÷ this', digits: 1 },
    { key: 'grads', label: 'gradients used', digits: 0 },
    { key: 'yours', label: 'your log₁₀', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'logEx', {
      xDomain: [-0.5, 6.5],
      yDomain: [-4.5, -1],
      x: (b) => Math.log2(b),
      xLabel: 'log₂ of the batch size b',
      yLabel: 'log₁₀ mean excess loss',
    }),
});

/* ================================================================== */
/* 3. A newsvendor by simulation                                       */
/* ================================================================== */

export const NEWS_PRICE = 10;
export const NEWS_SAMPLES = 2000;

/** Simulated and theoretical best order for unit cost c, price 10, no salvage, demand uniform on [50, 150]. */
export function newsvendor(cost: number) {
  const rnd = parkMiller(2024);
  const D = Array.from({ length: NEWS_SAMPLES }, () => 50 + 100 * rnd());
  let qsim = 50;
  let simProfit = -Infinity;
  for (let Q = 50; Q <= 150; Q++) {
    const p = D.reduce((s, d) => s + NEWS_PRICE * Math.min(Q, d), 0) / D.length - cost * Q;
    if (p > simProfit + 1e-12) {
      simProfit = p;
      qsim = Q;
    }
  }
  const ratio = (NEWS_PRICE - cost) / NEWS_PRICE;
  const qstar = 50 + 100 * ratio;
  const expProfit = NEWS_PRICE * (qstar - (qstar - 50) ** 2 / 200) - cost * qstar;
  return { qsim, simProfit, ratio, qstar, expProfit };
}

const newsCache = new Map<number, ReturnType<typeof newsvendor>>();
const news = (c: number) => {
  if (!newsCache.has(c)) newsCache.set(c, newsvendor(c));
  return newsCache.get(c) as ReturnType<typeof newsvendor>;
};

function OrderBar({ q }: { q: number }) {
  const X = (v: number) => 20 + 2.6 * (v - 50);
  return (
    <svg viewBox="0 0 300 50" width="100%" style={{ maxWidth: 400 }} aria-label={`Order ${q} against demand from 50 to 150`}>
      <rect x={X(50)} y="18" width={X(150) - X(50)} height="12" fill={SAGE} opacity="0.35" />
      <line x1={X(q)} y1="10" x2={X(q)} y2="38" stroke={WINE} strokeWidth="2" />
      <text x={X(50)} y="46" fontSize="8" fill={INK} fontFamily="monospace">50</text>
      <text x={X(150) - 14} y="46" fontSize="8" fill={INK} fontFamily="monospace">150</text>
      <text x={X(q) + 3} y="12" fontSize="8" fill={INK} fontFamily="monospace">Q = {Math.round(q)}</text>
    </svg>
  );
}

const NEWS_WAY = [
  { text: 'Simulate the same 2000 demands for every order quantity from 50 to 150 and keep the one with the highest mean profit', score: 1, why: 'Common random numbers make the comparison between quantities fair.' },
  { text: 'Order the average demand, 100, whatever the cost', score: 0.2, why: 'The best order depends on the cost of over- and under-ordering.' },
];

export const NewsvendorSim = makePractical({
  id: 'newsvendor-sim',
  recordTitle: 'The newsvendor: simulation against the critical ratio',
  conditionLabel: 'unit cost c (price 10)',
  conditions: [8, 6, 4, 2].map((c) => ({ value: c, label: `c = ${c}` })),
  summaryKey: 'qsim',
  predict: {
    question: 'Papers cost 8 and sell for 10; unsold papers are worthless. Demand is equally likely anywhere from 50 to 150. How many should you order?',
    options: ['100, the average demand', 'About 70', 'About 130'],
    answer: 1,
    explain: 'Each extra paper earns 2 if sold and loses 8 if not, so order up to the 2/10 = 20th percentile of demand: 70.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws {NEWS_SAMPLES} seeded demands uniform on [50, 150], computes the mean profit 10·min(Q, D) − cQ for every order Q from 50 to 150, and keeps the best. It compares that with the critical-ratio rule.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the best order?', why: 'Profit is random, so each order is judged by its mean over many demands.', options: NEWS_WAY }),
    (ctx) => {
      const s = news(ctx.cond);
      return {
        id: 'qsim',
        kind: 'tune',
        title: 'Read the simulated best order',
        instruction: `The highest mean profit, ${s.simProfit.toFixed(2)}, came at Q = ${s.qsim}. Set the dial to that order.`,
        why: 'The simulated optimum estimates the true one.',
        min: 50,
        max: 150,
        step: 1,
        start: 100,
        unit: '',
        control: 'Order quantity Q',
        truth: s.qsim,
        tolerance: 0.4,
        art: (v: number) => <OrderBar q={v} />,
      };
    },
    (ctx) => {
      const s = news(ctx.cond);
      return {
        id: 'qstar',
        kind: 'read',
        title: 'Apply the critical ratio',
        instruction: `The critical ratio is (price − cost) ÷ price = ${s.ratio.toFixed(1)}. Order up to that quantile of demand: Q* = 50 + 100 × ratio. What is Q*?`,
        why: 'At Q* the chance of selling one more paper exactly balances its margin against its cost.',
        art: <div className="pk-formula">50 + 100 × {s.ratio.toFixed(1)} = ?</div>,
        truth: s.qstar,
        tolerance: 0.5,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = news(ctx.cond);
    return {
      row: { ratio: s.ratio, qstar: s.qstar, qsim: s.qsim, simProfit: s.simProfit, expProfit: s.expProfit, yours: num(ctx, 'qsim', s.qsim) },
      headline: (
        <p style={{ margin: 0 }}>
          At cost {ctx.cond} the simulation’s best order is <strong>{s.qsim}</strong>, against the critical-ratio answer {s.qstar}; mean simulated profit {s.simProfit.toFixed(1)} against the exact expected {s.expProfit.toFixed(1)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'ratio', label: 'critical ratio', digits: 1 },
    { key: 'qstar', label: 'Q* (theory)', digits: 0 },
    { key: 'qsim', label: 'Q (simulated)', digits: 0 },
    { key: 'simProfit', label: 'simulated profit', digits: 1 },
    { key: 'expProfit', label: 'expected profit at Q*', digits: 1 },
    { key: 'yours', label: 'your Q', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'qsim', {
      xDomain: [0, 10],
      yDomain: [50, 150],
      xLabel: 'unit cost c (dashed: critical-ratio rule)',
      yLabel: 'best order quantity',
      curve: Array.from({ length: 11 }, (_, c) => [c, 50 + 10 * (10 - c)] as [number, number]),
    }),
});

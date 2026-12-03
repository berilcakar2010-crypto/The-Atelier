/**
 * Machine Learning practicals. Each one runs a real learning computation in
 * the browser on seeded data: k-nearest neighbours on two noisy moons,
 * gradient descent on a linear regression, and a threshold sweep over the
 * scores of a classifier. Nothing is faked; the only things that change
 * between runs are the condition, the seed and the learner’s choices.
 */
import { rng, gauss, condChart, INK, WINE, CAMEL, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. k-nearest neighbours: choosing k                                  */
/* ================================================================== */

export type Pt = [number, number, 0 | 1];

/** Two interleaved half-moons with Gaussian noise (seeded). */
export function moons(n: number, noise: number, seed: number): Pt[] {
  const r = rng(seed);
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const c = (i % 2) as 0 | 1;
    const t = Math.PI * r();
    const x = c === 0 ? Math.cos(t) : 1 - Math.cos(t);
    const y = c === 0 ? Math.sin(t) : 0.5 - Math.sin(t);
    out.push([x + noise * gauss(r), y + noise * gauss(r), c]);
  }
  return out;
}

/** k-NN vote for one point (ties go to class 1; k is odd in the experiment). */
export function knnPredict(train: Pt[], x: number, y: number, k: number, skipSelf = -1): 0 | 1 {
  const d = train.map((p, i) => [i === skipSelf ? Infinity : (p[0] - x) ** 2 + (p[1] - y) ** 2, p[2]] as [number, number]);
  d.sort((a, b) => a[0] - b[0]);
  let ones = 0;
  for (let i = 0; i < k; i++) ones += d[i][1];
  return ones * 2 >= k ? 1 : 0;
}

/** Training and validation accuracy of k-NN on 200 training and 400 validation moons. */
export function knnScores(k: number, seed: number) {
  const train = moons(200, 0.3, seed);
  const val = moons(400, 0.3, seed + 1000);
  // Training accuracy keeps each point in its own neighbourhood, as k-NN does when it is scored on its training set.
  const acc = (pts: Pt[]) => pts.filter((p) => knnPredict(train, p[0], p[1], k) === p[2]).length / pts.length;
  return { train: acc(train), val: acc(val) };
}

const KNN_EVAL = [
  { text: 'Score on 400 new points the model never saw', score: 1, why: 'Held-out data estimate performance on new cases.' },
  { text: 'Score on the 200 training points themselves', score: 0.2, why: 'With k = 1 every training point is its own neighbour: 100% that says nothing about new data.' },
];

function MoonPlot({ pts, cursor }: { pts: Pt[]; cursor: number }) {
  const X = (x: number) => 20 + (x + 1.5) * 70;
  const Y = (y: number) => 170 - (y + 1) * 60;
  return (
    <svg viewBox="0 0 300 190" width="100%" style={{ maxWidth: 400 }} aria-label="Two noisy half-moons of training points">
      {pts.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[1])} r="2.2" fill={p[2] ? WINE : CAMEL} opacity="0.85" />)}
      <text x="292" y="20" fontSize="10" textAnchor="end" fill={INK} fontFamily="monospace">{`your accuracy ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const KnnChoice = makePractical({
  id: 'knn-k',
  recordTitle: 'Validation accuracy of k-nearest neighbours against k',
  conditionLabel: 'Neighbours k',
  conditions: [1, 3, 9, 27, 81].map((k) => ({ value: k, label: `k = ${k}` })),
  summaryKey: 'val',
  predict: {
    question: 'As k grows from 1 to 81, what happens to accuracy on new points?',
    options: ['It keeps rising', 'It rises, then falls', 'It keeps falling'],
    answer: 1,
    explain: 'Small k overfits the noise (high variance); very large k smooths away the moons’ shape (high bias). The best k lies in between.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Two classes lie on interleaved, noisy half-moons. Your browser stores 200 training points and classifies 400 new ones by a vote of the k nearest training points. Choose how to score the model, read off its accuracy, and compare different k.
    </p>
  ),
  steps: [
    () => ({ id: 'eval', kind: 'choice', title: 'How will you score it?', instruction: 'Which accuracy will you record?', why: 'Only held-out data measure generalisation.', options: KNN_EVAL }),
    (ctx) => {
      const s = knnScores(ctx.cond, ctx.seed);
      const onTrain = num(ctx, 'eval', 0) === 1;
      return {
        id: 'val',
        kind: 'tune',
        title: 'Read the accuracy',
        instruction: `k = ${ctx.cond}. The classifier got ${Math.round((onTrain ? s.train : s.val) * (onTrain ? 200 : 400))} of ${onTrain ? 200 : 400} points right. Set the dial to the accuracy.`,
        why: 'Accuracy is the fraction classified correctly.',
        min: 0.5,
        max: 1,
        step: 0.0025,
        start: 0.5,
        unit: '',
        control: 'Accuracy',
        truth: onTrain ? s.train : s.val,
        tolerance: 0.005,
        art: (v) => <MoonPlot pts={moons(200, 0.3, ctx.seed)} cursor={v} />,
      };
    },
    (ctx) => {
      const s = knnScores(ctx.cond, ctx.seed);
      return {
        id: 'gap',
        kind: 'read',
        title: 'The generalisation gap',
        instruction: `Training accuracy is ${s.train.toFixed(3)} and accuracy on new points ${s.val.toFixed(3)}. What is the gap (training − new)?`,
        why: 'A large gap is the signature of overfitting.',
        art: <div className="pk-formula">gap = training accuracy − validation accuracy</div>,
        truth: s.train - s.val,
        tolerance: 0.005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = knnScores(ctx.cond, ctx.seed);
    return {
      row: { val: s.val, gap: num(ctx, 'gap', s.train - s.val) },
      headline: (
        <p style={{ margin: 0 }}>
          With k = {ctx.cond}, accuracy on new points was <strong>{s.val.toFixed(3)}</strong> and on the training points {s.train.toFixed(3)}. {ctx.cond === 1 ? 'k = 1 memorises the training data: a perfect training score and a large gap.' : ctx.cond >= 81 ? 'Very large k smooths away the curved boundary: bias takes over.' : 'Compare with smaller and larger k to find the top of the curve.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'val', label: 'validation accuracy', digits: 3 },
    { key: 'gap', label: 'train − validation', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'val', {
      xDomain: [-0.2, 2.1],
      yDomain: [0.7, 1],
      xLabel: 'log₁₀ k',
      yLabel: 'validation accuracy',
      x: (k) => Math.log10(k),
    }),
});

/* ================================================================== */
/* 2. Gradient descent: the learning rate                               */
/* ================================================================== */

/** Seeded regression data y = 3 + 2z + 0.5·noise, with z standard normal (100 points). */
export function gdData(seed: number) {
  const r = rng(seed);
  const x: number[] = [];
  const y: number[] = [];
  for (let i = 0; i < 100; i++) {
    const z = gauss(r);
    x.push(z);
    y.push(3 + 2 * z + 0.5 * gauss(r));
  }
  return { x, y };
}

/** Mean squared error after `steps` of full-batch gradient descent from w = b = 0 at learning rate eta. */
export function gdLoss(eta: number, seed: number, steps = 50, scale = 1): number {
  const { x: x0, y } = gdData(seed);
  const x = x0.map((v) => v * scale);
  let w = 0;
  let b = 0;
  const n = x.length;
  const mse = () => x.reduce((s, xi, i) => s + (y[i] - w * xi - b) ** 2, 0) / n;
  for (let t = 0; t < steps; t++) {
    let gw = 0;
    let gb = 0;
    for (let i = 0; i < n; i++) {
      const e = y[i] - w * x[i] - b;
      gw += (-2 / n) * e * x[i];
      gb += (-2 / n) * e;
    }
    w -= eta * gw;
    b -= eta * gb;
    if (!Number.isFinite(w) || Math.abs(w) > 1e150) return Infinity;
  }
  return mse();
}
/** The least-squares minimum of the mean squared error (the target of descent). */
export function gdBest(seed: number): number {
  const { x, y } = gdData(seed);
  const n = x.length;
  const mx = x.reduce((a, b) => a + b, 0) / n;
  const my = y.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i++) {
    sxy += (x[i] - mx) * (y[i] - my);
    sxx += (x[i] - mx) ** 2;
  }
  const w = sxy / sxx;
  const b = my - w * mx;
  return x.reduce((s, xi, i) => s + (y[i] - w * xi - b) ** 2, 0) / n;
}

const GD_SCALE = [
  { text: 'Standardise x first (mean 0, SD 1)', score: 1, why: 'Equal curvature in every direction: one learning rate suits all weights.' },
  { text: 'Use x in raw units, ten times larger', score: 0.3, why: 'The curvature along w grows a hundredfold, so a step that suits the intercept overshoots the slope.' },
];

const logLoss = (v: number) => (Number.isFinite(v) ? Math.min(Math.log10(v), 6) : 6);

function Valley({ eta, cursor }: { eta: number; cursor: number }) {
  const X = (t: number) => 20 + t * 5;
  const Y = (v: number) => 150 - (v + 1) * 18;
  const pts = Array.from({ length: 51 }, (_, t) => [t, logLoss(gdLoss(eta, 11, t))] as [number, number]);
  return (
    <svg viewBox="0 0 300 170" width="100%" style={{ maxWidth: 400 }} aria-label="Training loss against the number of gradient steps">
      <line x1="20" y1="150" x2="275" y2="150" stroke={INK} />
      <line x1="20" y1="20" x2="20" y2="150" stroke={INK} />
      <path d={pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0])} ${Math.max(10, Y(p[1]))}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1.6" />
      <line x1="20" y1={Math.max(10, Y(cursor))} x2="275" y2={Math.max(10, Y(cursor))} stroke={SAGE} strokeDasharray="4 3" />
      <text x="275" y="165" fontSize="8" textAnchor="end" fill={INK}>gradient steps (example data)</text>
      <text x="24" y="16" fontSize="8" fill={INK}>log₁₀ loss</text>
    </svg>
  );
}

export const GdRate = makePractical({
  id: 'gd-rate',
  recordTitle: 'Loss after 50 gradient steps against the learning rate',
  conditionLabel: 'Learning rate η',
  conditions: [0.01, 0.05, 0.2, 0.5, 1.05].map((e) => ({ value: e, label: `η = ${e}` })),
  summaryKey: 'logLoss',
  predict: {
    question: 'You raise the learning rate step by step. What happens to the loss after 50 steps?',
    options: ['It always gets lower', 'It falls, then shoots up past a critical rate', 'It does not depend on the rate'],
    answer: 1,
    explain: 'Bigger steps converge faster until they overshoot. For this standardised problem the curvature is 2, so steps above η = 1 diverge.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Fit a straight line to 100 noisy points by gradient descent on the mean squared error, starting from zero. Your browser takes 50 full-batch steps at the learning rate you are given. Read the final loss and see how the rate decides between crawling, converging and diverging.
    </p>
  ),
  steps: [
    () => ({ id: 'scale', kind: 'choice', title: 'Prepare the feature', instruction: 'How will you feed x to gradient descent?', why: 'Scaling sets the shape of the loss surface.', options: GD_SCALE }),
    (ctx) => {
      const scale = num(ctx, 'scale', 0) === 1 ? 10 : 1;
      const L = gdLoss(ctx.cond, ctx.seed, 50, scale);
      return {
        id: 'logLoss',
        kind: 'tune',
        title: 'Read the final loss',
        instruction: `After 50 steps at η = ${ctx.cond}${scale === 10 ? ' on raw x' : ''}, the mean squared error is ${Number.isFinite(L) && L < 1e6 ? L.toPrecision(3) : 'astronomically large (diverged)'}. Set log₁₀ of it (cap at 6 for divergence).`,
        why: 'A log scale shows crawling, converging and exploding on one axis.',
        min: -1,
        max: 6,
        step: 0.01,
        start: 3,
        unit: 'log₁₀',
        control: 'log₁₀ loss',
        truth: logLoss(L),
        tolerance: 0.03,
        art: (v) => <Valley eta={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const best = gdBest(ctx.seed);
      return {
        id: 'floor',
        kind: 'read',
        title: 'The floor',
        instruction: `Solving least squares exactly gives the lowest possible loss, ${best.toFixed(4)}. Give log₁₀ of it.`,
        why: 'No learning rate can go below the least-squares minimum, which here is the noise variance (about 0.25).',
        art: <div className="pk-formula">log₁₀(minimum MSE) = ?</div>,
        truth: Math.log10(best),
        tolerance: 0.02,
        unit: 'log₁₀',
      };
    },
  ],
  outcome: (ctx) => {
    const L = gdLoss(ctx.cond, ctx.seed);
    const best = gdBest(ctx.seed);
    return {
      row: { logLoss: logLoss(L), excess: Number.isFinite(L) ? Math.min(L / best, 1e6) : 1e6 },
      headline: (
        <p style={{ margin: 0 }}>
          At η = {ctx.cond} the loss after 50 steps was <strong>{Number.isFinite(L) && L < 1e6 ? L.toPrecision(3) : 'diverged'}</strong>, against a best possible {best.toFixed(3)}. {ctx.cond > 1 ? 'Past η = 1 (2 divided by the curvature 2) each step overshoots further: divergence.' : ctx.cond < 0.05 ? 'Steps this small are safe but slow: 50 are not enough.' : 'This rate converges within 50 steps.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'logLoss', label: 'log₁₀ loss after 50 steps', digits: 2 },
    { key: 'excess', label: 'loss ÷ minimum', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'logLoss', {
      xDomain: [-2.1, 0.1],
      yDomain: [-1, 6],
      xLabel: 'log₁₀ η',
      yLabel: 'log₁₀ loss after 50 steps',
      x: (e) => Math.log10(e),
    }),
});

/* ================================================================== */
/* 3. Thresholds: precision against recall                              */
/* ================================================================== */

/** Seeded scores for 2,000 cases with 10% positives: negatives ~ N(0, 1), positives ~ N(2, 1). */
export function scores(seed: number): [number, 0 | 1][] {
  const r = rng(seed);
  const out: [number, 0 | 1][] = [];
  for (let i = 0; i < 2000; i++) {
    const y = (i % 10 === 0 ? 1 : 0) as 0 | 1;
    out.push([gauss(r) + 2 * y, y]);
  }
  return out;
}
/** Confusion counts and rates at threshold t. */
export function atThreshold(t: number, seed: number) {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  let tn = 0;
  for (const [s, y] of scores(seed)) {
    if (s >= t) {
      if (y) tp++;
      else fp++;
    } else if (y) fn++;
    else tn++;
  }
  return { tp, fp, fn, tn, recall: tp / (tp + fn), precision: tp + fp ? tp / (tp + fp) : 1, fpr: fp / (fp + tn) };
}
/** AUC by counting correctly ordered positive–negative pairs. */
export function aucOf(seed: number): number {
  const s = scores(seed);
  const pos = s.filter((p) => p[1]).map((p) => p[0]);
  const neg = s.filter((p) => !p[1]).map((p) => p[0]).sort((a, b) => a - b);
  let count = 0;
  for (const p of pos) {
    let lo = 0;
    let hi = neg.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (neg[mid] < p) lo = mid + 1;
      else hi = mid;
    }
    count += lo;
  }
  return count / (pos.length * neg.length);
}

const THR_METRIC = [
  { text: 'Precision and recall for the rare positive class', score: 1, why: 'With 10% positives they show what the alarms are worth and how many cases are missed.' },
  { text: 'Overall accuracy', score: 0.3, why: 'Always predicting negative already scores 90%: accuracy hides the minority class.' },
];

function Hist({ t, cursor }: { t: number; cursor: number }) {
  const X = (s: number) => 20 + (s + 3.5) * 33;
  const bins = (mu: number, n: number) => Array.from({ length: 36 }, (_, i) => -3.5 + i * 0.25).map((b) => [b, (n * 0.25 * Math.exp(-((b + 0.125 - mu) ** 2) / 2)) / Math.sqrt(2 * Math.PI)] as [number, number]);
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="Score distributions of negatives and positives, and the threshold">
      <line x1="20" y1="140" x2="290" y2="140" stroke={INK} />
      {bins(0, 1800).map(([b, h], i) => <rect key={`n${i}`} x={X(b)} y={140 - h * 0.25} width="7.5" height={h * 0.25} fill={CAMEL} opacity="0.6" />)}
      {bins(2, 200).map(([b, h], i) => <rect key={`p${i}`} x={X(b)} y={140 - h * 0.25} width="7.5" height={h * 0.25} fill={WINE} opacity="0.8" />)}
      <line x1={X(t)} y1="20" x2={X(t)} y2="145" stroke={INK} strokeWidth="1.6" strokeDasharray="4 3" />
      <text x={X(t) + 4} y="28" fontSize="8" fill={INK}>threshold</text>
      <text x="290" y="16" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const ThresholdSweep = makePractical({
  id: 'pr-threshold',
  recordTitle: 'Precision and recall against the decision threshold',
  conditionLabel: 'Threshold t',
  conditions: [0, 0.5, 1, 1.5, 2, 2.5].map((t) => ({ value: t, label: `t = ${t}` })),
  summaryKey: 'precision',
  predict: {
    question: 'You raise the threshold for calling a case positive. What happens?',
    options: ['Precision rises and recall falls', 'Both rise', 'Recall rises and precision falls'],
    answer: 0,
    explain: 'A stricter threshold raises fewer alarms: those raised are more often right, but more real cases are missed.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A classifier has scored 2,000 cases, 200 of them truly positive. Positives tend to score higher, but the distributions overlap. Your browser applies the threshold you are given and counts true and false positives. Choose what to measure, read precision and recall, and map out the trade-off.
    </p>
  ),
  steps: [
    () => ({ id: 'metric', kind: 'choice', title: 'What will you measure?', instruction: 'Which numbers describe this screening rule best?', why: 'On imbalanced data the choice of metric decides what you see.', options: THR_METRIC }),
    (ctx) => {
      const m = atThreshold(ctx.cond, ctx.seed);
      return {
        id: 'precision',
        kind: 'tune',
        title: 'Precision',
        instruction: `At t = ${ctx.cond}: ${m.tp} true positives and ${m.fp} false positives. Set the precision TP/(TP + FP).`,
        why: 'Precision is the fraction of alarms that are real.',
        min: 0,
        max: 1,
        step: 0.0025,
        start: 0.5,
        unit: '',
        control: 'Precision',
        truth: m.precision,
        tolerance: 0.005,
        art: (v) => <Hist t={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const m = atThreshold(ctx.cond, ctx.seed);
      return {
        id: 'recall',
        kind: 'read',
        title: 'Recall',
        instruction: `${m.tp} of the 200 real positives were flagged and ${m.fn} missed. What is the recall?`,
        why: 'Recall is the fraction of real cases found.',
        art: <div className="pk-formula">recall = TP / (TP + FN)</div>,
        truth: m.recall,
        tolerance: 0.005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const m = atThreshold(ctx.cond, ctx.seed);
    return {
      row: { precision: m.precision, recall: num(ctx, 'recall', m.recall), fpr: m.fpr },
      headline: (
        <p style={{ margin: 0 }}>
          At t = {ctx.cond}, precision was <strong>{m.precision.toFixed(3)}</strong> and recall <strong>{m.recall.toFixed(3)}</strong>, with a false positive rate of {m.fpr.toFixed(3)}. The scores’ AUC is {aucOf(ctx.seed).toFixed(3)} at every threshold: the threshold only chooses where on the trade-off you stand.
        </p>
      ),
    };
  },
  columns: [
    { key: 'precision', label: 'precision', digits: 3 },
    { key: 'recall', label: 'recall', digits: 3 },
    { key: 'fpr', label: 'false positive rate', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'precision', {
      xDomain: [-0.2, 2.7],
      yDomain: [0, 1],
      xLabel: 'threshold t',
      yLabel: 'precision',
    }),
});

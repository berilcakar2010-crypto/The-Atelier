import { useState } from 'react';
import { binomialSample, mean, sd } from '../../lib/stats';
import { medalFor, type RunCtx } from '../kit';
import { makePractical, type RunRecord } from '../PracticalLab';

/**
 * Bead jar sampling. The jar's true proportion of red beads is fixed and
 * hidden until the learner reveals it. Technique matters: an unmixed jar or a
 * non-random way of choosing biases the sample.
 */

export const TRUE_P = 0.32;
const RED = '#74313d';
const OTHERS = ['#f2ebdd', '#858b72', '#d8c5a7'];

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

export function biasedP(mix: number, method: number) {
  const unmixed = 1 - mix;
  const shift = method === 0 ? -0.15 * unmixed : method === 1 ? 0.2 : -0.25 * unmixed - 0.05;
  return Math.min(0.95, Math.max(0.02, TRUE_P + shift));
}

function Jar({ progress, p }: { progress: number; p: { x: number; y: number } | null }) {
  const shake = p ? ((p.y - 100) / 100) * 10 : 0;
  const r = rng(7);
  const beads = Array.from({ length: 70 }, (_, i) => {
    const red = i < 22;
    // Unmixed: red beads have settled at the bottom. Mixed: positions random.
    const settledY = red ? 175 - (i % 6) * 9 : 120 - (i % 6) * 9;
    const mixedY = 70 + r() * 105;
    return { x: 105 + ((i * 37) % 110), y: settledY * (1 - progress) + mixedY * progress, red };
  });
  return (
    <g transform={`translate(0 ${shake}) rotate(${shake * 0.6} 160 120)`}>
      <path d="M95 40 H225 V60 Q240 70 240 90 V185 Q240 200 225 200 H95 Q80 200 80 185 V90 Q80 70 95 60 Z" fill="#f7f2e8" stroke="#292723" strokeWidth="2" />
      <rect x="92" y="28" width="136" height="16" rx="3" fill="#c4a47c" stroke="#292723" />
      {beads.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r="5" fill={b.red ? RED : OTHERS[i % 3]} stroke="#292723" strokeWidth="0.6" />
      ))}
      <text x="160" y="222" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#292723">
        {progress >= 1 ? 'Well mixed!' : 'Shake it up and down'}
      </text>
    </g>
  );
}

function sampleCount(ctx: RunCtx) {
  const mix = ctx.results.shake?.value ?? 1;
  const method = ctx.results.method?.value ?? 0;
  const seed = Math.floor((mix * 1000 + method * 77 + ctx.cond * 13 + Date.now() / 1000) % 100000);
  const r = rng(seed);
  const p = biasedP(mix, method);
  let k = 0;
  const colors: boolean[] = [];
  for (let i = 0; i < ctx.cond; i++) {
    const red = r() < p;
    if (red) k++;
    colors.push(red);
  }
  return { k, colors, r };
}

function Dotplot({ runs, reveal }: { runs: RunRecord[]; reveal: boolean }) {
  const ns = [10, 25, 50];
  const W = 560;
  const rowH = 80;
  const x = (v: number) => 40 + v * (W - 60);
  return (
    <svg viewBox={`0 0 ${W} ${rowH * 3 + 40}`} className="chart" role="img" aria-label="Dotplots of sample proportions for each sample size">
      {ns.map((n, row) => {
        const base = 20 + rowH * (row + 1);
        const stacks: Record<number, number> = {};
        return (
          <g key={n}>
            <line x1={x(0)} x2={x(1)} y1={base} y2={base} stroke="#292723" />
            <text x="6" y={base - 30} fontSize="12" fontFamily="var(--font-display)" fill="#292723">
              n = {n}
            </text>
            {runs
              .filter((r) => r.cond === n)
              .map((r, i) => {
                const v = Number(r.row.phat);
                const bin = Math.round(v * 50);
                stacks[bin] = (stacks[bin] ?? 0) + 1;
                return <circle key={i} cx={x(bin / 50)} cy={base - 5 - (stacks[bin] - 1) * 7} r="3.3" fill={r.simulated ? '#858b72' : RED} stroke="#292723" strokeWidth="0.5" />;
              })}
          </g>
        );
      })}
      {[0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => (
        <text key={t} x={x(t)} y={rowH * 3 + 36} textAnchor="middle" fontSize="11">
          {t}
        </text>
      ))}
      {reveal && <line x1={x(TRUE_P)} x2={x(TRUE_P)} y1="14" y2={rowH * 3 + 22} stroke="#74313d" strokeDasharray="5 4" strokeWidth="1.6" />}
    </svg>
  );
}

function Extras({ runs, add }: { runs: RunRecord[]; add: (r: RunRecord[]) => void }) {
  const [reveal, setReveal] = useState(false);
  const classmates = (n: number) =>
    add(
      Array.from({ length: 20 }, () => {
        const k = binomialSample(n, TRUE_P);
        return { cond: n, condLabel: `n = ${n}`, row: { n, red: k, phat: k / n }, score: 1, medal: medalFor(1), simulated: true };
      }),
    );
  return (
    <div className="stack" style={{ gap: '0.6rem' }}>
      <Dotplot runs={runs} reveal={reveal} />
      <p className="tiny muted" style={{ margin: 0 }}>
        Burgundy dots are your samples; sage dots are simulated classmates who mixed well and scooped at random.
      </p>
      <div className="row">
        {[10, 25, 50].map((n) => (
          <button key={n} className="btn small" onClick={() => classmates(n)}>
            + 20 classmates at n = {n}
          </button>
        ))}
        <button className="btn small primary" onClick={() => setReveal((r) => !r)}>
          {reveal ? 'Hide' : 'Reveal'} the true proportion
        </button>
      </div>
      {reveal && (
        <div className="table-scroll">
          <table className="data small">
            <thead>
              <tr>
                <th>n</th>
                <th>samples</th>
                <th>mean of p̂</th>
                <th>SD of p̂ (observed)</th>
                <th>√(p(1−p)/n) (theory)</th>
              </tr>
            </thead>
            <tbody>
              {[10, 25, 50].map((n) => {
                const xs = runs.filter((r) => r.cond === n).map((r) => Number(r.row.phat));
                return (
                  <tr key={n}>
                    <td>{n}</td>
                    <td>{xs.length}</td>
                    <td>{xs.length ? mean(xs).toFixed(3) : '–'}</td>
                    <td>{xs.length > 1 ? sd(xs).toFixed(3) : '–'}</td>
                    <td>{Math.sqrt((TRUE_P * (1 - TRUE_P)) / n).toFixed(3)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="small">
            The true proportion is <strong>p = {TRUE_P}</strong>. Larger samples cluster more tightly around it (spread ∝ 1/√n). Random sampling makes p̂ <em>unbiased</em>; poor mixing or choosing beads by eye shifts the whole distribution away from p, and a bigger sample does not fix that.
          </p>
        </div>
      )}
    </div>
  );
}

export const BeadSampling = makePractical({
  id: 'bead-sampling',
  recordTitle: 'Bead jar: sampling variability and bias',
  conditionLabel: 'Sample size',
  conditions: [10, 25, 50].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'phat',
  predict: {
    question: 'Which sample size will give p̂ values that vary least from sample to sample?',
    options: ['n = 10', 'n = 25', 'n = 50'],
    answer: 2,
    explain: 'The standard deviation of p̂ is √(p(1 − p)/n): quadrupling n halves the spread. Larger samples do not remove bias, though: only random sampling does.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A jar holds thousands of beads; some are red. You want the proportion of red beads, <em>p</em>, but you can only look at a sample. Shake, scoop, count, and compute the sample proportion p̂. Repeat with different sample sizes and compare how much p̂ varies.
    </p>
  ),
  steps: [
    () => ({
      id: 'shake',
      kind: 'scrub',
      axis: 'y',
      title: 'Mix the jar',
      instruction: 'The red beads are heavier and have settled to the bottom. Shake the jar up and down: 10 shakes in 6 seconds.',
      why: 'If the population is not mixed, where you scoop decides what you get. That is bias, a systematic error, not chance variation.',
      strokes: 10,
      seconds: 6,
      width: 320,
      height: 230,
      art: (progress, p) => <Jar progress={progress} p={p} />,
    }),
    () => ({
      id: 'method',
      kind: 'choice',
      title: 'Take the sample',
      instruction: 'How do you choose which beads go in your sample?',
      why: 'Only a chance mechanism (here: scooping without looking from a mixed jar) gives every bead the same chance of being chosen. That is what makes p̂ unbiased.',
      options: [
        { text: 'Scoop from the middle without looking', score: 1, why: 'A random sample: every bead has the same chance of selection.' },
        { text: 'Pick out beads that catch my eye', score: 0, why: 'Bright red beads catch the eye, so you over-select them. Your p̂ will be biased upwards.' },
        { text: 'Skim the top layer, it’s quicker', score: 0.3, why: 'Convenient, but if any settling remains, the top has fewer heavy red beads. Biased downwards.' },
      ],
    }),
    (ctx) => {
      const { colors, r } = sampleCount(ctx);
      const n = ctx.cond;
      const cols = n <= 10 ? 5 : 10;
      const rows = Math.ceil(n / cols);
      const W = 340;
      const H = 40 + rows * 34;
      return {
        id: 'count',
        kind: 'tap',
        title: 'Count the red beads',
        instruction: `Your scoop of ${n} beads is on the tray. Tap every red (burgundy) bead to tick it, then press Done.`,
        why: 'Counting errors are measurement errors. They add to the sampling variability you are trying to study.',
        width: W,
        height: H,
        targetName: 'red beads',
        background: <rect x="4" y="4" width={W - 8} height={H - 8} rx="10" fill="#ebe2d0" stroke="#292723" strokeWidth="1.4" />,
        items: colors.map((red, i) => ({
          x: 30 + (i % cols) * ((W - 60) / Math.max(1, cols - 1)) + (r() - 0.5) * 8,
          y: 28 + Math.floor(i / cols) * 34 + (r() - 0.5) * 8,
          r: 11,
          fill: red ? RED : OTHERS[Math.floor(r() * 3)],
          isTarget: red,
        })),
      };
    },
    (ctx) => {
      const k = ctx.results.count?.value ?? 0;
      return {
        id: 'phat',
        kind: 'read',
        title: 'Compute p̂',
        instruction: `You counted ${k} red beads out of ${ctx.cond}. Enter the sample proportion p̂ as a decimal.`,
        why: 'p̂ = (number of successes) / n is a statistic: it describes this sample and changes from sample to sample. p is the parameter, fixed but unknown.',
        art: (
          <div className="pk-formula">
            p̂ = {k} / {ctx.cond} = ?
          </div>
        ),
        truth: k / ctx.cond,
        tolerance: 0.005,
        unit: 'proportion',
      };
    },
  ],
  outcome: (ctx) => {
    const k = ctx.results.count?.value ?? 0;
    const phat = k / ctx.cond;
    return {
      row: { n: ctx.cond, red: k, phat },
      headline: (
        <p style={{ margin: 0 }}>
          Your sample of {ctx.cond} gave <strong>p̂ = {phat.toFixed(2)}</strong>. Is that the true proportion? You can’t tell from one sample. Collect more (or add classmates’ samples below) and look at how p̂ varies.
        </p>
      ),
    };
  },
  columns: [
    { key: 'red', label: 'Red counted', digits: 0 },
    { key: 'phat', label: 'p̂', digits: 3 },
  ],
  extras: (runs, add) => <Extras runs={runs} add={add} />,
});

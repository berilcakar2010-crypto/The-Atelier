import { useMemo, useRef, useState } from 'react';
import { Plot, pathFrom, sample as sampleFn } from '../components/Plot';
import { Slider } from '../components/ui';
import { fmt, histogram, mean, normalPdf, randNormal, sd } from '../lib/stats';
import type { SimProps } from './types';

interface Population {
  id: string;
  label: string;
  mu: number;
  sigma: number;
  range: [number, number];
  draw: () => number;
  pdf: (x: number) => number;
  note: string;
}

const POPULATIONS: Population[] = [
  {
    id: 'uniform',
    label: 'Uniform (0, 10)',
    mu: 5,
    sigma: 10 / Math.sqrt(12),
    range: [0, 10],
    draw: () => Math.random() * 10,
    pdf: (x) => (x >= 0 && x <= 10 ? 0.1 : 0),
    note: 'Symmetric, no tails: x̄ looks normal very quickly.',
  },
  {
    id: 'exp',
    label: 'Exponential (mean 4)',
    mu: 4,
    sigma: 4,
    range: [0, 20],
    draw: () => -4 * Math.log(1 - Math.random()),
    pdf: (x) => (x >= 0 ? Math.exp(-x / 4) / 4 : 0),
    note: 'Strongly right-skewed: x̄ needs a larger n before it looks normal.',
  },
  {
    id: 'bimodal',
    label: 'Bimodal mixture',
    mu: 5,
    sigma: Math.sqrt(0.64 + 9),
    range: [0, 10],
    draw: () => (Math.random() < 0.5 ? randNormal(2, 0.8) : randNormal(8, 0.8)),
    pdf: (x) => 0.5 * normalPdf(x, 2, 0.8) + 0.5 * normalPdf(x, 8, 0.8),
    note: 'Two peaks and almost no values near the mean, yet x̄ still becomes normal.',
  },
  {
    id: 'bernoulli',
    label: 'Bernoulli (p = 0.3)',
    mu: 0.3,
    sigma: Math.sqrt(0.3 * 0.7),
    range: [0, 1],
    draw: () => (Math.random() < 0.3 ? 1 : 0),
    pdf: () => 0,
    note: 'Values are only 0 or 1; x̄ is the sample proportion p̂.',
  },
];

const BINS = 40;

export function CLTSampling({ onInteract, onRecord }: SimProps) {
  const [pid, setPid] = useState('exp');
  const pop = POPULATIONS.find((p) => p.id === pid)!;
  const [n, setN] = useState(5);
  const [means, setMeans] = useState<number[]>([]);
  const [last, setLast] = useState<number[]>([]);
  const interacted = useRef(false);
  const touch = () => {
    if (!interacted.current) {
      interacted.current = true;
      onInteract();
    }
  };

  const se = pop.sigma / Math.sqrt(n);
  const draw = (k: number) => {
    touch();
    const out: number[] = [];
    let lastSample: number[] = [];
    for (let j = 0; j < k; j++) {
      const smp = Array.from({ length: n }, pop.draw);
      out.push(mean(smp));
      if (j === k - 1) lastSample = smp;
    }
    setMeans((m) => [...m, ...out].slice(-20000));
    setLast(lastSample);
  };
  const reset = () => {
    setMeans([]);
    setLast([]);
  };

  // Display window for x̄: ±4.5 SE around μ, clipped to the population range.
  const lo = Math.max(pop.range[0], pop.mu - 4.5 * se);
  const hi = Math.min(pop.range[1], pop.mu + 4.5 * se);
  const counts = useMemo(() => histogram(means, lo, hi, BINS), [means, lo, hi]);
  const bw = (hi - lo) / BINS;
  const densities = counts.map((c) => (means.length ? c / (means.length * bw) : 0));
  const peak = Math.max(normalPdf(pop.mu, pop.mu, se), ...densities) * 1.12;

  const within = (k: number) => (means.length ? means.filter((x) => Math.abs(x - pop.mu) <= k * se).length / means.length : NaN);

  const record = () => {
    const csv = ['bin start,bin end,count,observed density,normal density', ...counts.map((c, i) => {
      const a = lo + i * bw;
      return `${fmt(a)},${fmt(a + bw)},${c},${fmt(densities[i])},${fmt(normalPdf(a + bw / 2, pop.mu, se))}`;
    })].join('\n');
    onRecord({
      title: `Sampling distribution of x̄: ${pop.label}, n = ${n}`,
      params: { population: pop.label, n, 'number of samples': means.length },
      csv,
      observations: `Mean of x̄ values ${fmt(mean(means))} (theory ${fmt(pop.mu)}); SD of x̄ values ${fmt(sd(means))} (theory σ/√n = ${fmt(se)}). Within ±1 SE: ${fmt(within(1) * 100, 1)}% (normal: 68.3%); within ±2 SE: ${fmt(within(2) * 100, 1)}% (normal: 95.4%).`,
      calculations: `σ = ${fmt(pop.sigma)}, n = ${n}, σ/√n = ${fmt(se)}.`,
    });
  };

  return (
    <div className="lab-bench">
      <div className="stack">
        <div className="panel stack" style={{ gap: '0.6rem' }}>
          <h4 style={{ margin: 0 }}>Population</h4>
          {POPULATIONS.map((p) => (
            <label key={p.id} className="checkbox">
              <input
                type="radio"
                name="pop"
                checked={pid === p.id}
                onChange={() => {
                  touch();
                  setPid(p.id);
                  reset();
                }}
              />
              {p.label}
            </label>
          ))}
          <p className="tiny muted" style={{ margin: 0 }}>
            {pop.note}
          </p>
          <Plot xDomain={pop.range} yDomain={[0, pop.id === 'bernoulli' ? 1 : Math.max(...sampleFn(pop.pdf, ...pop.range, 100).map((p) => p[1])) * 1.15]} width={280} height={150} grid={false} ariaLabel="Population distribution" xTicks={pop.id === 'bernoulli' ? [0, 1] : undefined} yTicks={[]}>
            {(s) =>
              pop.id === 'bernoulli' ? (
                <>
                  <rect x={s.x(0) - 8} y={s.y(0.7)} width="16" height={s.y(0) - s.y(0.7)} fill="url(#hatch)" stroke="#292723" />
                  <rect x={s.x(1) - 8} y={s.y(0.3)} width="16" height={s.y(0) - s.y(0.3)} fill="url(#hatch)" stroke="#292723" />
                </>
              ) : (
                <path d={`${pathFrom(sampleFn(pop.pdf, ...pop.range, 160), s)} L${s.x(pop.range[1])} ${s.y(0)} L${s.x(pop.range[0])} ${s.y(0)} Z`} fill="url(#hatch-light)" stroke="#292723" strokeWidth="1.6" />
              )
            }
          </Plot>
          <div className="small">
            μ = {fmt(pop.mu)} &nbsp; σ = {fmt(pop.sigma)}
          </div>
        </div>
        <div className="panel stack" style={{ gap: '0.6rem' }}>
          <Slider
            label="Sample size n"
            value={n}
            min={1}
            max={100}
            step={1}
            onChange={(v) => {
              touch();
              setN(v);
              reset();
            }}
          />
          <div className="row">
            <button className="btn primary" onClick={() => draw(1)}>
              Draw 1 sample
            </button>
            <button className="btn" onClick={() => draw(100)}>
              ×100
            </button>
            <button className="btn" onClick={() => draw(1000)}>
              ×1000
            </button>
          </div>
          <button className="btn ghost small" onClick={reset} disabled={!means.length}>
            Reset
          </button>
        </div>
      </div>
      <div className="stack">
        <Plot xDomain={[lo, hi]} yDomain={[0, peak]} xLabel="sample mean x̄" yLabel="density" ariaLabel="Histogram of sample means with normal curve" yTicks={[]}>
          {(s) => (
            <>
              {densities.map((d, i) => (d > 0 ? <rect key={i} x={s.x(lo + i * bw)} y={s.y(d)} width={s.x(lo + bw) - s.x(lo)} height={s.y(0) - s.y(d)} fill="url(#hatch-burgundy)" stroke="#292723" strokeWidth="0.8" /> : null))}
              <path d={pathFrom(sampleFn((x) => normalPdf(x, pop.mu, se), lo, hi, 200), s)} fill="none" stroke="#292723" strokeWidth="2.2" />
              <line x1={s.x(pop.mu)} x2={s.x(pop.mu)} y1={s.y(0)} y2={s.y(peak)} stroke="#858B72" strokeDasharray="4 4" />
              {last.length > 0 && <line x1={s.x(mean(last))} x2={s.x(mean(last))} y1={s.y(0)} y2={s.y(peak * 0.25)} stroke="#C4A47C" strokeWidth="3" />}
            </>
          )}
        </Plot>
        <div className="legend">
          <span>
            <svg width="14" height="12"><rect width="14" height="12" fill="url(#hatch-burgundy)" stroke="#292723" /></svg> observed x̄ values
          </span>
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#292723" strokeWidth="2.2" /></svg> normal model N(μ, σ/√n)
          </span>
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#C4A47C" strokeWidth="3" /></svg> latest sample's mean
          </span>
        </div>
        <div className="readout">
          <div>
            <div className="k">samples drawn</div>
            <div className="v">{means.length}</div>
          </div>
          <div>
            <div className="k">mean of x̄ (theory μ)</div>
            <div className="v">
              {fmt(mean(means), 3)} ({fmt(pop.mu, 3)})
            </div>
          </div>
          <div>
            <div className="k">SD of x̄ (theory σ/√n)</div>
            <div className="v">
              {fmt(sd(means), 3)} ({fmt(se, 3)})
            </div>
          </div>
          <div>
            <div className="k">within ±2 SE (normal 95.4%)</div>
            <div className="v">{Number.isFinite(within(2)) ? `${fmt(within(2) * 100, 1)}%` : '—'}</div>
          </div>
        </div>
        <div className="panel">
          <div className="row between">
            <h4 style={{ margin: 0 }}>Latest sample</h4>
            <button className="btn small" onClick={record} disabled={means.length < 2}>
              Record in notebook
            </button>
          </div>
          <p className="small mono" style={{ wordBreak: 'break-word', margin: '0.4rem 0 0' }}>
            {last.length ? last.map((x) => fmt(x, 2)).join(', ') : 'Draw a sample to see its values.'}
          </p>
        </div>
      </div>
    </div>
  );
}

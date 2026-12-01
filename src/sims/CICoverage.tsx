import { useRef, useState } from 'react';
import { Plot } from '../components/Plot';
import { Slider } from '../components/ui';
import { binomialSample, fmt, normalQuantile } from '../lib/stats';
import type { SimProps } from './types';

interface Interval {
  phat: number;
  lo: number;
  hi: number;
  hit: boolean;
}

type Method = 'wald' | 'plus4';

export function CICoverage({ onInteract, onRecord }: SimProps) {
  const [p, setP] = useState(0.4);
  const [n, setN] = useState(50);
  const [conf, setConf] = useState(0.95);
  const [method, setMethod] = useState<Method>('wald');
  const [list, setList] = useState<Interval[]>([]);
  const interacted = useRef(false);
  const touch = () => {
    if (!interacted.current) {
      interacted.current = true;
      onInteract();
    }
  };
  const z = normalQuantile(1 - (1 - conf) / 2);

  const make = (): Interval => {
    const x = binomialSample(n, p);
    const phat = x / n;
    const [pc, nc] = method === 'plus4' ? [(x + 2) / (n + 4), n + 4] : [phat, n];
    const me = z * Math.sqrt((pc * (1 - pc)) / nc);
    const lo = pc - me;
    const hi = pc + me;
    return { phat, lo, hi, hit: lo <= p && p <= hi };
  };
  const gen = (k: number) => {
    touch();
    setList((l) => [...l, ...Array.from({ length: k }, make)].slice(-5000));
  };
  const reset = () => setList([]);

  const shown = list.slice(-50);
  const hits = list.filter((i) => i.hit).length;
  const coverage = list.length ? hits / list.length : NaN;
  const largeCounts = n * p >= 10 && n * (1 - p) >= 10;

  const record = () => {
    const csv = ['interval,p̂,lower,upper,captured p', ...list.slice(-200).map((iv, i) => `${i + 1},${fmt(iv.phat)},${fmt(iv.lo)},${fmt(iv.hi)},${iv.hit ? 'yes' : 'no'}`)].join('\n');
    onRecord({
      title: `Coverage of ${Math.round(conf * 100)}% ${method === 'wald' ? 'Wald' : 'plus-four'} intervals (p = ${p}, n = ${n})`,
      params: { 'true p': p, n, 'confidence level': conf, method, intervals: list.length },
      csv,
      observations: `${hits} of ${list.length} intervals captured p: observed coverage ${fmt(coverage * 100, 1)}% vs nominal ${Math.round(conf * 100)}%.`,
      calculations: `z* = ${fmt(z, 4)}. Large-counts condition (np ≥ 10 and n(1−p) ≥ 10): ${largeCounts ? 'met' : 'NOT met'}.`,
    });
  };

  return (
    <div className="lab-bench">
      <div className="stack">
        <div className="panel stack" style={{ gap: '0.7rem' }}>
          <h4 style={{ margin: 0 }}>Population and method</h4>
          <Slider label="True proportion p (hidden in real life)" value={p} min={0.01} max={0.99} step={0.01} onChange={(v) => { touch(); setP(v); reset(); }} />
          <Slider label="Sample size n" value={n} min={5} max={500} step={5} onChange={(v) => { touch(); setN(v); reset(); }} />
          <label className="field">
            <span>Confidence level</span>
            <select value={conf} onChange={(e) => { touch(); setConf(Number(e.target.value)); reset(); }}>
              {[0.8, 0.9, 0.95, 0.99].map((c) => (
                <option key={c} value={c}>
                  {Math.round(c * 100)}%
                </option>
              ))}
            </select>
          </label>
          <div className="btn-group" role="group" aria-label="Interval method">
            <button className={`btn small ${method === 'wald' ? 'on' : ''}`} onClick={() => { setMethod('wald'); reset(); }}>
              Wald (AP formula)
            </button>
            <button className={`btn small ${method === 'plus4' ? 'on' : ''}`} onClick={() => { setMethod('plus4'); reset(); }}>
              Plus-four
            </button>
          </div>
          {!largeCounts && <div className="notice warn small">Large-counts condition fails (np = {fmt(n * p, 1)}, n(1−p) = {fmt(n * (1 - p), 1)}). Watch what happens to coverage.</div>}
        </div>
        <div className="row">
          <button className="btn primary" onClick={() => gen(1)}>
            1 sample
          </button>
          <button className="btn" onClick={() => gen(20)}>
            ×20
          </button>
          <button className="btn" onClick={() => gen(500)}>
            ×500
          </button>
          <button className="btn ghost" onClick={reset} disabled={!list.length}>
            Reset
          </button>
        </div>
      </div>
      <div className="stack">
        <Plot xDomain={[0, 1]} yDomain={[0, 51]} xLabel="proportion" yLabel="most recent 50 intervals" ariaLabel="Confidence intervals relative to the true proportion" yTicks={[]} height={400}>
          {(s) => (
            <>
              {shown.map((iv, i) => (
                <g key={i}>
                  <line x1={s.x(Math.max(0, iv.lo))} x2={s.x(Math.min(1, iv.hi))} y1={s.y(i + 1)} y2={s.y(i + 1)} stroke={iv.hit ? '#292723' : '#74313D'} strokeWidth={iv.hit ? 1.4 : 2.4} />
                  <circle cx={s.x(iv.phat)} cy={s.y(i + 1)} r="2.2" fill={iv.hit ? '#292723' : '#74313D'} />
                </g>
              ))}
              <line x1={s.x(p)} x2={s.x(p)} y1={s.y(0)} y2={s.y(51)} stroke="#858B72" strokeWidth="2" strokeDasharray="5 4" />
            </>
          )}
        </Plot>
        <div className="legend">
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#292723" strokeWidth="1.6" /></svg> interval captures p
          </span>
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#74313D" strokeWidth="2.4" /></svg> interval misses p
          </span>
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#858B72" strokeWidth="2" strokeDasharray="5 4" /></svg> true p
          </span>
        </div>
        <div className="readout">
          <div>
            <div className="k">intervals</div>
            <div className="v">{list.length}</div>
          </div>
          <div>
            <div className="k">captured p</div>
            <div className="v">{hits}</div>
          </div>
          <div>
            <div className="k">observed coverage</div>
            <div className="v">{Number.isFinite(coverage) ? `${fmt(coverage * 100, 1)}%` : '—'}</div>
          </div>
          <div>
            <div className="k">nominal</div>
            <div className="v">{Math.round(conf * 100)}%</div>
          </div>
          <div>
            <div className="k">z*</div>
            <div className="v">{fmt(z, 3)}</div>
          </div>
        </div>
        <div className="row">
          <button className="btn small" onClick={record} disabled={!list.length}>
            Record in notebook
          </button>
        </div>
      </div>
    </div>
  );
}

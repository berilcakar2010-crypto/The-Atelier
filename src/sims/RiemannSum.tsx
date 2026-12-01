import { useMemo, useRef, useState } from 'react';
import { TeX } from '../components/Markdown';
import { Plot, pathFrom, sample } from '../components/Plot';
import { Slider } from '../components/ui';
import { fmt } from '../lib/stats';
import { CALC_FUNCTIONS } from './calcFunctions';
import type { SimProps } from './types';

type Method = 'left' | 'right' | 'mid' | 'trap';
const METHODS: { id: Method; label: string }[] = [
  { id: 'left', label: 'Left' },
  { id: 'right', label: 'Right' },
  { id: 'mid', label: 'Midpoint' },
  { id: 'trap', label: 'Trapezoid' },
];

export function riemann(f: (x: number) => number, a: number, b: number, n: number, m: Method): number {
  const dx = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) {
    const x0 = a + i * dx;
    const x1 = x0 + dx;
    if (m === 'left') s += f(x0);
    else if (m === 'right') s += f(x1);
    else if (m === 'mid') s += f((x0 + x1) / 2);
    else s += (f(x0) + f(x1)) / 2;
  }
  return s * dx;
}

export function RiemannSum({ onInteract, onRecord }: SimProps) {
  const [fid, setFid] = useState('x2');
  const fn = CALC_FUNCTIONS.find((c) => c.id === fid)!;
  const [a, setA] = useState(0);
  const [b, setB] = useState(2);
  const [n, setN] = useState(4);
  const [m, setM] = useState<Method>('left');
  const interacted = useRef(false);
  const touch = () => {
    if (!interacted.current) {
      interacted.current = true;
      onInteract();
    }
  };

  const [lo, hi] = fn.domain;
  const A = Math.max(lo, Math.min(a, b - 0.1));
  const B = Math.min(hi, Math.max(b, A + 0.1));
  const approx = riemann(fn.f, A, B, n, m);
  const exact = fn.F(B) - fn.F(A);
  const dx = (B - A) / n;

  const table = useMemo(
    () =>
      [2, 4, 8, 16, 32, 64, 128].map((k) => ({
        n: k,
        vals: METHODS.map((mm) => riemann(fn.f, A, B, k, mm.id) - exact),
      })),
    [fn, A, B, exact],
  );

  const record = () => {
    const csv = ['n,' + METHODS.map((x) => `${x.label} error`).join(','), ...table.map((r) => `${r.n},${r.vals.map((v) => fmt(v, 6)).join(',')}`)].join('\n');
    onRecord({
      title: `Riemann sums for f(x) = ${fn.tex} on [${A}, ${B}]`,
      params: { function: fn.tex, a: A, b: B, n, method: m },
      csv,
      observations: 'Error of each method as n doubles (see table).',
      calculations: `Exact integral = F(b) − F(a) = ${fmt(exact, 6)}. ${m} sum with n = ${n}: ${fmt(approx, 6)} (error ${fmt(approx - exact, 6)}).`,
    });
  };

  return (
    <div className="lab-bench">
      <div className="stack">
        <div className="panel stack" style={{ gap: '0.7rem' }}>
          <h4 style={{ margin: 0 }}>Function</h4>
          <div className="row">
            {CALC_FUNCTIONS.map((c) => (
              <button
                key={c.id}
                className={`btn small ${c.id === fid ? 'primary' : ''}`}
                onClick={() => {
                  touch();
                  setFid(c.id);
                  setA(Math.max(c.domain[0], 0));
                  setB(Math.min(c.domain[1], 2));
                }}
              >
                <TeX tex={c.tex} />
              </button>
            ))}
          </div>
          <Slider label="a (left end)" value={A} min={lo} max={hi - 0.1} step={0.1} onChange={(v) => { touch(); setA(v); }} format={(v) => v.toFixed(1)} />
          <Slider label="b (right end)" value={B} min={lo + 0.1} max={hi} step={0.1} onChange={(v) => { touch(); setB(v); }} format={(v) => v.toFixed(1)} />
          <Slider label="n (subintervals)" value={n} min={1} max={100} step={1} onChange={(v) => { touch(); setN(v); }} />
          <div className="btn-group" role="group" aria-label="Method">
            {METHODS.map((x) => (
              <button key={x.id} className={`btn small ${m === x.id ? 'on' : ''}`} onClick={() => { touch(); setM(x.id); }}>
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="readout" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div>
              <div className="k">Δx</div>
              <div className="v">{fmt(dx)}</div>
            </div>
            <div>
              <div className="k">{m} sum</div>
              <div className="v">{fmt(approx, 5)}</div>
            </div>
            <div>
              <div className="k">exact ∫</div>
              <div className="v" style={{ color: '#74313D' }}>
                {fmt(exact, 5)}
              </div>
            </div>
            <div>
              <div className="k">error</div>
              <div className="v">{fmt(approx - exact, 5)}</div>
            </div>
          </div>
          <p className="tiny muted" style={{ margin: '0.5rem 0 0' }}>
            <TeX tex={`\\int_{${fmt(A, 2)}}^{${fmt(B, 2)}} ${fn.tex}\\,dx = F(b)-F(a)`} /> — exact value shown for comparison.
          </p>
        </div>
      </div>
      <div className="stack">
        <Plot xDomain={fn.domain} yDomain={fn.yRange} xLabel="x" yLabel="f(x)" ariaLabel="Riemann sum rectangles">
          {(s) => (
            <>
              {Array.from({ length: n }, (_, i) => {
                const x0 = A + i * dx;
                const x1 = x0 + dx;
                const fill = fn.f(x0 + dx / 2) >= 0 ? 'url(#hatch-light)' : 'url(#hatch-burgundy)';
                if (m === 'trap') {
                  return <path key={i} d={`M${s.x(x0)} ${s.y(0)} L${s.x(x0)} ${s.y(fn.f(x0))} L${s.x(x1)} ${s.y(fn.f(x1))} L${s.x(x1)} ${s.y(0)} Z`} fill={fill} stroke="#292723" strokeWidth={n > 40 ? 0.5 : 1.1} />;
                }
                const hgt = m === 'left' ? fn.f(x0) : m === 'right' ? fn.f(x1) : fn.f((x0 + x1) / 2);
                const top = Math.min(s.y(hgt), s.y(0));
                return <rect key={i} x={s.x(x0)} y={top} width={s.x(x1) - s.x(x0)} height={Math.abs(s.y(hgt) - s.y(0))} fill={fill} stroke="#292723" strokeWidth={n > 40 ? 0.5 : 1.1} />;
              })}
              <path d={pathFrom(sample(fn.f, ...fn.domain), s)} fill="none" stroke="#74313D" strokeWidth="2.4" />
            </>
          )}
        </Plot>
        <p className="tiny muted" style={{ margin: 0 }}>
          Hatched burgundy pieces lie below the axis and count negatively: a Riemann sum estimates net (signed) accumulation.
        </p>
        <div className="panel">
          <div className="row between">
            <h4 style={{ margin: 0 }}>Convergence: error as n doubles</h4>
            <button className="btn small" onClick={record}>
              Record in notebook
            </button>
          </div>
          <div className="table-scroll">
            <table className="data">
              <thead>
                <tr>
                  <th>n</th>
                  {METHODS.map((x) => (
                    <th key={x.id}>{x.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.map((r) => (
                  <tr key={r.n}>
                    <td>{r.n}</td>
                    {r.vals.map((v, i) => (
                      <td key={i}>{fmt(v, 6)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="tiny muted" style={{ marginTop: '0.5rem' }}>
            Compare successive rows: left/right errors roughly halve, midpoint/trapezoid errors roughly quarter.
          </p>
        </div>
      </div>
    </div>
  );
}

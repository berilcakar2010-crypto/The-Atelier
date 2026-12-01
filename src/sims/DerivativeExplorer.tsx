import { useRef, useState } from 'react';
import { TeX } from '../components/Markdown';
import { Plot, pathFrom, sample, type Scales } from '../components/Plot';
import { Slider } from '../components/ui';
import { fmt } from '../lib/stats';
import { CALC_FUNCTIONS } from './calcFunctions';
import type { SimProps } from './types';

export function DerivativeExplorer({ onInteract, onRecord }: SimProps) {
  const [fid, setFid] = useState('x2');
  const fn = CALC_FUNCTIONS.find((c) => c.id === fid)!;
  const [a, setA] = useState(1);
  const [h, setH] = useState(1);
  const [showDeriv, setShowDeriv] = useState(false);
  const dragging = useRef(false);
  const scales = useRef<Scales | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const interacted = useRef(false);
  const touch = () => {
    if (!interacted.current) {
      interacted.current = true;
      onInteract();
    }
  };

  const [lo, hi] = fn.domain;
  const clampA = (v: number) => Math.min(hi - 0.05, Math.max(lo + (fn.id === 'sqrt' ? 0.05 : 0), v));
  const fa = fn.f(a);
  const q = (fn.f(a + h) - fa) / h;
  const exact = fn.df(a);

  const onPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging.current || !scales.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * scales.current.w;
    touch();
    setA(Number(clampA(scales.current.invX(px)).toFixed(2)));
  };

  const hs = [1, 0.5, 0.1, 0.01, 0.001, -0.001, -0.01, -0.1];

  const record = () => {
    const csv = ['h,difference quotient,f′(a),error', ...hs.map((hh) => {
      const dq = (fn.f(a + hh) - fa) / hh;
      return `${hh},${fmt(dq, 6)},${fmt(exact, 6)},${fmt(dq - exact, 6)}`;
    })].join('\n');
    onRecord({
      title: `Difference quotients of f(x) = ${fn.tex} at a = ${a}`,
      params: { function: fn.tex, a, h },
      csv,
      observations: `As h → 0 from either side, the difference quotient approaches ${fmt(exact, 4)}.`,
      calculations: `f(a) = ${fmt(fa, 4)}; f′(a) = ${fmt(exact, 4)}; for h = ${h}: (f(a+h) − f(a))/h = ${fmt(q, 4)}.`,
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
                  setA(c.id === 'sqrt' ? 1 : c.id === 'sin' ? 1 : 1);
                }}
              >
                <TeX tex={`f(x)=${c.tex}`} />
              </button>
            ))}
          </div>
          <Slider label={<>point <TeX tex="a" /></>} value={a} min={lo + (fn.id === 'sqrt' ? 0.05 : 0)} max={hi - 0.05} step={0.01} onChange={(v) => { touch(); setA(v); }} />
          <Slider label={<>step <TeX tex="h" /> (drag towards 0)</>} value={h} min={-2} max={2} step={0.01} onChange={(v) => { touch(); setH(Math.abs(v) < 0.005 ? 0.01 : v); }} />
          <label className="checkbox">
            <input type="checkbox" checked={showDeriv} onChange={(e) => setShowDeriv(e.target.checked)} /> Overlay the derivative function f′
          </label>
          <p className="tiny muted" style={{ margin: 0 }}>
            Tip: drag the burgundy point along the curve.
          </p>
        </div>
        <div className="panel">
          <div className="readout" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div>
              <div className="k">f(a)</div>
              <div className="v">{fmt(fa)}</div>
            </div>
            <div>
              <div className="k">secant slope</div>
              <div className="v">{fmt(q)}</div>
            </div>
            <div>
              <div className="k">f′(a) exact</div>
              <div className="v" style={{ color: '#74313D' }}>
                {fmt(exact)}
              </div>
            </div>
            <div>
              <div className="k">error</div>
              <div className="v">{fmt(q - exact)}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="stack">
        <Plot
          xDomain={fn.domain}
          yDomain={fn.yRange}
          xLabel="x"
          yLabel="y"
          ariaLabel="Function with secant and tangent lines"
          svgProps={{
            ref: (el: SVGSVGElement | null) => {
              svgRef.current = el;
            },
            onPointerMove: onPointer,
            onPointerUp: () => (dragging.current = false),
            onPointerLeave: () => (dragging.current = false),
            style: { touchAction: 'none' },
          }}
        >
          {(s) => {
            scales.current = s;
            const line = (m: number, x0: number, y0: number) => pathFrom([[lo, y0 + m * (lo - x0)], [hi, y0 + m * (hi - x0)]], s);
            return (
              <>
                {showDeriv && <path d={pathFrom(sample(fn.df, lo, hi), s)} fill="none" stroke="#858B72" strokeWidth="1.8" strokeDasharray="6 4" />}
                <path d={pathFrom(sample(fn.f, lo, hi), s)} fill="none" stroke="#292723" strokeWidth="2.4" />
                <path d={line(q, a, fa)} stroke="#C4A47C" strokeWidth="1.8" />
                <path d={line(exact, a, fa)} stroke="#74313D" strokeWidth="2" />
                <line x1={s.x(a)} x2={s.x(a + h)} y1={s.y(fa)} y2={s.y(fa)} stroke="#292723" strokeDasharray="3 3" />
                <line x1={s.x(a + h)} x2={s.x(a + h)} y1={s.y(fa)} y2={s.y(fn.f(a + h))} stroke="#292723" strokeDasharray="3 3" />
                <text x={(s.x(a) + s.x(a + h)) / 2} y={s.y(fa) + 14} textAnchor="middle">
                  h
                </text>
                <circle cx={s.x(a + h)} cy={s.y(fn.f(a + h))} r="5" fill="url(#hatch-fine)" stroke="#292723" strokeWidth="1.4" />
                <circle
                  cx={s.x(a)}
                  cy={s.y(fa)}
                  r="8"
                  fill="#74313D"
                  stroke="#292723"
                  strokeWidth="1.5"
                  style={{ cursor: 'ew-resize' }}
                  onPointerDown={(e) => {
                    (e.target as Element).setPointerCapture?.(e.pointerId);
                    dragging.current = true;
                  }}
                />
              </>
            );
          }}
        </Plot>
        <div className="legend">
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#C4A47C" strokeWidth="2" /></svg> secant through a and a + h
          </span>
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#74313D" strokeWidth="2" /></svg> tangent (slope f′(a))
          </span>
          {showDeriv && (
            <span>
              <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#858B72" strokeWidth="2" strokeDasharray="6 4" /></svg> f′(x)
            </span>
          )}
        </div>
        <div className="panel">
          <div className="row between">
            <h4 style={{ margin: 0 }}>The limit, numerically</h4>
            <button className="btn small" onClick={record}>
              Record in notebook
            </button>
          </div>
          <div className="table-scroll">
            <table className="data">
              <thead>
                <tr>
                  <th>h</th>
                  <th>(f(a+h) − f(a)) / h</th>
                  <th>error vs f′(a)</th>
                </tr>
              </thead>
              <tbody>
                {hs.map((hh) => {
                  const dq = (fn.f(a + hh) - fa) / hh;
                  return (
                    <tr key={hh}>
                      <td>{hh}</td>
                      <td>{fmt(dq, 6)}</td>
                      <td>{fmt(dq - exact, 6)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="tiny muted" style={{ marginTop: '0.5rem' }}>
            Errors shrink roughly in proportion to h for these smooth functions: evidence, not proof, of the limit. The proof is the algebra in the lesson.
          </p>
        </div>
      </div>
    </div>
  );
}

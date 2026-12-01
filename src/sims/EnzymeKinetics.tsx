import { useMemo, useRef, useState } from 'react';
import { Plot, pathFrom, sample } from '../components/Plot';
import { Slider } from '../components/ui';
import { fmt, randNormal } from '../lib/stats';
import type { SimProps } from './types';

/**
 * Idealised enzyme kinetics. Michaelis–Menten in [S]; competitive and pure
 * noncompetitive inhibition; Vmax scaled by bell-shaped temperature and pH
 * factors. The temperature/pH factors are illustrative, not fitted to data.
 */

export interface EnzymeParams {
  enzyme: number; // relative [E]
  km: number; // mM
  temp: number; // °C
  ph: number;
  compI: number; // mM
  nonI: number; // mM
}

const KCAT_VMAX = 100; // µmol/min at [E] = 1, optimum conditions
const KI_COMP = 1; // mM
const KI_NON = 2; // mM
const T_OPT = 37;
const PH_OPT = 7.2;

export function tempFactor(T: number) {
  // Rises roughly two-fold per 10 °C below the optimum (Q10 ≈ 2), collapses above it.
  if (T <= T_OPT) return Math.pow(2, (T - T_OPT) / 10);
  return Math.exp(-(((T - T_OPT) / 7) ** 2));
}

export function phFactor(pH: number) {
  return Math.exp(-(((pH - PH_OPT) / 1.4) ** 2));
}

export function kinetics(p: EnzymeParams) {
  const vmax = (KCAT_VMAX * p.enzyme * tempFactor(p.temp) * phFactor(p.ph)) / (1 + p.nonI / KI_NON);
  const kmApp = p.km * (1 + p.compI / KI_COMP);
  return { vmax, kmApp, rate: (s: number) => (vmax * s) / (kmApp + s) };
}

type IV = 'substrate' | 'temperature' | 'ph';
interface Trial {
  x: number;
  v: number;
  /** Model value under the conditions at the time of the trial. */
  m: number;
}

export function EnzymeKinetics({ onInteract, onRecord }: SimProps) {
  const [p, setP] = useState<EnzymeParams>({ enzyme: 1, km: 2, temp: 37, ph: 7.2, compI: 0, nonI: 0 });
  const [iv, setIv] = useState<IV>('substrate');
  const [s, setS] = useState(5);
  const [trials, setTrials] = useState<Trial[]>([]);
  const interacted = useRef(false);
  const touch = () => {
    if (!interacted.current) {
      interacted.current = true;
      onInteract();
    }
  };
  const set = (k: keyof EnzymeParams) => (v: number) => {
    touch();
    setP((o) => ({ ...o, [k]: v }));
  };

  const k = useMemo(() => kinetics(p), [p]);
  const base = useMemo(() => kinetics({ ...p, temp: T_OPT, ph: PH_OPT, compI: 0, nonI: 0 }), [p]);

  const curve = (q: EnzymeParams, x: number) => {
    if (iv === 'substrate') return kinetics(q).rate(x);
    if (iv === 'temperature') return kinetics({ ...q, temp: x }).rate(s);
    return kinetics({ ...q, ph: x }).rate(s);
  };
  const xDomain: [number, number] = iv === 'substrate' ? [0, 20] : iv === 'temperature' ? [0, 70] : [2, 12];
  const xLabel = iv === 'substrate' ? '[S]  substrate concentration (mM)' : iv === 'temperature' ? 'temperature (°C)' : 'pH';
  const yMax = Math.max(110 * p.enzyme, 20);

  const measure = (x: number) => {
    const truth = curve(p, x);
    // 3% multiplicative + small additive noise: imitates pipetting and reading error.
    return Math.max(0, truth * (1 + randNormal(0, 0.03)) + randNormal(0, 0.6));
  };
  const runOne = () => {
    touch();
    const x = iv === 'substrate' ? s : iv === 'temperature' ? p.temp : p.ph;
    setTrials((t) => [...t, { x, v: measure(x), m: curve(p, x) }]);
  };
  const runSeries = () => {
    touch();
    const xs = iv === 'substrate' ? [0.5, 1, 2, 4, 6, 10, 15, 20] : iv === 'temperature' ? [5, 15, 25, 35, 40, 45, 50, 60] : [3, 4, 5, 6, 7, 8, 9, 10, 11];
    setTrials(xs.map((x) => ({ x, v: measure(x), m: curve(p, x) })));
  };
  const changeIv = (v: IV) => {
    setIv(v);
    setTrials([]);
  };

  const ivName = iv === 'substrate' ? '[S] (mM)' : iv === 'temperature' ? 'temperature (°C)' : 'pH';
  const record = () => {
    const csv = [`${ivName},initial rate (µmol/min)`, ...trials.map((t) => `${fmt(t.x)},${fmt(t.v, 2)}`)].join('\n');
    onRecord({
      title: `Enzyme activity vs ${iv === 'substrate' ? 'substrate concentration' : iv}`,
      params: { 'relative [E]': p.enzyme, 'Km (mM)': p.km, 'temperature (°C)': p.temp, pH: p.ph, 'competitive [I] (mM)': p.compI, 'noncompetitive [I] (mM)': p.nonI, ...(iv !== 'substrate' ? { '[S] held at (mM)': s } : {}) },
      csv,
      observations: `${trials.length} trials recorded with ${ivName} as the independent variable.`,
      calculations: `Model under these conditions: Vmax(effective) = ${fmt(k.vmax, 2)} µmol/min; apparent Km = ${fmt(k.kmApp, 3)} mM.`,
    });
  };

  return (
    <div className="lab-bench">
      <div className="stack">
        <div className="panel">
          <h4>Independent variable</h4>
          <div className="btn-group" role="group" aria-label="Independent variable">
            {(['substrate', 'temperature', 'ph'] as IV[]).map((v) => (
              <button key={v} className={`btn small ${iv === v ? 'on' : ''}`} onClick={() => changeIv(v)}>
                {v === 'substrate' ? '[S]' : v === 'temperature' ? 'Temp.' : 'pH'}
              </button>
            ))}
          </div>
          <p className="tiny muted" style={{ marginTop: '0.5rem' }}>
            The other conditions below are held constant (controlled) while you vary this one.
          </p>
        </div>
        <div className="panel stack" style={{ gap: '0.7rem' }}>
          <h4 style={{ margin: 0 }}>Conditions</h4>
          {iv !== 'substrate' ? (
            <Slider label="[S] held at (mM)" value={s} min={0.5} max={20} step={0.5} onChange={(v) => { touch(); setS(v); }} />
          ) : (
            <Slider label="[S] for single trial (mM)" value={s} min={0.5} max={20} step={0.5} onChange={(v) => { touch(); setS(v); }} />
          )}
          <Slider label="Enzyme concentration (relative)" value={p.enzyme} min={0.25} max={2} step={0.25} onChange={set('enzyme')} />
          <Slider label="Km of the enzyme (mM)" value={p.km} min={0.5} max={8} step={0.5} onChange={set('km')} />
          {iv !== 'temperature' && <Slider label="Temperature (°C)" value={p.temp} min={0} max={70} step={1} onChange={set('temp')} />}
          {iv !== 'ph' && <Slider label="pH" value={p.ph} min={2} max={12} step={0.1} onChange={set('ph')} format={(v) => v.toFixed(1)} />}
          <Slider label="Competitive inhibitor [I] (mM)" value={p.compI} min={0} max={8} step={0.5} onChange={set('compI')} />
          <Slider label="Noncompetitive inhibitor [I] (mM)" value={p.nonI} min={0} max={8} step={0.5} onChange={set('nonI')} />
        </div>
        <div className="row">
          <button className="btn primary" onClick={runOne}>
            Run one trial
          </button>
          <button className="btn" onClick={runSeries}>
            Run a series
          </button>
          <button className="btn ghost" onClick={() => setTrials([])} disabled={!trials.length}>
            Clear data
          </button>
        </div>
      </div>

      <div className="stack">
        <Plot xDomain={xDomain} yDomain={[0, yMax]} xLabel={xLabel} yLabel="initial rate v₀ (µmol/min)" ariaLabel="Enzyme rate chart">
          {(sc) => (
            <>
              <path d={pathFrom(sample((x) => curve({ ...p, temp: iv === 'temperature' ? p.temp : T_OPT, ph: iv === 'ph' ? p.ph : PH_OPT, compI: 0, nonI: 0 }, x), ...xDomain), sc)} fill="none" stroke="#858B72" strokeWidth="1.6" strokeDasharray="5 4" />
              <path d={pathFrom(sample((x) => curve(p, x), ...xDomain), sc)} fill="none" stroke="#74313D" strokeWidth="2.4" />
              {iv === 'substrate' && (
                <>
                  <line x1={sc.x(0)} x2={sc.x(20)} y1={sc.y(k.vmax)} y2={sc.y(k.vmax)} stroke="#74313D" strokeDasharray="2 4" />
                  <line x1={sc.x(k.kmApp)} x2={sc.x(k.kmApp)} y1={sc.y(0)} y2={sc.y(k.vmax / 2)} stroke="#C4A47C" strokeWidth="1.4" strokeDasharray="3 3" />
                </>
              )}
              {trials.map((t, i) => (
                <g key={i}>
                  <circle cx={sc.x(t.x)} cy={sc.y(t.v)} r="4.5" fill="url(#hatch-fine)" stroke="#292723" strokeWidth="1.4" />
                </g>
              ))}
            </>
          )}
        </Plot>
        <div className="legend">
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#74313D" strokeWidth="2.4" /></svg> model, current conditions
          </span>
          <span>
            <svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="#858B72" strokeWidth="1.6" strokeDasharray="5 4" /></svg> reference: no inhibitor, optimal {iv === 'substrate' ? 'T and pH' : 'other conditions'}
          </span>
          <span>
            <svg width="12" height="12"><circle cx="6" cy="6" r="4.5" fill="url(#hatch-fine)" stroke="#292723" /></svg> measured trials (with noise)
          </span>
        </div>
        <div className="readout">
          <div>
            <div className="k">Vmax (effective)</div>
            <div className="v">{fmt(k.vmax, 2)}</div>
          </div>
          <div>
            <div className="k">Km (apparent)</div>
            <div className="v">{fmt(k.kmApp, 3)} mM</div>
          </div>
          <div>
            <div className="k">v₀ at [S] = {s}</div>
            <div className="v">{fmt(k.rate(s), 2)}</div>
          </div>
          <div>
            <div className="k">Fraction of reference Vmax</div>
            <div className="v">{fmt(k.vmax / base.vmax, 3)}</div>
          </div>
        </div>
        <div className="panel">
          <div className="row between">
            <h4 style={{ margin: 0 }}>Data table</h4>
            <button className="btn small" onClick={record} disabled={!trials.length}>
              Record in notebook
            </button>
          </div>
          {trials.length ? (
            <div className="table-scroll">
              <table className="data">
                <thead>
                  <tr>
                    <th>Trial</th>
                    <th>{ivName}</th>
                    <th>v₀ measured</th>
                    <th>v₀ model</th>
                  </tr>
                </thead>
                <tbody>
                  {trials.map((t, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{fmt(t.x)}</td>
                      <td>{fmt(t.v, 2)}</td>
                      <td>{fmt(t.m, 2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="small muted">No trials yet. Run a single trial or a series; each measurement includes random error, like a real assay.</p>
          )}
        </div>
      </div>
    </div>
  );
}

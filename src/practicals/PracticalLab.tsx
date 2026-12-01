/**
 * Turns a practical definition (conditions + step factories + outcome) into
 * a laboratory component: pick a condition, play the run, collect a data
 * row, build up a data set across runs and record it in the notebook.
 */
import { useEffect, useState, type ComponentType, type ReactNode } from 'react';
import type { SimProps } from '../sims/types';
import { MEDAL_TEXT, medalFor, PracticalRunner, type Medal, type RunCtx, type StepFactory } from './kit';

export interface RunRecord {
  cond: number;
  condLabel: string;
  row: Record<string, number | string>;
  score: number;
  medal: Medal;
  /** Simulated by the app (e.g. classmates), not played by the learner. */
  simulated?: boolean;
}

export interface PracticalDef {
  id: string;
  conditionLabel: string;
  conditions: { value: number; label: string }[];
  intro: ReactNode;
  steps: StepFactory[];
  outcome: (ctx: RunCtx) => { row: Record<string, number | string>; headline: ReactNode };
  columns: { key: string; label: string; digits?: number }[];
  chart?: (runs: RunRecord[]) => ReactNode;
  extras?: (runs: RunRecord[], add: (r: RunRecord[]) => void) => ReactNode;
  analysis?: (runs: RunRecord[]) => ReactNode;
  recordTitle: string;
}

const MEDAL_ICON: Record<Medal, string> = { gold: '★★★', silver: '★★☆', bronze: '★☆☆', none: '☆☆☆' };

function load(id: string): RunRecord[] {
  try {
    const raw = localStorage.getItem(`atelier.practical.${id}`);
    return raw ? (JSON.parse(raw) as RunRecord[]) : [];
  } catch {
    return [];
  }
}
function save(id: string, runs: RunRecord[]) {
  try {
    localStorage.setItem(`atelier.practical.${id}`, JSON.stringify(runs));
  } catch {
    /* storage unavailable: runs live for this visit only */
  }
}

export function bestMedal(id: string): Medal | null {
  const runs = load(id).filter((r) => !r.simulated);
  if (!runs.length) return null;
  const order: Medal[] = ['gold', 'silver', 'bronze', 'none'];
  return order.find((m) => runs.some((r) => r.medal === m)) ?? null;
}

export function makePractical(def: PracticalDef): ComponentType<SimProps> {
  function Practical({ onInteract, onRecord }: SimProps) {
    const [runs, setRuns] = useState<RunRecord[]>(() => load(def.id));
    const [cond, setCond] = useState(def.conditions[0]);
    const [phase, setPhase] = useState<'setup' | 'run' | 'result'>('setup');
    const [lastRun, setLastRun] = useState<{ rec: RunRecord; headline: ReactNode } | null>(null);
    const [runKey, setRunKey] = useState(0);
    useEffect(() => save(def.id, runs), [runs]);

    const add = (rs: RunRecord[]) => setRuns((o) => [...o, ...rs]);

    const finish = (ctx: RunCtx) => {
      const scores = Object.values(ctx.results).map((r) => r.score);
      const avg = scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length);
      const out = def.outcome(ctx);
      const rec: RunRecord = { cond: ctx.cond, condLabel: ctx.condLabel, row: out.row, score: avg, medal: medalFor(avg) };
      add([rec]);
      setLastRun({ rec, headline: out.headline });
      setPhase('result');
    };

    const record = () => {
      const cols = def.columns;
      const csv = ['condition,' + cols.map((c) => c.label).join(',') + ',technique score,source', ...runs.map((r) => [JSON.stringify(r.condLabel), ...cols.map((c) => r.row[c.key] ?? ''), r.score.toFixed(2), r.simulated ? 'simulated' : 'played'].join(','))].join('\n');
      onRecord({
        title: def.recordTitle,
        params: { runs: runs.length, 'played runs': runs.filter((r) => !r.simulated).length },
        csv,
        observations: runs
          .filter((r) => !r.simulated)
          .map((r) => `- ${r.condLabel}: ${cols.map((c) => `${c.label} = ${r.row[c.key]}`).join('; ')} (${MEDAL_TEXT[r.medal]})`)
          .join('\n'),
        calculations: '',
      });
    };

    return (
      <div className="stack pk">
        {phase === 'setup' && (
          <div className="panel pk-setup">
            <div className="small">{def.intro}</div>
            <div className="block-label" style={{ marginTop: '0.8rem' }}>
              {def.conditionLabel}
            </div>
            <div className="pk-conds">
              {def.conditions.map((c) => {
                const n = runs.filter((r) => r.cond === c.value && !r.simulated).length;
                return (
                  <button key={c.value} type="button" className={`pk-cond ${cond.value === c.value ? 'active' : ''}`} onClick={() => setCond(c)}>
                    {c.label}
                    {n > 0 && <span className="tiny"> · {n} run{n > 1 ? 's' : ''}</span>}
                  </button>
                );
              })}
            </div>
            <button
              className="pk-hold"
              style={{ marginTop: '0.8rem' }}
              onClick={() => {
                onInteract();
                setRunKey((k) => k + 1);
                setPhase('run');
              }}
            >
              Start the experiment
            </button>
          </div>
        )}
        {phase === 'run' && <PracticalRunner key={runKey} factories={def.steps} cond={cond.value} condLabel={cond.label} onFinish={finish} onAbort={() => setPhase('setup')} />}
        {phase === 'result' && lastRun && (
          <div className="panel framed pk-result">
            <div className={`pk-medal ${lastRun.rec.medal}`}>
              <span className="pk-stars">{MEDAL_ICON[lastRun.rec.medal]}</span>
              <span>{MEDAL_TEXT[lastRun.rec.medal]}</span>
              <span className="tiny muted">technique {(lastRun.rec.score * 100).toFixed(0)}%</span>
            </div>
            <div className="small">{lastRun.headline}</div>
            <div className="row">
              <button className="btn primary" onClick={() => setPhase('setup')}>
                Run another condition
              </button>
            </div>
          </div>
        )}

        {runs.length > 0 && (
          <section className="panel">
            <div className="panel-title">
              <h3>Your data</h3>
              <span className="tiny muted">{runs.filter((r) => !r.simulated).length} played runs</span>
            </div>
            {def.chart && <div className="pk-chart">{def.chart(runs)}</div>}
            {def.analysis && <div className="small">{def.analysis(runs)}</div>}
            <div className="table-scroll">
              <table className="data small">
                <thead>
                  <tr>
                    <th>{def.conditionLabel}</th>
                    {def.columns.map((c) => (
                      <th key={c.key}>{c.label}</th>
                    ))}
                    <th>Technique</th>
                  </tr>
                </thead>
                <tbody>
                  {runs
                    .map((r, i) => ({ r, i }))
                    .filter(({ r }) => !r.simulated)
                    .map(({ r, i }) => (
                      <tr key={i}>
                        <td>{r.condLabel}</td>
                        {def.columns.map((c) => {
                          const v = r.row[c.key];
                          return <td key={c.key}>{typeof v === 'number' ? v.toFixed(c.digits ?? 2) : v}</td>;
                        })}
                        <td title={MEDAL_TEXT[r.medal]}>{MEDAL_ICON[r.medal]}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            {def.extras && <div style={{ marginTop: '0.6rem' }}>{def.extras(runs, add)}</div>}
            <div className="row" style={{ marginTop: '0.6rem' }}>
              <button className="btn" onClick={record}>
                Save data set to the notebook
              </button>
              <button className="btn ghost small" onClick={() => setRuns([])}>
                Clear data
              </button>
            </div>
          </section>
        )}
      </div>
    );
  }
  Practical.displayName = `Practical(${def.id})`;
  return Practical;
}

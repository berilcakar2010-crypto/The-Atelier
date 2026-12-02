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
  /** A prediction to commit to before the first run; checked once there is enough data. */
  predict?: { question: string; options: string[]; answer: number; explain: ReactNode };
  /** The column summarised as mean ± SD per condition (defaults to the first column). */
  summaryKey?: string;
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
function loadKey(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function saveKey(key: string, v: string) {
  try {
    localStorage.setItem(key, v);
  } catch {
    /* storage unavailable */
  }
}

/** Mean and sample SD of the summary column for each condition that has played runs. */
export function replicateSummary(runs: RunRecord[], key: string) {
  const by = new Map<number, { label: string; v: number[] }>();
  for (const r of runs) {
    if (r.simulated) continue;
    const v = Number(r.row[key]);
    if (!Number.isFinite(v)) continue;
    const e = by.get(r.cond) ?? { label: r.condLabel, v: [] };
    e.v.push(v);
    by.set(r.cond, e);
  }
  return [...by.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([cond, { label, v }]) => {
      const mean = v.reduce((a, b) => a + b, 0) / v.length;
      const sd = v.length > 1 ? Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / (v.length - 1)) : NaN;
      return { cond, label, n: v.length, mean, sd };
    });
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

export function makePractical(def: PracticalDef): ComponentType<SimProps> & { def: PracticalDef } {
  function Practical({ onInteract, onRecord }: SimProps) {
    const [runs, setRuns] = useState<RunRecord[]>(() => load(def.id));
    const [cond, setCond] = useState(def.conditions[0]);
    const [phase, setPhase] = useState<'setup' | 'run' | 'result'>('setup');
    const [lastRun, setLastRun] = useState<{ rec: RunRecord; headline: ReactNode } | null>(null);
    const [runKey, setRunKey] = useState(0);
    const [guess, setGuess] = useState<number | null>(() => {
      const g = loadKey(`atelier.practical.${def.id}.predict`);
      return g === null ? null : Number(g);
    });
    const [saved, setSaved] = useState(() => loadKey(`atelier.practical.${def.id}.saved`) === '1');
    useEffect(() => save(def.id, runs), [runs]);
    const played = runs.filter((r) => !r.simulated);
    const condsDone = new Set(played.map((r) => r.cond));
    const enoughForCheck = condsDone.size >= Math.min(3, def.conditions.length);
    const sumKey = def.summaryKey ?? def.columns[0]?.key;
    const summary = sumKey ? replicateSummary(runs, sumKey) : [];
    const sumCol = def.columns.find((c) => c.key === sumKey);
    const objectives = [
      { text: `Run every condition (${condsDone.size}/${def.conditions.length})`, met: def.conditions.every((c) => condsDone.has(c.value)) },
      { text: 'Repeat one condition 3 times', met: summary.some((x) => x.n >= 3) },
      { text: 'Earn a gold run', met: played.some((r) => r.medal === 'gold') },
      ...(def.predict ? [{ text: 'Commit to a prediction first', met: guess !== null }] : []),
      { text: 'Save a data set to the notebook', met: saved },
    ];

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
      setSaved(true);
      saveKey(`atelier.practical.${def.id}.saved`, '1');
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
            {def.predict && (
              <div className="pk-predict small">
                <div className="block-label">Predict first</div>
                <p style={{ margin: '0 0 0.4rem' }}>{def.predict.question}</p>
                <div className="pk-conds">
                  {def.predict.options.map((o, k) => (
                    <button
                      key={k}
                      type="button"
                      className={`pk-cond ${guess === k ? 'active' : ''}`}
                      disabled={guess !== null && played.length > 0}
                      onClick={() => {
                        setGuess(k);
                        saveKey(`atelier.practical.${def.id}.predict`, String(k));
                      }}
                    >
                      {o}
                    </button>
                  ))}
                </div>
                {guess !== null && enoughForCheck && (
                  <p style={{ margin: '0.5rem 0 0' }}>
                    <strong>{guess === def.predict.answer ? 'Your prediction holds up.' : `Your data point another way: the expected answer is “${def.predict.options[def.predict.answer]}”.`}</strong> {def.predict.explain}
                  </p>
                )}
                {guess !== null && !enoughForCheck && <p className="tiny muted" style={{ margin: '0.4rem 0 0' }}>Locked in. Run at least {Math.min(3, def.conditions.length)} conditions to check it.</p>}
              </div>
            )}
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

        <section className="panel quiet">
          <div className="block-label">Bench objectives</div>
          <ul className="pk-objectives small">
            {objectives.map((o) => (
              <li key={o.text} className={o.met ? 'met' : ''}>
                <span className="tick">{o.met ? '✓' : '○'}</span>
                {o.text}
              </li>
            ))}
          </ul>
        </section>

        {runs.length > 0 && (
          <section className="panel">
            <div className="panel-title">
              <h3>Your data</h3>
              <span className="tiny muted">{runs.filter((r) => !r.simulated).length} played runs</span>
            </div>
            {def.chart && <div className="pk-chart">{def.chart(runs)}</div>}
            {def.analysis && <div className="small">{def.analysis(runs)}</div>}
            {sumCol && summary.some((x) => x.n > 1) && (
              <div className="table-scroll" style={{ marginBottom: '0.6rem' }}>
                <table className="data small">
                  <thead>
                    <tr>
                      <th>{def.conditionLabel}</th>
                      <th>Runs</th>
                      <th>Mean {sumCol.label}</th>
                      <th>SD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.map((x) => (
                      <tr key={x.cond}>
                        <td>{x.label}</td>
                        <td>{x.n}</td>
                        <td>{x.mean.toFixed(sumCol.digits ?? 2)}</td>
                        <td>{Number.isFinite(x.sd) ? x.sd.toFixed(sumCol.digits ?? 2) : '–'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="tiny muted" style={{ margin: '0.3rem 0 0' }}>Replicates show how much your results vary from run to run. A large SD means technique or chance is hiding the pattern: repeat the noisy conditions.</p>
              </div>
            )}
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
  /** Exposed so tests can play every step of every condition. */
  Practical.def = def;
  return Practical;
}

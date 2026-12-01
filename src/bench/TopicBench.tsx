import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { Inline, Markdown } from '../components/Markdown';
import { Plot, pathFrom } from '../components/Plot';
import { grade, medalFor, MEDAL_TEXT, scoreByError, type Medal } from '../practicals/kit';
import type { SimProps } from '../sims/types';
import { shuffleOrder } from '../data/seed/notes/build';
import type { BenchSpec, Round } from './types';

const KEY = 'atelier.bench.';
const STARS: Record<Medal, string> = { gold: '★★★', silver: '★★☆', bronze: '★☆☆', none: '☆☆☆' };

interface BenchRecord {
  best: number;
  medal: Medal;
  plays: number;
  at: string;
}

function load(id: string): BenchRecord | null {
  try {
    const raw = localStorage.getItem(KEY + id);
    return raw ? (JSON.parse(raw) as BenchRecord) : null;
  } catch {
    return null;
  }
}
function save(id: string, r: BenchRecord) {
  try {
    localStorage.setItem(KEY + id, JSON.stringify(r));
  } catch {
    /* storage unavailable: the game still works */
  }
}

export function benchMedal(id: string): Medal | null {
  return load(id)?.medal ?? null;
}

/** Fraction of items in a longest run that is already in the right relative order. */
export function orderScore(answer: number[]): number {
  const n = answer.length;
  if (!n) return 0;
  const tails: number[] = [];
  for (const v of answer) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < v) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = v;
  }
  return n === 1 ? 1 : (tails.length - 1) / (n - 1);
}

/** Correct picks minus wrong picks, over the number of correct options. */
export function pickScore(options: [string, boolean][], chosen: Set<number>): number {
  const right = options.filter((o) => o[1]).length;
  let s = 0;
  chosen.forEach((i) => (s += options[i][1] ? 1 : -1));
  return Math.max(0, s / Math.max(1, right));
}

/* ------------------------------------------------------------------ */
/* Rounds                                                              */
/* ------------------------------------------------------------------ */

type Done = (score: number, note: string) => void;

function Chip({ text, state, onClick, selected }: { text: string; state?: 'ok' | 'bad'; onClick?: () => void; selected?: boolean }) {
  return (
    <button type="button" className={`tb-chip ${selected ? 'sel' : ''} ${state ?? ''}`} onClick={onClick} disabled={!onClick}>
      {state === 'ok' && <span aria-label="correct">✓ </span>}
      {state === 'bad' && <span aria-label="wrong">✗ </span>}
      <Inline text={text} />
    </button>
  );
}

function SortRound({ r, seed, locked, onDone }: { r: Extract<Round, { kind: 'sort' }>; seed: string; locked: boolean; onDone: Done }) {
  const order = useMemo(() => shuffleOrder(r.items.length, seed), [r, seed]);
  const [place, setPlace] = useState<(number | null)[]>(() => r.items.map(() => null));
  const [sel, setSel] = useState<number | null>(null);
  const pool = order.filter((i) => place[i] === null);
  const put = (bin: number) => {
    if (sel === null || locked) return;
    setPlace((p) => p.map((v, i) => (i === sel ? bin : v)));
    setSel(null);
  };
  const check = () => {
    const ok = r.items.filter(([, b], i) => place[i] === b).length;
    onDone(ok / r.items.length, `${ok} of ${r.items.length} cards in the right place.`);
  };
  return (
    <div className="tb-round">
      <div className="tb-pool" aria-label="Cards to sort">
        {pool.length ? pool.map((i) => <Chip key={i} text={r.items[i][0]} selected={sel === i} onClick={locked ? undefined : () => setSel(sel === i ? null : i)} />) : <span className="tiny muted">All cards placed.</span>}
      </div>
      <p className="tiny muted" style={{ margin: 0 }}>
        Tap a card, then tap the box it belongs in. Tap a placed card to take it back.
      </p>
      <div className="tb-bins" style={{ gridTemplateColumns: `repeat(${Math.min(r.bins.length, 3)}, minmax(0, 1fr))` }}>
        {r.bins.map((b, bi) => (
          <div key={bi} className={`tb-bin ${sel !== null && !locked ? 'armed' : ''}`} role="button" tabIndex={0} onClick={() => put(bi)} onKeyDown={(e) => e.key === 'Enter' && put(bi)}>
            <div className="tb-bin-label">
              <Inline text={b} />
            </div>
            {order
              .filter((i) => place[i] === bi)
              .map((i) => (
                <Chip
                  key={i}
                  text={r.items[i][0] + (locked && r.items[i][1] !== bi ? `  →  ${r.bins[r.items[i][1]]}` : '')}
                  state={locked ? (r.items[i][1] === bi ? 'ok' : 'bad') : undefined}
                  onClick={
                    locked
                      ? undefined
                      : () => {
                          setPlace((p) => p.map((v, k) => (k === i ? null : v)));
                        }
                  }
                />
              ))}
          </div>
        ))}
      </div>
      {!locked && (
        <button className="btn primary" disabled={pool.length > 0} onClick={check}>
          Check
        </button>
      )}
    </div>
  );
}

function OrderRound({ r, seed, locked, onDone }: { r: Extract<Round, { kind: 'order' }>; seed: string; locked: boolean; onDone: Done }) {
  const order = useMemo(() => {
    const o = shuffleOrder(r.steps.length, seed);
    // Never start already solved.
    return o.every((v, i) => v === i) && o.length > 1 ? [...o.slice(1), o[0]] : o;
  }, [r, seed]);
  const [seq, setSeq] = useState<number[]>([]);
  const pool = order.filter((i) => !seq.includes(i));
  const check = () => {
    const s = orderScore(seq);
    const exact = seq.filter((v, i) => v === i).length;
    onDone(s, `${exact} of ${seq.length} in exactly the right position.`);
  };
  return (
    <div className="tb-round">
      <ol className="tb-seq" aria-label="Your sequence">
        {seq.map((i, k) => (
          <li key={i}>
            <Chip text={r.steps[i]} state={locked ? (i === k ? 'ok' : 'bad') : undefined} onClick={locked ? undefined : () => setSeq(seq.filter((x) => x !== i))} />
          </li>
        ))}
        {!locked && pool.length > 0 && <li className="tb-slot tiny muted">Tap the {seq.length ? 'next' : 'first'} step below…</li>}
      </ol>
      {!locked && (
        <div className="tb-pool">
          {pool.map((i) => (
            <Chip key={i} text={r.steps[i]} onClick={() => setSeq([...seq, i])} />
          ))}
        </div>
      )}
      {locked && seq.some((v, k) => v !== k) && (
        <div className="small">
          <strong>Correct order:</strong>
          <ol className="small" style={{ margin: '0.2rem 0 0', paddingLeft: '1.3rem' }}>
            {r.steps.map((s, k) => (
              <li key={k}>
                <Inline text={s} />
              </li>
            ))}
          </ol>
        </div>
      )}
      {!locked && (
        <button className="btn primary" disabled={pool.length > 0} onClick={check}>
          Check
        </button>
      )}
    </div>
  );
}

function MatchRound({ r, seed, locked, onDone }: { r: Extract<Round, { kind: 'match' }>; seed: string; locked: boolean; onDone: Done }) {
  const left = useMemo(() => shuffleOrder(r.pairs.length, seed + 'L'), [r, seed]);
  const right = useMemo(() => shuffleOrder(r.pairs.length, seed + 'R'), [r, seed]);
  const [link, setLink] = useState<(number | null)[]>(() => r.pairs.map(() => null)); // left index → right index
  const [sel, setSel] = useState<number | null>(null);
  const tagOf = (li: number) => left.indexOf(li) + 1;
  const pickRight = (ri: number) => {
    if (locked || sel === null) return;
    setLink((l) => l.map((v, i) => (i === sel ? ri : v === ri ? null : v)));
    setSel(null);
  };
  const check = () => {
    const ok = link.filter((v, i) => v === i).length;
    onDone(ok / r.pairs.length, `${ok} of ${r.pairs.length} pairs matched.`);
  };
  return (
    <div className="tb-round">
      <p className="tiny muted" style={{ margin: 0 }}>
        Tap an item on the left, then its partner on the right.
      </p>
      <div className="tb-match">
        <div className="stack" style={{ gap: '0.4rem' }}>
          {left.map((li) => (
            <button key={li} type="button" className={`tb-chip ${sel === li ? 'sel' : ''} ${locked ? (link[li] === li ? 'ok' : 'bad') : link[li] !== null ? 'linked' : ''}`} onClick={() => !locked && setSel(sel === li ? null : li)} disabled={locked}>
              <span className="tb-tag">{tagOf(li)}</span> <Inline text={r.pairs[li][0]} />
            </button>
          ))}
        </div>
        <div className="stack" style={{ gap: '0.4rem' }}>
          {right.map((ri) => {
            const owner = link.findIndex((v) => v === ri);
            return (
              <button key={ri} type="button" className={`tb-chip ${owner >= 0 ? 'linked' : ''} ${sel !== null && !locked ? 'armed' : ''}`} onClick={() => pickRight(ri)} disabled={locked}>
                {owner >= 0 && <span className="tb-tag">{tagOf(owner)}</span>} <Inline text={r.pairs[ri][1]} />
                {locked && owner !== ri && (
                  <span className="tiny muted">
                    {' '}
                    (goes with {tagOf(ri)})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      {!locked && (
        <button className="btn primary" disabled={link.some((v) => v === null)} onClick={check}>
          Check
        </button>
      )}
    </div>
  );
}

function PickRound({ r, seed, locked, onDone }: { r: Extract<Round, { kind: 'pick' }>; seed: string; locked: boolean; onDone: Done }) {
  const order = useMemo(() => shuffleOrder(r.options.length, seed), [r, seed]);
  const [chosen, setChosen] = useState<Set<number>>(new Set());
  const toggle = (i: number) => {
    const n = new Set(chosen);
    if (n.has(i)) n.delete(i);
    else n.add(i);
    setChosen(n);
  };
  const check = () => {
    const right = r.options.filter((o) => o[1]).length;
    const hits = [...chosen].filter((i) => r.options[i][1]).length;
    const wrong = chosen.size - hits;
    onDone(pickScore(r.options, chosen), `${hits} of ${right} correct cards found${wrong ? `, ${wrong} wrong pick${wrong > 1 ? 's' : ''}` : ''}.`);
  };
  return (
    <div className="tb-round">
      <p className="tiny muted" style={{ margin: 0 }}>
        Tap every card that fits. There may be more than one.
      </p>
      <div className="tb-pool">
        {order.map((i) => (
          <Chip
            key={i}
            text={r.options[i][0]}
            selected={!locked && chosen.has(i)}
            state={locked ? (r.options[i][1] ? (chosen.has(i) ? 'ok' : 'bad') : chosen.has(i) ? 'bad' : undefined) : undefined}
            onClick={locked ? undefined : () => toggle(i)}
          />
        ))}
      </div>
      {locked && <p className="tiny muted" style={{ margin: 0 }}>✓ marks a correct card you found; ✗ marks a wrong pick or a correct card you missed.</p>}
      {!locked && (
        <button className="btn primary" disabled={!chosen.size} onClick={check}>
          Check
        </button>
      )}
    </div>
  );
}

function TuneRound({ r, locked, onDone }: { r: Extract<Round, { kind: 'tune' }>; locked: boolean; onDone: Done }) {
  const c = r.control;
  const [v, setV] = useState(c.start);
  const p = r.plot;
  const check = () => {
    const got = r.value(v);
    onDone(scoreByError(got - r.target, r.tolerance), r.reveal(v));
  };
  return (
    <div className="tb-round">
      {p && (
        <div className="tb-plot">
          <Plot xDomain={p.x} yDomain={p.y} xLabel={p.xLabel} yLabel={p.yLabel} width={560} height={300} ariaLabel={`${p.yLabel} against ${p.xLabel}`}>
            {(s) => (
              <g>
                {(p.guides ?? []).map((g) => (
                  <line key={g} x1={s.x(p.x[0])} x2={s.x(p.x[1])} y1={s.y(g)} y2={s.y(g)} stroke="#74313D" strokeDasharray="5 4" strokeWidth="1.2" />
                ))}
                {p.series(v).map((pts, k) => (
                  <path key={k} d={pathFrom(pts, s)} fill="none" stroke={k === 0 ? '#292723' : '#858B72'} strokeWidth={k === 0 ? 2 : 1.6} strokeDasharray={k === 0 ? undefined : '4 3'} />
                ))}
                {(p.dots?.(v) ?? []).filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b)).map(([a, b], k) => (
                  <circle key={k} cx={s.x(a)} cy={s.y(b)} r="6" fill="#74313D" stroke="#F2EBDD" strokeWidth="1.5" />
                ))}
              </g>
            )}
          </Plot>
        </div>
      )}
      <label className="tb-control">
        <span className="small">
          {c.label}: <strong>{Number(v.toFixed(6))}</strong>
          {c.unit ? ` ${c.unit}` : ''}
        </span>
        <input type="range" min={c.min} max={c.max} step={c.step} value={v} disabled={locked} onChange={(e) => setV(Number(e.target.value))} />
      </label>
      {r.readout && <div className="pk-readout">{r.readout(v)}</div>}
      {!locked && (
        <button className="btn primary" onClick={check}>
          Lock it in
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Runner                                                              */
/* ------------------------------------------------------------------ */

const KIND_LABEL: Record<Round['kind'], string> = { sort: 'Sort', order: 'Sequence', match: 'Match', pick: 'Spot them all', tune: 'Tune the experiment' };

export function TopicBenchGame({ spec, onInteract }: { spec: BenchSpec; onInteract?: () => void }) {
  const [play, setPlay] = useState(0);
  const [i, setI] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [last, setLast] = useState<{ score: number; note: string } | null>(null);
  const [record, setRecord] = useState<BenchRecord | null>(() => load(spec.id));
  const [finished, setFinished] = useState(false);
  const touched = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (play > 0 || i > 0) cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [i, play]);

  const r = spec.rounds[i];
  const seed = `${spec.id}#${i}#${play}`;
  const done: Done = (score, note) => {
    if (!touched.current) {
      touched.current = true;
      onInteract?.();
    }
    setLast({ score, note });
    setScores((s) => [...s, score]);
  };
  const next = () => {
    if (i + 1 < spec.rounds.length) {
      setI(i + 1);
      setLast(null);
      return;
    }
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    const medal = medalFor(avg);
    const prev = load(spec.id);
    const rec: BenchRecord = prev && prev.best >= avg ? { ...prev, plays: prev.plays + 1 } : { best: avg, medal, plays: (prev?.plays ?? 0) + 1, at: new Date().toISOString() };
    save(spec.id, rec);
    setRecord(rec);
    setFinished(true);
  };
  const again = () => {
    setPlay(play + 1);
    setI(0);
    setScores([]);
    setLast(null);
    setFinished(false);
  };

  if (finished) {
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    const medal = medalFor(avg);
    return (
      <div className="pk-card tb-done" ref={cardRef}>
        <div className={`pk-medal ${medal}`}>
          <span className="pk-stars">{STARS[medal]}</span>
          <span>{MEDAL_TEXT[medal]}</span>
        </div>
        <p className="small" style={{ margin: 0 }}>
          Bench score {Math.round(avg * 100)}%. {record && `Best so far ${Math.round(record.best * 100)}% over ${record.plays} play${record.plays === 1 ? '' : 's'}.`}
        </p>
        <ul className="small" style={{ margin: '0.3rem 0', paddingLeft: '1.1rem' }}>
          {spec.rounds.map((rr, k) => (
            <li key={k}>
              {KIND_LABEL[rr.kind]}: {grade(scores[k] ?? 0).label} ({Math.round((scores[k] ?? 0) * 100)}%)
            </li>
          ))}
        </ul>
        <div className="row">
          <button className="btn primary" onClick={again}>
            Play again (cards reshuffle)
          </button>
        </div>
      </div>
    );
  }

  const g = last ? grade(last.score) : null;
  return (
    <div className="pk-runner tb-runner" ref={cardRef} style={{ scrollMarginTop: 12 }}>
      {i === 0 && !last && (
        <p className="small" style={{ margin: 0 }}>
          <Inline text={spec.intro} />
          {record && (
            <span className="tiny muted">
              {' '}
              Best: {STARS[record.medal]} {Math.round(record.best * 100)}%.
            </span>
          )}
        </p>
      )}
      <ol className="pk-steps" aria-label="Rounds">
        {spec.rounds.map((_, k) => (
          <li key={k} className={k === i ? 'current' : k < i ? 'done' : ''}>
            <span>{k + 1}</span>
            {scores[k] !== undefined && <i className={`pk-dot ${grade(scores[k]).cls}`} />}
          </li>
        ))}
      </ol>
      <div className="pk-card">
        <div className="pk-card-head">
          <span className="eyebrow">
            Round {i + 1} of {spec.rounds.length} · {KIND_LABEL[r.kind]}
          </span>
          <div className="tb-prompt">
            <Markdown md={r.prompt} />
          </div>
        </div>
        <div className={`pk-stage-wrap ${last ? 'locked' : ''}`}>
          {r.kind === 'sort' && <SortRound key={seed} r={r} seed={seed} locked={!!last} onDone={done} />}
          {r.kind === 'order' && <OrderRound key={seed} r={r} seed={seed} locked={!!last} onDone={done} />}
          {r.kind === 'match' && <MatchRound key={seed} r={r} seed={seed} locked={!!last} onDone={done} />}
          {r.kind === 'pick' && <PickRound key={seed} r={r} seed={seed} locked={!!last} onDone={done} />}
          {r.kind === 'tune' && <TuneRound key={seed} r={r} locked={!!last} onDone={done} />}
          {g && (
            <div className={`pk-stamp ${g.cls}`} role="status">
              {g.label}
            </div>
          )}
        </div>
        {last && (
          <div className="pk-after">
            <p className="small" style={{ margin: 0 }}>
              <Inline text={last.note} />
            </p>
            <div className="pk-why small">
              <strong>Why.</strong> <Inline text={r.why} />
            </div>
            <button className="btn primary" onClick={next} autoFocus>
              {i + 1 >= spec.rounds.length ? 'See your medal' : 'Next round →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function makeBench(spec: BenchSpec): ComponentType<SimProps> {
  function Bench({ onInteract }: SimProps) {
    return <TopicBenchGame spec={spec} onInteract={onInteract} />;
  }
  Bench.displayName = `Bench(${spec.id})`;
  return Bench;
}

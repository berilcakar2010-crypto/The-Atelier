import { useMemo } from 'react';
import { BellPlate } from '../components/illustrations/Emblems';
import { MasteryBar, MasteryLegend, PageHeader } from '../components/ui';
import { MASTERY_LABEL } from '../domain/types';
import { accuracyBySkill, activityByDay, recurringMistakes, subjectCounts } from '../engine/analytics';
import { isStudyNode, nodeLabel, subjectNodesInOrder } from '../engine/curriculum';
import { dayKey, pct } from '../lib/format';
import { href } from '../lib/router';
import { useStore } from '../store/store';

export function Analytics() {
  const { state, reports } = useStore();
  const { attempts } = state.progressData;
  const independent = attempts.filter((a) => a.mode !== 'guided');
  const heat = useMemo(() => activityByDay(state, 84), [state]);
  const maxHeat = Math.max(1, ...heat.map((d) => d.count));
  const skills = accuracyBySkill(independent, state.content.questions);
  const { repeated, weakConcepts } = recurringMistakes(attempts, state.content.questions);

  const trend = useMemo(() => {
    const byDay = new Map<string, { n: number; s: number }>();
    for (const a of independent) {
      const k = dayKey(a.at);
      const e = byDay.get(k) ?? { n: 0, s: 0 };
      e.n++;
      e.s += a.score;
      byDay.set(k, e);
    }
    return [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-20).map(([day, v]) => ({ day, acc: v.s / v.n, n: v.n }));
  }, [independent]);

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Progress & Analytics"
        title="What you have actually learned"
        lede="Measured from demonstrated performance (assessment results, mastery criteria, retention), never from time on the page."
        plate={<BellPlate size={140} />}
      />

      <section className="panel framed">
        <div className="panel-title">
          <h3>Progress map</h3>
          <MasteryLegend />
        </div>
        <div className="stack">
          {state.curriculum.subjectOrder.map((sid) => {
            const subj = state.curriculum.subjects[sid];
            const c = subjectCounts(state, reports, sid);
            const units = subj.rootIds.flatMap((r) => state.curriculum.nodes[r]?.childIds ?? []).map((u) => state.curriculum.nodes[u]);
            const ordered = subjectNodesInOrder(state.curriculum, sid);
            return (
              <div key={sid}>
                <div className="row between">
                  <h4 style={{ margin: 0 }}>{subj.name}</h4>
                  <span className="small muted">
                    {c.counts.mastered ?? 0} mastered · {c.counts['under-review'] ?? 0} under review · {c.counts.practicing ?? 0} practising · {c.total} topics
                  </span>
                </div>
                <MasteryBar counts={c.counts} total={c.total} />
                <div className="stack" style={{ gap: 3, marginTop: 8 }}>
                  {units.map((u) => {
                    const startIdx = ordered.findIndex((n) => n.id === u.id);
                    const topics = ordered.slice(startIdx + 1).filter((n, i, arr) => {
                      const stop = arr.findIndex((x) => x.kind === 'unit' || x.kind === 'course');
                      return (stop === -1 || i < stop) && isStudyNode(n);
                    });
                    return (
                      <div key={u.id} className="row" style={{ gap: 3, flexWrap: 'nowrap' }}>
                        <span className="tiny mono" style={{ width: 210, flex: 'none', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={nodeLabel(u)}>
                          {nodeLabel(u)}
                        </span>
                        <div className="row" style={{ gap: 3 }}>
                          {topics.map((t) => {
                            const st = reports.get(t.id)?.state ?? 'not-started';
                            return (
                              <a key={t.id} href={href('study', t.id)} title={`${nodeLabel(t)}: ${MASTERY_LABEL[st]}`} className={`dot ${st}`} style={{ width: 14, height: 14, borderRadius: 2 }}>
                                <span className="sr-only">{nodeLabel(t)}</span>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid cols-2">
        <section className="panel">
          <div className="panel-title">
            <h3>Study activity, last 12 weeks</h3>
          </div>
          <div className="heat" role="img" aria-label="Activity heatmap">
            {heat.map((d) => {
              const l = d.count === 0 ? 0 : Math.min(4, Math.ceil((d.count / maxHeat) * 4));
              return <span key={d.day} className={l ? `l${l}` : ''} title={`${d.day}: ${d.count} events`} />;
            })}
          </div>
          <p className="tiny muted">Each square is a day (columns are weeks). Shading counts study events and answers.</p>
        </section>

        <section className="panel">
          <div className="panel-title">
            <h3>Independent accuracy by day</h3>
          </div>
          {trend.length ? (
            <svg viewBox="0 0 400 160" width="100%" role="img" aria-label="Accuracy trend">
              {[0, 0.5, 1].map((v) => (
                <g key={v}>
                  <line x1="34" x2="392" y1={140 - v * 120} y2={140 - v * 120} stroke="#292723" strokeOpacity={v === 0 ? 1 : 0.12} />
                  <text x="28" y={144 - v * 120} textAnchor="end" fontSize="10" fill="#6b645b">
                    {v * 100}%
                  </text>
                </g>
              ))}
              <path d={trend.map((t, i) => `${i ? 'L' : 'M'}${40 + (i * 350) / Math.max(1, trend.length - 1)} ${140 - t.acc * 120}`).join(' ')} fill="none" stroke="#74313D" strokeWidth="2" />
              {trend.map((t, i) => (
                <circle key={t.day} cx={40 + (i * 350) / Math.max(1, trend.length - 1)} cy={140 - t.acc * 120} r={3 + Math.min(4, t.n / 3)} fill="url(#hatch-burgundy)" stroke="#292723">
                  <title>{`${t.day}: ${pct(t.acc)} of ${t.n}`}</title>
                </circle>
              ))}
            </svg>
          ) : (
            <p className="small muted">No independent attempts yet.</p>
          )}
        </section>
      </div>

      <div className="grid cols-3">
        <section className="panel">
          <div className="panel-title">
            <h3>Accuracy by skill</h3>
          </div>
          {(['concept', 'application', 'interpretation', 'transfer'] as const).map((s) => {
            const v = skills[s];
            const acc = v ? v.c / v.n : 0;
            return (
              <div key={s} style={{ marginBottom: 10 }}>
                <div className="row between small">
                  <span style={{ textTransform: 'capitalize' }}>{s}</span>
                  <span className="muted">{v ? `${pct(acc)} of ${v.n}` : '—'}</span>
                </div>
                <div className="bar">
                  <span className="mastered" style={{ width: `${acc * 100}%` }} />
                </div>
              </div>
            );
          })}
          <p className="tiny muted">Transfer is the strongest evidence of understanding: solving problems in unfamiliar settings.</p>
        </section>

        <section className="panel">
          <div className="panel-title">
            <h3>Recurring mistakes</h3>
          </div>
          {repeated.length ? (
            <ul className="list small">
              {repeated.map(({ q, n }) => (
                <li key={q.id}>
                  <a href={href('study', q.nodeIds[0]) + '?tab=theory'}>{q.concept}</a> <span className="muted">· missed {n}×</span>
                  {q.misconception && <div className="tiny muted">Likely: {q.misconception}</div>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="small muted">No question has been missed more than once.</p>
          )}
        </section>

        <section className="panel">
          <div className="panel-title">
            <h3>Concepts needing revision</h3>
          </div>
          {weakConcepts.length ? (
            <ul className="list small">
              {weakConcepts.slice(0, 8).map((w) => (
                <li key={w.concept} className="row between">
                  <span>{w.concept}</span>
                  <span className="muted">
                    {pct(w.accuracy)} · {w.n}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="small muted">No concept is below 75% accuracy.</p>
          )}
          {Object.values(state.curriculum.nodes).filter((n) => reports.get(n.id)?.state === 'under-review').length > 0 && (
            <p className="small">
              <strong>Retention checks due:</strong>{' '}
              {Object.values(state.curriculum.nodes)
                .filter((n) => reports.get(n.id)?.state === 'under-review')
                .map((n) => (
                  <a key={n.id} href={href('study', n.id) + '?tab=independent'} style={{ marginRight: 8 }}>
                    {nodeLabel(n)}
                  </a>
                ))}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

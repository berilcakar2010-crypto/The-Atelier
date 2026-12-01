import { useMemo, useState } from 'react';
import { Emblem, Flasks } from '../components/illustrations/Emblems';
import { Empty, Field, MasteryBar, MasteryChip, MasteryLegend, Modal, PageHeader } from '../components/ui';
import type { Goal, GoalKind, ID } from '../domain/types';
import { activityByDay, subjectCounts } from '../engine/analytics';
import { isStudyNode, nodeLabel, subjectNodesInOrder } from '../engine/curriculum';
import { recommend } from '../engine/recommend';
import { fmtDate, fmtRelative, pct } from '../lib/format';
import { uid } from '../lib/id';
import { href } from '../lib/router';
import { useStore } from '../store/store';

const REC_LABEL = {
  next: 'Next topic',
  unfinished: 'Unfinished',
  'weak-prereq': 'Weak prerequisite',
  practice: 'Practice',
  review: 'Review due',
  cumulative: 'Cumulative',
};

export function Overview() {
  const { state, reports } = useStore();
  const { curriculum, progressData } = state;
  const subjects = curriculum.subjectOrder.map((id) => curriculum.subjects[id]).filter(Boolean);

  const recs = useMemo(() => recommend(state, reports, 8), [state, reports]);
  const week = useMemo(() => activityByDay(state, 7), [state]);
  const maxWeek = Math.max(1, ...week.map((d) => d.count));

  const allTopics = useMemo(() => Object.values(curriculum.nodes).filter(isStudyNode), [curriculum.nodes]);
  const tally = useMemo(() => {
    const t: Record<string, number> = {};
    for (const n of allTopics) {
      const s = reports.get(n.id)?.state ?? 'not-started';
      t[s] = (t[s] ?? 0) + 1;
    }
    return t;
  }, [allTopics, reports]);

  const recent = useMemo(() => {
    const seen = new Set<ID>();
    const out: { nodeId: ID; at: string; detail: string }[] = [];
    for (let i = progressData.activity.length - 1; i >= 0 && out.length < 7; i--) {
      const e = progressData.activity[i];
      if (!e.nodeId || seen.has(e.nodeId) || !curriculum.nodes[e.nodeId]) continue;
      seen.add(e.nodeId);
      out.push({ nodeId: e.nodeId, at: e.at, detail: e.detail });
    }
    return out;
  }, [progressData.activity, curriculum.nodes]);

  const last30 = progressData.attempts.filter((a) => Date.now() - new Date(a.at).getTime() < 30 * 86400000);
  const acc30 = last30.length ? last30.reduce((s, a) => s + a.score, 0) / last30.length : null;

  const revision = allTopics.filter((n) => reports.get(n.id)?.state === 'under-review');
  const pending = allTopics.filter((n) => {
    const r = reports.get(n.id);
    return n.questionIds.length > 0 && r && ['exploring', 'learning', 'practicing'].includes(r.state) && r.independentCount < n.questionIds.length;
  });

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Overview"
        title={`${greeting}, ${state.settings.learnerName || 'scholar'}.`}
        lede="The state of your academic work, computed from what you have actually studied, practised and demonstrated."
        plate={<Flasks size={150} />}
      />

      <div className="grid cols-4">
        <div className="panel stat">
          <span className="stat-value">{subjects.length}</span>
          <span className="stat-label">Subjects</span>
        </div>
        <div className="panel stat">
          <span className="stat-value">{(tally.exploring ?? 0) + (tally.learning ?? 0) + (tally.practicing ?? 0)}</span>
          <span className="stat-label">Topics in progress</span>
        </div>
        <div className="panel stat">
          <span className="stat-value">{tally.mastered ?? 0}</span>
          <span className="stat-label">Topics mastered · of {allTopics.length}</span>
        </div>
        <div className="panel stat">
          <span className="stat-value">{acc30 === null ? '—' : pct(acc30)}</span>
          <span className="stat-label">Accuracy, last 30 days</span>
        </div>
      </div>

      <div className="grid sidebar-right">
        <div className="stack">
          <section className="panel framed">
            <div className="panel-title">
              <h3>Your academic journey</h3>
              <a className="small" href={href('academy')}>
                Manage subjects →
              </a>
            </div>
            <div className="stack">
              {subjects.map((s) => {
                const c = subjectCounts(state, reports, s.id);
                const units = s.rootIds.flatMap((r) => curriculum.nodes[r]?.childIds ?? []).map((u) => curriculum.nodes[u]).filter(Boolean);
                return (
                  <div key={s.id} className="subject-card" style={{ borderBottom: '1px dotted rgba(41,39,35,0.22)', paddingBottom: '0.9rem' }}>
                    <Emblem kind={s.emblem} size={78} />
                    <div className="stack" style={{ gap: '0.45rem' }}>
                      <div className="row between">
                        <h3 style={{ margin: 0 }}>
                          <a href={href('academy', s.id)} style={{ color: 'inherit', textDecoration: 'none' }}>
                            {s.name}
                          </a>
                        </h3>
                        <span className="small muted">
                          {c.active} of {c.total} topics begun · {pct(c.progress)} weighted progress
                        </span>
                      </div>
                      <MasteryBar counts={c.counts} total={c.total} />
                      <div className="row" style={{ gap: 3 }} aria-label="Unit progress map">
                        {units.map((u) => {
                          const topics = subjectNodesInOrder(curriculum, s.id).filter((n) => isStudyNode(n) && (n.parentId === u.id || curriculum.nodes[n.parentId ?? '']?.parentId === u.id));
                          const begun = topics.filter((t) => (reports.get(t.id)?.state ?? 'not-started') !== 'not-started').length;
                          const mastered = topics.filter((t) => reports.get(t.id)?.state === 'mastered').length;
                          const frac = topics.length ? begun / topics.length : 0;
                          return (
                            <a
                              key={u.id}
                              href={href('paths', s.id) + `?unit=${u.id}`}
                              title={`${nodeLabel(u)}: ${begun}/${topics.length} begun, ${mastered} mastered`}
                              style={{
                                flex: 1,
                                minWidth: 18,
                                height: 22,
                                border: '1px solid #292723',
                                background: mastered === topics.length && topics.length ? '#74313D' : `linear-gradient(to top, #C4A47C ${frac * 100}%, #F7F2E8 ${frac * 100}%)`,
                                fontSize: 10,
                                textAlign: 'center',
                                lineHeight: '20px',
                                color: '#292723',
                                textDecoration: 'none',
                              }}
                            >
                              {u.code}
                            </a>
                          );
                        })}
                      </div>
                      <div className="row small">
                        <a href={href('paths', s.id)}>Learning path</a>·<a href={href('academy', s.id)}>Curriculum</a>·<a href={href('assess') + `?subject=${s.id}`}>Assess</a>
                      </div>
                    </div>
                  </div>
                );
              })}
              {subjects.length === 0 && <Empty>No subjects yet. Create one in My Academy.</Empty>}
              <MasteryLegend />
            </div>
          </section>

          <section className="panel">
            <div className="panel-title">
              <h3>Recommended next</h3>
              <span className="tiny muted">from your mastery records and the prerequisite graph</span>
            </div>
            {recs.length ? (
              <ul className="list">
                {recs.map((r) => (
                  <li key={r.kind + r.nodeId} className="row between">
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <span className="chip tag" style={{ marginRight: 8 }}>
                        {REC_LABEL[r.kind]}
                      </span>
                      <a href={r.kind === 'cumulative' ? href('assess') + `?cumulative=${r.nodeId}` : href('study', r.nodeId)}>{nodeLabel(curriculum.nodes[r.nodeId])}</a>
                      <div className="tiny muted">{r.reason}</div>
                    </div>
                    <a className="btn small" href={r.kind === 'cumulative' ? href('assess') + `?cumulative=${r.nodeId}` : r.kind === 'practice' || r.kind === 'review' ? href('study', r.nodeId) + '?tab=independent' : href('study', r.nodeId)}>
                      {r.kind === 'cumulative' ? 'Start' : r.kind === 'review' || r.kind === 'practice' ? 'Practise' : 'Open'}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty>Nothing to recommend yet.</Empty>
            )}
          </section>

          <div className="grid cols-2">
            <section className="panel">
              <div className="panel-title">
                <h3>Recently studied</h3>
              </div>
              {recent.length ? (
                <ul className="list">
                  {recent.map((r) => (
                    <li key={r.nodeId}>
                      <a href={href('study', r.nodeId)}>{nodeLabel(curriculum.nodes[r.nodeId])}</a>
                      <div className="tiny muted">
                        {r.detail} · {fmtRelative(r.at)}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="small muted">Your study history will appear here once you open a lesson or a laboratory.</p>
              )}
            </section>
            <section className="panel">
              <div className="panel-title">
                <h3>Ready for assessment</h3>
              </div>
              {pending.length ? (
                <ul className="list">
                  {pending.slice(0, 6).map((n) => (
                    <li key={n.id} className="row between">
                      <a href={href('study', n.id) + '?tab=independent'}>{nodeLabel(n)}</a>
                      <MasteryChip state={reports.get(n.id)!.state} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="small muted">Topics you have started that still have unanswered assessment items will be listed here.</p>
              )}
            </section>
          </div>
        </div>

        <div className="stack">
          <section className="panel">
            <div className="panel-title">
              <h3>This week</h3>
              <a className="tiny" href={href('analytics')}>
                Analytics →
              </a>
            </div>
            <svg viewBox="0 0 280 120" width="100%" role="img" aria-label="Study events per day this week">
              {week.map((d, i) => {
                const h = (d.count / maxWeek) * 80;
                return (
                  <g key={d.day}>
                    <rect x={10 + i * 38} y={95 - h} width="26" height={h} fill="url(#hatch-burgundy)" stroke="#292723" strokeWidth="1" />
                    <text x={23 + i * 38} y={112} textAnchor="middle" fontSize="10" fill="#6b645b">
                      {new Date(d.day + 'T12:00').toLocaleDateString(undefined, { weekday: 'short' })}
                    </text>
                    {d.count > 0 && (
                      <text x={23 + i * 38} y={90 - h} textAnchor="middle" fontSize="10" fill="#292723">
                        {d.count}
                      </text>
                    )}
                  </g>
                );
              })}
              <line x1="4" x2="276" y1="95" y2="95" stroke="#292723" />
            </svg>
            <p className="tiny muted" style={{ margin: 0 }}>
              Counts study events and answered questions, not minutes: time spent is not a measure of learning.
            </p>
          </section>

          <section className="panel">
            <div className="panel-title">
              <h3>Requiring revision</h3>
            </div>
            {revision.length ? (
              <ul className="list">
                {revision.map((n) => (
                  <li key={n.id}>
                    <a href={href('study', n.id) + '?tab=independent'}>{nodeLabel(n)}</a>
                    <div className="tiny muted">{reports.get(n.id)?.summary}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="small muted">No topics are waiting for a retention check or review.</p>
            )}
          </section>

          <Goals />
        </div>
      </div>
    </div>
  );
}

function Goals() {
  const { state, mutate } = useStore();
  const [editing, setEditing] = useState<Goal | null>(null);
  const goals = state.notes.goals;
  const KIND: Record<GoalKind, string> = { 'long-term': 'Long-term', subject: 'Subject', milestone: 'Milestone', research: 'Research' };

  const save = (g: Goal) => {
    mutate((s) => {
      const i = s.notes.goals.findIndex((x) => x.id === g.id);
      if (i >= 0) s.notes.goals[i] = g;
      else s.notes.goals.push(g);
    });
    setEditing(null);
  };

  return (
    <section className="panel">
      <div className="panel-title">
        <h3>Academic goals</h3>
        <button
          className="btn small"
          onClick={() => setEditing({ id: uid('goal'), title: '', kind: 'milestone', notes: '', done: false, createdAt: new Date().toISOString() })}
        >
          + Goal
        </button>
      </div>
      {goals.length ? (
        <ul className="list">
          {goals.map((g) => (
            <li key={g.id}>
              <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                <input
                  type="checkbox"
                  aria-label={`Mark "${g.title}" done`}
                  checked={g.done}
                  style={{ marginTop: 5, accentColor: '#74313D' }}
                  onChange={(e) => mutate((s) => void (s.notes.goals.find((x) => x.id === g.id)!.done = e.target.checked))}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ textDecoration: g.done ? 'line-through' : undefined }}>{g.title}</div>
                  <div className="tiny muted">
                    {KIND[g.kind]}
                    {g.subjectId && state.curriculum.subjects[g.subjectId] ? ` · ${state.curriculum.subjects[g.subjectId].shortName}` : ''}
                    {g.targetDate ? ` · by ${fmtDate(g.targetDate)}` : ''}
                  </div>
                </div>
                <button className="btn ghost small" onClick={() => setEditing(g)}>
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="small muted">Set long-term goals, subject goals, milestones and research objectives.</p>
      )}
      {editing && (
        <Modal title={goals.some((g) => g.id === editing.id) ? 'Edit goal' : 'New goal'} onClose={() => setEditing(null)}>
          <GoalForm
            goal={editing}
            onSave={save}
            onDelete={
              goals.some((g) => g.id === editing.id)
                ? () => {
                    mutate((s) => void (s.notes.goals = s.notes.goals.filter((x) => x.id !== editing.id)), 'Goal deleted');
                    setEditing(null);
                  }
                : undefined
            }
          />
        </Modal>
      )}
    </section>
  );
}

function GoalForm({ goal, onSave, onDelete }: { goal: Goal; onSave: (g: Goal) => void; onDelete?: () => void }) {
  const { state } = useStore();
  const [g, setG] = useState(goal);
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        if (g.title.trim()) onSave({ ...g, title: g.title.trim() });
      }}
    >
      <Field label="Goal">
        <input value={g.title} onChange={(e) => setG({ ...g, title: e.target.value })} autoFocus required />
      </Field>
      <div className="grid cols-2">
        <Field label="Type">
          <select value={g.kind} onChange={(e) => setG({ ...g, kind: e.target.value as GoalKind })}>
            <option value="long-term">Long-term goal</option>
            <option value="subject">Subject goal</option>
            <option value="milestone">Learning milestone</option>
            <option value="research">Research objective</option>
          </select>
        </Field>
        <Field label="Target date">
          <input type="date" value={g.targetDate ?? ''} onChange={(e) => setG({ ...g, targetDate: e.target.value || undefined })} />
        </Field>
      </div>
      <Field label="Subject (optional)">
        <select value={g.subjectId ?? ''} onChange={(e) => setG({ ...g, subjectId: e.target.value || undefined })}>
          <option value="">—</option>
          {state.curriculum.subjectOrder.map((id) => (
            <option key={id} value={id}>
              {state.curriculum.subjects[id].name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Notes">
        <textarea value={g.notes} onChange={(e) => setG({ ...g, notes: e.target.value })} />
      </Field>
      <div className="row between">
        {onDelete ? (
          <button type="button" className="btn danger" onClick={onDelete}>
            Delete
          </button>
        ) : (
          <span />
        )}
        <button className="btn primary" type="submit">
          Save goal
        </button>
      </div>
    </form>
  );
}

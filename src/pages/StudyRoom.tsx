import { useEffect, useMemo, useRef, useState } from 'react';
import { AssessmentSession } from '../components/AssessmentSession';
import { Icon } from '../components/Icons';
import { Microscope } from '../components/illustrations/Emblems';
import { LessonView } from '../components/LessonView';
import { LessonEditor } from '../components/LessonEditor';
import { GuidedRunner } from '../components/GuidedRunner';
import { QuestionCard, type Answer } from '../components/QuestionCard';
import { SimulationBench } from '../components/SimulationBench';
import { CommitTextarea, Empty, MasteryChip, PageHeader, ProvenanceChip, Tabs } from '../components/ui';
import { MASTERY_LABEL, MASTERY_ORDER, type ID, type MasteryState, type Question } from '../domain/types';
import { ancestors, isStudyNode, nodeLabel, subjectNodesInOrder } from '../engine/curriculum';
import { evaluatePrerequisites } from '../engine/recommend';
import { minutes } from '../lib/format';
import { uid } from '../lib/id';
import { href, navigate, setQuery, type Route } from '../lib/router';
import { SIM_BY_ID } from '../sims/registry';
import { useStore } from '../store/store';

type Tab = 'theory' | 'explore' | 'guided' | 'independent' | 'mastery' | 'notes';

export function StudyRoom({ route }: { route: Route }) {
  const { state } = useStore();
  const id = route.path[1];
  if (id && state.curriculum.nodes[id]) return <TopicStudy nodeId={id} tab={(route.query.get('tab') as Tab) ?? 'theory'} />;
  return <TopicPicker />;
}

function TopicPicker() {
  const { state, reports } = useStore();
  const [q, setQ] = useState('');
  const [onlyLessons, setOnlyLessons] = useState(false);
  const query = q.trim().toLowerCase();
  return (
    <div className="stack">
      <PageHeader
        eyebrow="Study Room"
        title="Choose a topic"
        lede="Each topic opens in the same study environment: theory, visual exploration, guided learning, independent application, and an honest account of your mastery."
        plate={<Microscope size={110} />}
      />
      <div className="row">
        <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
          <input type="search" placeholder="Search topics…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search topics" style={{ paddingLeft: '2rem' }} />
          <span style={{ position: 'absolute', left: 8, top: 9, color: '#6b645b' }}>
            <Icon.search />
          </span>
        </div>
        <label className="checkbox">
          <input type="checkbox" checked={onlyLessons} onChange={(e) => setOnlyLessons(e.target.checked)} /> Only topics with full lessons ❦
        </label>
      </div>
      {state.curriculum.subjectOrder.map((sid) => {
        const subj = state.curriculum.subjects[sid];
        const topics = subjectNodesInOrder(state.curriculum, sid).filter((n) => isStudyNode(n) && (!onlyLessons || n.lessonId) && (!query || n.title.toLowerCase().includes(query) || (n.code ?? '').includes(query)));
        if (!topics.length) return null;
        return (
          <section key={sid} className="panel">
            <div className="panel-title">
              <h3>{subj.name}</h3>
              <span className="tiny muted">{topics.length} topics</span>
            </div>
            <div className="grid cols-2" style={{ gap: '0 1.5rem' }}>
              {topics.map((t) => (
                <a key={t.id} href={href('study', t.id)} className="row between" style={{ textDecoration: 'none', color: 'inherit', padding: '0.3rem 0', borderBottom: '1px dotted rgba(41,39,35,0.2)', flexWrap: 'nowrap' }}>
                  <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <span className="mono tiny" style={{ color: '#74313D', marginRight: 6 }}>
                      {t.code}
                    </span>
                    {t.title} {t.lessonId && <span style={{ color: '#74313D' }}>❦</span>}
                  </span>
                  <i className={`dot ${reports.get(t.id)?.state ?? 'not-started'}`} />
                </a>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function TopicStudy({ nodeId, tab }: { nodeId: ID; tab: Tab }) {
  const { state, reports, touchProgress, log, mutate, notify } = useStore();
  const node = state.curriculum.nodes[nodeId];
  const subject = state.curriculum.subjects[node.subjectId];
  const lesson = node.lessonId ? state.content.lessons[node.lessonId] : undefined;
  const report = reports.get(nodeId)!;
  const prog = state.progressData.progress[nodeId];
  const anc = ancestors(state.curriculum, nodeId);
  const unit = anc.find((a) => a.kind === 'unit');
  const questions = node.questionIds.map((q) => state.content.questions[q]).filter(Boolean) as Question[];
  const sims = node.simulationIds.map((s) => SIM_BY_ID[s]).filter(Boolean);
  const [editing, setEditing] = useState(false);
  const bookmarked = state.notes.bookmarks.includes(nodeId);

  // Record that the topic was opened (once per visit).
  const logged = useRef<string | null>(null);
  useEffect(() => {
    if (logged.current === nodeId) return;
    logged.current = nodeId;
    if (lesson) touchProgress(nodeId, (p) => void (p.theoryOpenedAt ??= new Date().toISOString()));
    log('theory', lesson ? 'Opened the lesson' : 'Opened the topic', nodeId);
  }, [nodeId, lesson, touchProgress, log]);

  const ordered = useMemo(() => subjectNodesInOrder(state.curriculum, node.subjectId).filter(isStudyNode), [state.curriculum, node.subjectId]);
  const idx = ordered.findIndex((n) => n.id === nodeId);
  const prev = ordered[idx - 1];
  const next = ordered[idx + 1];

  const tabs: { id: Tab; label: string }[] = [
    { id: 'theory', label: 'Theory' },
    { id: 'explore', label: `Visual exploration${sims.length ? ` (${sims.length})` : ''}` },
    { id: 'guided', label: 'Guided learning' },
    { id: 'independent', label: `Independent application${questions.length ? ` (${questions.length})` : ''}` },
    { id: 'mastery', label: 'Prerequisites & mastery' },
    { id: 'notes', label: 'Notes' },
  ];

  return (
    <div className="stack">
      <div className="crumbs">
        <a href={href('study')}>Study Room</a> / <a href={href('academy', subject.id)}>{subject.name}</a>
        {anc
          .filter((a) => a.kind !== 'course')
          .map((a) => (
            <span key={a.id}>
              {' '}
              / <a href={href('academy', subject.id) + `?node=${a.id}`}>{nodeLabel(a)}</a>
            </span>
          ))}
      </div>
      <PageHeader
        eyebrow={`${subject.shortName} · ${node.kind} ${node.code ?? ''}`}
        title={node.title}
        lede={node.summary || undefined}
        actions={
          <>
            <MasteryChip state={report.state} overridden={report.overridden} />
            <ProvenanceChip p={lesson?.provenance ?? node.provenance} />
            {node.advanced && <span className="chip tag">University extension</span>}
            {node.optional && <span className="chip tag">Optional</span>}
            <button
              className="btn ghost small"
              onClick={() =>
                mutate((s) => {
                  const b = s.notes.bookmarks;
                  const i = b.indexOf(nodeId);
                  if (i >= 0) b.splice(i, 1);
                  else b.push(nodeId);
                })
              }
              aria-pressed={bookmarked}
            >
              <Icon.bookmark filled={bookmarked} /> {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
          </>
        }
      />

      <div className="grid sidebar-right">
        <div style={{ minWidth: 0 }}>
          <Tabs tabs={tabs} value={tab} onChange={(t) => setQuery('tab', t)} />

          {tab === 'theory' &&
            (editing && lesson ? (
              <LessonEditor lesson={lesson} onClose={() => setEditing(false)} />
            ) : lesson ? (
              <>
                <LessonView lesson={lesson} />
                <div className="row" style={{ marginTop: '1.5rem' }}>
                  {prog?.lessonCompletedAt ? (
                    <span className="small muted">You marked this lesson as read. Reading is not mastery: try the guided and independent work next.</span>
                  ) : (
                    <button
                      className="btn primary"
                      onClick={() => {
                        touchProgress(nodeId, (p) => void (p.lessonCompletedAt = new Date().toISOString()));
                        log('theory', 'Finished reading the lesson', nodeId);
                      }}
                    >
                      Mark lesson as read
                    </button>
                  )}
                  <button className="btn ghost" onClick={() => setEditing(true)}>
                    Edit lesson
                  </button>
                </div>
              </>
            ) : (
              <NoLesson nodeId={nodeId} />
            ))}

          {tab === 'explore' &&
            (sims.length ? (
              <div className="stack">
                {sims.map((sim) => (
                  <SimulationBench key={sim.id} sim={sim} nodeId={nodeId} compact />
                ))}
              </div>
            ) : (
              <Empty>
                No interactive model is linked to this topic yet. Link one from My Academy (Learning activities → Simulations), or browse the <a href={href('lab')}>Laboratory</a>.
              </Empty>
            ))}

          {tab === 'guided' && <GuidedTab nodeId={nodeId} questions={questions} />}

          {tab === 'independent' &&
            (questions.length ? (
              <AssessmentSession key={nodeId} questions={questions} mode="independent" nodeFor={() => nodeId} />
            ) : (
              <Empty>
                No assessment items for this topic yet. You can write your own in <a href={href('academy', subject.id) + `?node=${nodeId}`}>My Academy</a>.
              </Empty>
            ))}

          {tab === 'mastery' && <MasteryTab nodeId={nodeId} />}

          {tab === 'notes' && (
            <div className="stack">
              <label className="field">
                <span>Personal notes for this topic</span>
                <CommitTextarea value={node.notes} onCommit={(v) => mutate((s) => void (s.curriculum.nodes[nodeId].notes = v))} rows={10} placeholder="Summaries, questions to ask, connections you noticed…" />
              </label>
              <div className="row">
                <button
                  className="btn"
                  onClick={() => {
                    const id = uid('lib');
                    mutate((s) => {
                      s.notes.library.push({
                        id,
                        title: node.title,
                        definition: node.summary,
                        body: node.notes,
                        equations: [],
                        tags: [subject.shortName.toLowerCase(), ...(node.terminology.slice(0, 3) ?? [])],
                        relatedNodeIds: [nodeId],
                        relatedEntryIds: [],
                        references: node.references,
                        notes: '',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                      });
                    });
                    notify('Library entry created');
                    navigate(href('library', id));
                  }}
                >
                  Create a library entry from these notes
                </button>
              </div>
            </div>
          )}

          <div className="row between" style={{ marginTop: '2rem', borderTop: '1px solid rgba(41,39,35,0.22)', paddingTop: '0.8rem' }}>
            {prev ? <a href={href('study', prev.id)}>← {nodeLabel(prev)}</a> : <span />}
            {next ? <a href={href('study', next.id)}>{nodeLabel(next)} →</a> : <span />}
          </div>
        </div>

        <aside className="stack" style={{ alignSelf: 'start', position: 'sticky', top: '1rem' }}>
          <section className="panel">
            <h4>About this topic</h4>
            <dl className="kv">
              <dt>Level</dt>
              <dd>{node.advanced ? 'University extension' : subject.level}</dd>
              <dt>Unit</dt>
              <dd>{unit ? nodeLabel(unit) : '—'}</dd>
              <dt>Study time</dt>
              <dd>≈ {minutes(node.estMinutes)}</dd>
              <dt>Mastery</dt>
              <dd>{report.summary}</dd>
            </dl>
          </section>
          <section className="panel">
            <h4>Learning objectives</h4>
            {node.objectives.length ? (
              <ol className="small" style={{ paddingLeft: '1.1rem', margin: 0 }}>
                {node.objectives.map((o) => (
                  <li key={o.id}>{o.text}</li>
                ))}
              </ol>
            ) : unit?.objectives.length ? (
              <>
                <p className="tiny muted" style={{ marginTop: 0 }}>
                  No topic-level objectives yet; showing the unit's:
                </p>
                <ol className="small" style={{ paddingLeft: '1.1rem', margin: 0 }}>
                  {unit.objectives.map((o) => (
                    <li key={o.id}>{o.text}</li>
                  ))}
                </ol>
              </>
            ) : (
              <p className="small muted">None recorded.</p>
            )}
          </section>
          {node.terminology.length > 0 && (
            <section className="panel">
              <h4>Terminology</h4>
              <div className="row" style={{ gap: 4 }}>
                {node.terminology.map((t) => (
                  <span key={t} className="chip tag">
                    {t}
                  </span>
                ))}
              </div>
            </section>
          )}
          <PrereqSummary nodeId={nodeId} />
          <section className="panel">
            <h4>References</h4>
            {[...(lesson?.references ?? []), ...node.references].length ? (
              <ul className="small" style={{ paddingLeft: '1.1rem', margin: 0 }}>
                {[...(lesson?.references ?? []), ...node.references].map((r) => (
                  <li key={r.id}>
                    {r.url ? (
                      <a href={r.url} target="_blank" rel="noreferrer">
                        {r.title}
                      </a>
                    ) : (
                      r.title
                    )}
                    {r.author && <span className="muted">, {r.author}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="small muted">
                Subject references: {subject.references.map((r) => r.title).join('; ') || 'none'}.
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

function NoLesson({ nodeId }: { nodeId: ID }) {
  const { state, mutate } = useStore();
  const node = state.curriculum.nodes[nodeId];
  return (
    <div className="stack">
      <div className="notice">
        <strong>No lesson has been written for this topic yet.</strong> The curriculum structure follows the course framework, but The Atelier does not generate explanations automatically (no AI service is connected) and will not show placeholder text as if it were teaching. Full lessons currently exist for the topics marked ❦. You can write your own lesson here; it will be stored as your content.
      </div>
      {node.summary && <p>{node.summary}</p>}
      <div className="row">
        <button
          className="btn primary"
          onClick={() =>
            mutate((s) => {
              const id = uid('l');
              s.content.lessons[id] = { id, nodeId, title: node.title, blocks: [{ type: 'heading', text: 'Introduction' }, { type: 'text', md: '' }], guided: [], references: [], provenance: 'user', updatedAt: new Date().toISOString() };
              s.curriculum.nodes[nodeId].lessonId = id;
            })
          }
        >
          Write a lesson for this topic
        </button>
        <a className="btn" href={href('study') + ''} onClick={(e) => { e.preventDefault(); navigate(href('study')); }}>
          Browse topics with lessons
        </a>
      </div>
    </div>
  );
}

function GuidedTab({ nodeId, questions }: { nodeId: ID; questions: Question[] }) {
  const { state, mutate, log, touchProgress } = useStore();
  const node = state.curriculum.nodes[nodeId];
  const lesson = node.lessonId ? state.content.lessons[node.lessonId] : undefined;
  const prog = state.progressData.progress[nodeId];
  const [answers, setAnswers] = useState<Record<ID, Answer>>({});
  const [checked, setChecked] = useState<Record<ID, boolean>>({});
  const objective = questions.filter((q) => q.type !== 'explain');

  return (
    <div className="stack">
      {lesson?.guided.length ? (
        lesson.guided.map((g, i) => (
          <GuidedRunner
            key={g.id}
            activity={g}
            // Guidance fades: hints are shown openly in the first activity only.
            hintsOpen={i === 0}
            done={prog?.guidedCompleted.includes(g.id) ?? false}
            onComplete={() => {
              touchProgress(nodeId, (p) => {
                if (!p.guidedCompleted.includes(g.id)) p.guidedCompleted.push(g.id);
              });
              log('guided', `Completed guided activity: ${g.title}`, nodeId);
            }}
          />
        ))
      ) : (
        <p className="small muted">No step-by-step guided activity has been written for this topic yet.</p>
      )}
      {objective.length > 0 && (
        <section className="stack">
          <h3 style={{ marginBottom: 0 }}>Guided practice</h3>
          <p className="small muted" style={{ marginTop: 0 }}>
            Immediate feedback after each answer. These attempts count as practice, not as independent evidence of mastery.
          </p>
          {objective.map((q, i) => (
            <QuestionCard
              key={q.id}
              q={q}
              index={i}
              immediate
              answer={answers[q.id] ?? { response: '' }}
              onAnswer={(a) => setAnswers((x) => ({ ...x, [q.id]: a }))}
              reveal={!!checked[q.id]}
              onCheck={(g) => {
                setChecked((c) => ({ ...c, [q.id]: true }));
                mutate((s) => {
                  s.progressData.attempts.push({ id: uid('at'), questionId: q.id, nodeId, at: new Date().toISOString(), mode: 'guided', score: g.score, correct: g.correct, response: answers[q.id]?.response ?? '', selfAssessed: false });
                });
              }}
            />
          ))}
        </section>
      )}
    </div>
  );
}

function PrereqSummary({ nodeId }: { nodeId: ID }) {
  const { state, reports } = useStore();
  const { direct } = evaluatePrerequisites(state, reports, nodeId);
  const missing = direct.filter((d) => !d.satisfied).length;
  return (
    <section className="panel">
      <h4>Prerequisites</h4>
      {direct.length ? (
        <>
          <ul className="small" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {direct.slice(0, 6).map((d) => (
              <li key={d.node.id}>
                <span style={{ color: d.satisfied ? '#4e5440' : '#74313D' }}>{d.satisfied ? '✓' : '○'}</span> <a href={href('study', d.node.id)}>{nodeLabel(d.node)}</a>
              </li>
            ))}
            {direct.length > 6 && <li className="tiny muted">and {direct.length - 6} more</li>}
          </ul>
          {missing > 0 && (
            <a className="btn small" style={{ marginTop: 8 }} href={href('study', nodeId) + '?tab=mastery'}>
              Evaluate readiness
            </a>
          )}
        </>
      ) : (
        <p className="small muted">None.</p>
      )}
    </section>
  );
}

function MasteryTab({ nodeId }: { nodeId: ID }) {
  const { state, reports, touchProgress, log } = useStore();
  const node = state.curriculum.nodes[nodeId];
  const report = reports.get(nodeId)!;
  const prog = state.progressData.progress[nodeId];
  const { direct, pathway } = evaluatePrerequisites(state, reports, nodeId);
  const [ovState, setOvState] = useState<MasteryState>(prog?.override?.state ?? report.state);
  const [ovNote, setOvNote] = useState(prog?.override?.note ?? '');
  const attempts = state.progressData.attempts.filter((a) => a.nodeId === nodeId).slice(-12).reverse();

  return (
    <div className="stack">
      <section className="panel framed">
        <div className="panel-title">
          <h3>Mastery evidence</h3>
          <MasteryChip state={report.state} overridden={report.overridden} />
        </div>
        <p className="small" style={{ marginTop: 0 }}>
          {report.summary} Criteria can be changed in <a href={href('settings')}>Settings</a>.
        </p>
        <ul className="list">
          {report.criteria.map((c) => (
            <li key={c.label} className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
              <span style={{ color: c.met ? '#4e5440' : '#74313D', fontSize: '1.1rem', width: 20 }}>{c.met ? '✓' : '○'}</span>
              <div>
                <div>{c.label}</div>
                <div className="tiny muted">{c.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <div className="panel-title">
          <h3>Readiness: prerequisite evaluation</h3>
        </div>
        {direct.length === 0 ? (
          <p className="small muted">This topic has no recorded prerequisites.</p>
        ) : (
          <>
            <p className="small" style={{ marginTop: 0 }}>
              A prerequisite counts as satisfied when you have demonstrated it (under review or mastered), marked it complete, or told The Atelier you already know it. Nothing is forced: you can always start the topic anyway.
            </p>
            <ul className="list">
              {direct.map((d) => (
                <PrereqRow key={d.node.id} id={d.node.id} satisfied={d.satisfied} />
              ))}
            </ul>
            {pathway.length > 0 && (
              <>
                <h4 style={{ marginTop: '1rem' }}>Suggested preparation pathway</h4>
                <p className="small muted" style={{ marginTop: 0 }}>
                  The shortest set of not-yet-demonstrated topics underneath this one, in the order to study them. Waive any you already know.
                </p>
                <ol className="small">
                  {pathway.map((p) => (
                    <li key={p.node.id} style={{ marginBottom: 4 }}>
                      <a href={href('study', p.node.id)}>{nodeLabel(p.node)}</a>{' '}
                      <span className="tiny muted">
                        {state.curriculum.subjects[p.node.subjectId]?.shortName} · {p.report ? MASTERY_LABEL[p.report.state] : ''}
                      </span>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </>
        )}
      </section>

      <section className="panel">
        <div className="panel-title">
          <h3>Manual override</h3>
        </div>
        <p className="small" style={{ marginTop: 0 }}>
          Use this when you have evidence the app cannot see (e.g. you passed an exam on it). Overrides are marked with * everywhere and can be removed.
        </p>
        <div className="row">
          <select value={ovState} onChange={(e) => setOvState(e.target.value as MasteryState)} style={{ width: 'auto' }} aria-label="Override state">
            {MASTERY_ORDER.map((s) => (
              <option key={s} value={s}>
                {MASTERY_LABEL[s]}
              </option>
            ))}
          </select>
          <input value={ovNote} onChange={(e) => setOvNote(e.target.value)} placeholder="Reason (required)" style={{ flex: 1, minWidth: 200 }} aria-label="Override reason" />
          <button
            className="btn"
            disabled={!ovNote.trim()}
            onClick={() => {
              touchProgress(nodeId, (p) => void (p.override = { state: ovState, note: ovNote.trim(), at: new Date().toISOString() }));
              log('curriculum', `Mastery manually set to ${MASTERY_LABEL[ovState]}`, nodeId);
            }}
          >
            Apply override
          </button>
          {prog?.override && (
            <button className="btn ghost" onClick={() => touchProgress(nodeId, (p) => void delete p.override)}>
              Remove override
            </button>
          )}
        </div>
      </section>

      <section className="panel">
        <div className="panel-title">
          <h3>Attempt history</h3>
        </div>
        {attempts.length ? (
          <table className="data">
            <thead>
              <tr>
                <th>When</th>
                <th>Mode</th>
                <th>Question</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((a) => (
                <tr key={a.id}>
                  <td>{new Date(a.at).toLocaleString()}</td>
                  <td>{a.mode}</td>
                  <td style={{ textAlign: 'left' }}>{state.content.questions[a.questionId]?.concept ?? a.questionId}</td>
                  <td>{a.selfAssessed ? `${Math.round(a.score * 100)}% (self)` : a.correct ? '✓' : '✗'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="small muted">No attempts yet for {node.title}.</p>
        )}
      </section>
    </div>
  );
}

function PrereqRow({ id, satisfied }: { id: ID; satisfied: boolean }) {
  const { state, reports, touchProgress } = useStore();
  const n = state.curriculum.nodes[id];
  const prog = state.progressData.progress[id];
  const r = reports.get(id);
  const study = isStudyNode(n);
  return (
    <li className="row between">
      <div style={{ minWidth: 0 }}>
        <span style={{ color: satisfied ? '#4e5440' : '#74313D' }}>{satisfied ? '✓' : '○'}</span> <a href={href('study', id)}>{nodeLabel(n)}</a>{' '}
        <span className="tiny muted">
          {n.kind}
          {study && r ? ` · ${MASTERY_LABEL[r.state]}` : ''}
          {prog?.prerequisiteWaived ? ' · waived by you' : ''}
        </span>
      </div>
      <div className="row">
        {study && n.questionIds.length > 0 && !satisfied && (
          <a className="btn small" href={href('study', id) + '?tab=independent'}>
            Quick check
          </a>
        )}
        {prog?.prerequisiteWaived ? (
          <button className="btn small ghost" onClick={() => touchProgress(id, (p) => void (p.prerequisiteWaived = false))}>
            Undo waive
          </button>
        ) : (
          !satisfied && (
            <button className="btn small ghost" onClick={() => touchProgress(id, (p) => void (p.prerequisiteWaived = true))}>
              I already know this
            </button>
          )
        )}
      </div>
    </li>
  );
}

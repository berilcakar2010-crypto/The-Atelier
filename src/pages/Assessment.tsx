import { useMemo, useState } from 'react';
import { AssessmentSession } from '../components/AssessmentSession';
import { Compass } from '../components/illustrations/Emblems';
import { Inline, Markdown } from '../components/Markdown';
import { MasteryChip, PageHeader, Tabs } from '../components/ui';
import type { ID, Question } from '../domain/types';
import { descendants, isStudyNode, nodeLabel, subjectNodesInOrder } from '../engine/curriculum';
import { gradeExplanation, keyTermCoverage } from '../engine/grading';
import { uid } from '../lib/id';
import { href, setQuery, type Route } from '../lib/router';
import { useStore } from '../store/store';

type Mode = 'topic' | 'cumulative' | 'oral';

export function AssessmentCenter({ route }: { route: Route }) {
  const { state } = useStore();
  const cumulativeParam = route.query.get('cumulative');
  const mode: Mode = (route.query.get('mode') as Mode) ?? (cumulativeParam ? 'cumulative' : 'topic');
  const subjectId = route.query.get('subject') ?? state.curriculum.subjectOrder[0];
  const bank = Object.values(state.content.questions);

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Assessment Center"
        title="Demonstrate what you know"
        lede="Reading a topic is not the same as understanding it. Independent assessments, cumulative assessments that connect topics, and oral-style explanations all feed the mastery record."
        plate={<Compass size={110} />}
      />
      <div className="grid cols-4">
        <div className="panel stat">
          <span className="stat-value">{bank.length}</span>
          <span className="stat-label">Items in the bank</span>
        </div>
        <div className="panel stat">
          <span className="stat-value">{bank.filter((q) => q.type === 'explain').length}</span>
          <span className="stat-label">Explanation items</span>
        </div>
        <div className="panel stat">
          <span className="stat-value">{state.progressData.attempts.filter((a) => a.mode !== 'guided').length}</span>
          <span className="stat-label">Independent attempts</span>
        </div>
        <div className="panel stat">
          <span className="stat-value">{new Set(bank.flatMap((q) => q.nodeIds)).size}</span>
          <span className="stat-label">Topics with items</span>
        </div>
      </div>
      <Tabs
        tabs={[
          { id: 'topic', label: 'Topic assessment' },
          { id: 'cumulative', label: 'Cumulative assessment' },
          { id: 'oral', label: 'Oral examination' },
        ]}
        value={mode}
        onChange={(m) => setQuery('mode', m)}
      />
      <div className="row">
        <label className="row small">
          Subject
          <select value={subjectId} onChange={(e) => setQuery('subject', e.target.value)} style={{ width: 'auto' }}>
            {state.curriculum.subjectOrder.map((id) => (
              <option key={id} value={id}>
                {state.curriculum.subjects[id].name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {mode === 'topic' && <TopicList subjectId={subjectId} />}
      {mode === 'cumulative' && <Cumulative key={subjectId + (cumulativeParam ?? '')} subjectId={subjectId} initialScope={cumulativeParam ?? undefined} />}
      {mode === 'oral' && <Oral subjectId={subjectId} />}
    </div>
  );
}

function TopicList({ subjectId }: { subjectId: ID }) {
  const { state, reports } = useStore();
  const topics = subjectNodesInOrder(state.curriculum, subjectId).filter((n) => isStudyNode(n) && n.questionIds.length > 0);
  if (!topics.length) return <div className="empty">No topics in this subject have assessment items yet. Add questions in My Academy.</div>;
  return (
    <section className="panel">
      <table className="data">
        <thead>
          <tr>
            <th>Topic</th>
            <th>Items</th>
            <th>Accuracy</th>
            <th>State</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {topics.map((t) => {
            const r = reports.get(t.id)!;
            return (
              <tr key={t.id}>
                <td>
                  <a href={href('study', t.id)}>{nodeLabel(t)}</a>
                </td>
                <td>{t.questionIds.length}</td>
                <td>{r.accuracy === null ? '—' : `${Math.round(r.accuracy * 100)}%`}</td>
                <td>
                  <MasteryChip state={r.state} overridden={r.overridden} />
                </td>
                <td>
                  <a className="btn small primary" href={href('study', t.id) + '?tab=independent'}>
                    Start
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Cumulative({ subjectId, initialScope }: { subjectId: ID; initialScope?: ID }) {
  const { state } = useStore();
  const units = state.curriculum.subjects[subjectId].rootIds.flatMap((c) => state.curriculum.nodes[c]?.childIds ?? []).map((u) => state.curriculum.nodes[u]);
  const [scope, setScope] = useState<string>(initialScope && state.curriculum.nodes[initialScope]?.subjectId === subjectId ? initialScope : 'all');
  const [size, setSize] = useState(8);
  const [session, setSession] = useState<{ qs: Question[]; nodeOf: Record<ID, ID> } | null>(null);

  const pool = useMemo(() => {
    const ids = scope === 'all' ? subjectNodesInOrder(state.curriculum, subjectId).map((n) => n.id) : [scope, ...descendants(state.curriculum, scope)];
    const out: { q: Question; nodeId: ID }[] = [];
    const seen = new Set<ID>();
    for (const id of ids) {
      for (const qid of state.curriculum.nodes[id]?.questionIds ?? []) {
        const q = state.content.questions[qid];
        if (q && !seen.has(qid) && q.type !== 'explain') {
          seen.add(qid);
          out.push({ q, nodeId: id });
        }
      }
    }
    return out;
  }, [scope, subjectId, state.curriculum, state.content.questions]);
  const topicsCovered = new Set(pool.map((p) => p.nodeId)).size;

  if (session)
    return <AssessmentSession questions={session.qs} mode="cumulative" nodeFor={(q) => session.nodeOf[q.id]} title="Cumulative assessment" onDone={() => setSession(null)} />;

  return (
    <section className="panel stack">
      <p className="small" style={{ margin: 0 }}>
        Mixed questions from several topics, in random order, without telling you which topic each comes from until you submit. This tests whether you can recognise which idea a problem needs: the skill that separates understanding from recognition.
      </p>
      <div className="row">
        <label className="row small">
          Scope
          <select value={scope} onChange={(e) => setScope(e.target.value)} style={{ width: 'auto' }}>
            <option value="all">Whole subject</option>
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {nodeLabel(u)}
              </option>
            ))}
          </select>
        </label>
        <label className="row small">
          Questions
          <input type="number" min={2} max={30} value={size} onChange={(e) => setSize(Number(e.target.value))} style={{ width: 80 }} />
        </label>
        <span className="small muted">
          Pool: {pool.length} items from {topicsCovered} topic{topicsCovered === 1 ? '' : 's'}
        </span>
      </div>
      {topicsCovered < 2 && <div className="notice small">This scope has items from fewer than two topics, so it cannot test connections yet. Choose a wider scope or add items.</div>}
      <div>
        <button
          className="btn primary"
          disabled={pool.length < 2}
          onClick={() => {
            const pick = shuffle(pool).slice(0, Math.max(2, size));
            setSession({ qs: pick.map((p) => p.q), nodeOf: Object.fromEntries(pick.map((p) => [p.q.id, p.nodeId])) });
          }}
        >
          Begin cumulative assessment
        </button>
      </div>
    </section>
  );
}

function Oral({ subjectId }: { subjectId: ID }) {
  const { state } = useStore();
  const items = subjectNodesInOrder(state.curriculum, subjectId).flatMap((n) =>
    n.questionIds
      .map((id) => state.content.questions[id])
      .filter((q): q is Question => !!q && q.type === 'explain')
      .map((q) => ({ q, nodeId: n.id })),
  );
  const [active, setActive] = useState<{ q: Question; nodeId: ID } | null>(null);
  if (active) return <OralExam q={active.q} nodeId={active.nodeId} onExit={() => setActive(null)} />;
  return (
    <section className="stack">
      <div className="notice">
        <strong>How the oral examination works here.</strong> You explain an answer in your own words, then answer pre-written follow-up questions that probe the reasoning behind it. No AI is connected, so The Atelier cannot judge accuracy or invent new follow-ups: at the end you compare your explanation with a model answer and a rubric, and a simple scan shows which key terms you used. The interface is designed so an AI examiner can be connected later without changing how attempts are recorded.
      </div>
      {items.length ? (
        <div className="grid cols-2">
          {items.map(({ q, nodeId }) => (
            <div key={q.id} className="panel">
              <div className="tiny muted">{nodeLabel(state.curriculum.nodes[nodeId])}</div>
              <Markdown md={q.stem} />
              <button className="btn primary small" onClick={() => setActive({ q, nodeId })}>
                Begin examination
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">No explanation items in this subject yet.</div>
      )}
    </section>
  );
}

function OralExam({ q, nodeId, onExit }: { q: Question; nodeId: ID; onExit: () => void }) {
  const { mutate, log } = useStore();
  const followUps = q.followUps ?? [];
  const [stage, setStage] = useState(0); // 0 = main answer, 1..n = follow-ups, n+1 = review, n+2 = recorded
  const [answers, setAnswers] = useState<string[]>(['', ...followUps.map(() => '')]);
  const [ticked, setTicked] = useState<boolean[]>((q.rubric ?? []).map(() => false));
  const review = followUps.length + 1;
  const allText = answers.join('\n');
  const g = gradeExplanation(q, ticked);

  return (
    <section className="panel framed stack">
      <div className="row between">
        <span className="eyebrow">Oral examination</span>
        <button className="btn ghost small" onClick={onExit}>
          Leave
        </button>
      </div>
      <div className="question">
        <div className="block-label">Examiner</div>
        <Markdown md={q.stem} />
        {stage === 0 ? (
          <>
            <textarea rows={7} value={answers[0]} onChange={(e) => setAnswers([e.target.value, ...answers.slice(1)])} placeholder="Explain as if speaking to an examiner: define terms, give the mechanism or derivation, and justify each step." aria-label="Your explanation" />
            <button className="btn primary small" style={{ marginTop: 8 }} disabled={answers[0].trim().length < 20} onClick={() => setStage(1)}>
              Submit explanation
            </button>
          </>
        ) : (
          <p className="small" style={{ whiteSpace: 'pre-wrap' }}>
            {answers[0]}
          </p>
        )}
      </div>
      {followUps.map((f, i) =>
        stage >= i + 1 ? (
          <div className="question" key={i}>
            <div className="block-label">Follow-up {i + 1}</div>
            <p>
              <Inline text={f} />
            </p>
            {stage === i + 1 ? (
              <>
                <textarea rows={4} value={answers[i + 1]} onChange={(e) => setAnswers(answers.map((a, j) => (j === i + 1 ? e.target.value : a)))} aria-label={`Follow-up ${i + 1}`} />
                <div className="row" style={{ marginTop: 8 }}>
                  <button className="btn primary small" disabled={!answers[i + 1].trim()} onClick={() => setStage(i + 2)}>
                    Answer
                  </button>
                  <button className="btn ghost small" onClick={() => setStage(i + 2)}>
                    I don’t know
                  </button>
                </div>
              </>
            ) : (
              <p className="small" style={{ whiteSpace: 'pre-wrap' }}>
                {answers[i + 1] || <span className="muted">(no answer)</span>}
              </p>
            )}
          </div>
        ) : null,
      )}
      {stage >= review && (
        <div className="stack">
          <div>
            <h4>Key terms you used</h4>
            <div className="row">
              {keyTermCoverage(q, allText).map((c) => (
                <span key={c.term} className="chip tag" style={{ color: c.found ? '#4e5440' : undefined, borderColor: c.found ? '#858B72' : undefined }}>
                  {c.found ? '✓' : '·'} {c.term}
                </span>
              ))}
            </div>
            <p className="tiny muted">A word scan only: using a term is not the same as using it correctly.</p>
          </div>
          <div>
            <h4>Model answer</h4>
            <Markdown md={q.solution} />
          </div>
          <div>
            <h4>Rubric: tick what your explanation genuinely established</h4>
            {(q.rubric ?? []).map((r, i) => (
              <label key={i} className="checkbox" style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 4 }}>
                <input type="checkbox" disabled={stage > review} checked={ticked[i]} onChange={(e) => setTicked(ticked.map((t, j) => (j === i ? e.target.checked : t)))} />
                <span>{r}</span>
              </label>
            ))}
          </div>
          {stage === review ? (
            <button
              className="btn primary"
              onClick={() => {
                mutate((s) => {
                  s.progressData.attempts.push({ id: uid('at'), questionId: q.id, nodeId, at: new Date().toISOString(), mode: 'oral', score: g.score, correct: g.correct, response: allText.slice(0, 4000), selfAssessed: true });
                });
                log('assessment', `Oral examination: ${Math.round(g.score * 100)}% of rubric (self-assessed)`, nodeId);
                setStage(review + 1);
              }}
            >
              Record self-assessment ({Math.round(g.score * 100)}%)
            </button>
          ) : (
            <div className="notice sage small">
              Recorded. Missing reasoning to revisit: {(q.rubric ?? []).filter((_, i) => !ticked[i]).join(' · ') || 'none'}.{' '}
              <a href={href('study', nodeId)}>Return to the topic</a>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

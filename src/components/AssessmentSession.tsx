import { useState } from 'react';
import type { AttemptMode, ID, Question } from '../domain/types';
import { gradeExplanation, gradeObjective } from '../engine/grading';
import { nodeLabel } from '../engine/curriculum';
import { uid } from '../lib/id';
import { href } from '../lib/router';
import { useStore } from '../store/store';
import { QuestionCard, type Answer } from './QuestionCard';

/**
 * Independent / cumulative assessment. Answers stay hidden until the whole
 * set is submitted; then every item shows full feedback and the attempts are
 * recorded as evidence for the mastery engine.
 */
export function AssessmentSession({ questions, mode, nodeFor, title, onDone }: { questions: Question[]; mode: AttemptMode; nodeFor: (q: Question) => ID; title?: string; onDone?: () => void }) {
  const { state, mutate, log } = useStore();
  const [answers, setAnswers] = useState<Record<ID, Answer>>({});
  const [submitted, setSubmitted] = useState(false);
  const [rubricStage, setRubricStage] = useState(false);

  const explainQs = questions.filter((q) => q.type === 'explain');
  const answeredCount = questions.filter((q) => (answers[q.id]?.response ?? '').trim()).length;

  const submit = () => {
    const now = new Date().toISOString();
    const results = questions.map((q) => {
      const a = answers[q.id] ?? { response: '' };
      const g = q.type === 'explain' ? gradeExplanation(q, a.ticked ?? []) : gradeObjective(q, a.response);
      return { q, a, g };
    });
    mutate((s) => {
      for (const { q, a, g } of results) {
        if (!a.response.trim()) continue; // blank answers are not evidence either way
        s.progressData.attempts.push({ id: uid('at'), questionId: q.id, nodeId: nodeFor(q), at: now, mode, score: g.score, correct: g.correct, response: a.response.slice(0, 4000), selfAssessed: g.selfAssessed });
      }
    });
    const correct = results.filter((r) => r.g.correct).length;
    log('assessment', `${mode === 'cumulative' ? 'Cumulative' : 'Independent'} assessment: ${correct}/${questions.length}`, nodeFor(questions[0]));
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!questions.length) return <div className="empty">No assessment items for this selection yet. Add questions from My Academy.</div>;

  const results = submitted
    ? questions.map((q) => {
        const a = answers[q.id] ?? { response: '' };
        return q.type === 'explain' ? gradeExplanation(q, a.ticked ?? []) : gradeObjective(q, a.response);
      })
    : [];
  const score = results.filter((r) => r.correct).length;

  return (
    <div className="stack">
      {title && <h3 style={{ margin: 0 }}>{title}</h3>}
      {!submitted ? (
        <div className="notice small">
          <strong>Independent conditions.</strong> No hints, and no feedback until you submit the whole set. Blank answers are not recorded. Written explanations are compared with a rubric by you after submission, because no AI evaluator is connected.
        </div>
      ) : (
        <div className="panel framed">
          <div className="row between">
            <div>
              <div className="stat-label">Result</div>
              <div className="stat-value">
                {score} / {questions.length}
              </div>
            </div>
            <div className="small muted" style={{ maxWidth: 420 }}>
              Your answers are recorded as evidence. Mastery also needs a delayed retention check, so a perfect score today moves a topic to “Under review”, not straight to “Mastered”.
            </div>
          </div>
          <RevisionAdvice questions={questions} results={results.map((r) => r.correct)} nodeFor={nodeFor} />
          {onDone && (
            <button className="btn" onClick={onDone} style={{ marginTop: '0.6rem' }}>
              Finish
            </button>
          )}
        </div>
      )}

      {questions.map((q, i) => (
        <QuestionCard
          key={q.id}
          q={q}
          index={i}
          answer={answers[q.id] ?? { response: '' }}
          onAnswer={(a) => setAnswers((x) => ({ ...x, [q.id]: a }))}
          reveal={submitted}
          relatedTitle={mode === 'cumulative' ? nodeLabel(state.curriculum.nodes[nodeFor(q)]) : undefined}
        />
      ))}

      {!submitted &&
        (explainQs.length > 0 && !rubricStage ? (
          <div className="row">
            <button className="btn primary" onClick={() => setRubricStage(true)} disabled={answeredCount === 0}>
              Continue to self-assessment of {explainQs.length} explanation{explainQs.length === 1 ? '' : 's'}
            </button>
            <span className="small muted">
              {answeredCount} of {questions.length} answered
            </span>
          </div>
        ) : (
          <>
            {rubricStage && explainQs.length > 0 && (
              <div className="stack">
                <div className="notice sage small">Tick each rubric point your explanation genuinely makes. Be strict: this is evidence for your own mastery record.</div>
                {explainQs.map((q) => (
                  <RubricOnly key={q.id} q={q} answer={answers[q.id] ?? { response: '' }} onAnswer={(a) => setAnswers((x) => ({ ...x, [q.id]: a }))} />
                ))}
              </div>
            )}
            <div className="row">
              <button className="btn primary" onClick={submit} disabled={answeredCount === 0}>
                Submit for feedback
              </button>
              <span className="small muted">
                {answeredCount} of {questions.length} answered
              </span>
            </div>
          </>
        ))}
    </div>
  );
}

function RubricOnly({ q, answer, onAnswer }: { q: Question; answer: Answer; onAnswer: (a: Answer) => void }) {
  const ticked = answer.ticked ?? (q.rubric ?? []).map(() => false);
  return (
    <div className="panel">
      <p className="small muted" style={{ marginTop: 0 }}>
        Your answer: “{answer.response || '(blank)'}”
      </p>
      {(q.rubric ?? []).map((r, i) => (
        <label key={i} className="checkbox" style={{ alignItems: 'flex-start', display: 'flex', marginBottom: 4 }}>
          <input
            type="checkbox"
            checked={ticked[i] ?? false}
            onChange={(e) => {
              const t = [...ticked];
              t[i] = e.target.checked;
              onAnswer({ ...answer, ticked: t });
            }}
          />
          <span>{r}</span>
        </label>
      ))}
      <p className="tiny muted" style={{ marginBottom: 0 }}>Self-assessed: {Math.round(gradeExplanation(q, ticked).score * 100)}%</p>
    </div>
  );
}

function RevisionAdvice({ questions, results, nodeFor }: { questions: Question[]; results: boolean[]; nodeFor: (q: Question) => ID }) {
  const { state } = useStore();
  const missed = questions.filter((_, i) => !results[i]);
  if (!missed.length) return <p className="small" style={{ marginBottom: 0 }}>Every item correct. Return in a few days for the retention check.</p>;
  const nodes = [...new Set(missed.map(nodeFor))].map((id) => state.curriculum.nodes[id]).filter(Boolean);
  const concepts = [...new Set(missed.map((q) => q.concept))];
  return (
    <div className="small" style={{ marginTop: '0.6rem' }}>
      <strong>Recommended revision:</strong> {concepts.join('; ')}.
      <div className="row" style={{ marginTop: 6 }}>
        {nodes.map((n) => (
          <span key={n.id} className="row" style={{ gap: 6 }}>
            <a className="btn small" href={href('study', n.id) + '?tab=theory'}>
              Re-read: {n.code ?? ''} {n.title.slice(0, 36)}
            </a>
            <a className="btn small ghost" href={href('study', n.id) + '?tab=guided'}>
              Guided practice
            </a>
          </span>
        ))}
      </div>
    </div>
  );
}

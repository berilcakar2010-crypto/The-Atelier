import { useState } from 'react';
import type { Question } from '../domain/types';
import { gradeExplanation, gradeObjective, keyTermCoverage, type GradeResult } from '../engine/grading';
import { Inline, Markdown } from './Markdown';

const LETTERS = 'ABCDEFGH';
const SKILL_LABEL = { concept: 'Concept', application: 'Application', interpretation: 'Interpretation', transfer: 'Transfer' };

export interface Answer {
  response: string;
  ticked?: boolean[];
}

/**
 * Renders one question. In `deferred` mode (independent assessment) the
 * feedback stays hidden until `reveal` is true; in immediate mode the learner
 * checks each answer and sees feedback straight away.
 */
export function QuestionCard({
  q,
  index,
  answer,
  onAnswer,
  reveal,
  onCheck,
  immediate,
  relatedTitle,
}: {
  q: Question;
  index?: number;
  answer: Answer;
  onAnswer: (a: Answer) => void;
  reveal: boolean;
  onCheck?: (g: GradeResult) => void;
  immediate?: boolean;
  relatedTitle?: string;
}) {
  const [stage, setStage] = useState<'answer' | 'rubric'>('answer');
  const locked = reveal;

  const objectiveResult = q.type !== 'explain' && reveal ? gradeObjective(q, answer.response) : null;

  const check = () => {
    if (q.type === 'explain') {
      setStage('rubric');
      return;
    }
    onCheck?.(gradeObjective(q, answer.response));
  };

  const ticked = answer.ticked ?? (q.rubric ?? []).map(() => false);

  return (
    <article className="question">
      <div className="question-head">
        {index !== undefined && <span className="serif" style={{ fontSize: '1.3rem', fontWeight: 700, color: '#74313D' }}>{index + 1}.</span>}
        <span className="chip tag">{SKILL_LABEL[q.skill]}</span>
        <span className="chip tag">{'●'.repeat(q.difficulty)}{'○'.repeat(3 - q.difficulty)}</span>
        {q.type === 'explain' && <span className="chip tag">Written explanation · self-assessed</span>}
        {relatedTitle && <span className="tiny muted">{relatedTitle}</span>}
      </div>
      <Markdown md={q.stem} />

      {q.type === 'mcq' &&
        q.options!.map((o, i) => {
          const chosen = answer.response === o.id;
          const cls = reveal ? (o.id === q.correctOptionId ? 'correct' : chosen ? 'wrong' : '') : chosen ? 'chosen' : '';
          return (
            <label key={o.id} className={`option ${cls}`}>
              <input type="radio" name={`q-${q.id}`} disabled={locked} checked={chosen} onChange={() => onAnswer({ response: o.id })} />
              <span className="letter">{LETTERS[i]}</span>
              <span style={{ flex: 1 }}>
                <Inline text={o.text} />
                {reveal && (
                  <span className="small muted" style={{ display: 'block', marginTop: '0.2rem' }}>
                    <Inline text={o.why} />
                  </span>
                )}
              </span>
            </label>
          );
        })}

      {q.type === 'numeric' && (
        <div className="row" style={{ maxWidth: 360 }}>
          <input
            type="text"
            inputMode="decimal"
            aria-label="Your answer"
            placeholder="Your answer (e.g. 0.25 or 1/4)"
            value={answer.response}
            disabled={locked}
            onChange={(e) => onAnswer({ response: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && immediate && answer.response && check()}
            style={{ flex: 1 }}
          />
          {q.unit && <span className="small muted">{q.unit}</span>}
        </div>
      )}

      {q.type === 'explain' && (
        <textarea
          rows={6}
          aria-label="Your explanation"
          placeholder="Explain in your own words. Aim for a complete chain of reasoning."
          value={answer.response}
          disabled={locked || stage === 'rubric'}
          onChange={(e) => onAnswer({ ...answer, response: e.target.value })}
        />
      )}

      {immediate && !reveal && (
        <div className="row" style={{ marginTop: '0.7rem' }}>
          <button className="btn primary small" onClick={check} disabled={!answer.response.trim()}>
            {q.type === 'explain' && stage === 'answer' ? 'Compare with the rubric' : 'Check answer'}
          </button>
        </div>
      )}

      {q.type === 'explain' && (stage === 'rubric' || reveal) && (
        <RubricPanel
          q={q}
          text={answer.response}
          ticked={ticked}
          locked={reveal}
          onTick={(t) => onAnswer({ ...answer, ticked: t })}
          onDone={immediate ? () => onCheck?.(gradeExplanation(q, ticked)) : undefined}
        />
      )}

      {reveal && q.type !== 'explain' && objectiveResult && <Feedback q={q} correct={objectiveResult.correct} />}
      {reveal && q.type === 'explain' && (
        <div className="feedback">
          <div className={`verdict ${gradeExplanation(q, ticked).correct ? 'ok' : 'no'}`}>
            Self-assessed: {Math.round(gradeExplanation(q, ticked).score * 100)}% of rubric points
          </div>
          <h4>Model answer</h4>
          <Markdown md={q.solution} />
        </div>
      )}
    </article>
  );
}

function RubricPanel({ q, text, ticked, locked, onTick, onDone }: { q: Question; text: string; ticked: boolean[]; locked: boolean; onTick: (t: boolean[]) => void; onDone?: () => void }) {
  const coverage = keyTermCoverage(q, text);
  return (
    <div className="feedback">
      <p className="small muted">
        No AI evaluator is connected, so your explanation is not marked automatically. Below is a simple key-term scan (it checks only whether words appear, not whether the reasoning is right). Then tick each rubric point your answer genuinely makes.
      </p>
      {coverage.length > 0 && (
        <div className="row small" style={{ marginBottom: '0.6rem' }}>
          <strong>Key terms:</strong>
          {coverage.map((c) => (
            <span key={c.term} className="chip tag" style={{ borderColor: c.found ? '#858B72' : undefined, color: c.found ? '#4e5440' : undefined }}>
              {c.found ? '✓' : '·'} {c.term}
            </span>
          ))}
        </div>
      )}
      <div className="stack" style={{ gap: '0.3rem' }}>
        {(q.rubric ?? []).map((r, i) => (
          <label key={i} className="checkbox" style={{ alignItems: 'flex-start' }}>
            <input
              type="checkbox"
              disabled={locked}
              checked={ticked[i] ?? false}
              onChange={(e) => {
                const t = [...ticked];
                t[i] = e.target.checked;
                onTick(t);
              }}
            />
            <span>
              <Inline text={r} />
            </span>
          </label>
        ))}
      </div>
      {onDone && !locked && (
        <button className="btn primary small" style={{ marginTop: '0.7rem' }} onClick={onDone}>
          Submit self-assessment
        </button>
      )}
    </div>
  );
}

export function Feedback({ q, correct }: { q: Question; correct: boolean }) {
  const correctText =
    q.type === 'mcq'
      ? `${LETTERS[q.options!.findIndex((o) => o.id === q.correctOptionId)]}`
      : q.type === 'numeric'
        ? `${q.answer}${q.unit ? ` ${q.unit}` : ''}${q.tolerance ? ` (±${q.tolerance})` : ''}`
        : '';
  return (
    <div className="feedback">
      <div className={`verdict ${correct ? 'ok' : 'no'}`}>{correct ? 'Correct.' : 'Not quite.'}</div>
      <p className="small">
        <strong>Correct answer:</strong> {correctText}
      </p>
      <h4>Worked solution</h4>
      <Markdown md={q.solution} />
      <dl className="kv">
        <dt>Concept tested</dt>
        <dd>{q.concept}</dd>
        {q.misconception && !correct && (
          <>
            <dt>Possible misconception</dt>
            <dd>{q.misconception}</dd>
          </>
        )}
      </dl>
    </div>
  );
}

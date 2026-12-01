import { useState } from 'react';
import type { GuidedActivity } from '../domain/types';
import { checkAnswer } from '../engine/grading';
import { Inline, Markdown } from './Markdown';

/**
 * Step-by-step guided activity. Each step must be answered correctly (or
 * explicitly revealed) before the next appears. `hintsOpen` controls fading:
 * later activities keep hints folded until the learner asks.
 */
export function GuidedRunner({ activity, hintsOpen, done, onComplete }: { activity: GuidedActivity; hintsOpen: boolean; done: boolean; onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'wrong' | 'right' | 'revealed'>('idle');
  const [tries, setTries] = useState(0);
  const [finished, setFinished] = useState(false);

  const s = activity.steps[step];
  const advance = () => {
    if (step + 1 >= activity.steps.length) {
      setFinished(true);
      onComplete();
    } else {
      setStep(step + 1);
      setInput('');
      setStatus('idle');
      setTries(0);
    }
  };
  const check = () => {
    if (checkAnswer(s.check, input)) setStatus('right');
    else {
      setStatus('wrong');
      setTries((t) => t + 1);
    }
  };

  return (
    <section className="panel framed">
      <div className="panel-title">
        <h3>{activity.title}</h3>
        <span className="tiny muted">{done || finished ? 'Completed ✓' : `Step ${step + 1} of ${activity.steps.length}`}</span>
      </div>
      <Markdown md={activity.intro} />
      {activity.steps.slice(0, finished ? activity.steps.length : step).map((p, i) => (
        <div key={i} className="small" style={{ borderLeft: '2px solid #858B72', paddingLeft: 10, margin: '0.5rem 0' }}>
          <Inline text={p.prompt} />
          <div className="muted">
            <Inline text={p.explanation} />
          </div>
        </div>
      ))}
      {!finished && (
        <div className="question" style={{ marginTop: '0.6rem' }}>
          <div className="block-label">Step {step + 1}</div>
          <Markdown md={s.prompt} />
          {s.check.kind === 'choice' ? (
            s.check.options.map((o) => (
              <label key={o.id} className={`option ${input === o.id ? 'chosen' : ''} ${status === 'right' && o.id === (s.check as { correctId: string }).correctId ? 'correct' : ''}`}>
                <input type="radio" name={`${activity.id}-${step}`} checked={input === o.id} onChange={() => setInput(o.id)} disabled={status === 'right' || status === 'revealed'} />
                <span>
                  <Inline text={o.text} />
                </span>
              </label>
            ))
          ) : (
            <div className="row" style={{ maxWidth: 320 }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && input && status !== 'right' && check()} placeholder="Your answer" aria-label="Your answer" disabled={status === 'right' || status === 'revealed'} />
              {s.check.unit && <span className="small muted">{s.check.unit}</span>}
            </div>
          )}
          {hintsOpen ? (
            <p className="small" style={{ color: '#6b645b' }}>
              <strong>Hint:</strong> <Inline text={s.hint} />
            </p>
          ) : (
            <details className="reveal" style={{ margin: '0.5rem 0' }}>
              <summary>Show a hint</summary>
              <p className="small">
                <Inline text={s.hint} />
              </p>
            </details>
          )}
          {status === 'wrong' && <p className="small" style={{ color: '#74313D' }}>Not yet. Check your working{tries >= 2 ? ', or reveal the step.' : '.'}</p>}
          {(status === 'right' || status === 'revealed') && (
            <div className={status === 'right' ? 'notice sage small' : 'notice small'}>
              {status === 'right' ? <strong>Correct. </strong> : <strong>Revealed. </strong>}
              <Inline text={s.explanation} />
            </div>
          )}
          <div className="row" style={{ marginTop: '0.6rem' }}>
            {status === 'right' || status === 'revealed' ? (
              <button className="btn primary small" onClick={advance}>
                {step + 1 >= activity.steps.length ? 'Finish' : 'Next step'}
              </button>
            ) : (
              <>
                <button className="btn primary small" onClick={check} disabled={!input}>
                  Check
                </button>
                {tries >= 2 && (
                  <button className="btn ghost small" onClick={() => setStatus('revealed')}>
                    Reveal this step
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}
      {finished && (
        <div className="row" style={{ marginTop: '0.6rem' }}>
          <span className="small">Activity complete. Next: try the independent questions without hints.</span>
          <button
            className="btn ghost small"
            onClick={() => {
              setStep(0);
              setFinished(false);
              setInput('');
              setStatus('idle');
            }}
          >
            Repeat
          </button>
        </div>
      )}
    </section>
  );
}

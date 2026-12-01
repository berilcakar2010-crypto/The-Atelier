import { useState } from 'react';
import type { ID, Question, QuestionType, Skill } from '../domain/types';
import { uid } from '../lib/id';
import { Markdown } from './Markdown';
import { Field } from './ui';

/** Author a new assessment item. Saved items are marked as the learner's own content. */
export function QuestionEditor({ nodeId, onSave }: { nodeId: ID; onSave: (q: Question) => void }) {
  const [type, setType] = useState<QuestionType>('mcq');
  const [skill, setSkill] = useState<Skill>('concept');
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(2);
  const [stem, setStem] = useState('');
  const [options, setOptions] = useState([
    { id: 'a', text: '', why: '' },
    { id: 'b', text: '', why: '' },
    { id: 'c', text: '', why: '' },
    { id: 'd', text: '', why: '' },
  ]);
  const [correct, setCorrect] = useState('a');
  const [answer, setAnswer] = useState('');
  const [tolerance, setTolerance] = useState('0');
  const [unit, setUnit] = useState('');
  const [solution, setSolution] = useState('');
  const [concept, setConcept] = useState('');
  const [misconception, setMisconception] = useState('');
  const [rubric, setRubric] = useState('');
  const [keyTerms, setKeyTerms] = useState('');

  const valid =
    stem.trim() &&
    solution.trim() &&
    concept.trim() &&
    (type !== 'mcq' || options.filter((o) => o.text.trim()).length >= 2) &&
    (type !== 'numeric' || Number.isFinite(Number(answer))) &&
    (type !== 'explain' || rubric.trim());

  const save = () => {
    const opts = options.filter((o) => o.text.trim());
    onSave({
      id: uid('q'),
      nodeIds: [nodeId],
      type,
      skill,
      difficulty,
      stem: stem.trim(),
      options: type === 'mcq' ? opts.map((o) => ({ ...o, why: o.why || (o.id === correct ? 'Correct.' : 'Incorrect.') })) : undefined,
      correctOptionId: type === 'mcq' ? correct : undefined,
      answer: type === 'numeric' ? Number(answer) : undefined,
      tolerance: type === 'numeric' ? Math.abs(Number(tolerance) || 0) : undefined,
      unit: type === 'numeric' && unit ? unit : undefined,
      solution: solution.trim(),
      concept: concept.trim(),
      misconception: misconception.trim() || undefined,
      rubric: type === 'explain' ? rubric.split('\n').map((x) => x.trim()).filter(Boolean) : undefined,
      keyTerms: type === 'explain' ? keyTerms.split(',').map((x) => x.trim()).filter(Boolean) : undefined,
      provenance: 'user',
    });
  };

  return (
    <div className="stack">
      <div className="grid cols-3">
        <Field label="Type">
          <select value={type} onChange={(e) => setType(e.target.value as QuestionType)}>
            <option value="mcq">Multiple choice</option>
            <option value="numeric">Numeric answer</option>
            <option value="explain">Written explanation</option>
          </select>
        </Field>
        <Field label="Skill">
          <select value={skill} onChange={(e) => setSkill(e.target.value as Skill)}>
            <option value="concept">Concept</option>
            <option value="application">Application</option>
            <option value="interpretation">Interpretation</option>
            <option value="transfer">Transfer (unfamiliar context)</option>
          </select>
        </Field>
        <Field label="Difficulty">
          <select value={difficulty} onChange={(e) => setDifficulty(Number(e.target.value) as 1 | 2 | 3)}>
            <option value={1}>1 · foundational</option>
            <option value={2}>2 · standard</option>
            <option value={3}>3 · challenging</option>
          </select>
        </Field>
      </div>
      <Field label="Question" hint="Markdown with $math$ supported.">
        <textarea value={stem} onChange={(e) => setStem(e.target.value)} rows={3} />
      </Field>
      {stem && (
        <div className="panel quiet small">
          <Markdown md={stem} />
        </div>
      )}
      {type === 'mcq' && (
        <div className="stack" style={{ gap: '0.5rem' }}>
          {options.map((o, i) => (
            <div key={o.id} className="grid cols-2" style={{ alignItems: 'center' }}>
              <div className="row" style={{ flexWrap: 'nowrap' }}>
                <input type="radio" name="correct" checked={correct === o.id} onChange={() => setCorrect(o.id)} aria-label={`Option ${o.id} is correct`} />
                <input value={o.text} placeholder={`Option ${o.id.toUpperCase()}`} onChange={(e) => setOptions(options.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)))} />
              </div>
              <input value={o.why} placeholder="Why it is right / wrong" onChange={(e) => setOptions(options.map((x, j) => (j === i ? { ...x, why: e.target.value } : x)))} />
            </div>
          ))}
          <p className="tiny muted">Select the radio button next to the correct option.</p>
        </div>
      )}
      {type === 'numeric' && (
        <div className="grid cols-3">
          <Field label="Answer">
            <input value={answer} onChange={(e) => setAnswer(e.target.value)} inputMode="decimal" />
          </Field>
          <Field label="Tolerance (±)">
            <input value={tolerance} onChange={(e) => setTolerance(e.target.value)} inputMode="decimal" />
          </Field>
          <Field label="Unit (optional)">
            <input value={unit} onChange={(e) => setUnit(e.target.value)} />
          </Field>
        </div>
      )}
      {type === 'explain' && (
        <div className="grid cols-2">
          <Field label="Rubric points" hint="One per line: what a complete answer must say.">
            <textarea value={rubric} onChange={(e) => setRubric(e.target.value)} rows={4} />
          </Field>
          <Field label="Key terms (comma-separated)">
            <textarea value={keyTerms} onChange={(e) => setKeyTerms(e.target.value)} rows={4} />
          </Field>
        </div>
      )}
      <Field label="Worked solution">
        <textarea value={solution} onChange={(e) => setSolution(e.target.value)} rows={3} />
      </Field>
      <div className="grid cols-2">
        <Field label="Concept tested">
          <input value={concept} onChange={(e) => setConcept(e.target.value)} />
        </Field>
        <Field label="Likely misconception (optional)">
          <input value={misconception} onChange={(e) => setMisconception(e.target.value)} />
        </Field>
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button className="btn primary" disabled={!valid} onClick={save}>
          Save question
        </button>
      </div>
    </div>
  );
}

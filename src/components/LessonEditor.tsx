import { useState } from 'react';
import type { Lesson, LessonBlock } from '../domain/types';
import { useStore } from '../store/store';
import { Block } from './LessonView';

const NEW_BLOCK: Record<string, () => LessonBlock> = {
  heading: () => ({ type: 'heading', text: 'New section' }),
  text: () => ({ type: 'text', md: '' }),
  definition: () => ({ type: 'definition', term: 'Term', md: '' }),
  math: () => ({ type: 'math', tex: 'a^2+b^2=c^2', caption: '' }),
  example: () => ({ type: 'example', title: 'Example', md: '', solution: '' }),
  misconception: () => ({ type: 'misconception', claim: '', md: '' }),
  assumption: () => ({ type: 'assumption', md: '' }),
  safety: () => ({ type: 'safety', md: '' }),
  advanced: () => ({ type: 'advanced', title: 'Extension', md: '' }),
};

/**
 * Block editor for lessons. Edits a working copy; nothing is saved until
 * "Save lesson". Saving an authored lesson marks it as your content so the
 * provenance stays truthful.
 */
export function LessonEditor({ lesson, onClose }: { lesson: Lesson; onClose: () => void }) {
  const { mutate } = useStore();
  const [blocks, setBlocks] = useState<LessonBlock[]>(() => structuredClone(lesson.blocks));
  const [title, setTitle] = useState(lesson.title);
  const [preview, setPreview] = useState<number | null>(null);

  const set = (i: number, b: LessonBlock) => setBlocks(blocks.map((x, j) => (j === i ? b : x)));
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= blocks.length) return;
    const nb = [...blocks];
    [nb[i], nb[j]] = [nb[j], nb[i]];
    setBlocks(nb);
  };

  return (
    <div className="stack">
      <div className="notice small">
        Markdown is supported: **bold**, *italic*, lists with “- ”, inline maths with $…$ and display maths with $$…$$. Figures, derivations and connections from the original lesson are kept and can be reordered or removed.
      </div>
      <label className="field">
        <span>Lesson title</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      {blocks.map((b, i) => (
        <div key={i} className="panel" style={{ padding: '0.7rem 0.9rem' }}>
          <div className="row between" style={{ marginBottom: 6 }}>
            <span className="chip tag">{b.type}</span>
            <div className="row">
              <button className="btn ghost small" onClick={() => setPreview(preview === i ? null : i)}>
                {preview === i ? 'Hide preview' : 'Preview'}
              </button>
              <button className="btn ghost small" onClick={() => move(i, -1)} aria-label="Move up">
                ↑
              </button>
              <button className="btn ghost small" onClick={() => move(i, 1)} aria-label="Move down">
                ↓
              </button>
              <button className="btn ghost small" onClick={() => setBlocks(blocks.filter((_, j) => j !== i))}>
                Remove
              </button>
            </div>
          </div>
          <BlockFields b={b} onChange={(nb) => set(i, nb)} />
          {preview === i && (
            <div style={{ borderTop: '1px dashed rgba(41,39,35,0.3)', marginTop: 8, paddingTop: 8 }}>
              <Block b={b} />
            </div>
          )}
        </div>
      ))}
      <div className="row">
        <span className="small muted">Add block:</span>
        {Object.keys(NEW_BLOCK).map((k) => (
          <button key={k} className="btn small" onClick={() => setBlocks([...blocks, NEW_BLOCK[k]()])}>
            + {k}
          </button>
        ))}
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button className="btn ghost" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn primary"
          onClick={() => {
            mutate((s) => {
              const l = s.content.lessons[lesson.id];
              l.blocks = blocks;
              l.title = title;
              l.provenance = 'user';
              l.updatedAt = new Date().toISOString();
            }, 'Lesson saved');
            onClose();
          }}
        >
          Save lesson
        </button>
      </div>
    </div>
  );
}

function BlockFields({ b, onChange }: { b: LessonBlock; onChange: (b: LessonBlock) => void }) {
  const ta = (value: string, f: (v: string) => void, rows = 4, mono = false) => <textarea className={mono ? 'mono' : undefined} value={value} rows={rows} onChange={(e) => f(e.target.value)} />;
  const inp = (value: string, f: (v: string) => void, ph?: string) => <input value={value} placeholder={ph} onChange={(e) => f(e.target.value)} />;
  switch (b.type) {
    case 'heading':
      return inp(b.text, (v) => onChange({ ...b, text: v }));
    case 'text':
      return ta(b.md, (v) => onChange({ ...b, md: v }), 6);
    case 'math':
      return (
        <div className="stack" style={{ gap: 6 }}>
          {ta(b.tex, (v) => onChange({ ...b, tex: v }), 2, true)}
          {inp(b.caption ?? '', (v) => onChange({ ...b, caption: v }), 'Caption')}
        </div>
      );
    case 'definition':
      return (
        <div className="stack" style={{ gap: 6 }}>
          {inp(b.term, (v) => onChange({ ...b, term: v }), 'Term')}
          {ta(b.md, (v) => onChange({ ...b, md: v }))}
        </div>
      );
    case 'example':
      return (
        <div className="stack" style={{ gap: 6 }}>
          {inp(b.title, (v) => onChange({ ...b, title: v }), 'Title')}
          {ta(b.md, (v) => onChange({ ...b, md: v }), 3)}
          <span className="tiny muted">Solution (hidden until revealed)</span>
          {ta(b.solution, (v) => onChange({ ...b, solution: v }), 3)}
        </div>
      );
    case 'misconception':
      return (
        <div className="stack" style={{ gap: 6 }}>
          {inp(b.claim, (v) => onChange({ ...b, claim: v }), 'The mistaken claim')}
          {ta(b.md, (v) => onChange({ ...b, md: v }), 3)}
        </div>
      );
    case 'assumption':
    case 'safety':
      return ta(b.md, (v) => onChange({ ...b, md: v }), 3);
    case 'advanced':
      return (
        <div className="stack" style={{ gap: 6 }}>
          {inp(b.title, (v) => onChange({ ...b, title: v }), 'Title')}
          {ta(b.md, (v) => onChange({ ...b, md: v }), 4)}
        </div>
      );
    case 'connection':
      return ta(b.md, (v) => onChange({ ...b, md: v }), 2);
    case 'derivation':
      return (
        <div className="stack" style={{ gap: 6 }}>
          {inp(b.title, (v) => onChange({ ...b, title: v }), 'Title')}
          {b.steps.map((s, i) => (
            <div key={i} className="grid cols-2">
              {ta(s.tex, (v) => onChange({ ...b, steps: b.steps.map((x, j) => (j === i ? { ...x, tex: v } : x)) }), 2, true)}
              {ta(s.note, (v) => onChange({ ...b, steps: b.steps.map((x, j) => (j === i ? { ...x, note: v } : x)) }), 2)}
            </div>
          ))}
          <button className="btn small" onClick={() => onChange({ ...b, steps: [...b.steps, { tex: '', note: '' }] })}>
            + step
          </button>
        </div>
      );
    case 'figure':
      return <p className="small muted">Illustration plate “{b.figure}”: {b.caption}</p>;
  }
}

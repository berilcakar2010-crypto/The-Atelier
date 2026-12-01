import { useEffect, useState, type ReactNode } from 'react';
import { MASTERY_LABEL, MASTERY_ORDER, type MasteryState, type Provenance } from '../domain/types';

export function PageHeader({ eyebrow, title, lede, plate, actions }: { eyebrow: string; title: ReactNode; lede?: ReactNode; plate?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {actions && <div className="row" style={{ marginTop: '0.9rem' }}>{actions}</div>}
      </div>
      {plate && <div className="plate">{plate}</div>}
    </header>
  );
}

export function MasteryChip({ state, overridden }: { state: MasteryState; overridden?: boolean }) {
  return (
    <span className={`chip ${state}`} title={overridden ? 'Set manually' : undefined}>
      {MASTERY_LABEL[state]}
      {overridden ? ' *' : ''}
    </span>
  );
}

const PROV_LABEL: Record<Provenance, string> = {
  'scope-reference': 'Framework scope',
  authored: 'Authored · not independently verified',
  user: 'Your content',
  draft: 'Draft · awaiting review',
};

const PROV_TITLE: Record<Provenance, string> = {
  'scope-reference': 'Structure follows an official course framework. Titles only; verify against the current framework document.',
  authored: 'Written for The Atelier and checked for correctness, but not reviewed by an independent subject-matter expert.',
  user: 'Created or edited by you.',
  draft: 'Generated content that has not been accepted into the curriculum yet.',
};

export function ProvenanceChip({ p }: { p: Provenance }) {
  return (
    <span className={`chip prov ${p}`} title={PROV_TITLE[p]}>
      {PROV_LABEL[p]}
    </span>
  );
}

export function MasteryBar({ counts, total }: { counts: Partial<Record<MasteryState, number>>; total: number }) {
  const order = [...MASTERY_ORDER].reverse().filter((s) => s !== 'not-started');
  return (
    <div className="bar" role="img" aria-label={order.map((s) => `${MASTERY_LABEL[s]} ${counts[s] ?? 0}`).join(', ')}>
      {order.map((s) => {
        const c = counts[s] ?? 0;
        return c ? <span key={s} className={s} style={{ width: `${(c / Math.max(1, total)) * 100}%` }} /> : null;
      })}
    </div>
  );
}

export function MasteryLegend() {
  return (
    <div className="legend">
      {MASTERY_ORDER.map((s) => (
        <span key={s}>
          <i className={`dot ${s}`} /> {MASTERY_LABEL[s]}
        </span>
      ))}
    </div>
  );
}

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="row between" style={{ marginBottom: '0.75rem' }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <button className="btn ghost small" onClick={onClose} aria-label="Close">
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** In-app confirmation (browser confirm() dialogs are avoided on purpose). */
export function useConfirm() {
  const [req, setReq] = useState<{ title: string; body: ReactNode; action: string; run: () => void } | null>(null);
  const ask = (title: string, body: ReactNode, action: string, run: () => void) => setReq({ title, body, action, run });
  const node = req ? (
    <Modal title={req.title} onClose={() => setReq(null)}>
      <div className="stack">
        <div>{req.body}</div>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button className="btn ghost" onClick={() => setReq(null)}>
            Cancel
          </button>
          <button
            className="btn primary"
            onClick={() => {
              req.run();
              setReq(null);
            }}
          >
            {req.action}
          </button>
        </div>
      </div>
    </Modal>
  ) : null;
  return { ask, node };
}

export function Slider({ label, value, min, max, step, onChange, format }: { label: ReactNode; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format?: (v: number) => string }) {
  return (
    <label className="slider">
      <span className="slider-label">{label}</span>
      <span className="slider-value">{format ? format(value) : value}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <span className="tiny muted" style={{ fontWeight: 400 }}>{hint}</span>}
    </label>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: ReactNode }[]; value: T; onChange: (t: T) => void }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} className={value === t.id ? 'on' : ''} onClick={() => onChange(t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function Ornament({ children }: { children?: ReactNode }) {
  return (
    <div className="ornament" aria-hidden={!children}>
      <span className="serif" style={{ fontSize: '1.1rem', fontStyle: 'italic' }}>
        {children ?? '❦'}
      </span>
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="empty">{children}</div>;
}

/** Text input that commits on blur/Enter so typing doesn't spam the undo history. */
export function CommitInput({ value, onCommit, placeholder, className, ariaLabel }: { value: string; onCommit: (v: string) => void; placeholder?: string; className?: string; ariaLabel?: string }) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  return (
    <input
      className={className}
      value={v}
      placeholder={placeholder}
      aria-label={ariaLabel}
      onChange={(e) => setV(e.target.value)}
      onBlur={() => v !== value && onCommit(v)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
      }}
    />
  );
}

export function CommitTextarea({ value, onCommit, placeholder, rows, ariaLabel }: { value: string; onCommit: (v: string) => void; placeholder?: string; rows?: number; ariaLabel?: string }) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  return <textarea value={v} rows={rows} aria-label={ariaLabel} placeholder={placeholder} onChange={(e) => setV(e.target.value)} onBlur={() => v !== value && onCommit(v)} />;
}

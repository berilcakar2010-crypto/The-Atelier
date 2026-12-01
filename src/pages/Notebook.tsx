import { useMemo, useState } from 'react';
import { Microscope } from '../components/illustrations/Emblems';
import { blankEntry } from '../components/SimulationBench';
import { CommitInput, CommitTextarea, Empty, PageHeader, useConfirm } from '../components/ui';
import type { NotebookEntry } from '../domain/types';
import { nodeLabel } from '../engine/curriculum';
import { fmtDate } from '../lib/format';
import { uid } from '../lib/id';
import { href, navigate, type Route } from '../lib/router';
import { SIM_BY_ID } from '../sims/registry';
import { downloadText } from '../store/persistence';
import { useStore } from '../store/store';

const SECTIONS: { key: keyof NotebookEntry; label: string; rows?: number; mono?: boolean }[] = [
  { key: 'researchQuestion', label: 'Research question', rows: 2 },
  { key: 'hypothesis', label: 'Hypothesis', rows: 2 },
  { key: 'background', label: 'Background theory', rows: 4 },
  { key: 'design', label: 'Experimental design', rows: 3 },
  { key: 'independentVars', label: 'Independent variable(s)', rows: 2 },
  { key: 'dependentVars', label: 'Dependent variable(s)', rows: 2 },
  { key: 'controlledVars', label: 'Controlled variables', rows: 4 },
  { key: 'procedure', label: 'Procedure', rows: 5 },
  { key: 'rawData', label: 'Raw data (CSV)', rows: 8, mono: true },
  { key: 'calculations', label: 'Calculations', rows: 4 },
  { key: 'observations', label: 'Observations', rows: 4 },
  { key: 'results', label: 'Results', rows: 4 },
  { key: 'discussion', label: 'Discussion', rows: 5 },
  { key: 'limitations', label: 'Limitations', rows: 4 },
  { key: 'uncertainty', label: 'Sources of uncertainty', rows: 3 },
  { key: 'conclusion', label: 'Conclusion', rows: 3 },
  { key: 'reflections', label: 'Personal reflections', rows: 3 },
];

export function toMarkdown(e: NotebookEntry): string {
  const out = [`# ${e.title}`, '', `_Created ${fmtDate(e.createdAt)} · updated ${fmtDate(e.updatedAt)}_`, ''];
  for (const s of SECTIONS) {
    const v = String(e[s.key] ?? '').trim();
    if (!v) continue;
    out.push(`## ${s.label}`, '');
    out.push(s.key === 'rawData' ? '```csv\n' + v + '\n```' : v, '');
  }
  return out.join('\n');
}

export function Notebook({ route }: { route: Route }) {
  const { state, mutate } = useStore();
  const entries = state.notes.notebook;
  const id = route.path[1];
  const current = entries.find((e) => e.id === id);
  const [q, setQ] = useState('');

  const filtered = entries.filter((e) => !q.trim() || (e.title + e.researchQuestion + e.conclusion).toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Research Notebook"
        title="Experimental records"
        lede="Every laboratory run can be recorded here with its question, variables, data and reasoning. Entries are yours to edit, duplicate and export."
        plate={<Microscope size={110} />}
        actions={
          <>
            <button
              className="btn primary"
              onClick={() => {
                const e = blankEntry();
                mutate((s) => void s.notes.notebook.unshift(e));
                navigate(href('notebook', e.id));
              }}
            >
              + New entry
            </button>
            <button className="btn" disabled={!entries.length} onClick={() => downloadText('atelier-notebook.md', entries.map(toMarkdown).join('\n\n---\n\n'), 'text/markdown')}>
              Export all (Markdown)
            </button>
          </>
        }
      />
      <div className="grid sidebar-left">
        <section className="panel" style={{ alignSelf: 'start' }}>
          <input type="search" placeholder="Search entries…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search notebook" />
          {filtered.length ? (
            <ul className="list" style={{ marginTop: '0.5rem' }}>
              {filtered.map((e) => (
                <li key={e.id}>
                  <a href={href('notebook', e.id)} style={{ fontWeight: e.id === id ? 600 : 400 }}>
                    {e.title}
                  </a>
                  <div className="tiny muted">
                    {fmtDate(e.updatedAt)}
                    {e.simulationId && SIM_BY_ID[e.simulationId] ? ` · ${SIM_BY_ID[e.simulationId].title}` : ''}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="small muted" style={{ marginTop: '0.75rem' }}>
              {entries.length ? 'No matches.' : 'No entries yet. Run an experiment in the Laboratory and choose “Record in notebook”, or start a blank entry.'}
            </p>
          )}
        </section>
        <div>{current ? <EntryEditor key={current.id} entry={current} /> : <Empty>Select an entry, or create a new one.</Empty>}</div>
      </div>
    </div>
  );
}

function EntryEditor({ entry }: { entry: NotebookEntry }) {
  const { state, mutate } = useStore();
  const confirm = useConfirm();
  const set = (k: keyof NotebookEntry, v: string) =>
    mutate((s) => {
      const e = s.notes.notebook.find((x) => x.id === entry.id)!;
      (e as unknown as Record<string, string>)[k] = v;
      e.updatedAt = new Date().toISOString();
    });
  const rows = useMemo(() => entry.rawData.split('\n').filter(Boolean).map((l) => l.split(',')), [entry.rawData]);
  const node = entry.nodeId ? state.curriculum.nodes[entry.nodeId] : undefined;

  return (
    <article className="panel framed stack">
      <div className="row between">
        <div className="tiny muted">
          Created {fmtDate(entry.createdAt)} · last edited {fmtDate(entry.updatedAt)}
          {node && (
            <>
              {' '}
              · topic <a href={href('study', node.id)}>{nodeLabel(node)}</a>
            </>
          )}
          {entry.simulationId && (
            <>
              {' '}
              · <a href={href('lab', entry.simulationId)}>open the bench</a>
            </>
          )}
        </div>
        <div className="row">
          <button
            className="btn small"
            onClick={() => {
              const copy = { ...structuredClone(entry), id: uid('nb'), title: `${entry.title} (copy)`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
              mutate((s) => void s.notes.notebook.unshift(copy), 'Entry duplicated');
              navigate(href('notebook', copy.id));
            }}
          >
            Duplicate
          </button>
          <button className="btn small" onClick={() => downloadText(`${entry.title.replace(/\W+/g, '-').toLowerCase()}.md`, toMarkdown(entry), 'text/markdown')}>
            Export .md
          </button>
          <button className="btn small" disabled={!entry.rawData.trim()} onClick={() => downloadText(`${entry.title.replace(/\W+/g, '-').toLowerCase()}.csv`, entry.rawData, 'text/csv')}>
            Data .csv
          </button>
          <button
            className="btn small danger"
            onClick={() =>
              confirm.ask('Delete this entry?', <p>“{entry.title}” will be removed. You can undo immediately afterwards.</p>, 'Delete', () => {
                mutate((s) => void (s.notes.notebook = s.notes.notebook.filter((x) => x.id !== entry.id)), 'Entry deleted');
                navigate(href('notebook'));
              })
            }
          >
            Delete
          </button>
        </div>
      </div>
      <CommitInput value={entry.title} onCommit={(v) => set('title', v || 'Untitled experiment')} className="serif" ariaLabel="Title" />
      {SECTIONS.map((s) => (
        <label key={s.key} className="field">
          <span>{s.label}</span>
          {s.mono ? (
            <textarea className="mono" rows={s.rows} defaultValue={String(entry[s.key] ?? '')} onBlur={(e) => e.target.value !== entry[s.key] && set(s.key, e.target.value)} />
          ) : (
            <CommitTextarea value={String(entry[s.key] ?? '')} onCommit={(v) => set(s.key, v)} rows={s.rows} />
          )}
          {s.key === 'rawData' && rows.length > 1 && (
            <div className="table-scroll" style={{ marginTop: 6 }}>
              <table className="data">
                <thead>
                  <tr>
                    {rows[0].map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(1, 60).map((r, i) => (
                    <tr key={i}>
                      {r.map((c, j) => (
                        <td key={j}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </label>
      ))}
      {confirm.node}
    </article>
  );
}

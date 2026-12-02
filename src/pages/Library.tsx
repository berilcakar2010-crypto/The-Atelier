import { useMemo, useState } from 'react';
import { Icon } from '../components/Icons';
import { Book } from '../components/illustrations/Emblems';
import { Inline, Markdown, TeX } from '../components/Markdown';
import { CommitInput, CommitTextarea, Empty, PageHeader, useConfirm } from '../components/ui';
import type { AppState, ID, LibraryEntry } from '../domain/types';
import { nodeLabel } from '../engine/curriculum';
import { uid } from '../lib/id';
import { href, navigate, type Route } from '../lib/router';
import { downloadText } from '../store/persistence';
import { useStore } from '../store/store';

/** A library entry derived automatically from a topic's lesson (read-only, always up to date). */
interface AutoEntry {
  id: string;
  nodeId: ID;
  title: string;
  subject: string;
  definitions: { term: string; md: string }[];
  equations: string[];
  misconceptions: { claim: string; md: string }[];
  related: ID[];
  tags: string[];
  references: { title: string; url?: string }[];
}

export function buildAutoEntries(state: AppState): AutoEntry[] {
  const out: AutoEntry[] = [];
  for (const n of Object.values(state.curriculum.nodes)) {
    const l = n.lessonId ? state.content.lessons[n.lessonId] : undefined;
    if (!l) continue;
    const subj = state.curriculum.subjects[n.subjectId];
    out.push({
      id: `auto-${n.id}`,
      nodeId: n.id,
      title: n.title,
      subject: subj?.shortName ?? '',
      definitions: l.blocks.flatMap((b) => (b.type === 'definition' ? [{ term: b.term, md: b.md }] : [])),
      equations: l.blocks.flatMap((b) => (b.type === 'math' ? [b.tex] : b.type === 'derivation' ? [b.steps[b.steps.length - 1].tex] : [])),
      misconceptions: l.blocks.flatMap((b) => (b.type === 'misconception' ? [{ claim: b.claim, md: b.md }] : [])),
      related: l.blocks.flatMap((b) => (b.type === 'connection' ? b.nodeIds : [])),
      tags: [subj?.shortName.toLowerCase() ?? '', ...n.terminology].filter(Boolean),
      references: l.references,
    });
  }
  return out;
}

export function Library({ route }: { route: Route }) {
  const { state, mutate } = useStore();
  const autos = useMemo(() => buildAutoEntries(state), [state]);
  const manual = state.notes.library;
  const [q, setQ] = useState('');
  const [tag, setTag] = useState('');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [view, setView] = useState<'entries' | 'graph'>('entries');
  const id = route.path[1];

  const allTags = [...new Set([...autos.flatMap((a) => a.tags), ...manual.flatMap((m) => m.tags)])].sort();
  const query = q.trim().toLowerCase();
  const matches = (text: string) => !query || text.toLowerCase().includes(query);
  const bookmarks = new Set(state.notes.bookmarks);

  const autoList = autos.filter(
    (a) =>
      (!tag || a.tags.includes(tag)) &&
      (!onlyBookmarks || bookmarks.has(a.nodeId)) &&
      matches(a.title + a.definitions.map((d) => d.term + d.md).join(' ') + a.tags.join(' ')),
  );
  const manualList = manual.filter((m) => (!tag || m.tags.includes(tag)) && (!onlyBookmarks || bookmarks.has(m.id)) && matches(m.title + m.definition + m.body + m.tags.join(' ')));

  const exportAll = () => {
    const md: string[] = ['# The Atelier: Knowledge Library', ''];
    for (const a of autos) {
      md.push(`## ${a.title} (${a.subject})`, '');
      for (const d of a.definitions) md.push(`**${d.term}.** ${d.md}`, '');
      for (const e of a.equations) md.push(`$$${e}$$`, '');
      const notes = state.curriculum.nodes[a.nodeId]?.notes;
      if (notes) md.push(`_Personal notes:_ ${notes}`, '');
    }
    for (const m of manual) {
      md.push(`## ${m.title}`, '', m.definition, '', m.body, '');
      for (const e of m.equations) md.push(`$$${e}$$`, '');
      if (m.tags.length) md.push(`Tags: ${m.tags.join(', ')}`, '');
    }
    downloadText('atelier-library.md', md.join('\n'), 'text/markdown');
  };

  if (id) {
    const auto = autos.find((a) => a.id === id);
    const man = manual.find((m) => m.id === id);
    return (
      <div className="stack">
        <div className="crumbs">
          <a href={href('library')}>Knowledge Library</a>
        </div>
        {auto ? <AutoEntryView a={auto} /> : man ? <ManualEntryView key={man.id} e={man} autos={autos} /> : <Empty>Entry not found.</Empty>}
      </div>
    );
  }

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Knowledge Library"
        title="Your scientific encyclopedia"
        lede="Entries are created automatically from every topic you have a lesson for (definitions, equations, misconceptions, connections), alongside entries you write yourself."
        plate={<Book size={150} />}
        actions={
          <>
            <button
              className="btn primary"
              onClick={() => {
                const e: LibraryEntry = { id: uid('lib'), title: 'New entry', definition: '', body: '', equations: [], tags: [], relatedNodeIds: [], relatedEntryIds: [], references: [], notes: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
                mutate((s) => void s.notes.library.push(e));
                navigate(href('library', e.id));
              }}
            >
              + Manual entry
            </button>
            <button className="btn" onClick={exportAll}>
              Export (Markdown)
            </button>
            <div className="btn-group">
              <button className={`btn small ${view === 'entries' ? 'on' : ''}`} onClick={() => setView('entries')}>
                Entries
              </button>
              <button className={`btn small ${view === 'graph' ? 'on' : ''}`} onClick={() => setView('graph')}>
                Knowledge graph
              </button>
            </div>
          </>
        }
      />
      <div className="row">
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <input type="search" placeholder="Search definitions, terms, notes…" value={q} onChange={(e) => setQ(e.target.value)} style={{ paddingLeft: '2rem' }} aria-label="Search library" />
          <span style={{ position: 'absolute', left: 8, top: 9, color: '#6b645b' }}>
            <Icon.search />
          </span>
        </div>
        <select value={tag} onChange={(e) => setTag(e.target.value)} style={{ width: 'auto' }} aria-label="Filter by tag">
          <option value="">All tags</option>
          {allTags.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <label className="checkbox">
          <input type="checkbox" checked={onlyBookmarks} onChange={(e) => setOnlyBookmarks(e.target.checked)} /> Bookmarked
        </label>
      </div>
      {view === 'graph' ? (
        <KnowledgeGraph autos={autos} manual={manual} />
      ) : (
        <div className="grid cols-2">
          {autoList.map((a) => (
            <a key={a.id} href={href('library', a.id)} className="panel" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row between">
                <div className="eyebrow">{a.subject} · from lesson</div>
                {bookmarks.has(a.nodeId) && <Icon.bookmark filled />}
              </div>
              <h3 style={{ marginBottom: '0.3rem' }}>{a.title}</h3>
              {a.definitions[0] && (
                <p className="small" style={{ margin: 0 }}>
                  <strong>{a.definitions[0].term}.</strong> <Inline text={a.definitions[0].md.slice(0, 220) + (a.definitions[0].md.length > 220 ? '…' : '')} />
                </p>
              )}
              <div className="tiny muted" style={{ marginTop: 6 }}>
                {a.definitions.length} definitions · {a.equations.length} equations · {a.misconceptions.length} misconceptions
              </div>
            </a>
          ))}
          {manualList.map((m) => (
            <a key={m.id} href={href('library', m.id)} className="panel" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="eyebrow">Your entry</div>
              <h3 style={{ marginBottom: '0.3rem' }}>{m.title}</h3>
              <p className="small" style={{ margin: 0 }}>
                {m.definition || <span className="muted">No definition yet.</span>}
              </p>
              <div className="row" style={{ gap: 4, marginTop: 6 }}>
                {m.tags.map((t) => (
                  <span key={t} className="chip tag">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
          {!autoList.length && !manualList.length && <Empty>No entries match.</Empty>}
        </div>
      )}
    </div>
  );
}

function AutoEntryView({ a }: { a: AutoEntry }) {
  const { state, mutate } = useStore();
  const node = state.curriculum.nodes[a.nodeId];
  const bookmarked = state.notes.bookmarks.includes(a.nodeId);
  return (
    <article className="stack prose" style={{ maxWidth: 860 }}>
      <div>
        <div className="eyebrow">
          {a.subject} · generated from the lesson for {nodeLabel(node)}
        </div>
        <h1>{a.title}</h1>
        <div className="row">
          <a className="btn small primary" href={href('study', a.nodeId)}>
            Open lesson
          </a>
          <button
            className="btn small"
            onClick={() =>
              mutate((s) => {
                const b = s.notes.bookmarks;
                const i = b.indexOf(a.nodeId);
                if (i >= 0) b.splice(i, 1);
                else b.push(a.nodeId);
              })
            }
          >
            <Icon.bookmark filled={bookmarked} /> {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>
      </div>
      {a.definitions.map((d) => (
        <div key={d.term} className="block-definition">
          <div className="block-term"><Inline text={d.term} /></div>
          <Markdown md={d.md} />
        </div>
      ))}
      {a.equations.length > 0 && (
        <section>
          <h2>Key equations</h2>
          {a.equations.map((e, i) => (
            <div key={i} className="block-math">
              <TeX tex={e} display />
            </div>
          ))}
        </section>
      )}
      {a.misconceptions.length > 0 && (
        <section>
          <h2>Common mistakes</h2>
          {a.misconceptions.map((m) => (
            <div key={m.claim} className="block-misconception" style={{ marginBottom: '0.7rem' }}>
              <div className="claim">“{m.claim}”</div>
              <Markdown md={m.md} />
            </div>
          ))}
        </section>
      )}
      <section>
        <h2>Personal notes</h2>
        <CommitTextarea value={node.notes} onCommit={(v) => mutate((s) => void (s.curriculum.nodes[a.nodeId].notes = v))} rows={4} placeholder="Annotations (shared with the topic's notes)." />
      </section>
      {a.related.length > 0 && (
        <section>
          <h2>Related topics</h2>
          <div className="row">
            {a.related
              .map((r) => state.curriculum.nodes[r])
              .filter(Boolean)
              .map((n) => (
                <a key={n.id} className="btn small" href={n.lessonId ? href('library', `auto-${n.id}`) : href('study', n.id)}>
                  {nodeLabel(n)}
                </a>
              ))}
          </div>
        </section>
      )}
      {a.references.length > 0 && (
        <section>
          <h2>References</h2>
          <ul>
            {a.references.map((r) => (
              <li key={r.title}>{r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a> : r.title}</li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

function ManualEntryView({ e, autos }: { e: LibraryEntry; autos: AutoEntry[] }) {
  const { state, mutate } = useStore();
  const confirm = useConfirm();
  const [pick, setPick] = useState('');
  const set = (fn: (x: LibraryEntry) => void) =>
    mutate((s) => {
      const x = s.notes.library.find((y) => y.id === e.id)!;
      fn(x);
      x.updatedAt = new Date().toISOString();
    });
  return (
    <article className="panel framed stack" style={{ maxWidth: 900 }}>
      <div className="row between">
        <span className="eyebrow">Your entry</span>
        <div className="row">
          <button
            className="btn small"
            onClick={() =>
              mutate((s) => {
                const b = s.notes.bookmarks;
                const i = b.indexOf(e.id);
                if (i >= 0) b.splice(i, 1);
                else b.push(e.id);
              })
            }
          >
            <Icon.bookmark filled={state.notes.bookmarks.includes(e.id)} /> Bookmark
          </button>
          <button
            className="btn small danger"
            onClick={() =>
              confirm.ask('Delete entry?', <p>“{e.title}” will be removed. You can undo straight afterwards.</p>, 'Delete', () => {
                mutate((s) => void (s.notes.library = s.notes.library.filter((x) => x.id !== e.id)), 'Library entry deleted');
                navigate(href('library'));
              })
            }
          >
            Delete
          </button>
        </div>
      </div>
      <CommitInput value={e.title} onCommit={(v) => set((x) => void (x.title = v || 'Untitled'))} className="serif" ariaLabel="Title" />
      <label className="field">
        <span>Definition</span>
        <CommitTextarea value={e.definition} onCommit={(v) => set((x) => void (x.definition = v))} rows={2} />
      </label>
      <label className="field">
        <span>Explanation (Markdown and $math$)</span>
        <CommitTextarea value={e.body} onCommit={(v) => set((x) => void (x.body = v))} rows={8} />
      </label>
      {e.body && (
        <div className="panel quiet prose">
          <Markdown md={e.body} />
        </div>
      )}
      <label className="field">
        <span>Equations (TeX, one per line)</span>
        <CommitTextarea value={e.equations.join('\n')} onCommit={(v) => set((x) => void (x.equations = v.split('\n').map((l) => l.trim()).filter(Boolean)))} rows={3} />
      </label>
      {e.equations.map((eq, i) => (
        <TeX key={i} tex={eq} display />
      ))}
      <label className="field">
        <span>Tags (comma-separated)</span>
        <CommitInput value={e.tags.join(', ')} onCommit={(v) => set((x) => void (x.tags = v.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)))} />
      </label>
      <div>
        <h4>Cross-topic links</h4>
        <div className="row" style={{ marginBottom: 6 }}>
          {e.relatedNodeIds.map((nid) => {
            const n = state.curriculum.nodes[nid];
            return n ? (
              <span key={nid} className="chip tag">
                <a href={href('study', nid)}>{nodeLabel(n)}</a>
                <button className="btn ghost small" style={{ padding: 0 }} onClick={() => set((x) => void (x.relatedNodeIds = x.relatedNodeIds.filter((y) => y !== nid)))} aria-label="Remove link">
                  ✕
                </button>
              </span>
            ) : null;
          })}
        </div>
        <div className="row" style={{ flexWrap: 'nowrap' }}>
          <select value={pick} onChange={(ev) => setPick(ev.target.value)} aria-label="Link a topic">
            <option value="">Link a topic…</option>
            {autos.map((a) => (
              <option key={a.nodeId} value={a.nodeId}>
                {a.subject}: {a.title}
              </option>
            ))}
            {state.curriculum.subjectOrder.map((sid) => (
              <optgroup key={sid} label={state.curriculum.subjects[sid].name}>
                {Object.values(state.curriculum.nodes)
                  .filter((n) => n.subjectId === sid && n.kind === 'topic')
                  .slice(0, 200)
                  .map((n) => (
                    <option key={n.id} value={n.id}>
                      {nodeLabel(n)}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <button
            className="btn small"
            disabled={!pick}
            onClick={() => {
              set((x) => void (x.relatedNodeIds = [...new Set([...x.relatedNodeIds, pick])]));
              setPick('');
            }}
          >
            Link
          </button>
        </div>
      </div>
      <label className="field">
        <span>Annotations</span>
        <CommitTextarea value={e.notes} onCommit={(v) => set((x) => void (x.notes = v))} rows={3} />
      </label>
      {confirm.node}
    </article>
  );
}

function KnowledgeGraph({ autos, manual }: { autos: AutoEntry[]; manual: LibraryEntry[] }) {
  const { state } = useStore();
  type GN = { id: string; label: string; kind: 'auto' | 'manual' | 'topic'; subject: string; link: string };
  const nodes = new Map<string, GN>();
  const edges: [string, string][] = [];
  for (const a of autos) nodes.set(a.nodeId, { id: a.nodeId, label: a.title, kind: 'auto', subject: a.subject, link: href('library', a.id) });
  const ensureTopic = (nid: ID) => {
    if (nodes.has(nid)) return;
    const n = state.curriculum.nodes[nid];
    if (!n) return;
    nodes.set(nid, { id: nid, label: nodeLabel(n), kind: 'topic', subject: state.curriculum.subjects[n.subjectId]?.shortName ?? '', link: href('study', nid) });
  };
  for (const a of autos)
    for (const r of a.related) {
      ensureTopic(r);
      if (nodes.has(r)) edges.push([a.nodeId, r]);
    }
  for (const m of manual) {
    nodes.set(m.id, { id: m.id, label: m.title, kind: 'manual', subject: 'yours', link: href('library', m.id) });
    for (const r of m.relatedNodeIds) {
      ensureTopic(r);
      if (nodes.has(r)) edges.push([m.id, r]);
    }
  }
  const list = [...nodes.values()].sort((a, b) => a.subject.localeCompare(b.subject));
  const W = 900;
  const H = 560;
  const cx = W / 2;
  const cy = H / 2;
  const R = Math.min(W, H) / 2 - 80;
  const pos = new Map(list.map((n, i) => [n.id, { x: cx + R * Math.cos((2 * Math.PI * i) / list.length - Math.PI / 2), y: cy + R * Math.sin((2 * Math.PI * i) / list.length - Math.PI / 2) }]));
  if (!list.length) return <Empty>No entries yet.</Empty>;
  return (
    <div className="graph-wrap" style={{ cursor: 'default' }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Knowledge graph of library entries">
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#292723" strokeOpacity="0.12" />
        {edges.map(([a, b], i) => {
          const p = pos.get(a)!;
          const q = pos.get(b)!;
          return <path key={i} d={`M${p.x} ${p.y} Q${cx} ${cy} ${q.x} ${q.y}`} fill="none" stroke="#74313D" strokeOpacity="0.55" strokeWidth="1.3" />;
        })}
        {list.map((n) => {
          const p = pos.get(n.id)!;
          const right = p.x >= cx;
          return (
            <a key={n.id} href={n.link}>
              <circle cx={p.x} cy={p.y} r={n.kind === 'topic' ? 5 : 9} fill={n.kind === 'auto' ? '#74313D' : n.kind === 'manual' ? '#C4A47C' : '#F7F2E8'} stroke="#292723" strokeWidth="1.3" />
              <text x={p.x + (right ? 14 : -14)} y={p.y + 4} textAnchor={right ? 'start' : 'end'} fontSize="12" fill="#292723">
                {n.label.length > 34 ? n.label.slice(0, 33) + '…' : n.label}
              </text>
              <text x={p.x + (right ? 14 : -14)} y={p.y + 17} textAnchor={right ? 'start' : 'end'} fontSize="10" fill="#6b645b">
                {n.subject}
              </text>
            </a>
          );
        })}
      </svg>
      <div className="legend" style={{ padding: '0.5rem 0.8rem' }}>
        <span>
          <i className="dot mastered" /> lesson entry
        </span>
        <span>
          <i className="dot learning" /> your entry
        </span>
        <span>
          <i className="dot not-started" /> linked topic (no lesson yet)
        </span>
      </div>
    </div>
  );
}

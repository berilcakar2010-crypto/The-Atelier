import { useMemo, useRef, useState } from 'react';
import { Emblem, EMBLEM_KEYS, Book } from '../components/illustrations/Emblems';
import { QuestionEditor } from '../components/QuestionEditor';
import { CommitInput, CommitTextarea, Field, MasteryBar, MasteryChip, Modal, PageHeader, ProvenanceChip, useConfirm } from '../components/ui';
import {
  CHILD_KIND,
  NODE_KINDS,
  type AcademicLevel,
  type CurriculumDraft,
  type CurriculumNode,
  type DraftNode,
  type ID,
  type NodeKind,
  type Subject,
  type SubjectCategory,
} from '../domain/types';
import { subjectCounts } from '../engine/analytics';
import { COURSES, DEPARTMENT_BY_ID, FACULTY_BY_ID } from '../catalog';
import {
  acceptDraft,
  addNode,
  ancestors,
  blankSubject,
  countDraft,
  createsCycle,
  deleteNode,
  deleteSubject,
  descendants,
  duplicateNode,
  moveWithinSiblings,
  nodeLabel,
  parseOutline,
  reparent,
  subjectNodesInOrder,
} from '../engine/curriculum';
import { exportSubject, importSubject, type SubjectBundle } from '../engine/transfer';
import { minutes } from '../lib/format';
import { uid } from '../lib/id';
import { href, navigate, setQuery, type Route } from '../lib/router';
import { SIMULATIONS } from '../sims/registry';
import { downloadJSON, parseImport } from '../store/persistence';
import { useStore } from '../store/store';

const LEVELS: AcademicLevel[] = ['Foundational', 'High school', 'AP / first-year university', 'University (upper division)', 'Graduate', 'Independent research'];
const CATEGORIES: SubjectCategory[] = ['Life sciences', 'Mathematics', 'Statistics & data', 'Physical sciences', 'Computing', 'Humanities', 'Social sciences', 'Engineering', 'Languages', 'Interdisciplinary', 'Other'];

export function Academy({ route }: { route: Route }) {
  const sid = route.path[1];
  const { state } = useStore();
  if (sid && state.curriculum.subjects[sid]) return <SubjectWorkspace subjectId={sid} selected={route.query.get('node') ?? undefined} />;
  return <SubjectLibrary />;
}

/* ------------------------------------------------------------------ */
/* Subject library                                                     */
/* ------------------------------------------------------------------ */

function SubjectLibrary() {
  const { state, reports, mutate, notify } = useStore();
  const [creating, setCreating] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const onImport = async (file: File) => {
    try {
      const f = parseImport(await file.text());
      if (f.kind !== 'subject') throw new Error('This is a full backup. Restore it from Settings instead.');
      let newId = '';
      mutate((s) => {
        newId = importSubject(s, f.data as SubjectBundle);
      }, 'Subject imported');
      if (newId) navigate(href('academy', newId));
    } catch (e) {
      notify((e as Error).message);
    }
  };

  return (
    <div className="stack">
      <PageHeader
        eyebrow="My Academy"
        title="Subjects & curricula"
        lede="Every subject is built from the same parts (courses, units, chapters, topics, objectives, activities and assessments) so any discipline can be added without changing the application."
        plate={<Book size={150} />}
        actions={
          <>
            <button className="btn primary" onClick={() => setCreating(true)}>
              + New subject
            </button>
            <button className="btn" onClick={() => fileRef.current?.click()}>
              Import subject…
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onImport(f);
                e.target.value = '';
              }}
            />
          </>
        }
      />
      <div className="grid cols-3">
        {state.curriculum.subjectOrder.map((id) => {
          const s = state.curriculum.subjects[id];
          const c = subjectCounts(state, reports, id);
          const units = s.rootIds.flatMap((r) => state.curriculum.nodes[r]?.childIds ?? []).length;
          return (
            <a key={id} href={href('academy', id)} className="panel framed" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row between" style={{ alignItems: 'flex-start' }}>
                <div>
                  <div className="eyebrow">{s.category}</div>
                  <h2 style={{ marginBottom: '0.2rem' }}>{s.name}</h2>
                  <div className="small muted">{s.level}</div>
                </div>
                <Emblem kind={s.emblem} size={70} />
              </div>
              <p className="small" style={{ marginTop: '0.6rem' }}>
                {s.description || <span className="muted">No description yet.</span>}
              </p>
              <MasteryBar counts={c.counts} total={c.total} />
              <div className="tiny muted" style={{ marginTop: '0.4rem' }}>
                {units} units · {c.total} topics · {c.counts.mastered ?? 0} mastered
              </div>
            </a>
          );
        })}
        <button className="panel quiet" style={{ cursor: 'pointer', minHeight: 200, font: 'inherit', color: 'inherit' }} onClick={() => setCreating(true)}>
          <div className="serif" style={{ fontSize: '1.6rem' }}>
            + Add a subject
          </div>
          <div className="small muted">Physics, Neuroscience, Philosophy, a university course, an independent research topic…</div>
        </button>
      </div>
      {creating && (
        <Modal title="New subject" onClose={() => setCreating(false)} wide>
          <SubjectForm
            initial={blankSubject({ name: '' })}
            onSave={(subj, outline) => {
              mutate((s) => {
                s.curriculum.subjects[subj.id] = subj;
                s.curriculum.subjectOrder.push(subj.id);
                const courseId = addNode(s.curriculum, subj.id, null, subj.name, 'course');
                if (outline.trim()) {
                  const roots = parseOutline(outline, 'unit');
                  s.curriculum.drafts.push({ id: uid('draft'), subjectId: subj.id, parentId: courseId, source: 'outline', createdAt: new Date().toISOString(), roots, note: 'Outline entered when creating the subject.' });
                }
              });
              setCreating(false);
              navigate(href('academy', subj.id));
            }}
          />
        </Modal>
      )}
    </div>
  );
}

function SubjectForm({ initial, onSave }: { initial: Subject; onSave: (s: Subject, outline: string) => void }) {
  const [s, setS] = useState<Subject>(initial);
  const [objectives, setObjectives] = useState(initial.objectives.join('\n'));
  const [refs, setRefs] = useState(initial.references.map((r) => (r.url ? `${r.title} | ${r.url}` : r.title)).join('\n'));
  const [outline, setOutline] = useState('');
  const isNew = !initial.name;
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        if (!s.name.trim()) return;
        onSave(
          {
            ...s,
            name: s.name.trim(),
            shortName: s.shortName.trim() || s.name.trim().slice(0, 18),
            objectives: objectives.split('\n').map((x) => x.trim()).filter(Boolean),
            references: refs
              .split('\n')
              .map((x) => x.trim())
              .filter(Boolean)
              .map((line) => {
                const [title, url] = line.split('|').map((p) => p.trim());
                return { id: uid('ref'), title, url: url || undefined };
              }),
            updatedAt: new Date().toISOString(),
          },
          outline,
        );
      }}
    >
      <div className="grid cols-2">
        <Field label="Subject name">
          <input value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} required autoFocus placeholder="e.g. Introductory Neuroscience" />
        </Field>
        <Field label="Short name" hint="Used in compact lists.">
          <input value={s.shortName} onChange={(e) => setS({ ...s, shortName: e.target.value })} placeholder="e.g. Neuroscience" />
        </Field>
      </div>
      <Field label="Description">
        <textarea value={s.description} onChange={(e) => setS({ ...s, description: e.target.value })} rows={3} />
      </Field>
      <div className="grid cols-3">
        <Field label="Academic level">
          <select value={s.level} onChange={(e) => setS({ ...s, level: e.target.value as AcademicLevel })}>
            {LEVELS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </Field>
        <Field label="Category">
          <select value={s.category} onChange={(e) => setS({ ...s, category: e.target.value as SubjectCategory })}>
            {CATEGORIES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </Field>
        <Field label="Study commitment (hours / week)">
          <input type="number" min={0} max={80} value={s.weeklyHours} onChange={(e) => setS({ ...s, weeklyHours: Number(e.target.value) })} />
        </Field>
      </div>
      <Field label="Learning objectives" hint="One per line.">
        <textarea value={objectives} onChange={(e) => setObjectives(e.target.value)} rows={3} />
      </Field>
      <div className="grid cols-3">
        <Field label="Scope">
          <textarea value={s.scope} onChange={(e) => setS({ ...s, scope: e.target.value })} rows={3} />
        </Field>
        <Field label="Existing knowledge">
          <textarea value={s.priorKnowledge} onChange={(e) => setS({ ...s, priorKnowledge: e.target.value })} rows={3} />
        </Field>
        <Field label="Target proficiency">
          <textarea value={s.targetProficiency} onChange={(e) => setS({ ...s, targetProficiency: e.target.value })} rows={3} />
        </Field>
      </div>
      <Field label="Reference materials (optional)" hint="One per line: Title | https://link">
        <textarea value={refs} onChange={(e) => setRefs(e.target.value)} rows={2} />
      </Field>
      <Field label="Emblem">
        <div className="row">
          {EMBLEM_KEYS.map((k) => (
            <button type="button" key={k} className={`btn ${s.emblem === k ? 'primary' : 'ghost'}`} style={{ padding: 4 }} onClick={() => setS({ ...s, emblem: k })} aria-label={k}>
              <Emblem kind={k} size={40} />
            </button>
          ))}
        </div>
      </Field>
      {isNew && (
        <Field label="Initial outline (optional)" hint="Indent with two spaces per level. Top-level lines become units, then chapters, topics, subtopics. It goes to the review queue first.">
          <textarea value={outline} onChange={(e) => setOutline(e.target.value)} rows={6} placeholder={'Neurons and Glia\n  Resting membrane potential\n  Action potentials\nSynaptic Transmission\n  Chemical synapses'} className="mono" />
        </Field>
      )}
      <div className="notice small">
        <strong>About automatic learning-path generation.</strong> The Atelier is not connected to an AI service, so it will not invent a curriculum for you. You can type or paste an outline (for example from a syllabus or a textbook's contents), review it, and accept it; prerequisites are then edited in the learning-path graph. The code is structured so an AI generator can be plugged in later, and its output would land in the same review queue.
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button className="btn primary" type="submit">
          {isNew ? 'Create subject' : 'Save subject'}
        </button>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Subject workspace: tree + inspector                                 */
/* ------------------------------------------------------------------ */

function SubjectWorkspace({ subjectId, selected }: { subjectId: ID; selected?: ID }) {
  const { state, reports, mutate, notify } = useStore();
  const subject = state.curriculum.subjects[subjectId];
  const [editing, setEditing] = useState(false);
  const [outlineFor, setOutlineFor] = useState<ID | null | undefined>(undefined);
  const confirm = useConfirm();
  const c = subjectCounts(state, reports, subjectId);
  const drafts = state.curriculum.drafts.filter((d) => d.subjectId === subjectId);

  const allNodes = subjectNodesInOrder(state.curriculum, subjectId);
  const [expanded, setExpanded] = useState<Set<ID>>(() => {
    const s = new Set<ID>(subject.rootIds);
    if (selected) ancestors(state.curriculum, selected).forEach((a) => s.add(a.id));
    return s;
  });
  const toggle = (id: ID) =>
    setExpanded((e) => {
      const n = new Set(e);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const select = (id: ID) => setQuery('node', id);

  const node = selected ? state.curriculum.nodes[selected] : undefined;
  const catalogCourse = COURSES.find((c) => c.subjectId === subjectId || c.id === subject.catalog?.courseId);

  return (
    <div className="stack">
      <div className="crumbs">
        <a href={href('academy')}>My Academy</a> / {subject.name}
        {catalogCourse ? (
          <span className="muted">
            {' · '}
            <a href={href('catalog', 'course', catalogCourse.id)}>
              {FACULTY_BY_ID[catalogCourse.facultyId].name} › {DEPARTMENT_BY_ID[catalogCourse.departmentId].name}
            </a>
          </span>
        ) : subject.catalog ? (
          <span className="muted">
            {' · '}
            <a href={href('catalog', 'dept', subject.catalog.departmentId)}>
              {FACULTY_BY_ID[subject.catalog.facultyId]?.name} › {DEPARTMENT_BY_ID[subject.catalog.departmentId]?.name}
            </a>
          </span>
        ) : null}
      </div>
      <PageHeader
        eyebrow={`${subject.category} · ${subject.level}`}
        title={subject.name}
        lede={subject.description}
        plate={<Emblem kind={subject.emblem} size={130} />}
        actions={
          <>
            <button className="btn" onClick={() => setEditing(true)}>
              Edit subject
            </button>
            <a className="btn" href={href('paths', subjectId)}>
              Learning path graph
            </a>
            <button className="btn" onClick={() => downloadJSON(`${subject.shortName.replace(/\W+/g, '-').toLowerCase()}-curriculum.json`, exportSubject(state, subjectId))}>
              Export curriculum
            </button>
            <button
              className="btn danger"
              onClick={() =>
                confirm.ask(
                  `Delete ${subject.name}?`,
                  <p>This removes the subject, its {allNodes.length} curriculum sections and any outline drafts. Your learning records are kept, and you can undo immediately afterwards.</p>,
                  'Delete subject',
                  () => {
                    mutate((s) => deleteSubject(s.curriculum, subjectId), `Deleted ${subject.name}`);
                    navigate(href('academy'));
                  },
                )
              }
            >
              Delete
            </button>
          </>
        }
      />

      <div className="grid cols-4">
        <div className="panel">
          <div className="stat-label">Topics</div>
          <div className="stat-value" style={{ fontSize: '1.8rem' }}>
            {c.total}
          </div>
        </div>
        <div className="panel">
          <div className="stat-label">Begun</div>
          <div className="stat-value" style={{ fontSize: '1.8rem' }}>
            {c.active}
          </div>
        </div>
        <div className="panel">
          <div className="stat-label">Mastered</div>
          <div className="stat-value" style={{ fontSize: '1.8rem' }}>
            {c.counts.mastered ?? 0}
          </div>
        </div>
        <div className="panel">
          <div className="stat-label">Commitment</div>
          <div className="stat-value" style={{ fontSize: '1.8rem' }}>
            {subject.weeklyHours} h<span className="small muted">/week</span>
          </div>
        </div>
      </div>

      {drafts.map((d) => (
        <DraftReview key={d.id} draft={d} />
      ))}

      <div className="grid sidebar-left" style={{ gridTemplateColumns: 'minmax(300px, 420px) minmax(0, 1fr)' }}>
        <section className="panel" style={{ alignSelf: 'start' }}>
          <div className="panel-title">
            <h3>Curriculum</h3>
            <div className="row">
              <button className="btn small" onClick={() => setExpanded(new Set(allNodes.filter((n) => n.childIds.length).map((n) => n.id)))}>
                Expand all
              </button>
              <button className="btn small" onClick={() => setExpanded(new Set(subject.rootIds))}>
                Collapse
              </button>
            </div>
          </div>
          <Tree ids={subject.rootIds} expanded={expanded} toggle={toggle} selected={selected} select={select} />
          <div className="row" style={{ marginTop: '0.8rem' }}>
            <button
              className="btn small"
              onClick={() => {
                let id = '';
                mutate((s) => {
                  id = addNode(s.curriculum, subjectId, null, 'New course', 'course');
                });
                if (id) select(id);
              }}
            >
              + Course
            </button>
            <button className="btn small" onClick={() => setOutlineFor(selected ?? subject.rootIds[0] ?? null)}>
              Add from outline…
            </button>
          </div>
        </section>
        <div>
          {node ? (
            <NodeInspector key={node.id} node={node} onOutline={() => setOutlineFor(node.id)} onSelect={select} expand={(id) => setExpanded((e) => new Set([...e, id]))} />
          ) : (
            <section className="panel">
              <h3>Subject profile</h3>
              <dl className="kv">
                <dt>Scope</dt>
                <dd>{subject.scope || '—'}</dd>
                <dt>Existing knowledge</dt>
                <dd>{subject.priorKnowledge || '—'}</dd>
                <dt>Target proficiency</dt>
                <dd>{subject.targetProficiency || '—'}</dd>
              </dl>
              <h4 style={{ marginTop: '1rem' }}>Learning objectives</h4>
              {subject.objectives.length ? (
                <ul>
                  {subject.objectives.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
              ) : (
                <p className="small muted">None yet.</p>
              )}
              <h4>References</h4>
              {subject.references.length ? (
                <ul>
                  {subject.references.map((r) => (
                    <li key={r.id}>
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noreferrer">
                          {r.title}
                        </a>
                      ) : (
                        r.title
                      )}
                      {r.author && <span className="muted">, {r.author}</span>}
                      {r.note && <div className="tiny muted">{r.note}</div>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="small muted">None yet.</p>
              )}
              <p className="small muted">Select any section of the curriculum on the left to edit it.</p>
            </section>
          )}
        </div>
      </div>

      {editing && (
        <Modal title="Edit subject" onClose={() => setEditing(false)} wide>
          <SubjectForm
            initial={subject}
            onSave={(s2) => {
              mutate((s) => {
                s.curriculum.subjects[subjectId] = { ...s2, rootIds: s.curriculum.subjects[subjectId].rootIds };
              });
              setEditing(false);
              notify('Subject saved');
            }}
          />
        </Modal>
      )}
      {outlineFor !== undefined && <OutlineModal subjectId={subjectId} parentId={outlineFor} onClose={() => setOutlineFor(undefined)} />}
      {confirm.node}
    </div>
  );
}

function Tree({ ids, expanded, toggle, selected, select }: { ids: ID[]; expanded: Set<ID>; toggle: (id: ID) => void; selected?: ID; select: (id: ID) => void }) {
  const { state, reports } = useStore();
  return (
    <ul className="tree">
      {ids.map((id) => {
        const n = state.curriculum.nodes[id];
        if (!n) return null;
        const open = expanded.has(id);
        const r = reports.get(id);
        return (
          <li key={id}>
            <div className={`tree-row ${selected === id ? 'selected' : ''}`} onClick={() => select(id)}>
              <button
                className="tree-toggle"
                aria-label={open ? 'Collapse' : 'Expand'}
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(id);
                }}
                style={{ visibility: n.childIds.length ? 'visible' : 'hidden' }}
              >
                {open ? '▾' : '▸'}
              </button>
              <span className="kind">{n.kind}</span>
              {n.code && <span className="code">{n.code}</span>}
              <span className="title" title={n.title}>
                {n.title}
                {n.optional && <span className="tiny muted"> · optional</span>}
                {n.advanced && <span className="tiny" style={{ color: '#74313D' }}> · extension</span>}
              </span>
              {n.lessonId && <span title="Full lesson available" style={{ color: '#74313D' }}>❦</span>}
              {(n.kind === 'topic' || n.kind === 'subtopic') && <i className={`dot ${r?.state ?? 'not-started'}`} title={r?.state} />}
            </div>
            {open && n.childIds.length > 0 && <Tree ids={n.childIds} expanded={expanded} toggle={toggle} selected={selected} select={select} />}
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Node inspector                                                      */
/* ------------------------------------------------------------------ */

function NodeInspector({ node, onOutline, onSelect, expand }: { node: CurriculumNode; onOutline: () => void; onSelect: (id: ID) => void; expand: (id: ID) => void }) {
  const { state, reports, mutate, touchProgress } = useStore();
  const confirm = useConfirm();
  const [prereqPick, setPrereqPick] = useState('');
  const [moveTarget, setMoveTarget] = useState('');
  const [qEditor, setQEditor] = useState(false);
  const upd = (fn: (n: CurriculumNode) => void, undo?: string) =>
    mutate((s) => {
      const n = s.curriculum.nodes[node.id];
      fn(n);
      n.updatedAt = new Date().toISOString();
      if (n.provenance !== 'user' && n.provenance !== 'draft') n.provenance = 'user';
    }, undo);

  const subjectNodes = useMemo(() => subjectNodesInOrder(state.curriculum, node.subjectId), [state.curriculum, node.subjectId]);
  const otherSubjects = state.curriculum.subjectOrder.filter((s) => s !== node.subjectId);
  const desc = new Set(descendants(state.curriculum, node.id));
  const childKind = CHILD_KIND[node.kind];
  const report = reports.get(node.id);
  const prog = state.progressData.progress[node.id];
  const anc = ancestors(state.curriculum, node.id);

  const addChild = () => {
    let id = '';
    mutate((s) => {
      id = addNode(s.curriculum, node.subjectId, node.id, `New ${childKind ?? 'subtopic'}`, childKind ?? 'subtopic');
    });
    expand(node.id);
    if (id) onSelect(id);
  };
  const addSibling = () => {
    let id = '';
    mutate((s) => {
      const sib = node.parentId ? s.curriculum.nodes[node.parentId].childIds : s.curriculum.subjects[node.subjectId].rootIds;
      id = addNode(s.curriculum, node.subjectId, node.parentId, `New ${node.kind}`, node.kind, sib.indexOf(node.id) + 1);
    });
    if (id) onSelect(id);
  };

  return (
    <section className="panel framed stack" style={{ gap: '0.9rem' }}>
      <div className="crumbs" style={{ margin: 0 }}>
        {anc.map((a) => (
          <span key={a.id}>
            <a href="#" onClick={(e) => { e.preventDefault(); onSelect(a.id); }}>
              {nodeLabel(a)}
            </a>{' '}
            /{' '}
          </span>
        ))}
      </div>
      <div className="row between" style={{ alignItems: 'flex-start' }}>
        <div className="stack" style={{ gap: '0.4rem', flex: 1, minWidth: 260 }}>
          <div className="row">
            <select value={node.kind} onChange={(e) => upd((n) => void (n.kind = e.target.value as NodeKind))} style={{ width: 'auto' }} aria-label="Level">
              {NODE_KINDS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <CommitInput value={node.code ?? ''} onCommit={(v) => upd((n) => void (n.code = v || undefined))} placeholder="code" className="mono" ariaLabel="Code" />
          </div>
          <CommitInput value={node.title} onCommit={(v) => v.trim() && upd((n) => void (n.title = v.trim()))} ariaLabel="Title" className="serif" />
        </div>
        <div className="stack" style={{ gap: '0.35rem', alignItems: 'flex-end' }}>
          {report && (node.kind === 'topic' || node.kind === 'subtopic' || node.childIds.length === 0) && <MasteryChip state={report.state} overridden={report.overridden} />}
          <ProvenanceChip p={node.provenance} />
        </div>
      </div>

      <div className="row">
        <a className="btn primary small" href={href('study', node.id)}>
          Open in Study Room
        </a>
        <button className="btn small" onClick={addChild} disabled={!childKind}>
          + {childKind ?? 'child'}
        </button>
        <button className="btn small" onClick={addSibling}>
          + {node.kind} after
        </button>
        <button className="btn small" onClick={() => mutate((s) => moveWithinSiblings(s.curriculum, node.id, -1))} aria-label="Move up">
          ↑
        </button>
        <button className="btn small" onClick={() => mutate((s) => moveWithinSiblings(s.curriculum, node.id, 1))} aria-label="Move down">
          ↓
        </button>
        <button
          className="btn small"
          onClick={() => {
            let id: string | null = null;
            mutate((s) => {
              id = duplicateNode(s.curriculum, node.id);
            }, `Duplicated "${node.title}"`);
            if (id) onSelect(id);
          }}
        >
          Duplicate
        </button>
        <button className="btn small" onClick={onOutline}>
          Add from outline
        </button>
        <button className="btn small" disabled title="No AI content service is connected. See Settings → AI integration.">
          Regenerate (AI)
        </button>
        <button
          className="btn small danger"
          onClick={() =>
            confirm.ask(
              `Delete "${node.title}"?`,
              <p>
                This removes the {node.kind}
                {desc.size ? ` and ${desc.size} section${desc.size === 1 ? '' : 's'} inside it` : ''}, and any prerequisite links pointing to them. Learning records are kept. You can undo straight afterwards.
              </p>,
              'Delete',
              () => {
                const parent = node.parentId;
                mutate((s) => deleteNode(s.curriculum, node.id), `Deleted "${node.title}"`);
                setQuery('node', parent);
              },
            )
          }
        >
          Delete
        </button>
      </div>

      <div className="grid cols-2">
        <Field label="Summary">
          <CommitTextarea value={node.summary} onCommit={(v) => upd((n) => void (n.summary = v))} rows={3} />
        </Field>
        <Field label="Why it sits here (sequence rationale)">
          <CommitTextarea value={node.rationale} onCommit={(v) => upd((n) => void (n.rationale = v))} rows={3} />
        </Field>
      </div>

      <div className="row">
        <label className="checkbox">
          <input type="checkbox" checked={node.optional} onChange={(e) => upd((n) => void (n.optional = e.target.checked))} /> Optional
        </label>
        <label className="checkbox">
          <input type="checkbox" checked={node.advanced} onChange={(e) => upd((n) => void (n.advanced = e.target.checked))} /> Advanced extension
        </label>
        <label className="checkbox">
          <input type="checkbox" checked={!!prog?.markedComplete} onChange={(e) => touchProgress(node.id, (p) => void (p.markedComplete = e.target.checked))} /> Marked complete
        </label>
        <label className="row small" style={{ gap: 6 }}>
          Est. study time
          <input type="number" min={0} step={15} value={node.estMinutes} onChange={(e) => upd((n) => void (n.estMinutes = Number(e.target.value)))} style={{ width: 80 }} /> min
          <span className="muted">({minutes(node.estMinutes)})</span>
        </label>
      </div>
      {prog?.markedComplete && <p className="tiny muted" style={{ marginTop: -8 }}>Marking complete records that you finished the material. It does not mark the topic as mastered.</p>}

      <ListEditor
        label="Learning objectives"
        items={node.objectives.map((o) => o.text)}
        onChange={(items) => upd((n) => void (n.objectives = items.map((text, i) => ({ id: n.objectives[i]?.id ?? uid('o'), text }))))}
        placeholder="Students will be able to…"
      />
      <Field label="Terminology (comma-separated)">
        <CommitInput value={node.terminology.join(', ')} onCommit={(v) => upd((n) => void (n.terminology = v.split(',').map((x) => x.trim()).filter(Boolean)))} />
      </Field>

      <div>
        <h4>Prerequisites</h4>
        {node.prerequisiteIds.length ? (
          <ul className="list">
            {node.prerequisiteIds.map((pid) => {
              const p = state.curriculum.nodes[pid];
              if (!p) return null;
              const otherSubject = p.subjectId !== node.subjectId ? state.curriculum.subjects[p.subjectId]?.shortName : null;
              return (
                <li key={pid} className="row between">
                  <span>
                    <a href={href('academy', p.subjectId) + `?node=${pid}`}>{nodeLabel(p)}</a> <span className="tiny muted">{p.kind}{otherSubject ? ` · ${otherSubject}` : ''}</span>
                  </span>
                  <button className="btn ghost small" onClick={() => upd((n) => void (n.prerequisiteIds = n.prerequisiteIds.filter((x) => x !== pid)))}>
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="small muted">No prerequisites.</p>
        )}
        <div className="row" style={{ marginTop: '0.4rem', flexWrap: 'nowrap' }}>
          <select value={prereqPick} onChange={(e) => setPrereqPick(e.target.value)} aria-label="Add prerequisite">
            <option value="">Add a prerequisite…</option>
            <optgroup label="This subject">
              {subjectNodes
                .filter((n) => n.id !== node.id && !desc.has(n.id) && !node.prerequisiteIds.includes(n.id))
                .map((n) => (
                  <option key={n.id} value={n.id}>
                    {' '.repeat(Math.max(0, ['course', 'unit', 'chapter', 'topic', 'subtopic'].indexOf(n.kind)))}
                    {nodeLabel(n)}
                  </option>
                ))}
            </optgroup>
            {otherSubjects.map((sid) => (
              <optgroup key={sid} label={state.curriculum.subjects[sid].name}>
                {subjectNodesInOrder(state.curriculum, sid)
                  .filter((n) => n.kind === 'unit' || n.kind === 'topic')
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
            disabled={!prereqPick}
            onClick={() => {
              mutate((s) => {
                if (createsCycle(s.curriculum, node.id, prereqPick)) throw new Error('That link would create a circular dependency.');
                s.curriculum.nodes[node.id].prerequisiteIds.push(prereqPick);
              });
              setPrereqPick('');
            }}
          >
            Add
          </button>
        </div>
      </div>

      <div>
        <h4>Move to another place</h4>
        <div className="row" style={{ flexWrap: 'nowrap' }}>
          <select value={moveTarget} onChange={(e) => setMoveTarget(e.target.value)} aria-label="New parent">
            <option value="">Choose a new parent…</option>
            {subjectNodes
              .filter((n) => n.id !== node.id && !desc.has(n.id) && n.id !== node.parentId && n.kind !== 'subtopic')
              .map((n) => (
                <option key={n.id} value={n.id}>
                  {' '.repeat(Math.max(0, ['course', 'unit', 'chapter', 'topic'].indexOf(n.kind)))}
                  {n.kind}: {nodeLabel(n)}
                </option>
              ))}
          </select>
          <button
            className="btn small"
            disabled={!moveTarget}
            onClick={() => {
              mutate((s) => reparent(s.curriculum, node.id, moveTarget), `Moved "${node.title}"`);
              expand(moveTarget);
              setMoveTarget('');
            }}
          >
            Move
          </button>
        </div>
      </div>

      <div className="grid cols-2">
        <div>
          <h4>Learning activities</h4>
          <ul className="list small">
            <li className="row between">
              <span>Lesson</span>
              {node.lessonId && state.content.lessons[node.lessonId] ? (
                <a href={href('study', node.id)}>{state.content.lessons[node.lessonId].title}</a>
              ) : (
                <button
                  className="btn small"
                  onClick={() =>
                    mutate((s) => {
                      const id = uid('l');
                      s.content.lessons[id] = { id, nodeId: node.id, title: node.title, blocks: [{ type: 'text', md: '' }], guided: [], references: [], provenance: 'user', updatedAt: new Date().toISOString() };
                      s.curriculum.nodes[node.id].lessonId = id;
                    })
                  }
                >
                  Start writing a lesson
                </button>
              )}
            </li>
            <li>
              <div className="row between">
                <span>Simulations</span>
              </div>
              <div className="row" style={{ marginTop: 4 }}>
                {SIMULATIONS.map((sim) => (
                  <label key={sim.id} className="checkbox small">
                    <input
                      type="checkbox"
                      checked={node.simulationIds.includes(sim.id)}
                      onChange={(e) =>
                        upd((n) => {
                          n.simulationIds = e.target.checked ? [...n.simulationIds, sim.id] : n.simulationIds.filter((x) => x !== sim.id);
                        })
                      }
                    />
                    {sim.title}
                  </label>
                ))}
              </div>
            </li>
            <li className="row between">
              <span>
                Assessment items: <strong>{node.questionIds.length}</strong>
              </span>
              <button className="btn small" onClick={() => setQEditor(true)}>
                + Question
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4>References</h4>
          <ListEditor
            label=""
            items={node.references.map((r) => (r.url ? `${r.title} | ${r.url}` : r.title))}
            onChange={(items) =>
              upd(
                (n) =>
                  void (n.references = items.map((line) => {
                    const [title, url] = line.split('|').map((x) => x.trim());
                    return { id: uid('ref'), title, url: url || undefined };
                  })),
              )
            }
            placeholder="Title | https://link"
          />
        </div>
      </div>

      <Field label="Personal notes">
        <CommitTextarea value={node.notes} onCommit={(v) => mutate((s) => void (s.curriculum.nodes[node.id].notes = v))} rows={3} placeholder="Your own notes on this section (not shared anywhere)." />
      </Field>

      {qEditor && (
        <Modal title={`New question for "${node.title}"`} onClose={() => setQEditor(false)} wide>
          <QuestionEditor
            nodeId={node.id}
            onSave={(q) => {
              mutate((s) => {
                s.content.questions[q.id] = q;
                s.curriculum.nodes[node.id].questionIds.push(q.id);
              });
              setQEditor(false);
            }}
          />
        </Modal>
      )}
      {confirm.node}
    </section>
  );
}

function ListEditor({ label, items, onChange, placeholder }: { label: string; items: string[]; onChange: (items: string[]) => void; placeholder?: string }) {
  const [draft, setDraft] = useState('');
  return (
    <div>
      {label && <h4>{label}</h4>}
      {items.length > 0 && (
        <ol style={{ paddingLeft: '1.2rem', margin: '0 0 0.4rem' }}>
          {items.map((it, i) => (
            <li key={i} style={{ marginBottom: 4 }}>
              <div className="row" style={{ flexWrap: 'nowrap' }}>
                <CommitInput value={it} onCommit={(v) => onChange(v.trim() ? items.map((x, j) => (j === i ? v : x)) : items.filter((_, j) => j !== i))} ariaLabel={`${label} ${i + 1}`} />
                <button className="btn ghost small" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Remove">
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}
      <form
        className="row"
        style={{ flexWrap: 'nowrap' }}
        onSubmit={(e) => {
          e.preventDefault();
          if (draft.trim()) {
            onChange([...items, draft.trim()]);
            setDraft('');
          }
        }}
      >
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={placeholder} aria-label={`Add to ${label || 'list'}`} />
        <button className="btn small" type="submit" disabled={!draft.trim()}>
          Add
        </button>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Outline → draft → review                                            */
/* ------------------------------------------------------------------ */

function OutlineModal({ subjectId, parentId, onClose }: { subjectId: ID; parentId: ID | null; onClose: () => void }) {
  const { state, mutate } = useStore();
  const parent = parentId ? state.curriculum.nodes[parentId] : null;
  const firstKind: NodeKind = parent ? CHILD_KIND[parent.kind] ?? 'subtopic' : 'course';
  const [text, setText] = useState('');
  const preview = useMemo(() => parseOutline(text, firstKind), [text, firstKind]);
  return (
    <Modal title="Add sections from an outline" onClose={onClose} wide>
      <div className="stack">
        <p className="small">
          Adding under <strong>{parent ? nodeLabel(parent) : state.curriculum.subjects[subjectId].name}</strong>. Top-level lines become <strong>{firstKind}s</strong>; indent two spaces for each level below. The result goes to a review queue first, so nothing changes until you accept it.
        </p>
        <div className="grid cols-2">
          <textarea className="mono" rows={14} value={text} onChange={(e) => setText(e.target.value)} placeholder={'Topic one\n  Subtopic a\n  Subtopic b\nTopic two'} aria-label="Outline" />
          <div className="panel" style={{ maxHeight: 340, overflow: 'auto' }}>
            <h4>Preview · {countDraft(preview)} sections</h4>
            <DraftTree nodes={preview} />
          </div>
        </div>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn primary"
            disabled={!preview.length}
            onClick={() => {
              mutate((s) => {
                s.curriculum.drafts.push({ id: uid('draft'), subjectId, parentId, source: 'outline', createdAt: new Date().toISOString(), roots: preview, note: '' });
              });
              onClose();
            }}
          >
            Send to review queue
          </button>
        </div>
      </div>
    </Modal>
  );
}

function DraftTree({ nodes }: { nodes: DraftNode[] }) {
  if (!nodes.length) return <p className="small muted">Nothing yet.</p>;
  return (
    <ul className="tree">
      {nodes.map((n, i) => (
        <li key={i}>
          <div className="tree-row" style={{ cursor: 'default' }}>
            <span className="kind">{n.kind}</span>
            <span className="title">{n.title}</span>
          </div>
          {n.children.length > 0 && <DraftTree nodes={n.children} />}
        </li>
      ))}
    </ul>
  );
}

function DraftReview({ draft }: { draft: CurriculumDraft }) {
  const { state, mutate } = useStore();
  const parent = draft.parentId ? state.curriculum.nodes[draft.parentId] : null;
  return (
    <section className="panel" style={{ borderStyle: 'dashed', borderColor: '#96565A' }}>
      <div className="panel-title">
        <h3>
          Review queue <span className="chip prov draft">Draft · not yet in curriculum</span>
        </h3>
        <span className="tiny muted">{draft.source === 'outline' ? 'From your outline' : 'Generated'}</span>
      </div>
      <p className="small">
        {countDraft(draft.roots)} sections will be added under <strong>{parent ? nodeLabel(parent) : 'the subject root'}</strong>. Sibling items will be linked in sequence as prerequisites, which you can then adjust in the learning-path graph. {draft.note}
      </p>
      <div style={{ maxHeight: 260, overflow: 'auto' }}>
        <DraftTree nodes={draft.roots} />
      </div>
      <div className="row" style={{ marginTop: '0.8rem' }}>
        <button className="btn primary" onClick={() => mutate((s) => void acceptDraft(s.curriculum, s.curriculum.drafts.find((d) => d.id === draft.id)!), 'Draft accepted into curriculum')}>
          Accept into curriculum
        </button>
        <button className="btn ghost" onClick={() => mutate((s) => void (s.curriculum.drafts = s.curriculum.drafts.filter((d) => d.id !== draft.id)), 'Draft discarded')}>
          Discard
        </button>
      </div>
    </section>
  );
}

export { Tree };

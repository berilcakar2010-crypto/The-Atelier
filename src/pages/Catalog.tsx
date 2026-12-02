/**
 * The Academic Catalog: faculties → departments → courses, a searchable
 * index, course pages with their curriculum outline, levels, relations and
 * concept bridges, and the AP Academy. Every page is driven by catalog data;
 * adding a course never needs a new page.
 */
import { useMemo, useState } from 'react';
import {
  AP_COURSES,
  BRIDGES,
  bridgesOf,
  COURSE_BY_ID,
  COURSES,
  coursesOf,
  DEPARTMENT_BY_ID,
  departmentsOf,
  FACULTIES,
  FACULTY_BY_ID,
  facultyCourses,
  relationsOf,
  searchCatalog,
  subjectForCourse,
  unplacedSubjects,
  userCoursesOf,
  type SearchHit,
} from '../catalog';
import { addCatalogCourse } from '../catalog/materialize';
import { DEPTH_LABEL, DEPTH_LEVELS, RELATION_LABEL, type CatalogCourse, type DepthLevel, type OutlineSource, type RelationKind } from '../catalog/types';
import { Icon } from '../components/Icons';
import { Emblem } from '../components/illustrations/Emblems';
import { Field, MasteryBar, Modal, PageHeader } from '../components/ui';
import type { ID } from '../domain/types';
import { subjectCounts } from '../engine/analytics';
import { addNode, blankSubject } from '../engine/curriculum';
import { href, navigate, setQuery, type Route } from '../lib/router';
import { useStore } from '../store/store';

const SOURCE_LABEL: Record<OutlineSource, string> = {
  official: 'Official unit titles',
  'official-unverified': 'Official units (to verify)',
  authored: 'Outline written for The Atelier',
  pending: 'Framework not yet retrieved',
};

const SOURCE_HINT: Record<OutlineSource, string> = {
  official: 'Unit titles follow the official framework named below.',
  'official-unverified': 'Unit titles as given in your brief and published summaries; check them against the official document.',
  authored: 'Written from standard university syllabi for The Atelier. Not taken from any single syllabus: review and edit freely.',
  pending: 'No outline yet, on purpose: the official framework has not been retrieved, so no outdated units are imported.',
};

const KIND_LABEL = { core: 'Course', pathway: 'Advanced pathway', ap: 'AP course' } as const;

export function Catalog({ route }: { route: Route }) {
  const [, kind, id] = route.path;
  if (kind === 'faculty' && id && FACULTY_BY_ID[id]) return <FacultyPage id={id} />;
  if (kind === 'dept' && id && DEPARTMENT_BY_ID[id]) return <DepartmentPage id={id} route={route} />;
  if (kind === 'course' && id && COURSE_BY_ID[id]) return <CoursePage course={COURSE_BY_ID[id]} />;
  if (kind === 'concept' && id) return <ConceptPage id={id} />;
  if (kind === 'level' && id && (DEPTH_LEVELS as string[]).includes(id)) return <LevelPage level={id as DepthLevel} />;
  return <CatalogHome route={route} />;
}

/* ------------------------------------------------------------------ */

function LevelChips({ levels }: { levels: DepthLevel[] }) {
  return (
    <span className="row" style={{ gap: '0.25rem', flexWrap: 'wrap' }}>
      {levels.map((l) => (
        <a key={l} className="chip tag level" href={href('catalog', 'level', l)}>
          {DEPTH_LABEL[l]}
        </a>
      ))}
    </span>
  );
}

function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="small muted crumbs" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={i}>
          {i > 0 && ' / '}
          {it.to ? <a href={it.to}>{it.label}</a> : it.label}
        </span>
      ))}
    </nav>
  );
}

function CourseCard({ c }: { c: CatalogCourse }) {
  const { state, reports } = useStore();
  const subject = subjectForCourse(state, c.id);
  const counts = subject ? subjectCounts(state, reports, subject.id) : null;
  const topics = c.outline.reduce((n, u) => n + u.topics.length, 0);
  return (
    <a href={href('catalog', 'course', c.id)} className={`panel course-card ${c.kind}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="row between" style={{ alignItems: 'flex-start', gap: '0.5rem' }}>
        <div>
          <div className="eyebrow">{KIND_LABEL[c.kind]}{c.priority ? ' · priority' : ''}</div>
          <h3 style={{ margin: '0.1rem 0 0.3rem' }}>{c.title}</h3>
        </div>
        {subject && <span className="chip tag in-academy">In My Academy</span>}
      </div>
      <p className="small" style={{ margin: '0 0 0.5rem' }}>{c.summary}</p>
      {counts && counts.total > 0 && <MasteryBar counts={counts.counts} total={counts.total} />}
      <div className="tiny muted" style={{ marginTop: '0.35rem' }}>
        {c.levels.map((l) => DEPTH_LABEL[l]).join(' → ')} ·{' '}
        {c.outline.length ? `${c.outline.length} units${topics ? ` · ${topics} topics` : ''}` : SOURCE_LABEL[c.outlineSource]}
      </div>
    </a>
  );
}

/* ------------------------------------------------------------------ */

function SearchPanel({ route }: { route: Route }) {
  const { state } = useStore();
  const q = route.query.get('q') ?? '';
  const level = (route.query.get('level') ?? '') as DepthLevel | '';
  const [text, setText] = useState(q);
  const hits = useMemo(() => searchCatalog(q, state, { level, limit: 80 }), [q, level, state]);
  return (
    <section className="panel framed stack" aria-label="Search the catalog">
      <form
        className="row catalog-search"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery('q', text.trim() || null);
        }}
      >
        <label className="sr-only" htmlFor="catalog-q">
          Search faculties, departments, courses, units and topics
        </label>
        <input
          id="catalog-q"
          type="search"
          value={text}
          placeholder="Search: entropy, Hodgkin–Huxley, Mongol Empire, eigenvalues…"
          onChange={(e) => {
            setText(e.target.value);
            if (!e.target.value) setQuery('q', null);
          }}
        />
        <select aria-label="Level" value={level} onChange={(e) => setQuery('level', e.target.value || null)}>
          <option value="">All levels</option>
          {DEPTH_LEVELS.map((l) => (
            <option key={l} value={l}>
              {DEPTH_LABEL[l]}
            </option>
          ))}
        </select>
        <button className="btn primary" type="submit">
          <Icon.search /> Search
        </button>
      </form>
      {q && (
        <div>
          <div className="small muted" style={{ marginBottom: '0.4rem' }}>
            {hits.length === 0 ? `Nothing found for “${q}”.` : `${hits.length}${hits.length === 80 ? '+' : ''} results for “${q}”${level ? ` at ${DEPTH_LABEL[level]} level` : ''}`}
          </div>
          <ul className="hit-list">
            {hits.map((h) => (
              <li key={`${h.kind}:${h.id}`}>
                <a href={hitHref(h)}>
                  <span className="chip tag">{h.kind}</span> <strong>{h.label}</strong>
                </a>
                <div className="tiny muted">{h.context}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function hitHref(h: SearchHit): string {
  switch (h.kind) {
    case 'faculty':
      return href('catalog', 'faculty', h.id);
    case 'department':
      return href('catalog', 'dept', h.id);
    case 'concept':
      return href('catalog', 'concept', h.id);
    default:
      if (h.nodeId) return href('study', h.nodeId);
      return href('catalog', 'course', h.courseId);
  }
}

function CatalogHome({ route }: { route: Route }) {
  const { state } = useStore();
  const unplaced = unplacedSubjects(state);
  const pathways = COURSES.filter((c) => c.kind === 'pathway').length;
  return (
    <div className="stack">
      <PageHeader
        eyebrow="The Encyclopedic Academy"
        title="Academic Catalog"
        lede={`Eight faculties, ${COURSES.length} courses (${AP_COURSES.length} AP, ${pathways} advanced pathways) from Foundation to Research level. Open any course to see its curriculum, add it to My Academy to edit it and study it.`}
        plate={<Emblem kind="book" size={150} />}
        actions={
          <a className="btn" href={href('ap')}>
            AP Academy →
          </a>
        }
      />
      <SearchPanel route={route} />
      <div className="grid cols-4 faculty-grid">
        {FACULTIES.map((f) => {
          const courses = facultyCourses(f.id);
          return (
            <a key={f.id} href={href('catalog', 'faculty', f.id)} className="panel framed faculty-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="faculty-numeral">{f.numeral}</div>
              <Emblem kind={f.emblem} size={72} />
              <h2 style={{ margin: '0.4rem 0 0.2rem', fontSize: '1.25rem' }}>{f.name}</h2>
              <div className="small muted" style={{ fontStyle: 'italic' }}>
                {f.motto}
              </div>
              <div className="tiny muted" style={{ marginTop: '0.5rem' }}>
                {departmentsOf(f.id).length} departments · {courses.length} courses
              </div>
            </a>
          );
        })}
      </div>
      <section className="panel">
        <div className="panel-title">
          <h3>Browse by depth</h3>
        </div>
        <p className="small muted">Six pedagogical depth settings. They describe how deep a course goes, not an accredited degree level.</p>
        <div className="row" style={{ flexWrap: 'wrap', gap: '0.4rem' }}>
          {DEPTH_LEVELS.map((l) => (
            <a key={l} className="btn small" href={href('catalog', 'level', l)}>
              {DEPTH_LABEL[l]} · {COURSES.filter((c) => c.levels.includes(l)).length}
            </a>
          ))}
        </div>
      </section>
      <section className="panel">
        <div className="panel-title">
          <h3>Concepts across disciplines</h3>
        </div>
        <p className="small muted">One concept, studied in several courses. Each course keeps its own objectives and mastery record.</p>
        <div className="grid cols-3">
          {BRIDGES.map((b) => (
            <a key={b.id} href={href('catalog', 'concept', b.id)} className="panel quiet" style={{ textDecoration: 'none', color: 'inherit' }}>
              <strong className="serif" style={{ fontSize: '1.15rem' }}>
                {b.name}
              </strong>
              <div className="small">{b.summary}</div>
              <div className="tiny muted" style={{ marginTop: '0.3rem' }}>
                {b.views.map((v) => COURSE_BY_ID[v.courseId].title).join(' · ')}
              </div>
            </a>
          ))}
        </div>
      </section>
      {unplaced.length > 0 && (
        <section className="panel">
          <h3>Your subjects not yet placed in a department</h3>
          <ul>
            {unplaced.map((s) => (
              <li key={s.id}>
                <a href={href('academy', s.id)}>{s.name}</a>
              </li>
            ))}
          </ul>
          <p className="tiny muted">Courses you add from a department page are placed automatically.</p>
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function FacultyPage({ id }: { id: ID }) {
  const f = FACULTY_BY_ID[id];
  const depts = departmentsOf(id);
  return (
    <div className="stack">
      <Breadcrumb items={[{ label: 'Catalog', to: href('catalog') }, { label: `Faculty ${f.numeral}` }]} />
      <PageHeader eyebrow={`Faculty ${f.numeral}`} title={f.name} lede={f.description} plate={<Emblem kind={f.emblem} size={150} />} />
      <div className="row" style={{ flexWrap: 'wrap', gap: '0.4rem' }}>
        <span className="small muted">Laboratories (planned for Phase 5):</span>
        {f.laboratories.map((l) => (
          <span key={l} className="chip tag">
            {l}
          </span>
        ))}
      </div>
      {depts.map((d) => {
        const courses = coursesOf(d.id);
        return (
          <section key={d.id} className="panel">
            <div className="row between" style={{ alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ margin: 0 }}>
                  <a href={href('catalog', 'dept', d.id)}>{d.name}</a>
                </h2>
                <p className="small muted" style={{ margin: '0.2rem 0 0.6rem' }}>
                  {d.description}
                </p>
              </div>
              <Emblem kind={d.emblem} size={56} />
            </div>
            <div className="grid cols-3">
              {courses
                .filter((c) => c.kind !== 'pathway')
                .map((c) => (
                  <CourseCard key={c.id} c={c} />
                ))}
            </div>
            {courses.some((c) => c.kind === 'pathway') && (
              <div className="small" style={{ marginTop: '0.6rem' }}>
                <span className="muted">Advanced pathways: </span>
                {courses
                  .filter((c) => c.kind === 'pathway')
                  .map((c, i) => (
                    <span key={c.id}>
                      {i > 0 && ' · '}
                      <a href={href('catalog', 'course', c.id)}>{c.title}</a>
                    </span>
                  ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

function DepartmentPage({ id, route }: { id: ID; route: Route }) {
  const d = DEPARTMENT_BY_ID[id];
  const f = FACULTY_BY_ID[d.facultyId];
  const { state } = useStore();
  const level = (route.query.get('level') ?? '') as DepthLevel | '';
  const courses = coursesOf(id).filter((c) => !level || c.levels.includes(level));
  const mine = userCoursesOf(state, id);
  const [adding, setAdding] = useState(false);
  return (
    <div className="stack">
      <Breadcrumb items={[{ label: 'Catalog', to: href('catalog') }, { label: f.name, to: href('catalog', 'faculty', f.id) }, { label: d.name }]} />
      <PageHeader
        eyebrow={`Faculty ${f.numeral} · Department`}
        title={d.name}
        lede={d.description}
        plate={<Emblem kind={d.emblem} size={140} />}
        actions={
          <button className="btn" onClick={() => setAdding(true)}>
            + Add your own course here
          </button>
        }
      />
      <div className="row" style={{ flexWrap: 'wrap', gap: '0.4rem' }}>
        <span className="small muted">Depth:</span>
        <button className={`btn small ${!level ? 'primary' : ''}`} onClick={() => setQuery('level', null)}>
          All
        </button>
        {DEPTH_LEVELS.map((l) => (
          <button key={l} className={`btn small ${level === l ? 'primary' : ''}`} onClick={() => setQuery('level', l)}>
            {DEPTH_LABEL[l]}
          </button>
        ))}
      </div>
      {(['ap', 'core', 'pathway'] as const).map((k) => {
        const list = courses.filter((c) => c.kind === k);
        if (!list.length) return null;
        return (
          <section key={k}>
            <h2 className="section-rule">{k === 'ap' ? 'AP courses' : k === 'core' ? 'Courses' : 'Advanced pathways'}</h2>
            <div className="grid cols-3">
              {list.map((c) => (
                <CourseCard key={c.id} c={c} />
              ))}
            </div>
          </section>
        );
      })}
      {!courses.length && <p className="muted">No course in this department at that depth.</p>}
      {mine.length > 0 && (
        <section>
          <h2 className="section-rule">Your own courses</h2>
          <div className="grid cols-3">
            {mine.map((s) => (
              <a key={s.id} href={href('academy', s.id)} className="panel" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="eyebrow">Your course</div>
                <h3 style={{ margin: '0.1rem 0 0.3rem' }}>{s.name}</h3>
                <p className="small">{s.description || <span className="muted">No description yet.</span>}</p>
                {s.catalog && <div className="tiny muted">{s.catalog.levels.map((l) => DEPTH_LABEL[l]).join(' → ')}</div>}
              </a>
            ))}
          </div>
        </section>
      )}
      {adding && <AddOwnCourse departmentId={id} onClose={() => setAdding(false)} />}
    </div>
  );
}

function AddOwnCourse({ departmentId, onClose }: { departmentId: ID; onClose: () => void }) {
  const { mutate } = useStore();
  const d = DEPARTMENT_BY_ID[departmentId];
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [levels, setLevels] = useState<DepthLevel[]>(['undergraduate']);
  return (
    <Modal title={`New course in ${d.name}`} onClose={onClose}>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          const ordered = DEPTH_LEVELS.filter((l) => levels.includes(l));
          const subj = blankSubject({
            name: name.trim(),
            description: description.trim(),
            emblem: d.emblem,
            catalog: { facultyId: d.facultyId, departmentId, levels: ordered.length ? ordered : ['undergraduate'] },
          });
          mutate((s) => {
            s.curriculum.subjects[subj.id] = subj;
            s.curriculum.subjectOrder.push(subj.id);
            addNode(s.curriculum, subj.id, null, subj.name, 'course');
          }, `Course “${subj.name}” added`);
          onClose();
          navigate(href('academy', subj.id));
        }}
      >
        <Field label="Course title">
          <input value={name} onChange={(e) => setName(e.target.value)} autoFocus required />
        </Field>
        <Field label="Description">
          <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Field>
        <fieldset className="stack" style={{ border: 0, padding: 0, gap: '0.3rem' }}>
          <legend className="small">Depth levels it covers</legend>
          {DEPTH_LEVELS.map((l) => (
            <label key={l} className="small row" style={{ gap: '0.4rem' }}>
              <input type="checkbox" checked={levels.includes(l)} onChange={(e) => setLevels((ls) => (e.target.checked ? [...ls, l] : ls.filter((x) => x !== l)))} />
              {DEPTH_LABEL[l]}
            </label>
          ))}
        </fieldset>
        <p className="tiny muted">The course opens in My Academy, where you add units, topics, objectives, prerequisites and questions.</p>
        <div className="row">
          <button className="btn primary" type="submit">
            Create course
          </button>
          <button className="btn ghost" type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* ------------------------------------------------------------------ */

const RELATION_ORDER: RelationKind[] = ['prerequisite', 'draws-on', 'counterpart', 'extends', 'applies', 'related'];

function CoursePage({ course: c }: { course: CatalogCourse }) {
  const { state, mutate, notify } = useStore();
  const d = DEPARTMENT_BY_ID[c.departmentId];
  const f = FACULTY_BY_ID[c.facultyId];
  const subject = subjectForCourse(state, c.id);
  const rels = relationsOf(c.id);
  const bridges = bridgesOf(c.id);
  const [open, setOpen] = useState<Set<number>>(() => new Set(c.outline.length <= 6 ? c.outline.map((_, i) => i) : [0]));

  // A course already in My Academy shows its live structure (with your edits).
  const live = useMemo(() => {
    if (!subject) return null;
    const nodes = state.curriculum.nodes;
    const root = nodes[subject.rootIds[0]];
    if (!root) return null;
    return root.childIds
      .map((uid) => nodes[uid])
      .filter(Boolean)
      .map((u) => {
        const topics: { id: ID; title: string; code?: string; optional: boolean; chapter?: string }[] = [];
        for (const cid of u.childIds) {
          const ch = nodes[cid];
          if (!ch) continue;
          if (ch.kind === 'chapter') for (const tid of ch.childIds) nodes[tid] && topics.push({ id: tid, title: nodes[tid].title, code: nodes[tid].code, optional: nodes[tid].optional, chapter: ch.title });
          else topics.push({ id: ch.id, title: ch.title, code: ch.code, optional: ch.optional });
        }
        return { id: u.id, title: u.title, code: u.code, topics };
      });
  }, [subject, state.curriculum.nodes]);

  const add = () => {
    let sid = '';
    mutate((s) => {
      sid = addCatalogCourse(s, c);
    }, `“${c.title}” added to My Academy`);
    if (sid) navigate(href('academy', sid));
    else notify('Could not add the course.');
  };

  return (
    <div className="stack">
      <Breadcrumb
        items={[
          { label: 'Catalog', to: href('catalog') },
          { label: f.name, to: href('catalog', 'faculty', f.id) },
          { label: d.name, to: href('catalog', 'dept', d.id) },
          { label: c.title },
        ]}
      />
      <PageHeader
        eyebrow={`${KIND_LABEL[c.kind]} · ${d.name}`}
        title={c.title}
        lede={c.summary}
        plate={<Emblem kind={d.emblem} size={140} />}
        actions={
          subject ? (
            <>
              <a className="btn primary" href={href('academy', subject.id)}>
                Open in My Academy
              </a>
              <a className="btn" href={href('paths', subject.id)}>
                Learning path
              </a>
            </>
          ) : (
            <button className="btn primary" onClick={add}>
              + Add to My Academy (editable)
            </button>
          )
        }
      />
      <div className="row" style={{ flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        <span className="small muted">Depth:</span>
        <LevelChips levels={c.levels} />
        <span className={`chip tag source-${c.outlineSource}`} title={SOURCE_HINT[c.outlineSource]}>
          {SOURCE_LABEL[c.outlineSource]}
        </span>
        {c.alsoIn?.map((a) => (
          <a key={a} className="chip tag" href={href('catalog', 'dept', a)}>
            Also in {DEPARTMENT_BY_ID[a].name}
          </a>
        ))}
      </div>

      {c.framework && (
        <section className="panel framework">
          <div className="eyebrow">Framework &amp; version</div>
          <h3 style={{ margin: '0.2rem 0' }}>{c.framework.name}</h3>
          <div className="small">
            Version: <strong>{c.framework.version}</strong>
            {c.framework.url && (
              <>
                {' · '}
                <a href={c.framework.url} target="_blank" rel="noreferrer">
                  AP Central
                </a>
              </>
            )}
          </div>
          {c.framework.note && <p className="small muted" style={{ marginBottom: 0 }}>{c.framework.note}</p>}
        </section>
      )}

      <div className="grid sidebar-right">
        <section className="panel">
          <div className="panel-title">
            <h3>Curriculum</h3>
            <span className="tiny muted">{subject ? 'Live from My Academy, including your edits' : SOURCE_HINT[c.outlineSource]}</span>
          </div>
          {live ? (
            <ol className="outline">
              {live.map((u) => (
                <li key={u.id}>
                  <a className="serif outline-unit" href={href('academy', subject!.id) + `?node=${u.id}`}>
                    {u.code ? `Unit ${u.code}. ` : ''}
                    {u.title}
                  </a>
                  {c.framework?.weights?.[u.title] && <span className="tiny muted"> · exam weighting {c.framework.weights[u.title]}</span>}
                  {u.topics.length > 0 && (
                    <ul>
                      {u.topics.map((t) => (
                        <li key={t.id} className="small">
                          <a href={href('study', t.id)}>
                            {t.code ? `${t.code} ` : ''}
                            {t.title}
                          </a>
                          {t.optional && <span className="tiny muted"> · optional</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          ) : c.outline.length ? (
            <ol className="outline">
              {c.outline.map((u, i) => (
                <li key={i}>
                  {u.topics.length ? (
                    <button
                      className="outline-unit serif linklike"
                      aria-expanded={open.has(i)}
                      onClick={() =>
                        setOpen((o) => {
                          const n = new Set(o);
                          if (n.has(i)) n.delete(i);
                          else n.add(i);
                          return n;
                        })
                      }
                    >
                      {open.has(i) ? '▾' : '▸'} Unit {i + 1}. {u.title} <span className="tiny muted">({u.topics.length})</span>
                    </button>
                  ) : (
                    <span className="outline-unit serif">
                      Unit {i + 1}. {u.title}
                    </span>
                  )}
                  {c.framework?.weights?.[u.title] && <span className="tiny muted"> · exam weighting {c.framework.weights[u.title]}</span>}
                  {open.has(i) && u.topics.length > 0 && (
                    <ul>
                      {u.topics.map((t, j) => (
                        <li key={j} className="small">
                          {i + 1}.{j + 1} {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted small">{SOURCE_HINT.pending}</p>
          )}
          {c.topicTemplate && (
            <p className="small" style={{ marginTop: '0.8rem' }}>
              <span className="muted">Every topic is studied through: </span>
              {c.topicTemplate.join(' · ')}.
            </p>
          )}
          {!subject && (
            <p className="tiny muted" style={{ marginTop: '0.8rem' }}>
              Adding the course copies this outline into My Academy as an ordinary subject. There you can add, delete, edit, reorder, move and duplicate units and topics, set prerequisites, mark topics optional or advanced, and write objectives and questions.
            </p>
          )}
        </section>

        <aside className="stack">
          <section className="panel">
            <h3>Connections</h3>
            {rels.length === 0 && <p className="small muted">No linked courses yet.</p>}
            {RELATION_ORDER.map((k) => {
              const list = rels.filter((r) => r.kind === k);
              if (!list.length) return null;
              return (
                <div key={k} style={{ marginBottom: '0.6rem' }}>
                  <div className="eyebrow">{RELATION_LABEL[k]}</div>
                  <ul className="plain">
                    {list.map((r) => {
                      const other = COURSE_BY_ID[r.to];
                      return (
                        <li key={r.to} className="small">
                          <a href={href('catalog', 'course', r.to)}>{other.title}</a>
                          {other.facultyId !== c.facultyId && <span className="tiny muted"> · {FACULTY_BY_ID[other.facultyId].name}</span>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
            <p className="tiny muted">Counterparts are linked, never merged: each course keeps its own objectives and mastery record.</p>
          </section>
          {bridges.length > 0 && (
            <section className="panel">
              <h3>Concepts shared with other courses</h3>
              {bridges.map((b) => (
                <div key={b.id} className="small" style={{ marginBottom: '0.5rem' }}>
                  <a href={href('catalog', 'concept', b.id)}>
                    <strong>{b.name}</strong>
                  </a>
                  : {b.views.find((v) => v.courseId === c.id)?.angle}
                </div>
              ))}
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function ConceptPage({ id }: { id: ID }) {
  const b = BRIDGES.find((x) => x.id === id);
  if (!b) return <p>Unknown concept.</p>;
  return (
    <div className="stack">
      <Breadcrumb items={[{ label: 'Catalog', to: href('catalog') }, { label: 'Concepts' }, { label: b.name }]} />
      <PageHeader eyebrow="Concept across disciplines" title={b.name} lede={b.summary} plate={<Emblem kind="lattice" size={130} />} />
      <div className="grid cols-2">
        {b.views.map((v) => {
          const c = COURSE_BY_ID[v.courseId];
          return (
            <a key={v.courseId} href={href('catalog', 'course', c.id)} className="panel" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="eyebrow">{FACULTY_BY_ID[c.facultyId].name}</div>
              <h3 style={{ margin: '0.1rem 0' }}>{c.title}</h3>
              <p className="small" style={{ margin: 0 }}>
                {v.angle}
              </p>
            </a>
          );
        })}
      </div>
      <p className="small muted">The full knowledge graph, with links between individual topics, shared equations and related experiments, is planned for Phase 6.</p>
    </div>
  );
}

function LevelPage({ level }: { level: DepthLevel }) {
  const list = COURSES.filter((c) => c.levels.includes(level));
  return (
    <div className="stack">
      <Breadcrumb items={[{ label: 'Catalog', to: href('catalog') }, { label: DEPTH_LABEL[level] }]} />
      <PageHeader
        eyebrow="Depth level"
        title={DEPTH_LABEL[level]}
        lede={`${list.length} courses reach this depth. Levels are pedagogical depth settings, not accredited degree equivalents.`}
      />
      {FACULTIES.map((f) => {
        const cs = list.filter((c) => c.facultyId === f.id);
        if (!cs.length) return null;
        return (
          <section key={f.id}>
            <h2 className="section-rule">
              {f.numeral}. {f.name}
            </h2>
            <div className="grid cols-3">
              {cs.map((c) => (
                <CourseCard key={c.id} c={c} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function APAcademy() {
  const { state } = useStore();
  const inAcademy = AP_COURSES.filter((c) => subjectForCourse(state, c.id)).length;
  const withUnits = AP_COURSES.filter((c) => c.outline.length).length;
  return (
    <div className="stack">
      <PageHeader
        eyebrow="Advanced Placement"
        title="AP Academy"
        lede={`${AP_COURSES.length} AP courses, each with its own framework version. ${inAcademy} are already in My Academy; ${withUnits} have their official units; the rest wait until their current Course and Exam Description has been checked, so no outdated framework is imported.`}
        plate={<Emblem kind="compass" size={140} />}
        actions={
          <a className="btn" href={href('catalog')}>
            ← Full catalog
          </a>
        }
      />
      <div className="notice">
        AP courses live in their faculties too (AP Biology in Life &amp; Chemical Sciences, AP Calculus BC in Mathematical Sciences …). Each is linked to its university counterparts, for example AP Biology → Cell Biology → Biophysics, while keeping separate objectives and mastery records.
      </div>
      <div className="table-wrap">
        <table className="ap-table">
          <thead>
            <tr>
              <th scope="col">Course</th>
              <th scope="col">Faculty</th>
              <th scope="col">Framework version</th>
              <th scope="col">Units</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {AP_COURSES.map((c) => {
              const s = subjectForCourse(state, c.id);
              return (
                <tr key={c.id}>
                  <td>
                    <a href={href('catalog', 'course', c.id)}>{c.title}</a>
                  </td>
                  <td className="small">{FACULTY_BY_ID[c.facultyId].name}</td>
                  <td className="small">{c.framework?.version}</td>
                  <td className="small">{c.outline.length || '—'}</td>
                  <td className="small">
                    {s ? (
                      <a className="chip tag in-academy" href={href('academy', s.id)}>
                        In My Academy
                      </a>
                    ) : (
                      <span className={`chip tag source-${c.outlineSource}`}>{SOURCE_LABEL[c.outlineSource]}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

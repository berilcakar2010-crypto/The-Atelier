import { useMemo, useRef, useState } from 'react';
import { Emblem } from '../components/illustrations/Emblems';
import { MasteryChip, MasteryLegend, PageHeader, useConfirm } from '../components/ui';
import type { CurriculumNode, ID, MasteryState } from '../domain/types';
import { addNode, createsCycle, isStudyNode, nodeLabel, subjectNodesInOrder } from '../engine/curriculum';
import { evaluatePrerequisites } from '../engine/recommend';
import { minutes } from '../lib/format';
import { href, navigate, setQuery, type Route } from '../lib/router';
import { useStore } from '../store/store';

const NW = 196;
const NH = 46;

const FILL: Record<MasteryState, { bg: string; fg: string }> = {
  'not-started': { bg: '#F7F2E8', fg: '#292723' },
  exploring: { bg: '#EFE3CC', fg: '#292723' },
  learning: { bg: '#DCC39C', fg: '#292723' },
  practicing: { bg: '#CBCDB9', fg: '#292723' },
  'under-review': { bg: '#D9B6B4', fg: '#292723' },
  mastered: { bg: '#74313D', fg: '#F7F2E8' },
};

interface GNode {
  id: ID;
  x: number;
  y: number;
  ghost?: boolean;
}

export function LearningPaths({ route }: { route: Route }) {
  const { state } = useStore();
  const sid = route.path[1] && state.curriculum.subjects[route.path[1]] ? route.path[1] : state.curriculum.subjectOrder[0];
  const view = (route.query.get('view') as 'map' | 'units') ?? 'map';
  const selected = route.query.get('node') ?? undefined;
  if (!sid) return <PageHeader eyebrow="Learning Paths" title="No subjects yet" lede="Create a subject in My Academy first." />;
  const subject = state.curriculum.subjects[sid];

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Learning Paths"
        title={subject.name}
        lede="The dependency graph of the curriculum. Arrows run from a prerequisite to the topic that needs it. Drag nodes to rearrange, select one to inspect it, and link or unlink prerequisites."
        plate={<Emblem kind={subject.emblem} size={120} />}
        actions={
          <>
            <select value={sid} onChange={(e) => navigate(href('paths', e.target.value))} style={{ width: 'auto' }} aria-label="Subject">
              {state.curriculum.subjectOrder.map((id) => (
                <option key={id} value={id}>
                  {state.curriculum.subjects[id].name}
                </option>
              ))}
            </select>
            <div className="btn-group">
              <button className={`btn small ${view === 'map' ? 'on' : ''}`} onClick={() => setQuery('view', 'map')}>
                Topic map
              </button>
              <button className={`btn small ${view === 'units' ? 'on' : ''}`} onClick={() => setQuery('view', 'units')}>
                Unit dependencies
              </button>
            </div>
          </>
        }
      />
      <Graph key={sid + view} subjectId={sid} view={view} selected={selected} focusUnit={route.query.get('unit') ?? undefined} />
    </div>
  );
}

function Graph({ subjectId, view, selected, focusUnit }: { subjectId: ID; view: 'map' | 'units'; selected?: ID; focusUnit?: ID }) {
  const { state, reports, mutate, notify } = useStore();
  const nodes = state.curriculum.nodes;
  const [linkMode, setLinkMode] = useState(false);
  const [drag, setDrag] = useState<{ id: ID; dx: number; dy: number; x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const confirm = useConfirm();

  const units = useMemo(
    () => state.curriculum.subjects[subjectId].rootIds.flatMap((c) => nodes[c]?.childIds ?? []).map((u) => nodes[u]).filter(Boolean),
    [state.curriculum.subjects, subjectId, nodes],
  );

  /* ---------- layout ---------- */
  const { gnodes, boxes, width, height } = useMemo(() => {
    const g: GNode[] = [];
    const boxes: { id: ID; label: string; x: number; y: number; w: number; h: number; optional: boolean; advanced: boolean }[] = [];
    if (view === 'map') {
      units.forEach((u, col) => {
        const topics = subjectNodesInOrder(state.curriculum, subjectId).filter((n) => isStudyNode(n) && n.id !== u.id && hasAncestor(n, u.id));
        let y = 74;
        let lastParent: ID | null = null;
        for (const t of topics) {
          if (lastParent && t.parentId !== lastParent) y += 18; // chapter gap
          lastParent = t.parentId;
          const pos = t.position ?? { x: 24 + col * (NW + 44), y };
          g.push({ id: t.id, x: pos.x, y: pos.y });
          y += NH + 12;
        }
        const mine = g.filter((n) => topics.some((t) => t.id === n.id));
        const minX = Math.min(24 + col * (NW + 44), ...mine.map((n) => n.x));
        const maxX = Math.max(24 + col * (NW + 44) + NW, ...mine.map((n) => n.x + NW));
        const maxY = Math.max(110, ...mine.map((n) => n.y + NH));
        boxes.push({ id: u.id, label: nodeLabel(u), x: minX - 10, y: 18, w: maxX - minX + 20, h: maxY - 18 + 12, optional: u.optional, advanced: u.advanced });
      });
    } else {
      const ids = new Set(units.map((u) => u.id));
      const depth = new Map<ID, number>();
      const d = (id: ID, seen = new Set<ID>()): number => {
        if (depth.has(id)) return depth.get(id)!;
        if (seen.has(id)) return 0;
        seen.add(id);
        const ps = nodes[id].prerequisiteIds.filter((p) => ids.has(p));
        const v = ps.length ? 1 + Math.max(...ps.map((p) => d(p, seen))) : 0;
        depth.set(id, v);
        return v;
      };
      units.forEach((u) => d(u.id));
      const perLayer = new Map<number, number>();
      for (const u of units) {
        const L = depth.get(u.id)!;
        const i = perLayer.get(L) ?? 0;
        perLayer.set(L, i + 1);
        const pos = u.position ?? { x: 30 + L * (NW + 70), y: 30 + i * (NH + 34) };
        g.push({ id: u.id, x: pos.x, y: pos.y });
      }
      // Cross-subject prerequisites appear as ghost nodes on the far left.
      const ext = [...new Set(units.flatMap((u) => u.prerequisiteIds.filter((p) => !ids.has(p) && nodes[p])))];
      ext.forEach((p, i) => g.push({ id: p, x: -NW - 40, y: 30 + i * (NH + 34), ghost: true }));
    }
    const xs = g.map((n) => n.x);
    const minX = Math.min(0, ...xs);
    if (minX < 0) {
      for (const n of g) n.x -= minX - 20;
      for (const b of boxes) b.x -= minX - 20;
    }
    const width = Math.max(600, ...g.map((n) => n.x + NW + 40), ...boxes.map((b) => b.x + b.w + 20));
    const height = Math.max(300, ...g.map((n) => n.y + NH + 40), ...boxes.map((b) => b.y + b.h + 20));
    return { gnodes: g, boxes, width, height };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, units, nodes, subjectId]);

  const pos = new Map(gnodes.map((n) => [n.id, n]));
  const live = (id: ID) => {
    const n = pos.get(id)!;
    return drag?.id === id ? { ...n, x: drag.x, y: drag.y } : n;
  };

  const edges: { from: ID; to: ID }[] = [];
  for (const n of gnodes) {
    if (n.ghost) continue;
    for (const p of nodes[n.id].prerequisiteIds) if (pos.has(p)) edges.push({ from: p, to: n.id });
  }

  // Scroll to a unit when arriving from the dashboard.
  const scrolled = useRef(false);
  if (focusUnit && !scrolled.current && wrapRef.current) {
    const b = boxes.find((x) => x.id === focusUnit);
    if (b) wrapRef.current.scrollLeft = b.x - 20;
    scrolled.current = true;
  }

  const toSvg = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * width, y: ((e.clientY - r.top) / r.height) * height };
  };

  const onNodeDown = (e: React.PointerEvent, id: ID) => {
    e.stopPropagation();
    if (linkMode && selected && selected !== id) {
      mutate((s) => {
        if (createsCycle(s.curriculum, selected, id)) throw new Error('That link would create a circular dependency.');
        const t = s.curriculum.nodes[selected];
        if (!t.prerequisiteIds.includes(id)) t.prerequisiteIds.push(id);
      });
      setLinkMode(false);
      notify(`"${nodes[id].title}" is now a prerequisite of "${nodes[selected].title}".`);
      return;
    }
    const n = pos.get(id)!;
    if (n.ghost) {
      setQuery('node', id);
      return;
    }
    const p = toSvg(e);
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setDrag({ id, dx: p.x - n.x, dy: p.y - n.y, x: n.x, y: n.y });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const p = toSvg(e);
    setDrag({ ...drag, x: Math.max(0, p.x - drag.dx), y: Math.max(0, p.y - drag.dy) });
  };
  const onUp = () => {
    if (!drag) return;
    const n = pos.get(drag.id)!;
    const moved = Math.abs(n.x - drag.x) + Math.abs(n.y - drag.y) > 4;
    if (moved) mutate((s) => void (s.curriculum.nodes[drag.id].position = { x: Math.round(drag.x), y: Math.round(drag.y) }));
    else setQuery('node', drag.id);
    setDrag(null);
  };

  const resetLayout = () =>
    mutate((s) => {
      for (const n of gnodes) if (!n.ghost && s.curriculum.nodes[n.id]) delete s.curriculum.nodes[n.id].position;
    }, 'Layout reset');

  const sel = selected ? nodes[selected] : undefined;

  return (
    <div className="grid sidebar-right">
      <div className="stack" style={{ minWidth: 0 }}>
        <div className="row between">
          <MasteryLegend />
          <div className="row">
            {linkMode ? (
              <span className="notice small" style={{ padding: '0.25rem 0.6rem' }}>
                Click the node that should be a prerequisite of “{sel?.title}”.{' '}
                <button className="btn small ghost" onClick={() => setLinkMode(false)}>
                  Cancel
                </button>
              </span>
            ) : null}
            <button className="btn small" onClick={resetLayout}>
              Reset layout
            </button>
          </div>
        </div>
        <div className="graph-wrap" ref={wrapRef}>
          <svg ref={svgRef} width={width} height={height} viewBox={`0 0 ${width} ${height}`} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp} onClick={() => !drag && setQuery('node', null)} style={{ touchAction: 'none' }}>
            {boxes.map((b) => (
              <g key={b.id}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={b.advanced ? 'rgba(150,86,90,0.05)' : 'rgba(216,197,167,0.18)'} stroke="#292723" strokeOpacity="0.35" strokeDasharray={b.optional ? '6 4' : undefined} />
                <text x={b.x + 8} y={b.y + 20} fontFamily="'Cormorant Garamond', serif" fontSize="16" fontWeight="600" fill="#74313D">
                  {truncate(b.label, 30)}
                </text>
                {b.optional && (
                  <text x={b.x + 8} y={b.y + 36} fontSize="10" fill="#6b645b">
                    optional · prerequisite review
                  </text>
                )}
              </g>
            ))}
            {edges.map((e, i) => {
              const a = live(e.from);
              const b = live(e.to);
              const highlight = selected && (e.from === selected || e.to === selected);
              let d: string;
              if (Math.abs(a.x - b.x) < 10 && b.y > a.y) d = `M${a.x + NW / 2} ${a.y + NH} L${b.x + NW / 2} ${b.y - 2}`;
              else {
                const x1 = a.x + NW;
                const y1 = a.y + NH / 2;
                const x2 = b.x - 2;
                const y2 = b.y + NH / 2;
                const back = x2 < x1;
                const c = back ? 60 : Math.max(30, (x2 - x1) / 2);
                d = back ? `M${a.x + NW / 2} ${a.y + NH} C${a.x + NW / 2} ${a.y + NH + c} ${b.x + NW / 2} ${b.y - c} ${b.x + NW / 2} ${b.y - 2}` : `M${x1} ${y1} C${x1 + c} ${y1} ${x2 - c} ${y2} ${x2} ${y2}`;
              }
              return <path key={i} d={d} fill="none" stroke={highlight ? '#74313D' : '#292723'} strokeOpacity={highlight ? 1 : 0.45} strokeWidth={highlight ? 2 : 1.1} markerEnd={highlight ? 'url(#arrow-burgundy)' : 'url(#arrow)'} />;
            })}
            {gnodes.map((g) => {
              const n = nodes[g.id];
              const p = live(g.id);
              const r = reports.get(g.id);
              const isTopic = isStudyNode(n);
              const st: MasteryState = isTopic ? r?.state ?? 'not-started' : 'not-started';
              const fill = g.ghost ? { bg: 'transparent', fg: '#6b645b' } : FILL[st];
              const isSel = selected === g.id;
              return (
                <g key={g.id} className="graph-node" transform={`translate(${p.x} ${p.y})`} onPointerDown={(e) => onNodeDown(e, g.id)} onClick={(e) => e.stopPropagation()}>
                  {isSel && <rect x={-4} y={-4} width={NW + 8} height={NH + 8} fill="none" stroke="#74313D" strokeWidth="1.5" strokeDasharray="3 2" />}
                  <rect width={NW} height={NH} fill={fill.bg} stroke="#292723" strokeWidth={isSel ? 2 : 1.2} strokeDasharray={g.ghost || n.optional ? '4 3' : undefined} />
                  {n.advanced && <rect width={6} height={NH} fill="url(#hatch-burgundy)" />}
                  {n.lessonId && <text x={NW - 14} y={15} style={{ fill: fill.fg }}>❦</text>}
                  <text x={10} y={17} className="gcode" style={{ fill: st === 'mastered' ? '#F2EBDD' : undefined }}>
                    {g.ghost ? `${state.curriculum.subjects[n.subjectId]?.shortName ?? ''} ` : ''}
                    {n.code ?? n.kind}
                  </text>
                  <text x={10} y={34} style={{ fill: fill.fg }}>
                    {truncate(n.title, 31)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="tiny muted" style={{ margin: 0 }}>
          ❦ marks topics with a complete lesson. Dashed borders: optional. Hatched edge: advanced extension. In the unit view, dashed nodes on the left are prerequisites from other subjects.
        </p>
      </div>

      <aside className="stack" style={{ alignSelf: 'start' }}>
        {sel ? (
          <NodePanel node={sel} onLink={() => setLinkMode(true)} confirmAsk={confirm.ask} />
        ) : (
          <section className="panel">
            <h3>How to use the graph</h3>
            <ul className="small" style={{ paddingLeft: '1.1rem' }}>
              <li>Select a node to see why it sits where it does, its prerequisites and your readiness.</li>
              <li>Drag nodes to rearrange the map; positions are saved.</li>
              <li>Use “Add prerequisite link” then click another node to create a dependency. Cycles are refused.</li>
              <li>Fill colour shows your mastery state.</li>
            </ul>
          </section>
        )}
      </aside>
      {confirm.node}
    </div>
  );

  function hasAncestor(n: CurriculumNode, id: ID): boolean {
    let cur: CurriculumNode | undefined = n;
    while (cur?.parentId) {
      if (cur.parentId === id) return true;
      cur = nodes[cur.parentId];
    }
    return false;
  }
}

function truncate(s: string, n: number) {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

function NodePanel({ node, onLink, confirmAsk }: { node: CurriculumNode; onLink: () => void; confirmAsk: ReturnType<typeof useConfirm>['ask'] }) {
  const { state, reports, mutate } = useStore();
  const r = reports.get(node.id);
  const { direct, pathway } = evaluatePrerequisites(state, reports, node.id);
  const dependents = Object.values(state.curriculum.nodes).filter((n) => n.prerequisiteIds.includes(node.id));
  const isTopic = isStudyNode(node);

  return (
    <section className="panel framed stack" style={{ gap: '0.7rem' }}>
      <div>
        <div className="eyebrow">
          {node.kind} {node.code}
        </div>
        <h3 style={{ margin: 0 }}>{node.title}</h3>
        <div className="row" style={{ marginTop: 6 }}>
          {isTopic && r && <MasteryChip state={r.state} overridden={r.overridden} />}
          {node.optional && <span className="chip tag">optional</span>}
          {node.advanced && <span className="chip tag">extension</span>}
          <span className="tiny muted">{minutes(node.estMinutes)}</span>
        </div>
      </div>
      {node.summary && <p className="small" style={{ margin: 0 }}>{node.summary}</p>}
      <div>
        <h4>Why here</h4>
        <p className="small" style={{ margin: 0 }}>
          {node.rationale || <span className="muted">No rationale recorded. Add one in My Academy.</span>}
        </p>
      </div>
      <div>
        <h4>Prerequisites</h4>
        {direct.length ? (
          <ul className="list small">
            {direct.map((d) => (
              <li key={d.node.id} className="row between">
                <span>
                  <span style={{ color: d.satisfied ? '#4e5440' : '#74313D' }}>{d.satisfied ? '✓' : '○'}</span> {nodeLabel(d.node)}
                </span>
                {node.prerequisiteIds.includes(d.node.id) && (
                  <button
                    className="btn ghost small"
                    onClick={() => confirmAsk('Remove dependency?', <p>“{node.title}” will no longer require “{d.node.title}”.</p>, 'Remove', () => mutate((s) => void (s.curriculum.nodes[node.id].prerequisiteIds = s.curriculum.nodes[node.id].prerequisiteIds.filter((x) => x !== d.node.id)), 'Dependency removed'))}
                  >
                    Unlink
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="small muted">None.</p>
        )}
        {pathway.length > 0 && (
          <p className="tiny muted" style={{ marginTop: 4 }}>
            {pathway.length} prerequisite topic{pathway.length === 1 ? '' : 's'} not yet demonstrated. See the preparation pathway in the Study Room.
          </p>
        )}
      </div>
      <div>
        <h4>Leads to</h4>
        {dependents.length ? (
          <ul className="list small">
            {dependents.slice(0, 8).map((d) => (
              <li key={d.id}>{nodeLabel(d)}</li>
            ))}
          </ul>
        ) : (
          <p className="small muted">Nothing depends on this yet.</p>
        )}
      </div>
      <div className="row">
        <a className="btn primary small" href={href('study', node.id)}>
          Study
        </a>
        <a className="btn small" href={href('academy', node.subjectId) + `?node=${node.id}`}>
          Edit
        </a>
        <button className="btn small" onClick={onLink}>
          Add prerequisite link
        </button>
        {node.kind === 'unit' && (
          <button
            className="btn small"
            onClick={() => {
              let id = '';
              mutate((s) => {
                id = addNode(s.curriculum, node.subjectId, node.id, 'My topic', 'topic');
                const t = s.curriculum.nodes[id];
                t.rationale = 'Personal topic added from the learning-path graph.';
              });
              if (id) navigate(href('academy', node.subjectId) + `?node=${id}`);
            }}
          >
            + Personal topic
          </button>
        )}
        <button className="btn small" disabled title="No AI content service is connected.">
          Regenerate (AI)
        </button>
      </div>
      <label className="row small">
        Depth
        <select
          value={node.advanced ? 'advanced' : node.optional ? 'optional' : 'core'}
          onChange={(e) =>
            mutate((s) => {
              const n = s.curriculum.nodes[node.id];
              n.optional = e.target.value !== 'core';
              n.advanced = e.target.value === 'advanced';
            })
          }
          style={{ width: 'auto' }}
        >
          <option value="core">Core (required)</option>
          <option value="optional">Optional</option>
          <option value="advanced">Advanced extension</option>
        </select>
      </label>
    </section>
  );
}

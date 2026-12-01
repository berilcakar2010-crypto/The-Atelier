/**
 * Pure operations on the curriculum tree. They mutate the slice passed in,
 * which the store always gives as a fresh clone, so callers never see partial
 * edits. Nothing here touches progress, notes or content: editing a curriculum
 * can never destroy learning records.
 */
import {
  CHILD_KIND,
  type CurriculumDraft,
  type CurriculumNode,
  type CurriculumSlice,
  type DraftNode,
  type ID,
  type NodeKind,
  type Subject,
} from '../domain/types';
import { uid } from '../lib/id';

const now = () => new Date().toISOString();

export function childrenOf(slice: CurriculumSlice, parentId: ID | null, subjectId: ID): ID[] {
  if (parentId === null) return slice.subjects[subjectId]?.rootIds ?? [];
  return slice.nodes[parentId]?.childIds ?? [];
}

function siblingsRef(slice: CurriculumSlice, node: CurriculumNode): ID[] {
  return node.parentId === null
    ? slice.subjects[node.subjectId].rootIds
    : slice.nodes[node.parentId].childIds;
}

export function blankNode(subjectId: ID, parentId: ID | null, kind: NodeKind, title: string): CurriculumNode {
  const t = now();
  return {
    id: uid('n'),
    subjectId,
    parentId,
    kind,
    title,
    summary: '',
    childIds: [],
    prerequisiteIds: [],
    optional: false,
    advanced: false,
    objectives: [],
    terminology: [],
    estMinutes: 60,
    references: [],
    notes: '',
    rationale: '',
    simulationIds: [],
    questionIds: [],
    provenance: 'user',
    createdAt: t,
    updatedAt: t,
  };
}

export function addNode(
  slice: CurriculumSlice,
  subjectId: ID,
  parentId: ID | null,
  title: string,
  kind?: NodeKind,
  index?: number,
): ID {
  const parent = parentId ? slice.nodes[parentId] : null;
  const k: NodeKind = kind ?? (parent ? CHILD_KIND[parent.kind] ?? 'subtopic' : 'course');
  const node = blankNode(subjectId, parentId, k, title);
  slice.nodes[node.id] = node;
  const list = childrenOf(slice, parentId, subjectId);
  if (index === undefined || index > list.length) list.push(node.id);
  else list.splice(index, 0, node.id);
  return node.id;
}

export function descendants(slice: CurriculumSlice, id: ID): ID[] {
  const out: ID[] = [];
  const walk = (n: ID) => {
    const node = slice.nodes[n];
    if (!node) return;
    for (const c of node.childIds) {
      out.push(c);
      walk(c);
    }
  };
  walk(id);
  return out;
}

export function deleteNode(slice: CurriculumSlice, id: ID) {
  const node = slice.nodes[id];
  if (!node) return;
  const doomed = new Set([id, ...descendants(slice, id)]);
  const sib = siblingsRef(slice, node);
  const i = sib.indexOf(id);
  if (i >= 0) sib.splice(i, 1);
  for (const d of doomed) delete slice.nodes[d];
  for (const n of Object.values(slice.nodes)) {
    if (n.prerequisiteIds.some((p) => doomed.has(p))) {
      n.prerequisiteIds = n.prerequisiteIds.filter((p) => !doomed.has(p));
    }
  }
}

export function moveWithinSiblings(slice: CurriculumSlice, id: ID, delta: -1 | 1) {
  const node = slice.nodes[id];
  if (!node) return;
  const sib = siblingsRef(slice, node);
  const i = sib.indexOf(id);
  const j = i + delta;
  if (i < 0 || j < 0 || j >= sib.length) return;
  [sib[i], sib[j]] = [sib[j], sib[i]];
}

/** Move a node under a new parent (or to the subject root when null). */
export function reparent(slice: CurriculumSlice, id: ID, newParentId: ID | null, index?: number) {
  const node = slice.nodes[id];
  if (!node) return;
  if (newParentId && (newParentId === id || descendants(slice, id).includes(newParentId))) {
    throw new Error('A section cannot be moved inside itself.');
  }
  const sib = siblingsRef(slice, node);
  const i = sib.indexOf(id);
  if (i >= 0) sib.splice(i, 1);
  node.parentId = newParentId;
  if (newParentId) node.subjectId = slice.nodes[newParentId].subjectId;
  const target = childrenOf(slice, newParentId, node.subjectId);
  if (index === undefined || index > target.length) target.push(id);
  else target.splice(index, 0, id);
  node.updatedAt = now();
  // Keep descendants' subject in sync.
  for (const d of descendants(slice, id)) slice.nodes[d].subjectId = node.subjectId;
}

/** Deep copy a node and its subtree; the copy is placed right after the original. */
export function duplicateNode(slice: CurriculumSlice, id: ID): ID | null {
  const node = slice.nodes[id];
  if (!node) return null;
  const map = new Map<ID, ID>();
  const all = [id, ...descendants(slice, id)];
  for (const old of all) map.set(old, uid('n'));
  for (const old of all) {
    const src = slice.nodes[old];
    const copy: CurriculumNode = {
      ...structuredClone(src),
      id: map.get(old)!,
      parentId: old === id ? src.parentId : map.get(src.parentId!)!,
      childIds: src.childIds.map((c) => map.get(c)!),
      // Internal prerequisite links are remapped to the copies; external ones kept.
      prerequisiteIds: src.prerequisiteIds.map((p) => map.get(p) ?? p),
      title: old === id ? `${src.title} (copy)` : src.title,
      provenance: 'user',
      position: undefined,
      createdAt: now(),
      updatedAt: now(),
    };
    slice.nodes[copy.id] = copy;
  }
  const sib = siblingsRef(slice, node);
  sib.splice(sib.indexOf(id) + 1, 0, map.get(id)!);
  return map.get(id)!;
}

/** Would adding `prereq` as a prerequisite of `id` create a cycle? */
export function createsCycle(slice: CurriculumSlice, id: ID, prereq: ID): boolean {
  if (id === prereq) return true;
  const seen = new Set<ID>();
  const stack = [prereq];
  while (stack.length) {
    const cur = stack.pop()!;
    if (cur === id) return true;
    if (seen.has(cur)) continue;
    seen.add(cur);
    stack.push(...(slice.nodes[cur]?.prerequisiteIds ?? []));
  }
  return false;
}

export function blankSubject(partial: Partial<Subject> & Pick<Subject, 'name'>): Subject {
  const t = now();
  return {
    id: uid('s'),
    shortName: partial.name.slice(0, 18),
    description: '',
    level: 'High school',
    category: 'Other',
    objectives: [],
    scope: '',
    priorKnowledge: '',
    targetProficiency: '',
    weeklyHours: 3,
    references: [],
    rootIds: [],
    emblem: 'book',
    provenance: 'user',
    createdAt: t,
    updatedAt: t,
    ...partial,
  };
}

export function deleteSubject(slice: CurriculumSlice, subjectId: ID) {
  const subject = slice.subjects[subjectId];
  if (!subject) return;
  for (const r of [...subject.rootIds]) deleteNode(slice, r);
  for (const n of Object.values(slice.nodes)) if (n.subjectId === subjectId) delete slice.nodes[n.id];
  delete slice.subjects[subjectId];
  slice.subjectOrder = slice.subjectOrder.filter((s) => s !== subjectId);
  slice.drafts = slice.drafts.filter((d) => d.subjectId !== subjectId);
}

/* ------------------------------------------------------------------ */
/* Outline → draft (deterministic generator, no AI)                    */
/* ------------------------------------------------------------------ */

/**
 * Parses an indented outline (two spaces or a tab per level, optional "-"
 * bullets) into draft nodes. Depth 0 becomes the first kind below the parent.
 */
export function parseOutline(text: string, firstKind: NodeKind): DraftNode[] {
  const kinds: NodeKind[] = ['course', 'unit', 'chapter', 'topic', 'subtopic'];
  const start = kinds.indexOf(firstKind);
  const roots: DraftNode[] = [];
  const stack: { depth: number; node: DraftNode }[] = [];
  for (const raw of text.split('\n')) {
    if (!raw.trim()) continue;
    const expanded = raw.replace(/\t/g, '  ');
    const indent = expanded.length - expanded.trimStart().length;
    const depth = Math.floor(indent / 2);
    const title = expanded.trim().replace(/^[-*•]\s*/, '').replace(/^\d+[.)]\s*/, '');
    if (!title) continue;
    while (stack.length && stack[stack.length - 1].depth >= depth) stack.pop();
    const level = Math.min(kinds.length - 1, start + stack.length);
    const node: DraftNode = { title, kind: kinds[level], children: [] };
    if (stack.length) stack[stack.length - 1].node.children.push(node);
    else roots.push(node);
    stack.push({ depth, node });
  }
  return roots;
}

export function countDraft(nodes: DraftNode[]): number {
  return nodes.reduce((s, n) => s + 1 + countDraft(n.children), 0);
}

/**
 * Accept a reviewed draft into the curriculum. Siblings are chained as
 * prerequisites (each item after the first depends on the one before) as a
 * starting point that the learner can edit in the path editor.
 */
export function acceptDraft(slice: CurriculumSlice, draft: CurriculumDraft): ID[] {
  const created: ID[] = [];
  const place = (list: DraftNode[], parentId: ID | null) => {
    let prev: ID | null = null;
    for (const d of list) {
      const id = addNode(slice, draft.subjectId, parentId, d.title, d.kind);
      const node = slice.nodes[id];
      node.rationale = prev
        ? 'Imported from your outline; placed after the preceding item, which is assumed to be prerequisite. Edit if the dependency is different.'
        : 'Imported from your outline as the first item at this level.';
      if (prev) node.prerequisiteIds.push(prev);
      created.push(id);
      place(d.children, id);
      prev = id;
    }
  };
  place(draft.roots, draft.parentId);
  slice.drafts = slice.drafts.filter((d) => d.id !== draft.id);
  return created;
}

/* ------------------------------------------------------------------ */
/* Traversal helpers                                                   */
/* ------------------------------------------------------------------ */

/** All nodes of a subject in curriculum (depth-first) order. */
export function subjectNodesInOrder(slice: CurriculumSlice, subjectId: ID): CurriculumNode[] {
  const out: CurriculumNode[] = [];
  const walk = (id: ID) => {
    const n = slice.nodes[id];
    if (!n) return;
    out.push(n);
    n.childIds.forEach(walk);
  };
  slice.subjects[subjectId]?.rootIds.forEach(walk);
  return out;
}

/** Leaf-level study units: topics and subtopics (or any leaf node). */
export function isStudyNode(n: CurriculumNode) {
  return n.kind === 'topic' || n.kind === 'subtopic' || n.childIds.length === 0;
}

export function ancestors(slice: CurriculumSlice, id: ID): CurriculumNode[] {
  const out: CurriculumNode[] = [];
  let cur = slice.nodes[id];
  while (cur && cur.parentId) {
    cur = slice.nodes[cur.parentId];
    if (cur) out.unshift(cur);
  }
  return out;
}

export function unitOf(slice: CurriculumSlice, id: ID): CurriculumNode | undefined {
  return [...ancestors(slice, id), slice.nodes[id]].find((n) => n?.kind === 'unit');
}

export function nodeLabel(n: CurriculumNode) {
  return n.code ? `${n.code} ${n.title}` : n.title;
}

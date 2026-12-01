/**
 * Recommendation and prerequisite-evaluation engine. Everything is computed
 * from the curriculum graph and the mastery reports: no hidden heuristics,
 * no hard-coded subject knowledge.
 */
import type { AppState, CurriculumNode, ID } from '../domain/types';
import { ancestors, isStudyNode, subjectNodesInOrder } from './curriculum';
import { isSatisfied, type MasteryReport } from './mastery';

export interface PrereqItem {
  node: CurriculumNode;
  satisfied: boolean;
  report?: MasteryReport;
  depth: number;
  via?: ID;
}

/** Effective prerequisites: the node's own plus those of its ancestors (e.g. its unit). */
export function effectivePrereqIds(state: AppState, id: ID): ID[] {
  const n = state.curriculum.nodes[id];
  if (!n) return [];
  const anc = ancestors(state.curriculum, id);
  const ids = new Set<ID>(n.prerequisiteIds);
  for (const a of anc) a.prerequisiteIds.forEach((p) => ids.add(p));
  return [...ids].filter((p) => state.curriculum.nodes[p]);
}

/**
 * Evaluate the knowledge needed before starting `id`. Returns direct
 * prerequisites and, for unsatisfied ones, a short preparation pathway made
 * of THEIR unsatisfied prerequisites (depth-limited so the pathway stays short).
 * Unit-level prerequisites are expanded to their unsatisfied study topics.
 */
export function evaluatePrerequisites(
  state: AppState,
  reports: Map<ID, MasteryReport>,
  id: ID,
  maxDepth = 2,
): { direct: PrereqItem[]; pathway: PrereqItem[] } {
  const prog = state.progressData.progress;
  const nodes = state.curriculum.nodes;

  const expand = (pid: ID): ID[] => {
    const p = nodes[pid];
    if (!p) return [];
    if (isStudyNode(p)) return [pid];
    // A unit/course prerequisite is satisfied topic by topic.
    const out: ID[] = [];
    const walk = (x: ID) => {
      const nx = nodes[x];
      if (!nx) return;
      if (isStudyNode(nx)) out.push(x);
      else nx.childIds.forEach(walk);
    };
    walk(pid);
    return out;
  };

  const satisfiedNode = (pid: ID): boolean => {
    const p = nodes[pid];
    if (!p) return true;
    if (prog[pid]?.prerequisiteWaived || prog[pid]?.markedComplete) return true;
    if (isStudyNode(p)) return isSatisfied(reports.get(pid), prog[pid]);
    return expand(pid).every((t) => isSatisfied(reports.get(t), prog[t]));
  };

  const direct: PrereqItem[] = effectivePrereqIds(state, id).map((pid) => ({
    node: nodes[pid],
    satisfied: satisfiedNode(pid),
    report: reports.get(pid),
    depth: 1,
  }));

  const pathway: PrereqItem[] = [];
  const seen = new Set<ID>([id]);
  const visit = (pid: ID, depth: number, via?: ID) => {
    for (const t of expand(pid)) {
      if (seen.has(t)) continue;
      seen.add(t);
      if (satisfiedNode(t)) continue;
      if (depth < maxDepth) {
        for (const pp of nodes[t].prerequisiteIds) visit(pp, depth + 1, t);
      }
      pathway.push({ node: nodes[t], satisfied: false, report: reports.get(t), depth, via });
    }
  };
  for (const d of direct) if (!d.satisfied) visit(d.node.id, 1);
  return { direct, pathway: pathway.slice(0, 12) };
}

export interface Recommendation {
  kind: 'next' | 'unfinished' | 'weak-prereq' | 'practice' | 'review' | 'cumulative';
  nodeId: ID;
  title: string;
  reason: string;
}

export function recommend(state: AppState, reports: Map<ID, MasteryReport>, limit = 8): Recommendation[] {
  const out: Recommendation[] = [];
  const prog = state.progressData.progress;
  const seen = new Set<string>();
  const push = (r: Recommendation) => {
    const key = `${r.kind}:${r.nodeId}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(r);
  };

  for (const sid of state.curriculum.subjectOrder) {
    const subj = state.curriculum.subjects[sid];
    const ordered = subjectNodesInOrder(state.curriculum, sid).filter(isStudyNode);

    // Reviews due
    for (const n of ordered) {
      const r = reports.get(n.id);
      if (r?.state === 'under-review' && !r.overridden) {
        push({ kind: 'review', nodeId: n.id, title: n.title, reason: `${subj.shortName}: ${r.summary}` });
      }
    }
    // Unfinished lessons
    for (const n of ordered) {
      const r = reports.get(n.id);
      if (r && (r.state === 'exploring' || r.state === 'learning')) {
        push({
          kind: 'unfinished',
          nodeId: n.id,
          title: n.title,
          reason: `${subj.shortName}: started ${r.state === 'exploring' ? 'exploring' : 'the lesson'} but no practice yet.`,
        });
      }
    }
    // Practice where accuracy is low
    for (const n of ordered) {
      const r = reports.get(n.id);
      if (r?.state === 'practicing' && r.accuracy !== null && r.accuracy < state.settings.mastery.accuracy) {
        push({
          kind: 'practice',
          nodeId: n.id,
          title: n.title,
          reason: `${subj.shortName}: accuracy ${Math.round(r.accuracy * 100)}% is below the mastery threshold.`,
        });
      }
    }
    // Weak prerequisites of topics in progress
    for (const n of ordered) {
      const r = reports.get(n.id);
      if (!r || r.state === 'not-started' || r.state === 'mastered') continue;
      for (const pid of n.prerequisiteIds) {
        const p = state.curriculum.nodes[pid];
        if (!p || !isStudyNode(p)) continue;
        const pr = reports.get(pid);
        if (!isSatisfied(pr, prog[pid]) && p.questionIds.length > 0) {
          push({
            kind: 'weak-prereq',
            nodeId: pid,
            title: p.title,
            reason: `Needed for "${n.title}", not yet demonstrated.`,
          });
        }
      }
    }
    // Next logical topic: first not-started topic in order with content to study.
    const next = ordered.find((n) => {
      const r = reports.get(n.id);
      return r?.state === 'not-started' && !prog[n.id]?.prerequisiteWaived && !prog[n.id]?.markedComplete && !n.optional;
    });
    if (next) {
      push({
        kind: 'next',
        nodeId: next.id,
        title: next.title,
        reason: `${subj.shortName}: next topic in sequence${next.lessonId ? ' (full lesson available)' : ''}.`,
      });
    }
    // Next topic that already has a complete lesson (so there is always something rich to do)
    const rich = ordered.find((n) => n.lessonId && reports.get(n.id)?.state === 'not-started');
    if (rich && rich !== next) {
      push({ kind: 'next', nodeId: rich.id, title: rich.title, reason: `${subj.shortName}: full lesson, laboratory and assessment ready.` });
    }
    // Cumulative assessment for units with ≥2 practised topics
    for (const unitId of subj.rootIds.flatMap((c) => state.curriculum.nodes[c]?.childIds ?? [])) {
      const unit = state.curriculum.nodes[unitId];
      if (!unit) continue;
      const practised = ordered.filter(
        (n) => ancestors(state.curriculum, n.id).some((a) => a.id === unitId) && ['practicing', 'under-review', 'mastered'].includes(reports.get(n.id)?.state ?? ''),
      );
      if (practised.length >= 2) {
        push({ kind: 'cumulative', nodeId: unitId, title: unit.title, reason: `${practised.length} topics practised: test the connections between them.` });
      }
    }
  }

  const rank: Record<Recommendation['kind'], number> = { review: 0, 'weak-prereq': 1, practice: 2, unfinished: 3, cumulative: 4, next: 5 };
  return out.sort((a, b) => rank[a.kind] - rank[b.kind]).slice(0, limit);
}

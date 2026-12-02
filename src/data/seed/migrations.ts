/**
 * Structural migrations of saved data. Each one is idempotent, never deletes a
 * topic, lesson, question, attempt or note, and only rewrites a field the
 * learner left exactly as the old built-in version had it.
 */
import type { AppState, ID } from '../../domain/types';
import { buildCourse } from '../build';
import {
  LEGACY_STATS,
  RETIRED_RATIONALE,
  STATS_DROPPED,
  STATS_LEGACY_COURSE_SUMMARY,
  STATS_LEGACY_SCOPE,
  STATS_LEGACY_TITLES,
  STATS_PLAN,
  STATS_RETIRED_TOPICS,
} from './apStatistics';

/**
 * AP Statistics: nine legacy units → five units of the 2026–27 framework.
 *
 * Every legacy topic keeps its id (so lessons, questions, attempts and
 * mastery stay attached) and moves under its new unit. Legacy units that had
 * topics directly become chapters of the new units; the two legacy units that
 * only held chapters (Units 4 and 5) are removed once empty, and anything the
 * learner had added inside them moves with their content.
 */
export function migrateStatsFiveUnits(state: AppState, seed: AppState): boolean {
  const nodes = state.curriculum.nodes;
  const course = nodes['stats-c'];
  if (!course || nodes['stats-n1']) return false;
  const legacyUnits = Object.keys(STATS_LEGACY_TITLES);
  if (!course.childIds.some((id) => legacyUnits.includes(id))) return false;

  const legacy = buildCourse(LEGACY_STATS).nodes;
  const seedNodes = seed.curriculum.nodes;
  const legacyStructural = new Set(Object.values(legacy).filter((n) => n.kind !== 'topic').map((n) => n.id));
  const prevChildren: Record<ID, ID[]> = {};
  for (const id of legacyStructural) if (nodes[id]) prevChildren[id] = [...nodes[id].childIds];
  const userUnits = course.childIds.filter((id) => !legacyUnits.includes(id));
  const placed = new Set<ID>();

  for (const u of STATS_PLAN) {
    nodes[u.id] = { ...structuredClone(seedNodes[u.id]), childIds: [] };
    for (const c of u.chapters) {
      const sc = seedNodes[c.id];
      let ch = nodes[c.id];
      if (!ch) {
        ch = nodes[c.id] = { ...structuredClone(sc), childIds: [] };
      } else {
        const old = legacy[c.id];
        ch.kind = 'chapter';
        if (old && ch.code === old.code) ch.code = sc.code;
        if (old && ch.title === old.title) ch.title = sc.title;
        if (old && ch.summary === old.summary) ch.summary = sc.summary;
      }
      ch.parentId = u.id;
      nodes[u.id].childIds.push(c.id);
      const kids: ID[] = [];
      for (const tid of sc.childIds) {
        const t = nodes[tid];
        // Only move a topic that is still where the old built-in course put it.
        if (!t || (t.parentId && !legacyStructural.has(t.parentId))) continue;
        const was = legacy[tid];
        const st = seedNodes[tid];
        t.parentId = c.id;
        if (was && t.code === was.code) t.code = st.code;
        if (STATS_RETIRED_TOPICS.has(tid)) {
          t.optional = true;
          if (was && t.rationale === was.rationale) t.rationale = RETIRED_RATIONALE;
        }
        kids.push(tid);
        placed.add(tid);
      }
      // Anything the learner added inside this unit/chapter stays with it.
      for (const id of prevChildren[c.id] ?? []) {
        if (placed.has(id) || !nodes[id] || legacy[id]) continue;
        nodes[id].parentId = c.id;
        kids.push(id);
        placed.add(id);
      }
      ch.childIds = kids;
    }
  }

  // Learner-added nodes inside the two dropped units follow their content.
  for (const [old, unitId] of Object.entries(STATS_DROPPED)) {
    const target = nodes[nodes[unitId].childIds[0]];
    for (const id of prevChildren[old] ?? []) {
      if (placed.has(id) || !nodes[id] || legacy[id]) continue;
      nodes[id].parentId = target.id;
      target.childIds.push(id);
      placed.add(id);
    }
    delete nodes[old];
  }

  // Prerequisites that pointed at a dropped unit now point at the unit that replaced it.
  for (const n of Object.values(nodes)) {
    if (!n.prerequisiteIds.some((p) => p in STATS_DROPPED || (legacyUnits.includes(p) && n.subjectId === 'stats' && n.kind === 'chapter'))) continue;
    const mapped = n.prerequisiteIds.map((p) => STATS_DROPPED[p] ?? p);
    n.prerequisiteIds = [...new Set(mapped)].filter((p) => p !== n.id && nodes[p] && !(n.kind === 'chapter' && legacyUnits.includes(p)));
  }

  course.childIds = [...STATS_PLAN.map((u) => u.id), ...userUnits];
  const seedCourse = seedNodes['stats-c'];
  if (course.summary === STATS_LEGACY_COURSE_SUMMARY) course.summary = seedCourse.summary;
  const subj = state.curriculum.subjects['stats'];
  if (subj && subj.scope === STATS_LEGACY_SCOPE) subj.scope = seed.curriculum.subjects['stats'].scope;
  return true;
}

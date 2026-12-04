import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { OR_NOTES } from '../data/seed/notes/orAll';
import { orTopicRefs } from '../data/seed/notes/orRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { carpentrySlack, dualAlong, flowWithAT, knapBound, minBasic, routeTie, tieGap, weightedScore, zOfB1 } from '../bench/specs/or1';
import { batchVar, kktLambda, minEig, mm1L, quadRate } from '../bench/specs/or2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'or' && n.childIds.length === 0);

describe('the Optimization & Operations Research subject', () => {
  it('has 14 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(OR_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['optimization'];
    expect(course.subjectId).toBe('or');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a named chapter or sections of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = orTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of OR_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('or-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(carpentrySlack(10)).toBe(0);
    expect(weightedScore(0.7)).toBeCloseTo(58, 12);
    expect(tieGap(6)).toBe(0);
    expect(minBasic(6)).toBe(0);
    expect(dualAlong(1)).toBe(28);
    expect(zOfB1(8.5)).toBe(29);
    expect(knapBound(9.6)).toBeCloseTo(18, 12);
    expect(knapBound(10)).toBeCloseTo(18 + 2 / 3, 12);
    expect(routeTie(5)).toBe(0);
    expect(flowWithAT(6)).toBe(16);
    expect(flowWithAT(7)).toBe(17);
    expect(minEig(2)).toBe(0);
    expect(kktLambda(2.5)).toBe(0.5);
    expect(quadRate(0.2)).toBeCloseTo(0.6, 12);
    expect(batchVar(14)).toBe(1);
    expect(mm1L(8)).toBeCloseTo(4, 12);
  });
});

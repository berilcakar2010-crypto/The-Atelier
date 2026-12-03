import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { AGT_NOTES } from '../data/seed/notes/agtAll';
import { agtTopicRefs } from '../data/seed/notes/agtRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { bipartiteMatchings, completeMatchings, cubeGeodesics, cutCount, cycleColourings3, dominoTilings, minEdges10, mycielskiOrder, roundRobinMatches } from '../bench/specs/agt1';
import { connectProb, giant, k2nTrees, mantel, planeEdges, ramanujan, ramseyBound, starLambda, triangles } from '../bench/specs/agt2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'agt' && n.childIds.length === 0);

describe('the Advanced Graph Theory subject', () => {
  it('has 18 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(18);
    expect(AGT_NOTES.length).toBe(18);
    const course = COURSE_BY_ID['advanced-graph-theory'];
    expect(course.subjectId).toBe('agt');
    expect(course.outline).toHaveLength(6);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(18);
  });

  it('cites a chapter for every topic, over https', () => {
    for (const t of topics) {
      const refs = agtTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/chapter “.+” \(\d+\)/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of AGT_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('agt-')).map((b) => b.id));
    expect(ids.size).toBe(18);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(completeMatchings(10)).toBe(945);
    expect(bipartiteMatchings(6)).toBe(720);
    expect([1, 2, 3, 10].map(dominoTilings)).toEqual([1, 2, 3, 89]);
    expect(minEdges10(7)).toBe(35);
    expect(cubeGeodesics(6)).toBe(720);
    expect(cutCount(8)).toBe(256);
    expect([2, 3, 4, 6].map(mycielskiOrder)).toEqual([2, 5, 11, 47]);
    expect(roundRobinMatches(12)).toBe(66);
    expect([5, 6].map(cycleColourings3)).toEqual([30, 66]);
    expect(mantel(16)).toBe(64);
    expect(ramseyBound(6)).toBe(252);
    expect(planeEdges(5)).toBe(186);
    expect(starLambda(16)).toBe(8);
    expect(k2nTrees(7)).toBe(448);
    expect(ramanujan(10)).toBeCloseTo(6, 12);
    expect(triangles(16)).toBe(70);
    expect(connectProb(-Math.log(-Math.log(0.9)))).toBeCloseTo(0.9, 12);
    expect(giant(2)).toBeCloseTo(0.7968, 4);
  });
});

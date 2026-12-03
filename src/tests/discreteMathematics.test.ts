import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { DM_NOTES } from '../data/seed/notes/dmAll';
import { dmTopicRefs } from '../data/seed/notes/dmRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { derangeShare, handshakes, hanoi, monthGuarantee, multisetCoeff, oddSum, truthRows } from '../bench/specs/dm1';
import { birthday, cayley, coupon, cubeEdges, k4Walks, mergeCost, monoTriangles, planarMax, savings, twoRoots } from '../bench/specs/dm2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'dm' && n.childIds.length === 0);

describe('the Discrete Mathematics subject', () => {
  it('has 17 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(17);
    expect(DM_NOTES.length).toBe(17);
    const course = COURSE_BY_ID['discrete-mathematics'];
    expect(course.subjectId).toBe('dm');
    expect(course.outline).toHaveLength(5);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(17);
  });

  it('cites a chapter for every topic, over https', () => {
    for (const t of topics) {
      const refs = dmTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/chapter “.+” \(\d+\)/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of DM_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('dm-')).map((b) => b.id));
    expect(ids.size).toBe(17);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(truthRows(6)).toBe(64);
    expect(oddSum(12)).toBe(144);
    expect(hanoi(8)).toBe(255);
    expect(handshakes(10)).toBe(45);
    expect(monthGuarantee(4)).toBe(37);
    expect(derangeShare(5)).toBeCloseTo(44 / 120, 12);
    expect(multisetCoeff(10)).toBe(66);
    expect(savings(100 * (2 ** 0.1 - 1))).toBeCloseTo(2000, 9);
    expect(twoRoots(9)).toBe(513);
    expect([0, 1, 2, 3, 10].map(twoRoots)).toEqual([0, 3, 3, 9, 1023]);
    expect(mergeCost(10)).toBe(10240);
    expect(cubeEdges(5)).toBe(80);
    expect(k4Walks(4)).toBe(20);
    expect(cayley(6)).toBe(1296);
    expect(planarMax(12)).toBe(30);
    expect(birthday(23)).toBeCloseTo(0.507297, 5);
    expect(coupon(10)).toBeCloseTo(29.2897, 4);
    expect(monoTriangles(10)).toBe(30);
  });
});

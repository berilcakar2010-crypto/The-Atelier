import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { AA_NOTES } from '../data/seed/notes/aaAll';
import { aaTopicRefs } from '../data/seed/notes/aaRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { addOrder, cycleClass5, divisorCount, phi, powMod, splitOrder7 } from '../bench/specs/aa1';
import { charProduct, necklaces, PART, primitiveCount, quintic, subfieldCount } from '../bench/specs/aa2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'aa' && n.childIds.length === 0);

describe('the Abstract Algebra subject', () => {
  it('has 20 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(20);
    expect(AA_NOTES.length).toBe(20);
    const course = COURSE_BY_ID['abstract-algebra'];
    expect(course.subjectId).toBe('aa');
    expect(course.outline).toHaveLength(5);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(20);
  });

  it('cites a chapter of Judson for every topic, over https', () => {
    for (const t of topics) {
      const refs = aaTopicRefs(t.id);
      expect(refs[0].title, t.id).toMatch(/ch\. \d+/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of AA_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('aa-')).map((b) => b.id));
    expect(ids.size).toBe(20);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(addOrder(12, 3)).toBe(4);
    expect(divisorCount(36)).toBe(9);
    expect([7, 9, 14, 18].map(phi)).toEqual([6, 6, 6, 6]);
    expect(splitOrder7(3)).toBe(12);
    expect(powMod(3, 6, 7)).toBe(1);
    expect([2, 3, 4, 5].map(cycleClass5)).toEqual([10, 20, 30, 24]);
    expect([4, 6].map(necklaces)).toEqual([6, 14]);
    expect(PART[5]).toBe(7);
    expect(charProduct(4)).toBe(12);
    expect(primitiveCount(3)).toBe(6);
    expect(subfieldCount(6)).toBe(4);
    expect(Math.abs(quintic(0.51))).toBeLessThan(0.025);
  });
});

import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { RA_NOTES } from '../data/seed/notes/raAll';
import { raTopicRefs } from '../data/seed/notes/raRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { amgm, babylon, bisectWidth, fractionsBetween, harmonicGap, quintic, recipGap, squareGap, tailBound } from '../bench/specs/ra1';
import { eError, nxSum, sinc, stepIntegral } from '../bench/specs/ra2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'ra' && n.childIds.length === 0);

describe('the Real Analysis subject', () => {
  it('has 22 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(22);
    expect(RA_NOTES.length).toBe(22);
    const course = COURSE_BY_ID['real-analysis'];
    expect(course.subjectId).toBe('ra');
    expect(course.outline).toHaveLength(6);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(22);
  });

  it('cites a numbered section for every topic, over https', () => {
    for (const t of topics) {
      const refs = raTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/§\d\.\d/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of RA_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('ra-')).map((b) => b.id));
    expect(ids.size).toBe(22);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(amgm(1)).toBe(2);
    expect(bisectWidth(10)).toBeCloseTo(1 / 1024, 15);
    expect(fractionsBetween(12)).toBe(1);
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(fractionsBetween).every((c) => c === 0)).toBe(true);
    expect(tailBound(98)).toBeCloseTo(0.05, 15);
    expect(babylon(2.25)).toBeCloseTo(1.5, 12);
    expect(harmonicGap(1000)).toBeCloseTo(Math.LN2, 3);
    expect(squareGap(Math.sqrt(9.07) - 3)).toBeCloseTo(0.07, 12);
    expect(quintic(0.75487767)).toBeCloseTo(0, 6);
    expect(recipGap(0.1 - 1 / 11)).toBeCloseTo(1, 12);
    expect(sinc(1e-6)).toBeCloseTo(1, 10);
    expect(eError(6)).toBeLessThan(0.001);
    expect(eError(5)).toBeGreaterThan(0.001);
    expect(stepIntegral(0.5)).toBe(2);
    expect(nxSum(0.5)).toBe(2);
  });
});

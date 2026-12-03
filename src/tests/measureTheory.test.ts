import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { MT_NOTES } from '../data/seed/notes/mtAll';
import { mtTopicRefs } from '../data/seed/notes/mtRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { atomsCount, basselPartial, cantorLeft, dyadicIntegral, egorovSup, headWithin, scaledLength, unionMeasure } from '../bench/specs/mt1';
import { absFubini, escapeIntegral, powerArea, powerNorm, simpleIntegral, singularNorm, truncIntegral } from '../bench/specs/mt2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'mt' && n.childIds.length === 0);

describe('the Measure Theory subject', () => {
  it('has 15 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(15);
    expect(MT_NOTES.length).toBe(15);
    const course = COURSE_BY_ID['measure-theory'];
    expect(course.subjectId).toBe('mt');
    expect(course.outline).toHaveLength(6);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(15);
  });

  it('cites a chapter for every topic, over https', () => {
    for (const t of topics) {
      const refs = mtTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/chapter “.+” \(\d\)/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of MT_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('mt-')).map((b) => b.id));
    expect(ids.size).toBe(15);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(atomsCount(6)).toBe(64);
    expect(headWithin(10)).toBeCloseTo(0.9990234375, 12);
    expect(unionMeasure(0.3)).toBeCloseTo(0.8, 12);
    expect(unionMeasure(0.9)).toBe(1);
    expect(scaledLength(2.5)).toBe(7.5);
    expect(basselPartial(22)).toBeCloseTo(1.6005, 4);
    expect(cantorLeft(6)).toBeCloseTo(64 / 729, 12);
    expect(dyadicIntegral(5)).toBeCloseTo(31 / 64, 12);
    expect(egorovSup(1 - 2 ** (-1 / 20))).toBeCloseTo(0.5, 12);
    expect(simpleIntegral(3.5)).toBe(10);
    expect(truncIntegral(20)).toBe(1.95);
    expect(escapeIntegral(7)).toBeCloseTo(1 - 8 * Math.exp(-7), 12);
    expect(powerArea(3)).toBe(0.25);
    expect(absFubini(2.86)).toBeCloseTo(5, 1);
    expect(powerNorm(5.05)).toBeCloseTo(0.7, 3);
    expect(singularNorm(2)).toBeCloseTo(5, 12);
  });
});

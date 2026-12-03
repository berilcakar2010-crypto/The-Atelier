import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { FA_NOTES } from '../data/seed/notes/faAll';
import { faTopicRefs } from '../data/seed/notes/faRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { energyShare, lineFitError, normRatio, onesNorm, powerCos, rampDistance } from '../bench/specs/fa1';
import { extensionNorm, gelfand, inverseNorm, lebesgueConstant, rayleigh, shearNorm, truncationError, volterraPair, weightNorm } from '../bench/specs/fa2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'fa' && n.childIds.length === 0);

describe('the Functional Analysis subject', () => {
  it('has 15 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(15);
    expect(FA_NOTES.length).toBe(15);
    const course = COURSE_BY_ID['functional-analysis'];
    expect(course.subjectId).toBe('fa');
    expect(course.outline).toHaveLength(5);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(15);
  });

  it('cites a chapter for every topic, over https', () => {
    for (const t of topics) {
      const refs = faTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/chapter “.+” \(\d+\)/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of FA_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('fa-')).map((b) => b.id));
    expect(ids.size).toBe(15);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(onesNorm(Math.log(2) / Math.log(1.2))).toBeCloseTo(1.2, 12);
    expect(rampDistance(50)).toBe(0.01);
    expect(normRatio(25)).toBe(5);
    expect(powerCos(1.5)).toBeCloseTo(0.8, 12);
    expect(lineFitError(0.75)).toBeCloseTo(1 / 80, 12);
    expect(energyShare(12)).toBeCloseTo(0.95139, 5);
    expect(shearNorm(1.5)).toBeCloseTo(2, 12);
    expect(weightNorm(4)).toBeCloseTo(1 / 3, 12);
    expect(volterraPair(2)).toBe(0.25);
    expect(extensionNorm(0.3)).toBeCloseTo(1, 12);
    expect(extensionNorm(1.5)).toBe(2);
    expect(lebesgueConstant(10)).toBeCloseTo(2.2234, 3);
    expect(inverseNorm(Math.sqrt(19 / 60))).toBeCloseTo(2, 10);
    expect(gelfand(20)).toBeCloseTo(0.6013, 3);
    expect(truncationError(9)).toBe(0.1);
    expect(rayleigh(45)).toBeCloseTo(3, 12);
  });
});

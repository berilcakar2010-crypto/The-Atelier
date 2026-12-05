import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { STRB_NOTES } from '../data/seed/notes/strbAll';
import { strbTopicRefs } from '../data/seed/notes/strbRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { braggAngle, confDecades, noeRatio, protonMhz, rmsDisplacement, unfoldedK } from '../bench/specs/strb1';
import { averagedSnr, firstZero, modelRmsd, restMean } from '../bench/specs/strb2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'strb' && n.childIds.length === 0);

describe('the Structural Biology subject', () => {
  it('has 10 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(10);
    expect(STRB_NOTES.length).toBe(10);
    const course = COURSE_BY_ID['structural-biology'];
    expect(course.subjectId).toBe('strb');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a named section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = strbTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of STRB_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('strb-')).map((b) => b.id));
    expect(ids.size).toBe(10);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(confDecades(100)).toBeCloseTo(47.712125, 5);
    expect(unfoldedK(25)).toBeCloseTo(4.14707, 4);
    expect(braggAngle(3.5)).toBeCloseTo(12.70903, 4);
    expect(rmsDisplacement(40)).toBeCloseTo(0.71176, 4);
    expect(protonMhz(600 / 42.58)).toBeCloseTo(600, 9);
    expect(noeRatio(2)).toBeCloseTo(64, 9);
    expect(firstZero(1)).toBeCloseTo(14.035669, 5);
    expect(averagedSnr(40000)).toBeCloseTo(10, 9);
    expect(modelRmsd(40)).toBeCloseTo(1.228396, 5);
    expect(restMean(60)).toBeCloseTo(89.764706, 5);
  });

  it('keeps the first CTF zero in step with the defocus it was derived from', () => {
    // √(λΔf) with λ = 0.0197 Å: quadrupling the defocus doubles the zero.
    expect(firstZero(4) / firstZero(1)).toBeCloseTo(2, 9);
    expect(averagedSnr(4 * 40000) / averagedSnr(40000)).toBeCloseTo(2, 9);
  });
});

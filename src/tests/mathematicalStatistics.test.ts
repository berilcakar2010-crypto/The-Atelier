import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { MS_NOTES } from '../data/seed/notes/msAll';
import { msTopicRefs } from '../data/seed/notes/msRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { choose10, gammaShape, maxRatio, relLik, seMean, tVariance, waldHalf, zHalf } from '../bench/specs/ms1';
import { anovaF, betaMean, biasedPost, lrtStat, normCdf, npCutoff, probAboveHalf, seSlope, sseSlope, zPower } from '../bench/specs/ms2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'ms' && n.childIds.length === 0);

describe('the Mathematical Statistics subject', () => {
  it('has 17 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(17);
    expect(MS_NOTES.length).toBe(17);
    const course = COURSE_BY_ID['mathematical-statistics'];
    expect(course.subjectId).toBe('ms');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a section of the STAT 415 notes for every topic, over https', () => {
    for (const t of topics) {
      const refs = msTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/^STAT 415: .*section/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of MS_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('ms-')).map((b) => b.id));
    expect(ids.size).toBe(17);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(seMean(64)).toBe(1.5);
    expect(tVariance(10)).toBe(1.25);
    expect(gammaShape(6)).toBe(3);
    expect(relLik(0.35)).toBeCloseTo(1, 12);
    expect(maxRatio(19)).toBe(0.95);
    expect(choose10(5)).toBe(252);
    expect(zHalf(100)).toBeCloseTo(1.959964, 6);
    expect(waldHalf(400)).toBeCloseTo(0.049, 3);
    expect(normCdf(1.959964)).toBeCloseTo(0.975, 6);
    expect(npCutoff(25)).toBeCloseTo(0.3289708, 6);
    expect(lrtStat(50)).toBe(0);
    expect(zPower(25)).toBeCloseTo(0.8037, 3);
    expect(sseSlope(0.6)).toBeCloseTo(2.4, 12);
    expect(seSlope(20)).toBeCloseTo(0.2, 12);
    expect(anovaF(3)).toBeCloseTo(12, 12);
    expect(biasedPost(5)).toBeCloseTo(0.9129, 4);
    expect(betaMean(9)).toBeCloseTo(11 / 14, 12);
    expect(probAboveHalf(7)).toBeCloseTo(1816 / 2048, 10);
  });
});

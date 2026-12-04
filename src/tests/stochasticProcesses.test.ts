import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { SP_NOTES } from '../data/seed/notes/spAll';
import { spTopicRefs } from '../data/seed/notes/spRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { mm1L, nhppEmpty, poissonZero, repairPi0, ruinFair, stationarySun, thinAtLeastOne, twoStateP00, twoStepRain } from '../bench/specs/sp1';
import { bmAbove1, gbmMedianFactor, itoVar, logDrift, martFactor, polyaHalf, qvSd, reflectLevel, waldSteps } from '../bench/specs/sp2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'sp' && n.childIds.length === 0);

describe('the Stochastic Processes subject', () => {
  it('has 18 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(18);
    expect(SP_NOTES.length).toBe(18);
    const course = COURSE_BY_ID['stochastic-processes'];
    expect(course.subjectId).toBe('sp');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a chapter of Siegrist’s book for every topic, over https', () => {
    for (const t of topics) {
      const refs = spTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/chapter “.+” \(\d+\)/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of SP_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('sp-')).map((b) => b.id));
    expect(ids.size).toBe(18);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(twoStepRain(0.3)).toBeCloseTo(0.39, 12);
    expect(ruinFair(12)).toBe(0.25);
    expect(stationarySun(0.1)).toBeCloseTo(0.8, 12);
    expect(poissonZero(Math.log(10))).toBeCloseTo(0.1, 12);
    expect(thinAtLeastOne(Math.log(20) / 10)).toBeCloseTo(0.95, 12);
    expect(nhppEmpty(Math.sqrt(Math.log(2)))).toBeCloseTo(0.5, 12);
    expect(twoStateP00(Math.log(4) / 5)).toBeCloseTo(0.7, 12);
    expect(mm1L(6)).toBe(1);
    expect(repairPi0(1 + Math.sqrt(3))).toBeCloseTo(0.5, 12);
    expect(martFactor(1.4)).toBeCloseTo(1, 12);
    expect(waldSteps(10)).toBe(50);
    expect(polyaHalf(3)).toBe(0.125);
    expect(bmAbove1(1)).toBeCloseTo(0.1587, 4);
    expect(reflectLevel(1.644854)).toBeCloseTo(0.1, 5);
    expect(gbmMedianFactor(0.4)).toBeCloseTo(1, 12);
    expect(qvSd(200)).toBeCloseTo(0.1, 12);
    expect(itoVar(4)).toBe(8);
    expect(logDrift(0.4)).toBeCloseTo(0.02, 12);
  });
});

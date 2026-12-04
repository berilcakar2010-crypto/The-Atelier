import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { NA_NOTES } from '../data/seed/notes/naAll';
import { naTopicRefs } from '../data/seed/notes/naRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { bisectWidth, chebTop, condMinusOne, decimalDigits, diffRelErr, digitsGained, fdTotal, lagrangeAt3, newtonSqrt2, relaxRate, secantNext, splineMid, thirdDivided } from '../bench/specs/na1';
import { centralErr, eulerE, eulerFactor, eulerHeunEst, gaussOnSquare, gdIters, gdRate, gsRadius, invRate, lineF, luGflops, newtonLog, richardsonK, rk4StepErr, ruleOnSquare } from '../bench/specs/na2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'na' && n.childIds.length === 0);

describe('the Numerical Analysis subject', () => {
  it('has 28 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(28);
    expect(NA_NOTES.length).toBe(28);
    const course = COURSE_BY_ID['numerical-analysis'];
    expect(course.subjectId).toBe('na');
    expect(course.outline).toHaveLength(7);
  });

  it('cites named sections of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = naTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/sections “.+”/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of NA_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('na-')).map((b) => b.id));
    expect(ids.size).toBe(28);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(decimalDigits(53)).toBeCloseTo(15.95, 2);
    expect(fdTotal(Math.sqrt(2e-6))).toBeCloseTo(Math.sqrt(2e-6), 12);
    expect(condMinusOne(100 / 99)).toBeCloseTo(100, 9);
    expect(diffRelErr(0.98)).toBeCloseTo(0.1, 12);
    expect(bisectWidth(4.096)).toBeCloseTo(0.001, 15);
    expect(relaxRate(1 / (2 * Math.SQRT2))).toBeCloseTo(0, 12);
    expect(newtonSqrt2((2.9 + Math.sqrt(0.41)) / 2)).toBeCloseTo(1.45, 12);
    expect(secantNext(1.5)).toBeCloseTo(1.4, 12);
    expect(digitsGained(10 ** -0.3)).toBeCloseTo(6, 12);
    expect(lagrangeAt3(8)).toBe(16);
    expect(thirdDivided(16)).toBe(0.5);
    expect(splineMid(1.6)).toBeCloseTo(1.1, 12);
    expect(chebTop(11)).toBeCloseTo(0.9898, 4);
    expect(centralErr(0.0245)).toBeCloseTo(1e-4, 6);
    expect(ruleOnSquare(1 / 3)).toBeCloseTo(2 / 3, 12);
    expect(gaussOnSquare(1 / Math.sqrt(3))).toBeCloseTo(2 / 3, 12);
    expect(richardsonK(4)).toBeCloseTo(1 / 3, 12);
    expect(luGflops(1145)).toBeCloseTo(1, 2);
    expect(gsRadius(Math.sqrt(10))).toBeCloseTo(0.1, 12);
    expect(invRate(1.3 / 1.1)).toBeCloseTo(0.1, 12);
    expect(eulerE(74)).toBeCloseTo(2.7, 3);
    expect(rk4StepErr(0.40719)).toBeCloseTo(1, 3);
    expect(eulerFactor(0.036)).toBeCloseTo(-0.8, 12);
    expect(eulerHeunEst(Math.sqrt(0.02))).toBeCloseTo(0.01, 12);
    expect(gdRate(2 / 11)).toBeCloseTo(9 / 11, 12);
    expect(newtonLog(0.8)).toBeCloseTo(0.96, 12);
    expect(lineF(101 / 1001)).toBeCloseTo(0.4046, 4);
    expect(gdIters(14.4995)).toBeCloseTo(100, 2);
  });
});

import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { GR_NOTES } from '../data/seed/notes/grAll';
import { grTopicRefs } from '../data/seed/notes/grRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { curvOfRho, dustBoost, gammaOf, holonomyDeg, polarX, shiftOver, sphereRicci, sunPotential, twinTau } from '../bench/specs/gr1';
import { clockRate, eDSscale, hawkingT, iscoFreq, kerrHorizon, sunStrain } from '../bench/specs/gr2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'gr' && n.childIds.length === 0);

describe('the General Relativity subject', () => {
  it('has 15 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(15);
    expect(GR_NOTES.length).toBe(15);
    const course = COURSE_BY_ID['general-relativity'];
    expect(course.subjectId).toBe('gr');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a named chapter and section of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = grTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of GR_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('gr-')).map((b) => b.id));
    expect(ids.size).toBe(15);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(polarX(53.13)).toBeCloseTo(3, 3);
    expect(gammaOf(Math.sqrt(3) / 2)).toBeCloseTo(2, 6);
    expect(holonomyDeg(41.41)).toBeCloseTo(90, 1);
    expect(twinTau(0.8)).toBeCloseTo(6, 6);
    expect(shiftOver(9.1714)).toBeCloseTo(1, 3);
    expect(sphereRicci(10)).toBeCloseTo(2, 6);
    expect(dustBoost(Math.sqrt(2 / 3))).toBeCloseTo(3, 6);
    expect(curvOfRho(535.9)).toBeCloseTo(1, 3);
    expect(sunPotential(2.1229)).toBeCloseTo(1, 3);
    expect(clockRate(4 / 3)).toBeCloseTo(0.5, 6);
    expect(hawkingT(0.61692)).toBeCloseTo(1, 3);
    expect(kerrHorizon(Math.sqrt(3) / 2)).toBeCloseTo(1.5, 6);
    expect(sunStrain(1.9745)).toBeCloseTo(1, 3);
    expect(iscoFreq(43.964)).toBeCloseTo(100, 1);
    expect(eDSscale(3.2925)).toBeCloseTo(0.5, 3);
  });
});

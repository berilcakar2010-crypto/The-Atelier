import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { CPH_NOTES } from '../data/seed/notes/cphAll';
import { cphTopicRefs } from '../data/seed/notes/cphRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { acceptUphill, eulerEnergy, onsagerM, piError, rk4LogErr, verletFreqErr } from '../bench/specs/cph1';
import { argonVrms, barrierT, boxErr, ljV, modeLeft, phaseRatio, sorOmega } from '../bench/specs/cph2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'cph' && n.childIds.length === 0);

describe('the Computational Physics subject', () => {
  it('has 13 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(13);
    expect(CPH_NOTES.length).toBe(13);
    const course = COURSE_BY_ID['computational-physics'];
    expect(course.subjectId).toBe('cph');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a named chapter of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = cphTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of CPH_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('cph-')).map((b) => b.id));
    expect(ids.size).toBe(13);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(eulerEnergy(0.0406)).toBeCloseTo(1.5, 2);
    expect(verletFreqErr(0.1547)).toBeCloseTo(0.1, 3);
    expect(rk4LogErr(24)).toBeLessThan(-7.9);
    expect(rk4LogErr(24)).toBeGreaterThan(-8.1);
    expect(piError(26968)).toBeCloseTo(0.01, 5);
    expect(acceptUphill(1 / Math.log(4))).toBeCloseTo(0.25, 10);
    expect(onsagerM(2.1877)).toBeCloseTo(0.8, 3);
    expect(modeLeft(Math.LN2 / Math.PI ** 2)).toBeCloseTo(0.5, 10);
    expect(sorOmega(60)).toBeCloseTo(1.9005, 4);
    expect(phaseRatio(11.13)).toBeCloseTo(0.99, 3);
    expect(ljV(1.3774)).toBeCloseTo(-0.5, 3);
    expect(argonVrms(144.1)).toBeCloseTo(300, 0);
    expect(boxErr(28)).toBeLessThan(0.001);
    expect(boxErr(27)).toBeGreaterThan(0.001);
    expect(barrierT(2.9932)).toBeCloseTo(0.01, 4);
  });
});

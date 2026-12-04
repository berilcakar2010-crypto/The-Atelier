import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { EM_NOTES } from '../data/seed/notes/emAll';
import { emTopicRefs } from '../data/seed/notes/emRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { ballField, coulomb23, gaussFlux, gridCentre, gunSpeed, plateC, relaxedCentre, rhoOf, ringField, tiltFlux } from '../bench/specs/em1';
import { circulation, dispCurrent, genPeak, intoWire, lcFreq, loopCentre, malus, protonRadius, rlTau, sailForce, scatterRatio, slowLight, solenoidB, wavelength } from '../bench/specs/em2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'em' && n.childIds.length === 0);
const MU0 = 4 * Math.PI * 1e-7;

describe('the Electromagnetism subject', () => {
  it('has 23 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(23);
    expect(EM_NOTES.length).toBe(23);
    const course = COURSE_BY_ID.electromagnetism;
    expect(course.subjectId).toBe('em');
    expect(course.outline).toHaveLength(7);
  });

  it('cites a named chapter of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = emTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of EM_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('em-')).map((b) => b.id));
    expect(ids.size).toBe(23);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(coulomb23(Math.sqrt(8.99e9 * 6e-12))).toBeCloseTo(1, 12);
    expect(ringField(0.1 / Math.SQRT2)).toBeCloseTo(3460, -1);
    expect(tiltFlux(60)).toBeCloseTo(50, 9);
    expect(gaussFlux(4.425)).toBeCloseTo(500, 9);
    expect(rhoOf(1e-6 / (3 * 8.85e-12))).toBeCloseTo(1, 12);
    expect(ballField(600 / 8990)).toBeCloseTo(600, 9);
    expect(gunSpeed((9.11e-31 * 1e14) / 3.2e-19)).toBeCloseTo(10, 9);
    expect(relaxedCentre()).toBeCloseTo(0.25, 9);
    expect(gridCentre(120)).toBeCloseTo(30, 6);
    expect(plateC(1.77)).toBeCloseTo(50, 9);
    expect(protonRadius((1.673e-27 * 1e6) / (1.6e-19 * 0.05))).toBeCloseTo(5, 9);
    expect(loopCentre(MU0 / 2e-5)).toBeCloseTo(20, 9);
    expect(solenoidB(5e-3 / (MU0 * 2))).toBeCloseTo(5, 9);
    expect(circulation(0.01 / (Math.PI * 0.01))).toBeCloseTo(10, 9);
    expect(genPeak(480)).toBeCloseTo(120, 9);
    expect(rlTau(5)).toBeCloseTo(4, 12);
    expect(lcFreq(1e12 / ((2 * Math.PI * 1e6) ** 2 * 1e-5))).toBeCloseTo(1, 9);
    expect(dispCurrent(2000)).toBeCloseTo(2, 12);
    expect(slowLight(1 / 0.36)).toBeCloseTo(0.6, 12);
    expect(intoWire(4)).toBeCloseTo(80, 12);
    expect(wavelength(150)).toBeCloseTo(2, 12);
    expect(malus((Math.acos(Math.sqrt(0.3)) * 180) / Math.PI)).toBeCloseTo(30, 9);
    expect(sailForce((1e-3 * 3e8) / 2722)).toBeCloseTo(1, 12);
    expect(scatterRatio(700 / Math.SQRT2)).toBeCloseTo(4, 9);
  });
});

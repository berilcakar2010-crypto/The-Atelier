import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { THERMO_NOTES } from '../data/seed/notes/thermoAll';
import { thermoTopicRefs } from '../data/seed/notes/thermoRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { carnotE, debyeS, gasT, heatS, isoWork, meltS, sgen } from '../bench/specs/thermo1';
import { boilT, carnotW, copHP, eqK, iceG, internalP, otto, quality } from '../bench/specs/thermo2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'thermo' && n.childIds.length === 0);
const R = 8.314;

describe('the Thermodynamics subject', () => {
  it('has 15 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(15);
    expect(THERMO_NOTES.length).toBe(15);
    const course = COURSE_BY_ID.thermodynamics;
    expect(course.subjectId).toBe('thermo');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a named chapter of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = thermoTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of THERMO_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('thermo-')).map((b) => b.id));
    expect(ids.size).toBe(15);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(gasT(373.15 / 273.16)).toBeCloseTo(373.15, 9);
    expect(isoWork(0.01 * Math.exp(2000 / (R * 300)))).toBeCloseTo(2000, 9);
    expect(carnotE(750)).toBeCloseTo(0.6, 12);
    expect(debyeS(Math.cbrt(3 / 2e-4))).toBeCloseTo(1, 9);
    expect(meltS((500 * 273.15) / 3.34e5)).toBeCloseTo(500, 9);
    expect(heatS(293.15 * Math.exp(500 / 4186))).toBeCloseTo(500, 9);
    expect(sgen(1000 / 3)).toBeCloseTo(1, 9);
    expect(iceG(6010 / 22)).toBeCloseTo(0, 9);
    expect(internalP(Math.sqrt(0.364 / 1000))).toBeCloseTo(1000, 6);
    expect(eqK((-R * 298.15 * Math.log(1000)) / 1000)).toBeCloseTo(1000, 6);
    expect(carnotW(Math.exp(2000 / (0.5 * R * 600)))).toBeCloseTo(2000, 9);
    expect(copHP(234.4)).toBeCloseTo(5, 9);
    expect(otto(0.45 ** -2.5)).toBeCloseTo(0.55, 12);
    expect(quality(1.255)).toBeCloseTo(0.75, 12);
    expect(boilT(101.325)).toBeCloseTo(100, 9);
  });
});

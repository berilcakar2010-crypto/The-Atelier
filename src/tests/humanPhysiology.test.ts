import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { HPHY_NOTES } from '../data/seed/notes/hphyAll';
import { hphyTopicRefs } from '../data/seed/notes/hphyRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { dilutedOsm, nernstK, occupancy, overlapForce, poolActive, reflexLatency, residualError, tropicFold } from '../bench/specs/hphy1';
import { acidConc, alveolarVent, buffPh, creatClearance, ejectionFraction, hillSat, metabolicRate, resistanceFold } from '../bench/specs/hphy2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'hphy' && n.childIds.length === 0);

describe('the Human Physiology subject', () => {
  it('has 16 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(16);
    expect(HPHY_NOTES.length).toBe(16);
    const course = COURSE_BY_ID['human-physiology'];
    expect(course.subjectId).toBe('hphy');
    expect(course.outline).toHaveLength(8);
  });

  it('cites a named chapter of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = hphyTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of HPHY_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('says in the text of every clinical topic that it is not advice for any individual', () => {
    const clinical = ['hphy-u4-4-2', 'hphy-u5-5-2', 'hphy-u7-7-1', 'hphy-u7-7-2'];
    for (const id of clinical) {
      const n = HPHY_NOTES.find((x) => x.id === id);
      expect(n, id).toBeDefined();
      expect(n?.core, id).toContain('not advice for any individual');
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('hphy-')).map((b) => b.id));
    expect(ids.size).toBe(16);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    expect(residualError(9)).toBeCloseTo(0.4, 9);
    expect(dilutedOsm(2)).toBeCloseTo(276.81818, 4);
    expect(nernstK(140)).toBeCloseTo(-89.0, 2);
    expect(reflexLatency(60)).toBeCloseTo(29.83333, 4);
    expect(overlapForce(3)).toBeCloseTo(42.857143, 5);
    expect(poolActive(120)).toBeCloseTo(24, 9);
    expect(occupancy(6)).toBeCloseTo(75, 9);
    expect(tropicFold(0.25)).toBeCloseTo(100, 6);
    expect(ejectionFraction(50)).toBeCloseTo(61.538462, 5);
    expect(resistanceFold(0.8)).toBeCloseTo(2.44140625, 8);
    expect(alveolarVent(150)).toBeCloseTo(4200, 9);
    expect(hillSat(26)).toBeCloseTo(50, 9);
    expect(creatClearance(60)).toBeCloseTo(90, 9);
    expect(buffPh(60)).toBeCloseTo(7.224939, 5);
    expect(acidConc(1.5)).toBeCloseTo(31.622777, 5);
    expect(metabolicRate(250)).toBeCloseTo(7272, 6);
  });

  it('keeps the physiological relations internally consistent', () => {
    // No finite loop gain removes a disturbance entirely.
    expect(residualError(1e6)).toBeGreaterThan(0);
    // Occupancy is half at the dissociation constant and needs 81-fold to go from 10 % to 90 %.
    expect(occupancy(2)).toBeCloseTo(50, 9);
    expect(occupancy(18) / occupancy(0.2)).toBeCloseTo(9.9, 1);
    // Resistance follows the inverse fourth power, so halving the radius is a factor of sixteen.
    expect(resistanceFold(0.5)).toBeCloseTo(16, 9);
    // A shallower breath at the same minute ventilation delivers less alveolar ventilation.
    expect(alveolarVent(150)).toBeGreaterThan((250 - 150) * 24);
    // The buffer equation is monotone in carbon dioxide.
    expect(buffPh(80)).toBeLessThan(buffPh(40));
    // Saturation rises with partial pressure and flattens above P50.
    expect(hillSat(100) - hillSat(60)).toBeLessThan(hillSat(40) - hillSat(20));
  });
});

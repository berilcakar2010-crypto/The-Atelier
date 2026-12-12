import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { PCHEM_NOTES } from '../data/seed/notes/pchemAll';
import { pchemTopicRefs } from '../data/seed/notes/pchemRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { activationE, entropyHeat, halfLife, lnKfromDg, revWork, vapPressure } from '../bench/specs/pchem1';
import { bondLengthPm, boxEnergyEv, protonFreq, qRot, upperPct, vibWavenumber } from '../bench/specs/pchem2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'pchem' && n.childIds.length === 0);

describe('the Physical Chemistry subject', () => {
  it('has 12 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(12);
    expect(PCHEM_NOTES.length).toBe(12);
    const course = COURSE_BY_ID['physical-chemistry'];
    expect(course.subjectId).toBe('pchem');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a numbered section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = pchemTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('says where the source does not name the topic in a section title', () => {
    const noted = topics.filter((t) => pchemTopicRefs(t.id).some((r) => (r.note ?? '').includes('not named in a section title')));
    expect(noted.map((t) => t.id).sort()).toEqual(['pchem-u3-3-2', 'pchem-u5-5-1', 'pchem-u6-6-2']);
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of PCHEM_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('says plainly that the clinical numbers are not advice for any individual', () => {
    const clinical = PCHEM_NOTES.filter((n) => JSON.stringify(n).includes('not advice for any individual'));
    expect(clinical.map((n) => n.id)).toEqual(['pchem-u3-3-1']);
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('pchem-')).map((b) => b.id));
    expect(ids.size).toBe(12);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    // Each bench dial's target, recomputed here, and shown to sit inside the dial's tolerance.
    expect(revWork(20)).toBeCloseTo(1717.3220464, 6);
    expect(Math.abs(revWork(20) - 1717.5)).toBeLessThan(6);
    expect(entropyHeat(373)).toBeCloseTo(16.9037155, 6);
    expect(Math.abs(entropyHeat(373) - 16.909)).toBeLessThan(0.1);
    expect(lnKfromDg(-32.96)).toBeCloseTo(13.303347, 5);
    expect(vapPressure(353.15)).toBeCloseTo(0.4756986, 6);
    expect(halfLife(2.5)).toBeCloseTo(277.2588722, 6);
    expect(Math.abs(halfLife(2.5) - 277.26)).toBeLessThan(3);
    expect(activationE(2)).toBeCloseTo(52.893519, 5);
    expect(boxEnergyEv(1)).toBeCloseTo(0.3760302, 6);
    expect(Math.abs(boxEnergyEv(1) - 0.37589)).toBeLessThan(0.004);
    expect(vibWavenumber(516)).toBeCloseTo(2990.0327676, 5);
    expect(Math.abs(vibWavenumber(516) - 2990.3)).toBeLessThan(4);
    expect(bondLengthPm(10.585)).toBeCloseTo(127.5055339, 6);
    expect(Math.abs(bondLengthPm(10.585) - 127.49)).toBeLessThan(0.3);
    expect(protonFreq(11.74)).toBeCloseTo(499.85398, 5);
    expect(upperPct(1)).toBeCloseTo(40.0442676, 6);
    expect(Math.abs(upperPct(1) - 40.041)).toBeLessThan(0.05);
    expect(qRot(298)).toBeCloseTo(19.5673472, 6);
  });

  it('keeps the physical relations internally consistent', () => {
    // Isothermal reversible expansion does work on the surroundings; compression costs work.
    expect(revWork(10)).toBeCloseTo(0, 9);
    expect(revWork(5)).toBeLessThan(0);
    expect(revWork(40) - revWork(20)).toBeCloseTo(revWork(20) - revWork(10), 6);
    // Heating raises entropy, cooling below the reference lowers it.
    expect(entropyHeat(298)).toBeCloseTo(0, 9);
    expect(entropyHeat(250)).toBeLessThan(0);
    // A negative ΔG° means K > 1, and the relation is linear in ΔG°.
    expect(lnKfromDg(0)).toBeCloseTo(0, 9);
    expect(lnKfromDg(-32.96)).toBeGreaterThan(0);
    expect(lnKfromDg(10)).toBeCloseTo(-lnKfromDg(-10), 9);
    // Vapour pressure is one atmosphere at the normal boiling point and rises with temperature.
    expect(vapPressure(373.15)).toBeCloseTo(1, 9);
    expect(vapPressure(333.15)).toBeLessThan(vapPressure(353.15));
    // A faster reaction has a shorter half-life, in inverse proportion.
    expect(halfLife(5) * 2).toBeCloseTo(halfLife(2.5), 6);
    // No rate change over ten degrees means no activation energy at all.
    expect(activationE(1)).toBeCloseTo(0, 9);
    expect(activationE(4)).toBeCloseTo(2 * activationE(2), 6);
    // Box levels go as 1/L², so doubling the box quarters the ground-state energy.
    expect(boxEnergyEv(2)).toBeCloseTo(boxEnergyEv(1) / 4, 9);
    // A stiffer bond stretches faster, as the square root of the force constant.
    expect(vibWavenumber(4 * 516)).toBeCloseTo(2 * vibWavenumber(516), 6);
    // A larger rotational constant means a shorter bond.
    expect(bondLengthPm(20)).toBeLessThan(bondLengthPm(10.585));
    // Proton frequency is proportional to the field.
    expect(protonFreq(23.48)).toBeCloseTo(2 * protonFreq(11.74), 6);
    // A Boltzmann population never reaches equality, and a vanishing gap approaches it.
    expect(upperPct(1)).toBeLessThan(50);
    expect(upperPct(1e-9)).toBeCloseTo(50, 6);
    expect(upperPct(50)).toBeLessThan(upperPct(1));
    // The rotational partition function is linear in temperature in the high-temperature limit.
    expect(qRot(596)).toBeCloseTo(2 * qRot(298), 6);
  });
});

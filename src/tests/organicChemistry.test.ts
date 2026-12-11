import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { ORGC_NOTES } from '../data/seed/notes/orgcAll';
import { orgcTopicRefs } from '../data/seed/notes/orgcRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { alcoholMass, angleFromS, axialPct, degUnsat, eeFromFraction, fracDissPct, rateRatio, ratioAtT } from '../bench/specs/orgc1';
import { coWave, deprotPct, hydratePct, massIntensity, overallYield, paraFactor, resolution, resonanceEnergy, wavenumber } from '../bench/specs/orgc2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'orgc' && n.childIds.length === 0);

describe('the Organic Chemistry subject', () => {
  it('has 16 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(16);
    expect(ORGC_NOTES.length).toBe(16);
    const course = COURSE_BY_ID['organic-chemistry'];
    expect(course.subjectId).toBe('orgc');
    expect(course.outline).toHaveLength(8);
  });

  it('cites a numbered chapter of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = orgcTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('says where the source does not name the topic in a chapter title', () => {
    const noted = topics.filter((t) => orgcTopicRefs(t.id).some((r) => (r.note ?? '').includes('not named in a chapter title')));
    expect(noted.length).toBe(5);
    expect(noted.map((t) => t.id).sort()).toEqual(['orgc-u2-2-2', 'orgc-u6-6-1', 'orgc-u7-7-2', 'orgc-u8-8-1', 'orgc-u8-8-2']);
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of ORGC_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('orgc-')).map((b) => b.id));
    expect(ids.size).toBe(16);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    expect(angleFromS(1 / 3)).toBeCloseTo(120, 6);
    expect(fracDissPct(4.76)).toBeCloseTo(1.3096, 3);
    expect(axialPct(7.6)).toBeCloseTo(4.4467, 3);
    expect(eeFromFraction(0.9)).toBeCloseTo(80, 6);
    expect(rateRatio(17.11)).toBeCloseTo(998.2010419, 6);
    expect(Math.abs(rateRatio(17.11) - 1000)).toBeLessThan(20);
    expect(ratioAtT(298)).toBeCloseTo(7.524, 2);
    expect(degUnsat(16)).toBeCloseTo(3, 9);
    expect(alcoholMass(85)).toBeCloseTo(8.6845, 3);
    expect(resonanceEnergy(208)).toBeCloseTo(152, 6);
    expect(paraFactor(37)).toBeCloseTo(55.5, 6);
    expect(hydratePct(1)).toBeCloseTo(50, 6);
    expect(deprotPct(19.3)).toBeCloseTo(2.1897, 3);
    expect(coWave(1200)).toBeCloseTo(1723.43, 1);
    expect(resolution(600)).toBeCloseTo(8.5714, 3);
    expect(overallYield(85)).toBeCloseTo(44.3705, 3);
    expect(massIntensity(100)).toBeCloseTo(25, 6);
  });

  it('keeps the chemical relations internally consistent', () => {
    // An sp hybrid is linear, sp2 trigonal and sp3 tetrahedral, on one formula.
    expect(angleFromS(0.5)).toBeCloseTo(180, 6);
    expect(angleFromS(0.25)).toBeCloseTo(109.4712206, 6);
    // A stronger acid dissociates more, and the fraction rises as the pKa falls.
    expect(fracDissPct(3.76)).toBeGreaterThan(fracDissPct(4.76));
    // A larger A value pushes less of the substituent into the axial position.
    expect(axialPct(1)).toBeGreaterThan(axialPct(7.6));
    // A racemate has no excess and a single enantiomer has all of it.
    expect(eeFromFraction(0.5)).toBeCloseTo(0, 9);
    expect(eeFromFraction(1)).toBeCloseTo(100, 9);
    // Rate ratios are exponential in the activation-energy difference, so each 5.7 kJ is a factor of ten.
    expect(rateRatio(0)).toBeCloseTo(1, 9);
    expect(rateRatio(2 * 17.11) / rateRatio(17.11)).toBeCloseTo(rateRatio(17.11), 6);
    // A hotter reaction is less selective, because the exponential term shrinks towards one.
    expect(ratioAtT(500)).toBeLessThan(ratioAtT(298));
    // On a ten-carbon skeleton, decane is saturated and a butylbenzene is four degrees short of it.
    expect(degUnsat(22)).toBeCloseTo(0, 9);
    expect(degUnsat(14)).toBeCloseTo(4, 9);
    expect(degUnsat(20)).toBeCloseTo(1, 9);
    // Hydration is an equilibrium, so a larger constant converts more of the carbonyl.
    expect(hydratePct(100)).toBeGreaterThan(hydratePct(1));
    expect(hydratePct(1e9)).toBeLessThan(100);
    // A carbonyl stretch rises with the force constant and falls with the reduced mass.
    expect(coWave(1800)).toBeGreaterThan(coWave(1200));
    expect(wavenumber(1200, 12, 16)).toBeCloseTo(coWave(1200), 9);
    // A heavier pair at the same force constant stretches at a lower wavenumber.
    expect(wavenumber(1200, 12, 32)).toBeLessThan(coWave(1200));
    // Resolution in hertz is proportional to the field, so a shift difference in ppm is field-independent.
    expect(resolution(1200) / resolution(600)).toBeCloseTo(2, 9);
    // A long route loses yield geometrically, so a lower per-step yield over more steps compounds badly.
    expect(overallYield(95)).toBeGreaterThan(overallYield(85));
    expect(overallYield(100)).toBeCloseTo(100, 6);
    // Mass intensity falls as the product mass rises, and is never below one for a real process.
    expect(massIntensity(200)).toBeLessThan(massIntensity(100));
    expect(massIntensity(50)).toBeGreaterThan(1);
  });
});

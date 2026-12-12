import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { INOR_NOTES } from '../data/seed/notes/inorAll';
import { inorTopicRefs } from '../data/seed/notes/inorRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { allylDeloc, bentDipole, chelateFreeEnergy, mixStabilisation, modeCount, spinGap } from '../bench/specs/inor1';
import { bandWavenumber, bornLande, carbonylCount, carrierFactor, eyringLogK, ionicCharacter, turnoverFreq, wadePairs } from '../bench/specs/inor2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'inor' && n.childIds.length === 0);

describe('the Inorganic Chemistry subject', () => {
  it('has 14 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(INOR_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['inorganic-chemistry'];
    expect(course.subjectId).toBe('inor');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a numbered section of an open source for every topic, over https', () => {
    for (const t of topics) {
      const refs = inorTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        // The source numbers some subsections to three levels, so both forms are accepted.
        expect(ref.title, t.id).toMatch(/section \d+\.\d+(\.\d+)? “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('says where the source does not name the topic in a section title', () => {
    const noted = topics.filter((t) => inorTopicRefs(t.id).some((r) => (r.note ?? '').includes('not named in a section title')));
    expect(noted.map((t) => t.id).sort()).toEqual(['inor-u3-3-2', 'inor-u6-6-1']);
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of INOR_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('says plainly that the clinical numbers are not advice for any individual', () => {
    const clinical = INOR_NOTES.filter((n) => JSON.stringify(n).includes('not advice for any individual'));
    expect(clinical.map((n) => n.id)).toEqual(['inor-u3-3-4']);
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('inor-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    // Each bench dial's target, recomputed here, and shown to sit inside the dial's tolerance.
    expect(bentDipole(104.5)).toBeCloseTo(1.83665184, 7);
    expect(Math.abs(bentDipole(104.5) - 1.83665184)).toBeLessThan(0.0004);
    expect(modeCount(12)).toBe(30);
    expect(mixStabilisation(4)).toBeCloseTo(1.60555128, 7);
    expect(Math.abs(mixStabilisation(4) - 1.60555128)).toBeLessThan(0.0006);
    expect(allylDeloc(2.7)).toBeCloseTo(2.23675324, 7);
    expect(Math.abs(allylDeloc(2.7) - 2.23675324)).toBeLessThan(0.0006);
    expect(chelateFreeEnergy(18.8)).toBeCloseTo(107.31057865, 6);
    expect(Math.abs(chelateFreeEnergy(18.8) - 107.31057865)).toBeLessThan(0.006);
    expect(spinGap(20500)).toBeCloseTo(5, 12);
    expect(bandWavenumber(500)).toBeCloseTo(20000, 9);
    expect(eyringLogK(90.143)).toBeCloseTo(-2.99910828, 7);
    expect(Math.abs(eyringLogK(90.143) + 3)).toBeLessThan(0.002);
    expect(ionicCharacter(1.08)).toBeCloseTo(17.64912207, 6);
    expect(Math.abs(ionicCharacter(1.08) - 17.64912207)).toBeLessThan(0.004);
    expect(wadePairs(2)).toBe(7);
    expect(carbonylCount(6)).toBe(18);
    expect(turnoverFreq(5)).toBeCloseTo(2000, 9);
    expect(bornLande(282)).toBeCloseTo(753.36489418, 6);
    expect(Math.abs(bornLande(282) - 753.36489418)).toBeLessThan(0.06);
    expect(carrierFactor(1.42)).toBeCloseTo(1.18174823, 7);
    expect(Math.abs(carrierFactor(1.42) - 1.18174823)).toBeLessThan(0.0002);
  });

  it('keeps the inorganic relations internally consistent', () => {
    // Two bond dipoles cancel exactly when the molecule is linear, and add when it is not bent at all.
    expect(bentDipole(180)).toBeCloseTo(0, 12);
    expect(bentDipole(0)).toBeCloseTo(3, 12);
    expect(bentDipole(90)).toBeCloseTo(3 * Math.cos(Math.PI / 4), 12);
    // The mode count is linear in the atom count, three per atom added.
    expect(modeCount(13) - modeCount(12)).toBe(3);
    expect(modeCount(2)).toBe(0);
    // At perfect energy match the stabilisation is the interaction integral itself,
    // and at large mismatch it tends to H^2 over the mismatch.
    expect(mixStabilisation(0)).toBeCloseTo(3, 12);
    expect(mixStabilisation(1000)).toBeCloseTo(9 / 1000, 6);
    expect(mixStabilisation(8)).toBeLessThan(mixStabilisation(4));
    // Delocalisation energy is proportional to the resonance integral.
    expect(allylDeloc(0)).toBeCloseTo(0, 12);
    expect(allylDeloc(5.4)).toBeCloseTo(2 * allylDeloc(2.7), 9);
    // Each decade of formation constant is worth RT ln 10.
    expect(chelateFreeEnergy(19.8) - chelateFreeEnergy(18.8)).toBeCloseTo((8.314462618 * 298.15 * Math.LN10) / 1000, 9);
    expect(chelateFreeEnergy(10.7)).toBeCloseTo(61.07570168, 6);
    // The spin crossover sits exactly where the splitting equals the pairing energy.
    expect(spinGap(18000)).toBeCloseTo(0, 12);
    expect(spinGap(19000)).toBeCloseTo(2, 12);
    // Wavenumbers are inversely proportional to wavelength.
    expect(bandWavenumber(250)).toBeCloseTo(2 * bandWavenumber(500), 9);
    // One decade of rate costs RT ln 10 of barrier, the same 5.71 kJ/mol.
    expect(eyringLogK(90.143) - eyringLogK(95.851)).toBeCloseTo(1, 3);
    expect(eyringLogK(0)).toBeCloseTo(Math.log10((1.380649e-23 * 298.15) / 6.62607015e-34), 9);
    // Ionic character is proportional to the measured dipole and 100 % at full charge separation.
    expect(ionicCharacter(0)).toBeCloseTo(0, 12);
    expect(ionicCharacter((1.602176634e-19 * 1.274e-10) / 3.33564e-30)).toBeCloseTo(100, 9);
    // Wade's count rises half a pair per unit of charge, and the carbonyl count two per ligand.
    expect(wadePairs(4) - wadePairs(2)).toBe(1);
    expect(carbonylCount(7) - carbonylCount(6)).toBe(2);
    // Turnover frequency is inversely proportional to the run time.
    expect(turnoverFreq(10)).toBeCloseTo(turnoverFreq(5) / 2, 9);
    // Lattice energy is inversely proportional to the interionic distance.
    expect(bornLande(564)).toBeCloseTo(bornLande(282) / 2, 9);
    // The carrier factor is exponential in the gap, so doubling the gap squares it.
    expect(carrierFactor(2.84) / 1e12).toBeCloseTo((carrierFactor(1.42) / 1e12) ** 2, 20);
    expect(carrierFactor(1.11)).toBeGreaterThan(carrierFactor(1.42));
  });
});

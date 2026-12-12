import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { BIOC_NOTES } from '../data/seed/notes/biocAll';
import { biocTopicRefs } from '../data/seed/notes/biocRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { anomerFreeEnergy, gcRuleTm, inhibitedPercent, micelleFreeEnergy, pcrYield, protonatedAt74, saturationPercent, unfoldedFraction } from '../bench/specs/bioc1';
import { atpFreeEnergy, atpPerGlucose, capturePercent, estimatedAverageGlucose, fluxRise, pfkFreeEnergy, photonEnergy, redoxFreeEnergy } from '../bench/specs/bioc2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'bioc' && n.childIds.length === 0);

describe('the Biochemistry subject', () => {
  it('has 16 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(16);
    expect(BIOC_NOTES.length).toBe(16);
    const course = COURSE_BY_ID['biochemistry'];
    expect(course.subjectId).toBe('bioc');
    expect(course.outline).toHaveLength(8);
  });

  it('cites a numbered section of an open source for every topic, over https', () => {
    for (const t of topics) {
      const refs = biocTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('says where the source does not name the topic in a section title', () => {
    const noted = topics.filter((t) => biocTopicRefs(t.id).some((r) => (r.note ?? '').includes('not named in a section title')));
    expect(noted.map((t) => t.id).sort()).toEqual(['bioc-u4-4-1', 'bioc-u7-7-1']);
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of BIOC_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('says plainly that the clinical numbers are not advice for any individual', () => {
    const clinical = BIOC_NOTES.filter((n) => JSON.stringify(n).includes('not advice for any individual'));
    expect(clinical.map((n) => n.id).sort()).toEqual(['bioc-u8-8-2']);
    // Four other topics touch clinical material in an aside and carry the same disclaimer in the other direction.
    const aside = BIOC_NOTES.filter((n) => JSON.stringify(n).includes('None of this is advice for any individual'));
    expect(aside.map((n) => n.id).sort()).toEqual(['bioc-u2-2-2', 'bioc-u3-3-1', 'bioc-u5-5-2', 'bioc-u6-6-1', 'bioc-u8-8-2']);
    // The clinical topic itself carries the phrase in its core text, not only in an aside.
    const hormonal = BIOC_NOTES.find((n) => n.id === 'bioc-u8-8-2');
    expect(hormonal?.core).toContain('not advice for any individual');
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('bioc-')).map((b) => b.id));
    expect(ids.size).toBe(16);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    // Each bench dial's target, recomputed here, and shown to sit inside the dial's tolerance.
    expect(protonatedAt74(6)).toBeCloseTo(0.0382865039, 9);
    expect(Math.abs(protonatedAt74(6) - 0.0382865)).toBeLessThan(0.0005);
    expect(unfoldedFraction(25)).toBeCloseTo(4.1703391951, 7);
    expect(Math.abs(unfoldedFraction(25) - 4.17034)).toBeLessThan(0.0125);
    expect(saturationPercent(9)).toBeCloseTo(90, 12);
    expect(inhibitedPercent(50)).toBeCloseTo(22.22222222, 8);
    expect(Math.abs(inhibitedPercent(50) - 22.2222)).toBeLessThan(0.05);
    expect(anomerFreeEnergy(64)).toBeCloseTo(1.4263029916, 7);
    expect(Math.abs(anomerFreeEnergy(64) - 1.42633)).toBeLessThan(0.005);
    expect(micelleFreeEnergy(1)).toBeCloseTo(17.1240285073, 7);
    expect(Math.abs(micelleFreeEnergy(1) - 17.124)).toBeLessThan(0.025);
    expect(gcRuleTm(50)).toBeCloseTo(50.402902072, 7);
    expect(Math.abs(gcRuleTm(50) - 50.4029) < 0.025).toBe(true);
    expect(pcrYield(1.9)).toBeCloseTo(2.30466617, 7);
    expect(Math.abs(pcrYield(1.9) - 2.30467)).toBeLessThan(0.005);
    expect(atpFreeEnergy(3.75)).toBeCloseTo(-48.14681233, 7);
    expect(Math.abs(atpFreeEnergy(3.75) + 48.1468)).toBeLessThan(0.025);
    expect(redoxFreeEnergy(1.136)).toBeCloseTo(219.21467458, 6);
    expect(Math.abs(redoxFreeEnergy(1.136) - 219.215)).toBeLessThan(0.125);
    expect(pfkFreeEnergy(0.01)).toBeCloseTo(-26.07549319, 7);
    expect(Math.abs(pfkFreeEnergy(0.01) + 26.0755)).toBeLessThan(0.025);
    expect(capturePercent(30)).toBeCloseTo(52.26480836, 7);
    expect(Math.abs(capturePercent(30) - 52.2648)).toBeLessThan(0.025);
    expect(atpPerGlucose(4)).toBeCloseTo(32, 12);
    expect(photonEnergy(680)).toBeCloseTo(175.92142006, 6);
    expect(Math.abs(photonEnergy(680) - 175.921)).toBeLessThan(0.125);
    expect(fluxRise(0.62)).toBeCloseTo(6.0873167, 6);
    expect(Math.abs(fluxRise(0.62) - 6.08732)).toBeLessThan(0.0125);
    expect(estimatedAverageGlucose(7)).toBeCloseTo(154.2, 10);
  });

  it('keeps the biochemical relations internally consistent', () => {
    // A group is exactly half protonated at its own pKa, and the curve is monotone in pKa.
    expect(protonatedAt74(7.4)).toBeCloseTo(0.5, 12);
    expect(protonatedAt74(10.53)).toBeGreaterThan(0.999);
    expect(protonatedAt74(3.9)).toBeLessThan(0.001);
    // Each 10 kJ/mol of stability cuts the unfolded fraction by about fifty.
    expect(unfoldedFraction(15) / unfoldedFraction(25)).toBeCloseTo(Math.exp(10000 / (8.314462618 * 298.15)), 0);
    expect(unfoldedFraction(0)).toBeCloseTo(50000, 6);
    // The saturation curve passes through half at [S] = Km and is monotone.
    expect(saturationPercent(1)).toBeCloseTo(50, 12);
    expect(saturationPercent(99)).toBeCloseTo(99, 12);
    expect(saturationPercent(20)).toBeGreaterThan(saturationPercent(9));
    // With no inhibitor the rate at [S] = Km is half-maximal, and α is linear in [I].
    expect(inhibitedPercent(0)).toBeCloseTo(50, 12);
    expect(100 / inhibitedPercent(40) - 100 / inhibitedPercent(20)).toBeCloseTo(1, 12);
    // Equal anomer populations mean no free energy difference.
    expect(anomerFreeEnergy(50)).toBeCloseTo(0, 12);
    // Each decade of CMC is worth RT ln 10.
    expect(micelleFreeEnergy(0.1) - micelleFreeEnergy(1)).toBeCloseTo((8.314462618 * 298.15 * Math.LN10) / 1000, 9);
    // The %GC rule is linear in composition, 0.41 °C per per cent.
    expect(gcRuleTm(70) - gcRuleTm(50)).toBeCloseTo(8.2, 9);
    expect(gcRuleTm(70)).toBeCloseTo(58.602902072, 7);
    // Ideal PCR doubles every cycle, so thirty cycles is 2^30.
    expect(pcrYield(2)).toBeCloseTo(Math.pow(2, 30) / 1e8, 6);
    expect(pcrYield(2) / pcrYield(1.9)).toBeCloseTo(Math.pow(2 / 1.9, 30), 9);
    // A tenfold ATP/ADP ratio is worth RT ln 10 at 310 K, and the standard value is recovered at unit ratio.
    expect(atpFreeEnergy(37.5) - atpFreeEnergy(3.75)).toBeCloseTo(-(8.314462618 * 310.15 * Math.LN10) / 1000, 9);
    expect(atpFreeEnergy(0.004)).toBeCloseTo(-30.5, 12);
    // A volt is worth 2F joules for a two-electron couple, and FADH2 falls 19.5 kJ/mol short of NADH.
    expect(redoxFreeEnergy(1)).toBeCloseTo((2 * 96485.33212) / 1000, 9);
    expect(redoxFreeEnergy(1.136) - redoxFreeEnergy(1.035)).toBeCloseTo(19.49003709, 6);
    // At a mass-action ratio of one the step is at its standard free energy.
    expect(pfkFreeEnergy(1)).toBeCloseTo(-14.2, 12);
    expect(pfkFreeEnergy(0.1) - pfkFreeEnergy(0.01)).toBeCloseTo((8.314462618 * 310.15 * Math.LN10) / 1000, 9);
    // Capture is proportional to the ATP yield, and glycolysis alone captures about 3.5 %.
    expect(capturePercent(2)).toBeCloseTo(3.48432056, 7);
    expect(capturePercent(60)).toBeCloseTo(2 * capturePercent(30), 9);
    // The yield is inversely proportional to the proton ratio, above the four substrate-level ATP.
    expect(atpPerGlucose(2.8) - 4).toBeCloseTo(2 * (atpPerGlucose(5.6) - 4), 9);
    expect(atpPerGlucose(3)).toBeCloseTo(41.33333333, 8);
    // Photon energy is inversely proportional to wavelength.
    expect(photonEnergy(340)).toBeCloseTo(2 * photonEnergy(680), 9);
    // A control coefficient of zero gives no response, and of one gives the full 10 %.
    expect(fluxRise(0)).toBeCloseTo(0, 12);
    expect(fluxRise(1)).toBeCloseTo(10, 12);
    expect(fluxRise(0.62)).toBeLessThan(6.2);
    // The glucose regression is linear, 28.7 mg/dL per point of HbA1c.
    expect(estimatedAverageGlucose(8) - estimatedAverageGlucose(7)).toBeCloseTo(28.7, 9);
    expect(estimatedAverageGlucose(7) / 18.016).toBeCloseTo(8.55905861, 7);
  });
});

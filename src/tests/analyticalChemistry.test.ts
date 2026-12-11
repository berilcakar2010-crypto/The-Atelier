import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { ANCH_NOTES } from '../data/seed/notes/anchAll';
import { anchTopicRefs } from '../data/seed/notes/anchRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { absorbance, bufferPh, bufferPoint, calSlope, excitedFrac, rsdAt, tStat } from '../bench/specs/anch1';
import { chlorinePattern, faradayCharge, nernstSlope, optVelocity, resolvingPower, retentionFactor } from '../bench/specs/anch2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'anch' && n.childIds.length === 0);

describe('the Analytical Chemistry subject', () => {
  it('has 13 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(13);
    expect(ANCH_NOTES.length).toBe(13);
    const course = COURSE_BY_ID['analytical-chemistry'];
    expect(course.subjectId).toBe('anch');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a numbered section of an open source for every topic, over https', () => {
    for (const t of topics) {
      const refs = anchTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('says where the source does not name the topic in a section title', () => {
    const noted = topics.filter((t) => anchTopicRefs(t.id).some((r) => (r.note ?? '').includes('not named in a section title')));
    expect(noted.map((t) => t.id).sort()).toEqual(['anch-u2-2-1', 'anch-u4-4-2', 'anch-u5-5-2']);
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of ANCH_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('says plainly that the clinical numbers are not advice for any individual', () => {
    const clinical = ANCH_NOTES.filter((n) => JSON.stringify(n).includes('not advice for any individual'));
    expect(clinical.map((n) => n.id)).toEqual(['anch-u6-6-1']);
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('anch-')).map((b) => b.id));
    expect(ids.size).toBe(13);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    // Each bench dial's target, recomputed here, and shown to sit inside the dial's tolerance.
    expect(rsdAt(156.4)).toBeCloseTo(0.24347101, 7);
    expect(Math.abs(rsdAt(156.4) - 0.24347101)).toBeLessThan(0.00006);
    expect(tStat(6)).toBeCloseTo(4.4090815, 6);
    expect(Math.abs(tStat(6) - 4.4090815)).toBeLessThan(0.003);
    expect(calSlope(1.0)).toBeCloseTo(0.09828571, 7);
    expect(Math.abs(calSlope(1.0) - 0.09828571)).toBeLessThan(0.000012);
    expect(bufferPh(0.150)).toBeCloseTo(4.93609126, 7);
    expect(Math.abs(bufferPh(0.150) - 4.93609126)).toBeLessThan(0.00016);
    expect(bufferPoint(90)).toBeCloseTo(5.71120446, 7);
    expect(Math.abs(bufferPoint(90) - 5.71120446)).toBeLessThan(0.0004);
    expect(absorbance(5.0)).toBeCloseTo(0.3065, 9);
    expect(excitedFrac(2500)).toBeCloseTo(1.14168708, 6);
    expect(Math.abs(excitedFrac(2500) - 1.14168708)).toBeLessThan(0.0004);
    expect(retentionFactor(8.46)).toBeCloseTo(6.05, 9);
    expect(optVelocity(0.012)).toBeCloseTo(31.6227766, 6);
    expect(Math.abs(optVelocity(0.012) - 31.6227766)).toBeLessThan(0.002);
    expect(resolvingPower(11.233)).toBeCloseTo(2492.2028487, 5);
    expect(Math.abs(resolvingPower(11.233) - 2492.1167)).toBeLessThan(0.12);
    expect(chlorinePattern(2)).toBeCloseTo(63.99155227, 7);
    expect(Math.abs(chlorinePattern(2) - 63.99155227)).toBeLessThan(0.02);
    expect(nernstSlope(298.15)).toBeCloseTo(59.1562617, 6);
    expect(Math.abs(nernstSlope(298.15) - 59.1562617)).toBeLessThan(0.002);
    expect(faradayCharge(1.0)).toBeCloseTo(1.72772853, 7);
    expect(Math.abs(faradayCharge(1.0) - 1.72772853)).toBeLessThan(0.00016);
  });

  it('keeps the analytical relations internally consistent', () => {
    // The relative standard deviation falls as the thing weighed grows, in inverse proportion.
    expect(rsdAt(312.8)).toBeCloseTo(rsdAt(156.4) / 2, 9);
    // The t statistic grows as the square root of the number of replicates, from zero at n = 0.
    expect(tStat(24)).toBeCloseTo(2 * tStat(6), 9);
    // A larger top standard tilts the least-squares line upwards, linearly.
    expect(calSlope(1.1) - calSlope(1.0)).toBeCloseTo(calSlope(1.0) - calSlope(0.9), 9);
    expect(calSlope(1.0)).toBeGreaterThan(calSlope(0.9));
    // A buffer equimolar in acid and base sits at the pKa; more base raises the pH.
    expect(bufferPh(0.100)).toBeCloseTo(4.76, 9);
    expect(bufferPh(0.150)).toBeGreaterThan(bufferPh(0.100));
    // Half-titrated is the pKa, and the curve is symmetric about it on the log axis.
    expect(bufferPoint(50)).toBeCloseTo(-Math.log10(1.75e-5), 9);
    expect(bufferPoint(90) - bufferPoint(50)).toBeCloseTo(bufferPoint(50) - bufferPoint(10), 9);
    // Beer's law is linear in concentration and passes through the origin.
    expect(absorbance(0)).toBeCloseTo(0, 12);
    expect(absorbance(10)).toBeCloseTo(2 * absorbance(5), 9);
    // The excited-state fraction is tiny, rises with temperature, and never exceeds the degeneracy ratio.
    expect(excitedFrac(2500)).toBeLessThan(2e4);
    expect(excitedFrac(3000)).toBeGreaterThan(excitedFrac(2500));
    expect(excitedFrac(300)).toBeLessThan(excitedFrac(2500) / 1000);
    // An unretained solute has k = 0 by definition, and k grows with retention time.
    expect(retentionFactor(1.2)).toBeCloseTo(0, 12);
    expect(retentionFactor(8.46)).toBeGreaterThan(retentionFactor(5));
    // The optimum velocity falls as the square root of the mass-transfer coefficient.
    expect(optVelocity(0.048)).toBeCloseTo(optVelocity(0.012) / 2, 9);
    // Resolving power is inversely proportional to the mass difference asked of it.
    expect(resolvingPower(22.466)).toBeCloseTo(resolvingPower(11.233) / 2, 6);
    // The chlorine M+2 pattern is proportional to the number of chlorines.
    expect(chlorinePattern(1)).toBeCloseTo(31.99577613, 7);
    expect(chlorinePattern(4)).toBeCloseTo(4 * chlorinePattern(1), 9);
    // The Nernst slope is proportional to the absolute temperature, so 0 K gives no response.
    expect(nernstSlope(596.3)).toBeCloseTo(2 * nernstSlope(298.15), 9);
    expect(nernstSlope(0)).toBeCloseTo(0, 12);
    // Coulometric charge is proportional to the mass oxidised.
    expect(faradayCharge(0)).toBeCloseTo(0, 12);
    expect(faradayCharge(2.0)).toBeCloseTo(2 * faradayCharge(1.0), 9);
  });
});

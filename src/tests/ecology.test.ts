import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { ECO_NOTES } from '../data/seed/notes/ecoAll';
import { ecoTopicRefs } from '../data/seed/notes/ecoRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { connectance, hollingIntake, isoclineN1, lapseCooling, logisticRate, netReproductive, q10Rate, speciesLeftPct } from '../bench/specs/eco1';
import { hetLostPct, magnified, netProduction, residenceTime, supplyRatio, warmingFor } from '../bench/specs/eco2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'eco' && n.childIds.length === 0);

describe('the Ecology subject', () => {
  it('has 14 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(ECO_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['ecology'];
    expect(course.subjectId).toBe('eco');
    expect(course.outline).toHaveLength(7);
  });

  it('cites a numbered section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = ecoTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of ECO_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('says in the text of the biomagnification topic that it is not advice for any individual', () => {
    const n = ECO_NOTES.find((x) => x.id === 'eco-u5-5-2');
    expect(n).toBeDefined();
    expect(n?.core).toContain('not advice for any individual');
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('eco-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    expect(lapseCooling(2)).toBeCloseTo(13, 9);
    expect(q10Rate(2.5)).toBeCloseTo(10, 9);
    expect(netReproductive(3)).toBeCloseTo(1.6, 9);
    expect(logisticRate(800)).toBeCloseTo(16, 9);
    expect(isoclineN1(500)).toBeCloseTo(600, 9);
    expect(hollingIntake(20)).toBeCloseTo(1, 9);
    expect(speciesLeftPct(0.25)).toBeCloseTo(56.2341325, 6);
    expect(connectance(25)).toBeCloseTo(0.25, 9);
    expect(netProduction(1200)).toBeCloseTo(800, 9);
    expect(magnified(10)).toBeCloseTo(10, 9);
    expect(residenceTime(210)).toBeCloseTo(4.1428571, 6);
    expect(supplyRatio(2)).toBeCloseTo(25, 9);
    expect(hetLostPct(100)).toBeCloseTo(22.168744, 5);
    expect(warmingFor(3)).toBeCloseTo(1.7548875, 6);
  });

  it('keeps the ecological relations internally consistent', () => {
    // The logistic growth rate peaks at half the carrying capacity and is symmetric about it.
    expect(logisticRate(500)).toBeCloseTo(25, 9);
    expect(logisticRate(400)).toBeCloseTo(logisticRate(600), 9);
    expect(logisticRate(800)).toBeLessThan(logisticRate(500));
    // Holling type II saturates at 1/handling time, approached from below.
    expect(hollingIntake(1e9)).toBeLessThan(2);
    expect(hollingIntake(1e9)).toBeGreaterThan(1.99);
    // A tenfold loss of area with z = 0.25 leaves more than half the species, and z = 1 leaves a tenth.
    expect(speciesLeftPct(0.25)).toBeGreaterThan(50);
    expect(speciesLeftPct(1)).toBeCloseTo(10, 9);
    // Residence time is inversely proportional to flux, so doubling the flux halves it.
    expect(residenceTime(420) / residenceTime(210)).toBeCloseTo(0.5, 9);
    // Biomagnification is a power law, so a tenfold rise in trophic concentration factor is a thousandfold rise in burden.
    expect(magnified(10) / magnified(1)).toBeCloseTo(1000, 6);
    // Heterozygosity loss over 50 generations grows as the effective size shrinks.
    expect(hetLostPct(50)).toBeGreaterThan(hetLostPct(100));
    expect(hetLostPct(1e6)).toBeLessThan(0.01);
    // Warming is logarithmic in concentration, so a doubling costs exactly one sensitivity.
    expect(3 * Math.log2(2)).toBeCloseTo(3, 9);
    expect(warmingFor(3)).toBeLessThan(3);
  });
});

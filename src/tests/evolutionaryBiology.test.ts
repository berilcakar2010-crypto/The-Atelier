import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { EVO_NOTES } from '../data/seed/notes/evoAll';
import { evoTopicRefs } from '../data/seed/notes/evoRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { bateman, breederResponse, brownianVar, clineWidth, deltaP, heteroPct, hetRemaining, totalIsolation } from '../bench/specs/evo1';
import { consistencyIndex, encephalization, jukesCantor, quadrupleTime, radiocarbonAge, sweepTime } from '../bench/specs/evo2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'evo' && n.childIds.length === 0);

describe('the Evolutionary Biology subject', () => {
  it('has 14 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(EVO_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['evolutionary-biology'];
    expect(course.subjectId).toBe('evo');
    expect(course.outline).toHaveLength(7);
  });

  it('cites a numbered section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = evoTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of EVO_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('says in the text of the human-genomics topic that it is not advice for any individual', () => {
    const n = EVO_NOTES.find((x) => x.id === 'evo-u7-7-2');
    expect(n).toBeDefined();
    expect(n?.core).toContain('not advice for any individual');
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('evo-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    expect(breederResponse(0.65)).toBeCloseTo(2.6, 9);
    expect(deltaP(0.08)).toBeCloseTo(0.019230769, 8);
    expect(heteroPct(0.7)).toBeCloseTo(42, 9);
    expect(hetRemaining(50)).toBeCloseTo(36.6032341, 6);
    expect(brownianVar(15)).toBeCloseTo(0.6, 9);
    expect(bateman(0.8)).toBeCloseTo(4, 9);
    expect(totalIsolation(0.1)).toBeCloseTo(99, 9);
    expect(clineWidth(0.01)).toBeCloseTo(20, 9);
    expect(consistencyIndex(16)).toBeCloseTo(0.75, 9);
    expect(jukesCantor(0.3)).toBeCloseTo(0.3831192, 6);
    expect(radiocarbonAge(0.1)).toBeCloseTo(19034.648, 2);
    expect(quadrupleTime(0.05)).toBeCloseTo(27.725887, 5);
    expect(encephalization(1350)).toBeCloseTo(6.9222948, 6);
    expect(sweepTime(0.02)).toBeCloseTo(459.511985, 5);
  });

  it('keeps the evolutionary relations internally consistent', () => {
    // The response to selection can never exceed the selection differential.
    expect(breederResponse(1)).toBeCloseTo(4, 9);
    // Heterozygote frequency is symmetric about one half, which is why the dial is restricted above it.
    expect(heteroPct(0.7)).toBeCloseTo(2 * 0.3 * 0.7 * 100, 9);
    // Halving the effective size roughly squares the fraction of heterozygosity that survives.
    expect(hetRemaining(25) / (hetRemaining(50) ** 2 / 100)).toBeCloseTo(1, 1);
    expect(hetRemaining(25)).toBeLessThan(hetRemaining(50));
    // Width follows an inverse square root, so a fourfold selection change halves the cline.
    expect(clineWidth(0.04) / clineWidth(0.01)).toBeCloseTo(0.5, 9);
    // The Jukes–Cantor correction is negligible at low divergence and diverges towards saturation.
    expect(jukesCantor(0.06) / 0.06).toBeLessThan(1.05);
    expect(jukesCantor(0.7)).toBeGreaterThan(2);
    expect(jukesCantor(0.74)).toBeGreaterThan(3);
    // A chimpanzee's encephalization makes the scaled human-to-chimpanzee ratio smaller than the raw one.
    const chimp = 400 / (0.12 * Math.pow(45000, 0.67));
    expect(encephalization(1350) / chimp).toBeLessThan(1350 / 400);
    expect(chimp).toBeCloseTo(2.5422974, 6);
    // A sweep takes longer the weaker the advantage, exactly inversely.
    expect(sweepTime(0.01) / sweepTime(0.02)).toBeCloseTo(2, 9);
    // Two unrelated barriers multiply rather than add.
    expect(totalIsolation(1)).toBeCloseTo(90, 9);
  });
});

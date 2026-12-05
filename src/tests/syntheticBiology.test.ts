import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { SYNB_NOTES } from '../data/seed/notes/synbAll';
import { synbTopicRefs } from '../data/seed/notes/synbRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { burstCv, deviceCount, hillLeft, mrnaSteady, ringPeriod } from '../bench/specs/synb1';
import { escapers, ethanolYield, flagPrecision, productivity } from '../bench/specs/synb2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'synb' && n.childIds.length === 0);

describe('the Synthetic Biology subject', () => {
  it('has 9 topics in four units, matching the catalog outline', () => {
    expect(topics.length).toBe(9);
    expect(SYNB_NOTES.length).toBe(9);
    const course = COURSE_BY_ID['synthetic-biology'];
    expect(course.subjectId).toBe('synb');
    expect(course.outline).toHaveLength(4);
  });

  it('cites a named chapter or section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = synbTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/(chapter \d+|section \d+\.\d+) “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of SYNB_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('synb-')).map((b) => b.id));
    expect(ids.size).toBe(9);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    expect(deviceCount(30)).toBe(30000);
    expect(mrnaSteady(2.5)).toBeCloseTo(108.2021, 3);
    expect(hillLeft(2)).toBeCloseTo(20, 9);
    expect(ringPeriod(8)).toBeCloseTo(48, 9);
    expect(burstCv(20)).toBeCloseTo(45.8258, 3);
    expect(ethanolYield(2)).toBeCloseTo(51.1434, 3);
    expect(productivity(48)).toBeCloseTo(5 / 3, 9);
    expect(escapers(8)).toBeCloseTo(10000, 6);
    expect(flagPrecision(0.1)).toBeCloseTo(19.8397, 3);
  });

  it('keeps the two Hill results in step with each other', () => {
    // n = 1 leaves a third at twice K, which is why a monomeric repressor cannot latch.
    expect(hillLeft(1)).toBeCloseTo(100 / 3, 9);
    // Every extra unit of cooperativity halves what is left at twice K.
    expect(hillLeft(3) / hillLeft(2)).toBeLessThan(1);
    expect(deviceCount(60) / deviceCount(30)).toBeCloseTo(2, 9);
  });
});

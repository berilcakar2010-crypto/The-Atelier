import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { FM_NOTES } from '../data/seed/notes/fmAll';
import { fmTopicRefs } from '../data/seed/notes/fmRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { BELL, eulerComposite, injections5, neither, pairing, squareCounter } from '../bench/specs/fm1';
import { cubic, doubling, gcd, period } from '../bench/specs/fm2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'fm' && n.childIds.length === 0);

describe('the Foundations of Mathematics subject', () => {
  it('has 17 topics in four units, matching the catalog outline', () => {
    expect(topics.length).toBe(17);
    expect(FM_NOTES.length).toBe(17);
    const course = COURSE_BY_ID['foundations-of-mathematics'];
    expect(course.subjectId).toBe('fm');
    expect(course.outline).toHaveLength(4);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(17);
  });

  it('cites a textbook for every topic, over https', () => {
    for (const t of topics) {
      const refs = fmTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of FM_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('fm-')).map((b) => b.id));
    expect(ids.size).toBe(17);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(squareCounter(8)).toBe(1);
    expect(squareCounter(7)).toBe(0);
    expect(eulerComposite(39)).toBe(0);
    expect(eulerComposite(40)).toBe(1);
    expect(neither(8)).toBe(5);
    expect(BELL[5]).toBe(52);
    expect(injections5(3)).toBe(60);
    expect(pairing(2, 3)).toBe(18);
    expect(gcd(84, 36)).toBe(12);
    expect(period(7)).toBe(6);
    expect(period(8)).toBe(0);
    expect([1, 2, 3].map(cubic)).toEqual([0, 0, 0]);
    expect(doubling(5)).toBeCloseTo(13.863, 3);
  });
});

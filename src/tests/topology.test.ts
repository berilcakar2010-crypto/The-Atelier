import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { TOP_NOTES } from '../data/seed/notes/topAll';
import { topTopicRefs } from '../data/seed/notes/topRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { boundaryGap, bouquetChi, stretch, TOPOLOGIES } from '../bench/specs/top1';
import { circleWinding, cosError, lpArea, polyWinding } from '../bench/specs/top2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'top' && n.childIds.length === 0);

describe('the Topology subject', () => {
  it('has 19 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(19);
    expect(TOP_NOTES.length).toBe(19);
    const course = COURSE_BY_ID['topology'];
    expect(course.subjectId).toBe('top');
    expect(course.outline).toHaveLength(5);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(19);
  });

  it('cites a chapter for every topic, over https', () => {
    for (const t of topics) {
      const refs = topTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/ch\. \d+|§1\.\d/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of TOP_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('top-')).map((b) => b.id));
    expect(ids.size).toBe(19);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(TOPOLOGIES[3]).toBe(29);
    expect([0, 1].map(boundaryGap)).toEqual([0, 0]);
    expect(stretch(0.75)).toBeCloseTo(1, 12);
    expect(bouquetChi(3)).toBe(-2);
    expect(Math.round(circleWinding(0.5))).toBe(1);
    expect(Math.abs(circleWinding(2))).toBeLessThan(1e-9);
    expect(Math.round(polyWinding(1.3))).toBe(2);
    expect(lpArea(1)).toBeCloseTo(2, 6);
    expect(lpArea(2)).toBeCloseTo(Math.PI, 3);
    expect(cosError(30)).toBeLessThan(1e-4);
  });
});

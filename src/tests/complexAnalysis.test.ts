import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { CA_NOTES } from '../data/seed/notes/caAll';
import { caTopicRefs } from '../data/seed/notes/caRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { annulusTemp, conjQuot, cubeRe, expRe, invRadius, lapQuad } from '../bench/specs/ca1';
import { conjLoop, lorentzArea, lorentzRadius, resAt, windAround2, zerosInside } from '../bench/specs/ca2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'ca' && n.childIds.length === 0);

describe('the Complex Analysis subject', () => {
  it('has 14 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(CA_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['complex-analysis'];
    expect(course.subjectId).toBe('ca');
    expect(course.outline).toHaveLength(5);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(14);
  });

  it('cites a chapter for every topic, over https', () => {
    for (const t of topics) {
      const refs = caTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/chapter “.+” \(\d\)/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of CA_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('ca-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(cubeRe(60)).toBeCloseTo(-1, 12);
    expect(expRe(Math.PI)).toBeCloseTo(-1, 12);
    expect(invRadius(4)).toBe(0.25);
    expect(conjQuot(90)).toBeCloseTo(-1, 12);
    expect(lapQuad(1)).toBe(0);
    expect(annulusTemp(2)).toBeCloseTo(50, 12);
    expect(conjLoop(2)).toBeCloseTo(8 * Math.PI, 12);
    expect(windAround2(2)).toBe(1);
    expect(windAround2(0)).toBe(0);
    expect(lorentzRadius(Math.sqrt(3))).toBeCloseTo(2, 12);
    expect(resAt(0.5)).toBe(-2);
    expect(lorentzArea(Math.PI)).toBeCloseTo(1, 12);
    expect(zerosInside(2)).toBe(2);
  });
});

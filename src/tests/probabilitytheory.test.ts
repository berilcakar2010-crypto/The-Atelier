import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { PT_NOTES } from '../data/seed/notes/ptAll';
import { ptTopicRefs } from '../data/seed/notes/ptRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { birthday, flagPosterior, mixDefect } from '../bench/specs/pt1';
import { chebInside, ruinWin, twoStep } from '../bench/specs/pt2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'pt' && n.childIds.length === 0);

describe('the Probability Theory subject', () => {
  it('has 28 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(28);
    expect(PT_NOTES.length).toBe(28);
    const course = COURSE_BY_ID['probability-theory'];
    expect(course.subjectId).toBe('pt');
    expect(course.outline).toHaveLength(8);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(28);
  });

  it('cites a textbook chapter for every topic, over https', () => {
    for (const t of topics) {
      const refs = ptTopicRefs(t.id);
      expect(refs.some((r) => r.id.startsWith('ref-gs-')), t.id).toBe(true);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of PT_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('pt-')).map((b) => b.id));
    expect(ids.size).toBe(28);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(birthday(23)).toBeGreaterThan(0.5);
    expect(birthday(22)).toBeLessThan(0.5);
    expect(mixDefect(0.6)).toBeCloseTo(0.032, 10);
    expect(flagPosterior(0.05)).toBeCloseTo(0.5, 10);
    expect(chebInside(10)).toBeCloseTo(0.75, 10);
    expect(twoStep(0.8)).toBeCloseTo(0.72, 10);
    expect(ruinWin(0.6)).toBeCloseTo(1 / (1 + (2 / 3) ** 5), 10);
    expect(ruinWin(0.5)).toBe(0.5);
  });
});

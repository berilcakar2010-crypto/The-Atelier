import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { MOD_NOTES } from '../data/seed/notes/modAll';
import { modTopicRefs } from '../data/seed/notes/modRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { coolAt10, dampDisc, fallTime, kmhToMs, logisticSlope, pendulumPeriod, scaledTime } from '../bench/specs/mod1';
import { aicGap, extinction, harvestStable, preyEq, r0Of, rule90Live, sseSlope, tenPercent, walkRms } from '../bench/specs/mod2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'mod' && n.childIds.length === 0);

describe('the Mathematical Modeling subject', () => {
  it('has 16 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(16);
    expect(MOD_NOTES.length).toBe(16);
    const course = COURSE_BY_ID['mathematical-modeling'];
    expect(course.subjectId).toBe('mod');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named chapter of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = modTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of MOD_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('mod-')).map((b) => b.id));
    expect(ids.size).toBe(16);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(fallTime(44.1)).toBeCloseTo(3, 12);
    expect(kmhToMs(90)).toBe(25);
    expect(pendulumPeriod(9.8 / Math.PI ** 2)).toBeCloseTo(2, 12);
    expect(scaledTime(0.3)).toBeCloseTo(3, 12);
    expect(logisticSlope(3)).toBe(1);
    expect(coolAt10(Math.log(3.5) / 10)).toBeCloseTo(40, 12);
    expect(dampDisc(4)).toBe(0);
    expect(harvestStable(36)).toBeCloseTo(900, 9);
    expect(preyEq(0.0125)).toBeCloseTo(40, 12);
    expect(r0Of(0.12)).toBeCloseTo(2.5, 12);
    expect(walkRms(225)).toBe(15);
    expect(extinction(0.25)).toBe(0.25);
    expect([1, 2, 3, 7].map(rule90Live)).toEqual([2, 2, 4, 8]);
    expect(sseSlope(1.4)).toBeCloseTo(0.2, 12);
    expect(aicGap(40 * Math.exp(-0.1))).toBeCloseTo(0, 12);
    expect(tenPercent(2)).toBeCloseTo(21, 12);
  });
});

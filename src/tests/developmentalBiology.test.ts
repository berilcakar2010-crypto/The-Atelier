import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { DEV_NOTES } from '../data/seed/notes/devAll';
import { devTopicRefs } from '../data/seed/notes/devRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { cellSize, cortexArc, cumBirth, freeBmp, lengthScale, tenthPoint, waveTime } from '../bench/specs/dev1';
import { allFour, doubleBody, hoxCombos, poolGrowth, shhLeft, somiteTime, windowShare } from '../bench/specs/dev2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'dev' && n.childIds.length === 0);

describe('the Developmental Biology subject', () => {
  it('has 14 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(DEV_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['developmental-biology'];
    expect(course.subjectId).toBe('dev');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named chapter or section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = devTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/(chapter \d+|section \d+\.\d+) “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of DEV_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic, the clinical ones included', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('dev-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
    expect(ids.has('dev-u1-1-3')).toBe(true);
    expect(ids.has('dev-u4-4-3')).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(waveTime(15)).toBeCloseTo(8, 9);
    expect(cellSize(10.75)).toBeCloseTo(10, 1);
    expect(cumBirth(0.4152)).toBeCloseTo(80, 1);
    expect(cortexArc(38.2)).toBeCloseTo(400, 0);
    expect(freeBmp(4)).toBeCloseTo(20, 9);
    expect(lengthScale(46.2)).toBeCloseTo(200, 0);
    expect(tenthPoint(130.3)).toBeCloseTo(300, 0);
    expect(somiteTime(48)).toBeCloseTo(72, 9);
    expect(shhLeft(313)).toBeCloseTo(2, 1);
    expect(windowShare(13.3)).toBeCloseTo(5, 2);
    expect(poolGrowth(0.5141)).toBeCloseTo(4, 0);
    expect(allFour(0.5623)).toBeCloseTo(10, 1);
    expect(hoxCombos(12)).toBe(4096);
    expect(doubleBody(1.585)).toBeCloseTo(3, 2);
  });
});

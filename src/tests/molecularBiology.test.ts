import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { MOLB_NOTES } from '../data/seed/notes/molbAll';
import { molbTopicRefs } from '../data/seed/notes/molbRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { burstMean, errExp, haldane, isoforms, mrnaSS, replTime, tailTime, tmMD } from '../bench/specs/molb1';
import { silencingLeft, autoSS, ctShift, errorFree, foldRep, noStop, proteinSS, retained, uncovered } from '../bench/specs/molb2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'molb' && n.childIds.length === 0);

describe('the Molecular Biology subject', () => {
  it('has 17 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(17);
    expect(MOLB_NOTES.length).toBe(17);
    const course = COURSE_BY_ID['molecular-biology'];
    expect(course.subjectId).toBe('molb');
    expect(course.outline).toHaveLength(8);
  });

  it('cites a named section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = molbTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of MOLB_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('molb-')).map((b) => b.id));
    expect(ids.size).toBe(17);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(silencingLeft(95.4993)).toBeCloseTo(10, 2);
    expect(tmMD(50.49)).toBeCloseTo(90, 2);
    expect(replTime(958.3)).toBeCloseTo(40, 2);
    expect(errExp(99)).toBeCloseTo(9, 9);
    expect(haldane(34.66)).toBeCloseTo(25, 2);
    expect(mrnaSS(4.621)).toBeCloseTo(20, 2);
    expect(burstMean(0.3)).toBeCloseTo(50, 9);
    expect(tailTime(30)).toBeCloseTo(6, 9);
    expect(isoforms(6)).toBe(64);
    expect(noStop(47.96)).toBeCloseTo(10, 2);
    expect(errorFree(3.465)).toBeCloseTo(50, 1);
    expect(foldRep(6.016)).toBeCloseTo(1000, 0);
    expect(autoSS(159.12)).toBeCloseTo(300, 1);
    expect(retained(99.654)).toBeCloseTo(50, 0);
    expect(proteinSS(40.04)).toBeCloseTo(100, 1);
    expect(ctShift(93.07)).toBeCloseTo(3.5, 3);
    expect(uncovered(6.908)).toBeCloseTo(0.1, 3);
  });
});

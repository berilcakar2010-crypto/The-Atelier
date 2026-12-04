import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { PLA_NOTES } from '../data/seed/notes/plaAll';
import { plaTopicRefs } from '../data/seed/notes/plaRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { betaAt, cycloF, debyeLen, exbDrift, lossCone, plasmaAtm, plasmaF } from '../bench/specs/pla1';
import { alfvenV, critDensity, landauRate, meanSpeed, qEdge, tripleProd } from '../bench/specs/pla2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'pla' && n.childIds.length === 0);

describe('the Plasma Physics subject', () => {
  it('has 13 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(13);
    expect(PLA_NOTES.length).toBe(13);
    const course = COURSE_BY_ID['plasma-physics'];
    expect(course.subjectId).toBe('pla');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named chapter (and section where read) of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = plaTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of PLA_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('pla-')).map((b) => b.id));
    expect(ids.size).toBe(13);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(debyeLen(1)).toBeCloseTo(23.51, 2);
    expect(plasmaF(1)).toBeCloseTo(8.979, 3);
    expect(cycloF(1)).toBeCloseTo(27.99, 2);
    expect(exbDrift(5000)).toBe(10000);
    expect(lossCone(4)).toBeCloseTo(30, 10);
    expect(plasmaAtm(3.1621)).toBeCloseTo(1, 4);
    expect(betaAt(5)).toBeCloseTo(0.0322, 4);
    expect(critDensity(28.393)).toBeCloseTo(1, 4);
    expect(alfvenV(1)).toBeCloseTo(2.181, 3);
    expect(meanSpeed(10)).toBeCloseTo(2.116, 3);
    expect(landauRate(0.3)).toBeCloseTo(0.02, 4);
    expect(tripleProd(2)).toBeCloseTo(3, 12);
    expect(qEdge(15)).toBeCloseTo(1.14, 2);
  });
});

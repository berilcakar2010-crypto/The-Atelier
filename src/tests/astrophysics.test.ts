import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { APH_NOTES } from '../data/seed/notes/aphAll';
import { aphTopicRefs } from '../data/seed/notes/aphRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { lifetime, pulsarB, thermalSpeed, transmitted, virialT, wdRadius } from '../bench/specs/aph1';
import { apparentSpeed, eddington, flatMass, jeansMass, relaxCrossings, stromgren } from '../bench/specs/aph2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'aph' && n.childIds.length === 0);

describe('the Astrophysics subject', () => {
  it('has 12 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(12);
    expect(APH_NOTES.length).toBe(12);
    const course = COURSE_BY_ID['astrophysics'];
    expect(course.subjectId).toBe('aph');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named chapter and section of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = aphTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of APH_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('aph-')).map((b) => b.id));
    expect(ids.size).toBe(12);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(transmitted(Math.log(10))).toBeCloseTo(10, 6);
    expect(thermalSpeed(6060.83)).toBeCloseTo(10, 4);
    expect(virialT(0.27755)).toBeCloseTo(10, 3);
    expect(lifetime(10 ** 0.4)).toBeCloseTo(1, 6);
    expect(wdRadius(1.1519)).toBeCloseTo(7000, 0);
    expect(pulsarB(9.765625)).toBeCloseTo(1, 6);
    expect(stromgren(4.0009)).toBeCloseTo(5, 3);
    expect(jeansMass(28.8755)).toBeCloseTo(1, 4);
    expect(flatMass(8.8875)).toBeCloseTo(10, 3);
    expect(relaxCrossings(7093.55)).toBeCloseTo(100, 3);
    expect(eddington(0.79505)).toBeCloseTo(1, 4);
    expect(apparentSpeed(0.980837)).toBeCloseTo(5, 3);
  });
});

import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { PP_NOTES } from '../data/seed/notes/ppAll';
import { ppTopicRefs } from '../data/seed/notes/ppRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { chiMix, diphotonM, fixedSqrtS, omegaMass, protonDecays, tauLife, wMass } from '../bench/specs/pp1';
import { alphaS, asimovZ, cherenkovDeg, enclosed, etaOf, survival } from '../bench/specs/pp2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'pp' && n.childIds.length === 0);

describe('the Particle Physics subject', () => {
  it('has 13 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(13);
    expect(PP_NOTES.length).toBe(13);
    const course = COURSE_BY_ID['particle-physics'];
    expect(course.subjectId).toBe('pp');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named chapter (and section where read) of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = ppTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of PP_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('pp-')).map((b) => b.id));
    expect(ids.size).toBe(13);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(diphotonM(77.3644)).toBeCloseTo(125, 3);
    expect(fixedSqrtS(212.2195)).toBeCloseTo(20, 4);
    expect(omegaMass(146.8167)).toBeCloseTo(1672.45, 2);
    expect(protonDecays(71.8)).toBeCloseTo(1, 3);
    expect(tauLife(1.7778)).toBeCloseTo(2.903, 3);
    expect(wMass(0.2232)).toBeCloseTo(80.37, 2);
    expect(chiMix(1 / 1.517)).toBeCloseTo(0.25, 10);
    expect(alphaS(318.33)).toBeCloseTo(0.1, 5);
    expect(etaOf(9.3852)).toBeCloseTo(2.5, 4);
    expect(cherenkovDeg(1.1547)).toBeCloseTo(30, 2);
    expect(asimovZ(54.0128)).toBeCloseTo(5, 4);
    expect(survival(247.955)).toBeCloseTo(0.5, 4);
    expect(enclosed(8.8864)).toBeCloseTo(1, 4);
  });
});

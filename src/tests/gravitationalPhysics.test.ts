import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { GRP_NOTES } from '../data/seed/notes/grpAll';
import { grpTopicRefs } from '../data/seed/notes/grpRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { armChange, chirpMass, crabH0, delayMs, shotNoise, strainAt } from '../bench/specs/grp1';
import { bhEntropy, deflection, hawkingT, irreducible, pbDecay, ringdown } from '../bench/specs/grp2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'grp' && n.childIds.length === 0);

describe('the Gravitational Physics subject', () => {
  it('has 12 topics in four units, matching the catalog outline', () => {
    expect(topics.length).toBe(12);
    expect(GRP_NOTES.length).toBe(12);
    const course = COURSE_BY_ID['gravitational-physics'];
    expect(course.subjectId).toBe('grp');
    expect(course.outline).toHaveLength(4);
  });

  it('cites a named chapter or section of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = grpTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of GRP_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('grp-')).map((b) => b.id));
    expect(ids.size).toBe(12);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(chirpMass(1.4, 1.4)).toBeCloseTo(1.2188, 4);
    expect(chirpMass(1.4, 0.94959)).toBeCloseTo(1, 4);
    expect(strainAt(48.817)).toBeCloseTo(1, 4);
    expect(crabH0(52.776)).toBeCloseTo(10, 3);
    expect(armChange(6)).toBeCloseTo(1.5, 9);
    expect(shotNoise(400)).toBeCloseTo(0.5, 9);
    expect(delayMs(45.648)).toBeCloseTo(7, 3);
    expect(irreducible(0.96)).toBeCloseTo(0.8, 6);
    expect(bhEntropy(30.8693)).toBeCloseTo(1, 4);
    expect(hawkingT(4.5019)).toBeCloseTo(2.725, 4);
    expect(deflection(0.94115)).toBeCloseTo(1.7, 4);
    expect(pbDecay(13.1164)).toBeCloseTo(1, 4);
    expect(ringdown(48.2922)).toBeCloseTo(250, 2);
  });
});

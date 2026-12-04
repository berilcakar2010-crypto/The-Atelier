import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { AMP_NOTES } from '../data/seed/notes/ampAll';
import { ampTopicRefs } from '../data/seed/notes/ampRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { duaneHunt, landeGap, photonEv, radioMHz, sgDeflect, starkMeV, zeemanUeV } from '../bench/specs/amp1';
import { coLine, coulombEv, dopplerHa, hclWave, morseHw, stimRatio } from '../bench/specs/amp2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'amp' && n.childIds.length === 0);

describe('the Atomic & Molecular Physics subject', () => {
  it('has 13 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(13);
    expect(AMP_NOTES.length).toBe(13);
    const course = COURSE_BY_ID['atomic-molecular-physics'];
    expect(course.subjectId).toBe('amp');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named chapter and section of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = ampTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”, sections? \d+\.\d+ “/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of AMP_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('amp-')).map((b) => b.id));
    expect(ids.size).toBe(13);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(photonEv(1239.84 / 3.4015)).toBeCloseTo(3.4015, 12);
    expect(radioMHz(2.998e4 / 1420.406)).toBeCloseTo(1420.406, 9);
    expect(sgDeflect(1000) / sgDeflect(500)).toBeCloseTo(2, 12);
    expect(landeGap(5)).toBe(10);
    expect(duaneHunt(24.7968)).toBeCloseTo(0.05, 9);
    expect(zeemanUeV(1)).toBeCloseTo(57.88, 9);
    expect(starkMeV(12.598)).toBeCloseTo(2, 3);
    expect(coulombEv(1.44 / 1.53)).toBeCloseTo(1.53, 12);
    expect(morseHw(1.94)).toBeCloseTo(0.5446, 3);
    expect(coLine(0.1128)).toBeCloseTo(115.9, 0);
    expect(hclWave(516)).toBeCloseTo(2990, -1);
    expect(stimRatio(0.123984 / (8.617e-5 * Math.LN2))).toBeCloseTo(1, 12);
    expect(dopplerHa(10000)).toBeGreaterThan(dopplerHa(5000));
  });
});

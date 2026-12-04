import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { NP_NOTES } from '../data/seed/notes/npAll';
import { npTopicRefs } from '../data/seed/notes/npRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { alphaK, c14Left, gamowPeak, he4Binding, hwShell, nAlphaExcess, radiusFm } from '../bench/specs/np1';
import { alphaS, fermiPs, fixedSqrtS, forceRatio, muProton, ppSqrtS, yukawaFm } from '../bench/specs/np2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'np' && n.childIds.length === 0);

describe('the Nuclear & Particle Physics subject', () => {
  it('has 14 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(NP_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['nuclear-particle-physics'];
    expect(course.subjectId).toBe('np');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named chapter (and section where read) of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = npTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of NP_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('np-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(radiusFm(125)).toBeCloseTo(6, 12);
    expect(he4Binding(4.002603)).toBeCloseTo(28.296, 3);
    expect(hwShell(64)).toBeCloseTo(10.25, 12);
    expect(c14Left(5730)).toBeCloseTo(50, 12);
    expect(alphaK(5 * 226 / 222)).toBeCloseTo(5, 12);
    expect(nAlphaExcess(1.19231 * (1 + 4.002603 / 14.003074))).toBeCloseTo(0, 12);
    expect(gamowPeak(Math.sqrt((4 * 8000) / 1182.4))).toBeCloseTo(20, 9);
    expect(yukawaFm(197.327 / 2)).toBeCloseTo(2, 12);
    expect(forceRatio(1.8592)).toBeCloseTo(1, 3);
    expect(fixedSqrtS((100 - 2 * 0.938272 ** 2) / (2 * 0.938272))).toBeCloseTo(10, 9);
    expect(ppSqrtS(0)).toBeCloseTo(2 * 938.272, 9);
    expect(muProton(938.272 / 2.793)).toBeCloseTo(2.793, 12);
    expect(alphaS(91.188)).toBeCloseTo(0.118, 12);
    expect(fermiPs(0.1056584) / 1e6).toBeCloseTo(2.187, 3);
  });
});

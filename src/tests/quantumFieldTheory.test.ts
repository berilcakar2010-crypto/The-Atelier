import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { QFT_NOTES } from '../data/seed/notes/qftAll';
import { qftTopicRefs } from '../data/seed/notes/qftRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { casimirP, compton, lifetime, mandelT, occupation, pairings, waveEnergy, yukawaF } from '../bench/specs/qft1';
import { alphaS, electronE, fermiStates, muPairNb, phi6Dim } from '../bench/specs/qft2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'qft' && n.childIds.length === 0);

describe('the Quantum Field Theory subject', () => {
  it('has 13 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(13);
    expect(QFT_NOTES.length).toBe(13);
    const course = COURSE_BY_ID['quantum-field-theory'];
    expect(course.subjectId).toBe('qft');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a named chapter (and section where read) of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = qftTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of QFT_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('qft-')).map((b) => b.id));
    expect(ids.size).toBe(13);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(compton(139.57039)).toBeCloseTo(1.4138, 3);
    expect(waveEnergy(Math.SQRT1_2)).toBeCloseTo(1, 10);
    expect(casimirP(1000)).toBeCloseTo(1.3e-3, 4);
    expect(occupation(16.74)).toBeCloseTo(1, 2);
    expect(yukawaF(0.98)).toBeCloseTo(0.5, 2);
    expect(pairings(10)).toBe(945);
    expect(pairings(12)).toBe(10395);
    expect(mandelT(60)).toBeCloseTo(-1, 10);
    expect(lifetime(65.82)).toBeCloseTo(1, 3);
    expect(electronE(0.8596)).toBeCloseTo(1, 3);
    expect(fermiStates(5)).toBe(252);
    expect(muPairNb(10)).toBeCloseTo(0.8685, 3);
    expect(phi6Dim(3)).toBe(0);
    expect(phi6Dim(4)).toBe(-2);
    expect(alphaS(1000)).toBeCloseTo(0.0877, 3);
  });
});

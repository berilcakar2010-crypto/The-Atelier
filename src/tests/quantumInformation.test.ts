import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { QIN_NOTES } from '../data/seed/notes/qinAll';
import { qinTopicRefs } from '../data/seed/notes/qinRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { chshS, concurrence, cphaseC, entropy2, phaseP1, pOne, teleFid } from '../bench/specs/qin1';
import { bitFlipPL, groverP, keyRate, plobLog, qftGates, surfaceLog } from '../bench/specs/qin2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'qin' && n.childIds.length === 0);

describe('the Quantum Information subject', () => {
  it('has 13 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(13);
    expect(QIN_NOTES.length).toBe(13);
    const course = COURSE_BY_ID['quantum-information'];
    expect(course.subjectId).toBe('qin');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named chapter (and section where read) of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = qinTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of QIN_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('qin-')).map((b) => b.id));
    expect(ids.size).toBe(13);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(pOne(66.42)).toBeCloseTo(0.3, 3);
    expect(phaseP1(143.13)).toBeCloseTo(0.9, 3);
    expect(concurrence(15)).toBeCloseTo(0.5, 10);
    expect(chshS(45)).toBeCloseTo(2 * Math.SQRT2, 10);
    expect(entropy2(0.89)).toBeCloseTo(0.5, 3);
    expect(cphaseC(60)).toBeCloseTo(0.5, 10);
    expect(teleFid(0.625)).toBeCloseTo(0.75, 10);
    expect(groverP(25)).toBeCloseTo(0.9995, 4);
    expect(qftGates(20)).toBe(210);
    expect(bitFlipPL(0.1)).toBeCloseTo(0.028, 10);
    expect(surfaceLog(15)).toBe(-9);
    expect(keyRate(0.05)).toBeCloseTo(0.4272, 4);
    expect(plobLog(157.97)).toBeCloseTo(-3, 3);
  });
});

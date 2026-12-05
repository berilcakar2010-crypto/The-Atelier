import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { IMM_NOTES } from '../data/seed/notes/immAll';
import { immTopicRefs } from '../data/seed/notes/immRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { clearMin, feverFactor, heavyCombos, iggMicromolar, occupancy30, unmutatedPct } from '../bench/specs/imm1';
import { crossLinked, effectiveR, expandedCells, exported, nineMers, siblingMatch, titreAfter } from '../bench/specs/imm2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'imm' && n.childIds.length === 0);

describe('the Immunology subject', () => {
  it('has 13 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(13);
    expect(IMM_NOTES.length).toBe(13);
    const course = COURSE_BY_ID.immunology;
    expect(course.subjectId).toBe('imm');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = immTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of IMM_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic, the clinical ones included', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('imm-')).map((b) => b.id));
    expect(ids.size).toBe(13);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
    for (const id of ['imm-u6-6-1', 'imm-u6-6-2', 'imm-u6-6-3']) expect(ids.has(id), id).toBe(true);
  });

  it('states in the text that the clinical material is not advice for any individual', () => {
    for (const id of ['imm-u6-6-1', 'imm-u6-6-2', 'imm-u6-6-3']) {
      const note = IMM_NOTES.find((n) => n.id === id);
      expect(note?.core, id).toMatch(/not advice for any individual/);
    }
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(clearMin(1.5)).toBeCloseTo(6, 9);
    expect(feverFactor(40)).toBeCloseTo(1.231144, 5);
    expect(iggMicromolar(10)).toBeCloseTo(66.6667, 3);
    expect(occupancy30(10)).toBeCloseTo(75, 9);
    expect(heavyCombos(25)).toBe(6000);
    expect(unmutatedPct(0.001)).toBeCloseTo(6.0810, 3);
    expect(nineMers(300)).toBe(292);
    expect(expandedCells(Math.log2(1e4))).toBeCloseTo(1e6, 3);
    expect(titreAfter(105)).toBeCloseTo(160, 9);
    expect(effectiveR(800 / 9)).toBeCloseTo(1, 9);
    expect(crossLinked(1)).toBeCloseTo(5000, 9);
    expect(exported(2)).toBeCloseTo(1e6, 9);
    expect(siblingMatch(4)).toBeCloseTo(68.359375, 6);
  });
});

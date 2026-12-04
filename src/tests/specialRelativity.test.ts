import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { SR_NOTES } from '../data/seed/notes/srAll';
import { srTopicRefs } from '../data/seed/notes/srRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { addTo07, axisTilt, mmShift, muonRange, properTime, shipLength, simDt } from '../bench/specs/sr1';
import { boostT, dopplerNm, eBoost, electronK, normSq, pairMass, restEnergy } from '../bench/specs/sr2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'sr' && n.childIds.length === 0);

describe('the Special Relativity subject', () => {
  it('has 14 topics in four units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(SR_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['special-relativity'];
    expect(course.subjectId).toBe('sr');
    expect(course.outline).toHaveLength(4);
  });

  it('cites a named chapter of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = srTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”, (sections? \d+\.\d+|topics? “)/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of SR_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('sr-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    const c = 2.998e8;
    expect(mmShift((0.4 * 500e-9 * c * c) / (2 * 9e8))).toBeCloseTo(0.4, 12);
    const gb = (2e-6 * c) / 900;
    expect(simDt(gb / Math.sqrt(1 + gb * gb))).toBeCloseTo(2, 9);
    expect(axisTilt(Math.tan((20 * Math.PI) / 180))).toBeCloseTo(20, 9);
    const u = 5e3 / (c * 2.197e-6);
    expect(muonRange(u / Math.sqrt(1 + u * u))).toBeCloseTo(5, 9);
    expect(shipLength(Math.sqrt(3) / 2)).toBeCloseTo(50, 9);
    expect(addTo07(0.25 / 0.335)).toBeCloseTo(0.95, 12);
    expect(properTime(4)).toBeCloseTo(3, 12);
    const rho = (500 / 650) ** 2;
    expect(dopplerNm((1 - rho) / (1 + rho))).toBeCloseTo(500, 9);
    const g = 1 + 2 / 0.511;
    expect(electronK(Math.sqrt(1 - 1 / (g * g)))).toBeCloseTo(2, 9);
    expect(restEnergy(1e17 / (c * c))).toBeCloseTo(10, 9);
    expect(pairMass((Math.acos(1 - 134.98 ** 2 / 2e4) * 180) / Math.PI)).toBeCloseTo(134.98, 9);
    expect(boostT((120 - Math.sqrt(120 * 120 - 4 * 117 * 19)) / 234)).toBeCloseTo(9, 9);
    expect(normSq(6)).toBe(11);
    expect(eBoost(Math.sqrt(5) / 3)).toBeCloseTo(1500, 9);
  });
});

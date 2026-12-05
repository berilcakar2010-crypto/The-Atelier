import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { CMP_NOTES } from '../data/seed/notes/cmpAll';
import { cmpTopicRefs } from '../data/seed/notes/cmpRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { bccPeak, chainMax, cuDensity, drudeRho, einsteinC, fermiE, tbMass, zoneEdgeE } from '../bench/specs/cmp1';
import { builtIn, josephsonGHz, leadBc, meanFieldM, siLogNi, spinPolar } from '../bench/specs/cmp2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'cmp' && n.childIds.length === 0);

describe('the Condensed Matter Physics subject', () => {
  it('has 14 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(CMP_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['condensed-matter-physics'];
    expect(course.subjectId).toBe('cmp');
    expect(course.outline).toHaveLength(7);
  });

  it('cites a named chapter (and section where read) of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = cmpTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of CMP_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('cmp-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(cuDensity(3.615)).toBeCloseTo(8.93, 2);
    expect(bccPeak(2.8666)).toBeCloseTo(44.67, 2);
    expect(chainMax(10)).toBeCloseTo(2, 12);
    expect(einsteinC(240)).toBeCloseTo(0.9207, 4);
    expect(drudeRho(2.494)).toBeCloseTo(1.68, 3);
    expect(fermiE(8.47)).toBeCloseTo(7.03, 2);
    expect(zoneEdgeE(3)).toBeCloseTo(4.178, 3);
    expect(tbMass(1)).toBeCloseTo(0.4233, 4);
    expect(siLogNi(300)).toBeCloseTo(9.8245, 3);
    expect(builtIn(16)).toBeCloseTo(0.7143, 4);
    expect(spinPolar(5) * 2 / 2).toBeCloseTo(Math.tanh((9.2740100783e-24 * 5) / (1.380649e-23 * 2)), 12);
    expect(meanFieldM(0.5)).toBeCloseTo(0.9575, 4);
    expect(meanFieldM(1.1)).toBe(0);
    expect(leadBc(0)).toBeCloseTo(80.3, 12);
    expect(josephsonGHz(1)).toBeCloseTo(0.4836, 4);
  });
});

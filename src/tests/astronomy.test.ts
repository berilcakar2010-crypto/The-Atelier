import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { AST_NOTES } from '../data/seed/notes/astAll';
import { astTopicRefs } from '../data/seed/notes/astRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { coolLum, daughterRatio, diffLimit, earthOrbitHours, juneNoon, sunMag, teqEarthlike, wienPeak } from '../bench/specs/ast1';
import { depthPpm, dimFlux, galMass, hubbleTime, msLife, nsEscape } from '../bench/specs/ast2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'ast' && n.childIds.length === 0);

describe('the Astronomy subject', () => {
  it('has 14 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(AST_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['astronomy'];
    expect(course.subjectId).toBe('ast');
    expect(course.outline).toHaveLength(7);
  });

  it('cites a named chapter and section of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = astTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of AST_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('ast-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(earthOrbitHours(42164)).toBeCloseTo(23.934, 2);
    expect(juneNoon(63.44)).toBeCloseTo(50, 6);
    expect(wienPeak(7245)).toBeCloseTo(400, 6);
    expect(diffLimit(1.384)).toBeCloseTo(0.1, 3);
    expect(teqEarthlike(0.8696)).toBeCloseTo(273, 1);
    expect(daughterRatio(0.7312)).toBeCloseTo(0.5, 3);
    expect(sunMag(17.14)).toBeCloseTo(6, 3);
    expect(coolLum(86)).toBeCloseTo(1000, -1);
    expect(msLife(2.512)).toBeCloseTo(1, 3);
    expect(nsEscape(16.54)).toBeCloseTo(0.5, 4);
    expect(galMass(16.26)).toBeCloseTo(2, 2);
    expect(hubbleTime(70.86)).toBeCloseTo(13.8, 2);
    expect(depthPpm(3.4531)).toBeCloseTo(1000, 0);
    expect(dimFlux(0.2)).toBeCloseTo(1, 10);
  });
});

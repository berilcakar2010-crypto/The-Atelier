import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { DG_NOTES } from '../data/seed/notes/dgAll';
import { dgTopicRefs } from '../data/seed/notes/dgRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { catenaryLength, helixTorsion, mercatorScale, parabolaKappa, rectArea, torusArea } from '../bench/specs/dg1';
import { cylinderGeodesic, dirDeriv, eulerKappa, foucault, geodesicCircle, hypVertical, riemannCount, sphereAngleSum, stereo, torusK } from '../bench/specs/dg2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'dg' && n.childIds.length === 0);

describe('the Differential Geometry subject', () => {
  it('has 18 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(18);
    expect(DG_NOTES.length).toBe(18);
    const course = COURSE_BY_ID['differential-geometry'];
    expect(course.subjectId).toBe('dg');
    expect(course.outline).toHaveLength(5);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(18);
  });

  it('cites a section or chapter for every topic, over https', () => {
    for (const t of topics) {
      const refs = dgTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      expect(refs[0].title, t.id).toMatch(/§\d\.\d|chapter “/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of DG_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('dg-')).map((b) => b.id));
    expect(ids.size).toBe(18);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(catenaryLength(Math.asinh(1))).toBeCloseTo(1, 12);
    expect(parabolaKappa(0)).toBe(2);
    expect(helixTorsion(1)).toBe(0.5);
    expect(rectArea(1)).toBe(1);
    expect(torusArea(2 / Math.PI)).toBeCloseTo(16 * Math.PI, 10);
    expect(mercatorScale(60)).toBeCloseTo(2, 12);
    expect(eulerKappa(45)).toBeCloseTo(4, 12);
    expect(torusK(90)).toBeCloseTo(0, 12);
    expect(geodesicCircle(1)).toBeCloseTo(2 * Math.PI * Math.sin(1), 12);
    expect(geodesicCircle(0)).toBeCloseTo(2 * Math.PI, 12);
    expect(geodesicCircle(-1)).toBeCloseTo(2 * Math.PI * Math.sinh(1), 12);
    expect(cylinderGeodesic(2 * Math.PI * Math.sqrt(3))).toBeCloseTo(4 * Math.PI, 12);
    expect(sphereAngleSum(Math.PI / 2)).toBeCloseTo(270, 12);
    expect(stereo((Math.asin(0.8) * 180) / Math.PI)).toBeCloseTo(3, 12);
    expect(dirDeriv((Math.atan2(2, -4) * 180) / Math.PI)).toBeCloseTo(0, 12);
    expect(hypVertical(Math.E ** 2)).toBeCloseTo(2, 12);
    expect(foucault(30)).toBeCloseTo(180, 12);
    expect([2, 3, 4].map(riemannCount)).toEqual([1, 6, 20]);
  });
});

import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { COS_NOTES } from '../data/seed/notes/cosAll';
import { cosTopicRefs } from '../data/seed/notes/cosRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { cmbTemp, flatQ0, hubbleBeta, multipole, npRatio, peakMm, scaleAt } from '../bench/specs/cos1';
import { accelZ, baoAngle, deltaToday, flatAge, haloMass } from '../bench/specs/cos2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'cos' && n.childIds.length === 0);

describe('the Cosmology subject', () => {
  it('has 12 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(12);
    expect(COS_NOTES.length).toBe(12);
    const course = COURSE_BY_ID['cosmology'];
    expect(course.subjectId).toBe('cos');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a named chapter and section of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = cosTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”(, sections? \d+\.\d+ “.+”)?$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of COS_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('cos-')).map((b) => b.id));
    expect(ids.size).toBe(12);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(hubbleBeta(428.3)).toBeCloseTo(0.1, 4);
    expect(flatQ0(2 / 3)).toBeCloseTo(0, 10);
    expect(scaleAt(4)).toBeCloseTo(0.2, 10);
    expect(npRatio(0.7216)).toBeCloseTo(1 / 6, 4);
    expect(cmbTemp(1099.7)).toBeCloseTo(3000, 0);
    expect(peakMm(2.8978)).toBeCloseTo(1, 6);
    expect(multipole(0.9)).toBeCloseTo(200, 6);
    expect(haloMass(88.875)).toBeCloseTo(1, 4);
    expect(accelZ(0.6279)).toBeCloseTo(0.5, 3);
    expect(flatAge(0.3147)).toBeCloseTo(13.8, 2);
    expect(flatAge(0.3, 70)).toBeCloseTo(13.47, 2);
    expect(deltaToday(1.531)).toBeCloseTo(1.686, 3);
    expect(baoAngle(1.419)).toBeCloseTo(2, 3);
    expect(baoAngle(0.5)).toBeCloseTo(4.46, 2);
  });
});

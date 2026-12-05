import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { CBIO_NOTES } from '../data/seed/notes/cbioAll';
import { cbioTopicRefs } from '../data/seed/notes/cbioRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { caCost, capSteps, chanCurrent, ecoliConc, helixLength, nucleusShare, rcf, rmsDisp, vesArea, vesicleLipids } from '../bench/specs/cbio1';
import { actinRate, apoptoticShare, campConc, daughterDiam, detectYears, growLength, hillRatio, kinesinSpeed, mitoticFraction, occupancy } from '../bench/specs/cbio2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'cbio' && n.childIds.length === 0);

describe('the Cell Biology subject', () => {
  it('has 20 topics in six units, matching the catalog outline', () => {
    expect(topics.length).toBe(20);
    expect(CBIO_NOTES.length).toBe(20);
    const course = COURSE_BY_ID['cell-biology'];
    expect(course.subjectId).toBe('cbio');
    expect(course.outline).toHaveLength(6);
  });

  it('cites a named section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = cbioTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of CBIO_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('cbio-')).map((b) => b.id));
    expect(ids.size).toBe(20);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(ecoliConc(946)).toBeCloseTo(1, 2);
    expect(rcf(9457.6)).toBeCloseTo(10000, -1);
    expect(nucleusShare(7.8159)).toBeCloseTo(5, 2);
    expect(vesicleLipids(106.588)).toBeCloseTo(100, 1);
    expect(helixLength(20)).toBeCloseTo(3, 9);
    expect(rmsDisp(0.625)).toBeCloseTo(5, 9);
    expect(chanCurrent(100)).toBeCloseTo(2, 9);
    expect(caCost(0.0343)).toBeCloseTo(40, 1);
    expect(vesArea(56.419)).toBeCloseTo(10000, -1);
    expect(capSteps(1592)).toBeCloseTo(0.5, 3);
    expect(actinRate(4.431)).toBeCloseTo(50, 1);
    expect(growLength(0.3)).toBeCloseTo(5, 9);
    expect(kinesinSpeed(83.333)).toBeCloseTo(0.5, 4);
    expect(occupancy(8)).toBeCloseTo(0.8, 9);
    expect(campConc(602.2)).toBeCloseTo(1, 4);
    expect(hillRatio(2.7302)).toBeCloseTo(5, 2);
    expect(mitoticFraction(1.6893)).toBeCloseTo(5, 2);
    expect(daughterDiam(12.599)).toBeCloseTo(10, 3);
    expect(detectYears(60.8751)).toBeCloseTo(5, 4);
    expect(apoptoticShare(2.4)).toBeCloseTo(0.1, 9);
  });
});

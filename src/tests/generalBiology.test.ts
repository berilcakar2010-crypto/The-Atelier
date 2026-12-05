import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { GBIO_NOTES } from '../data/seed/notes/gbioAll';
import { gbioTopicRefs } from '../data/seed/notes/gbioRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { c14Left, cubeRatio, mmFraction, photonEV, proteinMass, resolution, stdErr, sucrosePsi } from '../bench/specs/gbio1';
import { atLeastOne, carriers, doubling, flowRatio, jukesCantor, kleiber, replTime, topShare } from '../bench/specs/gbio2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'gbio' && n.childIds.length === 0);

describe('the General Biology subject', () => {
  it('has 16 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(16);
    expect(GBIO_NOTES.length).toBe(16);
    const course = COURSE_BY_ID['general-biology'];
    expect(course.subjectId).toBe('gbio');
    expect(course.outline).toHaveLength(8);
  });

  it('cites a named section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = gbioTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of GBIO_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('gbio-')).map((b) => b.id));
    expect(ids.size).toBe(16);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(stdErr(64)).toBeCloseTo(0.5, 9);
    expect(cubeRatio(12)).toBeCloseTo(0.5, 9);
    expect(c14Left(19035)).toBeCloseTo(10, 2);
    expect(proteinMass(500)).toBeCloseTo(55, 9);
    expect(resolution(1.1)).toBeCloseTo(250, 6);
    expect(sucrosePsi(0.20386)).toBeCloseTo(-0.5, 3);
    expect(mmFraction(18)).toBeCloseTo(0.9, 9);
    expect(photonEV(496)).toBeCloseTo(2.5, 2);
    expect(atLeastOne(8)).toBeGreaterThan(0.89);
    expect(replTime(958.33)).toBeCloseTo(40, 2);
    expect(carriers(0.052786)).toBeCloseTo(0.1, 4);
    expect(jukesCantor(0.36494)).toBeCloseTo(0.5, 4);
    expect(flowRatio(1.7783)).toBeCloseTo(10, 2);
    expect(kleiber(5.2276)).toBeCloseTo(10, 3);
    expect(doubling(0.09902)).toBeCloseTo(7, 3);
    expect(topShare(0.21544)).toBeCloseTo(1, 3);
  });
});

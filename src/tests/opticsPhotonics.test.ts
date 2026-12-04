import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { OPT_NOTES } from '../data/seed/notes/optAll';
import { optTopicRefs } from '../data/seed/notes/optRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { fieldOf, fringeMm, imageDist, michelsonN, refractGlass, soapPeak, teleMag, twoWave } from '../bench/specs/opt1';
import { brewster, firstMin, g1g2, gratingAngle, HC_EV_NM, ledNm, malus, photonEv, quartzWaves, vNumber } from '../bench/specs/opt2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'opt' && n.childIds.length === 0);

describe('the Optics & Photonics subject', () => {
  it('has 17 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(17);
    expect(OPT_NOTES.length).toBe(17);
    const course = COURSE_BY_ID['optics-photonics'];
    expect(course.subjectId).toBe('opt');
    expect(course.outline).toHaveLength(7);
  });

  it('cites a named chapter or section of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = optTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/(chapter|section) \d+(\.\d+)? “.+”/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of OPT_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('opt-')).map((b) => b.id));
    expect(ids.size).toBe(17);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(HC_EV_NM).toBeCloseTo(1240, 0);
    expect(refractGlass((Math.asin(1.5 * Math.sin((25 * Math.PI) / 180)) * 180) / Math.PI)).toBeCloseTo(25, 9);
    expect(imageDist(40 / 3)).toBeCloseTo(40, 9);
    expect(teleMag(2)).toBeCloseTo(60, 12);
    expect(fieldOf(0.5 * 2.998e8 * 8.854e-12 * 1e6)).toBeCloseTo(1000, 9);
    expect(twoWave(120)).toBeCloseTo(1, 9);
    expect(fringeMm(0.47475)).toBeCloseTo(2, 9);
    expect(soapPeak(600 / 5.32)).toBeCloseTo(600, 9);
    expect(michelsonN(158.2)).toBeCloseTo(500, 9);
    expect(firstMin(0.633 / Math.sin(Math.PI / 180))).toBeCloseTo(1, 9);
    expect(gratingAngle(Math.sin((25 * Math.PI) / 180) / 650e-6)).toBeCloseTo(25, 9);
    expect(malus(60)).toBeCloseTo(0.25, 12);
    expect(brewster(Math.sqrt(3))).toBeCloseTo(60, 9);
    expect(quartzWaves((0.5 * 0.532) / 0.0092)).toBeCloseTo(0.5, 12);
    expect(photonEv(HC_EV_NM / 2.33)).toBeCloseTo(2.33, 12);
    expect(g1g2(1 - Math.SQRT1_2)).toBeCloseTo(0.5, 12);
    expect(vNumber((2.405 * 1.31) / (2 * Math.PI * 0.12))).toBeCloseTo(2.405, 12);
    expect(ledNm(HC_EV_NM / 650)).toBeCloseTo(650, 9);
  });
});

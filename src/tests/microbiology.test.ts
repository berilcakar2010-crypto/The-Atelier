import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { MICRO_NOTES } from '../data/seed/notes/microAll';
import { microTopicRefs } from '../data/seed/notes/microRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { carriage, chemostatGen, generations, mutantChance, pctOfAerobic, resolveNm, survivingPct, svRatio } from '../bench/specs/micro1';
import { compaction, effSpecies, genToFall, herdPct, infectPct, residenceMy, uninfected } from '../bench/specs/micro2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'micro' && n.childIds.length === 0);

describe('the Microbiology subject', () => {
  it('has 15 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(15);
    expect(MICRO_NOTES.length).toBe(15);
    const course = COURSE_BY_ID.microbiology;
    expect(course.subjectId).toBe('micro');
    expect(course.outline).toHaveLength(7);
  });

  it('cites a named section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = microTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of MICRO_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic, the clinical ones included', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('micro-')).map((b) => b.id));
    expect(ids.size).toBe(15);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
    expect(ids.has('micro-u6-6-3')).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(svRatio(0.5)).toBeCloseTo(12, 9);
    expect(resolveNm(5 / 3)).toBeCloseTo(150, 9);
    expect(generations(30)).toBeCloseTo(20, 9);
    expect(survivingPct(60)).toBeCloseTo(0.1, 9);
    expect(pctOfAerobic(19)).toBeCloseTo(50, 9);
    expect(chemostatGen(Math.LN2)).toBeCloseTo(60, 9);
    expect(mutantChance(1.19829)).toBeCloseTo(95, 3);
    expect(carriage(3)).toBeCloseTo(81, 9);
    expect(compaction(50)).toBeCloseTo(283.33, 1);
    expect(uninfected(4.60517)).toBeCloseTo(1, 4);
    expect(infectPct(3321.93)).toBeCloseTo(90, 4);
    expect(herdPct(5)).toBeCloseTo(80, 9);
    expect(genToFall(0.0236942)).toBeCloseTo(100, 2);
    expect(effSpecies(0.5)).toBeCloseTo(4, 9);
    expect(residenceMy(200)).toBeCloseTo(20, 9);
  });
});

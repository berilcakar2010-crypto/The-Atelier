import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { GGEN_NOTES } from '../data/seed/notes/ggenAll';
import { ggenTopicRefs } from '../data/seed/notes/ggenRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { affectedPerMillion, atLeastOne, chiSplit, driftH, femaleShare, hetShare, interference, response, vGenetic } from '../bench/specs/ggen1';
import { bonf, ppv, contigs, density, drive5, exactHits, seenDiff } from '../bench/specs/ggen2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'ggen' && n.childIds.length === 0);

describe('the Genetics & Genomics subject', () => {
  it('has 16 topics in seven units, matching the catalog outline', () => {
    expect(topics.length).toBe(16);
    expect(GGEN_NOTES.length).toBe(16);
    const course = COURSE_BY_ID['genetics-genomics'];
    expect(course.subjectId).toBe('ggen');
    expect(course.outline).toHaveLength(7);
  });

  it('cites a named section of the source for every topic, over https', () => {
    for (const t of topics) {
      const refs = ggenTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of GGEN_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('ggen-')).map((b) => b.id));
    expect(ids.size).toBe(16);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(affectedPerMillion(50)).toBeCloseTo(100, 9);
    expect(ppv(99.901)).toBeCloseTo(50, 1);
    expect(atLeastOne(8)).toBeCloseTo(90, 1);
    expect(chiSplit(384)).toBeCloseTo(3.84, 9);
    expect(femaleShare(10)).toBeCloseTo(1, 9);
    expect(interference(15)).toBeCloseTo(0.25, 9);
    expect(vGenetic(2)).toBeCloseTo(10, 9);
    expect(response(0.4)).toBeCloseTo(6, 9);
    expect(hetShare(0.2764)).toBeCloseTo(40, 2);
    expect(driftH(72.385)).toBeCloseTo(0.25, 4);
    expect(density(2000)).toBeCloseTo(10, 9);
    expect(seenDiff(116.31)).toBeCloseTo(20, 3);
    expect(contigs(7.8725)).toBeCloseTo(100, 1);
    expect(bonf(20000)).toBeCloseTo(2.5, 9);
    expect(exactHits(8796)).toBeCloseTo(0.001, 7);
    expect(drive5(0.7039)).toBeCloseTo(0.5, 3);
  });
});

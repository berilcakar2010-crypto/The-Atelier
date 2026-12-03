import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { NT_NOTES } from '../data/seed/notes/ntAll';
import { ntTopicRefs } from '../data/seed/notes/ntRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { gcd, isPrime, lockHits, powMod, primePi, tau } from '../bench/specs/nt1';
import { ordMod, pellGap, sigma } from '../bench/specs/nt2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'nt' && n.childIds.length === 0);

describe('the Number Theory subject', () => {
  it('has 14 topics in four units, matching the catalog outline', () => {
    expect(topics.length).toBe(14);
    expect(NT_NOTES.length).toBe(14);
    const course = COURSE_BY_ID['number-theory'];
    expect(course.subjectId).toBe('nt');
    expect(course.outline).toHaveLength(4);
    expect(course.outline.flatMap((u) => u.topics)).toHaveLength(14);
  });

  it('cites a chapter of Raji for every topic, over https', () => {
    for (const t of topics) {
      const refs = ntTopicRefs(t.id);
      expect(refs[0].title, t.id).toMatch(/ch\. \d+/);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of NT_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('nt-')).map((b) => b.id));
    expect(ids.size).toBe(14);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(gcd(1071, 462)).toBe(21);
    expect(tau(48)).toBe(10);
    expect(primePi(100)).toBe(25);
    expect([91, 51, 87, 119].some(isPrime)).toBe(false);
    expect(lockHits(59)).toBe(3);
    expect(powMod(2, 10, 11)).toBe(1);
    expect([6, 28].map(sigma)).toEqual([12, 56]);
    expect([2, 6, 7, 11].map((g) => ordMod(g, 13))).toEqual([12, 12, 12, 12]);
    expect([2, 12].map(pellGap)).toEqual([1, 1]);
    expect(powMod(8, 27, 55)).toBe(2);
  });
});

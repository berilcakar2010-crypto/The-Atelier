import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { SM_NOTES } from '../data/seed/notes/smAll';
import { smTopicRefs } from '../data/seed/notes/smRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { aligned, boltzRatio, lnGamma, randomS, spinEntropy, threeLevelE, vrmsN2 } from '../bench/specs/sm1';
import { corr5, fdAbove, fermiE, gasT, isingM, mfM, relFluct, siteFill, wienPeak } from '../bench/specs/sm2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'sm' && n.childIds.length === 0);
const KEV = 8.617e-5;

describe('the Statistical Mechanics subject', () => {
  it('has 15 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(15);
    expect(SM_NOTES.length).toBe(15);
    const course = COURSE_BY_ID['statistical-mechanics'];
    expect(course.subjectId).toBe('sm');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a named chapter of a source for every topic, over https', () => {
    for (const t of topics) {
      const refs = smTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/chapter \d+ “.+”/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of SM_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('sm-')).map((b) => b.id));
    expect(ids.size).toBe(15);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('computes ln Γ accurately', () => {
    expect(lnGamma(101)).toBeCloseTo(363.73937555556347, 9);
    expect(Math.exp(lnGamma(6))).toBeCloseTo(120, 9);
  });

  it('puts the bench targets where the textbook answers are', () => {
    expect(spinEntropy(30)).toBeCloseTo(58.642, 3);
    expect(randomS(1e-20 / (1.381e-23 * Math.LN2))).toBeCloseTo(10, 9);
    expect(aligned((Math.atanh(0.8) * 1.381e-23) / 9.274e-24)).toBeCloseTo(0.9, 9);
    expect(boltzRatio(0.1 / (KEV * Math.LN10))).toBeCloseTo(0.1, 9);
    expect(threeLevelE(1)).toBeCloseTo(0.42479, 5);
    expect(vrmsN2((600 * 600 * 28 * 1.6605e-27) / (3 * 1.381e-23))).toBeCloseTo(600, 9);
    expect(gasT(103.575)).toBeCloseTo(500, 9);
    expect(relFluct(Math.log10(2 / 3e-6))).toBeCloseTo(1, 9);
    expect(siteFill(-0.2 + KEV * 300 * Math.log(3))).toBeCloseTo(0.75, 9);
    expect(fdAbove(0.1 / (KEV * Math.log(9)))).toBeCloseTo(0.1, 9);
    expect(wienPeak(4140)).toBeCloseTo(700, 9);
    expect(fermiE(8.47)).toBeCloseTo(7.03, 2);
    expect(corr5(Math.atanh(0.5 ** 0.2))).toBeCloseTo(0.5, 9);
    expect(mfM(0.5 / Math.atanh(0.5))).toBeCloseTo(0.5, 9);
    expect(mfM(1.2)).toBe(0);
    expect(isingM(0.75 ** 8)).toBeCloseTo(0.75, 12);
  });
});

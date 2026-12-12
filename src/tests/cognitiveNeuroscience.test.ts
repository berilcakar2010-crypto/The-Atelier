import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { COGN_NOTES } from '../data/seed/notes/cognAll';
import { cognTopicRefs } from '../data/seed/notes/cognRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { bonferroniZ, crawfordT, dPrimeFromFa, neglectAsymmetry, nyquistCpd, poolStages, searchRt16, sparseOverlap } from '../bench/specs/cogn1';
import { cowanK, dPrime2afc, diffusionError, hillMultiple, perGroupN, seOfD, surprisalBits, zipfTopHundred } from '../bench/specs/cogn2';
import { SDT, ddmRun, fmriRun, hrf, sdtRates, sdtRun } from '../practicals/experiments/cogn';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'cogn' && n.childIds.length === 0);

/** Clinical material is in scope, and every note that carries it states the same disclaimer verbatim. */
const CLINICAL = [
  'cogn-u1-1-2', 'cogn-u2-2-2', 'cogn-u3-3-1', 'cogn-u4-4-1', 'cogn-u4-4-2', 'cogn-u5-5-1',
  'cogn-u6-6-1', 'cogn-u7-7-1', 'cogn-u7-7-2', 'cogn-u8-8-1', 'cogn-u8-8-2',
];

describe('the Cognitive Neuroscience subject', () => {
  it('has 16 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(16);
    expect(COGN_NOTES.length).toBe(16);
    const course = COURSE_BY_ID['cognitive-neuroscience'];
    expect(course.subjectId).toBe('cogn');
    expect(course.outline).toHaveLength(8);
  });

  it('cites an open source for every topic, by numbered section or by chapter and named section, over https', () => {
    for (const t of topics) {
      const refs = cognTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/(section \d+\.\d+ “.+”|chapter \d+ “.+” section “.+”)$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('strips the markdown emphasis from the two chapter 6 section titles it quotes', () => {
    const titles = [...cognTopicRefs('cogn-u2-2-2'), ...cognTopicRefs('cogn-u3-3-1')].map((r) => r.title);
    expect(titles.some((x) => x.includes('section “Invariant Object Recognition in the What Pathway”'))).toBe(true);
    expect(titles.some((x) => x.includes('section “Spatial Attention and Neglect in the Where/How Pathway”'))).toBe(true);
    for (const x of titles) expect(x).not.toContain('*');
  });

  it('says where no source names the topic in a chapter or section title', () => {
    const noted = topics.filter((t) => cognTopicRefs(t.id).some((r) => /not named in a (chapter or )?section title/.test(r.note ?? '')));
    expect(noted.map((t) => t.id).sort()).toEqual(['cogn-u1-1-2', 'cogn-u3-3-2', 'cogn-u4-4-2', 'cogn-u6-6-2', 'cogn-u7-7-2', 'cogn-u8-8-1']);
  });

  it('states the clinical disclaimer verbatim wherever clinical material appears', () => {
    for (const n of COGN_NOTES) {
      const carries = n.core.includes('not advice for any individual');
      expect(carries, n.id).toBe(CLINICAL.includes(n.id));
    }
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of COGN_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('cogn-')).map((b) => b.id));
    expect(ids.size).toBe(16);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('puts the bench targets where the worked answers are', () => {
    expect(crawfordT(3)).toBeCloseTo(-4.8795003647, 9);
    expect(Math.abs(crawfordT(3) - -4.8795004)).toBeLessThan(0.0125);
    expect(bonferroniZ(50000)).toBeCloseTo(4.8916384812, 8);
    expect(Math.abs(bonferroniZ(50000) - 4.8916385)).toBeLessThan(0.0075);
    expect(nyquistCpd(0.5)).toBe(60);
    expect(poolStages(20)).toBeCloseTo(4.3219280949, 9);
    expect(Math.abs(poolStages(20) - 4.3219281)).toBeLessThan(0.0075);
    expect(neglectAsymmetry(2)).toBeCloseTo(0.8620689655, 9);
    expect(Math.abs(neglectAsymmetry(2) - 0.862069)).toBeLessThan(0.005);
    expect(searchRt16(25)).toBe(850);
    expect(sparseOverlap(100)).toBe(1);
    expect(dPrimeFromFa(0.16)).toBeCloseTo(1.9889157682, 9);
    expect(Math.abs(dPrimeFromFa(0.16) - 1.9889158)).toBeLessThan(0.005);
    expect(zipfTopHundred(50000)).toBeCloseTo(45.515273494, 8);
    expect(Math.abs(zipfTopHundred(50000) - 45.5152735)).toBeLessThan(0.075);
    expect(surprisalBits(0.02)).toBeCloseTo(5.6438561898, 9);
    expect(Math.abs(surprisalBits(0.02) - 5.6438562)).toBeLessThan(0.0075);
    expect(cowanK(0.85)).toBeCloseTo(5.6, 12);
    expect(diffusionError(1.6)).toBeCloseTo(38.2252125231, 8);
    expect(Math.abs(diffusionError(1.6) - 38.2252125)).toBeLessThan(0.075);
    expect(perGroupN(0.35)).toBeCloseTo(128.1449752547, 7);
    expect(Math.abs(perGroupN(0.35) - 128.1449753)).toBeLessThan(0.25);
    expect(seOfD(20)).toBeCloseTo(0.3180946566, 9);
    expect(Math.abs(seOfD(20) - 0.3180947)).toBeLessThan(0.001);
    expect(dPrime2afc(0.52)).toBeCloseTo(0.070927878, 8);
    expect(Math.abs(dPrime2afc(0.52) - 0.0709279)).toBeLessThan(0.001);
    expect(hillMultiple(0.95)).toBeCloseTo(2.0877976299, 9);
    expect(Math.abs(hillMultiple(0.95) - 2.0877976)).toBeLessThan(0.005);
  });

  it('keeps the quantitative relations internally consistent', () => {
    // The Bonferroni threshold depends on the voxel count only logarithmically.
    expect(bonferroniZ(200000)).toBeGreaterThan(bonferroniZ(50000));
    expect(bonferroniZ(200000) - bonferroniZ(50000)).toBeLessThan(0.3);
    // Cortical magnification falls by 27/7 between two and ten degrees.
    expect((8 / (1 + 2 / 0.8)) / (8 / (1 + 10 / 0.8))).toBeCloseTo(27 / 7, 10);
    // The Nyquist limit is inversely proportional to the lattice spacing.
    expect(nyquistCpd(0.5) / nyquistCpd(2.5)).toBeCloseTo(5, 10);
    // Sparse overlap falls as the square of the activity level.
    expect(sparseOverlap(200) / sparseOverlap(100)).toBeCloseTo(4, 10);
    // With the hit rate fixed at 0.84, a false alarm rate of 0.5 contributes nothing, so d′ halves exactly.
    expect(dPrimeFromFa(0.5)).toBeCloseTo(dPrimeFromFa(0.16) / 2, 6);
    // Surprisal is additive in bits, so halving a probability costs exactly one bit.
    expect(surprisalBits(0.01) - surprisalBits(0.02)).toBeCloseTo(1, 12);
    // Required sample size scales as the inverse square of the effect size.
    expect(perGroupN(0.35) / perGroupN(0.7)).toBeCloseTo(4, 10);
    // The standard error of d falls as the inverse square root of the sample size.
    expect(seOfD(20) / seOfD(80)).toBeCloseTo(2, 2);
    // A Hill exponent of four spans five to ninety-five per cent in a concentration ratio of 4.36.
    expect(hillMultiple(0.95) / hillMultiple(0.05)).toBeCloseTo(Math.sqrt(19), 12);
    // The haemodynamic response peaks at five seconds and undershoots to −8.9 % of its peak.
    let peakT = 0;
    let peak = 0;
    let trough = 0;
    for (let t = 0; t <= 32; t += 0.001) {
      const v = hrf(t);
      if (v > peak) {
        peak = v;
        peakT = t;
      }
      if (v < trough) trough = v;
    }
    expect(peakT).toBeCloseTo(5, 2);
    expect(trough / peak).toBeCloseTo(-0.0889106, 6);
  });

  it('runs the design-efficiency practical so that jitter helps monotonically at a fixed event count', () => {
    const runs = [0, 1, 2, 3.5].map((x) => fmriRun(x));
    expect(runs.map((r) => r.placed)).toEqual([140, 140, 140, 140]);
    expect(runs.map((r) => Number(r.eff.toFixed(6)))).toEqual([1.716203, 2.312208, 3.662567, 6.87643]);
    expect(runs.map((r) => Number(r.sd.toFixed(6)))).toEqual([0, 0.066487, 0.185122, 0.658902]);
    for (let i = 1; i < runs.length; i += 1) expect(runs[i].eff).toBeGreaterThan(runs[i - 1].eff);
    // The unjittered design is deterministic, so every realisation is identical.
    expect(runs[0].sd).toBeLessThan(1e-12);
    // The gain is a factor of four for a reordering of the same events.
    expect(runs[3].eff / runs[0].eff).toBeCloseTo(4.0067687, 6);
  });

  it('runs the criterion practical so that sensitivity is invariant while the hit rate collapses', () => {
    const runs = [-1, -0.5, 0, 0.5].map((x) => sdtRun(x));
    expect(runs.map((r) => Number(r.hit.toFixed(4)))).toEqual([95.9941, 89.435, 77.3373, 59.8706]);
    expect(runs.map((r) => Number(r.fa.toFixed(4)))).toEqual([59.8706, 40.1294, 22.6627, 10.565]);
    for (const r of runs) expect(r.dp).toBeCloseTo(SDT.dTrue, 5);
    expect(runs.map((r) => Number(r.bias.toFixed(3)))).toEqual([171.757, 138.423, 105.09, 71.757]);
    // Accuracy is non-monotone in the criterion at fixed sensitivity, peaking at the neutral point.
    expect(runs[2].acc).toBeGreaterThan(runs[1].acc);
    expect(runs[2].acc).toBeGreaterThan(runs[3].acc);
    expect(runs[1].acc).toBeCloseTo(runs[3].acc, 6);
    // Moving the criterion moves hits and false alarms in the same direction.
    for (let i = 1; i < runs.length; i += 1) {
      expect(runs[i].hit).toBeLessThan(runs[i - 1].hit);
      expect(runs[i].fa).toBeLessThan(runs[i - 1].fa);
    }
    // At the neutral criterion the two rates mirror each other exactly.
    const mid = sdtRates(0);
    expect(mid.h + mid.f).toBeCloseTo(1, 9);
  });

  it('runs the diffusion practical so that one parameter trades speed against accuracy', () => {
    const runs = [0.8, 1.2, 1.6, 2.4].map((x) => ddmRun(x));
    expect(runs.map((r) => Number(r.err.toFixed(5)))).toEqual([44.02864, 41.09596, 38.22521, 32.7393]);
    expect(runs.map((r) => Number(r.mdt.toFixed(6)))).toEqual([0.159236, 0.356162, 0.627989, 1.380856]);
    for (let i = 1; i < runs.length; i += 1) {
      expect(runs[i].err).toBeLessThan(runs[i - 1].err);
      expect(runs[i].mdt).toBeGreaterThan(runs[i - 1].mdt);
    }
    // Tripling the boundary buys eleven points of accuracy and costs a factor of 8.67 in time.
    expect(runs[0].err - runs[3].err).toBeCloseTo(11.2893368, 6);
    expect(runs[3].mdt / runs[0].mdt).toBeCloseTo(8.6717368, 6);
    // k is linear in the boundary separation and sets both outputs.
    expect(runs.map((r) => Number(r.k.toFixed(6)))).toEqual([0.24, 0.36, 0.48, 0.72]);
  });
});

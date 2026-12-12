import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { BPHY_NOTES } from '../data/seed/notes/bphyAll';
import { bphyTopicRefs } from '../data/seed/notes/bphyRefs';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';
import { bornKJ, coulombKT, debyeNm, kdNanomolar, meanHelixRun, tubeBendingKT } from '../bench/specs/bphy1';
import { KT_PN, localisationNm, motorVelocity, polymerisationForce, wlcForce } from '../bench/specs/bphy2';
import { STALL, chainRun, fjcExtension, gcExact, gcLinear, gcRun, goldenMin, motorRun } from '../practicals/experiments/bphy';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'bphy' && n.childIds.length === 0);

describe('the Biophysics subject', () => {
  it('has 10 topics in five units, matching the catalog outline', () => {
    expect(topics.length).toBe(10);
    expect(BPHY_NOTES.length).toBe(10);
    const course = COURSE_BY_ID['biophysics'];
    expect(course.subjectId).toBe('bphy');
    expect(course.outline).toHaveLength(5);
  });

  it('cites a numbered section of an open source for every topic, over https', () => {
    for (const t of topics) {
      const refs = bphyTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) {
        expect(ref.title, t.id).toMatch(/section \d+\.\d+ “.+”$/);
        expect(ref.url, t.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('reproduces the membrane source’s leading-zero section numbering as its pages show it', () => {
    const titles = bphyTopicRefs('bphy-u5-5-2').map((r) => r.title);
    expect(titles.some((x) => x.includes('section 5.07 “Single Molecule Tracking”'))).toBe(true);
  });

  it('says where neither source names the topic in a section title', () => {
    const noted = topics.filter((t) => bphyTopicRefs(t.id).some((r) => (r.note ?? '').includes('not named in a section title')));
    expect(noted.map((t) => t.id).sort()).toEqual(['bphy-u1-1-1', 'bphy-u3-3-1', 'bphy-u4-4-1', 'bphy-u5-5-2']);
  });

  it('asks six questions and two numeric guided steps per topic', () => {
    for (const n of BPHY_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      for (const c of n.checks ?? []) expect(Number.isFinite(c.num), n.id).toBe(true);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic', () => {
    const ids = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('bphy-')).map((b) => b.id));
    expect(ids.size).toBe(10);
    for (const t of topics) expect(ids.has(t.id), t.id).toBe(true);
  });

  it('uses one thermal energy everywhere', () => {
    expect(KT_PN).toBeCloseTo(4.1164049935, 10);
    // The practical and the bench agree bit for bit, so no number in the course is quoted at two values.
    expect(KT_PN).toBe(4.116404993500001);
    expect(STALL).toBeCloseTo(2.3695931937, 10);
  });

  it('puts the bench targets where the worked answers are', () => {
    expect(coulombKT(78.4)).toBeCloseTo(1.4297431687, 9);
    expect(Math.abs(coulombKT(78.4) - 1.4297432)).toBeLessThan(0.0125);
    expect(coulombKT(1)).toBeCloseTo(112.0918644295, 7);
    expect(debyeNm(150)).toBeCloseTo(0.7849553832, 9);
    expect(Math.abs(debyeNm(150) - 0.7849554)).toBeLessThan(0.003);
    expect(debyeNm(10)).toBeCloseTo(3.0401191266, 9);
    expect(meanHelixRun(1)).toBeCloseTo(31.6227766017, 9);
    expect(Math.abs(meanHelixRun(1) - 31.6227766)).toBeLessThan(0.1);
    expect(meanHelixRun(0.1)).toBeCloseTo(100, 10);
    expect(kdNanomolar(-40)).toBeCloseTo(98.2433553668, 7);
    expect(Math.abs(kdNanomolar(-40) - 98.2433554)).toBeLessThan(0.3);
    expect(tubeBendingKT(25)).toBeCloseTo(2513.2741228719, 7);
    expect(Math.abs(tubeBendingKT(25) - 2513.2741)).toBeLessThan(3);
    expect(bornKJ(0.2)).toBeCloseTo(169.2389822071, 7);
    expect(Math.abs(bornKJ(0.2) - 169.23898)).toBeLessThan(0.3);
    expect(motorVelocity(2)).toBeCloseTo(409.9291906214, 8);
    expect(Math.abs(motorVelocity(2) - 409.9292)).toBeLessThan(1.5);
    expect(polymerisationForce(10)).toBeCloseTo(3.5105084351, 9);
    expect(Math.abs(polymerisationForce(10) - 3.5105084)).toBeLessThan(0.015);
    expect(wlcForce(0.95)).toBeCloseTo(8.2904396569, 9);
    expect(Math.abs(wlcForce(0.95) - 8.2904397)).toBeLessThan(0.03);
    expect(localisationNm(400)).toBeCloseTo(7.5, 12);
    expect(Math.abs(localisationNm(400) - 7.5)).toBeLessThan(0.03);
  });

  it('keeps the biophysical relations internally consistent', () => {
    // Screening is exactly a division by the permittivity, and the Bjerrum length is where the energy is kBT.
    expect(coulombKT(1) / coulombKT(78.4)).toBeCloseTo(78.4, 10);
    // The Debye length scales as the inverse square root of ionic strength.
    expect(debyeNm(10) / debyeNm(150)).toBeCloseTo(Math.sqrt(15), 10);
    // Zimm–Bragg: the run length and the midpoint slope are both fixed by σ alone, in a ratio of four.
    expect(meanHelixRun(1) / 4).toBeCloseTo(7.9056941504, 9);
    // Each factor of ten in affinity is RT ln 10 = 5.71 kJ/mol.
    expect(kdNanomolar(-40) / kdNanomolar(-45.708)).toBeCloseTo(10, 2);
    // A tube's bending energy is inversely proportional to its radius, unlike a sphere's.
    expect(tubeBendingKT(25) / tubeBendingKT(50)).toBeCloseTo(2, 10);
    expect(tubeBendingKT(25)).toBeCloseTo((Math.PI * 20 * 1000) / 25, 9);
    // The Born energy goes as the inverse ionic radius.
    expect(bornKJ(0.2) / bornKJ(0.4)).toBeCloseTo(2, 10);
    // The motor stalls where the two rates cross, and is monotone in load below that.
    expect(motorVelocity(STALL)).toBeCloseTo(0, 8);
    expect(motorVelocity(0)).toBe(800 - 8);
    expect(motorVelocity(1)).toBeGreaterThan(motorVelocity(2));
    // Polymerisation force is logarithmic, so doubling the concentration adds kT/δ·ln2.
    expect(polymerisationForce(20) - polymerisationForce(10)).toBeCloseTo((KT_PN / 2.7) * Math.log(2), 12);
    // The worm-like chain diverges as the inverse square of the remaining extension.
    expect(wlcForce(0.95) / wlcForce(0.5)).toBeGreaterThan(70);
    // Precision costs photons quadratically.
    expect(localisationNm(1600)).toBeCloseTo(localisationNm(400) / 2, 12);
  });

  it('runs the double-layer practical so that linearising gets steadily worse', () => {
    const runs = [10, 25, 50, 100].map((x) => gcRun(x));
    expect(runs.map((r) => Number(r.maxrel.toFixed(6)))).toEqual([0.315404, 1.964779, 7.768305, 29.732299]);
    expect(runs.map((r) => Number(r.sigma.toFixed(6)))).toEqual([1.006324, 1.03992, 1.165443, 1.762102]);
    for (let i = 1; i < runs.length; i += 1) {
      expect(runs[i].maxrel).toBeGreaterThan(runs[i - 1].maxrel);
      expect(runs[i].sigma).toBeGreaterThan(runs[i - 1].sigma);
    }
    // The two expressions agree at the surface by construction, which is why the test is over the profile.
    expect(gcExact(100, 0)).toBeCloseTo(gcLinear(100, 0), 9);
    // The linearisation overestimates at every distance, so the error is one-sided.
    for (const p of [25, 50, 100]) for (const kx of [0.5, 1, 2, 3]) expect(gcLinear(p, kx)).toBeGreaterThan(gcExact(p, kx));
  });

  it('runs the chain practical so that the wrong model is biased low and does not recover', () => {
    const runs = [50, 70, 85, 95].map((x) => chainRun(x));
    expect(runs.map((r) => Number(r.lp.toFixed(6)))).toEqual([39.739539, 35.623196, 34.283532, 34.220257]);
    expect(runs.map((r) => Number(r.bias.toFixed(5)))).toEqual([-20.52092, -28.75361, -31.43294, -31.55949]);
    for (const r of runs) expect(r.bias).toBeLessThan(0);
    for (let i = 1; i < runs.length; i += 1) expect(runs[i].bias).toBeLessThan(runs[i - 1].bias);
    // Fitting the worm-like chain to its own data recovers the true persistence length, as the control.
    const zs: number[] = [];
    for (let k = 0; k < 12; k += 1) zs.push(200 + (750 * k) / 11);
    const fs = zs.map((z) => wlcForce(z / 1000));
    const lp = goldenMin((p) => {
      let s = 0;
      for (let i = 0; i < zs.length; i += 1) {
        const e = (KT_PN / p) * (0.25 / Math.pow(1 - zs[i] / 1000, 2) - 0.25 + zs[i] / 1000) - fs[i];
        s += e * e;
      }
      return s;
    }, 5, 500);
    expect(lp).toBeCloseTo(50, 6);
    // The Langevin extension is monotone in force, so the fit is well posed.
    expect(fjcExtension(1, 70)).toBeGreaterThan(fjcExtension(0.5, 70));
  });

  it('runs the motor practical so that the load costs little and then everything', () => {
    const runs = [0, 1, 2, 2.3].map((x) => motorRun(x));
    expect(runs.map((r) => Number(r.v.toFixed(6)))).toEqual([792, 744.137969, 409.929191, 101.202293]);
    expect(runs.map((r) => Number(r.rand.toFixed(6)))).toEqual([1.020202, 1.150139, 2.903113, 14.809918]);
    expect(runs.map((r) => Number(r.back.toFixed(6)))).toEqual([0.990099, 6.52699, 32.777109, 46.623884]);
    // Three quarters of the stall force costs six per cent of the speed.
    expect(1 - runs[1].v / runs[0].v).toBeLessThan(0.07);
    expect(runs[1].load / STALL).toBeGreaterThan(0.4);
    for (let i = 1; i < runs.length; i += 1) {
      expect(runs[i].v).toBeLessThan(runs[i - 1].v);
      expect(runs[i].rand).toBeGreaterThan(runs[i - 1].rand);
    }
  });
});

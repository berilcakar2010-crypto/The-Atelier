import { describe, expect, it } from 'vitest';
import { createSeedState, applySeedPack, CONTENT_PACK } from '../data/seed';
import { grade, scoreByError } from '../practicals/kit';
import { foamModel } from '../practicals/experiments/catalase';
import { pctChangeModel, psiSolution } from '../practicals/experiments/osmosis';
import { LADDER, mobility } from '../practicals/experiments/gel';
import { fillCurve, Q, VESSELS } from '../practicals/experiments/flask';
import { biasedP, TRUE_P } from '../practicals/experiments/beads';
import { SIM_BY_ID } from '../sims/registry';

describe('practical kit scoring', () => {
  it('scores by error with the documented anchors', () => {
    expect(scoreByError(0, 1)).toBe(1);
    expect(scoreByError(1, 1)).toBeCloseTo(0.6);
    expect(scoreByError(3, 1)).toBe(0);
    expect(grade(0.95).cls).toBe('perfect');
    expect(grade(0.1).cls).toBe('oops');
  });
});

describe('practical models', () => {
  it('catalase foam peaks near the optimum and vanishes when denatured', () => {
    const at = (t: number) => foamModel(t, 5, 1, 0, 30);
    expect(at(37)).toBeCloseTo(45, 0);
    expect(at(37)).toBeGreaterThan(at(20));
    expect(at(37)).toBeGreaterThan(at(50));
    expect(at(70)).toBeLessThan(1);
    expect(foamModel(37, 2.5, 1, 0, 30)).toBeCloseTo(at(37) / 2, 5);
  });
  it('osmosis is isotonic near 0.30 M and uses ψs = −iCRT', () => {
    expect(psiSolution(1)).toBeCloseTo(-24.51, 1);
    expect(pctChangeModel(0, 30)).toBeGreaterThan(0);
    expect(pctChangeModel(0.8, 30)).toBeLessThan(0);
    expect(Math.abs(pctChangeModel(0.3, 30))).toBeLessThan(0.5);
  });
  it('gel mobility decreases with fragment size', () => {
    for (let i = 1; i < LADDER.length; i++) expect(mobility(LADDER[i])).toBeGreaterThan(mobility(LADDER[i - 1]));
    expect(mobility(250)).toBeCloseTo(0.95, 5);
  });
  it('a steady pour fills each vessel to its volume', () => {
    for (const v of VESSELS) {
      const c = fillCurve(v.value);
      const t = c[c.length - 1][0];
      let vol = 0;
      for (let i = 0; i < 2000; i++) {
        const h = (v.H * (i + 0.5)) / 2000;
        vol += Math.PI * v.r(h) ** 2 * (v.H / 2000);
      }
      expect(t).toBeCloseTo(vol / Q, 0);
    }
  });
  it('good technique gives an unbiased bead sample; bad technique does not', () => {
    expect(biasedP(1, 0)).toBeCloseTo(TRUE_P);
    expect(biasedP(1, 1)).toBeGreaterThan(TRUE_P);
    expect(biasedP(0, 0)).toBeLessThan(TRUE_P);
  });
});

describe('seed links and content pack', () => {
  it('links every practical to real topics', () => {
    const s = createSeedState();
    for (const id of ['catalase-foam', 'potato-osmosis', 'gel-electrophoresis', 'bead-sampling', 'filling-flask']) {
      expect(SIM_BY_ID[id]?.handsOn).toBe(true);
      expect(Object.values(s.curriculum.nodes).some((n) => n.simulationIds.includes(id))).toBe(true);
    }
  });
  it('merges new built-in content into old saved data without overwriting edits', () => {
    const old = createSeedState();
    old.content.pack = 1;
    for (const n of Object.values(old.curriculum.nodes)) n.simulationIds = n.simulationIds.filter((x) => !SIM_BY_ID[x]?.handsOn);
    const edited = old.content.lessons['lesson-derivative'];
    edited.title = 'My own title';
    applySeedPack(old);
    expect(old.content.pack).toBe(CONTENT_PACK);
    expect(old.content.lessons['lesson-derivative'].title).toBe('My own title');
    expect(old.curriculum.nodes['bio-u2-2-8'].simulationIds).toContain('potato-osmosis');
  });
});

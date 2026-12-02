import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { PRACTICAL_LINKS_2 } from '../data/seed/links';
import { PRACTICALS_2 } from '../practicals/catalog';
import type { RunCtx, Step, StepResult } from '../practicals/kit';
import type { PracticalDef } from '../practicals/PracticalLab';
import { replicateSummary } from '../practicals/PracticalLab';
import { SIM_BY_ID } from '../sims/registry';
import { chiSquare, diffDepth, discRate, lightAt, lincoln, pctDiffused, shockEfficiency, yeastFactor } from '../practicals/experiments/bio2';
import { gaGerm, SOLVENTS } from '../practicals/experiments/bot';
import { boxVol, cool, eulerY1, poly, rampAccel, TAYLOR, X_BEST } from '../practicals/experiments/calc';
import { dropTime, heliTime, welch, _statsTest } from '../practicals/experiments/stats';
import { counterRows, FORMS } from '../practicals/experiments/phil';

/** Plays a step perfectly, as an ideal experimenter would. */
function perfect(s: Step): StepResult {
  switch (s.kind) {
    case 'read':
    case 'tune':
      return { score: 1, value: s.truth };
    case 'pour':
    case 'timer':
      return { score: 1, value: s.target };
    case 'band':
      return { score: 1, value: s.target, aux: 1 };
    case 'drag': {
      const t = s.targets[0];
      return { score: 1, value: s.measure ? s.measure(t.x, t.y) : t.value ?? 0, aux: 0 };
    }
    case 'scrub':
      return { score: 1, value: 1 };
    case 'choice': {
      const best = s.options.reduce((b, o, i) => (o.score > s.options[b].score ? i : b), 0);
      return { score: 1, value: best };
    }
    case 'tap':
      return { score: 1, value: s.items.filter((i) => i.isTarget).length };
    case 'sort':
      return { score: 1, value: s.items.length };
    case 'mark': {
      let bx = s.xDomain[0];
      for (let x = s.xDomain[0]; x <= s.xDomain[1]; x += (s.xDomain[1] - s.xDomain[0]) / 500) if (s.scoreAt(x) > s.scoreAt(bx)) bx = x;
      return { score: 1, value: bx };
    }
    case 'react':
      return { score: 1, value: 20, aux: dropTime(20) };
  }
}

function play(def: PracticalDef, cond: { value: number; label: string }, seed: number) {
  const ctx: RunCtx = { cond: cond.value, condLabel: cond.label, results: {}, seed };
  const kinds: string[] = [];
  for (const f of def.steps) {
    const step = f(ctx);
    kinds.push(step.kind);
    ctx.results = { ...ctx.results, [step.id]: perfect(step) };
  }
  return { out: def.outcome(ctx), kinds };
}

describe('second set of practicals', () => {
  it('adds 25 hands-on practicals across all five subjects', () => {
    expect(PRACTICALS_2).toHaveLength(25);
    const by = (d: string) => PRACTICALS_2.filter((p) => p.discipline === d).length;
    expect(by('Biology')).toBe(7);
    expect(by('Botany')).toBe(5);
    expect(by('Mathematics')).toBe(5);
    expect(by('Statistics')).toBe(5);
    expect(by('Philosophy')).toBe(3);
    expect(new Set(PRACTICALS_2.map((p) => p.id)).size).toBe(25);
    for (const p of PRACTICALS_2) expect(SIM_BY_ID[p.id]?.handsOn).toBe(true);
  });

  it('links every practical to real topics', () => {
    const s = createSeedState();
    for (const p of PRACTICALS_2) {
      const nodes = PRACTICAL_LINKS_2[p.id];
      expect(nodes?.length, p.id).toBeGreaterThan(0);
      for (const n of nodes) {
        expect(s.curriculum.nodes[n], `${p.id} → ${n}`).toBeTruthy();
        expect(s.curriculum.nodes[n].simulationIds).toContain(p.id);
        // the topic's own bench still leads its exploration tab
        expect(s.curriculum.nodes[n].simulationIds[0].startsWith('bench-')).toBe(true);
      }
    }
  });

  it('every condition of every practical plays through to a finite data row', () => {
    for (const p of PRACTICALS_2) {
      const def = (p.component as unknown as { def: PracticalDef }).def;
      expect(def.id).toBe(p.id);
      expect(def.steps.length).toBeGreaterThanOrEqual(3);
      for (const c of def.conditions) {
        for (const seed of [1, 99, 12345]) {
          const { out } = play(def, c, seed);
          for (const col of def.columns) {
            const v = out.row[col.key];
            expect(v, `${p.id} / ${c.label} / ${col.key}`).toBeDefined();
            if (typeof v === 'number') expect(Number.isFinite(v), `${p.id} / ${c.label} / ${col.key} = ${v}`).toBe(true);
          }
        }
      }
    }
  });

  it('summarises replicates as mean and SD per condition', () => {
    const runs = [5, 7, 9].map((v) => ({ cond: 1, condLabel: 'a', row: { x: v }, score: 1, medal: 'gold' as const }));
    const [s] = replicateSummary(runs, 'x');
    expect(s.n).toBe(3);
    expect(s.mean).toBe(7);
    expect(s.sd).toBeCloseTo(2);
  });
});

describe('second-set models', () => {
  it('photosynthesis saturates with light and follows the inverse-square law', () => {
    expect(lightAt(20)).toBeCloseTo(0.25);
    expect(discRate(1)).toBeGreaterThan(discRate(0.25));
    expect(discRate(1) - discRate(0.5)).toBeLessThan(discRate(0.5) - discRate(0));
    expect(discRate(1, false)).toBeLessThan(discRate(1) / 5);
  });
  it('yeast peaks near 35 °C and collapses when denatured', () => {
    expect(yeastFactor(35)).toBeGreaterThan(yeastFactor(20));
    expect(yeastFactor(35)).toBeGreaterThan(yeastFactor(45));
    expect(yeastFactor(55)).toBeLessThan(0.05);
  });
  it('chi-square, Lincoln–Petersen and diffusion are computed correctly', () => {
    expect(chiSquare([90, 30], [3, 1])).toBeCloseTo(0);
    expect(chiSquare([100, 20], [3, 1])).toBeCloseTo((10 * 10) / 90 + (10 * 10) / 30);
    expect(lincoln(30, 30, 10)).toBe(90);
    expect(pctDiffused(0.5, diffDepth(10))).toBeCloseTo(100);
    expect(pctDiffused(3, diffDepth(10))).toBeLessThan(pctDiffused(1, diffDepth(10)));
    expect(shockEfficiency(50)).toBe(1);
  });
  it('botany models are ordered sensibly', () => {
    expect(gaGerm(100)).toBeGreaterThan(gaGerm(0));
    const good = SOLVENTS[0].rf;
    for (let i = 1; i < good.length; i++) expect(good[i]).toBeLessThan(good[i - 1]);
  });
  it('calculus models match the theory', () => {
    expect(cool(86, 0.07, 0)).toBe(86);
    expect(cool(86, 0.07, 1000)).toBeCloseTo(22);
    expect(boxVol(X_BEST)).toBeGreaterThan(boxVol(3));
    expect(boxVol(X_BEST)).toBeGreaterThan(boxVol(3.7));
    expect(Math.E - eulerY1(0.1)).toBeLessThan(Math.E - eulerY1(0.5));
    expect(eulerY1(1)).toBe(2);
    for (const t of TAYLOR) expect(Math.abs(poly(t.c, 0.1) - t.f(0.1))).toBeLessThan(1e-3);
    expect(rampAccel(90)).toBeCloseTo((5 / 7) * 9.81);
  });
  it('statistics models behave', () => {
    expect(dropTime(19.6)).toBeCloseTo(0.2, 2);
    expect(heliTime(11)).toBeGreaterThan(heliTime(5));
    expect(welch([1, 2, 3], [1, 2, 3]).t).toBeCloseTo(0);
    // Buffon: crossing rate ≈ 2/π over many seeds
    let c = 0;
    let n = 0;
    for (let seed = 1; seed <= 300; seed++) {
      const ns = _statsTest.needles({ cond: 60, condLabel: '', results: {}, seed });
      c += ns.filter((x) => x.cross).length;
      n += ns.length;
    }
    expect(c / n).toBeCloseTo(2 / Math.PI, 1);
  });
  it('truth tables find counterexamples only for the fallacies', () => {
    FORMS.forEach((f, k) => expect(counterRows(k).length === 0).toBe(f.valid));
  });
});

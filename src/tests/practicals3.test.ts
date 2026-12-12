import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { PRACTICAL_LINKS_3 } from '../data/seed/links';
import { CV, VH, exactLnK, franckCondon, heatCapacity, meanEnergy, vantHoffFit } from '../practicals/experiments/pchem';
import { CAL, LOD, RES, lodRun, matrixRun, overlapRun } from '../practicals/experiments/anch';
import { C_TRUE, MAD, MIX, madRun, magRun, mixRun, nFromMu } from '../practicals/experiments/inor';
import { KM_APP, PATH, PROTONS, kinRun, pathRun, yieldRun } from '../practicals/experiments/bioc';
import { KT_MV, KT_PN, STALL, chainRun, gcExact, gcLinear, gcRun, motorRun } from '../practicals/experiments/bphy';
import { muonSurvival, pionDecays, rocket } from '../practicals/experiments/sr';
import { einsteinRates, morseExact, morseFD, rotThermo } from '../practicals/experiments/amp';
import { alphaWkb, decayChain, trackFit } from '../practicals/experiments/np';
import { drudeDrift, isingRun as cmpIsing, onsagerM, ringModes } from '../practicals/experiments/cmp';
import { gradBDrift, mirrorRun, picRun } from '../practicals/experiments/pla';
import { casimirSum, kgPacket, z0Run } from '../practicals/experiments/qft';
import { bb84Run, chshRun, groverRun } from '../practicals/experiments/qin';
import { muonRun, oscRun, zPeakRun } from '../practicals/experiments/pp';
import { ftcsRun, omegaOpt, pendulumRun, sorRun } from '../practicals/experiments/cph';
import { hubbleRun, parallaxRun, transitRun } from '../practicals/experiments/ast';
import { bbnRun, cmbFitRun, friedmannRun } from '../practicals/experiments/cos';
import { bendRun, chirpRun, precessRun } from '../practicals/experiments/gr';
import { jetRun, laneRun, slabRun } from '../practicals/experiments/aph';
import { bpRun, hawkRun, mfRun } from '../practicals/experiments/grp';
import { driftRun, logisticRun, mmRun } from '../practicals/experiments/gbio';
import { bindRun, stepRun, walkRun } from '../practicals/experiments/cbio';
import { driveRun, linkageRun, truncationRun } from '../practicals/experiments/ggen';
import { clockRun, drifttRun, gradientRun } from '../practicals/experiments/dev';
import { dilutionRun, fluctuationRun, oneStepRun } from '../practicals/experiments/micro';
import { elisaRun, repertoireRun, trialRun, RP, VT } from '../practicals/experiments/imm';
import { phaseRun, averageRun, modelRun, AV, HM } from '../practicals/experiments/strb';
import { toggleScan, burstPopulation, controlRun, BU, FC } from '../practicals/experiments/synb';
import { thresholdRun, clearanceRun, shuntRun, content, sat, CL, OX } from '../practicals/experiments/hphy';
import { driftDecayRun, fixRun, fixTheory, clineRun, DR, FX, CZ } from '../practicals/experiments/evo';
import { markRecapture, cycleRun, speciesArea, MR, PP, SA } from '../practicals/experiments/eco';
import { titrationFit, orderRun, abRun, exactPh, totalRate, TI, SB, AB } from '../practicals/experiments/orgc';
import { burstRun, qpcrRun, shotgunRun } from '../practicals/experiments/molb';
import { PRACTICALS_3 } from '../practicals/catalog3';
import type { RunCtx, Step, StepResult } from '../practicals/kit';
import type { PracticalDef } from '../practicals/PracticalLab';
import { SIM_BY_ID } from '../sims/registry';
import { lamKV, PHI, passCount, N_PHOTONS, stopV } from '../practicals/experiments/quantum';
import { eK, ghkVm, ncv, pTwo, SITES } from '../practicals/experiments/neuro';
import { detErrors, falseAlarms, lifF, lifIsi, SIGMA_N, tmPpr } from '../practicals/experiments/cns';
import { binaryCount, driftErr, eulerErrAgainst, linearCount, loopSum, searchCounts } from '../practicals/experiments/prog';
import { bestK, decayData, odeErr, piEstimate, profile } from '../practicals/experiments/sci';
import { aucOf, atThreshold, gdBest, gdLoss, knnPredict, knnScores, moons } from '../practicals/experiments/ml';
import { attenuation, peekStudies, phi, powerStudies, powerTheory } from '../practicals/experiments/rm';
import { c14Measure, c14SigmaTheory, climate, dendroRun, master, survival, survivalTheory } from '../practicals/experiments/wh';
import { classicForms, juryRun, juryTheory, tournament, validityRun, validityTheory } from '../practicals/experiments/hp';
import { EPS, gaussSolve, hilbert, hilbertCond, hilbertInverse, hilbertRun, pagerank, powerRun, powerSetup, powerTheory as powerItTheory, surf, surfTv } from '../practicals/experiments/la';
import { circulation, curlIntegral, DISC, gdBestEta, gdBestOnDial, gdRun, gdStart, gdTheory, greenTheory, polygon, STEINMETZ, steinmetz } from '../practicals/experiments/mvc';
import { finalSize, lvLinear, lvRun, lvSetup, resAmpMax, resAmpTheory, resPeak, resSim, resStart, sirRun, sirSetup } from '../practicals/experiments/de';
import { birthdayExact, birthdayRun, diceClt, diceExact, diceRun, ROOMS, ruinDuration, ruinExact, ruinRun, SUMS, GAMES } from '../practicals/experiments/pt';
import { compound, euclidLead, euclidRun, euclidSteps, primeCount, scaledGap } from '../practicals/experiments/fm';
import { burnside, classCount, commuteExact, commuteRun, GROUPS, isPrimitive, necklaceOrbits, PAIRS as COMM_PAIRS, primitiveRun, primitiveShare, SAMPLES } from '../practicals/experiments/aa';
import { coprimeExact, coprimeRun, liarFormula, liarRun, liarShare, PAIRS as COP_PAIRS, BASES, primeRace, threeShare } from '../practicals/experiments/nt';
import { blockError, cantorRun, CODEWORDS, enumerateTopologies, hammingRun, minDistance, nearest, WORDS } from '../practicals/experiments/top';
import { angleSum, capDegrees, ELLIPSE_LENGTH, polygonLength, SPHERE_POINTS, sphereRun, transport } from '../practicals/experiments/dg';
import { bernstein, bernsteinError, darboux, GAUSS_INTEGRAL, leibniz } from '../practicals/experiments/ra';
import { QUARTIC_EXACT, quarticIntegral, trapezoidCauchy, windingDegrees } from '../practicals/experiments/ca';
import { absDouble, absDoubleExact, cantorIntervals, cantorLength, spike, spikeIntegral } from '../practicals/experiments/mt';
import { absFitError, MIN_TOP, minKernelTop, squareCoeff, squareShare } from '../practicals/experiments/fa';
import { countDerangements, countNo11, countSpanningTrees, no11Ratio, PHI as GOLDEN } from '../practicals/experiments/dm';
import { bipartiteGraph, cheegerRatio, cycleData, greedyMatching, largestShare, maximumMatching, zeta } from '../practicals/experiments/agt';
import { binomPower, coverage, POWER_CUT, POWER_N, uniformMse } from '../practicals/experiments/ms';
import { edgeRuinDuration, edgeRuinExact, edgeRuinSim, queueSim, queueTheory, reflectionExact, shareAbove } from '../practicals/experiments/sp';
import { RACE_ROOT, rootRace, rungeError, rungeNodes, stiffEuler, stiffExact } from '../practicals/experiments/na';
import { knapInstance, knapSolve, newsvendor, sgdMeanExcess, sgdRun } from '../practicals/experiments/or';
import { birthDeath, logisticOrbit, walkSpread } from '../practicals/experiments/mod';
import { cubeFlux, orbitGain, relaxGrid } from '../practicals/experiments/em';
import { carnotCycle, ladder, vapourFit } from '../practicals/experiments/thermo';
import { isingRun, maxwellSample, sharing } from '../practicals/experiments/sm';
import { doubletDip, malusFit, youngFringe } from '../practicals/experiments/opt';
import { G_LAB, pendT, slideAccel, springK, springT, SURFACES } from '../practicals/experiments/phys';
import { ddmRun, fmriRun, sdtRun } from '../practicals/experiments/cogn';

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
      return { score: 1, value: 20, aux: 0.2 };
  }
}

function play(def: PracticalDef, cond: { value: number; label: string }, seed: number) {
  const ctx: RunCtx = { cond: cond.value, condLabel: cond.label, results: {}, seed };
  for (const f of def.steps) {
    const step = f(ctx);
    ctx.results = { ...ctx.results, [step.id]: perfect(step) };
  }
  return def.outcome(ctx);
}

const defOf = (id: string) => (PRACTICALS_3.find((p) => p.id === id)!.component as unknown as { def: PracticalDef }).def;

describe('third set of practicals (V2 priority courses)', () => {
  it('registers every practical as hands-on with a unique id', () => {
    expect(new Set(PRACTICALS_3.map((p) => p.id)).size).toBe(PRACTICALS_3.length);
    expect(PRACTICALS_3.filter((p) => p.discipline === 'Physics').length).toBeGreaterThanOrEqual(3);
    for (const p of PRACTICALS_3) expect(SIM_BY_ID[p.id]?.handsOn).toBe(true);
  });

  it('links every practical to real topics, after the topic’s own lab game', () => {
    const s = createSeedState();
    for (const p of PRACTICALS_3) {
      const nodes = PRACTICAL_LINKS_3[p.id];
      expect(nodes?.length, p.id).toBeGreaterThan(0);
      for (const n of nodes) {
        expect(s.curriculum.nodes[n], `${p.id} → ${n}`).toBeTruthy();
        expect(s.curriculum.nodes[n].simulationIds).toContain(p.id);
        expect(s.curriculum.nodes[n].simulationIds[0].startsWith('bench-')).toBe(true);
      }
    }
  });

  it('every condition plays through to a finite data row', () => {
    for (const p of PRACTICALS_3) {
      const def = defOf(p.id);
      expect(def.id).toBe(p.id);
      expect(def.steps.length).toBeGreaterThanOrEqual(3);
      for (const c of def.conditions) {
        for (const seed of [1, 99, 12345]) {
          const out = play(def, c, seed);
          for (const col of def.columns) {
            const v = out.row[col.key];
            expect(v, `${p.id} / ${c.label} / ${col.key}`).toBeDefined();
            if (typeof v === 'number') expect(Number.isFinite(v), `${p.id} / ${c.label} / ${col.key} = ${v}`).toBe(true);
          }
        }
      }
    }
  });
});

describe('physics practical models', () => {
  it('a perfect pendulum run recovers g within the small-angle correction', () => {
    const def = defOf('pendulum-g');
    for (const c of def.conditions) {
      const g = play(def, c, 7).row.g as number;
      expect(Math.abs(g - G_LAB) / G_LAB).toBeLessThan(0.04); // 0.4% timing scatter in T
    }
    expect(pendT(1, 0) * pendT(1, 0)).toBeCloseTo((4 * Math.PI ** 2) / G_LAB, 6);
    expect(pendT(1, 45) / pendT(1, 0)).toBeGreaterThan(1.03);
  });
  it('a perfect spring run recovers k and the period 2π√(m/k)', () => {
    const def = defOf('spring-k');
    for (const seed of [1, 99]) {
      const k0 = springK(seed);
      const out = play(def, def.conditions[2], seed).row;
      expect(out.k as number).toBeCloseTo(k0, 1);
      expect(out.T as number).toBeCloseTo(springT(0.3, k0), 2);
    }
  });
  it('kinetic friction is below static, and a perfect run recovers both', () => {
    for (const s of SURFACES) expect(s.muk).toBeLessThan(s.mus);
    expect(slideAccel(30, 0)).toBeCloseTo(G_LAB / 2);
    const def = defOf('friction-ramp');
    def.conditions.forEach((c, i) => {
      const row = play(def, c, 3).row;
      expect(Math.abs((row.mus as number) - SURFACES[i].mus)).toBeLessThan(0.03);
      expect(Math.abs((row.muk as number) - SURFACES[i].muk)).toBeLessThan(0.03);
    });
  });
});

describe('quantum practical models', () => {
  it('stopping voltages follow hf − φ with slope h/e', () => {
    expect(stopV(405)).toBeCloseTo(1239.84 / 405 - PHI, 6);
    const slope = (stopV(365) - stopV(525)) / (2997.92 / 365 - 2997.92 / 525);
    expect(slope).toBeCloseTo(0.4135667, 3);
  });
  it('a perfect diffraction run recovers the de Broglie wavelength', () => {
    expect(lamKV(1)).toBeCloseTo(6.62607e-34 / Math.sqrt(2 * 9.109384e-31 * 1.602177e-19 * 1000) * 1e9, 4);
    const def = defOf('electron-diffraction');
    for (const c of def.conditions) {
      const row = play(def, c, 5).row;
      expect(Math.abs((row.lam as number) - (row.theory as number)) / (row.theory as number)).toBeLessThan(0.04);
    }
  });
  it('photon counts average to cos²θ', () => {
    let n = 0;
    for (let s = 1; s <= 200; s++) n += passCount(60, s);
    expect(n / (200 * N_PHOTONS)).toBeCloseTo(0.25, 2);
    expect(passCount(0, 3)).toBe(N_PHOTONS);
  });
});

describe('neuroscience practical models', () => {
  it('the resting potential follows GHK and approaches E_K at high K⁺', () => {
    expect(eK(5)).toBeCloseTo(-89.05, 1);
    expect(ghkVm(5)).toBeCloseTo(26.7253 * Math.log((5 + 7.25) / 140.6), 2);
    expect(ghkVm(40) - eK(40)).toBeLessThan(ghkVm(2.5) - eK(2.5));
    const def = defOf('resting-potential-k');
    for (const c of def.conditions) {
      const row = play(def, c, 4).row;
      expect(Math.abs((row.Vm as number) - ghkVm(c.value))).toBeLessThan(2.5);
    }
  });
  it('a perfect conduction study recovers the model velocity', () => {
    const def = defOf('nerve-conduction');
    for (const c of def.conditions) {
      const row = play(def, c, 9).row;
      expect(Math.abs((row.v as number) - ncv(c.value))).toBeLessThan(1.5);
    }
  });
  it('the psychometric function reaches 75% at threshold and a perfect run finds it', () => {
    expect(pTwo(10, 10)).toBeCloseTo(0.75, 6);
    const def = defOf('two-point-threshold');
    def.conditions.forEach((c, i) => {
      const row = play(def, c, 2).row;
      expect(Math.abs((row.thr as number) - SITES[i].thr) / SITES[i].thr).toBeLessThan(0.2);
    });
  });
});

describe('computational neuroscience practical models', () => {
  it('the f–I curve starts at the 2 nA rheobase and a perfect run recovers it', () => {
    expect(lifF(1.9)).toBe(0);
    expect(lifIsi(3)).toBeCloseTo(2 + 10 * Math.log(3), 6);
    const def = defOf('lif-fi-curve');
    for (const c of def.conditions) {
      const row = play(def, c, 5).row;
      expect(Math.abs((row.rate as number) - lifF(c.value)) / lifF(c.value)).toBeLessThan(0.03);
    }
  });
  it('the paired-pulse ratio recovers towards 1 and a perfect run follows the model', () => {
    expect(tmPpr(50)).toBeCloseTo(0.5519, 3);
    expect(tmPpr(800)).toBeGreaterThan(tmPpr(50));
    const def = defOf('tm-paired-pulse');
    for (const c of def.conditions) {
      const row = play(def, c, 3).row;
      expect(Math.abs((row.ppr as number) - tmPpr(c.value))).toBeLessThan(0.05);
    }
  });
  it('detection errors are U-shaped in the threshold multiple', () => {
    expect(falseAlarms(2 * SIGMA_N)).toBe(54);
    expect(detErrors(3.5 * SIGMA_N)).toBeLessThan(detErrors(2 * SIGMA_N));
    expect(detErrors(3.5 * SIGMA_N)).toBeLessThan(detErrors(5 * SIGMA_N));
    const def = defOf('spike-threshold');
    for (const c of def.conditions) {
      const row = play(def, c, 1).row;
      expect(row.errors).toBe(detErrors(c.value * SIGMA_N));
    }
  });
});

describe('programming practicals measure real computations', () => {
  it('repeated addition of 0.1 drifts exactly as in Python', () => {
    // Values printed by CPython 3 for the same loops.
    expect(loopSum(10)).toBe(0.9999999999999999);
    expect(loopSum(1000)).toBe(99.9999999999986);
    expect(driftErr(1_000_000)).toBeCloseTo(1.333e-6, 8);
    const def = defOf('float-drift');
    for (const c of def.conditions) {
      const row = play(def, c, 2).row;
      expect(Math.abs((row.logErr as number) - Math.log10(driftErr(c.value)))).toBeLessThan(0.1);
    }
  });
  it('binary search needs about log2 n comparisons and linear about n/2', () => {
    expect(linearCount(10, 9)).toBe(10);
    expect(binaryCount(1_000_000, 1_000_000)).toBe(20);
    const { linear, binary } = searchCounts(1_000_000, 0, 1);
    expect(linear / 1_000_000).toBeGreaterThan(0.4);
    expect(linear / 1_000_000).toBeLessThan(0.6);
    expect(binary).toBeGreaterThan(17.5);
    expect(binary).toBeLessThan(19.5);
    const def = defOf('search-race');
    for (const c of def.conditions) expect(play(def, c, 4).row.ratio as number).toBeGreaterThan(1);
  });
  it('Euler error is first order: error / dt tends to a constant near 200', () => {
    expect(eulerErrAgainst(0.1, 0)).toBeCloseTo(20.09, 1);
    expect(eulerErrAgainst(0.05, 0) / 0.05).toBeCloseTo(eulerErrAgainst(0.025, 0) / 0.025, -1);
    const def = defOf('euler-convergence');
    for (const c of def.conditions) {
      const row = play(def, c, 6).row;
      expect(Math.abs((row.ratio as number) - eulerErrAgainst(c.value, 0) / c.value) / 200).toBeLessThan(0.05);
    }
  });
});

describe('scientific computing practicals measure real computations', () => {
  it('Monte Carlo darts estimate pi with a standard error that falls like 1/sqrt(N)', () => {
    const big = piEstimate(1_000_000, 3);
    expect(Math.abs(big.est - Math.PI)).toBeLessThan(4 * big.se);
    expect(big.se).toBeCloseTo(1.642e-3, 4);
    expect(piEstimate(10_000, 3).se / piEstimate(1_000_000, 3).se).toBeCloseTo(10, 0);
    const def = defOf('mc-pi');
    for (const c of def.conditions) {
      const row = play(def, c, 7).row;
      expect(Math.abs((row.logSe as number) - Math.log10(piEstimate(c.value, 7).se))).toBeLessThan(0.1);
    }
  });
  it('Euler is first order and RK4 fourth order on y\' = y cos t', () => {
    expect(odeErr(0.1, 0) / odeErr(0.05, 0)).toBeGreaterThan(1.8);
    expect(odeErr(0.1, 0) / odeErr(0.05, 0)).toBeLessThan(2.2);
    expect(odeErr(0.1, 1) / odeErr(0.05, 1)).toBeGreaterThan(14);
    expect(odeErr(0.1, 1) / odeErr(0.05, 1)).toBeLessThan(18);
    const def = defOf('rk-order');
    for (const c of def.conditions) expect(play(def, c, 2).row.gap as number).toBeGreaterThan(1);
  });
  it('least squares recovers the decay rate, with residual SD close to the noise', () => {
    const y = decayData(0.2, 5);
    const k = bestK(y);
    expect(Math.abs(k - 0.7)).toBeLessThan(0.08);
    expect(profile(k, y).rss).toBeLessThanOrEqual(profile(k + 0.01, y).rss);
    expect(profile(k, y).rss).toBeLessThanOrEqual(profile(k - 0.01, y).rss);
    const s = Math.sqrt(profile(k, y).rss / 23);
    expect(s).toBeGreaterThan(0.1);
    expect(s).toBeLessThan(0.3);
    const exact = decayData(0, 1);
    expect(bestK(exact)).toBeCloseTo(0.7, 5);
  });
});

describe('machine learning practicals run real learners', () => {
  it('k-NN memorises at k = 1 and peaks at a middle k', () => {
    const train = moons(50, 0.3, 4);
    expect(train.every((p) => knnPredict(train, p[0], p[1], 1) === p[2])).toBe(true);
    for (const seed of [1, 7]) {
      const acc = [1, 3, 9, 27, 81].map((k) => knnScores(k, seed));
      expect(acc[0].train).toBe(1);
      expect(acc[0].train - acc[0].val).toBeGreaterThan(0.08);
      const best = Math.max(...acc.map((a) => a.val));
      expect(best).toBeGreaterThan(acc[0].val);
      expect(best).toBeGreaterThan(acc[4].val);
    }
    const def = defOf('knn-k');
    for (const c of def.conditions) {
      const row = play(def, c, 3).row;
      expect(row.val as number).toBeCloseTo(knnScores(c.value, 3).val, 6);
    }
  });
  it('gradient descent converges below eta = 1 and diverges above it', () => {
    for (const seed of [1, 7]) {
      const best = gdBest(seed);
      expect(best).toBeGreaterThan(0.15);
      expect(best).toBeLessThan(0.35);
      expect(gdLoss(0.01, seed)).toBeGreaterThan(3 * best);
      expect(gdLoss(0.2, seed) / best).toBeLessThan(1.001);
      expect(gdLoss(0.5, seed) / best).toBeLessThan(1.001);
      expect(gdLoss(1.05, seed)).toBeGreaterThan(1e6);
      expect(gdLoss(0.05, seed, 50, 10)).toBeGreaterThan(1e6);
    }
    const def = defOf('gd-rate');
    for (const c of def.conditions) expect(play(def, c, 2).row.logLoss as number).toBeLessThanOrEqual(6);
  });
  it('raising the threshold trades recall for precision; AUC stays near 0.92', () => {
    for (const seed of [1, 7]) {
      const m = [0, 0.5, 1, 1.5, 2, 2.5].map((t) => atThreshold(t, seed));
      for (let i = 1; i < m.length; i++) {
        expect(m[i].precision).toBeGreaterThan(m[i - 1].precision);
        expect(m[i].recall).toBeLessThanOrEqual(m[i - 1].recall);
      }
      expect(m[0].tp + m[0].fn).toBe(200);
      expect(Math.abs(aucOf(seed) - 0.9214)).toBeLessThan(0.03);
    }
    const def = defOf('pr-threshold');
    for (const c of def.conditions) expect(play(def, c, 5).row.recall as number).toBeCloseTo(atThreshold(c.value, 5).recall, 6);
  });
});

describe('research methodology practicals simulate real studies', () => {
  it('power rises with n, follows theory, and small significant studies exaggerate', () => {
    for (const seed of [1, 7]) {
      const runs = [10, 20, 50, 100, 200].map((n) => powerStudies(n, seed));
      for (let i = 1; i < runs.length; i++) expect(runs[i].power).toBeGreaterThan(runs[i - 1].power);
      for (const [i, n] of [10, 20, 50, 100, 200].entries()) expect(Math.abs(runs[i].power - powerTheory(n))).toBeLessThan(0.08);
      expect(runs[0].exaggeration).toBeGreaterThan(1.6);
      expect(runs[4].exaggeration).toBeLessThan(1.1);
    }
    expect(powerTheory(100)).toBeCloseTo(0.8074, 3);
    const def = defOf('power-n');
    for (const c of def.conditions) expect(play(def, c, 3).row.power as number).toBeCloseTo(powerStudies(c.value, 3).power, 9);
  });
  it('peeking inflates false positives above 5%', () => {
    for (const seed of [1, 7]) {
      const rates = [1, 2, 5, 10, 20].map((k) => peekStudies(k, seed).rate);
      expect(Math.abs(rates[0] - 0.05)).toBeLessThan(0.015);
      expect(rates[4]).toBeGreaterThan(0.18);
      expect(rates[4]).toBeGreaterThan(rates[0] * 3);
    }
    const def = defOf('peeking');
    for (const c of def.conditions) expect(play(def, c, 2).row.rate as number).toBeCloseTo(peekStudies(c.value, 2).rate, 9);
  });
  it('unreliable measures attenuate the correlation and the correction recovers it', () => {
    for (const seed of [1, 7]) {
      for (const rel of [0.3, 0.5, 0.7, 0.9, 1]) {
        const a = attenuation(rel, seed);
        expect(Math.abs(a.robs - 0.5 * rel)).toBeLessThan(0.07);
        expect(Math.abs(a.corrected - 0.5)).toBeLessThan(0.15);
      }
    }
    expect(phi(1.959964)).toBeCloseTo(0.975, 5);
    const def = defOf('reliability-r');
    for (const c of def.conditions) expect(play(def, c, 4).row.robs as number).toBeCloseTo(attenuation(c.value, 4).robs, 9);
  });
});

describe('world history practicals simulate dating and archives', () => {
  it('radiocarbon ages recover the true age and precision falls with age', () => {
    for (const seed of [1, 7]) {
      for (const T of [2000, 5000, 10000, 20000, 40000]) {
        const m = c14Measure(T, seed);
        expect(Math.abs(m.age - T)).toBeLessThan(4 * c14SigmaTheory(T));
        expect(m.sigma / c14SigmaTheory(T)).toBeGreaterThan(0.75);
        expect(m.sigma / c14SigmaTheory(T)).toBeLessThan(1.3);
      }
    }
    expect(c14SigmaTheory(0)).toBeCloseTo(82.67, 1);
    expect(c14SigmaTheory(40000) / c14SigmaTheory(2000)).toBeCloseTo(Math.exp(38000 / (2 * 8266.64)), 3);
    const def = defOf('radiocarbon');
    for (const c of def.conditions) expect(play(def, c, 3).row.sigma as number).toBeCloseTo(c14Measure(c.value, 3).sigma, 9);
  });
  it('cross-dating succeeds far more often with long samples', () => {
    expect(climate).toHaveLength(400);
    expect(master).toHaveLength(400);
    for (const seed of [1, 7]) {
      const short = dendroRun(10, seed).success;
      const long = dendroRun(80, seed).success;
      expect(short).toBeLessThan(0.6);
      expect(long).toBeGreaterThan(0.95);
    }
    const def = defOf('tree-rings');
    for (const c of def.conditions) expect(play(def, c, 5).row.success as number).toBeCloseTo(dendroRun(c.value, 5).success, 9);
  });
  it('the surviving archive tilts towards the elite as centuries pass', () => {
    for (const seed of [1, 7]) {
      const shares = [1, 2, 5, 10].map((c) => survival(c, seed).share);
      for (let i = 1; i < shares.length; i++) expect(shares[i]).toBeGreaterThan(shares[i - 1]);
      for (const [i, c] of [1, 2, 5, 10].entries()) expect(Math.abs(shares[i] - survivalTheory(c))).toBeLessThan(0.03);
    }
    expect(survivalTheory(0)).toBeCloseTo(5000 / 14500, 9);
    const def = defOf('source-survival');
    for (const c of def.conditions) expect(play(def, c, 6).row.share as number).toBeCloseTo(survival(c.value, 6).share, 9);
  });
});

describe('history of philosophy practicals compute logic, games and juries', () => {
  it('random argument forms are valid less often as atoms are added, as (7/8)^(2^n) predicts', () => {
    expect(classicForms()).toEqual({ modusPonens: true, modusTollens: true, affirmingConsequent: false, denyingAntecedent: false });
    expect(validityTheory(1)).toBeCloseTo(0.765625, 9);
    for (const seed of [1, 7]) {
      const shares = [1, 2, 3, 4].map((n) => validityRun(n, seed).share);
      for (let i = 1; i < shares.length; i++) expect(shares[i]).toBeLessThan(shares[i - 1]);
      for (const [i, n] of [1, 2, 3, 4].entries()) expect(Math.abs(shares[i] - validityTheory(n))).toBeLessThan(0.06);
    }
    const def = defOf('validity-table');
    for (const c of def.conditions) expect(play(def, c, 2).row.share as number).toBeCloseTo(validityRun(c.value, 2).share, 9);
  });
  it('always defect wins one-shot games but tit for tat wins long matches', () => {
    for (const seed of [1, 2, 3, 7]) {
      expect(tournament(1, seed).gap).toBeLessThan(0);
      expect(tournament(100, seed).gap).toBeGreaterThan(0);
    }
    const def = defOf('iterated-dilemma');
    for (const c of def.conditions) expect(play(def, c, 3).row.tft as number).toBeCloseTo(tournament(c.value, 3).tft, 9);
  });
  it('majorities of 0.6-competent voters become reliable as juries grow', () => {
    expect(juryTheory(3)).toBeCloseTo(0.648, 9);
    expect(juryTheory(5)).toBeCloseTo(0.68256, 9);
    for (const seed of [1, 7]) for (const n of [1, 5, 25, 101]) expect(Math.abs(juryRun(n, seed).share - juryTheory(n))).toBeLessThan(0.04);
    const def = defOf('condorcet-jury');
    for (const c of def.conditions) expect(play(def, c, 4).row.share as number).toBeCloseTo(juryRun(c.value, 4).share, 9);
  });
});

describe('linear algebra practicals compute eigenvectors, solves and random walks', () => {
  it('power iteration needs the predicted number of steps and finds λ₁', () => {
    for (const seed of [1, 7, 99]) {
      const { theta, a0 } = powerSetup(seed);
      let prev = Infinity;
      for (const r of [0.2, 0.5, 0.7, 0.9]) {
        const run = powerRun(r, theta, a0);
        expect(run.k).toBe(Math.ceil(powerItTheory(r, a0)));
        expect(run.rayleigh).toBeCloseTo(3, 9);
        expect(run.k > prev || prev === Infinity).toBe(true);
        prev = run.k;
      }
    }
    const def = defOf('power-iteration');
    for (const c of def.conditions) expect(play(def, c, 5).row.k as number).toBe(powerRun(c.value, powerSetup(5).theta, powerSetup(5).a0).k);
  });
  it('the Hilbert inverse is exact and the error tracks cond × ε while the residual stays tiny', () => {
    for (const n of [3, 5, 8]) {
      const H = hilbert(n);
      const Hi = hilbertInverse(n);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) expect(H[i].reduce((s, v, k) => s + v * Hi[k][j], 0)).toBeCloseTo(i === j ? 1 : 0, n < 8 ? 6 : 2);
    }
    expect(hilbertInverse(3)).toEqual([[9, -36, 30], [-36, 192, -180], [30, -180, 180]]);
    expect(hilbertCond(3)).toBeCloseTo(748, 6);
    expect(gaussSolve([[0, 1], [2, 0]], [3, 4])).toEqual([2, 3]);
    let prev = -Infinity;
    for (const n of [4, 6, 8, 10, 12]) {
      for (const seed of [1, 7]) {
        const { err, res } = hilbertRun(n, seed);
        expect(err).toBeLessThan(10 * hilbertCond(n) * EPS);
        expect(res).toBeLessThan(1e-14);
      }
      const e = Math.log10(hilbertRun(n, 1).err);
      expect(e).toBeGreaterThan(prev);
      prev = e;
    }
  });
  it('the surfer’s visit shares converge to the PageRank eigenvector', () => {
    const p = pagerank();
    expect(p.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    expect(p[1]).toBeCloseTo(p[4], 12); // B and E are each reached only from A
    expect(p.indexOf(Math.max(...p))).toBe(0);
    const f = surf(200000, 3);
    for (let i = 0; i < 5; i++) expect(Math.abs(f[i] - p[i])).toBeLessThan(0.01);
    const mean = (N: number) => [1, 2, 3, 4, 5, 6, 7, 8].reduce((s, seed) => s + surfTv(N, seed), 0) / 8;
    expect(mean(100) / mean(10000)).toBeGreaterThan(5);
    const def = defOf('pagerank-surfer');
    for (const c of def.conditions) expect(play(def, c, 2).row.fC as number).toBeCloseTo(surf(c.value, 2)[2], 9);
  });
});

describe('multivariable calculus practicals integrate, descend and circulate', () => {
  it('the Monte Carlo volume of the Steinmetz solid approaches 16/3', () => {
    for (const seed of [1, 7, 99]) {
      const { V, se } = steinmetz(100000, seed);
      expect(Math.abs(V - STEINMETZ)).toBeLessThan(4 * se);
    }
    const def = defOf('steinmetz-volume');
    for (const c of def.conditions) expect(play(def, c, 3).row.V as number).toBeCloseTo(steinmetz(c.value, 3).V, 9);
  });
  it('gradient descent at η = 2/(1 + κ) takes the predicted steps, and stretched bowls are slower', () => {
    for (const seed of [1, 7]) {
      const phi = gdStart(seed);
      for (const k of [1, 4, 16, 64]) {
        expect(gdRun(k, gdBestEta(k), phi).k).toBe(gdTheory(k));
        expect(gdRun(k, 2.2 / k, phi).diverged).toBe(true);
        const best = gdBestOnDial(k, phi);
        expect(gdRun(k, best, phi).k).toBeLessThanOrEqual(gdTheory(k));
        expect(Math.abs(Math.log10(best / gdBestEta(k)))).toBeLessThan(0.05);
      }
    }
    expect(gdTheory(64)).toBeGreaterThan(10 * gdTheory(4));
    const def = defOf('gd-condition');
    for (const c of def.conditions) expect(play(def, c, 4).row.k as number).toBe(gdRun(c.value, gdBestOnDial(c.value, gdStart(4)), gdStart(4)).k);
  });
  it('circulation equals the curl integral, matches the closed form, and closes on 3π/2 like 1/n²', () => {
    for (const n of [4, 8, 16, 32, 64]) {
      const v = polygon(n, 0.37);
      expect(circulation(v)).toBeCloseTo(curlIntegral(v), 10);
      expect(circulation(v)).toBeCloseTo(greenTheory(n), 10);
      expect(circulation(polygon(n, 0.37, true))).toBeCloseTo(-circulation(v), 10);
    }
    expect(greenTheory(4)).toBeCloseTo(2, 12);
    const gap = (n: number) => DISC - greenTheory(n);
    expect(gap(32) / gap(64)).toBeCloseTo(4, 1);
  });
});

describe('differential equations practicals integrate real ODEs', () => {
  it('small Lotka–Volterra cycles match 2π/√(ac) and large ones are slower', () => {
    for (const seed of [1, 7]) {
      const { a, c } = lvSetup(seed);
      const Ts = [0.05, 0.5, 2].map((A) => lvRun(A, a, c).T);
      expect(Math.abs(Ts[0] / lvLinear(a, c) - 1)).toBeLessThan(0.002);
      expect(Ts[1]).toBeGreaterThan(Ts[0]);
      expect(Ts[2]).toBeGreaterThan(Ts[1]);
    }
    const def = defOf('lotka-volterra');
    for (const c of def.conditions) expect(play(def, c, 2).row.T as number).toBeCloseTo(lvRun(c.value, lvSetup(2).a, lvSetup(2).c).T, 9);
  });
  it('the simulated steady state matches the undetermined-coefficients amplitude', () => {
    for (const z of [0.05, 0.1, 0.2, 0.35]) {
      const { x0, v0 } = resStart(3);
      for (const W of [0.7, resPeak(z), 1.3]) expect(Math.abs(resSim(z, W, x0, v0) / resAmpTheory(z, W) - 1)).toBeLessThan(0.01);
      expect(resAmpTheory(z, resPeak(z))).toBeCloseTo(resAmpMax(z), 9);
    }
  });
  it('the SIR outbreak ends at the final-size equation’s value', () => {
    expect(finalSize(2)).toBeCloseTo(0.7968, 4);
    for (const R0 of [1.5, 2, 3, 5]) {
      const { gamma, I0 } = sirSetup(5);
      const run = sirRun(R0, gamma, I0);
      expect(Math.abs(run.Rinf - finalSize(R0))).toBeLessThan(0.003);
      expect(run.Rinf).toBeLessThan(1);
    }
  });
});

describe('probability theory practicals simulate rooms, dice and random walks', () => {
  const within = (share: number, p: number, n: number) => Math.abs(share - p) < 4 * Math.sqrt((p * (1 - p)) / n) + 1e-9;
  it('the simulated birthday rooms scatter around the exact product', () => {
    expect(birthdayExact(23)).toBeCloseTo(0.5073, 4);
    expect(birthdayExact(22)).toBeLessThan(0.5);
    for (const n of [10, 23, 40, 60]) for (const seed of [1, 42]) expect(within(birthdayRun(n, seed).share, birthdayExact(n), ROOMS), `n = ${n}`).toBe(true);
  });
  it('dice sums match the exact convolution, and the CLT estimate is close', () => {
    expect(diceExact(1)).toBeCloseTo(0.5, 12);
    expect(diceExact(2)).toBeCloseTo(15 / 36, 12);
    for (const n of [1, 2, 10, 30]) {
      expect(Math.abs(diceClt(n) - diceExact(n)), `n = ${n}`).toBeLessThan(0.01);
      for (const seed of [3, 77]) expect(within(diceRun(n, seed).share, diceExact(n), SUMS), `n = ${n}`).toBe(true);
    }
  });
  it('the gambler’s ruin simulation agrees with the formula and the expected length', () => {
    expect(ruinExact(0.5)).toBe(0.5);
    expect(ruinDuration(0.5)).toBe(25);
    for (const p of [0.45, 0.5, 0.55, 0.6]) {
      const g = ruinRun(p, 5);
      expect(within(g.share, ruinExact(p), GAMES), `p = ${p}`).toBe(true);
      expect(Math.abs(g.meanSteps / ruinDuration(p) - 1), `p = ${p}`).toBeLessThan(0.08);
    }
  });
});

describe('foundations practicals sieve, divide and compound', () => {
  it('the sieve counts the known numbers of primes', () => {
    expect([100, 1000, 10000, 100000].map(primeCount)).toEqual([25, 168, 1229, 9592]);
  });
  it('Euclid’s average grows like the logarithmic law plus a roughly constant gap', () => {
    expect(euclidSteps(252, 198)).toBe(4);
    const gaps = [100, 1000, 10000, 100000].map((N) => euclidRun(N, 3).mean - euclidLead(N));
    for (const g of gaps) expect(Math.abs(g - gaps[3])).toBeLessThan(0.5);
  });
  it('compounding approaches e from below, with n times the gap near e/2', () => {
    expect(compound(1)).toBe(2);
    expect(compound(365)).toBeLessThan(Math.E);
    expect(Math.abs(scaledGap(100000) - Math.E / 2)).toBeLessThan(0.001);
  });
});

describe('abstract algebra practicals count orbits, generators and commuting pairs', () => {
  const within = (share: number, p: number, n: number) => Math.abs(share - p) < 4 * Math.sqrt((p * (1 - p)) / n) + 1e-9;
  it('brute-force necklace counts match Burnside', () => {
    expect([4, 6, 8, 10].map(necklaceOrbits)).toEqual([6, 14, 36, 108]);
    for (const n of [4, 6, 8, 10]) expect(burnside(n)).toBe(necklaceOrbits(n));
  });
  it('primitive roots are found by the order test, in the right proportion', () => {
    expect([2, 6, 7, 8].every((a) => isPrimitive(a, 11))).toBe(true);
    expect([1, 3, 4, 5, 9, 10].some((a) => isPrimitive(a, 11))).toBe(false);
    expect(primitiveShare(11)).toBeCloseTo(0.4, 12);
    for (const p of [11, 101, 1009, 10007]) for (const seed of [2, 9]) expect(within(primitiveRun(p, seed).share, primitiveShare(p), SAMPLES), `p = ${p}`).toBe(true);
  });
  it('commuting pairs match k(G)/|G|', () => {
    expect([1, 2, 3, 4].map((c) => classCount(GROUPS[c].elements))).toEqual([3, 5, 5, 7]);
    expect([1, 2, 3, 4].map((c) => GROUPS[c].elements.length)).toEqual([6, 8, 24, 120]);
    for (const c of [1, 2, 3, 4]) for (const seed of [4, 31]) expect(within(commuteRun(c, seed).share, commuteExact(c), COMM_PAIRS), `group ${c}`).toBe(true);
  });
});

describe('number theory practicals sieve, sample pairs and test bases', () => {
  const within = (share: number, p: number, n: number) => Math.abs(share - p) < 4 * Math.sqrt((p * (1 - p)) / n) + 1e-9;
  it('the prime race matches the known counts mod 4', () => {
    expect(primeRace(1000)).toEqual({ ones: 80, threes: 87 });
    expect(primeRace(1000000)).toEqual({ ones: 39175, threes: 39322 });
    for (const N of [1000, 10000, 100000, 1000000]) expect(threeShare(N)).toBeGreaterThan(0.5);
  });
  it('coprime pairs match the exact count and approach 6/π²', () => {
    expect(coprimeExact(10)).toBeCloseTo(0.63, 12);
    expect(coprimeExact(100)).toBeCloseTo(0.6087, 12);
    expect(coprimeExact(1000)).toBeCloseTo(0.608383, 12);
    expect(Math.abs(coprimeExact(1000000) - 6 / Math.PI ** 2)).toBeLessThan(1e-4);
    for (const N of [10, 100, 1000, 1000000]) for (const seed of [5, 12]) expect(within(coprimeRun(N, seed).share, coprimeExact(N), COP_PAIRS), `N = ${N}`).toBe(true);
  });
  it('Fermat liars match the exact count and the gcd formula', () => {
    expect([91, 341, 561, 1105].map((n) => Math.round(liarShare(n) * (n - 1)))).toEqual([36, 100, 320, 768]);
    for (const n of [91, 341, 561, 1105]) {
      expect(liarFormula(n)).toBeCloseTo(liarShare(n), 12);
      for (const seed of [6, 40]) expect(within(liarRun(n, seed).share, liarShare(n), BASES), `n = ${n}`).toBe(true);
    }
  });
});

describe('topology practicals enumerate spaces, build the Cantor set and decode a code', () => {
  const within = (share: number, p: number, n: number) => Math.abs(share - p) < 4 * Math.sqrt((p * (1 - p)) / n) + 1e-9;
  it('finds 1, 4, 29 and 355 topologies, with 1, 3, 19 and 219 of them T0', () => {
    expect([1, 2, 3, 4].map((n) => enumerateTopologies(n).total)).toEqual([1, 4, 29, 355]);
    expect([1, 2, 3, 4].map((n) => enumerateTopologies(n).t0)).toEqual([1, 3, 19, 219]);
  });
  it('the chaos game meets exactly 2^k boxes', () => {
    for (const k of [2, 4, 6, 8]) for (const seed of [1, 7]) expect(cantorRun(k, seed).boxes, `k = ${k}`).toBe(2 ** k);
  });
  it('the Hamming code is perfect and the decoder matches the exact error rate', () => {
    expect(minDistance()).toBe(3);
    expect(new Set(CODEWORDS).size).toBe(16);
    for (let w = 0; w < 128; w++) expect(CODEWORDS.filter((c) => { let x = c ^ w, n = 0; while (x) { n += x & 1; x >>= 1; } return n <= 1; })).toHaveLength(1);
    expect(CODEWORDS.every((c, d) => nearest(c) === d)).toBe(true);
    for (const p of [0.01, 0.05, 0.1, 0.2]) for (const seed of [3, 21]) expect(within(hammingRun(p, seed).share, blockError(p), WORDS), `p = ${p}`).toBe(true);
  });
});

describe('differential geometry practicals measure curves, triangles and holonomy', () => {
  it('inscribed polygons approach the ellipse from below with error falling like 1/n²', () => {
    expect(ELLIPSE_LENGTH).toBeCloseTo(9.688448220547675, 9);
    const errs = [4, 8, 16, 32].map((n) => ELLIPSE_LENGTH - polygonLength(n));
    for (const e of errs) expect(e).toBeGreaterThan(0);
    expect(errs[3] / errs[2]).toBeGreaterThan(0.24);
    expect(errs[3] / errs[2]).toBeLessThan(0.26);
  });
  it('random points give an area equal to the angle excess within sampling error', () => {
    expect(angleSum(90) - Math.PI).toBeCloseTo(Math.PI / 2, 12);
    for (const c of [30, 60, 90, 120])
      for (const seed of [2, 19]) {
        const e = sphereRun(c, seed);
        const p = e.inside / SPHERE_POINTS;
        expect(Math.abs(e.area - (angleSum(c) - Math.PI)), `θ0 = ${c}`).toBeLessThan(4 * 4 * Math.PI * Math.sqrt((p * (1 - p)) / SPHERE_POINTS));
      }
  });
  it('parallel transport turns a vector by the enclosed area', () => {
    for (const c of [30, 45, 60, 75]) expect(transport(c), `θ0 = ${c}`).toBeCloseTo(capDegrees(c), 6);
    expect(capDegrees(60)).toBeCloseTo(180, 9);
  });
});

describe('real analysis practicals trap an integral, sum a series and approximate a corner', () => {
  it('Darboux sums bracket the integral with gap (1 − 1/e)/n', () => {
    expect(GAUSS_INTEGRAL).toBeCloseTo(0.746824132812427, 10);
    for (const n of [4, 8, 16, 32]) {
      const { U, L, gap } = darboux(n);
      expect(L).toBeLessThan(GAUSS_INTEGRAL);
      expect(U).toBeGreaterThan(GAUSS_INTEGRAL);
      expect(gap).toBeCloseTo((1 - Math.exp(-1)) / n, 12);
    }
  });
  it('the Leibniz partial sums have error close to 1/N', () => {
    expect(leibniz(10)).toBeCloseTo(3.0418396189, 9);
    for (const n of [100, 1000, 10000]) expect(n * Math.abs(Math.PI - leibniz(n))).toBeCloseTo(1, 3);
  });
  it('Bernstein polynomials reproduce lines and miss the corner by about 1/√(2πn)', () => {
    expect(bernstein((x) => 3 * x - 1, 7, 0.3)).toBeCloseTo(-0.1, 12);
    expect(bernstein((x) => x * x, 10, 0.5)).toBeCloseTo(0.275, 12);
    expect(bernsteinError(4)).toBeCloseTo(0.1875, 12);
    expect(bernsteinError(256) * Math.sqrt(256)).toBeCloseTo(1 / Math.sqrt(2 * Math.PI), 2);
  });
});

describe('complex analysis practicals sample a contour, count zeros and check a residue integral', () => {
  it('the trapezoid rule on the circle has error 1/N! + 1/(2N)! + …', () => {
    expect(trapezoidCauchy(2) - 1).toBeCloseTo(Math.cosh(1) - 1, 12);
    expect(trapezoidCauchy(4) - 1).toBeCloseTo(1 / 24 + 1 / 40320 + 1 / 479001600, 12);
  });
  it('the winding count finds 1, 1, 1 and 5 zeros of z⁵ + 15z + 1', () => {
    expect([0.5, 1, 1.5, 2].map((R) => Math.round(windingDegrees(R) / 360))).toEqual([1, 1, 1, 5]);
  });
  it('the truncated integral approaches π/√2 with tail about 2/(3R³)', () => {
    expect(QUARTIC_EXACT).toBeCloseTo(2.221441469, 8);
    expect((QUARTIC_EXACT - quarticIntegral(20)) * 8000).toBeCloseTo(2 / 3, 3);
  });
});

describe('measure theory practicals build the Cantor set, watch mass pile up and test Fubini', () => {
  it('the Cantor stages leave 2ⁿ intervals of total length (2/3)ⁿ', () => {
    for (const n of [1, 2, 4, 8]) {
      expect(cantorIntervals(n)).toHaveLength(2 ** n);
      expect(cantorLength(n)).toBeCloseTo((2 / 3) ** n, 12);
    }
  });
  it('∫₀¹ n²x e^(−nx) dx = 1 − (1 + n)e^(−n) while fₙ(1/2) → 0', () => {
    for (const n of [1, 4, 16, 64]) expect(spikeIntegral(n)).toBeCloseTo(1 - (1 + n) * Math.exp(-n), 8);
    expect(spike(64, 0.5)).toBeLessThan(1e-9);
  });
  it('∫∫|f| on [ε, 1]² matches ln(1/ε) − arctan(1/ε) + arctan ε', () => {
    for (const e of [0.1, 0.01, 0.001, 0.0001]) expect(absDouble(e)).toBeCloseTo(absDoubleExact(e), 8);
    expect(absDoubleExact(0.1)).toBeCloseTo(0.931126, 5);
  });
});

describe('functional analysis practicals project |x|, sum Fourier energy and find a kernel eigenvalue', () => {
  it('the best constant for |x| on [−1, 1] is 1/2, with L² error √(1/6), and the error falls with degree', () => {
    expect(absFitError(0)).toBeCloseTo(Math.sqrt(1 / 6), 8);
    expect(absFitError(2)).toBeLessThan(absFitError(0));
    expect(absFitError(8)).toBeLessThan(absFitError(4));
    expect(absFitError(8)).toBeGreaterThan(0);
  });
  it('the square wave has bₖ = 4/(πk) for odd k and 0 for even k', () => {
    expect(squareCoeff(1)).toBeCloseTo(4 / Math.PI, 6);
    expect(squareCoeff(3)).toBeCloseTo(4 / (3 * Math.PI), 6);
    expect(Math.abs(squareCoeff(2))).toBeLessThan(1e-9);
    let exact = 0;
    for (let k = 1; k <= 27; k += 2) exact += 1 / (k * k);
    expect(squareShare(27)).toBeCloseTo((8 / Math.PI ** 2) * exact, 6);
  });
  it('the min(x, y) eigenvalue approaches 4/π² from above, with n² × error near 1/12', () => {
    for (const n of [5, 10, 20, 40]) expect(minKernelTop(n)).toBeGreaterThan(MIN_TOP);
    expect((minKernelTop(40) - MIN_TOP) * 1600).toBeCloseTo(1 / 12, 3);
  });
});

describe('discrete mathematics practicals count derangements, strings without 11 and spanning trees', () => {
  it('derangements of 3, 4, 6 and 8 objects are 2, 9, 265 and 14833', () => {
    expect([3, 4, 6, 8].map(countDerangements)).toEqual([2, 9, 265, 14833]);
  });
  it('strings without 11 are Fibonacci numbers and their ratio approaches φ from below', () => {
    expect([4, 8, 12, 16].map(countNo11)).toEqual([8, 55, 377, 2584]);
    for (const n of [4, 8, 12, 16]) expect(no11Ratio(n)).toBeLessThan(GOLDEN);
    expect(GOLDEN - no11Ratio(16)).toBeLessThan(1e-6);
  });
  it('Kₙ has nⁿ⁻² spanning trees among C(C(n, 2), n − 1) edge sets', () => {
    expect([3, 4, 5, 6].map((n) => countSpanningTrees(n).trees)).toEqual([3, 16, 125, 1296]);
    expect([3, 4, 5, 6].map((n) => countSpanningTrees(n).subsets)).toEqual([3, 20, 210, 3003]);
  });
});

describe('advanced graph theory practicals measure the giant component, matchings and Cheeger’s inequality', () => {
  it('the largest component is tiny below c = 1 and near ζ(c) above it', () => {
    expect(largestShare(0.5)).toBeLessThan(0.05);
    for (const c of [1.5, 2, 3]) expect(Math.abs(largestShare(c) - zeta(c))).toBeLessThan(0.05);
    expect(zeta(2)).toBeCloseTo(0.7968, 4);
  });
  it('greedy reaches at least half of the maximum matching, which is at least as large', () => {
    for (const d of [1, 2, 3, 5]) {
      const adj = bipartiteGraph(d);
      const g = greedyMatching(adj);
      const m = maximumMatching(adj);
      expect(m).toBeGreaterThanOrEqual(g);
      expect(2 * g).toBeGreaterThanOrEqual(m);
    }
  });
  it('cycles have μ₂ = 2 − 2cos(2π/n), h = 4/n, and h within Cheeger’s bounds', () => {
    for (const n of [6, 8, 12, 16]) {
      const [mu, h] = cycleData(n);
      expect(mu).toBeCloseTo(2 - 2 * Math.cos((2 * Math.PI) / n), 8);
      expect(h).toBeCloseTo(4 / n, 10);
      expect(mu / 2).toBeLessThanOrEqual(h + 1e-12);
      expect(h).toBeLessThanOrEqual(Math.sqrt(4 * mu));
      expect(cheegerRatio(n)).toBeCloseTo(1 / (n * Math.sin(Math.PI / n)), 8);
    }
  });
});

describe('mathematical statistics practicals compute coverage, estimator MSE and power', () => {
  it('Wald coverage at p = 0.1 falls well short of 95% for small n, and Wilson does better', () => {
    expect(coverage(10, 0.1, 'wald')).toBeCloseTo(0.6497, 3);
    expect(coverage(20, 0.1, 'wald')).toBeCloseTo(0.876, 3);
    expect(coverage(10, 0.1, 'wilson')).toBeCloseTo(0.9298, 3);
    for (const n of [10, 20, 50]) expect(coverage(n, 0.1, 'wilson')).toBeGreaterThan(coverage(n, 0.1, 'wald'));
  });
  it('the maximum-based estimator beats 2X̄ by about (n + 2)/3', () => {
    for (const n of [2, 5, 10, 20]) {
      const { mom, max } = uniformMse(n, 20000);
      expect(mom).toBeCloseTo(1 / (3 * n), 1);
      expect(Math.abs(mom / max / ((n + 2) / 3) - 1)).toBeLessThan(0.1);
    }
  });
  it('the binomial test has size 0.0207 and the power listed in the notes', () => {
    expect(POWER_N).toBe(20);
    expect(POWER_CUT).toBe(15);
    expect(binomPower(0.5)).toBeCloseTo(0.0207, 4);
    expect([0.6, 0.7, 0.8, 0.9].map((p) => Number(binomPower(p).toFixed(4)))).toEqual([0.1256, 0.4164, 0.8042, 0.9887]);
  });
});

describe('stochastic processes practicals simulate ruin, a queue and Brownian maxima', () => {
  it('gambler’s-ruin simulations agree with the exact formulas', () => {
    expect(edgeRuinExact(5)).toBeCloseTo(0.2683, 4);
    for (const i of [2, 4, 6, 8]) {
      const s = edgeRuinSim(i);
      expect(Math.abs(s.win - edgeRuinExact(i))).toBeLessThan(0.03);
      expect(Math.abs(s.rounds / edgeRuinDuration(i) - 1)).toBeLessThan(0.05);
    }
  });
  it('the simulated M/M/1 queue holds about ρ/(1 − ρ) customers', () => {
    for (const m of [1.25, 1.5, 2, 3]) {
      const s = queueSim(m);
      expect(Math.abs(s.L / queueTheory(m) - 1)).toBeLessThan(0.1);
      expect(Math.abs(s.busy - 1 / m)).toBeLessThan(0.02);
    }
  });
  it('about twice as many Brownian paths touch a level as end above it', () => {
    for (const a of [0.5, 1, 1.5, 2]) expect(Math.abs(shareAbove(a) - reflectionExact(a))).toBeLessThan(0.03);
    expect(reflectionExact(1)).toBeCloseTo(0.3173, 4);
  });
});

describe('numerical analysis practicals race root finders, interpolate Runge’s function and step a stiff equation', () => {
  it('bisection needs ⌈d log₂ 10⌉ halvings while Newton and secant need a handful', () => {
    for (const d of [2, 4, 8, 12]) {
      const r = rootRace(d);
      expect(r.bisect).toBe(Math.ceil(d * Math.log2(10)));
      expect(r.newton).toBeLessThanOrEqual(6);
      expect(r.secant).toBeLessThanOrEqual(7);
      expect(Math.max(r.errB, r.errN, r.errS)).toBeLessThan(10 ** -d);
    }
    expect(Math.abs(RACE_ROOT ** 3 - 2 * RACE_ROOT - 5)).toBeLessThan(1e-12);
  });
  it('equispaced errors grow with degree while Chebyshev errors fall', () => {
    const eq = [4, 8, 12, 16].map((n) => rungeError(n, 'equi'));
    const ch = [4, 8, 12, 16].map((n) => rungeError(n, 'cheb'));
    for (let i = 1; i < 4; i++) {
      expect(eq[i]).toBeGreaterThan(eq[i - 1]);
      expect(ch[i]).toBeLessThan(ch[i - 1]);
    }
    expect(eq[3]).toBeGreaterThan(14);
    expect(rungeNodes(2, 'cheb')[0]).toBeCloseTo(Math.sqrt(3) / 2, 12);
  });
  it('explicit Euler blows up past h = 0.04 while implicit Euler stays accurate', () => {
    expect(stiffEuler(0.01).errEx).toBeLessThan(1e-4);
    expect(stiffEuler(0.05).errEx).toBeGreaterThan(1000);
    for (const h of [0.01, 0.025, 0.04, 0.05]) expect(stiffEuler(h).errIm).toBeLessThan(5e-4);
    expect(stiffExact(0)).toBeCloseTo(0, 12);
  });
});

describe('optimization practicals bound a knapsack, batch SGD and simulate a newsvendor', () => {
  it('branch and bound matches dynamic programming between the greedy value and the LP bound', () => {
    for (const n of [10, 15, 20, 25]) {
      const k = knapInstance(n);
      const r = knapSolve(k);
      expect(r.bb).toBe(r.opt);
      expect(r.greedy).toBeLessThanOrEqual(r.opt);
      expect(r.lp).toBeGreaterThanOrEqual(r.opt);
      expect(r.nodes).toBeLessThan(2 ** (n + 1));
      expect(r.nodes).toBeLessThanOrEqual(110);
    }
  });
  it('larger batches leave a smaller excess loss', () => {
    const ex = [1, 4, 16, 64].map(sgdMeanExcess);
    for (let i = 1; i < 4; i++) expect(ex[i]).toBeLessThan(ex[i - 1]);
    expect(sgdRun(1, 0).excess).toBeGreaterThan(0);
    for (const e of ex) expect(Math.log10(e)).toBeGreaterThan(-4.5);
    expect(Math.log10(ex[0])).toBeLessThan(-1);
  });
  it('the simulated best order is within 3 of the critical-ratio order', () => {
    for (const c of [8, 6, 4, 2]) {
      const r = newsvendor(c);
      expect(r.qstar).toBeCloseTo(50 + 10 * (10 - c), 12);
      expect(Math.abs(r.qsim - r.qstar)).toBeLessThanOrEqual(3);
      expect(Math.abs(r.simProfit - r.expProfit) / r.expProfit).toBeLessThan(0.03);
    }
  });
});

describe('modelling practicals iterate the logistic map, spread random walks and count extinctions', () => {
  it('the logistic map goes from a fixed point through 2- and 4-cycles to chaos', () => {
    expect([2.8, 3.2, 3.5].map((r) => logisticOrbit(r).period)).toEqual([1, 2, 4]);
    expect(logisticOrbit(3.9).period).toBeGreaterThan(32);
    for (const r of [2.8, 3.2, 3.5]) expect(logisticOrbit(r).lyap).toBeLessThan(0);
    expect(logisticOrbit(3.9).lyap).toBeGreaterThan(0.3);
    expect(logisticOrbit(2.8).lyap).toBeCloseTo(Math.log(Math.abs(2 - 2.8)), 6);
  });
  it('random walks spread like √n', () => {
    for (const n of [16, 64, 256, 1024]) expect(Math.abs(walkSpread(n).rms / Math.sqrt(n) - 1)).toBeLessThan(0.05);
  });
  it('the extinct fraction is close to μ/λ', () => {
    for (const mu of [0.2, 0.4, 0.6, 0.8]) expect(Math.abs(birthDeath(mu).frac - mu)).toBeLessThan(0.02);
  });
});

describe('electromagnetism practicals relax Laplace’s equation, step a cyclotron orbit and estimate flux', () => {
  it('relaxation converges to the symmetric centre value 25 V, with sweeps growing with the grid', () => {
    const runs = [9, 17, 25, 33].map(relaxGrid);
    for (const g of runs) expect(Math.abs(g.centre - 25)).toBeLessThan(0.05);
    for (let i = 1; i < runs.length; i++) expect(runs[i].sweeps).toBeGreaterThan(runs[i - 1].sweeps);
  });
  it('Euler gains speed by (1 + (2π/N)²)^(N/2) while Boris keeps it', () => {
    for (const n of [20, 50, 100, 200]) {
      const o = orbitGain(n);
      expect(o.euler / (1 + ((2 * Math.PI) / n) ** 2) ** (n / 2)).toBeCloseTo(1, 9);
      expect(Math.abs(o.boris - 1)).toBeLessThan(1e-9);
    }
  });
  it('the flux through the cube is 1 inside and 0 outside, within 3 standard errors', () => {
    for (const s of [0, 0.25, 0.75, 1.25]) {
      const f = cubeFlux(s);
      expect(Math.abs(f.flux - (s < 0.5 ? 1 : 0))).toBeLessThan(3 * f.se);
    }
  });
});

describe('thermodynamics practicals climb a reservoir ladder, integrate a Carnot cycle and fit vapour pressures', () => {
  it('entropy generated is positive and falls roughly as 1/N towards 41.67/N', () => {
    const runs = [1, 2, 5, 20].map(ladder);
    for (const l of runs) {
      expect(l.gen).toBeGreaterThan(0);
      expect(l.body).toBeCloseTo(1000 * Math.log(4 / 3), 9);
    }
    for (let i = 1; i < runs.length; i++) expect(runs[i].gen).toBeLessThan(runs[i - 1].gen);
    expect(Math.abs(runs[3].scaled - 41.667)).toBeLessThan(0.5);
  });
  it('the integrated cycle reproduces the Carnot efficiency and Q_c/Q_h = T_c/T_h', () => {
    for (const t of [400, 500, 600, 800]) {
      const c = carnotCycle(t);
      expect(c.e).toBeCloseTo(1 - 300 / t, 6);
      expect(c.Qc / c.Qh).toBeCloseTo(300 / t, 6);
      expect(c.Qh).toBeCloseTo(8.314 * t * Math.log(2), 3);
    }
  });
  it('the fitted latent heat is exact without noise and within 3 standard errors with it', () => {
    expect(vapourFit(0).L).toBeCloseTo(40.7, 9);
    for (const s of [0.01, 0.03, 0.05]) {
      const f = vapourFit(s);
      expect(Math.abs(f.L - 40.7)).toBeLessThan(3 * f.seL);
    }
  });
});

describe('statistical mechanics practicals share energy between solids, simulate the Ising model and sample molecular speeds', () => {
  it('the relative spread of the energy split falls as 1/√N', () => {
    const runs = [10, 30, 100, 300].map(sharing);
    for (const s of runs) {
      expect(s.p.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
      expect(Math.abs(s.scaled - 1)).toBeLessThan(0.03);
    }
    for (let i = 1; i < runs.length; i++) expect(runs[i].rel).toBeLessThan(runs[i - 1].rel);
  });
  it('the simulated lattice orders below T_c, close to Onsager, and disorders above it', () => {
    for (const t of [1.5, 2.0]) expect(Math.abs(isingRun(t).m - isingRun(t).exact)).toBeLessThan(0.02);
    expect(isingRun(2.5).exact).toBe(0);
    expect(isingRun(3.5).m).toBeLessThan(isingRun(2.5).m);
    expect(isingRun(2.5).m).toBeLessThan(isingRun(2.0).m);
  });
  it('sampled mean speeds are within 1 % of √(8kT/πm)', () => {
    for (const t of [100, 300, 600, 1000]) expect(Math.abs(maxwellSample(t).ratio - 1)).toBeLessThan(0.01);
  });
});

describe('optics practicals build two-slit fringes from wavelets, resolve the sodium doublet and fit Malus’s law to photon counts', () => {
  it('the first bright fringe moves out in proportion to λ, within 1 % of λL/d', () => {
    const runs = [450, 532, 633, 700].map(youngFringe);
    for (const g of runs) expect(Math.abs(g.ratio - 1)).toBeLessThan(0.01);
    for (let i = 1; i < runs.length; i++) expect(runs[i].y).toBeGreaterThan(runs[i - 1].y);
  });
  it('the doublet is resolved only once N exceeds λ/Δλ ≈ 982', () => {
    expect(doubletDip(500).dip).toBeGreaterThan(0.99);
    expect(doubletDip(1000).dip).toBeLessThan(0.81);
    expect(doubletDip(2000).dip).toBeLessThan(doubletDip(1000).dip);
  });
  it('the fitted I₀ lies within 3 standard errors of N₀, and the standard error falls with N₀', () => {
    const runs = [100, 1000, 10000, 100000].map(malusFit);
    for (const g of runs) expect(g.relErr).toBeLessThan(3 * g.relSe);
    for (let i = 1; i < runs.length; i++) expect(runs[i].relSe).toBeLessThan(runs[i - 1].relSe);
  });
});


describe('relativity practicals count dilated muon decays, integrate a 1 g rocket and boost pion decays', () => {
  it('the surviving muon fraction rises with speed and stays within 3 binomial errors of e^(−L/γβcτ)', () => {
    const runs = [0.9, 0.99, 0.995, 0.999].map(muonSurvival);
    for (const g of runs) expect(Math.abs(g.f - g.theory)).toBeLessThan(3 * g.se);
    for (let i = 1; i < runs.length; i++) expect(runs[i].f).toBeGreaterThan(runs[i - 1].f);
    for (const g of runs) expect(g.galilean).toBeLessThan(1e-6);
  });
  it('the Runge–Kutta rocket matches exact hyperbolic motion and never reaches c', () => {
    for (const t of [0.5, 1, 2, 4]) {
      const g = rocket(t);
      expect(Math.abs(g.x - g.xExact)).toBeLessThan(1e-6 * Math.max(1, g.xExact));
      expect(Math.abs(g.t - g.tExact)).toBeLessThan(1e-6 * Math.max(1, g.tExact));
      expect(g.beta).toBeLessThan(1);
    }
  });
  it('every photon pair reconstructs the π⁰ mass and none opens narrower than 2 arcsin(1/γ)', () => {
    for (const e of [200, 500, 1000, 5000]) {
      const g = pionDecays(e);
      expect(g.maxMassErr).toBeLessThan(1e-6);
      expect(g.ratio).toBeGreaterThanOrEqual(1 - 1e-9);
      expect(g.ratio).toBeLessThan(1.001);
    }
  });
});


describe('atomic and molecular practicals solve a Morse bond, fit a Boltzmann plot and run Einstein’s rates', () => {
  it('the finite-difference Morse ground state converges to the exact value about fourfold per doubling', () => {
    const ex = morseExact();
    const errs = [50, 100, 200, 400].map((n) => Math.abs(morseFD(n).E0 - ex.E0));
    for (let i = 1; i < errs.length; i++) expect(errs[i - 1] / errs[i]).toBeGreaterThan(3.5);
    expect(errs[3]).toBeLessThan(1e-4);
    expect(Math.abs(morseFD(400).gap - ex.gap)).toBeLessThan(5e-4);
  });
  it('the Boltzmann plot recovers each temperature within 3 standard errors and the peak moves up with T', () => {
    const runs = [20, 77, 300, 1000].map(rotThermo);
    for (const g of runs) expect(Math.abs(g.ratio - 1)).toBeLessThan(3 * g.relSe + 0.002);
    for (let i = 1; i < runs.length; i++) expect(runs[i].peak).toBeGreaterThan(runs[i - 1].peak);
  });
  it('Einstein’s rates bring the populations to the Boltzmann ratio and never invert them', () => {
    for (const t of [300, 1000, 3000, 10000]) {
      const g = einsteinRates(t);
      expect(Math.abs(g.rel - 1)).toBeLessThan(0.03);
      expect(g.ratio).toBeLessThan(1);
    }
  });
});


describe('nuclear and particle practicals follow a decay chain, tunnel alphas and fit tracks', () => {
  it('the daughter count at the Bateman peak is within 3 binomial errors and the peak moves later for longer-lived daughters', () => {
    const runs = [0.25, 0.5, 2, 4].map(decayChain);
    for (const g of runs) expect(Math.abs(g.ratio - 1)).toBeLessThan(3 * g.se);
    for (let i = 1; i < runs.length; i++) expect(runs[i].tPeak).toBeGreaterThan(runs[i - 1].tPeak);
  });
  it('Simpson’s Gamow factor matches the closed form and higher Q means far shorter half-lives', () => {
    const runs = [4.27, 5, 6, 7].map(alphaWkb);
    for (const g of runs) expect(Math.abs(g.G - g.Gexact)).toBeLessThan(1e-5);
    for (let i = 1; i < runs.length; i++) expect(runs[i].logT).toBeLessThan(runs[i - 1].logT - 3);
    expect(Math.abs(runs[0].logT - 9.65)).toBeLessThan(0.5);
  });
  it('the momentum resolution grows roughly in proportion to p', () => {
    const runs = [0.5, 1, 2, 5].map(trackFit);
    for (let i = 1; i < runs.length; i++) expect(runs[i].rms).toBeGreaterThan(runs[i - 1].rms);
    expect(runs[3].rms / runs[0].rms).toBeGreaterThan(7);
    expect(Math.abs(runs[3].ratio - 1)).toBeLessThan(0.15);
  });
});

describe('condensed matter practicals drift electrons, diagonalise a chain and sample an Ising magnet', () => {
  it('the simulated drift is proportional to τ and matches eτE/m within 3 errors of the start-up value', () => {
    const runs = [10, 20, 30, 40].map(drudeDrift);
    for (const g of runs) expect(Math.abs(g.ratio - g.expect)).toBeLessThan(3 * g.se);
    for (let i = 1; i < runs.length; i++) expect(runs[i].vd).toBeGreaterThan(runs[i - 1].vd);
  });
  it('the chain’s branch ends match the zone-edge and k = 0 formulas and the gap widens with M/m', () => {
    const runs = [1, 2, 3, 5].map(ringModes);
    for (const g of runs) {
      expect(g.acTop).toBeCloseTo(g.acEdge, 9);
      expect(g.opBottom).toBeCloseTo(g.opEdge, 9);
      expect(g.opTop).toBeCloseTo(g.opZero, 9);
    }
    expect(runs[0].gap).toBeCloseTo(0, 9);
    for (let i = 1; i < runs.length; i++) expect(runs[i].gap).toBeGreaterThan(runs[i - 1].gap);
  });
  it('the Ising magnetisation follows Onsager below T_c and collapses above it', () => {
    const runs = [1.5, 2, 2.5, 3].map(cmpIsing);
    expect(Math.abs(runs[0].diff)).toBeLessThan(0.01);
    expect(Math.abs(runs[1].diff)).toBeLessThan(0.02);
    expect(runs[2].mOns).toBe(0);
    expect(runs[3].mAbs).toBeLessThan(0.3);
    for (let i = 1; i < runs.length; i++) expect(runs[i].mAbs).toBeLessThan(runs[i - 1].mAbs);
    expect(onsagerM(2.26)).toBeGreaterThan(0);
  });
});

describe('plasma physics practicals', () => {
  it('the grad-B drift approaches W⊥/(qBL) as the gradient lengthens', () => {
    const runs = [5, 10, 20, 40].map(gradBDrift);
    for (const r of runs) {
      expect(Math.abs(r.ratio - 1)).toBeLessThan(0.01);
      expect(Math.abs(r.energy - 1)).toBeLessThan(1e-9);
    }
    for (let i = 1; i < runs.length; i++) {
      expect(runs[i].drift).toBeLessThan(runs[i - 1].drift);
      expect(Math.abs(runs[i].ratio - 1)).toBeLessThan(Math.abs(runs[i - 1].ratio - 1));
    }
  });
  it('mirror losses match the particles launched inside the loss cone', () => {
    const runs = [2, 4, 8, 16].map(mirrorRun);
    for (const r of runs) {
      expect(Math.abs(r.frac - r.cone)).toBeLessThan(0.01);
      expect(Math.abs(r.frac - r.theory)).toBeLessThan(3 * r.se);
    }
    for (let i = 1; i < runs.length; i++) expect(runs[i].frac).toBeLessThan(runs[i - 1].frac);
  });
  it('the particle-in-cell plasma oscillates at √n₀', () => {
    const runs = [0.25, 1, 2.25, 4].map(picRun);
    for (const r of runs) expect(Math.abs(r.ratio - 1)).toBeLessThan(0.002);
    expect(runs[0].crossings).toBeGreaterThanOrEqual(5);
  });
});

describe('quantum field theory practicals', () => {
  it('the lattice wave packet moves at the lattice group velocity', () => {
    const runs = [0, 0.25, 0.5, 1].map(kgPacket);
    for (const r of runs) expect(Math.abs(r.ratio - 1)).toBeLessThan(0.005);
    for (let i = 1; i < runs.length; i++) expect(runs[i].speed).toBeLessThan(runs[i - 1].speed);
  });
  it('the regulated mode sum leaves −π/24 once the bulk part is removed', () => {
    const runs = [5, 10, 20, 40].map((L) => casimirSum(L));
    for (const r of runs) expect(Math.abs(r.ratio - 1)).toBeLessThan(0.03);
    expect(Math.abs(runs[3].ratio - 1)).toBeLessThan(0.001);
  });
  it('the diagram series is asymptotic, with the best order falling as λ grows', () => {
    const runs = [0.1, 0.2, 0.3, 0.5].map(z0Run);
    for (let i = 1; i < runs.length; i++) expect(runs[i].best).toBeLessThan(runs[i - 1].best);
    expect(runs[0].bestErr).toBeLessThan(1e-5);
  });
});

describe('quantum information practicals', () => {
  it('the sampled singlet pairs violate CHSH as quantum mechanics predicts', () => {
    const runs = [15, 30, 45, 60].map(chshRun);
    for (const r of runs) {
      expect(Math.abs(r.absS - r.theory)).toBeLessThan(4 * r.se);
      expect(r.z).toBeGreaterThan(3);
    }
    expect(runs[2].absS).toBeGreaterThan(runs[0].absS);
  });
  it('the Grover simulation peaks where the rotation formula says', () => {
    const runs = [4, 6, 8, 10].map(groverRun);
    for (const r of runs) {
      expect(r.dev).toBeLessThan(1e-9);
      expect(r.best).toBe(r.formula);
      expect(r.pBest).toBeGreaterThan(0.95);
    }
  });
  it('an intercept–resend eavesdropper leaves an error rate near f/4', () => {
    const runs = [0, 0.25, 0.5, 1].map(bb84Run);
    expect(runs[0].qber).toBe(0);
    for (const r of runs.slice(1)) expect(Math.abs(r.qber - r.expected)).toBeLessThan(4 * Math.max(r.se, 0.002));
  });
});

describe('particle physics practicals', () => {
  it('the rebuilt Z mass spreads by about σ/√2', () => {
    const runs = [0.5, 1, 2, 4].map(zPeakRun);
    for (const r of runs) {
      expect(Math.abs(r.meanM - 91.1876)).toBeLessThan(0.6);
      expect(Math.abs(r.resPct / r.predicted - 1)).toBeLessThan(0.08);
    }
  });
  it('muon neutrinos disappear most near the first oscillation maximum', () => {
    const runs = [150, 295, 500, 810].map(oscRun);
    for (const r of runs) expect(Math.abs(r.frac - r.expected)).toBeLessThan(4 * r.se + 1e-9);
    expect(runs[1].frac).toBeLessThan(Math.min(runs[0].frac, runs[2].frac, runs[3].frac));
  });
  it('the windowed maximum-likelihood fit recovers the muon lifetime', () => {
    const runs = [100, 400, 1600, 6400].map(muonRun);
    for (const r of runs) expect(Math.abs(r.pull)).toBeLessThan(3.5);
    expect(runs[3].err).toBeLessThan(runs[0].err / 7);
  });
});

describe('computational physics practicals', () => {
  it('the Verlet energy error is bounded and scales as h²', () => {
    const runs = [0.4, 0.2, 0.1, 0.05].map(pendulumRun);
    for (const r of runs) expect(Math.abs(r.scaled / runs[3].scaled - 1)).toBeLessThan(0.01);
    for (let i = 1; i < runs.length; i++) expect(runs[i - 1].maxDev / runs[i].maxDev).toBeGreaterThan(3.9);
  });
  it('over-relaxation converges fastest near the optimal ω', () => {
    const runs = [1, 1.5, 1.73, 1.9].map(sorRun);
    for (const r of runs) expect(Math.abs(r.centre - 0.25)).toBeLessThan(1e-4);
    expect(runs[2].sweeps).toBeLessThan(Math.min(runs[0].sweeps, runs[1].sweeps, runs[3].sweeps));
    expect(runs[0].sweeps / runs[2].sweeps).toBeGreaterThan(5);
    expect(omegaOpt(20)).toBeCloseTo(1.7295, 4);
  });
  it('FTCS blows up just past r = 1/2', () => {
    const runs = [0.25, 0.45, 0.5, 0.55].map(ftcsRun);
    for (const r of runs.slice(0, 3)) expect(r.err).toBeLessThan(0.005);
    expect(runs[3].err).toBeGreaterThan(0.05);
    expect(Math.abs(runs[3].G)).toBeGreaterThan(1);
    expect(Math.abs(runs[2].G)).toBeLessThan(1);
  });
});

describe('astronomy practicals', () => {
  it('transit depths match (R_p/R⋆)² within 4 errors, and an Earth is only a weak detection', () => {
    const runs = [1, 2.5, 4, 11.2].map(transitRun);
    for (const r of runs) expect(Math.abs(r.depth - r.trueDepth)).toBeLessThan(4 * r.err);
    expect(runs[0].signif).toBeLessThan(5);
    expect(runs[3].signif).toBeGreaterThan(100);
  });
  it('parallax distances lose precision in proportion to distance', () => {
    const runs = [10, 100, 300, 1000].map(parallaxRun);
    for (const r of runs) expect(Math.abs(r.pHat - r.pTrue)).toBeLessThan(4 * r.err);
    expect(runs[3].relErr).toBeGreaterThan(50 * runs[0].relErr);
  });
  it('distant galaxies pin down H₀ best', () => {
    const runs = [10, 30, 100, 300].map(hubbleRun);
    for (const r of runs) expect(Math.abs(r.H - 70)).toBeLessThan(4 * r.err + 1);
    expect(runs[3].err).toBeLessThan(runs[0].err / 5);
  });
});

describe('cosmology practicals', () => {
  it('Runge–Kutta ages match the exact flat-universe formula', () => {
    for (const l of [0, 0.5, 0.7, 0.9]) {
      const r = friedmannRun(l);
      expect(Math.abs(r.h0t0 - r.exact)).toBeLessThan(1e-5);
    }
    expect(friedmannRun(0.7).age).toBeCloseTo(13.47, 2);
  });
  it('a hotter freeze-out makes more helium, close to the expected fraction', () => {
    const runs = [0.6, 0.7, 0.8, 0.9].map(bbnRun);
    for (const r of runs) expect(Math.abs(r.Y - r.expected)).toBeLessThan(0.003);
    for (let i = 1; i < runs.length; i++) expect(runs[i].Y).toBeGreaterThan(runs[i - 1].Y);
  });
  it('fitted CMB temperatures lie within 4 errors and the error scales with the noise', () => {
    const runs = [0.1, 1, 5, 10].map(cmbFitRun);
    for (const r of runs) expect(Math.abs(r.pull)).toBeLessThan(4);
    expect(runs[3].err / runs[0].err).toBeGreaterThan(80);
  });
});

describe('general relativity practicals', () => {
  it('perihelion shifts exceed 6π/p and approach it far out', () => {
    const runs = [10, 20, 50, 100].map(precessRun);
    for (const r of runs) expect(r.ratio).toBeGreaterThan(1);
    expect(runs[3].ratio).toBeLessThan(1.06);
    expect(runs[0].shift).toBeCloseTo(210.283, 2);
  });
  it('traced light bending matches 4GM/(c²b) to a few parts per million', () => {
    for (const b of [1, 2, 5, 10]) expect(Math.abs(bendRun(b).ratio - 1)).toBeLessThan(1e-5);
    expect(bendRun(1).defl).toBeCloseTo(1.7516, 3);
  });
  it('chirp-mass fits lie within 4 errors of the truth', () => {
    for (const m of [1.2, 5, 15, 28.1]) expect(Math.abs(chirpRun(m).pull)).toBeLessThan(4);
  });
});

describe('astrophysics practicals', () => {
  it('finds the Lane–Emden surfaces, exactly π for n = 1', () => {
    expect(laneRun(1).xi1).toBeCloseTo(Math.PI, 5);
    expect(laneRun(1).ratio).toBeCloseTo(Math.PI ** 2 / 3, 4);
    expect(laneRun(3).xi1).toBeCloseTo(6.89685, 4);
    expect(laneRun(4).ratio).toBeGreaterThan(600);
  });
  it('lets far more photons through a scattering slab than e^(−τ)', () => {
    for (const t of [0.5, 1, 2, 5]) {
      const g = slabRun(t);
      expect(g.trans).toBeGreaterThan(g.expDirect);
      expect(g.trans + g.refl).toBeCloseTo(100, 6);
    }
  });
  it('fits apparent jet speeds within 4 errors of the model', () => {
    for (const t of [2, 5, 10, 30]) expect(Math.abs(jetRun(t).pull)).toBeLessThan(4);
  });
});

describe('gravitational physics practicals', () => {
  it('recovers matched-filter SNRs near A√(N/2), and noise alone stays small', () => {
    for (const a of [0.05, 0.1, 0.2, 0.4]) {
      const g = mfRun(a);
      expect(Math.abs(g.snr - g.expected)).toBeLessThan(4);
      expect(Math.abs(g.noiseOnly)).toBeLessThan(4);
    }
    expect(mfRun(0.1).expected).toBeCloseTo(4.4721, 3);
  });
  it('fits binary-pulsar decay within 4 errors of general relativity, more precisely with time', () => {
    for (const t of [5, 10, 20, 40]) expect(Math.abs(bpRun(t).pull)).toBeLessThan(4);
    expect(bpRun(40).err).toBeLessThan(bpRun(5).err / 50);
    expect(bpRun(30 as number).shift).toBeCloseTo(38.6, 0);
  });
  it('integrates Hawking evaporation to the exact M₀³/(3K)', () => {
    for (const m of [0.1, 1, 1.73, 10]) expect(Math.abs(hawkRun(m).relErr)).toBeLessThan(1e-6);
    expect(hawkRun(1).exact).toBeCloseTo(2.6647, 3);
  });
});

describe('general biology practicals', () => {
  it('loses heterozygosity close to H₀(1 − 1/2N)ᵗ, faster in small populations', () => {
    for (const n of [10, 25, 50, 100]) {
      const g = driftRun(n);
      expect(Math.abs(g.H - g.expected)).toBeLessThan(0.03);
    }
    expect(driftRun(10).fixed).toBeGreaterThan(driftRun(100).fixed);
    expect(driftRun(50).expected).toBeCloseTo(0.33449, 4);
  });
  it('recovers K_m within 25 % and V_max within 10 % from noisy rates', () => {
    for (const k of [0.5, 1, 2, 4]) {
      const m = mmRun(k);
      expect(Math.abs(m.km / k - 1)).toBeLessThan(0.25);
      expect(Math.abs(m.vmax / 100 - 1)).toBeLessThan(0.1);
    }
    expect(mmRun(2).v2).toBeCloseTo(50, 6);
  });
  it('integrates logistic growth to the exact time to K/2', () => {
    for (const r of [0.2, 0.5, 1, 2]) {
      const g = logisticRun(r);
      expect(Math.abs(g.half / g.exact - 1)).toBeLessThan(1e-6);
    }
    expect(logisticRun(1).exact).toBeCloseTo(4.59512, 4);
  });
});

describe('cell biology practicals', () => {
  it('recovers the diffusion coefficient from the mean-square displacement', () => {
    for (const d of [0.1, 0.5, 1, 2]) expect(Math.abs(walkRun(d).Dfit / d - 1)).toBeLessThan(0.1);
    expect(walkRun(1).expectedEnd).toBeCloseTo(8, 9);
  });
  it('steps at Michaelis–Menten speeds with Poisson randomness', () => {
    for (const a of [10, 50, 200, 1000]) {
      const g = stepRun(a);
      expect(Math.abs(g.speed / g.expected - 1)).toBeLessThan(0.05);
      expect(Math.abs(g.randomness - 1)).toBeLessThan(0.3);
    }
    expect(stepRun(50).expected).toBeCloseTo(0.4, 9);
  });
  it('fits K_d within 20 % and B_max within 5 % from noisy binding', () => {
    for (const k of [0.5, 1, 2, 5]) {
      const g = bindRun(k);
      expect(Math.abs(g.kd / k - 1)).toBeLessThan(0.2);
      expect(Math.abs(g.bmax / 10000 - 1)).toBeLessThan(0.05);
    }
    expect(bindRun(2).b2).toBeCloseTo(5000, 6);
  });
});

describe('genetics and genomics practicals', () => {
  it('detects linkage more often the further r is from 0.5', () => {
    const ps = [0.5, 0.45, 0.4, 0.3].map((r) => linkageRun(r).power);
    expect(ps[0]).toBeLessThan(10);
    expect(ps[3]).toBeGreaterThan(95);
    for (let i = 1; i < ps.length; i++) expect(ps[i]).toBeGreaterThan(ps[i - 1]);
    expect(linkageRun(0.4).expChi).toBeCloseTo(8.96, 9);
  });
  it('recovers the heritability from the response to truncation selection', () => {
    for (const h2 of [0.2, 0.4, 0.6, 0.8]) {
      const g = truncationRun(h2);
      expect(Math.abs(g.S - 1.4)).toBeLessThan(0.1);
      expect(Math.abs(g.realised - h2)).toBeLessThan(0.05);
    }
  });
  it('spreads a drive only when the construct converts the other allele', () => {
    expect(Math.abs(driveRun(0).mean - 0.05)).toBeLessThan(0.02);
    for (const e of [0.5, 0.8, 0.95]) {
      const g = driveRun(e);
      expect(Math.abs(g.mean - g.det)).toBeLessThan(0.03);
    }
    expect(driveRun(0.95).mean).toBeGreaterThan(0.99);
  });
});

describe('molecular biology practicals', () => {
  it('recovers the qPCR efficiency from the standard curve', () => {
    for (const e of [0.8, 0.9, 0.95, 1]) expect(Math.abs(qpcrRun(e).Efit - 100 * e)).toBeLessThan(1);
    expect(qpcrRun(1).shift).toBeCloseTo(3.3219, 4);
  });
  it('gives telegraph-model means and Fano factors for a bursting promoter', () => {
    for (const k of [0.05, 0.1, 0.3, 1]) {
      const g = burstRun(k);
      expect(Math.abs(g.mean / g.meanTheory - 1)).toBeLessThan(0.15);
      expect(Math.abs(g.fano / g.fanoTheory - 1)).toBeLessThan(0.2);
    }
    expect(burstRun(0.1).meanTheory).toBeCloseTo(20, 9);
  });
  it('leaves about e^(−c) of the genome uncovered', () => {
    for (const c of [1, 2, 4]) expect(Math.abs(shotgunRun(c).uncovered / (100 * Math.exp(-c)) - 1)).toBeLessThan(0.1);
    expect(shotgunRun(8).uncovered).toBeLessThan(0.1);
    expect(shotgunRun(2).reads).toBe(1333);
  });
});

describe('developmental biology practicals', () => {
  it('recovers the gradient length scale, which grows with the diffusion constant', () => {
    const ls = [1, 5, 10, 20].map((D) => gradientRun(D));
    for (const g of ls) expect(Math.abs(g.lamFit / g.lamTheory - 1)).toBeLessThan(0.1);
    for (let i = 1; i < ls.length; i++) expect(ls[i].lamFit).toBeGreaterThan(ls[i - 1].lamFit);
    expect(gradientRun(10).lamTheory).toBeCloseTo(131.5764, 3);
  });
  it('lays down somites at the clock period, with only a few per cent of scatter', () => {
    for (const T of [30, 60, 90, 150]) {
      const g = clockRun(T);
      expect(Math.abs(g.mean / g.meanTheory - 1)).toBeLessThan(0.02);
      expect(g.cv).toBeLessThan(6);
    }
    expect(clockRun(90).meanTheory).toBeCloseTo(108, 9);
  });
  it('loses clones to drift faster in a small niche than in a large one', () => {
    const gs = [4, 8, 16, 32].map((N) => drifttRun(N));
    for (let i = 1; i < gs.length; i++) expect(gs[i].clones).toBeGreaterThan(gs[i - 1].clones);
    expect(gs[0].fixed).toBeGreaterThan(gs[3].fixed);
    expect(gs[3].fixed).toBeLessThan(1);
    for (const g of gs) expect(g.size).toBeGreaterThan(2);
  });
});

describe('microbiology practicals', () => {
  it('gives a plate count whose scatter follows the Poisson law', () => {
    for (const d of [1e5, 1e6, 1e7]) {
      const g = dilutionRun(d);
      expect(Math.abs(g.cv / g.cvTheory - 1)).toBeLessThan(0.15);
      expect(Math.abs(g.mean / 1.5e8 - 1)).toBeLessThan(0.25);
    }
    expect(dilutionRun(1e5).countable).toBe(100);
    expect(dilutionRun(1e6).countable).toBe(0);
  });
  it('recovers the burst size from the plateau of a one-step curve', () => {
    for (const b of [50, 100, 200, 400]) {
      const g = oneStepRun(b);
      expect(Math.abs(g.estBurst / b - 1)).toBeLessThan(0.02);
      expect(g.latent).toBeGreaterThanOrEqual(15);
      expect(g.latent).toBeLessThanOrEqual(30);
    }
  });
  it('shows the variance far exceeding the mean in a fluctuation test', () => {
    const gs = [0.25e-9, 0.5e-9, 1e-9, 2e-9].map((mu) => fluctuationRun(mu));
    for (const g of gs) expect(g.ratio).toBeGreaterThan(5);
    for (let i = 1; i < gs.length; i++) expect(gs[i].zero).toBeLessThan(gs[i - 1].zero);
    const N = 2 ** 30;
    for (const [i, mu] of [0.25e-9, 0.5e-9, 1e-9, 2e-9].entries()) {
      expect(Math.abs(gs[i].p0Mu / mu - 1)).toBeLessThan(0.5);
      expect(Math.abs(gs[i].zero / (100 * Math.exp(-mu * N)) - 1)).toBeLessThan(0.3);
    }
  });
});

describe('immunology practicals', () => {
  it('recovers the dissociation constant from an ELISA titration', () => {
    for (const kd of [0.1, 1, 10, 100]) {
      const g = elisaRun(kd);
      expect(Math.abs(g.fitKd / kd - 1), `kd ${kd}`).toBeLessThan(0.15);
      expect(g.bSd).toBeGreaterThan(0);
      expect(g.lodAbs).toBeGreaterThan(g.bMean);
      expect(g.lodConc).toBeGreaterThan(0);
      expect(g.lodConc).toBeLessThan(kd);
    }
  });
  it('samples a repertoire along the occupancy law, with diminishing returns', () => {
    const ns = [20000, 50000, 100000, 200000];
    const gs = ns.map((n) => repertoireRun(n));
    for (const [i, g] of gs.entries()) {
      expect(Math.abs(g.distinct / g.expDistinct - 1), `n ${ns[i]}`).toBeLessThan(0.01);
      expect(Math.abs(g.singles / g.expSingles - 1), `n ${ns[i]}`).toBeLessThan(0.02);
      expect(g.distinct).toBeLessThanOrEqual(ns[i]);
    }
    expect(gs[3].distinct).toBeLessThan(2 * gs[2].distinct);
    expect(gs[3].coverage).toBeLessThan(100 * (1 - Math.exp(-1)) + 1);
    expect(RP.species).toBe(200000);
  });
  it('estimates vaccine efficacy with a scatter that grows with the efficacy', () => {
    const ves = [0, 0.3, 0.6, 0.9];
    const gs = ves.map((v) => trialRun(v));
    for (const [i, g] of gs.entries()) {
      expect(Math.abs(g.mean - 100 * ves[i]), `ve ${ves[i]}`).toBeLessThan(6);
      expect(g.ests).toHaveLength(VT.trials);
    }
    expect(gs[0].power).toBeLessThan(10);
    expect(gs[3].power).toBe(100);
    expect(gs[3].sd).toBeLessThan(gs[0].sd);
  });
});

describe('structural biology practicals', () => {
  it('shows that the phases, not the amplitudes, carry the structure', () => {
    const g = phaseRun(30);
    // A's amplitudes with B's phases looks like B, not like A.
    expect(g.hybridWithB).toBeGreaterThan(0.6);
    expect(g.hybridWithA).toBeLessThan(g.hybridWithB);
    // The hybrid is built without noise, so it does not depend on the condition.
    expect(phaseRun(60).hybridWithB).toBeCloseTo(g.hybridWithB, 12);
  });
  it('loses the map steadily as the phase error grows', () => {
    const cs = [15, 30, 45, 60].map((s) => phaseRun(s).noisyWithA);
    for (let i = 1; i < cs.length; i++) expect(cs[i], `step ${i}`).toBeLessThan(cs[i - 1]);
    expect(cs[0]).toBeGreaterThan(0.9);
    expect(cs[3]).toBeLessThan(0.75);
  });
  it('raises the signal-to-noise ratio as the square root of the particle count', () => {
    const ns = [100, 400, 1600, 3200];
    const gs = ns.map((n) => averageRun(n));
    for (const [i, g] of gs.entries()) {
      expect(Math.abs(g.snr / g.snrTheory - 1), `n ${ns[i]}`).toBeLessThan(0.15);
      expect(g.corr, `n ${ns[i]}`).toBeGreaterThan(0);
    }
    // Quadrupling the count roughly doubles the ratio.
    expect(Math.abs(gs[1].snr / gs[0].snr - 2)).toBeLessThan(0.4);
    expect(Math.abs(gs[2].snr / gs[1].snr - 2)).toBeLessThan(0.4);
    expect(gs[3].corr).toBeGreaterThan(gs[0].corr);
    expect(AV.side).toBe(16);
  });
  it('turns a sequence identity into a coordinate error along the empirical rule', () => {
    const ps = [20, 40, 60, 80];
    const gs = ps.map((p) => modelRun(p));
    for (const [i, g] of gs.entries()) {
      expect(g.target, `p ${ps[i]}`).toBeCloseTo(0.4 * Math.exp(1.87 * (1 - ps[i] / 100)), 12);
      expect(Math.abs(g.rmsd / g.target - 1), `p ${ps[i]}`).toBeLessThan(0.1);
    }
    for (let i = 1; i < gs.length; i++) expect(gs[i].rmsd, `step ${i}`).toBeLessThan(gs[i - 1].rmsd);
    for (let i = 1; i < gs.length; i++) expect(gs[i].within, `within ${i}`).toBeGreaterThanOrEqual(gs[i - 1].within);
    expect(gs[0].within).toBeLessThan(90);
    expect(gs[3].within).toBeGreaterThan(99);
    expect(HM.atoms).toBe(400);
  });
});

describe('synthetic biology practicals', () => {
  it('finds one attractor below the critical alpha and two above it', () => {
    const below = toggleScan(1.5);
    expect(below.gap).toBeLessThan(1e-6);
    expect(below.bistable).toBe(false);
    for (const a of [2.5, 5, 30]) {
      const g = toggleScan(a);
      expect(g.bistable, `alpha ${a}`).toBe(true);
      expect(g.gap, `alpha ${a}`).toBeGreaterThan(1);
    }
    // The gap widens with alpha.
    expect(toggleScan(30).gap).toBeGreaterThan(toggleScan(5).gap);
  });
  it('places the symmetric fixed point where u + u^3 = alpha', () => {
    for (const a of [1.5, 2.5, 5, 30]) {
      const u = toggleScan(a).sym;
      expect(u + u ** 3, `alpha ${a}`).toBeCloseTo(a, 8);
    }
    expect(toggleScan(30).sym).toBeCloseTo(3, 8);
  });
  it('gives a Fano factor of one plus the burst size', () => {
    const bs = [5, 20, 50, 100];
    const gs = bs.map((b) => burstPopulation(b));
    for (const [i, g] of gs.entries()) {
      expect(Math.abs(g.mean / g.meanTheory - 1), `b ${bs[i]}`).toBeLessThan(0.05);
      expect(Math.abs(g.fano / g.fanoTheory - 1), `b ${bs[i]}`).toBeLessThan(0.1);
      expect(g.cv, `b ${bs[i]}`).toBeGreaterThan(0);
    }
    // At a fixed burst count the mean grows with the burst size, and so does the Fano factor.
    for (let i = 1; i < gs.length; i++) expect(gs[i].fano, `step ${i}`).toBeGreaterThan(gs[i - 1].fano);
    expect(BU.arrivals).toBe(5);
  });
  it('measures control coefficients that sum to one and match the resistance law', () => {
    const ns = [3, 5, 8, 12];
    for (const n of ns) {
      const g = controlRun(n);
      expect(g.measured).toHaveLength(n);
      // The analytic shares sum to exactly one.
      expect(g.predicted.reduce((s, x) => s + x, 0), `n ${n}`).toBeCloseTo(1, 10);
      // The 1 % finite difference lands just under it.
      expect(g.sum, `n ${n}`).toBeGreaterThan(0.98);
      expect(g.sum, `n ${n}`).toBeLessThanOrEqual(1);
      expect(g.worst, `n ${n}`).toBeLessThan(0.01);
      expect(g.maxControl, `n ${n}`).toBeLessThan(1);
      expect(g.flux, `n ${n}`).toBeGreaterThan(0);
    }
    expect(FC.spread).toBe(0.9);
  });
});

describe('human physiology practicals', () => {
  it('traces a strength–duration curve whose threshold falls towards a floor', () => {
    const ds = [0.2, 0.5, 1, 5];
    const gs = ds.map((d) => thresholdRun(d));
    for (let i = 1; i < gs.length; i++) expect(gs[i].iThresh, `step ${i}`).toBeLessThan(gs[i - 1].iThresh);
    // A 0.2 ms stimulus needs more than five times the current of a 5 ms one.
    expect(gs[0].iThresh / gs[3].iThresh).toBeGreaterThan(5);
    // The charge is roughly constant for brief stimuli and rises once the stimulus outlasts the membrane.
    expect(gs[3].charge).toBeGreaterThan(gs[0].charge);
    for (const g of gs) expect(g.peak, `${g.dur} ms`).toBeGreaterThan(0);
  });
  it('shrinks the spread of a clearance estimate as the square root of the collections', () => {
    const ns = [1, 2, 4, 8];
    const gs = ns.map((n) => clearanceRun(n));
    for (let i = 1; i < gs.length; i++) expect(gs[i].cv, `step ${i}`).toBeLessThan(gs[i - 1].cv);
    // The single-collection coefficient of variation is the quadrature sum of the three measurement errors.
    const single = 100 * Math.sqrt(CL.cvU ** 2 + CL.cvP ** 2 + CL.cvV ** 2);
    expect(Math.abs(gs[0].cv / single - 1)).toBeLessThan(0.15);
    expect(Math.abs(gs[0].cv / gs[3].cv - Math.sqrt(8))).toBeLessThan(0.5);
    for (const g of gs) expect(Math.abs(g.mean - 90), `n ${g.n}`).toBeLessThan(1);
  });
  it('makes a shunt cost more arterial oxygen than its own fraction', () => {
    const gs = [0, 5, 15, 30].map((s) => shuntRun(s));
    for (let i = 1; i < gs.length; i++) expect(gs[i].pArt, `step ${i}`).toBeLessThan(gs[i - 1].pArt);
    expect(gs[0].pArt).toBeCloseTo(OX.pAlv, 6);
    // A 15 % shunt loses under 6 % of the content but far more than 15 % of the partial pressure.
    expect(100 * (1 - gs[2].cArt / gs[0].cArt)).toBeLessThan(6);
    expect(100 * (1 - gs[2].pArt / gs[0].pArt)).toBeGreaterThan(15);
    for (const g of gs) {
      expect(g.cArt - g.cVen, `shunt ${g.sPct}`).toBeCloseTo(OX.vo2 / OX.co, 9);
      expect(content(g.pArt), `shunt ${g.sPct}`).toBeCloseTo(g.cArt, 6);
    }
    // The curve the practical draws is the same Hill relation the course uses.
    expect(100 * sat(OX.p50)).toBeCloseTo(50, 9);
  });
});

describe('evolutionary biology practicals', () => {
  it('loses heterozygosity at the rate the effective size predicts', () => {
    const gs = [10, 25, 50, 100].map((ne) => driftDecayRun(ne));
    for (let i = 1; i < gs.length; i++) expect(gs[i].hetPct, `step ${i}`).toBeGreaterThan(gs[i - 1].hetPct);
    // Each simulated decay sits within three percentage points of (1 - 1/2Ne)^t.
    for (const g of gs) expect(Math.abs(g.hetPct - g.theoryPct), `Ne ${g.ne}`).toBeLessThan(3);
    // Fixation and loss run the other way: the smallest population has almost nothing left segregating.
    expect(gs[0].fixedPct).toBeGreaterThan(95);
    expect(gs[3].fixedPct).toBeLessThan(25);
    expect(gs[0].path.length).toBe(DR.gens + 1);
  });
  it('fixes a new beneficial allele about as often as the diffusion says', () => {
    const gs = [0, 0.01, 0.05, 0.1].map((s) => fixRun(s));
    for (let i = 1; i < gs.length; i++) expect(gs[i].pFixPct, `step ${i}`).toBeGreaterThan(gs[i - 1].pFixPct);
    for (const g of gs) {
      expect(Math.abs(g.pFixPct - g.theoryPct), `s ${g.s}`).toBeLessThan(1);
      expect(g.fixedCount, `s ${g.s}`).toBe(Math.round((g.pFixPct / 100) * FX.reps));
    }
    // A neutral allele fixes with probability 1/2N, and stronger selection fixes faster when it fixes.
    expect(fixTheory(0)).toBeCloseTo(1 / (2 * FX.n), 12);
    expect(gs[3].meanGens).toBeLessThan(gs[1].meanGens);
    // For 4Ns well above one the probability approaches the familiar 2s.
    expect(gs[3].theoryPct / 100 / (2 * 0.1)).toBeGreaterThan(0.85);
  });
  it('settles a cline whose width falls as roughly the inverse square root of selection', () => {
    const ss = [0.002, 0.008, 0.02, 0.05];
    const gs = ss.map((s) => clineRun(s));
    for (let i = 1; i < gs.length; i++) expect(gs[i].width, `step ${i}`).toBeLessThan(gs[i - 1].width);
    // The fitted exponent is near one half rather than one: selection must change fourfold to halve the cline.
    const expo = Math.log(gs[0].width / gs[3].width) / Math.log(ss[3] / ss[0]);
    expect(expo).toBeGreaterThan(0.42);
    expect(expo).toBeLessThan(0.5);
    // The measured width tracks sigma/sqrt(s) up to a constant of between 1.7 and 2.1.
    for (const g of gs) {
      expect(g.ratio, `s ${g.s}`).toBeGreaterThan(1.7);
      expect(g.ratio, `s ${g.s}`).toBeLessThan(2.1);
      expect(g.sigma).toBeCloseTo(Math.sqrt(CZ.m), 12);
    }
    // The profile is a monotone decline pinned at both ends.
    const p = gs[2].profile;
    expect(p[0]).toBe(1);
    expect(p[p.length - 1]).toBe(0);
    for (let i = 1; i < p.length; i++) expect(p[i], `deme ${i}`).toBeLessThanOrEqual(p[i - 1]);
  });
});

describe('ecology practicals', () => {
  it('sharpens a mark-recapture estimate as the expected recaptures rise', () => {
    const gs = [10, 25, 50, 100].map((m) => markRecapture(m));
    // The median absolute error falls monotonically with the number marked.
    for (let i = 1; i < gs.length; i++) expect(gs[i].medErrPct, `step ${i}`).toBeLessThan(gs[i - 1].medErrPct);
    // The expected number of recaptured marks is the design quantity that drives it.
    for (const g of gs) expect(g.expectedK).toBeCloseTo((g.marked * MR.recap) / MR.pop, 12);
    // At one expected recapture the Chapman estimator is badly biased low, and the bias vanishes by ten.
    expect(gs[0].biasPct).toBeLessThan(-20);
    expect(Math.abs(gs[3].biasPct)).toBeLessThan(2);
    // The plain Lincoln-Petersen estimator fails outright in a third of the smallest studies and never in the largest.
    expect(gs[0].zeroPct).toBeGreaterThan(30);
    expect(gs[3].zeroPct).toBe(0);
    // The coefficient of variation is NOT monotone here, which is why it is not the headline.
    expect(gs[1].cv).toBeGreaterThan(gs[0].cv);
  });
  it('times a predator-prey cycle to the small-oscillation prediction', () => {
    const gs = [0.25, 0.5, 1, 2].map((r) => cycleRun(r));
    for (let i = 1; i < gs.length; i++) expect(gs[i].period, `step ${i}`).toBeLessThan(gs[i - 1].period);
    for (const g of gs) {
      expect(g.theory).toBeCloseTo((2 * Math.PI) / Math.sqrt(g.rate * PP.m), 12);
      // A five per cent displacement keeps the measured period within a tenth of a per cent of the linear theory.
      expect(Math.abs(g.ratio - 1), `rate ${g.rate}`).toBeLessThan(0.001);
      expect(g.cycles, `rate ${g.rate}`).toBeGreaterThan(18);
      expect(g.nStar).toBeCloseTo(PP.m / (PP.c * PP.a), 12);
      expect(g.pStar).toBeCloseTo(g.rate / PP.a, 12);
    }
    // Quadrupling the prey growth rate halves the period, because it enters under a square root.
    expect(gs[0].period / gs[2].period).toBeCloseTo(2, 2);
  });
  it('raises the species-area exponent as the species clump more tightly', () => {
    const gs = [0.02, 0.05, 0.15, 0.4].map((sp) => speciesArea(sp));
    for (let i = 1; i < gs.length; i++) expect(gs[i].z, `step ${i}`).toBeLessThan(gs[i - 1].z);
    // A nearly uniform landscape gives almost no area effect, and a tightly clumped one gives a very steep curve.
    expect(gs[3].z).toBeLessThan(0.05);
    expect(gs[0].z).toBeGreaterThan(0.7);
    // Only the intermediate spreads land in the range usually reported from field surveys.
    expect(gs[1].z).toBeGreaterThan(0.15);
    expect(gs[1].z).toBeLessThan(0.7);
    for (const g of gs) {
      expect(g.counts).toHaveLength(SA.areas.length);
      expect(g.total).toBe(SA.species);
      // Richness never falls as the sampled area grows.
      for (let i = 1; i < g.counts.length; i++) expect(g.counts[i].s, `area ${i}`).toBeGreaterThanOrEqual(g.counts[i - 1].s);
    }
  });
});

describe('organic chemistry practicals', () => {
  it('fits a pKa to sigma over root n but keeps a bias the meter cannot remove', () => {
    const gs = [0.2, 0.1, 0.05, 0.02].map((x) => titrationFit(x));
    // A quieter meter gives a smaller error, every step of the way.
    for (let i = 1; i < gs.length; i++) expect(gs[i].rms, `step ${i}`).toBeLessThan(gs[i - 1].rms);
    for (const g of gs) {
      expect(g.points).toBe(TI.fracs.length);
      expect(g.theory).toBeCloseTo(g.sigma / Math.sqrt(TI.fracs.length), 12);
      // Four hundred repeats put the measured error within a fifth of the averaging prediction.
      expect(Math.abs(g.rms / g.theory - 1), `sigma ${g.sigma}`).toBeLessThan(0.2);
      // The systematic offset is the same at every noise level, because it is not noise.
      expect(g.noiseFreeBias).toBeCloseTo(0.001254, 5);
    }
    // At the quietest condition the offset is already a quarter of the random error.
    expect(gs[3].noiseFreeBias / gs[3].rms).toBeGreaterThan(0.2);
    // The exact curve passes through the pKa a little above the half-equivalence reading.
    expect(exactPh(0.5)).toBeGreaterThan(TI.pKa);
    expect(exactPh(0.5) - TI.pKa).toBeLessThan(0.01);
    // pH rises across the buffer region.
    for (let i = 1; i < gs[0].exact.length; i++) expect(gs[0].exact[i], `point ${i}`).toBeGreaterThan(gs[0].exact[i - 1]);
  });
  it('slides the apparent order from nearly zero to nearly one with no change of mechanism', () => {
    const gs = [0.0005, 0.002, 0.01, 0.05].map((k) => orderRun(k));
    for (let i = 1; i < gs.length; i++) expect(gs[i].order, `step ${i}`).toBeGreaterThan(gs[i - 1].order);
    // Every order lies strictly between the two pure mechanisms.
    for (const g of gs) {
      expect(g.order).toBeGreaterThan(0);
      expect(g.order).toBeLessThan(1);
      expect(g.halfNu).toBeCloseTo(SB.k1 / g.k2, 12);
      expect(g.rLo).toBeCloseTo(totalRate(g.k2, SB.nuLo), 15);
      expect(g.invPct).toBeCloseTo(50 + 50 * g.f2, 12);
    }
    // At the second condition the pathways carry equal flux at the reference concentration, giving half order.
    expect(gs[1].f2).toBeCloseTo(0.5, 12);
    expect(gs[1].order).toBeCloseTo(0.39794, 4);
    // The finite difference averages the local order over the range, so the two disagree in a known direction.
    expect(gs[0].order).toBeGreaterThan(gs[0].exactLocal);
    expect(gs[3].order).toBeLessThan(gs[3].exactLocal);
  });
  it('shrinks the first-order error with field and repairs it with the AB formula', () => {
    const gs = [60, 100, 300, 600].map((f) => abRun(f));
    for (let i = 1; i < gs.length; i++) expect(gs[i].errPct, `step ${i}`).toBeLessThan(gs[i - 1].errPct);
    for (const g of gs) {
      // The spectrum really does show four lines, which is what makes the readings possible.
      expect(g.found, `field ${g.fieldMhz}`).toBe(4);
      expect(g.dNu).toBeCloseTo(AB.dDelta * g.fieldMhz, 12);
      expect(g.c).toBeCloseTo(Math.sqrt(g.dNu ** 2 + AB.j ** 2), 12);
      // The first-order reading is always too wide, and the AB formula beats it by a wide margin.
      expect(g.naive, `field ${g.fieldMhz}`).toBeGreaterThan(g.dNu);
      expect(g.abErrPct, `field ${g.fieldMhz}`).toBeLessThan(g.errPct / 50);
      // The inner lines are always the taller pair.
      expect(g.ratio).toBeLessThan(1);
      // The adjacent-line spacing recovers J whatever the field.
      expect(g.jMeasured).toBeCloseTo(AB.j, 1);
    }
    // At 60 MHz a 0.10 ppm difference reads more than half again too wide; at 600 MHz it is under a per cent out.
    expect(gs[0].errPct).toBeGreaterThan(50);
    expect(gs[3].errPct).toBeLessThan(1);
    // The outer lines grow towards the inner ones as the coupling weakens.
    for (let i = 1; i < gs.length; i++) expect(gs[i].ratio, `ratio step ${i}`).toBeGreaterThan(gs[i - 1].ratio);
  });
});

describe('physical chemistry practicals', () => {
  it('trades a van ’t Hoff plot’s random error against a bias that grows with the range', () => {
    const gs = [10, 25, 50, 100].map((h) => vantHoffFit(h));
    // The systematic offset grows at every step, because a straight line fits a curve.
    for (let i = 1; i < gs.length; i++) expect(gs[i].bias, `step ${i}`).toBeGreaterThan(gs[i - 1].bias);
    expect(gs[0].bias).toBeCloseTo(8.06, 1);
    expect(gs[3].bias).toBeCloseTo(831.68, 0);
    // The predicted random error falls at every step, because the lever arm lengthens.
    for (let i = 1; i < gs.length; i++) expect(gs[i].theory, `theory ${i}`).toBeLessThan(gs[i - 1].theory);
    // The total is therefore NOT monotone: it is smallest at ±50 K.
    const rms = gs.map((g) => g.rms);
    expect(Math.min(...rms)).toBe(rms[2]);
    expect(rms[3]).toBeGreaterThan(rms[2]);
    for (const g of gs) {
      expect(g.ts.length).toBe(VH.points);
      expect(g.fitted - VH.dh298).toBeCloseTo(g.bias, 9);
      // Four hundred repeats put the measured scatter within a fifth of the prediction.
      const scatter = Math.sqrt(Math.max(g.rms * g.rms - g.bias * g.bias, 0));
      expect(Math.abs(scatter / g.theory - 1), `half ${g.half}`).toBeLessThan(0.25);
    }
    // The exact curve is the only thing that makes the bias knowable, and it is smooth.
    expect(exactLnK(298)).toBeCloseTo(VH.lnK298, 12);
    expect(exactLnK(248)).toBeLessThan(exactLnK(298));
    expect(exactLnK(348)).toBeGreaterThan(exactLnK(298));
  });
  it('switches a vibration on gradually, and never all the way', () => {
    const gs = [300, 1000, 2000, 4000].map((t) => heatCapacity(t));
    for (let i = 1; i < gs.length; i++) expect(gs[i].cvOverR, `step ${i}`).toBeGreaterThan(gs[i - 1].cvOverR);
    expect(gs[0].cvOverR).toBeCloseTo(2.5002, 3);
    expect(gs[3].cvOverR).toBeCloseTo(3.4089, 2);
    for (const g of gs) {
      // Never below the rigid-rotor 5R/2, never at the classical 7R/2.
      expect(g.cvOverR).toBeGreaterThan(2.5);
      expect(g.cvOverR).toBeLessThan(3.5);
      expect(g.vibPart).toBeCloseTo(g.cvOverR - 2.5, 9);
      expect(g.reachedPct).toBeCloseTo((100 * g.cvOverR) / 3.5, 9);
    }
    // At 300 K the vibration contributes essentially nothing at all.
    expect(gs[0].vibPart).toBeLessThan(0.001);
    // Mean energy rises with temperature.
    expect(meanEnergy(1000)).toBeGreaterThan(meanEnergy(300));
    expect(CV.nuWave).toBe(2990);
  });
  it('spreads a Franck–Condon progression as the geometry change grows, exactly as Poisson', () => {
    const gs = [10, 20, 35, 50].map((d) => franckCondon(d));
    // The displacement parameter rises and the strongest band moves up the well.
    for (let i = 1; i < gs.length; i++) expect(gs[i].s, `S ${i}`).toBeGreaterThan(gs[i - 1].s);
    expect(gs.map((g) => g.peakV)).toEqual([0, 1, 5, 10]);
    // The strongest band's share falls at every step: the intensity spreads.
    for (let i = 1; i < gs.length; i++) expect(gs[i].peakFraction, `peak ${i}`).toBeLessThan(gs[i - 1].peakFraction);
    expect(gs[0].peakFraction).toBeCloseTo(0.64767, 4);
    expect(gs[3].peakFraction).toBeCloseTo(0.12081, 3);
    for (const g of gs) {
      // For two wells of equal frequency the first intensity ratio IS S.
      expect(g.ratio10).toBeCloseTo(g.s, 3);
      // And every factor matches the exact Poisson form.
      let fact = 1;
      for (let v = 0; v <= 12; v++) {
        if (v > 0) fact *= v;
        const exact = (Math.exp(-g.s) * Math.pow(g.s, v)) / fact;
        expect(g.factors[v], `dr ${g.drPm} v ${v}`).toBeCloseTo(exact, 8);
      }
      // A probability distribution: the factors sum to one.
      expect(g.factors.reduce((a: number, b: number) => a + b, 0)).toBeCloseTo(1, 6);
    }
  });
});

describe('analytical chemistry practicals', () => {
  it('shows an external calibration failing with the matrix while a standard addition fails with the blank', () => {
    const gs = [0, 10, 25, 40].map((s) => matrixRun(s));
    // The external calibration's bias grows with the suppression, at every step.
    for (let i = 1; i < gs.length; i++) expect(gs[i].extBiasMag, `step ${i}`).toBeGreaterThan(gs[i - 1].extBiasMag);
    expect(gs[0].extBias).toBeCloseTo(0, 9);
    expect(gs[3].extBias).toBeCloseTo(-41.512, 2);
    // The standard addition's bias is the uncorrected blank in concentration units,
    // and is therefore identical in every matrix.
    const expected = (100 * (CAL.intercept / CAL.slope)) / CAL.truth;
    for (const g of gs) expect(g.saBias, `sup ${g.supPct}`).toBeCloseTo(expected, 9);
    expect(new Set(gs.map((g) => Math.round(g.saBias * 1e9))).size).toBe(1);
    expect(expected).toBeCloseTo(3.7790, 3);
    // The addition is noisier than the calibration when there is no matrix effect at all,
    // and much less wrong when there is.
    expect(gs[0].saRms).toBeGreaterThan(gs[0].extRms);
    expect(gs[3].saRms).toBeLessThan(gs[3].extRms / 5);
    for (const g of gs) expect(g.extRms).toBeGreaterThan(g.extBiasMag * 0.9);
  });
  it('drives the false-positive rate of a detection limit down while leaving the false negatives at half', () => {
    const gs = [2, 3, 5, 10].map((k) => lodRun(k));
    // The rate falls at every step, and ties once it reaches zero: with 20,000
    // blanks per condition both k = 5 and k = 10 give no false positive at all.
    for (let i = 1; i < gs.length; i++) expect(gs[i].falsePos, `step ${i}`).toBeLessThanOrEqual(gs[i - 1].falsePos);
    expect(gs[1].falsePos).toBeLessThan(gs[0].falsePos);
    expect(gs[2].falsePos).toBeLessThan(gs[1].falsePos);
    expect(gs[0].falsePos).toBeCloseTo(2.275, 1);
    expect(gs[3].falsePos).toBeLessThanOrEqual(0.001);
    for (const g of gs) {
      // Half, at every k: the critical value and the sample's mean coincide.
      expect(Math.abs(g.falseNegAtLimit - 50), `k ${g.k}`).toBeLessThan(1.0);
      expect(g.falseNegAtTwice).toBeLessThan(g.falseNegAtLimit);
      expect(g.limit).toBeCloseTo((g.k * LOD.sr) / LOD.slope, 12);
    }
    // The limit itself is proportional to k.
    expect(gs[3].limit / gs[0].limit).toBeCloseTo(5, 9);
  });
  it('loses area from the smaller of two overlapping peaks until the resolution reaches 1.5', () => {
    const gs = [0.6, 1.0, 1.5, 2.0].map((x) => overlapRun(x));
    for (let i = 1; i < gs.length; i++) expect(gs[i].errMag, `step ${i}`).toBeLessThan(gs[i - 1].errMag);
    expect(gs[0].errPct).toBeCloseTo(-41.8, 0);
    expect(gs[2].errMag).toBeLessThan(0.3);
    expect(gs[3].errMag).toBeLessThan(0.01);
    for (const g of gs) {
      // The loss is one-sided: the perpendicular drop never over-reports the minor peak.
      expect(g.errPct, `R ${g.res}`).toBeLessThanOrEqual(0);
      // The valley lies between the two peak centres, and closer to the smaller one.
      // The valley lies between the two peak centres, to within one grid step.
      // At R = 0.6 the minor peak is only a shoulder on the major one, so the
      // trace still falls all the way to its centre and the valley sits there.
      const h = (g.hi - g.lo) / (RES.grid - 1);
      expect(g.valley).toBeGreaterThan(0);
      expect(g.valley).toBeLessThanOrEqual(g.dt + h);
      // The valley always falls beyond the midpoint, on the minor peak's side,
      // because the minor peak is the weaker of the two: that is exactly why
      // the perpendicular drop takes area from it and the loss is one-sided.
      expect(g.valley, `R ${g.res}`).toBeGreaterThan(g.dt / 2);
      expect(g.dt).toBeCloseTo(4 * g.res * RES.sigma, 12);
    }
    // Equal peaks are integrated almost exactly at any resolution, because the
    // valley is the true boundary by symmetry. That is the control for this study.
    expect(gs[0].area).toBeLessThan(RES.minor);
  });
});

describe('inorganic chemistry practicals', () => {
  it('collapses both the stabilisation and the orbital sharing as the energy mismatch grows', () => {
    const gs = [0, 4, 8, 16].map((d) => mixRun(d));
    for (let i = 1; i < gs.length; i++) {
      expect(gs[i].stab, `step ${i}`).toBeLessThan(gs[i - 1].stab);
      expect(gs[i].pctA, `step ${i}`).toBeGreaterThan(gs[i - 1].pctA);
    }
    // At perfect match the stabilisation is the interaction integral itself and
    // the bonding orbital is an equal mixture.
    expect(gs[0].stab).toBeCloseTo(Math.abs(MIX.hab), 12);
    expect(gs[0].pctA).toBeCloseTo(50, 12);
    expect(gs[1].stab).toBeCloseTo(1.6055512754639891, 10);
    expect(gs[2].stab).toBeCloseTo(1, 12);
    expect(gs[3].pctA).toBeCloseTo(96.81645887845222, 8);
    for (const g of gs) {
      // Without overlap the diagram is symmetric: the pair is pushed apart equally.
      expect(g.destab, `gap ${g.gap}`).toBeCloseTo(g.stab, 12);
      // The eigenvalues satisfy the closed form of the two-orbital problem.
      const rad = Math.sqrt(0.25 * g.gap ** 2 + MIX.hab ** 2);
      expect(g.lo).toBeCloseTo(MIX.eA + g.gap / 2 - rad, 12);
      expect(g.pctA + g.pctB).toBeCloseTo(100, 10);
      expect(g.pctA).toBeGreaterThanOrEqual(50);
    }
    // Large mismatch tends to the perturbation limit H^2/dgap.
    expect(gs[3].stab).toBeCloseTo((MIX.hab ** 2) / 16, 1);
  });
  it('biases a single-temperature magnetic moment while leaving the Curie slope unbiased', () => {
    const gs = [0, 200, 600, 1200].map((t) => magRun(t));
    for (let i = 1; i < gs.length; i++) expect(gs[i].errN300, `step ${i}`).toBeGreaterThan(gs[i - 1].errN300);
    // With no extra term the single-temperature analysis is exact.
    expect(gs[0].errN300).toBeCloseTo(0, 9);
    expect(gs[0].mu300).toBeCloseTo(Math.sqrt(8 * C_TRUE), 12);
    expect(gs[0].mu300).toBeCloseTo(Math.sqrt(3), 12);
    expect(gs[3].n300).toBeGreaterThan(1.5);
    for (const g of gs) {
      // The Curie slope recovers the true count at every condition, and its
      // scatter is far smaller than the bias the other analysis carries.
      expect(g.nCurie, `tip ${g.tipPpm}`).toBeCloseTo(1, 2);
      expect(Math.abs(g.slopeBias), `tip ${g.tipPpm}`).toBeLessThan(0.002 * C_TRUE);
      expect(g.nCurieRms).toBeLessThan(0.02);
      // The reported moment is the spin-only inverse of the reported count.
      expect(nFromMu(g.mu300)).toBeCloseTo(g.n300, 12);
    }
    expect(gs[3].errN300).toBeGreaterThan(gs[3].nCurieRms * 20);
  });
  it('converges the Evjen lattice sum by orders of magnitude while the direct sum oscillates', () => {
    const gs = [1, 2, 3, 5].map((n) => madRun(n));
    for (let i = 1; i < gs.length; i++) expect(gs[i].evjenErr, `step ${i}`).toBeLessThan(gs[i - 1].evjenErr);
    expect(gs[0].evjenErr).toBeCloseTo(0.291535, 4);
    expect(gs[3].evjenErr).toBeLessThan(1e-4);
    // Four orders of magnitude between the coarsest and the finest cube.
    expect(gs[0].evjenErr / gs[3].evjenErr).toBeGreaterThan(1000);
    // The direct sum changes sign, which is what conditional convergence looks like.
    const signs = gs.map((g) => Math.sign(g.directSigned));
    expect(new Set(signs).size).toBeGreaterThan(1);
    for (const g of gs) {
      expect(g.points, `n ${g.n}`).toBe((2 * g.n + 1) ** 3 - 1);
      // Over every cube the weighted sum is the better estimate.
      expect(g.evjenErr).toBeLessThan(g.directErr);
      expect(g.direct).toBeGreaterThan(1.3);
    }
    // The direct error is still above 0.1 at 1330 points, where Evjen is at 6e-5.
    expect(gs[3].directErr).toBeGreaterThan(0.1);
    expect(MAD.target).toBeCloseTo(1.74756, 5);
  });
});

describe('biochemistry practicals', () => {
  it('shows that a narrow substrate range defeats both linearisations of the Michaelis–Menten equation', () => {
    const ks = [50, 100, 300, 1000].map((s) => kinRun(s));
    // The apparent Km is raised to 100 µM by the competitive inhibitor.
    expect(KM_APP).toBeCloseTo(100, 12);
    // The double-reciprocal error falls monotonically as the range widens.
    for (let i = 1; i < ks.length; i++) expect(ks[i].lb, `step ${i}`).toBeLessThan(ks[i - 1].lb);
    expect(ks[0].lb).toBeCloseTo(56.8828333057, 7);
    expect(ks[1].lb).toBeCloseTo(24.1089480402, 8);
    expect(ks[2].lb).toBeCloseTo(4.5781095704, 8);
    expect(ks[3].lb).toBeCloseTo(1.3538248177, 8);
    // Hanes–Woolf is better at every narrow range, and marginally worse once the data saturate.
    for (let i = 0; i < 3; i++) expect(ks[i].hw, `step ${i}`).toBeLessThan(ks[i].lb);
    expect(ks[3].hw).toBeGreaterThan(ks[3].lb);
    expect(ks[0].hw).toBeCloseTo(34.1442377058, 8);
    expect(ks[3].hw).toBeCloseTo(1.4733022529, 8);
    // At the narrowest range two double-reciprocal fits in five overestimate Vmax by half again.
    expect(ks[0].overLb).toBeCloseTo(41.65, 10);
    expect(ks[3].overLb).toBeCloseTo(0, 12);
    // The highest substrate point never reaches Vmax, which is the deeper problem.
    expect(ks[0].topFraction).toBeCloseTo(100 / 3, 10);
    expect(ks[3].topFraction).toBeCloseTo(1000 / 11, 10);
  });

  it('shows that the ATP yield per glucose is a quotient of two stoichiometries', () => {
    const ys = [2.7, 3, 3.33, 4].map((h) => yieldRun(h));
    expect(PROTONS).toBe(112);
    for (let i = 1; i < ys.length; i++) expect(ys[i].total, `step ${i}`).toBeLessThan(ys[i - 1].total);
    expect(ys[0].total).toBeCloseTo(45.48148148, 7);
    expect(ys[1].total).toBeCloseTo(41.33333333, 7);
    expect(ys[2].total).toBeCloseTo(37.6336336336, 8);
    expect(ys[3].total).toBeCloseTo(32, 12);
    // The modern figure of 32 comes with a capture fraction near 56 %; the old 38 needs an implausible one.
    expect(ys[3].capture).toBeCloseTo(55.7491289199, 8);
    expect(ys[0].capture).toBeGreaterThan(75);
    // The yield per NADH is the pumping ratio over the consumption ratio, and is fractional.
    expect(ys[3].perNadh).toBeCloseTo(2.5, 12);
    expect(ys[1].perNadh).toBeCloseTo(10 / 3, 12);
  });

  it('shows that flux control is shared, sums to one, and moves downstream as an enzyme is raised', () => {
    const ps = [0.2, 0.5, 1, 4].map((e) => pathRun(e));
    // The summation theorem is exact, so a drifting sum would mean the numerics were wrong.
    for (const p of ps) expect(p.sum, `e1 ${p.e1}`).toBeCloseTo(1, 7);
    // Control passes from the first step to the second as the first enzyme is raised.
    for (let i = 1; i < ps.length; i++) {
      expect(ps[i].c1, `step ${i}`).toBeLessThan(ps[i - 1].c1);
      expect(ps[i].c2, `step ${i}`).toBeGreaterThan(ps[i - 1].c2);
      expect(ps[i].flux, `step ${i}`).toBeGreaterThan(ps[i - 1].flux);
    }
    expect(ps[0].c1).toBeCloseTo(0.9628637794, 8);
    expect(ps[3].c1).toBeCloseTo(0.0424664581, 8);
    expect(ps[0].flux).toBeCloseTo(19.4311517694, 8);
    expect(ps[3].flux).toBeCloseTo(83.160567567, 7);
    // A twentyfold rise in the first enzyme buys a little over fourfold in flux.
    expect(ps[3].flux / ps[0].flux).toBeLessThan(5);
    // The intermediate accumulates heavily, which is why the downstream steps saturate.
    expect(ps[3].x1).toBeGreaterThan(4 * PATH.sIn);
    expect(ps[0].x1).toBeLessThan(1);
  });
});

describe('biophysics practicals', () => {
  it('shows that the Debye–Hückel linearisation fails one-sidedly above a thermal voltage', () => {
    const gs = [10, 25, 50, 100].map((p) => gcRun(p));
    expect(KT_MV).toBeCloseTo(25.6925791211, 9);
    // A 100 mV surface is 3.89 thermal voltages, which is where the linearisation gives up.
    expect(gs[3].scaled).toBeCloseTo(3.8921744496, 9);
    for (let i = 1; i < gs.length; i++) expect(gs[i].maxrel, `step ${i}`).toBeGreaterThan(gs[i - 1].maxrel);
    expect(gs[0].maxrel).toBeCloseTo(0.3154036577, 9);
    expect(gs[1].maxrel).toBeCloseTo(1.9647788710, 9);
    expect(gs[2].maxrel).toBeCloseTo(7.7683046818, 9);
    expect(gs[3].maxrel).toBeCloseTo(29.7322989890, 8);
    // The Grahame relation's sinh means the surface charge required outruns the linear estimate.
    expect(gs[0].sigma).toBeCloseTo(1.0063240560, 9);
    expect(gs[3].sigma).toBeCloseTo(1.7621018483, 9);
    // The error is in one direction at every distance, so it cannot be averaged away.
    for (const g of gs.slice(1)) for (const kx of [0.5, 1, 2, 3, 4]) expect(gcLinear(g.p0, kx)).toBeGreaterThan(gcExact(g.p0, kx));
    expect(gs[1].exact1).toBeCloseTo(9.0430336242, 9);
    expect(gs[1].linear1).toBeCloseTo(9.1969860293, 9);
  });

  it('shows that fitting a freely-jointed chain to worm-like data loses a third of the persistence length', () => {
    const cs = [50, 70, 85, 95].map((x) => chainRun(x));
    for (const c of cs) expect(c.bias, `xmax ${c.xmax}`).toBeLessThan(0);
    // More high-force data makes the mismatch worse, not better, and then the bias saturates.
    for (let i = 1; i < cs.length; i++) expect(cs[i].bias, `step ${i}`).toBeLessThan(cs[i - 1].bias);
    expect(cs[0].lp).toBeCloseTo(39.7395391441, 9);
    expect(cs[1].lp).toBeCloseTo(35.6231956394, 9);
    expect(cs[2].lp).toBeCloseTo(34.2835321157, 9);
    expect(cs[3].lp).toBeCloseTo(34.2202568444, 9);
    expect(cs[0].bias).toBeCloseTo(-20.5209217118, 8);
    expect(cs[3].bias).toBeCloseTo(-31.5594863112, 8);
    // The last two conditions differ by under a tenth of a nanometre, which is what saturation means.
    expect(Math.abs(cs[3].lp - cs[2].lp)).toBeLessThan(0.1);
    // The top force rises from a tenth of a piconewton to over eight.
    expect(cs[0].fmax).toBeCloseTo(0.1029101248, 9);
    expect(cs[3].fmax).toBeCloseTo(8.2904396569, 9);
    expect(cs[0].kuhn).toBeCloseTo(79.4790782882, 8);
  });

  it('shows that a motor keeps its speed to three quarters of stall and then loses all of it', () => {
    const ms = [0, 1, 2, 2.3].map((f) => motorRun(f));
    expect(KT_PN).toBe(4.116404993500001);
    expect(STALL).toBeCloseTo(2.3695931937, 9);
    for (let i = 1; i < ms.length; i++) expect(ms[i].v, `step ${i}`).toBeLessThan(ms[i - 1].v);
    expect(ms[0].v).toBeCloseTo(792, 10);
    expect(ms[1].v).toBeCloseTo(744.1379692901, 8);
    expect(ms[2].v).toBeCloseTo(409.9291906214, 8);
    expect(ms[3].v).toBeCloseTo(101.2022931689, 8);
    // At 1 pN the motor is at 42 % of stall and has lost only 6 % of its speed.
    expect(ms[1].fraction).toBeCloseTo(42.2013366118, 8);
    expect(100 * (1 - ms[1].v / ms[0].v)).toBeCloseTo(6.0431856957, 8);
    // The randomness parameter and the backward fraction both climb with the same exponential.
    expect(ms[0].rand).toBeCloseTo(1.0202020202, 9);
    expect(ms[3].rand).toBeCloseTo(14.8099184307, 8);
    expect(ms[0].back).toBeCloseTo(0.9900990099, 9);
    expect(ms[3].back).toBeCloseTo(46.6238841737, 8);
    expect(ms[2].km).toBeCloseTo(48.7588511723, 8);
  });
});

describe('cognitive neuroscience practicals', () => {
  it('shows that jitter raises detection efficiency fourfold at a fixed event count', () => {
    const fs = [0, 1, 2, 3.5].map((j) => fmriRun(j));
    for (const f of fs) expect(f.placed, `jitter ${f.jitter}`).toBe(140);
    for (let i = 1; i < fs.length; i++) expect(fs[i].eff, `step ${i}`).toBeGreaterThan(fs[i - 1].eff);
    expect(fs[0].eff).toBeCloseTo(1.7162033263, 9);
    expect(fs[1].eff).toBeCloseTo(2.3122082576, 9);
    expect(fs[2].eff).toBeCloseTo(3.6625668342, 9);
    expect(fs[3].eff).toBeCloseTo(6.8764297723, 9);
    // The periodic design is deterministic; the jittered ones are not.
    expect(fs[0].sd).toBeLessThan(1e-12);
    expect(fs[1].sd).toBeCloseTo(0.0664870517, 9);
    expect(fs[3].sd).toBeCloseTo(0.6589017989, 9);
    expect(fs[3].eff / fs[0].eff).toBeCloseTo(4.0067687010, 8);
  });

  it('shows that a hit rate collapses while sensitivity does not move', () => {
    const ss = [-1, -0.5, 0, 0.5].map((c) => sdtRun(c));
    for (const s of ss) expect(s.dp, `criterion ${s.c}`).toBeCloseTo(1.5, 5);
    for (let i = 1; i < ss.length; i++) {
      expect(ss[i].hit, `hit step ${i}`).toBeLessThan(ss[i - 1].hit);
      expect(ss[i].fa, `fa step ${i}`).toBeLessThan(ss[i - 1].fa);
    }
    expect(ss[0].hit).toBeCloseTo(95.9940885021, 6);
    expect(ss[3].hit).toBeCloseTo(59.8706270684, 6);
    expect(ss[0].fa).toBeCloseTo(59.8706270684, 6);
    expect(ss[3].fa).toBeCloseTo(10.5649842205, 6);
    // A hit-rate-only estimate overstates the truth by between 72 and 172 per cent.
    expect(ss[0].bias).toBeCloseTo(171.7565574289, 5);
    expect(ss[3].bias).toBeCloseTo(71.7565154587, 5);
    // Accuracy peaks at the neutral criterion and is symmetric about it.
    expect(ss[2].acc).toBeGreaterThan(ss[1].acc);
    expect(ss[1].acc).toBeCloseTo(ss[3].acc, 6);
  });

  it('shows that one boundary parameter trades errors against decision time', () => {
    const ds = [0.8, 1.2, 1.6, 2.4].map((a) => ddmRun(a));
    for (let i = 1; i < ds.length; i++) {
      expect(ds[i].err, `err step ${i}`).toBeLessThan(ds[i - 1].err);
      expect(ds[i].mdt, `mdt step ${i}`).toBeGreaterThan(ds[i - 1].mdt);
    }
    expect(ds[0].err).toBeCloseTo(44.0286350733, 8);
    expect(ds[2].err).toBeCloseTo(38.2252125231, 8);
    expect(ds[3].err).toBeCloseTo(32.7392982932, 8);
    expect(ds[0].mdt).toBeCloseTo(0.1592363980, 9);
    expect(ds[2].mdt).toBeCloseTo(0.6279886654, 9);
    expect(ds[3].mdt).toBeCloseTo(1.3808561365, 9);
    // Eleven points of accuracy for a factor of 8.67 in time.
    expect(ds[0].err - ds[3].err).toBeCloseTo(11.2893367801, 8);
    expect(ds[3].mdt / ds[0].mdt).toBeCloseTo(8.6717368233, 7);
  });
});

/**
 * Prints the outputs of the Linear Algebra, Multivariable Calculus and
 * Differential Equations practical models as JSON, for
 * math_practicals_check.py. Every seeded parameter is printed with its
 * result, so the Python side can recompute from the same inputs.
 * Run with: npx vite-node docs/verification/dump_math_practicals.ts
 */
import * as LA from '../../src/practicals/experiments/la';
import * as MV from '../../src/practicals/experiments/mvc';
import * as DE from '../../src/practicals/experiments/de';

const SEEDS = [1, 2, 3, 4, 5];

const power = SEEDS.flatMap((seed) => {
  const { theta, a0 } = LA.powerSetup(seed);
  return [0.9, 0.7, 0.5, 0.2].map((r) => ({ seed, r, theta, a0, k: LA.powerRun(r, theta, a0).k, rayleigh: LA.powerRun(r, theta, a0).rayleigh }));
});
const hilbert = [4, 6, 8, 10, 12].flatMap((n) =>
  SEEDS.map((seed) => ({ n, seed, cond: LA.hilbertCond(n), inv: LA.hilbertInverse(n), xt: LA.hilbertTruth(n, seed), ...(({ err, res }) => ({ err, res }))(LA.hilbertRun(n, seed)) })),
);
const surfer = { pagerank: LA.pagerank(), links: LA.LINKS, damp: LA.DAMP, tvConst: LA.TV_CONST, runs: [100, 1000, 10000, 100000].flatMap((N) => SEEDS.map((seed) => ({ N, seed, f: LA.surf(N, seed) }))) };

const stein = [100, 1000, 10000, 100000].flatMap((N) => SEEDS.map((seed) => ({ N, seed, ...(({ V, se }) => ({ V, se }))(MV.steinmetz(N, seed)) })));
const gd = SEEDS.flatMap((seed) => {
  const phi = MV.gdStart(seed);
  return [1, 4, 16, 64].map((kappa) => {
    const best = MV.gdBestOnDial(kappa, phi);
    return { seed, kappa, phi, bestEta: best, kBest: MV.gdRun(kappa, best, phi).k, kTheoryEta: MV.gdRun(kappa, MV.gdBestEta(kappa), phi).k, kHalf: MV.gdRun(kappa, MV.gdBestEta(kappa) / 2, phi).k };
  });
});
const green = [4, 8, 16, 32, 64].flatMap((n) => SEEDS.map((seed) => {
  const phi = MV.greenPhase(seed);
  const v = MV.polygon(n, phi);
  return { n, seed, phi, C: MV.circulation(v), A: MV.curlIntegral(v) };
}));

const lv = SEEDS.flatMap((seed) => {
  const { a, c } = DE.lvSetup(seed);
  return [0.05, 0.25, 0.5, 1, 2].map((A) => ({ seed, A, a, c, T: DE.lvRun(A, a, c).T }));
});
const res = [0.05, 0.1, 0.2, 0.35].flatMap((z) => [1, 2].flatMap((seed) => {
  const { x0, v0 } = DE.resStart(seed);
  return [0.6, 0.9, DE.resPeak(z), 1.1, 1.4].map((W) => ({ z, seed, x0, v0, W, amp: DE.resSim(z, W, x0, v0) }));
}));
const sir = [1.5, 2, 3, 5].flatMap((R0) => SEEDS.map((seed) => {
  const { gamma, I0 } = DE.sirSetup(seed);
  return { R0, seed, gamma, I0, Rinf: DE.sirRun(R0, gamma, I0).Rinf, zEq: DE.finalSize(R0) };
}));

process.stdout.write(JSON.stringify({ power, hilbert, surfer, stein, gd, green, lv, res, sir }));

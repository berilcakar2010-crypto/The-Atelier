import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** Standard normal CDF, by the Abramowitz–Stegun 7.1.26 approximation of erf (error below 2e-7). */
export function normCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}
/** Size-0.05 cutoff for x̄ when testing μ = 0 against μ > 0 with σ = 1. */
export const npCutoff = (n: number) => 1.644854 / Math.sqrt(R(n));
/** −2 log Λ for x successes in 100 against p = 0.5. */
export const lrtStat = (x: number) => {
  const k = R(x);
  const term = (c: number, ph: number) => (c === 0 ? 0 : c * Math.log(ph / 0.5));
  return 2 * (term(k, k / 100) + term(100 - k, (100 - k) / 100));
};
/** Power of the one-sided 5% z-test with σ = 10 and δ = 5. */
export const zPower = (n: number) => 1 - normCdf(1.644854 - (5 * Math.sqrt(R(n))) / 10);
/** SSE of the line through (x̄, ȳ) with slope b, for the five-point example (SST 6, Sxy 6, Sxx 10). */
export const sseSlope = (b: number) => 6 - 12 * b + 10 * b * b;
/** Standard error of the slope with s² = 0.8. */
export const seSlope = (sxx: number) => Math.sqrt(0.8 / R(sxx));
/** ANOVA F for SSB = 24, SSW = 6 with 3 groups of m. */
export const anovaF = (m: number) => 24 / 2 / (6 / (3 * R(m) - 3));
/** Posterior probability that the coin is the 0.8-biased one after k heads (equal priors). */
export const biasedPost = (k: number) => 0.8 ** R(k) / (0.8 ** R(k) + 0.5 ** R(k));
/** Posterior mean of p with a Beta(2, 2) prior and s successes in 10. */
export const betaMean = (s: number) => (2 + R(s)) / 14;
/** Pr(p > 0.5) under Beta(1 + s, 11 − s): Pr(Bin(11, 0.5) ≤ s). */
export const probAboveHalf = (s: number) => {
  let c = 1;
  let tot = 0;
  for (let j = 0; j <= R(s); j++) {
    tot += c;
    c = (c * (11 - j)) / (j + 1);
  }
  return tot / 2048;
};

/** Mathematical Statistics benches, units 4–6. */
export const MS_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'ms-u4-4-1',
    title: 'The Most Powerful Cutoff',
    intro: 'For μ = 0 against μ = 1 with σ = 1, the best size-0.05 test rejects for x̄ > 1.645/√n.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until the size-0.05 cutoff for $\bar x$ is **0.329**.`,
        label: 'n', range: [1, 100], step: 1, start: 4,
        value: npCutoff, target: npCutoff(25), tol: 0.003,
        readout: (n) => `1.645/√${R(n)} = ${npCutoff(n).toFixed(4)}`,
        reveal: (n) => `You chose ${R(n)}. With 25 observations the cutoff is 0.329, and the power at μ = 1 is Pr(Z > −3.36) ≈ 0.9996.`,
        why: 'The likelihood ratio increases with x̄.',
      }),
      sort('Type I or Type II error?', ['Type I error', 'Type II error'], [
        ['A fair coin is declared biased', 0],
        ['A working machine is stopped for repair', 0],
        ['A healthy patient is flagged by a screening test', 0],
        ['An innocent defendant is convicted (H₀: innocent)', 0],
        ['A biased coin is declared fair', 1],
        ['A faulty machine is left running', 1],
        ['A screening test misses a real condition', 1],
        ['A guilty defendant is acquitted (H₀: innocent)', 1],
      ], 'Type I rejects a true H₀; Type II keeps a false one.'),
    ],
  },
  {
    id: 'ms-u4-4-2',
    title: 'Testing a Coin',
    intro: 'For x successes in 100 against p = 0.5, −2 log Λ = 2[x log(x/50) + (100 − x) log((100 − x)/50)].',
    rounds: [
      dial({
        prompt: r`Slide the number of heads (at least 50) until $-2\log\Lambda$ is **4.03**.`,
        label: 'heads', range: [50, 100], step: 1, start: 50,
        value: lrtStat, target: lrtStat(60), tol: 0.05,
        readout: (x) => `−2 log Λ = ${lrtStat(x).toFixed(3)}`,
        reveal: (x) => `You chose ${R(x)}. 60 heads give 4.03 and p ≈ 0.045 from χ²₁; 40 heads would give the same by symmetry.`,
        why: 'Wilks: −2 log Λ is approximately χ²₁ under H₀.',
      }),
      match('Match each likelihood-ratio test with its degrees of freedom.', [
        ['One normal mean, σ known', '1'],
        ['Equality of 3 normal means', '2'],
        ['A fair die (6 faces, fully specified)', '5'],
        ['Independence in a 3 × 4 table', '6'],
      ], 'Count the parameters fixed by H₀.'),
    ],
  },
  {
    id: 'ms-u4-4-3',
    title: 'Enough Data to See It',
    intro: 'Power of the one-sided z-test: 1 − Φ(z_α − δ√n/σ).',
    rounds: [
      dial({
        prompt: r`With $\sigma=10$ and effect $\delta=5$, slide $n$ until the one-sided 5% test has power **0.80**.`,
        label: 'n', range: [2, 80], step: 1, start: 9,
        value: zPower, target: zPower(25), tol: 0.005,
        readout: (n) => `power = ${zPower(n).toFixed(4)}`,
        reveal: (n) => `You chose ${R(n)}. n = 25 gives power ≈ 0.804, matching n = ((1.645 + 0.842)σ/δ)² ≈ 24.7.`,
        why: 'Power grows with δ√n/σ.',
      }),
      pick('Pick every change that raises the power of a test (other things fixed).', [
        ['A larger sample size', true],
        ['A larger true effect', true],
        ['Less noise (smaller σ)', true],
        ['A larger significance level α', true],
        ['A smaller sample size', false],
        ['A smaller significance level α', false],
      ], 'Power depends on α, n, δ and σ.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'ms-u5-5-1',
    title: 'The Best Line',
    intro: 'Least squares minimises the sum of squared residuals.',
    rounds: [
      dial({
        prompt: 'For the points (1, 2), (2, 4), (3, 5), (4, 4), (5, 5), slide the slope until the sum of squared residuals is smallest (**2.4**).',
        label: 'slope b', range: [-1, 2], step: 0.1, start: 0,
        value: sseSlope, target: 2.4, tol: 0.05,
        readout: (b) => `SSE(${b.toFixed(1)}) = ${sseSlope(b).toFixed(3)}`,
        reveal: (b) => `You chose ${b.toFixed(1)}. SSE = 6 − 12b + 10b² is smallest at b = Sxy/Sxx = 0.6, where it is 2.4.`,
        why: 'The line passes through (x̄, ȳ); only the slope remains.',
      }),
      pick('Pick every property of a least-squares line with an intercept.', [
        ['The residuals sum to zero', true],
        ['The line passes through (x̄, ȳ)', true],
        ['The residuals are uncorrelated with x', true],
        ['R² equals the squared correlation r²', true],
        ['It minimises the sum of absolute residuals', false],
        ['Its slope is Sxx/Sxy', false],
      ], 'The normal equations give the first three; the slope is Sxy/Sxx.'),
    ],
  },
  {
    id: 'ms-u5-5-2',
    title: 'Spread the Design',
    intro: 'The slope’s standard error is s/√Sxx.',
    rounds: [
      dial({
        prompt: r`With $s^2=0.8$, slide $S_{xx}$ until the standard error of the slope is **0.2**.`,
        label: 'Sxx', range: [1, 60], step: 1, start: 5,
        value: seSlope, target: 0.2, tol: 0.002,
        readout: (v) => `√(0.8/${R(v)}) = ${seSlope(v).toFixed(4)}`,
        reveal: (v) => `You chose ${R(v)}. √(0.8/20) = 0.2: spreading x doubles Sxx and cuts the error by √2.`,
        why: 'Var b₁ = σ²/Sxx.',
      }),
      order('Put the steps of the t test for a regression slope in order.', [
        'Fit the line by least squares',
        'Compute the residual variance s² = SSE/(n − 2)',
        'Compute se(b₁) = s/√Sxx',
        'Form t = b₁/se(b₁)',
        'Compare with the t distribution on n − 2 degrees of freedom',
      ], 'Fit, estimate σ, standardise, compare.'),
    ],
  },
  {
    id: 'ms-u5-5-3',
    title: 'Between and Within',
    intro: 'F = (SSB/(k − 1)) / (SSW/(N − k)).',
    rounds: [
      dial({
        prompt: 'Three groups with SSB = 24 and SSW = 6. Slide the group size $m$ until $F$ is **12**.',
        label: 'group size m', range: [2, 12], step: 1, start: 2,
        value: anovaF, target: 12, tol: 0.1,
        readout: (m) => `F = 12 / (6/${3 * R(m) - 3}) = ${anovaF(m).toFixed(2)}`,
        reveal: (m) => `You chose ${R(m)}. With 3 groups of 3, MSW = 6/6 = 1 and F = 12 on (2, 6) degrees of freedom, p ≈ 0.008.`,
        why: 'More observations per group give more within-group degrees of freedom.',
      }),
      match('Match each ANOVA quantity for groups A: 4, 5, 6; B: 6, 7, 8; C: 8, 9, 10 with its value.', [
        ['SSB', '24'],
        ['SSW', '6'],
        ['MSB', '12'],
        ['MSW', '1'],
      ], 'Means 5, 7, 9 around 7; each group has squared deviations 1 + 0 + 1.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'ms-u6-6-1',
    title: 'Fair or Biased?',
    intro: 'Each head multiplies the odds of the 0.8-coin by 0.8/0.5 = 1.6.',
    rounds: [
      dial({
        prompt: 'A coin is fair or 0.8-biased, equally likely. Slide the number of heads in a row until the posterior probability of the biased coin is **0.913**.',
        label: 'heads', range: [0, 15], step: 1, start: 0,
        value: biasedPost, target: biasedPost(5), tol: 0.005,
        readout: (k) => `Pr(biased | ${R(k)} heads) = ${biasedPost(k).toFixed(4)}`,
        reveal: (k) => `You chose ${R(k)}. Five heads give odds 1.6⁵ ≈ 10.5, so probability ≈ 0.913.`,
        why: 'Posterior odds = likelihood ratio × prior odds.',
      }),
      order('Put the steps of a Bayesian analysis in order.', [
        'Choose a prior for the parameter',
        'Write the likelihood of the data',
        'Multiply them and normalise to get the posterior',
        'Summarise the posterior (mean, credible interval, probabilities)',
        'Check how the conclusions depend on the prior',
      ], 'Prior, likelihood, posterior, summary, sensitivity.'),
    ],
  },
  {
    id: 'ms-u6-6-2',
    title: 'Pseudo-counts',
    intro: 'A Beta(a, b) prior acts like a earlier successes and b earlier failures.',
    rounds: [
      dial({
        prompt: r`Prior Beta(2, 2). Slide the number of successes in 10 trials until the posterior mean is **0.786**.`,
        label: 'successes', range: [0, 10], step: 1, start: 5,
        value: betaMean, target: 11 / 14, tol: 0.005,
        readout: (s) => `(2 + ${R(s)})/14 = ${betaMean(s).toFixed(4)}`,
        reveal: (s) => `You chose ${R(s)}. 9 of 10 gives Beta(11, 3), mean 11/14 ≈ 0.786: pulled from 0.9 towards 0.5.`,
        why: 'Posterior Beta(a + s, b + n − s).',
      }),
      match('Match each model with its conjugate prior.', [
        ['Binomial success probability', 'Beta'],
        ['Poisson rate', 'Gamma'],
        ['Normal mean, σ known', 'Normal'],
        ['Multinomial probabilities', 'Dirichlet'],
      ], 'Each prior has the same functional form as the likelihood.'),
    ],
  },
  {
    id: 'ms-u6-6-3',
    title: 'Probably Better than Even',
    intro: 'Under a uniform prior, Pr(p > 0.5 | s of 10) = Pr(Bin(11, 0.5) ≤ s).',
    rounds: [
      dial({
        prompt: r`Uniform prior on $p$. Slide the successes in 10 trials until $\Pr(p>0.5\mid\text{data})$ is **0.887**.`,
        label: 'successes', range: [0, 10], step: 1, start: 5,
        value: probAboveHalf, target: 1816 / 2048, tol: 0.005,
        readout: (s) => `Pr(p > 0.5) = ${probAboveHalf(s).toFixed(4)}`,
        reveal: (s) => `You chose ${R(s)}. 7 of 10 gives Beta(8, 4) and Pr(p > 0.5) ≈ 0.887; 5 of 10 gives exactly 0.5.`,
        why: 'Beta tail probabilities equal binomial sums for integer parameters.',
      }),
      sort('Credible interval or confidence interval?', ['Credible interval', 'Confidence interval'], [
        ['Has a stated probability of containing θ given these data', 0],
        ['Depends on a prior distribution', 0],
        ['Is computed from quantiles of the posterior', 0],
        ['Its level is the long-run share of intervals covering θ', 1],
        ['Treats θ as fixed and the interval as random', 1],
        ['Is built by inverting a pivot or a test', 1],
      ], 'Bayesian intervals describe beliefs about θ; frequentist ones describe a procedure.'),
    ],
  },
];

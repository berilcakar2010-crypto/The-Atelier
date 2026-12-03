import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** Standard error of the mean with σ = 12. */
export const seMean = (n: number) => 12 / Math.sqrt(R(n));
/** Variance of the t distribution with k > 2 degrees of freedom. */
export const tVariance = (k: number) => R(k) / (R(k) - 2);
/** Gamma shape by moments, x̄²/v̂, with v̂ = 12. */
export const gammaShape = (xbar: number) => (xbar * xbar) / 12;
/** Bernoulli likelihood of 7 successes in 20, relative to its maximum at p = 0.35. */
export const relLik = (p: number) => Math.exp(7 * Math.log(p / 0.35) + 13 * Math.log((1 - p) / 0.65));
/** E[max]/θ for a uniform(0, θ) sample of size n. */
export const maxRatio = (n: number) => R(n) / (R(n) + 1);
/** C(10, t): sequences of 10 trials with sum t, each with conditional probability 1/C(10, t). */
export const choose10 = (t: number) => {
  let c = 1;
  for (let j = 1; j <= R(t); j++) c = (c * (10 - j + 1)) / j;
  return R(c);
};
/** Half-width of the 95% z-interval with σ = 10. */
export const zHalf = (n: number) => (1.959964 * 10) / Math.sqrt(R(n));
/** Half-width of the 95% Wald interval at p̂ = 0.5. */
export const waldHalf = (n: number) => 1.959964 * Math.sqrt(0.25 / R(n));

/** Mathematical Statistics benches, units 1–3. */
export const MS_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'ms-u1-1-1',
    title: 'Shrinking the Error',
    intro: 'The standard error of the mean is σ/√n.',
    rounds: [
      dial({
        prompt: r`With $\sigma=12$, slide $n$ until the standard error of $\bar X$ is **1.5**.`,
        label: 'n', range: [1, 200], step: 1, start: 9,
        value: seMean, target: 1.5, tol: 0.01,
        readout: (n) => `12/√${R(n)} = ${seMean(n).toFixed(3)}`,
        reveal: (n) => `You chose ${R(n)}. 12/√64 = 1.5: to halve the error from n = 16 you needed four times the data.`,
        why: 'The standard error scales like 1/√n.',
      }),
      pick('Pick every true statement about the sample mean of a random sample.', [
        ['Its expected value is μ', true],
        ['Its variance is σ²/n', true],
        ['It is exactly normal for every n if the population is normal', true],
        ['It is approximately normal for large n, whatever the population (finite variance)', true],
        ['Its standard deviation is σ/n', false],
        ['It is exactly normal for every population and every n', false],
      ], 'The standard error is σ/√n; exact normality needs a normal population.'),
    ],
  },
  {
    id: 'ms-u1-1-2',
    title: 'Heavy Tails',
    intro: 'The t distribution with k degrees of freedom has variance k/(k − 2).',
    rounds: [
      dial({
        prompt: r`Slide the degrees of freedom $k$ until $t_k$ has variance **1.25**.`,
        label: 'k', range: [3, 40], step: 1, start: 3,
        value: tVariance, target: 1.25, tol: 0.005,
        readout: (k) => `${R(k)}/(${R(k)} − 2) = ${tVariance(k).toFixed(4)}`,
        reveal: (k) => `You chose ${R(k)}. t₁₀ has variance 10/8 = 1.25; it approaches the normal’s 1 as k grows.`,
        why: 'Estimating σ adds spread, less and less as the sample grows.',
      }),
      match('Match each distribution with its mean.', [
        [r`$\chi^2_k$`, 'k'],
        [r`$t_k$ ($k>1$)`, '0'],
        [r`$F(d_1,d_2)$ ($d_2>2$)`, 'd₂/(d₂ − 2)'],
        [r`$\bar X$ from $N(\mu,\sigma^2)$`, 'μ'],
      ], 'Sum of k squared normals; symmetric about 0; the F mean depends only on d₂; X̄ is unbiased.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'ms-u2-2-1',
    title: 'Matching Moments',
    intro: 'For a gamma sample, the shape estimate by moments is x̄²/v̂.',
    rounds: [
      dial({
        prompt: r`A gamma sample has $\hat v=12$. Slide the sample mean until the moment estimate of the shape is **3**.`,
        label: 'x̄', range: [1, 15], step: 0.5, start: 3,
        value: gammaShape, target: 3, tol: 0.05,
        readout: (x) => `k̂ = ${x.toFixed(1)}²/12 = ${gammaShape(x).toFixed(3)}`,
        reveal: (x) => `You chose x̄ = ${x.toFixed(1)}. 6²/12 = 3, and the scale is 12/6 = 2: mean kθ = 6, variance kθ² = 12.`,
        why: 'Mean kθ and variance kθ² solve to k = x̄²/v̂.',
      }),
      match('Match each model with its method-of-moments estimator.', [
        [r`Uniform$(0,\theta)$`, '2X̄'],
        [r`Exponential with rate $\lambda$`, '1/X̄'],
        [r`Binomial$(10,p)$`, 'X̄/10'],
        [r`Gamma shape $k$`, 'X̄²/v̂'],
      ], 'Set the population mean (and variance) equal to the sample’s.'),
    ],
  },
  {
    id: 'ms-u2-2-2',
    title: 'Climbing the Likelihood',
    intro: 'The MLE of a Bernoulli p is the share of successes.',
    rounds: [
      dial({
        prompt: 'A coin shows 7 heads in 20 tosses. Slide $p$ until the likelihood reaches its maximum (ratio to the maximum = **1**).',
        label: 'p', range: [0.01, 0.99], step: 0.01, start: 0.5,
        value: relLik, target: 1, tol: 0.002,
        readout: (p) => `L(${p.toFixed(2)})/L(max) = ${relLik(p).toFixed(4)}`,
        reveal: (p) => `You chose p = ${p.toFixed(2)}. The likelihood p⁷(1 − p)¹³ peaks at 7/20 = 0.35.`,
        why: 'Setting the derivative of the log-likelihood to zero gives p̂ = s/n.',
      }),
      order('Put the steps for finding an MLE in order.', [
        'Write the likelihood as a product over the observations',
        'Take logarithms to turn the product into a sum',
        'Differentiate with respect to the parameter',
        'Set the derivative to zero and solve',
        'Check that the solution is a maximum within the parameter range',
      ], 'Log-likelihood, derivative, solve, check.'),
    ],
  },
  {
    id: 'ms-u2-2-3',
    title: 'The Biased Maximum',
    intro: 'For uniform(0, θ), E[max] = nθ/(n + 1).',
    rounds: [
      dial({
        prompt: r`Slide the sample size $n$ until $\mathbb E[\max X_i]$ is **95%** of $\theta$.`,
        label: 'n', range: [1, 60], step: 1, start: 3,
        value: maxRatio, target: 0.95, tol: 0.001,
        readout: (n) => `${R(n)}/(${R(n)} + 1) = ${maxRatio(n).toFixed(4)}`,
        reveal: (n) => `You chose ${R(n)}. 19/20 = 0.95; multiplying the maximum by 20/19 removes the bias.`,
        why: 'The maximum always falls short of θ.',
      }),
      sort('Unbiased or biased?', ['Unbiased', 'Biased'], [
        [r`$\bar X$ for $\mu$`, 0], [r`$S^2$ (divisor $n-1$) for $\sigma^2$`, 0], [r`$\frac{n+1}n\max X_i$ for uniform $\theta$`, 0], [r`$\hat p=s/n$ for $p$`, 0],
        [r`$\frac1n\sum(X_i-\bar X)^2$ for $\sigma^2$`, 1], [r`$\max X_i$ for uniform $\theta$`, 1], [r`$S$ for $\sigma$`, 1], [r`$1/\bar X$ for an exponential rate`, 1],
      ], 'Means and corrected maxima are unbiased; S, 1/X̄ and the divisor-n variance are biased.'),
    ],
  },
  {
    id: 'ms-u2-2-4',
    title: 'Sufficient Summaries',
    intro: 'Given T = Σxᵢ, every Bernoulli sequence with that sum has probability 1/C(n, T).',
    rounds: [
      dial({
        prompt: 'Ten Bernoulli trials. Slide the total $t$ until each sequence with that total has conditional probability **1/252**.',
        label: 't', range: [0, 10], step: 1, start: 1,
        value: choose10, target: 252, tol: 0.5,
        readout: (t) => `1/C(10, ${R(t)}) = 1/${choose10(t)}`,
        reveal: (t) => `You chose ${R(t)}. C(10, 5) = 252, whatever p is: the sum is sufficient.`,
        why: 'p^t(1 − p)^(10 − t) cancels in the conditional probability.',
      }),
      match('Match each model with a sufficient statistic.', [
        ['Bernoulli(p)', 'Σ Xᵢ'],
        ['Normal(μ, σ²), both unknown', '(Σ Xᵢ, Σ Xᵢ²)'],
        ['Uniform(0, θ)', 'max Xᵢ'],
        ['Uniform(θ, θ + 1)', '(min Xᵢ, max Xᵢ)'],
      ], 'Read each from the factorisation of the likelihood.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'ms-u3-3-1',
    title: 'Tightening the Interval',
    intro: 'The 95% z-interval has half-width 1.96σ/√n.',
    rounds: [
      dial({
        prompt: r`With $\sigma=10$, slide $n$ until the 95% interval for $\mu$ has half-width **1.96**.`,
        label: 'n', range: [4, 400], step: 1, start: 25,
        value: zHalf, target: 1.959964, tol: 0.02,
        readout: (n) => `1.96 · 10/√${R(n)} = ${zHalf(n).toFixed(3)}`,
        reveal: (n) => `You chose ${R(n)}. 1.96 · 10/√100 = 1.96: each unit of precision costs a quadratic number of observations.`,
        why: 'Solve 1.96σ/√n = E for n.',
      }),
      match('Match each pivot with its distribution (normal samples).', [
        [r`$\frac{\bar X-\mu}{\sigma/\sqrt n}$`, 'N(0, 1)'],
        [r`$\frac{\bar X-\mu}{S/\sqrt n}$`, 't with n − 1 df'],
        [r`$\frac{(n-1)S^2}{\sigma^2}$`, 'χ² with n − 1 df'],
        [r`$\frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}$`, 'F(n₁ − 1, n₂ − 1)'],
      ], 'Known σ, estimated σ, a variance, and a ratio of variances.'),
    ],
  },
  {
    id: 'ms-u3-3-2',
    title: 'Margin of Error',
    intro: 'A poll near p = 0.5 has a 95% margin of about 0.98/√n.',
    rounds: [
      dial({
        prompt: r`Slide the poll size until the 95% Wald margin at $\hat p=0.5$ is **0.049**.`,
        label: 'n', range: [100, 2000], step: 100, start: 100,
        value: waldHalf, target: waldHalf(400), tol: 0.001,
        readout: (n) => `1.96 · √(0.25/${R(n)}) = ${waldHalf(n).toFixed(4)}`,
        reveal: (n) => `You chose ${R(n)}. 400 people give ±4.9 points; ±3 points needs about 1100.`,
        why: 'The margin shrinks like 1/√n.',
      }),
      pick('Pick every true statement about the Wald interval for a proportion.', [
        ['Its true coverage can fall well below 95% for small n', true],
        ['With 0 successes it collapses to the single point 0', true],
        ['The Wilson interval usually has coverage closer to 95%', true],
        ['Its width shrinks like 1/√n', true],
        ['Its coverage is exactly 95% for every n and p', false],
        ['Its width does not depend on n', false],
      ], 'Wald is a large-sample approximation built on p̂.'),
    ],
  },
];

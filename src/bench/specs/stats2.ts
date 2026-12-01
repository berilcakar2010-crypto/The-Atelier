import { normalCdf, normalPdf, normalQuantile } from '../../lib/stats';
import type { BenchSpec } from '../types';
import { match, order, pick, sort, tune } from './helpers';
import { curve, dialTo, fitLine, fmt, shadeNormal } from './statsKit';

const { sqrt, exp } = Math;
const se = (p: number, n: number) => sqrt((p * (1 - p)) / n);
const z95 = normalQuantile(0.975);

/** A normal curve that narrows as n grows, for sampling-distribution dials. */
const narrowing = (mu: number, sd: (n: number) => number, x: [number, number], yMax: number, xLabel: string, popSd?: number) => ({
  x,
  y: [0, yMax] as [number, number],
  xLabel,
  yLabel: 'density',
  series: (n: number) => [curve((v) => normalPdf(v, mu, sd(n)), x[0], x[1], 200), ...(popSd ? [curve((v) => normalPdf(v, mu, popSd), x[0], x[1], 200)] : [])],
});

/** AP Statistics benches, units 5–9. */
export const STATS_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'stats-u5-5-1',
    title: 'Sample Shaker',
    intro: 'See why every sample tells a slightly different story.',
    rounds: [
      sort('Parameter or statistic?', ['Parameter', 'Statistic'], [
        ['The proportion of all voters who support a law', 0], ['The proportion in a poll of 1000 voters', 1], ['The mean height of every student in the school', 0], ['The mean height of 30 sampled students', 1], ['μ', 0], ['x̄', 1],
      ], 'Parameters describe populations (fixed, usually unknown); statistics describe samples (vary from sample to sample).'),
      dialTo({
        prompt: 'With p = 0.5, the SD of p̂ is $\\sqrt{p(1-p)/n}$. Turn $n$ until it is **0.05**.',
        label: 'n', range: [10, 500], step: 5, start: 20, value: (n) => se(0.5, n), target: 0.05, tol: 0.003,
        show: (n) => `SD of p̂ = ${fmt(se(0.5, n), 4)}`,
        plot: narrowing(0.5, (n) => se(0.5, n), [0, 1], 9, 'p̂'),
        why: '√(0.25/n) = 0.05 gives n = 100. Bigger samples vary less.',
      }),
      pick('Which are true of sampling variability?', [
        ['Different random samples give different statistics', true], ['Larger samples reduce it', true], ['It means the sampling was biased', false], ['It disappears with a census of a sample', false],
      ], 'Variability is random scatter; bias is a systematic shift.'),
    ],
  },
  {
    id: 'stats-u5-5-2',
    title: 'Normal Revisited',
    intro: 'Use the normal model for probabilities of individual values.',
    rounds: [
      shadeNormal({
        prompt: 'Battery life is $N(500, 40)$ hours. Drag the cut-off until the shaded **upper tail is 0.0228** (z = 2).',
        mu: 500, sigma: 40, side: 'right', target: 0.0228, start: 520, tol: 0.005, xLabel: 'hours',
        why: '0.0228 is the area above z = 2, so the cut-off is 500 + 2 × 40 = 580 hours.',
      }),
      order('Order the steps to find a normal probability.', ['Draw and label the curve', 'Standardise: z = (x − μ)/σ', 'Find the area with a table or calculator', 'Answer in context'], 'Always sketch, then standardise.'),
      shadeNormal({
        prompt: 'Drag the cut-off to the **first quartile** of $N(500, 40)$ (shade the lowest 25%).',
        mu: 500, sigma: 40, side: 'left', target: 0.25, start: 500, xLabel: 'hours',
        why: 'Q1 has z ≈ −0.674, so 500 − 0.674 × 40 ≈ 473 hours.',
      }),
    ],
  },
  {
    id: 'stats-u5-clt',
    title: 'Averaging Machine',
    intro: 'Average more values and watch the sampling distribution narrow and turn normal.',
    rounds: [
      dialTo({
        prompt: 'Population SD σ = 12. Turn $n$ until the SD of $\\bar x$ is **2**. (Dashed: the population.)',
        label: 'n', range: [1, 100], step: 1, start: 4, value: (n) => 12 / sqrt(n), target: 2, tol: 0.1,
        show: (n) => `σ/√n = ${fmt(12 / sqrt(n), 3)}`,
        plot: narrowing(50, (n) => 12 / sqrt(n), [10, 90], 0.21, 'x̄', 12),
        why: '12/√n = 2 gives n = 36.',
      }),
      pick('What does the central limit theorem say?', [
        ['For large n, x̄ is approximately normal whatever the population shape', true], ['The mean of x̄ equals μ', true], ['The population becomes normal for large n', false], ['Every sample of 30 looks normal', false],
      ], 'The CLT is about the sampling distribution, not the population or one sample.'),
      sort('Is the normal model for x̄ reasonable?', ['Reasonable', 'Not reasonable'], [
        ['Normal population, n = 5', 0], ['Skewed population, n = 50', 0], ['Strongly skewed population, n = 6', 1], ['Unknown shape, n = 100', 0], ['Heavily skewed with outliers, n = 8', 1],
      ], 'Normal population → any n; otherwise n ≥ 30 is the usual guide.'),
    ],
  },
  {
    id: 'stats-u5-5-4',
    title: 'Dartboard of Estimators',
    intro: 'Judge estimators by bias and variability.',
    rounds: [
      match('Match the dart pattern to the estimator.', [
        ['Tight cluster on the bullseye', 'Unbiased, low variability'], ['Tight cluster off-centre', 'Biased, low variability'], ['Wide scatter centred on the bullseye', 'Unbiased, high variability'], ['Wide scatter off-centre', 'Biased, high variability'],
      ], 'Bias = where the centre is; variability = how spread out.'),
      pick('Which estimators are unbiased?', [
        ['p̂ for p', true], ['x̄ for μ', true], ['s² for σ²', true], ['The sample maximum for the population maximum', false],
      ], 'An estimator is unbiased if its sampling distribution is centred on the parameter.'),
      sort('What reduces it?', ['Reduce bias', 'Reduce variability'], [
        ['Use random sampling', 0], ['Increase the sample size', 1], ['Fix the question wording', 0], ['Stratify on a related variable', 1],
      ], 'Bigger samples tighten the cluster but do not move its centre.'),
    ],
  },
  {
    id: 'stats-u5-5-5',
    title: 'Proportion Sampler',
    intro: 'Describe the sampling distribution of p̂ and use it.',
    rounds: [
      shadeNormal({
        prompt: 'p = 0.3, n = 100, so p̂ ≈ $N(0.3, 0.0458)$. Drag the cut-off to shade **P(p̂ > 0.36)**.',
        mu: 0.3, sigma: se(0.3, 100), side: 'right', target: 1 - normalCdf(0.06 / se(0.3, 100)), start: 0.3, tol: 0.01, xLabel: 'p̂',
        why: 'z = 0.06/0.0458 ≈ 1.31, so the area is about 0.095.',
      }),
      match('Match the property of p̂.', [
        ['Mean', 'p'], ['Standard deviation', '√(p(1 − p)/n)'], ['Shape', 'Approximately normal if np ≥ 10 and n(1 − p) ≥ 10'],
      ], 'The 10% condition (n ≤ 10% of the population) makes the SD formula valid.'),
      sort('Is the normal model OK?', ['Large Counts met', 'Not met'], [
        ['n = 100, p = 0.3', 0], ['n = 50, p = 0.5', 0], ['n = 100, p = 0.02', 1], ['n = 20, p = 0.1', 1],
      ], 'np and n(1 − p) must both be at least 10.'),
    ],
  },
  {
    id: 'stats-u5-5-6',
    title: 'Difference of Proportions',
    intro: 'Find the spread of p̂₁ − p̂₂.',
    rounds: [
      dialTo({
        prompt: 'p₁ = p₂ = 0.5 with equal sample sizes $n$. Turn $n$ until the SD of p̂₁ − p̂₂ is **0.05**.',
        label: 'n each', range: [10, 600], step: 5, start: 30, value: (n) => sqrt(0.25 / n + 0.25 / n), target: 0.05, tol: 0.003,
        show: (n) => `SD = ${fmt(sqrt(0.5 / n), 4)}`,
        why: '√(0.5/n) = 0.05 gives n = 200 in each group.',
      }),
      pick('Which are true for the difference p̂₁ − p̂₂ (independent samples)?', [
        ['Its mean is p₁ − p₂', true], ['Its variance is the sum of the two variances', true], ['Its SD is the difference of the two SDs', false], ['It is always centred at 0', false],
      ], 'Means subtract; variances add.'),
      order('Order the checks before using a normal model for p̂₁ − p̂₂.', ['Two independent random samples', 'Each sample ≤ 10% of its population', 'Large counts in both samples', 'Use the normal model'], 'Random, 10%, Large Counts.'),
    ],
  },
  {
    id: 'stats-u5-5-7',
    title: 'Mean Sampler',
    intro: 'Describe the sampling distribution of x̄.',
    rounds: [
      shadeNormal({
        prompt: 'μ = 50, σ = 12, n = 36, so x̄ ≈ $N(50, 2)$. Drag the cut-off to shade **P(x̄ > 53)**.',
        mu: 50, sigma: 2, side: 'right', target: 1 - normalCdf(1.5), start: 50, tol: 0.01, xLabel: 'x̄',
        why: 'z = (53 − 50)/2 = 1.5, area ≈ 0.067.',
      }),
      match('Match the property of x̄.', [
        ['Mean', 'μ'], ['Standard deviation', 'σ/√n'], ['Shape', 'Normal if the population is normal or n is large'],
      ], 'Quadrupling n halves the SD.'),
      pick('One person weighs over 100 kg with probability 0.1. For the mean of 25 people, P(x̄ > 100) is…', [
        ['Much smaller than 0.1', true], ['Found with σ/5 instead of σ', true], ['Still 0.1', false], ['Larger than 0.1', false],
      ], 'Averages vary less than individuals.'),
    ],
  },
  {
    id: 'stats-u5-5-8',
    title: 'Difference of Means',
    intro: 'Find the spread of x̄₁ − x̄₂.',
    rounds: [
      dialTo({
        prompt: 'σ₁ = 10, σ₂ = 8, n₂ = 16. Turn $n_1$ until the SD of x̄₁ − x̄₂ is **3**.',
        label: 'n₁', range: [2, 100], step: 1, start: 4, value: (n) => sqrt(100 / n + 64 / 16), target: 3, tol: 0.05,
        show: (n) => `SD = ${fmt(sqrt(100 / n + 4), 3)}`,
        why: '100/n₁ + 4 = 9 gives n₁ = 20.',
      }),
      match('Match the property of x̄₁ − x̄₂.', [
        ['Mean', 'μ₁ − μ₂'], ['Variance', 'σ₁²/n₁ + σ₂²/n₂'], ['Shape', 'Normal if both x̄s are normal'],
      ], 'Same rules as any difference of independent random variables.'),
      pick('Which would make the SD of x̄₁ − x̄₂ smaller?', [
        ['Larger samples', true], ['Less variable populations', true], ['Subtracting instead of adding', false], ['Using a larger μ₁', false],
      ], 'Only sample sizes and population SDs affect it.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'stats-u6-6-1',
    title: 'Critical Value Finder',
    intro: 'Find z* for any confidence level.',
    rounds: [
      shadeNormal({
        prompt: 'For 90% confidence, the middle 90% is captured, leaving 5% in each tail. Drag the cut-off to shade the **upper 5%**.',
        mu: 0, sigma: 1, side: 'right', target: 0.05, start: 0.5, tol: 0.005, xLabel: 'z',
        why: 'The upper 5% starts at z* ≈ 1.645.',
      }),
      match('Match the confidence level to z*.', [
        ['90%', '1.645'], ['95%', '1.960'], ['99%', '2.576'],
      ], 'Higher confidence needs a wider interval.'),
      pick('Why is p̂ approximately normal for inference?', [
        ['The sampling distribution of p̂ is approximately normal when counts are large', true], ['Normality lets us use z* and z-scores', true], ['Because the population is normal', false], ['Because p̂ is exactly normal', false],
      ], 'Large Counts makes the normal model reasonable.'),
    ],
  },
  {
    id: 'stats-u6-ci',
    title: 'Margin Maker',
    intro: 'Choose a sample size that gives the margin of error you want.',
    rounds: [
      dialTo({
        prompt: 'A 95% CI for a proportion (use p = 0.5). Turn $n$ until the **margin of error is 0.03**.',
        label: 'n', range: [100, 2000], step: 5, start: 200, value: (n) => z95 * se(0.5, n), target: 0.03, tol: 0.001,
        show: (n) => `ME = 1.96·√(0.25/${n}) = ${fmt(z95 * se(0.5, n), 4)}`,
        why: '1.96·√(0.25/n) = 0.03 gives n ≈ 1068. Polls of about 1000 people give ±3%.',
      }),
      order('Order the steps of a one-proportion z interval.', ['State the parameter and confidence level', 'Check Random, 10% and Large Counts', 'Compute p̂ ± z*·√(p̂(1 − p̂)/n)', 'Interpret the interval in context'], 'State, Plan, Do, Conclude.'),
      sort('Effect on the margin of error?', ['Makes it larger', 'Makes it smaller'], [
        ['Higher confidence level', 0], ['Larger sample size', 1], ['Lower confidence level', 1], ['Smaller sample size', 0],
      ], 'ME = z*·SE: z* grows with confidence; SE shrinks with √n.'),
    ],
  },
  {
    id: 'stats-u6-6-3',
    title: 'Claim Checker',
    intro: 'Use a confidence interval to judge a claim.',
    rounds: [
      sort('95% CI for p is (0.42, 0.58). Is the claimed value plausible?', ['Plausible', 'Not plausible'], [
        ['p = 0.50', 0], ['p = 0.45', 0], ['p = 0.60', 1], ['p = 0.40', 1], ['p = 0.57', 0], ['p = 0.70', 1],
      ], 'Values inside the interval are plausible; values outside are not.'),
      match('Match the CI to its point estimate and margin.', [
        ['(0.42, 0.58)', 'p̂ = 0.50, ME = 0.08'], ['(0.30, 0.40)', 'p̂ = 0.35, ME = 0.05'], ['(0.61, 0.69)', 'p̂ = 0.65, ME = 0.04'],
      ], 'Midpoint = estimate; half-width = margin.'),
      pick('What does “95% confident” mean?', [
        ['95% of intervals made this way capture the true p', true], ['The method succeeds 95% of the time in repeated samples', true], ['There is a 95% chance p is in this interval', false], ['95% of the sample is in the interval', false],
      ], 'Confidence is about the method, not one interval.'),
    ],
  },
  {
    id: 'stats-u6-6-4',
    title: 'Hypothesis Builder',
    intro: 'Write null and alternative hypotheses correctly.',
    rounds: [
      match('Match the question to Hₐ.', [
        ['Is the coin biased towards heads?', 'Hₐ: p > 0.5'], ['Do fewer than 90% of customers feel satisfied?', 'Hₐ: p < 0.9'], ['Has the proportion changed from 0.3?', 'Hₐ: p ≠ 0.3'],
      ], 'Hₐ is what you suspect; H₀ is “no change”, with an equals sign.'),
      pick('Which hypotheses are written correctly?', [
        ['H₀: p = 0.5', true], ['Hₐ: p < 0.2', true], ['H₀: p̂ = 0.5', false], ['Hₐ: p = 0.4', false],
      ], 'Hypotheses are about parameters; H₀ has the equals sign.'),
      order('Order the setup of a significance test.', ['Identify the parameter', 'State H₀ and Hₐ', 'Choose α', 'Check conditions'], 'Hypotheses and α come before you look at the data.'),
    ],
  },
  {
    id: 'stats-u6-6-5',
    title: 'p-Value Painter',
    intro: 'Shade the p-value under the null distribution.',
    rounds: [
      shadeNormal({
        prompt: 'A test with Hₐ: p > p₀ gives z = 1.8. Drag the cut-off to **z = 1.8** to shade the p-value.',
        mu: 0, sigma: 1, side: 'right', target: 1 - normalCdf(1.8), start: 0, tol: 0.005, xLabel: 'z under H₀',
        why: 'The p-value is the area beyond the observed statistic: P(Z ≥ 1.8) ≈ 0.036.',
      }),
      pick('Which interpretations of p = 0.03 are correct?', [
        ['If H₀ were true, a result this extreme would occur about 3% of the time', true], ['The data are fairly unusual if H₀ is true', true], ['P(H₀ true) = 0.03', false], ['There is a 97% chance Hₐ is true', false],
      ], 'p-values are computed assuming H₀.'),
      sort('Strong or weak evidence against H₀?', ['Strong', 'Weak'], [
        ['p = 0.001', 0], ['p = 0.45', 1], ['p = 0.012', 0], ['p = 0.30', 1],
      ], 'Small p-values give convincing evidence against H₀.'),
    ],
  },
  {
    id: 'stats-u6-6-6',
    title: 'Verdict Desk',
    intro: 'Reach and word a conclusion.',
    rounds: [
      sort('α = 0.05. Decision?', ['Reject H₀', 'Fail to reject H₀'], [
        ['p = 0.01', 0], ['p = 0.20', 1], ['p = 0.049', 0], ['p = 0.051', 1], ['p = 0.0004', 0], ['p = 0.5', 1],
      ], 'Reject H₀ when p < α.'),
      pick('Which conclusions are worded well?', [
        ['“Convincing evidence that the true proportion of voters who support the law is greater than 0.5”', true], ['“Not convincing evidence that the coin is biased”', true], ['“We accept H₀”', false], ['“We proved the coin is fair”', false],
      ], 'Conclude about Hₐ, in context; never “accept” H₀.'),
      order('Order the Do and Conclude steps.', ['Compute the test statistic', 'Find the p-value', 'Compare p with α', 'State the conclusion in context'], 'Each step depends on the last.'),
    ],
  },
  {
    id: 'stats-u6-6-7',
    title: 'Power Dial',
    intro: 'Trade off Type I errors, Type II errors and power.',
    rounds: [
      dialTo({
        prompt: 'One-sided z test at α = 0.05; the true effect is 0.5σ. Turn $n$ until the **power is about 0.80**.',
        label: 'n', range: [2, 80], step: 1, start: 5, value: (n) => 1 - normalCdf(1.645 - 0.5 * sqrt(n)), target: 0.8, tol: 0.02,
        show: (n) => `power = ${fmt(1 - normalCdf(1.645 - 0.5 * sqrt(n)), 3)}`,
        why: 'Power = P(Z > 1.645 − 0.5√n) reaches 0.8 at about n = 25. Larger samples detect real effects more often.',
      }),
      match('Match the error to its description.', [
        ['Type I error', 'Rejecting a true H₀'], ['Type II error', 'Failing to reject a false H₀'], ['Power', 'Correctly rejecting a false H₀'],
      ], 'P(Type I) = α; power = 1 − P(Type II).'),
      sort('Effect on power?', ['Increases power', 'Decreases power'], [
        ['Larger sample size', 0], ['Larger α', 0], ['Smaller α', 1], ['Bigger true effect', 0], ['More variable data', 1],
      ], 'Anything that separates the null and true distributions raises power.'),
    ],
  },
  {
    id: 'stats-u6-6-8',
    title: 'Two-Group Interval',
    intro: 'Build a confidence interval for p₁ − p₂.',
    rounds: [
      dialTo({
        prompt: 'p̂₁ = 0.62 (n₁ = 200) and p̂₂ = 0.50 (n₂ = 250). Turn the dial to the **upper end** of the 95% CI.',
        label: 'Upper end', range: [0, 0.4], step: 0.002, start: 0.05, value: (v) => v, target: 0.12 + z95 * sqrt((0.62 * 0.38) / 200 + 0.25 / 250), tol: 0.01,
        show: (v) => `your answer: ${fmt(v, 3)}`,
        why: 'SE = √(0.62·0.38/200 + 0.5·0.5/250) ≈ 0.0465, so 0.12 + 1.96 × 0.0465 ≈ 0.211.',
      }),
      order('Order the steps.', ['Check both samples are random and independent', 'Check Large Counts in both groups', 'Compute (p̂₁ − p̂₂) ± z*·SE', 'Interpret in context'], 'The interval uses unpooled standard errors.'),
      pick('A 95% CI for p₁ − p₂ is (0.03, 0.21). Which are true?', [
        ['p₁ is plausibly bigger than p₂', true], ['0 is not a plausible difference', true], ['p₁ − p₂ is exactly 0.12', false], ['The groups do not differ', false],
      ], 'All values in the interval are positive.'),
    ],
  },
  {
    id: 'stats-u6-6-9',
    title: 'Difference Judge',
    intro: 'Judge claims about p₁ − p₂ with an interval.',
    rounds: [
      sort('Do the data give convincing evidence of a difference?', ['Yes: 0 outside', 'No: 0 inside'], [
        ['(0.03, 0.21)', 0], ['(−0.04, 0.10)', 1], ['(−0.30, −0.05)', 0], ['(−0.12, 0.02)', 1],
      ], 'If 0 lies inside the interval, “no difference” is plausible.'),
      match('Match the CI to its point estimate.', [
        ['(−0.04, 0.10)', '0.03'], ['(0.03, 0.21)', '0.12'], ['(−0.30, −0.05)', '−0.175'],
      ], 'Midpoint = estimate of p₁ − p₂.'),
      pick('(−0.30, −0.05) for p₁ − p₂. What can you say?', [
        ['p₂ is plausibly larger than p₁', true], ['The difference is between 0.05 and 0.30 in favour of group 2', true], ['p₁ is larger', false], ['There is no difference', false],
      ], 'Negative interval → p₁ < p₂.'),
    ],
  },
  {
    id: 'stats-u6-6-10',
    title: 'Pooling Station',
    intro: 'Set up a test for p₁ = p₂ with a pooled proportion.',
    rounds: [
      dialTo({
        prompt: 'Group 1: 45 of 150. Group 2: 30 of 150. Turn the dial to the **pooled proportion** p̂c.',
        label: 'p̂c', range: [0, 0.6], step: 0.005, start: 0.05, value: (v) => v, target: 75 / 300, tol: 0.01,
        show: (v) => `your answer: ${fmt(v, 3)}`,
        why: 'p̂c = (45 + 30)/(150 + 150) = 0.25: under H₀ both groups share one proportion.',
      }),
      match('Match the part of the test.', [
        ['H₀', 'p₁ − p₂ = 0'], ['Pooled proportion', 'Total successes / total sample size'], ['Conditions', 'Random, 10%, Large Counts with p̂c'],
      ], 'Pool only for tests, because H₀ says the proportions are equal.'),
      pick('Which are correct reasons to pool?', [
        ['Under H₀ the two proportions are the same', true], ['Pooling gives the best estimate of that common value', true], ['Pooling makes intervals narrower', false], ['Pooling is required for all two-sample procedures', false],
      ], 'Intervals do not pool.'),
    ],
  },
  {
    id: 'stats-u6-6-11',
    title: 'Two-Proportion Test',
    intro: 'Carry out a two-proportion z test from statistic to conclusion.',
    rounds: [
      shadeNormal({
        prompt: 'The test statistic is z ≈ 2.0 (two-sided). Drag the cut-off to **z = 2** to shade the upper tail; the p-value is double it.',
        mu: 0, sigma: 1, side: 'right', target: 1 - normalCdf(2), start: 0.5, tol: 0.005, xLabel: 'z under H₀',
        why: 'Upper tail ≈ 0.0228, so the two-sided p-value ≈ 0.046.',
      }),
      order('Order the test.', ['State H₀: p₁ = p₂ and Hₐ', 'Pool and check conditions', 'Compute z = (p̂₁ − p̂₂)/SE', 'Find the p-value', 'Conclude in context'], 'The SE uses p̂c in both terms.'),
      pick('Randomised experiment, p = 0.046 at α = 0.05. Which are justified?', [
        ['Reject H₀', true], ['The treatment caused a difference in success rate', true], ['The treatment works for every person', false], ['The result applies to every population', false],
      ], 'Random assignment → causation; generalising needs random sampling.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'stats-u7-7-1',
    title: 'Heavy Tails',
    intro: 'Compare t distributions with the normal and see why t* is bigger.',
    rounds: [
      pick('Which statements about t distributions are true?', [
        ['They have heavier tails than the normal', true], ['They approach the normal as df grows', true], ['They are skewed right', false], ['Their shape does not depend on df', false],
      ], 'Estimating σ by s adds uncertainty, so tails are heavier.'),
      match('Match the procedure to its df.', [
        ['One-sample t, n = 10', '9'], ['Paired t, 15 pairs', '14'], ['Regression slope, n = 20', '18'],
      ], 'df = n − 1 for one sample or pairs; n − 2 for a slope.'),
      sort('Which uses z and which uses t?', ['z', 't'], [
        ['Confidence interval for a proportion', 0], ['Confidence interval for a mean with σ unknown', 1], ['Test for a proportion', 0], ['Paired test on differences', 1],
      ], 'Proportions use z; means with s use t.'),
    ],
  },
  {
    id: 'stats-u7-7-2',
    title: 'Mean Interval',
    intro: 'Build a t interval for a population mean.',
    rounds: [
      dialTo({
        prompt: 's = 10 and t* ≈ 2 (95%). Turn $n$ until the **margin of error is 2.5**.',
        label: 'n', range: [4, 200], step: 1, start: 10, value: (n) => (2 * 10) / sqrt(n), target: 2.5, tol: 0.1,
        show: (n) => `ME = 2·10/√${n} = ${fmt(20 / sqrt(n), 3)}`,
        why: '20/√n = 2.5 gives n = 64.',
      }),
      order('Order the steps of a one-sample t interval.', ['State μ and the confidence level', 'Check Random, 10%, Normal/Large Sample', 'Compute x̄ ± t*·s/√n', 'Interpret in context'], 'Same four steps as every interval.'),
      pick('Which help satisfy the Normal/Large Sample condition?', [
        ['n ≥ 30', true], ['A roughly symmetric dotplot with no outliers for small n', true], ['A strongly skewed sample of 8', false], ['Having σ known', false],
      ], 'Small samples must look roughly normal.'),
    ],
  },
  {
    id: 'stats-u7-7-3',
    title: 'Mean Claim',
    intro: 'Use a t interval to judge a claim about μ.',
    rounds: [
      sort('95% CI for mean commute: (24.2, 31.8) minutes. Plausible?', ['Plausible', 'Not plausible'], [
        ['μ = 25', 0], ['μ = 30', 0], ['μ = 35', 1], ['μ = 20', 1],
      ], 'Inside the interval → plausible.'),
      match('Match the change to its effect on the interval.', [
        ['Increase n', 'Narrower, because the SE shrinks'], ['Raise confidence to 99%', 'Wider, because t* grows'], ['Data more variable', 'Wider, because s grows'],
      ], 'Width = 2·t*·s/√n.'),
      pick('Which interpretations are correct?', [
        ['We are 95% confident μ is between 24.2 and 31.8 minutes', true], ['A claimed mean of 35 is not plausible', true], ['95% of commutes are 24.2–31.8 minutes', false], ['The sample mean might be outside the interval', false],
      ], 'The interval is about μ; x̄ is always at its centre.'),
    ],
  },
  {
    id: 'stats-u7-7-4',
    title: 'Mean Test Setup',
    intro: 'Set up a t test for μ and check its conditions.',
    rounds: [
      match('Match the question to the hypotheses.', [
        ['Does the mean fill exceed 500 ml?', 'H₀: μ = 500, Hₐ: μ > 500'], ['Is mean sleep less than 8 h?', 'H₀: μ = 8, Hₐ: μ < 8'], ['Has mean weight changed from 70 kg?', 'H₀: μ = 70, Hₐ: μ ≠ 70'],
      ], 'Parameter μ, equals sign in H₀.'),
      sort('Is the t test appropriate?', ['Appropriate', 'Not appropriate'], [
        ['Random sample of 40, slightly skewed', 0], ['Random sample of 12, symmetric, no outliers', 0], ['Random sample of 10, strong skew and an outlier', 1], ['Convenience sample of 50', 1],
      ], 'Random, 10%, Normal/Large Sample.'),
      order('Order the setup.', ['Define μ in context', 'State hypotheses', 'Choose α', 'Check conditions'], 'Plan before computing.'),
    ],
  },
  {
    id: 'stats-u7-7-5',
    title: 'Mean Test',
    intro: 'Compute a t statistic and reach a conclusion.',
    rounds: [
      dialTo({
        prompt: 'H₀: μ = 20; n = 16, s = 4. Turn the sample mean until **t = 2.4**.',
        label: 'x̄', range: [18, 26], step: 0.05, start: 20.5, value: (x) => (x - 20) / (4 / 4), target: 2.4, tol: 0.1,
        show: (x) => `t = (${fmt(x, 2)} − 20)/(4/√16) = ${fmt(x - 20, 2)}`,
        why: 'SE = 4/4 = 1, so x̄ = 22.4 gives t = 2.4.',
      }),
      match('Match the part of t = (x̄ − μ₀)/(s/√n).', [
        ['x̄ − μ₀', 'How far the estimate is from the null value'], ['s/√n', 'Standard error of x̄'], ['t', 'Distance in standard errors'],
      ], 'Every test statistic is (statistic − null value)/SE.'),
      pick('t = 1.2, p = 0.12, α = 0.05. Which conclusions are right?', [
        ['Fail to reject H₀', true], ['Not convincing evidence that μ differs from μ₀', true], ['Accept μ = μ₀', false], ['Reject H₀', false],
      ], 'p > α → not enough evidence.'),
    ],
  },
  {
    id: 'stats-u7-7-6',
    title: 'Two-Means Interval',
    intro: 'Choose two-sample or paired procedures and build an interval.',
    rounds: [
      sort('Paired or two-sample?', ['Paired', 'Two independent samples'], [
        ['Pre-test and post-test for the same students', 0], ['Boys’ and girls’ heights in a random sample', 1], ['Left and right hand grip of each person', 0], ['Two randomly assigned groups of plants', 1], ['Twins split between two diets', 0], ['Two schools’ test scores', 1],
      ], 'Paired data come in natural pairs; analyse the differences.'),
      dialTo({
        prompt: 's₁ = 6, n₁ = 36, s₂ = 8, n₂ = 32. Turn the dial to the **standard error** of x̄₁ − x̄₂.',
        label: 'SE', range: [0, 5], step: 0.01, start: 0.5, value: (v) => v, target: sqrt(36 / 36 + 64 / 32), tol: 0.05,
        show: (v) => `your answer: ${fmt(v, 2)}`,
        why: 'SE = √(36/36 + 64/32) = √3 ≈ 1.73.',
      }),
      pick('A 95% CI for μ₁ − μ₂ is (0.5, 7.5). Which are true?', [
        ['Group 1 has a plausibly higher mean', true], ['The point estimate is 4', true], ['There is no difference', false], ['Group 2 is higher', false],
      ], 'Positive interval → μ₁ > μ₂.'),
    ],
  },
  {
    id: 'stats-u7-7-7',
    title: 'Two-Means Claim',
    intro: 'Judge claims about μ₁ − μ₂ from an interval.',
    rounds: [
      sort('Convincing evidence that the means differ?', ['Yes', 'No'], [
        ['(1.2, 6.8)', 0], ['(−2.1, 3.5)', 1], ['(−9.0, −0.4)', 0], ['(−0.5, 0.5)', 1],
      ], '0 in the interval → no convincing difference.'),
      match('Match the interval to its margin of error.', [
        ['(1.2, 6.8)', '2.8'], ['(−3.1, 3.5)', '3.3'], ['(−9.0, −0.4)', '4.3'],
      ], 'Half the width of the interval.'),
      pick('Which affect the width of a two-sample t interval?', [
        ['Sample sizes', true], ['Sample SDs', true], ['Confidence level', true], ['The value of x̄₁ − x̄₂', false],
      ], 'The estimate sets the centre, not the width.'),
    ],
  },
  {
    id: 'stats-u7-7-8',
    title: 'Two-Means Test Setup',
    intro: 'Set up a two-sample t test.',
    rounds: [
      match('Match the question to Hₐ (group 1 = new method).', [
        ['Does the new method raise mean scores?', 'μ₁ − μ₂ > 0'], ['Does the drug lower mean blood pressure?', 'μ₁ − μ₂ < 0'], ['Do the two schools differ on average?', 'μ₁ − μ₂ ≠ 0'],
      ], 'Hₐ reflects the research question.'),
      order('Order the conditions check.', ['Two independent random samples or random assignment', '10% condition for each sample', 'Normal/Large Sample for each group', 'Proceed with a two-sample t test'], 'Each group must be checked separately.'),
      pick('Which are valid df choices for a two-sample t procedure with n₁ = 15, n₂ = 22?', [
        ['14 (conservative)', true], ['The value from technology (Welch)', true], ['36', false], ['37', false],
      ], 'Use min(n₁, n₂) − 1 or the technology df; do not add the sample sizes.'),
    ],
  },
  {
    id: 'stats-u7-7-9',
    title: 'Two-Means Test',
    intro: 'Compute and interpret a two-sample t test.',
    rounds: [
      dialTo({
        prompt: 'x̄₁ = 78, x̄₂ = 74, SE = 1.6. Turn the dial to the **test statistic** t.',
        label: 't', range: [0, 5], step: 0.05, start: 0.5, value: (v) => v, target: 4 / 1.6, tol: 0.1,
        show: (v) => `your answer: ${fmt(v, 2)}`,
        why: 't = (78 − 74 − 0)/1.6 = 2.5.',
      }),
      pick('Observational study, p = 0.001 for coffee drinkers vs non-drinkers’ income. Which are justified?', [
        ['The mean incomes differ', true], ['There may be confounding variables', true], ['Coffee causes higher income', false], ['There is no difference', false],
      ], 'Significance without random assignment shows association only.'),
      order('Order the Do and Conclude steps.', ['Compute x̄₁ − x̄₂', 'Compute SE', 'Compute t', 'Find the p-value', 'Conclude in context'], 'Statistic, then SE, then t.'),
    ],
  },
  {
    id: 'stats-u7-7-10',
    title: 'Procedure Chooser',
    intro: 'Choose the right inference procedure for a mean.',
    rounds: [
      match('Match the study to the procedure.', [
        ['Estimate mean battery life from one sample', 'One-sample t interval'], ['Same patients before and after', 'Paired t test'], ['Two randomly assigned groups', 'Two-sample t test'], ['Proportion of defective items', 'One-proportion z'],
      ], 'Data type, number of samples, pairing, interval or test.'),
      order('Order the four-step process.', ['State', 'Plan', 'Do', 'Conclude'], 'State the parameter and question, plan the method and check conditions, do the maths, conclude in context.'),
      sort('Interval or test?', ['Confidence interval', 'Significance test'], [
        ['“Estimate the mean…”', 0], ['“Is there convincing evidence that…”', 1], ['“How large is the difference…”', 0], ['“Do the data suggest that…”', 1],
      ], 'Estimate → interval; evidence for a claim → test.'),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'stats-u8-8-1',
    title: 'Expected vs Observed',
    intro: 'Compare observed counts with what a model expects.',
    rounds: [
      dialTo({
        prompt: 'A die is rolled 60 times: 8, 12, 9, 11, 10 and $k$ for the faces 1–6. Turn $k$ until $\\chi^2 = 1$.',
        label: 'k (count for 6)', range: [0, 30], step: 1, start: 20, value: (k) => [8, 12, 9, 11, 10].reduce((a, o) => a + (o - 10) ** 2 / 10, 0) + (k - 10) ** 2 / 10, target: 1, tol: 0.05,
        show: (k) => `χ² = ${fmt([8, 12, 9, 11, 10].reduce((a, o) => a + (o - 10) ** 2 / 10, 0) + (k - 10) ** 2 / 10, 2)}`,
        why: 'The other faces give (4 + 4 + 1 + 1 + 0)/10 = 1, so k = 10 adds nothing.',
      }),
      match('Match the term.', [
        ['Observed count', 'What the data actually show'], ['Expected count', 'What H₀ predicts on average'], ['χ² component', '(O − E)²/E'],
      ], 'χ² adds the components over all cells.'),
      pick('Which are true about χ²?', [
        ['It is never negative', true], ['Larger values mean observed counts are further from expected', true], ['It is computed from proportions', false], ['χ² = 0 is impossible', false],
      ], 'Always compute χ² from counts.'),
    ],
  },
  {
    id: 'stats-u8-8-2',
    title: 'GOF Setup',
    intro: 'Set up a goodness-of-fit test.',
    rounds: [
      dialTo({
        prompt: 'Claimed mix: 30% red, 20% blue, 50% green. Turn $n$ until the **smallest expected count is 5**.',
        label: 'n', range: [5, 100], step: 1, start: 10, value: (n) => 0.2 * n, target: 5, tol: 0.2,
        show: (n) => `expected: red ${fmt(0.3 * n, 1)}, blue ${fmt(0.2 * n, 1)}, green ${fmt(0.5 * n, 1)}`,
        why: 'The smallest share is 20%, so 0.2n ≥ 5 needs n ≥ 25.',
      }),
      order('Order the setup.', ['State H₀: the claimed distribution is correct', 'State Hₐ: at least one proportion differs', 'Compute expected counts', 'Check all expected counts ≥ 5'], 'Expected counts come from H₀.'),
      pick('For 4 categories, which are true?', [
        ['df = 3', true], ['H₀ lists all four proportions', true], ['df = 4', false], ['Hₐ says all proportions differ', false],
      ], 'df = categories − 1; Hₐ says at least one differs.'),
    ],
  },
  {
    id: 'stats-u8-8-3',
    title: 'Chi-Square Tail',
    intro: 'Find critical values on a χ² curve and finish a GOF test.',
    rounds: [
      tune({
        prompt: 'χ² with df = 2. Drag the cut-off until the shaded **upper tail is 0.05**: the critical value.',
        control: { label: 'Cut-off', min: 0, max: 12, step: 0.02, start: 2 },
        value: (c) => exp(-c / 2), target: 0.05, tolerance: 0.005,
        readout: (c) => `upper tail = ${fmt(exp(-c / 2), 4)}`,
        reveal: (c) => `Cut-off ${fmt(c, 2)} leaves ${fmt(exp(-c / 2), 4)}; the critical value is 5.991.`,
        plot: { x: [0, 12], y: [0, 0.55], xLabel: 'χ²', yLabel: 'density', series: (c) => [curve((x) => 0.5 * exp(-x / 2), 0, 12, 200), [[c, 0], ...curve((x) => 0.5 * exp(-x / 2), c, 12, 60), [12, 0]]], dots: (c) => [[c, 0.5 * exp(-c / 2)]] },
        why: 'For df = 2, P(χ² > c) = e^(−c/2) = 0.05 gives c = 2 ln 20 ≈ 5.99.',
      }),
      match('Match the χ² value (df = 2) to the decision at α = 0.05.', [
        ['χ² = 2.5', 'Fail to reject H₀'], ['χ² = 7.4', 'Reject H₀'], ['χ² = 0.3', 'Fail to reject H₀ (very close fit)'],
      ], 'Compare with the critical value 5.99, or use the p-value.'),
      pick('Which describe χ² distributions?', [
        ['Right-skewed', true], ['Take only non-negative values', true], ['Become more symmetric as df grows', true], ['Centred at 0', false],
      ], 'The mean of a χ² distribution equals its df.'),
    ],
  },
  {
    id: 'stats-u8-8-4',
    title: 'Expected Table',
    intro: 'Compute expected counts in a two-way table.',
    rounds: [
      dialTo({
        prompt: 'Row total 60, column total 45, grand total 150. Turn the dial to the **expected count** for that cell.',
        label: 'Expected', range: [0, 60], step: 0.5, start: 5, value: (v) => v, target: (60 * 45) / 150, tol: 0.5,
        show: (v) => `your answer: ${fmt(v, 1)}`,
        why: '(60 × 45)/150 = 18.',
      }),
      match('Match the table size to df.', [
        ['2 × 2', '1'], ['3 × 4', '6'], ['2 × 5', '4'],
      ], 'df = (rows − 1)(columns − 1).'),
      pick('Why is expected = row total × column total / grand total?', [
        ['Under H₀ the column proportions are the same in every row', true], ['It keeps the row and column totals unchanged', true], ['It assumes the variables are related', false], ['It makes χ² as large as possible', false],
      ], 'Expected counts describe “no association”.'),
    ],
  },
  {
    id: 'stats-u8-8-5',
    title: 'Homogeneity or Independence',
    intro: 'Choose between the two χ² tests for two-way tables.',
    rounds: [
      sort('Which test?', ['Homogeneity', 'Independence'], [
        ['Separate random samples from three schools; compare favourite sport', 0], ['One random sample; classify by age group and news source', 1], ['Random samples of men and women; compare smoking status', 0], ['One sample of voters; classify by party and region', 1],
      ], 'Several samples, one variable → homogeneity; one sample, two variables → independence.'),
      match('Match the hypotheses.', [
        ['Homogeneity H₀', 'The distribution is the same in every population'], ['Independence H₀', 'There is no association between the variables'], ['Hₐ (either)', 'The distributions differ / there is an association'],
      ], 'The arithmetic is identical; the wording differs.'),
      order('Order the conditions check.', ['Random samples or one random sample', '10% condition', 'All expected counts at least 5', 'Proceed with the χ² test'], 'Check expected, not observed, counts.'),
    ],
  },
  {
    id: 'stats-u8-8-6',
    title: 'Two-Way χ² Test',
    intro: 'Carry out a χ² test for a two-way table.',
    rounds: [
      dialTo({
        prompt: 'Table: [[30, 20], [20, 30]], so every expected count is 25. Turn the dial to $\\chi^2$.',
        label: 'χ²', range: [0, 10], step: 0.05, start: 1, value: (v) => v, target: 4, tol: 0.15,
        show: (v) => `your answer: ${fmt(v, 2)}`,
        why: 'Each cell gives 25/25 = 1, and there are four cells: χ² = 4.',
      }),
      order('Order the Do steps.', ['Compute expected counts', 'Compute (O − E)²/E for each cell', 'Add the components', 'Find the p-value with df = (r − 1)(c − 1)'], 'Then conclude in context.'),
      pick('p = 0.002 for gender vs favourite sport (one random sample). Which are justified?', [
        ['There is an association between gender and favourite sport', true], ['Look at the largest components to see where', true], ['Gender causes sport preference', false], ['Every person’s preference depends on gender', false],
      ], 'Association, not causation; components show where the difference lies.'),
    ],
  },
  {
    id: 'stats-u8-8-7',
    title: 'Categorical Chooser',
    intro: 'Pick the right procedure for categorical data.',
    rounds: [
      match('Match the study to the procedure.', [
        ['Is a die fair?', 'χ² goodness of fit'], ['Compare proportions of smokers in two random samples', 'Two-proportion z test'], ['Is genre preference independent of age group?', 'χ² test for independence'], ['Estimate the proportion who recycle', 'One-proportion z interval'],
      ], 'Count the variables, samples and categories.'),
      sort('Which procedure?', ['z procedure', 'χ² procedure'], [
        ['One proportion', 0], ['Two proportions', 0], ['Three or more categories of one variable', 1], ['Two categorical variables with several categories', 1],
      ], 'Proportions with two categories → z; more categories → χ².'),
      pick('For a 2 × 2 table, which are true?', [
        ['χ² equals z² from the two-proportion test', true], ['Both tests give the same two-sided p-value', true], ['They can reach opposite conclusions', false], ['Only χ² can be used', false],
      ], 'They are the same test in two forms.'),
    ],
  },

  /* ---------------- Unit 9 ---------------- */
  {
    id: 'stats-u9-9-1',
    title: 'Slope Sampler',
    intro: 'Fit a line and see that its slope is a statistic.',
    rounds: [
      fitLine({
        prompt: 'Hours studied vs score. Tilt the line until the **sum of squared residuals is smallest**.',
        xs: [2, 3, 5, 6, 8], ys: [65, 70, 78, 80, 92], range: [0, 10], step: 0.05, start: 1, tol: 0.2, x: [0, 10], y: [50, 100], xLabel: 'hours', yLabel: 'score',
        why: 'The least-squares slope is about 4.3 points per hour. Another sample of students would give a slightly different slope.',
      }),
      match('Match the symbol.', [
        ['β', 'True slope in the population'], ['b', 'Slope from the sample'], ['s', 'Typical size of a residual'],
      ], 'b estimates β, just as x̄ estimates μ.'),
      pick('Which are true of the sampling distribution of b?', [
        ['It is centred at β', true], ['Its spread shrinks with larger n', true], ['It is always exactly β', false], ['It does not depend on the residual SD', false],
      ], 'SE_b = s/(s_x√(n − 1)).'),
    ],
  },
  {
    id: 'stats-u9-9-2',
    title: 'Slope Interval',
    intro: 'Build a confidence interval for a regression slope.',
    rounds: [
      dialTo({
        prompt: 'b = 2.4, SE_b = 0.6, t* = 2.101 (df 18). Turn the dial to the **lower end** of the 95% CI for β.',
        label: 'Lower end', range: [-1, 3], step: 0.01, start: 2, value: (v) => v, target: 2.4 - 2.101 * 0.6, tol: 0.05,
        show: (v) => `your answer: ${fmt(v, 2)}`,
        why: '2.4 − 2.101 × 0.6 ≈ 1.14.',
      }),
      order('Order the steps.', ['State β and the confidence level', 'Check LINER conditions', 'Compute b ± t*·SE_b with df = n − 2', 'Interpret in context'], 'Read b and SE_b from computer output.'),
      pick('A 95% CI for β (points per hour) is (1.1, 3.7). Which are justified?', [
        ['Each extra hour is associated with 1.1 to 3.7 more points on average', true], ['There is a positive linear relationship', true], ['Every student gains 2.4 points per hour', false], ['Studying causes the gain', false],
      ], 'Interpret as an average change; causation needs an experiment.'),
    ],
  },
  {
    id: 'stats-u9-9-3',
    title: 'Slope Claim',
    intro: 'Judge claims about the slope from an interval.',
    rounds: [
      sort('Convincing evidence of a linear relationship?', ['Yes: 0 outside', 'No: 0 inside'], [
        ['(1.1, 3.7)', 0], ['(−0.3, 1.9)', 1], ['(−2.5, −0.4)', 0], ['(−1.0, 0.2)', 1],
      ], 'β = 0 means no linear relationship.'),
      match('Match the interval to its b.', [
        ['(1.1, 3.7)', '2.4'], ['(−0.3, 1.9)', '0.8'], ['(−2.5, −0.4)', '−1.45'],
      ], 'Midpoint of the interval.'),
      pick('A claim says β = 3. CI is (1.1, 3.7). Which are true?', [
        ['3 is a plausible slope', true], ['The data do not refute the claim', true], ['The claim is proven', false], ['3 is not plausible', false],
      ], 'Plausible is not proven.'),
    ],
  },
  {
    id: 'stats-u9-9-4',
    title: 'LINER Check',
    intro: 'Check the conditions for slope inference.',
    rounds: [
      match('Match each LINER condition to its check.', [
        ['Linear', 'Scatterplot and residual plot show no curve'], ['Independent', '10% condition or random assignment'], ['Normal', 'Residuals roughly normal (dotplot or histogram)'], ['Equal SD', 'Residual spread about the same for all x'], ['Random', 'Random sample or randomised experiment'],
      ], 'Most checks use the residuals.'),
      sort('Which condition is violated?', ['Linear', 'Equal SD'], [
        ['Residual plot shows a U shape', 0], ['Residual plot fans out to the right', 1], ['Scatterplot clearly curved', 0], ['Residuals tiny for small x, huge for large x', 1],
      ], 'Curves break linearity; fans break equal spread.'),
      dialTo({
        prompt: 'Residual SD s = 4, s_x = 2. Turn $n$ until **SE_b = s/(s_x√(n − 1)) = 0.4**.',
        label: 'n', range: [3, 60], step: 1, start: 5, value: (n) => 4 / (2 * sqrt(n - 1)), target: 0.4, tol: 0.02,
        show: (n) => `SE_b = ${fmt(4 / (2 * sqrt(n - 1)), 3)}`,
        why: '2/√(n − 1) = 0.4 gives n − 1 = 25, n = 26.',
      }),
    ],
  },
  {
    id: 'stats-u9-9-5',
    title: 'Slope Test',
    intro: 'Test H₀: β = 0 from computer output.',
    rounds: [
      dialTo({
        prompt: 'Output: b = 1.5, SE_b = 0.5. Turn the dial to the **test statistic** for H₀: β = 0.',
        label: 't', range: [0, 6], step: 0.05, start: 0.5, value: (v) => v, target: 3, tol: 0.1,
        show: (v) => `your answer: ${fmt(v, 2)}`,
        why: 't = (1.5 − 0)/0.5 = 3.',
      }),
      match('Match the output entry.', [
        ['Coef of x', 'b (the sample slope)'], ['SE Coef of x', 'SE_b'], ['S', 'Residual standard deviation'], ['R-sq', 'r²'],
      ], 'Read regression output carefully: the slope row is the x variable.'),
      pick('p = 0.0003 for the slope of price on age (random sample). Which are justified?', [
        ['Reject H₀: β = 0', true], ['Convincing evidence of a linear relationship between age and price', true], ['Age causes price to drop', false], ['β equals b exactly', false],
      ], 'Observational data: association only.'),
    ],
  },
  {
    id: 'stats-u9-9-6',
    title: 'Grand Chooser',
    intro: 'Pick the right inference procedure from the whole course.',
    rounds: [
      match('Match the question to the procedure.', [
        ['Is tree diameter linearly related to height?', 't test for slope'], ['Do three schools differ in lunch preference?', 'χ² homogeneity'], ['Mean change in blood pressure, same patients', 'Paired t'], ['Proportion of voters for a law', 'One-proportion z'],
      ], 'Ask: what kind of data, how many samples, and what parameter?'),
      sort('Parameter?', ['Proportion p', 'Mean μ', 'Slope β'], [
        ['Percent of students who vote', 0], ['Average sleep time', 1], ['Change in score per extra hour', 2], ['Fraction of defective chips', 0], ['Mean reaction time', 1], ['Rate of price drop per year of age', 2],
      ], 'Categorical → p; quantitative → μ; relationship between two quantitative variables → β.'),
      order('Order the inference steps for any procedure.', ['State the parameter and hypotheses or confidence level', 'Plan: name the procedure and check conditions', 'Do: compute the statistic and p-value or interval', 'Conclude in context'], 'The same four steps work everywhere.'),
    ],
  },
];

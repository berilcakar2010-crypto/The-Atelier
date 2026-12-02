import type { Enrichment } from './kit';

const r = String.raw;

/** AP Statistics: Unit 6 (inference for proportions) and Unit 7 (inference for means). */
export const statsEnrichC: Record<string, Enrichment> = {
  'stats-u6-6-1': {
    terms: [['Point estimate', 'A single statistic used to estimate a parameter (e.g. p̂ for p).'], ['Standard error', r`An estimate of a statistic’s SD from sample data, e.g. $\sqrt{\hat p(1-\hat p)/n}$.`], ['Critical value', 'z* such that the middle C% of the standard Normal lies between −z* and z*.']],
    ex: ['From standard error to an interval', 'A sample of 400 gives p̂ = 0.30. Find the standard error and a rough 95% interval.', r`$SE=\sqrt{0.3\cdot0.7/400}\approx0.0229$. Roughly $0.30\pm2(0.0229)$, i.e. 0.254 to 0.346. Most of the time p̂ lands within about 2 SE of p, so p is probably within 2 SE of p̂.`],
    pf: ['The standard error and the standard deviation of the population are the same thing.', 'The population SD describes individuals. The standard error describes how much a statistic (like p̂ or x̄) varies from sample to sample, and shrinks as n grows.'],
    x: ['Why "be Normal"?', 'Inference for proportions relies on the sampling distribution of p̂ being approximately Normal, which is why we check the Large Counts condition. When counts are small, exact binomial methods are used instead.'],
    steps: [
      ['p̂ = 0.5, n = 100. Standard error?', r`$\sqrt{0.25/100}$.`, 0.05, '0.05.'],
      ['z* for 90% confidence? (3 d.p.)', 'Middle 90% leaves 5% in each tail.', 1.645, 'z* ≈ 1.645.'],
    ],
    qs: [
      { stem: 'z* for 99% confidence? (3 d.p.)', skill: 'application', num: 2.576, tol: 0.002, sol: '0.5% in each tail.', concept: 'Critical values' },
      { stem: 'A sample of 2500 gives p̂ = 0.42. Why is its standard error so much smaller than for a sample of 25 with the same p̂?', skill: 'transfer', opts: [['SE shrinks with √n: 10 times smaller for 100 times the data', 'Correct.'], ['Bigger samples are less biased', 'Bias is not the point.'], ['p̂ changes', 'It is the same.'], ['It is not smaller', 'It is.']], sol: r`$SE\propto\frac1{\sqrt n}$.`, concept: 'Standard error and n' },
    ],
  },
  'stats-u6-ci': {
    terms: [['Confidence interval', 'Point estimate ± margin of error: a range of plausible values for the parameter.'], ['Margin of error', r`$z^*\sqrt{\hat p(1-\hat p)/n}$ for a proportion.`], ['Confidence level', 'The long-run percentage of intervals from this method that capture the parameter.'], ['Conditions', 'Random sample, 10% condition, Large Counts (np̂ and n(1 − p̂) ≥ 10).']],
    qs: [
      { stem: 'A random sample of 600 adults finds 222 own a dog. Find the upper limit of a 95% confidence interval for the proportion. (3 d.p.)', skill: 'application', num: 0.409, tol: 0.002, sol: r`p̂ = 0.37, SE = $\sqrt{0.37\cdot0.63/600}\approx0.0197$; $0.37+1.96(0.0197)\approx0.409$.`, concept: 'Constructing a CI for p' },
      { stem: 'A pollster wants a margin of error of at most 3 percentage points at 95% confidence, with no prior estimate. What is the smallest sample size?', skill: 'transfer', num: 1068, tol: 1, sol: r`Use p̂ = 0.5: $n\ge(1.96/0.03)^2\cdot0.25\approx1067.1$, so 1068.`, concept: 'Sample size for a margin of error' },
    ],
  },
  'stats-u6-6-3': {
    terms: [['Plausible value', 'A value inside the confidence interval.'], ['Interval-based claim', 'A claimed value outside the interval is not plausible at that confidence level.'], ['Width', 'Wider intervals come from higher confidence or smaller samples.']],
    ex: ['Using an interval to evaluate a claim', 'A company claims 80% customer satisfaction. A 95% CI from a random sample is (0.71, 0.78). Evaluate the claim.', 'Since 0.80 is above the interval, 80% is not a plausible value for the true satisfaction rate. The data give convincing evidence the true rate is less than 80%.'],
    pf: ['A 95% CI of (0.71, 0.78) means there is a 95% chance p is in this interval.', 'p is fixed; this interval either contains it or not. "95%" describes the method: 95% of intervals made this way capture p.'],
    x: ['Intervals and tests agree', 'A two-sided test at significance level α rejects H₀: p = p₀ exactly when p₀ lies outside the (1 − α) confidence interval (approximately, for proportions). The interval also tells you how big the effect might be.'],
    steps: [
      ['A 95% CI is (0.42, 0.50). Is 0.45 a plausible value?', 'Inside the interval?', ['Yes', 'No'], 'It lies in the interval.'],
      ['CI (0.42, 0.50): what is the point estimate?', 'Midpoint.', 0.46, '(0.42 + 0.50)/2.'],
    ],
    qs: [
      { stem: 'A 95% CI is (0.32, 0.40). What is the margin of error?', skill: 'application', num: 0.04, tol: 0.0001, sol: 'Half the width.', concept: 'Margin of error' },
      { stem: 'A 95% CI for the proportion of voters supporting a policy is (0.47, 0.55). A politician says "a majority support it". Is this justified?', skill: 'transfer', opts: [['No: values below 0.5 are still plausible', 'Correct.'], ['Yes: the point estimate is 0.51', 'The interval includes values below 0.5.'], ['Yes: 0.55 is a majority', 'Only some plausible values are.'], ['No: the interval proves a minority', 'It includes majorities too.']], sol: 'The interval contains 0.5.', concept: 'Justifying a claim with a CI' },
    ],
  },
  'stats-u6-6-4': {
    terms: [['Null hypothesis H₀', 'The claim of no effect or no difference, e.g. p = p₀.'], ['Alternative hypothesis Hₐ', 'What we look for evidence of: p > p₀, p < p₀ or p ≠ p₀.'], ['Test conditions', 'Random, 10%, and Large Counts using p₀: np₀ ≥ 10 and n(1 − p₀) ≥ 10.']],
    ex: ['Writing hypotheses', 'A coin is suspected of landing heads more than half the time. State hypotheses.', 'H₀: p = 0.5, Hₐ: p > 0.5, where p is the true proportion of tosses that land heads. Hypotheses are about the parameter, never about p̂.'],
    pf: ['Hypotheses can be written with p̂, e.g. H₀: p̂ = 0.5.', 'We already know p̂ from the data. Hypotheses are about the unknown parameter p.'],
    x: ['Choosing one- or two-sided', 'Decide the direction before seeing the data, based on the research question. Choosing a one-sided test after seeing the data halves the p-value and inflates false positives.'],
    steps: [
      ['To test whether more than 30% of students walk to school: Hₐ is…', 'Direction of the claim.', ['p > 0.30', 'p < 0.30', 'p ≠ 0.30'], 'Looking for evidence of more.'],
      ['n = 50, p₀ = 0.1. np₀ = ?', 'Multiply.', 5, 'Fails the Large Counts condition.'],
    ],
    qs: [
      { stem: 'For H₀: p = 0.4 with n = 150, what is the standard deviation of p̂ used in the test? (4 d.p.)', skill: 'application', num: 0.04, tol: 0.0005, sol: '√(0.4·0.6/150) = 0.04 (using p₀).', concept: 'Null standard deviation' },
      { stem: 'A manufacturer wants to know if a machine’s defect rate has changed from 2%. Which hypotheses are appropriate?', skill: 'transfer', opts: [['H₀: p = 0.02, Hₐ: p ≠ 0.02', 'Correct: "changed" is two-sided.'], ['H₀: p = 0.02, Hₐ: p > 0.02', 'That tests increase only.'], ['H₀: p̂ = 0.02', 'Use the parameter.'], ['H₀: p ≠ 0.02', 'The null is the equality.']], sol: '"Changed" means either direction.', concept: 'Stating hypotheses' },
    ],
  },
  'stats-u6-6-5': {
    terms: [['p-value', 'The probability, assuming H₀ is true, of getting a statistic at least as extreme as the one observed.'], ['Small p-value', 'Data that would be unusual if H₀ were true: evidence against H₀.'], ['Significance level α', 'A threshold (often 0.05) for "small enough".']],
    ex: ['Interpreting a p-value', 'Testing H₀: p = 0.5 vs Hₐ: p > 0.5, a sample gives p̂ = 0.56 and p-value 0.04. Interpret.', 'Assuming the true proportion is 0.5, there is about a 4% chance of getting a sample proportion of 0.56 or higher by random chance alone. This is fairly unlikely, so it is some evidence that p > 0.5.'],
    pf: ['The p-value is the probability that H₀ is true.', 'It is computed assuming H₀ is true; it is the probability of data like ours under H₀, not the probability of H₀ given the data.'],
    x: ['p-hacking', 'Running many tests and reporting only the significant ones guarantees some false positives: with 20 tests of true nulls at α = 0.05, about one will be "significant". Pre-registering analyses guards against this.'],
    steps: [
      ['z = 2.0 for a one-sided (>) test. p-value? (4 d.p.)', 'Area above 2.', 0.0228, 'Standard Normal tail.'],
      ['The same z for a two-sided test. p-value?', 'Double it.', 0.0455, 'Both tails.'],
    ],
    qs: [
      { stem: 'z = −1.5 in a test with Hₐ: p < p₀. p-value? (4 d.p.)', skill: 'application', num: 0.0668, tol: 0.0005, sol: 'Area below −1.5.', concept: 'p-value from z' },
      { stem: 'A study reports p = 0.30. A student says "there is a 30% chance the null hypothesis is true". Which is the correct interpretation?', skill: 'transfer', opts: [['If H₀ were true, results at least this extreme would occur about 30% of the time', 'Correct.'], ['There is a 70% chance Hₐ is true', 'No.'], ['H₀ is true', 'Not proven.'], ['The effect is 30%', 'No.']], sol: 'p-values describe the data under H₀.', concept: 'Interpreting p-values' },
    ],
  },
  'stats-u6-6-6': {
    terms: [['Test statistic', r`$z=\frac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}$.`], ['Reject H₀', 'When p-value ≤ α: convincing evidence for Hₐ.'], ['Fail to reject H₀', 'When p-value > α: not convincing evidence for Hₐ (not proof of H₀).']],
    ex: ['A full one-sample z test', 'A school claims 60% of students eat breakfast. In a random sample of 200, 105 do. Test at α = 0.05 whether the true proportion is less than 0.6.', r`H₀: p = 0.6, Hₐ: p < 0.6. p̂ = 0.525. $z=\frac{0.525-0.6}{\sqrt{0.24/200}}=\frac{-0.075}{0.0346}\approx-2.17$. p ≈ 0.015 < 0.05, so reject H₀: convincing evidence fewer than 60% eat breakfast.`],
    pf: ['Failing to reject H₀ proves H₀ is true.', 'It only means the evidence was not strong enough. With a small sample, a real effect can easily go undetected.'],
    x: ['Reporting well', 'A complete conclusion links the p-value to α, states the decision, and answers the question in context with "convincing evidence" language. Adding a confidence interval shows the size of the effect.'],
    steps: [
      ['p̂ = 0.58, p₀ = 0.5, n = 100. z?', r`$0.08/0.05$.`, 1.6, 'SE under H₀ = 0.05.'],
      ['p-value 0.08, α = 0.05. Decision?', 'Compare.', ['Fail to reject H₀', 'Reject H₀'], '0.08 > 0.05.'],
    ],
    qs: [
      { stem: 'p₀ = 0.25, n = 300, p̂ = 0.30. Find z. (2 d.p.)', skill: 'application', num: 2, tol: 0.01, sol: r`SE $=\sqrt{0.1875/300}=0.025$; $z=0.05/0.025=2$.`, concept: 'Test statistic' },
      { stem: 'Which conclusion is correctly worded for p-value 0.003, α = 0.01, testing whether a coin is biased toward heads?', skill: 'transfer', opts: [['Reject H₀: there is convincing evidence that the true proportion of heads is greater than 0.5', 'Correct.'], ['Accept Hₐ: the coin is definitely biased', 'Not certainty.'], ['The coin has a 0.3% chance of being fair', 'Misinterprets p.'], ['Fail to reject H₀', '0.003 < 0.01.']], sol: 'Decision, evidence language, context, parameter.', concept: 'Language of conclusions' },
    ],
  },
  'stats-u6-6-7': {
    terms: [['Type I error', 'Rejecting H₀ when it is true; probability α.'], ['Type II error', 'Failing to reject H₀ when Hₐ is true; probability β.'], ['Power', '1 − β: the probability of correctly rejecting a false H₀.']],
    ex: ['Errors in context', 'A factory tests H₀: the machine works properly vs Hₐ: it is faulty. Describe each error and its consequence.', 'Type I: concluding the machine is faulty when it works, so production stops unnecessarily (cost). Type II: concluding it works when it is faulty, so defective products are shipped (possibly worse). Which is more serious guides the choice of α.'],
    pf: ['Lowering α makes a test better in every way.', 'Lowering α reduces Type I errors but increases Type II errors (lower power) for a fixed sample size.'],
    x: ['Ways to increase power', 'Increase sample size, increase α, reduce variability (better measurement, blocking), or study a larger true effect. Researchers compute power before collecting data to choose a sample size.'],
    steps: [
      ['α = 0.05. Probability of a Type I error when H₀ is true?', 'That is α.', 0.05, 'By design.'],
      ['Power = 0.8. Probability of a Type II error?', '1 − power.', 0.2, 'β = 0.2.'],
    ],
    qs: [
      { stem: 'Which change increases the power of a test (all else equal)?', skill: 'application', opts: [['Increasing the sample size', 'Correct.'], ['Decreasing α from 0.05 to 0.01', 'Lowers power.'], ['Increasing the variability of the data', 'Lowers power.'], ['Testing a smaller effect', 'Lowers power.']], sol: 'Larger n reduces SE.', concept: 'Power' },
      { stem: 'A medical screening test has H₀: patient is healthy. Why might doctors choose a high α, such as 0.10?', skill: 'transfer', opts: [['Missing a disease (Type II) is worse than a false alarm (Type I), so they accept more false alarms', 'Correct.'], ['To reduce false alarms', 'That needs a lower α.'], ['High α always gives correct results', 'No.'], ['α does not matter', 'It sets the trade-off.']], sol: 'Weigh the consequences of each error.', concept: 'Errors in context' },
    ],
  },
  'stats-u6-6-8': {
    terms: [['Two-proportion interval', r`$(\hat p_1-\hat p_2)\pm z^*\sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1}+\frac{\hat p_2(1-\hat p_2)}{n_2}}$.`], ['Independent samples', 'Random samples (or random assignment) from two groups.'], ['Conditions', 'Large counts of successes and failures in both samples.']],
    ex: ['Constructing the interval', 'In a random sample, 120 of 300 teens and 90 of 300 adults use a certain app. Find a 95% CI for p_teen − p_adult.', r`p̂’s: 0.40 and 0.30; difference 0.10. SE $=\sqrt{0.24/300+0.21/300}\approx0.0387$. $0.10\pm1.96(0.0387)=0.10\pm0.076$, so (0.024, 0.176).`],
    pf: ['The SE of a difference is the difference of the two SEs.', 'Variances add: combine the two squared standard errors under one square root.'],
    x: ['Interpreting in context', 'Interpret as: "We are 95% confident that the true proportion of teens who use the app is between 2.4 and 17.6 percentage points higher than for adults." State the order of subtraction clearly.'],
    steps: [
      ['p̂₁ = 0.55, p̂₂ = 0.40. Point estimate of p₁ − p₂?', 'Subtract.', 0.15, '0.15.'],
      ['SEs 0.03 and 0.04. SE of the difference?', 'Pythagorean combination.', 0.05, r`$\sqrt{0.0009+0.0016}$.`],
    ],
    qs: [
      { stem: 'p̂₁ = 0.6 (n = 100), p̂₂ = 0.5 (n = 100). SE of p̂₁ − p̂₂? (4 d.p.)', skill: 'application', num: 0.0700, tol: 0.0005, sol: '√(0.0024 + 0.0025) = 0.07.', concept: 'SE for a difference' },
      { stem: 'A 95% CI for p_men − p_women is (−0.08, −0.02). What does it suggest?', skill: 'transfer', opts: [['Women have a higher proportion by about 2 to 8 percentage points', 'Correct.'], ['Men have a higher proportion', 'The difference is negative.'], ['No difference', 'Zero is outside the interval.'], ['The interval is invalid', 'Negative values are fine.']], sol: 'Interpret the sign carefully.', concept: 'Interpreting a two-sample CI' },
    ],
  },
  'stats-u6-6-9': {
    terms: [['Zero in the interval', 'If 0 is inside a CI for p₁ − p₂, "no difference" is plausible.'], ['All positive / all negative', 'Convincing evidence that one proportion is larger.'], ['Practical importance', 'Whether the plausible differences are large enough to matter.']],
    ex: ['Evaluating a claim', 'A 95% CI for p_new − p_old success rates of a treatment is (−0.03, 0.09). Is there convincing evidence the new treatment is better?', 'No. The interval contains 0 (and some negative values), so "no difference" or even "slightly worse" are plausible. It also includes differences up to 9 points, so a larger study might detect an improvement.'],
    pf: ['If the CI contains 0, the two proportions are equal.', 'Zero being plausible does not mean it is true. The data simply are not precise enough to rule it out.'],
    x: ['Equivalence testing', 'To show two treatments are "the same", researchers check whether the whole CI lies within a pre-set small range (e.g. ±2 points). This is different from failing to find a difference.'],
    steps: [
      ['CI for p₁ − p₂: (0.01, 0.07). Is there evidence p₁ > p₂?', 'Are all values positive?', ['Yes', 'No'], 'Every plausible difference is positive.'],
      ['CI (0.01, 0.07): point estimate?', 'Midpoint.', 0.04, '0.04.'],
    ],
    qs: [
      { stem: 'A 99% CI for p₁ − p₂ is (−0.012, 0.084). What is the margin of error?', skill: 'application', num: 0.048, tol: 0.0005, sol: 'Half the width: 0.096/2.', concept: 'Margin of error' },
      { stem: 'A 95% CI for the difference in click rates (new − old design) is (0.001, 0.004). What is the best business conclusion?', skill: 'transfer', opts: [['The new design is very likely better, but only by 0.1 to 0.4 percentage points; weigh against cost', 'Correct.'], ['The new design is much better', 'The effect is tiny.'], ['There is no difference', '0 is outside.'], ['The old design is better', 'All values are positive.']], sol: 'Statistical and practical significance differ.', concept: 'Using a CI for a difference' },
    ],
  },
  'stats-u6-6-10': {
    terms: [['Hypotheses for two proportions', 'H₀: p₁ − p₂ = 0; Hₐ: p₁ − p₂ >, < or ≠ 0.'], ['Pooled proportion', r`$\hat p_c=\frac{X_1+X_2}{n_1+n_2}$: the combined success rate, used because H₀ says the proportions are equal.`], ['Conditions', 'Random, 10%, and large counts using the pooled proportion.']],
    ex: ['Pooling', 'Group 1: 45 successes in 150. Group 2: 30 in 120. Find the pooled proportion.', r`$\hat p_c=\frac{45+30}{150+120}=\frac{75}{270}\approx0.278$.`],
    pf: ['The pooled proportion is the average of p̂₁ and p̂₂.', 'It is the total successes over total trials. It equals the simple average only when the sample sizes are equal.'],
    x: ['Why pool?', 'Under H₀ both groups share one true proportion. Pooling uses all the data to estimate it, giving a better estimate of the SE under H₀. Confidence intervals do not pool, because there we do not assume equality.'],
    steps: [
      ['20 of 100 and 30 of 100. Pooled proportion?', '50/200.', 0.25, 'Equal sizes: also the average.'],
      ['Is pooling used for the confidence interval?', 'Do intervals assume H₀?', ['No', 'Yes'], 'Only tests assume equal proportions.'],
    ],
    qs: [
      { stem: '18 of 60 vs 42 of 140. Pooled proportion?', skill: 'application', num: 0.3, tol: 0.001, sol: '60/200.', concept: 'Pooled proportion' },
      { stem: 'A study compares a new and old drug in a randomised experiment. Which hypotheses test whether the new drug has a higher success rate?', skill: 'transfer', opts: [['H₀: p_new − p_old = 0; Hₐ: p_new − p_old > 0', 'Correct.'], ['H₀: p̂_new = p̂_old', 'Use parameters.'], ['Hₐ: p_new − p_old ≠ 0', 'The question is directional.'], ['H₀: p_new > p_old', 'H₀ is equality.']], sol: 'Directional alternative about parameters.', concept: 'Setting up a two-proportion test' },
    ],
  },
  'stats-u6-6-11': {
    terms: [['Two-proportion z statistic', r`$z=\frac{\hat p_1-\hat p_2}{\sqrt{\hat p_c(1-\hat p_c)\left(\frac1{n_1}+\frac1{n_2}\right)}}$.`], ['Scope', 'Random assignment → causal conclusion; random sampling → generalise to populations.']],
    ex: ['Carrying out the test', 'In an experiment, 60 of 200 on a new drug and 40 of 200 on placebo improved. Test whether the drug increases improvement at α = 0.05.', r`p̂’s 0.30 and 0.20, pooled 0.25. SE $=\sqrt{0.25\cdot0.75\cdot(1/200+1/200)}\approx0.0433$. z = 0.10/0.0433 ≈ 2.31, p ≈ 0.010 < 0.05. Reject H₀: convincing evidence the drug increases improvement (causal, since treatments were randomly assigned).`],
    pf: ['A significant two-proportion test always allows causal conclusions.', 'Only if the groups were formed by random assignment in an experiment. Comparing existing groups (e.g. men vs women) shows association only.'],
    x: ['Equivalent chi-square test', 'A two-sided two-proportion z test is equivalent to a chi-square test on the 2×2 table: χ² = z². Both give the same p-value.'],
    steps: [
      ['Difference 0.06, SE 0.03. z?', 'Divide.', 2, 'Two SEs.'],
      ['z = 2, two-sided. p-value? (4 d.p.)', 'Double the tail.', 0.0455, 'About 0.046.'],
    ],
    qs: [
      { stem: 'Using the drug example (z ≈ 2.31), what is the one-sided p-value? (3 d.p.)', skill: 'application', num: 0.010, tol: 0.002, sol: 'Upper tail beyond 2.31.', concept: 'One-sided p-value' },
      { stem: 'A survey randomly samples smokers and non-smokers and finds a significantly higher rate of insomnia among smokers. What can be concluded?', skill: 'transfer', opts: [['Smokers in the population have a higher insomnia rate, but smoking is not shown to cause it', 'Correct.'], ['Smoking causes insomnia', 'Observational data.'], ['Nothing, because it is a survey', 'Association is supported.'], ['Only the sampled people have higher rates', 'Random sampling allows generalisation.']], sol: 'Random sampling, no random assignment.', concept: 'Scope of conclusions' },
    ],
  },
  'stats-u7-7-1': {
    terms: [['t distribution', 'A symmetric, bell-shaped distribution with heavier tails than the Normal, used when σ is estimated by s.'], ['Degrees of freedom', 'n − 1 for one sample; as df grow, t approaches Normal.'], ['Standard error of x̄', r`$s/\sqrt n$.`]],
    ex: ['Why t?', 'Why do we use t* = 2.262 (df = 9) instead of z* = 1.96 for a 95% interval for a mean from 10 observations?', 'With only 10 values, s may be quite different from σ. The t distribution accounts for that extra uncertainty with heavier tails, so the critical value is larger and the interval is wider.'],
    pf: ['The t distribution is used because the data are not Normal.', 't is used because σ is unknown and estimated by s. The data still need to come from a roughly Normal population or a large sample.'],
    x: ['"Student"', 'The t distribution was published in 1908 by William Gosset under the pen name "Student", because his employer, the Guinness brewery, did not allow staff to publish. He needed methods for small samples of barley and hops.'],
    steps: [
      ['n = 16, s = 8. SE of x̄?', r`$8/\sqrt{16}$.`, 2, '2.'],
      ['As df increase, t* for 95%…', 'Approaches the Normal value.', ['decreases toward 1.96', 'increases', 'stays fixed'], 'Less uncertainty about σ.'],
    ],
    qs: [
      { stem: 'A one-sample t procedure uses n = 25. Degrees of freedom?', skill: 'application', num: 24, tol: 0, sol: 'n − 1.', concept: 'Degrees of freedom' },
      { stem: 'Two researchers estimate a mean from samples of 5 and 500. Whose critical value t* is closer to z*?', skill: 'transfer', opts: [['The one with 500', 'Correct.'], ['The one with 5', 'Few df means heavy tails.'], ['They are equal', 'No.'], ['Neither uses t', 'Both do when σ is unknown.']], sol: 't → Normal as df grow.', concept: 'Why t' },
    ],
  },
  'stats-u7-7-2': {
    terms: [['One-sample t interval', r`$\bar x\pm t^*\frac{s}{\sqrt n}$, df = n − 1.`], ['Normal/large sample condition', 'Population approximately Normal, or n ≥ 30, or a sample graph with no strong skew or outliers.'], ['Interpretation', '"We are C% confident the interval captures the true mean …" in context.']],
    ex: ['Building a t interval', 'A random sample of 12 batteries has x̄ = 41.2 h, s = 3.0 h. Construct a 95% CI for the mean life (t* = 2.201).', r`SE $=3/\sqrt{12}\approx0.866$. ME $=2.201\times0.866\approx1.91$. CI: (39.3, 43.1) h. Check: random sample, 12 < 10% of all batteries, a dotplot shows no strong skew.`],
    pf: ['A 95% CI contains 95% of the data values.', 'It estimates the population mean, not where individual values lie. Individual battery lives vary much more widely.'],
    x: ['Robustness', 't procedures are fairly robust to mild non-Normality, especially as n grows, but sensitive to outliers in small samples. Always graph the data first.'],
    steps: [
      ['x̄ = 50, s = 10, n = 25, t* = 2.064. Margin of error? (3 d.p.)', r`$2.064\cdot10/5$.`, 4.128, 'ME ≈ 4.13.'],
      ['Upper limit of that interval? (3 d.p.)', '50 + ME.', 54.128, '(45.87, 54.13).'],
    ],
    qs: [
      { stem: 'n = 9, s = 6, t* = 2.306 (95%). Margin of error? (3 d.p.)', skill: 'application', num: 4.612, tol: 0.005, sol: '2.306 × 6/3.', concept: 'Margin of error for a mean' },
      { stem: 'A sample of 8 house prices includes one mansion. Why is a t interval for the mean problematic?', skill: 'transfer', opts: [['A small sample with a strong outlier violates the Normal condition', 'Correct.'], ['Prices cannot be averaged', 'They can.'], ['t intervals need n ≥ 100', 'No.'], ['It is not problematic', 'The outlier distorts x̄ and s.']], sol: 'Check for outliers in small samples.', concept: 'Conditions for t procedures' },
    ],
  },
  'stats-u7-7-3': {
    terms: [['Claim about μ', 'Check whether a claimed value lies inside the CI.'], ['Width and n', r`Width ∝ $1/\sqrt n$; quadrupling n halves the width.`], ['Width and confidence', 'Higher confidence → wider interval.']],
    ex: ['Checking a manufacturer’s claim', 'A cereal brand claims boxes average 500 g. A 95% CI from a random sample is (492.1, 498.7) g. Evaluate the claim.', '500 is above the interval, so it is not a plausible mean. There is convincing evidence boxes average less than 500 g, by roughly 1.3 to 7.9 g.'],
    pf: ['If a 95% CI contains the claimed value, the claim is proven true.', 'It is consistent with the data, but so are many other values. The interval shows the claim cannot be ruled out, not that it is correct.'],
    x: ['Choosing n in advance', r`To get margin of error E for a mean with known (or estimated) σ: $n\ge\left(\frac{z^*\sigma}{E}\right)^2$. Planning n before collecting data saves wasted effort.`],
    steps: [
      ['CI (12.4, 15.0). Is μ = 15.5 plausible?', 'Inside?', ['No', 'Yes'], 'Outside the interval.'],
      ['To halve the margin of error, n must be multiplied by…', r`ME ∝ $1/\sqrt n$.`, 4, 'Four times as large.'],
    ],
    qs: [
      { stem: 'A 95% CI for mean sleep is (6.8, 7.4) hours. Point estimate?', skill: 'application', num: 7.1, tol: 0.001, sol: 'Midpoint.', concept: 'Point estimate' },
      { stem: 'A 90% CI for mean commute is (24, 30) minutes. A 99% CI from the same data would be…', skill: 'transfer', opts: [['wider, with the same centre', 'Correct.'], ['narrower', 'More confidence needs more width.'], ['shifted higher', 'Centre stays x̄.'], ['identical', 'No.']], sol: 'Larger t* → larger ME.', concept: 'Confidence level and width' },
    ],
  },
  'stats-u7-7-4': {
    terms: [['Hypotheses for μ', 'H₀: μ = μ₀; Hₐ: μ >, < or ≠ μ₀.'], ['t statistic', r`$t=\frac{\bar x-\mu_0}{s/\sqrt n}$.`], ['Conditions', 'Random, 10%, Normal/large sample.']],
    ex: ['Setting up a test', 'A nutrition label says 250 mg sodium per serving. A consumer group suspects more. State hypotheses and conditions for a sample of 20 servings.', 'H₀: μ = 250, Hₐ: μ > 250, where μ is the true mean sodium per serving. Conditions: random sample of servings; 20 < 10% of all servings; with n = 20, check a dotplot for strong skew or outliers.'],
    pf: ['If n < 30, a t test can never be used.', 'Small samples are fine if the population is roughly Normal; check a graph of the sample for strong skew or outliers.'],
    x: ['Paired data as one sample', 'Before-and-after measurements on the same individuals become one sample of differences. Test H₀: μ_d = 0 with a one-sample t test on the differences.'],
    steps: [
      ['x̄ = 52, μ₀ = 50, s = 8, n = 16. t?', r`$2/(8/4)$.`, 1, 't = 1.'],
      ['Degrees of freedom for n = 16?', 'n − 1.', 15, '15.'],
    ],
    qs: [
      { stem: 'x̄ = 98.2, μ₀ = 98.6, s = 0.8, n = 64. t?', skill: 'application', num: -4, tol: 0.001, sol: '−0.4/(0.8/8) = −4.', concept: 't statistic' },
      { stem: 'A teacher measures the same 15 students’ scores before and after a programme. Which procedure is appropriate?', skill: 'transfer', opts: [['A one-sample t test on the 15 differences', 'Correct: paired data.'], ['A two-sample t test', 'The samples are not independent.'], ['A z test for proportions', 'Data are quantitative.'], ['A chi-square test', 'No.']], sol: 'Paired data → analyse differences.', concept: 'Hypotheses for a mean' },
    ],
  },
  'stats-u7-7-5': {
    terms: [['p-value for t', 'Area in the t distribution (df = n − 1) beyond the observed t.'], ['Conclusion', 'Compare with α; state evidence for Hₐ in context.'], ['Effect size', 'The size of x̄ − μ₀, ideally reported with a CI.']],
    ex: ['A complete t test', 'A random sample of 25 bottles has mean fill 497 mL, s = 6 mL. Test H₀: μ = 500 vs Hₐ: μ < 500 at α = 0.05.', r`$t=\frac{497-500}{6/5}=-2.5$, df = 24, p ≈ 0.010. Since 0.010 < 0.05, reject H₀: convincing evidence the true mean fill is less than 500 mL.`],
    pf: ['A larger |t| means a larger effect.', 't grows with sample size too. A tiny effect in a huge sample can give a large t. Look at x̄ − μ₀ for the size.'],
    x: ['One-sided vs two-sided', 'For the same data, a two-sided p-value is double the one-sided one. A one-sided test is justified only when the direction was specified in advance.'],
    steps: [
      ['t = 2.1 with df = 20 gives one-sided p ≈ 0.024. Two-sided p? (3 d.p.)', 'Double.', 0.048, 'About 0.048.'],
      ['p = 0.048, α = 0.05. Decision?', 'Compare.', ['Reject H₀', 'Fail to reject H₀'], '0.048 < 0.05.'],
    ],
    qs: [
      { stem: 'x̄ = 74, μ₀ = 70, s = 10, n = 36. t?', skill: 'application', num: 2.4, tol: 0.001, sol: '4/(10/6).', concept: 't statistic' },
      { stem: 'A t test gives p = 0.21. Which conclusion is correct?', skill: 'transfer', opts: [['There is not convincing evidence for the alternative hypothesis', 'Correct.'], ['The null hypothesis is true', 'Not proven.'], ['There is a 21% chance H₀ is true', 'No.'], ['The alternative is true with 79% probability', 'No.']], sol: 'Large p: insufficient evidence.', concept: 'Concluding a t test' },
    ],
  },
  'stats-u7-7-6': {
    terms: [['Two-sample t interval', r`$(\bar x_1-\bar x_2)\pm t^*\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}$.`], ['Degrees of freedom', 'From technology (Welch), or conservatively the smaller of n₁ − 1 and n₂ − 1.'], ['Independent groups', 'Two separate random samples or two randomly assigned groups.']],
    ex: ['Comparing two methods', 'Method A: n = 20, x̄ = 78, s = 8. Method B: n = 22, x̄ = 72, s = 10. Build a 95% CI for μ_A − μ_B (conservative df = 19, t* = 2.093).', r`SE $=\sqrt{64/20+100/22}=\sqrt{3.2+4.545}\approx2.78$. $6\pm2.093(2.78)=6\pm5.82$: (0.18, 11.82).`],
    pf: ['If the two individual 95% CIs overlap, the difference is not significant.', 'Overlapping individual intervals can still give a difference interval that excludes 0. Always build the interval for the difference directly.'],
    x: ['Pooled vs unpooled', 'Older textbooks pooled the two variances when assuming equal σ’s. AP Statistics uses the unpooled (Welch) version, which is safer when the spreads differ.'],
    steps: [
      [r`$s_1^2/n_1=4$, $s_2^2/n_2=5$. SE of difference?`, r`$\sqrt9$.`, 3, '3.'],
      ['n₁ = 15, n₂ = 25. Conservative df?', 'Smaller n minus 1.', 14, '14.'],
    ],
    qs: [
      { stem: 'x̄₁ = 30, x̄₂ = 26, SE = 1.6, t* = 2.0. Lower limit of the CI for μ₁ − μ₂?', skill: 'application', num: 0.8, tol: 0.001, sol: '4 − 3.2.', concept: 'Two-sample t interval' },
      { stem: 'A researcher measures each patient’s blood pressure on drug A and on drug B (in random order). Which interval is appropriate?', skill: 'transfer', opts: [['A one-sample t interval on the paired differences', 'Correct.'], ['A two-sample t interval', 'The data are paired.'], ['A two-proportion interval', 'Not proportions.'], ['None', 'Paired t works.']], sol: 'Same patients → paired.', concept: 'Paired vs two-sample' },
    ],
  },
  'stats-u7-7-7': {
    terms: [['Interval for μ₁ − μ₂', 'Plausible values for the true difference in means.'], ['0 in the interval', 'No difference is plausible.'], ['Direction', 'All positive: μ₁ larger; all negative: μ₂ larger.']],
    ex: ['Evaluating a claim', 'A 95% CI for μ_new − μ_old in plant height is (1.2, 4.8) cm, from a randomised experiment. A company claims the new fertiliser increases height. Evaluate.', 'All values are positive, so there is convincing evidence the new fertiliser increases mean height, by about 1.2 to 4.8 cm. Because treatments were randomly assigned, the increase can be attributed to the fertiliser.'],
    pf: ['The interval (1.2, 4.8) means every plant grows 1.2 to 4.8 cm taller.', 'It describes the difference in mean heights. Individual plants vary much more.'],
    x: ['Order of subtraction', 'If you subtract the other way, the interval becomes (−4.8, −1.2) and the conclusion is the same. Always say which mean is subtracted from which.'],
    steps: [
      ['CI for μ₁ − μ₂: (−2.1, 3.5). Convincing evidence of a difference?', 'Does it contain 0?', ['No', 'Yes'], '0 is plausible.'],
      ['CI (−2.1, 3.5): point estimate?', 'Midpoint.', 0.7, '0.7.'],
    ],
    qs: [
      { stem: 'CI for μ₁ − μ₂: (4.2, 10.6). Margin of error?', skill: 'application', num: 3.2, tol: 0.001, sol: 'Half of 6.4.', concept: 'Margin of error' },
      { stem: 'From an observational study, a 95% CI for μ_runners − μ_non-runners resting heart rate is (−12, −5) bpm. What can be concluded?', skill: 'transfer', opts: [['Runners have lower mean resting heart rates by 5–12 bpm, but running is not shown to cause it', 'Correct.'], ['Running lowers heart rate by 5–12 bpm', 'No random assignment.'], ['There is no difference', '0 is outside.'], ['Non-runners have lower heart rates', 'Sign.']], sol: 'Observational → association only.', concept: 'Claims from a two-sample CI' },
    ],
  },
  'stats-u7-7-8': {
    terms: [['Hypotheses', 'H₀: μ₁ − μ₂ = 0; Hₐ: μ₁ − μ₂ >, < or ≠ 0.'], ['Two-sample t statistic', r`$t=\frac{(\bar x_1-\bar x_2)-0}{\sqrt{s_1^2/n_1+s_2^2/n_2}}$.`], ['Conditions', 'Independent random samples or random assignment; 10% (if sampling); Normal/large samples in both groups.']],
    ex: ['Setting up', 'Does a new study app raise test scores? 30 students are randomly assigned to app or no app. State hypotheses and conditions.', 'H₀: μ_app − μ_none = 0, Hₐ: μ_app − μ_none > 0. Conditions: random assignment; 15 per group so check both groups’ dotplots for strong skew/outliers. The 10% condition is not needed for random assignment.'],
    pf: ['Two-sample t is fine for before/after measurements on the same people.', 'Those are paired, not independent. Use a one-sample t on the differences.'],
    x: ['Why pairing helps', 'Pairing removes person-to-person variability, often greatly reducing SE. A two-sample analysis of paired data wastes that advantage and can miss real effects.'],
    steps: [
      ['Which study needs a two-sample test?', 'Independent groups.', ['Comparing heights of randomly chosen boys and girls', 'Each student’s score before and after tutoring', 'Left and right hand grip of each person'], 'Two separate groups.'],
      ['Difference 5, SE 2. t?', 'Divide.', 2.5, '2.5.'],
    ],
    qs: [
      { stem: 'x̄₁ = 85, s₁ = 12, n₁ = 36; x̄₂ = 80, s₂ = 9, n₂ = 36. t? (2 d.p.)', skill: 'application', num: 2, tol: 0.005, sol: 'SE = √(4 + 2.25) = 2.5; t = 5/2.5 = 2.', concept: 'Standard error' },
      { stem: 'A study compares mean salaries of randomly sampled nurses in two cities. Why is a two-sample t test (not paired) appropriate?', skill: 'transfer', opts: [['The samples are independent: no nurse is in both groups', 'Correct.'], ['Salaries are always Normal', 'Not required for large n.'], ['Both cities have the same mean', 'That is H₀, not a reason.'], ['Paired tests need proportions', 'No.']], sol: 'Independent samples.', concept: 'Setting up a two-sample test' },
    ],
  },
  'stats-u7-7-9': {
    terms: [['p-value from t', 'Use technology with Welch df or the conservative df.'], ['Decision', 'Compare with α.'], ['Scope', 'Random assignment → causation; random sampling → generalisation.']],
    ex: ['Completing the test', 'In the study-app experiment, x̄_app = 78, s = 9; x̄_none = 72, s = 10; n = 15 each. Test at α = 0.05.', r`SE $=\sqrt{81/15+100/15}\approx3.47$; t = 6/3.47 ≈ 1.73; df ≈ 27.7, one-sided p ≈ 0.047. Reject H₀: convincing evidence the app increases mean score for students like these (random assignment, not random sampling).`],
    pf: ['If the p-value is just above 0.05, the result shows no effect.', 'α = 0.05 is a convention. p = 0.06 is weak evidence, not evidence of no effect. Report the p-value and the estimated difference.'],
    x: ['Multiple comparisons', 'Comparing many groups pair by pair inflates the chance of a false positive. Methods like ANOVA or Bonferroni corrections (dividing α by the number of tests) control the overall error rate.'],
    steps: [
      ['t = 1.73, one-sided p = 0.047, α = 0.05. Decision?', 'Compare.', ['Reject H₀', 'Fail to reject H₀'], '0.047 < 0.05.'],
      ['If α had been 0.01?', 'Compare again.', ['Fail to reject H₀', 'Reject H₀'], '0.047 > 0.01.'],
    ],
    qs: [
      { stem: 'A two-sample t test gives t = 2.6 with df = 40; two-sided p ≈ 0.013. What is the one-sided p-value (in the direction of the data)? (4 d.p.)', skill: 'application', num: 0.0065, tol: 0.0005, sol: 'Half of 0.013.', concept: 'One- and two-sided p-values' },
      { stem: 'Volunteers chose whether to take a new supplement; the supplement group had significantly lower cholesterol. What is the main limitation?', skill: 'transfer', opts: [['No random assignment: health-conscious people may have chosen the supplement', 'Correct.'], ['The sample was random', 'It was not.'], ['t tests cannot compare means', 'They can.'], ['None', 'Self-selection confounds.']], sol: 'Causation needs random assignment.', concept: 'Scope of inference' },
    ],
  },
  'stats-u7-7-10': {
    terms: [['Parameter type', 'Proportion (categorical data) or mean (quantitative data).'], ['Number of samples', 'One sample, two independent samples, or paired data.'], ['Goal', 'Estimate (confidence interval) or test a claim (significance test).']],
    ex: ['Choosing a procedure', 'For each: (a) Estimate the proportion of students who vape. (b) Do left- and right-handed students differ in mean reaction time? (c) Did each student improve after coaching?', '(a) One-sample z interval for p. (b) Two-sample t test for μ₁ − μ₂. (c) Paired t test on the differences (one-sample t on mean difference).'],
    pf: ['Any comparison of two groups uses a two-sample test.', 'If the data are paired (same subjects, matched pairs), use the paired procedure. If the data are categorical, use a proportions procedure.'],
    x: ['The four-step process', 'State (parameter, hypotheses or confidence level), Plan (procedure and conditions), Do (calculations), Conclude (in context). Following this structure earns most of the credit on AP free-response questions.'],
    steps: [
      ['"Is the mean battery life more than 10 hours?" Procedure?', 'One quantitative sample, a claim.', ['one-sample t test', 'one-sample z test for p', 'two-sample t test'], 'One mean, test.'],
      ['"Estimate the difference in the proportion of left-handers between boys and girls." Procedure?', 'Two groups, categorical.', ['two-sample z interval for p₁ − p₂', 'paired t interval', 'one-sample t interval'], 'Two proportions, estimate.'],
    ],
    qs: [
      { stem: 'For a 95% one-sample t interval with n = 20, what is t*? (3 d.p.)', skill: 'application', num: 2.093, tol: 0.002, sol: 'df = 19.', concept: 'Critical values' },
      { stem: 'Researchers measure tree height in 20 forest plots, each split into a fertilised and unfertilised half. Which procedure compares the treatments?', skill: 'transfer', opts: [['Paired t procedures on the 20 within-plot differences', 'Correct.'], ['Two-sample t', 'Halves of the same plot are paired.'], ['Two-proportion z', 'Heights are quantitative.'], ['Chi-square', 'No.']], sol: 'Matched pairs by plot.', concept: 'Selecting a procedure' },
    ],
  },
};

/** Extra Statistics questions, units 5–9. Numeric answers are computed from the numbers in the stem. */
import type { QSpec } from './build';
import { mcq, num } from './calcKit';
import { mean, normalCdf, normalQuantile, sd } from '../../../lib/stats';

const r = String.raw;
const seP = (p: number, n: number) => Math.sqrt((p * (1 - p)) / n);
const zStar = (c: number) => normalQuantile(1 - (1 - c) / 2);
const chi = (obs: number[], exp: number[]) => obs.reduce((a, o, i) => a + (o - exp[i]) ** 2 / exp[i], 0);

const D7 = [12.1, 11.4, 12.8, 13.0, 11.9, 12.5];
const H = [2, 3, 5, 6, 8];
const SC = [65, 70, 78, 80, 92];
const slope = (xs: number[], ys: number[]) => {
  const mx = mean(xs);
  const my = mean(ys);
  return xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / xs.reduce((a, x) => a + (x - mx) ** 2, 0);
};

export const statsQ2: Record<string, QSpec[]> = {
  // ── Unit 5: sampling distributions ──
  'stats-u5-5-1': [
    num(r`Two random samples of 50 students give sample means 6.8 h and 7.3 h of sleep. What is the difference between the two sample means?`, 7.3 - 6.8, 'Different random samples give different statistics.', 'Sampling variability', 1),
    num(r`A population proportion is 0.40. A sample of 25 contains 12 successes. By how much does $\hat p$ differ from $p$?`, 12 / 25 - 0.4, r`$\hat p=0.48$, so 0.48 − 0.40.`, 'Statistic vs parameter', 2),
    mcq('interpretation', 'Your class surveys 30 students and finds 60% like the new timetable; a friend’s class finds 50%. What is the best explanation?', [
      ['Sampling variability: random samples differ from each other and from the population', 'Correct.'],
      ['One class must have lied', 'No evidence of that.'],
      ['The population proportion changed between surveys', 'The parameter is fixed.'],
      ['60% is the true value because it is larger', 'Neither sample gives the exact parameter.'],
    ], 'Statistics vary from sample to sample; parameters do not.', 'Sampling variability'),
  ],
  'stats-u5-5-2': [
    num(r`Heights are $N(170, 8)$ cm. Find P(height > 186).`, 1 - normalCdf((186 - 170) / 8), r`$z=2$, so $1-\Phi(2)$.`, 'Normal probabilities', 4),
    num(r`For the same distribution, what height marks the 90th percentile?`, 170 + 8 * normalQuantile(0.9), r`$170+8\,z_{0.90}$, $z_{0.90}\approx1.2816$.`, 'Normal percentiles', 2),
    num(r`Battery lives are $N(500, 40)$ hours. Find P(450 < life < 560).`, normalCdf(1.5) - normalCdf(-1.25), r`$\Phi(1.5)-\Phi(-1.25)$.`, 'Normal probabilities between two values', 4),
  ],
  'stats-u5-5-4': [
    num(r`Samples of a population with $\sigma^2=16$ give an estimator whose mean over all samples is 15.2. Its bias as an estimator of $\sigma^2$ is (mean of estimator − parameter). Find it.`, 15.2 - 16, '15.2 − 16.', 'Bias', 1),
    mcq('application', 'Estimator A is unbiased with SD 4. Estimator B is unbiased with SD 1.5. Which is better?', [
      ['B: both are centred on the parameter, and B varies less', 'Correct.'],
      ['A: larger spread captures more values', 'Less variability is better.'],
      ['They are equally good', 'Variability matters too.'],
      ['Neither, because both are unbiased', 'Unbiased is good.'],
    ], 'Prefer low bias and low variability.', 'Comparing estimators', 1),
    mcq('transfer', 'An archer’s arrows land in a tight cluster, but the cluster is 10 cm left of the bullseye. In estimator terms, the archer is…', [
      ['Biased but low in variability', 'Correct: consistently off-centre, but precise.'],
      ['Unbiased and low in variability', 'They miss the centre every time.'],
      ['Unbiased but highly variable', 'The cluster is tight.'],
      ['Biased and highly variable', 'The cluster is tight.'],
    ], 'Bias is about the centre of the sampling distribution; variability about its spread.', 'Bias vs variability'),
  ],
  'stats-u5-5-5': [
    num(r`$p=0.3$, $n=100$. Find the standard deviation of the sampling distribution of $\hat p$.`, seP(0.3, 100), r`$\sqrt{p(1-p)/n}$.`, 'SD of a sample proportion', 4),
    num(r`With $p=0.3$, $n=100$, use the normal model to find $P(\hat p>0.36)$.`, 1 - normalCdf((0.36 - 0.3) / seP(0.3, 100)), r`$z=(0.36-0.3)/0.0458$.`, 'Normal approximation for proportions', 4),
    mcq('interpretation', 'If p = 0.02 and n = 100, why is the normal model for p̂ questionable?', [
      ['np = 2 is below 10, so the sampling distribution is right-skewed', 'Correct: the Large Counts condition fails.'],
      ['n is too large', 'Large n helps.'],
      ['p is too close to 0.5', 'It is far from 0.5.'],
      ['The 10% condition always fails', 'That concerns the population size.'],
    ], 'Check np ≥ 10 and n(1 − p) ≥ 10.', 'Large Counts condition'),
  ],
  'stats-u5-5-6': [
    num(r`$p_1=0.5$, $n_1=100$, $p_2=0.4$, $n_2=150$. Find the SD of $\hat p_1-\hat p_2$.`, Math.sqrt(0.25 / 100 + 0.24 / 150), r`$\sqrt{p_1q_1/n_1+p_2q_2/n_2}$.`, 'SD of a difference in proportions', 4),
    num(r`For the same setting, find $P(\hat p_1-\hat p_2<0)$.`, normalCdf((0 - 0.1) / Math.sqrt(0.25 / 100 + 0.24 / 150)), r`$z=(0-0.1)/SD$.`, 'Probability for a difference', 4),
    mcq('interpretation', 'Why do variances (not SDs) add when finding the spread of p̂₁ − p̂₂?', [
      ['Independent random variables have additive variances, whether we add or subtract them', 'Correct.'],
      ['Because subtraction cancels the spread', 'Spread never cancels.'],
      ['SDs always add', 'They do not.'],
      ['Only because the samples are the same size', 'Size does not matter for this rule.'],
    ], 'Var(X − Y) = Var X + Var Y for independent X, Y.', 'Variance of a difference'),
  ],
  'stats-u5-5-7': [
    num(r`$\mu=50$, $\sigma=12$, $n=36$. Find the SD of $\bar x$.`, 12 / 6, r`$\sigma/\sqrt n$.`, 'SD of a sample mean'),
    num(r`With the same numbers, find $P(\bar x>53)$.`, 1 - normalCdf(3 / 2), r`$z=3/2$.`, 'Probability for a sample mean', 4),
    mcq('transfer', 'A lift holds 10 people and is safe up to 850 kg total. Why is it more useful to model the mean weight of 10 riders than a single rider’s weight?', [
      ['Safety depends on the total, i.e. 10 × the sample mean, whose spread is much smaller than one person’s', 'Correct.'],
      ['Individual weights are not random', 'They are.'],
      ['The mean is always 85 kg', 'It varies, but less.'],
      ['Single weights are normal and means are not', 'Means are closer to normal.'],
    ], 'Averages vary less than individuals: σ/√n.', 'Sample means in context'),
  ],
  'stats-u5-5-8': [
    num(r`$\sigma_1=10$, $n_1=25$, $\sigma_2=8$, $n_2=16$. Find the SD of $\bar x_1-\bar x_2$.`, Math.sqrt(100 / 25 + 64 / 16), r`$\sqrt{4+4}$.`, 'SD of a difference in means', 3),
    num(r`If $\mu_1-\mu_2=3$ with that SD, find $P(\bar x_1-\bar x_2>0)$.`, 1 - normalCdf(-3 / Math.sqrt(8)), r`$z=-3/2.828$.`, 'Probability for a difference in means', 4),
    mcq('interpretation', 'What is the mean of the sampling distribution of x̄₁ − x̄₂?', [
      ['μ₁ − μ₂', 'Correct: the difference of sample means is unbiased.'],
      ['μ₁ + μ₂', 'Sign error.'],
      ['0 always', 'Only if the means are equal.'],
      ['x̄₁ − x̄₂', 'That is one value, not the centre.'],
    ], 'Means subtract; variances add.', 'Centre of a difference'),
  ],

  // ── Unit 6: proportions ──
  'stats-u6-6-1': [
    num(r`A sample of 400 has $\hat p=0.55$. Find the standard error of $\hat p$.`, seP(0.55, 400), r`$\sqrt{0.55\cdot0.45/400}$.`, 'Standard error', 4),
    num(r`What critical value $z^*$ is used for a 90% confidence interval?`, zStar(0.9), r`$z_{0.95}$.`, 'Critical values', 3),
    mcq('interpretation', 'Why does inference about proportions use the normal distribution?', [
      ['When the counts are large enough, the sampling distribution of p̂ is approximately normal', 'Correct.'],
      ['Because the population is normal', 'The population is categorical.'],
      ['Because p̂ is always exactly normal', 'Only approximately.'],
      ['Because n is always 30', 'That is a rule of thumb for means.'],
    ], 'Large Counts makes the normal model reasonable.', 'Why be normal'),
  ],
  'stats-u6-6-3': [
    num(r`A 95% CI for $p$ is (0.42, 0.58). What is the point estimate?`, 0.5, 'Midpoint.', 'Reading a CI', 2),
    num(r`What is its margin of error?`, 0.08, 'Half the width.', 'Margin of error', 2),
    mcq('interpretation', 'A candidate claims 60% support. A 95% CI is (0.42, 0.58). What can you say?', [
      ['0.60 is not in the interval, so the claim is not plausible at the 95% level', 'Correct.'],
      ['The claim is proven false', 'Intervals give plausibility, not proof.'],
      ['The claim is plausible', '0.60 is outside.'],
      ['We need a p-value instead', 'The CI answers the question.'],
    ], 'Values inside a CI are plausible; values outside are not.', 'Justifying a claim with a CI'),
  ],
  'stats-u6-6-4': [
    num(r`Testing $H_0\!: p=0.3$ with $n=200$. Find the SD of $\hat p$ under $H_0$.`, seP(0.3, 200), r`Use $p_0$: $\sqrt{0.3\cdot0.7/200}$.`, 'Null standard deviation', 4),
    num(r`For the same test, compute $np_0$ to check the Large Counts condition.`, 200 * 0.3, '200 × 0.3.', 'Checking conditions'),
    mcq('interpretation', 'A company claims 90% of customers are satisfied; you suspect fewer are. Which hypotheses fit?', [
      ['H₀: p = 0.9, Hₐ: p < 0.9', 'Correct.'],
      ['H₀: p < 0.9, Hₐ: p = 0.9', 'Equality goes in H₀.'],
      ['H₀: p̂ = 0.9, Hₐ: p̂ < 0.9', 'Hypotheses are about parameters.'],
      ['H₀: p = 0.9, Hₐ: p ≠ 0.9', 'Your suspicion is one-sided.'],
    ], 'Hypotheses use parameters; Hₐ matches the suspicion.', 'Stating hypotheses'),
  ],
  'stats-u6-6-5': [
    num(r`A one-sided test ($H_a\!: p>p_0$) gives $z=1.8$. Find the p-value.`, 1 - normalCdf(1.8), r`$1-\Phi(1.8)$.`, 'p-value from z', 4),
    num(r`The same $z=1.8$ in a two-sided test gives which p-value?`, 2 * (1 - normalCdf(1.8)), 'Double the tail.', 'Two-sided p-value', 4),
    mcq('interpretation', 'A p-value is 0.03. Which interpretation is correct?', [
      ['If H₀ were true, a result at least this extreme would happen about 3% of the time', 'Correct.'],
      ['There is a 3% chance H₀ is true', 'p is not P(H₀).'],
      ['There is a 97% chance Hₐ is true', 'Same mistake.'],
      ['3% of the data are wrong', 'Unrelated.'],
    ], 'A p-value is computed assuming H₀.', 'Interpreting p-values'),
  ],
  'stats-u6-6-6': [
    num(r`$H_0\!: p=0.5$, $n=100$, $\hat p=0.6$. Find the test statistic $z$.`, (0.6 - 0.5) / seP(0.5, 100), r`$(0.6-0.5)/0.05$.`, 'Test statistic'),
    num(r`For that $z$ and $H_a\!: p>0.5$, find the p-value.`, 1 - normalCdf(2), r`$1-\Phi(2)$.`, 'p-value', 4),
    mcq('interpretation', 'With p = 0.023 and α = 0.05, which conclusion is correct?', [
      ['Reject H₀: there is convincing evidence that p > 0.5', 'Correct, and stated in context.'],
      ['Accept H₀', 'We never accept H₀.'],
      ['Prove that p = 0.6', 'Tests do not prove values.'],
      ['Fail to reject H₀', 'p < α.'],
    ], 'Compare p with α and conclude about Hₐ in context.', 'Concluding a test'),
  ],
  'stats-u6-6-7': [
    num(r`A test uses $\alpha=0.05$. If $H_0$ is true, what is the probability of a Type I error?`, 0.05, 'P(Type I) = α.', 'Type I error', 2),
    num(r`Power is 0.82. What is P(Type II error)?`, 1 - 0.82, 'β = 1 − power.', 'Type II error and power', 2),
    mcq('transfer', 'A smoke alarm “tests” H₀: no fire. What is a Type II error for the alarm?', [
      ['There is a fire but the alarm stays silent', 'Correct: failing to reject a false H₀.'],
      ['The alarm sounds when there is no fire', 'That is a Type I error.'],
      ['The alarm sounds during a fire', 'Correct decision.'],
      ['The battery dies', 'Not a decision error.'],
    ], 'Type II: missing a real effect.', 'Errors in context'),
  ],
  'stats-u6-6-8': [
    num(r`$\hat p_1=0.62$ ($n_1=200$), $\hat p_2=0.50$ ($n_2=250$). Find the SE of $\hat p_1-\hat p_2$.`, Math.sqrt((0.62 * 0.38) / 200 + 0.25 / 250), r`$\sqrt{\hat p_1\hat q_1/n_1+\hat p_2\hat q_2/n_2}$.`, 'SE for a difference', 4),
    num(r`Find the upper end of the 95% CI for $p_1-p_2$.`, 0.12 + zStar(0.95) * Math.sqrt((0.62 * 0.38) / 200 + 0.25 / 250), r`$0.12+1.96\cdot SE$.`, 'Two-proportion interval', 3),
    mcq('interpretation', 'A 95% CI for p₁ − p₂ is (0.03, 0.21). Interpret it.', [
      ['We are 95% confident p₁ exceeds p₂ by between 0.03 and 0.21', 'Correct.'],
      ['95% of individuals differ by 0.03 to 0.21', 'It is about parameters.'],
      ['p₁ − p₂ is exactly 0.12', 'That is the estimate only.'],
      ['There is no difference', 'Zero is not in the interval.'],
    ], 'Interpret the interval in context.', 'Interpreting a two-sample CI'),
  ],
  'stats-u6-6-9': [
    num(r`A 95% CI for $p_1-p_2$ is $(-0.04,\,0.10)$. What is its margin of error?`, 0.07, 'Half the width.', 'Margin of error', 2),
    num(r`What is the point estimate of $p_1-p_2$?`, 0.03, 'Midpoint.', 'Point estimate', 2),
    mcq('interpretation', 'With the CI (−0.04, 0.10), can you claim the two proportions differ?', [
      ['No: 0 is in the interval, so no difference is plausible', 'Correct.'],
      ['Yes, the estimate is positive', 'Zero is still plausible.'],
      ['Yes, at the 95% level', 'The interval includes 0.'],
      ['The interval is invalid', 'It is fine.'],
    ], 'Check whether 0 lies inside.', 'Using a CI for a difference'),
  ],
  'stats-u6-6-10': [
    num(r`Group 1: 45 of 150. Group 2: 30 of 150. Find the pooled proportion $\hat p_c$.`, 75 / 300, '(45 + 30) / 300.', 'Pooled proportion', 2),
    num(r`How many of the four Large Counts checks ($n_1\hat p_c$, $n_1(1-\hat p_c)$, …) are at least 10?`, [150 * 0.25, 150 * 0.75, 150 * 0.25, 150 * 0.75].filter((v) => v >= 10).length, '37.5, 112.5, 37.5, 112.5 are all ≥ 10.', 'Conditions for a two-proportion test'),
    mcq('interpretation', 'Why pool the proportions when testing H₀: p₁ = p₂?', [
      ['Under H₀ the two proportions are equal, so the best estimate of the common value combines both samples', 'Correct.'],
      ['It makes the sample larger for confidence intervals', 'Intervals do not pool.'],
      ['Because the samples are the same size', 'Size is not the reason.'],
      ['To remove bias', 'Pooling is about H₀.'],
    ], 'Pooling follows from assuming H₀.', 'Pooling'),
  ],
  'stats-u6-6-11': [
    num(r`With the data above (45/150 vs 30/150) and $\hat p_c=0.25$, find $z$.`, (0.3 - 0.2) / Math.sqrt(0.25 * 0.75 * (2 / 150)), r`$\frac{0.1}{\sqrt{0.25\cdot0.75(1/150+1/150)}}$.`, 'Two-proportion z statistic', 3),
    num(r`For a two-sided test, find the p-value for that $z$.`, 2 * (1 - normalCdf((0.3 - 0.2) / Math.sqrt(0.25 * 0.75 * (2 / 150)))), 'Double the upper tail.', 'Two-sided p-value', 4),
    mcq('interpretation', 'In a randomised experiment, p = 0.04 for the difference in recovery rates. What can you conclude?', [
      ['At α = 0.05 there is convincing evidence the treatment causes a difference in recovery rate', 'Correct: random assignment allows a causal claim.'],
      ['The treatment works for everyone', 'It is about the rate.'],
      ['The result applies to all people everywhere', 'Generalising needs random sampling.'],
      ['There is no difference', 'p < 0.05.'],
    ], 'Random assignment → cause; random sampling → generalise.', 'Scope of conclusions'),
  ],

  // ── Unit 7: means ──
  'stats-u7-7-1': [
    num(r`A sample of 9 has $s=6$. Find the standard error of $\bar x$.`, 6 / 3, r`$s/\sqrt n$.`, 'Standard error of a mean'),
    num(r`How many degrees of freedom does a one-sample $t$ procedure with $n=9$ use?`, 8, 'n − 1.', 'Degrees of freedom'),
    mcq('interpretation', 'Why do we use t rather than z when σ is unknown?', [
      ['Estimating σ by s adds variability, so the distribution has heavier tails than the normal', 'Correct.'],
      ['Because t is always smaller', 't* is larger than z*.'],
      ['Because the data are categorical', 'Means are quantitative.'],
      ['Because n is large', 'Small n makes it matter more.'],
    ], 't accounts for the uncertainty in s.', 'Why t'),
  ],
  'stats-u7-7-2': [
    num(r`Sample: ${D7.join(', ')}. Find $\bar x$.`, mean(D7), 'Add and divide by 6.', 'Sample mean', 3),
    num(r`For the same sample, with $t^*=2.571$, find the margin of error of the 95% CI.`, 2.571 * (sd(D7) / Math.sqrt(D7.length)), r`$t^*\,s/\sqrt n$.`, 'Margin of error for a mean', 3),
    mcq('interpretation', 'What does “95% confident” mean for a CI for μ?', [
      ['About 95% of intervals built this way from repeated samples would capture μ', 'Correct.'],
      ['There is a 95% chance μ is in this particular interval', 'μ is fixed; the method has the 95%.'],
      ['95% of the data lie in the interval', 'It is about μ, not data.'],
      ['The sample mean is right 95% of the time', 'Not what confidence means.'],
    ], 'Confidence is about the method.', 'Confidence level'),
  ],
  'stats-u7-7-3': [
    num(r`A 95% CI for mean commute time is (24.2, 31.8) minutes. What is $\bar x$?`, 28, 'Midpoint.', 'Point estimate'),
    num(r`What is the margin of error?`, 3.8, 'Half the width.', 'Margin of error', 1),
    mcq('interpretation', 'A city says the mean commute is 35 min. The 95% CI is (24.2, 31.8). Conclusion?', [
      ['35 is not plausible: the data suggest the mean is lower', 'Correct.'],
      ['35 is plausible', 'It is outside.'],
      ['The city is lying', 'We only say it is not plausible.'],
      ['We cannot say anything without a test', 'A CI is enough.'],
    ], 'Check whether the claimed value is inside the interval.', 'Claims from a CI'),
  ],
  'stats-u7-7-4': [
    num(r`$H_0\!: \mu=20$, $n=16$, $s=4$. Find the SE.`, 4 / 4, r`$4/\sqrt{16}$.`, 'Standard error'),
    num(r`For that test, how many degrees of freedom?`, 15, 'n − 1.', 'Degrees of freedom'),
    mcq('interpretation', 'n = 12, and a dotplot of the data shows a strong right skew with an outlier. Is a t test appropriate?', [
      ['No: with a small sample, strong skew and outliers violate the Normal/Large Sample condition', 'Correct.'],
      ['Yes, t tests always work', 'They need roughly normal data for small n.'],
      ['Yes, because n > 10', 'n ≥ 30 is the usual rule of thumb.'],
      ['Only if σ is known', 'Unrelated.'],
    ], 'Check random, 10%, and normal/large sample.', 'Conditions for t'),
  ],
  'stats-u7-7-5': [
    num(r`$H_0\!: \mu=20$, $\bar x=22.4$, $s=4$, $n=16$. Find $t$.`, (22.4 - 20) / 1, r`$(22.4-20)/(4/4)$.`, 't statistic', 2),
    num(r`$\bar x=48.5$, $s=5$, $n=25$, $H_0\!: \mu=50$. Find $t$.`, (48.5 - 50) / 1, r`$-1.5/(5/5)$.`, 't statistic', 2),
    mcq('interpretation', 'p = 0.12 for H₀: μ = 50. Which conclusion is right at α = 0.05?', [
      ['Fail to reject H₀: not convincing evidence that μ differs from 50', 'Correct.'],
      ['Accept that μ = 50', 'We never accept H₀.'],
      ['Reject H₀', 'p > α.'],
      ['μ is 48.5', 'That is just the estimate.'],
    ], 'Weak evidence is not evidence for H₀.', 'Concluding a t test'),
  ],
  'stats-u7-7-6': [
    num(r`$s_1=6$, $n_1=36$, $s_2=8$, $n_2=32$. Find the SE of $\bar x_1-\bar x_2$.`, Math.sqrt(36 / 36 + 64 / 32), r`$\sqrt{1+2}$.`, 'SE for a difference in means', 3),
    num(r`With $\bar x_1-\bar x_2=4$ and $t^*=2.0$, find the lower end of the CI.`, 4 - 2 * Math.sqrt(3), r`$4-2\sqrt3$.`, 'Two-sample t interval', 3),
    mcq('interpretation', 'Twelve students take a pre-test and a post-test. Which procedure fits?', [
      ['A paired t procedure on the 12 differences', 'Correct: the data are paired.'],
      ['A two-sample t procedure', 'The samples are not independent.'],
      ['A two-proportion z procedure', 'The data are quantitative.'],
      ['A chi-square test', 'Not categorical.'],
    ], 'Paired data → analyse the differences.', 'Paired vs two-sample'),
  ],
  'stats-u7-7-7': [
    num(r`A 95% CI for $\mu_1-\mu_2$ is (1.2, 6.8). What is the point estimate?`, 4, 'Midpoint.', 'Point estimate'),
    num(r`What is the margin of error?`, 2.8, 'Half the width.', 'Margin of error', 1),
    mcq('interpretation', 'The CI for μ₁ − μ₂ is (1.2, 6.8). What does this show?', [
      ['Convincing evidence μ₁ > μ₂, by between about 1.2 and 6.8 units', 'Correct: 0 is not in the interval.'],
      ['No difference', '0 is outside.'],
      ['μ₂ > μ₁', 'Both ends are positive.'],
      ['Every individual in group 1 scores higher', 'It is about means.'],
    ], 'All positive → μ₁ − μ₂ > 0.', 'Claims from a two-sample CI'),
  ],
  'stats-u7-7-8': [
    num(r`Using the conservative df rule, what df does a two-sample $t$ test with $n_1=15$, $n_2=22$ use?`, 14, 'Smaller n − 1.', 'Degrees of freedom'),
    num(r`$s_1=5$, $n_1=15$, $s_2=4$, $n_2=22$. Find the SE.`, Math.sqrt(25 / 15 + 16 / 22), r`$\sqrt{25/15+16/22}$.`, 'Standard error', 3),
    mcq('interpretation', 'Does fertiliser increase mean yield? Which hypotheses fit (1 = fertiliser)?', [
      ['H₀: μ₁ − μ₂ = 0, Hₐ: μ₁ − μ₂ > 0', 'Correct.'],
      ['H₀: x̄₁ = x̄₂, Hₐ: x̄₁ > x̄₂', 'Use parameters.'],
      ['H₀: μ₁ − μ₂ > 0, Hₐ: μ₁ − μ₂ = 0', 'Reversed.'],
      ['H₀: μ₁ − μ₂ = 0, Hₐ: μ₁ − μ₂ ≠ 0', 'The question is one-sided.'],
    ], 'Hypotheses about μ₁ − μ₂.', 'Setting up a two-sample test'),
  ],
  'stats-u7-7-9': [
    num(r`$\bar x_1=78$, $\bar x_2=74$, SE $=1.6$. Find $t$ for $H_0\!: \mu_1-\mu_2=0$.`, 4 / 1.6, '4 / 1.6.', 'Two-sample t statistic', 2),
    num(r`Group A: 10, 12, 14. Group B: 7, 9, 11. Find $\bar x_A-\bar x_B$.`, mean([10, 12, 14]) - mean([7, 9, 11]), '12 − 9.', 'Difference of means'),
    mcq('interpretation', 'An observational study finds p = 0.001 for a difference in mean income between coffee drinkers and non-drinkers. What can you conclude?', [
      ['The mean incomes differ, but coffee need not be the cause, because there was no random assignment', 'Correct.'],
      ['Coffee raises income', 'Not without an experiment.'],
      ['There is no difference', 'p is tiny.'],
      ['Income causes coffee drinking', 'Not shown either.'],
    ], 'Significant ≠ causal without random assignment.', 'Scope of inference'),
  ],
  'stats-u7-7-10': [
    num(r`A 99% $z$ interval uses which $z^*$?`, zStar(0.99), r`$z_{0.995}$.`, 'Critical values', 3),
    num(r`Margin of error is 4 at $n=100$. If $n$ becomes 400 (same $s$), what is the new margin of error?`, 2, r`ME ∝ $1/\sqrt n$.`, 'Sample size and ME'),
    mcq('transfer', 'A doctor records each patient’s blood pressure before and after a drug for 40 patients. Which procedure answers “does it lower blood pressure?”', [
      ['A one-sided paired t test on the differences', 'Correct.'],
      ['A two-sample t interval', 'Paired, and a test is asked for.'],
      ['A one-proportion z test', 'Quantitative data.'],
      ['A chi-square test for independence', 'Not categorical.'],
    ], 'Identify: data type, number of samples, pairing, test vs interval.', 'Selecting a procedure'),
  ],

  // ── Unit 8: chi-square ──
  'stats-u8-8-1': [
    num(r`A die is rolled 60 times. What is the expected count for each face?`, 10, '60 / 6.', 'Expected counts'),
    num(r`Observed counts 8, 12, 9, 11, 10, 10 for the faces. Find $\chi^2$.`, chi([8, 12, 9, 11, 10, 10], [10, 10, 10, 10, 10, 10]), r`$\sum(O-E)^2/E$.`, 'Chi-square statistic', 2),
    mcq('interpretation', 'Observed counts never exactly match expected counts. Why?', [
      ['Random variation: chance alone makes counts differ from expectations', 'Correct.'],
      ['The die is always biased', 'Not necessarily.'],
      ['Expected counts are wrong', 'They describe the long run.'],
      ['Chi-square tests are inaccurate', 'They measure that gap.'],
    ], 'χ² asks whether the gap is bigger than chance.', 'Why χ²'),
  ],
  'stats-u8-8-2': [
    num(r`Claimed colour mix: 30% red, 20% blue, 50% green. In a bag of 200, what is the expected count of blue?`, 0.2 * 200, '0.20 × 200.', 'Expected counts'),
    num(r`How many degrees of freedom for this goodness-of-fit test?`, 2, 'Categories − 1.', 'Degrees of freedom'),
    mcq('interpretation', 'What is the null hypothesis for a goodness-of-fit test of the colour claim?', [
      ['The true proportions are 0.30, 0.20 and 0.50', 'Correct.'],
      ['The proportions are all different', 'That is not a specific model.'],
      ['The sample proportions are 0.30, 0.20, 0.50', 'Hypotheses are about the population.'],
      ['Colour is independent of bag', 'That is a different test.'],
    ], 'H₀ states the claimed distribution.', 'Hypotheses for GOF'),
  ],
  'stats-u8-8-3': [
    num(r`Observed: 70, 35, 95. Expected: 60, 40, 100. Find $\chi^2$.`, chi([70, 35, 95], [60, 40, 100]), r`$100/60+25/40+25/100$.`, 'Chi-square statistic', 3),
    num(r`Which category contributes the most to $\chi^2$ above? Give its position (1, 2 or 3).`, 1, '100/60 ≈ 1.67 is the largest component.', 'Components'),
    mcq('interpretation', 'χ² = 2.54 with df = 2 gives p ≈ 0.28. Conclusion?', [
      ['Fail to reject H₀: no convincing evidence the claimed mix is wrong', 'Correct.'],
      ['The claim is proven', 'We cannot prove H₀.'],
      ['Reject H₀', 'p > 0.05.'],
      ['The test is invalid', 'All expected counts are ≥ 5.'],
    ], 'Large p: data consistent with H₀.', 'Concluding GOF'),
  ],
  'stats-u8-8-4': [
    num(r`Two-way table: row total 60, column total 45, grand total 150. Find the expected count for that cell.`, (60 * 45) / 150, '(row × column) / grand.', 'Expected counts in two-way tables'),
    num(r`How many degrees of freedom does a 3 × 4 table have?`, 6, '(3 − 1)(4 − 1).', 'Degrees of freedom'),
    mcq('interpretation', 'Why is expected count = row total × column total / grand total?', [
      ['If the variables are unrelated, the column’s overall proportion applies within every row', 'Correct.'],
      ['It is a convention with no meaning', 'It follows from independence.'],
      ['It makes the χ² larger', 'Not the goal.'],
      ['It assumes the variables are related', 'It assumes no association.'],
    ], 'Expected counts come from H₀ of no association.', 'Meaning of expected counts'),
  ],
  'stats-u8-8-5': [
    num(r`Smallest expected count in a table is 4.2. Is the Large Counts condition met? Enter 1 for yes, 0 for no.`, 0, 'All expected counts must be at least 5.', 'Conditions'),
    num(r`A test for independence uses a 2 × 5 table. Degrees of freedom?`, 4, '(2 − 1)(5 − 1).', 'Degrees of freedom'),
    mcq('interpretation', 'One random sample of 500 adults is classified by age group and preferred news source. Which test?', [
      ['Chi-square test for independence', 'Correct: one sample, two variables.'],
      ['Chi-square test for homogeneity', 'That compares several samples.'],
      ['Goodness of fit', 'That is one variable.'],
      ['Two-sample t test', 'Categorical data.'],
    ], 'One sample, two variables → independence; several samples, one variable → homogeneity.', 'Independence vs homogeneity'),
  ],
  'stats-u8-8-6': [
    num(r`Table: [[30, 20], [20, 30]]. Find $\chi^2$.`, chi([30, 20, 20, 30], [25, 25, 25, 25]), 'Every expected count is 25.', 'Chi-square for a two-way table', 2),
    num(r`For a $\chi^2$ test with df = 1, is $\chi^2=4$ beyond the 5% critical value 3.841? Enter 1 for yes, 0 for no.`, 1, '4 > 3.841.', 'Critical values'),
    mcq('interpretation', 'p = 0.002 in a test for independence of gender and favourite sport. Conclusion?', [
      ['Convincing evidence of an association between gender and favourite sport in the population', 'Correct.'],
      ['Gender causes sport preference', 'Association, not causation.'],
      ['No association', 'p is tiny.'],
      ['Every person’s preference depends on gender', 'It is about the population pattern.'],
    ], 'Conclude about association in context.', 'Concluding a χ² test'),
  ],
  'stats-u8-8-7': [
    num(r`A GOF test has 5 categories. Degrees of freedom?`, 4, 'k − 1.', 'Degrees of freedom'),
    num(r`A 2 × 2 table could be analysed with $\chi^2$ or a two-proportion $z$ test. If $z=2$, what is $\chi^2$?`, 4, r`For a 2 × 2 table, $\chi^2=z^2$.`, 'Relationship between z and χ²'),
    mcq('transfer', 'A geneticist predicts a 9:3:3:1 ratio of offspring types and counts 160 offspring. Which procedure?', [
      ['A chi-square goodness-of-fit test with expected counts 90, 30, 30, 10', 'Correct.'],
      ['A test for independence', 'There is one variable.'],
      ['A one-sample t test', 'Categorical data.'],
      ['A two-proportion z test', 'There are four categories.'],
    ], 'One categorical variable vs a claimed distribution → GOF.', 'Selecting a procedure'),
  ],

  // ── Unit 9: slopes ──
  'stats-u9-9-1': [
    num(r`Hours ${H.join(', ')} vs score ${SC.join(', ')}. Find the least-squares slope $b$.`, slope(H, SC), r`$b=\sum(x-\bar x)(y-\bar y)/\sum(x-\bar x)^2$.`, 'Sample slope', 3),
    num(r`For the same data, find the intercept $a$.`, mean(SC) - slope(H, SC) * mean(H), r`$a=\bar y-b\bar x$.`, 'Sample intercept', 3),
    mcq('interpretation', 'Why does the slope vary from sample to sample?', [
      ['Each random sample contains different points, so the fitted line changes', 'Correct.'],
      ['The true slope keeps changing', 'β is fixed.'],
      ['Rounding errors', 'Not the main reason.'],
      ['It does not vary', 'It does.'],
    ], 'b is a statistic with a sampling distribution.', 'Sampling variability of slopes'),
  ],
  'stats-u9-9-2': [
    num(r`$b=2.4$, $SE_b=0.6$, $t^*=2.101$. Find the lower end of the CI for β.`, 2.4 - 2.101 * 0.6, r`$b-t^*SE_b$.`, 'CI for a slope', 3),
    num(r`A regression on $n=20$ points: how many degrees of freedom for inference on the slope?`, 18, 'n − 2.', 'Degrees of freedom'),
    mcq('interpretation', 'A 95% CI for β (score per hour of study) is (1.1, 3.7). Interpret it.', [
      ['We are 95% confident each extra hour is associated with between 1.1 and 3.7 more points on average', 'Correct.'],
      ['Each student gains exactly 2.4 points', 'That is the estimate, and it is an average.'],
      ['95% of students gain 1.1 to 3.7 points', 'It is about β.'],
      ['Studying causes the gain', 'Only if it was an experiment.'],
    ], 'Interpret the slope as an average change in y.', 'Interpreting a slope CI'),
  ],
  'stats-u9-9-3': [
    num(r`A 95% CI for β is (−0.3, 1.9). What is the point estimate $b$?`, 0.8, 'Midpoint.', 'Point estimate', 1),
    num(r`What is the margin of error?`, 1.1, 'Half the width.', 'Margin of error', 1),
    mcq('interpretation', 'With CI (−0.3, 1.9) for β, is there convincing evidence of a linear relationship?', [
      ['No: 0 is a plausible slope', 'Correct.'],
      ['Yes, b is positive', '0 is still inside.'],
      ['Yes, at the 95% level', 'The interval contains 0.'],
      ['The relationship is negative', 'Mostly positive values.'],
    ], 'If 0 is inside, no linear relationship is plausible.', 'Claims from a slope CI'),
  ],
  'stats-u9-9-4': [
    num(r`Residual SD $s=4$, $s_x=2$, $n=26$. Find $SE_b=\frac{s}{s_x\sqrt{n-1}}$.`, 4 / (2 * 5), r`$4/(2\cdot5)$.`, 'Standard error of a slope', 2),
    num(r`How many degrees of freedom does that test use?`, 24, 'n − 2.', 'Degrees of freedom'),
    mcq('interpretation', 'A residual plot shows a clear curve. What does this mean for a t test on the slope?', [
      ['The Linear condition fails, so the test is not appropriate', 'Correct.'],
      ['The test is fine', 'Curvature violates linearity.'],
      ['Only the Normal condition fails', 'The pattern is about linearity.'],
      ['Use a larger α', 'Does not fix the model.'],
    ], 'LINER: Linear, Independent, Normal, Equal SD, Random.', 'Conditions for slope inference'),
  ],
  'stats-u9-9-5': [
    num(r`$b=1.5$, $SE_b=0.5$. Find $t$ for $H_0\!: \beta=0$.`, 3, '1.5 / 0.5.', 't for a slope'),
    num(r`$b=-0.84$, $SE_b=0.30$. Find $t$.`, -0.84 / 0.3, '−0.84 / 0.30.', 't for a slope', 2),
    mcq('interpretation', 'Software reports p = 0.0003 for the slope of price on age for a random sample of cars. Conclusion?', [
      ['Convincing evidence of a linear relationship between age and price for cars like these', 'Correct.'],
      ['Age causes price to drop', 'Not shown by an observational sample.'],
      ['The slope is exactly the sample slope', 'It is an estimate.'],
      ['No relationship', 'p is tiny.'],
    ], 'Reject H₀: β = 0 and conclude in context.', 'Concluding a slope test'),
  ],
  'stats-u9-9-6': [
    num(r`A 95% CI for β uses $t^*$ with $n=12$. How many degrees of freedom?`, 10, 'n − 2.', 'Degrees of freedom'),
    num(r`For a sample of 50, $\hat p=0.3$. Find the SE of $\hat p$.`, seP(0.3, 50), r`$\sqrt{0.3\cdot0.7/50}$.`, 'Standard error', 4),
    mcq('transfer', 'An ecologist measures tree height and trunk diameter for 30 random trees and asks whether taller trees tend to be wider. Which procedure?', [
      ['A t test for the slope of the regression of diameter on height', 'Correct: two quantitative variables, one sample.'],
      ['A chi-square test for independence', 'The variables are quantitative.'],
      ['A two-sample t test', 'There are not two groups.'],
      ['A one-proportion z test', 'No proportion here.'],
    ], 'Two quantitative variables → regression inference.', 'Selecting a procedure'),
  ],
};

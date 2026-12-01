import type { NoteSpec } from './build';

const r = String.raw;

/** AP Statistics Units 5–9. */
export const statsB: NoteSpec[] = [
  /* ---------------- Unit 5: Sampling distributions ---------------- */
  {
    id: 'stats-u5-5-1',
    title: 'Why Is My Sample Not Like Yours?',
    core: r`A **parameter** describes a population (e.g. $p$, $\mu$) and is usually unknown. A **statistic** describes a sample (e.g. $\hat p$, $\bar x$) and varies from sample to sample: **sampling variability**.

The **sampling distribution** of a statistic is the distribution of its values over all possible samples of the same size. It tells us how far a statistic is likely to fall from the parameter.`,
    connect: ['Run the bead-sampling bench and add classmates\' samples to watch a sampling distribution build up.', ['stats-u5-5-5']],
    checks: [{
      p: 'In a poll, 46% of 1000 voters support a measure. 46% is a',
      hint: 'Sample or population?',
      choices: ['Statistic', 'Parameter', 'Population', 'Sampling distribution'],
      correct: 0,
      why: 'It comes from a sample.',
    }],
    qs: [
      {
        stem: 'Different random samples from the same population give different p̂ values because of',
        opts: [['Sampling variability', 'Correct.'], ['Bias', 'Random samples are not biased by design.'], ['Errors in calculation', 'No.'], ['A changing parameter', 'The parameter is fixed.']],
        sol: 'Each random sample contains different individuals.',
        concept: 'Sampling variability',
      },
    ],
  },
  {
    id: 'stats-u5-5-2',
    title: 'The Normal Distribution, Revisited',
    core: r`Normal calculations underlie inference:
1. State the distribution and the value(s) of interest: $X\sim N(\mu,\sigma)$.
2. Standardise: $z=\frac{x-\mu}{\sigma}$.
3. Find the area (table or normalcdf). For a value from a proportion, use invNorm.
4. Answer in context.

Also: a sum or difference of independent normal variables is normal.`,
    checks: [{ p: 'X ~ N(50, 4). Value at the 90th percentile? (2 d.p.)', hint: 'z ≈ 1.2816', num: 55.13, tol: 0.02, why: '50 + 1.2816·4 ≈ 55.13.' }],
    qs: [
      {
        stem: 'Two independent pipes: X ~ N(10, 3) and Y ~ N(8, 4) litres. P(X > Y) (3 d.p.)?',
        skill: 'transfer',
        num: 0.655,
        tol: 0.003,
        sol: 'X − Y ~ N(2, 5). P(X − Y > 0) = P(Z > −0.4) ≈ 0.655.',
        concept: 'Differences of normal variables',
      },
    ],
  },
  {
    id: 'stats-u5-5-4',
    title: 'Biased and Unbiased Estimators',
    core: r`A statistic is an **unbiased estimator** if the mean of its sampling distribution equals the parameter. $\hat p$ and $\bar x$ are unbiased for $p$ and $\mu$.

Variability is separate: larger samples give **less variable** estimators. Think of a target: bias is where shots are centred; variability is how scattered they are. We want both low bias and low variability.`,
    checks: [{
      p: 'Increasing sample size mainly reduces',
      hint: 'Bias or variability?',
      choices: ['Variability', 'Bias', 'Both equally', 'Neither'],
      correct: 0,
      why: 'Larger random samples cluster more tightly; bias comes from the method.',
    }],
    qs: [
      {
        stem: 'An estimator whose sampling distribution is centred above the parameter is',
        opts: [['Biased', 'Correct.'], ['Unbiased with high variability', 'Centre ≠ parameter.'], ['Always useless', 'Could still be useful if bias is small.'], ['Precise', 'No.']],
        sol: 'Mean of the sampling distribution ≠ parameter ⟹ biased.',
        concept: 'Bias of an estimator',
      },
    ],
  },
  {
    id: 'stats-u5-5-5',
    title: 'Sampling Distribution of p̂',
    core: r`For an SRS of size $n$ from a population with proportion $p$:
$$\mu_{\hat p}=p,\qquad\sigma_{\hat p}=\sqrt{\frac{p(1-p)}{n}}\ (\text{if }n\le10\%\text{ of population}).$$
Approximately **normal** when $np\ge10$ and $n(1-p)\ge10$ (large counts).

Quadrupling $n$ halves the SD.`,
    checks: [{ p: 'p = 0.3, n = 100. σ of p̂? (4 d.p.)', hint: '√(0.21/100)', num: 0.0458, tol: 0.0005, why: '√0.0021 ≈ 0.0458.' }],
    qs: [
      {
        stem: 'p = 0.4, n = 150. P(p̂ > 0.45) (3 d.p.)?',
        skill: 'application',
        num: 0.106,
        tol: 0.003,
        sol: 'σ = √(0.24/150) = 0.04. z = 1.25. P ≈ 0.106.',
        concept: 'Normal approximation for p̂',
      },
    ],
  },
  {
    id: 'stats-u5-5-6',
    title: 'Sampling Distribution of p̂₁ − p̂₂',
    core: r`For independent random samples:
$$\mu_{\hat p_1-\hat p_2}=p_1-p_2,\qquad\sigma_{\hat p_1-\hat p_2}=\sqrt{\frac{p_1(1-p_1)}{n_1}+\frac{p_2(1-p_2)}{n_2}}.$$
Approximately normal if all four counts $n_1p_1$, $n_1(1-p_1)$, $n_2p_2$, $n_2(1-p_2)$ are at least 10.`,
    checks: [{ p: 'p₁ = 0.5, n₁ = 100; p₂ = 0.4, n₂ = 100. σ of the difference (4 d.p.)?', hint: '√(0.0025 + 0.0024)', num: 0.07, tol: 0.0005, why: '√0.0049 = 0.07.' }],
    qs: [
      {
        stem: 'Why do the variances add in σ for a difference of proportions?',
        opts: [['The samples are independent, and variances add for differences', 'Correct.'], ['Because p₁ > p₂', 'No.'], ['They do not; they subtract', 'Variances never subtract here.'], ['To make the formula symmetric', 'No.']],
        sol: 'Var(X − Y) = Var X + Var Y for independent X, Y.',
        concept: 'Variance of a difference',
      },
    ],
  },
  {
    id: 'stats-u5-5-7',
    title: 'Sampling Distribution of x̄',
    core: r`For an SRS of size $n$ from a population with mean $\mu$ and SD $\sigma$:
$$\mu_{\bar x}=\mu,\qquad\sigma_{\bar x}=\frac{\sigma}{\sqrt n}.$$
Shape: exactly normal if the population is normal; approximately normal for large $n$ ($n\ge30$) by the **Central Limit Theorem**; otherwise it resembles the population's shape.`,
    checks: [{ p: 'σ = 12, n = 36. σ of x̄?', hint: '12/6', num: 2, tol: 0, why: '2.' }],
    qs: [
      {
        stem: 'Battery life: μ = 40 h, σ = 6 h. For n = 36, P(x̄ < 38) (3 d.p.)?',
        skill: 'application',
        num: 0.023,
        tol: 0.002,
        sol: 'σ_x̄ = 1; z = −2; P ≈ 0.023 (CLT since n = 36).',
        concept: 'Sampling distribution of the mean',
      },
    ],
  },
  {
    id: 'stats-u5-5-8',
    title: 'Sampling Distribution of x̄₁ − x̄₂',
    core: r`For independent random samples:
$$\mu_{\bar x_1-\bar x_2}=\mu_1-\mu_2,\qquad\sigma_{\bar x_1-\bar x_2}=\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}.$$
Normal if both populations are normal or both samples are large (CLT).`,
    checks: [{ p: 'σ₁ = 6, n₁ = 9; σ₂ = 8, n₂ = 16. σ of the difference?', hint: '√(4 + 4)', num: 2.828, tol: 0.002, why: '√8 ≈ 2.828.' }],
    qs: [
      {
        stem: 'μ₁ − μ₂ = 3 and σ of the difference is 2 (normal). P(x̄₁ − x̄₂ < 0) (3 d.p.)?',
        skill: 'application',
        num: 0.067,
        tol: 0.002,
        sol: 'z = −1.5; P ≈ 0.067.',
        concept: 'Difference of means',
      },
    ],
  },

  /* ---------------- Unit 6: Proportions ---------------- */
  {
    id: 'stats-u6-6-1',
    title: 'Why Be Normal?',
    core: r`Inference uses the sampling distribution to judge how surprising a statistic is. When $\hat p$ is approximately normal (large counts), we can use $z$-scores to measure how many standard errors a statistic is from a claimed value, and to build intervals of plausible values.

The **standard error** $SE_{\hat p}=\sqrt{\hat p(1-\hat p)/n}$ estimates $\sigma_{\hat p}$ from data when $p$ is unknown.`,
    checks: [{ p: 'p̂ = 0.6, n = 150. SE? (3 d.p.)', hint: '√(0.24/150)', num: 0.04, tol: 0.001, why: '0.04.' }],
    qs: [
      {
        stem: 'Standard error differs from standard deviation of p̂ in that it',
        opts: [['Uses p̂ in place of the unknown p', 'Correct.'], ['Is always larger', 'No.'], ['Ignores sample size', 'No.'], ['Applies only to means', 'No.']],
        sol: 'SE is an estimate of σ computed from the sample.',
        concept: 'Standard error',
      },
    ],
  },
  {
    id: 'stats-u6-6-3',
    title: 'Justifying Claims with a CI for p',
    core: r`A confidence interval gives plausible values of $p$. To evaluate a claim:
- If the claimed value is **outside** the interval, there is convincing evidence against it.
- If it is **inside**, it is plausible; we do **not** prove it is true.

Interpret the **confidence level**: in repeated sampling, about 95% of intervals made this way capture $p$. It is not the probability that this particular interval contains $p$.

Higher confidence → wider interval; larger $n$ → narrower interval.`,
    checks: [{
      p: 'A 95% CI for p is (0.42, 0.51). The claim "p = 0.55" is',
      hint: 'Inside or outside?',
      choices: ['Not plausible', 'Plausible', 'Proven false', 'Proven true'],
      correct: 0,
      why: '0.55 is outside the interval; there is convincing evidence against it, but nothing is "proven".',
    }],
    qs: [
      {
        stem: 'To halve the margin of error (same confidence), the sample size must be',
        opts: [['Multiplied by 4', 'Correct: ME ∝ 1/√n.'], ['Doubled', 'That reduces ME by a factor √2.'], ['Halved', 'Wrong direction.'], ['Squared', 'No.']],
        sol: 'ME ∝ 1/√n, so halving ME needs 4n.',
        concept: 'Margin of error and n',
      },
    ],
  },
  {
    id: 'stats-u6-6-4',
    title: 'Setting Up a Test for p',
    core: r`A significance test assesses evidence against a claim.
- **Null hypothesis** $H_0: p=p_0$ (no effect / status quo).
- **Alternative** $H_a: p>p_0$, $p<p_0$, or $p\ne p_0$, decided **before** seeing data.

Hypotheses are about parameters, never statistics. Conditions: random sample, 10% condition, and large counts **using $p_0$**: $np_0\ge10$ and $n(1-p_0)\ge10$.`,
    checks: [{
      p: 'A company claims 90% satisfaction; you suspect it is lower. Hₐ?',
      hint: 'Direction of suspicion.',
      choices: ['p < 0.9', 'p > 0.9', 'p ≠ 0.9', 'p̂ < 0.9'],
      correct: 0,
      why: 'Hypotheses use parameters; the suspicion is "lower".',
    }],
    qs: [
      {
        stem: 'Which is a correctly written null hypothesis?',
        opts: [['H₀: p = 0.5', 'Correct.'], ['H₀: p̂ = 0.5', 'Statistic, not parameter.'], ['H₀: p > 0.5', 'Null uses equality.'], ['H₀: x̄ = 0.5', 'Wrong parameter and statistic.']],
        sol: 'The null states a specific parameter value.',
        concept: 'Writing hypotheses',
      },
    ],
  },
  {
    id: 'stats-u6-6-5',
    title: 'Interpreting p-Values',
    core: r`The test statistic is $z=\dfrac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}$.

The **p-value** is the probability, **assuming $H_0$ is true**, of getting a statistic at least as extreme as the one observed (in the direction of $H_a$). Small p-value → the observed result would be unusual if $H_0$ were true → evidence for $H_a$.

It is **not** the probability that $H_0$ is true.`,
    checks: [{ p: 'p₀ = 0.5, n = 100, p̂ = 0.58. z = ?', hint: '0.08/0.05', num: 1.6, tol: 0.001, why: 'SE = √(0.25/100) = 0.05.' }],
    qs: [
      {
        stem: 'A p-value of 0.03 means',
        opts: [['If H₀ were true, a result this extreme would happen about 3% of the time', 'Correct.'], ['There is a 3% chance H₀ is true', 'Common misconception.'], ['There is a 97% chance Hₐ is true', 'No.'], ['The effect is 3%', 'No.']],
        sol: 'p-values are computed assuming H₀.',
        concept: 'Meaning of a p-value',
        mis: 'Treating the p-value as P(H₀ true).',
      },
    ],
  },
  {
    id: 'stats-u6-6-6',
    title: 'Concluding a Test for p',
    core: r`Compare the p-value with the **significance level** $\alpha$ (chosen in advance, often 0.05):
- p-value $\le\alpha$: **reject $H_0$**; there is convincing evidence for $H_a$.
- p-value $>\alpha$: **fail to reject $H_0$**; there is not convincing evidence for $H_a$.

Never "accept $H_0$". Conclusions must be in context and refer to the parameter.`,
    checks: [{
      p: 'α = 0.05, p-value = 0.12. Conclusion?',
      hint: 'Compare.',
      choices: ['Fail to reject H₀: not convincing evidence for Hₐ', 'Reject H₀', 'Accept H₀', 'H₀ is true'],
      correct: 0,
      why: '0.12 > 0.05.',
    }],
    qs: [
      {
        stem: 'Failing to reject H₀ means',
        opts: [['The data do not give convincing evidence against H₀', 'Correct.'], ['H₀ is proven true', 'Absence of evidence is not proof.'], ['Hₐ is false', 'No.'], ['The test was done wrongly', 'No.']],
        sol: 'We lack evidence; we do not confirm H₀.',
        concept: 'Language of conclusions',
      },
    ],
  },
  {
    id: 'stats-u6-6-7',
    title: 'Errors in Tests',
    core: r`| | $H_0$ true | $H_0$ false |
|---|---|---|
| Reject $H_0$ | **Type I error** (prob. $\alpha$) | Correct (**power**) |
| Fail to reject | Correct | **Type II error** (prob. $\beta$) |

Power $=1-\beta$ = probability of detecting a real effect. Power increases with larger $n$, larger $\alpha$, and a true parameter farther from $p_0$. Lowering $\alpha$ reduces Type I errors but increases Type II errors.`,
    checks: [{
      p: 'A drug actually works, but the test fails to reject H₀: "no effect". This is',
      hint: 'H₀ is false but not rejected.',
      choices: ['A Type II error', 'A Type I error', 'Correct decision', 'Power'],
      correct: 0,
      why: 'Missing a real effect is Type II.',
    }],
    qs: [
      {
        stem: 'Which increases the power of a test?',
        opts: [['Increasing the sample size', 'Correct.'], ['Decreasing α', 'That lowers power.'], ['Using a biased sample', 'No.'], ['Moving the true p closer to p₀', 'That lowers power.']],
        sol: 'Larger n reduces SE, making real differences easier to detect.',
        concept: 'Power',
      },
    ],
  },
  {
    id: 'stats-u6-6-8',
    title: 'CI for a Difference of Proportions',
    core: r`$$(\hat p_1-\hat p_2)\pm z^*\sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1}+\frac{\hat p_2(1-\hat p_2)}{n_2}}$$
Conditions: independent random samples (or random assignment), 10% condition for each, and at least 10 successes and failures in each sample.`,
    checks: [{ p: 'p̂₁ = 0.6 (n = 100), p̂₂ = 0.5 (n = 100). SE of the difference (4 d.p.)?', hint: '√(0.0024 + 0.0025)', num: 0.07, tol: 0.0005, why: '√0.0049 = 0.07.' }],
    qs: [
      {
        stem: 'Using the SE of 0.07 and p̂₁ − p̂₂ = 0.10, what is the upper end of the 95% CI (3 d.p.)?',
        skill: 'application',
        num: 0.237,
        tol: 0.002,
        sol: '0.10 + 1.96·0.07 = 0.2372.',
        concept: 'Two-proportion interval',
      },
    ],
  },
  {
    id: 'stats-u6-6-9',
    title: 'Claims from a CI for p₁ − p₂',
    core: r`If a CI for $p_1-p_2$ contains **0**, "no difference" is plausible. If it lies entirely above 0, there is convincing evidence $p_1>p_2$; entirely below 0, $p_1<p_2$.

Interpret: "We are 95% confident that the interval from 0.02 to 0.18 captures the true difference in the proportion of… (group 1 minus group 2)."`,
    checks: [{
      p: 'A 95% CI for p₁ − p₂ is (−0.04, 0.12). Conclusion?',
      hint: 'Does it contain 0?',
      choices: ['No convincing evidence of a difference', 'p₁ > p₂', 'p₁ < p₂', 'p₁ = p₂ is proven'],
      correct: 0,
      why: '0 is in the interval.',
    }],
    qs: [
      {
        stem: 'A 95% CI for p_new − p_old is (0.03, 0.11). This suggests',
        opts: [['The new method has a higher success proportion', 'Correct: all values > 0.'], ['No difference', '0 is not in the interval.'], ['The old method is better', 'Wrong direction.'], ['The difference is exactly 0.07', 'The interval gives plausible values.']],
        sol: 'Entire interval above 0.',
        concept: 'Using a CI for a difference',
      },
    ],
  },
  {
    id: 'stats-u6-6-10',
    title: 'Setting Up a Two-Proportion Test',
    core: r`$H_0:p_1-p_2=0$ (equivalently $p_1=p_2$) and $H_a:p_1-p_2>0$, $<0$, or $\ne0$.

Because $H_0$ says the proportions are equal, the SE uses the **pooled** proportion:
$$\hat p_c=\frac{X_1+X_2}{n_1+n_2}.$$
Large counts are checked with $\hat p_c$: $n_1\hat p_c$, $n_1(1-\hat p_c)$, $n_2\hat p_c$, $n_2(1-\hat p_c)$ all ≥ 10.`,
    checks: [{ p: '30 of 100 and 50 of 150 successes. Pooled proportion? (3 d.p.)', hint: '80/250', num: 0.32, tol: 0.001, why: '0.32.' }],
    qs: [
      {
        stem: 'Why pool in a two-proportion z-test but not in the CI?',
        opts: [['The test assumes p₁ = p₂ under H₀; the CI makes no such assumption', 'Correct.'], ['Pooling is always more accurate', 'Not when p₁ ≠ p₂.'], ['CIs require larger samples', 'No.'], ['Pooling is only for means', 'No.']],
        sol: 'H₀ gives one common p to estimate.',
        concept: 'Pooled proportion',
      },
    ],
  },
  {
    id: 'stats-u6-6-11',
    title: 'Carrying Out a Two-Proportion Test',
    core: r`$$z=\frac{(\hat p_1-\hat p_2)-0}{\sqrt{\hat p_c(1-\hat p_c)\left(\frac1{n_1}+\frac1{n_2}\right)}}$$
Find the p-value from the standard normal, compare with $\alpha$, and conclude in context. In an experiment with random assignment, a significant result supports a causal conclusion.`,
    checks: [{ p: 'p̂₁ − p̂₂ = 0.06, pooled SE = 0.03. z?', hint: '0.06/0.03', num: 2, tol: 0, why: '2.' }],
    qs: [
      {
        stem: 'z = 2.0 for Hₐ: p₁ > p₂. p-value (3 d.p.)?',
        skill: 'application',
        num: 0.023,
        tol: 0.002,
        sol: 'P(Z ≥ 2) ≈ 0.0228.',
        concept: 'One-sided p-value',
      },
    ],
  },

  /* ---------------- Unit 7: Means ---------------- */
  {
    id: 'stats-u7-7-1',
    title: 'Should I Worry About Error?',
    core: r`When $\sigma$ is unknown (almost always), we estimate it with $s$ and use the **$t$ distribution** instead of $z$. $t$ distributions are symmetric and bell-shaped but with heavier tails, indexed by **degrees of freedom** $df=n-1$. As $df$ grows, $t$ approaches the standard normal.

Heavier tails mean $t^*>z^*$ for the same confidence, so intervals are wider to account for the extra uncertainty in $s$.`,
    checks: [{
      p: 'Compared with z* = 1.96, the 95% t* with df = 10 is',
      hint: 'Heavier tails.',
      choices: ['Larger', 'Smaller', 'Equal', 'Negative'],
      correct: 0,
      why: 't* ≈ 2.228.',
    }],
    qs: [
      {
        stem: 'As degrees of freedom increase, the t distribution',
        opts: [['Approaches the standard normal', 'Correct.'], ['Becomes more spread out', 'Less spread.'], ['Becomes skewed', 'Stays symmetric.'], ['Shifts right', 'Centre stays 0.']],
        sol: 's becomes a better estimate of σ.',
        concept: 't distributions',
      },
    ],
  },
  {
    id: 'stats-u7-7-2',
    title: 'CI for a Population Mean',
    core: r`$$\bar x\pm t^*\frac{s}{\sqrt n},\quad df=n-1.$$
Conditions: random sample; 10% condition; **normal/large sample**: population normal, or $n\ge30$, or (for small $n$) a graph of the data shows no strong skew or outliers.`,
    checks: [{ p: 'x̄ = 50, s = 8, n = 16, t* = 2.131. Margin of error? (3 d.p.)', hint: '2.131 · 8/4', num: 4.262, tol: 0.002, why: '2.131·2.' }],
    qs: [
      {
        stem: 'For n = 12, the normal condition for a t-interval is checked by',
        opts: [['A dotplot/boxplot of the sample showing no strong skew or outliers', 'Correct.'], ['n ≥ 30', 'n is only 12.'], ['np ≥ 10', 'That is for proportions.'], ['Nothing', 'It must be checked.']],
        sol: 'Small samples need evidence the population is roughly normal.',
        concept: 'Conditions for t procedures',
      },
    ],
  },
  {
    id: 'stats-u7-7-3',
    title: 'Claims from a CI for μ',
    core: r`As with proportions: a claimed $\mu_0$ outside the interval is not plausible; inside, it is plausible. Interpret in context: "We are 95% confident that the interval from 4.2 to 5.8 hours captures the true mean…".

A CI is about the **mean**, not individual values: it does not say 95% of individuals fall in it.`,
    checks: [{
      p: 'A 95% CI for mean sleep is (6.8, 7.4) h. Which is correct?',
      hint: 'Mean vs individuals.',
      choices: ['It is plausible that the mean is 7 h', '95% of students sleep between 6.8 and 7.4 h', 'The mean is definitely 7.1 h', 'The sample mean is in the interval 95% of the time'],
      correct: 0,
      why: 'The CI concerns the population mean.',
    }],
    qs: [
      {
        stem: 'A 95% CI for μ is (12.1, 13.9). Is μ = 14 plausible?',
        opts: [['No: 14 is outside the interval', 'Correct.'], ['Yes: it is close', 'Outside the interval.'], ['Yes: CIs are approximate', 'No.'], ['Cannot tell', 'You can.']],
        sol: '14 is not in the interval of plausible values.',
        concept: 'Using a CI to evaluate a claim',
      },
    ],
  },
  {
    id: 'stats-u7-7-4',
    title: 'Setting Up a Test for μ',
    core: r`$H_0:\mu=\mu_0$, $H_a:\mu>\mu_0$, $\mu<\mu_0$ or $\mu\ne\mu_0$.

Conditions: random, 10%, normal/large sample (as for the interval). For **paired data** (before/after on the same subjects), take differences first and do a one-sample test on $\mu_{\text{diff}}$.`,
    checks: [{
      p: 'Each student is tested before and after tutoring. The right procedure is',
      hint: 'Same subjects twice.',
      choices: ['Paired t-test on the differences', 'Two-sample t-test', 'z-test for proportions', 'Chi-square test'],
      correct: 0,
      why: 'The data are paired.',
    }],
    qs: [
      {
        stem: 'A bottler claims a mean of 500 mL. You think bottles are underfilled. Hₐ?',
        opts: [['μ < 500', 'Correct.'], ['μ > 500', 'Wrong direction.'], ['x̄ < 500', 'Parameter, not statistic.'], ['μ ≠ 500', 'Your suspicion has a direction.']],
        sol: 'Underfilled ⟹ μ < 500.',
        concept: 'Hypotheses for a mean',
      },
    ],
  },
  {
    id: 'stats-u7-7-5',
    title: 'Carrying Out a Test for μ',
    core: r`$$t=\frac{\bar x-\mu_0}{s/\sqrt n},\quad df=n-1.$$
Find the p-value from the $t$ distribution (tcdf), compare with $\alpha$, conclude in context.`,
    checks: [{ p: 'x̄ = 52, μ₀ = 50, s = 6, n = 36. t?', hint: '2/(6/6)', num: 2, tol: 0, why: 'SE = 1, so t = 2.' }],
    qs: [
      {
        stem: 't = 2.0, df = 35, Hₐ: μ > 50. Which is the best approximation of the p-value?',
        opts: [['About 0.027', 'Correct.'], ['About 0.05', 'Too large.'], ['About 0.0228', 'That is the normal value; t gives slightly more.'], ['About 0.5', 'No.']],
        sol: 'tcdf(2, ∞, 35) ≈ 0.027.',
        concept: 't-test p-values',
      },
    ],
  },
  {
    id: 'stats-u7-7-6',
    title: 'CI for a Difference of Two Means',
    core: r`$$(\bar x_1-\bar x_2)\pm t^*\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}.$$
Use technology's df (Welch) or the conservative $df=\min(n_1,n_2)-1$. Conditions for both samples: random/independent, 10%, normal/large. Do not use this for paired data.`,
    checks: [{ p: 's₁ = 6, n₁ = 36; s₂ = 8, n₂ = 64. SE? (3 d.p.)', hint: '√(1 + 1)', num: 1.414, tol: 0.002, why: '√2.' }],
    qs: [
      {
        stem: 'Conservative df for samples of size 15 and 22?',
        skill: 'application',
        num: 14,
        tol: 0,
        sol: 'min(15, 22) − 1 = 14.',
        concept: 'Degrees of freedom',
      },
    ],
  },
  {
    id: 'stats-u7-7-7',
    title: 'Claims from a CI for μ₁ − μ₂',
    core: r`If 0 is in the interval, "no difference in means" is plausible. If the whole interval is above (or below) 0, there is convincing evidence that $\mu_1>\mu_2$ (or $<$). State the order of subtraction when interpreting.`,
    checks: [{
      p: 'A 95% CI for μ_A − μ_B is (−5.1, −1.3). Conclusion?',
      hint: 'Sign of the interval.',
      choices: ['μ_A < μ_B', 'μ_A > μ_B', 'No difference', 'Cannot tell'],
      correct: 0,
      why: 'All plausible differences are negative.',
    }],
    qs: [
      {
        stem: 'A CI for μ₁ − μ₂ is (−2, 6). Which statement is correct?',
        opts: [['A difference of 0 is plausible', 'Correct.'], ['μ₁ > μ₂', 'Interval includes negative values.'], ['μ₁ − μ₂ = 2', 'That is the centre, not a certainty.'], ['The samples were paired', 'Unrelated.']],
        sol: '0 lies inside the interval.',
        concept: 'Interpreting difference intervals',
      },
    ],
  },
  {
    id: 'stats-u7-7-8',
    title: 'Setting Up a Two-Sample t-Test',
    core: r`$H_0:\mu_1-\mu_2=0$; $H_a:\mu_1-\mu_2>0$, $<0$ or $\ne0$. Define both parameters in context ("$\mu_1$ = true mean reaction time for…").

Check conditions for **both** groups. Decide paired vs two-sample: two-sample needs two independent groups; paired data come from the same or matched subjects.`,
    checks: [{
      p: 'Comparing mean heights of randomly chosen boys and girls in a school. Procedure?',
      hint: 'Independent groups.',
      choices: ['Two-sample t-test', 'Paired t-test', 'One-sample t-test', 'Two-proportion z-test'],
      correct: 0,
      why: 'Two independent samples, quantitative response.',
    }],
    qs: [
      {
        stem: 'Twins are split, one to each diet. Mean weight loss is compared. Procedure?',
        opts: [['Paired t-test', 'Correct: matched pairs.'], ['Two-sample t-test', 'The twins are not independent.'], ['Chi-square', 'Response is quantitative.'], ['z-test for proportions', 'No.']],
        sol: 'Matched twins form natural pairs.',
        concept: 'Paired vs two-sample',
      },
    ],
  },
  {
    id: 'stats-u7-7-9',
    title: 'Carrying Out a Two-Sample t-Test',
    core: r`$$t=\frac{(\bar x_1-\bar x_2)-0}{\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}}$$
with technology df. Find the p-value, compare with $\alpha$, conclude in context. In an experiment, a significant result supports causation.`,
    checks: [{ p: 'x̄₁ − x̄₂ = 3, SE = 1.2. t?', hint: '3/1.2', num: 2.5, tol: 0.001, why: '2.5.' }],
    qs: [
      {
        stem: 'A two-sample test gives p = 0.004 at α = 0.01 in a randomised experiment. Conclusion?',
        opts: [['Convincing evidence that the treatment changes the mean response', 'Correct.'], ['No evidence of a difference', 'p < α.'], ['The treatment works for everyone', 'Generalisation is limited.'], ['Fail to reject H₀', 'p < α.']],
        sol: 'Reject H₀; random assignment supports a causal conclusion.',
        concept: 'Concluding a two-sample test',
      },
    ],
  },
  {
    id: 'stats-u7-7-10',
    title: 'Selecting an Inference Procedure',
    core: r`Ask:
1. **Proportion or mean?** Categorical → $p$ (z). Quantitative → $\mu$ (t).
2. **One sample, two samples, or paired?**
3. **Estimate (CI) or test a claim?**

Then follow the four steps: **State** (parameter, hypotheses/level), **Plan** (procedure, conditions), **Do** (calculate), **Conclude** (in context).`,
    checks: [{
      p: 'Is the mean time to complete a puzzle different for adults and children (random samples)? Procedure?',
      hint: 'Quantitative, two independent groups, testing.',
      choices: ['Two-sample t-test', 'Paired t-test', 'Two-proportion z-test', 'One-sample t-interval'],
      correct: 0,
      why: 'Means, two groups, a test.',
    }],
    qs: [
      {
        stem: 'Estimate the proportion of students who own a bike. Procedure?',
        opts: [['One-proportion z-interval', 'Correct.'], ['One-sample t-interval', 'Categorical data.'], ['Two-proportion z-test', 'One group, estimation.'], ['Chi-square test', 'No.']],
        sol: 'Categorical, one sample, estimate.',
        concept: 'Choosing a procedure',
      },
    ],
  },

  /* ---------------- Unit 8: Chi-square ---------------- */
  {
    id: 'stats-u8-8-1',
    title: 'Are My Results Unexpected?',
    core: r`For categorical variables with several categories, compare **observed** counts with **expected** counts under a hypothesis. The chi-square statistic totals the standardised squared differences:
$$\chi^2=\sum\frac{(O-E)^2}{E}.$$
Large $\chi^2$ means observed counts are far from expected. $\chi^2$ distributions are skewed right and depend on degrees of freedom.`,
    checks: [{ p: 'Observed 30, expected 25. Contribution to χ²?', hint: '25/25', num: 1, tol: 0, why: '(5)²/25 = 1.' }],
    qs: [
      {
        stem: 'χ² is always',
        opts: [['Non-negative', 'Correct: sum of squares over positive E.'], ['Between −1 and 1', 'No.'], ['Normally distributed', 'Skewed right.'], ['Equal to the sample size', 'No.']],
        sol: 'Each term is a square divided by a positive number.',
        concept: 'Chi-square statistic',
      },
    ],
  },
  {
    id: 'stats-u8-8-2',
    title: 'Setting Up a Goodness-of-Fit Test',
    core: r`Tests whether one categorical variable's distribution matches a claimed distribution.
- $H_0$: the claimed proportions are correct; $H_a$: at least one is not.
- Expected count $=n\times$ claimed proportion.
- Conditions: random, 10%, **all expected counts ≥ 5**.
- $df=$ (number of categories) $-1$.`,
    checks: [{ p: 'A die is rolled 120 times to test fairness. Expected count per face?', hint: '120/6', num: 20, tol: 0, why: '20.' }],
    qs: [
      {
        stem: 'A GOF test with 5 categories has df =',
        skill: 'application',
        num: 4,
        tol: 0,
        sol: '5 − 1.',
        concept: 'df for GOF',
      },
    ],
  },
  {
    id: 'stats-u8-8-3',
    title: 'Carrying Out a Goodness-of-Fit Test',
    core: r`Compute $\chi^2=\sum\frac{(O-E)^2}{E}$, find the p-value $P(\chi^2_{df}\ge\text{value})$, compare with $\alpha$, conclude in context. If significant, look at the largest contributions to see which categories differ most from expected.`,
    checks: [{ p: 'Observed 18, 22, 20; expected 20 each. χ²?', hint: '(4 + 4 + 0)/20', num: 0.4, tol: 0.001, why: '0.4.' }],
    qs: [
      {
        stem: 'χ² = 0.4 with df = 2. Conclusion at α = 0.05?',
        opts: [['Fail to reject H₀: no convincing evidence the distribution differs', 'Correct: p ≈ 0.82.'], ['Reject H₀', 'p is large.'], ['Accept H₀', 'Never accept.'], ['The test is invalid', 'Conditions met.']],
        sol: 'p-value ≈ 0.82 > 0.05.',
        concept: 'Concluding a GOF test',
      },
    ],
  },
  {
    id: 'stats-u8-8-4',
    title: 'Expected Counts in Two-Way Tables',
    core: r`Under the null hypothesis (no association / same distribution), the expected count in each cell is
$$E=\frac{(\text{row total})(\text{column total})}{\text{grand total}}.$$
Degrees of freedom: $(r-1)(c-1)$.`,
    checks: [{ p: 'Row total 40, column total 30, grand total 120. Expected count?', hint: '40·30/120', num: 10, tol: 0, why: '10.' }],
    qs: [
      {
        stem: 'A 3 × 4 two-way table has df =',
        skill: 'application',
        num: 6,
        tol: 0,
        sol: '(3 − 1)(4 − 1).',
        concept: 'df for two-way tables',
      },
    ],
  },
  {
    id: 'stats-u8-8-5',
    title: 'Homogeneity or Independence?',
    core: r`Both use the same calculation; they differ in design and hypotheses:
- **Homogeneity**: separate random samples from several populations, one categorical variable. $H_0$: the distribution is the same in every population.
- **Independence**: one random sample, two categorical variables. $H_0$: the variables are independent (no association).

Conditions: random, 10%, all expected counts ≥ 5.`,
    checks: [{
      p: 'One random sample of 500 adults is classified by age group and preferred news source. Test?',
      hint: 'One sample, two variables.',
      choices: ['Independence', 'Homogeneity', 'Goodness of fit', 'Two-proportion z'],
      correct: 0,
      why: 'One sample, two variables.',
    }],
    qs: [
      {
        stem: 'Separate random samples of 100 students from each of three schools are asked their favourite subject. Test?',
        opts: [['Homogeneity', 'Correct: separate samples, one variable.'], ['Independence', 'There is one variable, three populations.'], ['GOF', 'Comparing populations, not a claimed distribution.'], ['t-test', 'Categorical.']],
        sol: 'Several populations, one categorical variable.',
        concept: 'Choosing a chi-square test',
      },
    ],
  },
  {
    id: 'stats-u8-8-6',
    title: 'Carrying Out a Chi-Square Test for Two-Way Tables',
    core: r`Compute expected counts, check they are ≥ 5, compute $\chi^2$ with $df=(r-1)(c-1)$, find the p-value, and conclude in context. If significant, compare observed and expected in the cells with the largest contributions to describe the association.`,
    checks: [{ p: 'χ² = 9.2, df = 2. Is p < 0.05? Enter 1 for yes, 0 for no.', hint: 'Critical value for df = 2 at 0.05 is 5.99.', num: 1, tol: 0, why: 'p ≈ 0.010.' }],
    qs: [
      {
        stem: 'After rejecting H₀ in a test of independence, the best next step is to',
        opts: [['Look at which cells contribute most to χ²', 'Correct.'], ['Conclude one variable causes the other', 'Observational: association only.'], ['Accept Hₐ as proven', 'No.'], ['Rerun with a smaller α', 'No.']],
        sol: 'Large contributions show where observed and expected differ.',
        concept: 'Follow-up analysis',
      },
    ],
  },
  {
    id: 'stats-u8-8-7',
    title: 'Selecting a Procedure for Categorical Data',
    core: r`- One proportion → one-proportion z.
- Two proportions → two-proportion z.
- One variable, several categories vs a claim → $\chi^2$ GOF.
- Several populations, one variable → $\chi^2$ homogeneity.
- One sample, two variables → $\chi^2$ independence.`,
    checks: [{
      p: 'Is the distribution of M&M colours in a bag consistent with the company\'s stated percentages?',
      hint: 'One variable vs a claim.',
      choices: ['χ² goodness of fit', 'χ² independence', 'Two-proportion z', 'One-sample t'],
      correct: 0,
      why: 'One categorical variable against claimed proportions.',
    }],
    qs: [
      {
        stem: 'Comparing the proportion of left-handers in two schools (two categories only). Procedures that work:',
        opts: [['Two-proportion z-test (or χ² homogeneity on a 2×2 table)', 'Correct: equivalent for two categories.'], ['χ² GOF only', 'Two populations.'], ['Paired t-test', 'Categorical data.'], ['Linear regression t-test', 'No.']],
        sol: 'For 2×2 tables, χ² = z².',
        concept: 'Choosing categorical procedures',
      },
    ],
  },

  /* ---------------- Unit 9: Slopes ---------------- */
  {
    id: 'stats-u9-9-1',
    title: 'Do Those Points Align?',
    core: r`The sample regression line $\hat y=a+bx$ estimates a population line $\mu_y=\alpha+\beta x$. The slope $b$ varies from sample to sample; its sampling distribution has mean $\beta$ and standard error
$$SE_b=\frac{s}{s_x\sqrt{n-1}},$$
where $s$ is the residual standard deviation.`,
    checks: [{
      p: 'The parameter estimated by the sample slope b is',
      hint: 'Greek letter.',
      choices: ['β', 'r', 'α', 'ŷ'],
      correct: 0,
      why: 'β is the population slope.',
    }],
    qs: [
      {
        stem: 'Which makes SE_b smaller?',
        opts: [['Spreading out the x-values more', 'Correct: larger sₓ.'], ['More scatter around the line', 'Larger s increases SE.'], ['Fewer observations', 'Smaller n increases SE.'], ['A larger intercept', 'Irrelevant.']],
        sol: 'SE_b = s/(sₓ√(n − 1)).',
        concept: 'Standard error of the slope',
      },
    ],
  },
  {
    id: 'stats-u9-9-2',
    title: 'CI for the Slope',
    core: r`$$b\pm t^*SE_b,\quad df=n-2.$$
Conditions (**LINER**): **L**inear (residual plot shows no pattern), **I**ndependent (random; 10%), **N**ormal residuals (no strong skew/outliers), **E**qual SD (residual spread roughly constant), **R**andom.`,
    checks: [{ p: 'n = 20. df for slope inference?', hint: 'n − 2', num: 18, tol: 0, why: '18.' }],
    qs: [
      {
        stem: 'b = 2.4, SE_b = 0.5, t* = 2.101. Lower end of the CI (3 d.p.)?',
        skill: 'application',
        num: 1.35,
        tol: 0.002,
        sol: '2.4 − 2.101·0.5 = 1.3495.',
        concept: 'CI for slope',
      },
    ],
  },
  {
    id: 'stats-u9-9-3',
    title: 'Claims about the Slope from a CI',
    core: r`If 0 is in the interval for $\beta$, "no linear relationship" is plausible. If the interval is entirely positive (negative), there is convincing evidence of a positive (negative) linear relationship.

Interpret: "We are 95% confident that the interval from 1.3 to 3.5 captures the slope of the population regression line relating…; i.e. for each additional hour, mean score increases by between 1.3 and 3.5 points."`,
    checks: [{
      p: 'A 95% CI for β is (−0.8, 0.3). Conclusion?',
      hint: 'Contains 0?',
      choices: ['No convincing evidence of a linear relationship', 'Positive relationship', 'Negative relationship', 'β = 0 proven'],
      correct: 0,
      why: '0 lies inside.',
    }],
    qs: [
      {
        stem: 'A 99% CI for β is (0.4, 1.2). What does this suggest?',
        opts: [['Convincing evidence of a positive linear relationship', 'Correct.'], ['No relationship', '0 is outside.'], ['A negative relationship', 'All positive.'], ['r = 0.8', 'Not given.']],
        sol: 'All plausible slopes are positive.',
        concept: 'Interpreting a slope interval',
      },
    ],
  },
  {
    id: 'stats-u9-9-4',
    title: 'Setting Up a Test for the Slope',
    core: r`$H_0:\beta=0$ (no linear relationship between $x$ and $y$ in the population). $H_a:\beta>0$, $\beta<0$ or $\beta\ne0$. Define $\beta$ in context. Check LINER conditions using the scatterplot, residual plot and a graph of residuals.`,
    checks: [{
      p: 'The residual plot fans out as x increases. Which condition is violated?',
      hint: 'LINER.',
      choices: ['Equal SD', 'Linear', 'Normal', 'Random'],
      correct: 0,
      why: 'Spread of residuals changes with x.',
    }],
    qs: [
      {
        stem: 'The null hypothesis in a test for slope is usually',
        opts: [['β = 0', 'Correct.'], ['b = 0', 'Statistic.'], ['r = 1', 'No.'], ['α = 0', 'That is the intercept.']],
        sol: 'No linear relationship in the population.',
        concept: 'Hypotheses for slope',
      },
    ],
  },
  {
    id: 'stats-u9-9-5',
    title: 'Carrying Out a Test for the Slope',
    core: r`$$t=\frac{b-0}{SE_b},\quad df=n-2.$$
Computer output gives $b$, $SE_b$, $t$ and a two-sided p-value in the row for the explanatory variable. For a one-sided $H_a$, halve the two-sided p-value (if $b$ is in the right direction).`,
    checks: [{ p: 'b = 1.5, SE_b = 0.6. t?', hint: '1.5/0.6', num: 2.5, tol: 0.001, why: '2.5.' }],
    qs: [
      {
        stem: 'Computer output gives two-sided p = 0.08 for the slope, b > 0, and Hₐ: β > 0. One-sided p-value?',
        skill: 'application',
        num: 0.04,
        tol: 0.001,
        sol: '0.08/2 = 0.04.',
        concept: 'One-sided p-value from output',
      },
    ],
  },
  {
    id: 'stats-u9-9-6',
    title: 'Selecting a Procedure (all units)',
    core: r`| Data | Question | Procedure |
|---|---|---|
| One categorical (2 outcomes) | estimate/test $p$ | 1-prop z |
| Two groups, categorical | compare $p_1,p_2$ | 2-prop z |
| One quantitative | estimate/test $\mu$ | 1-sample t |
| Paired quantitative | mean difference | paired t |
| Two groups, quantitative | compare $\mu_1,\mu_2$ | 2-sample t |
| Categorical, many categories | fit/association | $\chi^2$ |
| Two quantitative | relationship slope | t for $\beta$ |`,
    checks: [{
      p: 'Does study time predict exam score? (random sample, two quantitative variables) Procedure?',
      hint: 'Relationship between two quantitative variables.',
      choices: ['t-test for slope', 'Two-sample t-test', 'χ² independence', 'Paired t-test'],
      correct: 0,
      why: 'Both variables quantitative; inference about β.',
    }],
    qs: [
      {
        stem: 'Is there an association between car colour and accident involvement (one random sample)?',
        opts: [['χ² test for independence', 'Correct.'], ['Two-sample t-test', 'Both categorical.'], ['t-test for slope', 'Not quantitative.'], ['One-proportion z', 'Two variables.']],
        sol: 'Two categorical variables in one sample.',
        concept: 'Choosing a procedure',
      },
    ],
  },
];

import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Mathematical Statistics Units 3–5: intervals, tests and linear models. */
export const msB: NoteSpec[] = [
  {
    id: 'ms-u3-3-1',
    title: 'Pivotal Quantities',
    core: r`A **confidence interval** at level $1-\alpha$ is a random interval $[L,U]$ with $\Pr(L\le\theta\le U)=1-\alpha$ for every $\theta$. The standard way to build one is a **pivot**: a function of the data and $\theta$ whose distribution does not depend on $\theta$.

**Recipe.** Find quantiles $a,b$ of the pivot with $\Pr(a\le Q\le b)=1-\alpha$, then solve $a\le Q(X,\theta)\le b$ for $\theta$.

**Normal mean, $\sigma$ known.** $Q=\frac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1)$ gives $\bar x\pm z_{\alpha/2}\,\sigma/\sqrt n$. With $\bar x=50$, $\sigma=10$, $n=25$ at 95%: $50\pm1.96\cdot2=50\pm3.92$.

**Normal mean, $\sigma$ unknown.** $Q=\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1}$ gives $\bar x\pm t_{\alpha/2,n-1}\,s/\sqrt n$. With $n=9$, $\bar x=20$, $s=6$: $20\pm2.306\cdot2=20\pm4.61$.

**Normal variance.** $Q=(n-1)S^2/\sigma^2\sim\chi^2_{n-1}$ gives
$$\Big[\frac{(n-1)s^2}{\chi^2_{1-\alpha/2}},\ \frac{(n-1)s^2}{\chi^2_{\alpha/2}}\Big].$$
With $n=10$, $s^2=4$: $[36/19.02,\ 36/2.70]=[1.89,\ 13.33]$, not symmetric about 4.

**Uniform endpoint.** $Q=\max X_i/\theta$ has $\Pr(Q\le q)=q^n$, so $[\max x_i,\ \max x_i/\alpha^{1/n}]$ is a $1-\alpha$ interval.

**Interpretation.** The 95% refers to the procedure: over many samples, 95% of the intervals contain $\theta$. A single computed interval either contains it or not.

**Planning.** For half-width $E$ with known $\sigma$: $n\ge(z_{\alpha/2}\sigma/E)^2$.`,
    terms: [
      ['Confidence interval', 'A random interval containing θ with a stated probability.'],
      ['Pivot', 'A function of the data and θ with a distribution free of θ.'],
      ['Confidence level', 'The long-run share of intervals that contain θ.'],
      ['Half-width (margin of error)', 'Half the length of a symmetric interval.'],
      ['Quantile', 'The value below which a given share of a distribution lies.'],
    ],
    math: [
      [r`\bar x\pm z_{\alpha/2}\frac\sigma{\sqrt n},\qquad\bar x\pm t_{\alpha/2,n-1}\frac s{\sqrt n}`, 'Intervals for a normal mean.'],
      [r`\Big[\tfrac{(n-1)s^2}{\chi^2_{1-\alpha/2,n-1}},\ \tfrac{(n-1)s^2}{\chi^2_{\alpha/2,n-1}}\Big]`, 'Interval for a normal variance.'],
    ],
    example: {
      title: 'An interval for a uniform endpoint',
      q: r`A uniform$(0,\theta)$ sample of $n=5$ has maximum 8. Give a 95% interval for $\theta$.`,
      a: r`$\Pr(\max X_i/\theta\ge0.05^{1/5})=0.95$, and $0.05^{1/5}\approx0.549$. So $[8,\ 8/0.549]=[8,\ 14.6]$.`,
    },
    pitfall: ['“There is a 95% probability that μ lies in this particular interval.”', 'μ is fixed. The 95% describes how often the method succeeds over repeated samples, not one computed interval.'],
    extension: ['Reporting results', 'Many journals ask for confidence intervals alongside p-values, because an interval shows both the size of an effect and its uncertainty.'],
    checks: [
      { p: r`What is the half-width of the 95% z-interval with $\sigma=10$, $n=25$?`, hint: r`$1.96\cdot\sigma/\sqrt n$.`, num: 3.92, tol: 0.001, why: r`$1.96\cdot2=3.92$.` },
      { p: r`What is the half-width of the 95% t-interval with $n=9$, $s=6$?`, hint: r`$t_{0.975,8}\approx2.306$.`, num: 4.612, tol: 0.002, why: r`$2.306\cdot2\approx4.61$.` },
    ],
    qs: [
      nq('application', r`What is the upper end of the 95% interval for $\sigma^2$ when $n=10$, $s^2=4$?`, 36 / 2.7003895, 0.01, r`$36/\chi^2_{0.025,9}=36/2.700\approx13.33$.`, 'Variance intervals'),
      nq('application', r`With $\sigma=10$, how large must $n$ be for a 95% half-width of at most 1?`, 385, 0, r`$(1.96\cdot10)^2=384.2$, rounded up to 385.`, 'Sample size'),
      nq('application', r`A uniform$(0,\theta)$ sample of 5 has maximum 8. What is the upper end of the 95% interval?`, 8 / Math.pow(0.05, 0.2), 0.01, r`$8/0.05^{1/5}\approx14.56$.`, 'Uniform pivot'),
      mc('concept', 'What makes Q = (X̄ − μ)/(S/√n) a pivot?', [
        ['Its distribution, t with n − 1 degrees of freedom, does not depend on μ or σ', 'Correct.'],
        ['It does not depend on the data', 'It does.'],
        ['It is always positive', 'It is symmetric about 0.'],
        ['It equals μ', 'No.'],
      ], 'A pivot’s distribution is parameter-free.', 'Pivots'),
      mc('transfer', 'A factory wants the mean fill to within ±0.5 ml at 95%, with σ = 2 ml. How many bottles should it measure?', [
        ['62', 'Correct: (1.96 · 2/0.5)² = 61.5, rounded up.'],
        ['16', 'That ignores the 1.96.'],
        ['8', 'Too few.'],
        ['246', 'That is for ±0.25 ml.'],
      ], 'n ≥ (zσ/E)².', 'Sample size'),
      mc('interpretation', 'The 95% interval for σ² is [1.89, 13.33] while s² = 4. Why is it not centred at 4?', [
        ['The chi-square distribution is skewed, so the interval is too', 'Correct.'],
        ['The computation is wrong', 'It is right.'],
        ['Because σ² is known', 'It is unknown.'],
        ['Because n is large', 'n = 10 is small.'],
      ], 'Skewed pivots give asymmetric intervals.', 'Variance intervals'),
    ],
  },
  {
    id: 'ms-u3-3-2',
    title: 'Asymptotic Intervals',
    core: r`When no exact pivot is available, large-sample normality gives approximate intervals.

**Wald interval.** If $\hat\theta\approx N(\theta,\mathrm{se}^2)$, use $\hat\theta\pm z_{\alpha/2}\,\widehat{\mathrm{se}}$. For a proportion,
$$\hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}n}.$$
With 40 successes in 100: $0.40\pm1.96\cdot0.049=0.40\pm0.096$. For a Poisson mean with $\bar x=4$, $n=100$: $\mathrm{se}=\sqrt{4/100}=0.2$, so $4\pm0.39$.

**Where Wald fails.** For small $n$ or $p$ near 0 or 1 its true coverage can be far below the nominal level. With 0 successes in 20 it gives the interval $[0,0]$, which is absurd.

**Wilson (score) interval.** Invert the test $|\hat p-p|\le z\sqrt{p(1-p)/n}$ instead, solving for $p$. Its centre is
$$\frac{x+z^2/2}{n+z^2},$$
pulled towards $\frac12$: for 40 of 100, 0.4037. Its coverage is much closer to nominal.

**Delta method.** If $\hat\theta\approx N(\theta,\sigma^2/n)$ and $g$ is differentiable,
$$g(\hat\theta)\approx N\big(g(\theta),\ g'(\theta)^2\sigma^2/n\big).$$
Example: the standard error of $\hat p^2$ at $\hat p=0.3$, $n=100$ is $2\hat p\sqrt{\hat p(1-\hat p)/n}=0.6\cdot0.0458\approx0.0275$.

**From the MLE.** In general $\hat\theta\pm z_{\alpha/2}/\sqrt{nI(\hat\theta)}$ is an asymptotic interval.`,
    terms: [
      ['Wald interval', 'Estimate ± z × estimated standard error.'],
      ['Coverage', 'The actual probability that an interval contains the parameter.'],
      ['Wilson (score) interval', 'An interval for p found by inverting the score test.'],
      ['Delta method', 'Var g(θ̂) ≈ g′(θ)² Var θ̂.'],
      ['Nominal level', 'The coverage a method claims, such as 95%.'],
    ],
    math: [
      [r`\hat p\pm z_{\alpha/2}\sqrt{\hat p(1-\hat p)/n}`, 'Wald interval for a proportion.'],
      [r`\operatorname{se}\,g(\hat\theta)\approx|g'(\hat\theta)|\operatorname{se}\hat\theta`, 'Delta method.'],
    ],
    example: {
      title: 'Wilson against Wald',
      q: 'Find the centre of the 95% Wilson interval for 40 successes in 100, and compare with the Wald centre.',
      a: r`$\frac{40+1.92}{100+3.84}\approx0.4037$, against 0.40 for Wald. The shift is small here, but for 0 of 20 it moves the centre to about 0.08 and gives a sensible interval.`,
    },
    pitfall: ['“A 95% Wald interval always covers p 95% of the time.”', 'The 95% is a large-sample approximation. For small n or extreme p, coverage can fall well below 90%.'],
    extension: ['Plus-four rule', 'Adding two successes and two failures before computing a Wald interval (Agresti–Coull) gives coverage close to Wilson’s with simple arithmetic.'],
    checks: [
      { p: 'What is the half-width of the 95% Wald interval for 40 successes in 100?', hint: r`$1.96\sqrt{0.24/100}$.`, num: 0.096, tol: 0.001, why: r`$1.96\cdot0.04899\approx0.0960$.` },
      { p: r`What is the half-width of the 95% Wald interval for a Poisson mean with $\bar x=4$, $n=100$?`, hint: r`$\mathrm{se}=\sqrt{\bar x/n}$.`, num: 0.392, tol: 0.001, why: r`$1.96\cdot0.2=0.392$.` },
    ],
    qs: [
      nq('application', 'What is the width of the 95% Wald interval for 0 successes in 20?', 0, 0, r`$\hat p=0$ gives standard error 0: the interval is $[0,0]$.`, 'Wald failure'),
      nq('application', r`What is the delta-method standard error of $\hat p^2$ at $\hat p=0.3$, $n=100$?`, 0.6 * Math.sqrt(0.0021), 0.0005, r`$2(0.3)\sqrt{0.21/100}\approx0.0275$.`, 'Delta method'),
      nq('application', 'What is the centre of the 95% Wilson interval for 40 successes in 100?', (40 + 1.959964 ** 2 / 2) / (100 + 1.959964 ** 2), 0.0005, r`$\frac{40+1.92}{103.84}\approx0.4037$.`, 'Wilson interval'),
      mc('concept', 'Why does the Wald interval misbehave near p = 0?', [
        ['Its standard error uses p̂, which is near 0, so the interval is too short, and normality is poor', 'Correct.'],
        ['Because z is wrong', 'z is fine.'],
        ['Because n is too large', 'Small n is the problem.'],
        ['It does not', 'It does.'],
      ], 'The estimated standard error is itself unreliable.', 'Wald failure'),
      mc('transfer', 'A rare event occurred 2 times in 50 trials. Which 95% interval would you report?', [
        ['A Wilson (or exact) interval', 'Correct: Wald is unreliable here.'],
        ['The Wald interval, always', 'It undercovers for small counts.'],
        ['No interval is possible', 'Good methods exist.'],
        ['p̂ ± 1.96', 'That ignores the standard error.'],
      ], 'Small counts need better intervals.', 'Wilson interval'),
      mc('interpretation', 'A simulation finds that nominal 95% Wald intervals cover p only 88% of the time at n = 20. What does it mean?', [
        ['The normal approximation is not yet accurate at that n and p', 'Correct.'],
        ['The simulation must be wrong', 'This is well documented.'],
        ['95% intervals are always 88%', 'Coverage depends on n and p.'],
        ['p is outside [0, 1]', 'No.'],
      ], 'Asymptotic intervals are approximations.', 'Coverage'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'ms-u4-4-1',
    title: 'Neyman–Pearson Lemma',
    core: r`A **hypothesis test** decides between a null hypothesis $H_0$ and an alternative $H_1$ by rejecting $H_0$ when the data fall in a **rejection region** $R$.
- **Type I error:** rejecting a true $H_0$. Its probability is the **size** $\alpha$.
- **Type II error:** keeping a false $H_0$, probability $\beta$. The **power** is $1-\beta$.

**Neyman–Pearson lemma (1933).** For simple hypotheses $H_0:\theta=\theta_0$ against $H_1:\theta=\theta_1$, the test that rejects when the **likelihood ratio** is large,
$$\frac{L(\theta_1)}{L(\theta_0)}>k,$$
with $k$ chosen so the size is $\alpha$, has the largest power among all tests of size at most $\alpha$.

**Normal mean.** $X_i\sim N(\mu,1)$, $n=4$, $H_0:\mu=0$ against $H_1:\mu=1$. The ratio is increasing in $\bar x$, so the test rejects for $\bar x>c$. Size 0.05 needs $c=1.645/\sqrt4=0.822$. Power: $\Pr(\bar X>0.822\mid\mu=1)=\Pr(Z>-0.355)\approx0.639$, so $\beta\approx0.361$.

**Binomial.** $X\sim\mathrm{Bin}(10,p)$, $H_0:p=0.5$ against $p=0.7$. The ratio increases with $x$, so reject for $x\ge c$. With $c=8$: size $\Pr(X\ge8\mid0.5)=56/1024\approx0.055$ and power $\Pr(X\ge8\mid0.7)\approx0.383$. Discrete data allow only certain sizes, unless the test is randomised.

**Uniformly most powerful tests.** When the same region is most powerful for every $\theta_1>\theta_0$, as here, the test is **UMP** for the one-sided alternative.`,
    terms: [
      ['Size α', 'The probability of rejecting H₀ when it is true.'],
      ['Power', 'The probability of rejecting H₀ when H₁ is true.'],
      ['Type II error β', 'Keeping H₀ when it is false; power = 1 − β.'],
      ['Most powerful test', 'Largest power among tests of the same size.'],
      ['Likelihood ratio', 'L(θ₁)/L(θ₀).'],
      ['UMP test', 'Most powerful against every alternative in a composite H₁.'],
    ],
    math: [
      [r`\text{reject }H_0\iff\frac{L(\theta_1;x)}{L(\theta_0;x)}>k`, 'The Neyman–Pearson test.'],
      [r`\bar x>\mu_0+z_\alpha\frac\sigma{\sqrt n}`, 'Its form for a normal mean (μ₁ > μ₀).'],
    ],
    example: {
      title: 'Power of the normal test',
      q: r`With $n=4$, $\sigma=1$, $\alpha=0.05$, find the power of the most powerful test of $\mu=0$ against $\mu=1$.`,
      a: r`Reject for $\bar x>0.822$. Under $\mu=1$, $\bar X\sim N(1,1/4)$, so the power is $\Pr\big(Z>(0.822-1)/0.5\big)=\Pr(Z>-0.355)\approx0.639$.`,
    },
    pitfall: ['“A test with α = 0.05 has 95% power.”', 'α controls Type I errors only. Power depends on n, σ and how far the alternative is from H₀; here it is about 0.64.'],
    extension: ['Signal detection', 'Radar and medical screening thresholds trade false alarms against misses exactly as the Neyman–Pearson lemma describes.'],
    checks: [
      { p: r`What cutoff $c$ for $\bar x$ gives size 0.05 when $\mu_0=0$, $\sigma=1$, $n=4$?`, hint: r`$z_{0.05}/\sqrt n$.`, num: 0.8224, tol: 0.001, why: r`$1.645/2\approx0.822$.` },
      { p: r`What is the size of the test rejecting for $X\ge8$ when $X\sim\mathrm{Bin}(10,0.5)$?`, hint: r`$(\binom{10}8+\binom{10}9+\binom{10}{10})/2^{10}$.`, num: 0.0547, tol: 0.0005, why: r`$56/1024\approx0.0547$.` },
    ],
    qs: [
      nq('application', 'What is the power of the normal test above (n = 4, σ = 1, α = 0.05) at μ = 1?', 0.6388, 0.001, r`$\Pr(Z>-0.355)\approx0.639$.`, 'Power'),
      nq('application', r`What is the power of the test rejecting for $X\ge8$ when $X\sim\mathrm{Bin}(10,0.7)$?`, 0.3828, 0.0005, r`$\Pr(X\ge8\mid0.7)\approx0.383$.`, 'Power'),
      nq('application', 'What is the Type II error probability β of the normal test at μ = 1?', 0.3612, 0.001, r`$1-0.639$.`, 'Type II error'),
      mc('concept', 'Why does the most powerful normal test reject for large x̄?', [
        ['The likelihood ratio L(μ₁)/L(μ₀) increases with x̄ when μ₁ > μ₀', 'Correct.'],
        ['Because large x̄ is unlikely', 'Unlikely under H₀ alone is not the criterion.'],
        ['By convention', 'It is derived.'],
        ['Because σ is known', 'That fixes the cutoff, not the direction.'],
      ], 'A monotone likelihood ratio turns the test into a cutoff.', 'Neyman–Pearson'),
      mc('transfer', 'A spam filter flags messages by a likelihood-ratio score. Raising the threshold does what?', [
        ['Fewer false alarms (smaller α) but more missed spam (larger β)', 'Correct.'],
        ['Fewer errors of both kinds', 'There is a trade-off.'],
        ['More false alarms', 'The reverse.'],
        ['Nothing', 'It changes both rates.'],
      ], 'Size and power move together for a fixed n.', 'Error trade-off'),
      mc('interpretation', 'For binomial data, no cutoff gives size exactly 0.05. Why?', [
        ['The test statistic is discrete, so only certain sizes are possible without randomisation', 'Correct.'],
        ['Because p is unknown', 'H₀ fixes p.'],
        ['Because n is too large', 'Discreteness is the cause.'],
        ['It is always possible', 'Not for discrete data.'],
      ], 'Discrete statistics jump.', 'Discreteness'),
    ],
  },
  {
    id: 'ms-u4-4-2',
    title: 'Likelihood-Ratio Tests',
    core: r`Most hypotheses are composite: $H_0:\theta\in\Theta_0$ against $\theta\in\Theta$. The **generalised likelihood ratio** is
$$\Lambda=\frac{\sup_{\theta\in\Theta_0}L(\theta)}{\sup_{\theta\in\Theta}L(\theta)}\in(0,1],$$
and the **likelihood-ratio test** rejects $H_0$ when $\Lambda$ is small.

**Wilks’ theorem (1938).** Under $H_0$ and regularity conditions,
$$-2\log\Lambda\ \approx\ \chi^2_{d},$$
where $d$ is the number of parameters fixed by $H_0$ (the difference in dimension of $\Theta$ and $\Theta_0$).

**Normal mean, $\sigma$ known.** $-2\log\Lambda=\frac{n(\bar x-\mu_0)^2}{\sigma^2}=Z^2$, exactly $\chi^2_1$. With $\bar x=10.6$, $\mu_0=10$, $\sigma=2$, $n=25$: $Z=1.5$, $-2\log\Lambda=2.25$, $\Lambda=e^{-1.125}\approx0.325$, and the p-value is $\Pr(\chi^2_1>2.25)\approx0.134$.

**Binomial.** 60 successes in 100, $H_0:p=0.5$:
$$-2\log\Lambda=2\Big[60\log\frac{0.6}{0.5}+40\log\frac{0.4}{0.5}\Big]\approx4.03,$$
with p-value $\Pr(\chi^2_1>4.03)\approx0.045$.

**Degrees of freedom.**
- Equality of $k$ normal means: $d=k-1$.
- A fully specified multinomial with $m$ categories: $d=m-1$.
- Independence in an $r\times c$ table: $d=(r-1)(c-1)$.

Many familiar tests (t, F, chi-square) are likelihood-ratio tests or close approximations to them.`,
    terms: [
      ['Composite hypothesis', 'A hypothesis that allows more than one parameter value.'],
      ['Generalised likelihood ratio', 'Best likelihood under H₀ divided by the best overall.'],
      ['Wilks’ theorem', '−2 log Λ is approximately chi-square under H₀.'],
      ['p-value', 'The probability, under H₀, of a statistic at least as extreme as the one observed.'],
      ['Degrees of freedom of a test', 'The number of parameters fixed by H₀.'],
    ],
    math: [
      [r`\Lambda=\frac{\sup_{\Theta_0}L}{\sup_\Theta L},\qquad-2\log\Lambda\approx\chi^2_d`, 'Likelihood-ratio test and Wilks.'],
      [r`-2\log\Lambda=2\sum_i x_i\log\frac{\hat p_i}{p_{0i}}`, 'For multinomial counts.'],
    ],
    example: {
      title: 'A coin with 60 heads',
      q: 'Test p = 0.5 with 60 heads in 100 tosses by the likelihood ratio.',
      a: r`$\hat p=0.6$. $-2\log\Lambda=2[60(0.1823)+40(-0.2231)]\approx4.03$. With 1 degree of freedom, $p\approx0.045$: reject at the 5% level.`,
    },
    pitfall: ['“Wilks’ approximation is exact.”', 'It is a large-sample result. It is exact for a normal mean with known σ, but small samples or parameters on a boundary can make it poor.'],
    extension: ['Model comparison', 'Comparing nested regression or genetics models by twice the log-likelihood difference is the same test; AIC adds a penalty for the number of parameters instead.'],
    checks: [
      { p: r`What is $-2\log\Lambda$ when $\bar x=10.6$, $\mu_0=10$, $\sigma=2$, $n=25$?`, hint: r`$Z^2$.`, num: 2.25, tol: 0.001, why: r`$Z=0.6/0.4=1.5$.` },
      { p: 'What is −2 log Λ for 60 successes in 100 against p = 0.5?', hint: r`$2[60\log1.2+40\log0.8]$.`, num: 4.027, tol: 0.002, why: r`$\approx4.027$.` },
    ],
    qs: [
      nq('application', r`What is $\Pr(\chi^2_1>4.027)$?`, 0.0448, 0.0005, 'The p-value of the coin test.', 'p-values'),
      nq('application', 'How many degrees of freedom does the likelihood-ratio test of equal means in 3 normal groups have?', 2, 0, 'Three means reduced to one common mean: 3 − 1.', 'Degrees of freedom'),
      nq('application', r`What is $\Lambda$ when $Z=1.5$ in the normal-mean test?`, Math.exp(-1.125), 0.001, r`$e^{-Z^2/2}=e^{-1.125}\approx0.325$.`, 'Likelihood ratio'),
      mc('concept', 'Why is Λ always between 0 and 1?', [
        ['The numerator maximises over a subset of the parameters the denominator maximises over', 'Correct.'],
        ['Because likelihoods are probabilities', 'Densities can exceed 1.'],
        ['Because of Wilks’ theorem', 'That concerns its distribution.'],
        ['It is not', 'It is.'],
      ], 'A restricted maximum cannot exceed the unrestricted one.', 'Likelihood ratio'),
      mc('transfer', 'A geneticist compares a model with 5 parameters to a nested one with 3. What reference distribution does −2 log Λ have under the smaller model?', [
        ['Approximately χ² with 2 degrees of freedom', 'Correct.'],
        ['χ² with 5', 'Use the difference.'],
        ['Normal', 'Not for −2 log Λ.'],
        ['t with 3', 'No.'],
      ], 'Degrees of freedom = parameters fixed by H₀.', 'Wilks’ theorem'),
      mc('interpretation', 'A likelihood-ratio test gives p = 0.045. What does it say?', [
        ['If H₀ were true, a result this extreme would occur about 4.5% of the time', 'Correct.'],
        ['H₀ is true with probability 0.045', 'A p-value is not that.'],
        ['The effect is large', 'Size of effect is separate.'],
        ['H₁ is true with probability 0.955', 'No.'],
      ], 'p-values are computed under H₀.', 'p-values'),
    ],
  },
  {
    id: 'ms-u4-4-3',
    title: 'Power',
    core: r`The **power function** $\pi(\theta)=\Pr_\theta(\text{reject }H_0)$ summarises a test: it equals the size at $\theta_0$ and should rise quickly as $\theta$ moves away.

**One-sided z-test.** For $H_0:\mu=\mu_0$ against $\mu>\mu_0$ at level $\alpha$, with known $\sigma$,
$$\pi(\mu)=\Pr\Big(Z>z_\alpha-\frac{(\mu-\mu_0)\sqrt n}\sigma\Big).$$
At $\mu=\mu_0$ this is $\alpha$. With $\sigma=10$, $\delta=\mu-\mu_0=5$, $n=25$: $\pi=\Pr(Z>1.645-2.5)\approx0.804$. With $\delta=2$, $n=100$: $\Pr(Z>-0.355)\approx0.639$.

**What raises power.**
- a larger sample $n$;
- a larger effect $\delta$;
- a smaller noise level $\sigma$;
- a larger $\alpha$ (at the price of more false alarms);
- a one-sided test, when only one direction matters.

**Sample size.** For power $1-\beta$ at effect $\delta$:
$$n=\Big(\frac{(z_\alpha+z_\beta)\sigma}{\delta}\Big)^2.$$
With $\alpha=0.05$ one-sided, power 0.8, $\sigma=10$, $\delta=5$: $\big((1.645+0.842)\cdot2\big)^2\approx24.7$, so 25. Two-sided uses $z_{\alpha/2}=1.96$: $\big((1.96+0.842)\cdot2\big)^2\approx31.4$, so 32.

**Why it matters.** An underpowered study usually misses real effects, and the effects it does detect tend to be overestimated.`,
    terms: [
      ['Power function', 'π(θ) = probability of rejecting H₀ at θ.'],
      ['Effect size', 'The distance δ between the true value and H₀, often in units of σ.'],
      ['Sample-size calculation', 'Choosing n to reach a target power at a given effect.'],
      ['Underpowered study', 'One with low probability of detecting a realistic effect.'],
    ],
    math: [
      [r`\pi(\mu)=1-\Phi\Big(z_\alpha-\frac{(\mu-\mu_0)\sqrt n}\sigma\Big)`, 'Power of the one-sided z-test.'],
      [r`n=\Big(\frac{(z_\alpha+z_\beta)\sigma}\delta\Big)^2`, 'Sample size.'],
    ],
    example: {
      title: 'Planning a study',
      q: r`How many observations give 80% power to detect $\delta=5$ with $\sigma=10$ in a one-sided test at 5%?`,
      a: r`$n=\big((1.645+0.842)\cdot10/5\big)^2\approx24.7$, so 25. Check: power at $n=25$ is $\Pr(Z>-0.855)\approx0.80$.`,
    },
    pitfall: ['“A non-significant result shows there is no effect.”', 'With low power, a real effect is often missed. Absence of evidence is not evidence of absence.'],
    extension: ['Clinical trials and experiments', 'Funders and ethics boards ask for a power calculation before a study runs, so that it is large enough to answer its question.'],
    checks: [
      { p: 'What sample size gives 80% power for δ = 5, σ = 10, one-sided α = 0.05?', hint: r`$((1.645+0.842)\cdot2)^2$, rounded up.`, num: 25, tol: 0, why: r`$24.7\to25$.` },
      { p: 'What is the power at n = 25 for δ = 5, σ = 10, one-sided α = 0.05?', hint: r`$\Pr(Z>1.645-2.5)$.`, num: 0.8037, tol: 0.001, why: r`$\Phi(0.855)\approx0.804$.` },
    ],
    qs: [
      nq('application', 'What sample size gives 80% power for δ = 5, σ = 10 in a two-sided test at α = 0.05?', 32, 0, r`$((1.96+0.842)\cdot2)^2\approx31.4\to32$.`, 'Sample size'),
      nq('application', 'What is the power of a size-0.05 test at a parameter value inside H₀ (δ = 0)?', 0.05, 0, 'The power function equals the size at θ₀.', 'Power function'),
      nq('application', 'What is the power of the one-sided 5% z-test with n = 100, σ = 10, δ = 2?', 0.6387, 0.001, r`$\Pr(Z>1.645-2)=\Phi(0.355)\approx0.639$.`, 'Power'),
      mc('concept', 'Why does power increase with n?', [
        ['The standard error σ/√n shrinks, so the same effect is more standard errors from H₀', 'Correct.'],
        ['Because α increases', 'α is fixed.'],
        ['Because δ increases', 'δ is fixed.'],
        ['It does not', 'It does.'],
      ], 'Precision grows with √n.', 'Power'),
      mc('transfer', 'A pilot study suggests an effect of half the planned size. How must the sample size change to keep the same power?', [
        ['Multiply it by 4', 'Correct: n ∝ 1/δ².'],
        ['Double it', 'n scales with 1/δ².'],
        ['Keep it the same', 'Power would drop.'],
        ['Halve it', 'The reverse.'],
      ], 'n = ((z_α + z_β)σ/δ)².', 'Sample size'),
      mc('interpretation', 'A study with 20% power finds no significant effect. What should you conclude?', [
        ['Little: the study was likely to miss a real effect', 'Correct.'],
        ['The effect is zero', 'Not shown.'],
        ['The effect is large', 'Not shown either.'],
        ['α was too small', 'Power is the issue.'],
      ], 'Low power makes null results uninformative.', 'Power'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'ms-u5-5-1',
    title: 'Least Squares',
    core: r`The **simple linear model** is $Y_i=\beta_0+\beta_1x_i+\varepsilon_i$ with errors of mean 0 and constant variance $\sigma^2$. **Least squares** chooses $b_0,b_1$ to minimise the sum of squared residuals $\sum(y_i-b_0-b_1x_i)^2$.

**Solution.** With $S_{xx}=\sum(x_i-\bar x)^2$ and $S_{xy}=\sum(x_i-\bar x)(y_i-\bar y)$,
$$b_1=\frac{S_{xy}}{S_{xx}},\qquad b_0=\bar y-b_1\bar x.$$

**Example.** $x=1,2,3,4,5$ and $y=2,4,5,4,5$: $\bar x=3$, $\bar y=4$, $S_{xx}=10$, $S_{xy}=6$, so $b_1=0.6$, $b_0=2.2$. Fitted values $2.8,3.4,4.0,4.6,5.2$; residuals $-0.8,0.6,1.0,-0.6,-0.2$.

**Properties of the fit.**
- The residuals sum to zero and are uncorrelated with $x$ (the **normal equations**).
- The line passes through $(\bar x,\bar y)$.
- $\mathrm{SST}=\mathrm{SSR}+\mathrm{SSE}$, and $R^2=1-\mathrm{SSE}/\mathrm{SST}$ equals the squared correlation $r^2$. Here $\mathrm{SSE}=2.4$, $\mathrm{SST}=6$, $R^2=0.6$.

**Gauss–Markov theorem.** If the errors are uncorrelated with equal variance, $b_0$ and $b_1$ have the smallest variance among unbiased estimators that are linear in the $y_i$. With normal errors they are also the MLEs.

**Prediction.** At $x=6$ the fitted value is $2.2+0.6\cdot6=5.8$; predicting far outside the observed $x$ range is risky.`,
    terms: [
      ['Residual', 'Observed minus fitted value, yᵢ − ŷᵢ.'],
      ['Least squares', 'Minimising the sum of squared residuals.'],
      ['Normal equations', 'Σeᵢ = 0 and Σxᵢeᵢ = 0.'],
      ['R²', '1 − SSE/SST: the share of variation explained.'],
      ['Gauss–Markov theorem', 'Least squares is best among linear unbiased estimators.'],
    ],
    math: [
      [r`b_1=\frac{S_{xy}}{S_{xx}},\qquad b_0=\bar y-b_1\bar x`, 'Least-squares estimates.'],
      [r`R^2=1-\frac{\mathrm{SSE}}{\mathrm{SST}}`, 'Coefficient of determination.'],
    ],
    example: {
      title: 'Fitting five points',
      q: r`Fit the least-squares line to $(1,2),(2,4),(3,5),(4,4),(5,5)$.`,
      a: r`$b_1=6/10=0.6$ and $b_0=4-0.6\cdot3=2.2$, so $\hat y=2.2+0.6x$. SSE $=0.64+0.36+1+0.36+0.04=2.4$.`,
    },
    pitfall: ['“A high R² shows the model is right.”', 'R² measures fit, not correctness. A curved relationship can give high R² with a line and still be the wrong model; check the residuals.'],
    extension: ['Gauss and Legendre', 'Least squares was published by Legendre in 1805 and used by Gauss to locate the asteroid Ceres from a few observations.'],
    checks: [
      { p: r`For the data $(1,2),(2,4),(3,5),(4,4),(5,5)$, what is $b_1$?`, hint: r`$S_{xy}/S_{xx}$.`, num: 0.6, tol: 0.001, why: r`$6/10$.` },
      { p: 'For the same data, what is b₀?', hint: r`$\bar y-b_1\bar x$.`, num: 2.2, tol: 0.001, why: r`$4-1.8$.` },
    ],
    qs: [
      nq('application', 'What is the SSE of that fit?', 2.4, 0.001, r`$0.64+0.36+1+0.36+0.04$.`, 'Residuals'),
      nq('application', 'What is R² for that fit?', 0.6, 0.001, r`$1-2.4/6$.`, 'R²'),
      nq('application', 'What does the fitted line predict at x = 6?', 5.8, 0.001, r`$2.2+0.6\cdot6$.`, 'Prediction'),
      mc('concept', 'Why do least-squares residuals sum to zero (with an intercept)?', [
        ['Setting the derivative of SSE with respect to b₀ to zero gives Σeᵢ = 0', 'Correct.'],
        ['Because the data are symmetric', 'Not needed.'],
        ['By coincidence', 'It always holds.'],
        ['They do not', 'They do.'],
      ], 'The first normal equation.', 'Normal equations'),
      mc('transfer', 'An analyst fits a line to sales against advertising and gets R² = 0.95. What should they still check?', [
        ['The residual plot, for curvature or unequal spread', 'Correct.'],
        ['Nothing; R² is high', 'High R² does not validate assumptions.'],
        ['Only the intercept', 'Not enough.'],
        ['Whether R² exceeds 1', 'It cannot.'],
      ], 'Diagnostics complement R².', 'Model checking'),
      mc('interpretation', 'b₁ = 0.6 in this fit. What does it mean?', [
        ['Each extra unit of x goes with 0.6 more of y on average', 'Correct.'],
        ['x causes y', 'Association, not causation.'],
        ['60% of y is explained', 'That is R².'],
        ['y is 0.6 when x = 0', 'That is b₀.'],
      ], 'The slope is a rate of change in the fitted mean.', 'Slope'),
    ],
  },
  {
    id: 'ms-u5-5-2',
    title: 'Inference in Regression',
    core: r`Assume now $\varepsilon_i\sim N(0,\sigma^2)$ independently. Then:
- $b_1\sim N\big(\beta_1,\ \sigma^2/S_{xx}\big)$;
- $s^2=\frac{\mathrm{SSE}}{n-2}$ is unbiased for $\sigma^2$ (two parameters were estimated), and $(n-2)s^2/\sigma^2\sim\chi^2_{n-2}$, independent of $b_1$;
- so $\dfrac{b_1-\beta_1}{s/\sqrt{S_{xx}}}\sim t_{n-2}$.

**Test of no relationship.** For $H_0:\beta_1=0$, use $t=b_1/\mathrm{se}(b_1)$ with $\mathrm{se}(b_1)=s/\sqrt{S_{xx}}$.

**Example (previous topic’s data).** $n=5$, $\mathrm{SSE}=2.4$, so $s^2=0.8$; $\mathrm{se}(b_1)=\sqrt{0.8/10}\approx0.283$; $t=0.6/0.283\approx2.12$ with 3 degrees of freedom; two-sided $p\approx0.124$. The 95% interval is $0.6\pm3.182\cdot0.283=0.6\pm0.90$, which contains 0, consistent with the test.

**Confidence and prediction.** The mean response at $x_0$ has standard error $s\sqrt{\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}}}$; a new observation adds 1 under the root. Both widen away from $\bar x$.

**F form.** $t^2=F=\frac{\mathrm{SSR}/1}{\mathrm{SSE}/(n-2)}$: here $\mathrm{SSR}=3.6$ and $F=3.6/0.8=4.5=2.12^2$.

**Design.** $\mathrm{se}(b_1)$ shrinks as $S_{xx}$ grows: spreading the $x$ values out gives a more precise slope.`,
    terms: [
      ['Residual standard error s', '√(SSE/(n − 2)).'],
      ['Standard error of the slope', 's/√Sxx.'],
      ['t test for the slope', 't = b₁/se(b₁) with n − 2 degrees of freedom.'],
      ['Prediction interval', 'An interval for a new observation; wider than the interval for the mean.'],
    ],
    math: [
      [r`\frac{b_1-\beta_1}{s/\sqrt{S_{xx}}}\sim t_{n-2},\qquad s^2=\frac{\mathrm{SSE}}{n-2}`, 'Slope inference.'],
      [r`b_1\pm t_{\alpha/2,n-2}\,\frac s{\sqrt{S_{xx}}}`, 'Confidence interval for the slope.'],
    ],
    example: {
      title: 'Testing the slope',
      q: r`For $b_1=0.6$, $s^2=0.8$, $S_{xx}=10$, $n=5$, test $\beta_1=0$ at the 5% level.`,
      a: r`$t=0.6/\sqrt{0.08}\approx2.12$. The 5% two-sided critical value of $t_3$ is 3.18, so do not reject; $p\approx0.124$. Five points are too few to establish this slope.`,
    },
    pitfall: ['“Use n − 1 degrees of freedom, as for a mean.”', 'A line estimates two parameters, so the residual variance and the t tests use n − 2.'],
    extension: ['Experimental design', 'To estimate a slope precisely, put the x values at the extremes of the range; to check linearity too, keep some in the middle.'],
    checks: [
      { p: 'For SSE = 2.4 with n = 5, what is s²?', hint: 'Divide by n − 2.', num: 0.8, tol: 0.001, why: r`$2.4/3$.` },
      { p: r`What is $\mathrm{se}(b_1)$ when $s^2=0.8$ and $S_{xx}=10$?`, hint: r`$\sqrt{s^2/S_{xx}}$.`, num: Math.sqrt(0.08), tol: 0.001, why: r`$\sqrt{0.08}\approx0.283$.` },
    ],
    qs: [
      nq('application', 'What is the t statistic for b₁ = 0.6 with se 0.2828?', 0.6 / Math.sqrt(0.08), 0.002, r`$0.6/0.2828\approx2.121$.`, 't test'),
      nq('application', r`What is the two-sided p-value for $t=2.121$ with 3 degrees of freedom?`, 0.124, 0.001, r`$2\Pr(t_3>2.121)\approx0.124$.`, 'p-values'),
      nq('application', 'What is the half-width of the 95% interval for β₁ (t₀.₉₇₅,₃ = 3.182, se = 0.2828)?', 3.182446 * Math.sqrt(0.08), 0.002, r`$3.182\cdot0.2828\approx0.900$.`, 'Confidence interval'),
      mc('concept', 'Why does s² divide SSE by n − 2?', [
        ['Two parameters (b₀, b₁) were estimated, leaving n − 2 degrees of freedom for the residuals', 'Correct.'],
        ['Because n is small', 'Holds for all n.'],
        ['By convention only', 'It makes s² unbiased.'],
        ['It divides by n', 'That would be biased.'],
      ], 'Residuals satisfy two linear constraints.', 'Degrees of freedom'),
      mc('transfer', 'You can choose where to measure y on x ∈ [0, 10] with 10 runs, to estimate the slope precisely. What design?', [
        ['Five runs at each end, x = 0 and x = 10', 'Correct: it maximises Sxx.'],
        ['All runs at x = 5', 'Sxx = 0: no slope estimate.'],
        ['Evenly spaced, always', 'Good for checking linearity, but less precise.'],
        ['Random x', 'Usually smaller Sxx.'],
      ], 'se(b₁) = s/√Sxx.', 'Design'),
      mc('interpretation', 'The 95% interval for the slope contains 0. What does it mean?', [
        ['The data are consistent with no linear relationship at the 5% level', 'Correct.'],
        ['There is no relationship', 'Not proven.'],
        ['The slope is exactly 0', 'No.'],
        ['The fit is wrong', 'Not necessarily.'],
      ], 'An interval containing 0 matches a non-significant test.', 'Confidence intervals'),
    ],
  },
  {
    id: 'ms-u5-5-3',
    title: 'ANOVA',
    core: r`**One-way analysis of variance** tests whether $k$ groups share a common mean: $H_0:\mu_1=\dots=\mu_k$, with normal errors of equal variance. With group sizes $n_j$, total $N$, group means $\bar y_j$ and grand mean $\bar y$:
$$\underbrace{\sum_{j,i}(y_{ji}-\bar y)^2}_{\mathrm{SST}}=\underbrace{\sum_jn_j(\bar y_j-\bar y)^2}_{\mathrm{SSB}}+\underbrace{\sum_{j,i}(y_{ji}-\bar y_j)^2}_{\mathrm{SSW}}.$$

**F statistic.**
$$F=\frac{\mathrm{SSB}/(k-1)}{\mathrm{SSW}/(N-k)}=\frac{\mathrm{MSB}}{\mathrm{MSW}}\sim F(k-1,N-k)\ \text{under }H_0.$$
MSW estimates $\sigma^2$ whatever the means; MSB estimates $\sigma^2$ only if the means are equal, and is larger otherwise.

**Example.** Groups A: 4, 5, 6; B: 6, 7, 8; C: 8, 9, 10. Means 5, 7, 9; grand mean 7.
- $\mathrm{SSB}=3(4+0+4)=24$, $\mathrm{MSB}=24/2=12$.
- $\mathrm{SSW}=2+2+2=6$, $\mathrm{MSW}=6/6=1$.
- $F=12$ on $(2,6)$ degrees of freedom; the 5% critical value is 5.14 and $p=0.008$. Reject equal means.

**Links.** With $k=2$, $F=t^2$ for the pooled two-sample t test. ANOVA is a linear model with group indicators, and it is also the likelihood-ratio test of equal means.

**After rejecting.** ANOVA says that some means differ, not which. Pairwise comparisons need corrections for multiple testing (Tukey, Bonferroni).`,
    terms: [
      ['SSB', 'Between-group sum of squares: Σ nⱼ(ȳⱼ − ȳ)².'],
      ['SSW', 'Within-group sum of squares.'],
      ['Mean square', 'A sum of squares divided by its degrees of freedom.'],
      ['F statistic', 'MSB/MSW.'],
      ['Multiple comparisons', 'Tests of many pairs, which need adjusted error rates.'],
    ],
    math: [
      [r`\mathrm{SST}=\mathrm{SSB}+\mathrm{SSW}`, 'Partition of variation.'],
      [r`F=\frac{\mathrm{SSB}/(k-1)}{\mathrm{SSW}/(N-k)}\sim F(k-1,N-k)`, 'The ANOVA F test.'],
    ],
    example: {
      title: 'Three small groups',
      q: 'Run one-way ANOVA on A: 4, 5, 6; B: 6, 7, 8; C: 8, 9, 10.',
      a: r`SSB = 24, SSW = 6, so $F=(24/2)/(6/6)=12$ on (2, 6) degrees of freedom; $p\approx0.008$. The group means differ.`,
    },
    pitfall: ['“A significant F shows that every pair of means differs.”', 'It shows only that not all means are equal. Here A and C clearly differ; whether each neighbouring pair does needs follow-up tests.'],
    extension: ['Agricultural experiments', 'R. A. Fisher developed ANOVA in the 1920s at the Rothamsted agricultural station, to compare crop yields across treatments.'],
    checks: [
      { p: 'For groups A: 4, 5, 6; B: 6, 7, 8; C: 8, 9, 10, what is SSB?', hint: r`$\sum n_j(\bar y_j-\bar y)^2$.`, num: 24, tol: 0.001, why: r`$3(4+0+4)$.` },
      { p: 'What is the F statistic for those groups?', hint: 'MSB/MSW.', num: 12, tol: 0.001, why: r`$12/1$.` },
    ],
    qs: [
      nq('application', 'What is SSW for those groups?', 6, 0.001, 'Each group contributes 1 + 0 + 1 = 2.', 'Sums of squares'),
      nq('application', r`What is $\Pr(F_{2,6}>12)$?`, 0.008, 0.0005, 'The p-value of the example.', 'p-values'),
      nq('application', r`What is the 5% critical value of $F(2,6)$?`, 5.143, 0.002, r`$F_{0.95}(2,6)\approx5.14$.`, 'Critical values'),
      mc('concept', 'Why is MSB/MSW near 1 when H₀ is true?', [
        ['Both then estimate σ², so their ratio is near 1', 'Correct.'],
        ['Because SSB = SSW', 'Not in general.'],
        ['Because the means are 1', 'No.'],
        ['It is near 0', 'Near 1.'],
      ], 'Two estimates of the same variance.', 'F statistic'),
      mc('transfer', 'Four fertilisers are compared on 5 plots each. What are the ANOVA degrees of freedom?', [
        ['3 and 16', 'Correct: k − 1 = 3, N − k = 20 − 4.'],
        ['4 and 20', 'Subtract 1 and k.'],
        ['3 and 19', '19 is the total.'],
        ['1 and 18', 'That is a two-group design.'],
      ], 'k − 1 and N − k.', 'Degrees of freedom'),
      mc('interpretation', 'ANOVA gives p = 0.008 for three teaching methods. What can you conclude?', [
        ['At least one method’s mean differs from another’s', 'Correct.'],
        ['All three methods differ from each other', 'Not established.'],
        ['The best method is the one with the largest mean', 'Needs follow-up.'],
        ['The effect is large', 'p does not measure size.'],
      ], 'ANOVA tests the global null.', 'Interpretation'),
    ],
  },
];

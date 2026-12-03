import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Mathematical Statistics Units 1–2: sampling distributions and point estimation. */
export const msA: NoteSpec[] = [
  {
    id: 'ms-u1-1-1',
    title: 'Statistics and Sampling Distributions',
    core: r`A **random sample** is a list $X_1,\dots,X_n$ of independent random variables with the same distribution. A **statistic** is any function of the sample that involves no unknown parameter, such as the sample mean $\bar X=\frac1n\sum X_i$ or the sample variance
$$S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2.$$
Because the sample is random, a statistic is a random variable; its distribution is its **sampling distribution**.

**The sample mean.** If each $X_i$ has mean $\mu$ and variance $\sigma^2$:
- $\mathbb E\bar X=\mu$;
- $\operatorname{Var}\bar X=\sigma^2/n$, so its **standard error** is $\sigma/\sqrt n$.

Quadrupling the sample size halves the standard error. For example, $\sigma=12$ and $n=36$ give a standard error of 2.

**Shape.**
- If the population is normal, $\bar X\sim N(\mu,\sigma^2/n)$ exactly, for every $n$.
- Otherwise the **central limit theorem** makes $\bar X$ approximately normal for large $n$.

**The sample variance.** Dividing by $n-1$ makes $S^2$ **unbiased**: $\mathbb ES^2=\sigma^2$. The reason is that the deviations $X_i-\bar X$ sum to zero, so only $n-1$ of them are free.

**Example.** With $\mu=50$, $\sigma=8$ and $n=16$, $\bar X\sim N(50,2^2)$, so $\Pr(\bar X>52)=\Pr(Z>1)\approx0.159$.`,
    terms: [
      ['Statistic', 'A function of the sample that involves no unknown parameter.'],
      ['Sampling distribution', 'The distribution of a statistic over repeated samples.'],
      ['Standard error', 'The standard deviation of a statistic; σ/√n for the sample mean.'],
      ['Sample variance S²', 'Σ(Xᵢ − X̄)²/(n − 1), an unbiased estimator of σ².'],
      ['Central limit theorem', 'For large n, X̄ is approximately normal whatever the population.'],
    ],
    math: [
      [r`\mathbb E\bar X=\mu,\qquad\operatorname{Var}\bar X=\frac{\sigma^2}n`, 'Mean and variance of the sample mean.'],
      [r`\mathbb ES^2=\sigma^2`, 'The n − 1 divisor removes the bias.'],
    ],
    example: {
      title: 'How close is the sample mean?',
      q: r`A normal population has $\sigma=10$. With $n=25$, how likely is $\bar X$ to land within 4 of $\mu$?`,
      a: r`The standard error is $10/5=2$, so 4 is two standard errors: $\Pr(|Z|<2)\approx0.954$.`,
    },
    pitfall: ['“The standard error of the mean is σ/n.”', 'The variance is σ²/n, so the standard error is σ/√n. Halving the error takes four times the data, not twice.'],
    extension: ['Polling', 'A poll of 1000 people has a standard error for a proportion near 0.5 of about √(0.25/1000) ≈ 0.016, which is where “±3 points” comes from.'],
    checks: [
      { p: r`What is the standard error of $\bar X$ when $\sigma=12$ and $n=36$?`, hint: r`$\sigma/\sqrt n$.`, num: 2, tol: 0, why: r`$12/6=2$.` },
      { p: r`What is $\Pr(|Z|<2)$ for a standard normal $Z$ (four decimals)?`, hint: 'About 95%.', num: 0.9545, tol: 0.0001, why: r`$2\Phi(2)-1\approx0.9545$.` },
    ],
    qs: [
      nq('application', r`With $\sigma=4$, how large must $n$ be for the standard error of $\bar X$ to be 0.5?`, 64, 0, r`$4/\sqrt n=0.5$ gives $\sqrt n=8$.`, 'Standard error'),
      nq('application', r`What is $\operatorname{Var}\bar X$ when $\sigma^2=9$ and $n=4$?`, 2.25, 0, r`$9/4=2.25$.`, 'Variance of the mean'),
      nq('application', r`A normal population has $\mu=50$, $\sigma=8$. With $n=16$, what is $\Pr(\bar X>52)$?`, 0.1587, 0.0005, r`$\bar X\sim N(50,4)$, so $\Pr(Z>1)\approx0.1587$.`, 'Normal sampling'),
      mc('concept', 'Why does S² divide by n − 1 rather than n?', [
        ['Deviations from X̄ sum to zero, so dividing by n would underestimate σ² on average', 'Correct: E[Σ(Xᵢ − X̄)²] = (n − 1)σ².'],
        ['To make S² larger for safety', 'It is about bias, not caution.'],
        ['Because one observation is always discarded', 'All observations are used.'],
        ['It is a convention with no effect', 'Dividing by n gives a biased estimator.'],
      ], 'Using X̄ in place of μ costs one degree of freedom.', 'Sample variance'),
      mc('transfer', 'A lab wants to halve the standard error of its mean measurement. How many more samples does it need?', [
        ['Four times as many in total', 'Correct: the standard error scales like 1/√n.'],
        ['Twice as many', 'That reduces it only by a factor √2.'],
        ['Half as many', 'That increases it.'],
        ['It cannot be halved', 'More data always helps.'],
      ], 'σ/√n halves when n quadruples.', 'Standard error'),
      mc('interpretation', 'A sampling distribution of X̄ is centred at μ with spread σ/√n. What does it describe?', [
        ['How X̄ would vary over many repeated samples of size n', 'Correct.'],
        ['How individual observations vary', 'That is the population distribution.'],
        ['The distribution of μ', 'μ is fixed, not random.'],
        ['The data in one sample', 'That is the empirical distribution.'],
      ], 'A sampling distribution is about repeating the whole sample.', 'Sampling distributions'),
    ],
  },
  {
    id: 'ms-u1-1-2',
    title: 'Chi-square, t and F Distributions',
    core: r`Three families built from normal variables carry most of classical inference.

**Chi-square.** If $Z_1,\dots,Z_k$ are independent standard normals, $\sum Z_i^2$ has the **chi-square distribution** $\chi^2_k$ with $k$ degrees of freedom. Its mean is $k$ and its variance $2k$. For a normal sample,
$$\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},$$
independent of $\bar X$. So $\operatorname{Var}S^2=\frac{2\sigma^4}{n-1}$: with $n=10$ and $\sigma^2=4$, it is $32/9\approx3.56$.

**Student’s t.** If $Z\sim N(0,1)$ and $V\sim\chi^2_k$ are independent, $T=Z/\sqrt{V/k}$ has the **t distribution** $t_k$. For a normal sample,
$$\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1}.$$
It is symmetric about 0 with heavier tails than the normal; its variance is $\frac k{k-2}$ for $k>2$, and it approaches $N(0,1)$ as $k\to\infty$. The 97.5% point of $t_9$ is 2.262, against 1.960 for the normal.

**F.** If $U\sim\chi^2_{d_1}$ and $V\sim\chi^2_{d_2}$ are independent, $F=\frac{U/d_1}{V/d_2}$ has the **F distribution** $F(d_1,d_2)$. It compares two variances, and it is the reference distribution in ANOVA and regression. Its mean is $\frac{d_2}{d_2-2}$ for $d_2>2$, and $t_k^2\sim F(1,k)$.`,
    terms: [
      ['Chi-square χ²_k', 'Sum of k squared independent standard normals; mean k, variance 2k.'],
      ['t distribution', 'Z/√(V/k) with V ~ χ²_k independent of Z.'],
      ['F distribution', 'Ratio of two independent chi-squares, each divided by its degrees of freedom.'],
      ['Degrees of freedom', 'The parameter that indexes these families.'],
      ['Heavy tails', 'More probability far from the centre than the normal has.'],
    ],
    math: [
      [r`\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},\qquad\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1}`, 'Normal samples.'],
      [r`F=\frac{U/d_1}{V/d_2},\qquad t_k^2\sim F(1,k)`, 'F and its link to t.'],
    ],
    example: {
      title: 'How variable is S²?',
      q: r`A normal sample has $n=10$ and $\sigma^2=4$. Find the mean and variance of $S^2$.`,
      a: r`$9S^2/4\sim\chi^2_9$, with mean 9 and variance 18. So $\mathbb ES^2=4$ and $\operatorname{Var}S^2=18\cdot(4/9)^2=32/9\approx3.56$.`,
    },
    pitfall: ['“With S in place of σ, (X̄ − μ)/(S/√n) is still standard normal.”', 'Estimating σ adds variability; the statistic has the heavier-tailed t distribution with n − 1 degrees of freedom.'],
    extension: ['“Student”', 'W. S. Gosset published the t distribution in 1908 under the pen name “Student”, while working on small samples at the Guinness brewery.'],
    checks: [
      { p: r`What is the mean of $\chi^2_7$?`, hint: 'The mean equals the degrees of freedom.', num: 7, tol: 0, why: 'Each Z² has mean 1.' },
      { p: r`What is the variance of $\chi^2_7$?`, hint: '2k.', num: 14, tol: 0, why: 'Each Z² has variance 2.' },
    ],
    qs: [
      nq('application', r`What is the 97.5% point of $t_9$ (three decimals)?`, 2.262, 0.001, r`From the t table: $t_{0.975,9}\approx2.262$.`, 't distribution'),
      nq('application', r`What is the variance of $t_5$?`, 5 / 3, 0.001, r`$\frac k{k-2}=\frac53\approx1.667$.`, 't distribution'),
      nq('application', r`For a normal sample with $n=10$ and $\sigma^2=4$, what is $\operatorname{Var}S^2$?`, 32 / 9, 0.001, r`$\frac{2\sigma^4}{n-1}=\frac{32}9\approx3.556$.`, 'Chi-square'),
      mc('concept', 'Why does the t distribution have heavier tails than the normal?', [
        ['S varies from sample to sample, and small values of S inflate the statistic', 'Correct.'],
        ['Because the data are skewed', 't arises from normal data.'],
        ['Because n is large', 'For large n it approaches the normal.'],
        ['It does not', 'It does, for every finite k.'],
      ], 'An estimated scale adds variability.', 't distribution'),
      mc('transfer', 'Two machines fill bottles; you want to test whether their fill variances differ, using normal samples. Which distribution do you use?', [
        ['F, for the ratio of the two sample variances', 'Correct.'],
        ['t', 't compares means.'],
        ['Chi-square with one sample only', 'Two samples need F.'],
        ['The normal', 'Variances are not normal.'],
      ], 'S₁²/S₂² ~ F(n₁ − 1, n₂ − 1) when the variances are equal.', 'F distribution'),
      mc('interpretation', 'A t interval with 4 degrees of freedom is much wider than a z interval at the same level. Why?', [
        ['With so few degrees of freedom, the t critical value is far above 1.96', 'Correct: t₀.₉₇₅,₄ ≈ 2.78.'],
        ['The data are wrong', 'Nothing is wrong.'],
        ['Because z intervals are always wider', 'The reverse.'],
        ['Because σ is known', 'σ is unknown, which is why t is used.'],
      ], 'Small samples pay for estimating σ.', 't distribution'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'ms-u2-2-1',
    title: 'Method of Moments',
    core: r`An **estimator** is a statistic used to guess a parameter $\theta$. The **method of moments** equates sample moments with population moments and solves for the parameters.

**Recipe.** With $k$ parameters, write the first $k$ population moments $\mathbb EX,\mathbb EX^2,\dots$ in terms of the parameters, set them equal to the sample moments $\frac1n\sum X_i,\ \frac1n\sum X_i^2,\dots$, and solve.

**Examples.**
- Uniform$(0,\theta)$: $\mathbb EX=\theta/2$, so $\hat\theta=2\bar X$. A sample mean of 3.1 gives $\hat\theta=6.2$.
- Exponential with rate $\lambda$: $\mathbb EX=1/\lambda$, so $\hat\lambda=1/\bar X$.
- Poisson$(\lambda)$: $\hat\lambda=\bar X$.
- Binomial$(10,p)$: $\mathbb EX=10p$, so $\hat p=\bar X/10$.
- Gamma with shape $k$ and scale $\theta$: mean $k\theta$, variance $k\theta^2$. With $\hat v=\frac1n\sum(X_i-\bar X)^2$,
$$\hat\theta=\frac{\hat v}{\bar X},\qquad\hat k=\frac{\bar X^2}{\hat v}.$$
A sample with $\bar X=6$ and $\hat v=12$ gives $\hat\theta=2$, $\hat k=3$.

**Properties.** Moment estimators are easy and **consistent** (they converge to the truth as $n\to\infty$, by the law of large numbers), but they can be inefficient and can even give impossible values: $2\bar X$ can be smaller than the largest observation, which a uniform$(0,\theta)$ sample cannot exceed.`,
    terms: [
      ['Estimator', 'A statistic used to estimate a parameter.'],
      ['Population moment', 'E[X^k].'],
      ['Sample moment', '(1/n) Σ Xᵢ^k.'],
      ['Method of moments', 'Match sample and population moments and solve.'],
      ['Consistent estimator', 'One that converges in probability to the true value.'],
    ],
    math: [
      [r`\frac1n\sum X_i^j=\mathbb E_\theta X^j,\quad j=1,\dots,k`, 'The moment equations.'],
      [r`\hat k=\frac{\bar X^2}{\hat v},\qquad\hat\theta=\frac{\hat v}{\bar X}`, 'Gamma moment estimators.'],
    ],
    example: {
      title: 'An impossible estimate',
      q: r`A uniform$(0,\theta)$ sample is $1, 2, 9$. Find $\hat\theta$ by moments and compare with the data.`,
      a: r`$\bar X=4$, so $\hat\theta=8$. But one observation is 9, so $\theta\ge9$: the moment estimate is impossible. The maximum (next topic) avoids this.`,
    },
    pitfall: ['“Moment estimators always respect the parameter’s range.”', 'They solve equations blindly. 2X̄ can fall below the largest observation, and variance estimates from moments can be negative in some models.'],
    extension: ['Generalised method of moments', 'Econometrics uses many more moment conditions than parameters and weights them optimally (GMM), a large extension of this idea.'],
    checks: [
      { p: r`A uniform$(0,\theta)$ sample has mean 3.1. What is the moment estimate of $\theta$?`, hint: r`$\mathbb EX=\theta/2$.`, num: 6.2, tol: 0.001, why: r`$2\times3.1=6.2$.` },
      { p: r`An exponential sample has mean 0.25. What is the moment estimate of the rate $\lambda$?`, hint: r`$\mathbb EX=1/\lambda$.`, num: 4, tol: 0.001, why: r`$1/0.25=4$.` },
    ],
    qs: [
      nq('application', r`A gamma sample has $\bar X=8$ and $\hat v=16$. What is $\hat k$?`, 4, 0.001, r`$64/16=4$.`, 'Gamma'),
      nq('application', 'A Poisson sample is 2, 0, 3, 1, 4. What is the moment estimate of λ?', 2, 0.001, r`$\bar X=10/5=2$.`, 'Poisson'),
      nq('application', r`Counts from Binomial$(10,p)$ have mean 3.5. What is the moment estimate of $p$?`, 0.35, 0.001, r`$3.5/10=0.35$.`, 'Binomial'),
      mc('concept', 'Why are moment estimators usually consistent?', [
        ['Sample moments converge to population moments (law of large numbers), and the solution is a continuous function of them', 'Correct.'],
        ['Because they are unbiased', 'Many are biased, like 1/X̄.'],
        ['Because they maximise the likelihood', 'That is a different method.'],
        ['They are not', 'They usually are.'],
      ], 'Consistency comes from the law of large numbers.', 'Consistency'),
      mc('transfer', 'Waiting times in a queue look exponential, with average wait 5 minutes. What rate do the moments suggest?', [
        ['0.2 per minute', 'Correct: 1/5.'],
        ['5 per minute', 'That inverts the relation.'],
        ['25 per minute', 'No.'],
        ['0.04 per minute', 'That is 1/25.'],
      ], 'Rate = 1/mean.', 'Exponential'),
      mc('interpretation', 'For uniform(0, θ) data, 2X̄ = 8 but the largest observation is 9. What does this show?', [
        ['The moment estimator ignores the constraint θ ≥ max Xᵢ', 'Correct.'],
        ['The data cannot be uniform', 'Such data are possible.'],
        ['θ = 8', 'Impossible, since 9 was observed.'],
        ['The sample mean is wrong', 'It is correct.'],
      ], 'A weakness of moment estimators.', 'Limitations'),
    ],
  },
  {
    id: 'ms-u2-2-2',
    title: 'Maximum Likelihood',
    core: r`The **likelihood** of a parameter $\theta$ given data $x_1,\dots,x_n$ is the probability (or density) of the data, viewed as a function of $\theta$:
$$L(\theta)=\prod_{i=1}^nf(x_i;\theta).$$
The **maximum likelihood estimator** (MLE) $\hat\theta$ maximises $L$, usually by setting the derivative of the **log-likelihood** $\ell=\log L$ to zero.

**Examples.**
- Bernoulli$(p)$ with $s$ successes in $n$ trials: $\ell=s\log p+(n-s)\log(1-p)$, so $\hat p=s/n$; 7 of 20 gives 0.35.
- Exponential with rate $\lambda$: $\hat\lambda=1/\bar x$.
- Normal: $\hat\mu=\bar x$ and $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$ (divisor $n$, not $n-1$).
- Uniform$(0,\theta)$: $L=\theta^{-n}$ for $\theta\ge\max x_i$ and 0 otherwise, so $\hat\theta=\max x_i$; calculus does not find it.

**Invariance.** The MLE of $g(\theta)$ is $g(\hat\theta)$: if $\hat p=0.3$, the MLE of $p^2$ is 0.09.

**Large samples.** Under regularity conditions, $\hat\theta$ is consistent and approximately normal:
$$\hat\theta\approx N\Big(\theta,\ \frac1{nI(\theta)}\Big),\qquad I(\theta)=-\mathbb E\,\frac{\partial^2}{\partial\theta^2}\log f(X;\theta).$$
$I$ is the **Fisher information**; for Bernoulli, $I(p)=\frac1{p(1-p)}$.`,
    terms: [
      ['Likelihood', 'The probability of the observed data as a function of the parameter.'],
      ['Log-likelihood', 'log L; easier to maximise because products become sums.'],
      ['MLE', 'The parameter value maximising the likelihood.'],
      ['Invariance', 'The MLE of g(θ) is g(θ̂).'],
      ['Fisher information', 'I(θ) = −E[∂² log f/∂θ²]; sets the large-sample variance of the MLE.'],
    ],
    math: [
      [r`\hat\theta=\arg\max_\theta\sum_{i=1}^n\log f(x_i;\theta)`, 'Maximum likelihood.'],
      [r`\hat\theta\approx N\big(\theta,1/(nI(\theta))\big)`, 'Asymptotic normality.'],
    ],
    example: {
      title: 'MLE for a normal variance',
      q: r`Find the MLEs of $\mu$ and $\sigma^2$ for the data 2, 4, 6, 8.`,
      a: r`$\hat\mu=5$. Squared deviations $9+1+1+9=20$, so $\hat\sigma^2=20/4=5$ (the unbiased $S^2$ would be $20/3$).`,
    },
    pitfall: ['“Setting the derivative to zero always finds the MLE.”', 'For uniform(0, θ) the likelihood θ⁻ⁿ is decreasing, and the maximum sits at the boundary θ = max xᵢ.'],
    extension: ['Machine learning', 'Training a logistic regression or a neural network classifier by minimising cross-entropy is maximum likelihood for the model’s probabilities.'],
    checks: [
      { p: 'A coin shows 7 heads in 20 tosses. What is the MLE of p?', hint: 'Successes over trials.', num: 0.35, tol: 0.001, why: r`$7/20=0.35$.` },
      { p: 'A uniform(0, θ) sample is 1.2, 0.5, 2.3. What is the MLE of θ?', hint: 'The likelihood is θ⁻ⁿ for θ ≥ max.', num: 2.3, tol: 0.001, why: 'The smallest allowed θ.' },
    ],
    qs: [
      nq('application', 'An exponential sample is 2, 4, 6. What is the MLE of the rate λ?', 0.25, 0.001, r`$1/\bar x=1/4$.`, 'Exponential'),
      nq('application', r`What is the MLE of $\sigma^2$ for the normal data 2, 4, 6, 8?`, 5, 0.001, r`$20/4=5$.`, 'Normal'),
      nq('application', r`The MLE of $p$ is 0.3. What is the MLE of $p^2$?`, 0.09, 0.0001, 'By invariance, 0.3² = 0.09.', 'Invariance'),
      mc('concept', 'Why maximise the log-likelihood instead of the likelihood?', [
        ['log is increasing, so the maximiser is the same, and sums are easier to differentiate than products', 'Correct.'],
        ['Because the likelihood can be negative', 'It cannot.'],
        ['It gives a different, better estimate', 'Same maximiser.'],
        ['Because log L is always concave', 'Often, not always.'],
      ], 'Monotone transformations keep the maximiser.', 'Log-likelihood'),
      mc('transfer', 'A survey finds 120 of 400 people prefer a product. What is the MLE of the share who prefer it in the population (binomial model)?', [
        ['0.30', 'Correct: 120/400.'],
        ['0.50', 'No data support that.'],
        ['120', 'That is a count.'],
        ['0.0025', 'That is 1/400.'],
      ], 'p̂ = s/n.', 'Bernoulli'),
      mc('interpretation', 'The Fisher information is large near the true θ. What does this mean for the MLE?', [
        ['Its variance 1/(nI) is small, so it is precise', 'Correct.'],
        ['It is biased', 'Information concerns variance.'],
        ['It is undefined', 'No.'],
        ['The data are uninformative', 'The opposite.'],
      ], 'High curvature of the log-likelihood means a sharp estimate.', 'Fisher information'),
    ],
  },
  {
    id: 'ms-u2-2-3',
    title: 'Bias, Variance and MSE',
    core: r`An estimator $\hat\theta$ is judged by its sampling distribution.
- **Bias:** $\mathbb E\hat\theta-\theta$. Zero bias means **unbiased**.
- **Mean squared error:**
$$\mathrm{MSE}(\hat\theta)=\mathbb E(\hat\theta-\theta)^2=\operatorname{Var}\hat\theta+\text{bias}^2.$$

**Examples.**
- The normal MLE $\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$ has mean $\frac{n-1}n\sigma^2$, so bias $-\sigma^2/n$: with $n=4$, $\sigma^2=8$, bias $-2$.
- For uniform$(0,\theta)$, the maximum $M$ has $\mathbb EM=\frac n{n+1}\theta$ (so 8 when $n=4$, $\theta=10$), and $\frac{n+1}nM$ is unbiased.

**Bias is not everything.** For uniform$(0,\theta)$ with $\theta=1$:
- $2\bar X$ is unbiased with MSE $\frac{1}{3n}$; at $n=10$, 0.0333;
- $M$ is biased but has MSE $\frac{2}{(n+1)(n+2)}$; at $n=10$, 0.0152;
- $\frac{n+1}nM$ is unbiased with MSE $\frac1{n(n+2)}$; at $n=10$, 0.0083.
The estimators built on the maximum shrink like $1/n^2$, much faster than $1/n$.

**Cramér–Rao bound.** Under regularity conditions, every unbiased estimator satisfies
$$\operatorname{Var}\hat\theta\ge\frac1{nI(\theta)}.$$
For Bernoulli this is $\frac{p(1-p)}n$, which $\bar X$ attains: 0.0025 at $p=0.5$, $n=100$. (The uniform family breaks the regularity conditions, which is why it can beat $1/n$.)`,
    terms: [
      ['Bias', 'E[θ̂] − θ.'],
      ['Unbiased', 'Bias zero for every θ.'],
      ['Mean squared error', 'E[(θ̂ − θ)²] = variance + bias².'],
      ['Cramér–Rao bound', 'Var ≥ 1/(nI(θ)) for unbiased estimators under regularity conditions.'],
      ['Efficient estimator', 'An unbiased estimator attaining the Cramér–Rao bound.'],
    ],
    math: [
      [r`\mathrm{MSE}=\operatorname{Var}\hat\theta+(\mathbb E\hat\theta-\theta)^2`, 'Bias–variance decomposition.'],
      [r`\operatorname{Var}\hat\theta\ge\frac1{nI(\theta)}`, 'Cramér–Rao.'],
    ],
    example: {
      title: 'Two estimators of a uniform endpoint',
      q: r`For uniform$(0,1)$ samples of size 10, compare the MSE of $2\bar X$ and of $M=\max X_i$.`,
      a: r`$\operatorname{Var}(2\bar X)=4\cdot\frac{1}{12\cdot10}=\frac1{30}\approx0.0333$. For $M$, $\mathbb EM=\frac{10}{11}$, $\mathbb EM^2=\frac{10}{12}$, so $\mathrm{MSE}=\frac{10}{12}-2\cdot\frac{10}{11}+1=\frac2{132}\approx0.0152$. The biased estimator wins.`,
    },
    pitfall: ['“An unbiased estimator is always better than a biased one.”', 'MSE adds variance and squared bias. A small bias can buy a large drop in variance, as the uniform maximum shows.'],
    extension: ['Shrinkage', 'Ridge regression and the James–Stein estimator deliberately add bias to cut variance, and lower the total error.'],
    checks: [
      { p: r`What is the bias of the normal MLE $\hat\sigma^2$ when $n=4$ and $\sigma^2=8$?`, hint: r`$-\sigma^2/n$.`, num: -2, tol: 0.001, why: r`$-8/4=-2$.` },
      { p: r`For uniform$(0,10)$ samples of size 4, what is $\mathbb E\max X_i$?`, hint: r`$\frac n{n+1}\theta$.`, num: 8, tol: 0.001, why: r`$\frac45\cdot10=8$.` },
    ],
    qs: [
      nq('application', r`For uniform$(0,1)$ and $n=10$, what is the MSE of $2\bar X$?`, 1 / 30, 0.0005, r`$\frac1{3n}=\frac1{30}\approx0.0333$.`, 'MSE'),
      nq('application', r`For uniform$(0,1)$ and $n=10$, what is the MSE of $\max X_i$?`, 2 / 132, 0.0005, r`$\frac2{(n+1)(n+2)}=\frac2{132}\approx0.0152$.`, 'MSE'),
      nq('application', r`What is the Cramér–Rao bound for unbiased estimators of a Bernoulli $p=0.5$ with $n=100$?`, 0.0025, 0.00001, r`$\frac{p(1-p)}n=\frac{0.25}{100}$.`, 'Cramér–Rao'),
      mc('concept', 'Why is MSE = variance + bias²?', [
        ['Expand E[(θ̂ − Eθ̂ + Eθ̂ − θ)²]; the cross term has mean zero', 'Correct.'],
        ['By definition of variance', 'Variance alone ignores bias.'],
        ['Because bias is always zero', 'Not always.'],
        ['It is only an approximation', 'It is exact.'],
      ], 'Add and subtract the mean of the estimator.', 'Bias–variance decomposition'),
      mc('transfer', 'Two lab instruments: A is unbiased with standard deviation 3; B reads 1 unit high with standard deviation 1. Which has the smaller MSE?', [
        ['B: 1 + 1 = 2, against 9 for A', 'Correct.'],
        ['A, because it is unbiased', 'Its variance is large.'],
        ['They are equal', 'No.'],
        ['Cannot be compared', 'MSE compares them.'],
      ], 'MSE balances bias and variance.', 'MSE'),
      mc('interpretation', 'An unbiased estimator’s variance equals the Cramér–Rao bound. What follows?', [
        ['No unbiased estimator has smaller variance (under the regularity conditions)', 'Correct: it is efficient.'],
        ['It has zero variance', 'No.'],
        ['It is the MLE', 'Often, but that is not what the bound says.'],
        ['A biased estimator cannot beat it in MSE', 'Biased estimators can.'],
      ], 'Attaining the bound means efficiency among unbiased estimators.', 'Efficiency'),
    ],
  },
  {
    id: 'ms-u2-2-4',
    title: 'Sufficiency',
    core: r`A statistic $T$ is **sufficient** for $\theta$ if the conditional distribution of the sample given $T$ does not depend on $\theta$: once $T$ is known, the rest of the data carries no more information about $\theta$.

**Bernoulli example.** For 3 Bernoulli$(p)$ trials, given $T=\sum X_i=1$ each of the 3 sequences $100, 010, 001$ has probability $\frac{p(1-p)^2}{3p(1-p)^2}=\frac13$, whatever $p$ is. In general each sequence with sum $t$ has conditional probability $1/\binom nt$.

**Factorisation theorem (Fisher–Neyman).** $T$ is sufficient if and only if the joint density factors as
$$f(x;\theta)=g\big(T(x);\theta\big)\,h(x).$$
- Bernoulli: $p^{\sum x}(1-p)^{n-\sum x}$, so $\sum X_i$.
- Normal with both parameters unknown: $(\sum X_i,\sum X_i^2)$.
- Uniform$(0,\theta)$: $\theta^{-n}\mathbf 1\{\max x_i\le\theta\}$, so $\max X_i$.
- Uniform$(\theta,\theta+1)$: the pair $(\min X_i,\max X_i)$.

**Rao–Blackwell theorem.** If $W$ is an unbiased estimator and $T$ is sufficient, then $\mathbb E[W\mid T]$ is unbiased with variance no larger than $W$’s. Example: in a Poisson$(\lambda)$ sample, $\mathbf 1\{X_1=0\}$ is unbiased for $e^{-\lambda}$; conditioning on $T=\sum X_i$ gives $\big(1-\frac1n\big)^T$, since $X_1\mid T=t\sim\mathrm{Bin}(t,1/n)$.`,
    terms: [
      ['Sufficient statistic', 'A statistic given which the data’s distribution is free of θ.'],
      ['Factorisation theorem', 'f(x; θ) = g(T(x); θ) h(x) characterises sufficiency.'],
      ['Rao–Blackwell theorem', 'Conditioning an unbiased estimator on a sufficient statistic cannot increase its variance.'],
      ['Minimal sufficient statistic', 'A sufficient statistic that is a function of every other one.'],
    ],
    math: [
      [r`f(x;\theta)=g(T(x);\theta)\,h(x)`, 'Factorisation.'],
      [r`\operatorname{Var}\mathbb E[W\mid T]\le\operatorname{Var}W`, 'Rao–Blackwell.'],
    ],
    example: {
      title: 'Rao–Blackwell for a Poisson zero',
      q: r`A Poisson sample of $n=4$ has total $T=2$. Improve the estimator $\mathbf 1\{X_1=0\}$ of $e^{-\lambda}$.`,
      a: r`Given $T=2$, $X_1\sim\mathrm{Bin}(2,\frac14)$, so $\Pr(X_1=0\mid T=2)=(3/4)^2=0.5625$. The improved estimate is 0.5625, instead of 0 or 1.`,
    },
    pitfall: ['“A sufficient statistic must have the same dimension as θ.”', 'For uniform(θ, θ + 1), one parameter needs the two-dimensional (min, max).'],
    extension: ['Data compression', 'Sufficiency is lossless compression for inference: a pollster can keep only the count of “yes” answers without losing any information about p.'],
    checks: [
      { p: r`Three Bernoulli trials have $\sum X_i=1$. What is $\Pr(X=(1,0,0)\mid T=1)$?`, hint: 'Three equally likely sequences.', num: 1 / 3, tol: 0.001, why: r`$1/\binom31$.` },
      { p: 'How many binary sequences of length 5 have exactly 2 ones?', hint: 'Choose the positions.', num: 10, tol: 0, why: r`$\binom52=10$.` },
    ],
    qs: [
      nq('application', r`Four Bernoulli trials have $T=2$. What is $\Pr(X=(1,1,0,0)\mid T=2)$?`, 1 / 6, 0.001, r`$1/\binom42=1/6$.`, 'Conditional distribution'),
      nq('application', r`A Poisson sample of $n=3$ has total 6. What is $\mathbb E[X_1\mid T=6]$?`, 2, 0.001, r`$X_1\mid T\sim\mathrm{Bin}(6,\tfrac13)$, mean 2.`, 'Rao–Blackwell'),
      nq('application', r`A Poisson sample of $n=4$ has $T=2$. What is the Rao–Blackwell estimate of $e^{-\lambda}$?`, 0.5625, 0.0001, r`$(1-\tfrac14)^2=0.5625$.`, 'Rao–Blackwell'),
      mc('concept', 'Why is Σxᵢ sufficient for a Bernoulli p?', [
        ['The likelihood p^(Σx)(1 − p)^(n − Σx) depends on the data only through Σx', 'Correct: factorisation with h = 1.'],
        ['Because the order of the data matters', 'The order does not matter.'],
        ['Because Σx is unbiased', 'Sufficiency is not unbiasedness.'],
        ['It is not', 'It is.'],
      ], 'Factorisation theorem.', 'Factorisation'),
      mc('transfer', 'A quality inspector records which items in a batch of 50 were defective. For estimating the defect rate, what may be stored without loss?', [
        ['Only the number of defective items', 'Correct: it is sufficient under the Bernoulli model.'],
        ['Nothing; the order must be kept', 'Not under independence.'],
        ['Only the first defective item', 'That loses information.'],
        ['Only the batch size', 'That carries no information about p.'],
      ], 'Sufficiency allows compression.', 'Sufficiency'),
      mc('interpretation', 'Rao–Blackwellising an unbiased estimator gives one with variance no larger. When is the gain zero?', [
        ['When the estimator is already a function of the sufficient statistic', 'Correct.'],
        ['Never', 'It is zero in that case.'],
        ['Always', 'Often there is a strict gain.'],
        ['When n = 1 only', 'Not the criterion.'],
      ], 'Conditioning on T changes nothing if W depends only on T.', 'Rao–Blackwell'),
    ],
  },
];

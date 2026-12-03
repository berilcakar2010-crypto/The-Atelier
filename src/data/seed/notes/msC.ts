import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Mathematical Statistics Unit 6: Bayesian inference. */
export const msC: NoteSpec[] = [
  {
    id: 'ms-u6-6-1',
    title: 'Priors and Posteriors',
    core: r`**Bayesian inference** treats the parameter $\theta$ as uncertain and describes that uncertainty with a probability distribution. Before the data, the **prior** $\pi(\theta)$; after, the **posterior**, by Bayes’ theorem:
$$\pi(\theta\mid x)=\frac{f(x\mid\theta)\,\pi(\theta)}{\int f(x\mid t)\,\pi(t)\,dt}\ \propto\ \text{likelihood}\times\text{prior}.$$

**Two hypotheses.** A coin is fair ($p=0.5$) or biased ($p=0.8$), each with prior probability $\frac12$. After 3 heads:
$$\Pr(\text{biased}\mid HHH)=\frac{0.8^3}{0.8^3+0.5^3}=\frac{0.512}{0.637}\approx0.804.$$
A tail next lowers it to $\frac{0.512\cdot0.2}{0.512\cdot0.2+0.125\cdot0.5}\approx0.621$. Before any toss, the **prior predictive** probability of heads is $0.5\cdot0.5+0.5\cdot0.8=0.65$.

**A continuous prior.** With a uniform prior on $p$ (that is, Beta(1, 1)) and 7 successes in 10 trials, the posterior density is proportional to $p^7(1-p)^3$: the **Beta(8, 4)** distribution.
- Posterior mean $\frac8{12}\approx0.667$, between the prior mean 0.5 and the sample proportion 0.7.
- Posterior mode (the **MAP** estimate) $\frac{8-1}{8+4-2}=0.7$, equal to the MLE under a flat prior.

**Summaries.** The posterior is the full answer; its mean, median or mode serve as point estimates, and its quantiles give intervals (topic 6.3).

**Sequential updating.** Today’s posterior is tomorrow’s prior: updating on all the data at once or one observation at a time gives the same result.`,
    terms: [
      ['Prior', 'The distribution of θ before seeing the data.'],
      ['Posterior', 'The distribution of θ given the data: proportional to likelihood × prior.'],
      ['Prior predictive', 'The probability of data averaged over the prior.'],
      ['MAP estimate', 'The posterior mode.'],
      ['Beta distribution', 'A distribution on [0, 1] with density ∝ p^(a−1)(1 − p)^(b−1).'],
    ],
    math: [
      [r`\pi(\theta\mid x)\propto f(x\mid\theta)\,\pi(\theta)`, 'Bayes’ theorem for parameters.'],
      [r`\mathrm{Beta}(a,b):\ \text{mean }\tfrac a{a+b},\ \text{mode }\tfrac{a-1}{a+b-2}`, 'Beta summaries.'],
    ],
    example: {
      title: 'Updating on a uniform prior',
      q: 'With a uniform prior on p, 7 successes are seen in 10 trials. Find the posterior and its mean.',
      a: r`The posterior is $\propto p^7(1-p)^3$, which is Beta(8, 4). Its mean is $8/12\approx0.667$.`,
    },
    pitfall: ['“The posterior mean equals the sample proportion.”', 'It is pulled towards the prior mean. With a uniform prior and 7 of 10 it is 0.667, not 0.7; the pull fades as data accumulate.'],
    extension: ['Spam filters', 'Early spam filters used Bayes’ theorem to update the probability that a message is spam from the words it contains.'],
    checks: [
      { p: 'Fair or 0.8-biased coin, equal priors; 3 heads observed. What is the posterior probability it is biased?', hint: r`$0.512/(0.512+0.125)$.`, num: 0.512 / 0.637, tol: 0.001, why: r`$\approx0.804$.` },
      { p: 'What is the mean of the Beta(8, 4) posterior?', hint: r`$a/(a+b)$.`, num: 8 / 12, tol: 0.001, why: r`$\approx0.667$.` },
    ],
    qs: [
      nq('application', 'What is the posterior mode (MAP) of Beta(8, 4)?', 0.7, 0.001, r`$(8-1)/(8+4-2)=0.7$.`, 'MAP'),
      nq('application', 'In the coin example, after 3 heads and then 1 tail, what is the posterior probability that the coin is biased?', 0.1024 / 0.1649, 0.001, r`$\frac{0.512\cdot0.2}{0.512\cdot0.2+0.125\cdot0.5}\approx0.621$.`, 'Updating'),
      nq('application', 'In the coin example, what is the prior predictive probability of heads on the first toss?', 0.65, 0.001, r`$0.5\cdot0.5+0.5\cdot0.8$.`, 'Prior predictive'),
      mc('concept', 'Why can the denominator of Bayes’ theorem be ignored when finding the shape of the posterior?', [
        ['It does not depend on θ; it only rescales the posterior to integrate to 1', 'Correct.'],
        ['Because it is always 1', 'It is the marginal probability of the data.'],
        ['Because the prior is uniform', 'True for any prior.'],
        ['It cannot be ignored', 'It can, up to normalisation.'],
      ], 'Posterior ∝ likelihood × prior.', 'Bayes’ theorem'),
      mc('transfer', 'A diagnostic model starts with prior probability 0.01 for a fault and sees evidence ten times as likely under a fault. What is the posterior probability, roughly?', [
        ['About 0.09', 'Correct: 0.1/(0.1 + 0.99).'],
        ['0.9', 'That ignores the low prior.'],
        ['0.1', 'Close, but the odds are 10:99.'],
        ['0.01', 'The evidence must move it.'],
      ], 'Posterior odds = likelihood ratio × prior odds.', 'Updating'),
      mc('interpretation', 'Two analysts with different priors see the same large data set. What happens to their posteriors?', [
        ['They move close together as the data dominate the priors', 'Correct.'],
        ['They stay as far apart as the priors', 'Data overwhelm reasonable priors.'],
        ['They become identical after one observation', 'It takes more data.'],
        ['They move apart', 'No.'],
      ], 'The likelihood grows with n; the prior does not.', 'Prior influence'),
    ],
  },
  {
    id: 'ms-u6-6-2',
    title: 'Conjugacy',
    core: r`A family of priors is **conjugate** to a model if the posterior stays in the family. Updating then means updating a few numbers.

**Beta–binomial.** Prior Beta$(a,b)$, $s$ successes in $n$ trials: posterior Beta$(a+s,\ b+n-s)$. The prior acts like $a$ earlier successes and $b$ earlier failures (**pseudo-counts**). Example: Beta(2, 2) and 9 of 10 give Beta(11, 3), mean $11/14\approx0.786$.

**Gamma–Poisson.** Prior Gamma$(\alpha,\beta)$ (shape, rate) for a Poisson rate, counts $x_1,\dots,x_n$: posterior Gamma$(\alpha+\sum x_i,\ \beta+n)$. Example: Gamma(2, 1) and counts 3, 5, 4 give Gamma(14, 4), mean 3.5.

**Normal–normal ($\sigma$ known).** Prior $\mu\sim N(m,\tau^2)$, data with mean $\bar x$ from $n$ observations. Precisions (inverse variances) add:
$$\frac1{\tau_{\text{post}}^2}=\frac1{\tau^2}+\frac n{\sigma^2},\qquad m_{\text{post}}=w\,\bar x+(1-w)\,m,\quad w=\frac{n/\sigma^2}{1/\tau^2+n/\sigma^2}.$$
Example: prior $N(0,1)$, $\sigma=2$, $n=4$, $\bar x=3$. Data precision $4/4=1$, prior precision 1: posterior $N(1.5,\ 0.5)$. With $n=12$ the data precision is 3 and $w=0.75$.

**Reading conjugate updates.** The posterior mean is a weighted average of the prior mean and the data estimate, with weights in proportion to their precisions. As $n$ grows, $w\to1$ and the prior matters less.

**Limits.** Conjugate priors are convenient, not compulsory; other priors need numerical methods such as Markov chain Monte Carlo.`,
    terms: [
      ['Conjugate prior', 'A prior whose posterior is in the same family.'],
      ['Pseudo-counts', 'Reading Beta(a, b) as a earlier successes and b earlier failures.'],
      ['Precision', 'The inverse of a variance.'],
      ['Shrinkage', 'The pull of an estimate towards the prior mean.'],
      ['MCMC', 'Simulation methods for posteriors without closed forms.'],
    ],
    math: [
      [r`\mathrm{Beta}(a,b)\xrightarrow{s\text{ of }n}\mathrm{Beta}(a+s,b+n-s)`, 'Beta–binomial.'],
      [r`\frac1{\tau_{\text{post}}^2}=\frac1{\tau^2}+\frac n{\sigma^2}`, 'Precisions add (normal–normal).'],
    ],
    example: {
      title: 'Normal prior, normal data',
      q: r`Prior $\mu\sim N(0,1)$; four observations with $\sigma=2$ average 3. Find the posterior.`,
      a: r`Prior precision 1, data precision $4/4=1$, total 2: variance 0.5. Mean $(1\cdot0+1\cdot3)/2=1.5$. So $\mu\mid x\sim N(1.5,0.5)$.`,
    },
    pitfall: ['“The posterior variance adds the prior and data variances.”', 'Precisions add, so the posterior variance is smaller than both: here 0.5, against 1 for each source alone.'],
    extension: ['A/B testing', 'Many web experiments use Beta–binomial updating to report the probability that one version converts better than another.'],
    checks: [
      { p: 'Prior N(0, 1), σ = 2, n = 4, x̄ = 3. What is the posterior mean?', hint: 'Equal precisions.', num: 1.5, tol: 0.001, why: 'The average of 0 and 3.' },
      { p: 'Prior Gamma(2, 1) for a Poisson rate; counts 3, 5, 4. What is the posterior mean?', hint: r`Gamma$(2+12,\ 1+3)$.`, num: 3.5, tol: 0.001, why: r`$14/4$.` },
    ],
    qs: [
      nq('application', 'In the normal example (prior N(0, 1), σ = 2, n = 4), what is the posterior variance?', 0.5, 0.001, r`$1/(1+1)$.`, 'Normal–normal'),
      nq('application', 'Prior Beta(2, 2); 9 successes in 10. What is the posterior mean?', 11 / 14, 0.001, r`Beta(11, 3): $11/14\approx0.786$.`, 'Beta–binomial'),
      nq('application', 'Prior N(m, 1) and σ = 2. With n = 12 observations, what weight w does the posterior mean give the sample mean?', 0.75, 0.001, r`$3/(1+3)$.`, 'Shrinkage'),
      mc('concept', 'Why is the Beta prior conjugate to the binomial likelihood?', [
        ['Both have the form p^(·)(1 − p)^(·), so their product does too', 'Correct.'],
        ['Because both are discrete', 'Beta is continuous.'],
        ['Because the prior is uniform', 'Any Beta works.'],
        ['It is not', 'It is.'],
      ], 'Matching functional forms.', 'Conjugacy'),
      mc('transfer', 'A web page converted 30 of 100 visitors; the team’s prior is Beta(3, 7). What is the posterior?', [
        ['Beta(33, 77)', 'Correct.'],
        ['Beta(30, 70)', 'That drops the prior.'],
        ['Beta(33, 107)', 'Add failures, not trials.'],
        ['Beta(3, 7)', 'That ignores the data.'],
      ], 'Add successes and failures.', 'Beta–binomial'),
      mc('interpretation', 'The data weight w is 0.98. What does it mean?', [
        ['The posterior mean is almost the sample mean; the prior barely matters', 'Correct.'],
        ['The prior dominates', 'The reverse.'],
        ['The posterior is 98% certain', 'w is a weight, not a probability.'],
        ['The data are 98% wrong', 'No.'],
      ], 'Weights follow precisions.', 'Shrinkage'),
    ],
  },
  {
    id: 'ms-u6-6-3',
    title: 'Credible Intervals',
    core: r`A **credible interval** at level $1-\alpha$ is an interval with posterior probability $1-\alpha$. Unlike a confidence interval, it makes a direct probability statement about $\theta$, given the data and the prior.

**Equal-tailed intervals** cut $\alpha/2$ from each tail of the posterior.
- Normal posterior $N(1.5,0.5)$: $1.5\pm1.96\sqrt{0.5}=1.5\pm1.39$.
- Beta(8, 4) posterior (uniform prior, 7 of 10): $[0.390,\ 0.891]$ from its 2.5% and 97.5% quantiles.

**Highest posterior density (HPD) intervals** contain the most probable values; they are the shortest intervals at a given level and differ from equal-tailed ones when the posterior is skewed.

**Posterior probabilities of hypotheses.** Questions like “is $p>\frac12$?” have direct answers: for Beta(8, 4), $\Pr(p>0.5\mid x)\approx0.887$. For $N(1.5,0.5)$, $\Pr(\mu>0\mid x)=\Phi(1.5/\sqrt{0.5})\approx0.983$.

**Agreement with frequentist intervals.** For a normal mean with known $\sigma$ and a flat prior, the posterior is $N(\bar x,\sigma^2/n)$, and the 95% credible interval is numerically the z interval $\bar x\pm1.96\sigma/\sqrt n$. The interpretations still differ: the credible interval is a probability statement about $\mu$ given these data; the confidence interval describes the long-run behaviour of the procedure.

**Sensitivity.** With little data, credible intervals depend on the prior; reporting results under more than one reasonable prior shows how much.`,
    terms: [
      ['Credible interval', 'An interval with a stated posterior probability of containing θ.'],
      ['Equal-tailed interval', 'Cuts equal posterior probability from each tail.'],
      ['HPD interval', 'The shortest interval with the stated posterior probability.'],
      ['Posterior probability of a hypothesis', 'Pr(H | data), computed from the posterior.'],
      ['Prior sensitivity', 'How much conclusions change with the prior.'],
    ],
    math: [
      [r`\Pr(L\le\theta\le U\mid x)=1-\alpha`, 'A credible interval.'],
      [r`\text{flat prior: }\ \mu\mid x\sim N(\bar x,\sigma^2/n)`, 'Normal mean, σ known.'],
    ],
    example: {
      title: 'Is the success rate above one half?',
      q: 'With a uniform prior and 7 successes in 10 trials, find the posterior probability that p > 0.5.',
      a: r`The posterior is Beta(8, 4). $\Pr(p>0.5)=\Pr(\mathrm{Bin}(11,0.5)\le7)=1-\frac{232}{2048}\approx0.887$.`,
    },
    pitfall: ['“A 95% credible interval and a 95% confidence interval always coincide.”', 'They coincide only in special cases, like a flat prior for a normal mean. With an informative prior or small samples they can differ markedly.'],
    extension: ['Forecasting', 'Weather and election forecasters publish posterior probabilities and credible ranges, which readers interpret directly as chances.'],
    checks: [
      { p: r`What is the half-width of the 95% credible interval for a $N(1.5,0.5)$ posterior?`, hint: r`$1.96\sqrt{0.5}$.`, num: 1.386, tol: 0.001, why: r`$\approx1.386$.` },
      { p: r`What is $\Pr(p>0.5)$ under a Beta(8, 4) posterior?`, hint: r`$\Pr(\mathrm{Bin}(11,0.5)\le7)$.`, num: 0.8867, tol: 0.0005, why: r`$1-232/2048$.` },
    ],
    qs: [
      nq('application', 'What is the 2.5% quantile of Beta(8, 4)?', 0.3903, 0.001, 'The lower end of the equal-tailed 95% interval.', 'Equal-tailed intervals'),
      nq('application', 'What is the 97.5% quantile of Beta(8, 4)?', 0.8907, 0.001, 'The upper end of the equal-tailed 95% interval.', 'Equal-tailed intervals'),
      nq('application', r`What is $\Pr(\mu>0)$ under a $N(1.5,0.5)$ posterior?`, 0.9831, 0.001, r`$\Phi(1.5/0.7071)=\Phi(2.121)\approx0.983$.`, 'Posterior probabilities'),
      mc('concept', 'Why can a credible interval be read as “θ is in here with probability 0.95”?', [
        ['θ has a posterior distribution, and the interval has 0.95 of its probability', 'Correct.'],
        ['Because θ is fixed', 'That is the frequentist view.'],
        ['Because n is large', 'Holds for any n.'],
        ['It cannot', 'It can, given the prior.'],
      ], 'Bayesian probability attaches to θ.', 'Interpretation'),
      mc('transfer', 'A clinic wants the probability that a new procedure’s success rate exceeds the old one’s 0.6. Which approach answers this directly?', [
        ['A posterior probability Pr(p > 0.6 | data)', 'Correct.'],
        ['A p-value', 'A p-value is not that probability.'],
        ['A confidence level', 'Not a probability about p.'],
        ['The MLE alone', 'It gives no probability.'],
      ], 'Posteriors answer probability questions about parameters.', 'Posterior probabilities'),
      mc('interpretation', 'With 3 observations, two reasonable priors give very different credible intervals. What should be reported?', [
        ['Both, showing that the data alone do not settle the question', 'Correct.'],
        ['Only the narrower one', 'That hides uncertainty.'],
        ['Neither', 'Results can still be reported honestly.'],
        ['The prior means only', 'The data matter too.'],
      ], 'Prior sensitivity is part of the result.', 'Sensitivity'),
    ],
  },
];

import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Probability Theory Units 3–4: random variables and the standard distributions. */
export const ptB: NoteSpec[] = [
  /* ---------------- Unit 3: Random Variables ---------------- */
  {
    id: 'pt-u3-3-1',
    title: 'Discrete Random Variables',
    core: r`A **random variable** is a function $X:\Omega\to\mathbb R$ that attaches a number to each outcome. “Number of heads in three tosses”, “sum of two dice” and “number of customers before noon” are random variables. Writing $\{X=x\}$ means the event $\{\omega: X(\omega)=x\}$.

$X$ is **discrete** if it takes finitely or countably many values. Its **probability mass function** (PMF) is $p(x)=P(X=x)$. A PMF must satisfy

$$p(x)\ge0,\qquad \sum_x p(x)=1,$$

and then $P(X\in A)=\sum_{x\in A}p(x)$.

To find a PMF, list the values and add the probabilities of the outcomes that produce each one. For the number of heads $X$ in three fair tosses: $p(0)=1/8$, $p(1)=3/8$, $p(2)=3/8$, $p(3)=1/8$.

A PMF given up to a constant, such as $p(x)=cx$ for $x=1,2,3,4$, is fixed by the second condition: $c(1+2+3+4)=1$ gives $c=0.1$. Different random variables on the same experiment can have the same PMF, so a PMF describes the **distribution** of $X$, not $X$ itself.`,
    terms: [
      ['Random variable', r`A function from the sample space to the real numbers.`],
      ['Probability mass function', r`$p(x)=P(X=x)$ for a discrete random variable.`],
      ['Support', r`The set of values $x$ with $p(x)>0$.`],
      ['Distribution', r`The rule giving $P(X\in A)$ for every set $A$; for a discrete variable it is determined by the PMF.`],
    ],
    math: [[r`p(x)\ge0,\quad\sum_x p(x)=1,\quad P(X\in A)=\sum_{x\in A}p(x)`, 'The PMF conditions.']],
    example: {
      title: 'The larger of two dice',
      q: r`Two fair dice are rolled and $X$ is the larger number. Find $P(X=6)$.`,
      a: r`$P(X\le k)=(k/6)^2$, since both dice must be at most $k$. So $P(X=6)=1-(5/6)^2=11/36\approx0.306$.`,
    },
    pitfall: ['A random variable is random, so it is not a function.', r`It is a perfectly ordinary function of the outcome; the randomness is in which outcome occurs.`],
    extension: ['Countable supports', r`A PMF can have infinitely many values, e.g. $p(k)=2^{-k}$ for $k=1,2,\dots$, which sums to 1. Series from calculus become the tools.`],
    checks: [
      { p: r`$p(x)=cx$ for $x=1,2,3,4$ is a PMF. Find $c$.`, hint: 'The probabilities sum to 1.', num: 0.1, tol: 1e-9, why: r`$10c=1$.` },
      { p: r`$X$ is the number of heads in two fair tosses. Find $P(X=1)$.`, hint: 'HT or TH.', num: 0.5, tol: 1e-9, why: r`$2/4$.` },
    ],
    qs: [
      nq('application', r`Two fair dice are rolled and $X$ is the larger number. Find $P(X=6)$. (4 decimal places)`, 0.3056, 0.0005, r`$1-(5/6)^2=11/36$.`, 'PMF of a maximum'),
      nq('application', r`$p(k)=c/k$ for $k=1,2,3$ is a PMF. Find $c$. (4 decimal places)`, 0.5455, 0.0005, r`$c(1+\tfrac12+\tfrac13)=1$, so $c=6/11$.`, 'Normalising a PMF'),
      nq('application', r`$X$ is the number of heads in three fair tosses. Find $P(X\ge2)$.`, 0.5, 1e-9, r`$3/8+1/8$.`, 'Using a PMF'),
      mc('concept', 'Which list can be a PMF on {0, 1, 2}?', [
        ['0.2, 0.5, 0.3', 'Correct: non-negative and sums to 1.'],
        ['0.5, 0.5, 0.5', 'Sums to 1.5.'],
        ['0.6, −0.1, 0.5', 'Negative probability.'],
        ['0.1, 0.2, 0.3', 'Sums to 0.6.'],
      ], 'Non-negative, summing to 1.', 'PMF conditions', 1),
      mc('transfer', 'A shop records the number of customers in each hour. Why is it a random variable rather than an event?', [
        ['It assigns a number to every outcome, and events like “more than 10 customers” are built from it', 'Correct.'],
        ['Because it is unpredictable', 'Events are unpredictable too.'],
        ['Because it can be zero', 'Irrelevant.'],
        ['Because hours are continuous', 'The count is discrete.'],
      ], 'Random variables are numerical summaries of outcomes.', 'Random variables'),
      mc('interpretation', 'X counts heads and Y counts tails in three fair tosses. What is true?', [
        ['X and Y have the same PMF but are different random variables (Y = 3 − X)', 'Correct: same distribution, different functions.'],
        ['X = Y', 'They are equal only when there are 1.5 heads, which never happens.'],
        ['They have different PMFs', 'By symmetry the PMFs agree.'],
        ['Y is not a random variable', 'It is.'],
      ], 'A distribution does not determine the variable.', 'Distribution versus variable'),
    ],
  },
  {
    id: 'pt-u3-3-2',
    title: 'Continuous Random Variables',
    core: r`A random variable is **continuous** if there is a **density** $f\ge0$ with

$$P(a\le X\le b)=\int_a^b f(x)\,dx\qquad\text{and}\qquad\int_{-\infty}^{\infty}f(x)\,dx=1.$$

Probabilities are **areas** under the density. A single point has probability zero, $P(X=a)=0$, so it does not matter whether interval endpoints are included.

A density value is **not** a probability: $f(x)$ can exceed 1. What it means is that $P(x\le X\le x+\Delta x)\approx f(x)\,\Delta x$ for small $\Delta x$. Its units are “probability per unit of $x$”.

To use a density given up to a constant, normalise it first: if $f(x)=cx$ on $[0,2]$, then $c\int_0^2x\,dx=2c=1$ gives $c=\tfrac12$, and $P(0\le X\le1)=\int_0^1\tfrac x2\,dx=\tfrac14$.

The **uniform** density on $[a,b]$ is $1/(b-a)$; probabilities are lengths divided by $b-a$. The **exponential** density $\lambda e^{-\lambda x}$ for $x\ge0$ models waiting times: $P(X>t)=e^{-\lambda t}$.`,
    terms: [
      ['Probability density function', r`A function $f\ge0$ with total integral 1 whose integrals give probabilities.`],
      ['Continuous random variable', 'One with a density; every single value has probability 0.'],
      ['Normalising constant', 'The factor that makes a density integrate to 1.'],
      ['Uniform distribution', r`Density $1/(b-a)$ on $[a,b]$.`],
    ],
    math: [[r`P(a\le X\le b)=\int_a^b f(x)\,dx,\qquad P(x\le X\le x+\Delta x)\approx f(x)\Delta x`, 'Densities give probabilities by integration.']],
    example: {
      title: 'A cubic density',
      q: r`$f(x)=3x^2$ on $[0,1]$. Find $P(X\le\tfrac12)$.`,
      a: r`$\int_0^{1/2}3x^2\,dx=x^3\big|_0^{1/2}=\tfrac18=0.125$. Most of the probability sits near 1, where the density is large.`,
    },
    pitfall: [r`$f(x)$ is the probability that $X=x$.`, r`$P(X=x)=0$ for a continuous variable. $f(x)$ is a probability **per unit length**; a density of 3 on an interval of length 0.01 gives probability about 0.03.`],
    extension: ['Neither discrete nor continuous', r`A rainfall amount can be exactly 0 with probability 0.6 and otherwise spread continuously. Such **mixed** distributions are handled with CDFs (next topic) or with measure theory.`],
    checks: [
      { p: r`$f(x)=cx$ on $[0,2]$ is a density. Find $c$.`, hint: r`$\int_0^2 x\,dx=2$.`, num: 0.5, tol: 1e-9, why: r`$2c=1$.` },
      { p: r`With $f(x)=x/2$ on $[0,2]$, find $P(0\le X\le1)$.`, hint: r`$\int_0^1 x/2\,dx$.`, num: 0.25, tol: 1e-9, why: r`$\tfrac{1}{4}$.` },
    ],
    qs: [
      nq('application', r`$f(x)=3x^2$ on $[0,1]$. Find $P(X\le0.5)$.`, 0.125, 1e-9, r`$0.5^3$.`, 'Integrating a density'),
      nq('application', r`$X$ has density $2e^{-2x}$ for $x\ge0$. Find $P(X>1)$. (4 decimal places)`, 0.1353, 0.0005, r`$e^{-2}\approx0.1353$.`, 'Exponential tails'),
      nq('application', r`$X$ is uniform on $[2,6]$. Find $P(3<X<4)$.`, 0.25, 1e-9, r`Length 1 out of 4.`, 'Uniform distribution'),
      mc('concept', r`A density has $f(0.1)=4$. What does this mean?`, [
        [r`$P(0.1\le X\le0.1+h)\approx4h$ for small $h$`, 'Correct: density is probability per unit length.'],
        [r`$P(X=0.1)=4$`, 'Point probabilities are 0, and no probability exceeds 1.'],
        ['The density is invalid', 'Densities may exceed 1 on short intervals.'],
        [r`$P(X\le0.1)=4$`, 'That would exceed 1.'],
      ], 'Densities can exceed 1; probabilities cannot.', 'Meaning of a density', 1),
      mc('transfer', 'A bus arrives at a uniformly random time between 8:00 and 8:20. Why is P(it arrives at exactly 8:10) = 0, yet it does arrive at some exact time?', [
        ['Each single instant has probability 0; only intervals of time carry probability', 'Correct: probability 0 does not mean impossible.'],
        ['Because 8:10 is the middle', 'Every instant has probability 0.'],
        ['The model is wrong', 'It is a standard and useful model.'],
        ['Because buses are late', 'Irrelevant.'],
      ], 'For continuous variables, probability zero ≠ impossible.', 'Point probabilities'),
      mc('interpretation', 'Two densities on [0, 1]: f(x) = 2x and g(x) = 2 − 2x. What do they say about where X falls?', [
        ['f puts more probability near 1, g near 0', 'Correct: the density is high where the variable tends to be.'],
        ['Both are uniform', 'Neither is constant.'],
        ['f(1) = 2 means X = 1 with probability 2', 'Densities are not point probabilities.'],
        ['They are not valid densities', 'Both integrate to 1.'],
      ], 'Read a density as where probability is concentrated.', 'Reading densities'),
    ],
  },
  {
    id: 'pt-u3-3-3',
    title: 'Cumulative Distribution Functions',
    core: r`Every random variable, discrete, continuous or mixed, has a **cumulative distribution function** (CDF)

$$F(x)=P(X\le x).$$

$F$ is non-decreasing, tends to 0 at $-\infty$ and to 1 at $+\infty$, and is right-continuous. Interval probabilities come from differences: $P(a<X\le b)=F(b)-F(a)$.

For a discrete variable, $F$ is a **staircase** that jumps by $p(x)$ at each value $x$. For a continuous variable, $F$ is continuous and $F'(x)=f(x)$: the density is the slope of the CDF, and $F(x)=\int_{-\infty}^x f(t)\,dt$.

The **quantile** $q_p$ solves $F(q_p)=p$; the **median** is $q_{0.5}$. For the exponential distribution with rate $\lambda$, $F(x)=1-e^{-\lambda x}$, so the median is $\ln2/\lambda$, which is smaller than the mean $1/\lambda$: a long right tail pulls the mean up.

Quantiles also drive simulation. If $U$ is uniform on $(0,1)$, then $F^{-1}(U)$ has CDF $F$ (**inverse-transform sampling**). That is how computers turn uniform random numbers into exponential or normal ones.`,
    terms: [
      ['Cumulative distribution function', r`$F(x)=P(X\le x)$.`],
      ['Quantile', r`A value $q_p$ with $F(q_p)=p$.`],
      ['Median', 'The 0.5 quantile.'],
      ['Inverse-transform sampling', r`Generating $X=F^{-1}(U)$ from a uniform $U$.`],
    ],
    math: [[r`P(a<X\le b)=F(b)-F(a),\qquad f(x)=F'(x),\qquad q_{0.5}=\tfrac{\ln2}{\lambda}\ \text{for Exp}(\lambda)`, 'Working with a CDF.']],
    example: {
      title: 'From CDF to density',
      q: r`$F(x)=x^2$ for $0\le x\le1$. Find the density and the median.`,
      a: r`$f(x)=2x$. The median solves $x^2=0.5$: $x=\sqrt{0.5}\approx0.7071$.`,
    },
    pitfall: [r`$P(a\le X\le b)=F(b)-F(a)$ for every random variable.`, r`For a discrete variable with a jump at $a$, that misses $P(X=a)$. The exact rule is $P(a<X\le b)=F(b)-F(a)$.`],
    extension: ['The empirical CDF', r`From data $x_1,\dots,x_n$, the empirical CDF is the share of observations $\le x$. By the Glivenko–Cantelli theorem it converges uniformly to the true $F$; the Kolmogorov–Smirnov test measures the largest gap.`],
    checks: [
      { p: r`$F(x)=x^2$ on $[0,1]$. Find $P(X\le0.5)$.`, hint: 'Evaluate F.', num: 0.25, tol: 1e-9, why: r`$0.5^2$.` },
      { p: r`$F(x)=x^2$ on $[0,1]$. Find the median. (4 decimal places)`, hint: r`Solve $x^2=0.5$.`, num: 0.7071, tol: 0.0005, why: r`$\sqrt{0.5}$.` },
    ],
    qs: [
      nq('application', r`$F(x)=1-e^{-x/2}$ for $x\ge0$. Find $P(1<X\le3)$. (4 decimal places)`, 0.3834, 0.0005, r`$e^{-0.5}-e^{-1.5}\approx0.6065-0.2231$.`, 'Differences of the CDF'),
      nq('application', r`Find the median of the exponential distribution with rate $\lambda=2$. (4 decimal places)`, 0.3466, 0.0005, r`$\ln2/2$.`, 'Quantiles'),
      nq('application', r`$X$ is a fair die roll. Find $F(4)=P(X\le4)$. (4 decimal places)`, 0.6667, 0.0005, r`$4/6$.`, 'Staircase CDF'),
      mc('concept', 'Which function can be a CDF?', [
        [r`$F(x)=1-e^{-x}$ for $x\ge0$, and 0 for $x<0$`, 'Correct: non-decreasing from 0 to 1.'],
        [r`$F(x)=e^{-x}$ for $x\ge0$`, 'Decreasing.'],
        [r`$F(x)=2x$ on $[0,1]$`, 'Reaches 2.'],
        [r`$F(x)=\sin x$`, 'Not monotone and negative.'],
      ], 'Non-decreasing from 0 to 1, right-continuous.', 'CDF properties', 1),
      mc('transfer', 'A program needs exponential waiting times but only has a uniform random-number generator. What should it compute?', [
        ['−ln(1 − U)/λ, the inverse of the exponential CDF applied to U', 'Correct: inverse-transform sampling.'],
        ['λU', 'That is uniform on [0, λ].'],
        ['e^{−λU}', 'Not exponentially distributed.'],
        ['U²', 'Not exponential.'],
      ], 'X = F⁻¹(U) has CDF F.', 'Inverse-transform sampling'),
      mc('interpretation', 'Waiting times have median 3 minutes and mean 6 minutes. What shape does this suggest?', [
        ['A long right tail: a few very long waits raise the mean', 'Correct.'],
        ['A symmetric distribution', 'Then mean and median would match.'],
        ['A long left tail', 'That would pull the mean below the median.'],
        ['An error in the data', 'Skewed data are common.'],
      ], 'Mean above median points to right skew.', 'Medians and means'),
    ],
  },
  {
    id: 'pt-u3-3-4',
    title: 'Transformations',
    core: r`If $Y=g(X)$, the distribution of $Y$ follows from that of $X$.

**Discrete:** add up the probabilities of all $x$ that map to $y$: $P(Y=y)=\sum_{x:\,g(x)=y}p(x)$. If $X$ is $-1,0,1$ with probability $1/3$ each, then $Y=X^2$ is 1 with probability $2/3$.

**Continuous, CDF method:** compute $F_Y(y)=P(g(X)\le y)$ by solving the inequality for $X$, then differentiate. For $X$ uniform on $(0,1)$ and $Y=X^2$: $F_Y(y)=P(X\le\sqrt y)=\sqrt y$, so $f_Y(y)=\dfrac{1}{2\sqrt y}$ on $(0,1)$.

**Monotone $g$, change of variables:** if $g$ is increasing or decreasing and differentiable,

$$f_Y(y)=f_X\big(g^{-1}(y)\big)\,\left|\frac{d}{dy}g^{-1}(y)\right|.$$

The factor $|dx/dy|$ accounts for stretching: where $g$ spreads values out, the density thins.

**Linear maps** are the commonest case. For $Y=aX+b$ with $a\neq0$, $f_Y(y)=\frac1{|a|}f_X\!\left(\frac{y-b}{a}\right)$. Changing units, °C to °F say, is such a map.`,
    terms: [
      ['Transformation', r`A new random variable $Y=g(X)$.`],
      ['CDF method', r`Find $F_Y$ from $P(g(X)\le y)$, then differentiate.`],
      ['Change-of-variables formula', r`$f_Y(y)=f_X(g^{-1}(y))\,|dg^{-1}/dy|$ for monotone $g$.`],
      ['Jacobian factor', r`The term $|dx/dy|$ that corrects for stretching.`],
    ],
    math: [[r`f_Y(y)=f_X\big(g^{-1}(y)\big)\left|\frac{dg^{-1}}{dy}\right|,\qquad Y=aX+b\ \Rightarrow\ f_Y(y)=\tfrac1{|a|}f_X\!\left(\tfrac{y-b}{a}\right)`, 'Change of variables.']],
    example: {
      title: 'Squaring a uniform',
      q: r`$X$ is uniform on $(0,1)$ and $Y=X^2$. Find $P(Y\le0.25)$ and the density of $Y$ at 0.25.`,
      a: r`$P(Y\le0.25)=P(X\le0.5)=0.5$. $f_Y(y)=1/(2\sqrt y)$, so $f_Y(0.25)=1$.`,
    },
    pitfall: [r`$f_Y(y)=f_X(g^{-1}(y))$.`, r`The Jacobian factor $|dg^{-1}/dy|$ is needed, or the new density will not integrate to 1.`],
    extension: ['The probability integral transform', r`If $X$ is continuous with CDF $F$, then $F(X)$ is uniform on $(0,1)$. It is the reverse of inverse-transform sampling, and it is why p-values are uniform under the null hypothesis.`],
    checks: [
      { p: r`$X$ is uniform on $(0,1)$ and $Y=2X+3$. Find $P(Y\le4)$.`, hint: r`$Y\le4$ means $X\le0.5$.`, num: 0.5, tol: 1e-9, why: r`$P(X\le0.5)=0.5$.` },
      { p: r`$X$ is $-1,0,1$ with probability $1/3$ each. Find $P(X^2=1)$. (4 decimal places)`, hint: 'Two values map to 1.', num: 0.6667, tol: 0.0005, why: r`$2/3$.` },
    ],
    qs: [
      nq('application', r`$X$ is uniform on $(0,1)$ and $Y=X^2$. Find $P(Y\le0.25)$.`, 0.5, 1e-9, r`$P(X\le0.5)$.`, 'CDF method'),
      nq('application', r`$X$ is uniform on $(0,1)$ and $Y=X^2$. Find the density $f_Y(0.25)$.`, 1, 1e-9, r`$1/(2\sqrt{0.25})=1$.`, 'Change of variables'),
      nq('application', r`$X$ is exponential with rate 1 and $Y=2X$. Find $P(Y>2)$. (4 decimal places)`, 0.3679, 0.0005, r`$P(X>1)=e^{-1}$.`, 'Linear transformation'),
      mc('concept', r`Why does the change-of-variables formula include $|dx/dy|$?`, [
        ['To account for how g stretches or squeezes intervals, so the probability in each interval is preserved', 'Correct.'],
        ['To make the density positive only', 'The absolute value does that, but the factor itself rescales.'],
        ['Because densities are derivatives of g', 'They are derivatives of the CDF.'],
        ['It is optional for linear maps', 'Even linear maps need 1/|a|.'],
      ], 'Probability is conserved; density changes with stretching.', 'Jacobian factor', 1),
      mc('transfer', 'Temperatures in °C have density f. What is the density of the same temperatures in °F, Y = 1.8X + 32?', [
        ['f((y − 32)/1.8) / 1.8', 'Correct: linear change of variables.'],
        ['f(1.8y + 32)', 'Wrong direction and no factor.'],
        ['1.8 f((y − 32)/1.8)', 'The factor is 1/1.8.'],
        ['f(y)', 'Units changed, so the density must change.'],
      ], 'Divide by |a|.', 'Linear transformations'),
      mc('interpretation', 'If U is uniform on (0, 1), Y = U² has density 1/(2√y). What does the shape tell you?', [
        ['Squaring pushes values towards 0, so Y is more likely to be small', 'Correct: the density is large near 0.'],
        ['Y is uniform too', 'Its density is not constant.'],
        ['Y is more likely near 1', 'Squaring a number in (0, 1) makes it smaller.'],
        ['Y has probability 0 near 0', 'The density is largest there.'],
      ], 'Nonlinear maps reshape distributions.', 'Reading a transformed density'),
    ],
  },
  /* ---------------- Unit 4: Distributions ---------------- */
  {
    id: 'pt-u4-4-1',
    title: 'Bernoulli, Binomial, Geometric and Poisson',
    core: r`Four discrete families cover a huge range of counting problems. Each has a **story**.

- **Bernoulli($p$)**: one trial, success (1) with probability $p$, failure (0) otherwise.
- **Binomial($n,p$)**: the number of successes in $n$ independent Bernoulli($p$) trials. $P(X=k)=\binom nk p^k(1-p)^{n-k}$, with mean $np$ and variance $np(1-p)$.
- **Geometric($p$)**: the number of trials up to and including the first success. $P(X=k)=(1-p)^{k-1}p$ for $k=1,2,\dots$, with mean $1/p$. It is **memoryless**: past failures do not make success more likely.
- **Poisson($\lambda$)**: counts of rare events in a fixed window (calls per minute, decays per second, typos per page). $P(X=k)=e^{-\lambda}\lambda^k/k!$, with mean and variance both $\lambda$.

The Poisson is the **limit of the binomial** when $n$ is large, $p$ small and $np=\lambda$ moderate. For 100 trials with $p=0.02$, the binomial gives $P(X=0)=0.98^{100}\approx0.1326$ and the Poisson(2) gives $e^{-2}\approx0.1353$. Many small independent chances add up to a Poisson count.`,
    terms: [
      ['Binomial distribution', r`Number of successes in $n$ independent trials with success probability $p$.`],
      ['Geometric distribution', 'Number of trials until the first success.'],
      ['Poisson distribution', r`$P(X=k)=e^{-\lambda}\lambda^k/k!$; counts of rare events.`],
      ['Poisson approximation', r`Binomial$(n,p)\approx$ Poisson$(np)$ when $n$ is large and $p$ small.`],
    ],
    math: [[r`\binom nk p^k(1-p)^{n-k},\qquad (1-p)^{k-1}p,\qquad e^{-\lambda}\frac{\lambda^k}{k!}`, 'Binomial, geometric and Poisson PMFs.']],
    example: {
      title: 'Typing errors',
      q: r`A page has on average 3 typos, modelled as Poisson(3). What is the probability of at most 2?`,
      a: r`$e^{-3}\left(1+3+\tfrac{9}{2}\right)=8.5e^{-3}\approx0.4232$.`,
    },
    pitfall: ['A binomial model fits any count of successes.', r`It needs a **fixed** number of trials, **independent** trials and a **constant** $p$. Drawing cards without replacement breaks independence (that is the hypergeometric distribution).`],
    extension: ['Why Poisson for rare events', r`Divide an hour into $n$ tiny slots, each with an event with probability $\lambda/n$. Binomial$(n,\lambda/n)\to$ Poisson$(\lambda)$ as $n\to\infty$, because $(1-\lambda/n)^n\to e^{-\lambda}$. Bortkiewicz’s 1898 study of deaths by horse kick in the Prussian army is the classic data set.`],
    checks: [
      { p: r`$X\sim$ Binomial$(10,0.5)$. Find $P(X=5)$. (4 decimal places)`, hint: r`$\binom{10}{5}/2^{10}$`, num: 0.2461, tol: 0.0005, why: r`$252/1024$.` },
      { p: r`$X\sim$ Poisson$(2)$. Find $P(X=0)$. (4 decimal places)`, hint: r`$e^{-2}$`, num: 0.1353, tol: 0.0005, why: r`$e^{-2}\approx0.1353$.` },
    ],
    qs: [
      nq('application', r`Each attempt succeeds independently with probability 0.2. What is the probability the first success is on attempt 3?`, 0.128, 1e-9, r`$0.8^2\cdot0.2$.`, 'Geometric distribution'),
      nq('application', r`$X\sim$ Poisson$(3)$. Find $P(X\le2)$. (4 decimal places)`, 0.4232, 0.0005, r`$8.5e^{-3}$.`, 'Poisson distribution'),
      nq('application', r`$X\sim$ Binomial$(100,0.02)$. Find $P(X=0)$ exactly. (4 decimal places)`, 0.1326, 0.0005, r`$0.98^{100}\approx0.1326$, close to the Poisson value $0.1353$.`, 'Poisson approximation'),
      mc('concept', 'Which situation is binomial?', [
        ['The number of heads in 20 tosses of a fair coin', 'Correct: fixed n, independent trials, constant p.'],
        ['The number of tosses until the first head', 'Geometric.'],
        ['The number of aces in 5 cards dealt without replacement', 'Hypergeometric: draws are dependent.'],
        ['The number of emails arriving in an hour', 'Typically Poisson.'],
      ], 'Fixed n, independence, constant p.', 'Choosing a model', 1),
      mc('transfer', 'A rare manufacturing defect affects 1 in 1000 items. In a batch of 3000, which model is natural, and with what parameter?', [
        ['Poisson with λ = 3', 'Correct: many trials, small p, np = 3.'],
        ['Geometric with p = 0.001', 'That counts items until the first defect.'],
        ['Normal with mean 3000', 'The count of defects has mean 3.'],
        ['Binomial with n = 1000', 'The batch has 3000 items.'],
      ], 'Binomial(n, p) ≈ Poisson(np) for rare events.', 'Poisson approximation'),
      mc('interpretation', 'A geometric waiting time is memoryless. What does that mean for someone who has failed 10 times?', [
        ['The number of further attempts needed has the same distribution as at the start', 'Correct.'],
        ['Success is now more likely', 'That is the gambler’s fallacy.'],
        ['Success is now less likely', 'Each trial has the same p.'],
        ['They have used up their bad luck', 'Trials have no memory.'],
      ], 'P(X > m + n | X > m) = P(X > n).', 'Memorylessness'),
    ],
  },
  {
    id: 'pt-u4-4-2',
    title: 'Uniform, Exponential and Normal',
    core: r`Three continuous families are used everywhere.

- **Uniform($a,b$)**: density $1/(b-a)$ on $[a,b]$; mean $(a+b)/2$, variance $(b-a)^2/12$. It models “no information except the range”, and it is the raw material of simulation.
- **Exponential($\lambda$)**: density $\lambda e^{-\lambda x}$ for $x\ge0$; $P(X>t)=e^{-\lambda t}$; mean $1/\lambda$. It is the waiting time between events of a Poisson process and the only **memoryless** continuous distribution: $P(X>s+t\mid X>s)=P(X>t)$.
- **Normal($\mu,\sigma^2$)**: density $\dfrac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}$, the bell curve. Sums of many small independent effects are approximately normal (Unit 7).

Any normal can be **standardised**: $Z=(X-\mu)/\sigma$ is standard normal $N(0,1)$, whose CDF is written $\Phi$. So $P(X\le x)=\Phi\big((x-\mu)/\sigma\big)$. Useful landmarks: about 68% of the probability lies within $1\sigma$ of the mean, 95% within $1.96\sigma$, and 99.7% within $3\sigma$.

For IQ scores modelled as $N(100,15^2)$, $P(X>130)=P(Z>2)\approx0.0228$.`,
    terms: [
      ['Exponential distribution', r`Density $\lambda e^{-\lambda x}$; waiting times; memoryless.`],
      ['Normal distribution', r`The bell curve with mean $\mu$ and variance $\sigma^2$.`],
      ['Standard normal', r`$N(0,1)$, with CDF $\Phi$.`],
      ['Standardisation', r`$Z=(X-\mu)/\sigma$.`],
    ],
    math: [[r`P(X>s+t\mid X>s)=e^{-\lambda t},\qquad P(X\le x)=\Phi\!\left(\frac{x-\mu}{\sigma}\right)`, 'Memorylessness and standardisation.']],
    example: {
      title: 'A light bulb',
      q: r`Lifetimes are exponential with mean 10 years. A bulb has lasted 5 years. What is the probability it lasts beyond 12?`,
      a: r`By memorylessness it must last 7 more years: $e^{-7/10}\approx0.4966$. The 5 years already survived do not matter.`,
    },
    pitfall: ['The normal distribution fits any data well enough.', r`Normal tails fall off extremely fast. Incomes, file sizes and earthquake energies have heavy tails, and a normal model badly underestimates their extremes.`],
    extension: ['Why the normal has $\sqrt{2\pi}$', r`$\int e^{-x^2/2}\,dx=\sqrt{2\pi}$ comes from squaring the integral and switching to polar coordinates, the same trick as in Multivariable Calculus.`],
    checks: [
      { p: r`$X$ is exponential with mean 2. Find $P(X>2)$. (4 decimal places)`, hint: r`$e^{-t/\text{mean}}$`, num: 0.3679, tol: 0.0005, why: r`$e^{-1}$.` },
      { p: r`$Z\sim N(0,1)$. Find $P(|Z|<1.96)$. (2 decimal places)`, hint: 'A landmark.', num: 0.95, tol: 0.005, why: r`$2\Phi(1.96)-1\approx0.95$.` },
    ],
    qs: [
      nq('application', r`$X\sim N(100,15^2)$. Find $P(X>130)$. (4 decimal places)`, 0.0228, 0.0005, r`$1-\Phi(2)\approx0.0228$.`, 'Standardisation'),
      nq('application', r`Lifetimes are exponential with mean 10. Given survival to 5, find $P(X>12\mid X>5)$. (4 decimal places)`, 0.4966, 0.0005, r`$e^{-0.7}$.`, 'Memorylessness'),
      nq('application', r`Find the variance of the uniform distribution on $[0,10]$. (2 decimal places)`, 8.33, 0.005, r`$100/12\approx8.33$.`, 'Uniform distribution'),
      mc('concept', 'Which continuous distribution is memoryless?', [
        ['The exponential', 'Correct, and it is the only one.'],
        ['The normal', 'Not memoryless.'],
        ['The uniform', 'A uniform on [0, 10] that has survived to 9 has at most 1 left.'],
        ['All of them', 'Only the exponential.'],
      ], 'Memorylessness characterises the exponential.', 'Memorylessness', 1),
      mc('transfer', 'Heights of adults are roughly N(170 cm, 10²). A doorway is 200 cm. About what share of adults must duck?', [
        ['About 0.13%, the chance of exceeding 3σ', 'Correct: P(Z > 3) ≈ 0.00135.'],
        ['About 5%', 'That is beyond 1.96σ on both sides.'],
        ['About 16%', 'That is beyond 1σ.'],
        ['None', 'The normal model gives a small but positive share.'],
      ], 'Standardise: (200 − 170)/10 = 3.', 'Using the normal'),
      mc('interpretation', 'A risk model assumed daily losses were normal, and a “25-sigma” loss happened. What should you conclude?', [
        ['The normal model badly understated the tails', 'Correct: under a normal, such an event would essentially never occur.'],
        ['It was simply very bad luck', 'Under the model its probability is astronomically small.'],
        ['σ was measured correctly', 'The model, not just σ, is suspect.'],
        ['Losses are uniform', 'No evidence for that.'],
      ], 'Extreme events test the tails of a model.', 'Model checking'),
    ],
  },
  {
    id: 'pt-u4-4-3',
    title: 'Gamma and Beta',
    core: r`Two flexible families extend the exponential and the uniform.

The **gamma distribution** with shape $\alpha>0$ and rate $\lambda>0$ has density
$$f(x)=\frac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x},\qquad x>0,$$
with mean $\alpha/\lambda$ and variance $\alpha/\lambda^2$. For whole-number $\alpha=n$ it is the **waiting time for the $n$-th event** of a Poisson process with rate $\lambda$, the sum of $n$ independent exponentials. So $P(X>t)=P(\text{fewer than } n \text{ events by } t)=\sum_{k=0}^{n-1}e^{-\lambda t}(\lambda t)^k/k!$. The gamma function $\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}dx$ extends the factorial: $\Gamma(n)=(n-1)!$.

The **beta distribution** with parameters $a,b>0$ lives on $[0,1]$:
$$f(x)=\frac{x^{a-1}(1-x)^{b-1}}{B(a,b)},\qquad B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)},$$
with mean $a/(a+b)$ and variance $\dfrac{ab}{(a+b)^2(a+b+1)}$. Beta$(1,1)$ is uniform. Because it lives on $[0,1]$, the beta models **unknown proportions**. After $s$ successes and $f$ failures, a Beta$(a,b)$ belief about a success rate becomes Beta$(a+s,b+f)$: the beta is the conjugate prior for binomial data.`,
    terms: [
      ['Gamma distribution', r`Shape $\alpha$, rate $\lambda$; waiting time for the $\alpha$-th Poisson event when $\alpha$ is whole.`],
      ['Gamma function', r`$\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}dx$; $\Gamma(n)=(n-1)!$.`],
      ['Beta distribution', r`A family of densities on $[0,1]$ with parameters $a,b$.`],
      ['Conjugate prior', 'A prior that stays in the same family after updating with data.'],
    ],
    math: [[r`E[\text{Gamma}(\alpha,\lambda)]=\frac{\alpha}{\lambda},\quad \text{Var}=\frac{\alpha}{\lambda^2};\qquad E[\text{Beta}(a,b)]=\frac{a}{a+b}`, 'Moments.']],
    example: {
      title: 'Third customer',
      q: r`Customers arrive as a Poisson process at 2 per hour. How long until the third, on average, and with what variance?`,
      a: r`Gamma$(3,2)$: mean $3/2=1.5$ hours, variance $3/4=0.75$ hours².`,
    },
    pitfall: ['A Beta(2, 3) variable can take any positive value.', r`Beta variables live on $[0,1]$; they model proportions and probabilities.`],
    extension: ['Chi-squared', r`The chi-squared distribution with $k$ degrees of freedom, used in tests of fit, is Gamma$(k/2,\tfrac12)$: the sum of squares of $k$ independent standard normals.`],
    checks: [
      { p: r`Find the mean of Gamma(shape 3, rate 2).`, hint: r`$\alpha/\lambda$.`, num: 1.5, tol: 1e-9, why: r`$3/2$.` },
      { p: r`Find the mean of Beta(2, 3).`, hint: r`$a/(a+b)$.`, num: 0.4, tol: 1e-9, why: r`$2/5$.` },
    ],
    qs: [
      nq('application', r`$X\sim$ Gamma(shape 2, rate 1). Find $P(X>2)$. (4 decimal places)`, 0.406, 0.0005, r`Fewer than 2 Poisson(2) events: $e^{-2}(1+2)\approx0.4060$.`, 'Gamma tails'),
      nq('application', r`$X\sim$ Beta(2, 1), density $2x$. Find $P(X<0.5)$.`, 0.25, 1e-9, r`$\int_0^{0.5}2x\,dx=0.25$.`, 'Beta probabilities'),
      nq('application', r`Find the variance of Beta(3, 2).`, 0.04, 1e-9, r`$\frac{6}{25\cdot6}=0.04$.`, 'Beta variance'),
      mc('concept', 'Gamma(n, λ) with whole-number n is…', [
        ['the sum of n independent Exponential(λ) waiting times', 'Correct.'],
        ['the number of events in time n', 'That is Poisson(λn).'],
        ['a distribution on [0, 1]', 'That is the beta.'],
        ['the same as Exponential(nλ)', 'That is the minimum of n exponentials, not the sum.'],
      ], 'Gamma = waiting time for the n-th event.', 'Gamma distribution', 1),
      mc('transfer', 'Before any data, a teacher’s belief about the share of students helped by a new revision method is Beta(1, 1). Then 7 of 10 students improve. What is the updated belief?', [
        ['Beta(8, 4), with mean 2/3', 'Correct: add successes to a and failures to b.'],
        ['Beta(7, 3)', 'The prior parameters must be added.'],
        ['Binomial(10, 0.7)', 'That is the data model, not the belief about the rate.'],
        ['Uniform on [0, 1] still', 'Data change the belief.'],
      ], 'Beta prior + binomial data → beta posterior.', 'Conjugate priors'),
      mc('interpretation', 'Beta(50, 50) and Beta(1, 1) both have mean 0.5. What is the difference?', [
        ['Beta(50, 50) is tightly concentrated near 0.5; Beta(1, 1) is uniform', 'Correct: larger parameters mean more certainty.'],
        ['There is none', 'Their variances differ greatly.'],
        ['Beta(1, 1) is concentrated', 'It is flat.'],
        ['Beta(50, 50) is not a valid distribution', 'It is valid.'],
      ], 'Parameter size controls spread.', 'Reading beta parameters'),
    ],
  },
];

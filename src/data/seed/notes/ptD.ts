import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** The two-state weather chain used throughout Unit 8 (state 1 = sunny, 2 = rainy). */
const WEATHER = r`$$P=\begin{pmatrix}0.8&0.2\\0.4&0.6\end{pmatrix}$$`;

/** Probability Theory Units 7–8: limit theorems and Markov chains. */
export const ptD: NoteSpec[] = [
  /* ---------------- Unit 7: Limit Theorems ---------------- */
  {
    id: 'pt-u7-7-1',
    title: 'Markov and Chebyshev Inequalities',
    core: r`Sometimes we know only a mean, or a mean and a variance, and still want to bound the chance of an extreme value. Two inequalities do this for **every** distribution.

**Markov’s inequality.** If $X\ge0$ and $a>0$,
$$P(X\ge a)\le\frac{E[X]}{a}.$$
Reason: $X\ge a\,I_{\{X\ge a\}}$, so taking expectations gives $E[X]\ge a\,P(X\ge a)$. If the average wait is 2 minutes, at most 20% of waits last 10 minutes or more.

**Chebyshev’s inequality.** For any $X$ with mean $\mu$ and standard deviation $\sigma$, and $k>0$,
$$P(|X-\mu|\ge k\sigma)\le\frac1{k^2}.$$
It is Markov applied to $(X-\mu)^2$. At most 25% of any distribution lies 2 or more standard deviations from its mean, and at most $1/9$ lies 3 or more away.

The price of generality is looseness. For a normal variable the exact chance of being 2σ out is about 4.6%, far below Chebyshev’s 25%. The bounds matter when the distribution is unknown, and in proofs: Chebyshev gives the law of large numbers in one line.`,
    terms: [
      ['Markov’s inequality', r`$P(X\ge a)\le E[X]/a$ for $X\ge0$.`],
      ['Chebyshev’s inequality', r`$P(|X-\mu|\ge k\sigma)\le1/k^2$.`],
      ['Tail probability', r`A probability of the form $P(X\ge a)$ for large $a$.`],
      ['Distribution-free bound', 'A bound that holds whatever the distribution, given a few moments.'],
    ],
    math: [[r`P(X\ge a)\le\frac{E[X]}{a},\qquad P(|X-\mu|\ge k\sigma)\le\frac{1}{k^2}`, 'Markov and Chebyshev.']],
    example: {
      title: 'How many tosses?',
      q: r`How many tosses of a fair coin guarantee, by Chebyshev, that the share of heads is within 0.05 of 0.5 with probability at least 0.9?`,
      a: r`$\operatorname{Var}(\hat p)=0.25/n$. Chebyshev: $P(|\hat p-0.5|\ge0.05)\le\dfrac{0.25}{n\cdot0.0025}=\dfrac{100}{n}$. Setting $100/n\le0.1$ gives $n\ge1000$. (The CLT says about 271 suffice; Chebyshev is conservative.)`,
    },
    pitfall: ['Chebyshev gives the actual probability of a 2σ deviation.', r`It gives an upper bound, $1/4$. For most distributions the true value is much smaller.`],
    extension: ['Sharpness', r`Both bounds are attained by some distribution. For Chebyshev with $k=2$: $X=\pm2$ with probability $1/8$ each and 0 otherwise has $\sigma=1$ and $P(|X|\ge2)=1/4$ exactly.`],
    checks: [
      { p: r`$X\ge0$ has mean 2. What is Markov’s bound on $P(X\ge10)$?`, hint: r`$E[X]/a$.`, num: 0.2, tol: 1e-9, why: r`$2/10$.` },
      { p: r`What does Chebyshev give as an upper bound for $P(|X-\mu|\ge2\sigma)$?`, hint: r`$1/k^2$.`, num: 0.25, tol: 1e-9, why: r`$1/4$.` },
    ],
    qs: [
      nq('application', r`Give Chebyshev’s bound on $P(|X-\mu|\ge3\sigma)$. (4 decimal places)`, 0.1111, 0.0005, r`$1/9$.`, 'Chebyshev’s inequality'),
      nq('application', r`$X$ is exponential with mean 1. Give Markov’s bound on $P(X\ge3)$. (4 decimal places; the exact value is $e^{-3}\approx0.0498$.)`, 0.3333, 0.0005, r`$1/3$.`, 'Markov’s inequality'),
      nq('application', r`By Chebyshev, how many fair-coin tosses guarantee $P(|\hat p-0.5|\ge0.05)\le0.1$?`, 1000, 0, r`$100/n\le0.1$ gives $n=1000$.`, 'Sample size from Chebyshev'),
      mc('concept', 'Markov’s inequality needs which assumption?', [
        ['X is non-negative (and has a finite mean)', 'Correct.'],
        ['X is normal', 'It holds for every non-negative X.'],
        ['X has a finite variance', 'That is needed for Chebyshev.'],
        ['X is discrete', 'Not needed.'],
      ], 'Non-negativity is essential.', 'Markov’s inequality', 1),
      mc('transfer', 'A factory knows only that a part’s length has mean 50 mm and SD 0.1 mm. What can it guarantee about parts outside 49.7–50.3 mm?', [
        ['At most 1/9 of parts, whatever the distribution', 'Correct: 0.3 mm is 3σ.'],
        ['Exactly 0.27% of parts', 'That assumes a normal distribution.'],
        ['None are outside', 'Nothing rules that out.'],
        ['At most 1/3', 'Chebyshev gives 1/k² = 1/9.'],
      ], 'Chebyshev works without knowing the shape.', 'Distribution-free guarantees'),
      mc('interpretation', 'Chebyshev gives 25% for a 2σ deviation, a normal model gives 4.6%. Why the difference?', [
        ['Chebyshev must cover every distribution, including heavy-tailed ones, so it is conservative', 'Correct.'],
        ['Chebyshev is wrong', 'It is a valid bound.'],
        ['The normal model is wrong', 'It is exact for normal data.'],
        ['They answer different questions', 'Both bound the same tail.'],
      ], 'General bounds are loose for specific distributions.', 'Sharpness of bounds'),
    ],
  },
  {
    id: 'pt-u7-7-2',
    title: 'The Law of Large Numbers',
    core: r`Let $X_1,X_2,\dots$ be i.i.d. with mean $\mu$ and variance $\sigma^2$, and let $\bar X_n=(X_1+\dots+X_n)/n$. Then $E[\bar X_n]=\mu$ and $\operatorname{Var}(\bar X_n)=\sigma^2/n$. Chebyshev gives, for any $\varepsilon>0$,
$$P(|\bar X_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\ \longrightarrow\ 0.$$
This is the **weak law of large numbers**: the sample mean **converges in probability** to the true mean. (The **strong law** says more: with probability 1, the sequence $\bar X_n$ actually converges to $\mu$.)

The law is why probability can be read as long-run frequency. Applied to indicators, the share of trials in which $A$ happens converges to $P(A)$. It is also why **Monte Carlo** methods work: to estimate $E[g(X)]$, simulate many $X$ and average $g$. The error shrinks like $\sigma/\sqrt n$, slowly but surely, and independently of dimension.

What the law does **not** say: it does not make the **sum** of deviations small. After 10,000 fair tosses, the share of heads is very close to 0.5, but the count of heads typically differs from 5000 by around 50. Averages settle; totals wander.`,
    terms: [
      ['Weak law of large numbers', r`$P(|\bar X_n-\mu|\ge\varepsilon)\to0$ for every $\varepsilon>0$.`],
      ['Strong law of large numbers', r`$\bar X_n\to\mu$ with probability 1.`],
      ['Convergence in probability', r`$P(|Y_n-c|\ge\varepsilon)\to0$ for every $\varepsilon>0$.`],
      ['Monte Carlo estimate', 'An average of simulated values used to estimate an expectation.'],
    ],
    math: [[r`P(|\bar X_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}`, 'The Chebyshev proof of the weak law.']],
    example: {
      title: 'Averaging dice',
      q: r`What is the standard deviation of the average of 100 fair dice?`,
      a: r`$\sqrt{(35/12)/100}\approx0.171$. The average is almost always between 3 and 4.`,
    },
    pitfall: ['After many heads, the law of large numbers makes tails more likely, to even things out.', r`The coin has no memory. Early imbalances are not corrected; they are **diluted** by the many later tosses.`],
    extension: ['When the law fails', r`For Cauchy-distributed data the mean does not exist, and $\bar X_n$ is Cauchy for every $n$: averaging does not help at all. Finite mean is essential.`],
    checks: [
      { p: r`Find the standard deviation of the average of 100 fair dice. (4 decimal places)`, hint: r`$\sqrt{(35/12)/100}$`, num: 0.1708, tol: 0.0005, why: r`$\sqrt{0.029167}$.` },
      { p: r`Find the standard deviation of the share of heads in 400 fair tosses.`, hint: r`$\sqrt{0.25/400}$`, num: 0.025, tol: 1e-9, why: r`$0.5/20$.` },
    ],
    qs: [
      nq('application', r`Chebyshev bound on $P(|\bar X-3.5|\ge0.5)$ for the average of 100 fair dice. (4 decimal places)`, 0.1167, 0.0005, r`$\dfrac{35/12}{100\cdot0.25}\approx0.1167$.`, 'Weak law'),
      nq('application', r`A Monte Carlo estimate of $p=0.3$ uses 10,000 independent indicators. Find its standard error. (4 significant figures)`, 0.004583, 0.000005, r`$\sqrt{0.21/10000}\approx0.004583$.`, 'Monte Carlo error'),
      nq('application', r`Values have $\sigma=1$. How many i.i.d. values are needed for the mean to have standard deviation 0.01?`, 10000, 0, r`$1/\sqrt n=0.01$.`, 'Sample size'),
      mc('concept', 'What does the weak law of large numbers state?', [
        ['For every ε > 0, P(|X̄ₙ − μ| ≥ ε) → 0', 'Correct: convergence in probability.'],
        ['X̄ₙ = μ for large n', 'It gets close, not equal.'],
        ['The sum X₁ + … + Xₙ approaches nμ', 'The sum’s deviation grows like √n.'],
        ['Every Xᵢ equals μ', 'No.'],
      ], 'Averages converge in probability.', 'Law of large numbers', 1),
      mc('transfer', 'An insurer with 100,000 independent similar policies can predict its total claims per policy much better than one with 100. Why?', [
        ['The average claim converges to its mean as the number of independent policies grows', 'Correct: the law of large numbers.'],
        ['Larger insurers have fewer claims', 'Per policy, claims are the same.'],
        ['Because claims are normal', 'Normality is not needed.'],
        ['Because the sum of claims is fixed', 'The sum varies more; the average varies less.'],
      ], 'Pooling makes averages predictable.', 'Risk pooling'),
      mc('interpretation', 'After 10,000 fair tosses the share of heads is 0.503. What does the law say about the next 10,000?', [
        ['The share will likely stay near 0.5; there is no pressure to “catch up”', 'Correct: imbalances are diluted, not corrected.'],
        ['Tails must now come up more often', 'That is the gambler’s fallacy.'],
        ['The share must stay at 0.503', 'It will fluctuate.'],
        ['The coin is biased', 'A 0.003 deviation is normal at this n.'],
      ], 'Dilution, not correction.', 'Gambler’s fallacy'),
    ],
  },
  {
    id: 'pt-u7-7-3',
    title: 'The Central Limit Theorem',
    core: r`The law of large numbers says $\bar X_n\to\mu$. The **central limit theorem** (CLT) says how the remaining error is distributed. For i.i.d. $X_i$ with mean $\mu$ and finite variance $\sigma^2$,
$$\frac{\bar X_n-\mu}{\sigma/\sqrt n}\ \xrightarrow{\ d\ }\ N(0,1),$$
equivalently $S_n=X_1+\dots+X_n$ is approximately $N(n\mu,n\sigma^2)$ for large $n$. Whatever the shape of the original distribution, skewed, discrete or flat, the standardised sum looks normal.

That is why the normal distribution is everywhere: measurement errors, heights and polling errors are sums of many small independent effects.

**Using it.** The sum of 100 fair dice has mean 350 and SD $\sqrt{100\cdot35/12}\approx17.08$. For a count (a sum of integers), apply a **continuity correction**: $P(S\ge370)\approx P\!\left(Z\ge\frac{369.5-350}{17.08}\right)\approx P(Z\ge1.14)\approx0.127$.

How large must $n$ be? For symmetric distributions $n\approx30$ is usually plenty; strong skew needs more. For binomials, $np$ and $n(1-p)$ of at least about 10 is a common rule. The CLT needs finite variance: sums of Cauchy variables never become normal.`,
    terms: [
      ['Central limit theorem', r`Standardised sums of i.i.d. finite-variance variables converge in distribution to $N(0,1)$.`],
      ['Convergence in distribution', 'The CDFs converge at every continuity point.'],
      ['Continuity correction', r`Adding or subtracting $\tfrac12$ when a normal approximates an integer-valued variable.`],
      ['Standard error', r`$\sigma/\sqrt n$, the SD of the sample mean.`],
    ],
    math: [[r`S_n\approx N(n\mu,\,n\sigma^2),\qquad \bar X_n\approx N\!\left(\mu,\,\frac{\sigma^2}{n}\right)`, 'The CLT in practice.']],
    example: {
      title: 'A fair coin, 100 tosses',
      q: r`Approximate $P(X\ge60)$ for $X\sim$ Binomial$(100,0.5)$.`,
      a: r`Mean 50, SD 5. With continuity correction, $P\!\left(Z\ge\frac{59.5-50}{5}\right)=P(Z\ge1.9)\approx0.0287$. The exact binomial value is about 0.0284.`,
    },
    pitfall: ['The CLT says large samples of data look normal.', r`It is about the **sum or mean**, not the data. A large sample from a skewed distribution is still skewed; its mean is approximately normal.`],
    extension: ['Berry–Esseen', r`The error of the normal approximation to the CDF of the standardised mean is at most $C\,E|X-\mu|^3/(\sigma^3\sqrt n)$ with $C<0.48$. Skewness slows convergence; it shrinks like $1/\sqrt n$.`],
    checks: [
      { p: r`Find the standard deviation of the sum of 100 fair dice. (2 decimal places)`, hint: r`$\sqrt{100\cdot35/12}$`, num: 17.08, tol: 0.005, why: r`$\sqrt{291.67}$.` },
      { p: r`Find $\Phi(1)=P(Z\le1)$. (4 decimal places)`, hint: 'About 68% lies within one SD.', num: 0.8413, tol: 0.0005, why: r`$0.5+0.3413$.` },
    ],
    qs: [
      nq('application', r`Using the CLT with continuity correction, approximate $P(S\ge370)$ for the sum $S$ of 100 fair dice. (3 decimal places)`, 0.127, 0.002, r`$z=19.5/17.08\approx1.14$, $P\approx0.127$.`, 'CLT for sums'),
      nq('application', r`Approximate $P(X\ge60)$ for $X\sim$ Binomial$(100,0.5)$ with continuity correction. (4 decimal places)`, 0.0287, 0.0005, r`$P(Z\ge1.9)$.`, 'Normal approximation to the binomial'),
      nq('application', r`Values have mean 50 and SD 12. Approximate $P(\bar X>53)$ for a sample of 36. (4 decimal places)`, 0.0668, 0.0005, r`$z=3/2=1.5$.`, 'CLT for means'),
      mc('concept', 'Which condition does the classical CLT need?', [
        ['Independent, identically distributed terms with finite variance', 'Correct.'],
        ['Normal terms', 'Then sums are exactly normal; the CLT is about non-normal terms.'],
        ['Symmetric terms', 'Skewed terms work too, just more slowly.'],
        ['At least 1000 terms', 'There is no fixed threshold.'],
      ], 'Finite variance is essential.', 'Central limit theorem', 1),
      mc('transfer', 'A poll of 1000 people finds 52% support. Why can a margin of error of about ±3 points be quoted?', [
        ['The sample share is approximately normal with SD √(0.25/1000) ≈ 0.016, and 1.96 × 0.016 ≈ 0.031', 'Correct: the CLT for a share.'],
        ['Because 3% of people refuse to answer', 'Non-response is a different issue.'],
        ['By Chebyshev', 'Chebyshev would give a much wider margin.'],
        ['Because 1000 is large enough to be exact', 'The margin quantifies remaining randomness.'],
      ], 'Margins of error come from the CLT.', 'Polling'),
      mc('interpretation', 'Daily rainfall is very skewed, but monthly totals look roughly bell-shaped. Why?', [
        ['A monthly total is a sum of about 30 daily amounts, and sums tend towards normal', 'Correct, provided the days are not too dependent.'],
        ['Rain becomes normal at the end of the month', 'Daily rain stays skewed.'],
        ['Because of the law of large numbers', 'That concerns the mean converging, not the shape.'],
        ['Coincidence', 'It is the CLT at work.'],
      ], 'Sums become approximately normal.', 'Why normal distributions appear'),
    ],
  },
  /* ---------------- Unit 8: Markov Chains ---------------- */
  {
    id: 'pt-u8-8-1',
    title: 'Transition Matrices',
    core: r`A **Markov chain** is a sequence of random states $X_0,X_1,X_2,\dots$ in which the future depends on the past only through the present:
$$P(X_{n+1}=j\mid X_n=i,\ X_{n-1},\dots,X_0)=P(X_{n+1}=j\mid X_n=i)=p_{ij}.$$
The numbers $p_{ij}$ form the **transition matrix** $P$: row $i$ lists where the chain goes from state $i$, so every row sums to 1 (a **stochastic matrix**).

A toy weather model with states 1 = sunny and 2 = rainy:
${WEATHER}
A sunny day is followed by rain with probability 0.2.

**Multi-step transitions** come from matrix powers. By the law of total probability over the middle day, $p^{(2)}_{ij}=\sum_k p_{ik}p_{kj}$, which is the $(i,j)$ entry of $P^2$; in general $P(X_n=j\mid X_0=i)=(P^n)_{ij}$ (the **Chapman–Kolmogorov** equations). Here $P(\text{sunny in 2 days}\mid\text{sunny})=0.8\cdot0.8+0.2\cdot0.4=0.72$.

If the starting state is random with row vector $\mu_0$, the distribution after $n$ steps is $\mu_0P^n$. Path probabilities multiply: $P(X_1=a,X_2=b\mid X_0=i)=p_{ia}p_{ab}$.`,
    terms: [
      ['Markov property', 'Given the present state, the future is independent of the past.'],
      ['Transition matrix', r`$P=(p_{ij})$ with $p_{ij}=P(X_{n+1}=j\mid X_n=i)$; rows sum to 1.`],
      ['n-step transition probability', r`$(P^n)_{ij}$.`],
      ['Chapman–Kolmogorov equations', r`$P^{m+n}=P^mP^n$.`],
    ],
    math: [[r`P(X_n=j\mid X_0=i)=(P^n)_{ij},\qquad \mu_n=\mu_0P^n`, 'Matrix powers give multi-step behaviour.']],
    example: {
      title: 'Two days ahead',
      q: r`In the weather chain, it rains today. What is the probability it rains in two days?`,
      a: r`$p^{(2)}_{22}=p_{21}p_{12}+p_{22}p_{22}=0.4\cdot0.2+0.6\cdot0.6=0.44$.`,
    },
    pitfall: ['Columns of a transition matrix sum to 1.', 'In this course rows sum to 1: each row is the distribution of the next state. (Some books use the transpose.)'],
    extension: ['Higher-order chains', r`If tomorrow depends on today and yesterday, use the pair (yesterday, today) as the state. The new chain is Markov again, at the cost of more states.`],
    checks: [
      { p: r`In the weather chain, what is the probability of rain tomorrow given sun today?`, hint: r`Entry $p_{12}$.`, num: 0.2, tol: 1e-9, why: 'Read it from row 1.' },
      { p: r`Find $P(\text{sunny in 2 days}\mid\text{sunny today})$.`, hint: r`$(P^2)_{11}$.`, num: 0.72, tol: 1e-9, why: r`$0.64+0.08$.` },
    ],
    qs: [
      nq('application', r`In the weather chain, find $P(\text{rain in 2 days}\mid\text{rain today})$.`, 0.44, 1e-9, r`$0.08+0.36$.`, 'Two-step transitions'),
      nq('application', r`Today is sunny or rainy with probability 0.5 each. Find the probability that tomorrow is sunny.`, 0.6, 1e-9, r`$0.5\cdot0.8+0.5\cdot0.4$.`, 'Distribution after one step'),
      nq('application', r`It is sunny today. Find the probability that the next two days are both sunny.`, 0.64, 1e-9, r`$0.8\cdot0.8$.`, 'Path probabilities'),
      mc('concept', 'Which matrix is a valid transition matrix (rows = current state)?', [
        [r`$\begin{pmatrix}0.5&0.5\\1&0\end{pmatrix}$`, 'Correct: non-negative rows summing to 1.'],
        [r`$\begin{pmatrix}0.5&0.6\\0.3&0.7\end{pmatrix}$`, 'Row 1 sums to 1.1.'],
        [r`$\begin{pmatrix}1.2&-0.2\\0&1\end{pmatrix}$`, 'Negative entry.'],
        [r`$\begin{pmatrix}0.5&0.5\\0.5&0.4\end{pmatrix}$`, 'Row 2 sums to 0.9.'],
      ], 'Rows are probability distributions.', 'Stochastic matrices', 1),
      mc('transfer', 'A text predictor guesses the next word from the current word only. In what sense is it a Markov chain?', [
        ['The state is the current word, and the next word’s distribution depends only on it', 'Correct: a first-order Markov model of text.'],
        ['It is not, because words are not numbers', 'States can be any labels.'],
        ['Because it uses the whole sentence', 'Then it would not be first-order Markov.'],
        ['Because words are independent', 'They are dependent through the current word.'],
      ], 'Markov = memory of one state.', 'Markov models'),
      mc('interpretation', 'In the weather chain p₁₁ = 0.8. What does this say about sunny spells?', [
        ['Sunny days tend to come in runs, lasting on average 1/(1 − 0.8) = 5 days', 'Correct: the run length is geometric.'],
        ['80% of days are sunny', 'That is the long-run share, a different number (2/3).'],
        ['It is sunny every 0.8 days', 'Not meaningful.'],
        ['Tomorrow is certainly sunny', 'Only with probability 0.8.'],
      ], 'Diagonal entries control persistence.', 'Reading a transition matrix'),
    ],
  },
  {
    id: 'pt-u8-8-2',
    title: 'Classification of States',
    core: r`States of a Markov chain fall into types that decide long-run behaviour.

State $j$ is **accessible** from $i$ if the chain can get from $i$ to $j$ in some number of steps; $i$ and $j$ **communicate** if each is accessible from the other. Communication splits the states into **classes**. A chain with a single class is **irreducible**.

A state is **recurrent** if, starting there, the chain returns with probability 1, and **transient** if there is a positive chance of never returning. If the return probability is $f<1$, the number of visits (counting the start) is geometric with mean $1/(1-f)$. Recurrence is a class property, and in a finite chain a class is recurrent exactly when it is **closed** (no way out). A state with $p_{ii}=1$ is **absorbing**.

The **period** of a state is the greatest common divisor of the possible return times. A chain that alternates $1\to2\to1\to\dots$ has period 2; any state with $p_{ii}>0$ has period 1 (**aperiodic**).

Example: states $\{1,2,3\}$ with $1\to2$ surely, $2\to1$ or $2\to3$ with probability $\tfrac12$ each, and 3 absorbing. The classes are $\{1,2\}$ (transient) and $\{3\}$ (recurrent, absorbing). From 2 the chain returns to 2 with probability $\tfrac12$, so it visits 2 on average $1/(1-\tfrac12)=2$ times.`,
    terms: [
      ['Communicating class', 'A maximal set of states that can all reach each other.'],
      ['Irreducible chain', 'A chain with one communicating class.'],
      ['Recurrent / transient state', 'Return is certain / return has probability below 1.'],
      ['Period', 'The gcd of possible return times; period 1 is aperiodic.'],
    ],
    math: [[r`f_i=P(\text{return to }i\mid X_0=i),\qquad E[\text{visits to }i]=\frac{1}{1-f_i}`, 'Return probability and expected visits.']],
    example: {
      title: 'A drunkard’s corridor',
      q: r`States $0,1,2,3$; from 1 or 2 move left or right with probability $\tfrac12$; 0 and 3 are absorbing. Classify the states.`,
      a: r`Classes $\{0\}$, $\{3\}$ (recurrent, absorbing) and $\{1,2\}$ (transient: from either, the walk can be absorbed and never return).`,
    },
    pitfall: ['A state the chain visits often must be recurrent.', 'Transient states can be visited many times; what matters is whether there is a positive chance of leaving for good.'],
    extension: ['Infinite chains', r`With infinitely many states, recurrence can fail even in an irreducible chain. The simple random walk is recurrent in 1 and 2 dimensions but transient in 3 (Pólya, 1921): “a drunk man will find his way home, but a drunk bird may get lost forever.”`],
    checks: [
      { p: r`A chain goes $1\to2$ and $2\to1$ with probability 1. What is the period of state 1?`, hint: 'Possible return times are 2, 4, 6, …', num: 2, tol: 0, why: 'gcd(2, 4, 6, …) = 2.' },
      { p: r`States $\{1,2,3\}$: $1\to2$; $2\to1$ or $3$ with probability $\tfrac12$; 3 absorbing. How many communicating classes are there?`, hint: '1 and 2 reach each other; 3 reaches only itself.', num: 2, tol: 0, why: r`$\{1,2\}$ and $\{3\}$.` },
    ],
    qs: [
      nq('application', r`A random walk moves around a cycle of 4 states, one step clockwise or anticlockwise with probability $\tfrac12$ each. What is the period?`, 2, 0, r`Returns take an even number of steps.`, 'Periodicity'),
      nq('application', r`In the 3-state chain above, starting at 2, what is the probability of ever returning to 2?`, 0.5, 1e-9, r`Go to 1 (prob. $\tfrac12$), which returns to 2 surely; going to 3 never returns.`, 'Return probability'),
      nq('application', r`In the same chain, what is the expected number of visits to state 2, counting the start?`, 2, 1e-9, r`$1/(1-\tfrac12)$.`, 'Transient states'),
      mc('concept', 'In a finite Markov chain, which classes are recurrent?', [
        ['Exactly the closed classes, those the chain cannot leave', 'Correct.'],
        ['All classes', 'Classes with an exit are transient.'],
        ['Only absorbing states', 'Closed classes with several states are recurrent too.'],
        ['None, in the long run', 'Every finite chain has at least one recurrent class.'],
      ], 'Finite + closed ⇒ recurrent.', 'Recurrence', 1),
      mc('transfer', 'A customer moves between “browsing”, “basket” and “paid”; once paid the session ends. How should “paid” be modelled?', [
        ['As an absorbing state, with p = 1 of staying', 'Correct.'],
        ['As a transient state', 'Nothing leaves it.'],
        ['As a periodic state', 'It has period 1.'],
        ['It should be removed', 'It is the outcome of interest.'],
      ], 'Endpoints are absorbing states.', 'Absorbing states'),
      mc('interpretation', 'A chain is irreducible but has period 2. What happens to P(Xₙ = i | X₀ = i) as n grows?', [
        ['It keeps oscillating, 0 at odd n and positive at even n, so it has no limit', 'Correct.'],
        ['It converges to the stationary probability', 'Periodicity prevents that.'],
        ['It goes to 0', 'Return remains certain.'],
        ['It is always 1', 'Not at odd times.'],
      ], 'Aperiodicity is needed for convergence.', 'Periodic chains'),
    ],
  },
  {
    id: 'pt-u8-8-3',
    title: 'Stationary Distributions',
    core: r`A row vector $\pi$ with non-negative entries summing to 1 is **stationary** if
$$\pi P=\pi.$$
If the chain starts in $\pi$, it stays in $\pi$ forever. Linear algebra calls $\pi$ a left eigenvector of $P$ for eigenvalue 1.

For the weather chain, $\pi P=\pi$ gives $0.2\,\pi_1=0.4\,\pi_2$, so $\pi=(2/3,\,1/3)$. In the long run two days in three are sunny.

The **convergence theorem**: if a finite chain is **irreducible and aperiodic**, it has a unique stationary distribution and $(P^n)_{ij}\to\pi_j$ for every starting state $i$: the chain forgets where it began. Even without aperiodicity, the **long-run share of time** spent in $j$ is $\pi_j$ (an ergodic theorem, a law of large numbers for chains), and the mean return time to $j$ is $1/\pi_j$.

Two shortcuts. If the columns of $P$ also sum to 1 (**doubly stochastic**), $\pi$ is uniform. For a **random walk on a graph** (move to a uniformly chosen neighbour), $\pi_v=\deg(v)/(2|E|)$: well-connected vertices are visited more. PageRank is the stationary distribution of a random surfer.`,
    terms: [
      ['Stationary distribution', r`A probability vector with $\pi P=\pi$.`],
      ['Convergence theorem', r`For irreducible aperiodic finite chains, $P^n$ converges to a matrix whose rows all equal $\pi$.`],
      ['Ergodic theorem', r`The long-run share of time in state $j$ is $\pi_j$.`],
      ['Mean return time', r`$1/\pi_j$ for an irreducible finite chain.`],
    ],
    math: [[r`\pi P=\pi,\quad\sum_j\pi_j=1;\qquad \pi_v=\frac{\deg v}{2|E|}\ \text{(random walk on a graph)}`, 'Finding stationary distributions.']],
    example: {
      title: 'A two-state chain',
      q: r`$P=\begin{pmatrix}0.5&0.5\\0.2&0.8\end{pmatrix}$. Find $\pi$.`,
      a: r`Balance the flows: $0.5\,\pi_1=0.2\,\pi_2$, so $\pi_2=2.5\,\pi_1$ and $\pi=(2/7,\,5/7)\approx(0.286,0.714)$.`,
    },
    pitfall: [r`$\pi$ is a right eigenvector: $P\pi^{\mathsf T}=\pi^{\mathsf T}$.`, r`With rows summing to 1, the right eigenvector for eigenvalue 1 is the all-ones vector. The stationary distribution is a **left** eigenvector: $\pi P=\pi$.`],
    extension: ['Markov chain Monte Carlo', r`To sample from a hard distribution $\pi$, build a chain whose stationary distribution is $\pi$ (Metropolis–Hastings, Gibbs sampling) and run it long enough. This turned Bayesian statistics into a practical tool.`],
    checks: [
      { p: r`For the weather chain, find the long-run share of sunny days. (4 decimal places)`, hint: r`$0.2\pi_1=0.4\pi_2$.`, num: 0.6667, tol: 0.0005, why: r`$\pi=(2/3,1/3)$.` },
      { p: r`In the weather chain, what is the mean number of days between rainy days (mean return time to rain)?`, hint: r`$1/\pi_2$.`, num: 3, tol: 1e-9, why: r`$1/(1/3)$.` },
    ],
    qs: [
      nq('application', r`$P=\begin{pmatrix}0.5&0.5\\0.2&0.8\end{pmatrix}$. Find $\pi_1$. (4 decimal places)`, 0.2857, 0.0005, r`$2/7$.`, 'Solving πP = π'),
      nq('application', r`A 3-state chain has a transition matrix whose rows and columns all sum to 1. Find $\pi_1$. (4 decimal places)`, 0.3333, 0.0005, r`Doubly stochastic, so uniform.`, 'Doubly stochastic chains'),
      nq('application', r`A random walk moves on a star graph: one centre joined to 3 leaves. Find the long-run share of time at the centre.`, 0.5, 1e-9, r`$\deg=3$ out of $2|E|=6$.`, 'Random walks on graphs'),
      mc('concept', 'Which conditions guarantee that Pⁿ converges to a matrix with identical rows π, for a finite chain?', [
        ['Irreducible and aperiodic', 'Correct.'],
        ['Irreducible only', 'Periodic chains oscillate.'],
        ['Aperiodic only', 'Several closed classes give several stationary distributions.'],
        ['Rows summing to 1', 'True of every transition matrix.'],
      ], 'Irreducible + aperiodic ⇒ convergence.', 'Convergence theorem', 1),
      mc('transfer', 'A web search engine ranks pages by the long-run share of time a random surfer spends on each. What is it computing?', [
        ['The stationary distribution of the surfer’s Markov chain', 'Correct: that is PageRank.'],
        ['The number of links to each page', 'Related, but the stationary distribution weighs links by importance.'],
        ['P² for the link matrix', 'Two steps are not enough.'],
        ['The period of the chain', 'Irrelevant to ranking.'],
      ], 'PageRank = π.', 'PageRank'),
      mc('interpretation', 'A chain with π = (0.7, 0.2, 0.1) is run for a long time. What does π₃ = 0.1 mean?', [
        ['About 10% of steps are spent in state 3, and returns to it take 10 steps on average', 'Correct.'],
        ['State 3 is visited exactly every 10 steps', 'On average, not exactly.'],
        ['The chain is in state 3 with probability 0.1 at step 1', 'Only if it starts in π.'],
        ['State 3 is transient', 'Transient states have πⱼ = 0.'],
      ], 'π gives long-run shares and return times.', 'Meaning of π'),
    ],
  },
  {
    id: 'pt-u8-8-4',
    title: 'Random Walks',
    core: r`The **simple random walk** on the integers starts at $S_0=0$ and moves $+1$ with probability $p$ and $-1$ with probability $q=1-p$, independently at each step. It models a gambler’s fortune, a diffusing particle and a stock price in its simplest form.

After $n$ steps, the number of up-steps is Binomial$(n,p)$, so $P(S_n=k)=\binom{n}{(n+k)/2}p^{(n+k)/2}q^{(n-k)/2}$ when $n+k$ is even. For the symmetric walk ($p=\tfrac12$), $E[S_n]=0$ and $\operatorname{Var}(S_n)=n$: the typical distance from the start grows like $\sqrt n$. Returns to 0 happen only at even times, with $P(S_{2m}=0)=\binom{2m}{m}/4^m\approx1/\sqrt{\pi m}$.

**Gambler’s ruin.** A gambler starts with $k$ and stops on reaching $0$ or $N$. Conditioning on the first step gives $h_k=p\,h_{k+1}+q\,h_{k-1}$ for the probability $h_k$ of reaching $N$ first. With $h_0=0$, $h_N=1$:
$$h_k=\frac{k}{N}\ \ (p=\tfrac12),\qquad h_k=\frac{1-(q/p)^k}{1-(q/p)^N}\ \ (p\ne\tfrac12).$$
The fair game’s expected duration is $k(N-k)$ steps. A small bias matters enormously over long games: with $p=0.6$ and $k=3$, $N=10$, the gambler wins with probability about 0.72 instead of 0.3.`,
    terms: [
      ['Simple random walk', r`Steps of $\pm1$ with probabilities $p$ and $q$.`],
      ['Gambler’s ruin', 'The walk stopped at 0 or N; the classic absorption problem.'],
      ['First-step analysis', 'Conditioning on the first step to get equations for probabilities or expected times.'],
      ['Diffusive scaling', r`Distance from the start grows like $\sqrt n$.`],
    ],
    math: [[r`h_k=\frac{1-(q/p)^k}{1-(q/p)^N},\qquad E[\text{duration}]=k(N-k)\ \ (p=\tfrac12)`, 'Gambler’s ruin.']],
    example: {
      title: 'A fair game',
      q: r`A fair gambler starts with 3 € and plays until reaching 10 € or going broke. What is the chance of reaching 10, and how long does the game last on average?`,
      a: r`$h_3=3/10=0.3$, and the expected number of bets is $3\cdot7=21$. A fair game is fair in expectation ($0.3\cdot10=3$), yet the gambler is usually ruined.`,
    },
    pitfall: ['A fair game gives each player an even chance of coming out ahead before ruin.', r`The chance of reaching $N$ before 0 is $k/N$: a player with little money against a rich opponent is almost surely ruined, though the game is fair.`],
    extension: ['Brownian motion', r`Speed up the walk (steps every $1/n$ time units, of size $1/\sqrt n$). As $n\to\infty$ it converges to **Brownian motion**, the continuous random path behind diffusion, the heat equation and the Black–Scholes model.`],
    checks: [
      { p: r`For the symmetric walk, find $P(S_2=0)$.`, hint: 'Up-down or down-up.', num: 0.5, tol: 1e-9, why: r`$2/4$.` },
      { p: r`Fair gambler’s ruin from $k=3$ with target $N=10$: find the probability of reaching 10.`, hint: r`$k/N$.`, num: 0.3, tol: 1e-9, why: r`$3/10$.` },
    ],
    qs: [
      nq('application', r`Gambler’s ruin with $p=0.6$, $k=3$, $N=10$. Find the probability of reaching 10. (4 decimal places)`, 0.7161, 0.0005, r`$r=q/p=2/3$: $(1-r^3)/(1-r^{10})\approx0.7037/0.9827$.`, 'Biased gambler’s ruin'),
      nq('application', r`Fair gambler’s ruin from $k=3$ with $N=10$: find the expected number of bets.`, 21, 1e-9, r`$k(N-k)=3\cdot7$.`, 'Expected duration'),
      nq('application', r`For the symmetric walk, find $P(S_4=0)$.`, 0.375, 1e-9, r`$\binom42/16=6/16$.`, 'Return probabilities'),
      mc('concept', 'How does first-step analysis find the ruin probabilities?', [
        ['By conditioning on the first bet: hₖ = p hₖ₊₁ + q hₖ₋₁ with h₀ = 0, h_N = 1', 'Correct: the law of total probability.'],
        ['By simulating many games', 'That estimates, but does not derive, the formula.'],
        ['By the central limit theorem', 'Not needed.'],
        ['By assuming hₖ = 1/2', 'Only for k = N/2 in a fair game.'],
      ], 'Condition on the first step.', 'First-step analysis', 1),
      mc('transfer', 'A casino game gives the player p = 0.49 per even-money bet. Why do casinos still almost surely win against players who play for a long time?', [
        ['Over long play the small bias compounds: hₖ for the player is tiny when N is large', 'Correct: (q/p)ᵏ effects grow exponentially.'],
        ['Because they cheat', 'No cheating is needed.'],
        ['Because each bet is lost', 'The player wins 49% of bets.'],
        ['Because players are unlucky', 'It is the bias, not luck.'],
      ], 'Small edges + long games = near-certain ruin.', 'Gambler’s ruin'),
      mc('interpretation', 'A symmetric walk has Var(Sₙ) = n. What does this say about a particle diffusing by random kicks?', [
        ['Its typical distance from the start grows like √n, not n', 'Correct: diffusive spreading.'],
        ['It moves away steadily at constant speed', 'That would be distance ∝ n.'],
        ['It stays at the start', 'Its mean is 0, but it spreads.'],
        ['It returns to the start after n steps', 'Returns are random.'],
      ], 'Diffusion spreads like √time.', 'Diffusion'),
    ],
  },
];

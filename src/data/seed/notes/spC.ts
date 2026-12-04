import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Stochastic Processes Units 5–6: Brownian motion and an introduction to stochastic calculus. */
export const spC: NoteSpec[] = [
  {
    id: 'sp-u5-5-1',
    title: 'Standard Brownian Motion',
    core: r`**Standard Brownian motion** $B_t$, $t\ge0$, is the continuous-time limit of a fair random walk with small steps. It is defined by:
1. $B_0=0$;
2. **independent increments:** $B_{t_1}-B_{t_0},\dots,B_{t_k}-B_{t_{k-1}}$ are independent for $t_0<\dots<t_k$;
3. **normal increments:** $B_t-B_s\sim N(0,t-s)$ for $s<t$;
4. **continuous paths.**

**Consequences.**
- $\mathbb EB_t=0$, $\operatorname{Var}B_t=t$, and $\operatorname{Cov}(B_s,B_t)=\min(s,t)$. So $\operatorname{Cov}(B_2,B_5)=2$ and $\operatorname{Var}(B_1+B_2)=1+2+2\cdot1=5$.
- $\Pr(B_1>1)=\Pr(Z>1)\approx0.159$; $\Pr(B_9<3)=\Phi(1)\approx0.841$.
- **Scaling:** for $c>0$, $\frac1{\sqrt c}B_{ct}$ is again a standard Brownian motion. Fluctuations over time $t$ are of size $\sqrt t$.

**Donsker’s theorem.** A simple random walk with $n$ steps per unit time, scaled by $1/\sqrt n$, converges to Brownian motion. This is the functional central limit theorem, and it is how Brownian paths are simulated.

**Rough paths.** Brownian paths are continuous but, with probability 1, nowhere differentiable: over a time $h$ they move about $\sqrt h$, so difference quotients behave like $1/\sqrt h$.

**Martingales.** $B_t$, $B_t^2-t$ and $e^{\theta B_t-\theta^2t/2}$ are martingales, the continuous counterparts of the random-walk martingales in Unit 4.`,
    terms: [
      ['Brownian motion', 'A continuous process with independent N(0, t − s) increments, starting at 0.'],
      ['Independent increments', 'Changes over disjoint time intervals are independent.'],
      ['Scaling', 'B_(ct)/√c is again a Brownian motion.'],
      ['Donsker’s theorem', 'Rescaled random walks converge to Brownian motion.'],
    ],
    math: [
      [r`B_t-B_s\sim N(0,t-s)`, 'Normal increments.'],
      [r`\operatorname{Cov}(B_s,B_t)=\min(s,t)`, 'Covariance function.'],
    ],
    example: {
      title: 'Covariance at two times',
      q: r`Find $\operatorname{Cov}(B_2,B_5)$.`,
      a: r`Write $B_5=B_2+(B_5-B_2)$, an independent increment: $\operatorname{Cov}=\operatorname{Var}B_2=2$.`,
    },
    pitfall: ['“Var B_t = t², since B moves at a steady speed.”', 'Brownian motion has no speed; its variance grows linearly, so its typical size grows like √t.'],
    extension: ['Pollen and atoms', 'Robert Brown saw particles from pollen jiggle in water in 1827; Einstein’s 1905 analysis of this motion helped confirm that atoms exist.'],
    checks: [
      { p: r`What is $\operatorname{Var}B_4$?`, hint: r`$\operatorname{Var}B_t=t$.`, num: 4, tol: 0, why: 't = 4.' },
      { p: r`What is $\Pr(B_1>1)$?`, hint: r`$B_1\sim N(0,1)$.`, num: 0.1587, tol: 0.0005, why: r`$1-\Phi(1)$.` },
    ],
    qs: [
      nq('application', r`What is $\operatorname{Cov}(B_2,B_5)$?`, 2, 0, r`$\min(2,5)$.`, 'Covariance'),
      nq('application', r`What is $\Pr(B_9<3)$?`, 0.8413, 0.0005, r`$\Phi(3/3)$.`, 'Normal increments'),
      nq('application', r`What is $\operatorname{Var}(B_1+B_2)$?`, 5, 0, '1 + 2 + 2 · 1.', 'Covariance'),
      mc('concept', 'Why are Brownian paths nowhere differentiable?', [
        ['Over a time h they move about √h, so (B_(t+h) − B_t)/h is of size 1/√h, which blows up', 'Correct.'],
        ['Because they are discontinuous', 'They are continuous.'],
        ['Because increments are independent', 'Independence alone does not decide it.'],
        ['They are differentiable', 'Almost surely they are not, anywhere.'],
      ], 'The √h scaling defeats derivatives.', 'Path properties'),
      mc('transfer', 'A particle diffuses so that its displacement after 1 second has standard deviation 2 μm. What is the standard deviation after 4 seconds?', [
        ['4 μm', 'Correct: it scales like √t.'],
        ['8 μm', 'That is linear scaling.'],
        ['2 μm', 'It grows.'],
        ['16 μm', 'That would be t².'],
      ], 'sd ∝ √t.', 'Scaling'),
      mc('interpretation', 'Cov(B_s, B_t) = min(s, t). What does it say?', [
        ['The shared history up to the earlier time is all that links the two values', 'Correct.'],
        ['The values are independent', 'They share B_s.'],
        ['The later value is determined by the earlier one', 'An independent increment is added.'],
        ['Covariance falls with distance in time', 'It depends on the earlier time only.'],
      ], 'B_t = B_s + independent increment.', 'Covariance'),
    ],
  },
  {
    id: 'sp-u5-5-2',
    title: 'Reflection Principle and Hitting Times',
    core: r`Let $T_a=\min\{t:B_t=a\}$ be the first time Brownian motion hits level $a>0$, and $M_t=\max_{s\le t}B_s$ its running maximum.

**Reflection principle.** Reflect the path after $T_a$ in the line $y=a$. The reflected path is again a Brownian motion, so paths that hit $a$ and end below it are matched with paths that end above it:
$$\Pr(M_t\ge a)=\Pr(T_a\le t)=2\Pr(B_t\ge a)=2\big(1-\Phi(a/\sqrt t)\big).$$
- $\Pr(M_1\ge1)=2(0.1587)\approx0.317$: twice the chance of ending above 1.
- $\Pr(M_4\ge3)=2\Pr(Z\ge1.5)\approx0.134$; $\Pr(T_1\le4)=2\Pr(Z\ge0.5)\approx0.617$.
- The median of $T_1$ solves $2(1-\Phi(1/\sqrt t))=\frac12$: $t=1/0.6745^2\approx2.20$.

**Hitting times are finite but long.** Letting $t\to\infty$, $\Pr(T_a<\infty)=1$: every level is hit. Yet $\mathbb ET_a=\infty$, since $\Pr(T_a>t)$ decays only like $1/\sqrt t$.

**Two barriers.** By optional stopping applied to $B_t$ and $B_t^2-t$, for $-b<0<a$:
$$\Pr(\text{hit }a\text{ before }-b)=\frac b{a+b},\qquad\mathbb E[\text{exit time}]=ab.$$
With $a=1$, $b=2$: probability $\frac23$, expected time 2.

**The arcsine law.** The last zero of $B$ before time 1 has the arcsine distribution, with density $1/(\pi\sqrt{s(1-s)})$: paths tend to stay on one side for long stretches.`,
    terms: [
      ['Hitting time T_a', 'The first time the path reaches level a.'],
      ['Running maximum', 'M_t = max of B_s over s ≤ t.'],
      ['Reflection principle', 'Pr(M_t ≥ a) = 2 Pr(B_t ≥ a).'],
      ['Arcsine law', 'The distribution of the last zero before time 1.'],
    ],
    math: [
      [r`\Pr(M_t\ge a)=2\big(1-\Phi(a/\sqrt t)\big)`, 'Reflection principle.'],
      [r`\Pr(\text{hit }a\text{ before }-b)=\frac b{a+b}`, 'Two barriers.'],
    ],
    example: {
      title: 'Did it ever reach 1?',
      q: 'What is the probability that Brownian motion exceeds 1 at some time in [0, 1]?',
      a: r`$2\Pr(B_1\ge1)=2(1-\Phi(1))\approx0.317$, twice the probability of being above 1 at time 1.`,
    },
    pitfall: ['“Since Brownian motion surely hits 1, it does so in finite expected time.”', 'Pr(T₁ < ∞) = 1 but E T₁ = ∞: the tail of T₁ is too heavy.'],
    extension: ['Barrier options', 'Options that pay only if a price crosses a level are priced with the reflection principle for Brownian motion.'],
    checks: [
      { p: r`What is $\Pr(\max_{s\le1}B_s\ge1)$?`, hint: 'Reflection.', num: 0.3173, tol: 0.0005, why: r`$2(1-\Phi(1))$.` },
      { p: 'What is the median of the hitting time T₁?', hint: r`Solve $2(1-\Phi(1/\sqrt t))=0.5$.`, num: 2.198, tol: 0.005, why: r`$1/0.6745^2$.` },
    ],
    qs: [
      nq('application', r`What is $\Pr(\max_{s\le4}B_s\ge3)$?`, 0.1336, 0.0005, r`$2\Pr(Z\ge1.5)$.`, 'Reflection principle'),
      nq('application', r`What is $\Pr(T_1\le4)$?`, 0.6171, 0.0005, r`$2\Pr(Z\ge0.5)$.`, 'Hitting times'),
      nq('application', 'Brownian motion starts at 0 and stops on hitting 1 or −2. What is the expected stopping time?', 2, 0.001, r`$ab=1\cdot2$.`, 'Two barriers'),
      mc('concept', 'Why is Pr(M_t ≥ a) exactly twice Pr(B_t ≥ a)?', [
        ['Reflecting after T_a pairs each path ending above a with one ending below', 'Correct.'],
        ['Because the normal is symmetric about 0', 'The symmetry used is about a, after T_a.'],
        ['Because the maximum is twice B_t', 'It is not.'],
        ['It is an approximation', 'It is exact for Brownian motion.'],
      ], 'Strong Markov property plus symmetry.', 'Reflection principle'),
      mc('transfer', 'A stock’s log-price behaves like Brownian motion. A trader asks how likely it is to touch a level within a month. Why is the answer larger than the chance of ending above the level?', [
        ['Paths can touch the level and come back down', 'Correct.'],
        ['Because prices always rise', 'No drift is assumed.'],
        ['Because touching requires ending above', 'It does not.'],
        ['It is smaller', 'Touching is more likely than ending above.'],
      ], 'Reflection doubles the end probability.', 'Running maximum'),
      mc('interpretation', 'E T₁ = ∞ although Pr(T₁ < ∞) = 1. What does it mean in practice?', [
        ['Most paths hit 1 fairly soon, but rare paths take so long that the average diverges', 'Correct.'],
        ['Brownian motion never hits 1', 'It surely does.'],
        ['It takes infinite time every time', 'The median is about 2.2.'],
        ['The variance of B is infinite', 'Var B_t = t.'],
      ], 'Heavy tails, Pr(T₁ > t) ≈ c/√t.', 'Hitting times'),
    ],
  },
  {
    id: 'sp-u5-5-3',
    title: 'Brownian Bridge and Geometric Brownian Motion',
    core: r`Two processes built from Brownian motion.

**Brownian bridge.** Brownian motion on $[0,1]$ conditioned to return to 0 at time 1. One construction is
$$X_t=B_t-tB_1,\qquad0\le t\le1.$$
It is a Gaussian process with mean 0 and
$$\operatorname{Cov}(X_s,X_t)=s(1-t)\quad(s\le t),\qquad\operatorname{Var}X_t=t(1-t).$$
So $\operatorname{Var}X_{1/4}=0.1875$ and $\operatorname{Cov}(X_{1/4},X_{1/2})=0.125$. The bridge is the limit of the empirical distribution function’s error, which is why it appears in the Kolmogorov–Smirnov test.

**Geometric Brownian motion.** Prices that grow by random percentages are modelled by
$$S_t=S_0\exp\big((\mu-\tfrac12\sigma^2)t+\sigma B_t\big).$$
- $\log S_t$ is normal with mean $\log S_0+(\mu-\frac12\sigma^2)t$ and variance $\sigma^2t$: $S_t$ is **lognormal**.
- $\mathbb ES_t=S_0e^{\mu t}$, because $\mathbb Ee^{\sigma B_t}=e^{\sigma^2t/2}$.
- The **median** is $S_0e^{(\mu-\sigma^2/2)t}$, below the mean.

**Example.** $S_0=100$, $\mu=0.05$, $\sigma=0.2$:
- $\mathbb ES_2=100e^{0.1}\approx110.52$, median $100e^{0.06}\approx106.18$;
- $\Pr(S_1>100)=\Pr\big(Z>-0.03/0.2\big)=\Phi(0.15)\approx0.560$.

**Volatility drag.** If $\mu<\frac12\sigma^2$, the mean grows but almost every path decays to 0. With $\mu=0.08$, $\sigma=0.4$ the median stays flat while the mean grows 8% a year.`,
    terms: [
      ['Brownian bridge', 'Brownian motion on [0, 1] pinned to 0 at time 1.'],
      ['Geometric Brownian motion', 'S₀ exp((μ − σ²/2)t + σB_t), a model of prices.'],
      ['Lognormal', 'A variable whose logarithm is normal.'],
      ['Volatility drag', 'The −σ²/2 term that pulls the median below the mean.'],
    ],
    math: [
      [r`\operatorname{Var}(B_t-tB_1)=t(1-t)`, 'Bridge variance.'],
      [r`\mathbb ES_t=S_0e^{\mu t},\quad\operatorname{med}S_t=S_0e^{(\mu-\sigma^2/2)t}`, 'GBM mean and median.'],
    ],
    example: {
      title: 'Mean against median',
      q: 'A stock follows GBM with S₀ = 100, μ = 0.05, σ = 0.2. Find the mean and median after 2 years.',
      a: r`Mean $100e^{0.1}\approx110.5$; median $100e^{(0.05-0.02)\cdot2}=100e^{0.06}\approx106.2$. Most paths end below the mean.`,
    },
    pitfall: ['“A stock with positive expected return usually ends up higher.”', 'The median grows at μ − σ²/2. With high volatility, most paths can fall while the mean rises.'],
    extension: ['Black–Scholes', 'The Black–Scholes option formula assumes the stock follows geometric Brownian motion.'],
    checks: [
      { p: 'GBM with S₀ = 100 and μ = 0.05. What is E S₂?', hint: r`$S_0e^{\mu t}$.`, num: 110.52, tol: 0.01, why: r`$100e^{0.1}$.` },
      { p: 'With σ = 0.2 as well, what is the median of S₂?', hint: r`$S_0e^{(\mu-\sigma^2/2)t}$.`, num: 106.18, tol: 0.01, why: r`$100e^{0.06}$.` },
    ],
    qs: [
      nq('application', 'With S₀ = 100, μ = 0.05, σ = 0.2, what is Pr(S₁ > 100)?', 0.5596, 0.0005, r`$\Phi(0.15)$.`, 'Lognormal'),
      nq('application', r`What is $\operatorname{Var}X_{1/4}$ for the Brownian bridge?`, 0.1875, 0.0001, r`$t(1-t)$.`, 'Brownian bridge'),
      nq('application', r`What is $\operatorname{Cov}(X_{1/4},X_{1/2})$ for the Brownian bridge?`, 0.125, 0.0001, r`$s(1-t)=0.25\cdot0.5$.`, 'Brownian bridge'),
      mc('concept', 'Why is the GBM median below its mean?', [
        ['The lognormal is right-skewed: e^(σB) has mean e^(σ²t/2) but median 1', 'Correct.'],
        ['Because μ is negative', 'μ can be positive.'],
        ['Because prices cannot be negative', 'Positivity alone does not set the gap.'],
        ['They are equal', 'They differ by e^(σ²t/2).'],
      ], 'Jensen’s inequality for the exponential.', 'Lognormal'),
      mc('transfer', 'A sample of 100 values is compared with a fitted distribution function. Which process describes the scaled error for large samples?', [
        ['A Brownian bridge, pinned at both ends because both functions start at 0 and end at 1', 'Correct.'],
        ['Brownian motion', 'The error is pinned at the end.'],
        ['A Poisson process', 'Unrelated.'],
        ['Geometric Brownian motion', 'Unrelated.'],
      ], 'This underlies the Kolmogorov–Smirnov test.', 'Brownian bridge'),
      mc('interpretation', 'With μ = 0.08 and σ = 0.4, the GBM median stays at S₀. What does it mean?', [
        ['Half the paths end below the start although the mean grows 8% a year', 'Correct.'],
        ['The price never moves', 'It is volatile.'],
        ['The mean is constant', 'The mean grows like e^(0.08t).'],
        ['Every path returns to S₀', 'Only the median is flat.'],
      ], 'μ − σ²/2 = 0.', 'Volatility drag'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'sp-u6-6-1',
    title: 'Quadratic Variation',
    core: r`For a partition $0=t_0<t_1<\dots<t_n=t$, add the squared increments of Brownian motion:
$$Q_n=\sum_{k=1}^n\big(B_{t_k}-B_{t_{k-1}}\big)^2.$$
Each term has mean $\Delta t_k$ and variance $2\Delta t_k^2$, so
$$\mathbb EQ_n=t,\qquad\operatorname{Var}Q_n=2\sum\Delta t_k^2.$$
With equal steps, $\operatorname{Var}Q_n=2t^2/n\to0$: the **quadratic variation** of $B$ on $[0,t]$ is
$$[B]_t=t.$$
On $[0,2]$ with 100 steps, $Q_n$ has mean 2 and variance $0.08$.

**Smooth functions have none.** For a differentiable $f$, $\sum(\Delta f)^2\approx\sum f'^2\Delta t^2\to0$. So adding a smooth drift does not change quadratic variation: $[B+5t]_t=t$. Scaling does: $[cB]_t=c^2t$, so $[3B]_2=18$.

**Why it matters.** Informally, $(dB_t)^2=dt$, while $dt\,dB_t=0$ and $(dt)^2=0$. This rule is the difference between ordinary and stochastic calculus: second-order terms of Brownian increments do not vanish.

**Total variation.** Because $\sum|\Delta B|\approx\sqrt n\cdot\sqrt t\,\mathbb E|Z|\to\infty$, Brownian paths have infinite length on every interval, so the ordinary (Stieltjes) integral $\int f\,dB$ cannot be defined path by path. The Itô integral of the next topic gets around this.

**Estimating volatility.** For $\sigma B_t$, quadratic variation is $\sigma^2t$, so $\sigma$ can be read off from fine-grained data: this is **realised volatility** in finance.`,
    terms: [
      ['Quadratic variation', 'The limit of sums of squared increments; t for Brownian motion.'],
      ['Partition mesh', 'The largest step of the partition.'],
      ['Total variation', 'The limit of sums of absolute increments; infinite for Brownian paths.'],
      ['Realised volatility', 'Volatility estimated from the quadratic variation of observed prices.'],
    ],
    math: [
      [r`[B]_t=\lim\sum(\Delta B)^2=t`, 'Quadratic variation.'],
      [r`(dB)^2=dt,\quad dt\,dB=0`, 'Multiplication table of stochastic calculus.'],
    ],
    example: {
      title: 'How good is the estimate?',
      q: 'The squared increments of Brownian motion on [0, 1] are summed over 50 equal steps. What are the mean and variance of the sum?',
      a: r`Mean 1. Each term is $\frac1{50}Z^2$ with variance $2/50^2$, so the variance is $50\cdot2/2500=0.04$.`,
    },
    pitfall: ['“Like any continuous curve, Brownian motion has zero quadratic variation.”', 'That holds for smooth curves. Brownian paths are so rough that the sum of squares tends to t.'],
    extension: ['High-frequency finance', 'Realised variance computed from five-minute returns is a standard measure of how volatile a market was on a given day.'],
    checks: [
      { p: 'What is the quadratic variation of Brownian motion on [0, 3]?', hint: r`$[B]_t=t$.`, num: 3, tol: 0, why: 't = 3.' },
      { p: 'On [0, 2] with 100 equal steps, what is the variance of the sum of squared increments?', hint: r`$2t^2/n$.`, num: 0.08, tol: 0.0001, why: '8/100.' },
    ],
    qs: [
      nq('application', r`What is the quadratic variation of $3B_t$ on $[0,2]$?`, 18, 0, r`$9\cdot2$.`, 'Scaling'),
      nq('application', r`What is the quadratic variation of $B_t+5t$ on $[0,4]$?`, 4, 0, 'The drift contributes nothing.', 'Smooth drift'),
      nq('application', 'On [0, 1] with 50 equal steps, what is the variance of the sum of squared increments?', 0.04, 0.0001, '2/50.', 'Quadratic variation'),
      mc('concept', 'Why does a differentiable function have zero quadratic variation?', [
        ['Its increments are of order Δt, so their squares sum to about Σ f′² Δt², which tends to 0', 'Correct.'],
        ['Because it is bounded', 'Boundedness is not the reason.'],
        ['Because its derivative is zero', 'Any differentiable function has zero quadratic variation.'],
        ['It does not', 'It does.'],
      ], 'Squares of small smooth increments vanish.', 'Smooth functions'),
      mc('transfer', 'A trader sums squared one-minute log-returns over a day and gets 0.0004. What does that estimate?', [
        ['The day’s variance σ²t, so a daily volatility of 2%', 'Correct: realised volatility.'],
        ['The day’s mean return', 'Squares lose the sign.'],
        ['Nothing, because returns are random', 'Quadratic variation is nearly deterministic.'],
        ['The number of trades', 'Unrelated.'],
      ], '√0.0004 = 0.02.', 'Realised volatility'),
      mc('interpretation', 'The rule (dB)² = dt says what?', [
        ['Squared Brownian increments add up to elapsed time, so they cannot be ignored', 'Correct.'],
        ['B_t = √t', 'B is random.'],
        ['dB is small enough to neglect', 'Its square is of order dt.'],
        ['Brownian motion is differentiable', 'It is not.'],
      ], 'Second-order terms survive.', 'Stochastic calculus'),
    ],
  },
  {
    id: 'sp-u6-6-2',
    title: 'The Itô Integral',
    core: r`The **Itô integral** $\int_0^tH_s\,dB_s$ is defined for processes $H$ that do not look into the future (**adapted**), as the limit of left-endpoint sums:
$$\int_0^tH_s\,dB_s=\lim\sum_kH_{t_{k-1}}\big(B_{t_k}-B_{t_{k-1}}\big).$$
Using the left endpoint is essential: each factor $H_{t_{k-1}}$ is independent of the next increment.

**Properties.**
- **Mean zero:** $\mathbb E\int_0^tH\,dB=0$, and $t\mapsto\int_0^tH\,dB$ is a martingale.
- **Itô isometry:**
$$\mathbb E\Big[\Big(\int_0^tH_s\,dB_s\Big)^2\Big]=\mathbb E\int_0^tH_s^2\,ds.$$
- Deterministic integrands give normal integrals: $\int_0^1s\,dB_s\sim N(0,\frac13)$.

**A surprising integral.** Ordinary calculus would give $\int_0^tB\,dB=\frac12B_t^2$. Instead
$$\int_0^tB_s\,dB_s=\frac12\big(B_t^2-t\big).$$
The extra $-\frac t2$ comes from quadratic variation: $\sum B_{t_{k-1}}\Delta B_k=\frac12B_t^2-\frac12\sum(\Delta B_k)^2$. If $B_1=2$, the integral to time 1 is $\frac12(4-1)=1.5$. Its variance is $\int_0^t\mathbb EB_s^2\,ds=t^2/2$: 2 at $t=2$ and 8 at $t=4$.

**Other conventions.** Midpoint sums give the **Stratonovich integral**, which obeys ordinary calculus ($\int B\circ dB=\frac12B_t^2$) but is not a martingale. The two differ by half the quadratic covariation.`,
    terms: [
      ['Adapted process', 'One whose value at time t depends only on information up to t.'],
      ['Itô integral', 'The limit of left-endpoint sums ΣH(t_(k−1))ΔB_k.'],
      ['Itô isometry', 'E(∫H dB)² = E∫H² dt.'],
      ['Stratonovich integral', 'The midpoint version, which follows ordinary calculus.'],
    ],
    math: [
      [r`\int_0^tB\,dB=\tfrac12(B_t^2-t)`, 'The basic Itô integral.'],
      [r`\mathbb E\Big(\int H\,dB\Big)^2=\mathbb E\int H^2\,dt`, 'Itô isometry.'],
    ],
    example: {
      title: 'Variance of an Itô integral',
      q: r`Find $\operatorname{Var}\int_0^2B_s\,dB_s$.`,
      a: r`Mean 0, so by the isometry the variance is $\int_0^2\mathbb EB_s^2\,ds=\int_0^2s\,ds=2$. Check: $\frac12(B_2^2-2)$ has variance $\frac14\operatorname{Var}B_2^2=\frac14\cdot2\cdot4=2$.`,
    },
    pitfall: ['“∫B dB = B²/2, as in calculus.”', 'With left-endpoint sums the quadratic variation adds −t/2.'],
    extension: ['Hedging', 'A trading strategy’s gains are an Itô integral of the holdings against the price; the left endpoint expresses that you trade before you see the next move.'],
    checks: [
      { p: r`What is $\mathbb E\big[\big(\int_0^2B_s\,dB_s\big)^2\big]$?`, hint: 'Itô isometry.', num: 2, tol: 0.001, why: r`$\int_0^2s\,ds$.` },
      { p: r`What is $\mathbb E\int_0^3B_s\,dB_s$?`, hint: 'Itô integrals have mean 0.', num: 0, tol: 0, why: 'It is a martingale from 0.' },
    ],
    qs: [
      nq('application', r`If $B_1=2$, what is $\int_0^1B_s\,dB_s$?`, 1.5, 0.001, r`$\frac12(4-1)$.`, 'Itô integral'),
      nq('application', r`What is $\operatorname{Var}\int_0^1s\,dB_s$?`, 0.3333, 0.001, r`$\int_0^1s^2\,ds$.`, 'Itô isometry'),
      nq('application', r`What is $\operatorname{Var}\int_0^4B_s\,dB_s$?`, 8, 0.001, r`$t^2/2$.`, 'Itô isometry'),
      mc('concept', 'Why does the Itô integral have mean zero?', [
        ['Each term H(t_(k−1))ΔB_k has a factor independent of a mean-zero increment', 'Correct.'],
        ['Because B has mean zero', 'H could be correlated with B.'],
        ['Because H is bounded', 'Not required.'],
        ['It does not', 'It does.'],
      ], 'Left endpoints make the terms martingale differences.', 'Itô integral'),
      mc('transfer', 'A strategy holds H_t shares of an asset whose price is a Brownian motion. Why must the gains be an Itô, not a Stratonovich, integral?', [
        ['Holdings are chosen before the next price move is seen', 'Correct.'],
        ['Because Stratonovich is harder to compute', 'The reason is information.'],
        ['Because prices are positive', 'Irrelevant.'],
        ['Either works', 'Midpoints would use future information.'],
      ], 'Left endpoints are non-anticipating.', 'Adaptedness'),
      mc('interpretation', 'Why does ∫₀ᵗ B dB = ½(B_t² − t) contain −t/2?', [
        ['The squared increments, whose sum is t, are not negligible', 'Correct.'],
        ['It is a rounding error', 'It is exact.'],
        ['Because B is negative half the time', 'Irrelevant.'],
        ['It is a convention', 'It follows from left-endpoint sums.'],
      ], 'Quadratic variation enters.', 'Quadratic variation'),
    ],
  },
  {
    id: 'sp-u6-6-3',
    title: 'Itô’s Formula',
    core: r`**Itô’s formula** is the chain rule of stochastic calculus. For a twice-differentiable $f$,
$$df(B_t)=f'(B_t)\,dB_t+\tfrac12f''(B_t)\,dt.$$
It follows from Taylor’s formula and $(dB)^2=dt$: the second-order term survives.

**Examples.**
- $f(x)=x^2$: $d(B_t^2)=2B_t\,dB_t+dt$, which gives $\int B\,dB=\frac12(B_t^2-t)$ again.
- $f(x)=x^3$: drift $3B_t$; at $B_t=2$ it is 6.
- $f(x)=x^4$: drift $6B_t^2$, so $\frac{d}{dt}\mathbb EB_t^4=6t$ and $\mathbb EB_t^4=3t^2$: 12 at $t=2$.
- $f(x)=e^x$: $\mathbb Ee^{B_t}$ satisfies $m'=\frac12m$, so $\mathbb Ee^{B_t}=e^{t/2}$: $e\approx2.718$ at $t=2$.

**Itô processes.** For $dX=a\,dt+b\,dB$ and $f(t,x)$,
$$df=\Big(f_t+af_x+\tfrac12b^2f_{xx}\Big)dt+bf_x\,dB.$$

**Geometric Brownian motion.** The SDE $dS=\mu S\,dt+\sigma S\,dB$ is solved by applying Itô’s formula to $\log S$:
$$d\log S=\big(\mu-\tfrac12\sigma^2\big)dt+\sigma\,dB,$$
giving the formula of Topic 5.3. With $\mu=0.1$, $\sigma=0.3$ the log grows at $0.055$.

**Ornstein–Uhlenbeck.** $dX=-\theta X\,dt+\sigma\,dB$ pulls $X$ back to 0. With $\theta=\sigma=1$ and $X_0=0$, $\operatorname{Var}X_t=\frac12(1-e^{-2t})\to\frac12$: a stationary, mean-reverting noise used for interest rates and neuron membranes.`,
    terms: [
      ['Itô’s formula', 'df(B) = f′(B)dB + ½f″(B)dt.'],
      ['Itô process', 'dX = a dt + b dB.'],
      ['Stochastic differential equation', 'An equation for dX in terms of dt and dB.'],
      ['Ornstein–Uhlenbeck process', 'A mean-reverting Gaussian process, dX = −θX dt + σ dB.'],
    ],
    math: [
      [r`df(B_t)=f'(B_t)\,dB_t+\tfrac12f''(B_t)\,dt`, 'Itô’s formula.'],
      [r`d\log S=(\mu-\tfrac12\sigma^2)dt+\sigma\,dB`, 'Solving geometric Brownian motion.'],
    ],
    example: {
      title: 'The fourth moment',
      q: r`Use Itô’s formula to find $\mathbb EB_2^4$.`,
      a: r`$d(B^4)=4B^3\,dB+6B^2\,dt$. Taking expectations, $\mathbb EB_t^4=\int_0^t6s\,ds=3t^2$, so $\mathbb EB_2^4=12$, matching the normal fourth moment $3\sigma^4$.`,
    },
    pitfall: ['“d f(B) = f′(B) dB, as in the ordinary chain rule.”', 'The ½f″ dt term from quadratic variation is missing; without it E e^(B_t) would wrongly be 1.'],
    extension: ['Neuroscience and finance', 'Itô calculus underlies both noisy neuron models (Ornstein–Uhlenbeck membranes) and the Black–Scholes equation.'],
    checks: [
      { p: r`What is the $dt$ coefficient of $d(B_t^3)$ when $B_t=2$?`, hint: r`$\frac12f''=3B$.`, num: 6, tol: 0, why: '3 · 2.' },
      { p: r`What is $\mathbb EB_2^4$?`, hint: r`$3t^2$.`, num: 12, tol: 0.001, why: r`$3\cdot2^2$.` },
    ],
    qs: [
      nq('application', r`What is $\mathbb Ee^{B_2}$?`, 2.7183, 0.001, r`$e^{t/2}=e$.`, 'Itô’s formula'),
      nq('application', 'For dS = 0.1S dt + 0.3S dB, what is the drift of log S?', 0.055, 0.0001, r`$0.1-0.045$.`, 'Geometric Brownian motion'),
      nq('application', 'An Ornstein–Uhlenbeck process dX = −X dt + dB starts at 0. What is the limit of Var X_t?', 0.5, 0.001, r`$\frac12(1-e^{-2t})\to\frac12$.`, 'Ornstein–Uhlenbeck'),
      mc('concept', 'Where does the ½f″ dt term in Itô’s formula come from?', [
        ['The second-order Taylor term with (dB)² = dt', 'Correct.'],
        ['From the drift of B', 'B has no drift.'],
        ['From rounding', 'It is exact.'],
        ['From the Stratonovich convention', 'Stratonovich has no such term.'],
      ], 'Quadratic variation keeps second-order terms.', 'Itô’s formula'),
      mc('transfer', 'An engineer models a sensor reading that drifts back to 0 with added noise. Which SDE fits?', [
        ['dX = −θX dt + σ dB', 'Correct: Ornstein–Uhlenbeck.'],
        ['dX = σ dB', 'That wanders off without reverting.'],
        ['dX = μX dt + σX dB', 'That is geometric growth.'],
        ['dX = θ dt', 'That has no noise.'],
      ], 'Mean reversion comes from −θX.', 'Ornstein–Uhlenbeck'),
      mc('interpretation', 'For GBM, d log S has drift μ − σ²/2. What does it mean for a typical path?', [
        ['The typical (median) growth rate is μ − σ²/2, lower than μ', 'Correct.'],
        ['The mean grows at μ − σ²/2', 'The mean grows at μ.'],
        ['The price is constant', 'It fluctuates.'],
        ['σ raises typical growth', 'It lowers it.'],
      ], 'Volatility drag, now derived.', 'Geometric Brownian motion'),
    ],
  },
];

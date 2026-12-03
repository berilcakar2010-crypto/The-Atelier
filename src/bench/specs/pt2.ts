import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { bars, shadeNormal } from './statsKit';

const r = String.raw;
const { sqrt } = Math;

/** Expected heads in 10 tosses when coin A (p = 0.3) is picked with probability w, else coin B (p = 0.8). */
export const mixHeads = (w: number) => 10 * (0.3 * w + 0.8 * (1 - w));
/** Chebyshev lower bound on P(|X − 50| < c) for standard deviation 5. */
export const chebInside = (c: number) => 1 - 25 / (c * c);
/** Chebyshev bound on P(|mean of n fair coin flips − ½| ≥ 0.05): 0.25 / (n · 0.05²). */
export const lln = (n: number) => 0.25 / (n * 0.0025);
/** Two-step sunny→sunny probability when P(sunny→sunny) = a and P(rain→sunny) = 0.4. */
export const twoStep = (a: number) => a * a + (1 - a) * 0.4;
/** P(gambler starting at 5 reaches 10 before 0) when each bet is won with probability p. */
export function ruinWin(p: number, k = 5, N = 10): number {
  if (Math.abs(p - 0.5) < 1e-9) return k / N;
  const q = (1 - p) / p;
  return (1 - q ** k) / (1 - q ** N);
}

/** Probability Theory benches, units 5–8. */
export const PT_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'pt-u5-5-1',
    title: 'The Joint Table',
    intro: 'One table holds the joint law; its margins and rows hold the rest.',
    rounds: [
      dial({
        prompt: r`A joint PMF has $p(0,0)=0.1$, $p(0,1)=0.3$, $p(1,0)=0.2$. Slide the missing cell $p(1,1)$ until the table is valid.`,
        label: 'p(1, 1)', range: [0, 1], step: 0.01, start: 0.8,
        value: (x) => 0.6 + x, target: 1, tol: 0.02,
        readout: (x) => `total = ${fmt(0.6 + x, 2)}`,
        reveal: (x) => `You chose ${fmt(x, 2)}. The cells must add to 1, so p(1, 1) = 0.4.`,
        why: 'A joint PMF is non-negative and its cells add to 1.',
      }),
      match('With that table, match each quantity with its value.', [
        [r`$P(X=1)$`, '0.6'],
        [r`$P(Y=1)$`, '0.7'],
        [r`$P(Y=1\mid X=1)$`, '2/3'],
        [r`$P(X=0\mid Y=1)$`, '3/7'],
      ], r`Marginals add along a row or column; conditionals divide a cell by its marginal: $0.4/0.6$ and $0.3/0.7$.`),
      order(r`Find the conditional PMF of $Y$ given $X=x$.`, [
        r`Locate the row $X=x$ in the joint table`,
        r`Add the row to get $p_X(x)$`,
        r`Divide each cell of the row by $p_X(x)$`,
        'Check that the new numbers add to 1',
      ], r`$p_{Y\mid X}(y\mid x)=p(x,y)/p_X(x)$.`),
    ],
  },
  {
    id: 'pt-u5-5-2',
    title: 'The Product Test',
    intro: 'Random variables are independent when the joint law factors.',
    rounds: [
      dial({
        prompt: r`$P(X=1)=0.6$ and $P(Y=1)=0.7$. Slide $P(X=1,Y=1)$ until $X$ and $Y$ are **independent**.`,
        label: 'P(X=1, Y=1)', range: [0, 0.6], step: 0.01, start: 0.1,
        value: (x) => x, target: 0.42, tol: 0.02,
        readout: (x) => `P(Y=1 | X=1) = ${fmt(x / 0.6, 3)}, P(Y=1) = 0.7`,
        reveal: (x) => `You chose ${fmt(x, 2)}. Independence needs 0.6 × 0.7 = 0.42.`,
        why: r`For 0/1 variables one cell decides everything: $p(1,1)=p_X(1)p_Y(1)$ forces the other three cells to factor too.`,
      }),
      sort('Independent or not?', ['Independent', 'Not independent'], [
        ['Two separate dice', 0],
        ['A point uniform on the unit square: x and y', 0],
        [r`Joint density $4xy$ on the unit square`, 0],
        [r`$X$ a die and $Y=X^2$`, 1],
        ['A point uniform on the unit disc: x and y', 1],
        [r`Joint density 2 on the triangle $0<x<y<1$`, 1],
      ], 'Independence needs a factoring density on a product-shaped (rectangular) support.'),
      pick('Pick every true statement.', [
        ['Independent ⇒ uncorrelated', true],
        [r`Independent ⇒ $E[XY]=E[X]E[Y]$`, true],
        [r`Independent ⇒ $\mathrm{Var}(X+Y)=\mathrm{Var}X+\mathrm{Var}Y$`, true],
        [r`$X\perp Y$ ⇒ $g(X)\perp h(Y)$`, true],
        ['Uncorrelated ⇒ independent', false],
        ['A density that factors on a triangle means independence', false],
      ], r`$X$ uniform on $[-1,1]$ and $Y=X^2$ are uncorrelated but dependent.`),
    ],
  },
  {
    id: 'pt-u5-5-3',
    title: 'Moving Together',
    intro: 'Covariance measures joint movement; correlation puts it on a −1 to 1 scale.',
    rounds: [
      dial({
        prompt: r`$\mathrm{Var}X=1$ and $\mathrm{Var}Y=4$. Slide $\mathrm{Cov}(X,Y)$ until $\rho=0.5$.`,
        label: 'Cov(X, Y)', range: [-2, 2], step: 0.05, start: -1,
        value: (c) => c / 2, target: 0.5, tol: 0.03,
        readout: (c) => `ρ = ${fmt(c, 2)} / (1 · 2) = ${fmt(c / 2, 3)}`,
        reveal: (c) => `You chose ${fmt(c, 2)}. ρ = Cov/(σ_X σ_Y) = Cov/2, so Cov = 1.`,
        why: r`$\rho=\mathrm{Cov}(X,Y)/(\sigma_X\sigma_Y)$ always lies in $[-1,1]$, so here $|\mathrm{Cov}|\le2$.`,
      }),
      sort('Sign of the correlation?', ['ρ > 0', 'ρ ≈ 0', 'ρ < 0'], [
        ['Height and weight', 0],
        ['Hours studied and exam score', 0],
        ['Outside temperature and heating bill', 2],
        [r`$X$ and $-2X+1$`, 2],
        [r`$X$ uniform on $[-1,1]$ and $X^2$`, 1],
        ['Two independent dice', 1],
      ], 'Correlation measures only linear association; a perfect U-shape can have ρ = 0.'),
      match('Match each identity.', [
        [r`$\mathrm{Cov}(X,X)$`, r`$\mathrm{Var}X$`],
        [r`$\mathrm{Cov}(aX,bY)$`, r`$ab\,\mathrm{Cov}(X,Y)$`],
        [r`$\mathrm{Var}(X+Y)$`, r`$\mathrm{Var}X+\mathrm{Var}Y+2\mathrm{Cov}(X,Y)$`],
        [r`$\rho(X,Y)$`, r`$\mathrm{Cov}(X,Y)/(\sigma_X\sigma_Y)$`],
      ], r`All follow from $\mathrm{Cov}(X,Y)=E[XY]-E[X]E[Y]$ and bilinearity.`),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'pt-u6-6-1',
    title: 'The Balance Point',
    intro: 'The expectation is where the distribution balances.',
    rounds: [
      dial({
        prompt: r`$X$ takes 1, 2, 3, 4 with probabilities 0.1, 0.2, 0.3, 0.4. Slide the fulcrum to the point where the bars **balance**.`,
        label: 'fulcrum', range: [0.5, 4.5], step: 0.05, start: 1,
        value: (x) => x, target: 3, tol: 0.1,
        reveal: (x) => `You put the fulcrum at ${fmt(x, 2)}. E[X] = 0.1 + 0.4 + 0.9 + 1.6 = 3.`,
        plot: { x: [0.5, 4.5], y: [0, 0.5], xLabel: 'x', yLabel: 'P(X = x)', series: () => [bars([0.1, 0.2, 0.3, 0.4], 1)], dots: (x) => [[x, 0]] },
        why: r`$E[X]=\sum_x x\,p(x)$ is the centre of mass of the PMF.`,
      }),
      match('Match each expectation with its value.', [
        ['Expected heads in 10 fair tosses', '5'],
        ['Expected sum of two dice', '7'],
        ['Expected fixed points of a random shuffle of n cards', '1'],
        [r`$E[3X+2]$ when $E[X]=3$`, '11'],
      ], 'Write a count as a sum of indicators and add their probabilities: n · (1/n) = 1 fixed point, whatever n is.'),
      pick('Pick every statement that is always true.', [
        [r`$E[X+Y]=E[X]+E[Y]$, even for dependent $X,Y$`, true],
        [r`$E[aX+b]=aE[X]+b$`, true],
        [r`$E[\mathbf 1_A]=P(A)$`, true],
        [r`$E[XY]=E[X]E[Y]$`, false],
        [r`$E[X^2]=(E[X])^2$`, false],
        [r`$E[1/X]=1/E[X]$`, false],
      ], 'Linearity needs no independence; products and nonlinear functions do not pass through E.'),
    ],
  },
  {
    id: 'pt-u6-6-2',
    title: 'The Spread Dial',
    intro: 'Variance is the expected squared distance from the mean.',
    rounds: [
      dial({
        prompt: r`$X=\pm a$ with probability $\tfrac12$ each. Slide $a$ until $\mathrm{Var}X=4$.`,
        label: 'a', range: [0, 4], step: 0.05, start: 0.5,
        value: (a) => a * a, target: 4, tol: 0.1,
        readout: (a) => `Var X = ${fmt(a * a, 3)}`,
        reveal: (a) => `You chose ${fmt(a, 2)}. E[X] = 0 and E[X²] = a², so a = 2.`,
        plot: { x: [-4.5, 4.5], y: [0, 0.6], xLabel: 'x', yLabel: 'P(X = x)', series: (a) => [[[-a, 0], [-a, 0.5]], [[a, 0], [a, 0.5]]] },
        why: r`$\mathrm{Var}X=E[X^2]-(E[X])^2$; the standard deviation is $a$ itself.`,
      }),
      match('Match each rule.', [
        [r`$\mathrm{Var}(X+c)$`, r`$\mathrm{Var}X$`],
        [r`$\mathrm{Var}(cX)$`, r`$c^2\,\mathrm{Var}X$`],
        [r`$\mathrm{Var}X$`, r`$E[X^2]-(E[X])^2$`],
        [r`$\mathrm{Var}(X+Y)$ for independent $X,Y$`, r`$\mathrm{Var}X+\mathrm{Var}Y$`],
      ], 'Shifting does not change spread; scaling by c scales the variance by c².'),
      order('Order from smallest to largest variance.', [
        'Bernoulli(½)',
        'Binomial(10, ½)',
        'One fair die',
        'Uniform(0, 6)',
        'Exponential with mean 2',
      ], 'Variances: 0.25, 2.5, 35/12 ≈ 2.92, 36/12 = 3, and 2² = 4.'),
    ],
  },
  {
    id: 'pt-u6-6-3',
    title: 'The Moment Machine',
    intro: 'Differentiate the moment-generating function to read off moments.',
    rounds: [
      dial({
        prompt: r`$X\sim\text{Exponential}(\lambda)$ has $M(t)=\lambda/(\lambda-t)$, so $M''(0)=2/\lambda^2$. Slide $\lambda$ until $E[X^2]=8$.`,
        label: 'λ', range: [0.2, 2], step: 0.05, start: 1.5,
        value: (l) => 2 / (l * l), target: 8, tol: 0.3,
        readout: (l) => `E[X²] = 2/λ² = ${fmt(2 / (l * l), 3)}`,
        reveal: (l) => `You chose λ = ${fmt(l, 2)}. 2/λ² = 8 gives λ = ½; then E[X] = 2 and Var X = 8 − 4 = 4.`,
        plot: { x: [0.2, 2], y: [0, 50], xLabel: 'λ', yLabel: 'E[X²]', series: () => [curve((l) => 2 / (l * l), 0.2, 2)], dots: (l) => [[l, 2 / (l * l)]], guides: [8] },
        why: r`$M^{(k)}(0)=E[X^k]$: the MGF stores every moment in its Taylor coefficients.`,
      }),
      match('Match each MGF with its distribution.', [
        [r`$e^{\lambda(e^t-1)}$`, r`Poisson$(\lambda)$`],
        [r`$e^{\mu t+\sigma^2t^2/2}$`, r`Normal$(\mu,\sigma^2)$`],
        [r`$\lambda/(\lambda-t)$`, r`Exponential$(\lambda)$`],
        [r`$(1-p+pe^t)^n$`, r`Binomial$(n,p)$`],
      ], 'An MGF that exists near 0 determines the distribution, and sums of independent variables multiply their MGFs.'),
      order('Order the steps to get a variance from an MGF.', [
        r`Write $M(t)=E[e^{tX}]$`,
        r`Differentiate once and set $t=0$: $E[X]$`,
        r`Differentiate twice and set $t=0$: $E[X^2]$`,
        r`Subtract: $\mathrm{Var}X=E[X^2]-(E[X])^2$`,
      ], 'Two derivatives at zero give the first two moments.'),
    ],
  },
  {
    id: 'pt-u6-6-4',
    title: 'Two Coins in a Bag',
    intro: 'Average the conditional averages.',
    rounds: [
      dial({
        prompt: r`A bag holds coin A ($p=0.3$) and coin B ($p=0.8$). Coin A is drawn with probability $w$, then tossed 10 times. Slide $w$ until the expected number of heads is **5.5**.`,
        label: 'P(coin A)', range: [0, 1], step: 0.01, start: 0.9,
        value: mixHeads, target: 5.5, tol: 0.1,
        readout: (w) => `E[heads] = 10(0.3·${fmt(w, 2)} + 0.8·${fmt(1 - w, 2)}) = ${fmt(mixHeads(w), 3)}`,
        reveal: (w) => `You chose ${fmt(w, 2)}. 8 − 5w = 5.5 gives w = 0.5.`,
        plot: { x: [0, 1], y: [0, 10], xLabel: 'P(coin A)', yLabel: 'E[heads]', series: () => [curve(mixHeads, 0, 1, 2)], dots: (w) => [[w, mixHeads(w)]], guides: [5.5] },
        why: r`Law of total expectation: $E[X]=E\big[E[X\mid C]\big]=3w+8(1-w)$.`,
      }),
      pick('Pick every true statement.', [
        [r`$E\big[E[X\mid Y]\big]=E[X]$`, true],
        [r`$E[X\mid Y]$ is a random variable, a function of $Y$`, true],
        [r`If $X\perp Y$ then $E[X\mid Y]=E[X]$`, true],
        [r`$E[g(Y)X\mid Y]=g(Y)\,E[X\mid Y]$`, true],
        [r`$E[X\mid Y]$ is a fixed number that does not depend on $Y$`, false],
        [r`$\mathrm{Var}X=E[\mathrm{Var}(X\mid Y)]$ always`, false],
      ], r`Total variance adds a second term: $\mathrm{Var}X=E[\mathrm{Var}(X\mid Y)]+\mathrm{Var}(E[X\mid Y])$.`),
      order(r`A random number $N$ of customers each spend an average $\mu$. Find $E[S]$.`, [
        r`Condition on $N=n$`,
        r`$E[S\mid N=n]=n\mu$`,
        r`So $E[S\mid N]=N\mu$`,
        r`Take expectations: $E[S]=\mu\,E[N]$`,
      ], 'Wald’s identity, when the spends are independent of N.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'pt-u7-7-1',
    title: 'Tail Bounds',
    intro: 'Guarantees that hold for every distribution with a given mean or variance.',
    rounds: [
      dial({
        prompt: r`$X$ has mean 50 and standard deviation 5. Slide the half-width $c$ until Chebyshev guarantees $P(|X-50|<c)\ge0.75$.`,
        label: 'c', range: [5.5, 20], step: 0.5, start: 6,
        value: chebInside, target: 0.75, tol: 0.02,
        readout: (c) => `guaranteed P(|X − 50| < ${fmt(c, 1)}) ≥ ${fmt(chebInside(c), 4)}`,
        reveal: (c) => `You chose ${fmt(c, 1)}. 1 − 25/c² = ¾ gives c = 10: two standard deviations.`,
        plot: { x: [5.5, 20], y: [0, 1], xLabel: 'half-width c', yLabel: 'Chebyshev guarantee', series: () => [curve(chebInside, 5.5, 20)], dots: (c) => [[c, chebInside(c)]], guides: [0.75] },
        why: r`Chebyshev: $P(|X-\mu|\ge k\sigma)\le1/k^2$. With $k=2$ at least 75% lies inside, for any distribution.`,
      }),
      pick(r`$X\ge0$ and $E[X]=2$. Pick every bound Markov’s inequality **guarantees**.`, [
        [r`$P(X\ge10)\le0.2$`, true],
        [r`$P(X\ge4)\le0.5$`, true],
        [r`$P(X\ge8)\le0.25$`, true],
        [r`$P(X\ge10)\le0.1$`, false],
        [r`$P(X\ge4)=0.5$`, false],
        [r`$P(X\ge1)\le0.2$`, false],
      ], r`Markov: $P(X\ge a)\le E[X]/a$. It bounds, it does not give equality.`),
      match(r`Match each k with the Chebyshev bound on $P(|X-\mu|\ge k\sigma)$.`, [
        ['k = 2', '1/4'],
        ['k = 3', '1/9'],
        ['k = 4', '1/16'],
        ['k = √2', '1/2'],
      ], 'The bound is 1/k²; real distributions usually do much better, the normal gives 0.0455 at k = 2.'),
    ],
  },
  {
    id: 'pt-u7-7-2',
    title: 'The Running Average',
    intro: 'Averages of many independent draws settle down.',
    rounds: [
      dial({
        prompt: r`Flip a fair coin $n$ times. Chebyshev gives $P(|\bar X_n-\tfrac12|\ge0.05)\le\dfrac{0.25}{n\cdot0.05^2}$. Slide $n$ until the bound is **0.01**.`,
        label: 'n', range: [500, 20000], step: 500, start: 2000,
        value: lln, target: 0.01, tol: 0.001,
        readout: (n) => `bound = ${fmt(lln(n), 4)}`,
        reveal: (n) => `You chose ${n}. 100/n = 0.01 gives n = 10,000.`,
        plot: { x: [500, 20000], y: [0, 0.2], xLabel: 'flips n', yLabel: 'Chebyshev bound', series: () => [curve(lln, 500, 20000)], dots: (n) => [[n, lln(n)]], guides: [0.01] },
        why: r`$\mathrm{Var}(\bar X_n)=\sigma^2/n$, so the bound falls like $1/n$: the weak law of large numbers.`,
      }),
      pick('Pick every true statement.', [
        [r`$\bar X_n\to\mu$ in probability when the $X_i$ are i.i.d. with finite variance`, true],
        [r`$\mathrm{Var}(\bar X_n)=\sigma^2/n$`, true],
        ['The proportion of heads settles even though heads − n/2 can keep growing', true],
        ['The law justifies estimating probabilities by long-run frequencies', true],
        ['After a run of heads, tails becomes more likely', false],
        [r`The sum $S_n$ gets close to $n\mu$ in absolute terms`, false],
      ], 'Fluctuations of the sum grow like √n, but divided by n they vanish. Coins have no memory.'),
      order('Order the proof of the weak law.', [
        r`$E[\bar X_n]=\mu$`,
        r`$\mathrm{Var}(\bar X_n)=\sigma^2/n$`,
        r`Chebyshev: $P(|\bar X_n-\mu|\ge\varepsilon)\le\sigma^2/(n\varepsilon^2)$`,
        r`Let $n\to\infty$: the bound goes to 0`,
      ], 'Chebyshev plus variance of a mean is the whole proof.'),
    ],
  },
  {
    id: 'pt-u7-7-3',
    title: 'The Bell Builder',
    intro: 'Sums of many independent pieces look normal.',
    rounds: [
      shadeNormal({
        prompt: r`The sum $S$ of 100 fair dice has mean 350 and SD $\sqrt{100\cdot35/12}\approx17.08$. Using the CLT, drag the cut-off until $P(S>c)\approx0.1587$.`,
        mu: 350, sigma: sqrt((100 * 35) / 12), side: 'right', target: 0.1587, start: 350, tol: 0.01, xLabel: 'sum of 100 dice',
        why: r`0.1587 is the area beyond one standard deviation, so $c\approx350+17.08=367.1$.`,
      }),
      dial({
        prompt: r`Each measurement has SD $\sigma=10$. Slide $n$ until the standard error $\sigma/\sqrt n$ of the mean is **1**.`,
        label: 'n', range: [4, 400], step: 4, start: 16,
        value: (n) => 10 / sqrt(n), target: 1, tol: 0.05,
        readout: (n) => `σ/√n = ${fmt(10 / sqrt(n), 3)}`,
        reveal: (n) => `You chose ${n}. 10/√n = 1 gives n = 100.`,
        plot: { x: [4, 400], y: [0, 5.5], xLabel: 'n', yLabel: 'standard error', series: () => [curve((n) => 10 / sqrt(n), 4, 400)], dots: (n) => [[n, 10 / sqrt(n)]], guides: [1] },
        why: 'Ten times the precision costs a hundred times the data.',
      }),
      pick('Pick every true statement about the central limit theorem.', [
        ['Sums of many i.i.d. finite-variance variables are approximately normal', true],
        [r`The SD of $\bar X_n$ shrinks like $1/\sqrt n$`, true],
        [r`The sum has mean $n\mu$ and variance $n\sigma^2$`, true],
        ['A continuity correction helps when approximating integer counts', true],
        ['The summands must themselves be normal', false],
        ['It applies to Cauchy variables, which have no variance', false],
      ], 'The CLT needs finite variance, not normal summands.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'pt-u8-8-1',
    title: 'Two-Day Forecast',
    intro: 'Matrix powers give multi-step transition probabilities.',
    rounds: [
      dial({
        prompt: r`Sunny stays sunny with probability $a$; rain turns sunny with probability 0.4. Slide $a$ until $P(\text{sunny in 2 days}\mid\text{sunny today})=0.72$.`,
        label: 'a', range: [0, 1], step: 0.01, start: 0.3,
        value: twoStep, target: 0.72, tol: 0.02,
        readout: (a) => `P²(S → S) = a² + (1 − a)·0.4 = ${fmt(twoStep(a), 4)}`,
        reveal: (a) => `You chose ${fmt(a, 2)}. a² − 0.4a − 0.32 = 0 gives a = 0.8.`,
        plot: { x: [0, 1], y: [0, 1], xLabel: 'a = P(S → S)', yLabel: 'P(S → S in 2 steps)', series: () => [curve(twoStep, 0, 1)], dots: (a) => [[a, twoStep(a)]], guides: [0.72] },
        why: r`Sum over the middle day: $P^2_{SS}=P_{SS}P_{SS}+P_{SR}P_{RS}$. This is matrix multiplication.`,
      }),
      pick('Pick every valid transition matrix.', [
        [r`$\begin{bmatrix}0.8&0.2\\0.4&0.6\end{bmatrix}$`, true],
        [r`$\begin{bmatrix}1&0\\0&1\end{bmatrix}$`, true],
        [r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`, true],
        [r`$\begin{bmatrix}0.5&0.4\\0.3&0.7\end{bmatrix}$`, false],
        [r`$\begin{bmatrix}1.2&-0.2\\0.5&0.5\end{bmatrix}$`, false],
        [r`$\begin{bmatrix}0.6&0.6\\0.4&0.4\end{bmatrix}$`, false],
      ], 'Each row is a probability distribution: non-negative entries adding to 1.'),
      order('Order the steps to find the distribution after n steps.', [
        r`Write the starting distribution as a row vector $\mu_0$`,
        r`Write the transition matrix $P$`,
        r`Compute $P^n$`,
        r`Multiply: $\mu_n=\mu_0P^n$`,
      ], 'Chapman–Kolmogorov: n-step probabilities are entries of Pⁿ.'),
    ],
  },
  {
    id: 'pt-u8-8-2',
    title: 'Sorting the States',
    intro: 'Some states keep coming back; others are eventually left for good.',
    rounds: [
      sort('Recurrent or transient?', ['Recurrent', 'Transient'], [
        ['An absorbing state', 0],
        ['Every state of a finite irreducible chain', 0],
        ['A state in a closed class of a finite chain', 0],
        ['A state that can reach an absorbing state but never return', 1],
        ['Interior states of gambler’s ruin with 0 and N absorbing', 1],
        ['A state from which a closed class can be entered but not left', 1],
      ], 'In a finite chain, a state is recurrent exactly when its communicating class is closed.'),
      match('Match each chain with the period of its states.', [
        ['A deterministic 2-cycle', 'Period 2'],
        ['Irreducible, with a self-loop', 'Period 1 (aperiodic)'],
        ['A deterministic 3-cycle', 'Period 3'],
        ['Return times 4, 8, 12, …', 'Period 4'],
      ], 'The period is the gcd of the possible return times; one self-loop makes an irreducible chain aperiodic.'),
      pick('Pick every true statement.', [
        ['Communicating is an equivalence relation', true],
        ['States in one class are all recurrent or all transient', true],
        ['States in one class share the same period', true],
        ['A finite chain has at least one recurrent state', true],
        ['A transient state is visited infinitely often', false],
        ['Every finite chain is irreducible', false],
      ], 'Class properties: recurrence, transience and period.'),
    ],
  },
  {
    id: 'pt-u8-8-3',
    title: 'Long-Run Balance',
    intro: 'A stationary distribution is left unchanged by one step of the chain.',
    rounds: [
      dial({
        prompt: r`For $P=\begin{bmatrix}0.8&0.2\\0.4&0.6\end{bmatrix}$, slide $\pi_S$ until the flow out of sunny equals the flow in: $0.2\,\pi_S=0.4\,(1-\pi_S)$.`,
        label: 'π_S', range: [0, 1], step: 0.01, start: 0.2,
        value: (p) => 0.2 * p - 0.4 * (1 - p), target: 0, tol: 0.03,
        readout: (p) => `out ${fmt(0.2 * p, 3)}, in ${fmt(0.4 * (1 - p), 3)}`,
        reveal: (p) => `You chose ${fmt(p, 2)}. 0.6π_S = 0.4 gives π_S = 2/3.`,
        plot: { x: [0, 1], y: [0, 0.45], xLabel: 'π_S', yLabel: 'probability flow', series: () => [curve((p) => 0.2 * p, 0, 1, 2), curve((p) => 0.4 * (1 - p), 0, 1, 2)], dots: (p) => [[p, 0.2 * p], [p, 0.4 * (1 - p)]] },
        why: r`$\pi P=\pi$ with $\sum\pi_i=1$. In the long run the chain is sunny two days out of three.`,
      }),
      order('Order the steps to find a stationary distribution.', [
        r`Write $\pi P=\pi$ as linear equations`,
        'Drop one equation: they are dependent',
        r`Add the condition $\sum_i\pi_i=1$`,
        'Solve, and check every entry is non-negative',
      ], 'The balance equations always have one redundant row.'),
      match('Match each fact.', [
        [r`Mean return time to state $i$`, r`$1/\pi_i$`],
        ['Doubly stochastic chain on n states', 'Uniform π'],
        ['Detailed balance', r`$\pi_iP_{ij}=\pi_jP_{ji}$`],
        ['Finite, irreducible and aperiodic', r`Rows of $P^n$ tend to $\pi$`],
      ], 'For a finite irreducible aperiodic chain, π is unique and is the limit.'),
    ],
  },
  {
    id: 'pt-u8-8-4',
    title: 'The Gambler’s Ruin',
    intro: 'A random walk between two absorbing walls.',
    rounds: [
      dial({
        prompt: r`A gambler starts with 5 and stops at 0 or 10, winning each 1-unit bet with probability $p$. Slide $p$ to the value that makes $P(\text{reach }10)\approx0.8836$.`,
        label: 'p', range: [0.3, 0.7], step: 0.01, start: 0.5,
        value: (p) => ruinWin(p), target: ruinWin(0.6), tol: 0.02,
        readout: (p) => `P(reach 10) = ${fmt(ruinWin(p), 4)}`,
        reveal: (p) => `You chose ${fmt(p, 2)}. With r = q/p, P = (1 − r⁵)/(1 − r¹⁰) = 1/(1 + r⁵); r = 2/3 (p = 0.6) gives 0.8836.`,
        plot: { x: [0.3, 0.7], y: [0, 1], xLabel: 'p', yLabel: 'P(reach 10)', series: () => [curve((p) => ruinWin(p), 0.3, 0.7)], dots: (p) => [[p, ruinWin(p)]] },
        why: 'A small edge per bet becomes a large edge over a whole game: p = 0.6 turns a coin flip into an 88% win.',
      }),
      sort('Fair walk or biased walk?', ['Fair (p = ½)', 'Biased (p ≠ ½)'], [
        ['P(reach N from k) = k/N', 0],
        ['Expected duration k(N − k)', 0],
        ['Recurrent on the integers', 0],
        [r`$P(\text{reach }N)=\dfrac{1-(q/p)^k}{1-(q/p)^N}$`, 1],
        ['Drifts off to infinity', 1],
        ['Transient on the integers', 1],
      ], 'Fairness makes the fortune a martingale, which gives k/N directly.'),
      pick('Pick every true statement about simple random walks.', [
        ['The symmetric walk on ℤ returns to 0 with probability 1', true],
        ['The symmetric walk on ℤ² is recurrent', true],
        ['The symmetric walk on ℤ³ is transient', true],
        ['A fair gambler facing an infinitely rich opponent is ruined with probability 1', true],
        ['The expected return time to 0 on ℤ is finite', false],
        ['A walk with p > ½ on ℤ is recurrent', false],
      ], 'Pólya: recurrent in one and two dimensions, transient in three. On ℤ the return is certain but takes infinite expected time.'),
    ],
  },
];

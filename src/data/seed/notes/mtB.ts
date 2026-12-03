import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Measure Theory Units 3–4: measurable functions and Lebesgue integration. */
export const mtB: NoteSpec[] = [
  {
    id: 'mt-u3-3-1',
    title: 'Measurable Functions and Simple Approximation',
    core: r`A function $f:X\to\mathbb R$ on a measurable space $(X,\mathcal S)$ is **measurable** if
$$f^{-1}\big((a,\infty)\big)=\{x:f(x)>a\}\in\mathcal S\quad\text{for every }a\in\mathbb R.$$
Then the preimage of every Borel set is measurable. On $\mathbb R$ with the Borel or Lebesgue σ-algebra, continuous and monotone functions are measurable.

**Closure.** Sums, products, maxima and minima of measurable functions are measurable, and so are $\sup_n f_n$, $\inf_n f_n$, $\limsup f_n$ and pointwise limits of sequences. This is why measurability, unlike continuity, survives limits.

**Indicators and simple functions.** $\mathbf 1_A$ is measurable exactly when $A$ is. A **simple function** is a finite combination $\sum_k c_k\mathbf 1_{A_k}$ with measurable $A_k$. For example $\mathbf 1_{\mathbb Q}$ is measurable (ℚ is a Borel set) though discontinuous everywhere.

**Approximation.** Every measurable $f\ge0$ is the pointwise limit of an increasing sequence of simple functions:
$$\varphi_n=\min\Big(n,\ 2^{-n}\big\lfloor2^nf\big\rfloor\Big).$$
Where $f<n$, $0\le f-\varphi_n<2^{-n}$. For $f(x)=x$ on $[0,1)$, $\varphi_2$ takes the values $0,\frac14,\frac12,\frac34$ on four quarters.`,
    terms: [
      ['Measurable function', 'Preimages of the half-lines (a, ∞) are measurable sets.'],
      ['Indicator function', r`$\mathbf 1_A(x)=1$ if $x\in A$, else 0.`],
      ['Simple function', 'A measurable function taking finitely many values.'],
      ['Dyadic approximation', 'Rounding f down to a multiple of 2⁻ⁿ, capped at n.'],
    ],
    math: [
      [r`\{x:f(x)>a\}\in\mathcal S\ \ \forall a`, 'Measurability.'],
      [r`\varphi_n=\min\big(n,2^{-n}\lfloor2^nf\rfloor\big)\uparrow f`, 'Increasing simple approximations.'],
    ],
    example: {
      title: 'Rounding down to dyadic levels',
      q: r`For $f(x)=x$, compute $\varphi_2(0.7)$ and the error.`,
      a: r`$2^2\cdot0.7=2.8$, so $\lfloor2.8\rfloor/4=0.5$. The error is $0.2<2^{-2}$.`,
    },
    pitfall: ['“Measurable functions are nearly continuous, so 1_ℚ is not measurable.”', 'Measurability is about preimages, not continuity: {1_ℚ > a} is ∅, ℚ or ℝ, all Borel sets.'],
    extension: ['Digital images', 'Storing a grey level with n bits rounds it down to one of 2ⁿ levels: exactly a simple-function approximation of the image, improving as n grows.'],
    checks: [
      { p: r`For $f(x)=x$, what is $\varphi_2(0.7)$?`, hint: r`$\lfloor4\cdot0.7\rfloor/4$.`, num: 0.5, tol: 0, why: r`$\lfloor2.8\rfloor/4=0.5$.` },
      { p: r`How many distinct values does $\varphi_3$ take on $[0,1)$ for $f(x)=x$?`, hint: r`The multiples of $\frac18$ below 1.`, num: 8, tol: 0, why: r`$0,\frac18,\dots,\frac78$.` },
    ],
    qs: [
      nq('application', r`For $f(x)=x$, what is $\varphi_3(0.9)$?`, 0.875, 1e-9, r`$\lfloor7.2\rfloor/8=\frac78$.`, 'Dyadic approximation'),
      nq('application', r`For $f(x)=x$ on $[0,1)$, what is the supremum of the error $f-\varphi_5$?`, 1 / 32, 1e-9, r`The error is below $2^{-5}$ and gets arbitrarily close to it: $\frac1{32}=0.03125$.`, 'Dyadic approximation'),
      nq('application', r`For $f(x)=x$ on $[0,1]$, what is $\int_0^1\varphi_2\,dx$?`, 0.375, 1e-9, r`$\frac14(0+\frac14+\frac12+\frac34)=\frac38$.`, 'Simple functions'),
      mc('concept', 'Why is measurability defined through preimages of sets of values?', [
        ['Because the Lebesgue integral slices the range of f and measures the sets where f lies in each slice', 'Correct.'],
        ['Because measurable functions must be continuous', 'They need not be.'],
        ['Because images of measurable sets are measurable', 'Images can fail to be measurable.'],
        ['To make every function measurable', 'Not every function is.'],
      ], 'Preimages are what the integral needs.', 'Measurable functions'),
      mc('transfer', 'A sensor stores readings in 8 bits as fractions of the full range. What is the largest rounding error, as a fraction of the range?', [
        ['Just under 1/256', 'Correct: rounding down to multiples of 2⁻⁸.'],
        ['1/8', 'That would be 3 bits.'],
        ['1/16', 'That would be 4 bits.'],
        ['0', 'Rounding loses information.'],
      ], 'n bits give error below 2⁻ⁿ.', 'Simple approximation'),
      mc('interpretation', 'Why does measurability survive pointwise limits when continuity does not?', [
        ['{lim fₙ > a} can be written with countably many unions and intersections of sets {fₙ > b}', 'Correct: σ-algebras are closed under exactly these operations.'],
        ['Because pointwise limits of continuous functions are continuous', 'They need not be: xⁿ on [0, 1].'],
        ['Because every function is a limit of simple functions', 'Only measurable ones are.'],
        ['It does not survive', 'It does.'],
      ], 'Countable operations again.', 'Closure under limits'),
    ],
  },
  {
    id: 'mt-u3-3-2',
    title: 'Convergence of Measurable Functions',
    core: r`For measurable $f_n,f$ there are several ways to say $f_n\to f$:
- **pointwise almost everywhere:** $f_n(x)\to f(x)$ except on a null set;
- **uniformly:** $\sup_x|f_n(x)-f(x)|\to0$;
- **in measure:** $\mu(\{|f_n-f|\ge\varepsilon\})\to0$ for every $\varepsilon>0$.

**Egorov’s theorem.** If $\mu(X)<\infty$ and $f_n\to f$ almost everywhere, then for every $\delta>0$ there is a set $E$ with $\mu(E)<\delta$ such that $f_n\to f$ uniformly off $E$. Example: $x^n\to0$ on $[0,1)$, not uniformly, but uniformly on $[0,1-\delta]$ since $\sup=(1-\delta)^n\to0$.

**Finite measure matters.** On $\mathbb R$, $f_n=\mathbf 1_{[n,n+1]}\to0$ everywhere, but $|\{f_n\ge\frac12\}|=1$ for all $n$: no convergence in measure and no Egorov set of finite measure.

**In measure does not imply pointwise.** The **typewriter sequence** sweeps the indicator of $[\frac k{2^m},\frac{k+1}{2^m}]$ across $[0,1]$ for $k=0,\dots,2^m-1$, then repeats with $m+1$. The supports have measure $2^{-m}\to0$, so $f_n\to0$ in measure, but every point is covered once in each block, so $f_n(x)$ converges nowhere. A subsequence (one function per block) does converge a.e. (Riesz).`,
    terms: [
      ['Almost everywhere', 'Except on a set of measure 0.'],
      ['Convergence in measure', 'The set where fₙ is far from f has measure tending to 0.'],
      ['Egorov’s theorem', 'On finite measure, a.e. convergence is uniform off a set of small measure.'],
      ['Typewriter sequence', 'Moving indicators of shrinking dyadic intervals; converges in measure but nowhere pointwise.'],
    ],
    math: [
      [r`\mu\big(\{|f_n-f|\ge\varepsilon\}\big)\to0`, 'Convergence in measure.'],
      [r`\sup_{[0,1-\delta]}x^n=(1-\delta)^n\to0`, 'Uniform off a small set.'],
    ],
    example: {
      title: 'Where xⁿ is still large',
      q: r`For $f_n=x^n$ on $[0,1]$, find the measure of $\{x^{10}>\frac12\}$.`,
      a: r`$x^{10}>\frac12$ exactly when $x>2^{-1/10}\approx0.9330$, a set of measure $1-2^{-1/10}\approx0.0670$. It shrinks to 0, so $x^n\to0$ in measure.`,
    },
    pitfall: ['“Convergence in measure implies convergence almost everywhere.”', 'The typewriter sequence converges in measure and nowhere pointwise; only a subsequence converges a.e.'],
    extension: ['Probability', 'In probability, a.e. convergence is “almost sure” convergence and convergence in measure is “convergence in probability”. The weak law of large numbers is a statement in probability, the strong law an almost-sure one.'],
    checks: [
      { p: r`For $f_n=x^n$ on $[0,1]$, what is the measure of $\{x^{10}>\frac12\}$?`, hint: r`Solve $x>2^{-1/10}$.`, num: 1 - 2 ** -0.1, tol: 0.001, why: r`$1-2^{-1/10}\approx0.0670$.` },
      { p: r`For $f_n=\mathbf 1_{[n,n+1]}$ on $\mathbb R$, what is $|\{f_n\ge\frac12\}|$?`, hint: 'The set is the interval itself.', num: 1, tol: 0, why: r`$|[n,n+1]|=1$ for every $n$.` },
    ],
    qs: [
      nq('application', r`What is $\sup_{[0,0.9]}x^{20}$?`, 0.9 ** 20, 0.0005, r`$0.9^{20}\approx0.1216$.`, 'Egorov'),
      nq('application', r`In block $m=4$ of the typewriter sequence, what is the measure of the support of each function?`, 0.0625, 1e-9, r`$2^{-4}=0.0625$.`, 'Typewriter'),
      nq('application', r`What is the measure of $\{x\in[0,1]:x^5\ge0.1\}$?`, 1 - 0.1 ** 0.2, 0.001, r`$x\ge0.1^{1/5}\approx0.6310$, so the measure is $\approx0.3690$.`, 'In measure'),
      mc('concept', 'Why does Egorov’s theorem need μ(X) < ∞?', [
        ['On infinite measure, mass can run off to infinity, as with 1_[n, n+1] on ℝ', 'Correct: no set of small measure can absorb all the bumps.'],
        ['Because a.e. convergence is impossible on infinite measure', 'It is possible: 1_[n, n+1] → 0 everywhere.'],
        ['Because uniform convergence needs compactness', 'It is a measure condition, not a topological one.'],
        ['It does not need it', 'The moving bump is a counterexample.'],
      ], 'Finite measure stops escape to infinity.', 'Egorov'),
      mc('transfer', 'A sequence of estimates converges in probability to the true value. What can you conclude about almost-sure convergence?', [
        ['A subsequence converges almost surely, but the whole sequence need not', 'Correct: the typewriter sequence shows why.'],
        ['The whole sequence converges almost surely', 'Not in general.'],
        ['No subsequence can converge almost surely', 'Riesz’s theorem gives one.'],
        ['The estimates are eventually exact', 'No.'],
      ], 'In measure gives an a.e. subsequence.', 'Modes of convergence'),
      mc('interpretation', 'For fₙ = 1_[n, n+1] on ℝ, which statement is true?', [
        ['fₙ → 0 at every point, but not in measure, and ∫fₙ = 1 for every n', 'Correct.'],
        ['fₙ → 0 uniformly', 'sup fₙ = 1 for every n.'],
        ['fₙ → 0 in measure', '|{fₙ ≥ 1/2}| = 1.'],
        ['fₙ does not converge pointwise', 'Each point is eventually left behind.'],
      ], 'The moving bump.', 'Modes of convergence'),
    ],
  },
  {
    id: 'mt-u4-4-1',
    title: 'The Lebesgue Integral',
    core: r`**Simple functions.** For $\varphi=\sum_kc_k\mathbf 1_{A_k}\ge0$, $\int\varphi\,d\mu=\sum_kc_k\,\mu(A_k)$.

**Nonnegative functions.** For measurable $f\ge0$,
$$\int f\,d\mu=\sup\Big\{\int\varphi\,d\mu:\ 0\le\varphi\le f,\ \varphi\text{ simple}\Big\},$$
which may be $+\infty$. Equivalently, by the **layer-cake formula**, $\int f\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt$.

**Signed functions.** Write $f=f^+-f^-$. If $\int|f|\,d\mu<\infty$, $f$ is **integrable** and $\int f=\int f^+-\int f^-$.

**Examples.**
- Counting measure on $\mathbb N$: $\int f=\sum_nf(n)$. Series are integrals.
- Dirac measure: $\int f\,d\delta_a=f(a)$.
- Lebesgue measure on $[0,1]$: $\int\mathbf 1_{\mathbb Q}=1\cdot|\mathbb Q\cap[0,1]|=0$, although $\mathbf 1_{\mathbb Q}$ is not Riemann integrable.
- Every Riemann integrable function on $[a,b]$ is Lebesgue integrable with the same integral.

**Null sets do not matter.** If $f=g$ almost everywhere then $\int f=\int g$, and $\int|f|=0$ exactly when $f=0$ almost everywhere.`,
    terms: [
      ['Lebesgue integral', 'The supremum of integrals of simple functions below f.'],
      ['Integrable', '∫|f| dμ < ∞.'],
      ['Positive and negative parts', 'f⁺ = max(f, 0) and f⁻ = max(−f, 0).'],
      ['Layer-cake formula', '∫f = ∫₀^∞ μ(f > t) dt for f ≥ 0.'],
    ],
    math: [
      [r`\int\textstyle\sum_kc_k\mathbf 1_{A_k}\,d\mu=\sum_kc_k\,\mu(A_k)`, 'Integral of a simple function.'],
      [r`\int f\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt`, 'Layer cake, for f ≥ 0.'],
    ],
    example: {
      title: 'Slicing the range',
      q: r`Compute $\int_0^1x^2\,dx$ with the layer-cake formula.`,
      a: r`$\{x\in[0,1]:x^2>t\}=(\sqrt t,1]$ has measure $1-\sqrt t$ for $0\le t\le1$. So $\int_0^1(1-\sqrt t)\,dt=1-\frac23=\frac13$.`,
    },
    pitfall: ['“The Lebesgue integral gives new values for ordinary functions.”', 'For Riemann integrable functions it gives the same values; it integrates more functions and has better limit theorems.'],
    extension: ['Expectation', 'The expected value of a random variable is its Lebesgue integral against the probability measure. A fair die gives ∫x dP = (1 + 2 + … + 6)/6 = 3.5.'],
    checks: [
      { p: r`What is $\int\big(2\cdot\mathbf 1_{[0,3]}+5\cdot\mathbf 1_{[1,2]}\big)\,dx$?`, hint: r`$\sum c_k|A_k|$.`, num: 11, tol: 0, why: r`$2\cdot3+5\cdot1=11$.` },
      { p: r`What is $\int f$ against counting measure on $\{1,2,3\}$ for $f(n)=n^2$?`, hint: 'Add the values.', num: 14, tol: 0, why: r`$1+4+9=14$.` },
    ],
    qs: [
      nq('application', r`On $[0,1]$, let $f=1$ on the irrationals and $f=0$ on the rationals. What is $\int_0^1f\,dx$?`, 1, 0, r`$f=1$ almost everywhere.`, 'Null sets'),
      nq('application', r`Use the layer-cake formula with $|\{x^2>t\}|=1-\sqrt t$ to compute $\int_0^1x^2\,dx$.`, 1 / 3, 0.001, r`$\int_0^1(1-\sqrt t)\,dt=\frac13$.`, 'Layer cake'),
      nq('application', r`What is $\int x^2\,d\mu$ for $\mu=\delta_2+3\delta_5$?`, 79, 0, r`$2^2+3\cdot5^2=4+75=79$.`, 'Dirac measure'),
      mc('concept', 'What is the key difference between the Riemann and Lebesgue approaches?', [
        ['Riemann slices the domain into intervals; Lebesgue slices the range and measures the sets where f takes each range of values', 'Correct.'],
        ['Lebesgue uses only continuous functions', 'It handles far more.'],
        ['Riemann integrals are always larger', 'They agree when both exist.'],
        ['Lebesgue needs f to be monotone', 'No.'],
      ], 'Range slicing needs measurable level sets.', 'Lebesgue integral'),
      mc('transfer', 'A fair six-sided die is a probability measure on {1, …, 6}. What is ∫x dP?', [
        ['3.5', 'Correct: (1 + 2 + … + 6)/6.'],
        ['3', 'That is not the mean.'],
        ['21', 'That forgets the probabilities 1/6.'],
        ['6', 'That is the maximum.'],
      ], 'Expectation is an integral.', 'Integrals and probability'),
      mc('interpretation', 'If ∫|f| dμ = 0, what can you conclude?', [
        ['f = 0 almost everywhere', 'Correct.'],
        ['f = 0 everywhere', 'f can be nonzero on a null set.'],
        ['f is constant', 'It is 0 a.e.'],
        ['Nothing', 'It forces f = 0 a.e.'],
      ], 'Integrals ignore null sets.', 'Null sets'),
    ],
  },
  {
    id: 'mt-u4-4-2',
    title: 'Monotone Convergence Theorem',
    core: r`**Monotone convergence theorem (MCT).** If $0\le f_1\le f_2\le\cdots$ are measurable and $f_n\to f$ pointwise, then
$$\int f_n\,d\mu\to\int f\,d\mu,$$
including the case $\int f=\infty$.

**Consequences.**
- **Series of nonnegative functions** can be integrated term by term: $\int\sum_kg_k=\sum_k\int g_k$ for $g_k\ge0$.
- **Improper integrals** are limits of truncations: $\int_0^1x^{-1/2}dx=\lim_n\int_0^1\min(n,x^{-1/2})\,dx=\lim(2-\frac1n)=2$.
- **Fatou’s lemma:** for $f_n\ge0$, $\int\liminf f_n\le\liminf\int f_n$. The inequality can be strict: $f_n=n\mathbf 1_{(0,1/n)}$ has $\int f_n=1$ but $f_n\to0$.

**A series identity.** Since $-\frac{\ln(1-x)}x=\sum_{k\ge1}\frac{x^{k-1}}k$ with nonnegative terms on $(0,1)$,
$$\int_0^1-\frac{\ln(1-x)}x\,dx=\sum_{k\ge1}\frac1k\int_0^1x^{k-1}dx=\sum_{k\ge1}\frac1{k^2}=\frac{\pi^2}6.$$`,
    terms: [
      ['Monotone convergence theorem', 'For increasing nonnegative functions, the integral of the limit is the limit of the integrals.'],
      ['Fatou’s lemma', '∫ liminf fₙ ≤ liminf ∫ fₙ for nonnegative fₙ.'],
      ['Truncation', 'Replacing f by min(n, f).'],
      ['Term-by-term integration', 'Swapping a sum of nonnegative functions with the integral.'],
    ],
    math: [
      [r`0\le f_n\uparrow f\ \Rightarrow\ \int f_n\to\int f`, 'Monotone convergence.'],
      [r`\int\liminf f_n\le\liminf\int f_n`, 'Fatou’s lemma.'],
    ],
    example: {
      title: 'Truncating a singularity',
      q: r`Compute $\int_0^1\min(4,x^{-1/2})\,dx$.`,
      a: r`$x^{-1/2}\ge4$ exactly when $x\le\frac1{16}$. So the integral is $4\cdot\frac1{16}+\int_{1/16}^1x^{-1/2}dx=0.25+2(1-\frac14)=1.75$. In general it is $2-\frac1n$, increasing to $2$.`,
    },
    pitfall: ['“If fₙ → f pointwise then ∫fₙ → ∫f.”', 'Not without monotonicity or domination: n·1_(0, 1/n) → 0 with integrals 1.'],
    extension: ['Waiting times', 'The expected number of tosses until the first head is Σₖ P(T > k) = Σₖ 2⁻ᵏ = 2 (sum over k ≥ 0). Swapping the sum with the expectation is monotone convergence.'],
    checks: [
      { p: r`What is $\int_0^1\min(4,x^{-1/2})\,dx$?`, hint: r`Split at $x=\frac1{16}$.`, num: 1.75, tol: 0, why: r`$0.25+1.5$.` },
      { p: r`What is $\int_0^1\min(2,x^{-1/2})\,dx$?`, hint: r`Use $2-\frac1n$.`, num: 1.5, tol: 0, why: r`$2-\frac12$.` },
    ],
    qs: [
      nq('application', r`What is $\int_0^1\min(10,x^{-1/2})\,dx$?`, 1.9, 1e-9, r`$2-\frac1{10}$.`, 'Truncation'),
      nq('application', r`What is $\int_0^1-\frac{\ln(1-x)}x\,dx$?`, Math.PI ** 2 / 6, 0.001, r`Term by term: $\sum\frac1{k^2}=\frac{\pi^2}6\approx1.6449$.`, 'Series'),
      nq('application', r`What is $\sum_{k\ge0}\int_0^1x^k(1-x)^2\,dx$?`, 0.5, 1e-9, r`By MCT it equals $\int_0^1\frac{(1-x)^2}{1-x}dx=\int_0^1(1-x)\,dx=\frac12$.`, 'Series'),
      mc('concept', 'Why does n·1_(0, 1/n) not contradict the monotone convergence theorem?', [
        ['The sequence is not increasing, so the theorem does not apply', 'Correct: it gives only Fatou’s inequality 0 ≤ 1.'],
        ['Its integrals tend to 0', 'They are all 1.'],
        ['It is not measurable', 'It is.'],
        ['It does contradict it', 'The hypotheses fail.'],
      ], 'Check the hypotheses.', 'Fatou'),
      mc('transfer', 'A fair coin is tossed until the first head, at toss T. Why is E[T] = Σ_{k≥0} P(T > k) = 2 justified?', [
        ['T = Σ_k 1_{T > k}, a sum of nonnegative terms, so monotone convergence lets expectation pass through the sum', 'Correct.'],
        ['Because T is bounded', 'T is unbounded.'],
        ['Because P(T > k) is decreasing', 'That alone does not justify the swap.'],
        ['By the dominated convergence theorem with a constant bound', 'No constant bounds T.'],
      ], 'Nonnegative series swap freely.', 'Term-by-term'),
      mc('interpretation', 'MCT applies even when ∫f = ∞. What does it say then?', [
        ['∫fₙ → ∞', 'Correct.'],
        ['The theorem fails', 'It allows the value ∞.'],
        ['∫fₙ stays bounded', 'Not necessarily.'],
        ['f must be finite almost everywhere', 'Not required.'],
      ], 'Nonnegative integrals live in [0, ∞].', 'MCT'),
    ],
  },
  {
    id: 'mt-u4-4-3',
    title: 'Dominated Convergence Theorem',
    core: r`**Dominated convergence theorem (DCT).** If $f_n\to f$ almost everywhere and there is an integrable $g$ with $|f_n|\le g$ for all $n$, then
$$\int|f_n-f|\,d\mu\to0,\qquad\text{so}\qquad\int f_n\,d\mu\to\int f\,d\mu.$$
On a finite measure space a constant bound is enough (**bounded convergence**).

**Examples.**
- $\int_0^1x^n\,dx\to0$: dominated by $1$.
- $\int_0^1(1-\frac xn)^n\,dx\to\int_0^1e^{-x}dx=1-\frac1e$: dominated by $1$.
- $\int_0^1n\sin\frac xn\,dx\to\int_0^1x\,dx=\frac12$: $|n\sin\frac xn|\le x$.

**When it fails.** $f_n(x)=n^2xe^{-nx}$ on $[0,1]$ tends to 0 at every point, but
$$\int_0^1n^2xe^{-nx}\,dx=1-(1+n)e^{-n}\to1.$$
No integrable $g$ dominates all the $f_n$: their supremum is of order $\frac1x$ near 0 (about $\frac4{e^2x}$). The mass piles up at 0 instead of disappearing.

**Differentiating under the integral.** If $\partial_tF(x,t)$ exists and is dominated by an integrable $g(x)$ for $t$ near $t_0$, then $\frac d{dt}\int F(x,t)\,dx=\int\partial_tF(x,t)\,dx$ there; the proof applies DCT to difference quotients.`,
    terms: [
      ['Dominated convergence theorem', 'A.e. convergence plus an integrable bound gives convergence of integrals.'],
      ['Dominating function', 'An integrable g with |fₙ| ≤ g for all n.'],
      ['Bounded convergence theorem', 'DCT with a constant bound on a finite measure space.'],
      ['Escape of mass', 'Integrals stay away from the integral of the limit because mass concentrates or runs away.'],
    ],
    math: [
      [r`f_n\to f\ \text{a.e.},\ |f_n|\le g\in L^1\ \Rightarrow\ \int f_n\to\int f`, 'Dominated convergence.'],
      [r`\int_0^1n^2xe^{-nx}dx=1-(1+n)e^{-n}`, 'A sequence with no dominating function.'],
    ],
    example: {
      title: 'A limit of integrals',
      q: r`Find $\lim_{n\to\infty}\int_0^1\big(1-\frac xn\big)^n\,dx$.`,
      a: r`For $x\in[0,1]$, $0\le(1-\frac xn)^n\le1$ and $(1-\frac xn)^n\to e^{-x}$. The constant 1 is integrable on $[0,1]$, so DCT gives $\int_0^1e^{-x}dx=1-\frac1e\approx0.632$.`,
    },
    pitfall: ['“Every sequence that tends to 0 pointwise has integrals tending to 0.”', 'n²xe^(−nx) tends to 0 pointwise with integrals tending to 1. The dominating function is the hypothesis that rules this out.'],
    extension: ['Derivatives of integrals', 'Differentiating ∫₀^∞ e^(−tx) dx = 1/t under the integral sign, justified by DCT, gives ∫₀^∞ x e^(−tx) dx = 1/t², a standard step in probability and physics.'],
    checks: [
      { p: r`What is $\int_0^1x^9\,dx$?`, hint: r`$\frac1{n+1}$.`, num: 0.1, tol: 1e-9, why: r`$\frac1{10}$; these tend to 0 as DCT predicts.` },
      { p: r`What is $\int_0^\infty(1+\frac x5)^{-5}\,dx$?`, hint: r`$\int_0^\infty(1+\frac xn)^{-n}dx=\frac n{n-1}$.`, num: 1.25, tol: 1e-9, why: r`$\frac54$; as $n\to\infty$ this tends to $\int_0^\infty e^{-x}dx=1$.` },
    ],
    qs: [
      nq('application', r`What is $\lim_{n\to\infty}\int_0^1n\sin\frac xn\,dx$?`, 0.5, 1e-9, r`$n\sin\frac xn\to x$, dominated by $x$; $\int_0^1x\,dx=\frac12$.`, 'DCT'),
      nq('application', r`What is $\int_0^1n^2xe^{-nx}\,dx$ for $n=4$?`, 1 - 5 * Math.exp(-4), 0.001, r`$1-5e^{-4}\approx0.9084$.`, 'Failure of DCT'),
      nq('application', r`What is $\lim_{n\to\infty}\int_0^1(1-\frac xn)^n\,dx$?`, 1 - Math.exp(-1), 0.001, r`$1-\frac1e\approx0.6321$.`, 'DCT'),
      mc('concept', 'What does the dominating function prevent?', [
        ['Mass escaping, either by concentrating at a point or by running off to infinity', 'Correct.'],
        ['Discontinuities of the fₙ', 'They may be discontinuous.'],
        ['Negative values of fₙ', 'The fₙ may be negative.'],
        ['Slow convergence', 'DCT says nothing about rates.'],
      ], 'Domination stops escape of mass.', 'DCT'),
      mc('transfer', 'Why may you differentiate F(t) = ∫₀^∞ e^(−tx) dx under the integral for t near 1?', [
        ['|∂ₜe^(−tx)| = x e^(−tx) ≤ x e^(−x/2) for t ≥ 1/2, which is integrable, so DCT applies to the difference quotients', 'Correct.'],
        ['Because e^(−tx) is continuous', 'Continuity alone is not enough on an infinite interval.'],
        ['Because the integral is finite', 'Finiteness of F alone is not enough.'],
        ['Differentiation under the integral is always allowed', 'It can fail without domination.'],
      ], 'Domination of the derivative.', 'Differentiating integrals'),
      mc('interpretation', 'For fₙ = n²xe^(−nx) on [0, 1], why is there no dominating function?', [
        ['Any g ≥ every fₙ is of order 1/x near 0 (about 4/(e²x)), which is not integrable', 'Correct.'],
        ['Because the fₙ are unbounded on [0, 1]', 'Each fₙ is bounded (by n/e).'],
        ['Because fₙ does not tend to 0', 'It does, pointwise.'],
        ['There is one: g = 1', 'fₙ(1/n) = n/e exceeds 1.'],
      ], 'The supremum is not integrable.', 'Failure of DCT'),
    ],
  },
];

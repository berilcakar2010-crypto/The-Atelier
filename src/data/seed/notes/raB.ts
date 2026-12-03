import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Real Analysis Unit 2: sequences. */
export const raB: NoteSpec[] = [
  {
    id: 'ra-u2-2-1',
    title: 'Convergence',
    core: r`A sequence $(a_n)$ **converges** to $L$ if for every $\varepsilon>0$ there is an $N$ such that
$$|a_n-L|<\varepsilon\quad\text{for all }n\ge N.$$
The limit is unique, and a convergent sequence is bounded.

To prove convergence, work backwards from the inequality. For $a_n=\frac{3n+1}{n+2}$:
$$\Big|a_n-3\Big|=\frac{5}{n+2},$$
which is below $\varepsilon$ once $n+2>5/\varepsilon$. For $\varepsilon=0.01$ that means $n\ge499$.

**Limit laws.** If $a_n\to a$ and $b_n\to b$ then $a_n\pm b_n\to a\pm b$, $a_nb_n\to ab$, and $a_n/b_n\to a/b$ when $b\ne0$. The **squeeze theorem**: if $a_n\le c_n\le b_n$ and $a_n,b_n\to L$, then $c_n\to L$.

Standard limits:
- $\frac1n\to0$ (the Archimedean property);
- $r^n\to0$ for $|r|<1$;
- $n^{1/n}\to1$;
- $\left(1+\frac1n\right)^n\to e\approx2.718$.

A sequence that does not converge **diverges**: $(-1)^n$ oscillates, $n$ grows without bound.`,
    terms: [
      ['Convergent sequence', r`One with $|a_n-L|<\varepsilon$ for all large $n$, for every $\varepsilon>0$.`],
      ['Limit', 'The number L a convergent sequence approaches.'],
      ['Squeeze theorem', 'A sequence trapped between two sequences with the same limit has that limit.'],
      ['Divergent sequence', 'A sequence that does not converge.'],
    ],
    math: [
      [r`\forall\varepsilon>0\ \exists N\ \forall n\ge N:\ |a_n-L|<\varepsilon`, 'The definition of convergence.'],
      [r`\lim_{n\to\infty}\Big(1+\frac1n\Big)^n=e`, 'The limit defining e.'],
    ],
    example: {
      title: 'An ε–N proof',
      q: r`Prove that $\frac{3n+1}{n+2}\to3$.`,
      a: r`$\left|\frac{3n+1}{n+2}-3\right|=\frac5{n+2}<\frac5n$. Given $\varepsilon>0$, pick $N>5/\varepsilon$ (Archimedes); then $n\ge N$ gives $|a_n-3|<\varepsilon$.`,
    },
    pitfall: [r`“If the terms get closer and closer together, the sequence converges.”`, r`Not in general: $\sqrt n$ has $\sqrt{n+1}-\sqrt n\to0$, yet it diverges to $\infty$. The right condition is the Cauchy criterion (topic 2.4).`],
    extension: ['Rates of convergence', r`Analysts care how fast a sequence converges: $\frac1n$ is slow, $2^{-n}$ is fast, and Newton’s method for $\sqrt2$ roughly doubles the correct digits each step.`],
    checks: [
      { p: r`What is the smallest $n$ with $\frac1n<0.01$?`, hint: 'Archimedes.', num: 101, tol: 0, why: r`$\frac1{100}=0.01$ is not smaller.` },
      { p: r`What is $\lim\frac{3n+1}{n+2}$?`, hint: 'Divide top and bottom by n.', num: 3, tol: 0, why: r`$\frac{3+1/n}{1+2/n}\to3$.` },
    ],
    qs: [
      nq('application', r`What is the smallest $n$ with $\left|\frac{3n+1}{n+2}-3\right|<0.01$?`, 499, 0, r`$\frac5{n+2}<0.01\iff n>498$.`, 'ε–N'),
      nq('application', r`What is $\lim\left(1+\frac1n\right)^n$? (three decimals)`, 2.718, 0.001, 'It is e.', 'Standard limits'),
      nq('application', r`What is $\lim n^{1/n}$?`, 1, 0, r`$n^{1/n}=e^{\ln n/n}$ and $\ln n/n\to0$.`, 'Standard limits'),
      mc('concept', 'In the definition of convergence, what may N depend on?', [
        ['On ε (and the sequence), but not on n', 'Correct: N is chosen after ε is given.'],
        ['On n', 'N must work for all n ≥ N.'],
        ['On nothing: one N works for every ε', 'Smaller ε usually needs larger N.'],
        ['On the limit only', 'It depends on ε.'],
      ], 'The order of quantifiers matters.', 'Definition of convergence'),
      mc('transfer', 'An iterative algorithm stops when two successive estimates differ by less than 10⁻⁶. Why can this stop too early, far from the true answer?', [
        ['Small steps do not imply closeness to the limit; the sequence may still drift a long way', 'Correct: like √n, whose steps shrink while it diverges.'],
        ['Because 10⁻⁶ is too small', 'The size is not the issue.'],
        ['Because computers cannot compute limits', 'They can estimate them, with care.'],
        ['It cannot stop early', 'It can, as √n shows.'],
      ], 'Small steps are not convergence.', 'Stopping criteria'),
      mc('interpretation', r`For every $\varepsilon>0$ only finitely many terms satisfy $|a_n-L|\ge\varepsilon$. What does that say?`, [
        ['The sequence converges to L', 'Correct: this is a rephrasing of the definition.'],
        ['The sequence is eventually constant', 'It need not be.'],
        ['L is the supremum of the sequence', 'Not necessarily.'],
        ['The sequence diverges', 'It converges.'],
      ], 'Only finitely many terms stay away.', 'Rephrasing convergence'),
    ],
  },
  {
    id: 'ra-u2-2-2',
    title: 'The Monotone Convergence Theorem',
    core: r`A sequence is **increasing** if $a_{n+1}\ge a_n$ for all $n$ and **decreasing** if $a_{n+1}\le a_n$; **monotone** if either.

**Monotone convergence theorem.** A bounded monotone sequence converges. An increasing bounded sequence converges to $\sup\{a_n\}$.

*Proof.* Let $s=\sup a_n$. Given $\varepsilon$, some $a_N>s-\varepsilon$; since the sequence increases, $s-\varepsilon<a_n\le s$ for all $n\ge N$.

The theorem is how recursive sequences are handled:
1. show the sequence is bounded;
2. show it is monotone (often by induction);
3. conclude it has a limit $L$;
4. pass to the limit in the recursion to find $L$.

Examples:
- $a_1=1$, $a_{n+1}=\sqrt{2+a_n}$ increases and stays below 2, and $L=\sqrt{2+L}$ gives $L=2$;
- $a_{n+1}=\frac12\big(a_n+\frac c{a_n}\big)$ with $a_1>0$ decreases from the second term and converges to $\sqrt c$ (Newton’s method; Babylonian square roots);
- $a_{n+1}=\frac12a_n+3$ converges to the fixed point $L=6$;
- partial sums of a series of positive terms increase, so they converge exactly when they are bounded: $\sum\frac1{2^n}=1$.`,
    terms: [
      ['Monotone sequence', 'A sequence that is increasing or decreasing.'],
      ['Monotone convergence theorem', 'Bounded monotone sequences converge.'],
      ['Recursive sequence', r`A sequence defined by $a_{n+1}=f(a_n)$.`],
      ['Fixed point', r`A value $L$ with $f(L)=L$; limits of recursions are fixed points when $f$ is continuous.`],
    ],
    math: [
      [r`a_n\uparrow,\ a_n\le M\ \Rightarrow\ a_n\to\sup_na_n`, 'Monotone convergence.'],
      [r`a_{n+1}=\tfrac12\Big(a_n+\frac c{a_n}\Big)\to\sqrt c`, 'The Babylonian square-root iteration.'],
    ],
    example: {
      title: 'Nested square roots',
      q: r`Find the limit of $a_1=1$, $a_{n+1}=\sqrt{2+a_n}$.`,
      a: r`By induction $a_n<2$ and $a_{n+1}>a_n$, so the limit $L$ exists; then $L=\sqrt{2+L}$, so $L^2-L-2=0$ and $L=2$ (the root $-1$ is impossible).`,
    },
    pitfall: [r`“Solve $L=f(L)$ first; that is the limit.”`, r`Only if the limit exists. For $a_{n+1}=2a_n$ with $a_1=1$, $L=2L$ gives $L=0$, but $a_n=2^{n-1}\to\infty$.`],
    extension: ['Fixed-point iteration', 'Many numerical methods are recursions a_{n+1} = f(a_n). Monotonicity, or the contraction mapping theorem from Topology, guarantees they converge.'],
    checks: [
      { p: r`What is the limit of $a_1=1$, $a_{n+1}=\sqrt{2+a_n}$?`, hint: r`Solve $L=\sqrt{2+L}$.`, num: 2, tol: 0, why: r`$L=2$.` },
      { p: r`What is the limit of $a_1=1$, $a_{n+1}=\frac12(a_n+2/a_n)$? (three decimals)`, hint: 'Babylonian method.', num: 1.414, tol: 0.001, why: r`$\sqrt2$.` },
    ],
    qs: [
      nq('application', r`What is the limit of $a_1=0$, $a_{n+1}=\frac12a_n+3$?`, 6, 0, r`$L=\frac L2+3$.`, 'Fixed points'),
      nq('application', r`For $a_1=1$, $a_{n+1}=\frac12(a_n+2/a_n)$, what is $a_3$? (three decimals)`, 1.417, 0.001, r`$a_2=1.5$, $a_3=\frac12(1.5+1.3333)=1.41667$.`, 'Babylonian method'),
      nq('application', r`What is $\sum_{n=1}^\infty\frac1{2^n}$?`, 1, 0, r`The partial sums $1-2^{-n}$ increase to 1.`, 'Series with positive terms'),
      mc('concept', 'Which sequence is guaranteed to converge by the monotone convergence theorem?', [
        ['An increasing sequence bounded above', 'Correct.'],
        ['A bounded sequence', 'It may oscillate, like (−1)ⁿ.'],
        ['An increasing sequence', 'It may grow without bound.'],
        ['A sequence whose terms get closer together', 'Not enough.'],
      ], 'Monotone and bounded together.', 'Monotone convergence theorem'),
      mc('transfer', 'A savings account adds 3 per year and keeps half of the previous balance (b_{n+1} = b_n/2 + 3). In the long run, what happens?', [
        ['The balance approaches 6 whatever it starts at', 'Correct: the fixed point of the recursion.'],
        ['It grows without bound', 'Halving keeps it bounded.'],
        ['It falls to 0', 'The +3 prevents that.'],
        ['It oscillates forever', 'It is monotone towards 6.'],
      ], 'The fixed point attracts.', 'Recursive sequences'),
      mc('interpretation', r`A recursion has fixed point $L=0$, but the sequence diverges. What went wrong in concluding the limit is 0?`, [
        ['The limit was assumed to exist; one must first show boundedness and monotonicity', 'Correct.'],
        ['Fixed points are never limits', 'They are, when a limit exists and f is continuous.'],
        ['The algebra was wrong', 'The fixed point is correct.'],
        ['Nothing: the limit is 0', 'The sequence diverges.'],
      ], 'Existence comes first.', 'Using fixed points correctly'),
    ],
  },
  {
    id: 'ra-u2-2-3',
    title: 'Subsequences and Bolzano–Weierstrass',
    core: r`A **subsequence** of $(a_n)$ is $(a_{n_k})$ with $n_1<n_2<\dots$. If $a_n\to L$, every subsequence tends to $L$; so two subsequences with different limits prove divergence. $(-1)^n$ has subsequences tending to $1$ and $-1$.

**Bolzano–Weierstrass theorem.** Every bounded sequence of reals has a convergent subsequence.

*Proof by bisection.* Split the bounding interval in half; one half contains infinitely many terms. Repeat, and pick one term from each nested interval; completeness supplies the limit.

A limit of a subsequence is a **subsequential limit**. For a bounded sequence:
- $\limsup a_n$ is the largest subsequential limit, $\lim_{n\to\infty}\sup_{k\ge n}a_k$;
- $\liminf a_n$ is the smallest;
- $a_n$ converges if and only if $\limsup a_n=\liminf a_n$.

Examples:
- $(-1)^n(1+\frac1n)$: $\limsup=1$, $\liminf=-1$;
- $\sin(n\pi/3)$ takes the values $\frac{\sqrt3}2,\frac{\sqrt3}2,0,-\frac{\sqrt3}2,-\frac{\sqrt3}2,0,\dots$, with three subsequential limits;
- $n\bmod3$ has $\limsup=2$.`,
    terms: [
      ['Subsequence', r`$(a_{n_k})$ with strictly increasing indices.`],
      ['Bolzano–Weierstrass theorem', 'Every bounded real sequence has a convergent subsequence.'],
      ['Subsequential limit', 'A limit of some subsequence.'],
      ['Limit superior', r`$\limsup a_n=\lim_n\sup_{k\ge n}a_k$, the largest subsequential limit.`],
    ],
    math: [
      [r`\limsup_{n\to\infty}a_n=\lim_{n\to\infty}\sup_{k\ge n}a_k`, 'Limit superior.'],
      [r`a_n\to L\iff\limsup a_n=\liminf a_n=L`, 'Convergence through lim sup and lim inf.'],
    ],
    example: {
      title: 'An oscillating sequence',
      q: r`Find $\limsup$ and $\liminf$ of $a_n=(-1)^n\left(1+\frac1n\right)$.`,
      a: r`Even terms $1+\frac1n\to1$; odd terms $-1-\frac1n\to-1$. So $\limsup=1$, $\liminf=-1$, and the sequence diverges.`,
    },
    pitfall: [r`“$\limsup a_n$ is the largest term.”`, r`For $(-1)^n(1+\frac1n)$ the largest term is $a_2=1.5$, but $\limsup=1$: lim sup ignores any finite number of terms.`],
    extension: ['Compactness', 'Bolzano–Weierstrass says closed bounded intervals are sequentially compact. In Topology this becomes the Heine–Borel theorem, and it is the reason continuous functions on [a, b] attain their maximum.'],
    checks: [
      { p: r`How many subsequential limits does $(-1)^n$ have?`, hint: 'Even and odd terms.', num: 2, tol: 0, why: r`$1$ and $-1$.` },
      { p: r`What is $\limsup(-1)^n(1+\frac1n)$?`, hint: 'The even terms.', num: 1, tol: 0, why: r`$1+\frac1n\to1$.` },
    ],
    qs: [
      nq('application', r`What is $\liminf(-1)^n(1+\frac1n)$?`, -1, 0, 'The odd terms.', 'Limit inferior'),
      nq('application', r`How many subsequential limits does $\sin(n\pi/3)$ have?`, 3, 0, r`$\frac{\sqrt3}2$, $0$ and $-\frac{\sqrt3}2$.`, 'Subsequential limits'),
      nq('application', r`What is $\limsup(n\bmod3)$?`, 2, 0, 'The values cycle 1, 2, 0.', 'Limit superior'),
      mc('concept', 'What does the Bolzano–Weierstrass theorem guarantee?', [
        ['Every bounded sequence has a convergent subsequence', 'Correct.'],
        ['Every bounded sequence converges', '(−1)ⁿ does not.'],
        ['Every sequence has a convergent subsequence', 'n does not.'],
        ['Every convergent sequence is bounded', 'True, but a different fact.'],
      ], 'Bounded implies a convergent subsequence.', 'Bolzano–Weierstrass'),
      mc('transfer', 'A sensor reading wanders forever inside [0, 10] without settling. What can still be said?', [
        ['Some subsequence of the readings converges to a value in [0, 10]', 'Correct: Bolzano–Weierstrass.'],
        ['The readings converge', 'They need not.'],
        ['The readings have no pattern at all', 'A convergent subsequence always exists.'],
        ['The readings must hit 5', 'Not guaranteed.'],
      ], 'Boundedness gives accumulation points.', 'Applications'),
      mc('interpretation', r`A sequence has $\limsup=\liminf=4$. What does this tell you?`, [
        ['It converges to 4', 'Correct.'],
        ['It is constant', 'It need not be.'],
        ['It is unbounded', 'Equal finite lim sup and lim inf force boundedness of the tail.'],
        ['Nothing', 'It forces convergence.'],
      ], 'Equal lim sup and lim inf means convergence.', 'lim sup and lim inf'),
    ],
  },
  {
    id: 'ra-u2-2-4',
    title: 'Cauchy Sequences',
    core: r`A sequence is **Cauchy** if its terms eventually stay close to each other:
$$\forall\varepsilon>0\ \exists N\ \forall m,n\ge N:\ |a_m-a_n|<\varepsilon.$$

**Cauchy criterion.** In $\mathbb R$, a sequence converges if and only if it is Cauchy. (Convergent implies Cauchy by the triangle inequality; Cauchy implies bounded, then Bolzano–Weierstrass gives a convergent subsequence, and the whole sequence follows it.) The criterion lets us prove convergence without knowing the limit. In $\mathbb Q$ it fails: decimal truncations of $\sqrt2$ are Cauchy but have no rational limit.

**Series.** $\sum a_n$ converges when its partial sums $s_N=\sum_{n\le N}a_n$ do. The Cauchy criterion for series reads: $|a_{m+1}+\dots+a_n|<\varepsilon$ for $n>m\ge N$.
- The **harmonic series** $\sum\frac1n$ diverges: $s_{2n}-s_n\ge\frac12$ for every $n$, so its partial sums are not Cauchy (the difference actually tends to $\ln2$).
- $\sum\frac1{n^2}=\frac{\pi^2}6$ converges.
- **Alternating series test**: if $b_n\downarrow0$ then $\sum(-1)^{n+1}b_n$ converges, with error at most the first omitted term. So $1-\frac12+\frac13-\dots=\ln2$ and $1-\frac13+\frac15-\dots=\frac\pi4$, both slowly.
- **Absolute convergence** ($\sum|a_n|<\infty$) implies convergence.`,
    terms: [
      ['Cauchy sequence', 'A sequence whose terms eventually stay within any ε of each other.'],
      ['Cauchy criterion', 'In ℝ, Cauchy sequences are exactly the convergent ones.'],
      ['Partial sum', r`$s_N=\sum_{n=1}^Na_n$.`],
      ['Alternating series test', r`$\sum(-1)^{n+1}b_n$ converges if $b_n$ decreases to 0.`],
    ],
    math: [
      [r`\forall\varepsilon\ \exists N\ \forall m,n\ge N:\ |a_m-a_n|<\varepsilon`, 'The Cauchy condition.'],
      [r`s_{2n}-s_n=\sum_{k=n+1}^{2n}\frac1k\ge\frac12`, 'Why the harmonic series diverges.'],
    ],
    example: {
      title: 'The harmonic series is not Cauchy',
      q: r`Compute $s_{20}-s_{10}$ for $\sum\frac1n$.`,
      a: r`$\frac1{11}+\dots+\frac1{20}\approx0.669$, at least $\frac12$, however far out you go.`,
    },
    pitfall: [r`“If $a_n\to0$ then $\sum a_n$ converges.”`, r`$\frac1n\to0$, yet $\sum\frac1n$ diverges. $a_n\to0$ is necessary, not sufficient.`],
    extension: ['Rearrangements', 'Riemann showed that the terms of a conditionally convergent series such as 1 − 1/2 + 1/3 − … can be rearranged to add up to any number you like. Absolutely convergent series are immune.'],
    checks: [
      { p: r`For $a_n=\frac1n$, what is the smallest $N$ such that $|a_m-a_n|<0.1$ is guaranteed by $|a_m-a_n|<\frac1N$ for $m,n\ge N$?`, hint: r`Need $\frac1N\le0.1$.`, num: 10, tol: 0, why: r`$|\frac1m-\frac1n|<\frac1N$ for $m,n\ge N$, and $\frac1{10}=0.1$.` },
      { p: r`Compute $s_{20}-s_{10}$ for the harmonic series. (three decimals)`, hint: r`Add $\frac1{11}$ to $\frac1{20}$.`, num: 0.669, tol: 0.001, why: 'About 0.6688.' },
    ],
    qs: [
      nq('application', r`What is $\sum_{n=1}^\infty\frac1{n^2}$? (three decimals)`, 1.645, 0.001, r`$\pi^2/6\approx1.645$.`, 'Basel problem'),
      nq('application', r`What is $1-\frac13+\frac15-\frac17+\cdots$? (three decimals)`, 0.785, 0.001, r`$\pi/4$ (Leibniz).`, 'Alternating series'),
      nq('application', r`What is $1-\frac12+\frac13-\frac14+\cdots$? (three decimals)`, 0.693, 0.001, r`$\ln2$.`, 'Alternating harmonic series'),
      mc('concept', 'Why is the Cauchy criterion useful?', [
        ['It proves convergence without knowing the limit', 'Correct.'],
        ['It finds the limit', 'It only shows one exists.'],
        ['It works in ℚ', 'It fails in ℚ.'],
        ['It shows every sequence converges', 'Only Cauchy ones do.'],
      ], 'Terms close to each other, not to a known L.', 'Cauchy criterion'),
      mc('transfer', 'A program sums 1/n until the terms fall below 10⁻⁸ and reports a finite total. What is wrong?', [
        ['The harmonic series diverges; small terms do not mean convergence', 'Correct.'],
        ['10⁻⁸ is too large', 'The series diverges whatever the cut-off.'],
        ['Nothing: the series converges', 'It diverges.'],
        ['Floating point cannot add 1/n', 'It can; the mathematics is the problem.'],
      ], 'Terms tending to 0 is not enough.', 'Divergent series'),
      mc('interpretation', r`For the harmonic series, $s_{2n}-s_n$ approaches $\ln2\approx0.693$ instead of 0. What does that show?`, [
        ['The partial sums are not Cauchy, so the series diverges', 'Correct.'],
        ['The series converges to ln 2', 'Only these blocks approach ln 2.'],
        ['The series converges slowly', 'It diverges.'],
        ['Nothing', 'It proves divergence.'],
      ], 'Blocks that do not shrink mean divergence.', 'Cauchy and series'),
    ],
  },
];

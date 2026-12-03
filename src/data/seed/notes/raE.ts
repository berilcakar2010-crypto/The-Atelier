import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Real Analysis Unit 6: sequences and series of functions. */
export const raE: NoteSpec[] = [
  {
    id: 'ra-u6-6-1',
    title: 'Pointwise Convergence',
    core: r`A sequence of functions $f_n$ on a set $S$ **converges pointwise** to $f$ if $f_n(x)\to f(x)$ for each $x\in S$ separately: for each $x$ and each $\varepsilon$ there is an $N$, which may depend on $x$.

Pointwise limits can lose good properties:
- **continuity**: $f_n(x)=x^n$ on $[0,1]$ converges to $0$ for $x<1$ and to $1$ at $x=1$, a discontinuous limit of continuous functions;
- **integrals**: $f_n(x)=nx(1-x^2)^n$ tends to $0$ at every point of $[0,1]$, yet $\int_0^1f_n=\frac{n}{2(n+1)}\to\frac12\ne0$;
- **derivatives**: $\frac{\sin(nx)}{\sqrt n}\to0$ but the derivatives $\sqrt n\cos(nx)$ do not converge.

The reason is that $N$ depends on $x$: for $x^n<\frac12$ at $x=0.9$ one needs $n\ge7$, at $x=0.99$ one needs $n\ge69$, and no single $N$ serves all $x<1$.

Pointwise limits of continuous functions can still be wild: they are the **Baire class 1** functions, and the limit is continuous at most points in the sense of Baire category.`,
    terms: [
      ['Pointwise convergence', 'fₙ(x) → f(x) for each x, with N allowed to depend on x.'],
      ['Pointwise limit', 'The function x ↦ lim fₙ(x).'],
      ['Moving bump', 'A sequence whose mass moves or concentrates while each value tends to 0.'],
      ['Baire class 1', 'Pointwise limits of continuous functions.'],
    ],
    math: [
      [r`\forall x\ \forall\varepsilon\ \exists N(x,\varepsilon):\ n\ge N\Rightarrow|f_n(x)-f(x)|<\varepsilon`, 'Pointwise convergence.'],
      [r`\int_0^1nx(1-x^2)^n\,dx=\frac{n}{2(n+1)}`, 'Integrals need not follow pointwise limits.'],
    ],
    example: {
      title: 'Powers of x',
      q: r`Find the pointwise limit of $x^n$ on $[0,1]$.`,
      a: r`$0$ for $0\le x<1$ and $1$ at $x=1$. Each $x^n$ is continuous; the limit is not.`,
    },
    pitfall: [r`“The limit of continuous functions is continuous.”`, r`Only for uniform convergence; $x^n$ is the counterexample.`],
    extension: ['Image processing', 'Repeatedly sharpening an image can converge pixel by pixel to a limit with hard edges, an image-processing version of x^n converging to a step.'],
    checks: [
      { p: r`What is $\lim_{n\to\infty}x^n$ at $x=1$?`, hint: r`$1^n$.`, num: 1, tol: 0, why: 'Constant sequence.' },
      { p: r`What is $0.9^{10}$? (three decimals)`, hint: 'Compute.', num: 0.349, tol: 0.001, why: r`$0.9^{10}\approx0.3487$.` },
    ],
    qs: [
      nq('application', r`What is the pointwise limit of $nx(1-x^2)^n$ at $x=0.5$?`, 0, 0, r`$0.75^n$ decays faster than $n$ grows.`, 'Pointwise limits'),
      nq('application', r`What is $\lim_{n\to\infty}\int_0^1nx(1-x^2)^n\,dx$?`, 0.5, 0, r`$\frac{n}{2(n+1)}\to\frac12$.`, 'Limits and integrals'),
      nq('application', r`What is $\sup_{0\le x<1}|x^n-0|$ for every $n$?`, 1, 0, r`$x^n\to1$ as $x\to1^-$.`, 'Failure of uniformity'),
      mc('concept', 'In pointwise convergence, what may N depend on?', [
        ['Both ε and the point x', 'Correct.'],
        ['Only ε', 'That is uniform convergence.'],
        ['Nothing', 'N depends on ε at least.'],
        ['Only x', 'It also depends on ε.'],
      ], 'Pointwise means one x at a time.', 'Pointwise convergence'),
      mc('transfer', 'A cooling model gives temperatures that tend to room temperature at every point of a rod, but points near one end take far longer. Which statement is safe?', [
        ['The convergence is pointwise; no single time guarantees every point is within 1 degree', 'Correct.'],
        ['After a fixed time every point is within 1 degree', 'That would be uniform convergence.'],
        ['The limit must be discontinuous', 'Not necessarily.'],
        ['The rod never cools', 'Each point does.'],
      ], 'Point-dependent rates are pointwise.', 'Pointwise convergence'),
      mc('interpretation', 'Continuous functions fₙ converge pointwise to a discontinuous f. What follows?', [
        ['The convergence is not uniform', 'Correct: uniform limits of continuous functions are continuous.'],
        ['The functions fₙ were discontinuous', 'They are continuous by assumption.'],
        ['The limit does not exist', 'It exists pointwise.'],
        ['The integrals converge', 'Not guaranteed.'],
      ], 'A discontinuous limit rules out uniformity.', 'Uniform limits'),
    ],
  },
  {
    id: 'ra-u6-6-2',
    title: 'Uniform Convergence',
    core: r`$f_n\to f$ **uniformly** on $S$ if
$$\|f_n-f\|_\infty=\sup_{x\in S}|f_n(x)-f(x)|\to0,$$
that is, one $N$ works for every $x$ at once.

**What uniform convergence preserves:**
- **continuity**: by an $\varepsilon/3$ argument, a uniform limit of continuous functions is continuous;
- **integrals**: $|\int_a^bf_n-\int_a^bf|\le(b-a)\|f_n-f\|_\infty\to0$;
- **derivatives**, under the stronger hypothesis that $f_n'$ converge uniformly and $f_n(x_0)$ converges at one point.

**Tests:**
- compute the supremum: $x^n$ on $[0,\frac12]$ has $\|x^n\|_\infty=2^{-n}\to0$, uniform; $nxe^{-nx}$ on $[0,\infty)$ has supremum $1/e$ at $x=1/n$, not uniform;
- **Cauchy criterion**: uniformly Cauchy implies uniformly convergent;
- **Weierstrass M-test**: if $|g_k(x)|\le M_k$ and $\sum M_k<\infty$, then $\sum g_k$ converges uniformly; so $\sum\frac{\sin(kx)}{k^2}$ converges uniformly on $\mathbb R$;
- **Dini’s theorem**: a monotone sequence of continuous functions on a compact set converging to a continuous limit converges uniformly.`,
    terms: [
      ['Uniform convergence', 'sup |fₙ − f| → 0.'],
      ['Sup norm', r`$\|g\|_\infty=\sup|g|$.`],
      ['Weierstrass M-test', 'A summable bound gives uniform convergence of a series.'],
      ['Dini’s theorem', 'Monotone convergence to a continuous limit on a compact set is uniform.'],
    ],
    math: [
      [r`\|f_n-f\|_\infty=\sup_S|f_n-f|\to0`, 'Uniform convergence.'],
      [r`\Big|\int_a^bf_n-\int_a^bf\Big|\le(b-a)\|f_n-f\|_\infty`, 'Uniform convergence passes through integrals.'],
    ],
    example: {
      title: 'Uniform on a smaller interval',
      q: r`Does $x^n$ converge uniformly on $[0,0.9]$?`,
      a: r`$\sup_{[0,0.9]}x^n=0.9^n\to0$, so yes. On $[0,1)$ the supremum is $1$ for every $n$, so no.`,
    },
    pitfall: [r`“Each $f_n(x)\to0$, so $\sup|f_n|\to0$.”`, r`For $nxe^{-nx}$ every value tends to $0$, but the peak stays at $1/e$.`],
    extension: ['Guarantees for approximations', 'A numerical method that converges uniformly gives one error bound valid everywhere on the domain, which is what an engineer needs to certify a whole design rather than one point.'],
    checks: [
      { p: r`What is $\sup_{[0,0.5]}x^{10}$? (six decimals)`, hint: r`$0.5^{10}$.`, num: 0.000977, tol: 0.000001, why: r`$1/1024\approx0.000977$.` },
      { p: r`What is $\sup_{x\in\mathbb R}\big|\frac{\sin(50x)}{50}\big|$?`, hint: r`$|\sin|\le1$.`, num: 0.02, tol: 0, why: r`$1/50$.` },
    ],
    qs: [
      nq('application', r`What is $\sup_{x\ge0}nxe^{-nx}$? (three decimals)`, 0.368, 0.001, r`Maximum at $x=1/n$, value $1/e$.`, 'Computing the sup norm'),
      nq('application', r`What is $\sup_{x\ge0}\frac{x}{x+n}$ for each $n$?`, 1, 0, r`It tends to 1 as $x\to\infty$ and never reaches it.`, 'Failure of uniformity'),
      nq('application', r`What is the smallest $n$ with $\sup_{[0,0.9]}x^n<0.01$?`, 44, 0, r`$0.9^{43}\approx0.0108$, $0.9^{44}\approx0.0097$.`, 'Uniform convergence'),
      mc('concept', 'Which property does uniform convergence of continuous functions guarantee?', [
        ['The limit is continuous and integrals converge to the integral of the limit', 'Correct.'],
        ['Derivatives converge automatically', 'Needs uniform convergence of derivatives.'],
        ['The functions are monotone', 'Unrelated.'],
        ['Nothing beyond pointwise convergence', 'It guarantees more.'],
      ], 'Continuity and integrals pass to uniform limits.', 'Consequences of uniform convergence'),
      mc('transfer', r`An audio engineer sums $\sum\frac{\sin(kx)}{k^2}$ harmonics. How can they be sure the sum is a continuous waveform?`, [
        [r`M-test with $M_k=1/k^2$: uniform convergence of continuous terms`, 'Correct.'],
        ['Each term is continuous, so any infinite sum is', 'False in general.'],
        ['The terms decrease', 'Not sufficient.'],
        ['It cannot be guaranteed', 'The M-test guarantees it.'],
      ], 'Summable bounds give uniform convergence.', 'Weierstrass M-test'),
      mc('interpretation', 'A sequence of continuous functions on [0, 1] decreases at every point to a continuous limit. What does Dini’s theorem say?', [
        ['The convergence is uniform', 'Correct.'],
        ['The convergence is only pointwise', 'Dini upgrades it.'],
        ['The limit is zero', 'Not necessarily.'],
        ['The functions are constant', 'No.'],
      ], 'Monotone plus compact plus continuous limit.', 'Dini’s theorem'),
    ],
  },
  {
    id: 'ra-u6-6-3',
    title: 'Power Series',
    core: r`A **power series** $\sum a_n(x-x_0)^n$ has a **radius of convergence** $R\in[0,\infty]$, given by the Cauchy–Hadamard formula
$$\frac1R=\limsup_{n\to\infty}|a_n|^{1/n},$$
or by the ratio $R=\lim|a_n/a_{n+1}|$ when it exists. The series converges absolutely for $|x-x_0|<R$ and diverges for $|x-x_0|>R$; at $|x-x_0|=R$ anything can happen:
- $\sum x^n$ ($R=1$) diverges at both endpoints;
- $\sum\frac{x^n}n$ ($R=1$) converges at $-1$ and diverges at $1$;
- $\sum\frac{x^n}{n^2}$ ($R=1$) converges at both.

On every closed interval $[x_0-r,x_0+r]$ with $r<R$ the M-test gives **uniform** convergence, so the sum is continuous, and it may be differentiated and integrated term by term, with the same radius:
$$\frac{d}{dx}\sum x^n=\sum nx^{n-1}=\frac1{(1-x)^2},\qquad\text{so}\quad\sum nx^n=\frac{x}{(1-x)^2}.$$
Thus power series are infinitely differentiable inside their interval and equal their own Taylor series. Examples: $R=\infty$ for $\sum\frac{x^n}{n!}=e^x$; $R=0$ for $\sum n!x^n$.`,
    terms: [
      ['Power series', r`$\sum a_n(x-x_0)^n$.`],
      ['Radius of convergence', 'R with convergence inside and divergence outside.'],
      ['Cauchy–Hadamard formula', r`$1/R=\limsup|a_n|^{1/n}$.`],
      ['Term-by-term differentiation', 'Valid inside the radius.'],
    ],
    math: [
      [r`\frac1R=\limsup|a_n|^{1/n}`, 'Cauchy–Hadamard.'],
      [r`\sum_{n\ge1}nx^n=\frac{x}{(1-x)^2},\ |x|<1`, 'Differentiating the geometric series.'],
    ],
    example: {
      title: 'A ratio test',
      q: r`Find the radius of $\sum\frac{x^n}{2^n}$.`,
      a: r`$|a_n|^{1/n}=\frac12$, so $R=2$. It is a geometric series in $x/2$, with sum $\frac{2}{2-x}$.`,
    },
    pitfall: [r`“A power series converges uniformly on its whole open interval.”`, r`$\sum x^n$ on $(-1,1)$ is not uniform; only closed subintervals $[-r,r]$, $r<1$, are safe.`],
    extension: ['Generating functions', 'Combinatorics encodes counts as coefficients of power series; manipulating the series (adding, differentiating) solves counting problems, and the radius describes how fast the counts grow.'],
    checks: [
      { p: r`What is the radius of $\sum\frac{x^n}{2^n}$?`, hint: 'Geometric in x/2.', num: 2, tol: 0, why: r`$|a_n|^{1/n}=1/2$.` },
      { p: r`What is the radius of $\sum n!\,x^n$?`, hint: 'Ratio test.', num: 0, tol: 0, why: r`$|a_n/a_{n+1}|=\frac1{n+1}\to0$.` },
    ],
    qs: [
      nq('application', r`What is the radius of $\sum\frac{x^n}n$?`, 1, 0, r`$n^{1/n}\to1$.`, 'Radius of convergence'),
      nq('application', r`What is $\sum_{n\ge1}n\,(0.5)^n$?`, 2, 0, r`$\frac{0.5}{(0.5)^2}=2$.`, 'Term-by-term differentiation'),
      nq('application', r`What is the radius of $\sum\frac{x^{2n}}{9^n}$?`, 3, 0, r`Geometric in $x^2/9$; converges for $x^2<9$.`, 'Radius of convergence'),
      mc('concept', 'What happens at the endpoints of the interval of convergence?', [
        ['Anything: the series may converge at both, one or neither', 'Correct.'],
        ['It always converges', 'Σxⁿ diverges at both.'],
        ['It always diverges', 'Σxⁿ/n² converges at both.'],
        ['It converges conditionally', 'Not always.'],
      ], 'Endpoints need separate checks.', 'Endpoints'),
      mc('transfer', 'A counting sequence aₙ has generating function Σ aₙxⁿ with radius 1/3. What does this suggest about aₙ?', [
        ['It grows roughly like 3ⁿ', 'Correct: limsup |aₙ|^{1/n} = 3.'],
        ['It is bounded', 'Then R ≥ 1.'],
        ['It grows like n³', 'Then R = 1.'],
        ['It is zero', 'Then R = ∞.'],
      ], 'Radius encodes exponential growth.', 'Cauchy–Hadamard'),
      mc('interpretation', r`Why may $\sum x^n$ be differentiated term by term at $x=0.5$?`, [
        ['0.5 lies inside the radius 1, where the series converges uniformly on a closed subinterval', 'Correct.'],
        ['Every series can be differentiated term by term', 'False.'],
        ['Because the terms are polynomials', 'Not enough by itself.'],
        ['Because 0.5 is rational', 'Irrelevant.'],
      ], 'Inside the radius, term-by-term operations are valid.', 'Term-by-term differentiation'),
    ],
  },
  {
    id: 'ra-u6-6-4',
    title: 'Weierstrass Approximation',
    core: r`**Weierstrass approximation theorem.** Every continuous function on a closed bounded interval $[a,b]$ is a uniform limit of polynomials: for every $\varepsilon>0$ there is a polynomial $p$ with $\sup_{[a,b]}|f-p|<\varepsilon$.

**Bernstein’s constructive proof** (on $[0,1]$):
$$B_n(f)(x)=\sum_{k=0}^n f\!\left(\tfrac kn\right)\binom nk x^k(1-x)^{n-k}.$$
- $B_n$ reproduces linear functions exactly: $B_n(1)=1$, $B_n(x)=x$;
- $B_n(x^2)=x^2+\frac{x(1-x)}n$, so the error for $x^2$ is at most $\frac1{4n}$;
- for general continuous $f$, uniform continuity plus a variance estimate (the binomial distribution concentrates near $k/n=x$) give uniform convergence.

Convergence can be slow: for $f(x)=|x-\frac12|$ the error at $\frac12$ behaves like $\frac{1}{\sqrt{2\pi n}}$.

The theorem fails on open or unbounded domains ($e^x$ on $\mathbb R$ is not a uniform limit of polynomials) and the **Stone–Weierstrass theorem** extends it to subalgebras that separate points, such as trigonometric polynomials on the circle.`,
    terms: [
      ['Uniform approximation', 'sup |f − p| < ε on the whole interval.'],
      ['Bernstein polynomial', r`$B_n(f)=\sum f(\frac kn)\binom nk x^k(1-x)^{n-k}$.`],
      ['Stone–Weierstrass', 'Generalisation to algebras of functions that separate points.'],
      ['Density', 'Polynomials are dense in C[a, b] under the sup norm.'],
    ],
    math: [
      [r`B_n(f)(x)=\sum_{k=0}^n f(\tfrac kn)\binom nk x^k(1-x)^{n-k}`, 'Bernstein polynomials.'],
      [r`B_n(x^2)-x^2=\frac{x(1-x)}n`, 'Error for the square function.'],
    ],
    example: {
      title: 'Bernstein for x²',
      q: r`Compute $B_2(x^2)$ at $x=\frac12$.`,
      a: r`$0\cdot\frac14+\frac14\cdot\frac12+1\cdot\frac14=0.375$, against $x^2=0.25$; the error $0.125=\frac{x(1-x)}2$.`,
    },
    pitfall: [r`“Taylor polynomials prove Weierstrass.”`, r`$|x-\frac12|$ has no Taylor series at $\frac12$; continuous functions need not be differentiable, so a different construction (Bernstein, convolution) is needed.`],
    extension: ['Computer graphics', 'Bézier curves, used for fonts and vector drawings, are Bernstein polynomials in disguise: the control points play the role of the sampled values f(k/n).'],
    checks: [
      { p: r`What is $B_2(x^2)$ at $x=0.5$?`, hint: 'Three terms.', num: 0.375, tol: 0, why: r`$0+0.125+0.25$.` },
      { p: r`What is $B_{10}(x^2)-x^2$ at $x=0.5$?`, hint: r`$\frac{x(1-x)}n$.`, num: 0.025, tol: 0, why: r`$0.25/10$.` },
    ],
    qs: [
      nq('application', r`What is the smallest $n$ with $\sup|B_n(x^2)-x^2|<0.001$ on $[0,1]$?`, 251, 0, r`$\frac1{4n}<0.001$ needs $n>250$.`, 'Bernstein error'),
      nq('application', r`What is $B_5(x)$ at $x=0.3$?`, 0.3, 0, 'Bernstein polynomials reproduce linear functions.', 'Bernstein polynomials'),
      nq('application', r`What is $B_2(|x-\frac12|)$ at $x=\frac12$?`, 0.25, 0, r`$\frac12\cdot\frac14+0\cdot\frac12+\frac12\cdot\frac14$.`, 'Bernstein polynomials'),
      mc('concept', 'What does the Weierstrass approximation theorem state?', [
        ['Every continuous function on [a, b] is a uniform limit of polynomials', 'Correct.'],
        ['Every function equals its Taylor series', 'False.'],
        ['Every continuous function is a polynomial', 'False.'],
        ['Polynomials approximate every function on ℝ uniformly', 'Only on closed bounded intervals.'],
      ], 'Polynomials are dense in C[a, b].', 'Weierstrass theorem'),
      mc('transfer', 'A font designer draws a letter with Bézier curves. Which mathematics is underneath?', [
        ['Bernstein polynomials weighted by control points', 'Correct.'],
        ['Taylor series', 'No.'],
        ['Fourier series', 'Not for Bézier curves.'],
        ['Darboux sums', 'No.'],
      ], 'Bézier = Bernstein basis.', 'Bernstein polynomials'),
      mc('interpretation', r`Why can $e^x$ not be uniformly approximated by polynomials on all of $\mathbb R$?`, [
        ['Every polynomial p has |eˣ − p(x)| unbounded as x → ∞', 'Correct: the theorem needs a closed bounded interval.'],
        ['e^x is not continuous', 'It is.'],
        ['e^x has no Taylor series', 'It does.'],
        ['Polynomials are not continuous', 'They are.'],
      ], 'Compactness matters.', 'Hypotheses of Weierstrass'),
    ],
  },
];

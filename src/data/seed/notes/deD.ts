import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Differential Equations Units 6 and 7: Fourier methods and an introduction to PDEs. */
export const deD: NoteSpec[] = [
  {
    id: 'de-u6-6-1',
    title: 'Fourier Series',
    core: r`A function with period $2L$ can be written as a sum of sines and cosines, its **Fourier series**:
$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^\infty\left(a_n\cos\frac{n\pi x}{L}+b_n\sin\frac{n\pi x}{L}\right).$$
The coefficients are
$$a_n=\frac1L\int_{-L}^{L}f(x)\cos\frac{n\pi x}{L}\,dx,\qquad b_n=\frac1L\int_{-L}^{L}f(x)\sin\frac{n\pi x}{L}\,dx.$$

Why these formulas work: the functions $1,\cos\frac{n\pi x}L,\sin\frac{n\pi x}L$ are **orthogonal** on $[-L,L]$. The integral of a product of two different ones is $0$. Multiplying the series by one of them and integrating kills every other term.

Useful facts:
- $a_0/2$ is the **average value** of $f$ over a period.
- Smoother functions have coefficients that shrink faster: a jump gives $\sim1/n$, a corner $\sim1/n^2$.`,
    terms: [
      ['Fourier series', 'An expansion in sines and cosines of the base frequency and its multiples.'],
      ['Fourier coefficient', r`$a_n$ or $b_n$: the amount of each harmonic.`],
      ['Harmonic', r`The term with frequency $n$ times the base frequency.`],
      ['Orthogonality', 'The integral of the product of two different basis functions over a period is zero.'],
    ],
    math: [[r`\int_{-\pi}^{\pi}\sin mx\,\sin nx\,dx=\begin{cases}\pi,&m=n\\0,&m\ne n\end{cases}`, 'Orthogonality on [−π, π].']],
    example: {
      title: 'The square wave',
      q: r`Find the Fourier series of $f=-1$ on $(-\pi,0)$, $f=1$ on $(0,\pi)$, period $2\pi$.`,
      a: r`$f$ is odd, so $a_n=0$. $b_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac{2(1-(-1)^n)}{n\pi}$, which is $\frac4{n\pi}$ for odd $n$ and $0$ for even $n$. So $f\sim\frac4\pi\left(\sin x+\frac{\sin3x}3+\frac{\sin5x}5+\cdots\right)$.`,
    },
    pitfall: ['The Fourier series of f equals f everywhere.', 'At a jump the series converges to the midpoint of the jump, and near a jump the partial sums overshoot. Equality holds where f is continuous (and piecewise smooth).'],
    extension: ['Fourier and heat', r`Joseph Fourier introduced these series to solve the heat equation, in work presented in 1807 and published in 1822 as *Théorie analytique de la chaleur*. The claim that “any” function has such a series took mathematicians most of the nineteenth century to make precise.`],
    checks: [
      { p: r`For the square wave, find $b_1$.`, hint: r`$4/(n\pi)$ with $n=1$.`, num: 1.2732, tol: 0.001, why: r`$4/\pi\approx1.273$.` },
      { p: r`For $f=|x|$ on $(-\pi,\pi)$, find the constant term $a_0/2$.`, hint: 'Average value.', num: 1.5708, tol: 0.001, why: r`The average of $|x|$ over $(-\pi,\pi)$ is $\pi/2$.` },
    ],
    qs: [
      nq('application', r`For $f(x)=x$ on $(-\pi,\pi)$, $b_n=\frac{2(-1)^{n+1}}{n}$. Find $b_2$.`, -1, 0.001, r`$2(-1)^3/2=-1$.`, 'Sine coefficients'),
      nq('application', r`For $f=|x|$ on $(-\pi,\pi)$, find $a_1$.`, -1.2732, 0.001, r`$a_n=\frac{2}{\pi n^2}\big((-1)^n-1\big)$; $a_1=-4/\pi$.`, 'Cosine coefficients'),
      nq('application', r`For $f=x^2$ on $(-\pi,\pi)$, find the constant term $a_0/2$.`, 3.2899, 0.001, r`The average of $x^2$ is $\frac1{2\pi}\int_{-\pi}^\pi x^2dx=\pi^2/3\approx3.290$.`, 'Average value'),
      mc('concept', 'Why can each Fourier coefficient be computed by a single integral, independently of the others?', [
        ['The sines and cosines are orthogonal, so the other terms integrate to zero', 'Correct.'],
        ['Because the series converges', 'Convergence is a separate question.'],
        ['Because f is periodic', 'Periodicity alone does not separate the terms.'],
        ['Because only finitely many terms are nonzero', 'Usually infinitely many are.'],
      ], 'Orthogonality decouples the coefficients.', 'Orthogonality'),
      mc('transfer', 'A square wave and a sawtooth wave at the same pitch sound different. What explains this in Fourier terms?', [
        ['The square wave has only odd harmonics; the sawtooth has all of them', 'Correct: different harmonic content gives different timbre.'],
        ['They have different fundamental frequencies', 'Same pitch means same fundamental.'],
        ['The square wave has no harmonics', 'It has infinitely many.'],
        ['Only amplitude differs', 'The harmonic mix differs.'],
      ], 'Timbre is harmonic content.', 'Harmonics in sound'),
      mc('interpretation', r`The coefficients of one function decay like $1/n$ and those of another like $1/n^2$. Which is smoother?`, [
        [r`The one with $1/n^2$ decay`, 'Correct: e.g. a corner (|x|) instead of a jump (square wave).'],
        [r`The one with $1/n$ decay`, 'Slow decay means sharp features.'],
        ['They are equally smooth', 'Decay rate tracks smoothness.'],
        ['Decay says nothing about smoothness', 'It says a great deal.'],
      ], 'Faster decay of coefficients ↔ smoother function.', 'Decay and smoothness', 3),
    ],
  },
  {
    id: 'de-u6-6-2',
    title: 'Convergence and the Gibbs Phenomenon',
    core: r`**Convergence theorem (Dirichlet).** If $f$ is periodic and piecewise smooth, its Fourier series converges at every $x$ to
$$\frac{f(x^-)+f(x^+)}{2}:$$
to $f(x)$ where $f$ is continuous, and to the **midpoint** of the jump where it is not. Remember that the series describes the **periodic extension** of $f$, which may jump at the ends of the interval even if $f$ does not.

**Gibbs phenomenon.** Near a jump the partial sums overshoot by about 9% of the jump size. Adding more terms makes the overshoot narrower, but not lower.

**Parseval’s identity** links the energy of $f$ to its coefficients:
$$\frac1L\int_{-L}^{L}f^2\,dx=\frac{a_0^2}{2}+\sum_{n=1}^\infty\left(a_n^2+b_n^2\right).$$
Applied to $f(x)=x$ it gives $\sum 1/n^2=\pi^2/6$.

Term-by-term **integration** of a Fourier series is always safe; term-by-term **differentiation** needs $f$ continuous (including the periodic extension) with a piecewise smooth derivative.`,
    terms: [
      ['Periodic extension', 'Copies of f on [−L, L] repeated every 2L.'],
      ['Gibbs phenomenon', 'A fixed-size overshoot of the partial sums next to a jump.'],
      ['Parseval’s identity', 'Mean square of f equals the sum of the squared coefficients (suitably weighted).'],
    ],
    math: [[r`S_N(x)\to\tfrac12\big(f(x^-)+f(x^+)\big)`, 'The limit at any point.']],
    example: {
      title: 'Where the series lands',
      q: r`For the square wave ($-1$ on $(-\pi,0)$, $1$ on $(0,\pi)$), what does the series give at $x=0$, $x=\pi/2$ and $x=\pi$?`,
      a: r`At $0$ and $\pi$ the wave jumps between $-1$ and $1$, so the series gives the midpoint $0$. At $\pi/2$ it gives $1$, which yields $\frac4\pi\left(1-\frac13+\frac15-\cdots\right)=1$, Leibniz’s series for $\pi/4$.`,
    },
    pitfall: ['With enough terms the Gibbs overshoot disappears.', 'The peak of the partial sums tends to about 1.179 for the unit square wave, whatever the number of terms. Only its width shrinks.'],
    extension: ['Ringing in signals', r`Cutting off high frequencies of a signal with sharp edges creates Gibbs ripples. In MRI and in compressed images they appear as faint lines beside edges, and engineers taper the coefficients (windowing) to reduce them.`],
    checks: [
      { p: r`$f(x)=x$ on $(-\pi,\pi)$, extended with period $2\pi$. What does its Fourier series give at $x=\pi$?`, hint: r`The extension jumps from $\pi$ to $-\pi$.`, num: 0, tol: 0, why: 'The midpoint of π and −π.' },
      { p: r`The square-wave partial sums peak at about 1.179 near the jump. By how much do they overshoot the value 1?`, hint: 'Subtract.', num: 0.179, tol: 0.005, why: r`About $0.179$, roughly 9% of the jump of size 2.` },
    ],
    qs: [
      nq('application', r`$f=0$ on $(-1,0)$ and $f=3$ on $(0,1)$, period 2. What does the Fourier series give at $x=0$?`, 1.5, 0.001, 'The midpoint of 0 and 3.', 'Convergence at jumps'),
      nq('application', r`Use Parseval’s identity for $f(x)=x$ on $(-\pi,\pi)$, where $b_n=2(-1)^{n+1}/n$, to evaluate $\sum_{n\ge1}1/n^2$.`, 1.6449, 0.001, r`$\frac1\pi\int_{-\pi}^\pi x^2dx=\frac{2\pi^2}3=\sum\frac4{n^2}$, so $\sum\frac1{n^2}=\frac{\pi^2}6\approx1.645$.`, 'Parseval'),
      nq('application', r`What does the Fourier series of $f(x)=x$ on $(-\pi,\pi)$ give at $x=\pi/2$?`, 1.5708, 0.001, r`$f$ is continuous there, so the series gives $\pi/2$.`, 'Convergence at continuity points'),
      mc('concept', 'What happens to the Gibbs overshoot as more terms are added?', [
        ['Its height stays about 9% of the jump while its width shrinks', 'Correct.'],
        ['It vanishes', 'It does not decrease in height.'],
        ['It grows', 'Its height tends to a fixed limit.'],
        ['It moves away from the jump', 'It moves closer.'],
      ], 'Gibbs overshoot is persistent but narrow.', 'Gibbs phenomenon'),
      mc('transfer', 'An audio engineer low-pass filters a recording of a sharp click and hears faint ringing before and after it. Why?', [
        ['Cutting high harmonics from a sharp edge leaves Gibbs-type ripples', 'Correct.'],
        ['The filter adds noise', 'The ripples come from the missing harmonics.'],
        ['The click had ringing already', 'A clean click has none.'],
        ['Low-pass filters amplify high frequencies', 'They remove them.'],
      ], 'Truncating a Fourier series near a jump causes ripples.', 'Ringing'),
      mc('interpretation', r`A student differentiates the series of $f(x)=x$ on $(-\pi,\pi)$ term by term and gets $2\sum(-1)^{n+1}\cos nx$, which does not converge. Why?`, [
        ['The periodic extension of x has jumps, so term-by-term differentiation is not allowed', 'Correct.'],
        ['Fourier series can never be differentiated', 'They can when the extension is continuous.'],
        ['The derivative of x is not periodic', 'It is the constant 1, which is periodic.'],
        ['There is an arithmetic error', 'The calculation is right; the step is not justified.'],
      ], 'Differentiate term by term only when the periodic extension is continuous.', 'Term-by-term differentiation', 3),
    ],
  },
  {
    id: 'de-u6-6-3',
    title: 'Even and Odd Extensions',
    core: r`On a symmetric interval:
- an **even** function ($f(-x)=f(x)$) has only cosine terms;
- an **odd** function ($f(-x)=-f(x)$) has only sine terms.

This is because (even)×(odd) is odd, and an odd function integrates to $0$ over $[-L,L]$.

A function given only on $(0,L)$ can be extended in two natural ways:
- **Odd extension → sine series**:
$$f(x)\sim\sum b_n\sin\frac{n\pi x}L,\qquad b_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi x}L\,dx.$$
- **Even extension → cosine series**:
$$f(x)\sim\frac{a_0}2+\sum a_n\cos\frac{n\pi x}L,\qquad a_n=\frac2L\int_0^Lf(x)\cos\frac{n\pi x}L\,dx.$$

Both represent $f$ on $(0,L)$; they differ outside it. Choose the one that matches the boundary conditions: sine series vanish at $0$ and $L$; cosine series have zero slope there.`,
    terms: [
      ['Even function', r`$f(-x)=f(x)$; graph symmetric about the $y$-axis.`],
      ['Odd function', r`$f(-x)=-f(x)$; graph symmetric about the origin.`],
      ['Half-range expansion', r`A sine or cosine series for a function given on $(0,L)$.`],
    ],
    math: [[r`b_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi x}L\,dx`, 'Sine-series coefficient on (0, L).']],
    example: {
      title: 'A constant as a sine series',
      q: r`Expand $f=1$ on $(0,\pi)$ in a sine series.`,
      a: r`$b_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac{2(1-(-1)^n)}{n\pi}$. So $1=\frac4\pi\left(\sin x+\frac{\sin3x}{3}+\cdots\right)$ on $(0,\pi)$: the odd extension of $1$ is the square wave.`,
    },
    pitfall: ['A function on (0, L) has one Fourier series.', 'It has a sine series, a cosine series and a full series on (0, L) treated as one period. They agree on (0, L) (away from jumps) and differ outside.'],
    extension: ['Which converges faster?', r`For $f(x)=x$ on $(0,L)$, the even extension is continuous (a triangle wave) and its coefficients decay like $1/n^2$. The odd extension jumps at $\pm L$ and decays like $1/n$. Fewer terms of the cosine series give the same accuracy.`],
    checks: [
      { p: r`Cosine series of $f=x$ on $(0,1)$: find the constant term $a_0/2$.`, hint: 'Average of x on (0, 1).', num: 0.5, tol: 0.001, why: r`$a_0=2\int_0^1x\,dx=1$.` },
      { p: r`Sine series of $f=1$ on $(0,\pi)$: find $b_3$.`, hint: r`$4/(n\pi)$.`, num: 0.4244, tol: 0.001, why: r`$4/(3\pi)\approx0.424$.` },
    ],
    qs: [
      nq('application', r`Sine series of $f=x$ on $(0,1)$: find $b_1$.`, 0.6366, 0.001, r`$b_n=2\int_0^1x\sin n\pi x\,dx=\frac{2(-1)^{n+1}}{n\pi}$; $b_1=2/\pi$.`, 'Sine series'),
      nq('application', r`Cosine series of $f=x$ on $(0,2)$: find $a_1$.`, -0.8106, 0.001, r`$a_n=\int_0^2x\cos\frac{n\pi x}{2}dx=\frac{4\big((-1)^n-1\big)}{n^2\pi^2}$; $a_1=-8/\pi^2\approx-0.811$.`, 'Cosine series'),
      nq('application', r`Sine series of $f=\sin3x$ on $(0,\pi)$: find $b_3$.`, 1, 0.001, r`$f$ is already one of the basis functions, so $b_3=1$ and all others vanish.`, 'Orthogonality'),
      mc('concept', r`For $f(x)=x$ on $(0,L)$, which half-range series converges faster?`, [
        ['The cosine series, because the even extension has no jumps', 'Correct: 1/n² decay.'],
        ['The sine series, because x is odd', 'Its odd extension jumps at ±L.'],
        ['They converge equally fast', 'Their coefficients decay differently.'],
        ['Neither converges', 'Both converge on (0, L).'],
      ], 'Pick the extension with fewer jumps.', 'Choosing an extension'),
      mc('transfer', 'A rod has insulated ends (no heat flow, so zero slope in temperature). Which series fits its initial temperature?', [
        ['A cosine series', 'Correct: cosines have zero slope at 0 and L.'],
        ['A sine series', 'Sines vanish at the ends; that fits ends held at 0°.'],
        ['A full series with period L', 'That does not build in the boundary condition.'],
        ['A power series', 'Power series do not fit the boundary conditions.'],
      ], 'Boundary conditions pick the series.', 'Matching boundary conditions'),
      mc('interpretation', r`Why is $\int_{-\pi}^{\pi}x^2\sin3x\,dx=0$ without calculation?`, [
        [r`The integrand is even × odd = odd`, 'Correct.'],
        [r`$\sin3x$ averages to zero`, r`Not when multiplied by an arbitrary function.`],
        [r`$x^2$ is positive`, 'Positivity does not force zero.'],
        ['Because 3 is odd', 'The symmetry of the integrand is the reason.'],
      ], 'Odd integrands vanish over symmetric intervals.', 'Symmetry'),
    ],
  },
  {
    id: 'de-u6-6-4',
    title: 'Orthogonal Functions',
    core: r`Fourier series are one case of a general idea. On an interval $[a,b]$ define the **inner product**
$$\langle f,g\rangle=\int_a^bf(x)g(x)\,w(x)\,dx$$
with a positive weight $w$ (often $w=1$). Functions are **orthogonal** when $\langle f,g\rangle=0$.

If $\varphi_1,\varphi_2,\dots$ are mutually orthogonal, the best way to write $f\approx\sum c_n\varphi_n$ uses
$$c_n=\frac{\langle f,\varphi_n\rangle}{\langle\varphi_n,\varphi_n\rangle}.$$
Truncating after $N$ terms gives the **best mean-square approximation** with those functions, and adding more terms does not change the earlier coefficients.

Where orthogonal families come from: **Sturm–Liouville problems** $(p\,y')'+q\,y+\lambda w\,y=0$ with suitable boundary conditions. Their eigenfunctions for different $\lambda$ are orthogonal with weight $w$. Examples:
- $y''+\lambda y=0$, $y(0)=y(L)=0$: sines.
- Legendre’s equation on $[-1,1]$: the **Legendre polynomials** $P_0=1$, $P_1=x$, $P_2=\tfrac12(3x^2-1)$, used for spheres.
- Bessel’s equation: Bessel functions, used for drums and cylinders.`,
    terms: [
      ['Inner product', r`$\langle f,g\rangle=\int fg\,w\,dx$.`],
      ['Orthogonal set', 'Functions whose pairwise inner products are zero.'],
      ['Sturm–Liouville problem', 'An eigenvalue problem whose eigenfunctions are orthogonal.'],
      ['Legendre polynomials', r`Orthogonal polynomials on $[-1,1]$ with $w=1$.`],
    ],
    math: [[r`c_n=\frac{\langle f,\varphi_n\rangle}{\langle\varphi_n,\varphi_n\rangle}`, 'Generalised Fourier coefficient.']],
    example: {
      title: 'Expanding in Legendre polynomials',
      q: r`Write $x^2$ in terms of $P_0$, $P_1$, $P_2$ on $[-1,1]$.`,
      a: r`From $P_2=\tfrac12(3x^2-1)$, $x^2=\tfrac13P_0+\tfrac23P_2$. The coefficient formula agrees: $\langle x^2,P_2\rangle=\tfrac4{15}$ and $\langle P_2,P_2\rangle=\tfrac25$, so $c_2=\tfrac23$.`,
    },
    pitfall: ['Orthogonal functions must look perpendicular in a graph.', r`Orthogonality is about an integral being zero, not about pictures. $1$ and $x$ are orthogonal on $[-1,1]$ but not on $[0,1]$.`],
    extension: ['Same idea as linear algebra', r`Orthogonal functions are the infinite-dimensional version of an orthogonal basis. The coefficient formula is the projection formula $\frac{\mathbf u\cdot\mathbf v}{\mathbf v\cdot\mathbf v}$, and truncation is least squares.`],
    checks: [
      { p: r`Compute $\langle\sin x,\sin x\rangle$ on $[-\pi,\pi]$ (with $w=1$).`, hint: r`$\int\sin^2x\,dx$.`, num: 3.1416, tol: 0.001, why: r`$\pi$.` },
      { p: r`Compute $\langle1,x\rangle$ on $[-1,1]$.`, hint: 'Odd integrand.', num: 0, tol: 0, why: r`$\int_{-1}^1x\,dx=0$.` },
    ],
    qs: [
      nq('application', r`Compute $\langle P_2,P_2\rangle=\int_{-1}^1\tfrac14(3x^2-1)^2dx$.`, 0.4, 0.001, r`$\tfrac14\int_{-1}^{1}(9x^4-6x^2+1)dx=\tfrac14\left(\tfrac{18}5-4+2\right)=\tfrac25$.`, 'Norms'),
      nq('application', r`Find the coefficient of $P_2$ in the Legendre expansion of $x^2$.`, 0.6667, 0.001, r`$c_2=\frac{4/15}{2/5}=\frac23$.`, 'Generalised coefficients'),
      nq('application', r`Compute $\int_0^1\sin^2(\pi x)\,dx$.`, 0.5, 0.001, r`Average of $\sin^2$ over a full half-period is $1/2$.`, 'Norms of sines'),
      mc('concept', r`Why are the eigenfunctions $\sin\frac{n\pi x}L$ of $y''+\lambda y=0$, $y(0)=y(L)=0$ orthogonal?`, [
        ['They solve a Sturm–Liouville problem with different eigenvalues', 'Correct.'],
        ['Because sine is odd', 'Oddness alone does not make different sines orthogonal on (0, L).'],
        ['Because they all vanish at 0', 'Many non-orthogonal functions vanish at 0.'],
        ['Coincidence', 'It follows from a theorem.'],
      ], 'Sturm–Liouville theory guarantees orthogonality.', 'Sturm–Liouville'),
      mc('transfer', 'The vibration modes of a circular drum are not sines. Which orthogonal family describes their radial shape?', [
        ['Bessel functions', 'Correct: separating the wave equation in polar coordinates gives Bessel’s equation.'],
        ['Legendre polynomials', 'Those describe spheres.'],
        ['Powers of r', 'Those solve Laplace’s equation, not the drum’s mode equation.'],
        ['Square waves', 'Not smooth enough.'],
      ], 'Geometry picks the orthogonal family.', 'Bessel functions'),
      mc('interpretation', r`You approximate $f$ by $c_0P_0+c_1P_1$ and then add $c_2P_2$. Do $c_0$ and $c_1$ change?`, [
        ['No: with an orthogonal basis each coefficient is computed independently', 'Correct.'],
        ['Yes: all coefficients must be recomputed', 'That is true for a non-orthogonal basis like 1, x, x².'],
        ['Only c₀ changes', 'Neither changes.'],
        ['It depends on f', 'Orthogonality guarantees it for every f.'],
      ], 'Orthogonality makes expansions incremental.', 'Best approximation'),
    ],
  },
  {
    id: 'de-u7-7-1',
    title: 'Classification of PDEs',
    core: r`A **partial differential equation** involves partial derivatives of a function of several variables. Three equations dominate physics:
- **heat (diffusion)**: $u_t=k\,u_{xx}$;
- **wave**: $u_{tt}=c^2u_{xx}$;
- **Laplace**: $u_{xx}+u_{yy}=0$.

A second-order linear equation $Au_{xx}+Bu_{xy}+Cu_{yy}+\dots=0$ is classified by its **discriminant** $B^2-4AC$:
- $B^2-4AC<0$: **elliptic** (Laplace): steady states, smooth solutions, boundary data everywhere;
- $B^2-4AC=0$: **parabolic** (heat): smoothing in time, initial data plus boundary data;
- $B^2-4AC>0$: **hyperbolic** (wave): signals travel at finite speed, initial position and velocity needed.

Linear homogeneous PDEs obey **superposition**, the key to solving them with series. A problem is **well-posed** if a solution exists, is unique and depends continuously on the data; the right kind of side conditions depends on the type.`,
    terms: [
      ['Elliptic', r`$B^2-4AC<0$; e.g. Laplace’s equation.`],
      ['Parabolic', r`$B^2-4AC=0$; e.g. the heat equation.`],
      ['Hyperbolic', r`$B^2-4AC>0$; e.g. the wave equation.`],
      ['Well-posed problem', 'Existence, uniqueness and continuous dependence on the data.'],
    ],
    math: [[r`Au_{xx}+Bu_{xy}+Cu_{yy}+\dots=0,\qquad \Delta=B^2-4AC`, 'The type comes from the discriminant, as for conic sections.']],
    example: {
      title: 'Classify by the discriminant',
      q: r`Classify $u_{xx}+4u_{xy}+3u_{yy}=0$.`,
      a: r`$A=1$, $B=4$, $C=3$: $B^2-4AC=16-12=4>0$, so it is **hyperbolic**. The names come from conic sections: $x^2+4xy+3y^2=1$ is a hyperbola.`,
    },
    pitfall: ['The heat equation has no second derivative in t, so it cannot be second order.', r`The order is the highest derivative in any variable. $u_{xx}$ makes it second order; with $A=k$, $B=C=0$ it is parabolic.`],
    extension: ['Mixed type', r`The Tricomi equation $y\,u_{xx}+u_{yy}=0$ is elliptic for $y>0$ and hyperbolic for $y<0$. It models airflow that passes from subsonic to supersonic speed.`],
    checks: [
      { p: r`Find $B^2-4AC$ for the heat equation $u_t=k\,u_{xx}$ (variables $x,t$).`, hint: r`$A=k$, $B=C=0$.`, num: 0, tol: 0, why: 'Parabolic.' },
      { p: r`Find $B^2-4AC$ for $u_{xx}+u_{xy}+u_{yy}=0$.`, hint: r`$1-4$.`, num: -3, tol: 0, why: 'Elliptic.' },
    ],
    qs: [
      nq('application', r`Find $B^2-4AC$ for the Tricomi equation $y\,u_{xx}+u_{yy}=0$ at $y=-1$.`, 4, 0, r`$A=-1$, $B=0$, $C=1$: $0-4(-1)(1)=4>0$, hyperbolic.`, 'Mixed type'),
      nq('application', r`For which $k$ is $u_{xx}+2u_{xy}+k\,u_{yy}=0$ parabolic?`, 1, 0, r`$4-4k=0$.`, 'Discriminant'),
      nq('application', r`What is the order of the beam equation $u_{tt}+u_{xxxx}=0$?`, 4, 0, r`The highest derivative is $u_{xxxx}$.`, 'Order'),
      mc('concept', 'Which type is the heat equation?', [
        ['Parabolic', 'Correct.'],
        ['Elliptic', 'Laplace’s equation is elliptic.'],
        ['Hyperbolic', 'The wave equation is hyperbolic.'],
        ['It has no type because it is first order in t', 'It is second order in x.'],
      ], 'Heat = parabolic.', 'Classification'),
      mc('transfer', 'The Black–Scholes equation for option prices can be transformed into the heat equation. What type is it?', [
        ['Parabolic', 'Correct: it is a diffusion equation in disguise.'],
        ['Hyperbolic', 'Prices diffuse rather than travel as waves.'],
        ['Elliptic', 'It evolves in time.'],
        ['Nonlinear, so no type', 'It is linear.'],
      ], 'Diffusion-like equations are parabolic.', 'Diffusion in finance'),
      mc('interpretation', 'A disturbance in a hyperbolic problem and one in a parabolic problem start at the same point. What differs?', [
        ['The hyperbolic one travels at finite speed; the parabolic one is felt everywhere at once, though very weakly far away', 'Correct.'],
        ['Both travel at finite speed', 'Diffusion has infinite propagation speed.'],
        ['Neither spreads', 'Both spread.'],
        ['The parabolic one keeps its shape', 'Diffusion smooths shapes.'],
      ], 'Type predicts how information spreads.', 'Propagation'),
    ],
  },
  {
    id: 'de-u7-7-2',
    title: 'Separation of Variables',
    core: r`For a linear homogeneous PDE with homogeneous boundary conditions on a simple domain, look for solutions of product form, such as $u(x,t)=X(x)T(t)$.

For $u_t=k\,u_{xx}$ on $0<x<L$ with $u(0,t)=u(L,t)=0$:
1. Substitute: $XT'=kX''T$, so $\dfrac{T'}{kT}=\dfrac{X''}{X}$.
2. The left side depends only on $t$, the right only on $x$, so both equal a constant $-\lambda$.
3. Solve the **boundary-value problem** $X''+\lambda X=0$, $X(0)=X(L)=0$. Nonzero solutions exist only for
$$\lambda_n=\left(\frac{n\pi}{L}\right)^2,\qquad X_n=\sin\frac{n\pi x}{L},\quad n=1,2,\dots$$
4. Solve $T'=-k\lambda_nT$: $T_n=e^{-k\lambda_nt}$.
5. **Superpose**: $u=\sum b_nX_nT_n$, and choose $b_n$ so that $u(x,0)$ equals the initial data. That is a Fourier sine series.

Other boundary conditions give other eigenfunctions: insulated ends ($X'(0)=X'(L)=0$) give cosines and $\lambda_0=0$.`,
    terms: [
      ['Separation of variables', 'Seeking product solutions X(x)T(t).'],
      ['Boundary-value problem', 'An ODE with conditions at two ends; solutions exist only for special λ.'],
      ['Eigenvalue / eigenfunction', r`A $\lambda$ with a nonzero solution $X$.`],
    ],
    math: [[r`X''+\lambda X=0,\ X(0)=X(L)=0\ \Longrightarrow\ \lambda_n=\left(\tfrac{n\pi}{L}\right)^2,\ X_n=\sin\tfrac{n\pi x}{L}`, 'The basic eigenvalue problem.']],
    example: {
      title: 'Heat on [0, π]',
      q: r`Solve $u_t=u_{xx}$, $u(0,t)=u(\pi,t)=0$, $u(x,0)=3\sin x-\sin4x$.`,
      a: r`The eigenfunctions are $\sin nx$ with $T_n=e^{-n^2t}$. The initial data already is a sine series, so $u=3e^{-t}\sin x-e^{-16t}\sin4x$. The $\sin4x$ part fades 16 times faster.`,
    },
    pitfall: [r`Any constant $\lambda$ works in $X''+\lambda X=0$.`, r`With $X(0)=X(L)=0$, $\lambda\le0$ forces $X\equiv0$. Only the eigenvalues $(n\pi/L)^2$ give nonzero solutions.`],
    extension: ['Quantum mechanics uses the same step', r`For a particle in a box, separating the Schrödinger equation gives exactly $X''+\lambda X=0$ with zero boundary conditions. The eigenvalues $(n\pi/L)^2$ become the allowed energies, proportional to $n^2$.`],
    checks: [
      { p: r`Smallest eigenvalue of $X''+\lambda X=0$, $X(0)=X(3)=0$?`, hint: r`$(\pi/L)^2$.`, num: 1.0966, tol: 0.001, why: r`$(\pi/3)^2\approx1.097$.` },
      { p: r`Third eigenvalue for $L=\pi$?`, hint: r`$(n\pi/L)^2$.`, num: 9, tol: 0, why: r`$n^2=9$.` },
    ],
    qs: [
      nq('application', r`In the example, find $u(\pi/2,0.1)$.`, 2.7145, 0.001, r`$\sin(4\cdot\pi/2)=0$, so $u=3e^{-0.1}\approx2.7145$.`, 'Separated solutions'),
      nq('application', r`$X''+\lambda X=0$ with $X'(0)=X'(\pi)=0$: what is the smallest positive eigenvalue?`, 1, 0, r`Eigenfunctions $\cos nx$ with $\lambda=n^2$; $\lambda_0=0$, then $1$.`, 'Neumann conditions'),
      nq('application', r`$X''+\lambda X=0$ with $X(0)=0$, $X'(1)=0$: find the smallest eigenvalue.`, 2.4674, 0.001, r`$X=\sin\sqrt\lambda x$ with $\cos\sqrt\lambda=0$, so $\sqrt\lambda=\pi/2$ and $\lambda=\pi^2/4\approx2.467$.`, 'Mixed conditions'),
      mc('concept', r`Why must $T'/(kT)$ and $X''/X$ both equal the same constant?`, [
        ['One depends only on t, the other only on x, and they are equal for all x and t', 'Correct.'],
        ['Because the PDE is linear', 'Linearity is needed for superposition, not for this step.'],
        ['Because of the boundary conditions', 'The constant appears before they are used.'],
        ['By assumption', 'It follows from the separated form.'],
      ], 'A function of t equal to a function of x must be constant.', 'Separation constant'),
      mc('transfer', 'In the particle-in-a-box model the allowed energies come from the same eigenvalue problem. How do they scale with n?', [
        ['Like n²', r`Correct: $\lambda_n=(n\pi/L)^2$.`],
        ['Like n', 'The eigenvalues are squares.'],
        ['Like √n', 'They grow faster.'],
        ['They are all equal', 'They grow with n.'],
      ], 'The same mathematics, different physics.', 'Quantum box'),
      mc('interpretation', r`Why does separation of variables fail directly for $u_t=u_{xx}$ with $u(0,t)=0$, $u(1,t)=50$?`, [
        ['The boundary condition at x = 1 is not homogeneous; subtract a steady state first', 'Correct.'],
        ['The equation is nonlinear', 'It is linear.'],
        ['The interval is too short', 'Length is not the issue.'],
        ['Heat equations cannot be separated', 'They can, with homogeneous conditions.'],
      ], 'Make the boundary conditions homogeneous first.', 'Nonhomogeneous boundary conditions', 3),
    ],
  },
  {
    id: 'de-u7-7-3',
    title: 'The Heat Equation',
    core: r`The temperature $u(x,t)$ in a thin rod with diffusivity $k$ satisfies $u_t=k\,u_{xx}$.

**Ends held at $0$**, initial temperature $f$:
$$u(x,t)=\sum_{n\ge1}b_n\,e^{-k(n\pi/L)^2t}\sin\frac{n\pi x}L,\qquad b_n=\frac2L\int_0^Lf\sin\frac{n\pi x}L\,dx.$$

**Ends held at $T_0$ and $T_1$**: write $u=v(x)+w(x,t)$ with the steady state $v=T_0+(T_1-T_0)x/L$. Then $w$ has zero boundary values and is solved as above.

**Insulated ends** ($u_x=0$): a cosine series. The temperature tends to the **average** of $f$, because no heat leaves.

What the formula shows:
- Mode $n$ decays at rate $k(n\pi/L)^2$. High modes, sharp features, vanish first: diffusion smooths.
- The slowest rate $k\pi^2/L^2$ sets the timescale; times scale with $L^2$.`,
    terms: [
      ['Diffusivity', r`$k$ in $u_t=ku_{xx}$; units length²/time.`],
      ['Steady state', r`A time-independent solution: here $v''=0$, a straight line.`],
      ['Transient', 'The part that decays to zero.'],
    ],
    math: [[r`u(x,t)=\sum b_ne^{-k(n\pi/L)^2t}\sin\frac{n\pi x}L`, 'Ends held at zero.']],
    example: {
      title: 'Two modes',
      q: r`$u_t=u_{xx}$ on $(0,\pi)$, ends at $0$, $u(x,0)=\sin x+0.5\sin3x$. Find $u$.`,
      a: r`$u=e^{-t}\sin x+0.5e^{-9t}\sin3x$. By $t=0.5$ the second mode has shrunk by $e^{-4.5}\approx0.011$, so the profile is almost a pure $\sin x$ hump.`,
    },
    pitfall: ['Running the heat equation backwards in time recovers the past temperature.', r`Backwards, mode $n$ grows like $e^{kn^2\pi^2t/L^2}$, so tiny errors in high modes explode. The backward heat equation is ill-posed.`],
    extension: ['Diffusion in biology', r`The same equation governs diffusion of molecules. Diffusion time scales like $L^2/D$: a neurotransmitter crosses a 20 nm synaptic cleft in well under a millisecond, but diffusion over a centimetre takes hours. That is why long-range transport in cells and bodies uses other mechanisms.`],
    checks: [
      { p: r`With $k=1$, $L=\pi$, at what rate does mode $n=2$ decay?`, hint: r`$k(n\pi/L)^2$.`, num: 4, tol: 0, why: r`$n^2=4$.` },
      { p: r`Ends held at $0$ and $50$ on a rod of length $10$. Steady temperature at $x=4$?`, hint: 'Straight line.', num: 20, tol: 0, why: r`$50\cdot4/10=20$.` },
    ],
    qs: [
      nq('application', r`In the example, find $u(\pi/2,0.5)$.`, 0.6010, 0.001, r`$e^{-0.5}\cdot1+0.5e^{-4.5}\sin(3\pi/2)\approx0.6065-0.0056=0.6010$.`, 'Heat series'),
      nq('application', r`A rod on $(0,2)$ with insulated ends starts at $u(x,0)=x$. What temperature does it approach?`, 1, 0.001, r`The average of $x$ on $(0,2)$ is $1$.`, 'Insulated ends'),
      nq('application', r`$k=0.5$, $L=1$, ends at $0$. How long until the first mode falls to half its initial size?`, 0.1405, 0.001, r`Rate $k\pi^2\approx4.935$; $t=\ln2/4.935\approx0.140$.`, 'Decay times'),
      mc('concept', 'A rod starts with a sharp corner in its temperature profile. What happens to the corner?', [
        ['It is rounded off immediately, because the high modes decay fastest', 'Correct.'],
        ['It persists while the rod cools', 'High modes vanish quickly.'],
        ['It moves along the rod', 'Diffusion does not transport shapes.'],
        ['It sharpens', 'Diffusion smooths.'],
      ], 'Heat flow smooths.', 'Smoothing'),
      mc('transfer', 'Diffusion across a 1 mm tissue slab takes about a minute. Roughly how long would it take across 1 cm?', [
        ['About 100 minutes', 'Correct: time scales with L², and 10² = 100.'],
        ['About 10 minutes', 'Time scales with L², not L.'],
        ['About 1 minute', 'Larger distances take longer.'],
        ['About 1000 minutes', 'That would be L³.'],
      ], 'Diffusion time ∝ L².', 'Diffusion scaling'),
      mc('interpretation', r`For ends held at $0$, why does every solution tend to $0$?`, [
        ['Every mode decays, since all eigenvalues are positive', 'Correct.'],
        ['The initial temperature is zero', 'It need not be.'],
        ['Heat is conserved', 'Heat leaves through the ends.'],
        ['Only the first mode decays', 'All of them do, the first one slowest.'],
      ], 'Positive eigenvalues mean decay.', 'Long-time behaviour'),
    ],
  },
  {
    id: 'de-u7-7-4',
    title: 'The Wave Equation',
    core: r`A string of length $L$ with fixed ends, tension $T$ and linear density $\mu$ obeys
$$u_{tt}=c^2u_{xx},\qquad c=\sqrt{T/\mu}.$$
It needs the initial shape $u(x,0)=f(x)$ and velocity $u_t(x,0)=g(x)$.

**Modes.** Separation gives
$$u=\sum_{n\ge1}\left(A_n\cos\frac{n\pi ct}{L}+B_n\sin\frac{n\pi ct}{L}\right)\sin\frac{n\pi x}{L},$$
with $A_n$ the sine coefficients of $f$ and $B_n\frac{n\pi c}{L}$ those of $g$. Mode $n$ vibrates at $\dfrac{nc}{2L}$ hertz: the **fundamental** and its **harmonics**. Unlike heat, modes do not decay.

**D’Alembert’s formula** on the whole line:
$$u(x,t)=\frac{f(x+ct)+f(x-ct)}{2}+\frac1{2c}\int_{x-ct}^{x+ct}g(s)\,ds.$$
An initial bump splits into two half-size copies travelling left and right at speed $c$, keeping their shape.`,
    terms: [
      ['Wave speed', r`$c=\sqrt{T/\mu}$ for a string.`],
      ['Fundamental frequency', r`$c/(2L)$ hertz.`],
      ['Normal mode', r`A standing wave $\sin\frac{n\pi x}{L}\cos\frac{n\pi ct}{L}$.`],
      ['D’Alembert’s formula', 'The solution as two travelling waves.'],
    ],
    math: [[r`u(x,t)=\tfrac12\big(f(x+ct)+f(x-ct)\big)+\tfrac1{2c}\int_{x-ct}^{x+ct}g`, 'D’Alembert (1747).']],
    example: {
      title: 'Tuning a string',
      q: r`A guitar string 0.65 m long should sound 110 Hz. What wave speed is needed?`,
      a: r`$f_1=c/(2L)$ gives $c=2\cdot0.65\cdot110=143$ m/s. Raising the tension raises $c$ and the pitch.`,
    },
    pitfall: ['A wave equation solution loses energy like heat.', r`Without damping each mode oscillates forever at constant amplitude; energy is conserved. Real strings fade because of air resistance and losses at the supports, which the basic model leaves out.`],
    extension: ['Signals in axons', r`Nerve impulses travel at a fixed speed with a fixed shape, like a wave, but the cable equation behind them is closer to a diffusion equation with active currents. The Hodgkin–Huxley model shows how the two combine into a travelling pulse.`],
    checks: [
      { p: r`Fundamental frequency (Hz) for $c=200$ m/s, $L=0.5$ m?`, hint: r`$c/(2L)$.`, num: 200, tol: 0, why: r`$200/1=200$.` },
      { p: r`A bump starts at $x=0$ with zero velocity and $c=2$. Where is the right-moving copy at $t=3$?`, hint: r`$x=ct$.`, num: 6, tol: 0, why: r`$2\cdot3=6$.` },
    ],
    qs: [
      nq('application', r`$c=300$ m/s, $L=0.75$ m. Frequency (Hz) of the third harmonic?`, 600, 0.5, r`$f_n=nc/(2L)=3\cdot200=600$.`, 'Harmonics'),
      nq('application', r`$u(x,0)=e^{-x^2}$, $u_t(x,0)=0$, $c=1$. Find $u(2,2)$.`, 0.5, 0.001, r`$\tfrac12(e^{-16}+e^{0})\approx0.5$.`, 'D’Alembert'),
      nq('application', r`A string has tension 100 N and density 0.01 kg/m. Find the wave speed (m/s).`, 100, 0.01, r`$\sqrt{100/0.01}=100$.`, 'Wave speed'),
      mc('concept', 'How do the modes of the wave equation differ from those of the heat equation?', [
        ['Wave modes oscillate forever; heat modes decay', 'Correct.'],
        ['Wave modes decay faster', 'They do not decay.'],
        ['They have different spatial shapes', 'Both use sin(nπx/L) for fixed ends.'],
        ['Heat modes oscillate', 'They decay without oscillating.'],
      ], 'Second derivative in time → oscillation; first → decay.', 'Waves vs heat'),
      mc('transfer', 'A guitarist presses a string at its midpoint, halving the vibrating length. What happens to the pitch?', [
        ['It doubles: up one octave', r`Correct: $f_1=c/(2L)$.`],
        ['It halves', 'Shorter strings sound higher.'],
        ['It rises by a factor √2', 'Frequency is inversely proportional to L.'],
        ['It stays the same', 'L changed.'],
      ], 'Frequency ∝ 1/L.', 'Musical strings'),
      mc('interpretation', 'Two strings sound the same note but one sounds brighter. What is different?', [
        ['The brighter one has larger coefficients for higher harmonics', 'Correct: timbre is the mix of modes.'],
        ['It has a different fundamental', 'Same note.'],
        ['Its modes decay', 'Decay is not the difference.'],
        ['Its wave speed is higher', 'With the same length that would change the note.'],
      ], 'Initial shape decides the harmonic mix.', 'Timbre'),
    ],
  },
  {
    id: 'de-u7-7-5',
    title: 'Laplace’s Equation',
    core: r`Steady temperatures, electrostatic potentials and ideal fluid flow satisfy **Laplace’s equation**
$$\Delta u=u_{xx}+u_{yy}=0.$$
Its solutions are called **harmonic** functions. Only boundary values are given (no time).

Key properties:
- **Mean value property**: $u$ at the centre of any disk equals the average of $u$ on its boundary circle.
- **Maximum principle**: a nonconstant harmonic function has its maximum and minimum on the boundary, never inside.
- Hence solutions are **unique** for given boundary values.

**Rectangle** $0<x<a$, $0<y<b$ with $u=0$ on three sides and $u(x,b)=f(x)$: separate $u=X(x)Y(y)$:
$$u=\sum b_n\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}\sin\frac{n\pi x}a,$$
with $b_n$ the sine coefficients of $f$. For a general boundary, add four such problems.

**Disk** of radius $1$ with boundary values $f(\theta)$:
$$u(r,\theta)=\frac{a_0}2+\sum r^n(a_n\cos n\theta+b_n\sin n\theta),$$
using the Fourier coefficients of $f$.`,
    terms: [
      ['Harmonic function', r`A solution of $\Delta u=0$.`],
      ['Mean value property', 'Centre value = average over a surrounding circle.'],
      ['Maximum principle', 'Extremes of a harmonic function lie on the boundary.'],
      ['Dirichlet problem', 'Find u inside from its values on the boundary.'],
    ],
    math: [[r`u(r,\theta)=\frac{a_0}{2}+\sum_{n\ge1}r^n\left(a_n\cos n\theta+b_n\sin n\theta\right)`, 'Disk of radius 1.']],
    example: {
      title: 'A heated edge',
      q: r`On the square $0<x,y<\pi$, $u=0$ on three sides and $u(x,\pi)=\sin x$. Find $u$ and its value at the centre.`,
      a: r`Only $n=1$ appears: $u=\dfrac{\sinh y}{\sinh\pi}\sin x$. At $(\pi/2,\pi/2)$: $\sinh(\pi/2)/\sinh\pi\approx2.301/11.549\approx0.199$.`,
    },
    pitfall: ['A steady temperature can have a hot spot inside the plate with no source there.', 'The maximum principle forbids it: without sources, the hottest point of a steady state is on the boundary.'],
    extension: ['Soap films and membranes', r`A soap film stretched on a gently bent wire takes a shape close to a harmonic function: each point sits at the average height of its neighbours. Numerical solvers use exactly this idea, repeatedly replacing each grid value by the average of its four neighbours.`],
    checks: [
      { p: r`Compute $\Delta(x^2+y^2)$.`, hint: r`$u_{xx}+u_{yy}$.`, num: 4, tol: 0, why: r`$2+2=4$: not harmonic.` },
      { p: r`On the unit circle $u=3+\cos\theta$. What is $u$ at the centre?`, hint: 'Mean value.', num: 3, tol: 0, why: 'The average of 3 + cos θ is 3.' },
    ],
    qs: [
      nq('application', r`In the example, find $u(\pi/2,\pi/2)$.`, 0.1993, 0.001, r`$\sinh(\pi/2)/\sinh(\pi)\approx0.1993$.`, 'Rectangle'),
      nq('application', r`On the unit disk, $u(1,\theta)=1+2\sin\theta$. Find $u$ at $r=0.5$, $\theta=\pi/2$.`, 2, 0.001, r`$u=1+2r\sin\theta=1+2\cdot0.5\cdot1=2$.`, 'Disk'),
      nq('application', r`For which $k$ is $x^3+kxy^2$ harmonic?`, -3, 0, r`$\Delta=6x+2kx=0$ for all $x$ needs $k=-3$.`, 'Harmonic functions'),
      mc('concept', 'Where does a nonconstant harmonic function on a disk reach its maximum?', [
        ['On the boundary circle', 'Correct: maximum principle.'],
        ['At the centre', 'The centre value is only an average.'],
        ['At an interior critical point', 'Interior extremes are impossible.'],
        ['Anywhere', 'The principle restricts it to the boundary.'],
      ], 'Maximum principle.', 'Maximum principle'),
      mc('transfer', 'In a region with no electric charge, which equation does the electric potential satisfy?', [
        ['Laplace’s equation', 'Correct: Gauss’s law with zero charge.'],
        ['The heat equation', 'Nothing evolves in time.'],
        ['The wave equation', 'That describes electromagnetic waves.'],
        ['Poisson’s equation with a source', 'Sources need charge.'],
      ], 'Steady fields without sources are harmonic.', 'Electrostatics'),
      mc('interpretation', 'A grid solver repeatedly replaces each interior value by the average of its four neighbours. Why does this approximate Laplace’s equation?', [
        ['It is a discrete mean value property', 'Correct: u_xx + u_yy ≈ (sum of neighbours − 4u)/h².'],
        ['It solves the heat equation exactly', 'It approximates the steady state.'],
        ['Averaging always gives zero', 'It converges to the harmonic function with those boundary values.'],
        ['It finds the maximum', 'It finds the whole solution.'],
      ], 'Harmonic = equal to the local average.', 'Numerical Laplace'),
    ],
  },
];

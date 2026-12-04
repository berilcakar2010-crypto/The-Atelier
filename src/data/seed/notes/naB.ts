import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Numerical Analysis Units 3–4: interpolation, and numerical differentiation and integration. */
export const naB: NoteSpec[] = [
  {
    id: 'na-u3-3-1',
    title: 'Polynomial Interpolation',
    core: r`Given $n+1$ points $(x_0,y_0),\dots,(x_n,y_n)$ with distinct $x_i$, there is **exactly one** polynomial $p$ of degree at most $n$ with $p(x_i)=y_i$ for every $i$: the **interpolating polynomial**.

**Why.** Writing $p(x)=c_0+c_1x+\dots+c_nx^n$, the conditions form a linear system $Vc=y$ with the **Vandermonde matrix** $V_{ij}=x_i^{\,j}$, whose determinant $\prod_{i<j}(x_j-x_i)$ is non-zero for distinct nodes. Uniqueness also follows directly: two such polynomials differ by a polynomial of degree $\le n$ with $n+1$ roots, which must be zero.

**Example.** Through $(0,1),(1,3),(2,7)$ the interpolant is $p(x)=x^2+x+1$, and $p(3)=13$.

**Error.** If $f$ has $n+1$ continuous derivatives and $p$ interpolates $f$ at the nodes, then for each $x$ there is a $\xi$ in the span of $x$ and the nodes with
$$f(x)-p(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^n(x-x_i).$$
For linear interpolation of $e^x$ between 0 and 1, the error at $x=\tfrac12$ is at most $\frac{e}{2}\cdot\tfrac14\approx0.340$; the actual error, $\tfrac{1+e}{2}-e^{1/2}$, is $0.210$.

**In practice** the monomial coefficients from $V$ are badly conditioned for many nodes, so the Lagrange and Newton forms of the next topic are used to evaluate $p$.`,
    terms: [
      ['Interpolating polynomial', 'The polynomial of degree ≤ n through n + 1 given points.'],
      ['Nodes', 'The x-values x₀, …, x_n of the data.'],
      ['Vandermonde matrix', 'The matrix with entries x_i^j whose system gives the monomial coefficients.'],
      ['Interpolation error', 'f(x) − p(x) = f^(n+1)(ξ)/(n+1)! · Π(x − x_i).'],
      ['Extrapolation', 'Evaluating the interpolant outside the range of the nodes, where the error grows quickly.'],
    ],
    math: [
      [r`f(x)-p(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^n(x-x_i)`, 'Interpolation error.'],
      [r`\det V=\prod_{i<j}(x_j-x_i)`, 'The Vandermonde determinant.'],
    ],
    example: {
      title: 'A parabola through three points',
      q: r`Find the polynomial of degree $\le2$ through $(-1,2),(0,1),(1,2)$ and evaluate it at 2.`,
      a: r`Symmetry suggests $p(x)=ax^2+1$; $p(1)=2$ gives $a=1$. So $p(x)=x^2+1$ and $p(2)=5$.`,
    },
    pitfall: ['“A higher-degree interpolant is always more accurate.”', 'Not on equispaced nodes: the product Π(x − x_i) and the derivatives can grow, and the error near the ends can explode (Runge’s phenomenon).'],
    extension: ['Hermite interpolation', 'Matching derivatives as well as values at the nodes gives Hermite interpolation; cubic Hermite pieces underlie many animation curves.'],
    checks: [
      { p: 'The interpolant through (0, 1), (1, 3), (2, 7) is x² + x + 1. What is p(3)?', hint: 'Substitute.', num: 13, tol: 0, why: '9 + 3 + 1 = 13.' },
      { p: 'Interpolate e^x linearly between x = 0 and x = 1. What is the interpolant at x = 0.5?', hint: 'The average of e⁰ and e¹.', num: 1.8591, tol: 0.0005, why: r`$(1+e)/2=1.8591$.` },
    ],
    qs: [
      nq('application', 'The polynomial of degree ≤ 2 through (−1, 2), (0, 1), (1, 2) is evaluated at x = 2. What is p(2)?', 5, 0, r`$p(x)=x^2+1$.`, 'Interpolants'),
      nq('application', 'What is the largest possible degree of the interpolant through 6 points?', 5, 0, 'n + 1 points give degree ≤ n.', 'Degree'),
      nq('application', 'Bound the error of linear interpolation of e^x on [0, 1] at x = 0.5 by max|f″|/2 · |(x − 0)(x − 1)|.', 0.3398, 0.0005, r`$\frac e2\cdot\frac14=0.3398$.`, 'Error bound'),
      mc('concept', 'Why is the interpolating polynomial unique?', [
        ['Two of them would differ by a degree-≤ n polynomial with n + 1 roots, hence by zero', 'Correct.'],
        ['Because polynomials are smooth', 'Smoothness does not give uniqueness.'],
        ['Because the nodes are equally spaced', 'Any distinct nodes work.'],
        ['It is not unique', 'For degree ≤ n it is.'],
      ], 'A non-zero polynomial of degree ≤ n has at most n roots.', 'Uniqueness'),
      mc('transfer', 'A table gives a function at x = 0, 1, …, 5. A user interpolates with degree 5 and evaluates at x = 9. What is the risk?', [
        ['Extrapolation far outside the nodes, where the error factor Π(x − x_i) is huge', 'Correct.'],
        ['None: the interpolant is exact at the nodes', 'Exactness at nodes says nothing at x = 9.'],
        ['The degree is too low', 'Higher degree makes extrapolation worse.'],
        ['The Vandermonde matrix is singular', 'It is invertible for distinct nodes.'],
      ], 'At x = 9, Π(9 − x_i) = 9·8·7·6·5·4 = 60480.', 'Extrapolation'),
      mc('interpretation', 'The error formula contains f^(n+1)(ξ)/(n+1)!. What does it say about interpolating a polynomial of degree n?', [
        ['The error is zero: the interpolant is the polynomial itself', 'Correct.'],
        ['The error is largest for polynomials', 'Their (n+1)th derivative vanishes.'],
        ['Nothing', 'It shows the error is zero.'],
        ['The error is constant', 'It is zero.'],
      ], 'Polynomials of degree ≤ n are reproduced exactly.', 'Error formula'),
    ],
  },
  {
    id: 'na-u3-3-2',
    title: 'Lagrange and Newton Forms',
    core: r`The same interpolant can be written in forms that are easier to build and evaluate.

**Lagrange form.** The basis polynomials
$$L_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}$$
equal 1 at $x_i$ and 0 at the other nodes, so $p(x)=\sum_iy_iL_i(x)$. They always sum to 1. For nodes $0,1,2$: $L_1(0.5)=\frac{0.5\cdot(-1.5)}{1\cdot(-1)}=0.75$ and $L_2(3)=\frac{3\cdot2}{2\cdot1}=3$.

**Newton form and divided differences.** Define
$$f[x_i]=y_i,\qquad f[x_i,\dots,x_{i+k}]=\frac{f[x_{i+1},\dots,x_{i+k}]-f[x_i,\dots,x_{i+k-1}]}{x_{i+k}-x_i}.$$
Then
$$p(x)=f[x_0]+f[x_0,x_1](x-x_0)+f[x_0,x_1,x_2](x-x_0)(x-x_1)+\cdots$$

**Example.** For $(0,1),(1,3),(2,7)$: $f[0,1]=2$, $f[1,2]=4$, $f[0,1,2]=\frac{4-2}{2-0}=1$, so $p(x)=1+2x+x(x-1)=x^2+x+1$.

**Why two forms.** Adding a node adds **one term** to the Newton form and leaves the others alone; if the new point already lies on $p$, the new divided difference is 0. The Lagrange form, in its **barycentric** version, is the stable way to evaluate at many points. Divided differences also approximate derivatives: $f[x_0,\dots,x_k]=f^{(k)}(\xi)/k!$.`,
    terms: [
      ['Lagrange basis polynomial', 'L_i(x), equal to 1 at x_i and 0 at the other nodes.'],
      ['Divided difference', 'f[x_i, …, x_{i+k}], defined recursively from the data.'],
      ['Newton form', 'p(x) = Σ f[x₀, …, x_k] Π_{j<k}(x − x_j).'],
      ['Barycentric formula', 'A rearranged Lagrange form that evaluates the interpolant stably in O(n) per point.'],
      ['Divided-difference table', 'The triangular table of divided differences built column by column.'],
    ],
    math: [
      [r`L_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}`, 'Lagrange basis.'],
      [r`f[x_0,\dots,x_k]=\frac{f^{(k)}(\xi)}{k!}`, 'Divided differences and derivatives.'],
    ],
    example: {
      title: 'A divided-difference table',
      q: r`Data $(1,2),(3,8),(4,14)$. Find $f[1,3]$, $f[3,4]$ and $f[1,3,4]$.`,
      a: r`$f[1,3]=6/2=3$, $f[3,4]=6/1=6$, $f[1,3,4]=(6-3)/(4-1)=1$. So $p(x)=2+3(x-1)+(x-1)(x-3)$.`,
    },
    pitfall: ['“Lagrange and Newton forms give different polynomials.”', 'They are two ways of writing the same unique interpolant; only the cost and stability of computing it differ.'],
    extension: ['Neville’s algorithm', 'Neville’s scheme evaluates the interpolant at one point by repeated linear interpolation, without ever forming coefficients.'],
    checks: [
      { p: 'For (0, 1), (1, 3), (2, 7), what is f[0, 1, 2]?', hint: 'f[0,1] = 2, f[1,2] = 4.', num: 1, tol: 0, why: '(4 − 2)/(2 − 0) = 1.' },
      { p: 'For nodes 0, 1, 2, what is L₁(0.5)?', hint: r`$\frac{(x-0)(x-2)}{(1-0)(1-2)}$.`, num: 0.75, tol: 0.0001, why: r`$\frac{0.5\cdot(-1.5)}{-1}=0.75$.` },
    ],
    qs: [
      nq('application', 'Data (1, 2), (3, 8), (4, 14). What is f[1, 3, 4]?', 1, 0, r`$(6-3)/(4-1)=1$.`, 'Divided differences'),
      nq('application', 'The point (3, 13) is added to (0, 1), (1, 3), (2, 7). What is the new divided difference f[0, 1, 2, 3]?', 0, 0, r`$(3,13)$ already lies on $x^2+x+1$.`, 'Adding nodes'),
      nq('application', 'For nodes 0, 1, 2, what is L₂(3)?', 3, 0, r`$\frac{3\cdot2}{2\cdot1}=3$.`, 'Lagrange basis'),
      mc('concept', 'Why does adding a node change only one term of the Newton form?', [
        ['The earlier terms already interpolate the earlier nodes, and the new term vanishes there', 'Correct.'],
        ['Because divided differences never change', 'Only the new one is added.'],
        ['Because the Newton form ignores old nodes', 'It uses all of them.'],
        ['It changes every term', 'The earlier coefficients stay.'],
      ], 'The new term has the factor Π(x − x_j) over the old nodes.', 'Newton form'),
      mc('transfer', 'Measurements arrive one at a time and the interpolant must be updated after each. Which form is convenient?', [
        ['The Newton form: append one divided difference per new point', 'Correct.'],
        ['The monomial form: re-solve the Vandermonde system', 'Costly and ill-conditioned.'],
        ['The plain Lagrange form: every basis polynomial changes', 'All L_i change.'],
        ['None can be updated', 'Newton’s can.'],
      ], 'Divided-difference tables grow by one diagonal.', 'Updating'),
      mc('interpretation', 'All third divided differences of a data table are 2. What does that suggest?', [
        ['The data come from a cubic with leading coefficient 2', 'Correct: f[…] = f‴/3! = 2.'],
        ['The data are linear', 'Then second differences would vanish.'],
        ['The leading coefficient is 12', 'f‴ = 12, but the coefficient is 12/3! = 2.'],
        ['Nothing', 'Constant k-th differences mean degree k.'],
      ], 'Divided differences of order k approximate f^(k)/k!.', 'Reading tables'),
    ],
  },
  {
    id: 'na-u3-3-3',
    title: 'Splines',
    core: r`Instead of one high-degree polynomial, a **spline** uses low-degree pieces joined smoothly. A **cubic spline** $S$ on nodes $x_0<\dots<x_n$ is a cubic on each interval, with $S$, $S'$ and $S''$ continuous at the interior nodes.

**Counting.** $n$ cubics have $4n$ coefficients. Interpolation gives $2n$ conditions, continuity of $S'$ and $S''$ gives $2(n-1)$, so two conditions remain. A **natural** spline sets $S''(x_0)=S''(x_n)=0$; a **clamped** spline prescribes $S'$ at the ends; **not-a-knot** makes the third derivative continuous at $x_1$ and $x_{n-1}$.

**Computing it.** With $M_i=S''(x_i)$ and equal spacing $h$, the conditions reduce to a **tridiagonal** system
$$M_{i-1}+4M_i+M_{i+1}=\frac{6}{h^2}\,(y_{i-1}-2y_i+y_{i+1}),$$
solved in $O(n)$ operations.

**Example.** Natural spline through $(0,0),(1,1),(2,0)$: $M_0=M_2=0$, so $4M_1=-12$ and $M_1=-3$. On $[0,1]$, $S(x)=1.5x-0.5x^3$, so $S(0.5)=0.6875$ and $S'(0)=1.5$.

**Accuracy.** For smooth $f$ and suitable end conditions the error is $O(h^4)$: halving the spacing cuts it about 16-fold. Piecewise linear interpolation is $O(h^2)$. Splines avoid Runge’s oscillations because each piece is cubic, whatever $n$.`,
    terms: [
      ['Spline', 'A piecewise polynomial with continuity conditions at the joins (knots).'],
      ['Cubic spline', 'Piecewise cubic with continuous first and second derivatives.'],
      ['Natural spline', 'A cubic spline with zero second derivative at both ends.'],
      ['Clamped spline', 'A cubic spline with prescribed end slopes.'],
      ['Tridiagonal system', 'A linear system with non-zeros only on three diagonals, solvable in O(n).'],
    ],
    math: [
      [r`M_{i-1}+4M_i+M_{i+1}=\frac{6}{h^2}(y_{i-1}-2y_i+y_{i+1})`, 'Equations for the second derivatives (equal spacing).'],
      [r`\|f-S\|_\infty=O(h^4)`, 'Accuracy of cubic splines.'],
    ],
    example: {
      title: 'A tent made smooth',
      q: r`Find the natural cubic spline through $(0,0),(1,1),(2,0)$ on $[0,1]$.`,
      a: r`$M_1=-3$. On $[0,1]$: $S(x)=M_1\frac{x^3}{6}+\big(y_1-\frac{M_1}{6}\big)x=-\tfrac12x^3+\tfrac32x$. Check: $S(1)=1$, $S''(0)=0$.`,
    },
    pitfall: ['“A natural spline is the most accurate choice of end condition.”', 'Forcing S″ = 0 at the ends is wrong when f″ is not zero there, and the error near the ends drops to O(h²). Clamped or not-a-knot conditions keep O(h⁴).'],
    extension: ['Minimum curvature', 'Among all C² interpolants, the natural cubic spline minimises ∫(S″)², the bending energy of a thin elastic beam: the draughtsman’s spline it is named after.'],
    checks: [
      { p: 'Natural spline through (0, 0), (1, 1), (2, 0). What is M₁ = S″(1)?', hint: r`$4M_1=6(0-2+0)$.`, num: -3, tol: 0, why: r`$M_1=-12/4=-3$.` },
      { p: 'For the same spline, what is S(0.5)?', hint: r`$S(x)=1.5x-0.5x^3$.`, num: 0.6875, tol: 0.0001, why: r`$0.75-0.0625=0.6875$.` },
    ],
    qs: [
      nq('application', 'A cubic spline has 4 intervals. How many coefficients do its pieces have in total?', 16, 0, 'Four per cubic.', 'Counting conditions'),
      nq('application', 'A cubic spline’s error is O(h⁴). By what factor does it shrink when h is halved?', 16, 0, r`$2^4=16$.`, 'Accuracy'),
      nq('application', 'For the natural spline through (0, 0), (1, 1), (2, 0), what is S′(0)?', 1.5, 0.0001, r`$S'(x)=1.5-1.5x^2$.`, 'Natural splines'),
      mc('concept', 'Why does a cubic spline need two extra conditions?', [
        ['Interpolation and smoothness give 4n − 2 conditions for 4n unknowns', 'Correct.'],
        ['To make it pass through the data', 'Interpolation is already counted.'],
        ['To make it a polynomial', 'It is piecewise.'],
        ['It does not need them', 'Without them the system is underdetermined.'],
      ], '2n + 2(n − 1) = 4n − 2.', 'End conditions'),
      mc('transfer', 'A font designer needs smooth curves through dozens of points without wiggles. Which tool fits?', [
        ['A cubic spline', 'Correct: low degree, smooth, no Runge oscillation.'],
        ['One polynomial of degree 40', 'It would oscillate wildly.'],
        ['Piecewise constant interpolation', 'Not even continuous.'],
        ['A Taylor polynomial', 'It uses one point only.'],
      ], 'Splines are standard in graphics and design.', 'Applications'),
      mc('interpretation', 'A spline interpolant is accurate in the middle but its error near the ends shrinks only 4-fold when h halves. What is the likely cause?', [
        ['Natural end conditions where f″ is not zero', 'Correct.'],
        ['Round-off error', 'It would not scale like h².'],
        ['The tridiagonal solver is wrong', 'Then the interior would fail too.'],
        ['Splines are only O(h²)', 'They are O(h⁴) with good end conditions.'],
      ], 'Wrong end conditions spoil accuracy near the ends.', 'End effects'),
    ],
  },
  {
    id: 'na-u3-3-4',
    title: 'Runge’s Phenomenon',
    core: r`Interpolating the smooth function
$$f(x)=\frac{1}{1+25x^2}\quad\text{on }[-1,1]$$
at **equally spaced** nodes gets worse as the degree rises: the interpolants oscillate wildly near $\pm1$. The maximum error is about $0.44$ for degree 4, $1.9$ for degree 10 and $59.8$ for degree 20. This is **Runge’s phenomenon**.

**Why.** In the error formula $\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod(x-x_i)$, the derivatives of $f$ grow quickly (it has complex poles at $\pm i/5$, close to the interval), and for equispaced nodes the **node polynomial** $\prod(x-x_i)$ is far larger near the ends than in the middle.

**Chebyshev nodes.** Clustering the nodes towards the ends,
$$x_k=\cos\frac{(2k+1)\pi}{2(n+1)},\qquad k=0,\dots,n,$$
minimises $\max_{[-1,1]}\left|\prod(x-x_k)\right|$, which then equals $2^{-n}$. For the Runge function the errors fall to about $0.11$ at degree 10 and $0.015$ at degree 20, and keep falling geometrically for any function analytic near the interval.

**Lebesgue constant.** How much an interpolation scheme can amplify data errors is measured by its Lebesgue constant: it grows like $2^n$ for equispaced nodes but only like $\frac{2}{\pi}\ln n$ for Chebyshev nodes.

**Lesson.** For many points, either use Chebyshev-type nodes (when you can choose them) or splines (when the data are fixed).`,
    terms: [
      ['Runge’s phenomenon', 'Growing oscillations of high-degree interpolants at equispaced nodes near the interval ends.'],
      ['Runge function', '1/(1 + 25x²), the standard example.'],
      ['Chebyshev nodes', 'cos((2k + 1)π/(2n + 2)), clustered near ±1.'],
      ['Node polynomial', 'Π(x − x_k), the factor in the interpolation error.'],
      ['Lebesgue constant', 'The maximum amplification of data errors by the interpolation operator.'],
    ],
    math: [
      [r`x_k=\cos\frac{(2k+1)\pi}{2(n+1)}`, 'Chebyshev nodes.'],
      [r`\max_{[-1,1]}\Big|\prod_{k=0}^n(x-x_k)\Big|=2^{-n}`, 'Their node polynomial.'],
    ],
    example: {
      title: 'Three Chebyshev nodes',
      q: r`Find the Chebyshev nodes for $n=2$ (three nodes).`,
      a: r`$\cos\frac{\pi}{6}=0.8660$, $\cos\frac{\pi}{2}=0$, $\cos\frac{5\pi}{6}=-0.8660$; the node polynomial $x^3-\tfrac34x$ has maximum $\tfrac14=2^{-2}$.`,
    },
    pitfall: ['“Runge’s phenomenon is caused by round-off error.”', 'It happens in exact arithmetic; it comes from the equispaced node polynomial and the function’s nearby complex singularities.'],
    extension: ['Chebfun', 'The Chebfun system represents functions by Chebyshev interpolants of adaptively chosen degree, computing with them to about 15 digits.'],
    checks: [
      { p: 'What is the largest of three Chebyshev nodes, cos(π/6)?', hint: r`$\sqrt3/2$.`, num: 0.866, tol: 0.0005, why: r`$\cos(\pi/6)=0.8660$.` },
      { p: 'What is the Runge function 1/(1 + 25x²) at x = 1?', hint: 'Substitute.', num: 0.03846, tol: 0.00001, why: '1/26 = 0.03846.' },
    ],
    qs: [
      nq('application', 'What is the maximum of |Π(x − x_k)| on [−1, 1] for 4 Chebyshev nodes (n = 3)?', 0.125, 0.0001, r`$2^{-3}=0.125$.`, 'Chebyshev nodes'),
      nq('application', 'What is the maximum error on [−1, 1] of the degree-10 interpolant of the Runge function at equispaced nodes (two decimals)?', 1.92, 0.01, 'Computed on a fine grid: about 1.916, near x = ±0.94.', 'Runge’s phenomenon'),
      nq('application', 'What is the maximum error of the degree-10 interpolant of the Runge function at Chebyshev nodes (three decimals)?', 0.109, 0.001, 'Computed on a fine grid: about 0.109.', 'Chebyshev interpolation'),
      mc('concept', 'Why do Chebyshev nodes help?', [
        ['They make the node polynomial small and even across the interval', 'Correct.'],
        ['They reduce the degree', 'The degree is the same.'],
        ['They avoid round-off', 'The effect is not about round-off.'],
        ['They make f smoother', 'f is unchanged.'],
      ], 'Clustering near the ends shrinks Π(x − x_k) where equispaced nodes leave it large.', 'Node placement'),
      mc('transfer', 'Sensor readings come at fixed, equally spaced times and a smooth curve is needed through all 50 of them. What is the best approach?', [
        ['A cubic spline', 'Correct: the nodes cannot be moved, so avoid one high-degree polynomial.'],
        ['A degree-49 polynomial', 'Runge’s phenomenon.'],
        ['Move the sensors to Chebyshev times afterwards', 'The data are already fixed.'],
        ['Linear extrapolation', 'Not an interpolant through all points.'],
      ], 'With fixed equispaced data, use piecewise methods.', 'Choosing methods'),
      mc('interpretation', 'An equispaced interpolant of a smooth function is excellent at x = 0 but wrong by 50 near x = 0.97. What does that show?', [
        ['Runge’s phenomenon: the error concentrates near the ends', 'Correct.'],
        ['A coding error at x = 0.97', 'This is the expected behaviour.'],
        ['The function is discontinuous', 'Runge’s function is smooth.'],
        ['Too few nodes', 'Adding equispaced nodes makes it worse.'],
      ], 'Equispaced node polynomials are largest near the ends.', 'Diagnosing'),
    ],
  },
  {
    id: 'na-u4-4-1',
    title: 'Finite Differences',
    core: r`Taylor’s theorem turns values of $f$ into estimates of its derivatives.

**Forward difference.** $f(x+h)=f(x)+hf'(x)+\tfrac{h^2}{2}f''(\xi)$ gives
$$f'(x)\approx\frac{f(x+h)-f(x)}{h},\qquad\text{error}=-\tfrac h2f''(\xi)=O(h).$$

**Central difference.** Subtracting the expansions of $f(x\pm h)$ cancels the even terms:
$$f'(x)\approx\frac{f(x+h)-f(x-h)}{2h},\qquad\text{error}=-\tfrac{h^2}{6}f'''(\xi)=O(h^2).$$

**Second derivative.** Adding them gives
$$f''(x)\approx\frac{f(x+h)-2f(x)+f(x-h)}{h^2},\qquad\text{error }O(h^2),$$
exact for cubics.

**Example.** For $f(x)=x^3$ at $x=1$ with $h=0.1$: forward $3.31$, central $3.01$ (true $3$); the second difference gives exactly $6$.

**Order in practice.** An $O(h^p)$ formula’s error falls by $2^p$ when $h$ halves: forward halves, central quarters, the five-point formula
$$\frac{-f(x+2h)+8f(x+h)-8f(x-h)+f(x-2h)}{12h}$$
falls 16-fold. Round-off limits all of them, so $h$ cannot be taken arbitrarily small.

**Data.** For tabulated values with spacing $h$, use the central formula at interior points and one-sided formulas at the ends.`,
    terms: [
      ['Forward difference', '(f(x + h) − f(x))/h, first-order accurate.'],
      ['Central difference', '(f(x + h) − f(x − h))/2h, second-order accurate.'],
      ['Second difference', '(f(x + h) − 2f(x) + f(x − h))/h², approximating f″.'],
      ['Order of accuracy', 'The exponent p in an O(h^p) error.'],
      ['Stencil', 'The set of points a difference formula uses.'],
    ],
    math: [
      [r`\frac{f(x+h)-f(x-h)}{2h}=f'(x)+\frac{h^2}{6}f'''(x)+O(h^4)`, 'Central difference.'],
      [r`\frac{f(x+h)-2f(x)+f(x-h)}{h^2}=f''(x)+O(h^2)`, 'Second difference.'],
    ],
    example: {
      title: 'From a table',
      q: r`$f(1.0)=2.0$, $f(1.2)=2.6$, $f(1.4)=3.4$. Estimate $f'(1.2)$.`,
      a: r`Central difference: $(3.4-2.0)/0.4=3.5$.`,
    },
    pitfall: ['“The central difference needs f at x.”', 'It uses only x ± h; f(x) cancels out. It is the second derivative formula that uses f(x).'],
    extension: ['Automatic differentiation', 'Automatic differentiation propagates exact derivatives through a program’s operations, avoiding both truncation and cancellation; it powers machine-learning frameworks.'],
    checks: [
      { p: 'Central difference for f = x³ at x = 1 with h = 0.1?', hint: '(1.331 − 0.729)/0.2.', num: 3.01, tol: 0.0001, why: r`$0.602/0.2=3.01$.` },
      { p: 'Forward difference for f = x³ at x = 1 with h = 0.1?', hint: '(1.331 − 1)/0.1.', num: 3.31, tol: 0.0001, why: r`$0.331/0.1=3.31$.` },
    ],
    qs: [
      nq('application', 'Second difference for f = x³ at x = 1 with h = 0.1?', 6, 0.0001, r`$(1.331-2+0.729)/0.01=6$, exact for cubics.`, 'Second derivative'),
      nq('application', 'What is the error of the central difference for e^x at 0 with h = 0.1 (sinh(0.1)/0.1 − 1), × 10³?', 1.668, 0.001, r`$\sinh(0.1)/0.1-1=0.001668$.`, 'Central difference'),
      nq('application', 'f(1.0) = 2.0, f(1.2) = 2.6, f(1.4) = 3.4. What is the central-difference estimate of f′(1.2)?', 3.5, 0.0001, r`$1.4/0.4=3.5$.`, 'Tabulated data'),
      mc('concept', 'Why is the central difference more accurate than the forward difference?', [
        ['The symmetric stencil cancels the h² term of the Taylor series', 'Correct.'],
        ['It uses more round-off', 'Round-off is not the reason.'],
        ['It uses a smaller h', 'With the same h it is still better.'],
        ['It uses f(x)', 'It does not use f(x).'],
      ], 'Odd-even cancellation leaves an O(h²) error.', 'Order of accuracy'),
      mc('transfer', 'A velocity is estimated from GPS positions recorded every second. Which estimate at an interior time is better?', [
        ['(x(t + 1) − x(t − 1))/2', 'Correct: central, second-order.'],
        ['(x(t + 1) − x(t))/1', 'Forward, first-order.'],
        ['x(t)/t', 'Not a derivative.'],
        ['(x(t + 1) + x(t − 1))/2', 'That is an average position.'],
      ], 'Use central differences where data on both sides exist.', 'Applications'),
      mc('interpretation', 'Halving h reduces a difference formula’s error from 4 × 10⁻⁴ to 1 × 10⁻⁴. What is its order?', [
        ['2', 'Correct: a 4-fold drop.'],
        ['1', 'That would halve the error.'],
        ['4', 'That would be a 16-fold drop.'],
        ['0.5', 'Not consistent with the data.'],
      ], 'Ratio 2^p = 4 gives p = 2.', 'Empirical order'),
    ],
  },
  {
    id: 'na-u4-4-2',
    title: 'Trapezoidal and Simpson’s Rules',
    core: r`**Newton–Cotes rules** integrate an interpolating polynomial on equally spaced points.

**Trapezoidal rule.** With $n$ subintervals of width $h=(b-a)/n$,
$$T_n=h\Big(\tfrac12f_0+f_1+\dots+f_{n-1}+\tfrac12f_n\Big),\qquad\int_a^bf-T_n=-\frac{(b-a)h^2}{12}f''(\xi).$$
It is exact for straight lines and second-order accurate.

**Simpson’s rule.** For even $n$, fitting parabolas through pairs of subintervals gives
$$S_n=\frac h3\Big(f_0+4f_1+2f_2+4f_3+\dots+4f_{n-1}+f_n\Big),\qquad\text{error}=-\frac{(b-a)h^4}{180}f^{(4)}(\xi).$$
Its symmetry makes it exact for **cubics**, one degree more than the parabolas it uses.

**Examples.**
- $\int_0^1x^2\,dx=\tfrac13$: $T_2=0.375$, $S_2=\tfrac13$ exactly.
- $\int_0^\pi\sin x\,dx=2$: $T_2=\tfrac\pi2\approx1.5708$, $S_2=\tfrac{2\pi}{3}\approx2.0944$.
- $\int_0^1e^x\,dx=e-1=1.71828$: $T_4=1.72722$.

**Rates.** Halving $h$ cuts the trapezoidal error by about 4 and Simpson’s by about 16. For smooth **periodic** functions over a full period the trapezoidal rule is far better than this: its error falls exponentially.`,
    terms: [
      ['Newton–Cotes rule', 'A quadrature rule from integrating an interpolant on equally spaced nodes.'],
      ['Composite rule', 'A simple rule applied on each of many subintervals.'],
      ['Trapezoidal rule', 'Integrate the piecewise linear interpolant; error O(h²).'],
      ['Simpson’s rule', 'Integrate piecewise quadratics; weights 1, 4, 2, 4, …, 1 times h/3; error O(h⁴).'],
      ['Degree of exactness', 'The highest degree of polynomial a rule integrates exactly.'],
    ],
    math: [
      [r`T_n=h\big(\tfrac12f_0+f_1+\dots+\tfrac12f_n\big)`, 'Composite trapezoidal rule.'],
      [r`S_n=\tfrac h3\big(f_0+4f_1+2f_2+\dots+4f_{n-1}+f_n\big)`, 'Composite Simpson’s rule.'],
    ],
    example: {
      title: 'Both rules on x²',
      q: r`Approximate $\int_0^1x^2\,dx$ with $n=2$ by both rules.`,
      a: r`$h=0.5$, values $0,0.25,1$. $T_2=0.5(0+0.25+0.5)=0.375$; $S_2=\frac{0.5}{3}(0+1+1)=\tfrac13$, exact.`,
    },
    pitfall: ['“Simpson’s rule works with any number of subintervals.”', 'The composite rule pairs subintervals, so n must be even.'],
    extension: ['Euler–Maclaurin formula', 'The trapezoidal error expands in even powers of h with coefficients from derivatives at the ends; for periodic functions they all cancel, which explains its spectacular accuracy there.'],
    checks: [
      { p: 'Trapezoidal rule with n = 2 for ∫₀¹ x² dx?', hint: 'h = 0.5.', num: 0.375, tol: 0.0001, why: r`$0.5(0+0.25+0.5)=0.375$.` },
      { p: 'Simpson’s rule with n = 2 for ∫₀¹ x² dx?', hint: r`$\frac h3(f_0+4f_1+f_2)$.`, num: 0.3333, tol: 0.0001, why: 'Exact: 1/3.' },
    ],
    qs: [
      nq('application', 'Trapezoidal rule with n = 2 for ∫₀^π sin x dx?', 1.5708, 0.0001, r`$\frac\pi2(0+1+0)=\pi/2$.`, 'Trapezoidal rule'),
      nq('application', 'Simpson’s rule with n = 2 for ∫₀^π sin x dx?', 2.0944, 0.0001, r`$\frac{\pi}{6}(0+4+0)=2\pi/3$.`, 'Simpson’s rule'),
      nq('application', 'Trapezoidal rule with n = 4 for ∫₀¹ e^x dx?', 1.7272, 0.0001, r`$0.25(0.5+e^{0.25}+e^{0.5}+e^{0.75}+e/2)=1.72722$.`, 'Composite rules'),
      mc('concept', 'Why is Simpson’s rule exact for cubics even though it fits parabolas?', [
        ['By symmetry the cubic term’s error integrates to zero on each pair', 'Correct.'],
        ['It secretly fits cubics', 'It fits parabolas.'],
        ['Because h is small', 'Exactness does not depend on h.'],
        ['It is not exact for cubics', 'It is.'],
      ], 'The odd term (x − m)³ integrates to zero over a symmetric pair.', 'Degree of exactness'),
      mc('transfer', 'A data logger records power every minute for an hour (61 readings). Which rule gives the energy most accurately, if the power varies smoothly?', [
        ['Simpson’s rule with n = 60', 'Correct: n is even and the error is O(h⁴).'],
        ['Simpson’s rule with n = 61', 'n must be even; there are 60 intervals.'],
        ['The left-endpoint sum', 'Only first-order.'],
        ['Simpson’s rule cannot be used on data', 'It can, with equal spacing.'],
      ], 'Sixty equal intervals suit composite Simpson.', 'Applications'),
      mc('interpretation', 'Doubling n cuts a rule’s error from 1.6 × 10⁻³ to 1.0 × 10⁻⁴. Which rule is it likely to be?', [
        ['Simpson’s rule (16-fold drop)', 'Correct.'],
        ['The trapezoidal rule', 'That gives a 4-fold drop.'],
        ['The midpoint rule', 'Also 4-fold.'],
        ['A left-endpoint sum', '2-fold.'],
      ], '16 = 2⁴ points to fourth order.', 'Empirical order'),
    ],
  },
  {
    id: 'na-u4-4-3',
    title: 'Gaussian Quadrature',
    core: r`Newton–Cotes rules fix the nodes and choose the weights. **Gaussian quadrature** chooses both. With $n$ nodes and $n$ weights there are $2n$ free parameters, enough to integrate all polynomials of degree up to $2n-1$ exactly:
$$\int_{-1}^1f(x)\,dx\approx\sum_{i=1}^nw_if(x_i).$$

**The nodes** are the roots of the Legendre polynomial $P_n$, and the weights are positive.
- $n=1$: node 0, weight 2 (the midpoint rule).
- $n=2$: nodes $\pm1/\sqrt3\approx\pm0.57735$, weights 1.
- $n=3$: nodes $0,\pm\sqrt{3/5}$, weights $\tfrac89,\tfrac59,\tfrac59$.

**Example.** The two-point rule gives $\int_{-1}^1x^2=2\cdot\tfrac13=\tfrac23$ exactly, but $\int_{-1}^1x^4\approx2\cdot\tfrac19=0.2222$ instead of $0.4$: degree 4 is beyond $2n-1=3$.

**Other intervals.** Map $[a,b]$ to $[-1,1]$ by $x=\frac{a+b}{2}+\frac{b-a}{2}t$, multiplying the weights by $\frac{b-a}{2}$. For $\int_0^1e^x\,dx$ the two-point rule gives $\tfrac12\big(e^{0.2113}+e^{0.7887}\big)=1.71790$, against $1.71828$: two evaluations, error $4\times10^{-4}$.

**Why it works so well.** For smooth $f$ the error falls faster than any power of $n$, and the positive weights make the rules stable. The cost is that the nodes change with $n$ (they are not nested), which Gauss–Kronrod rules fix for error estimation.`,
    terms: [
      ['Gaussian quadrature', 'A rule with optimally chosen nodes and weights, exact to degree 2n − 1.'],
      ['Legendre polynomials', 'Orthogonal polynomials on [−1, 1]; their roots are the Gauss nodes.'],
      ['Weights', 'The coefficients w_i multiplying f(x_i).'],
      ['Change of interval', 'x = (a + b)/2 + (b − a)t/2, with weights scaled by (b − a)/2.'],
      ['Gauss–Kronrod rule', 'An extension that reuses Gauss nodes and adds new ones to estimate the error.'],
    ],
    math: [
      [r`\int_{-1}^1f\approx f\!\left(-\tfrac1{\sqrt3}\right)+f\!\left(\tfrac1{\sqrt3}\right)`, 'Two-point Gauss rule.'],
      [r`\text{degree of exactness}=2n-1`, 'For n Gauss points.'],
    ],
    example: {
      title: 'Three points',
      q: r`Use the three-point rule on $\int_{-1}^1x^4\,dx$.`,
      a: r`$\tfrac59\cdot\big(\tfrac35\big)^2\cdot2=\tfrac59\cdot\tfrac{18}{25}=0.4$, exact, since $4\le2\cdot3-1=5$.`,
    },
    pitfall: ['“Gauss rules use equally spaced nodes.”', 'The nodes are Legendre roots, clustered towards the ends; that freedom is what doubles the degree of exactness.'],
    extension: ['Golub–Welsch algorithm', 'Gauss nodes and weights come from the eigenvalues and eigenvectors of a symmetric tridiagonal matrix built from the orthogonal polynomials’ recurrence.'],
    checks: [
      { p: 'Two-point Gauss rule on ∫₋₁¹ x² dx?', hint: r`$2\cdot(1/\sqrt3)^2$.`, num: 0.6667, tol: 0.0001, why: 'Exact: 2/3.' },
      { p: 'Two-point Gauss rule on ∫₋₁¹ x⁴ dx?', hint: r`$2\cdot(1/3)^2$.`, num: 0.2222, tol: 0.0001, why: '2/9; the true value is 0.4.' },
    ],
    qs: [
      nq('application', 'What is the highest polynomial degree the 3-point Gauss rule integrates exactly?', 5, 0, r`$2n-1=5$.`, 'Degree of exactness'),
      nq('application', 'Two-point Gauss rule for ∫₀¹ e^x dx (mapped to [0, 1])?', 1.7179, 0.0001, r`$\tfrac12\big(e^{0.21132}+e^{0.78868}\big)=1.71790$.`, 'Change of interval'),
      nq('application', 'What is the centre weight of the 3-point Gauss rule on [−1, 1]?', 0.8889, 0.0001, '8/9.', 'Gauss weights'),
      mc('concept', 'Why can n Gauss points integrate polynomials of degree 2n − 1 exactly?', [
        ['Choosing n nodes and n weights gives 2n free parameters', 'Correct.'],
        ['Because the nodes are equally spaced', 'They are not.'],
        ['Because the weights are all 1', 'Only for n = 2.'],
        ['They integrate degree n only', 'They reach 2n − 1.'],
      ], '2n parameters match the 2n monomials 1, x, …, x^(2n−1).', 'Gaussian quadrature'),
      mc('transfer', 'Each evaluation of an integrand costs a finite-element solve. The integrand is smooth. Which rule gives the most accuracy for five evaluations?', [
        ['Five-point Gauss–Legendre', 'Correct: exact to degree 9.'],
        ['Five-point trapezoidal', 'Exact only for lines.'],
        ['Simpson with four intervals', 'Exact to degree 3.'],
        ['Random sampling', 'Converges slowly.'],
      ], 'Gauss rules maximise accuracy per evaluation for smooth integrands.', 'Efficiency'),
      mc('interpretation', 'A 4-point Gauss rule gives the exact integral of a polynomial. What is the most you can conclude about the polynomial’s degree?', [
        ['Nothing certain; but every polynomial of degree ≤ 7 would be exact', 'Correct: exactness for one polynomial does not fix its degree.'],
        ['Its degree is at most 7', 'Some higher-degree polynomials also happen to be integrated exactly.'],
        ['Its degree is exactly 7', 'Lower degrees are exact too.'],
        ['Its degree is at most 3', 'Gauss reaches 2n − 1 = 7.'],
      ], 'Degree of exactness is a guarantee for all low-degree polynomials, not a test of degree.', 'Interpreting exactness'),
    ],
  },
  {
    id: 'na-u4-4-4',
    title: 'Richardson Extrapolation',
    core: r`If an approximation $A(h)$ has an error expansion
$$A(h)=A+Ch^p+O(h^{q}),\qquad q>p,$$
then computing it at $h$ and $h/2$ and eliminating $C$ gives a better estimate:
$$R=\frac{2^pA(h/2)-A(h)}{2^p-1}=A+O(h^q).$$

**Example.** The trapezoidal rule for $\int_0^1x^2$ gives $T_1=0.5$ and $T_2=0.375$, with $p=2$:
$$R=\frac{4\cdot0.375-0.5}{3}=\tfrac13,$$
exact. In general one Richardson step on trapezoidal values **is** Simpson’s rule: $(4T_{2n}-T_n)/3=S_{2n}$.

**Romberg integration** repeats the idea. Since the trapezoidal error expands in even powers $h^2,h^4,h^6,\dots$, a triangular table removes them one by one. For $\int_0^\pi\sin x\,dx$: $T_2=1.5708$, $T_4=1.8961$, and $(4T_4-T_2)/3=2.00456$.

**For derivatives.** Central differences have errors in $h^2,h^4,\dots$, so $\frac{4D(h/2)-D(h)}{3}$ is fourth-order: it is the five-point formula.

**Estimating p.** If the order is unknown, three values at $h,h/2,h/4$ give
$$2^p\approx\frac{A(h)-A(h/2)}{A(h/2)-A(h/4)}.$$
Richardson needs a smooth error expansion; for non-smooth integrands or noisy data it can make things worse.`,
    terms: [
      ['Richardson extrapolation', 'Combining A(h) and A(h/2) to cancel the leading error term.'],
      ['Error expansion', 'A(h) = A + Ch^p + …, an asymptotic series in h.'],
      ['Romberg integration', 'Repeated Richardson extrapolation of trapezoidal values.'],
      ['Order p', 'The exponent of the leading error term.'],
      ['Extrapolation to the limit', 'Estimating the h → 0 value from computations at finite h.'],
    ],
    math: [
      [r`R=\frac{2^pA(h/2)-A(h)}{2^p-1}`, 'One Richardson step.'],
      [r`\frac{4T_{2n}-T_n}{3}=S_{2n}`, 'Richardson on the trapezoidal rule gives Simpson’s rule.'],
    ],
    example: {
      title: 'A first-order method',
      q: r`A first-order method gives $A(h)=2.1$ and $A(h/2)=2.05$. Extrapolate.`,
      a: r`With $p=1$: $R=2\cdot2.05-2.1=2.0$.`,
    },
    pitfall: ['“Richardson extrapolation always improves the answer.”', 'Only if the assumed error expansion holds; with the wrong p, non-smooth functions or round-off-dominated values it can make the answer worse.'],
    extension: ['Bulirsch–Stoer', 'The Bulirsch–Stoer ODE solver extrapolates the results of a modified midpoint method to h → 0, reaching high order cheaply.'],
    checks: [
      { p: 'T₁ = 0.5 and T₂ = 0.375 for ∫₀¹ x² dx. What is (4T₂ − T₁)/3?', hint: 'p = 2.', num: 0.3333, tol: 0.0001, why: '(1.5 − 0.5)/3 = 1/3.' },
      { p: 'A first-order method gives A(h) = 2.1 and A(h/2) = 2.05. What is the extrapolated value?', hint: r`$2A(h/2)-A(h)$.`, num: 2, tol: 0.0001, why: '4.1 − 2.1 = 2.0.' },
    ],
    qs: [
      nq('application', 'A second-order method gives A(h) = 1.5 and A(h/2) = 1.4. What is the extrapolated value?', 1.36667, 0.0001, r`$(4\cdot1.4-1.5)/3=1.36667$.`, 'Richardson step'),
      nq('application', 'For ∫₀^π sin x dx, T₂ = π/2 and T₄ = 1.89612. What is (4T₄ − T₂)/3?', 2.00456, 0.0001, r`$(7.58448-1.5708)/3=2.00456$.`, 'Romberg'),
      nq('application', 'An approximation has errors 0.08 at step h and 0.02 at h/2. What is the order p?', 2, 0.001, r`$2^p=4$.`, 'Estimating order'),
      mc('concept', 'What must be known to apply one Richardson step?', [
        ['The order p of the leading error term', 'Correct.'],
        ['The exact answer', 'Then no extrapolation would be needed.'],
        ['The constant C', 'C cancels out.'],
        ['Nothing at all', 'p sets the weights.'],
      ], 'The weights 2^p and −1 depend on p only.', 'Requirements'),
      mc('transfer', 'A simulation’s output depends on its grid spacing, and runs at h and h/2 are affordable but h/4 is not. How can you estimate the h → 0 result?', [
        ['Richardson-extrapolate the two runs using the method’s known order', 'Correct.'],
        ['Average the two runs', 'That keeps the leading error.'],
        ['Use the coarser run', 'It is less accurate.'],
        ['It cannot be estimated', 'Extrapolation does exactly this.'],
      ], 'Extrapolation buys accuracy without finer runs.', 'Applications'),
      mc('interpretation', 'Romberg’s table for a smooth integrand converges rapidly along its diagonal, but for √x on [0, 1] it barely improves. Why?', [
        ['√x is not smooth at 0, so the error does not expand in even powers of h', 'Correct.'],
        ['Round-off error', 'The failure is structural.'],
        ['The trapezoidal rule fails for √x', 'It converges, just slowly.'],
        ['Romberg needs more columns', 'More columns assume the same wrong expansion.'],
      ], 'Extrapolation relies on the assumed error expansion.', 'Limits of extrapolation'),
    ],
  },
];

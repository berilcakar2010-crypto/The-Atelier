import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Scientific Computing Units 3–4: numerical methods and differential equations.
 * Every code block and numeric answer is executed by
 * docs/verification/scientific_computing_check.py.
 */
export const sciB: NoteSpec[] = [
  /* ---------------- Unit 3: Numerical Methods in Practice ---------------- */
  {
    id: 'sci-u3-3-1',
    title: 'Root Finding with SciPy',
    core: r`A **root** of f is a value x with $f(x)=0$. Equilibria, break-even points, implicit equations and “solve for the parameter that gives this output” all become root problems. Most have no formula, so we iterate.

**Bisection.** If f is continuous and $f(a)$ and $f(b)$ have opposite signs, there is a root in $[a,b]$ (the intermediate value theorem). Halve the bracket, keep the half whose ends still differ in sign, repeat. It always converges, and after n steps the bracket has width $(b-a)/2^n$.

${py`
def bisect(f, a, b, tol=1e-6):
    steps = 0
    while b - a > tol:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
        steps += 1
    return (a + b) / 2, steps

f = lambda x: x ** 3 - 2 * x - 5
root, steps = bisect(f, 2, 3)
print(round(root, 5), steps)
# Output:
# 2.09455 20
`}

**Newton’s method** follows the tangent: $x_{k+1}=x_k-f(x_k)/f'(x_k)$. Near a simple root it converges **quadratically**: the number of correct digits roughly doubles each step. But it needs the derivative, and from a bad start it can jump away or cycle.

${py`
f = lambda x: x ** 3 - 2 * x - 5
df = lambda x: 3 * x ** 2 - 2
x = 2.0
for k in range(4):
    x = x - f(x) / df(x)
    print(k + 1, f"{abs(x - 2.0945514815423265):.1e}")
# Output:
# 1 5.4e-03
# 2 1.7e-05
# 3 1.6e-10
# 4 0.0e+00
`}

**In practice use SciPy.** \`scipy.optimize.brentq(f, a, b)\` (Brent’s method) combines the safety of bisection with fast interpolation steps; it is the default choice when you can bracket the root. \`scipy.optimize.newton\` takes a derivative if you have one. \`scipy.optimize.root\` solves systems of equations; \`fsolve\` is the older interface.

${py`
from scipy.optimize import brentq, root
import numpy as np

x = brentq(lambda x: np.cos(x) - x, 0, 1)
sol = root(lambda v: [v[0] ** 2 + v[1] ** 2 - 4, v[0] - v[1]], [1, 1])
print(round(x, 6), np.round(sol.x, 6), sol.success)
# Output:
# 0.739085 [1.414214 1.414214] True
`}

**Always check**: plot f first to see how many roots there are; check the convergence flag; and substitute the answer back. Tolerances are on x (\`xtol\`) or on f; a tiny $|f(x)|$ does not mean x is accurate if f is very flat.`,
    terms: [
      ['Root', 'A value x at which f(x) = 0.'],
      ['Bracket', 'An interval [a, b] with f(a) and f(b) of opposite sign, which must contain a root of a continuous f.'],
      ['Quadratic convergence', 'Error roughly squared each step, so correct digits roughly double.'],
      ['Brent’s method', 'A bracketing root finder that mixes bisection with interpolation; scipy.optimize.brentq.'],
    ],
    math: [
      [r`|b_n-a_n|=\frac{b-a}{2^n}\;\Rightarrow\; n=\left\lceil\log_2\frac{b-a}{\varepsilon}\right\rceil`, 'Bisection steps for a tolerance ε.'],
      [r`x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)},\qquad e_{k+1}\approx C e_k^2`, 'Newton’s method and its quadratic convergence.'],
    ],
    example: {
      title: 'Solving for a parameter',
      q: 'A drug concentration follows $C(t)=10\,e^{-0.3t}$ mg/L. When does it fall to 2 mg/L? Set it up as a root problem and solve.',
      a: r`Find the root of $g(t)=10e^{-0.3t}-2$. Here a formula exists, $t=\ln 5/0.3=5.365$ h, which lets you check the numerical method: \`brentq(lambda t: 10 * np.exp(-0.3 * t) - 2, 0, 20)\` returns 5.3648. With a real model (several compartments), only the numerical route remains.`,
    },
    pitfall: ['If brentq returns a value, it is the root I wanted.', 'A bracket may contain several roots (or a pole where f changes sign without crossing zero). Plot f, choose the bracket deliberately, and check f at the answer.'],
    extension: ['Newton’s fractal', 'Applied to $z^3=1$ in the complex plane, Newton’s method converges to one of three roots, and the boundaries between their basins of attraction form a fractal. A tiny change in the starting point can send the iteration to a different root, which is why bracketing methods are preferred when they apply.'],
    checks: [
      { p: `What does this print?

${py`
import math
print(math.ceil(math.log2(4 / 1e-8)))
`}`, hint: 'Bracket width 4, tolerance 1e-8.', num: 29, tol: 0, why: r`$\log_2(4\times10^8)=28.6$, so 29 halvings.` },
      { p: `What does this print?

${py`
x = 1.0
for _ in range(3):
    x = x - (x * x - 2) / (2 * x)
print(round(x, 6))
`}`, hint: 'Newton for the square root of 2.', num: 1.414216, tol: 1e-9, why: '1 → 1.5 → 1.416667 → 1.414216 (true value 1.414214).' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from scipy.optimize import brentq
import math
t = brentq(lambda t: 10 * math.exp(-0.3 * t) - 2, 0, 20)
print(round(t, 3))
`}`, 5.365, 0.0005, r`$t=\ln 5/0.3=5.365$ h.`, 'Bracketing'),
      nq('application', `What does this print?

${py`
import numpy as np
f = lambda x: np.sin(x)
x = np.linspace(0.5, 10, 1000)
s = np.sign(f(x))
print(int((s[:-1] * s[1:] < 0).sum()))
`}`, 3, 0, 'sin changes sign at π, 2π and 3π inside (0.5, 10): three brackets.', 'Counting roots'),
      nq('application', `What does this print?

${py`
from scipy.optimize import root
import numpy as np
f = lambda v: [v[0] + 2 * v[1] - 5, 3 * v[0] - v[1] - 1]
s = root(f, [0, 0])
print(round(s.x[0] * 10 + s.x[1], 6))
`}`, 12, 1e-6, 'x = 1, y = 2: 10 + 2 = 12.', 'Systems'),
      mc('concept', 'Why is bisection guaranteed to converge while Newton’s method is not?', [
        ['Bisection always keeps a sign-change bracket around a root; Newton can step outside any region and diverge or cycle', 'Correct.'],
        ['Bisection uses the derivative', 'It uses only signs.'],
        ['Newton is slower', 'Near a root Newton is much faster.'],
        ['Bisection works without continuity', 'It needs continuity.'],
      ], 'Safety versus speed.', 'Convergence'),
      mc('transfer', 'You must find, for 10,000 parameter values, the temperature at which a reaction rate equals a threshold. The rate is monotonic in temperature between 250 K and 400 K. Which approach is robust?', [
        ['brentq on [250, 400] for each value, checking the signs at the ends first', 'Correct: a guaranteed bracket for every case.'],
        ['Newton from 300 K with no checks', 'May fail silently for some parameters.'],
        ['Guess and check by hand', 'Not for 10,000 cases.'],
        ['fsolve from 0 K', 'A bad start, outside the physical range.'],
      ], 'Bracket when you can.', 'Robust solving'),
      mc('interpretation', 'Newton’s method reports errors 1e-2, 1e-4, 1e-8, 1e-16 on successive steps. What does this show?', [
        ['Quadratic convergence: the exponent doubles each step, as expected near a simple root', 'Correct.'],
        ['Linear convergence', 'Linear would reduce the error by a fixed factor each time.'],
        ['The method is diverging', 'The errors shrink.'],
        ['The root is a double root', 'Double roots slow Newton to linear convergence.'],
      ], 'Read convergence order from errors.', 'Order of convergence', 3),
    ],
  },
  {
    id: 'sci-u3-3-2',
    title: 'Numerical Integration',
    core: r`**Quadrature** approximates $\int_a^b f(x)\,dx$ by a weighted sum of function values.

**Trapezoid rule.** Join the points with straight lines: with n intervals of width h, $T_n=h\left[\tfrac12 f_0+f_1+\dots+f_{n-1}+\tfrac12 f_n\right]$. Its error shrinks like $h^2$: **second order**.

**Simpson’s rule.** Fit parabolas through pairs of intervals (n even): $S_n=\tfrac h3\left[f_0+4f_1+2f_2+4f_3+\dots+f_n\right]$. Its error shrinks like $h^4$: **fourth order**.

${py`
import numpy as np
from scipy.integrate import trapezoid, simpson

for n in (4, 8, 16):
    x = np.linspace(0, np.pi, n + 1)
    T = trapezoid(np.sin(x), x=x)
    S = simpson(np.sin(x), x=x)
    print(n, f"{abs(T - 2):.2e}", f"{abs(S - 2):.2e}")
# Output:
# 4 1.04e-01 4.56e-03
# 8 2.58e-02 2.69e-04
# 16 6.43e-03 1.66e-05
`}

Doubling n divides the trapezoid error by about 4 and Simpson’s by about 16: the orders 2 and 4, measured. Plotting log error against log h gives straight lines with those slopes, a standard check that a method is coded correctly.

**Adaptive quadrature.** \`scipy.integrate.quad\` chooses where to sample, spending points where f changes quickly, and returns an **error estimate** with the answer. It handles infinite limits too:

${py`
import numpy as np
from scipy.integrate import quad

val, err = quad(lambda x: np.exp(-x ** 2), -np.inf, np.inf)
print(round(val, 10), round(np.sqrt(np.pi), 10), err < 1e-6)
# Output:
# 1.7724538509 1.7724538509 True
`}

**Which to use.**
- A function you can evaluate anywhere: \`quad\` (one dimension), \`dblquad\`/\`tplquad\` (two or three), Monte Carlo (many dimensions, Unit 5).
- Data at fixed sample points: \`trapezoid\` or \`simpson\` on the samples. Their accuracy is limited by the sampling, not the method.

**Trouble spots**: discontinuities and kinks (split the interval there, or pass \`points=\` to quad), singularities such as $1/\sqrt x$ at 0, and rapidly oscillating integrands.`,
    terms: [
      ['Quadrature', 'Numerical approximation of a definite integral by a weighted sum of function values.'],
      ['Order of accuracy', 'The power p in error ∝ hᵖ; halving h divides the error by 2ᵖ.'],
      ['Simpson’s rule', 'Quadrature by parabolas through consecutive point triples; fourth order.'],
      ['Adaptive quadrature', 'A method that refines the sampling where the error estimate is largest.'],
    ],
    math: [
      [r`T_n=h\Big[\tfrac12 f_0+\sum_{i=1}^{n-1}f_i+\tfrac12 f_n\Big],\quad E_T\approx-\frac{(b-a)h^2}{12}\overline{f''}`, 'Trapezoid rule and its error.'],
      [r`\frac{E(h)}{E(h/2)}\approx 2^p`, 'Measuring the order p from two step sizes.'],
    ],
    example: {
      title: 'Distance from sampled speed',
      q: 'A rover’s speed (m/s) is logged every 10 s: 0, 1.2, 2.0, 2.4, 2.4, 2.2, 1.6. Estimate the distance with the trapezoid and Simpson rules.',
      a: r`Trapezoid: $10[\tfrac12(0+1.6)+1.2+2.0+2.4+2.4+2.2]=10\times11.0=110$ m. Simpson (6 intervals, even): $\tfrac{10}{3}[0+4(1.2)+2(2.0)+4(2.4)+2(2.4)+4(2.2)+1.6]=\tfrac{10}{3}\times33.6=112$ m. The two agree to about 2%, a rough sign of how much the sampling limits the answer.`,
    },
    pitfall: ['quad’s error estimate is a guarantee.', 'It is an estimate. Integrands with narrow spikes that the sampling misses can give a confidently wrong answer; tell quad where features are (points=), or split the range.'],
    extension: ['Gaussian quadrature', 'Choosing the sample points as well as the weights doubles the power: n Gauss–Legendre points integrate every polynomial of degree up to 2n − 1 exactly. quad uses Gauss–Kronrod rules from the QUADPACK library, which pair a Gauss rule with an extended rule to estimate the error.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
from scipy.integrate import trapezoid
v = np.array([0, 1.2, 2.0, 2.4, 2.4, 2.2, 1.6])
print(round(trapezoid(v, dx=10), 6))
`}`, hint: 'Ends count half.', num: 110, tol: 1e-6, why: '10 × (0.8 + 1.2 + 2.0 + 2.4 + 2.4 + 2.2) = 110.' },
      { p: `What does this print?

${py`
import numpy as np
from scipy.integrate import trapezoid
err = []
for n in (10, 20):
    x = np.linspace(0, 1, n + 1)
    err.append(abs(trapezoid(np.exp(x), x=x) - (np.e - 1)))
print(round(err[0] / err[1]))
`}`, hint: 'Second order.', num: 4, tol: 0, why: 'Halving h divides the trapezoid error by about 2² = 4.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.integrate import simpson
v = np.array([0, 1.2, 2.0, 2.4, 2.4, 2.2, 1.6])
print(round(simpson(v, dx=10), 6))
`}`, 112, 1e-6, '(10/3)(0 + 4.8 + 4.0 + 9.6 + 4.8 + 8.8 + 1.6) = 112.', 'Simpson’s rule'),
      nq('application', `What does this print?

${py`
from scipy.integrate import quad
val, err = quad(lambda x: x ** 3, 0, 2)
print(round(val, 9))
`}`, 4, 1e-9, r`$\int_0^2 x^3\,dx = 2^4/4 = 4$.`, 'Adaptive quadrature'),
      nq('application', 'A second-order method has error 0.08 with step h. Roughly what error do you expect with step h/4?', 0.005, 1e-9, '0.08 / 4² = 0.005.', 'Order of accuracy'),
      mc('concept', 'Why does Simpson’s rule converge much faster than the trapezoid rule for smooth functions?', [
        ['It fits parabolas, which cancel the h² error term, leaving an error proportional to h⁴', 'Correct.'],
        ['It uses more intervals', 'Same intervals, different weights.'],
        ['It samples at random points', 'It uses the same equally spaced points.'],
        ['It ignores the endpoints', 'It weights them by 1/3.'],
      ], 'Higher-order fit, higher-order accuracy.', 'Simpson’s rule'),
      mc('transfer', 'You must integrate a function with a kink at x = 1 over [0, 3] with quad, and the result is less accurate than you need. What should you do first?', [
        ['Split the integral at x = 1 (or pass points=[1])', 'Correct: each piece is smooth.'],
        ['Use the trapezoid rule with 10 points', 'Less accurate.'],
        ['Raise the limit argument to 10,000 without changing anything else', 'May help a little; the kink is the issue.'],
        ['Integrate the derivative instead', 'Different problem.'],
      ], 'Tell the integrator where the features are.', 'Trouble spots'),
      mc('interpretation', 'A log–log plot of error against step size for your integration code has slope 1, although you implemented Simpson’s rule. What does this suggest?', [
        ['A bug, such as a wrong weight or endpoint, or a non-smooth integrand reducing the order', 'Correct: Simpson should show slope 4 on smooth functions.'],
        ['Simpson’s rule is first order', 'It is fourth order.'],
        ['Log–log plots cannot show order', 'The slope is the order.'],
        ['The computer is rounding too much', 'Rounding errors appear only at very small h.'],
      ], 'Measured order checks the code.', 'Convergence tests', 3),
    ],
  },
  {
    id: 'sci-u3-3-3',
    title: 'Interpolation',
    core: r`**Interpolation** builds a function that passes exactly through given data points, to estimate values *between* them. (Fitting, in Unit 7, passes *near* noisy points instead.)

**Piecewise linear**: join neighbours with straight lines. \`np.interp(x_new, x, y)\` does it in one call. It is robust, never overshoots, but has kinks at the data points.

**Cubic splines**: a separate cubic on each interval, joined so that the value, slope and curvature are continuous. \`scipy.interpolate.CubicSpline\` gives smooth curves and derivatives.

${py`
import numpy as np
from scipy.interpolate import CubicSpline

x = np.array([0.0, 1.0, 2.0, 3.0])
y = x ** 3
lin = np.interp(1.5, x, y)
cs = CubicSpline(x, y)
print(lin, round(float(cs(1.5)), 4), round(float(cs(1.5, 1)), 4))
# Output:
# 4.5 3.375 6.75
`}

For data from a cubic, the spline (with default “not-a-knot” ends) recovers it exactly: $1.5^3=3.375$ and the slope $3\times1.5^2=6.75$. Linear interpolation gives 4.5.

**One high-degree polynomial is a bad idea.** Forcing a single polynomial of degree n − 1 through n equally spaced points makes it oscillate wildly near the ends (**Runge’s phenomenon**). Use splines, or, if a single polynomial is needed, Chebyshev points clustered at the ends.

${py`
import numpy as np
f = lambda x: 1 / (1 + 25 * x ** 2)
x = np.linspace(-1, 1, 11)
p = np.polyfit(x, f(x), 10)
xf = np.linspace(-1, 1, 1001)
print(round(np.abs(np.polyval(p, xf) - f(xf)).max(), 2))
# Output:
# 1.92
`}

The degree-10 polynomial misses the function by almost 2 near the ends, where the true values are below 0.04.

**Shape-preserving interpolation.** A spline can overshoot: interpolating monotone data such as a cumulative count can produce a dip. \`PchipInterpolator\` (Fritsch and Carlson, 1980) keeps monotone data monotone.

**Extrapolation** (beyond the data) is a different act from interpolation and often wildly wrong. \`np.interp\` holds the end values constant outside the range, and \`CubicSpline\` extends the end cubics: neither knows what happens there.

**In two or more dimensions**: \`RegularGridInterpolator\` for grids, \`griddata\` for scattered points.`,
    terms: [
      ['Interpolation', 'Constructing a function that passes exactly through given points.'],
      ['Cubic spline', 'Piecewise cubics joined with continuous value, slope and curvature.'],
      ['Runge’s phenomenon', 'Large oscillations of a high-degree interpolating polynomial near the ends of equally spaced points.'],
      ['Extrapolation', 'Estimating values outside the range of the data.'],
    ],
    math: [
      [r`y(x)=y_i+\frac{y_{i+1}-y_i}{x_{i+1}-x_i}(x-x_i)`, 'Linear interpolation on [xᵢ, xᵢ₊₁].'],
      [r`S\in C^2,\quad S|_{[x_i,x_{i+1}]}\ \text{cubic}`, 'A cubic spline is twice continuously differentiable and cubic on each piece.'],
    ],
    example: {
      title: 'Filling a missing hour',
      q: 'Temperatures (°C) at 06:00, 09:00, 12:00 and 15:00 are 11, 17, 22 and 21. Estimate 10:30 by linear interpolation, and say what a spline would add.',
      a: r`Between 09:00 (17) and 12:00 (22), 10:30 is halfway: $17+0.5\times5=19.5$ °C. A spline uses the neighbouring points too, so it curves to follow the slowing rise toward midday; it gives a slightly different value and a smooth rate of change. Neither should be trusted for 18:00: that is extrapolation.`,
    },
    pitfall: ['More data points and a higher-degree polynomial always give a better interpolant.', 'With equally spaced points, higher degree makes Runge oscillations worse. Use splines (piecewise low degree).'],
    extension: ['Chebyshev points', 'Interpolating at $x_k=\\cos(k\\pi/n)$ instead of equally spaced points makes polynomial interpolation converge for every smooth function, and fast. Trefethen’s Chebfun project builds a whole computing system on this idea.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
print(np.interp(10.5, [6, 9, 12, 15], [11, 17, 22, 21]))
`}`, hint: 'Halfway between 9 and 12.', num: 19.5, tol: 1e-9, why: '17 + 0.5 × (22 − 17) = 19.5.' },
      { p: `What does this print?

${py`
import numpy as np
print(np.interp(20, [6, 9, 12, 15], [11, 17, 22, 21]) + np.interp(0, [6, 9, 12, 15], [11, 17, 22, 21]))
`}`, hint: 'np.interp holds the end values outside the data.', num: 32, tol: 1e-9, why: 'Outside the range it returns 21 and 11: 32. A constant guess, not a forecast.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.interpolate import CubicSpline
x = np.arange(5.0)
cs = CubicSpline(x, x ** 2)
print(round(float(cs(2.5)) + float(cs(2.5, 1)), 6))
`}`, 11.25, 1e-6, 'A spline reproduces a quadratic exactly: 6.25 plus the slope 5 gives 11.25.', 'Cubic splines'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.interpolate import CubicSpline, PchipInterpolator
x = np.array([0, 1, 2, 3, 4.0])
y = np.array([0, 0, 0, 1, 1.0])
xf = np.linspace(0, 4, 401)
dips = (np.diff(CubicSpline(x, y)(xf)) < -1e-12).any()
pdips = (np.diff(PchipInterpolator(x, y)(xf)) < -1e-12).any()
print(int(dips) * 10 + int(pdips))
`}`, 10, 0, 'The cubic spline overshoots and dips on monotone data (1); PCHIP does not (0).', 'Shape preservation'),
      nq('application', 'Linear interpolation: at 2 km altitude the pressure is 79.5 kPa and at 3 km it is 70.1 kPa. Estimate the pressure at 2.4 km (kPa, one decimal).', 75.7, 0.05, '79.5 + 0.4 × (70.1 − 79.5) = 79.5 − 3.76 = 75.7.', 'Linear interpolation'),
      mc('concept', 'Why do cubic splines avoid Runge’s phenomenon?', [
        ['Each piece is only cubic and depends mainly on nearby points, so there is no high-degree polynomial to oscillate', 'Correct.'],
        ['They use Chebyshev points', 'They use the given points.'],
        ['They ignore the end points', 'They pass through all points.'],
        ['They are linear', 'They are cubic on each piece.'],
      ], 'Piecewise low degree is stable.', 'Splines'),
      mc('transfer', 'A lookup table gives a material’s heat capacity at 50 K steps from 100 K to 600 K. A simulation needs values at arbitrary temperatures in that range, many times per second. A sensible choice?', [
        ['Build a CubicSpline (or np.interp) once and evaluate it as needed', 'Correct.'],
        ['Fit a degree-10 polynomial through all 11 points', 'Risk of Runge oscillations.'],
        ['Always round to the nearest table entry', 'Needlessly coarse.'],
        ['Extrapolate to 1000 K and use that everywhere', 'Outside the data.'],
      ], 'Interpolate within the table.', 'Choosing an interpolant'),
      mc('interpretation', 'A spline through annual population counts from 1990 to 2020 predicts a population of −2 million in 2035. What went wrong?', [
        ['That is extrapolation: the end cubic was extended far beyond the data, where it has no meaning', 'Correct.'],
        ['The spline was computed incorrectly', 'It can be correct inside the range.'],
        ['Populations are not continuous', 'The problem is the range, not continuity.'],
        ['Linear interpolation would have been exact', 'It would also be extrapolating.'],
      ], 'Interpolants do not forecast.', 'Extrapolation', 3),
    ],
  },
  {
    id: 'sci-u3-3-4',
    title: 'Linear Algebra with NumPy',
    core: r`Linear systems $A\mathbf x=\mathbf b$ appear everywhere: circuit currents, chemical balances, finite-difference grids, least squares.

**Solve, do not invert.** \`np.linalg.solve(A, b)\` uses an LU factorisation: faster and more accurate than \`np.linalg.inv(A) @ b\`. Matrix products use \`@\`; \`*\` is elementwise.

${py`
import numpy as np
A = np.array([[4.0, 1, 0], [1, 4, 1], [0, 1, 4]])
b = np.array([5.0, 6, 5])
x = np.linalg.solve(A, b)
print(x, np.allclose(A @ x, b))
# Output:
# [1. 1. 1.] True
`}

**Conditioning.** The **condition number** $\kappa(A)=\lVert A\rVert\,\lVert A^{-1}\rVert$ measures how much relative errors in b (or rounding) can be amplified in x. With double precision (about 16 digits), you can lose about $\log_{10}\kappa$ digits. A matrix with $\kappa\approx10^{16}$ is numerically singular.

${py`
import numpy as np
from scipy.linalg import hilbert

for n in (4, 8, 12):
    H = hilbert(n)
    x = np.linalg.solve(H, H @ np.ones(n))
    err = np.abs(x - 1).max()
    size = "tiny" if err < 1e-10 else "small" if err < 1e-4 else "large"
    print(n, f"{np.linalg.cond(H):.0e}", size)
# Output:
# 4 2e+04 tiny
# 8 2e+10 small
# 12 2e+16 large
`}

The exact answer is all ones every time. The largest error is about 10⁻¹³ for n = 4, about 10⁻⁷ for n = 8 and tens of percent for n = 12 (the last digits depend on the machine): it grows with κ, as predicted. Large errors are not a bug in \`solve\`: the problem itself is ill-conditioned.

**Other tools.**
- \`np.linalg.lstsq(A, b)\` for overdetermined systems (more equations than unknowns): the least-squares solution, used in Unit 7.
- \`np.linalg.eig\` (or \`eigh\` for symmetric matrices) for eigenvalues and eigenvectors: stability of equilibria, vibration modes, principal components.
- \`np.linalg.norm\`, \`det\` (rarely useful numerically: a tiny determinant does not mean near-singular), \`matrix_rank\`, \`svd\`.
- \`scipy.sparse\` and \`scipy.sparse.linalg.spsolve\` for large matrices that are mostly zeros, such as grids with millions of unknowns.

**Check residuals.** After solving, compute $\lVert A\mathbf x-\mathbf b\rVert$. A small residual means x solves the system you gave; with a large κ it can still be far from the true x.`,
    terms: [
      ['LU factorisation', 'Writing A as a lower times an upper triangular matrix, used to solve systems efficiently.'],
      ['Condition number', 'κ(A) = ‖A‖‖A⁻¹‖: the factor by which relative errors can be amplified.'],
      ['Ill-conditioned', 'Having a large condition number, so small input changes give large solution changes.'],
      ['Residual', 'r = b − Ax for a computed x.'],
    ],
    math: [
      [r`\frac{\lVert\delta\mathbf x\rVert}{\lVert\mathbf x\rVert}\le\kappa(A)\frac{\lVert\delta\mathbf b\rVert}{\lVert\mathbf b\rVert}`, 'Error amplification bound.'],
      [r`\text{digits lost}\approx\log_{10}\kappa(A)`, 'Rule of thumb with about 16 digits available.'],
    ],
    example: {
      title: 'A tiny determinant',
      q: 'The 3 × 3 matrix $10^{-6}I$ has determinant $10^{-18}$. Is it nearly singular?',
      a: r`No. Its condition number is exactly 1 (it is a scaled identity), and solving with it is perfectly accurate. The determinant scales with the size of the entries; the condition number does not. Judge near-singularity by κ, not by det.`,
    },
    pitfall: ['inv(A) @ b and solve(A, b) are the same computation.', 'Forming the inverse takes about three times the work and usually gives a larger error. Use solve, or factorise once (scipy.linalg.lu_factor) and solve many right-hand sides.'],
    extension: ['Iterative solvers', 'For a sparse system with 10⁷ unknowns, LU fills in and runs out of memory. Iterative methods such as conjugate gradients (for symmetric positive-definite matrices) only need products A·v, and with a good preconditioner converge in far fewer steps than unknowns. scipy.sparse.linalg.cg and gmres implement them.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
A = np.array([[2.0, 1], [1, 3]])
x = np.linalg.solve(A, [3.0, 5.0])
print(round(x[0] * 10 + x[1], 6))
`}`, hint: 'Solve 2x + y = 3, x + 3y = 5.', num: 9.4, tol: 1e-6, why: 'x = 0.8, y = 1.4: 8 + 1.4 = 9.4.' },
      { p: `What does this print?

${py`
import numpy as np
print(int(np.log10(np.linalg.cond(np.diag([1.0, 1e-3, 1e-7])))))
`}`, hint: 'For a diagonal matrix, κ = largest / smallest |entry|.', num: 7, tol: 0, why: 'κ = 1 / 10⁻⁷ = 10⁷: about 7 digits are at risk.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
M = np.array([[2.0, 0], [0, 3.0]])
vals = np.linalg.eigvalsh(M @ M)
print(vals.sum())
`}`, 13, 1e-9, 'M² is diag(4, 9): eigenvalues sum to 13.', 'Eigenvalues'),
      nq('application', `What does this print?

${py`
import numpy as np
A = np.array([[1.0, 0], [1, 1], [1, 2]])
b = np.array([1.0, 2.0, 2.0])
coef, *_ = np.linalg.lstsq(A, b, rcond=None)
print(round(coef[0] + coef[1], 6))
`}`, 1.666667, 1e-6, 'The least-squares line through (0, 1), (1, 2), (2, 2) has slope 1/2 and intercept 5/3 − 1/2 = 7/6: sum 5/3 = 1.666667.', 'Least squares'),
      nq('application', 'A system has condition number 10¹⁰ and is solved in double precision (about 16 significant digits). Roughly how many significant digits of the solution can you trust?', 6, 0, '16 − log₁₀(10¹⁰) = 6.', 'Conditioning'),
      mc('concept', 'Why can the Hilbert system with n = 12 give errors of 30% even though np.linalg.solve has no bug?', [
        ['κ ≈ 10¹⁶, so rounding errors of 10⁻¹⁶ can be amplified to order one', 'Correct.'],
        ['solve uses single precision', 'It uses double precision.'],
        ['The matrix is not square', 'It is square.'],
        ['The right-hand side is wrong', 'It was built from the exact solution.'],
      ], 'Ill-conditioning limits any algorithm.', 'Conditioning'),
      mc('transfer', 'You must solve A x = b for the same 2000 × 2000 matrix A and 500 different right-hand sides. The most efficient approach?', [
        ['Factorise A once (lu_factor) and reuse the factorisation with lu_solve for each b', 'Correct.'],
        ['Call np.linalg.solve 500 times from scratch', 'Repeats the expensive factorisation.'],
        ['Compute inv(A) and multiply', 'Less accurate and no faster than reusing LU.'],
        ['Use Cramer’s rule', 'Hopelessly slow.'],
      ], 'Factorise once, solve many times.', 'Reuse'),
      mc('interpretation', 'A computed solution has residual ‖Ax − b‖ ≈ 10⁻¹², yet it differs from a trusted solution by 10% in some components. How can both be true?', [
        ['A is ill-conditioned: many quite different x give almost the same Ax', 'Correct.'],
        ['The residual must be computed wrongly', 'Small residuals are typical of stable solvers.'],
        ['The trusted solution is wrong', 'Possible, but the classic explanation is conditioning.'],
        ['A is the identity', 'Then x would equal b exactly.'],
      ], 'Small residual does not mean small error.', 'Residual and error', 3),
    ],
  },
  /* ---------------- Unit 4: Solving Differential Equations ---------------- */
  {
    id: 'sci-u4-4-1',
    title: 'Euler and Runge–Kutta by Hand',
    core: r`An initial value problem $y'=f(t,y)$, $y(t_0)=y_0$ is solved numerically by stepping forward in time with step h.

**Euler’s method** uses the slope at the start of the step: $y_{n+1}=y_n+h\,f(t_n,y_n)$. Its **local error** (one step) is about $h^2$, and over a fixed time span the **global error** grows like $h$: first order.

**The classical Runge–Kutta method (RK4)** samples the slope four times per step and combines them (Runge, 1895; Kutta, 1901):

$$k_1=f(t,y),\;k_2=f(t+\tfrac h2,y+\tfrac h2k_1),\;k_3=f(t+\tfrac h2,y+\tfrac h2k_2),\;k_4=f(t+h,y+hk_3)$$
$$y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4)$$

Its global error is fourth order: halving h divides it by about 16.

${py`
import numpy as np

def euler_step(f, t, y, h):
    return y + h * f(t, y)

def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h / 2, y + h / 2 * k1)
    k3 = f(t + h / 2, y + h / 2 * k2)
    k4 = f(t + h, y + h * k3)
    return y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)

def solve(step, f, y0, t_end, n):
    h, t, y = t_end / n, 0.0, y0
    for _ in range(n):
        y = step(f, t, y, h)
        t += h
    return y

f = lambda t, y: -y
for n in (10, 20, 40):
    eE = abs(solve(euler_step, f, 1.0, 1.0, n) - np.exp(-1))
    eR = abs(solve(rk4_step, f, 1.0, 1.0, n) - np.exp(-1))
    print(n, f"{eE:.2e}", f"{eR:.2e}")
# Output:
# 10 1.92e-02 3.33e-07
# 20 9.39e-03 2.00e-08
# 40 4.65e-03 1.22e-09
`}

The Euler error halves when n doubles; the RK4 error falls by about 16. **This convergence test is the most important check on any solver you write**: if the measured order is wrong, there is a bug.

**Systems.** The same code works when y is a NumPy array: write a second-order equation such as $x''=-\omega^2x$ as the system $(x,v)'=(v,-\omega^2x)$ and step both together.

**Cost and accuracy.** RK4 costs four slope evaluations per step against Euler’s one, but for a target accuracy it needs vastly fewer steps. For $10^{-6}$ accuracy above, Euler needs about 185,000 steps; RK4 needs 8.

**Energy drift.** For oscillators, Euler’s method makes the amplitude grow every step (it spirals outwards). Methods designed to conserve the structure of mechanics, such as the symplectic Euler or leapfrog (Verlet) schemes, keep the energy bounded for long runs.`,
    terms: [
      ['Euler’s method', 'yₙ₊₁ = yₙ + h f(tₙ, yₙ): first-order time stepping.'],
      ['RK4', 'The classical fourth-order Runge–Kutta method, using four slope samples per step.'],
      ['Local error', 'The error made in a single step, assuming the step started exactly.'],
      ['Global error', 'The accumulated error at a fixed final time; one order lower than the local error.'],
    ],
    math: [
      [r`y_{n+1}=y_n+h f(t_n,y_n),\qquad E_{\text{global}}=O(h)`, 'Euler.'],
      [r`E_{\text{global}}^{\text{RK4}}=O(h^4)\;\Rightarrow\;\frac{E(h)}{E(h/2)}\approx16`, 'RK4.'],
    ],
    example: {
      title: 'The order from two runs',
      q: 'A solver gives errors 3.2 × 10⁻⁴ with h = 0.1 and 2.0 × 10⁻⁵ with h = 0.05. What is its order, and what error do you predict with h = 0.025?',
      a: r`The ratio is 16 = 2⁴, so the order is 4. Halving again should give about $2.0\times10^{-5}/16=1.25\times10^{-6}$. (If you see a ratio of 2, the code is effectively first order, a common symptom of using the wrong t inside a stage.)`,
    },
    pitfall: ['Euler’s method with a small step is accurate enough for everything.', 'Halving the step halves the error and doubles the work, and for oscillators the energy still drifts. A higher-order or structure-preserving method is usually cheaper for the same accuracy.'],
    extension: ['Butcher tableaux', 'Every explicit Runge–Kutta method is defined by a small table of coefficients (a Butcher tableau): the stage times, the stage weights and the final combination. Embedded pairs such as Dormand–Prince 5(4) compute two answers of different order from the same stages; their difference estimates the error and drives adaptive step control (topic 4.2).'],
    checks: [
      { p: `What does this print?

${py`
y, h = 1.0, 0.5
for _ in range(2):
    y = y + h * (-y)
print(y)
`}`, hint: 'Two Euler steps of y′ = −y from 1.', num: 0.25, tol: 1e-12, why: '1 → 0.5 → 0.25 (exact e⁻¹ = 0.368).' },
      { p: `What does this print?

${py`
import math
print(round(math.log2(3.2e-4 / 2.0e-5), 6))
`}`, hint: 'Order = log₂ of the error ratio when h halves.', num: 4, tol: 1e-6, why: 'log₂ 16 = 4.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
f = lambda t, y: t
y, t, h = 0.0, 0.0, 0.5
for _ in range(4):
    k1 = f(t, y)
    k2 = f(t + h / 2, y + h / 2 * k1)
    k3 = f(t + h / 2, y + h / 2 * k2)
    k4 = f(t + h, y + h * k3)
    y += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
    t += h
print(y)
`}`, 2, 1e-12, r`RK4 is exact for $y'=t$ (Simpson’s rule in disguise): $y(2)=2^2/2=2$.`, 'RK4'),
      nq('application', `What does this print?

${py`
import numpy as np
x, v, h = 1.0, 0.0, 0.01
for _ in range(1000):
    x, v = x + h * v, v - h * x
print(round(x * x + v * v, 3))
`}`, 1.105, 0.0005, r`Euler multiplies the energy $x^2+v^2$ by $1+h^2$ each step: $1.0001^{1000}=1.105$, so the orbit spirals out.`, 'Energy drift'),
      nq('application', 'Euler’s method gives an error of 0.02 at h = 0.1. Roughly how many times more steps are needed to reach an error of 0.0005?', 40, 0, 'First order: error ∝ h, so h must shrink by 0.02 / 0.0005 = 40, which needs 40 times more steps.', 'First-order cost'),
      mc('concept', 'Why is the global error of Euler’s method one order lower than its local error?', [
        ['About 1/h steps are needed, and the O(h²) local errors add up to O(h)', 'Correct.'],
        ['Errors cancel between steps', 'They mostly accumulate.'],
        ['Only the last step matters', 'All steps contribute.'],
        ['Local and global errors are the same', 'They differ by one power of h.'],
      ], 'Error per step times number of steps.', 'Local and global error'),
      mc('transfer', 'You need to simulate a planet’s orbit for 10,000 periods and keep its energy bounded. Which choice is best?', [
        ['A symplectic integrator such as leapfrog (velocity Verlet)', 'Correct: energy errors stay bounded.'],
        ['Euler with a tiny step', 'Energy still drifts steadily.'],
        ['RK4 with a large step', 'Accurate per step, but energy slowly drifts over very long runs.'],
        ['Euler with a random step size', 'No better.'],
      ], 'Structure-preserving methods for long mechanics runs.', 'Choosing a method'),
      mc('interpretation', 'Your RK4 code shows the error dropping by a factor of 2 each time h is halved. What should you suspect?', [
        ['A bug that reduces it to first order, such as using k1 where a later stage belongs', 'Correct: correct RK4 shows a factor of about 16.'],
        ['RK4 is first order on this problem', 'Not for a smooth problem.'],
        ['Floating-point rounding dominates', 'Only at extremely small h.'],
        ['Everything is fine', 'The measured order contradicts the method.'],
      ], 'Convergence tests catch bugs.', 'Verification', 3),
    ],
  },
  {
    id: 'sci-u4-4-2',
    title: 'solve_ivp',
    core: r`\`scipy.integrate.solve_ivp\` solves initial value problems with **adaptive** step size: it estimates the error of every step (from an embedded pair of Runge–Kutta formulas) and shrinks or grows h to keep the error within the tolerances you set.

${py`
import numpy as np
from scipy.integrate import solve_ivp

def logistic(t, N, r, K):
    return r * N * (1 - N / K)

sol = solve_ivp(logistic, (0, 20), [10.0], args=(0.5, 1000.0),
                rtol=1e-8, atol=1e-8, t_eval=[0, 5, 10, 20])
exact = 1000 / (1 + 99 * np.exp(-0.5 * sol.t))
print(sol.status, np.round(sol.y[0], 2))
print(np.abs(sol.y[0] - exact).max() < 1e-5)
# Output:
# 0 [ 10.   109.57 599.86 995.53]
# True
`}

**The interface.**
- \`fun(t, y, ...)\` returns dy/dt as a list or array; \`y\` is always an array, even for one equation.
- \`t_span=(t0, t1)\`, initial state \`y0\`, and \`args=\` for parameters.
- \`method=\`: \`"RK45"\` (Dormand–Prince, the default), \`"DOP853"\` (high order), \`"Radau"\`, \`"BDF"\` and \`"LSODA"\` for stiff problems (topic 4.3).
- \`rtol\` and \`atol\`: the solver keeps each step’s estimated error below about \`atol + rtol × |y|\`. The defaults (1e-3, 1e-6) are loose; tighten them, and check that the answer does not change when you tighten further.
- \`t_eval\` chooses output times; \`dense_output=True\` gives a function \`sol.sol(t)\` for any t.
- \`sol.t\`, \`sol.y\` (shape (n_equations, n_times)), \`sol.status\`, \`sol.message\`, \`sol.nfev\`.

**Events** stop the integration, or record the time, when a function of the state crosses zero:

${py`
from scipy.integrate import solve_ivp

g = 9.81
def fall(t, s):
    return [s[1], -g]

def ground(t, s):
    return s[0]
ground.terminal = True
ground.direction = -1

sol = solve_ivp(fall, (0, 10), [0.0, 20.0], events=ground, rtol=1e-10, atol=1e-10)
print(round(sol.t_events[0][0], 4), round(2 * 20 / g, 4))
# Output:
# 4.0775 4.0775
`}

The ball thrown up at 20 m/s lands after $2v_0/g$, and the event finds that time to the tolerance requested.

**A routine to follow.** Write the right-hand side as a function and test it on a state where you know dy/dt. Solve with tight tolerances. Compare with an exact solution, a conserved quantity or a run at even tighter tolerance. Plot.`,
    terms: [
      ['Adaptive step size', 'Changing h during the integration to keep the estimated error within tolerance.'],
      ['Relative tolerance', 'rtol: the allowed error as a fraction of the size of the solution.'],
      ['Dense output', 'A continuous interpolant of the solution between steps.'],
      ['Event', 'A function of (t, y) whose zero crossings solve_ivp detects, optionally stopping there.'],
    ],
    math: [
      [r`\text{err}_i\le \text{atol}+\text{rtol}\,|y_i|`, 'The per-step error target.'],
      [r`t_{\text{land}}=\frac{2v_0}{g}`, 'The event check: 2 × 20 / 9.81 = 4.0775 s.'],
    ],
    example: {
      title: 'Is the answer converged?',
      q: 'With default tolerances, a model gives a peak of 412.7 at t = 18.3. With rtol = 1e-8, it gives 415.9 at t = 18.1, and with rtol = 1e-10, 415.9 at t = 18.1. Which answer do you report?',
      a: r`415.9 at t = 18.1. The default run was not converged: tightening the tolerance changed the answer. Once a further tightening changes nothing at the precision you report, the numerical error is below that precision.`,
    },
    pitfall: ['solve_ivp’s default tolerances are accurate enough for publication.', 'rtol = 1e-3 means roughly three correct digits per step, and errors can accumulate beyond that. Tighten and compare.'],
    extension: ['Error control is local', 'The tolerances bound the error committed in each step, not the global error at the end. For unstable problems (where nearby solutions diverge, as in chaos) small local errors grow exponentially, and no tolerance gives a long-term trajectory you can trust; only statistical properties remain meaningful.'],
    checks: [
      { p: `What does this print?

${py`
from scipy.integrate import solve_ivp
sol = solve_ivp(lambda t, y: -2 * y, (0, 1), [3.0], t_eval=[0, 0.5, 1], rtol=1e-9, atol=1e-12)
print(sol.y.shape[0] * 10 + sol.y.shape[1])
`}`, hint: 'sol.y has one row per equation and one column per output time.', num: 13, tol: 0, why: 'Shape (1, 3): 10 + 3 = 13.' },
      { p: `What does this print?

${py`
import numpy as np
from scipy.integrate import solve_ivp
sol = solve_ivp(lambda t, y: -2 * y, (0, 1), [3.0], dense_output=True, rtol=1e-10, atol=1e-12)
print(round(float(sol.sol(0.5)[0]), 6))
`}`, hint: 'y = 3 e^{−2t}.', num: 1.103638, tol: 1e-6, why: '3 e⁻¹ = 1.103638.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from scipy.integrate import solve_ivp
def osc(t, s):
    return [s[1], -4 * s[0]]
def up(t, s):
    return s[0]
up.direction = 1
sol = solve_ivp(osc, (0, 10), [1.0, 0.0], events=up, rtol=1e-10, atol=1e-10)
print(len(sol.t_events[0]))
`}`, 3, 0, 'x = cos 2t crosses zero upwards at t = 3π/4 + kπ: 2.36, 5.50 and 8.64 lie in [0, 10].', 'Events'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.integrate import solve_ivp
sol = solve_ivp(lambda t, y: [y[1], -y[0]], (0, 2 * np.pi), [1.0, 0.0], rtol=1e-10, atol=1e-12)
E = sol.y[0] ** 2 + sol.y[1] ** 2
print(round(E[-1], 6))
`}`, 1, 1e-6, 'With tight tolerances the energy x² + v² stays at 1 to the digits shown.', 'Checking with a conserved quantity'),
      nq('application', 'A projectile is launched upward at 30 m/s (g = 9.81 m/s², no drag). At what time (s, two decimals) should a terminal “ground” event fire?', 6.12, 0.005, '2 × 30 / 9.81 = 6.12 s.', 'Events'),
      mc('concept', 'What does solve_ivp do with the difference between the two answers of an embedded Runge–Kutta pair?', [
        ['Uses it as an estimate of the step’s error, to accept or reject the step and choose the next h', 'Correct.'],
        ['Averages the two answers', 'It keeps the higher-order one.'],
        ['Discards it', 'It is the basis of adaptivity.'],
        ['Reports it as the global error', 'It is a local estimate.'],
      ], 'Embedded pairs drive adaptivity.', 'Adaptive stepping'),
      mc('transfer', 'A model of a bouncing ball must reverse its velocity each time it hits the floor. How do you implement this with solve_ivp?', [
        ['A terminal event at height zero; restart the integration from the event with the velocity reversed (times the restitution coefficient)', 'Correct.'],
        ['Add if y < 0: v = -v inside the right-hand side', 'A discontinuous right-hand side confuses the error control.'],
        ['Use t_eval to sample at bounce times', 'You do not know them in advance.'],
        ['Use a huge rtol', 'Loses accuracy.'],
      ], 'Handle discontinuities with events and restarts.', 'Events'),
      mc('interpretation', 'Doubling rtol from 1e-6 to 2e-6 changes your reported result in the third significant digit. What does this mean?', [
        ['The result is not converged at the reported precision; tighten tolerances until it stops changing', 'Correct.'],
        ['The model is chaotic, so nothing can be reported', 'Possibly, but first test convergence.'],
        ['Tolerances never affect results', 'They do.'],
        ['The third digit is always noise', 'Only if it moves with the tolerance.'],
      ], 'Report only converged digits.', 'Convergence checks', 3),
    ],
  },
  {
    id: 'sci-u4-4-3',
    title: 'Stiff Systems',
    core: r`A system is **stiff** when it contains processes on very different time scales and the fast ones have died out: the solution is smooth, yet explicit methods are forced to take tiny steps to stay **stable** (Curtiss and Hirschfelder, 1952).

**The stability limit.** Apply Euler to $y'=-\lambda y$ with $\lambda>0$: $y_{n+1}=(1-h\lambda)y_n$. If $h\lambda>2$ the factor has magnitude above 1 and the numbers explode, even though the true solution decays. RK45 has a similar limit (about $h\lambda<3.3$).

${py`
lam = 1000.0
for h in (0.0019, 0.0021):
    y = 1.0
    for _ in range(100):
        y = y + h * (-lam * y)
    print(h, f"{abs(y):.1e}")
# Output:
# 0.0019 2.7e-05
# 0.0021 1.4e+04
`}

**Implicit methods** evaluate the slope at the *end* of the step. Backward Euler, $y_{n+1}=y_n+h f(t_{n+1},y_{n+1})$, gives $y_{n+1}=y_n/(1+h\lambda)$, which decays for every $h>0$. The price is solving an equation (a linear system, using the Jacobian) at each step. **Radau**, **BDF** and **LSODA** (which switches automatically) in solve_ivp are implicit or adaptive-implicit.

${py`
import numpy as np
from scipy.integrate import solve_ivp

def f(t, y):
    return [-1000 * (y[0] - np.cos(t))]

r1 = solve_ivp(f, (0, 10), [0.0], method="RK45", rtol=1e-6, atol=1e-9)
r2 = solve_ivp(f, (0, 10), [0.0], method="Radau", rtol=1e-6, atol=1e-9)
print(r1.nfev > 10 * r2.nfev, abs(r1.y[0, -1] - r2.y[0, -1]) < 1e-5)
# Output:
# True True
`}

The solution follows $\cos t$ after a transient of about a millisecond, but RK45 spends many times more function evaluations than Radau, because its steps are capped by stability, not accuracy.

**How to recognise stiffness.**
- An explicit solver takes thousands of tiny steps although the solution looks smooth.
- The Jacobian $\partial f/\partial y$ has eigenvalues with very different negative real parts (a large **stiffness ratio**).
- Typical sources: chemical kinetics with fast and slow reactions (Robertson’s problem), circuits, combustion, diffusion on a fine grid, neuron models with fast gating.

**Help the implicit solver**: supply the Jacobian (\`jac=\`) or its sparsity pattern for large systems.`,
    terms: [
      ['Stiff system', 'A system whose fast, decayed modes force explicit methods to take tiny steps for stability.'],
      ['Stability region', 'The set of hλ for which a method’s numerical solution of y′ = −λy does not grow.'],
      ['Implicit method', 'A method that uses the unknown end-of-step value, so each step needs an equation solve.'],
      ['Jacobian', 'The matrix of partial derivatives ∂fᵢ/∂yⱼ of the right-hand side.'],
    ],
    math: [
      [r`y_{n+1}=(1-h\lambda)y_n\ \text{stable iff}\ h\lambda\le2`, 'Explicit Euler.'],
      [r`y_{n+1}=\frac{y_n}{1+h\lambda}\ \text{stable for all}\ h>0`, 'Backward (implicit) Euler.'],
    ],
    example: {
      title: 'How small must the step be?',
      q: 'A model has Jacobian eigenvalues −0.1 and −5000 (per second). You need the solution over 100 s. Estimate the Euler step limit and the number of steps, and compare with an implicit method.',
      a: r`Stability needs $h\le2/5000=4\times10^{-4}$ s, so at least 250,000 steps for 100 s, all to resolve a mode that vanished in a millisecond. An implicit method can take steps set by the slow mode’s accuracy (perhaps 0.1–1 s): a few hundred steps.`,
    },
    pitfall: ['If an explicit solver is slow, tightening the tolerance will help.', 'For a stiff problem the step is limited by stability, not accuracy, so the explicit solver stays slow at any tolerance. Switch to Radau, BDF or LSODA.'],
    extension: ['A-stability', 'Dahlquist (1963) called a method A-stable if its stability region contains the whole left half-plane. He proved that no explicit linear multistep method is A-stable, and that A-stable linear multistep methods are at most second order: the “Dahlquist barrier”. BDF methods of order up to 6 relax the requirement slightly and remain the workhorses for stiff problems.'],
    checks: [
      { p: `What does this print?

${py`
lam, h = 50.0, 0.1
print(round(abs(1 - h * lam), 6), round(1 / (1 + h * lam), 6))
print(int(abs(1 - h * lam) > 1))
`}`, hint: 'Compare the explicit and implicit growth factors.', num: 1, tol: 0, why: 'Explicit factor |1 − 5| = 4 grows; implicit 1/6 decays. The last line prints 1 (unstable).' },
      { p: `What does this print?

${py`
print(2 / 2500)
`}`, hint: 'Euler step limit for λ = 2500.', num: 0.0008, tol: 1e-12, why: 'h ≤ 2/λ = 0.0008 s.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
y = 1.0
for _ in range(50):
    y = y / (1 + 0.5 * 100)
print(int(y < 1e-80))
`}`, 1, 0, 'Backward Euler with hλ = 50 multiplies by 1/51 each step: it decays (51⁵⁰ ≈ 10⁸⁵), so 1.', 'Implicit stability'),
      nq('application', `What does this print?

${py`
import numpy as np
J = np.array([[-0.04, 1e4], [0.0, -3e7]])
ev = np.linalg.eigvals(J)
print(int(np.log10(ev.real.min() / ev.real.max())))
`}`, 8, 0, 'Eigenvalues −0.04 and −3 × 10⁷ (triangular matrix): the ratio is 7.5 × 10⁸, so log₁₀ gives 8.', 'Stiffness ratio'),
      nq('application', 'An explicit method must keep hλ ≤ 2 with λ = 10⁴ s⁻¹. How many steps does it need to cover 5 s?', 25000, 0, 'h ≤ 2 × 10⁻⁴ s; 5 / (2 × 10⁻⁴) = 25,000 steps.', 'Step counts'),
      mc('concept', 'Why does backward Euler stay stable for any step size on y′ = −λy?', [
        ['Its growth factor 1/(1 + hλ) is below 1 for every h > 0', 'Correct.'],
        ['It uses a smaller step automatically', 'Its stability does not depend on h.'],
        ['It is fourth order', 'It is first order.'],
        ['It ignores the fast mode', 'It damps it, as the true solution does.'],
      ], 'Implicit methods damp fast modes.', 'Implicit methods'),
      mc('transfer', 'A Hodgkin–Huxley-type neuron model takes 10 minutes with RK45, mostly at tiny steps during quiet periods. What should you try first?', [
        ['method="LSODA" or "BDF" (and supply the Jacobian if possible)', 'Correct: the fast gating makes it stiff.'],
        ['Raise rtol to 1e-1', 'Loses accuracy, may not help stability.'],
        ['Use Euler with a larger step', 'Unstable.'],
        ['Run on more CPU cores', 'The solver is sequential in time.'],
      ], 'Use a stiff solver for stiff problems.', 'Choosing a method'),
      mc('interpretation', 'An explicit solver’s output for a decaying chemical concentration shows oscillations of growing amplitude with period two steps. What is the likely cause?', [
        ['Numerical instability: hλ has exceeded the method’s stability limit for a fast mode', 'Correct.'],
        ['The chemistry oscillates', 'A period of two steps is a numerical signature.'],
        ['A typo in the initial condition', 'Would not produce step-period oscillation.'],
        ['Too tight a tolerance', 'Tighter tolerances do not cause instability.'],
      ], 'Sawtooth growth signals instability.', 'Recognising instability', 3),
    ],
  },
  {
    id: 'sci-u4-4-4',
    title: 'Phase Portraits in Code',
    core: r`For a planar system $\dot x=f(x,y)$, $\dot y=g(x,y)$, the **phase portrait** shows the whole family of solutions at once: arrows of the vector field, **nullclines**, **equilibria** and a few trajectories.

**Lotka–Volterra** predator–prey (Lotka, 1920): $\dot x=\alpha x-\beta xy$ (prey), $\dot y=\delta xy-\gamma y$ (predators).

${py`
import numpy as np
from scipy.integrate import solve_ivp

a, b, d, g = 1.0, 0.5, 0.2, 0.8
def lv(t, s):
    x, y = s
    return [a * x - b * x * y, d * x * y - g * y]

eq = (g / d, a / b)
J = np.array([[a - b * eq[1], -b * eq[0]], [d * eq[1], d * eq[0] - g]])
print(eq, np.round(np.linalg.eigvals(J), 4))

V = lambda x, y: d * x - g * np.log(x) + b * y - a * np.log(y)
sol = solve_ivp(lv, (0, 50), [2.0, 1.0], rtol=1e-10, atol=1e-10)
Vs = V(sol.y[0], sol.y[1])
print(round(Vs.max() - Vs.min(), 8))
# Output:
# (4.0, 2.0) [0.+0.8944j 0.-0.8944j]
# 0.0
`}

The coexistence equilibrium is (4, 2). The Jacobian there has purely imaginary eigenvalues $\pm i\sqrt{\alpha\gamma}$, so linearisation predicts a **centre**: closed orbits with period about $2\pi/0.894\approx7.0$. The quantity V is conserved along trajectories, which proves the orbits really are closed and gives an accuracy check on the solver.

**Drawing it.**
- \`np.meshgrid\` makes a grid; evaluate f and g on it; \`ax.quiver(X, Y, U, V)\` draws arrows and \`ax.streamplot(X, Y, U, V)\` draws flow lines.
- **Nullclines**: \`ax.contour(X, Y, U, levels=[0])\` draws where $\dot x=0$; likewise for $\dot y$. Equilibria are where they cross.
- Trajectories from \`solve_ivp\` on top, with markers at the starting points.

**Classifying equilibria by the Jacobian’s eigenvalues** $\lambda$:
- both real and negative: stable node; both positive: unstable node; opposite signs: saddle;
- complex with negative real part: stable spiral; positive: unstable spiral; zero real part: centre in the linearisation (needs a closer look, as here).

A numerical portrait is evidence, not proof: check it against the linear analysis, conserved quantities or Lyapunov functions where you have them.`,
    terms: [
      ['Phase portrait', 'A picture of the trajectories of a dynamical system in its state space.'],
      ['Nullcline', 'A curve on which one component of the vector field is zero.'],
      ['Equilibrium', 'A state where all derivatives vanish.'],
      ['Conserved quantity', 'A function of the state that stays constant along every trajectory.'],
    ],
    math: [
      [r`J=\begin{pmatrix}\partial f/\partial x&\partial f/\partial y\\ \partial g/\partial x&\partial g/\partial y\end{pmatrix}`, 'The Jacobian at an equilibrium decides its type.'],
      [r`V(x,y)=\delta x-\gamma\ln x+\beta y-\alpha\ln y`, 'The Lotka–Volterra conserved quantity.'],
    ],
    example: {
      title: 'Reading a saddle',
      q: r`At an equilibrium the Jacobian is $\begin{pmatrix}2&0\\0&-1\end{pmatrix}$. Describe the phase portrait nearby and say what a numerical trajectory started very close to it will do.`,
      a: r`The eigenvalues 2 and −1 have opposite signs: a saddle. Trajectories approach along the y-direction (stable manifold) and leave along the x-direction (unstable manifold). A numerical trajectory started near it, even exactly on the stable manifold, will eventually be pushed off by rounding error and leave along x.`,
    },
    pitfall: ['A closed loop in a numerical phase portrait proves a periodic orbit.', 'A slowly decaying spiral or a numerical drift can look closed over a short run. Integrate longer, tighten tolerances, and check a conserved quantity or a return map.'],
    extension: ['Limit cycles', 'The van der Pol oscillator $\\ddot x-\\mu(1-x^2)\\dot x+x=0$ (van der Pol, 1926) has an isolated closed orbit that attracts all nearby trajectories: a limit cycle. Unlike the Lotka–Volterra centre, its amplitude does not depend on the starting point, and for large μ it becomes a stiff relaxation oscillation.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
J = np.array([[-1.0, 2.0], [-2.0, -1.0]])
ev = np.linalg.eigvals(J)
print(ev.real.max() + abs(ev.imag).max())
`}`, hint: 'Eigenvalues −1 ± 2i.', num: 1, tol: 1e-9, why: '−1 + 2 = 1. Negative real part with rotation: a stable spiral.' },
      { p: `What does this print?

${py`
a, b, d, g = 2.0, 1.0, 0.5, 1.5
print(g / d + a / b)
`}`, hint: 'The coexistence equilibrium is (γ/δ, α/β).', num: 5, tol: 1e-12, why: '(3, 2): 3 + 2 = 5.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
x = np.linspace(-2, 2, 5)
X, Y = np.meshgrid(x, x)
U = Y
V = -X - 0.5 * Y
print(X.shape[0] * X.shape[1] + int((np.hypot(U, V) == 0).sum()))
`}`, 26, 0, 'A 5 × 5 grid has 25 points; the field vanishes only at the origin, which is on the grid: 26.', 'Vector fields on grids'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.integrate import solve_ivp
sol = solve_ivp(lambda t, s: [s[0] * (1 - 0.5 * s[1]), s[1] * (0.2 * s[0] - 0.8)], (0, 60), [4.0, 1.0],
                dense_output=True, rtol=1e-10, atol=1e-10)
t = np.linspace(0, 60, 60001)
y = sol.sol(t)[1]
peaks = t[1:-1][(y[1:-1] > y[:-2]) & (y[1:-1] > y[2:])]
print(round(np.diff(peaks).mean(), 1))
`}`, 7.3, 0.05, 'The predator peaks recur with a period of about 7.3 (the linear estimate 2π/0.894 = 7.0 holds for small orbits; larger orbits are slower).', 'Measuring a period'),
      nq('application', 'An equilibrium’s Jacobian has trace −3 and determinant 2. How many of its eigenvalues are negative?', 2, 0, 'λ² + 3λ + 2 = 0 gives λ = −1, −2: both negative, a stable node.', 'Classifying equilibria'),
      mc('concept', 'Why do nullclines help locate equilibria?', [
        ['Equilibria are exactly the points where an ẋ-nullcline crosses a ẏ-nullcline', 'Correct.'],
        ['Trajectories never cross nullclines', 'They cross them, horizontally or vertically.'],
        ['Nullclines are trajectories', 'They are generally not.'],
        ['They show where the solution is fastest', 'They show where one component is zero.'],
      ], 'Both derivatives vanish at a crossing.', 'Nullclines'),
      mc('transfer', 'You add prey self-limitation to Lotka–Volterra: ẋ = x(1 − x/K) − βxy. Simulations now spiral into the equilibrium. How would you confirm this is not a numerical artefact?', [
        ['Check that the Jacobian’s eigenvalues at the equilibrium have negative real parts, and that tighter tolerances give the same spiral', 'Correct.'],
        ['Run with Euler and a big step', 'That adds artefacts.'],
        ['Count the arrows in the quiver plot', 'Not a test.'],
        ['Assume it is real because the plot is smooth', 'Smooth plots can still be wrong.'],
      ], 'Back numerics with analysis.', 'Verifying portraits'),
      mc('interpretation', 'With default tolerances, a Lotka–Volterra trajectory slowly spirals outward over 500 time units. What is the right reading?', [
        ['Numerical drift: the exact orbits are closed (V is conserved); tighten tolerances or use a structure-preserving method', 'Correct.'],
        ['The equilibrium is an unstable spiral', 'Its exact orbits are closed.'],
        ['Predators will go extinct', 'Not supported by the exact model.'],
        ['The model has a limit cycle', 'It has a continuum of closed orbits.'],
      ], 'Conserved quantities expose drift.', 'Numerical artefacts', 3),
    ],
  },
];

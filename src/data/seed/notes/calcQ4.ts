/** Transfer items for Calculus topics whose other extra questions are all procedural or conceptual. */
import type { QSpec } from './build';
import { mcq } from './calcKit';

const r = String.raw;

export const calcQ4: Record<string, QSpec[]> = {
  'calc-u1-1-6': [
    mcq('transfer', r`A rocket's average speed over $[2,\,2+h]$ seconds is $\frac{(2+h)^3-8}{h}$ m/s. What is its speed at $t=2$?`, [
      ['12 m/s', 'Correct: expand to $12+6h+h^2$ and let $h\\to0$.'],
      ['0 m/s', 'Substituting $h=0$ gives 0/0, not 0.'],
      ['8 m/s', 'That is the position at $t=2$.'],
      ['It does not exist', 'Simplifying first shows the limit exists.'],
    ], 'Simplify the difference quotient algebraically, then take the limit.', 'Algebraic limits in context'),
  ],
  'calc-u1-1-11': [
    mcq('transfer', r`A parking garage charges $C(t)=5$ dollars for $0<t\le1$ hour and $C(t)=5+3\lceil t-1\rceil$ after that. Is $C$ continuous at $t=1$?`, [
      ['No: just after 1 hour the price jumps to 8 dollars', 'Correct: the right-hand limit (8) differs from $C(1)=5$.'],
      ['Yes, because $C(1)$ is defined', 'Being defined is only one condition.'],
      ['Yes, because prices are always continuous', 'Step pricing is discontinuous.'],
      ['It cannot be decided', 'The one-sided limits decide it.'],
    ], 'Check value and both one-sided limits.', 'Continuity in context'),
  ],
  'calc-u4-4-4': [
    mcq('interpretation', r`Oil spreads in a circle. At the moment $r=10$ m, $\frac{dA}{dt}=40\pi$ m²/min. What is $\frac{dr}{dt}$, and what does it mean?`, [
      ['2 m/min: the edge moves outward at 2 m per minute', 'Correct: $40\\pi=2\\pi(10)\\,\\dot r$.'],
      ['20 m/min', 'Check the factor $2\\pi r=20\\pi$.'],
      ['$40\\pi$ m/min', 'That is the area rate.'],
      ['0.5 m/min', 'Inverted.'],
    ], 'Differentiate $A=\\pi r^2$ in time and solve.', 'Related rates interpretation'),
  ],
  'calc-u5-5-5': [
    mcq('transfer', r`Daily profit is $P(x)=-x^2+40x-300$ for $0\le x\le15$ items. How many items maximise profit?`, [
      ['15, the endpoint, because the critical point $x=20$ lies outside the allowed range', 'Correct.'],
      ['20', 'That is outside $[0,15]$.'],
      ['0', 'Profit increases on the whole interval.'],
      ['10', 'Not a critical point.'],
    ], 'Check endpoints when the critical point is outside the interval.', 'Candidates test in context'),
  ],
  'calc-u5-5-10': [
    mcq('interpretation', r`An optimisation gives a critical point at $x=-3$ cm for a box's side length. What should you do?`, [
      ['Reject it as impossible in context and check the feasible critical points and endpoints', 'Correct: lengths cannot be negative.'],
      ['Use $|-3|=3$', 'Changing the sign is not justified.'],
      ['Report $-3$ cm', 'It is not a real box.'],
      ['Conclude there is no maximum', 'Other candidates may give it.'],
    ], 'The domain comes from the situation.', 'Domains in optimisation'),
  ],
  'calc-u6-6-8': [
    mcq('transfer', r`A tree grows at $\frac{dh}{dt}=0.6t^{-1/2}$ m/year and is 1 m tall at $t=1$. How tall is it at $t=9$?`, [
      ['3.4 m', 'Correct: $h=1.2\\sqrt t-0.2$, so $h(9)=3.6-0.2$.'],
      ['3.6 m', 'The constant $-0.2$ was dropped.'],
      ['0.2 m', 'That is a rate value, not a height.'],
      ['4.6 m', 'Check the initial condition.'],
    ], 'Antidifferentiate, then use the initial condition to find C.', 'Antiderivatives with initial conditions in context'),
  ],
  'calc-u7-7-2': [
    mcq('interpretation', r`A model claims $T(t)=20+60e^{-0.1t}$ solves $\frac{dT}{dt}=-0.1(T-20)$. How do you check?`, [
      ['Differentiate: $T\'=-6e^{-0.1t}$, and $-0.1(T-20)=-6e^{-0.1t}$, so it fits', 'Correct.'],
      ['Check that $T(0)=80$ only', 'That checks the initial value, not the equation.'],
      ['Graph it and see if it decreases', 'Many functions decrease.'],
      ['It cannot be checked without solving', 'Substitution checks it.'],
    ], 'Substitute the candidate into both sides.', 'Verifying solutions in context'),
  ],
  'calc-u8-8-4': [
    mcq('transfer', r`Two companies' profits are $P_A(t)$ and $P_B(t)$ (millions/year), with $P_A>P_B$ for $0\le t\le5$. What does $\int_0^5(P_A-P_B)\,dt$ represent?`, [
      ['How much more total profit A made than B over the five years', 'Correct: area between rate curves.'],
      ['A’s profit in year 5', 'That is $P_A(5)$.'],
      ['The ratio of their profits', 'Differences, not ratios.'],
      ['Their combined profit', 'That would be a sum.'],
    ], 'Area between rate curves = accumulated difference.', 'Area between curves in context'),
  ],
  'calc-u8-8-7': [
    mcq('transfer', r`A loaf of bread is 20 cm long. A slice at position $x$ has area $A(x)$ cm². Which gives the loaf's volume?`, [
      ['$\\int_0^{20}A(x)\\,dx$', 'Correct: add thin slices.'],
      ['$20\\cdot A(10)$', 'Only an estimate using the middle slice.'],
      ['$\\int_0^{20}x\\,dx$', 'This ignores the slices.'],
      ['$A(20)-A(0)$', 'That is a change in area.'],
    ], 'Volume = ∫ cross-section area.', 'Volume by slicing in context'),
  ],
  'calc-u8-8-9': [
    mcq('transfer', r`A vase is made by spinning $y=f(x)$, $0\le x\le30$ cm, about the $x$-axis. Which integral gives how much water it holds?`, [
      ['$\\pi\\int_0^{30}f(x)^2\\,dx$', 'Correct: disc method.'],
      ['$\\int_0^{30}f(x)\\,dx$', 'That is the area of the profile.'],
      ['$2\\pi\\int_0^{30}f(x)\\,dx$', 'Not the disc formula.'],
      ['$\\pi f(30)^2\\cdot30$', 'That is a cylinder.'],
    ], 'Volume of revolution = π∫R².', 'Disc method in context'),
  ],
  'calc-u9-vector-9-5': [
    mcq('interpretation', r`A drone's velocity is $\mathbf v(t)$ m/s. What does $\mathbf r(0)+\int_0^{10}\mathbf v(t)\,dt$ give?`, [
      ['Its position at $t=10$', 'Correct: start plus displacement.'],
      ['Its speed at $t=10$', 'Speed is $\\lVert\\mathbf v(10)\\rVert$.'],
      ['The distance it flew', 'That integrates speed.'],
      ['Its acceleration', 'That is $\\mathbf v\'$.'],
    ], 'Position = initial position + integral of velocity.', 'Vector integrals in context'),
  ],
  'calc-u9-polar-9-7': [
    mcq('transfer', r`A radar reports a plane at distance 50 km and bearing angle $\theta=\frac{\pi}{6}$ from the east axis. What are its east and north distances?`, [
      ['East $25\\sqrt3\\approx43.3$ km, north 25 km', 'Correct: $x=r\\cos\\theta$, $y=r\\sin\\theta$.'],
      ['East 25 km, north $25\\sqrt3$ km', 'Sine and cosine are swapped.'],
      ['East 50 km, north 0 km', 'That ignores the angle.'],
      ['East 30 km, north 50 km', 'Not from the conversion formulas.'],
    ], 'Polar to Cartesian conversion.', 'Polar coordinates in context'),
  ],
  'calc-u9-polar-9-9': [
    mcq('interpretation', r`A garden is the region inside $r=4$ and outside $r=2$. What is its area?`, [
      ['$12\\pi$', 'Correct: $\\frac12\\int_0^{2\\pi}(16-4)\\,d\\theta$.'],
      ['$4\\pi$', 'That would be $\\pi(4-2)^2$.'],
      ['$2\\pi$', 'Check the factor and the squares.'],
      ['$16\\pi$', 'That is the whole disc.'],
    ], 'Area between polar curves = ½∫(R² − r²) dθ.', 'Polar area in context'),
  ],
  'calc-u10-10-1': [
    mcq('transfer', 'You walk half the way to a wall, then half the remaining distance, and so on. In terms of series, why do you reach the wall?', [
      ['$\\frac12+\\frac14+\\frac18+\\dots$ has partial sums approaching 1', 'Correct: infinitely many steps, finite total.'],
      ['You never reach it, since there are infinitely many steps', 'The partial sums converge to the full distance.'],
      ['The terms go to 0, which is enough', 'Not enough in general; here the sum happens to converge.'],
      ['The total is infinite', 'It is 1.'],
    ], 'A convergent series can have infinitely many terms and a finite sum.', 'Convergence in context'),
  ],
  'calc-u10-10-4': [
    mcq('interpretation', r`A computer adds $\sum\frac{1}{n^2}$ for $n=1$ to 1000. About how far below the true sum is the result?`, [
      ['About 0.001, since $\\int_{1000}^\\infty\\frac{dx}{x^2}=0.001$', 'Correct.'],
      ['About 1000', 'The terms are tiny.'],
      ['Exactly 0', 'Infinitely many positive terms remain.'],
      ['About 0.5', 'That is $\\int_1^\\infty\\frac{dx}{x^3}$.'],
    ], 'The integral of the tail bounds the remainder.', 'Integral test remainder'),
  ],
  'calc-u10-10-7': [
    mcq('transfer', 'A pendulum swings 30 cm right, 20 cm left, 13.3 cm right, and so on, each swing two-thirds of the last. Does its position settle, and why?', [
      ['Yes: the net displacement is an alternating series with shrinking terms, which converges', 'Correct.'],
      ['No: it swings forever, so the sum diverges', 'Infinitely many swings can still sum to a finite position.'],
      ['Only if the swings are equal', 'Equal swings would not settle.'],
      ['Only if all swings are to the right', 'Alternation helps here.'],
    ], 'Alternating, decreasing, terms → 0: converges.', 'Alternating series in context'),
  ],
  'calc-u10-10-12': [
    mcq('interpretation', r`A Lagrange bound says $\lvert e^{0.5}-1.625\rvert\le0.042$. What does this guarantee?`, [
      ['The true value of $e^{0.5}$ lies between 1.583 and 1.667', 'Correct.'],
      ['$e^{0.5}=1.667$', 'The bound gives a range, not the value.'],
      ['The error is exactly 0.042', 'It is at most 0.042.'],
      ['The polynomial is wrong', 'It is an approximation with a controlled error.'],
    ], 'An error bound turns an estimate into a guaranteed interval.', 'Using an error bound'),
  ],
};

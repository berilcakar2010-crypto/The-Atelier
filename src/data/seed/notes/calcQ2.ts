/** Extra Calculus questions, units 5–7. */
import type { QSpec } from './build';
import { euler, mcq, num, simpson } from './calcKit';

const r = String.raw;
const { PI, E, sqrt, exp, log, cos, atan } = Math;

export const calcQ2: Record<string, QSpec[]> = {
  'calc-u5-5-1': [
    num(r`For $f(x)=x^2$ on $[1,3]$, find the $c$ guaranteed by the Mean Value Theorem.`, 2, r`$f'(c)=2c=\frac{9-1}{2}=4$, so $c=2$.`, 'Mean Value Theorem'),
    num(r`For $f(x)=\sqrt x$ on $[0,4]$, find the $c$ guaranteed by the Mean Value Theorem.`, 1, r`$\frac{1}{2\sqrt c}=\frac{2-0}{4}=\frac12$, so $c=1$.`, 'Mean Value Theorem'),
    mcq('transfer', 'A car travels 120 km in 1.5 hours on a road with no stops. What does the Mean Value Theorem guarantee?', [
      ['At some instant its speedometer read exactly 80 km/h', 'Correct: the average rate equals the instantaneous rate somewhere.'],
      ['It drove at 80 km/h the whole time', 'Only at some instant.'],
      ['Its top speed was 120 km/h', 'Not implied.'],
      ['It never exceeded 80 km/h', 'It may have.'],
    ], 'Position is differentiable, so the average velocity is attained.', 'MVT in context'),
  ],
  'calc-u5-5-2': [
    num(r`Find the positive critical point of $f(x)=x^3-3x$.`, 1, r`$f'(x)=3x^2-3=0\Rightarrow x=\pm1$.`, 'Critical points'),
    num(r`How many critical points does $f(x)=x^4-2x^2$ have?`, 3, r`$4x^3-4x=4x(x-1)(x+1)=0$: $x=-1,0,1$.`, 'Critical points'),
    mcq('interpretation', r`Why does the Extreme Value Theorem not guarantee a maximum for $f(x)=\frac1x$ on $(0,1]$?`, [
      ['The interval is not closed, and $f$ is unbounded near 0', 'Correct: EVT needs continuity on a closed interval.'],
      ['$f$ is not differentiable', 'It is differentiable on (0, 1].'],
      ['$f$ is decreasing', 'Decreasing functions on closed intervals do have maxima.'],
      ['It does guarantee one at $x=1$', 'The value at 1 is the minimum; there is no maximum.'],
    ], 'Check hypotheses: continuous on a closed, bounded interval.', 'Extreme Value Theorem'),
  ],
  'calc-u5-5-3': [
    num(r`$f(x)=x^3-12x$ is decreasing on an interval $(-a,a)$. Find $a$.`, 2, r`$f'=3x^2-12<0$ for $|x|<2$.`, 'Intervals of increase and decrease'),
    num(r`$f(x)=xe^{-x}$ is increasing for $x<b$. Find $b$.`, 1, r`$f'=(1-x)e^{-x}>0$ for $x<1$.`, 'Sign of the derivative'),
    mcq('interpretation', r`A sign chart for $f'$ shows: $+$ on $(-\infty,-1)$, $-$ on $(-1,4)$, $+$ on $(4,\infty)$. Where is $f$ decreasing?`, [
      ['On $(-1,4)$', 'Correct: where $f\'<0$.'],
      ['On $(-\\infty,-1)$ and $(4,\\infty)$', 'There $f$ increases.'],
      ['Only at $x=-1$ and $x=4$', 'Those are where $f\'$ changes sign.'],
      ['Nowhere', 'The chart shows a negative interval.'],
    ], 'Sign of $f\'$ ↔ direction of $f$.', 'Reading a sign chart', 1),
  ],
  'calc-u5-5-4': [
    num(r`Find the $x$-value of the relative minimum of $f(x)=x^3-3x^2$.`, 2, r`$f'=3x(x-2)$ changes from − to + at 2.`, 'First derivative test'),
    num(r`Find the relative minimum value of $f(x)=x^3-3x^2$.`, 8 - 12, r`$f(2)=8-12=-4$.`, 'First derivative test'),
    mcq('interpretation', r`The graph of $f'$ crosses the $x$-axis from below to above at $x=3$. What happens to $f$ at 3?`, [
      ['$f$ has a relative minimum', 'Correct: $f$ changes from decreasing to increasing.'],
      ['$f$ has a relative maximum', 'That is a + to − change.'],
      ['$f$ has an inflection point', 'That would be an extremum of $f\'$.'],
      ['$f(3)=0$', 'A zero of $f\'$ does not make $f$ zero.'],
    ], 'Read the sign change of $f\'$.', 'First derivative test from a graph'),
  ],
  'calc-u5-5-5': [
    num(r`Find the absolute maximum value of $f(x)=x^3-3x$ on $[0,3]$.`, 27 - 9, r`Candidates: $f(0)=0$, $f(1)=-2$, $f(3)=18$.`, 'Candidates test'),
    num(r`Find the absolute minimum value of $f(x)=x^3-3x$ on $[0,3]$.`, -2, r`The smallest candidate is $f(1)=-2$.`, 'Candidates test'),
    mcq('concept', 'Which points must you check in the candidates test on a closed interval?', [
      ['Critical points inside the interval and both endpoints', 'Correct.'],
      ['Only the critical points', 'Endpoints can give the extreme.'],
      ['Only the endpoints', 'Interior extrema are missed.'],
      ['Where $f(x)=0$', 'Zeros of $f$ are unrelated.'],
    ], 'Compare the function values at all candidates.', 'Candidates test', 1),
  ],
  'calc-u5-5-6': [
    num(r`Find the inflection point ($x$-value) of $f(x)=x^3-6x^2+1$.`, 2, r`$f''=6x-12$ changes sign at 2.`, 'Inflection points'),
    num(r`Find the inflection point ($x$-value) of $f(x)=xe^x$.`, -2, r`$f''=(x+2)e^x$ changes sign at $-2$.`, 'Inflection points'),
    mcq('interpretation', r`$f''(x)=12x^2$. Does $f$ have an inflection point at $x=0$?`, [
      ['No: $f\'\'$ is 0 there but does not change sign', 'Correct: $f$ (e.g. $x^4$) is concave up on both sides.'],
      ['Yes, because $f\'\'(0)=0$', '$f\'\'=0$ is necessary, not sufficient.'],
      ['Yes, because $f$ is a polynomial', 'Not every polynomial has one.'],
      ['Cannot tell', 'The sign of $12x^2$ is known.'],
    ], 'An inflection needs a change in concavity.', 'Concavity'),
  ],
  'calc-u5-5-7': [
    num(r`For $f(x)=x^3-3x$, find $f''(-1)$.`, -6, r`$f''=6x$.`, 'Second derivative test'),
    num(r`$f(x)=2x^3-3x^2-12x$ has a critical point at $x=2$. Find $f''(2)$.`, 24 - 6, r`$f''=12x-6=18>0$: a minimum.`, 'Second derivative test'),
    mcq('interpretation', r`At a critical point $c$, $f''(c)=0$. What does the second derivative test say?`, [
      ['Nothing: the test is inconclusive, so use the first derivative test', 'Correct.'],
      ['There is an inflection point', 'Not necessarily ($x^4$ at 0 is a minimum).'],
      ['There is a maximum', 'Not necessarily.'],
      ['There is no extremum', 'There might be one.'],
    ], 'The second derivative test fails when $f\'\'(c)=0$.', 'Limits of the second derivative test'),
  ],
  'calc-u5-5-8': [
    num(r`$f'(x)=(x-1)(x+2)^2$. How many relative extrema does $f$ have?`, 1, r`$f'$ changes sign only at $x=1$; at $-2$ the squared factor keeps the sign.`, 'Extrema from the derivative'),
    num(r`$f'(x)=x^2-4$. How many relative extrema does $f$ have?`, 2, r`$f'$ changes sign at $\pm2$.`, 'Extrema from the derivative'),
    mcq('interpretation', r`The graph of $f'$ has a relative maximum at $x=1$. What does $f$ have at $x=1$?`, [
      ['An inflection point', 'Correct: $f\'$ switches from increasing to decreasing, so concavity changes.'],
      ['A relative maximum', 'That needs $f\'$ to change sign.'],
      ['A relative minimum', 'That needs $f\'$ to change from − to +.'],
      ['A zero', 'Not implied.'],
    ], 'Extrema of $f\'$ are inflection points of $f$.', 'Connecting graphs of f and f′'),
  ],
  'calc-u5-5-9': [
    num(r`$f'(x)=3x^2-6x$. At what $x$ is $f'$ smallest (the steepest descent of $f$)?`, 1, r`$f''=6x-6=0$ at $x=1$.`, "Connecting f, f′ and f″"),
    num(r`$f'(x)=x^3-3x$. How many inflection points does $f$ have?`, 2, r`$f''=3x^2-3$ changes sign at $\pm1$.`, 'Inflection points from f′'),
    mcq('interpretation', r`On an interval, $f'>0$ and $f''<0$. Describe $f$.`, [
      ['Increasing and concave down: rising more and more slowly', 'Correct.'],
      ['Decreasing and concave down', '$f\'>0$ means increasing.'],
      ['Increasing and concave up', '$f\'\'<0$ means concave down.'],
      ['Constant', '$f\'\\neq0$.'],
    ], 'Sign of $f\'$ → direction; sign of $f\'\'$ → bending.', 'Reading f′ and f″ together', 1),
  ],
  'calc-u5-5-10': [
    num(r`A rectangle has perimeter 40 m. What is its largest possible area (m²)?`, 100, r`$A=x(20-x)$, maximised at $x=10$.`, 'Optimisation'),
    num(r`Find the minimum value of $x+\frac1x$ for $x>0$.`, 2, r`$1-\frac1{x^2}=0$ at $x=1$; value 2.`, 'Optimisation'),
    mcq('concept', 'After finding a critical point in an optimisation problem on a closed interval, what else must you check?', [
      ['The endpoints, and that the critical point is a max (or min) as required', 'Correct.'],
      ['Nothing', 'The best value may be at an endpoint.'],
      ['That the function is a polynomial', 'Not required.'],
      ['That $f(x)=0$ there', 'Not relevant.'],
    ], 'Justify the extreme with a test or the candidates test.', 'Justifying optimisation answers', 1),
  ],
  'calc-u5-5-11': [
    num(r`Squares of side $x$ are cut from the corners of a 12×12 cm sheet, which is folded into an open box. Find the maximum volume (cm³).`, 2 * (12 - 4) ** 2, r`$V=x(12-2x)^2$; $V'=0$ at $x=2$, $V=128$.`, 'Optimisation: box'),
    num(r`A farmer fences a rectangle against a river (no fence on that side) with 120 m of fence. Find the largest area (m²).`, 30 * 60, r`$A=x(120-2x)$, max at $x=30$: $1800$.`, 'Optimisation: fencing'),
    mcq('transfer', 'A can must hold 500 cm³ using as little metal as possible. Which function do you minimise?', [
      ['Surface area $2\\pi r^2+2\\pi rh$, after using $\\pi r^2h=500$ to remove $h$', 'Correct: minimise the material, constrained by the volume.'],
      ['Volume $\\pi r^2h$', 'The volume is fixed.'],
      ['The radius $r$', 'Smallest radius makes the can very tall and wasteful.'],
      ['$h$', 'Height alone is not the cost.'],
    ], 'Optimise the quantity you care about, using the constraint to get one variable.', 'Setting up optimisation'),
  ],
  'calc-u5-5-12': [
    num(r`On the ellipse $4x^2+y^2=16$, at what positive $x$ is the tangent vertical?`, 2, r`$\frac{dy}{dx}=-\frac{4x}{y}$ is undefined when $y=0$, i.e. $x=\pm2$.`, 'Vertical tangents of implicit curves'),
    num(r`On $x^2+xy+y^2=3$, how many points have a horizontal tangent?`, 2, r`$y'=-\frac{2x+y}{x+2y}=0\Rightarrow y=-2x$; substituting gives $3x^2=3$, $x=\pm1$.`, 'Horizontal tangents of implicit curves'),
    mcq('interpretation', r`For an implicit curve, $\frac{dy}{dx}=\frac{0}{5}$ at one point and $\frac{4}{0}$ at another. Describe the tangents.`, [
      ['Horizontal at the first, vertical at the second', 'Correct.'],
      ['Vertical at the first, horizontal at the second', 'Swapped.'],
      ['Both horizontal', 'Division by zero is not slope 0.'],
      ['Neither point has a tangent', 'Both do.'],
    ], 'Zero numerator → horizontal; zero denominator → vertical.', 'Implicit relation behaviour'),
  ],
  'calc-u6-6-1': [
    num(r`Water flows into a tank at 3 L/min for 4 minutes, then at 1 L/min for 2 minutes. How much water enters (L)?`, 3 * 4 + 1 * 2, '12 + 2 = 14 L.', 'Accumulation as area under a rate'),
    num(r`A car's velocity is 10 m/s for 5 s, then −4 m/s for 3 s. What is its net displacement (m)?`, 50 - 12, '50 − 12 = 38 m.', 'Net change from a rate'),
    mcq('interpretation', 'A rate graph lies below the $t$-axis for part of the time. What does the area of that part represent?', [
      ['A decrease in the accumulated quantity', 'Correct: negative rate removes amount.'],
      ['An increase, since area is always positive', 'Signed area counts it as negative.'],
      ['Nothing; it is ignored', 'It changes the total.'],
      ['The total distance only', 'For net change it subtracts.'],
    ], 'Area under a rate graph = net change, with sign.', 'Signed area'),
  ],
  'calc-u6-6-3': [
    num(r`Evaluate $\displaystyle\sum_{k=1}^{4}k^2$.`, 30, '1 + 4 + 9 + 16 = 30.', 'Summation notation'),
    num(r`Compute the right Riemann sum for $x^2$ on $[0,2]$ with 4 equal subintervals.`, 0.5 * (0.25 + 1 + 2.25 + 4), r`$0.5(0.5^2+1^2+1.5^2+2^2)=3.75$.`, 'Riemann sum computation', 2),
    mcq('interpretation', r`Which integral equals $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\left(2+\frac{3k}{n}\right)^2\frac{3}{n}$?`, [
      ['$\\int_2^5 x^2\\,dx$', 'Correct: $\\Delta x=3/n$ starting at 2.'],
      ['$\\int_0^3 x^2\\,dx$', 'The sample points start at 2.'],
      ['$\\int_2^3 x^2\\,dx$', 'The width is 3, so the end is 5.'],
      ['$\\int_0^5 x^2\\,dx$', 'The start is 2.'],
    ], 'Identify $\\Delta x$, the start point, and the function.', 'Limit of a Riemann sum as an integral'),
  ],
  'calc-u6-6-4': [
    num(r`$g(x)=\displaystyle\int_0^x t^2\,dt$. Find $g'(3)$.`, 9, r`FTC: $g'(x)=x^2$.`, 'FTC part 1'),
    num(r`Find $\frac{d}{dx}\displaystyle\int_1^{x^2}\cos t\,dt$ at $x=1$.`, cos(1) * 2, r`Chain rule: $\cos(x^2)\cdot2x=2\cos1$.`, 'FTC with chain rule', 3),
    mcq('interpretation', r`$F(x)=\displaystyle\int_0^x f(t)\,dt$. Where $f$ is positive, what does $F$ do?`, [
      ['$F$ increases', 'Correct: $F\'=f>0$.'],
      ['$F$ decreases', 'Only where $f<0$.'],
      ['$F$ is positive', 'F could still be negative if earlier area was negative.'],
      ['$F$ is constant', 'Only where $f=0$.'],
    ], 'The accumulation function’s derivative is the integrand.', 'Accumulation functions'),
  ],
  'calc-u6-6-5': [
    num(r`$g(x)=\displaystyle\int_0^x (t-2)\,dt$. At what $x$ does $g$ have its minimum?`, 2, r`$g'(x)=x-2$ changes from − to + at 2.`, 'Extrema of accumulation functions'),
    num(r`What is that minimum value $g(2)$?`, simpson((t) => t - 2, 0, 2), r`$\int_0^2(t-2)\,dt=2-4=-2$.`, 'Evaluating accumulation functions'),
    mcq('interpretation', r`$g(x)=\displaystyle\int_0^x f(t)\,dt$ and $f$ is increasing. What is true of $g$?`, [
      ['$g$ is concave up', 'Correct: $g\'\'=f\'>0$.'],
      ['$g$ is increasing', 'Only where $f>0$.'],
      ['$g$ is concave down', 'That needs $f$ decreasing.'],
      ['$g$ is linear', 'Only if $f$ is constant.'],
    ], 'Behaviour of $f$ ↔ slope of $g$; behaviour of $f\'$ ↔ concavity of $g$.', 'Accumulation function behaviour'),
  ],
  'calc-u6-6-6': [
    num(r`$\int_0^5 f=7$ and $\int_0^2 f=3$. Find $\int_2^5 f$.`, 4, 'Additivity: 7 − 3.', 'Properties of definite integrals'),
    num(r`With $\int_0^5 f=7$, find $\displaystyle\int_5^0 2f(x)\,dx$.`, -14, 'Reversing the limits changes the sign; the constant factors out.', 'Properties of definite integrals'),
    mcq('interpretation', r`$f$ is odd. What is $\displaystyle\int_{-3}^{3} f(x)\,dx$?`, [
      ['0: the signed areas on each side cancel', 'Correct.'],
      ['$2\\int_0^3 f$', 'That is for even functions.'],
      ['It cannot be found without $f$', 'Symmetry settles it.'],
      ['$f(3)-f(-3)$', 'That is not the integral.'],
    ], 'Odd symmetry gives cancelling areas.', 'Symmetry and integrals'),
  ],
  'calc-u6-6-7': [
    num(r`Evaluate $\displaystyle\int_1^3 x^2\,dx$.`, simpson((x) => x * x, 1, 3), r`$\left[\frac{x^3}{3}\right]_1^3=\frac{26}{3}$.`, 'FTC part 2'),
    num(r`Evaluate $\displaystyle\int_0^{\pi}\sin x\,dx$.`, 2, r`$[-\cos x]_0^\pi=2$.`, 'FTC part 2'),
    mcq('transfer', r`$v(t)$ is velocity in m/s. What does $\displaystyle\int_0^{10}v(t)\,dt=35$ mean?`, [
      ['Over the first 10 s the object ends 35 m from where it started (net)', 'Correct: the integral of velocity is displacement.'],
      ['It travelled 35 m in total', 'Total distance uses $|v|$.'],
      ['Its velocity at 10 s is 35 m/s', 'That is $v(10)$.'],
      ['Its average velocity is 35 m/s', 'Average velocity is 3.5 m/s.'],
    ], 'Integral of a rate = net change.', 'Net change theorem'),
  ],
  'calc-u6-6-8': [
    num(r`$F'(x)=3x^2+2$ and $F(0)=1$. Find $F(2)$.`, 8 + 4 + 1, r`$F=x^3+2x+1$.`, 'Antiderivatives with initial condition'),
    num(r`$F'(x)=\cos x$ and $F(0)=2$. Find $F(\pi/2)$.`, 3, r`$F=\sin x+2$.`, 'Antiderivatives with initial condition'),
    mcq('concept', r`Why does $\int 2x\,dx=x^2+C$ include $+C$?`, [
      ['Every function $x^2+C$ has derivative $2x$, so there is a whole family of antiderivatives', 'Correct.'],
      ['C stands for the chain rule', 'It is a constant.'],
      ['It is optional decoration', 'Leaving it out loses solutions.'],
      ['Because $2x$ has a constant term', 'It does not.'],
    ], 'Antiderivatives are determined up to a constant.', 'Indefinite integrals', 1),
  ],
  'calc-u6-6-9': [
    num(r`Evaluate $\displaystyle\int_0^1 2x(x^2+1)^3\,dx$.`, simpson((x) => 2 * x * (x * x + 1) ** 3, 0, 1), r`$u=x^2+1$: $\int_1^2u^3\,du=\frac{16-1}{4}$.`, 'u-substitution', 2),
    num(r`Evaluate $\displaystyle\int_0^{\pi/2}\sin x\cos x\,dx$.`, 0.5, r`$u=\sin x$: $\int_0^1u\,du=\frac12$.`, 'u-substitution', 1),
    mcq('transfer', r`Which substitution best simplifies $\displaystyle\int \frac{e^{\sqrt x}}{\sqrt x}\,dx$?`, [
      ['$u=\\sqrt x$', 'Correct: $du=\\frac{1}{2\\sqrt x}dx$ is already in the integral.'],
      ['$u=e^x$', 'That does not match the expression.'],
      ['$u=\\frac{1}{\\sqrt x}$', 'Its derivative is not present.'],
      ['$u=x$', 'That changes nothing.'],
    ], 'Choose $u$ whose derivative appears as a factor.', 'Choosing u'),
  ],
  'calc-u6-6-10': [
    num(r`Evaluate $\displaystyle\int_0^1\frac{x^2+1}{x+1}\,dx$.`, simpson((x) => (x * x + 1) / (x + 1), 0, 1), r`$\frac{x^2+1}{x+1}=x-1+\frac{2}{x+1}$, giving $\frac12-1+2\ln2$.`, 'Integrating after long division'),
    num(r`Evaluate $\displaystyle\int_0^1\frac{dx}{x^2+2x+2}$.`, atan(2) - PI / 4, r`$x^2+2x+2=(x+1)^2+1$: $[\arctan(x+1)]_0^1$.`, 'Completing the square'),
    mcq('interpretation', r`Why divide before integrating $\displaystyle\int\frac{x^3}{x-1}\,dx$?`, [
      ['The numerator\'s degree is at least the denominator\'s; division leaves a polynomial plus a simple fraction', 'Correct.'],
      ['Division is always required for fractions', 'Not when the numerator has lower degree.'],
      ['To make the denominator zero', 'That is never the aim.'],
      ['Because $x-1$ cannot be integrated', '$\\frac1{x-1}$ integrates to a log.'],
    ], 'Improper rational functions are divided first.', 'Long division in integration'),
  ],
  'calc-u6-6-11': [
    num(r`Evaluate $\displaystyle\int_0^1 xe^x\,dx$.`, 1, r`Parts: $[xe^x-e^x]_0^1=0-(-1)=1$.`, 'Integration by parts'),
    num(r`Evaluate $\displaystyle\int_0^{\pi}x\sin x\,dx$.`, PI, r`Parts: $[-x\cos x+\sin x]_0^\pi=\pi$.`, 'Integration by parts', 3),
    mcq('transfer', r`For $\int x^2\ln x\,dx$, which choice of $u$ is best?`, [
      ['$u=\\ln x$, $dv=x^2dx$', 'Correct: differentiating ln simplifies it, and $x^2$ is easy to integrate.'],
      ['$u=x^2$, $dv=\\ln x\\,dx$', 'Integrating ln x first makes it harder.'],
      ['$u=x^2\\ln x$, $dv=dx$', 'This makes the integral worse.'],
      ['Parts cannot be used', 'It can.'],
    ], 'LIATE: logs first.', 'Choosing parts'),
  ],
  'calc-u6-6-12': [
    num(r`Evaluate $\displaystyle\int_2^3\frac{dx}{x(x-1)}$.`, log(4 / 3), r`$\frac{1}{x(x-1)}=\frac{1}{x-1}-\frac1x$: $\left[\ln\frac{x-1}{x}\right]_2^3=\ln\frac43$.`, 'Partial fractions', 4),
    num(r`Evaluate $\displaystyle\int_2^4\frac{dx}{x^2-1}$.`, 0.5 * log(9 / 5), r`$\frac12\left[\ln\frac{x-1}{x+1}\right]_2^4=\frac12\ln\frac95$.`, 'Partial fractions', 4),
    mcq('interpretation', r`Decompose $\frac{5x+1}{(x-1)(x+2)}=\frac{A}{x-1}+\frac{B}{x+2}$. What are $A$ and $B$?`, [
      ['$A=2,\\ B=3$', 'Correct: $5x+1=A(x+2)+B(x-1)$; $x=1$ gives $A=2$, $x=-2$ gives $B=3$.'],
      ['$A=3,\\ B=2$', 'Swapped.'],
      ['$A=5,\\ B=1$', 'Those are the numerator coefficients.'],
      ['$A=1,\\ B=5$', 'Check by substituting $x=1$.'],
    ], 'Substitute the roots to isolate each constant.', 'Partial fraction decomposition'),
  ],
  'calc-u6-6-13': [
    num(r`Evaluate $\displaystyle\int_1^\infty\frac{dx}{x^2}$.`, 1, r`$\lim_{b\to\infty}\left(1-\frac1b\right)=1$.`, 'Improper integrals'),
    num(r`Evaluate $\displaystyle\int_0^\infty e^{-2x}\,dx$.`, 0.5, r`$\lim_{b\to\infty}\frac{1-e^{-2b}}{2}=\frac12$.`, 'Improper integrals', 1),
    mcq('interpretation', r`Why does $\displaystyle\int_1^\infty\frac{dx}{x}$ diverge while $\displaystyle\int_1^\infty\frac{dx}{x^2}$ converges?`, [
      ['$\\ln b\\to\\infty$, but $1-\\frac1b\\to1$: $\\frac1x$ does not shrink fast enough', 'Correct.'],
      ['Because $\\frac1x$ is never zero', 'Neither is $\\frac1{x^2}$.'],
      ['Both converge', 'The first diverges.'],
      ['Both diverge', 'The second converges to 1.'],
    ], 'Compare how fast the integrand decays: $p>1$ converges.', 'Convergence of improper integrals'),
  ],
  'calc-u6-6-14': [
    num(r`Evaluate $\displaystyle\int_0^1\frac{x}{x^2+1}\,dx$.`, 0.5 * log(2), r`$u=x^2+1$: $\frac12\ln2$.`, 'Selecting a technique', 4),
    num(r`Evaluate $\displaystyle\int_0^1 x^2e^x\,dx$.`, E - 2, r`Parts twice: $[(x^2-2x+2)e^x]_0^1=e-2$.`, 'Selecting a technique', 4),
    mcq('transfer', 'Match the integral to the best first technique: $\\int\\frac{dx}{x^2-4}$.', [
      ['Partial fractions', 'Correct: the denominator factors as $(x-2)(x+2)$.'],
      ['Integration by parts', 'There is no product to split.'],
      ['u-substitution with $u=x^2-4$', 'Its derivative $2x$ is not in the numerator.'],
      ['Power rule', 'This is not a power of $x$.'],
    ], 'Look at the structure before choosing.', 'Selecting techniques'),
  ],
  'calc-u7-7-1': [
    num(r`$\frac{dy}{dt}=ky$. When $y=50$, $\frac{dy}{dt}=10$. Find $k$.`, 0.2, r`$k=\frac{10}{50}$.`, 'Proportional growth model', 1),
    num(r`Newton's law of cooling: $\frac{dT}{dt}=-0.1(T-20)$. Find $\frac{dT}{dt}$ when $T=80$.`, -6, r`$-0.1(60)=-6$ °C/min.`, 'Newton’s law of cooling'),
    mcq('transfer', 'A rumour spreads at a rate proportional to the product of the number who have heard it, $y$, and the number who have not, $N-y$. Which model fits?', [
      ['$\\frac{dy}{dt}=ky(N-y)$', 'Correct: a logistic model.'],
      ['$\\frac{dy}{dt}=ky$', 'This ignores those who have not heard it.'],
      ['$\\frac{dy}{dt}=k(N-y)$', 'This ignores the spreaders.'],
      ['$\\frac{dy}{dt}=k$', 'A constant rate is not proportional to anything.'],
    ], 'Translate "proportional to" into multiplication by $k$.', 'Writing differential equations'),
  ],
  'calc-u7-7-2': [
    num(r`$y=Ce^{3x}$ satisfies $y'=ky$. Find $k$.`, 3, r`$y'=3Ce^{3x}=3y$.`, 'Verifying solutions'),
    num(r`For which larger $r$ does $y=e^{rx}$ solve $y''-5y'+6y=0$?`, 3, r`$r^2-5r+6=0$: $r=2,3$.`, 'Verifying solutions'),
    mcq('concept', r`Which function solves $\frac{dy}{dx}=2x$?`, [
      ['$y=x^2+7$', 'Correct: its derivative is $2x$.'],
      ['$y=2$', 'Its derivative is 0.'],
      ['$y=2x^2$', 'Its derivative is $4x$.'],
      ['$y=e^{2x}$', 'Its derivative is $2e^{2x}$.'],
    ], 'Substitute the candidate into the equation.', 'Verifying solutions', 1),
  ],
  'calc-u7-7-3': [
    num(r`For $\frac{dy}{dx}=x+y$, what slope is drawn at $(1,2)$?`, 3, '1 + 2.', 'Slope fields'),
    num(r`For $\frac{dy}{dx}=\frac{x}{y}$, what slope is drawn at $(2,-1)$?`, -2, '2 / (−1).', 'Slope fields'),
    mcq('interpretation', 'In a slope field, every segment in each vertical column is parallel, but slopes change from column to column. Which equation could it be?', [
      ['$\\frac{dy}{dx}=x^2$', 'Correct: slope depends only on $x$.'],
      ['$\\frac{dy}{dx}=y$', 'Slope would depend only on $y$ (rows parallel).'],
      ['$\\frac{dy}{dx}=x+y$', 'Slope would change down a column.'],
      ['$\\frac{dy}{dx}=xy$', 'Slope would change down a column.'],
    ], 'Look for which variable the slope ignores.', 'Reading slope fields'),
  ],
  'calc-u7-7-4': [
    num(r`How many equilibrium (constant) solutions does $\frac{dy}{dx}=y(4-y)$ have?`, 2, r`$y=0$ and $y=4$.`, 'Equilibrium solutions'),
    num(r`For $\frac{dy}{dx}=y(4-y)$ with $y(0)=1$, find $\displaystyle\lim_{x\to\infty}y$.`, 4, 'Between 0 and 4 the slope is positive, so $y$ rises toward the equilibrium 4.', 'Long-run behaviour from a slope field'),
    mcq('interpretation', r`For $\frac{dy}{dx}=y-2$, a solution starts at $y(0)=3$. What happens?`, [
      ['It grows away from 2 without bound', 'Correct: above 2 the slope is positive and increases.'],
      ['It approaches 2', 'That happens only for a stable equilibrium.'],
      ['It stays at 3', 'The slope at 3 is 1, not 0.'],
      ['It decreases to 0', 'The slope is positive above 2.'],
    ], 'Equilibrium $y=2$ is unstable.', 'Stability of equilibria'),
  ],
  'calc-u7-7-5': [
    num(r`$\frac{dy}{dx}=x+y$, $y(0)=1$. Use Euler's method with step 0.1 to estimate $y(0.2)$.`, euler((x, y) => x + y, 0, 1, 0.1, 2), r`$y_1=1+0.1(1)=1.1$; $y_2=1.1+0.1(0.1+1.1)=1.22$.`, "Euler's method", 2),
    num(r`$\frac{dy}{dx}=y$, $y(0)=1$. Use Euler's method with step 0.5 to estimate $y(1)$.`, euler((_x, y) => y, 0, 1, 0.5, 2), r`$1\to1.5\to2.25$.`, "Euler's method", 2),
    mcq('interpretation', r`The true solution of $y'=y$ is $e^x$, and Euler gave $2.25<e$. Why is Euler's estimate too low here?`, [
      ['The solution is concave up, so each tangent step falls below the curve', 'Correct.'],
      ['Euler always underestimates', 'It overestimates for concave-down solutions.'],
      ['The step size is too small', 'A smaller step would be more accurate.'],
      ['Rounding error', 'The error is from the method, not rounding.'],
    ], 'Concavity decides the direction of Euler’s error.', "Error in Euler's method"),
  ],
  'calc-u7-7-6': [
    num(r`Solve $\frac{dy}{dx}=xy$ with $y(0)=2$, and find $y(1)$.`, 2 * exp(0.5), r`$\ln|y|=\frac{x^2}{2}+C$, so $y=2e^{x^2/2}$ and $y(1)=2\sqrt e$.`, 'Separation of variables', 3),
    num(r`Solve $\frac{dy}{dx}=\frac{2x}{y}$ with $y(0)=3$ ($y>0$), and find $y(2)$.`, sqrt(8 + 9), r`$y\,dy=2x\,dx$: $\frac{y^2}{2}=x^2+\frac92$, so $y=\sqrt{2x^2+9}$.`, 'Separation of variables', 3),
    mcq('interpretation', r`A student separates $\frac{dy}{dx}=xy$ and writes $\ln y=\frac{x^2}{2}$, then $y=e^{x^2/2}$. What did they lose?`, [
      ['The constant of integration, so the solution cannot match a general initial value', 'Correct.'],
      ['Nothing', 'The +C is missing.'],
      ['A factor of 2', 'The integration is fine apart from +C.'],
      ['The chain rule', 'No chain rule is needed here.'],
    ], 'Add +C as soon as you integrate.', 'General vs particular solutions'),
  ],
  'calc-u7-7-7': [
    num(r`Solve $\frac{dy}{dx}=y^2$ with $y(0)=1$, and find $y(0.5)$.`, 1 / (1 - 0.5), r`$-\frac1y=x+C$; $C=-1$; $y=\frac{1}{1-x}$.`, 'Particular solutions'),
    num(r`Solve $\frac{dy}{dx}=6x^2$ with $y(1)=3$, and find $y(2)$.`, 2 * 8 + 1, r`$y=2x^3+C$, $C=1$.`, 'Particular solutions'),
    mcq('interpretation', r`The solution $y=\frac{1}{1-x}$ of $y'=y^2,\ y(0)=1$ is valid only for $x<1$. Why?`, [
      ['It blows up at $x=1$, so the solution through $(0,1)$ cannot continue past it', 'Correct.'],
      ['Because $y$ must be positive', 'That alone does not set the domain.'],
      ['Because $y\'=y^2$ is undefined at $x=1$', 'The equation is fine; the solution is not.'],
      ['It is valid for all $x$', 'There is a vertical asymptote at 1.'],
    ], 'A particular solution lives on an interval containing the initial point.', 'Domain of a particular solution'),
  ],
  'calc-u7-7-8': [
    num(r`A substance has half-life 5 years. Starting from 100 g, how much remains after 12 years (g)?`, 100 * 0.5 ** (12 / 5), r`$100\left(\frac12\right)^{12/5}$.`, 'Exponential decay', 2),
    num(r`$\frac{dP}{dt}=0.07P$. Find the doubling time.`, log(2) / 0.07, r`$\frac{\ln2}{0.07}$.`, 'Doubling time', 2),
    mcq('transfer', 'Which situation is modelled by $\\frac{dy}{dt}=ky$ with $k<0$?', [
      ['A drug leaving the bloodstream at a rate proportional to the amount present', 'Correct.'],
      ['A population limited by food', 'That is logistic.'],
      ['Water filling at a constant rate', 'That is $\\frac{dy}{dt}=c$.'],
      ['A savings account with fixed deposits', 'Deposits add a constant term.'],
    ], 'Proportional decay → exponential model.', 'Exponential models in context'),
  ],
  'calc-u7-7-9': [
    num(r`$\frac{dP}{dt}=0.2P\left(1-\frac{P}{500}\right)$. At what population is growth fastest?`, 250, 'Logistic growth is fastest at $K/2$.', 'Logistic growth'),
    num(r`For the same model, what is the fastest growth rate?`, 0.2 * 250 * 0.5, r`$0.2\cdot250\cdot\frac12=25$.`, 'Logistic growth'),
    mcq('interpretation', r`A logistic population starts above its carrying capacity. What happens?`, [
      ['It decreases toward the carrying capacity', 'Correct: $1-P/K<0$.'],
      ['It grows without bound', 'Growth is negative above $K$.'],
      ['It drops to zero', 'It levels at $K$.'],
      ['It stays constant', 'Only at $P=K$.'],
    ], 'Sign of $1-P/K$.', 'Logistic behaviour'),
  ],
};


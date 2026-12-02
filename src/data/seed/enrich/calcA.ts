import type { Enrichment } from './kit';

const r = String.raw;

/** AP Calculus BC: Unit 0 (foundations), Unit 1 (limits) and Unit 2 (derivatives). */
export const calcEnrichA: Record<string, Enrichment> = {
  'calc-u0-functions': {
    pf: [r`$f^{-1}(x)$ means $\dfrac{1}{f(x)}$.`, r`$f^{-1}$ is the inverse function, which undoes $f$: if $f(2)=7$ then $f^{-1}(7)=2$. The reciprocal is written $\dfrac{1}{f(x)}$ or $[f(x)]^{-1}$. For $f(x)=2x$, $f^{-1}(x)=\frac x2$ but $\frac1{f(x)}=\frac1{2x}$.`],
    x: ['Restricting domains to get an inverse', r`$f(x)=x^2$ is not one-to-one on $\mathbb R$, so it has no inverse there. Restrict to $x\ge0$ and it becomes one-to-one with inverse $\sqrt x$. The same trick defines $\arcsin$: sine is restricted to $[-\frac\pi2,\frac\pi2]$. Which piece you keep decides which inverse you get.`],
    steps: [
      [r`If $f(x)=x^2+1$ and $g(x)=3x$, what is $f(g(2))$?`, r`Compute $g(2)$ first.`, 37, r`$g(2)=6$, then $f(6)=36+1=37$.`],
      [r`Find $f^{-1}(x)$ for $f(x)=\dfrac{x-4}{3}$.`, r`Swap $x$ and $y$, then solve for $y$.`, [r`$3x+4$`, r`$3x-4$`, r`$\dfrac{3}{x-4}$`], r`$x=\frac{y-4}{3}\Rightarrow y=3x+4$: multiply by 3 and add 4 undoes subtract 4 then divide by 3.`],
    ],
    qs: [
      { stem: r`$f(x)=\sqrt{x-2}$ and $g(x)=x^2$. What is the domain of $f\circ g$?`, skill: 'application', opts: [[r`$x\le-\sqrt2$ or $x\ge\sqrt2$`, 'Correct: need $x^2-2\\ge0$.'], [r`$x\ge2$`, 'That is the domain of $f$, not $f\\circ g$.'], ['All real numbers', 'The square root needs a non-negative input.'], [r`$x\ge\sqrt2$ only`, 'Negative $x$ with $x^2\\ge2$ also work.']], sol: r`$f(g(x))=\sqrt{x^2-2}$ needs $x^2\ge2$, i.e. $|x|\ge\sqrt2$.`, concept: 'Domain of a composition' },
      { stem: r`The temperature of a cup of tea is $T(t)$ °C after $t$ minutes, with $T$ decreasing. What does $T^{-1}(40)=12$ mean?`, skill: 'transfer', opts: [['The tea reaches 40 °C after 12 minutes', 'Correct: the inverse takes a temperature and returns a time.'], ['After 40 minutes the tea is 12 °C', 'That reverses the roles.'], ['The tea cools 40 °C in 12 minutes', 'The inverse is not a rate.'], [r`$\frac{1}{T(40)}=12$`, 'The inverse is not the reciprocal.']], sol: 'If $T^{-1}(40)=12$ then $T(12)=40$.', concept: 'Interpreting inverse functions in context' },
    ],
  },
  'calc-u0-algebra': {
    terms: [['Factor', 'An expression multiplied by another; factoring rewrites a sum as a product.'], ['Conjugate', r`For $a+\sqrt b$, the expression $a-\sqrt b$; their product removes the root.`], ['Rational expression', 'A quotient of two polynomials.'], ['Completing the square', r`Rewriting $x^2+bx+c$ as $(x+\frac b2)^2+c-\frac{b^2}{4}$.`]],
    ex: ['Preparing a function to differentiate', r`Rewrite $f(x)=\dfrac{3x^2-2\sqrt x+5}{x}$ as a sum of powers of $x$.`, r`Divide each term by $x$: $3x-2x^{1/2}x^{-1}+5x^{-1}=3x-2x^{-1/2}+5x^{-1}$. Now each term can be differentiated with the power rule.`],
    x: ['Why cancelling needs care', r`$\dfrac{x^2-9}{x-3}=x+3$ only for $x\ne3$. The two expressions agree everywhere except at $x=3$, where the left side is undefined. This is exactly the situation limits handle: the graph is a line with a hole.`],
    steps: [
      [r`Factor $x^3-8$.`, r`Use $a^3-b^3=(a-b)(a^2+ab+b^2)$ with $b=2$.`, [r`$(x-2)(x^2+2x+4)$`, r`$(x-2)^3$`, r`$(x-2)(x^2-2x+4)$`], r`$a=x$, $b=2$: $(x-2)(x^2+2x+4)$.`],
      [r`Write $\dfrac{1}{\sqrt[3]{x^2}}$ as a power of $x$. What is the exponent?`, r`A cube root is a power $\frac13$; a reciprocal makes it negative.`, -0.6667, r`$x^{-2/3}$, so the exponent is $-\frac23\approx-0.667$.`],
    ],
    qs: [
      { stem: r`Complete the square: $x^2-6x+11=(x-h)^2+k$. What is $k$?`, skill: 'application', num: 2, tol: 0, sol: r`$x^2-6x+9+2=(x-3)^2+2$, so $k=2$.`, concept: 'Completing the square' },
      { stem: r`A student simplifies $\dfrac{x+4}{x}$ to $4$ by "cancelling the $x$". What is wrong?`, skill: 'transfer', opts: [['Only common factors can cancel, and $x$ is a term, not a factor, of the numerator', 'Correct.'], ['Nothing: the answer is right', 'Try $x=1$: $5\\ne4$.'], ['They should have got $x+4$', 'Still wrong.'], ['It should be $1+4=5$', 'That works only for $x=1$.']], sol: r`$\frac{x+4}{x}=1+\frac4x$. Cancelling is only valid for factors of the whole numerator and denominator.`, concept: 'Cancel factors, not terms' },
    ],
  },
  'calc-u0-explog': {
    terms: [['Exponential function', r`$f(x)=a\,b^x$ with $b>0$, $b\ne1$: multiplies by $b$ for each unit of $x$.`], ['Natural base $e$', r`$e\approx2.71828$, the base whose graph has slope 1 at $x=0$.`], ['Logarithm', r`$\log_b y=x$ means $b^x=y$; the inverse of $b^x$.`], ['Half-life / doubling time', 'Time for a quantity to halve or double under exponential change.']],
    ex: ['Solving for time', r`A culture doubles every 3 hours, starting at 500 cells. When will it reach 8000?`, r`$N(t)=500\cdot2^{t/3}$. Set $500\cdot2^{t/3}=8000\Rightarrow2^{t/3}=16=2^4$, so $t/3=4$ and $t=12$ hours. If the numbers did not line up, take logs: $t=3\ln16/\ln2$.`],
    pf: [r`$\ln(a+b)=\ln a+\ln b$.`, r`The product law is $\ln(ab)=\ln a+\ln b$. There is no rule for the log of a sum: $\ln(1+1)=\ln2\approx0.69$, but $\ln1+\ln1=0$.`],
    x: ['Why $e$ is natural', r`Compound 1 at 100% interest $n$ times a year: $(1+\frac1n)^n$. As $n\to\infty$ this approaches $e$. Continuous growth at rate $k$ gives $e^{kt}$, and $\frac{d}{dx}e^x=e^x$: the function is its own rate of change, which is why $e$ runs through calculus.`],
    steps: [
      [r`Solve $e^{2x}=7$. Give $x$ to 3 decimal places.`, r`Take $\ln$ of both sides.`, 0.973, r`$2x=\ln7\approx1.946$, so $x\approx0.973$.`],
      [r`Simplify $\ln\dfrac{e^5}{e^2}$.`, r`Quotient law, or simplify inside first.`, 3, r`$\ln e^3=3$.`],
    ],
    qs: [
      { stem: r`A drug decays with a half-life of 6 hours. What fraction remains after 18 hours?`, skill: 'application', num: 0.125, tol: 0.001, sol: r`18 h is three half-lives: $(\frac12)^3=\frac18$.`, concept: 'Half-life' },
      { stem: r`A scientist plots $\ln y$ against $x$ and gets a straight line with slope 0.4 and intercept 1.2. Which model fits the data?`, skill: 'transfer', opts: [[r`$y=e^{1.2}e^{0.4x}$`, 'Correct: $\\ln y=1.2+0.4x$.'], [r`$y=1.2+0.4x$`, 'That would give a straight line of $y$, not $\\ln y$.'], [r`$y=0.4x^{1.2}$`, 'Power models are straight on log–log axes.'], [r`$y=1.2\ln(0.4x)$`, 'Not consistent with the plot.']], sol: r`$\ln y=1.2+0.4x\Rightarrow y=e^{1.2}\cdot e^{0.4x}\approx3.32e^{0.4x}$: exponential growth.`, concept: 'Linearising exponential data' },
    ],
  },
  'calc-u0-trig': {
    terms: [['Radian', 'The angle subtending an arc equal to the radius; $\\pi$ rad = 180°.'], ['Unit circle', r`Circle of radius 1; the point at angle $\theta$ is $(\cos\theta,\sin\theta)$.`], ['Period', r`The length of one full cycle; $\sin(bx)$ has period $\frac{2\pi}{|b|}$.`], ['Amplitude', 'Half the distance between the maximum and minimum.']],
    ex: ['Modelling a Ferris wheel', r`A Ferris wheel of radius 20 m has its centre 22 m above the ground and turns once every 4 minutes. Write the height of a rider who starts at the bottom.`, r`Amplitude 20, midline 22, period 4 so $b=\frac{2\pi}{4}=\frac\pi2$. Starting at the minimum suggests $-\cos$: $h(t)=22-20\cos(\frac\pi2t)$. Check: $h(0)=2$ m (bottom), $h(2)=42$ m (top).`],
    pf: ['Calculus works the same in degrees.', r`The derivative rules need radians: $\frac{d}{dx}\sin x=\cos x$ only when $x$ is in radians. In degrees, $\frac{d}{dx}\sin x^\circ=\frac{\pi}{180}\cos x^\circ$.`],
    x: ['Where the identities come from', r`$\sin^2\theta+\cos^2\theta=1$ is Pythagoras on the unit circle. Divide by $\cos^2\theta$ to get $\tan^2\theta+1=\sec^2\theta$. These identities are the key to trig substitution and to integrals such as $\int\sin^2x\,dx$ (use $\sin^2x=\frac{1-\cos2x}{2}$).`],
    steps: [
      [r`What is $\cos\frac{2\pi}{3}$?`, r`$\frac{2\pi}{3}$ is in quadrant II with reference angle $\frac\pi3$.`, -0.5, r`$\cos\frac\pi3=\frac12$, and cosine is negative in quadrant II.`],
      [r`What is the period of $y=3\sin(4x)$?`, r`Period $=\frac{2\pi}{b}$.`, [r`$\frac{\pi}{2}$`, r`$4\pi$`, r`$\frac{2\pi}{3}$`], r`$\frac{2\pi}{4}=\frac\pi2$; the 3 changes amplitude only.`],
    ],
    qs: [
      { stem: r`Solve $2\sin x=1$ for $0\le x<2\pi$.`, skill: 'application', opts: [[r`$x=\frac\pi6$ and $\frac{5\pi}6$`, 'Correct.'], [r`$x=\frac\pi6$ only`, 'Sine is also positive in quadrant II.'], [r`$x=\frac\pi3$ and $\frac{2\pi}3$`, 'Those give $\\sin x=\\frac{\\sqrt3}2$.'], [r`$x=\frac\pi6$ and $\frac{7\pi}6$`, '$\\sin\\frac{7\\pi}6=-\\frac12$.']], sol: r`$\sin x=\frac12$ at $\frac\pi6$ and $\pi-\frac\pi6$.`, concept: 'Solving trigonometric equations' },
      { stem: r`Daylight in a city is $D(t)=12+3\sin\left(\frac{2\pi}{365}(t-80)\right)$ hours on day $t$. What is the longest day length?`, skill: 'transfer', num: 15, tol: 0, unit: 'hours', sol: 'Midline 12 plus amplitude 3 gives 15 hours.', concept: 'Sinusoidal models' },
    ],
  },
  'calc-u1-1-1': {
    terms: [['Average rate of change', r`$\frac{f(b)-f(a)}{b-a}$: the slope of the secant line on $[a,b]$.`], ['Instantaneous rate of change', 'The limit of average rates as the interval shrinks to zero.'], ['Secant line', 'A line through two points on a curve.'], ['Tangent line', 'The line that touches a curve at a point and has its instantaneous slope.']],
    pf: ['The instantaneous rate is the average rate on a very small interval, such as $h=0.001$.', r`A small interval gives an estimate. The instantaneous rate is the limit as $h\to0$, an exact value. For $s=t^2$ at $t=3$ the average on $[3,3.001]$ is 6.001, but the instantaneous rate is exactly 6.`],
    x: ['Zeno’s arrow', r`Zeno argued that at each instant an arrow occupies one position, so it is never moving. Calculus answers him: velocity at an instant is not "distance moved in that instant" (which is 0/0) but the limit of average velocities over shrinking intervals, which can be perfectly well defined.`],
    steps: [
      [r`For $f(x)=x^3$, find the average rate of change on $[1,2]$.`, r`$\frac{f(2)-f(1)}{2-1}$.`, 7, r`$\frac{8-1}{1}=7$.`],
      [r`On $[1,1.1]$ the average rate of $x^3$ is 3.31. On $[1,1.01]$ it is 3.0301. What value is it approaching?`, 'Look at the trend as the interval shrinks.', 3, 'The averages approach 3, the slope of the tangent at $x=1$.'],
    ],
    qs: [
      { stem: r`A ball's height is $h(t)=20t-5t^2$ m. What is its average velocity on $[1,3]$?`, skill: 'application', num: 0, tol: 0, unit: 'm/s', sol: r`$h(3)=15$, $h(1)=15$; $\frac{15-15}{2}=0$: it went up and came back down.`, concept: 'Average velocity' },
      { stem: 'A speedometer shows 60 km/h. What is it actually measuring?', skill: 'transfer', opts: [['An approximation to the instantaneous rate of change of distance', 'Correct.'], ['Distance divided by total trip time', 'That is average speed for the trip.'], ['The distance travelled in one hour', 'You may not drive for an hour.'], ['The acceleration of the car', 'Acceleration is the rate of change of speed.']], sol: 'The speedometer reads rate of change of position over a very short interval: an estimate of instantaneous speed.', concept: 'Instantaneous rate in context' },
    ],
  },
  'calc-u1-limits': {
    ex: ['A limit where the value is different', r`Let $f(x)=\begin{cases}x+1 & x\ne2\\ 7 & x=2\end{cases}$. Find $\lim_{x\to2}f(x)$ and $f(2)$.`, r`Near 2 (but not at 2), $f(x)=x+1\to3$, so $\lim_{x\to2}f(x)=3$. But $f(2)=7$. The limit describes the approach, not the value.`],
    x: ['Limits that oscillate', r`$\sin\frac1x$ swings between $-1$ and $1$ infinitely often as $x\to0$, so no single value is approached and the limit does not exist. Multiply by $x$, though, and $x\sin\frac1x\to0$: the amplitude shrinks to nothing (squeeze theorem).`],
    steps: [
      [r`$\lim_{x\to3^-}f(x)=5$ and $\lim_{x\to3^+}f(x)=5$, but $f(3)=1$. What is $\lim_{x\to3}f(x)$?`, 'Both one-sided limits agree.', 5, 'The two-sided limit is 5; the value at 3 does not matter.'],
      [r`$\lim_{x\to0^-}\frac{|x|}{x}=-1$ and $\lim_{x\to0^+}\frac{|x|}{x}=1$. The two-sided limit…`, 'Do the sides agree?', ['does not exist', 'is 0', 'is 1'], 'Different one-sided limits mean no two-sided limit.'],
    ],
    qs: [
      { stem: r`Which statement must be true if $\lim_{x\to4}g(x)=9$?`, skill: 'application', opts: [[r`$g(x)$ is close to 9 when $x$ is close to (but not equal to) 4`, 'Correct.'], [r`$g(4)=9$`, 'The value may differ or be undefined.'], [r`$g$ is defined at 4`, 'It need not be.'], [r`$g(x)<9$ for $x<4$`, 'It can approach from either side.']], sol: 'A limit describes behaviour near the point, not at it.', concept: 'Meaning of a limit' },
      { stem: r`A parking fee is 3 euros for up to 1 hour and 5 euros for any time over 1 hour up to 2 hours. Let $C(t)$ be the fee. What is $\lim_{t\to1}C(t)$?`, skill: 'transfer', opts: [['It does not exist', 'Correct: left limit 3, right limit 5.'], ['3', 'That is only the left-hand limit.'], ['5', 'That is only the right-hand limit.'], ['4', 'Limits are not averages of the sides.']], sol: r`$\lim_{t\to1^-}C=3$ and $\lim_{t\to1^+}C=5$; they differ, so the limit does not exist.`, concept: 'One-sided limits in context' },
    ],
  },
  'calc-u1-1-3': {
    terms: [['Open circle', 'A point not on the graph: the function is not equal to that value there.'], ['Closed circle', 'The actual value of the function at that input.'], ['One-sided limit', r`The value approached from one side only: $\lim_{x\to c^-}$ or $\lim_{x\to c^+}$.`], ['Jump', 'A point where the left and right limits are different finite numbers.']],
    ex: ['Reading four limits from one graph', r`A graph has an open circle at $(1,2)$ with a filled dot at $(1,4)$, and at $x=3$ the curve comes in at height 1 from the left and leaves from height 5 on the right. Find $\lim_{x\to1}f$, $f(1)$, $\lim_{x\to3^-}f$ and $\lim_{x\to3}f$.`, r`$\lim_{x\to1}f=2$ (the curve heads to the open circle), $f(1)=4$ (the filled dot), $\lim_{x\to3^-}f=1$, and $\lim_{x\to3}f$ does not exist because the right limit is 5.`],
    pf: ['If the graph has a filled dot at $x=c$, that dot gives the limit.', 'The filled dot gives $f(c)$. The limit comes from where the curve is heading on both sides. They agree only when $f$ is continuous at $c$.'],
    x: ['Graphs can lie', r`Graphing software samples points, so it can miss a hole, draw a vertical line at a jump, or show a smooth curve for $\sin\frac1x$ that is really a blur. Use graphs to form a conjecture, then check with algebra.`],
    steps: [
      ['A curve approaches height 6 from both sides of $x=-2$, where there is an open circle; $f(-2)$ is undefined. What is $\\lim_{x\\to-2}f(x)$?', 'Follow the curve to the hole.', 6, 'The limit is 6 even though $f(-2)$ does not exist.'],
      ['As $x\\to5^+$ the curve shoots upward without bound. How do we describe $\\lim_{x\\to5^+}f(x)$?', 'Unbounded growth.', ['$+\\infty$ (the limit does not exist as a number)', '5', 'It equals the last plotted value'], 'We write $+\\infty$ to describe the behaviour: a vertical asymptote.'],
    ],
    qs: [
      { stem: r`On a graph, $\lim_{x\to2^-}f(x)=3$, $\lim_{x\to2^+}f(x)=3$ and there is a filled dot at $(2,-1)$. What is $\lim_{x\to2}f(x)+f(2)$?`, skill: 'application', num: 2, tol: 0, sol: r`Limit 3 plus value $-1$ gives 2.`, concept: 'Limits versus values on a graph' },
      { stem: 'A water tank’s level graph shows a sudden drop at $t=10$ min when a valve opens. What does this mean for $\\lim_{t\\to10}L(t)$?', skill: 'transfer', opts: [['It does not exist: the level before and after differ', 'Correct: a jump.'], ['It equals the level just before the drop', 'That is only the left limit.'], ['It equals the average of the two levels', 'Limits are not averages.'], ['It is zero', 'Nothing suggests zero.']], sol: 'A sudden drop is a jump discontinuity; the one-sided limits differ.', concept: 'Jumps in context' },
    ],
  },
  'calc-u1-1-4': {
    terms: [['Numerical estimate', 'A value suggested by evaluating the function at inputs close to $c$.'], ['Both-sided table', 'A table using inputs on both sides of $c$, needed for a two-sided limit.'], ['Trend', 'The value the outputs settle towards, rather than any single output.']],
    pf: ['If the table entries at $x=0.1, 0.01, 0.001$ approach 1, the limit is certainly 1.', r`Tables only suggest. $f(x)=\sin\frac{\pi}{x}$ is exactly 0 at $x=0.1, 0.01, 0.001$, yet the limit as $x\to0$ does not exist. Choose inputs carefully and confirm with algebra or a theorem.`],
    x: ['Rounding traps', r`Calculators lose precision when subtracting nearly equal numbers. $\frac{1-\cos x}{x^2}$ should approach $0.5$, but at $x=10^{-8}$ many calculators return 0 because $\cos x$ rounds to exactly 1. Very tiny inputs can be worse than moderately small ones.`],
    steps: [
      [r`$x$: 1.9, 1.99, 2.01, 2.1 gives $f(x)$: 3.61, 3.96, 4.04, 4.41. Estimate $\lim_{x\to2}f(x)$.`, 'Look from both sides.', 4, 'Outputs close in on 4 from both sides.'],
      ['Left-side values approach 7; right-side values approach 2. The two-sided limit…', 'Compare the trends.', ['does not exist', 'is 4.5', 'is 7'], 'Different one-sided limits.'],
    ],
    qs: [
      { stem: r`Values of $g$: $g(0.9)=2.71$, $g(0.99)=2.97$, $g(0.999)=2.997$, $g(1.001)=3.003$, $g(1.01)=3.03$. Estimate $\lim_{x\to1}g(x)$.`, skill: 'application', num: 3, tol: 0, sol: 'The outputs approach 3 from both sides.', concept: 'Estimating limits from tables' },
      { stem: 'A sensor records a car’s position every 0.1 s near $t=4$ s. Which estimate of velocity at $t=4$ is best?', skill: 'transfer', opts: [['The average of the secant slopes on $[3.9,4]$ and $[4,4.1]$', 'Correct: a symmetric estimate.'], ['Position at 4 divided by 4', 'That is average velocity from the start.'], ['The secant slope on $[0,4]$', 'Far too wide an interval.'], ['Position at 4.1', 'That is a position, not a rate.']], sol: 'Use the smallest intervals available on both sides; averaging them is a symmetric difference quotient.', concept: 'Numerical estimates from data' },
    ],
  },
  'calc-u1-1-5': {
    terms: [['Limit laws', 'Rules for limits of sums, products, quotients and powers in terms of the separate limits.'], ['Direct substitution', r`Evaluating $\lim_{x\to c}f(x)$ as $f(c)$, valid when $f$ is continuous at $c$.`], ['Indeterminate form', r`An expression such as $\frac00$ that does not by itself determine the limit.`]],
    ex: ['Using the laws with given limits', r`If $\lim_{x\to2}f(x)=4$ and $\lim_{x\to2}g(x)=-1$, find $\lim_{x\to2}\dfrac{3f(x)-g(x)^2}{f(x)+g(x)}$.`, r`Numerator: $3(4)-(-1)^2=11$. Denominator: $4+(-1)=3\ne0$. So the limit is $\frac{11}{3}$.`],
    pf: [r`If $\lim f$ and $\lim g$ do not exist, then $\lim(f+g)$ cannot exist.`, r`The laws only work in one direction. $f(x)=\frac1x$ and $g(x)=-\frac1x$ have no limit at 0, but $f+g=0$ has limit 0.`],
    x: ['Why polynomials are easy', r`$x$ and constants have obvious limits. A polynomial is built from them by sums and products, so the laws give $\lim_{x\to c}p(x)=p(c)$. The same reasoning extends to rational functions wherever the denominator is not zero.`],
    steps: [
      [r`Find $\lim_{x\to-1}(2x^3-x+4)$.`, 'Substitute: polynomials are continuous.', 3, r`$2(-1)-(-1)+4=3$.`],
      [r`$\lim_{x\to1}\frac{x+3}{x-2}$ is…`, 'Is the denominator zero at 1?', [r`$-4$`, 'undefined', '4'], r`$\frac{4}{-1}=-4$.`],
    ],
    qs: [
      { stem: r`$\lim_{x\to3}f(x)=2$ and $\lim_{x\to3}g(x)=5$. Find $\lim_{x\to3}\sqrt{f(x)g(x)+6}$.`, skill: 'application', num: 4, tol: 0, sol: r`$\sqrt{2\cdot5+6}=\sqrt{16}=4$.`, concept: 'Limit laws' },
      { stem: r`Direct substitution into $\frac{x^2-4}{x-2}$ at $x=2$ gives $\frac00$. What does this tell you?`, skill: 'transfer', opts: [['Nothing yet: more work is needed to find the limit', 'Correct.'], ['The limit is 0', '0/0 is not 0.'], ['The limit does not exist', 'It may well exist (here it is 4).'], ['The limit is 1', '0/0 is not 1.']], sol: r`$\frac00$ is indeterminate. Factoring gives $x+2\to4$.`, concept: 'Indeterminate forms' },
    ],
  },
  'calc-u1-1-6': {
    terms: [['Factor and cancel', r`Remove a common factor $(x-c)$ that makes both numerator and denominator zero.`], ['Rationalise', 'Multiply by the conjugate to clear roots.'], ['Complex fraction', 'A fraction with fractions in its numerator or denominator.']],
    pf: [r`After cancelling, $\frac{x^2-9}{x-3}$ and $x+3$ are the same function.`, r`They agree everywhere except $x=3$, where the first is undefined. They have the same limit at 3, which is all we need; but their graphs differ by a hole.`],
    x: ['A useful pattern', r`$\lim_{x\to a}\frac{x^n-a^n}{x-a}=na^{n-1}$ because $x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\dots+a^{n-1})$. This is the power rule hiding inside a limit: it is the derivative of $x^n$ at $a$.`],
    steps: [
      [r`Find $\lim_{x\to-2}\frac{x^2+5x+6}{x+2}$.`, r`Factor the numerator: $(x+2)(x+3)$.`, 1, r`Cancel to get $x+3\to1$.`],
      [r`To find $\lim_{x\to4}\frac{\sqrt x-2}{x-4}$, multiply top and bottom by…`, 'Use the conjugate of the numerator.', [r`$\sqrt x+2$`, r`$\sqrt x-2$`, r`$x+4$`], r`Then $\frac{x-4}{(x-4)(\sqrt x+2)}=\frac1{\sqrt x+2}\to\frac14$.`],
    ],
    qs: [
      { stem: r`Find $\lim_{h\to0}\dfrac{(3+h)^2-9}{h}$.`, skill: 'application', num: 6, tol: 0, sol: r`$\frac{9+6h+h^2-9}{h}=6+h\to6$.`, concept: 'Expanding and cancelling' },
      { stem: r`$\lim_{x\to1}\frac{x^3-1}{x-1}$ is the slope of the tangent to which curve, at which point?`, skill: 'transfer', opts: [[r`$y=x^3$ at $x=1$`, 'Correct: it is a difference quotient of $x^3$ at 1.'], [r`$y=x-1$ at $x=1$`, 'That line has slope 1.'], [r`$y=x^3-1$ at $x=0$`, 'Wrong point.'], [r`$y=\frac1x$ at $x=1$`, 'Unrelated.']], sol: r`$\frac{x^3-1^3}{x-1}$ is the slope of the secant of $x^3$ from 1 to $x$; its limit, 3, is the tangent slope.`, concept: 'Limits as tangent slopes' },
    ],
  },
  'calc-u1-1-7': {
    terms: [['Decision path', 'A sequence of checks (substitute, then classify the result) used to choose a limit method.'], [r`$\frac{\text{nonzero}}{0}$`, 'Signals a vertical asymptote: the limit is infinite or does not exist.'], ['Special trig limit', r`$\lim_{x\to0}\frac{\sin x}{x}=1$ and $\lim_{x\to0}\frac{1-\cos x}{x}=0$.`]],
    ex: ['Choosing a method', r`Find (a) $\lim_{x\to0}\frac{\sin5x}{x}$, (b) $\lim_{x\to3}\frac{x+1}{x-3}$.`, r`(a) Substitution gives $\frac00$; rewrite as $5\cdot\frac{\sin5x}{5x}\to5\cdot1=5$. (b) Substitution gives $\frac40$: the limit is infinite. From the right it goes to $+\infty$, from the left to $-\infty$, so the two-sided limit does not exist.`],
    pf: [r`$\frac{\text{nonzero}}{0}$ and $\frac00$ are both "undefined", so both mean the limit does not exist.`, r`They are very different. $\frac{\text{nonzero}}{0}$ means unbounded behaviour (asymptote). $\frac00$ is indeterminate: the limit may be any number, and you must simplify to find it.`],
    x: ['Other indeterminate forms', r`Besides $\frac00$, the forms $\frac\infty\infty$, $0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$ and $\infty^0$ are indeterminate. L’Hospital’s rule (Unit 4) and logarithms handle most of them.`],
    steps: [
      [r`Substitution into $\frac{\tan x}{x}$ at $0$ gives…`, 'Evaluate top and bottom.', [r`$\frac00$`, r`$\frac10$`, '0'], r`Indeterminate; rewrite $\frac{\tan x}{x}=\frac{\sin x}{x}\cdot\frac1{\cos x}\to1$.`],
      [r`Find $\lim_{x\to0}\frac{\sin 3x}{\sin 6x}$.`, r`Multiply and divide by $3x$ and $6x$.`, 0.5, r`$\frac{3x}{6x}\cdot\frac{\sin3x/3x}{\sin6x/6x}\to\frac12$.`],
    ],
    qs: [
      { stem: r`Find $\lim_{x\to0}\dfrac{1-\cos x}{x^2}$.`, skill: 'application', num: 0.5, tol: 0.001, sol: r`Multiply by $\frac{1+\cos x}{1+\cos x}$: $\frac{\sin^2x}{x^2(1+\cos x)}\to\frac{1}{2}$.`, concept: 'Trig limits by conjugates' },
      { stem: r`A piecewise function is $x^2$ for $x<1$ and $2x-1$ for $x\ge1$. Which procedure finds $\lim_{x\to1}f(x)$?`, skill: 'transfer', opts: [['Compute both one-sided limits using the matching pieces', 'Correct: both give 1, so the limit is 1.'], ['Substitute into $2x-1$ only', 'That ignores the left side.'], ['Use the squeeze theorem', 'Not needed.'], ['Factor and cancel', 'There is no $0/0$.']], sol: r`Left: $1^2=1$. Right: $2(1)-1=1$. Equal, so the limit is 1.`, concept: 'Choosing a limit method' },
    ],
  },
  'calc-u1-1-8': {
    terms: [['Squeeze (sandwich) theorem', r`If $g\le f\le h$ near $c$ and $g,h\to L$, then $f\to L$.`], ['Bounding function', 'A simpler function known to stay above or below the one of interest.'], ['Bounded factor', r`A factor such as $\sin(\cdot)$ that stays between fixed numbers, e.g. $-1$ and $1$.`]],
    ex: ['Squeezing at infinity', r`Find $\lim_{x\to\infty}\frac{\cos x}{x}$.`, r`$-1\le\cos x\le1$, so for $x>0$: $-\frac1x\le\frac{\cos x}{x}\le\frac1x$. Both bounds go to 0, so the limit is 0, even though $\cos x$ never settles.`],
    pf: [r`Since $\sin\frac1x$ has no limit at 0, $x\sin\frac1x$ has no limit at 0 either.`, r`The factor $x\to0$ crushes the bounded oscillation: $-|x|\le x\sin\frac1x\le|x|$, so the limit is 0.`],
    x: ['Proving the famous limit', r`Comparing the areas of a triangle, a sector and a larger triangle in the unit circle gives $\sin x\le x\le\tan x$ for small $x>0$. Rearranging, $\cos x\le\frac{\sin x}{x}\le1$. Both bounds go to 1, so $\frac{\sin x}{x}\to1$: the basis of the derivative of $\sin x$.`],
    steps: [
      [r`If $3-x^2\le f(x)\le3+x^2$ for all $x$, what is $\lim_{x\to0}f(x)$?`, 'Find the limits of the bounds.', 3, 'Both bounds approach 3.'],
      [r`Which bounds squeeze $x^4\cos\frac2x$ at 0?`, r`$|\cos|\le1$.`, [r`$-x^4$ and $x^4$`, r`$-1$ and $1$`, r`$0$ and $x^4$`], r`$-x^4\le x^4\cos\frac2x\le x^4$, and both bounds go to 0.`],
    ],
    qs: [
      { stem: r`Suppose $4x-9\le f(x)\le x^2-4x+7$ for $x\ge0$. Find $\lim_{x\to4}f(x)$.`, skill: 'application', num: 7, tol: 0, sol: r`$4(4)-9=7$ and $16-16+7=7$, so the limit is 7.`, concept: 'Squeeze theorem' },
      { stem: r`A spring's displacement is $y(t)=e^{-t}\sin(10t)$. What happens as $t\to\infty$, and why?`, skill: 'transfer', opts: [[r`$y\to0$, because $-e^{-t}\le y\le e^{-t}$ and $e^{-t}\to0$`, 'Correct: damped oscillation.'], ['$y$ has no limit because sine oscillates', 'The shrinking envelope forces it to 0.'], ['$y\\to1$', 'No.'], ['$y\\to\\infty$', 'The envelope shrinks.']], sol: 'The decaying envelope squeezes the oscillation to zero.', concept: 'Squeeze theorem in context' },
    ],
  },
  'calc-u1-1-9': {
    terms: [['Representation', 'A way of showing a function: formula, table, graph or words.'], ['Consistent evidence', 'Agreement between two representations (e.g. table and graph) about the same limit.'], ['Conjecture', 'A likely value suggested numerically or graphically, to be confirmed analytically.']],
    ex: ['Three views of one limit', r`Investigate $\lim_{x\to0}\frac{e^x-1}{x}$ by table, graph and algebra.`, r`Table: $x=\pm0.01$ give 1.005 and 0.995. Graph: a smooth curve with a hole at $(0,1)$. Algebra: it is the derivative of $e^x$ at 0, which is $e^0=1$. All three agree: the limit is 1.`],
    pf: ['If a table and a graph agree, the limit is proven.', 'Both are numerical evidence. Agreement makes a conjecture convincing, but only an analytic argument (algebra, a theorem, or the definition) proves it.'],
    x: ['Verbal limits', r`"The population stabilises near 500" is a limit in words: $\lim_{t\to\infty}P(t)=500$. Translating between words and notation is a skill AP exams test, especially for horizontal asymptotes and long-run behaviour.`],
    steps: [
      [r`A graph shows a hole at $(2,5)$ and a table near $x=2$ gives 4.98, 4.999, 5.001, 5.02. What is $\lim_{x\to2}f(x)$?`, 'Both agree.', 5, 'Graph and table both point to 5.'],
      [r`"As the dose increases without bound, the response levels off at 80%." In symbols:`, 'Which variable goes to infinity?', [r`$\lim_{d\to\infty}R(d)=80$`, r`$\lim_{d\to80}R(d)=\infty$`, r`$R(80)=\infty$`], 'Long-run behaviour is a limit at infinity.'],
    ],
    qs: [
      { stem: r`For $f(x)=\frac{x^2-1}{x-1}$, a table near $x=1$ gives values near 2 and the graph is a line with a hole. Algebraically, the limit is…`, skill: 'application', num: 2, tol: 0, sol: r`$\frac{(x-1)(x+1)}{x-1}=x+1\to2$.`, concept: 'Confirming a conjecture algebraically' },
      { stem: r`A table of $f(x)$ for $x=0.1,0.01,0.001$ gives 0.5, 0.5, 0.5, but the graph shows wild oscillation near 0. What should you conclude?`, skill: 'transfer', opts: [['The table sampled unlucky points; investigate further before concluding', 'Correct.'], ['The limit is 0.5', 'The graph contradicts that.'], ['Graphs are always wrong', 'Each representation can mislead.'], ['The limit is 0', 'No evidence for that.']], sol: 'When representations disagree, look for a reason (sampling, oscillation) and use analysis.', concept: 'Comparing representations' },
    ],
  },
  'calc-u1-1-10': {
    terms: [['Removable discontinuity', 'A hole: the limit exists but $f(c)$ is missing or different.'], ['Jump discontinuity', 'One-sided limits exist but are different.'], ['Infinite discontinuity', 'At least one one-sided limit is infinite (vertical asymptote).'], ['Oscillating discontinuity', r`The function oscillates without settling, e.g. $\sin\frac1x$ at 0.`]],
    ex: ['Classifying discontinuities', r`Classify the discontinuities of $f(x)=\dfrac{x^2-x}{x^2-1}$.`, r`$f(x)=\frac{x(x-1)}{(x-1)(x+1)}$. At $x=1$ the factor cancels: $f\to\frac12$, a removable discontinuity (hole at $(1,\frac12)$). At $x=-1$ the denominator is 0 but the numerator is 2: an infinite discontinuity (vertical asymptote).`],
    pf: ['A function with a hole is not really discontinuous because the limit exists.', 'Continuity needs the limit to equal $f(c)$. If $f(c)$ is undefined or different, the function is discontinuous there, even though the discontinuity is removable.'],
    x: ['Step functions', r`The floor function $\lfloor x\rfloor$ (largest integer $\le x$) jumps by 1 at every integer. Real systems with thresholds, such as postage or tax brackets, behave like step functions.`],
    steps: [
      [r`$g(x)=\frac{x+3}{x^2-9}$ has a removable discontinuity at…`, r`Factor $x^2-9=(x-3)(x+3)$.`, [r`$x=-3$`, r`$x=3$`, 'both $x=\\pm3$'], r`$(x+3)$ cancels at $-3$; at $x=3$ there is an asymptote.`],
      [r`The floor function jumps at $x=2$. What is $\lim_{x\to2^-}\lfloor x\rfloor$?`, 'Just below 2.', 1, r`For $1\le x<2$, $\lfloor x\rfloor=1$.`],
    ],
    qs: [
      { stem: r`$h(x)=\frac{x-4}{x^2-16}$. At $x=4$ the discontinuity is removable. What value would fill the hole?`, skill: 'application', num: 0.125, tol: 0.001, sol: r`$h=\frac1{x+4}\to\frac18$.`, concept: 'Filling a removable discontinuity' },
      { stem: 'A courier charges by whole kilograms, rounding up. Which discontinuity does the cost graph have at each whole kilogram?', skill: 'transfer', opts: [['Jump discontinuities', 'Correct: the cost steps up.'], ['Removable discontinuities', 'The one-sided limits differ.'], ['Infinite discontinuities', 'Costs stay finite.'], ['None: the cost is continuous', 'It jumps.']], sol: 'Step pricing gives finite one-sided limits that differ: jumps.', concept: 'Classifying discontinuities in context' },
    ],
  },
  'calc-u1-1-11': {
    terms: [['Continuous at $c$', r`$f(c)$ is defined, $\lim_{x\to c}f(x)$ exists, and they are equal.`], ['Three-part test', 'Check the value, the limit, and their equality, in that order.'], ['Piecewise function', 'A function defined by different formulas on different intervals.']],
    ex: ['Choosing a constant for continuity', r`Find $k$ so that $f(x)=\begin{cases}kx+1 & x<2\\ x^2-k & x\ge2\end{cases}$ is continuous at 2.`, r`Left limit $2k+1$, right limit and value $4-k$. Set $2k+1=4-k\Rightarrow3k=3\Rightarrow k=1$.`],
    pf: ['A function is continuous at $c$ if you can draw it near $c$ without lifting your pencil, so checking the graph is enough.', 'The pencil test is a good intuition, but at a single point you must check the definition: a graph with a tiny hole or a misplaced dot can look continuous at normal zoom.'],
    x: ['Continuity of compositions', r`If $g$ is continuous at $c$ and $f$ is continuous at $g(c)$, then $f\circ g$ is continuous at $c$. This is why $\sin(x^2)$, $e^{\cos x}$ and $\sqrt{x^2+1}$ are continuous everywhere: they are built from continuous pieces.`],
    steps: [
      [r`For $f$ to be continuous at $c$, which must be true?`, 'Three conditions.', [r`$\lim_{x\to c}f(x)=f(c)$ (both existing)`, r`$f(c)=0$`, r`$f'(c)$ exists`], 'Value and limit must exist and be equal.'],
      [r`$f(x)=\frac{\sin x}{x}$ for $x\ne0$. What value of $f(0)$ makes $f$ continuous?`, 'Use the special limit.', 1, r`$\lim_{x\to0}\frac{\sin x}{x}=1$.`],
    ],
    qs: [
      { stem: r`Find $a$ so that $f(x)=\begin{cases}ax^2 & x\le3\\ 2x+3 & x>3\end{cases}$ is continuous.`, skill: 'application', num: 1, tol: 0, sol: r`$9a=9$, so $a=1$.`, concept: 'Continuity of piecewise functions' },
      { stem: r`A thermostat graph shows temperature $T(t)$ with $\lim_{t\to5}T=20$ but the logged reading at $t=5$ is 35 (a sensor glitch). Which condition of continuity fails?`, skill: 'transfer', opts: [['The limit does not equal the value', 'Correct: a removable discontinuity.'], ['The limit does not exist', 'It exists: 20.'], ['$T(5)$ is undefined', 'It is defined, just wrong.'], ['None: the function is continuous', 'The value differs from the limit.']], sol: 'Removable discontinuity: replace the glitch with 20.', concept: 'Definition of continuity' },
    ],
  },
  'calc-u1-1-12': {
    terms: [['Continuous on an interval', 'Continuous at every point of the interval (one-sided at closed endpoints).'], ['Domain of continuity', 'Elementary functions are continuous wherever they are defined.'], ['One-sided continuity', r`$\lim_{x\to a^+}f(x)=f(a)$ at a left endpoint (or $a^-$ at a right endpoint).`]],
    ex: ['Where is it continuous?', r`Find where $f(x)=\dfrac{\ln(x-1)}{x-3}$ is continuous.`, r`$\ln(x-1)$ needs $x>1$; the denominator needs $x\ne3$. So $f$ is continuous on $(1,3)\cup(3,\infty)$.`],
    pf: [r`$\frac1x$ is discontinuous on its domain.`, r`$\frac1x$ is continuous at every point of its domain, $x\ne0$. It has a discontinuity at 0, which is not in the domain. "Continuous" usually means continuous at every point where it is defined.`],
    x: ['Why intervals matter', r`The big theorems of calculus (IVT, EVT, MVT) all require continuity on a closed interval $[a,b]$. Checking that hypothesis is often the first line of a free-response justification.`],
    steps: [
      [r`On which interval is $\sqrt{4-x}$ continuous?`, 'The radicand must be non-negative.', [r`$(-\infty,4]$`, r`$[4,\infty)$`, 'All real numbers'], r`$4-x\ge0\Rightarrow x\le4$.`],
      [r`How many points of discontinuity does $\tan x$ have on $[0,2\pi]$?`, r`Where is $\cos x=0$?`, 2, r`At $\frac\pi2$ and $\frac{3\pi}2$.`],
    ],
    qs: [
      { stem: r`Where is $g(x)=\dfrac{x}{x^2+4}$ continuous?`, skill: 'application', opts: [['All real numbers', 'Correct: the denominator is never 0.'], [r`$x\ne\pm2$`, '$x^2+4$ is never 0.'], [r`$x>0$`, 'No restriction there.'], [r`$x\ne0$`, 'The numerator can be 0.']], sol: r`$x^2+4\ge4>0$, so the rational function is continuous everywhere.`, concept: 'Continuity of rational functions' },
      { stem: r`To apply the Intermediate Value Theorem to $f$ on $[0,2]$, a student says "$f$ is a polynomial". Why is that enough?`, skill: 'transfer', opts: [['Polynomials are continuous everywhere, so on $[0,2]$', 'Correct.'], ['Polynomials have no roots', 'False.'], ['Polynomials are always increasing', 'False.'], ['It is not enough; you need the derivative', 'IVT needs continuity only.']], sol: 'Naming the function type that guarantees continuity justifies the hypothesis.', concept: 'Justifying continuity on an interval' },
    ],
  },
  'calc-u1-1-13': {
    terms: [['Removable discontinuity', 'A discontinuity where the limit exists, so redefining one value fixes it.'], ['Continuous extension', 'The new function equal to $f$ except at $c$, where it equals the limit.'], ['Hole', 'The graph of a removable discontinuity.']],
    pf: ['Any discontinuity can be removed by redefining $f(c)$.', 'Only if the limit exists. At a jump or an asymptote no single value can make the function continuous.'],
    x: ['A famous continuous extension', r`$\operatorname{sinc}(x)=\frac{\sin x}{x}$ with $\operatorname{sinc}(0)=1$ is used throughout signal processing. Defining the value at 0 as the limit turns it into a smooth function everywhere.`],
    steps: [
      [r`What value should $f(1)$ have so that $f(x)=\frac{x^2+2x-3}{x-1}$ is continuous?`, r`Factor: $(x-1)(x+3)$.`, 4, r`$x+3\to4$.`],
      [r`Can $f(x)=\frac{1}{x-2}$ be made continuous at 2 by defining $f(2)$?`, 'Does the limit exist?', ['No: the limit is infinite', 'Yes: set $f(2)=0$', 'Yes: set $f(2)=1$'], 'There is a vertical asymptote, not a hole.'],
    ],
    qs: [
      { stem: r`Define $g(0)$ to make $g(x)=\frac{\sqrt{x+4}-2}{x}$ continuous at 0.`, skill: 'application', num: 0.25, tol: 0.001, sol: r`Rationalise: $\frac{1}{\sqrt{x+4}+2}\to\frac14$.`, concept: 'Removing a discontinuity' },
      { stem: r`A model for a chemical's concentration is $C(t)=\frac{t^2-t}{t-1}$ but the software crashes at $t=1$. What is the best fix?`, skill: 'transfer', opts: [['Define $C(1)=1$, the limit, which equals $t$ there', 'Correct: $C(t)=t$ for $t\\ne1$.'], ['Define $C(1)=0$', 'That leaves a discontinuity.'], ['Remove $t=1$ from the experiment', 'Unnecessary.'], ['It cannot be fixed', 'It is removable.']], sol: r`$C(t)=\frac{t(t-1)}{t-1}=t$, so define $C(1)=1$.`, concept: 'Continuous extensions in context' },
    ],
  },
  'calc-u1-1-14': {
    terms: [['Infinite limit', r`$\lim_{x\to c}f(x)=\pm\infty$: $f$ grows without bound near $c$.`], ['Vertical asymptote', r`The line $x=c$ if at least one one-sided limit at $c$ is $\pm\infty$.`], ['Sign analysis', 'Checking the sign of numerator and denominator just left and right of $c$.']],
    ex: ['Signs at an asymptote', r`Find $\lim_{x\to2^-}\frac{x+1}{x-2}$ and $\lim_{x\to2^+}\frac{x+1}{x-2}$.`, r`Numerator $\to3>0$. Just left of 2, $x-2$ is a small negative number, so the fraction $\to-\infty$. Just right, $x-2$ is small and positive, so $\to+\infty$. $x=2$ is a vertical asymptote.`],
    pf: [r`Every zero of the denominator is a vertical asymptote.`, r`If the numerator is also zero there and the factor cancels, there is a hole instead. $\frac{x-2}{x^2-4}$ has a hole at $x=2$ and an asymptote only at $x=-2$.`],
    x: ['Asymptotes beyond rational functions', r`$\ln x$ has a vertical asymptote at $x=0$ ($\to-\infty$), $\tan x$ at $\frac\pi2+k\pi$, and $e^{1/x}$ behaves differently on each side of 0: $\to\infty$ from the right but $\to0$ from the left.`],
    steps: [
      [r`$\lim_{x\to0}\frac{1}{x^2}$ is…`, 'Check both sides.', [r`$+\infty$`, r`$-\infty$`, '0'], r`$x^2>0$ on both sides, so both one-sided limits are $+\infty$.`],
      [r`How many vertical asymptotes does $\frac{x+1}{x^2-x-2}$ have?`, r`Factor: $(x-2)(x+1)$.`, 1, r`$(x+1)$ cancels (hole at $-1$); only $x=2$ is an asymptote.`],
    ],
    qs: [
      { stem: r`What is $\lim_{x\to3^+}\dfrac{2x}{3-x}$?`, skill: 'application', opts: [[r`$-\infty$`, 'Correct: positive over small negative.'], [r`$+\infty$`, 'Check the sign of $3-x$ for $x>3$.'], ['6', 'The denominator goes to 0.'], ['0', 'No.']], sol: r`Numerator $\to6$, denominator $\to0^-$, so $-\infty$.`, concept: 'One-sided infinite limits' },
      { stem: r`Cost to remove $p$% of a pollutant is $C(p)=\frac{50p}{100-p}$ thousand dollars. What does $\lim_{p\to100^-}C(p)=\infty$ mean?`, skill: 'transfer', opts: [['Removing nearly all of the pollutant becomes unboundedly expensive', 'Correct.'], ['Removing exactly 100% has a finite cost', 'The model is undefined at 100.'], ['Costs fall as $p$ rises', 'They rise.'], ['The cost is 50 thousand', 'That is a value at one $p$.']], sol: 'Near the asymptote small gains in removal require huge costs.', concept: 'Vertical asymptotes in context' },
    ],
  },
  'calc-u1-1-15': {
    terms: [['Limit at infinity', r`$\lim_{x\to\infty}f(x)=L$: $f$ approaches $L$ as $x$ grows without bound.`], ['Horizontal asymptote', r`The line $y=L$ if $\lim_{x\to\pm\infty}f(x)=L$.`], ['Dominant term', 'The term that grows fastest, which controls end behaviour.']],
    ex: ['Leading terms decide', r`Find $\lim_{x\to\infty}\dfrac{3x^2-5}{7x^2+x}$ and $\lim_{x\to-\infty}\dfrac{\sqrt{4x^2+1}}{x}$.`, r`(1) Divide by $x^2$: $\frac{3-5/x^2}{7+1/x}\to\frac37$. (2) $\sqrt{4x^2+1}=|x|\sqrt{4+1/x^2}$; for $x<0$, $|x|=-x$, so the ratio $\to-2$. Watch the sign when $x\to-\infty$.`],
    pf: ['A graph can never cross its horizontal asymptote.', r`It can, often many times. $\frac{\sin x}{x}$ crosses $y=0$ infinitely often while approaching it. A horizontal asymptote describes the far-out behaviour only.`],
    x: ['Growth-rate hierarchy', r`As $x\to\infty$: $\ln x\ll x^p\ll b^x\ll x!$ (for $p>0$, $b>1$). So $\frac{x^{100}}{e^x}\to0$ and $\frac{\ln x}{\sqrt x}\to0$. This ordering settles many limits at a glance and returns in series tests.`],
    steps: [
      [r`Find $\lim_{x\to\infty}\frac{5x^3+2}{2x^3-x}$.`, 'Equal degrees: ratio of leading coefficients.', 2.5, r`$\frac52$.`],
      [r`$\lim_{x\to\infty}\frac{x^2}{x+1}$ is…`, 'Compare degrees.', [r`$\infty$ (no horizontal asymptote)`, '1', '0'], 'The numerator has higher degree, so the ratio grows without bound.'],
    ],
    qs: [
      { stem: r`What is the horizontal asymptote of $f(x)=\dfrac{6-2e^{x}}{3+e^{x}}$ as $x\to\infty$?`, skill: 'application', num: -2, tol: 0, sol: r`Divide by $e^x$: $\frac{6e^{-x}-2}{3e^{-x}+1}\to-2$.`, concept: 'Limits at infinity with exponentials' },
      { stem: r`A drug's concentration is $C(t)=\frac{40t}{t^2+4}$. What happens in the long run?`, skill: 'transfer', opts: [[r`$C\to0$: the drug is eliminated`, 'Correct: degree of denominator is larger.'], [r`$C\to40$`, 'Compare degrees.'], [r`$C\to10$`, 'That is the maximum, at $t=2$.'], ['$C$ grows without bound', 'No.']], sol: 'Denominator degree 2 > numerator degree 1, so $C\\to0$.', concept: 'End behaviour in context' },
    ],
  },
  'calc-u1-1-16': {
    terms: [['Intermediate Value Theorem (IVT)', r`If $f$ is continuous on $[a,b]$ and $N$ is between $f(a)$ and $f(b)$, some $c\in(a,b)$ has $f(c)=N$.`], ['Existence theorem', 'A result that guarantees something exists without saying where.'], ['Bisection', 'Repeatedly halving an interval with a sign change to close in on a root.']],
    ex: ['Proving a root exists', r`Show $x^3+x-1=0$ has a solution in $(0,1)$.`, r`$f(x)=x^3+x-1$ is a polynomial, so continuous on $[0,1]$. $f(0)=-1<0$ and $f(1)=1>0$. Since $0$ is between $-1$ and $1$, the IVT gives $c\in(0,1)$ with $f(c)=0$.`],
    pf: [r`If $f(a)$ and $f(b)$ have the same sign, $f$ has no zero on $[a,b]$.`, r`The IVT gives a sufficient condition, not a necessary one. $x^2-\frac14$ is positive at $\pm1$ but has two zeros in between.`],
    x: ['Why continuity is essential', r`$f(x)=\frac1x$ has $f(-1)=-1$ and $f(1)=1$, but never equals 0. The IVT does not apply because $f$ is not continuous on $[-1,1]$. Always state continuity before using the theorem.`],
    steps: [
      [r`$f$ is continuous with $f(2)=5$ and $f(6)=-3$. Which value must $f$ take on $(2,6)$?`, 'Between $-3$ and 5.', ['0', '7', r`$-4$`], 'Only values between $-3$ and $5$ are guaranteed.'],
      [r`Bisection: $f(1)<0$, $f(2)>0$, $f(1.5)>0$. In which interval is a root now known to lie?`, 'Find the new sign change.', [r`$(1,1.5)$`, r`$(1.5,2)$`, r`$(2,3)$`], 'The sign changes between 1 and 1.5.'],
    ],
    qs: [
      { stem: r`A continuous $f$ has $f(0)=3$, $f(1)=-1$, $f(2)=2$, $f(3)=-2$. What is the minimum number of zeros on $(0,3)$?`, skill: 'application', num: 3, tol: 0, sol: 'Sign changes on $(0,1)$, $(1,2)$ and $(2,3)$: at least 3 zeros.', concept: 'Counting guaranteed zeros' },
      { stem: 'A hiker climbs from 1000 m at 8:00 to 1600 m at 12:00. Why must the hiker have been at exactly 1300 m at some time?', skill: 'transfer', opts: [['Altitude changes continuously and 1300 is between 1000 and 1600 (IVT)', 'Correct.'], ['She walked at constant speed', 'Not needed.'], ['Because 1300 is the average altitude', 'The average is irrelevant.'], ['It is not guaranteed', 'It is, by continuity.']], sol: 'Altitude is continuous in time, so the IVT applies.', concept: 'IVT in context' },
    ],
  },
  'calc-u1-1-e': {
    terms: [['ε (epsilon)', r`A target tolerance for how close $f(x)$ must be to $L$.`], ['δ (delta)', r`A distance from $c$ within which $x$ must lie to guarantee that tolerance.`], ['Formal definition', r`$\lim_{x\to c}f(x)=L$ if for every $\varepsilon>0$ there is $\delta>0$ with $0<|x-c|<\delta\Rightarrow|f(x)-L|<\varepsilon$.`]],
    ex: ['Finding δ for a line', r`Prove $\lim_{x\to2}(3x-1)=5$.`, r`We need $|3x-1-5|=3|x-2|<\varepsilon$, i.e. $|x-2|<\frac\varepsilon3$. Choose $\delta=\frac\varepsilon3$. Then $0<|x-2|<\delta$ gives $|f(x)-5|<3\delta=\varepsilon$.`],
    pf: ['You choose ε to suit yourself.', 'ε is given (by a challenger) and can be arbitrarily small. You must produce a δ that works for every possible ε, usually as a formula in ε.'],
    steps: [
      [r`For $f(x)=5x$ at $c=1$, $L=5$, what δ works when $\varepsilon=0.1$?`, r`$|5x-5|=5|x-1|<0.1$.`, 0.02, r`$|x-1|<0.02$.`],
      [r`Why does the definition say $0<|x-c|$?`, 'What about $x=c$ itself?', [r`The limit ignores the value at $x=c$`, 'To avoid negative distances', 'Because δ must be positive'], 'Limits describe behaviour near $c$, not at $c$.'],
    ],
    qs: [
      { stem: r`For $\lim_{x\to4}(\frac12x+1)=3$, the largest δ that works for every ε is…`, skill: 'application', opts: [[r`$2\varepsilon$`, 'Correct: $|\\frac12x-2|=\\frac12|x-4|$.'], [r`$\frac\varepsilon2$`, 'That works but is not largest.'], [r`$\varepsilon$`, 'Works but not largest.'], ['4', 'δ must depend on ε.']], sol: r`$\frac12|x-4|<\varepsilon\iff|x-4|<2\varepsilon$.`, concept: 'Finding δ for linear functions' },
      { stem: 'A machinist must make a square plate of area 100 cm² within ±0.5 cm². How precisely must the side (10 cm) be cut? This is an ε–δ question where…', skill: 'transfer', opts: [['ε = 0.5 cm² is the output tolerance and δ is the side tolerance to find', 'Correct.'], ['ε is the side tolerance', 'ε refers to the output.'], ['δ = 0.5', 'That is the output tolerance.'], ['No tolerance is possible', 'Small enough δ always works for a continuous function.']], sol: r`Need $|s^2-100|<0.5$; near 10 this is about $20|s-10|<0.5$, so $\delta\approx0.025$ cm.`, concept: 'ε–δ in context' },
    ],
  },
  'calc-u2-2-1': {
    terms: [['Difference quotient', r`$\frac{f(a+h)-f(a)}{h}$: the average rate on $[a,a+h]$.`], ['Instantaneous rate', r`$\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$.`], ['Units of a rate', 'Output units per input unit, e.g. metres per second.']],
    ex: ['From average to instantaneous', r`For $f(x)=\frac1x$, find the instantaneous rate of change at $x=2$.`, r`$\frac{\frac1{2+h}-\frac12}{h}=\frac{2-(2+h)}{2h(2+h)}=\frac{-1}{2(2+h)}\to-\frac14$.`],
    pf: ['The average rate on $[a,b]$ equals the average of the rates at $a$ and $b$.', r`Not in general. For $x^3$ on $[0,2]$: the average rate is 4, but the rates at the ends are 0 and 12, average 6.`],
    x: ['The symmetric difference quotient', r`$\frac{f(a+h)-f(a-h)}{2h}$ is usually a much better estimate of $f'(a)$ than the one-sided quotient: its error shrinks like $h^2$ instead of $h$. Calculators use it for numerical derivatives.`],
    steps: [
      [r`Find the average rate of $f(x)=x^2$ on $[2,2.1]$.`, r`$\frac{4.41-4}{0.1}$.`, 4.1, '0.41/0.1 = 4.1.'],
      [r`As $h\to0$, $\frac{(2+h)^2-4}{h}=4+h$ approaches…`, 'Let $h$ go to 0.', 4, r`The instantaneous rate of $x^2$ at 2 is 4.`],
    ],
    qs: [
      { stem: r`Using $h=\pm0.1$, the symmetric difference quotient of $f(x)=x^3$ at $x=1$ is…`, skill: 'application', num: 3.01, tol: 0.001, sol: r`$\frac{1.331-0.729}{0.2}=3.01$.`, concept: 'Symmetric difference quotient' },
      { stem: r`Water volume $V(t)$ (litres) in a tank satisfies $\frac{V(10)-V(4)}{10-4}=-3$. Which statement is correct?`, skill: 'transfer', opts: [['On average the tank lost 3 litres per minute from minute 4 to 10', 'Correct.'], ['The tank is losing 3 L/min at minute 10', 'That is an instantaneous claim.'], ['The tank holds 3 L less at minute 10 than minute 4', 'It holds 18 L less.'], ['The tank was emptying the whole time', 'Averages hide variation.']], sol: 'An average rate summarises the whole interval.', concept: 'Interpreting average rates' },
    ],
  },
  'calc-u2-2-3': {
    terms: [['Numerical derivative', 'An estimate of $f\'(a)$ from nearby values, e.g. a secant slope.'], ['Tangent-line estimate', 'The slope read from a carefully drawn tangent on a graph.'], ['Forward / backward difference', 'Secant slopes using a point after / before $a$.']],
    ex: ['From a table', r`$t$ (s): 0, 2, 5, 9; $v(t)$ (m/s): 3, 7, 12, 20. Estimate $v'(3.5)$.`, r`Use the interval that brackets 3.5: $\frac{v(5)-v(2)}{5-2}=\frac{12-7}{3}\approx1.67$ m/s². Units: metres per second per second.`],
    pf: ['To estimate $f\'(5)$ from a table, use the two values farthest apart for accuracy.', 'The closer the points are to $5$, the better the secant approximates the tangent. Use the narrowest interval containing 5.'],
    x: ['Reading slopes on graphs', 'When estimating a derivative from a graph, draw the tangent as long as possible and read two far-apart points on it, not on the curve. Short tangent segments give large reading errors.'],
    steps: [
      [r`$f(3)=10$, $f(3.2)=10.8$. Estimate $f'(3)$.`, 'Forward difference.', 4, r`$\frac{0.8}{0.2}=4$.`],
      [r`A tangent drawn at $x=1$ passes through $(0,2)$ and $(4,10)$. Estimate $f'(1)$.`, 'Slope of the tangent line.', 2, r`$\frac{10-2}{4-0}=2$.`],
    ],
    qs: [
      { stem: r`$x$: 1, 1.5, 2, 2.5; $g(x)$: 4.0, 5.5, 8.0, 11.5. Estimate $g'(2)$ with a symmetric difference.`, skill: 'application', num: 6, tol: 0, sol: r`$\frac{11.5-5.5}{2.5-1.5}=6$.`, concept: 'Estimating derivatives from tables' },
      { stem: r`A table gives a city's population (thousands) in 2010, 2015, 2020 as 410, 440, 485. What is the best estimate of the growth rate in 2015, with units?`, skill: 'transfer', opts: [['7.5 thousand people per year', 'Correct: (485 − 410)/10.'], ['440 thousand people', 'That is a population, not a rate.'], ['6 thousand people per year', 'That uses only the left interval.'], ['75 thousand people', 'That is a change, not a rate.']], sol: r`Symmetric estimate $\frac{485-410}{2020-2010}=7.5$ thousand/yr.`, concept: 'Derivative estimates with units' },
    ],
  },
  'calc-u2-2-4': {
    terms: [['Differentiable at $c$', r`$f'(c)$ exists: the difference quotient has a finite limit.`], ['Corner', 'A point where left and right derivatives differ.'], ['Cusp', 'A point where the slopes go to $+\\infty$ on one side and $-\\infty$ on the other.'], ['Vertical tangent', 'The derivative is infinite but the curve is smooth, e.g. $\\sqrt[3]{x}$ at 0.']],
    ex: ['Checking a piecewise function', r`Is $f(x)=\begin{cases}x^2 & x\le1\\ 2x-1 & x>1\end{cases}$ differentiable at 1?`, r`Continuous: both pieces give 1 at $x=1$. Left derivative: $2x\to2$. Right derivative: 2. Both match, so $f$ is differentiable at 1 with $f'(1)=2$.`],
    x: ['Continuous everywhere, differentiable nowhere', r`Weierstrass built a function that is continuous at every point but has a corner-like wiggle at every scale, so it has no derivative anywhere. Fractal coastlines and Brownian motion paths behave like this.`],
    steps: [
      [r`Is $|x-3|$ differentiable at $x=3$?`, 'Compare left and right slopes.', ['No: corner', 'Yes', 'No: not continuous'], r`Slopes are $-1$ and $+1$.`],
      [r`If $f$ is differentiable at $c$, must $f$ be continuous at $c$?`, 'Differentiability is the stronger property.', ['Yes, always', 'No', 'Only for polynomials'], 'Differentiable implies continuous; the converse fails.'],
    ],
    qs: [
      { stem: r`For which $a$ and $b$ is $f(x)=\begin{cases}ax^2 & x\le2\\ 4x+b & x>2\end{cases}$ differentiable at 2? Give $b$.`, skill: 'application', num: -4, tol: 0, sol: r`Slopes: $4a=4\Rightarrow a=1$. Continuity: $4=8+b\Rightarrow b=-4$.`, concept: 'Differentiability of piecewise functions' },
      { stem: 'A ball bounces off the floor. Its height graph has a sharp V at each bounce. What does this imply about velocity at the bounce?', skill: 'transfer', opts: [['Velocity jumps from negative to positive, so the height is not differentiable there', 'Correct.'], ['Velocity is zero at the bounce', 'It switches sign abruptly.'], ['Height is discontinuous at the bounce', 'Height is continuous.'], ['Acceleration is zero', 'The impact gives a huge acceleration.']], sol: 'A corner means the left and right derivatives differ.', concept: 'Corners in context' },
    ],
  },
  'calc-u2-2-5': {
    terms: [['Power rule', r`$\frac{d}{dx}x^n=nx^{n-1}$ for any real $n$.`], ['Negative exponent', r`$x^{-n}=\frac1{x^n}$, rewritten so the power rule applies.`], ['Fractional exponent', r`$x^{p/q}=\sqrt[q]{x^p}$.`]],
    ex: ['Rewrite first', r`Differentiate $f(x)=\dfrac{4}{x^3}-6\sqrt[3]{x}$.`, r`Rewrite: $4x^{-3}-6x^{1/3}$. Then $f'(x)=-12x^{-4}-2x^{-2/3}=-\frac{12}{x^4}-\frac{2}{\sqrt[3]{x^2}}$.`],
    pf: [r`$\frac{d}{dx}\frac{1}{x^2}=\frac{1}{2x}$.`, r`Differentiate $x^{-2}$: $-2x^{-3}=-\frac{2}{x^3}$. You cannot differentiate a denominator separately.`],
    x: ['Proof for positive integers', r`$(x+h)^n=x^n+nx^{n-1}h+\binom n2x^{n-2}h^2+\dots$. Subtract $x^n$, divide by $h$: every term except $nx^{n-1}$ still has a factor $h$, so the limit is $nx^{n-1}$.`],
    steps: [
      [r`Find $\frac{d}{dx}x^{5/2}$ at $x=4$.`, r`$\frac52x^{3/2}$.`, 20, r`$\frac52\cdot8=20$.`],
      [r`What is $\frac{d}{dx}\sqrt x$?`, r`$x^{1/2}$.`, [r`$\frac{1}{2\sqrt x}$`, r`$2\sqrt x$`, r`$\frac{\sqrt x}{2}$`], r`$\frac12x^{-1/2}$.`],
    ],
    qs: [
      { stem: r`Find the slope of $y=\frac{8}{\sqrt x}$ at $x=4$.`, skill: 'application', num: -0.5, tol: 0.001, sol: r`$y=8x^{-1/2}$, $y'=-4x^{-3/2}=-\frac{4}{8}=-0.5$.`, concept: 'Power rule with negative exponents' },
      { stem: r`The area of a circle is $A=\pi r^2$. What does $\frac{dA}{dr}=2\pi r$ represent geometrically?`, skill: 'transfer', opts: [['The circumference: a thin ring of width $dr$ adds area $2\\pi r\\,dr$', 'Correct.'], ['The diameter', 'Units differ.'], ['The area of a semicircle', 'No.'], ['Nothing geometric', 'It is the circumference.']], sol: 'Growing the radius slightly adds a ring whose area is about circumference × width.', concept: 'Interpreting derivatives' },
    ],
  },
  'calc-u2-2-6': {
    terms: [['Constant rule', r`$\frac{d}{dx}c=0$.`], ['Constant multiple rule', r`$(cf)'=cf'$.`], ['Sum and difference rules', r`$(f\pm g)'=f'\pm g'$.`], ['Linearity', 'Differentiation respects sums and constant multiples.']],
    ex: ['Tangent line to a polynomial', r`Find the tangent line to $y=x^3-4x+1$ at $x=2$.`, r`$y'=3x^2-4$, so the slope is $8$. Point: $y(2)=8-8+1=1$. Tangent: $y-1=8(x-2)$, i.e. $y=8x-15$.`],
    pf: [r`The derivative of a product is the product of the derivatives.`, r`Linearity covers sums and constant multiples only. $(x\cdot x)'=2x$, but $(x)'(x)'=1$. Products need the product rule.`],
    x: ['Horizontal tangents', r`Setting $y'=0$ finds horizontal tangents. For $y=x^3-3x$, $y'=3x^2-3=0$ at $x=\pm1$: these are the turning points. This is the first step in finding extrema (Unit 5).`],
    steps: [
      [r`Differentiate $7x^4-3x+\pi^2$. What is the coefficient of $x^3$?`, r`$\pi^2$ is a constant.`, 28, r`$28x^3-3$.`],
      [r`At which $x$ does $y=x^2-6x$ have a horizontal tangent?`, r`Set $2x-6=0$.`, 3, 'x = 3.'],
    ],
    qs: [
      { stem: r`Find the $x$-value where the tangent to $y=2x^2-5x$ is parallel to $y=3x+1$.`, skill: 'application', num: 2, tol: 0, sol: r`$4x-5=3\Rightarrow x=2$.`, concept: 'Matching slopes' },
      { stem: r`Revenue $R(q)=50q-0.02q^2$. What does $R'(1000)=10$ mean?`, skill: 'transfer', opts: [['Selling one more unit beyond 1000 adds about 10 euros of revenue', 'Correct: marginal revenue.'], ['Revenue at 1000 units is \\$10', 'That is $R$, not $R\'$.'], ['Revenue grows by 10% per unit', 'Not a percentage.'], ['Revenue is falling', '$R\'>0$.']], sol: r`$R'(q)=50-0.04q$, so $R'(1000)=10$ euros per unit.`, concept: 'Marginal rates' },
    ],
  },
  'calc-u2-2-7': {
    terms: [[r`$\frac{d}{dx}\sin x$`, r`$\cos x$`], [r`$\frac{d}{dx}\cos x$`, r`$-\sin x$`], [r`$\frac{d}{dx}e^x$`, r`$e^x$`], [r`$\frac{d}{dx}\ln x$`, r`$\frac1x$ for $x>0$`]],
    ex: ['Mixing the basic rules', r`Find $f'(x)$ for $f(x)=3\sin x-2e^x+5\ln x$, and $f'(\pi)$.`, r`$f'(x)=3\cos x-2e^x+\frac5x$, so $f'(\pi)=-3-2e^\pi+\frac5\pi\approx-47.7$.`],
    pf: [r`$\frac{d}{dx}\cos x=\sin x$.`, r`There is a minus sign: $-\sin x$. Check: at $x=0$ the cosine graph is at its peak and about to fall, so its slope is about to be negative, matching $-\sin x$.`],
    x: ['A cycle of four', r`Differentiating $\sin x$ repeatedly gives $\cos x$, $-\sin x$, $-\cos x$, $\sin x$: it repeats every four steps. So $\frac{d^{50}}{dx^{50}}\sin x=\frac{d^2}{dx^2}\sin x=-\sin x$. This pattern underlies the Taylor series of sine (Unit 10).`],
    steps: [
      [r`What is the slope of $y=e^x$ at $x=\ln5$?`, r`$y'=e^x$.`, 5, r`$e^{\ln5}=5$.`],
      [r`What is $\frac{d^{4}}{dx^{4}}\cos x$?`, 'The cycle repeats every four derivatives.', [r`$\cos x$`, r`$-\cos x$`, r`$\sin x$`], 'Four derivatives bring you back.'],
    ],
    qs: [
      { stem: r`Find the slope of $y=\ln x$ at the point where $y=2$.`, skill: 'application', num: 0.1353, tol: 0.001, sol: r`$y=2$ at $x=e^2$; slope $\frac1{e^2}\approx0.135$.`, concept: 'Derivative of ln x' },
      { stem: r`A mass on a spring has position $s(t)=4\cos t$. When is its speed greatest?`, skill: 'transfer', opts: [['When it passes $s=0$, the equilibrium', 'Correct: $|v|=4|\\sin t|$ is largest there.'], ['At $s=\\pm4$', 'Velocity is zero at the ends.'], ['At $t=0$ only', 'At $t=0$, $s=4$ and $v=0$.'], ['Speed is constant', 'It varies.']], sol: r`$v=-4\sin t$ is largest in size when $\sin t=\pm1$, i.e. $\cos t=0$, so $s=0$.`, concept: 'Trig derivatives in motion' },
    ],
  },
  'calc-u2-2-8': {
    terms: [['Product rule', r`$(fg)'=f'g+fg'$.`], ['Leibniz notation', r`$\frac{d}{dx}[uv]=u\frac{dv}{dx}+v\frac{du}{dx}$.`], ['Three factors', r`$(fgh)'=f'gh+fg'h+fgh'$.`]],
    pf: [r`$(fg)'=f'g'$.`, r`Try $f=g=x$: $(x^2)'=2x$, but $f'g'=1$. Each factor must take its turn being differentiated while the other is held fixed.`],
    x: ['Why the product rule looks like that', r`Picture a rectangle of sides $f$ and $g$. If both grow a little, the area grows by $g\,\Delta f+f\,\Delta g+\Delta f\Delta g$. Divide by $\Delta x$ and let it shrink: the tiny corner piece vanishes, leaving $f'g+fg'$.`],
    steps: [
      [r`Differentiate $x^2e^x$ and evaluate at $x=0$.`, r`$2xe^x+x^2e^x$.`, 0, 'Both terms are 0 at x = 0.'],
      [r`If $f(2)=3$, $f'(2)=-1$, $g(2)=4$, $g'(2)=5$, what is $(fg)'(2)$?`, r`$f'g+fg'$.`, 11, r`$(-1)(4)+(3)(5)=11$.`],
    ],
    qs: [
      { stem: r`Find $\frac{d}{dx}[x\sin x]$ at $x=\frac\pi2$.`, skill: 'application', num: 1, tol: 0.001, sol: r`$\sin x+x\cos x=1+0=1$.`, concept: 'Product rule' },
      { stem: r`Revenue is price × quantity, $R=pq$. Price is 20 euros and falling by 0.50 euros per week; sales are 300 and rising by 10/week. How is revenue changing?`, skill: 'transfer', num: 50, tol: 0, unit: 'euros per week', sol: r`$R'=p'q+pq'=(-0.5)(300)+(20)(10)=-150+200=50$.`, concept: 'Product rule in context' },
    ],
  },
  'calc-u2-2-9': {
    terms: [['Quotient rule', r`$\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$.`], ['Mnemonic', '“Low d-high minus high d-low, over low squared.”'], ['Rewriting', r`Sometimes a quotient is simpler as a product or power: $\frac{3}{x^2}=3x^{-2}$.`]],
    ex: ['Applying the quotient rule', r`Differentiate $f(x)=\dfrac{x^2}{x+1}$.`, r`$f'(x)=\frac{2x(x+1)-x^2(1)}{(x+1)^2}=\frac{x^2+2x}{(x+1)^2}=\frac{x(x+2)}{(x+1)^2}$.`],
    pf: ['The order in the numerator of the quotient rule does not matter.', r`It does: $f'g-fg'$. Swapping gives the negative of the answer. The product rule is symmetric; the quotient rule is not.`],
    x: ['Deriving the quotient rule', r`Write $\frac fg=f\cdot g^{-1}$ and use the product and chain rules: $f'g^{-1}-fg^{-2}g'=\frac{f'g-fg'}{g^2}$. If you forget the formula, this rebuilds it.`],
    steps: [
      [r`Differentiate $\frac{1}{x^2+1}$ and evaluate at $x=1$.`, r`$\frac{0\cdot(x^2+1)-1\cdot2x}{(x^2+1)^2}$.`, -0.5, r`$\frac{-2}{4}=-0.5$.`],
      [r`$f(1)=2$, $f'(1)=3$, $g(1)=4$, $g'(1)=-2$. Find $(f/g)'(1)$.`, r`$\frac{f'g-fg'}{g^2}$.`, 1, r`$\frac{12+4}{16}=1$.`],
    ],
    qs: [
      { stem: r`Find the slope of $y=\dfrac{2x-1}{x+3}$ at $x=0$.`, skill: 'application', num: 0.7778, tol: 0.001, sol: r`$\frac{2(x+3)-(2x-1)}{(x+3)^2}=\frac{7}{(x+3)^2}=\frac79$.`, concept: 'Quotient rule' },
      { stem: r`Average cost is $\bar C(q)=\frac{C(q)}{q}$. When is $\bar C'(q)=0$?`, skill: 'transfer', opts: [[r`When $C'(q)=\frac{C(q)}{q}$: marginal cost equals average cost`, 'Correct.'], [r`When $C'(q)=0$`, 'Not in general.'], [r`When $C(q)=0$`, 'No.'], ['Never', 'It can be zero.']], sol: r`$\bar C'=\frac{qC'-C}{q^2}=0\iff C'=\frac Cq$.`, concept: 'Quotient rule in economics' },
    ],
  },
  'calc-u2-2-10': {
    terms: [[r`$\frac{d}{dx}\tan x$`, r`$\sec^2x$`], [r`$\frac{d}{dx}\cot x$`, r`$-\csc^2x$`], [r`$\frac{d}{dx}\sec x$`, r`$\sec x\tan x$`], [r`$\frac{d}{dx}\csc x$`, r`$-\csc x\cot x$`]],
    pf: [r`$\frac{d}{dx}\sec x=\tan^2x$.`, r`$\sec x=(\cos x)^{-1}$, so its derivative is $-(\cos x)^{-2}(-\sin x)=\frac{\sin x}{\cos^2x}=\sec x\tan x$.`],
    x: ['A pattern for the co-functions', r`The derivatives of the "co" functions ($\cos$, $\cot$, $\csc$) all carry a minus sign and swap to the matching co-function of the others: $\tan\to\sec^2$ and $\cot\to-\csc^2$; $\sec\to\sec\tan$ and $\csc\to-\csc\cot$.`],
    steps: [
      [r`What is the slope of $\tan x$ at $x=\frac\pi4$?`, r`$\sec^2\frac\pi4=\frac{1}{\cos^2\frac\pi4}$.`, 2, r`$\cos^2\frac\pi4=\frac12$, so 2.`],
      [r`Derive $\frac{d}{dx}\tan x$ from $\frac{\sin x}{\cos x}$. The numerator becomes…`, 'Quotient rule.', [r`$\cos^2x+\sin^2x=1$`, r`$\cos^2x-\sin^2x$`, r`$\sin x\cos x$`], r`So the derivative is $\frac{1}{\cos^2x}=\sec^2x$.`],
    ],
    qs: [
      { stem: r`Find $\frac{d}{dx}\sec x$ at $x=\frac\pi3$.`, skill: 'application', num: 3.4641, tol: 0.001, sol: r`$\sec\frac\pi3\tan\frac\pi3=2\sqrt3\approx3.464$.`, concept: 'Derivative of sec x' },
      { stem: r`A searchlight 100 m from a wall rotates; the beam hits the wall at height $h=100\tan\theta$. Why does the spot move fastest at large $\theta$?`, skill: 'transfer', opts: [[r`$\frac{dh}{d\theta}=100\sec^2\theta$, which grows rapidly as $\theta\to\frac\pi2$`, 'Correct.'], ['The light speeds up', 'The rotation rate is fixed.'], [r`$\tan\theta$ is decreasing`, 'It is increasing.'], ['It moves at a constant speed', 'No.']], sol: r`$\sec^2\theta\to\infty$ as $\theta\to\frac\pi2$.`, concept: 'Derivative of tan in context' },
    ],
  },
};

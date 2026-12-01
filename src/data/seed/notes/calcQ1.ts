/** Extra Calculus questions, units 0–4. Each topic gains two computed items and one transfer or interpretation item. */
import type { QSpec } from './build';
import { bisect, deriv, mcq, num } from './calcKit';

const r = String.raw;
const { PI, E, sqrt, exp, log, sin, cos, tan } = Math;

export const calcQ1: Record<string, QSpec[]> = {
  'calc-u0-functions': [
    num(r`Let $f(x)=2x+1$ and $g(x)=x^2$. Find $(f\circ g)(3)$.`, 2 * 3 ** 2 + 1, r`$g(3)=9$, then $f(9)=19$.`, 'Composition of functions'),
    num(r`Let $f(x)=3x-4$. Find $f^{-1}(11)$.`, (11 + 4) / 3, r`Solve $3x-4=11$: $x=5$.`, 'Inverse functions'),
    mcq('interpretation', r`A ticket service charges $C(n)=50+8n$ dollars for $n$ tickets. What does $C(10)=130$ mean?`, [
      ['Ten tickets cost 130 dollars in total', 'Correct: input is the number of tickets, output is the total cost.'],
      ['Each ticket costs 130 dollars', 'The output is the total, not the price per ticket.'],
      ['130 tickets cost 10 dollars', 'Input and output are swapped.'],
      ['The fee is 10 dollars', 'The fixed fee is 50 dollars.'],
    ], 'Read a function statement as input → output, with units.', 'Interpreting function notation in context', 1),
  ],
  'calc-u0-algebra': [
    num(r`Find the larger solution of $x^2-5x+6=0$.`, 3, r`$(x-2)(x-3)=0$, so $x=2$ or $x=3$.`, 'Factoring quadratics'),
    num(r`For $x\neq 3$, $\dfrac{x^2-9}{x-3}$ simplifies to a polynomial. What is that polynomial's value at $x=3$?`, 6, r`$\frac{(x-3)(x+3)}{x-3}=x+3$, which is 6 at $x=3$.`, 'Simplifying rational expressions'),
    mcq('transfer', r`A student solves $x^2=3x$ by dividing both sides by $x$ and gets $x=3$. What went wrong?`, [
      ['Dividing by $x$ loses the solution $x=0$', 'Correct: you may only divide by something known to be non-zero. Factor instead: $x(x-3)=0$.'],
      ['Nothing; $x=3$ is the only solution', '$x=0$ also works.'],
      ['They should have square-rooted both sides', 'That gives $x=\\pm\\sqrt{3x}$, which does not help.'],
      ['$x=3$ does not satisfy the equation', 'It does: $9=9$.'],
    ], 'Factor rather than divide by an expression that might be zero.', 'Valid algebraic steps'),
  ],
  'calc-u0-explog': [
    num(r`Solve $2^x=10$.`, log(10) / log(2), r`$x=\log_2 10=\frac{\ln 10}{\ln 2}$.`, 'Solving exponential equations'),
    num(r`Evaluate $e^{2\ln 3}$.`, 9, r`$e^{2\ln 3}=(e^{\ln 3})^2=3^2$.`, 'Exponent and log rules'),
    mcq('interpretation', r`A drug's amount in the body is $A(t)=100\left(\tfrac12\right)^{t/5}$ mg, with $t$ in hours. What does the 5 represent?`, [
      ['The half-life: every 5 hours the amount halves', 'Correct: when $t$ grows by 5, the exponent grows by 1.'],
      ['The starting dose', 'The starting dose is 100 mg.'],
      ['The amount removed each hour', 'The decay is a fraction, not a fixed amount.'],
      ['The time until the drug is gone', 'Exponential decay never reaches exactly zero.'],
    ], 'In $a\\cdot b^{t/T}$, $T$ is the time for one factor of $b$.', 'Exponential models'),
  ],
  'calc-u0-trig': [
    num(r`Evaluate $\sin\frac{\pi}{6}+\cos\frac{\pi}{3}$.`, sin(PI / 6) + cos(PI / 3), r`$\frac12+\frac12=1$.`, 'Unit-circle values'),
    num(r`Find the smallest positive $x$ (radians) with $\tan x=1$.`, PI / 4, r`$x=\frac{\pi}{4}$.`, 'Inverse trig values'),
    mcq('transfer', r`A Ferris-wheel seat has height $h(t)=10-8\cos\left(\frac{\pi t}{15}\right)$ metres, $t$ in seconds. How long does one full turn take?`, [
      ['30 seconds', 'Correct: period $=2\\pi\\big/\\frac{\\pi}{15}=30$.'],
      ['15 seconds', 'That is half a turn.'],
      ['8 seconds', '8 is the radius (amplitude).'],
      ['10 seconds', '10 is the height of the centre.'],
    ], 'Period of $\\cos(bt)$ is $2\\pi/b$.', 'Period of a sinusoid in context'),
  ],
  'calc-u1-1-1': [
    num(r`A ball's position is $s(t)=t^2$ metres. Find its average velocity on $[1,\,1.1]$.`, (1.1 ** 2 - 1) / 0.1, r`$\frac{1.21-1}{0.1}=2.1$ m/s.`, 'Average velocity'),
    num(r`For the same ball, find the average velocity on $[1,\,1.001]$.`, (1.001 ** 2 - 1) / 0.001, r`$\frac{1.002001-1}{0.001}=2.001$ m/s.`, 'Average velocity on shrinking intervals'),
    mcq('interpretation', 'As the time interval shrinks, the average velocities above approach 2. What does 2 represent?', [
      ['The instantaneous velocity at $t=1$', 'Correct: the limit of average rates is the instantaneous rate.'],
      ['The average velocity on $[0,1]$', 'That is $1$.'],
      ['The position at $t=1$', 'Position at $t=1$ is $1$.'],
      ['The acceleration', 'Acceleration is the rate of change of velocity.'],
    ], 'Calculus defines change at an instant as a limit of average rates.', 'Instantaneous rate as a limit', 1),
  ],
  'calc-u1-limits': [
    num(r`Find $\displaystyle\lim_{x\to 2}(x^2+1)$.`, 5, 'Polynomials are continuous, so substitute: 5.', 'Limits of polynomials'),
    mcq('interpretation', r`$f(2)$ is undefined but $\displaystyle\lim_{x\to2}f(x)=4$. Which is true?`, [
      ['Values of $f(x)$ get close to 4 as $x$ gets close to 2', 'Correct: a limit is about nearby values, not the value at 2.'],
      ['$f(2)=4$', '$f(2)$ is undefined.'],
      ['The limit cannot exist because $f(2)$ is undefined', 'A limit can exist at a hole.'],
      ['$f(x)=4$ for every $x$ near 2', 'Values approach 4; they need not equal it.'],
    ], 'The limit describes behaviour near a point.', 'Meaning of a limit'),
  ],
  'calc-u1-1-3': [
    num(r`A graph approaches $y=3$ as $x\to1^-$ and $y=5$ as $x\to1^+$, with a solid dot at $(1,4)$. Find $\displaystyle\lim_{x\to1^-}f(x)$.`, 3, 'Follow the graph from the left: 3.', 'One-sided limits from a graph'),
    num(r`For the same graph, find $\displaystyle\lim_{x\to1^+}f(x)+f(1)$.`, 9, 'Right-hand limit 5 plus the actual value 4.', 'One-sided limits and function values'),
    mcq('interpretation', r`For the same graph, what is $\displaystyle\lim_{x\to1}f(x)$?`, [
      ['It does not exist, because the one-sided limits differ', 'Correct: 3 ≠ 5.'],
      ['4, the value of the dot', 'The dot gives $f(1)$, not the limit.'],
      ['4, the average of 3 and 5', 'Limits are not averaged.'],
      ['5', 'That is only the right-hand limit.'],
    ], 'A two-sided limit exists only when both one-sided limits agree.', 'Existence of a limit'),
  ],
  'calc-u1-1-4': [
    num(r`A table gives $f(1.9)=3.71,\ f(1.99)=3.9701,\ f(1.999)=3.997,\ f(2.001)=4.003,\ f(2.01)=4.0301$. Estimate $\displaystyle\lim_{x\to2}f(x)$.`, 4, 'Both sides approach 4.', 'Estimating limits from tables'),
    num(r`A table of $\frac{\sin x}{x}$ gives 0.9983 at $x=\pm0.1$ and 0.99998 at $x=\pm0.01$. Estimate the limit as $x\to0$.`, 1, 'The values approach 1 from both sides.', 'Estimating limits from tables'),
    mcq('interpretation', r`A table shows $g(x)$ near $x=0$: on the left the values approach $-1$, on the right they approach $1$. What can you conclude?`, [
      ['The two-sided limit at 0 does not exist', 'Correct: the one-sided values disagree.'],
      ['The limit is 0', 'Averaging is not how limits work.'],
      ['The limit is 1', 'That ignores the left side.'],
      ['$g(0)=0$', 'A table near 0 says nothing certain about $g(0)$.'],
    ], 'Check both sides before concluding.', 'Reading tables for limits'),
  ],
  'calc-u1-1-5': [
    num(r`$\displaystyle\lim_{x\to a}f(x)=3$ and $\displaystyle\lim_{x\to a}g(x)=-2$. Find $\displaystyle\lim_{x\to a}\big(2f(x)-g(x)^2\big)$.`, 2 * 3 - (-2) ** 2, r`$2(3)-(-2)^2=2$.`, 'Limit laws'),
    num(r`With the same limits, find $\displaystyle\lim_{x\to a}\frac{f(x)g(x)}{f(x)+g(x)}$.`, (3 * -2) / (3 - 2), r`$\frac{(3)(-2)}{3-2}=-6$.`, 'Limit laws for quotients'),
    mcq('transfer', r`$\displaystyle\lim_{x\to a}f(x)=0$ and $\displaystyle\lim_{x\to a}g(x)=0$. What is $\displaystyle\lim_{x\to a}\frac{f(x)}{g(x)}$?`, [
      ['It cannot be determined from this information alone', 'Correct: 0/0 is indeterminate; e.g. $x/x\\to1$ but $x^2/x\\to0$.'],
      ['0', 'Not necessarily.'],
      ['1', 'Not necessarily.'],
      ['It never exists', 'It may exist.'],
    ], 'The quotient law needs a non-zero denominator limit.', 'Indeterminate forms'),
  ],
  'calc-u1-1-6': [
    num(r`Find $\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$.`, 6, r`Factor and cancel: $x+3\to6$.`, 'Factoring to find limits'),
    num(r`Find $\displaystyle\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}$.`, 0.25, r`Multiply by the conjugate: $\frac{1}{\sqrt{x+4}+2}\to\frac14$.`, 'Rationalising to find limits', 2),
    mcq('concept', r`Why may we cancel $(x-3)$ when finding $\displaystyle\lim_{x\to3}\frac{(x-3)(x+3)}{x-3}$?`, [
      ['The limit only uses $x$ near 3, never equal to 3, so $x-3\\neq0$', 'Correct.'],
      ['Because $x-3=0$', 'Then cancelling would be dividing by zero.'],
      ['Because the function is continuous at 3', 'It is undefined at 3.'],
      ['Cancelling is never allowed', 'It is allowed for $x\\neq3$.'],
    ], 'The two functions agree for every $x\\neq3$, so they have the same limit.', 'Why algebraic manipulation works', 1),
  ],
  'calc-u1-1-7': [
    num(r`Find $\displaystyle\lim_{x\to0}\frac{\sin 3x}{x}$.`, 3, r`$3\cdot\frac{\sin 3x}{3x}\to3$.`, 'Special trig limit'),
    num(r`Find $\displaystyle\lim_{x\to1}\frac{x^3-1}{x-1}$.`, 3, r`$x^3-1=(x-1)(x^2+x+1)$; the limit is $1+1+1=3$.`, 'Factoring a difference of cubes'),
    mcq('transfer', r`Direct substitution in $\displaystyle\lim_{x\to9}\frac{\sqrt{x}-3}{x-9}$ gives $\frac00$. Which method fits best?`, [
      ['Multiply by the conjugate $\\sqrt{x}+3$', 'Correct: the result is $\\frac{1}{\\sqrt x+3}\\to\\frac16$.'],
      ['Conclude the limit is 0', '0/0 is not 0.'],
      ['Conclude the limit does not exist', 'It does exist.'],
      ['Use the squeeze theorem', 'There is no bounding function to use here.'],
    ], 'A square root with 0/0 usually calls for the conjugate.', 'Selecting a limit procedure'),
  ],
  'calc-u1-1-8': [
    num(r`Find $\displaystyle\lim_{x\to0}x^2\sin\frac1x$.`, 0, r`$-x^2\le x^2\sin\frac1x\le x^2$, and both bounds go to 0.`, 'Squeeze theorem'),
    num(r`Find $\displaystyle\lim_{x\to\infty}\frac{\sin x}{x}$.`, 0, r`$-\frac1x\le\frac{\sin x}{x}\le\frac1x$, and both bounds go to 0.`, 'Squeeze theorem at infinity'),
    mcq('interpretation', r`For all $x$ near 0, $3-x^2\le f(x)\le 3+x^2$. What can you conclude?`, [
      ['$\\displaystyle\\lim_{x\\to0}f(x)=3$', 'Correct: both bounds approach 3.'],
      ['$f(0)=3$ must be true', 'The theorem gives the limit, not the value.'],
      ['Nothing, unless $f$ is a polynomial', 'The squeeze works for any $f$.'],
      ['The limit is between 2 and 4', 'It is exactly 3.'],
    ], 'If the bounds share a limit, so does the function between them.', 'Squeeze theorem'),
  ],
  'calc-u1-1-9': [
    num(r`$f(x)=\frac{x^2-4}{x-2}$ for $x\neq2$ and $f(2)=1$. Find $\displaystyle\lim_{x\to2}f(x)$.`, 4, r`For $x\neq2$, $f(x)=x+2\to4$.`, 'Limits at a point where the value differs'),
    num(r`For the same $f$, find $\displaystyle\lim_{x\to2}f(x)-f(2)$.`, 3, '4 − 1 = 3.', 'Limit versus value'),
    mcq('interpretation', 'A graph, a table and a formula all describe the same $f$. The graph shows an open circle at (2, 4) and a dot at (2, 1). Which statement agrees with all three?', [
      ['The limit at 2 is 4 and the function value is 1', 'Correct.'],
      ['The limit at 2 is 1', 'The dot is the value, not the limit.'],
      ['Neither the limit nor the value exists', 'Both exist.'],
      ['The function is continuous at 2', 'Limit ≠ value, so it is not.'],
    ], 'Different representations should tell the same story.', 'Connecting representations of limits'),
  ],
  'calc-u1-1-10': [
    num(r`$f(x)=\frac{x^2-1}{x-1}$ has a removable discontinuity at $x=1$. What value fills the hole?`, 2, r`$f(x)=x+1$ for $x\neq1$, so the hole is at height 2.`, 'Removable discontinuity'),
    num(r`$f(x)=x+1$ for $x<2$ and $f(x)=x^2$ for $x\ge2$. How large is the jump at $x=2$?`, 4 - 3, 'Left limit 3, right limit 4: jump of 1.', 'Jump discontinuity'),
    mcq('interpretation', r`Which type of discontinuity does $f(x)=\frac1{x-5}$ have at $x=5$?`, [
      ['Infinite (vertical asymptote)', 'Correct: the values grow without bound.'],
      ['Removable', 'Nothing cancels the factor $x-5$.'],
      ['Jump', 'One-sided limits are infinite, not finite and different.'],
      ['None; it is continuous there', 'It is undefined at 5.'],
    ], 'Classify by how the one-sided limits behave.', 'Types of discontinuities'),
  ],
  'calc-u1-1-11': [
    num(r`Find $k$ so that $f(x)=kx+1$ for $x<2$ and $f(x)=x^2$ for $x\ge2$ is continuous at 2.`, 1.5, r`Need $2k+1=4$, so $k=\frac32$.`, 'Continuity of piecewise functions', 1),
    num(r`Find $k$ so that $f(x)=x^2+k$ for $x\le1$ and $f(x)=3x$ for $x>1$ is continuous at 1.`, 2, r`$1+k=3$.`, 'Continuity of piecewise functions'),
    mcq('concept', 'Which list gives all conditions for $f$ to be continuous at $x=a$?', [
      ['$f(a)$ is defined, $\\lim_{x\\to a}f(x)$ exists, and they are equal', 'Correct.'],
      ['$f(a)$ is defined', 'Not enough.'],
      ['The limit exists', 'Not enough: the value must match.'],
      ['$f$ is differentiable at $a$', 'That is stronger than needed.'],
    ], 'Defined, limit exists, limit equals value.', 'Definition of continuity', 1),
  ],
  'calc-u1-1-12': [
    num(r`How many real numbers $x$ make $f(x)=\frac{1}{x^2-4}$ discontinuous?`, 2, r`$x^2-4=0$ at $x=\pm2$.`, 'Domains of rational functions'),
    num(r`What is the largest $x$ at which $f(x)=\frac{x+1}{x^2-5x+6}$ is discontinuous?`, 3, r`$(x-2)(x-3)=0$: $x=2$ or $3$.`, 'Continuity of rational functions'),
    mcq('transfer', r`A temperature model $T(t)$ is built from polynomials, $e^t$ and $\sin t$ by adding and multiplying. On which interval is it guaranteed continuous?`, [
      ['Every interval of real numbers', 'Correct: sums and products of continuous functions are continuous.'],
      ['Only for $t\\ge0$', 'Nothing in the building blocks fails for negative $t$.'],
      ['Only where $\\sin t\\neq0$', 'No division by $\\sin t$ occurs.'],
      ['It cannot be known without a graph', 'The theorems guarantee it.'],
    ], 'Continuity is preserved by +, −, ×, composition, and ÷ where the denominator is non-zero.', 'Continuity over an interval'),
  ],
  'calc-u1-1-13': [
    num(r`What value should $f(3)$ take so that $f(x)=\frac{x^2-x-6}{x-3}$ is continuous at 3?`, 5, r`$\frac{(x-3)(x+2)}{x-3}=x+2\to5$.`, 'Removing a discontinuity'),
    num(r`What value should $f(0)$ take so that $f(x)=\frac{\sin 2x}{x}$ is continuous at 0?`, 2, r`$\frac{\sin2x}{x}=2\cdot\frac{\sin 2x}{2x}\to2$.`, 'Removing a discontinuity'),
    mcq('interpretation', r`Why can the discontinuity of $\frac1{x}$ at 0 not be removed?`, [
      ['The limit at 0 does not exist (it is infinite), so no value can match it', 'Correct.'],
      ['Because $f(0)$ is undefined', 'Removable discontinuities are also undefined at the point.'],
      ['Because $\\frac1x$ is not a polynomial', 'Other non-polynomials can have removable holes.'],
      ['It can, by setting $f(0)=0$', 'That still leaves a break.'],
    ], 'Only a finite two-sided limit can be "filled in".', 'Removable vs non-removable'),
  ],
  'calc-u1-1-14': [
    num(r`At what $x$ is the vertical asymptote of $f(x)=\frac{x+1}{x-4}$?`, 4, 'The denominator is 0 at 4 and the numerator is not.', 'Vertical asymptotes'),
    num(r`How many vertical asymptotes does $f(x)=\frac{x-1}{x^2-1}$ have?`, 1, r`$\frac{x-1}{(x-1)(x+1)}=\frac{1}{x+1}$: only $x=-1$; $x=1$ is a hole.`, 'Holes vs asymptotes'),
    mcq('interpretation', r`$\displaystyle\lim_{x\to4^+}f(x)=\infty$. What does this say about the graph?`, [
      ['Just to the right of $x=4$ the graph rises without bound along a vertical asymptote', 'Correct.'],
      ['$f(4)=\\infty$', 'Infinity is not a value.'],
      ['The graph crosses $x=4$ at a high point', 'There is no point on $x=4$.'],
      ['The graph flattens out to the right', 'That describes a horizontal asymptote.'],
    ], 'Infinite limits describe vertical asymptotes.', 'Infinite limits'),
  ],
  'calc-u1-1-15': [
    num(r`Find $\displaystyle\lim_{x\to\infty}\frac{3x^2+1}{2x^2-x}$.`, 1.5, 'Ratio of leading coefficients: 3/2.', 'Limits at infinity of rational functions', 1),
    num(r`Find $\displaystyle\lim_{x\to\infty}\frac{5x+2}{\sqrt{x^2+1}}$.`, 5, r`Divide by $x$: $\frac{5+2/x}{\sqrt{1+1/x^2}}\to5$.`, 'Limits at infinity with roots'),
    mcq('transfer', r`A population is modelled by $P(t)=\frac{800t}{t+4}$. What happens in the long run?`, [
      ['It levels off near 800', 'Correct: $P\\to800$ as $t\\to\\infty$.'],
      ['It grows without bound', 'Numerator and denominator have the same degree.'],
      ['It returns to 0', 'It approaches 800.'],
      ['It levels off near 200', '800/4 is the value of a different expression.'],
    ], 'Horizontal asymptotes describe long-run behaviour.', 'Horizontal asymptotes in context'),
  ],
  'calc-u1-1-16': [
    num(r`$f(x)=x^3+x-1$ has exactly one real root, in $(0,1)$. Find it.`, bisect((x) => x ** 3 + x - 1, 0, 1), r`$f(0)=-1<0<1=f(1)$; bisection or a calculator gives the root.`, 'IVT and root finding'),
    num(r`A continuous $f$ has $f(0)=2,\ f(1)=-1,\ f(2)=3,\ f(3)=-2$. What is the least number of zeros the IVT guarantees on $[0,3]$?`, 3, 'There is a sign change on each of the three subintervals.', 'Intermediate Value Theorem'),
    mcq('interpretation', r`$g(1)=-2$ and $g(3)=5$, but $g$ has no zero on $[1,3]$. What must be true?`, [
      ['$g$ is not continuous on $[1,3]$', 'Correct: otherwise the IVT would force a zero.'],
      ['The IVT is false', 'The IVT needs continuity.'],
      ['$g(2)=0$', 'Then $g$ would have a zero.'],
      ['$g$ is decreasing', 'It went from −2 to 5.'],
    ], 'Check the hypothesis (continuity) before applying the theorem.', 'Hypotheses of the IVT'),
  ],
  'calc-u1-1-e': [
    num(r`For $\displaystyle\lim_{x\to2}(3x+1)=7$ and $\varepsilon=0.03$, what is the largest $\delta$ that works?`, 0.01, r`$|3x+1-7|=3|x-2|<0.03$ when $|x-2|<0.01$.`, 'Finding δ for a linear function', 2),
    num(r`For $\displaystyle\lim_{x\to1}(2x-5)=-3$ and $\varepsilon=0.06$, what is the largest $\delta$ that works?`, 0.03, r`$|2x-5+3|=2|x-1|<0.06$ when $|x-1|<0.03$.`, 'Finding δ for a linear function', 2),
    mcq('concept', r`In the definition "for every $\varepsilon>0$ there is a $\delta>0$ such that $0<|x-a|<\delta \Rightarrow |f(x)-L|<\varepsilon$", who chooses first?`, [
      ['$\\varepsilon$ is given first; then you must find a $\\delta$ that works', 'Correct: $\\delta$ may depend on $\\varepsilon$.'],
      ['$\\delta$ is chosen first', 'The order matters: it is a challenge–response.'],
      ['They are chosen together and must be equal', 'They are usually different.'],
      ['Neither; they are fixed constants', 'The statement is about every ε.'],
    ], 'The challenger names a tolerance ε; you answer with δ.', 'Logic of the ε–δ definition'),
    mcq('interpretation', r`For a limit at $a$, a proof shows $\delta=\varepsilon/5$ works. What does that tell you about $f$ near $a$?`, [
      ['Keeping $x$ within ε/5 of $a$ keeps $f(x)$ within ε of $L$, so $f$ changes at most about 5 times as fast as $x$ near $a$', 'Correct.'],
      ['$f(a)=5$', 'δ says nothing about the value at $a$.'],
      ['The limit is ε/5', 'δ is a distance in the input, not the limit.'],
      ['$f$ is discontinuous at $a$', 'The definition shows the limit exists.'],
    ], 'δ is how close the input must be to guarantee output within ε.', 'Meaning of δ'),
  ],
  'calc-u2-2-1': [
    num(r`Find the average rate of change of $f(x)=x^3$ on $[1,3]$.`, (27 - 1) / 2, r`$\frac{27-1}{2}=13$.`, 'Average rate of change'),
    num(r`Estimate the instantaneous rate of change of $f(x)=x^3$ at $x=1$ using $\frac{f(1.001)-f(1)}{0.001}$.`, (1.001 ** 3 - 1) / 0.001, 'The difference quotient is close to the true value 3.', 'Difference quotients', 3),
    mcq('interpretation', r`$T(h)$ is temperature (°C) $h$ hours after noon. $\frac{T(5)-T(2)}{5-2}=-1.5$. What does this mean?`, [
      ['Between 2 pm and 5 pm the temperature fell by 1.5 °C per hour on average', 'Correct.'],
      ['At 5 pm the temperature was −1.5 °C', 'This is a rate, not a temperature.'],
      ['The temperature fell 1.5 °C in total', 'It fell 4.5 °C in total.'],
      ['At 2 pm the temperature was falling at exactly 1.5 °C/h', 'This is an average over three hours.'],
    ], 'Average rate = change in output ÷ change in input, with units.', 'Interpreting rates of change'),
  ],
  'calc-u2-2-3': [
    num(r`$f(1.9)=4.62,\ f(2)=5,\ f(2.1)=5.42$. Estimate $f'(2)$ with a symmetric difference quotient.`, (5.42 - 4.62) / 0.2, r`$\frac{5.42-4.62}{0.2}=4$.`, 'Estimating derivatives from tables'),
    num(r`$f(1)=3$ and $f(1.5)=4$. Estimate $f'(1)$ with a forward difference.`, (4 - 3) / 0.5, r`$\frac{4-3}{0.5}=2$.`, 'Forward difference quotient'),
    mcq('interpretation', r`Which estimate of $f'(3)$ is usually best from data at $x=2.9,\,3,\,3.1$?`, [
      ['$\\frac{f(3.1)-f(2.9)}{0.2}$', 'Correct: the symmetric quotient is centred on 3 and usually more accurate.'],
      ['$\\frac{f(3.1)-f(3)}{3}$', 'The denominator should be 0.1.'],
      ['$f(3)$', 'That is a value, not a slope.'],
      ['$\\frac{f(3)}{3}$', 'That is not a rate of change.'],
    ], 'Centred differences cancel the first error term.', 'Choosing a derivative estimate'),
  ],
  'calc-u2-2-4': [
    num(r`$f(x)=x^2$ for $x\le1$ and $f(x)=ax+b$ for $x>1$ is differentiable at 1. Find $a$.`, 2, 'Slopes must match: $a=2x|_{x=1}=2$.', 'Differentiability of piecewise functions'),
    num(r`For the same function, find $b$.`, -1, r`Continuity: $a+b=1$, so $b=-1$.`, 'Continuity is needed for differentiability'),
    mcq('interpretation', r`Why is $f(x)=|x|$ not differentiable at 0, even though it is continuous there?`, [
      ['The graph has a corner: slopes from the left (−1) and right (1) differ', 'Correct.'],
      ['It is not continuous at 0', 'It is continuous.'],
      ['$f(0)=0$', 'A zero value does not stop differentiability.'],
      ['Absolute values are never differentiable', '$|x|$ is differentiable everywhere except 0.'],
    ], 'Differentiable ⇒ continuous, but not the other way round.', 'Differentiability vs continuity'),
  ],
  'calc-u2-2-5': [
    num(r`Find $f'(2)$ for $f(x)=x^5$.`, 5 * 2 ** 4, r`$5x^4=80$.`, 'Power rule'),
    num(r`Find $f'(4)$ for $f(x)=x^{-1/2}$.`, -0.5 * 4 ** -1.5, r`$-\frac12x^{-3/2}=-\frac1{16}$.`, 'Power rule with negative and fractional powers', 4),
    mcq('transfer', r`The area of a square of side $s$ is $A=s^2$. What does $\frac{dA}{ds}=2s$ mean when $s=10$ cm?`, [
      ['Area grows about 20 cm² per extra cm of side', 'Correct: a thin strip along two edges adds about $2s\\,\\Delta s$.'],
      ['The area is 20 cm²', 'The area is 100 cm².'],
      ['The side grows 20 cm per second', 'No time is involved.'],
      ['The perimeter is 2s', 'The perimeter is 4s.'],
    ], 'Derivatives are rates with units of output per input.', 'Meaning of a power-rule derivative'),
  ],
  'calc-u2-2-6': [
    num(r`Find $f'(1)$ for $f(x)=3x^4-2x+7$.`, 12 - 2, r`$12x^3-2=10$.`, 'Sum and constant-multiple rules'),
    num(r`Find $f'(1)$ for $f(x)=4\sqrt{x}-x^3$.`, 2 - 3, r`$\frac{2}{\sqrt x}-3x^2=-1$.`, 'Derivative rules'),
    mcq('interpretation', r`$g(x)=f(x)+5$. How do the graphs of $f'$ and $g'$ compare?`, [
      ['They are identical: shifting a graph up does not change its slopes', 'Correct: the derivative of a constant is 0.'],
      ['$g\'$ is $f\'$ shifted up 5', 'Slopes do not change.'],
      ['$g\'=5f\'$', 'That would be for $5f$.'],
      ['$g\'=0$', 'Only the constant part has zero derivative.'],
    ], 'Constants vanish when differentiated.', 'Constant rule'),
  ],
  'calc-u2-2-7': [
    num(r`Find the derivative of $\sin x+e^x$ at $x=0$.`, cos(0) + exp(0), r`$\cos0+e^0=2$.`, 'Derivatives of sin and eˣ'),
    num(r`Find the slope of $y=\ln x$ at $x=4$.`, 0.25, r`$\frac1x=\frac14$.`, 'Derivative of ln x', 2),
    mcq('interpretation', r`As $x$ grows, the slope of $y=\ln x$ is $\frac1x$. What does this say about the graph?`, [
      ['It keeps rising but ever more slowly', 'Correct: the slope stays positive and shrinks.'],
      ['It eventually falls', 'The slope never becomes negative.'],
      ['It levels off at a horizontal asymptote', '$\\ln x$ grows without bound.'],
      ['It rises faster and faster', 'The slope decreases.'],
    ], 'Read the sign and size of the derivative.', 'Graph behaviour from the derivative'),
  ],
  'calc-u2-2-8': [
    num(r`Find $\frac{d}{dx}\left(x^2e^x\right)$ at $x=1$.`, deriv((x) => x * x * exp(x), 1), r`$(2x+x^2)e^x=3e$.`, 'Product rule'),
    num(r`Find $\frac{d}{dx}(x\sin x)$ at $x=\frac{\pi}{2}$.`, sin(PI / 2) + (PI / 2) * cos(PI / 2), r`$\sin x+x\cos x=1$.`, 'Product rule with trig'),
    mcq('transfer', r`Revenue is $R=p\cdot q$ (price × quantity). Price rises at 2 dollars/month while quantity falls. Which gives $\frac{dR}{dt}$?`, [
      ['$p\'q+pq\'$: price change times quantity plus price times quantity change', 'Correct: the product rule.'],
      ['$p\'q\'$', 'The derivative of a product is not the product of derivatives.'],
      ['$p\'+q\'$', 'That would be for a sum.'],
      ['$2q$', 'This ignores the change in quantity.'],
    ], 'Both factors change, so both contributions count.', 'Product rule in context'),
  ],
  'calc-u2-2-9': [
    num(r`Find $\frac{d}{dx}\frac{x}{x+1}$ at $x=1$.`, 1 / 4, r`$\frac{(x+1)-x}{(x+1)^2}=\frac14$.`, 'Quotient rule', 2),
    num(r`Find $\frac{d}{dx}\frac{x^2+1}{x}$ at $x=2$.`, 1 - 1 / 4, r`$1-\frac1{x^2}=\frac34$.`, 'Quotient rule or simplify first', 2),
    mcq('interpretation', r`A student writes $\left(\frac fg\right)'=\frac{f'g+fg'}{g^2}$. What is the error?`, [
      ['The numerator should be $f\'g-fg\'$', 'Correct: low d-high minus high d-low.'],
      ['The denominator should be $g$', 'It is $g^2$.'],
      ['The rule should be $\\frac{f\'}{g\'}$', 'That is a common mistake, not the rule.'],
      ['There is no error', 'The sign is wrong.'],
    ], 'Order and sign matter in the quotient rule.', 'Quotient rule'),
  ],
  'calc-u2-2-10': [
    num(r`Find the derivative of $\tan x$ at $x=\frac{\pi}{4}$.`, 1 / cos(PI / 4) ** 2, r`$\sec^2\frac\pi4=2$.`, 'Derivative of tan x'),
    num(r`Find the derivative of $\sec x$ at $x=\frac{\pi}{3}$.`, tan(PI / 3) / cos(PI / 3), r`$\sec x\tan x=2\sqrt3$.`, 'Derivative of sec x'),
    mcq('interpretation', r`Why is $\frac{d}{dx}\tan x=\sec^2 x$ always positive where defined?`, [
      ['$\\tan x$ increases on every interval of its domain', 'Correct: each branch of tan rises from −∞ to ∞.'],
      ['$\\tan x$ is always positive', 'tan is negative in quadrants II and IV.'],
      ['Because $\\sec x$ is always positive', '$\\sec x$ can be negative; its square cannot.'],
      ['It is not always positive', 'A square is never negative.'],
    ], 'The derivative sign shows where a function increases.', 'Trig derivatives and graphs'),
  ],
  'calc-u3-3-1': [
    num(r`Find $\frac{d}{dx}(3x+1)^4$ at $x=0$.`, 4 * 3, r`$4(3x+1)^3\cdot3=12$ at $x=0$.`, 'Chain rule'),
    mcq('transfer', r`A car's fuel use $F$ (litres) depends on distance $d$, and $d$ depends on time. $\frac{dF}{dd}=0.08$ L/km and $\frac{dd}{dt}=90$ km/h. What is $\frac{dF}{dt}$?`, [
      ['7.2 L/h', 'Correct: $0.08\\times90$.'],
      ['90.08 L/h', 'Rates in a chain multiply, not add.'],
      ['0.08 L/h', 'That ignores speed.'],
      ['1125 L/h', 'That divides instead of multiplying.'],
    ], 'Chain rule: rates along a chain multiply, and units cancel.', 'Chain rule in context'),
  ],
  'calc-u3-3-2': [
    num(r`On $x^2+y^2=25$, find $\frac{dy}{dx}$ at $(3,4)$.`, -3 / 4, r`$\frac{dy}{dx}=-\frac xy=-\frac34$.`, 'Implicit differentiation', 2),
    num(r`On $xy=6$, find $\frac{dy}{dx}$ at $(2,3)$.`, -3 / 2, r`$y+xy'=0\Rightarrow y'=-\frac yx=-\frac32$.`, 'Implicit differentiation with a product', 1),
    mcq('interpretation', r`Differentiating $x^2+y^2=25$ gives $2x+2y\,y'=0$. Why does $y$ get the factor $y'$?`, [
      ['$y$ is a function of $x$, so the chain rule applies', 'Correct.'],
      ['Because $y$ is a constant', 'Then its derivative would be 0.'],
      ['It is a convention with no reason', 'It comes from the chain rule.'],
      ['Because $25$ is constant', '25 differentiates to 0, but that is not the reason.'],
    ], 'Treat $y$ as $y(x)$.', 'Why implicit differentiation works'),
  ],
  'calc-u3-3-3': [
    num(r`$f(x)=x^3+x$ and $f(1)=2$. Find $(f^{-1})'(2)$.`, 1 / (3 + 1), r`$\frac{1}{f'(1)}=\frac14$.`, 'Derivative of an inverse function', 2),
    num(r`$f(x)=e^{2x}$. Find $(f^{-1})'(e^2)$.`, 1 / (2 * E ** 2), r`$f(1)=e^2$, $f'(1)=2e^2$, so $\frac{1}{2e^2}$.`, 'Derivative of an inverse function', 4),
    mcq('interpretation', r`The tangent to $f$ at $(1,2)$ has slope 4. What is the slope of the tangent to $f^{-1}$ at $(2,1)$?`, [
      ['1/4', 'Correct: reflecting over $y=x$ swaps rise and run.'],
      ['4', 'Slopes are reciprocals, not equal.'],
      ['−4', 'Reflection over $y=x$ does not change sign.'],
      ['−1/4', 'That would be a perpendicular slope.'],
    ], 'Inverse graphs are reflections in $y=x$.', 'Slopes of inverse functions'),
  ],
  'calc-u3-3-4': [
    num(r`Find $\frac{d}{dx}\arcsin x$ at $x=0.5$.`, 1 / sqrt(1 - 0.25), r`$\frac{1}{\sqrt{1-x^2}}=\frac{1}{\sqrt{0.75}}$.`, 'Derivative of arcsin', 4),
    num(r`Find $\frac{d}{dx}\arctan x$ at $x=1$.`, 1 / 2, r`$\frac{1}{1+x^2}=\frac12$.`, 'Derivative of arctan', 2),
    mcq('transfer', r`A camera 100 m from a launch pad tracks a rocket at height $h$. The angle is $\theta=\arctan\frac{h}{100}$. As $h$ becomes very large, what happens to $\frac{d\theta}{dh}$?`, [
      ['It approaches 0: the angle barely changes once the rocket is high', 'Correct: $\\frac{1/100}{1+(h/100)^2}\\to0$.'],
      ['It grows without bound', 'The angle is capped at 90°.'],
      ['It stays at 1/100', 'That is only at $h=0$.'],
      ['It becomes negative', 'The angle keeps increasing.'],
    ], 'Use the arctan derivative and read its limit.', 'Inverse trig in context'),
  ],
  'calc-u3-3-5': [
    num(r`Find $\frac{d}{dx}\ln(x^2+1)$ at $x=1$.`, 2 / 2, r`$\frac{2x}{x^2+1}=1$.`, 'Chain rule with ln'),
    num(r`Find $\frac{d}{dx}e^{x^2}$ at $x=1$.`, 2 * E, r`$2xe^{x^2}=2e$.`, 'Chain rule with exponentials', 3),
    mcq('transfer', r`To differentiate $\sin^3(2x)$, which rule do you apply first (outermost)?`, [
      ['The power rule on $(\\,\\cdot\\,)^3$, then the chain rule inward', 'Correct: $3\\sin^2(2x)\\cos(2x)\\cdot2$.'],
      ['The product rule', 'There is no product of two different functions.'],
      ['The quotient rule', 'There is no quotient.'],
      ['Differentiate $2x$ first and stop', 'Every layer contributes a factor.'],
    ], 'Peel layers from outside in.', 'Selecting procedures'),
  ],
  'calc-u3-3-6': [
    num(r`Find $f''(1)$ for $f(x)=x^4$.`, 12, r`$f''=12x^2$.`, 'Second derivatives'),
    num(r`Find $f'''(0)$ for $f(x)=\sin x$.`, -cos(0), r`$\sin\to\cos\to-\sin\to-\cos$; $-\cos0=-1$.`, 'Higher-order trig derivatives'),
    mcq('interpretation', r`$s(t)$ is position. What does $s''(t)$ represent, and what are its units if $s$ is in metres and $t$ in seconds?`, [
      ['Acceleration, m/s²', 'Correct.'],
      ['Velocity, m/s', 'That is $s\'$.'],
      ['Distance, m', 'That is $s$ itself (sort of).'],
      ['Jerk, m/s³', 'That is $s\'\'\'$.'],
    ], 'Each derivative divides the units by the input units.', 'Meaning of higher derivatives', 1),
  ],
  'calc-u4-4-1': [
    num(r`A balloon's volume is $V(t)=4t^2$ litres after $t$ seconds. Find $V'(3)$.`, 24, r`$8t=24$ L/s.`, 'Rates in context'),
    num(r`Cost $C(x)=0.01x^2+5x$ dollars for $x$ items. Find the marginal cost $C'(100)$.`, 0.02 * 100 + 5, r`$0.02x+5=7$ dollars per item.`, 'Marginal cost'),
    mcq('interpretation', r`$P(t)$ is a town's population, $t$ in years. $P'(5)=-200$. What does this mean?`, [
      ['In year 5 the population is falling at about 200 people per year', 'Correct.'],
      ['The population is 200 lower than at the start', 'That is a total change.'],
      ['In year 5, 200 people live in the town', 'That would be $P(5)$.'],
      ['The population will hit zero in 200 years', 'Not implied.'],
    ], 'Read sign, size and units.', 'Interpreting the derivative'),
  ],
  'calc-u4-4-2': [
    num(r`A particle has position $s(t)=t^3-6t^2+9t$. Find its acceleration at $t=3$.`, 6 * 3 - 12, r`$a=6t-12=6$.`, 'Acceleration from position'),
    num(r`For the same particle, find its velocity at $t=4$.`, 3 * 16 - 12 * 4 + 9, r`$v=3t^2-12t+9=9$.`, 'Velocity from position'),
    mcq('interpretation', r`At some time a particle has $v=-3$ and $a=-2$. Is it speeding up or slowing down?`, [
      ['Speeding up, because velocity and acceleration have the same sign', 'Correct.'],
      ['Slowing down, because acceleration is negative', 'Negative acceleration speeds up a particle moving in the negative direction.'],
      ['Neither; it is at rest', 'Its velocity is not 0.'],
      ['Cannot be determined', 'The signs determine it.'],
    ], 'Speed increases when $v$ and $a$ agree in sign.', 'Speeding up vs slowing down'),
  ],
  'calc-u4-4-3': [
    num(r`$P(t)=1000e^{0.03t}$ bacteria. Find $P'(0)$.`, 30, r`$30e^{0.03t}=30$ per unit time.`, 'Exponential rates'),
    num(r`Coffee cools as $T(t)=70+30e^{-0.1t}$ °C. Find $T'(0)$.`, -3, r`$-3e^{-0.1t}=-3$ °C/min.`, 'Rates in applied contexts'),
    mcq('interpretation', r`Water depth $D(t)$ in a reservoir (metres, $t$ in days) has $D'(10)=0.4$. Which is the correct interpretation?`, [
      ['On day 10 the depth is rising at about 0.4 m per day', 'Correct.'],
      ['The depth is 0.4 m on day 10', 'That would be $D(10)$.'],
      ['The depth rose 0.4 m over 10 days', 'That is an average, not a rate at day 10.'],
      ['The reservoir is 40% full', 'No percentage is involved.'],
    ], 'Units of $D\'$: metres per day.', 'Derivative units'),
  ],
  'calc-u4-4-4': [
    num(r`A circle's radius grows at 2 cm/s. How fast is its area growing when $r=5$ cm (cm²/s)?`, 2 * PI * 5 * 2, r`$\frac{dA}{dt}=2\pi r\frac{dr}{dt}=20\pi$.`, 'Related rates', 2),
    num(r`A square's side grows at 0.5 m/s. How fast is its area growing when the side is 3 m?`, 2 * 3 * 0.5, r`$\frac{dA}{dt}=2s\frac{ds}{dt}=3$ m²/s.`, 'Related rates'),
    mcq('concept', 'In a related-rates problem, why do you differentiate before substituting the instant\'s values?', [
      ['Substituting first turns changing quantities into constants, whose derivatives are 0', 'Correct.'],
      ['It makes the numbers smaller', 'The issue is correctness, not size.'],
      ['Order does not matter', 'Substituting first loses the rates.'],
      ['Because the chain rule only works on numbers', 'It works on functions.'],
    ], 'Relate the quantities, differentiate with respect to time, then substitute.', 'Related-rates procedure', 1),
  ],
  'calc-u4-4-5': [
    num(r`A 10 m ladder slides; its foot moves away from the wall at 1 m/s. How fast is the top moving (m/s) when the foot is 6 m from the wall? (Negative means down.)`, -6 / 8, r`$x\dot x+y\dot y=0$ with $y=8$: $\dot y=-\frac68$.`, 'Related rates: ladder', 2),
    num(r`Water pours at 2 m³/min into a cone (vertex down) whose radius is half its height. How fast is the depth rising when it is 4 m deep (m/min)?`, 2 / ((PI * 16) / 4), r`$V=\frac{\pi h^3}{12}$, $\dot V=\frac{\pi h^2}{4}\dot h$, so $\dot h=\frac{2}{4\pi}$.`, 'Related rates: cone', 3),
    mcq('interpretation', 'In the ladder problem the top falls faster and faster as the foot keeps moving at constant speed. Why?', [
      ['$\\dot y=-\\frac{x}{y}\\dot x$, and $x/y$ grows as the top nears the ground', 'Correct.'],
      ['Gravity accelerates the top', 'The model is purely geometric.'],
      ['The ladder gets shorter', 'Its length is fixed.'],
      ['It does not; the top moves at 1 m/s', 'The rates are not equal.'],
    ], 'The relationship, not just the given rate, sets the answer.', 'Interpreting related rates'),
  ],
  'calc-u4-4-6': [
    num(r`Use the tangent line to $\sqrt x$ at $x=4$ to estimate $\sqrt{4.1}$.`, 2 + 0.1 / 4, r`$L(x)=2+\frac14(x-4)$.`, 'Linearisation', 3),
    num(r`Use the tangent line to $\ln x$ at $x=1$ to estimate $\ln 1.1$.`, 0.1, r`$L(x)=x-1$.`, 'Linearisation', 2),
    mcq('interpretation', r`Is the tangent-line estimate of $\sqrt{4.1}$ too big or too small, and why?`, [
      ['Too big, because $\\sqrt x$ is concave down so the tangent lies above the curve', 'Correct.'],
      ['Too small, because $\\sqrt x$ is increasing', 'Increasing does not decide this; concavity does.'],
      ['Exact', 'The curve bends away from the line.'],
      ['Too small, because $\\sqrt x$ is concave down', 'Concave down means the tangent is above.'],
    ], 'Concavity tells you the side of the error.', 'Over- and underestimates'),
  ],
  'calc-u4-4-7': [
    num(r`Find $\displaystyle\lim_{x\to0}\frac{e^x-1}{x}$.`, 1, r`L'Hôpital: $\frac{e^x}{1}\to1$.`, "L'Hôpital's rule"),
    num(r`Find $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$.`, 0.5, r`Twice: $\frac{\sin x}{2x}\to\frac{\cos x}{2}\to\frac12$.`, "Repeated L'Hôpital", 2),
    mcq('transfer', r`A student applies L'Hôpital to $\displaystyle\lim_{x\to1}\frac{x^2+1}{x+1}$ and gets $\frac{2x}{1}\to2$. What is wrong?`, [
      ['The limit is not indeterminate; substitution gives 1 directly', 'Correct: L\'Hôpital needs 0/0 or ∞/∞.'],
      ['They should use the quotient rule', 'L\'Hôpital differentiates top and bottom separately, but here it does not apply.'],
      ['The answer 2 is correct', 'The true limit is 1.'],
      ['They should differentiate twice', 'The rule does not apply at all.'],
    ], 'Check the form before using the rule.', "Conditions for L'Hôpital's rule"),
  ],
};


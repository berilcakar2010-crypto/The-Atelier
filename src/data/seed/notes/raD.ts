import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Real Analysis Units 4–5: differentiation and the Riemann integral. */
export const raD: NoteSpec[] = [
  {
    id: 'ra-u4-4-1',
    title: 'The Derivative as a Limit',
    core: r`$f$ is **differentiable at $c$** if the limit of difference quotients
$$f'(c)=\lim_{h\to0}\frac{f(c+h)-f(c)}h$$
exists. Differentiability at $c$ implies continuity at $c$, because $f(c+h)-f(c)=h\cdot\frac{f(c+h)-f(c)}h\to0\cdot f'(c)=0$. The converse fails: $|x|$ is continuous at $0$, but its right difference quotients are $1$ and its left ones are $-1$.

**Rules from the definition.** Linearity, the product rule $(fg)'=f'g+fg'$, the quotient rule and the chain rule $(g\circ f)'(c)=g'(f(c))f'(c)$ are all proved from the limit, the last with some care where $f(c+h)=f(c)$.

**Examples that test the definition:**
- $x^2\sin(1/x)$ with value $0$ at $0$ has $f'(0)=\lim h\sin(1/h)=0$, but $f'(x)=2x\sin(1/x)-\cos(1/x)$ has no limit at $0$, so a derivative need not be continuous;
- $x|x|$ is differentiable everywhere with derivative $2|x|$, which is not differentiable at $0$;
- the Weierstrass function is continuous everywhere and differentiable nowhere.

The **symmetric quotient** $\frac{f(c+h)-f(c-h)}{2h}$ approximates $f'(c)$ with error of order $h^2$ rather than $h$.`,
    terms: [
      ['Difference quotient', r`$\frac{f(c+h)-f(c)}h$, the slope of a secant.`],
      ['Differentiable', 'The difference quotients have a limit.'],
      ['One-sided derivative', 'The limit as h → 0 from one side only.'],
      ['Continuously differentiable (C¹)', 'The derivative exists and is continuous.'],
    ],
    math: [
      [r`f'(c)=\lim_{h\to0}\frac{f(c+h)-f(c)}h`, 'Definition of the derivative.'],
      [r`(g\circ f)'(c)=g'(f(c))\,f'(c)`, 'The chain rule.'],
    ],
    example: {
      title: 'The derivative of x² from the definition',
      q: r`Compute $f'(3)$ for $f(x)=x^2$ from the definition.`,
      a: r`$\frac{(3+h)^2-9}h=6+h\to6$. For $h=0.1$ the quotient is $6.1$.`,
    },
    pitfall: [r`“A continuous function is differentiable except at finitely many points.”`, r`The Weierstrass function is continuous everywhere and differentiable nowhere.`],
    extension: ['Speedometers', 'A speedometer cannot measure an instantaneous rate directly; it averages over a short interval, a difference quotient with small h. The derivative is the idealised limit of that reading.'],
    checks: [
      { p: r`For $f(x)=x^2$, what is the difference quotient at $c=3$ with $h=0.1$?`, hint: r`$6+h$.`, num: 6.1, tol: 0.001, why: r`$(9.61-9)/0.1=6.1$.` },
      { p: r`For $f(x)=x^2\sin(1/x)$, $f(0)=0$, what is $f'(0)$?`, hint: r`$|h\sin(1/h)|\le|h|$.`, num: 0, tol: 0, why: 'Squeeze the difference quotient between ±|h|.' },
    ],
    qs: [
      nq('application', r`What is the right-hand derivative of $|x|$ at $0$?`, 1, 0, r`$|h|/h=1$ for $h>0$.`, 'One-sided derivatives'),
      nq('application', r`What is the derivative of $x^3$ at $x=2$?`, 12, 0, r`$3x^2=12$.`, 'Power rule'),
      nq('application', r`What is the symmetric quotient $\frac{f(2.1)-f(1.9)}{0.2}$ for $f(x)=x^3$?`, 12.01, 0.001, r`$(9.261-6.859)/0.2=12.01$; the error $h^2=0.01$.`, 'Symmetric quotient'),
      mc('concept', 'Which implication is true for a real function at a point?', [
        ['Differentiable implies continuous', 'Correct.'],
        ['Continuous implies differentiable', '|x| at 0 is a counterexample.'],
        ['Differentiable implies the derivative is continuous', 'x² sin(1/x) is a counterexample.'],
        ['Bounded implies continuous', 'A step function is bounded.'],
      ], 'Differentiability is stronger than continuity.', 'Differentiability and continuity'),
      mc('transfer', 'A sensor reports position every 0.1 s. Which estimate of velocity at time t is most accurate for a smooth motion?', [
        ['(x(t+0.1) − x(t−0.1)) / 0.2, the symmetric quotient', 'Correct: its error is of order h².'],
        ['(x(t+0.1) − x(t)) / 0.1', 'Error of order h.'],
        ['x(t) / t', 'That is an average from time 0.'],
        ['x(t+0.1) − x(t)', 'Not divided by time.'],
      ], 'Central differences cancel the first error term.', 'Numerical derivatives'),
      mc('interpretation', r`The left difference quotients of $f$ at $0$ tend to $-1$ and the right ones to $1$. What follows?`, [
        [r`$f$ is not differentiable at $0$, though it may be continuous there`, 'Correct: this is the |x| pattern.'],
        [r`$f'(0)=0$`, 'The quotients do not average.'],
        [r`$f$ is discontinuous at $0$`, 'Not necessarily.'],
        [r`$f'(0)=1$`, 'Both sides must agree.'],
      ], 'One-sided derivatives must agree.', 'One-sided derivatives'),
    ],
  },
  {
    id: 'ra-u4-4-2',
    title: 'The Mean Value Theorem',
    core: r`**Rolle’s theorem.** If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$ and $f(a)=f(b)$, then $f'(c)=0$ for some $c\in(a,b)$. Proof: by the extreme value theorem $f$ has a maximum and a minimum; if both are at the endpoints $f$ is constant, otherwise an interior extremum has $f'(c)=0$.

**Mean value theorem.** If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then
$$f(b)-f(a)=f'(c)(b-a)\quad\text{for some }c\in(a,b).$$
Apply Rolle to $f$ minus its secant line.

**Consequences:**
- $f'=0$ on an interval implies $f$ is constant;
- $f'\ge0$ implies $f$ is increasing;
- $|f'|\le M$ implies $|f(x)-f(y)|\le M|x-y|$, so $|\sin x-\sin y|\le|x-y|$;
- **Darboux’s theorem**: a derivative has the intermediate value property even when it is not continuous.

The **Cauchy mean value theorem**, $(f(b)-f(a))g'(c)=(g(b)-g(a))f'(c)$, leads to L’Hôpital’s rule.`,
    terms: [
      ['Rolle’s theorem', 'Equal endpoint values force a horizontal tangent.'],
      ['Mean value theorem', 'Some tangent is parallel to the secant.'],
      ['Lipschitz bound', r`$|f(x)-f(y)|\le M|x-y|$ when $|f'|\le M$.`],
      ['Darboux property', 'Derivatives take every value between two of their values.'],
    ],
    math: [
      [r`\frac{f(b)-f(a)}{b-a}=f'(c),\ c\in(a,b)`, 'The mean value theorem.'],
      [r`|f'|\le M\ \Rightarrow\ |f(x)-f(y)|\le M|x-y|`, 'Derivative bound gives a Lipschitz bound.'],
    ],
    example: {
      title: 'Finding c',
      q: r`Find the $c$ of the mean value theorem for $f(x)=x^3$ on $[0,3]$.`,
      a: r`The secant slope is $27/3=9$. Solving $3c^2=9$ gives $c=\sqrt3\approx1.732$, which lies in $(0,3)$.`,
    },
    pitfall: [r`“The MVT applies to $|x|$ on $[-1,1]$.”`, r`$|x|$ is not differentiable at $0$. The secant slope is $0$, but $f'$ is never $0$.`],
    extension: ['Average speed cameras', 'Some roads time cars between two cameras. If the average speed exceeds the limit, the mean value theorem says the car was going at that average speed at some instant between them.'],
    checks: [
      { p: r`For $f(x)=x^2$ on $[1,3]$, which $c$ satisfies the mean value theorem?`, hint: r`Secant slope $4$; $f'(c)=2c$.`, num: 2, tol: 0, why: r`$2c=4$.` },
      { p: r`For $f(x)=x^3$ on $[0,3]$, which $c$ satisfies the mean value theorem? (three decimals)`, hint: r`$3c^2=9$.`, num: 1.732, tol: 0.001, why: r`$c=\sqrt3$.` },
    ],
    qs: [
      nq('application', r`Rolle’s theorem for $\sin x$ on $[0,\pi]$ gives which $c$? (three decimals)`, 1.571, 0.001, r`$\cos c=0$ at $c=\pi/2$.`, 'Rolle’s theorem'),
      nq('application', r`What upper bound does the MVT give for $|\sin1.1-\sin1|$?`, 0.1, 0, r`$|\cos|\le1$ and $|1.1-1|=0.1$.`, 'Lipschitz bound'),
      nq('application', 'Two speed cameras 20 km apart time a car at 10 minutes. What speed, in km/h, must the car have had at some instant?', 120, 0, r`Average speed $20/(1/6)=120$ km/h; the MVT gives an instant at that speed.`, 'Mean value theorem'),
      mc('concept', 'Which hypotheses does the mean value theorem need on [a, b]?', [
        ['Continuity on [a, b] and differentiability on (a, b)', 'Correct.'],
        ['Differentiability on [a, b] only at the endpoints', 'The interior matters.'],
        ['f(a) = f(b)', 'That is Rolle’s extra hypothesis.'],
        ['A continuous derivative', 'Not needed.'],
      ], 'Continuous on the closed interval, differentiable inside.', 'Hypotheses of the MVT'),
      mc('transfer', 'An engineer knows a sensor’s output changes at most 2 units per degree. The temperature changes by 0.3 degrees. What can be said?', [
        ['The output changes by at most 0.6 units', 'Correct: |f′| ≤ 2 gives a Lipschitz bound.'],
        ['The output changes by exactly 0.6 units', 'Only a bound.'],
        ['Nothing can be said', 'The MVT gives the bound.'],
        ['The output changes by at least 0.6 units', 'Wrong direction.'],
      ], 'A derivative bound limits change.', 'Lipschitz bound'),
      mc('interpretation', r`A function satisfies $f'(x)=0$ for all $x$ in $(0,1)\cup(2,3)$. What follows?`, [
        ['f is constant on each interval, possibly with different constants', 'Correct: the MVT works on intervals only.'],
        ['f is constant on the whole domain', 'The domain is not an interval.'],
        ['f is zero', 'Constants need not be zero.'],
        ['f is linear', 'Slope 0 means constant on each piece.'],
      ], 'Zero derivative gives constancy on intervals.', 'Consequences of the MVT'),
    ],
  },
  {
    id: 'ra-u4-4-3',
    title: 'Taylor’s Theorem',
    core: r`If $f$ has $n+1$ derivatives on an interval containing $x_0$ and $x$, the **Taylor polynomial**
$$P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$$
matches $f$ and its first $n$ derivatives at $x_0$, and the error has the **Lagrange form**
$$f(x)-P_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$$
for some $c$ between $x_0$ and $x$. The proof applies Rolle’s theorem repeatedly; for $n=0$ it is the mean value theorem.

Examples at $x_0=0$:
- $e^x\approx1+x+\frac{x^2}2$, and at $x=0.5$ this gives $1.625$ against $e^{0.5}\approx1.6487$;
- $\sin x\approx x-\frac{x^3}6$, error at most $\frac{|x|^5}{120}$;
- $\cos x\approx1-\frac{x^2}2$, error at most $\frac{x^4}{24}$.

**Second derivative test.** If $f'(c)=0$ and $f''(c)>0$, then $f$ has a strict local minimum at $c$, because $f(x)-f(c)\approx\frac{f''(c)}2(x-c)^2$.

A smooth function need not equal its Taylor series: $e^{-1/x^2}$ (with $0$ at $0$) has every derivative zero at $0$.`,
    terms: [
      ['Taylor polynomial', 'The polynomial matching f and its first n derivatives at x₀.'],
      ['Lagrange remainder', r`$\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$.`],
      ['Maclaurin polynomial', 'A Taylor polynomial at x₀ = 0.'],
      ['Analytic function', 'A function equal to its Taylor series near each point.'],
    ],
    math: [
      [r`P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k`, 'The Taylor polynomial.'],
      [r`|f(x)-P_n(x)|\le\frac{M}{(n+1)!}|x-x_0|^{n+1}`, r`Error bound when $|f^{(n+1)}|\le M$.`],
    ],
    example: {
      title: 'Approximating √e',
      q: r`Use $P_2$ for $e^x$ at $0$ to approximate $e^{0.5}$ and bound the error.`,
      a: r`$P_2(0.5)=1+0.5+0.125=1.625$. The error is $\frac{e^c}{6}(0.5)^3\le\frac{e^{0.5}}{48}<0.035$; the true error is $0.0237$.`,
    },
    pitfall: [r`“A function with all derivatives equals its Taylor series.”`, r`$e^{-1/x^2}$ is smooth with Taylor series $0$, but it is not the zero function.`],
    extension: ['Calculators', 'Calculators reduce sin x to a small argument and then evaluate a polynomial chosen from Taylor-type approximations; the remainder bound tells the designer how many terms guarantee the displayed digits.'],
    checks: [
      { p: r`What is $P_2(0.5)$ for $e^x$ at $0$?`, hint: r`$1+x+x^2/2$.`, num: 1.625, tol: 0, why: r`$1+0.5+0.125$.` },
      { p: r`What is the actual error $e^{0.5}-P_2(0.5)$? (four decimals)`, hint: r`$e^{0.5}\approx1.64872$.`, num: 0.0237, tol: 0.0001, why: r`$1.64872-1.625=0.02372$.` },
    ],
    qs: [
      nq('application', r`What is the third derivative of $x^3$?`, 6, 0, r`$3\cdot2\cdot1$.`, 'Derivatives'),
      nq('application', r`Approximate $\sin0.1$ by $x-\frac{x^3}6$. (four decimals)`, 0.0998, 0.0001, r`$0.1-0.000167=0.099833$.`, 'Taylor polynomials'),
      nq('application', r`What error bound does Lagrange give for $\cos1\approx1-\frac12$? (four decimals)`, 0.0417, 0.0001, r`$\frac{1^4}{4!}=\frac1{24}$ (using $P_3=P_2$ and $|\cos|\le1$).`, 'Lagrange remainder'),
      mc('concept', 'What does the Lagrange form of the remainder state?', [
        ['The error equals the next term with the derivative evaluated at some unknown point c', 'Correct.'],
        ['The error is always zero for smooth functions', 'False.'],
        ['The error is the next term evaluated at x₀', 'At an unknown c.'],
        ['The error grows with n', 'Often it shrinks.'],
      ], 'Next term, derivative at some c.', 'Lagrange remainder'),
      mc('transfer', 'A pendulum’s restoring force is proportional to sin θ. Engineers replace sin θ by θ for small swings. What justifies it?', [
        ['Taylor: sin θ = θ − θ³/6 + …, so for small θ the error is tiny', 'Correct.'],
        ['sin θ = θ for all θ', 'Only approximately, and only for small θ.'],
        ['The mean value theorem says sin is linear', 'No.'],
        ['Rounding', 'The Taylor estimate is the justification.'],
      ], 'Small-angle approximation from Taylor.', 'Linearisation'),
      mc('interpretation', r`For a function, $f'(2)=0$ and $f''(2)=-3$. What does Taylor’s theorem show?`, [
        ['f has a strict local maximum at 2', 'Correct: f(x) − f(2) ≈ −1.5(x − 2)².'],
        ['f has a local minimum at 2', 'The sign is negative.'],
        ['Nothing', 'The second derivative test applies.'],
        ['f is decreasing at 2', 'Its derivative there is 0.'],
      ], 'Second derivative test.', 'Second derivative test'),
    ],
  },
  {
    id: 'ra-u5-5-1',
    title: 'Partitions and Darboux Sums',
    core: r`Let $f$ be bounded on $[a,b]$. A **partition** $P$ is $a=x_0<x_1<\dots<x_n=b$. On each piece let $m_i=\inf f$ and $M_i=\sup f$. The **lower** and **upper Darboux sums** are
$$L(P,f)=\sum m_i\Delta x_i,\qquad U(P,f)=\sum M_i\Delta x_i.$$
Refining a partition raises $L$ and lowers $U$, and every lower sum is at most every upper sum. The **lower integral** is $\sup_P L$, the **upper integral** $\inf_P U$; $f$ is **Riemann integrable** when they agree, and the common value is $\int_a^bf$.

Examples with $n$ equal pieces on $[0,1]$:
- $f(x)=x$: $U=\frac{n+1}{2n}$, $L=\frac{n-1}{2n}$, $U-L=\frac1n$; both tend to $\frac12$;
- $f(x)=x^2$: for $n=4$, $L=\frac{14}{64}$ and $U=\frac{30}{64}$, around the true value $\frac13$;
- for increasing $f$, $U-L=(f(b)-f(a))\frac{b-a}n$, since the sums telescope.

The Dirichlet function has $L=0$ and $U=1$ for every partition, so it is not Riemann integrable.`,
    terms: [
      ['Partition', 'A finite list of points from a to b.'],
      ['Darboux sums', 'Sums using the infimum (lower) or supremum (upper) on each piece.'],
      ['Refinement', 'A partition containing all the points of another.'],
      ['Riemann integrable', 'Lower and upper integrals agree.'],
    ],
    math: [
      [r`L(P,f)\le\int_a^bf\le U(P,f)`, 'The integral is trapped between Darboux sums.'],
      [r`U-L=\frac{(f(b)-f(a))(b-a)}n`, 'Monotone f, n equal pieces.'],
    ],
    example: {
      title: 'Sums for x',
      q: r`Compute $U$ and $L$ for $f(x)=x$ on $[0,1]$ with 4 equal pieces.`,
      a: r`$U=\frac14(\frac14+\frac24+\frac34+1)=\frac{10}{16}=0.625$ and $L=\frac{6}{16}=0.375$.`,
    },
    pitfall: [r`“Any bounded function is integrable.”`, r`The Dirichlet function is bounded but has $L=0$, $U=1$.`],
    extension: ['Error bars on areas', 'When surveyors estimate an irregular area from a grid, counting cells fully inside gives a lower sum and cells touching the region give an upper sum; their gap bounds the error.'],
    checks: [
      { p: r`What is $U$ for $f(x)=x$ on $[0,1]$ with 4 equal pieces?`, hint: r`Right endpoints.`, num: 0.625, tol: 0, why: r`$10/16$.` },
      { p: r`What is $L$ in the same case?`, hint: 'Left endpoints.', num: 0.375, tol: 0, why: r`$6/16$.` },
    ],
    qs: [
      nq('application', r`For $f(x)=x$ on $[0,1]$ with 10 equal pieces, what is $U-L$?`, 0.1, 0, r`$1/n$.`, 'Darboux sums'),
      nq('application', r`What is $U$ for $f(x)=x^2$ on $[0,1]$ with 4 equal pieces? (three decimals)`, 0.469, 0.001, r`$\frac{1+4+9+16}{64}=\frac{30}{64}$.`, 'Darboux sums'),
      nq('application', r`For $f(x)=x$ on $[0,1]$, what is the smallest number of equal pieces making $U-L<0.01$?`, 101, 0, r`$1/n<0.01$ needs $n>100$.`, 'Riemann criterion'),
      mc('concept', 'What happens to the sums when a partition is refined?', [
        ['The lower sum can only rise and the upper sum can only fall', 'Correct.'],
        ['Both rise', 'The upper sum falls.'],
        ['Both fall', 'The lower sum rises.'],
        ['Nothing', 'They move towards each other.'],
      ], 'Refinement squeezes the sums.', 'Refinement'),
      mc('transfer', 'A satellite image shows a lake on a 1 km grid. 40 cells lie fully inside the lake and 55 cells touch it. What does this give?', [
        ['The area is between 40 and 55 km²', 'Correct: lower and upper sums.'],
        ['The area is 47.5 km² exactly', 'Only an estimate.'],
        ['The area is 55 km²', 'That is an upper bound.'],
        ['Nothing', 'The sums bound the area.'],
      ], 'Inner and outer counts are Darboux sums.', 'Darboux sums'),
      mc('interpretation', 'For some bounded function, every partition has L = 0 and U = 1. What follows?', [
        ['The function is not Riemann integrable', 'Correct: lower and upper integrals differ.'],
        ['The integral is 1/2', 'No averaging.'],
        ['The integral is 0', 'The upper integral is 1.'],
        ['The function is continuous', 'Continuous functions are integrable.'],
      ], 'Lower and upper integrals must agree.', 'Riemann integrability'),
    ],
  },
  {
    id: 'ra-u5-5-2',
    title: 'Integrability Criteria',
    core: r`**Riemann’s criterion.** A bounded $f$ is integrable on $[a,b]$ if and only if for every $\varepsilon>0$ there is a partition with $U(P,f)-L(P,f)<\varepsilon$.

**Classes of integrable functions:**
- **continuous** functions: uniform continuity on $[a,b]$ makes the oscillation on every small piece less than $\varepsilon/(b-a)$;
- **monotone** functions: $U-L=(f(b)-f(a))(b-a)/n$;
- bounded functions with **finitely many discontinuities**, and changing a function at finitely many points does not change the integral;
- Thomae’s function, discontinuous at every rational, is integrable with integral $0$.

**Lebesgue’s criterion** (stated, proved in measure theory): a bounded function is Riemann integrable if and only if its set of discontinuities has measure zero.

**Properties:** linearity; monotonicity ($f\le g$ gives $\int f\le\int g$); additivity over intervals; $|\int f|\le\int|f|$; and the **mean value theorem for integrals**: for continuous $f$, $\int_a^bf=f(c)(b-a)$ for some $c$. Odd functions integrate to $0$ over $[-a,a]$.`,
    terms: [
      ['Riemann criterion', 'Integrable if and only if U − L can be made arbitrarily small.'],
      ['Oscillation', 'sup f − inf f on a set.'],
      ['Measure zero', 'Coverable by intervals of arbitrarily small total length.'],
      ['Average value', r`$\frac1{b-a}\int_a^bf$.`],
    ],
    math: [
      [r`\forall\varepsilon\ \exists P:\ U(P,f)-L(P,f)<\varepsilon`, 'Riemann’s criterion.'],
      [r`\Big|\int_a^bf\Big|\le\int_a^b|f|`, 'Triangle inequality for integrals.'],
    ],
    example: {
      title: 'A single changed point',
      q: r`$f=1$ on $[0,1]$ except $f(\frac12)=5$. Is it integrable, and what is the integral?`,
      a: r`Put $\frac12$ in a piece of width $\delta$; it adds at most $4\delta$ to $U-L$. So $f$ is integrable with integral $1$.`,
    },
    pitfall: [r`“A function with infinitely many discontinuities cannot be integrable.”`, r`Thomae’s function has countably many and is integrable; what matters is measure zero.`],
    extension: ['Signal processing', 'Digital signals are piecewise constant, jumping at sample times. Riemann integrability of step functions is what makes their energy and averages well defined.'],
    checks: [
      { p: r`$f=1$ on $[0,1]$ except at three points, where it equals 7. What is $\int_0^1f$?`, hint: 'Finitely many points do not matter.', num: 1, tol: 0, why: 'Changing finitely many values leaves the integral unchanged.' },
      { p: r`What is $\int_{-1}^1x^3\,dx$?`, hint: 'Odd function.', num: 0, tol: 0, why: 'Odd integrand on a symmetric interval.' },
    ],
    qs: [
      nq('application', r`What is $\int_{-\pi}^{\pi}\sin x\,dx$?`, 0, 0, 'Odd integrand.', 'Symmetry'),
      nq('application', r`What is $\int_0^{\pi}\sin x\,dx$?`, 2, 0, r`$[-\cos x]_0^\pi=2$.`, 'Computing integrals'),
      nq('application', r`What is the average value of $e^x$ on $[0,1]$? (three decimals)`, 1.718, 0.001, r`$\int_0^1e^x=e-1\approx1.718$, divided by length 1.`, 'Mean value for integrals'),
      mc('concept', 'Which functions on [a, b] are always Riemann integrable?', [
        ['Continuous functions and monotone functions', 'Correct.'],
        ['All bounded functions', 'Dirichlet’s function is not.'],
        ['Only polynomials', 'Many more.'],
        ['Only differentiable functions', 'Continuity suffices.'],
      ], 'Continuous and monotone functions are integrable.', 'Classes of integrable functions'),
      mc('transfer', 'A thermostat switches heating on and off a few times an hour, so power is a step function. Can total energy be computed as an integral?', [
        ['Yes: a bounded function with finitely many jumps is Riemann integrable', 'Correct.'],
        ['No: the function is discontinuous', 'Finitely many discontinuities are allowed.'],
        ['Only if the switching is periodic', 'Not needed.'],
        ['Only with Lebesgue integration', 'Riemann suffices.'],
      ], 'Step functions are integrable.', 'Finitely many discontinuities'),
      mc('interpretation', 'A bounded function is discontinuous exactly at the rationals in [0, 1]. What does Lebesgue’s criterion say?', [
        ['It is Riemann integrable, since the rationals have measure zero', 'Correct.'],
        ['It is not integrable, since the set is dense', 'Density is not the issue.'],
        ['It is integrable only if continuous', 'No.'],
        ['Nothing', 'The criterion decides it.'],
      ], 'Measure zero discontinuity set.', 'Lebesgue’s criterion'),
    ],
  },
  {
    id: 'ra-u5-5-3',
    title: 'The Fundamental Theorem of Calculus',
    core: r`**First form.** If $f$ is integrable on $[a,b]$ and $F$ is continuous on $[a,b]$ with $F'=f$ on $(a,b)$, then
$$\int_a^bf=F(b)-F(a).$$
Proof: on any partition the MVT gives $F(x_i)-F(x_{i-1})=f(c_i)\Delta x_i$, which lies between $m_i\Delta x_i$ and $M_i\Delta x_i$; summing traps $F(b)-F(a)$ between every $L$ and every $U$.

**Second form.** If $f$ is integrable, then $G(x)=\int_a^xf$ is continuous (indeed Lipschitz), and if $f$ is continuous at $x$ then $G'(x)=f(x)$. With the chain rule,
$$\frac{d}{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x).$$

Consequences: integration by parts and substitution; the definition $\ln x=\int_1^x\frac{dt}t$, from which $\ln e=1$ and $\ln(xy)=\ln x+\ln y$ follow; and existence of antiderivatives for every continuous function, such as $\int_0^xe^{-t^2}dt$, which has no elementary formula.`,
    terms: [
      ['Antiderivative', r`$F$ with $F'=f$.`],
      ['Accumulation function', r`$G(x)=\int_a^xf$.`],
      ['FTC first form', 'Evaluate integrals with antiderivatives.'],
      ['FTC second form', 'Differentiating an integral returns the integrand.'],
    ],
    math: [
      [r`\int_a^bf=F(b)-F(a)`, 'First form.'],
      [r`\frac{d}{dx}\int_a^{g(x)}f=f(g(x))g'(x)`, 'Second form with the chain rule.'],
    ],
    example: {
      title: 'A variable upper limit',
      q: r`Differentiate $G(x)=\int_0^{x^2}\cos t\,dt$ at $x=1$.`,
      a: r`$G'(x)=\cos(x^2)\cdot2x$, so $G'(1)=2\cos1\approx1.081$.`,
    },
    pitfall: [r`“$\int_{-1}^1\frac{dx}{x^2}=[-\frac1x]_{-1}^1=-2$.”`, r`$\frac1{x^2}$ is unbounded on $[-1,1]$, so the theorem does not apply; the integral diverges.`],
    extension: ['Odometers', 'A car’s odometer accumulates the integral of speed; the FTC says the rate of change of the odometer reading is the speed on the speedometer.'],
    checks: [
      { p: r`What is $\int_0^2x^2\,dx$? (three decimals)`, hint: r`$x^3/3$.`, num: 2.667, tol: 0.001, why: r`$8/3$.` },
      { p: r`What is $\int_0^1\cos t\,dt$? (three decimals)`, hint: r`Antiderivative $\sin$.`, num: 0.841, tol: 0.001, why: r`$\sin1\approx0.8415$.` },
    ],
    qs: [
      nq('application', r`What is $G'(1)$ for $G(x)=\int_0^{x^2}\cos t\,dt$? (three decimals)`, 1.081, 0.001, r`$2\cos1\approx1.0806$.`, 'Second form'),
      nq('application', r`What is $\int_1^e\frac{dt}t$?`, 1, 0, r`$\ln e=1$.`, 'Logarithm'),
      nq('application', r`What is $\int_0^\pi\sin x\,dx$?`, 2, 0, r`$[-\cos x]_0^\pi$.`, 'First form'),
      mc('concept', r`What does the second form of the FTC say about $G(x)=\int_a^xf$?`, [
        ['Where f is continuous, G′ = f', 'Correct.'],
        ['G = f', 'G is an integral of f.'],
        ['G′ = f everywhere, even at jumps of f', 'Only where f is continuous.'],
        ['G is never differentiable', 'False.'],
      ], 'Differentiation undoes integration.', 'Second form'),
      mc('transfer', 'A water tank’s volume V(t) is recorded, and the inflow rate is r(t). How are they related?', [
        ['V(t) − V(0) = ∫₀ᵗ r, so V′ = r', 'Correct: the FTC.'],
        ['V = r', 'Volume and rate differ.'],
        ['V′ = V', 'No.'],
        ['r = ∫V', 'Reversed.'],
      ], 'Accumulation and rate.', 'Accumulation'),
      mc('interpretation', r`A student computes $\int_{-1}^1x^{-2}\,dx=-2$, a negative number for a positive integrand. What went wrong?`, [
        ['The integrand is unbounded on the interval, so the FTC does not apply', 'Correct.'],
        ['An arithmetic slip', 'The method itself is invalid.'],
        ['Nothing; the answer is right', 'A positive integrand cannot give a negative integral.'],
        ['The antiderivative is wrong', '−1/x is an antiderivative away from 0.'],
      ], 'Check hypotheses.', 'Hypotheses of the FTC'),
    ],
  },
];

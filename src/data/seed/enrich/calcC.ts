import type { Enrichment } from './kit';

const r = String.raw;

/** AP Calculus BC: Unit 6 (integration and accumulation) and Unit 7 (differential equations). */
export const calcEnrichC: Record<string, Enrichment> = {
  'calc-u6-6-1': {
    terms: [['Accumulation', 'The total change built up from a rate over time.'], ['Area under a rate graph', 'Rate × time; signed area gives net change.'], ['Net change', 'Final amount minus initial amount.']],
    ex: ['Water from a rate graph', r`Water flows into a tank at 4 L/min for 5 minutes, then at 2 L/min for 3 minutes. How much flows in?`, r`On a rate–time graph these are rectangles: $4\times5+2\times3=26$ L. The area under a rate curve is the amount accumulated.`],
    pf: ['Area below the axis on a velocity graph counts as extra distance forward.', 'Below the axis the velocity is negative, so the object moves backwards: that area is subtracted for displacement (and added for total distance).'],
    x: ['Units tell the story', r`The units of an area under a curve are (vertical units) × (horizontal units). Litres/min × min = litres; m/s × s = m; people/year × years = people. Checking units is a quick test that you are accumulating the right thing.`],
    steps: [
      [r`A car travels at 20 m/s for 10 s then 30 m/s for 5 s. Total distance?`, 'Add the rectangles.', 350, r`$200+150=350$ m.`],
      [r`$v(t)$ is $+3$ m/s on $[0,4]$ and $-2$ m/s on $[4,6]$. What is the displacement?`, 'Signed areas.', 8, r`$12-4=8$ m.`],
    ],
    qs: [
      { stem: r`A velocity graph is a triangle rising from 0 to 10 m/s over 4 s, then falling to 0 at 8 s. How far does the object travel?`, skill: 'application', num: 40, tol: 0, unit: 'm', sol: r`$\frac12\cdot8\cdot10=40$.`, concept: 'Area as accumulation' },
      { stem: r`$r(t)$ is the rate (people/hour) at which people enter a museum. What does the area under $r$ from 9 to 12 represent?`, skill: 'transfer', opts: [['The number of people who entered between 9:00 and 12:00', 'Correct.'], ['The number of people in the museum at noon', 'People also leave, and some were there before 9.'], ['The average entry rate', 'That is area ÷ 3.'], ['The rate at noon', 'That is $r(12)$.']], sol: 'Area under a rate = accumulated amount over that interval.', concept: 'Interpreting accumulation' },
    ],
  },
  'calc-u6-6-3': {
    terms: [['Sigma notation', r`$\sum_{i=1}^n a_i=a_1+a_2+\dots+a_n$.`], ['Riemann sum', r`$\sum f(x_i^*)\Delta x$, an approximation of area using rectangles.`], ['Definite integral', r`$\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^nf(x_i^*)\Delta x$.`]],
    ex: ['From a limit of sums to an integral', r`Write $\lim_{n\to\infty}\sum_{i=1}^n\left(1+\frac{2i}{n}\right)^2\frac2n$ as a definite integral.`, r`$\Delta x=\frac2n$ and $x_i=1+\frac{2i}{n}$ run from 1 to 3 (right endpoints). The function is $x^2$. So the limit is $\int_1^3x^2\,dx=\frac{26}{3}$.`],
    pf: [r`$dx$ in an integral is just decoration.`, r`$dx$ records the variable of integration and the width of the thin strips: $\int f(x)\,dx$ is the limit of $\sum f(x)\Delta x$. Its units multiply into the answer, and it matters for substitution.`],
    x: ['Any choice of sample point works', r`For a continuous function, left, right, midpoint or any other sample points give the same limit as $n\to\infty$. That is why the integral is well defined, and why midpoint sums usually converge fastest in practice.`],
    steps: [
      [r`Evaluate $\sum_{i=1}^{4}(2i+1)$.`, '3 + 5 + 7 + 9.', 24, 'Sum = 24.'],
      [r`In $\sum_{i=1}^n f\!\left(2+\frac{5i}{n}\right)\frac5n$, what is the interval of integration?`, r`$\Delta x=\frac5n$, starting at 2.`, [r`$[2,7]$`, r`$[0,5]$`, r`$[2,5]$`], r`Width 5 from 2.`],
    ],
    qs: [
      { stem: r`Using $\sum_{i=1}^n i=\frac{n(n+1)}{2}$, find $\sum_{i=1}^{20}(3i-2)$.`, skill: 'application', num: 590, tol: 0, sol: r`$3\cdot210-40=590$.`, concept: 'Sigma notation' },
      { stem: r`Which integral equals $\lim_{n\to\infty}\sum_{i=1}^n\sqrt{\frac in}\cdot\frac1n$?`, skill: 'transfer', opts: [[r`$\int_0^1\sqrt x\,dx$`, 'Correct.'], [r`$\int_1^2\sqrt x\,dx$`, 'The sample points run from 0 to 1.'], [r`$\int_0^n\sqrt x\,dx$`, 'The upper limit is fixed.'], [r`$\int_0^1x\,dx$`, 'The function is $\\sqrt x$.']], sol: r`$x_i=\frac in\in(0,1]$, $\Delta x=\frac1n$.`, concept: 'Riemann sums as integrals' },
    ],
  },
  'calc-u6-6-4': {
    terms: [['Accumulation function', r`$F(x)=\int_a^xf(t)\,dt$: the area from $a$ up to a moving endpoint $x$.`], ['FTC part 1', r`$\frac{d}{dx}\int_a^xf(t)\,dt=f(x)$ for continuous $f$.`], ['Dummy variable', r`$t$ inside the integral; it disappears in the result.`]],
    ex: ['Chain rule with the FTC', r`Find $\frac{d}{dx}\int_1^{x^2}\cos t\,dt$.`, r`Let $u=x^2$. $\frac{d}{du}\int_1^u\cos t\,dt=\cos u$, and $\frac{du}{dx}=2x$. So the derivative is $2x\cos(x^2)$.`],
    pf: [r`$\frac{d}{dx}\int_0^{x^3}f(t)\,dt=f(x^3)$.`, r`The chain rule adds the derivative of the upper limit: $f(x^3)\cdot3x^2$.`],
    x: ['Defining new functions', r`Some important functions are defined as accumulation functions because they have no elementary formula: the error function $\operatorname{erf}(x)=\frac{2}{\sqrt\pi}\int_0^xe^{-t^2}dt$ (the normal curve in statistics) and even $\ln x=\int_1^x\frac1t\,dt$.`],
    steps: [
      [r`If $F(x)=\int_2^x(t^2+1)\,dt$, what is $F'(3)$?`, 'FTC: substitute into the integrand.', 10, r`$3^2+1=10$.`],
      [r`What is $F(2)$ for $F(x)=\int_2^x(t^2+1)\,dt$?`, 'Equal limits.', 0, 'An integral from 2 to 2 is 0.'],
    ],
    qs: [
      { stem: r`Find $\frac{d}{dx}\int_x^{5}e^{t^2}dt$ at $x=0$.`, skill: 'application', num: -1, tol: 0, sol: r`Flip the limits: $-\int_5^xe^{t^2}dt$, derivative $-e^{x^2}=-1$ at 0.`, concept: 'FTC with a lower variable limit' },
      { stem: r`$g(x)=\int_0^xf(t)\,dt$, where $f$ is positive on $(0,3)$ and negative on $(3,6)$. Where does $g$ have its maximum on $[0,6]$?`, skill: 'transfer', opts: [[r`$x=3$`, 'Correct: $g\'=f$ changes from + to −.'], [r`$x=6$`, 'After 3, $g$ decreases.'], [r`$x=0$`, '$g$ increases at first.'], [r`Where $f$ is largest`, 'That is where $g$ grows fastest.']], sol: r`$g'=f$; sign change $+\to-$ at 3.`, concept: 'Analysing accumulation functions' },
    ],
  },
  'calc-u6-6-5': {
    terms: [[r`$g'(x)=f(x)$`, r`For $g(x)=\int_a^xf(t)\,dt$, the graph of $f$ is the slope of $g$.`], [r`$g''(x)=f'(x)$`, r`Concavity of $g$ comes from whether $f$ is increasing or decreasing.`], ['Signed area', 'Area above the axis counts positive, below counts negative.']],
    ex: ['Reading g from the graph of f', r`$f$ is a semicircle of radius 2 above the axis on $[0,4]$ and a triangle of height 3 below the axis on $[4,6]$. For $g(x)=\int_0^xf(t)\,dt$, find $g(4)$ and $g(6)$.`, r`$g(4)=\frac12\pi(2)^2=2\pi\approx6.28$. $g(6)=2\pi-\frac12(2)(3)=2\pi-3\approx3.28$.`],
    pf: ['If $f$ is negative, then $g(x)=\\int_0^xf(t)\\,dt$ is negative.', r`Negative $f$ makes $g$ decrease, but $g$ can still be positive if enough positive area was built up earlier.`],
    x: ['Starting somewhere else', r`$h(x)=5+\int_2^xf(t)\,dt$ has the same shape as $\int_0^xf$ but passes through $(2,5)$. Every accumulation function with the same integrand differs only by a constant: the "+C" of antiderivatives.`],
    steps: [
      [r`For $g(x)=\int_0^xf(t)\,dt$, if $f(3)=0$ and $f$ changes from negative to positive at 3, then $g$ has a…`, r`$g'=f$.`, ['local minimum at 3', 'local maximum at 3', 'zero at 3'], 'Decreasing then increasing.'],
      [r`If $f$ is increasing on $(1,4)$, then on $(1,4)$ the graph of $g$ is…`, r`$g''=f'$.`, ['concave up', 'concave down', 'decreasing'], r`$f'>0$ means $g''>0$.`],
    ],
    qs: [
      { stem: r`$f(t)=2$ on $[0,3]$ and $f(t)=-1$ on $[3,7]$. For $g(x)=\int_0^xf(t)\,dt$, find $g(7)$.`, skill: 'application', num: 2, tol: 0, sol: r`$6-4=2$.`, concept: 'Values of accumulation functions' },
      { stem: r`A reservoir's net inflow rate $f(t)$ is positive then negative. The amount of water is $W(t)=W_0+\int_0^tf(s)\,ds$. At which time is $W$ greatest?`, skill: 'transfer', opts: [['When $f$ changes from positive to negative', 'Correct.'], ['When $f$ is at its maximum', 'That is when $W$ rises fastest.'], ['At $t=0$', 'Water is still being added.'], ['At the end', 'Water is being lost by then.']], sol: 'Inflow exceeds outflow until $f$ hits zero.', concept: 'Accumulation in context' },
    ],
  },
  'calc-u6-6-6': {
    terms: [['Additivity', r`$\int_a^bf+\int_b^cf=\int_a^cf$.`], ['Reversing limits', r`$\int_b^af=-\int_a^bf$.`], ['Linearity', r`$\int(kf+g)=k\int f+\int g$.`], ['Symmetry', r`Odd $f$: $\int_{-a}^af=0$. Even $f$: $\int_{-a}^af=2\int_0^af$.`]],
    ex: ['Combining given integrals', r`$\int_0^5f=8$, $\int_0^2f=3$, $\int_0^5g=-1$. Find $\int_2^5(2f-3g)\,dx$ if $\int_2^5g=4$.`, r`$\int_2^5f=8-3=5$. So $\int_2^5(2f-3g)=2(5)-3(4)=-2$.`],
    pf: [r`$\int_a^bf(x)g(x)\,dx=\int_a^bf\cdot\int_a^bg$.`, r`Integrals do not split over products. Try $f=g=x$ on $[0,1]$: $\int x^2=\frac13$, but $\frac12\cdot\frac12=\frac14$.`],
    x: ['Odd functions cancel', r`$\int_{-\pi}^{\pi}x^3\cos x\,dx=0$ without any work: $x^3\cos x$ is odd, so the area on the left cancels the area on the right. Spotting symmetry can save pages of algebra.`],
    steps: [
      [r`If $\int_1^4f=7$, what is $\int_4^1f$?`, 'Reverse the limits.', -7, 'The sign flips.'],
      [r`What is $\int_{-2}^{2}x^5\,dx$?`, 'Odd function, symmetric interval.', 0, 'The areas cancel.'],
    ],
    qs: [
      { stem: r`$\int_0^3f=4$ and $\int_3^7f=-6$. Find $\int_0^7(f(x)+1)\,dx$.`, skill: 'application', num: 5, tol: 0, sol: r`$\int_0^7f=-2$, plus $\int_0^71=7$, gives 5.`, concept: 'Properties of definite integrals' },
      { stem: r`$f$ is even and $\int_0^3f=5$. What is $\int_{-3}^3f(x)\,dx$, and why?`, skill: 'transfer', opts: [['10, because an even graph is symmetric about the $y$-axis', 'Correct.'], ['0, because the areas cancel', 'That is for odd functions.'], ['5', 'You need both halves.'], ['Cannot tell', 'Symmetry determines it.']], sol: 'Mirror-image halves contribute equal areas.', concept: 'Symmetry in integrals' },
    ],
  },
  'calc-u6-6-7': {
    terms: [['FTC part 2', r`$\int_a^bf(x)\,dx=F(b)-F(a)$ where $F'=f$.`], ['Antiderivative', r`A function $F$ with $F'=f$.`], ['Net change theorem', r`$\int_a^bF'(x)\,dx=F(b)-F(a)$: integrating a rate gives the change.`]],
    ex: ['Evaluating and interpreting', r`Evaluate $\int_1^4\left(3\sqrt x-\frac{2}{x^2}\right)dx$.`, r`Antiderivative: $2x^{3/2}+\frac2x$. At 4: $16+0.5=16.5$; at 1: $2+2=4$. Answer $12.5$.`],
    pf: [r`$\int_{-1}^1\frac1{x^2}\,dx=\left[-\frac1x\right]_{-1}^1=-2$.`, r`The integrand is positive, so the answer cannot be negative. $\frac1{x^2}$ is discontinuous at 0, so FTC does not apply. This is an improper integral and it diverges.`],
    x: ['Net change in practice', r`If a leak has rate $r(t)$ L/h, then $\int_0^{24}r(t)\,dt$ is the total lost in a day. Engineers, economists and epidemiologists all use FTC this way: integrate a measured rate to recover a total.`],
    steps: [
      [r`Evaluate $\int_0^2(3x^2+1)\,dx$.`, r`$[x^3+x]_0^2$.`, 10, r`$8+2=10$.`],
      [r`Evaluate $\int_0^{\pi}\sin x\,dx$.`, r`$[-\cos x]_0^\pi$.`, 2, r`$1-(-1)=2$.`],
    ],
    qs: [
      { stem: r`Evaluate $\int_0^{\ln 3}e^{x}\,dx$.`, skill: 'application', num: 2, tol: 0, sol: r`$e^{\ln3}-e^0=3-1=2$.`, concept: 'FTC part 2' },
      { stem: r`A tank holds 500 L at $t=0$. Water leaves at $r(t)=20e^{-0.1t}$ L/min. Which expression gives the amount at $t=10$?`, skill: 'transfer', opts: [[r`$500-\int_0^{10}20e^{-0.1t}\,dt$`, 'Correct.'], [r`$\int_0^{10}20e^{-0.1t}\,dt$`, 'That is the amount lost.'], [r`$500-r(10)$`, 'That subtracts a rate.'], [r`$500+r'(10)$`, 'No.']], sol: 'Initial amount minus accumulated outflow.', concept: 'Net change theorem' },
    ],
  },
  'calc-u6-6-8': {
    terms: [['Indefinite integral', r`$\int f(x)\,dx=F(x)+C$, the family of all antiderivatives.`], ['Constant of integration', r`$C$: antiderivatives differ by a constant.`], ['Reverse power rule', r`$\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$ for $n\ne-1$; $\int\frac1x\,dx=\ln|x|+C$.`]],
    ex: ['Basic antiderivatives', r`Find $\int\left(4x^3-\frac{3}{x}+2e^x-\sec^2x\right)dx$.`, r`$x^4-3\ln|x|+2e^x-\tan x+C$. Check by differentiating each term.`],
    pf: [r`$\int\frac{1}{x}\,dx=\frac{x^0}{0}+C$.`, r`The reverse power rule fails for $n=-1$. The antiderivative of $\frac1x$ is $\ln|x|+C$.`],
    x: ['Why $\ln|x|$?', r`$\ln x$ only exists for $x>0$, but $\frac1x$ is defined for $x<0$ too. For $x<0$, $\frac{d}{dx}\ln(-x)=\frac{-1}{-x}=\frac1x$. So $\ln|x|$ covers both sides of zero.`],
    steps: [
      [r`Find $\int6x^2\,dx$. What is the coefficient of $x^3$?`, r`$\frac{6x^3}{3}$.`, 2, r`$2x^3+C$.`],
      [r`$\int\cos x\,dx=$`, 'Which function has derivative $\\cos x$?', [r`$\sin x+C$`, r`$-\sin x+C$`, r`$\cos x+C$`], r`$\frac{d}{dx}\sin x=\cos x$.`],
    ],
    qs: [
      { stem: r`$F'(x)=3x^2-2$ and $F(1)=4$. Find $F(2)$.`, skill: 'application', num: 9, tol: 0, sol: r`$F=x^3-2x+C$, $F(1)=-1+C=4\Rightarrow C=5$, $F(2)=8-4+5=9$.`, concept: 'Initial conditions' },
      { stem: r`Two students find $\int2\sin x\cos x\,dx$: one gets $\sin^2x+C$, the other $-\cos^2x+C$. Who is right?`, skill: 'transfer', opts: [['Both: the answers differ by a constant', 'Correct: $\\sin^2x=-\\cos^2x+1$.'], ['Only the first', 'Differentiate the second.'], ['Only the second', 'Differentiate the first.'], ['Neither', 'Both check out.']], sol: 'Antiderivatives can look different and still differ only by a constant.', concept: 'The constant of integration' },
    ],
  },
  'calc-u6-6-9': {
    terms: [['u-substitution', r`Reverse chain rule: let $u=g(x)$, $du=g'(x)\,dx$.`], ['Changing limits', r`For definite integrals, convert $x$-limits to $u$-limits.`], ['Inner function', 'A function whose derivative also appears (up to a constant) in the integrand.']],
    pf: [r`After substituting $u$, you can leave some $x$ terms in the integral.`, r`Every $x$, including $dx$, must be replaced before integrating with respect to $u$. If you cannot, choose a different $u$ or method.`],
    x: ['Substitution beyond the obvious', r`$\int x\sqrt{x+1}\,dx$: let $u=x+1$, so $x=u-1$. The integral becomes $\int(u-1)u^{1/2}du=\frac25u^{5/2}-\frac23u^{3/2}+C$. Solving for $x$ in terms of $u$ extends the method.`],
    steps: [
      [r`For $\int2x(x^2+1)^5dx$, choose $u=$`, 'The inner function.', [r`$x^2+1$`, r`$2x$`, r`$(x^2+1)^5$`], r`$du=2x\,dx$ appears exactly.`],
      [r`Evaluate $\int_0^1 2x(x^2+1)^5dx$ with $u=x^2+1$.`, r`$u$ runs 1 to 2; $\int_1^2u^5du$.`, 10.5, r`$\frac{64-1}{6}=10.5$.`],
    ],
    qs: [
      { stem: r`Evaluate $\int_0^{\pi/2}\sin^3x\cos x\,dx$.`, skill: 'application', num: 0.25, tol: 0.001, sol: r`$u=\sin x$, $\int_0^1u^3du=\frac14$.`, concept: 'u-substitution' },
      { stem: r`Which integral can be done with the substitution $u=\ln x$?`, skill: 'transfer', opts: [[r`$\int\frac{(\ln x)^2}{x}dx$`, 'Correct: $du=\\frac{dx}x$.'], [r`$\int(\ln x)^2dx$`, 'No $\\frac1x$ factor; use parts.'], [r`$\int x\ln x\,dx$`, 'Parts.'], [r`$\int\frac{x}{\ln x}dx$`, 'Not elementary.']], sol: 'The derivative of the inner function must be present.', concept: 'Recognising substitutions' },
    ],
  },
  'calc-u6-6-10': {
    terms: [['Long division', r`Rewrite an improper rational function (numerator degree ≥ denominator degree) as polynomial + proper fraction.`], ['Completing the square', r`Rewrite $x^2+bx+c$ as $(x-h)^2+k$ to match $\int\frac{du}{u^2+a^2}$.`], ['Arctan form', r`$\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa+C$.`]],
    ex: ['Completing the square', r`Find $\int\frac{dx}{x^2+4x+13}$.`, r`$x^2+4x+13=(x+2)^2+9$. With $u=x+2$: $\int\frac{du}{u^2+9}=\frac13\arctan\frac{x+2}{3}+C$.`],
    pf: [r`$\int\frac{x^2}{x+1}dx=\frac{x^3/3}{x^2/2+x}+C$.`, r`You cannot integrate numerator and denominator separately. Divide first: $\frac{x^2}{x+1}=x-1+\frac1{x+1}$, so the integral is $\frac{x^2}2-x+\ln|x+1|+C$.`],
    x: ['Which tool for which denominator?', r`Linear denominator: divide, then $\ln$. Irreducible quadratic: complete the square, then arctan (possibly plus a $\ln$ term if the numerator has $x$). Factorable quadratic: partial fractions (6.12).`],
    steps: [
      [r`Divide: $\frac{x^2+3x+5}{x+1}=x+2+\frac{k}{x+1}$. What is $k$?`, 'Remainder of the division.', 3, r`$(x+1)(x+2)=x^2+3x+2$; remainder 3.`],
      [r`$x^2-6x+10=(x-3)^2+k$. What is $k$?`, 'Complete the square.', 1, r`$10-9=1$.`],
    ],
    qs: [
      { stem: r`Evaluate $\int_0^1\frac{dx}{x^2+1}$.`, skill: 'application', num: 0.7854, tol: 0.001, sol: r`$\arctan1=\frac\pi4\approx0.785$.`, concept: 'Arctan integrals' },
      { stem: r`What is the first step for $\int\frac{x^3+1}{x-2}\,dx$?`, skill: 'transfer', opts: [['Polynomial long division', 'Correct: degree 3 over degree 1.'], ['Partial fractions', 'Needs a proper fraction first.'], ['Completing the square', 'The denominator is linear.'], ['Integration by parts', 'Not the natural route.']], sol: 'Improper rational functions are divided first.', concept: 'Choosing an algebraic technique' },
    ],
  },
  'calc-u6-6-11': {
    terms: [['Integration by parts', r`$\int u\,dv=uv-\int v\,du$.`], ['LIATE', 'A guide for choosing $u$: Logs, Inverse trig, Algebraic, Trig, Exponential.'], ['Tabular method', 'A shortcut for repeated parts when $u$ is a polynomial.']],
    pf: [r`In integration by parts, any choice of $u$ works equally well.`, r`For $\int xe^x\,dx$, choosing $u=x$ gives $xe^x-\int e^xdx$ (easy). Choosing $u=e^x$ gives $\frac{x^2}2e^x-\int\frac{x^2}2e^xdx$, which is harder. Pick $u$ so that $du$ is simpler.`],
    x: ['Integrals that come back', r`For $\int e^x\sin x\,dx$, parts twice returns $-\int e^x\sin x\,dx$. Call the integral $I$: $I=e^x\sin x-e^x\cos x-I$, so $I=\frac{e^x(\sin x-\cos x)}2+C$.`],
    steps: [
      [r`For $\int x\cos x\,dx$, choose $u=$`, 'LIATE: algebraic before trig.', [r`$x$`, r`$\cos x$`, r`$x\cos x$`], r`Then $du=dx$, $v=\sin x$.`],
      [r`Evaluate $\int_0^{\pi}x\cos x\,dx$.`, r`$[x\sin x+\cos x]_0^\pi$.`, -2, r`$(0-1)-(0+1)=-2$.`],
    ],
    qs: [
      { stem: r`Evaluate $\int_1^e\ln x\,dx$.`, skill: 'application', num: 1, tol: 0, sol: r`$u=\ln x$, $dv=dx$: $[x\ln x-x]_1^e=(e-e)-(0-1)=1$.`, concept: 'Integration by parts' },
      { stem: r`Which integral is best done by parts?`, skill: 'transfer', opts: [[r`$\int x^2e^{3x}dx$`, 'Correct: product of polynomial and exponential.'], [r`$\int xe^{x^2}dx$`, 'Substitution.'], [r`$\int\frac{x}{x^2+1}dx$`, 'Substitution.'], [r`$\int\sec^2x\,dx$`, 'Basic.']], sol: 'Parts handles products where differentiating one factor simplifies it.', concept: 'Choosing integration by parts' },
    ],
  },
  'calc-u6-6-12': {
    terms: [['Partial fractions', r`Splitting a proper rational function with factored denominator into simpler fractions.`], ['Distinct linear factors', r`$\frac{P(x)}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}$.`], ['Cover-up method', r`Find $A$ by covering $(x-a)$ and substituting $x=a$.`]],
    pf: [r`$\frac{1}{x(x+1)}=\frac1x+\frac1{x+1}$.`, r`Check by combining: $\frac{2x+1}{x(x+1)}$. The correct split is $\frac1x-\frac1{x+1}$.`],
    x: ['Logistic equation and partial fractions', r`Solving $\frac{dP}{dt}=kP(1-\frac PK)$ by separation needs $\int\frac{dP}{P(1-P/K)}$, which partial fractions turn into $\ln|P|-\ln|K-P|$. That is how the logistic formula $P=\frac{K}{1+Ae^{-kt}}$ is derived (7.9).`],
    steps: [
      [r`$\frac{5x-1}{(x+1)(x-2)}=\frac{A}{x+1}+\frac{B}{x-2}$. Find $A$ by cover-up at $x=-1$.`, r`$\frac{5(-1)-1}{-1-2}$.`, 2, r`$\frac{-6}{-3}=2$.`],
      [r`Find $B$ (cover-up at $x=2$).`, r`$\frac{5(2)-1}{2+1}$.`, 3, r`$\frac93=3$.`],
    ],
    qs: [
      { stem: r`Evaluate $\int_2^3\frac{dx}{x^2-1}$. Give a decimal.`, skill: 'application', num: 0.2027, tol: 0.001, sol: r`$\frac12\left(\frac1{x-1}-\frac1{x+1}\right)$; $\frac12[\ln|x-1|-\ln|x+1|]_2^3=\frac12(\ln\frac24-\ln\frac13)=\frac12\ln\frac32\approx0.203$.`, concept: 'Partial fractions' },
      { stem: r`Why can't $\int\frac{dx}{x^2+1}$ be done with linear partial fractions?`, skill: 'transfer', opts: [['$x^2+1$ has no real linear factors', 'Correct: use arctan instead.'], ['The numerator is constant', 'That is fine.'], ['The integral diverges', 'It is $\\arctan x$.'], ['Partial fractions only work for definite integrals', 'False.']], sol: 'Irreducible quadratics lead to arctan.', concept: 'When partial fractions apply' },
    ],
  },
  'calc-u6-6-13': {
    terms: [['Improper integral', 'An integral over an infinite interval or of a function with an infinite discontinuity.'], ['Converges', 'The defining limit exists and is finite.'], ['Diverges', 'The limit is infinite or does not exist.'], ['p-integral', r`$\int_1^\infty\frac{dx}{x^p}$ converges iff $p>1$.`]],
    ex: ['An infinite interval', r`Evaluate $\int_0^\infty e^{-2x}dx$.`, r`$\lim_{b\to\infty}\left[-\frac12e^{-2x}\right]_0^b=\lim_{b\to\infty}\left(-\frac12e^{-2b}+\frac12\right)=\frac12$. An infinitely long region can have finite area.`],
    pf: [r`If $f(x)\to0$ as $x\to\infty$, then $\int_1^\infty f(x)\,dx$ converges.`, r`$\frac1x\to0$, but $\int_1^\infty\frac{dx}x=\lim\ln b=\infty$. The function must shrink fast enough.`],
    x: ["Gabriel's horn", r`Revolve $y=\frac1x$, $x\ge1$, about the $x$-axis. The volume is $\pi\int_1^\infty\frac{dx}{x^2}=\pi$ (finite), but the surface area is infinite. You could fill it with paint but never paint its surface.`],
    steps: [
      [r`Evaluate $\int_1^\infty\frac{dx}{x^3}$.`, r`$\lim\left[-\frac{1}{2x^2}\right]_1^b$.`, 0.5, r`$0+\frac12$.`],
      [r`Does $\int_0^1\frac{dx}{\sqrt x}$ converge?`, r`$\lim_{a\to0^+}[2\sqrt x]_a^1$.`, ['Yes, to 2', 'No, it diverges', 'Yes, to 1'], r`$2-0=2$.`],
    ],
    qs: [
      { stem: r`Evaluate $\int_0^\infty\frac{dx}{1+x^2}$.`, skill: 'application', num: 1.5708, tol: 0.001, sol: r`$\lim\arctan b=\frac\pi2$.`, concept: 'Improper integrals' },
      { stem: r`A drug enters the blood at rate $r(t)=5e^{-0.2t}$ mg/h forever. What is the total amount that ever enters?`, skill: 'transfer', num: 25, tol: 0, unit: 'mg', sol: r`$\int_0^\infty5e^{-0.2t}dt=\frac{5}{0.2}=25$.`, concept: 'Improper integrals in context' },
    ],
  },
  'calc-u6-6-14': {
    terms: [['Technique selection', 'Matching an integrand to substitution, parts, division, partial fractions, completing the square or a basic rule.'], ['Simplify first', 'Algebra or identities often turn a hard integral into an easy one.'], ['Check by differentiating', 'Differentiate your answer to confirm it.']],
    ex: ['Choosing among methods', r`Classify: (a) $\int\frac{x}{x^2+4}dx$ (b) $\int\frac{1}{x^2+4}dx$ (c) $\int\frac{1}{x^2-4}dx$ (d) $\int x^2\ln x\,dx$.`, r`(a) substitution $u=x^2+4$: $\frac12\ln(x^2+4)$. (b) arctan: $\frac12\arctan\frac x2$. (c) partial fractions: $\frac14\ln\left|\frac{x-2}{x+2}\right|$. (d) parts with $u=\ln x$.`],
    pf: ['Every function has an elementary antiderivative if you find the right method.', r`$e^{-x^2}$, $\frac{\sin x}{x}$ and $\sqrt{1+x^3}$ have no antiderivative made of elementary functions. Their integrals are computed numerically or with series (Unit 10).`],
    x: ['Trig identities as a technique', r`$\int\sin^2x\,dx$ needs $\sin^2x=\frac{1-\cos2x}2$, giving $\frac x2-\frac{\sin2x}4+C$. Power-reduction and Pythagorean identities turn many trig integrals into basic ones.`],
    steps: [
      [r`Best method for $\int x e^{x^2}dx$?`, 'Is the inner derivative present?', ['substitution', 'parts', 'partial fractions'], r`$u=x^2$, $du=2x\,dx$.`],
      [r`Evaluate $\int_0^1xe^{x^2}dx$ (3 d.p.).`, r`$\frac12[e^{x^2}]_0^1$.`, 0.859, r`$\frac{e-1}2\approx0.859$.`],
    ],
    qs: [
      { stem: r`Evaluate $\int_0^{\pi}\sin^2x\,dx$.`, skill: 'application', num: 1.5708, tol: 0.001, sol: r`$\left[\frac x2-\frac{\sin2x}4\right]_0^\pi=\frac\pi2$.`, concept: 'Trig identities in integration' },
      { stem: r`Which integral needs partial fractions?`, skill: 'transfer', opts: [[r`$\int\frac{3}{(x-1)(x+2)}dx$`, 'Correct.'], [r`$\int\frac{2x+1}{x^2+x}dx$`, 'Numerator is the derivative of the denominator: substitution.'], [r`$\int\frac{1}{x^2+9}dx$`, 'Arctan.'], [r`$\int\frac{x^2}{x^3+1}dx$`, 'Substitution.']], sol: 'Look for the derivative of the denominator before splitting.', concept: 'Selecting techniques' },
    ],
  },
  'calc-u7-7-1': {
    terms: [['Differential equation', 'An equation involving an unknown function and its derivatives.'], ['Proportional to', r`"$y$ changes at a rate proportional to $y$" means $\frac{dy}{dt}=ky$.`], ['Model', 'A differential equation that describes how a real quantity changes.']],
    ex: ['Translating words into a DE', r`Newton's law of cooling: a cup of coffee cools at a rate proportional to the difference between its temperature $T$ and the room temperature 20 °C.`, r`$\frac{dT}{dt}=-k(T-20)$ with $k>0$. The minus sign makes $T$ fall when it is above 20 and rise when it is below.`],
    pf: [r`"Proportional to the square root of $y$" means $\frac{dy}{dt}=\sqrt{ky}$.`, r`Proportional means a constant times: $\frac{dy}{dt}=k\sqrt y$.`],
    x: ['Models everywhere', r`$\frac{dP}{dt}=kP$ (populations, compound interest), $\frac{dT}{dt}=-k(T-A)$ (cooling), $\frac{dP}{dt}=kP(M-P)$ (logistic growth, spread of rumours), $\frac{d^2x}{dt^2}=-\omega^2x$ (springs). Most of science is written as differential equations.`],
    steps: [
      [r`"The rate of change of $A$ is proportional to $A$" corresponds to…`, 'Constant times $A$.', [r`$\frac{dA}{dt}=kA$`, r`$A=kt$`, r`$\frac{dA}{dt}=k$`], 'Exponential model.'],
      [r`For $\frac{dT}{dt}=-0.1(T-20)$, what is $\frac{dT}{dt}$ when $T=80$?`, 'Substitute.', -6, '°C per minute.'],
    ],
    qs: [
      { stem: r`A rumour spreads at a rate proportional to the product of those who have heard it ($y$) and those who have not ($N-y$). Which equation models this?`, skill: 'application', opts: [[r`$\frac{dy}{dt}=ky(N-y)$`, 'Correct: logistic.'], [r`$\frac{dy}{dt}=ky$`, 'Ignores who has not heard.'], [r`$\frac{dy}{dt}=k(N-y)$`, 'Ignores who spreads it.'], [r`$y=kN$`, 'Not a rate.']], sol: 'Product of the two groups.', concept: 'Modelling with differential equations' },
      { stem: r`For $\frac{dT}{dt}=-k(T-20)$ with $k>0$, what happens if the coffee is exactly 20 °C?`, skill: 'transfer', opts: [['Its temperature stays at 20 °C', 'Correct: an equilibrium.'], ['It cools below 20', 'The rate is zero.'], ['It warms up', 'Rate is zero.'], ['The equation does not apply', 'It applies: $\\frac{dT}{dt}=0$.']], sol: 'At $T=20$ the rate is 0: equilibrium solution.', concept: 'Equilibrium solutions' },
    ],
  },
  'calc-u7-7-2': {
    terms: [['Solution', 'A function that makes the differential equation true when substituted.'], ['General solution', 'A family of solutions with an arbitrary constant.'], ['Verify', 'Compute the derivatives and substitute both sides.']],
    ex: ['Verifying a solution', r`Show $y=Ce^{3x}-2$ solves $y'=3y+6$.`, r`$y'=3Ce^{3x}$. Right side: $3(Ce^{3x}-2)+6=3Ce^{3x}$. Both sides match for every $C$.`],
    pf: ['A solution of a differential equation is a number.', r`Solutions are functions. $y=e^{2x}$ solves $y'=2y$; checking means substituting the whole function and its derivative.`],
    x: ['Second-order equations', r`$y''+y=0$ is solved by $\sin x$, $\cos x$, and every combination $A\sin x+B\cos x$. Two arbitrary constants appear because two integrations are hidden in a second-order equation.`],
    steps: [
      [r`Does $y=x^2$ satisfy $xy'=2y$?`, r`$y'=2x$.`, ['Yes', 'No'], r`$x(2x)=2x^2=2y$.`],
      [r`For which $k$ does $y=e^{kx}$ satisfy $y''=9y$? Give the positive value.`, r`$k^2e^{kx}=9e^{kx}$.`, 3, r`$k=\pm3$.`],
    ],
    qs: [
      { stem: r`Which function solves $\frac{dy}{dx}=\frac{y}{x}$?`, skill: 'application', opts: [[r`$y=5x$`, 'Correct: $5=\\frac{5x}{x}$.'], [r`$y=x^2$`, '$2x\\ne x$.'], [r`$y=e^x$`, 'No.'], [r`$y=\ln x$`, 'No.']], sol: 'Substitute each and compare.', concept: 'Verifying solutions' },
      { stem: r`A model claims $P(t)=\frac{100}{1+9e^{-t}}$ solves $P'=P(1-\frac{P}{100})$. What is the quickest partial check?`, skill: 'transfer', opts: [['Check that $P=100$ makes the right side zero and $P(t)\\to100$', 'Correct: consistent equilibrium behaviour.'], ['Check $P(0)=0$', '$P(0)=10$.'], ['Check that $P$ is linear', 'It is not.'], ['There is no quick check', 'Equilibria give one.']], sol: 'A quick check compares long-run behaviour with equilibria; full verification needs differentiation.', concept: 'Checking a model' },
    ],
  },
  'calc-u7-7-3': {
    terms: [['Slope field', r`Short segments at grid points with slope given by $\frac{dy}{dx}=f(x,y)$.`], ['Isocline', 'A curve along which all segments have the same slope.'], ['Solution curve', 'A curve that follows the segments everywhere.']],
    ex: ['Sketching segments', r`For $\frac{dy}{dx}=x-y$, find the slopes at $(0,0)$, $(1,0)$, $(0,1)$ and $(1,1)$.`, r`$0$, $1$, $-1$, $0$. Along the line $y=x$ every segment is flat (an isocline of slope 0); above it slopes are negative, below positive.`],
    pf: ['A slope field shows the graph of $y$.', 'It shows the slope at each point. Solution curves are drawn by following the segments; there are infinitely many, one through each point.'],
    x: ['Reading equilibria from a field', r`If every segment along a horizontal line $y=c$ is flat, then $y=c$ is an equilibrium solution. If nearby curves approach it, it is stable (like $T=20$ for cooling); if they move away, unstable.`],
    steps: [
      [r`For $\frac{dy}{dx}=xy$, what is the slope at $(2,-1)$?`, 'Multiply.', -2, r`$2\cdot(-1)=-2$.`],
      [r`In the field of $\frac{dy}{dx}=y-2$, segments are horizontal along…`, r`Where is $y-2=0$?`, [r`$y=2$`, r`$x=2$`, r`$y=x$`], r`An equilibrium solution $y=2$.`],
    ],
    qs: [
      { stem: r`For $\frac{dy}{dx}=x^2-y$, find the slope at $(3,4)$.`, skill: 'application', num: 5, tol: 0, sol: r`$9-4=5$.`, concept: 'Slope fields' },
      { stem: r`A slope field has segments that depend only on $x$ (same slope along every vertical line). Its differential equation could be…`, skill: 'transfer', opts: [[r`$\frac{dy}{dx}=\cos x$`, 'Correct.'], [r`$\frac{dy}{dx}=y$`, 'Depends on $y$.'], [r`$\frac{dy}{dx}=x+y$`, 'Depends on $y$.'], [r`$\frac{dy}{dx}=xy$`, 'Depends on $y$.']], sol: 'Constant along vertical lines means no $y$ dependence.', concept: 'Matching fields and equations' },
    ],
  },
  'calc-u7-7-4': {
    terms: [['Equilibrium solution', r`A constant solution $y=c$ where $\frac{dy}{dx}=0$ for all $x$.`], ['Stable equilibrium', 'Nearby solutions approach it.'], ['Unstable equilibrium', 'Nearby solutions move away.']],
    ex: ['Long-run behaviour', r`For $\frac{dy}{dt}=y(3-y)$, describe solutions starting at $y(0)=1$ and $y(0)=5$.`, r`Equilibria $y=0$ and $y=3$. For $0<y<3$ the slope is positive, so $y=1$ rises towards 3. For $y>3$ the slope is negative, so $y=5$ falls towards 3. $y=3$ is stable, $y=0$ unstable.`],
    pf: [r`Solution curves of a differential equation can cross each other.`, r`For well-behaved equations, through each point there is exactly one solution, so different solutions never cross. They can only approach each other.`],
    x: ['Concavity from the equation', r`Differentiate $\frac{dy}{dx}=f(x,y)$ again: $\frac{d^2y}{dx^2}=f_x+f_y\frac{dy}{dx}$. For $\frac{dy}{dx}=y$, $y''=y$, so solutions above the axis are concave up. This predicts shape without solving.`],
    steps: [
      [r`$\frac{dy}{dx}=2-y$. If $y(0)=5$, what does $y$ approach?`, 'Find the stable equilibrium.', 2, 'Solutions move towards $y=2$.'],
      [r`For $\frac{dy}{dx}=y^2-1$, the equilibrium $y=1$ is…`, 'Check signs above and below.', ['unstable', 'stable', 'not an equilibrium'], r`Above 1 slopes are positive (away); below, negative (away).`],
    ],
    qs: [
      { stem: r`For $\frac{dy}{dx}=x+y$, find $\frac{d^2y}{dx^2}$ at $(1,1)$.`, skill: 'application', num: 3, tol: 0, sol: r`$y''=1+y'=1+(x+y)=3$.`, concept: 'Concavity from a differential equation' },
      { stem: r`A fish population obeys $\frac{dP}{dt}=0.2P(1-\frac{P}{500})-20$. What does the "$-20$" represent, and what can happen to small populations?`, skill: 'transfer', opts: [['Constant harvesting; small populations can be driven to zero', 'Correct: harvesting creates an unstable lower equilibrium.'], ['Births; the population always grows', 'It is subtracted.'], ['Carrying capacity', 'That is 500.'], ['It has no effect', 'It shifts equilibria.']], sol: r`At small $P$ the growth term is less than 20, so $\frac{dP}{dt}<0$: collapse.`, concept: 'Reasoning with equilibria' },
    ],
  },
  'calc-u7-7-5': {
    terms: [["Euler's method", r`$y_{n+1}=y_n+f(x_n,y_n)\Delta x$: follow tangent segments step by step.`], ['Step size', r`$\Delta x$ (or $h$): smaller steps give better accuracy.`], ['Local error', 'The gap introduced at each step because the curve bends away from its tangent.']],
    pf: ["Euler's method gives the exact solution if you take enough steps.", 'It gives an approximation. Halving the step size roughly halves the error (first-order method), but the error never reaches zero for a curved solution.'],
    x: ['Over or under?', r`If solutions are concave up, each tangent step lies below the curve, so Euler underestimates. Concave down: overestimates. Check the sign of $y''$ from the differential equation to decide.`],
    steps: [
      [r`$\frac{dy}{dx}=x+y$, $y(0)=1$, $\Delta x=0.1$. Find $y(0.1)$.`, r`$1+(0+1)(0.1)$.`, 1.1, r`$y_1=1.1$.`],
      [r`Next step: $y(0.2)\approx1.1+(0.1+1.1)(0.1)$.`, 'Compute.', 1.22, r`$1.1+0.12=1.22$.`],
    ],
    qs: [
      { stem: r`$\frac{dy}{dx}=2y$, $y(0)=1$. Use Euler with two steps of 0.5 to estimate $y(1)$.`, skill: 'application', num: 4, tol: 0, sol: r`$y_1=1+2(1)(0.5)=2$, $y_2=2+2(2)(0.5)=4$ (true $e^2\approx7.39$).`, concept: "Euler's method" },
      { stem: r`For $\frac{dy}{dx}=y$, $y(0)=1$, Euler's estimate of $y(1)$ is too small. Why?`, skill: 'transfer', opts: [['Solutions are concave up, so tangent steps fall below the curve', 'Correct: $y\'\'=y>0$.'], ['The step size is too small', 'Smaller steps reduce error.'], ['Euler always underestimates', 'Not always.'], ['The equation has no solution', 'It is $e^x$.']], sol: r`$y''=y'=y>0$: concave up.`, concept: 'Euler error and concavity' },
    ],
  },
  'calc-u7-7-6': {
    terms: [['Separable equation', r`$\frac{dy}{dx}=g(x)h(y)$.`], ['Separation of variables', r`Rewrite as $\frac{dy}{h(y)}=g(x)\,dx$ and integrate both sides.`], ['General solution', 'Includes one arbitrary constant.']],
    pf: [r`After integrating both sides, put $+C$ on each side.`, r`Two constants combine into one: $\ln|y|+C_1=x^2+C_2$ is the same as $\ln|y|=x^2+C$. One constant is enough.`],
    x: ['Lost solutions', r`Dividing by $h(y)$ assumes $h(y)\ne0$. For $\frac{dy}{dx}=xy$, dividing by $y$ loses the solution $y=0$. Always check whether constant solutions were divided away.`],
    steps: [
      [r`Separate $\frac{dy}{dx}=\frac{x}{y}$.`, 'Move all $y$ to one side.', [r`$y\,dy=x\,dx$`, r`$\frac{dy}{y}=x\,dx$`, r`$dy=\frac xy dx$`], r`Integrate: $\frac{y^2}2=\frac{x^2}2+C$.`],
      [r`Solve $\frac{dy}{dx}=3x^2y$ generally. The solution is $y=Ae^{g(x)}$. What is $g(2)$?`, r`$\ln|y|=x^3+C$.`, 8, r`$g(x)=x^3$.`],
    ],
    qs: [
      { stem: r`Solve $\frac{dy}{dx}=\frac{2x}{y^2}$ with $y(0)=3$. Find $y(3)$.`, skill: 'application', num: 3.7798, tol: 0.001, sol: r`$\frac{y^3}3=x^2+C$, $C=9$. $y^3=3x^2+27=54$, $y\approx3.780$.`, concept: 'Separation of variables' },
      { stem: r`Which equation is NOT separable?`, skill: 'transfer', opts: [[r`$\frac{dy}{dx}=x+y$`, 'Correct: a sum cannot be factored into $g(x)h(y)$.'], [r`$\frac{dy}{dx}=xy$`, 'Separable.'], [r`$\frac{dy}{dx}=e^{x+y}$`, '$e^xe^y$: separable.'], [r`$\frac{dy}{dx}=\frac{\sin x}{y}$`, 'Separable.']], sol: r`Separable means a product $g(x)h(y)$.`, concept: 'Recognising separable equations' },
    ],
  },
  'calc-u7-7-7': {
    terms: [['Initial condition', r`A known point $y(x_0)=y_0$ that fixes the constant.`], ['Particular solution', 'The single solution that satisfies the initial condition.'], ['Domain of the solution', 'The interval containing $x_0$ on which the solution is defined.']],
    ex: ['A full particular solution', r`Solve $\frac{dy}{dx}=\frac{y}{x^2}$, $y(1)=e$.`, r`$\frac{dy}y=\frac{dx}{x^2}\Rightarrow\ln|y|=-\frac1x+C$. At $(1,e)$: $1=-1+C$, $C=2$. So $y=e^{2-1/x}$, valid for $x>0$ (the interval containing 1).`],
    pf: ['You can find $C$ at the very end after solving for $y$, or before; it makes no difference, so it is fine to drop $C$ until then.', r`You can substitute at either stage, but you must not drop $C$. Forgetting it gives only one solution, which usually does not satisfy the initial condition.`],
    x: ['Solutions can blow up', r`$\frac{dy}{dx}=y^2$, $y(0)=1$ gives $y=\frac{1}{1-x}$, which reaches infinity at $x=1$ even though the equation looks harmless. The solution only exists on $(-\infty,1)$.`],
    steps: [
      [r`$y=Ce^{2x}$ and $y(0)=5$. What is $C$?`, 'Substitute $x=0$.', 5, r`$C=5$.`],
      [r`Solve $\frac{dy}{dx}=6x$, $y(1)=4$. What is $y(2)$?`, r`$y=3x^2+C$.`, 13, r`$C=1$; $y(2)=13$.`],
    ],
    qs: [
      { stem: r`Solve $\frac{dy}{dx}=y\cos x$, $y(0)=2$. Find $y\left(\frac\pi2\right)$.`, skill: 'application', num: 5.4366, tol: 0.001, sol: r`$\ln|y|=\sin x+C$; $y=2e^{\sin x}$; $y(\frac\pi2)=2e\approx5.437$.`, concept: 'Particular solutions' },
      { stem: r`For $\frac{dy}{dx}=y^2$, $y(0)=2$, the solution is $y=\frac{2}{1-2x}$. On which interval is it valid?`, skill: 'transfer', opts: [[r`$x<\frac12$`, 'Correct: the interval containing 0.'], ['All real $x$', 'It blows up at $\\frac12$.'], [r`$x>\frac12$`, 'Does not contain the initial point.'], [r`$x\ne\frac12$`, 'A solution must be on one interval.']], sol: 'Choose the interval through the initial point.', concept: 'Domain of a particular solution' },
    ],
  },
  'calc-u7-7-8': {
    terms: [['Exponential growth/decay', r`$\frac{dy}{dt}=ky\iff y=y_0e^{kt}$.`], ['Growth constant $k$', 'Positive for growth, negative for decay.'], ['Half-life', r`$t_{1/2}=\frac{\ln2}{|k|}$.`]],
    ex: ['Carbon dating', r`Carbon-14 has a half-life of 5730 years. A bone has 30% of its original C-14. How old is it?`, r`$k=-\frac{\ln2}{5730}$. $0.3=e^{kt}\Rightarrow t=\frac{\ln0.3}{k}=\frac{5730\ln0.3}{-\ln2}\approx9950$ years.`],
    pf: [r`In $y=y_0e^{kt}$, $k$ is the percentage growth per unit time.`, r`$k$ is the continuous rate. The growth factor per unit time is $e^k$, so the actual percentage growth is $e^k-1$. For $k=0.1$ that is 10.5%, not 10%.`],
    x: ['Doubling time and the rule of 70', r`Doubling time is $\frac{\ln2}{k}\approx\frac{0.693}{k}$. With $k$ as a percentage, this is about $\frac{70}{\text{rate}}$: at 2% growth, a population doubles in about 35 years.`],
    steps: [
      [r`$y=100e^{0.05t}$. What is $y(20)$ (nearest whole number)?`, r`$100e^{1}$.`, 272, r`$100e\approx271.8$.`],
      [r`A substance has $k=-0.1$ per hour. Find its half-life in hours (2 d.p.).`, r`$\frac{\ln2}{0.1}$.`, 6.93, r`$\approx6.93$ hours.`],
    ],
    qs: [
      { stem: r`A bacterial culture grows from 200 to 800 in 6 hours (exponentially). What is $k$?`, skill: 'application', num: 0.2310, tol: 0.001, unit: 'per hour', sol: r`$4=e^{6k}\Rightarrow k=\frac{\ln4}{6}\approx0.231$.`, concept: 'Finding k' },
      { stem: r`Two investments: A grows by 6% per year compounded annually; B grows continuously with $k=0.06$. Which grows more in 10 years?`, skill: 'transfer', opts: [['B, because $e^{0.06}>1.06$', 'Correct.'], ['A', '$1.06^{10}<e^{0.6}$.'], ['They are equal', 'Continuous compounding is slightly more.'], ['Cannot tell', 'The formulas decide.']], sol: r`$1.06^{10}\approx1.791$; $e^{0.6}\approx1.822$.`, concept: 'Continuous vs discrete growth' },
    ],
  },
  'calc-u7-7-9': {
    terms: [['Logistic model', r`$\frac{dP}{dt}=kP\left(1-\frac PL\right)$.`], ['Carrying capacity $L$', 'The limiting value; a stable equilibrium.'], ['Fastest growth', r`At $P=\frac L2$, where $\frac{dP}{dt}$ is largest and the curve has its inflection point.`]],
    ex: ['Reading a logistic equation', r`$\frac{dP}{dt}=0.4P\left(1-\frac{P}{1000}\right)$, $P(0)=100$. Find $\lim_{t\to\infty}P$, and the population when it grows fastest.`, r`Carrying capacity 1000, so $P\to1000$. Fastest growth at $P=500$, where $\frac{dP}{dt}=0.4(500)(0.5)=100$ per unit time.`],
    pf: ['In the logistic model, growth is fastest at the start when there is most room.', r`At the start $P$ is small, so $kP$ is small. Growth rate $kP(1-\frac PL)$ is a downward parabola in $P$, largest at $P=\frac L2$.`],
    x: ['The solution formula', r`Separating and using partial fractions gives $P(t)=\frac{L}{1+Ae^{-kt}}$ with $A=\frac{L-P_0}{P_0}$. Population ecology, epidemics, technology adoption and tumour growth all use this S-curve.`],
    steps: [
      [r`$\frac{dP}{dt}=0.3P(1-\frac{P}{600})$. What is the carrying capacity?`, 'Read $L$.', 600, 'L = 600.'],
      [r`If $P(0)=900$ in that model, how does $P$ behave?`, 'Above $L$, the rate is negative.', ['decreases toward 600', 'increases without bound', 'stays at 900'], 'Overcrowded populations shrink to $L$.'],
    ],
    qs: [
      { stem: r`$\frac{dy}{dt}=0.5y\left(1-\frac{y}{40}\right)$. What is the maximum value of $\frac{dy}{dt}$?`, skill: 'application', num: 5, tol: 0, sol: r`At $y=20$: $0.5(20)(0.5)=5$.`, concept: 'Logistic growth rate' },
      { stem: 'A new app spreads by word of mouth among 10 000 students. Why is a logistic model better than an exponential one?', skill: 'transfer', opts: [['Growth must slow as fewer students remain who have not installed it', 'Correct.'], ['Exponential models cannot start small', 'They can.'], ['Logistic models grow faster', 'They grow more slowly later.'], ['The rate is constant', 'Neither model has constant rate.']], sol: 'A limited population gives a carrying capacity.', concept: 'Choosing logistic models' },
    ],
  },
};

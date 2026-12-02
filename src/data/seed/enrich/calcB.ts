import type { Enrichment } from './kit';

const r = String.raw;

/** AP Calculus BC: Unit 3 (composite, implicit, inverse), Unit 4 (contextual applications), Unit 5 (analytical applications). */
export const calcEnrichB: Record<string, Enrichment> = {
  'calc-u3-3-1': {
    terms: [['Composite function', r`$f(g(x))$: $g$ is the inner function, $f$ the outer.`], ['Chain rule', r`$\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$.`], ['Leibniz form', r`$\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$.`]],
    x: ['Chains of any length', r`For $\sin^3(e^{2x})$ there are four layers: cube, sine, exponential, $2x$. Differentiate from the outside in, multiplying as you go: $3\sin^2(e^{2x})\cdot\cos(e^{2x})\cdot e^{2x}\cdot2$. Each factor is one link of the chain.`],
    steps: [
      [r`For $y=(3x^2+1)^5$, what is the inner function $u$?`, 'What is inside the power?', [r`$3x^2+1$`, r`$u^5$`, r`$6x$`], r`Then $y'=5u^4\cdot6x$.`],
      [r`Evaluate $\frac{d}{dx}(3x^2+1)^5$ at $x=0$.`, r`$5(3x^2+1)^4\cdot6x$.`, 0, r`The factor $6x$ is 0 at $x=0$.`],
    ],
    qs: [
      { stem: r`If $h(x)=f(g(x))$ with $g(1)=3$, $g'(1)=2$, $f'(3)=-4$, find $h'(1)$.`, skill: 'application', num: -8, tol: 0, sol: r`$h'(1)=f'(g(1))g'(1)=f'(3)\cdot2=-8$.`, concept: 'Chain rule from values' },
      { stem: r`A balloon's radius grows at 2 cm/s. Using $V=\frac43\pi r^3$, how fast is the volume growing when $r=5$ cm?`, skill: 'transfer', num: 628.32, tol: 0.5, unit: 'cm³/s', sol: r`$\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}=4\pi(25)(2)=200\pi\approx628.3$.`, concept: 'Chain rule in time' },
    ],
  },
  'calc-u3-3-2': {
    terms: [['Implicit relation', r`An equation in $x$ and $y$ not solved for $y$, e.g. $x^2+y^2=25$.`], ['Implicit differentiation', r`Differentiate both sides with respect to $x$, treating $y$ as a function of $x$.`], [r`$\frac{d}{dx}[y^n]$`, r`$ny^{n-1}\frac{dy}{dx}$, by the chain rule.`]],
    ex: ['Tangent to a circle', r`Find $\frac{dy}{dx}$ for $x^2+y^2=25$ and the slope at $(3,4)$.`, r`$2x+2y\frac{dy}{dx}=0\Rightarrow\frac{dy}{dx}=-\frac xy$. At $(3,4)$ the slope is $-\frac34$, perpendicular to the radius (slope $\frac43$), as geometry says it should be.`],
    pf: [r`$\frac{d}{dx}[y^2]=2y$.`, r`$y$ depends on $x$, so the chain rule adds a factor: $2y\frac{dy}{dx}$. Forgetting it is the most common implicit-differentiation error.`],
    x: ['Second derivatives implicitly', r`For $x^2+y^2=25$, differentiate $y'=-\frac xy$ again with the quotient rule: $y''=-\frac{y-xy'}{y^2}$. Substitute $y'$ and use the original equation: $y''=-\frac{x^2+y^2}{y^3}=-\frac{25}{y^3}$.`],
    steps: [
      [r`Differentiate $xy=6$ implicitly. What is $\frac{dy}{dx}$?`, 'Product rule on $xy$.', [r`$-\frac yx$`, r`$\frac yx$`, r`$-\frac xy$`], r`$y+x\frac{dy}{dx}=0$.`],
      [r`Using $\frac{dy}{dx}=-\frac yx$, find the slope at $(2,3)$.`, 'Substitute.', -1.5, r`$-\frac32$.`],
    ],
    qs: [
      { stem: r`For $x^3+y^3=9$, find $\frac{dy}{dx}$ at $(1,2)$.`, skill: 'application', num: -0.25, tol: 0.001, sol: r`$3x^2+3y^2y'=0\Rightarrow y'=-\frac{x^2}{y^2}=-\frac14$.`, concept: 'Implicit differentiation' },
      { stem: r`A curve satisfies $y^2=x^3$. Where is $\frac{dy}{dx}$ undefined, and what does the graph do there?`, skill: 'transfer', opts: [['At the origin, where the curve has a cusp', 'Correct: $y\'=\\frac{3x^2}{2y}$ is 0/0 there.'], ['Nowhere', 'Check $y=0$.'], [r`At $x=1$`, 'The slope is defined there.'], ['Everywhere $x<0$', 'The curve has no points with $x<0$.']], sol: r`$2yy'=3x^2$ gives $y'=\frac{3x^2}{2y}$, undefined at $y=0$ (only $(0,0)$), where the curve has a cusp.`, concept: 'Where implicit derivatives fail' },
    ],
  },
  'calc-u3-3-3': {
    terms: [['Inverse function', r`$f^{-1}$ with $f^{-1}(f(x))=x$.`], ['Inverse derivative rule', r`$(f^{-1})'(b)=\frac{1}{f'(a)}$ where $f(a)=b$.`], ['Reflection', 'Graphs of $f$ and $f^{-1}$ are mirror images in $y=x$, so slopes are reciprocals.']],
    ex: ['Without finding the inverse', r`$f(x)=x^3+x$. Find $(f^{-1})'(10)$.`, r`Solve $f(a)=10$: $a=2$ ($8+2=10$). $f'(x)=3x^2+1$, so $f'(2)=13$ and $(f^{-1})'(10)=\frac1{13}$.`],
    pf: [r`$(f^{-1})'(b)=\frac{1}{f'(b)}$.`, r`The derivative of $f$ must be taken at $a=f^{-1}(b)$, not at $b$. Find which input gives $b$ first.`],
    x: ['Why reciprocals?', r`If $(a,b)$ is on $f$, then $(b,a)$ is on $f^{-1}$. Reflecting a tangent line in $y=x$ swaps rise and run, so the slope $m$ becomes $\frac1m$. A horizontal tangent on $f$ becomes a vertical tangent on $f^{-1}$.`],
    steps: [
      [r`$f(4)=7$ and $f'(4)=2$. What is $(f^{-1})'(7)$?`, 'Reciprocal of the slope at the matching point.', 0.5, r`$\frac12$.`],
      [r`For $f(x)=e^x$, use the rule to find $\frac{d}{dx}\ln x$.`, r`$\ln$ is the inverse of $e^x$; $f'(a)=e^a$ where $e^a=x$.`, [r`$\frac1x$`, r`$e^x$`, r`$\ln x$`], r`$\frac{1}{e^{\ln x}}=\frac1x$.`],
    ],
    qs: [
      { stem: r`$g(x)=2x+\sin x$. Find $(g^{-1})'(0)$.`, skill: 'application', num: 0.3333, tol: 0.001, sol: r`$g(0)=0$, $g'(0)=2+\cos0=3$, so $\frac13$.`, concept: 'Derivative of an inverse' },
      { stem: r`A thermometer reading $R$ depends on temperature: $R=f(T)$, with $f'(20)=0.5$ units per °C. How sensitive is temperature to the reading near $T=20$?`, skill: 'transfer', opts: [['2 °C per unit of reading', 'Correct: the inverse rate is the reciprocal.'], ['0.5 °C per unit', 'That is the forward rate.'], ['20 °C per unit', 'Confused with the point.'], ['Cannot be determined', 'The inverse rule gives it.']], sol: r`$\frac{dT}{dR}=\frac{1}{dR/dT}=2$.`, concept: 'Inverse rates in context' },
    ],
  },
  'calc-u3-3-4': {
    terms: [[r`$\frac{d}{dx}\arcsin x$`, r`$\frac{1}{\sqrt{1-x^2}}$`], [r`$\frac{d}{dx}\arccos x$`, r`$-\frac{1}{\sqrt{1-x^2}}$`], [r`$\frac{d}{dx}\arctan x$`, r`$\frac{1}{1+x^2}$`], ['Restricted domain', r`Each trig function is restricted so it has an inverse; e.g. $\arcsin$ returns angles in $[-\frac\pi2,\frac\pi2]$.`]],
    ex: ['Deriving arctan', r`Show $\frac{d}{dx}\arctan x=\frac1{1+x^2}$.`, r`Let $y=\arctan x$, so $\tan y=x$. Differentiate: $\sec^2y\,y'=1\Rightarrow y'=\frac1{\sec^2y}=\frac1{1+\tan^2y}=\frac1{1+x^2}$.`],
    pf: [r`$\arcsin x=\frac{1}{\sin x}$.`, r`$\arcsin$ is the inverse function $\sin^{-1}$, not the reciprocal $\csc x$. $\arcsin\frac12=\frac\pi6$, whereas $\csc\frac12\approx2.09$.`],
    x: ['Where arctan appears', r`Because $\int\frac{dx}{1+x^2}=\arctan x+C$, arctan turns up in integrals with no obvious trig connection. For example $\int_0^1\frac{4}{1+x^2}dx=4\arctan1=\pi$, one of many ways to compute $\pi$.`],
    steps: [
      [r`Find $\frac{d}{dx}\arctan x$ at $x=1$.`, r`$\frac1{1+x^2}$.`, 0.5, r`$\frac12$.`],
      [r`$\frac{d}{dx}\arcsin(2x)$ equals…`, 'Chain rule: multiply by 2.', [r`$\frac{2}{\sqrt{1-4x^2}}$`, r`$\frac{1}{\sqrt{1-4x^2}}$`, r`$\frac{2}{\sqrt{1-2x^2}}$`], r`$\frac{1}{\sqrt{1-(2x)^2}}\cdot2$.`],
    ],
    qs: [
      { stem: r`Find $\frac{d}{dx}\arctan(x^2)$ at $x=1$.`, skill: 'application', num: 1, tol: 0, sol: r`$\frac{2x}{1+x^4}=\frac22=1$.`, concept: 'Inverse trig with chain rule' },
      { stem: r`A camera 10 m from a track films a runner $x$ m along it, at angle $\theta=\arctan\frac{x}{10}$. The runner moves at 5 m/s. How fast does the camera turn when $x=10$?`, skill: 'transfer', num: 0.25, tol: 0.001, unit: 'rad/s', sol: r`$\frac{d\theta}{dt}=\frac{1/10}{1+(x/10)^2}\cdot5=\frac{0.1}{2}\cdot5=0.25$.`, concept: 'Inverse trig in related rates' },
    ],
  },
  'calc-u3-3-5': {
    terms: [['Outermost operation', 'The last operation you would perform when evaluating; it decides which rule to apply first.'], ['Logarithmic differentiation', r`Take $\ln$ of both sides before differentiating, useful for $x^x$ and long products.`], ['Simplify first', 'Rewrite with exponents or log laws before differentiating.']],
    pf: ['You must always use the quotient rule for a fraction.', r`If the denominator is a constant or a single power, rewrite: $\frac{x^3+1}{5}=\frac15(x^3+1)$ and $\frac{x^2+1}{x}=x+x^{-1}$. It is faster and less error-prone.`],
    x: [r`Differentiating $x^x$`, r`Neither the power rule nor the exponential rule applies. Let $y=x^x$, so $\ln y=x\ln x$. Then $\frac{y'}{y}=\ln x+1$, so $y'=x^x(\ln x+1)$.`],
    steps: [
      [r`What is the outermost operation in $\sqrt{x^2+\sin x}$?`, 'What would you do last?', ['The square root', 'Squaring', 'Sine'], r`Start with the chain rule on $\sqrt u$.`],
      [r`Using log differentiation, find $\frac{d}{dx}x^x$ at $x=1$.`, r`$x^x(\ln x+1)$.`, 1, r`$1\cdot(0+1)=1$.`],
    ],
    qs: [
      { stem: r`Find $\frac{d}{dx}\ln\left(\frac{x^2}{x+1}\right)$ at $x=1$.`, skill: 'application', num: 1.5, tol: 0.001, sol: r`Log laws: $2\ln x-\ln(x+1)$; derivative $\frac2x-\frac1{x+1}=2-\frac12=1.5$.`, concept: 'Simplifying with log laws' },
      { stem: r`Which is the most efficient first step for $\frac{d}{dx}\dfrac{(x^2+1)^3\sqrt{x-1}}{(2x+5)^4}$?`, skill: 'transfer', opts: [['Take logs and use logarithmic differentiation', 'Correct: turns products and quotients into sums.'], ['Expand everything', 'Very long.'], ['Quotient rule, then product rule inside', 'Possible but error-prone.'], ['The power rule directly', 'Not applicable.']], sol: 'Logs convert products, quotients and powers into sums, which differentiate term by term.', concept: 'Selecting procedures' },
    ],
  },
  'calc-u3-3-6': {
    terms: [['Second derivative', r`$f''(x)$ or $\frac{d^2y}{dx^2}$: the rate of change of the rate of change.`], ['nth derivative', r`$f^{(n)}(x)$, obtained by differentiating $n$ times.`], ['Acceleration', 'The second derivative of position with respect to time.']],
    ex: ['A pattern in higher derivatives', r`Find $f^{(n)}(x)$ for $f(x)=e^{3x}$, and for $g(x)=\frac1x$.`, r`$f^{(n)}=3^ne^{3x}$. For $g$: $g'=-x^{-2}$, $g''=2x^{-3}$, $g'''=-6x^{-4}$, so $g^{(n)}=(-1)^nn!\,x^{-(n+1)}$.`],
    pf: [r`$f''(x)=[f'(x)]^2$.`, r`$f''$ means differentiate twice. For $f=x^3$: $f'=3x^2$, $f''=6x$, while $[f']^2=9x^4$.`],
    x: ['Jerk and beyond', r`The third derivative of position is called jerk. Engineers limit jerk in lifts, trains and roller coasters, because sudden changes in acceleration are what make passengers uncomfortable.`],
    steps: [
      [r`Find $f''(1)$ for $f(x)=x^4-2x^2$.`, r`$f'=4x^3-4x$, $f''=12x^2-4$.`, 8, r`$12-4=8$.`],
      [r`What is $\frac{d^{3}}{dx^{3}}\sin x$?`, r`$\sin\to\cos\to-\sin\to$?`, [r`$-\cos x$`, r`$\cos x$`, r`$-\sin x$`], 'Third step of the four-cycle.'],
    ],
    qs: [
      { stem: r`For $y=\ln x$, find $y'''$ at $x=1$.`, skill: 'application', num: 2, tol: 0, sol: r`$y'=x^{-1}$, $y''=-x^{-2}$, $y'''=2x^{-3}=2$.`, concept: 'Higher derivatives' },
      { stem: r`A news report says "inflation is rising, but more slowly than last month". If $P(t)$ is the price level, which is true?`, skill: 'transfer', opts: [[r`$P'>0$ and $P''<0$`, 'Correct: rate positive but falling.'], [r`$P'<0$`, 'Prices are still rising.'], [r`$P''>0$`, 'The rate is slowing.'], [r`$P'=0$`, 'Prices are rising.']], sol: r`Inflation is the rate $P'$; "rising more slowly" means $P'$ is decreasing, so $P''<0$.`, concept: 'Second derivatives in language' },
    ],
  },
  'calc-u4-4-1': {
    terms: [['Units of a derivative', r`Units of $f$ per unit of $x$.`], ['Marginal', 'In economics, the derivative: the approximate change from one more unit.'], ['Sign of the derivative', 'Positive means increasing; negative means decreasing.']],
    ex: ['Writing a full interpretation', r`$W(t)$ is the volume of water (litres) in a reservoir $t$ days after 1 June. Interpret $W'(10)=-350$.`, r`On 11 June (day 10), the volume of water in the reservoir is decreasing at a rate of 350 litres per day. A full answer names the quantity, the time, the direction and the units.`],
    pf: [r`$f'(5)=3$ means $f(5)=3$.`, r`$f'(5)$ is a rate: at $x=5$, $f$ is changing by about 3 units per unit of $x$. It says nothing about the value of $f(5)$.`],
    x: ['Approximation from the derivative', r`$f'(a)$ also predicts change: $f(a+h)\approx f(a)+f'(a)h$. If 200 tickets sold at noon and sales are rising at 40 per hour, expect about 220 by 12:30. This is local linearity (4.6).`],
    steps: [
      [r`$C(x)$ is cost in euros for $x$ kg of coffee. What are the units of $C'(x)$?`, 'Output per input.', ['euros per kg', 'kg per euro', 'euros'], 'Rate of change of cost with respect to mass.'],
      [r`$T(t)$ is temperature in °C after $t$ hours; $T(3)=18$, $T'(3)=-2$. Estimate $T(3.5)$.`, r`$T(3)+T'(3)\cdot0.5$.`, 17, r`$18-1=17$ °C.`],
    ],
    qs: [
      { stem: r`$H(v)$ is fuel used (L/100 km) at speed $v$ km/h, and $H'(90)=0.08$. Estimate the change in fuel use if speed rises from 90 to 100 km/h.`, skill: 'application', num: 0.8, tol: 0.001, unit: 'L/100 km', sol: r`$0.08\times10=0.8$.`, concept: 'Using the derivative to estimate change' },
      { stem: r`$P(t)$ is a city's population (thousands) in year $t$. Which statement correctly interprets $P'(2020)=-1.5$?`, skill: 'transfer', opts: [['In 2020 the population was decreasing at about 1500 people per year', 'Correct.'], ['In 2020 the population was 1500', 'That is a value.'], ['The population fell by 1500 in total', 'A rate, not a total.'], ['The population will be negative', 'No.']], sol: 'Units are thousands per year; the sign gives direction.', concept: 'Interpreting the derivative' },
    ],
  },
  'calc-u4-4-2': {
    terms: [['Position $s(t)$', 'Location on a line relative to an origin.'], ['Velocity $v=s\'$', 'Signed rate of change of position.'], ['Speed', r`$|v|$: how fast, ignoring direction.`], ['Acceleration $a=v\'=s\'\'$', 'Rate of change of velocity.']],
    ex: ['Speeding up or slowing down?', r`$s(t)=t^3-6t^2+9t$. At $t=2$, is the particle speeding up or slowing down?`, r`$v=3t^2-12t+9$, so $v(2)=-3$. $a=6t-12$, so $a(2)=0$. Not yet decided; at $t=2.5$: $v=-3.75$, $a=3$: opposite signs, slowing down. At $t=1.5$: $v=-2.25$, $a=-3$: same sign, speeding up. So $t=2$ is where it switches from speeding up to slowing down.`],
    x: ['Total distance vs displacement', r`Displacement is $s(b)-s(a)$. Distance counts every metre travelled, so you must split the interval wherever $v$ changes sign. For $s=t^3-6t^2+9t$ on $[0,4]$: displacement is $4$, but distance is $|4-0|+|0-4|+|4-0|=12$.`],
    steps: [
      [r`$s(t)=t^2-4t$. When is the particle at rest?`, r`Solve $v=0$.`, 2, r`$v=2t-4=0\Rightarrow t=2$.`],
      [r`If $v(t)=-5$ and $a(t)=-2$, the particle is…`, 'Compare signs.', ['speeding up', 'slowing down', 'at rest'], 'Same signs: speed is increasing.'],
    ],
    qs: [
      { stem: r`$s(t)=2t^3-9t^2+12t$. Find the acceleration at the first time the particle is at rest.`, skill: 'application', num: -6, tol: 0, sol: r`$v=6t^2-18t+12=6(t-1)(t-2)$; first rest at $t=1$. $a=12t-18=-6$.`, concept: 'Motion analysis' },
      { stem: 'A car brakes while reversing (velocity negative). What is the sign of its acceleration?', skill: 'transfer', opts: [['Positive', 'Correct: slowing down needs $a$ opposite to $v$.'], ['Negative', 'That would speed it up in reverse.'], ['Zero', 'It is changing speed.'], ['Cannot tell', 'Braking means slowing, so the sign is known.']], sol: 'Slowing down means velocity and acceleration have opposite signs.', concept: 'Sign of acceleration' },
    ],
  },
  'calc-u4-4-3': {
    terms: [['Rate in context', 'A derivative interpreted with the quantities and units of a real situation.'], ['Relative rate', r`$\frac{f'(t)}{f(t)}$, the rate as a fraction of the current amount.`], ['Marginal cost/revenue', 'Derivative of cost or revenue with respect to quantity.']],
    ex: ['Rate of a chemical reaction', r`The concentration of a product is $C(t)=\frac{2t}{t+5}$ mol/L after $t$ s. Find and interpret $C'(5)$.`, r`$C'(t)=\frac{2(t+5)-2t}{(t+5)^2}=\frac{10}{(t+5)^2}$, so $C'(5)=0.1$. At 5 s the concentration is increasing at 0.1 mol/L per second.`],
    pf: [r`If $f'$ is decreasing, then $f$ is decreasing.`, r`$f'$ decreasing means $f$ is increasing more slowly (or decreasing faster). A population growing by fewer people each year is still growing.`],
    x: ['Relative growth rate', r`For $P=P_0e^{kt}$, $\frac{P'}{P}=k$ is constant: the hallmark of exponential growth. Comparing relative rates is how biologists compare growth of populations with very different sizes.`],
    steps: [
      [r`Cost $C(q)=500+4q+0.01q^2$. What is the marginal cost at $q=100$?`, r`$C'(q)=4+0.02q$.`, 6, 'Euros per unit.'],
      [r`$P'(t)/P(t)=0.03$ means…`, 'Relative rate.', ['the population grows 3% per unit time', 'the population grows by 0.03 people', 'the population is 3% of its maximum'], 'A relative rate is a percentage rate.'],
    ],
    qs: [
      { stem: r`Blood alcohol is $A(t)=0.2te^{-t}$ (g/L) after $t$ hours. Find $A'(2)$.`, skill: 'application', num: -0.0271, tol: 0.001, unit: 'g/L per hour', sol: r`$A'=0.2e^{-t}(1-t)$; at 2: $0.2e^{-2}(-1)\approx-0.027$.`, concept: 'Rates in applied contexts' },
      { stem: r`A company's profit $P(x)$ has $P'(500)=0$ and $P'>0$ just before, $P'<0$ just after. What should the manager conclude?`, skill: 'transfer', opts: [['Producing about 500 units maximises profit (locally)', 'Correct.'], ['Profit is zero at 500 units', '$P\'=0$, not $P=0$.'], ['Profit is falling at 500 units', 'It is at a turning point.'], ['Increase production beyond 500', 'Profit would fall.']], sol: 'A derivative changing from positive to negative marks a local maximum.', concept: 'Interpreting rates in decisions' },
    ],
  },
  'calc-u4-4-4': {
    terms: [['Related rates', 'Rates of change of quantities linked by an equation.'], ['Differentiate with respect to time', r`Apply $\frac{d}{dt}$ to every term, using the chain rule.`], ['Instant of interest', 'Substitute values only after differentiating.']],
    ex: ['Expanding ripple', r`A stone makes a circular ripple whose radius grows at 3 cm/s. How fast is the area growing when $r=10$ cm?`, r`$A=\pi r^2\Rightarrow\frac{dA}{dt}=2\pi r\frac{dr}{dt}=2\pi(10)(3)=60\pi\approx188$ cm²/s.`],
    pf: [r`Substitute the given values into the equation before differentiating.`, r`If you substitute $r=10$ first, $A=100\pi$ is a constant and its derivative is 0. Differentiate the general relationship, then substitute.`],
    x: ['Why rates are linked', r`If two quantities are tied by an equation for all time, their rates are tied by the derivative of that equation. Related rates is the chain rule applied with time as the hidden variable.`],
    steps: [
      [r`A square's side grows at 2 cm/s. How fast is its area growing when the side is 5 cm?`, r`$A=s^2$, $A'=2s\,s'$.`, 20, r`$2(5)(2)=20$ cm²/s.`],
      [r`Differentiate $x^2+y^2=z^2$ with respect to $t$.`, 'Chain rule on each term.', [r`$2xx'+2yy'=2zz'$`, r`$2x+2y=2z$`, r`$x'+y'=z'$`], 'Each term gets its own rate.'],
    ],
    qs: [
      { stem: r`The edge of a cube grows at 0.5 cm/s. How fast is the volume increasing when the edge is 4 cm?`, skill: 'application', num: 24, tol: 0, unit: 'cm³/s', sol: r`$V'=3s^2s'=3(16)(0.5)=24$.`, concept: 'Related rates' },
      { stem: 'Oil spreads in a circle. The area grows at a constant rate. What happens to the rate at which the radius grows?', skill: 'transfer', opts: [['It decreases as the radius gets larger', 'Correct: $r\'=\\frac{A\'}{2\\pi r}$.'], ['It stays constant', 'Only if $r$ were constant.'], ['It increases', 'Larger circles need more area per unit of radius.'], ['It is zero', 'The radius grows.']], sol: r`$\frac{dr}{dt}=\frac{1}{2\pi r}\frac{dA}{dt}$, which shrinks as $r$ grows.`, concept: 'Interpreting related rates' },
    ],
  },
  'calc-u4-4-5': {
    terms: [['Diagram and variables', 'Name every changing quantity with a letter; label constants with numbers.'], ['Similar triangles', 'Used to eliminate a variable, e.g. in cone and shadow problems.'], ['Sign of a rate', 'Decreasing quantities have negative rates.']],
    pf: [r`A ladder sliding down a wall has its top moving at the same speed as its bottom.`, r`From $x^2+y^2=L^2$: $xx'+yy'=0$, so $y'=-\frac xyx'$. When the top is low ($y$ small) it moves much faster than the bottom.`],
    x: ['Shadow problems', r`A 2 m person walks away from a 6 m lamp post. Similar triangles give the shadow length $s=\frac{x}{2}$ where $x$ is the distance from the post. The tip of the shadow is at $x+s=\frac32x$, so it moves 1.5 times as fast as the person, at every distance.`],
    steps: [
      [r`A 10 m ladder slides; the bottom moves out at 1 m/s. When the bottom is 6 m from the wall, how high is the top?`, 'Pythagoras.', 8, r`$\sqrt{100-36}=8$.`],
      [r`Using $xx'+yy'=0$ with $x=6$, $x'=1$, $y=8$, find $y'$.`, 'Solve for $y\'$.', -0.75, r`$6+8y'=0\Rightarrow y'=-0.75$ m/s.`],
    ],
    qs: [
      { stem: r`Water drains from a cone (point down) with height 10 m and radius 5 m. When the depth is 4 m the depth falls at 0.2 m/min. How fast is the volume decreasing? (Use $r=\frac h2$.)`, skill: 'application', num: 2.513, tol: 0.01, unit: 'm³/min', sol: r`$V=\frac{\pi}{12}h^3$, $V'=\frac\pi4h^2h'=\frac\pi4(16)(0.2)=0.8\pi\approx2.51$.`, concept: 'Related rates: cone' },
      { stem: r`Two cars leave a crossroads, one north at 60 km/h and one east at 80 km/h. How fast is the distance between them growing after 1 hour?`, skill: 'transfer', num: 100, tol: 0, unit: 'km/h', sol: r`$x=80$, $y=60$, $z=100$. $zz'=xx'+yy'=6400+3600\Rightarrow z'=100$.`, concept: 'Related rates with Pythagoras' },
    ],
  },
  'calc-u4-4-6': {
    terms: [['Local linearity', 'Zoomed in, a differentiable curve looks like its tangent line.'], ['Linearization', r`$L(x)=f(a)+f'(a)(x-a)$.`], ['Over/underestimate', 'Tangent lines lie above a concave-down curve (overestimate) and below a concave-up curve (underestimate).']],
    ex: ['Estimating a square root', r`Use a tangent line to estimate $\sqrt{4.1}$.`, r`$f(x)=\sqrt x$, $a=4$: $f(4)=2$, $f'(4)=\frac1{2\sqrt4}=\frac14$. $L(4.1)=2+\frac14(0.1)=2.025$. Since $\sqrt x$ is concave down, this is an overestimate (true value 2.0248).`],
    pf: ['A linearization gives good estimates for any $x$.', 'It is accurate only near $a$. The error grows roughly with $(x-a)^2$ and with the curvature $|f\'\'|$.'],
    x: ['Error and the second derivative', r`The error of the tangent-line estimate is about $\frac{f''(a)}{2}(x-a)^2$. This is the first hint of Taylor polynomials (Unit 10): adding that term gives a quadratic approximation.`],
    steps: [
      [r`Linearize $f(x)=x^3$ at $a=2$ and estimate $f(2.1)$.`, r`$L=8+12(x-2)$.`, 9.2, r`$8+1.2=9.2$ (true 9.261).`],
      [r`If $f''>0$ near $a$, the tangent-line estimate is…`, 'Concave up curves lie above their tangents.', ['an underestimate', 'an overestimate', 'exact'], 'The tangent lies below the curve.'],
    ],
    qs: [
      { stem: r`Use the tangent line to $\ln x$ at $x=1$ to estimate $\ln1.05$.`, skill: 'application', num: 0.05, tol: 0.0001, sol: r`$L(x)=0+1(x-1)$, so $L(1.05)=0.05$ (true 0.0488).`, concept: 'Linearization' },
      { stem: r`A tank's volume $V(t)$ is known at $t=10$ with $V'(10)=-4$ and $V''<0$. A student predicts $V(12)$ with the tangent line. Is the prediction too high or too low?`, skill: 'transfer', opts: [['Too high', 'Correct: concave down lies below its tangent.'], ['Too low', 'That is for concave up.'], ['Exact', 'Only if $V$ is linear.'], ['Cannot tell', 'Concavity decides.']], sol: 'When $V\'\'<0$ the curve bends below the tangent, so the tangent overestimates.', concept: 'Over- and underestimates' },
    ],
  },
  'calc-u4-4-7': {
    terms: [['Indeterminate form', r`$\frac00$ or $\frac{\infty}{\infty}$ (and others that can be rewritten into these).`], ["L'Hospital's rule", r`If $\frac fg\to\frac00$ or $\frac\infty\infty$, then $\lim\frac fg=\lim\frac{f'}{g'}$ (if the latter exists).`], ['Rewriting', r`Turn $0\cdot\infty$ into a quotient, and $1^\infty$, $0^0$, $\infty^0$ into a product with $\ln$.`]],
    ex: ['A 1-to-the-infinity limit', r`Find $\lim_{x\to\infty}\left(1+\frac3x\right)^x$.`, r`Let $y$ be the expression; $\ln y=x\ln(1+\frac3x)=\frac{\ln(1+3/x)}{1/x}\to\frac00$. L'Hospital: $\frac{\frac{-3/x^2}{1+3/x}}{-1/x^2}=\frac{3}{1+3/x}\to3$. So $y\to e^3$.`],
    x: ['Why it works', r`Near $c$, $f(x)\approx f'(c)(x-c)$ and $g(x)\approx g'(c)(x-c)$ when $f(c)=g(c)=0$. Their ratio is approximately $\frac{f'(c)}{g'(c)}$: two tangent lines through the same point. The proof uses the Cauchy mean value theorem.`],
    steps: [
      [r`Find $\lim_{x\to0}\frac{e^x-1}{\sin x}$.`, r`$\frac00$; differentiate top and bottom.`, 1, r`$\frac{e^0}{\cos0}=1$.`],
      [r`$\lim_{x\to\infty}\frac{\ln x}{x}$ is…`, r`$\frac\infty\infty$: L'Hospital.`, ['0', '1', r`$\infty$`], r`$\frac{1/x}{1}\to0$.`],
    ],
    qs: [
      { stem: r`Find $\lim_{x\to0^+}x\ln x$.`, skill: 'application', num: 0, tol: 0, sol: r`Rewrite $\frac{\ln x}{1/x}$ ($\frac{-\infty}{\infty}$): $\frac{1/x}{-1/x^2}=-x\to0$.`, concept: "L'Hospital with 0·∞" },
      { stem: r`A student applies L'Hospital to $\lim_{x\to1}\frac{x^2+1}{x+1}$ and gets $\frac{2x}{1}\to2$. What is wrong?`, skill: 'transfer', opts: [['The form is $\\frac22$, not indeterminate, so the rule does not apply; the limit is 1', 'Correct.'], ['Nothing', 'The answer 2 is wrong.'], ['They should differentiate the quotient', 'The rule differentiates top and bottom separately, but only for indeterminate forms.'], ['The limit does not exist', 'It is 1.']], sol: r`Direct substitution gives $\frac22=1$. Always check the form first.`, concept: "Conditions for L'Hospital" },
    ],
  },
  'calc-u5-5-1': {
    terms: [['Mean Value Theorem (MVT)', r`If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, some $c\in(a,b)$ has $f'(c)=\frac{f(b)-f(a)}{b-a}$.`], ["Rolle's theorem", r`The special case $f(a)=f(b)$: some $c$ has $f'(c)=0$.`], ['Hypotheses', 'The conditions that must be checked before using a theorem.']],
    ex: ['Finding the MVT point', r`For $f(x)=x^2$ on $[1,3]$, find $c$ guaranteed by the MVT.`, r`$f$ is a polynomial, so the hypotheses hold. Average rate $\frac{9-1}{2}=4$. $f'(c)=2c=4\Rightarrow c=2$.`],
    pf: [r`The MVT says the average rate equals the average of $f'$ at the endpoints.`, r`It says the instantaneous rate equals the average rate at some interior point. For $x^3$ on $[0,2]$, the average rate is 4, achieved at $c=\frac{2}{\sqrt3}$.`],
    x: ['Speed cameras', r`Average-speed cameras time a car between two points 10 km apart. If it took 5 minutes (120 km/h average), the MVT guarantees that at some instant the car was doing exactly 120 km/h, even if no camera saw it.`],
    steps: [
      [r`Does the MVT apply to $f(x)=|x|$ on $[-1,2]$?`, 'Check differentiability.', ['No: not differentiable at 0', 'Yes', 'No: not continuous'], 'The corner at 0 breaks the hypothesis.'],
      [r`$f(0)=2$, $f(4)=10$, $f$ differentiable. What value must $f'$ take somewhere in $(0,4)$?`, 'Average rate.', 2, r`$\frac{10-2}{4}=2$.`],
    ],
    qs: [
      { stem: r`For $f(x)=\sqrt x$ on $[0,4]$, find $c$ from the MVT.`, skill: 'application', num: 1, tol: 0, sol: r`Average rate $\frac{2-0}{4}=\frac12$; $\frac{1}{2\sqrt c}=\frac12\Rightarrow c=1$.`, concept: 'Mean Value Theorem' },
      { stem: r`A table shows a differentiable $T(t)$ with $T(2)=40$ and $T(6)=28$. Which claim is justified?`, skill: 'transfer', opts: [[r`$T'(c)=-3$ for some $c$ in $(2,6)$, by the MVT`, 'Correct.'], [r`$T'(4)=-3$`, 'The MVT does not say where.'], [r`$T$ is decreasing on $[2,6]$`, 'It may rise and fall.'], [r`$T(c)=34$ only at $c=4$`, 'IVT gives existence, not location.']], sol: r`$\frac{28-40}{4}=-3$.`, concept: 'MVT justifications' },
    ],
  },
  'calc-u5-5-2': {
    terms: [['Critical point', r`An interior $c$ where $f'(c)=0$ or $f'(c)$ is undefined.`], ['Local (relative) extremum', 'A highest or lowest value compared with nearby points.'], ['Global (absolute) extremum', 'The highest or lowest value on the whole domain or interval.'], ['Extreme Value Theorem', 'A continuous function on a closed interval has an absolute max and min.']],
    ex: ['Finding critical points', r`Find the critical points of $f(x)=x^{2/3}(x-5)$.`, r`$f=x^{5/3}-5x^{2/3}$, $f'=\frac53x^{2/3}-\frac{10}3x^{-1/3}=\frac{5(x-2)}{3x^{1/3}}$. Critical points: $x=2$ ($f'=0$) and $x=0$ ($f'$ undefined).`],
    pf: [r`Every critical point is a maximum or minimum.`, r`$f(x)=x^3$ has $f'(0)=0$, but 0 is neither: the graph flattens and keeps rising. Critical points are only candidates.`],
    x: ['Why EVT needs closed intervals', r`$f(x)=x$ on $(0,1)$ has no max or min: it gets as close to 1 as you like but never reaches it. $\frac1x$ on $[-1,1]$ fails because it is not continuous. Remove either hypothesis and extrema can vanish.`],
    steps: [
      [r`How many critical points does $f(x)=x^3-3x$ have?`, r`Solve $3x^2-3=0$.`, 2, r`$x=\pm1$.`],
      [r`Does EVT guarantee an absolute max for $f(x)=\frac{1}{x}$ on $[1,5]$?`, 'Check continuity and closed interval.', ['Yes', 'No: the interval is not closed', 'No: not continuous'], r`$\frac1x$ is continuous on $[1,5]$.`],
    ],
    qs: [
      { stem: r`Find the critical point of $f(x)=xe^{-x}$.`, skill: 'application', num: 1, tol: 0, sol: r`$f'=e^{-x}(1-x)=0\Rightarrow x=1$.`, concept: 'Critical points' },
      { stem: 'A company has profit data only for production levels strictly between 0 and 1000 units. Why might the EVT fail to guarantee a maximum profit?', skill: 'transfer', opts: [['The interval is open, so the supremum might occur at an excluded end', 'Correct.'], ['Profit is not a function', 'It is.'], ['EVT never applies to economics', 'It applies to any continuous function on a closed interval.'], ['Profit could be negative', 'Irrelevant.']], sol: 'EVT needs a closed interval.', concept: 'Hypotheses of EVT' },
    ],
  },
  'calc-u5-5-3': {
    terms: [['Increasing', r`$f'>0$ on an interval means $f$ is increasing there.`], ['Decreasing', r`$f'<0$ on an interval means $f$ is decreasing there.`], ['Sign chart', 'A number line marking critical points and the sign of $f\'$ between them.']],
    ex: ['A sign chart', r`Where is $f(x)=x^4-4x^3$ increasing?`, r`$f'=4x^3-12x^2=4x^2(x-3)$. Critical points 0 and 3. Test: $x=-1$: $f'<0$; $x=1$: $f'<0$; $x=4$: $f'>0$. So $f$ decreases on $(-\infty,3)$ and increases on $(3,\infty)$. The sign does not change at 0.`],
    pf: [r`If $f$ is increasing, $f'>0$ everywhere.`, r`$x^3$ is increasing everywhere, yet $f'(0)=0$. Isolated zeros of $f'$ are allowed.`],
    x: ['Why the sign rule is true', r`If $f'>0$ on $(a,b)$ and $x_1<x_2$, the MVT gives $f(x_2)-f(x_1)=f'(c)(x_2-x_1)>0$. So $f(x_2)>f(x_1)$: the MVT is the proof behind the sign chart.`],
    steps: [
      [r`$f'(x)=(x-1)(x+2)$. On which interval is $f$ decreasing?`, 'Where is the product negative?', [r`$(-2,1)$`, r`$(1,\infty)$`, r`$(-\infty,-2)$`], 'Between the roots the factors have opposite signs.'],
      [r`$f'(x)=x^2(x-5)$. At how many critical points does $f'$ change sign?`, 'Squares do not change sign.', 1, 'Only at $x=5$.'],
    ],
    qs: [
      { stem: r`On what interval is $f(x)=\ln x-x$ increasing? Give the right endpoint.`, skill: 'application', num: 1, tol: 0, sol: r`$f'=\frac1x-1>0\iff0<x<1$.`, concept: 'Intervals of increase' },
      { stem: r`The graph of $f'$ is below the axis on $(0,3)$ and above on $(3,7)$. Which describes $f$?`, skill: 'transfer', opts: [['$f$ decreases then increases, with a minimum at $x=3$', 'Correct.'], ['$f$ is negative then positive', 'Signs of $f\'$ do not give signs of $f$.'], ['$f$ has a maximum at 3', 'It is a minimum.'], ['$f$ is concave down', 'Concavity needs $f\'\'$.']], sol: 'Read increase/decrease from the sign of $f\'$.', concept: 'Reading f from the graph of f′' },
    ],
  },
  'calc-u5-5-4': {
    terms: [['First derivative test', r`At a critical point, if $f'$ changes $+\to-$ there is a local max; $-\to+$ a local min; no change, neither.`], ['Justification', 'A sentence stating the sign change of $f\'$ at the point.'], ['Critical value', 'The $x$-coordinate of a critical point.']],
    ex: ['Classifying with the first derivative test', r`Classify the critical points of $f(x)=x^3-12x$.`, r`$f'=3(x-2)(x+2)$. At $-2$: $f'$ goes $+\to-$, local max $f(-2)=16$. At $2$: $-\to+$, local min $f(2)=-16$.`],
    pf: [r`If $f'(c)=0$ and $f'(c+1)>0$, then $f$ has a minimum at $c$.`, 'You need the sign on both sides of $c$, close to $c$. Testing one far-away point on one side proves nothing.'],
    x: ['Endpoints are different', r`At an endpoint of a closed interval, a function can have a local extremum without $f'=0$. On $[0,2]$, $f(x)=x$ has a min at 0 and max at 2, where $f'=1$. The first derivative test is for interior critical points.`],
    steps: [
      [r`$f'$ is $+$ on $(-\infty,1)$ and $-$ on $(1,\infty)$. At $x=1$, $f$ has a…`, 'Rising then falling.', ['local maximum', 'local minimum', 'neither'], 'Sign change $+\\to-$.'],
      [r`$f'(x)=(x-2)^2(x+1)$. How many local extrema does $f$ have?`, 'Check sign changes.', 1, r`Only at $x=-1$ (a minimum); at 2, $f'$ stays positive.`],
    ],
    qs: [
      { stem: r`$f(x)=x^4-8x^2$. What is the local maximum value?`, skill: 'application', num: 0, tol: 0, sol: r`$f'=4x(x^2-4)$; signs $-,+,-,+$ give a local max at $x=0$, $f(0)=0$.`, concept: 'First derivative test' },
      { stem: r`A free-response asks you to justify a relative minimum at $x=3$. Which answer earns credit?`, skill: 'transfer', opts: [[r`"$f'$ changes from negative to positive at $x=3$"`, 'Correct.'], [r`"$f'(3)=0$"`, 'Not sufficient.'], [r`"The graph looks like a valley"`, 'Not a justification.'], [r`"$f(3)$ is the smallest value"`, 'That is the claim, not the reason.']], sol: 'Name the derivative, the sign change and the point.', concept: 'Justifying extrema' },
    ],
  },
  'calc-u5-5-5': {
    terms: [['Candidates test (closed interval method)', 'Evaluate $f$ at critical points and endpoints; the largest is the absolute max, the smallest the absolute min.'], ['Candidate', 'A critical point inside the interval or an endpoint.'], ['Absolute extremum', 'The overall highest or lowest value on the interval.']],
    ex: ['Absolute extrema on a closed interval', r`Find the absolute extrema of $f(x)=x^3-3x^2+1$ on $[-1,4]$.`, r`$f'=3x(x-2)$: critical points 0, 2. Values: $f(-1)=-3$, $f(0)=1$, $f(2)=-3$, $f(4)=17$. Absolute max 17 at $x=4$; absolute min $-3$ at $x=-1$ and $x=2$.`],
    pf: ['The absolute maximum must occur at a critical point.', 'It may occur at an endpoint, as in the example. Always include endpoints in the table.'],
    x: ['Only one critical point', r`On an open interval, if $f$ has only one critical point and it is a local max, it must be the absolute max (otherwise $f$ would need another turning point). This "single critical point" argument justifies many optimisation answers.`],
    steps: [
      [r`List the candidates for $f(x)=x^2-4x$ on $[0,5]$.`, r`Critical point $x=2$ plus endpoints.`, [r`$0, 2, 5$`, r`$2$ only`, r`$0, 5$`], 'Critical points inside the interval, plus both ends.'],
      [r`What is the absolute max of $x^2-4x$ on $[0,5]$?`, r`$f(0)=0$, $f(2)=-4$, $f(5)=5$.`, 5, 'The largest value, at $x=5$.'],
    ],
    qs: [
      { stem: r`Find the absolute minimum of $f(x)=x+\frac4x$ on $[1,4]$.`, skill: 'application', num: 4, tol: 0, sol: r`$f'=1-\frac4{x^2}=0\Rightarrow x=2$. $f(1)=5$, $f(2)=4$, $f(4)=5$.`, concept: 'Candidates test' },
      { stem: r`A reservoir's volume (from a differentiable model) on $0\le t\le12$ has critical points at $t=3$ and $t=8$. Which values must you compare to find the time of greatest volume?`, skill: 'transfer', opts: [[r`$V(0), V(3), V(8), V(12)$`, 'Correct.'], [r`$V(3)$ and $V(8)$ only`, 'Endpoints may win.'], [r`$V'(3)$ and $V'(8)$`, 'Those are both zero.'], [r`$V(12)$ only`, 'Not necessarily.']], sol: 'Critical points and endpoints.', concept: 'Candidates test in context' },
    ],
  },
  'calc-u5-5-6': {
    terms: [['Concave up', r`$f'$ increasing; $f''>0$; curve bends upward like a cup.`], ['Concave down', r`$f'$ decreasing; $f''<0$; curve bends like a cap.`], ['Point of inflection', 'A point where $f$ is continuous and concavity changes.']],
    ex: ['Finding inflection points', r`Find the inflection points of $f(x)=x^4-6x^2$.`, r`$f''=12x^2-12=12(x-1)(x+1)$. Signs: $+$ on $(-\infty,-1)$, $-$ on $(-1,1)$, $+$ on $(1,\infty)$. Concavity changes at $x=\pm1$: inflection points $(\pm1,-5)$.`],
    pf: [r`If $f''(c)=0$, then $c$ is an inflection point.`, r`$f=x^4$ has $f''(0)=0$, but $f''\ge0$ on both sides: no change of concavity, so no inflection.`],
    x: ['Diminishing returns', r`An inflection point on an S-shaped curve is where growth is fastest. In a logistic population it occurs at half the carrying capacity; in a learning curve it is when new practice starts paying off less.`],
    steps: [
      [r`$f''(x)=6x-12$. Where is $f$ concave up?`, r`Solve $6x-12>0$.`, [r`$x>2$`, r`$x<2$`, 'everywhere'], r`$f''>0$ for $x>2$.`],
      [r`At what $x$ does $f(x)=x^3-6x^2+5$ have an inflection point?`, r`$f''=6x-12$.`, 2, 'Concavity changes sign at $x=2$.'],
    ],
    qs: [
      { stem: r`Find the $x$-coordinate of the inflection point of $f(x)=xe^{-x}$.`, skill: 'application', num: 2, tol: 0, sol: r`$f''=e^{-x}(x-2)$ changes sign at $x=2$.`, concept: 'Inflection points' },
      { stem: r`The graph of $f'$ is increasing on $(0,4)$ and decreasing on $(4,9)$. What happens at $x=4$ on the graph of $f$?`, skill: 'transfer', opts: [['An inflection point: concave up changes to concave down', 'Correct.'], ['A local maximum', 'That needs $f\'$ to change sign.'], ['A local minimum', 'No.'], ['A discontinuity', 'No evidence.']], sol: 'Extrema of $f\'$ are inflection points of $f$.', concept: 'Concavity from f′' },
    ],
  },
  'calc-u5-5-7': {
    terms: [['Second derivative test', r`If $f'(c)=0$ and $f''(c)>0$: local min; $f''(c)<0$: local max; $f''(c)=0$: inconclusive.`], ['Inconclusive', 'The test gives no answer; use the first derivative test instead.'], ['Concavity at a critical point', 'Concave up at a flat point means a valley; concave down means a peak.']],
    ex: ['Using the second derivative test', r`Classify the critical points of $f(x)=2x^3-3x^2-12x$.`, r`$f'=6(x-2)(x+1)$, $f''=12x-6$. $f''(2)=18>0$: local min at 2. $f''(-1)=-18<0$: local max at $-1$.`],
    pf: [r`If $f''(c)=0$ at a critical point, there is no extremum.`, r`The test is inconclusive. $x^4$ has $f''(0)=0$ and a minimum at 0; $x^3$ has $f''(0)=0$ and no extremum.`],
    x: ['Single critical point and absolute extrema', r`If a continuous function has exactly one critical point on an interval and the second derivative test shows a local min there, it is the absolute min on that interval. This is the standard justification in optimisation.`],
    steps: [
      [r`$f'(3)=0$ and $f''(3)=-2$. What is at $x=3$?`, 'Concave down at a flat point.', ['local maximum', 'local minimum', 'inflection point'], 'A peak.'],
      [r`$f(x)=x^4$: what is $f''(0)$?`, r`$f''=12x^2$.`, 0, 'Inconclusive; the first derivative test shows a minimum.'],
    ],
    qs: [
      { stem: r`For $f(x)=x\ln x$, the critical point is $x=e^{-1}$. What is $f''(e^{-1})$?`, skill: 'application', num: 2.7183, tol: 0.001, sol: r`$f''=\frac1x=e\approx2.718>0$: a local min.`, concept: 'Second derivative test' },
      { stem: r`A cost model has $C'(50)=0$ and $C''(50)=0.4$. What should the manager conclude about producing 50 units?`, skill: 'transfer', opts: [['Cost is at a local minimum there', 'Correct.'], ['Cost is at a local maximum', 'Concave up means minimum.'], ['Cost is zero there', 'No.'], ['Nothing can be concluded', 'The test is decisive here.']], sol: r`$C'=0$, $C''>0$: local min.`, concept: 'Second derivative test in context' },
    ],
  },
  'calc-u5-5-8': {
    terms: [['Graph of $f\'$', 'Its height is the slope of $f$; its zeros are critical points of $f$.'], ['Graph of $f\'\'$', 'Its sign gives concavity of $f$.'], ['Feature matching', 'Max/min of $f$ ↔ zeros of $f\'$ with sign change; inflections of $f$ ↔ extrema of $f\'$.']],
    ex: ['Sketching f′ from f', r`$f$ rises to a peak at $x=1$, falls to a valley at $x=4$, then rises; it is steepest downhill at $x=2.5$. Sketch $f'$.`, r`$f'$ is positive before 1, zero at 1, negative on $(1,4)$ with its lowest point at 2.5, zero at 4, positive after. So $f'$ looks like an upward parabola with roots 1 and 4 and vertex at 2.5.`],
    pf: ['If $f\'$ is negative, the graph of $f$ is below the $x$-axis.', 'The sign of $f\'$ tells whether $f$ is going up or down, not where it is. A function can be decreasing and positive.'],
    x: ['Antiderivative sketching', r`Going the other way, from $f'$ to $f$, you also need one value of $f$, because all antiderivatives differ by a constant. With $f(0)$ known, the graph of $f'$ tells the shape and the starting point fixes the height.`],
    steps: [
      [r`$f'$ crosses the axis from negative to positive at $x=-2$. What does $f$ do there?`, 'First derivative test.', ['local minimum', 'local maximum', 'inflection'], 'Decreasing then increasing.'],
      [r`$f'$ has a maximum at $x=5$. What is at $x=5$ on $f$?`, r`$f''$ changes sign there.`, ['an inflection point', 'a local max', 'a zero'], r`Extrema of $f'$ are inflections of $f$.`],
    ],
    qs: [
      { stem: r`The graph of $f'$ is a line through $(0,-4)$ and $(2,0)$. At what $x$ does $f$ have a local minimum?`, skill: 'application', num: 2, tol: 0, sol: r`$f'$ changes from $-$ to $+$ at $x=2$.`, concept: 'Extrema from the derivative' },
      { stem: 'A speed–time graph of a cyclist peaks at 12 s. On the distance–time graph, what happens at 12 s?', skill: 'transfer', opts: [['The distance graph has an inflection point: steepest there', 'Correct.'], ['Distance is at a maximum', 'Distance keeps increasing.'], ['Distance is zero', 'No.'], ['The cyclist stops', 'Speed is at its maximum.']], sol: 'Speed is the derivative of distance; its maximum is where distance changes concavity.', concept: 'Connecting graphs of f and f′' },
    ],
  },
  'calc-u5-5-9': {
    terms: [['Increasing at an increasing rate', r`$f'>0$ and $f''>0$.`], ['Increasing at a decreasing rate', r`$f'>0$ and $f''<0$.`], ['Decreasing at an increasing rate', r`$f'<0$ and $f''<0$ (getting steeper downwards).`]],
    ex: ['Reading a table of signs', r`At $x=3$: $f(3)=5$, $f'(3)=-2$, $f''(3)=1$. Describe the graph near 3.`, r`The point $(3,5)$; the graph is falling (slope $-2$) and concave up, so it is decreasing at a decreasing rate: getting less steep, like the left side of a valley.`],
    pf: ['"Decreasing at a decreasing rate" means $f\'\'<0$.', r`It is ambiguous, but the AP convention uses "rate" for the size of change: $f'<0$ and $|f'|$ shrinking, which means $f''>0$. State $f'$ and $f''$ separately to avoid confusion.`],
    x: ['Higher-order reasoning', r`Knowing $f(a)$, $f'(a)$ and $f''(a)$ is enough to write the quadratic approximation $f(a)+f'(a)(x-a)+\frac{f''(a)}2(x-a)^2$. That is why these three numbers describe the local shape so well.`],
    steps: [
      [r`$f'(2)>0$ and $f''(2)<0$. Near $x=2$, $f$ is…`, 'Rising but bending down.', ['increasing at a decreasing rate', 'decreasing at a decreasing rate', 'increasing at an increasing rate'], 'Slope positive but shrinking.'],
      [r`$f(1)=4$, $f'(1)=3$, $f''(1)=2$. Using $f(1)+f'(1)h+\frac{f''(1)}2h^2$, estimate $f(1.2)$.`, r`$h=0.2$.`, 4.64, r`$4+0.6+0.04=4.64$.`],
    ],
    qs: [
      { stem: r`A particle's velocity is $v(t)=t^2-6t$. On $(3,6)$ is the speed increasing or decreasing?`, skill: 'application', opts: [['Decreasing: $v<0$ and $a>0$', 'Correct.'], ['Increasing: $a>0$', 'Speed depends on both signs.'], ['Increasing: $v<0$', 'Check $a$.'], ['Constant', 'No.']], sol: r`$v<0$ on $(0,6)$, $a=2t-6>0$ for $t>3$: opposite signs, slowing down.`, concept: 'Connecting f, f′ and f″' },
      { stem: 'A news headline says "unemployment is falling, and the fall is accelerating". With $U(t)$ the unemployment rate, which is true?', skill: 'transfer', opts: [[r`$U'<0$ and $U''<0$`, 'Correct: falling faster and faster.'], [r`$U'<0$ and $U''>0$`, 'That is falling more slowly.'], [r`$U'>0$ and $U''<0$`, 'Not falling.'], [r`$U''=0$`, 'It is changing.']], sol: 'An accelerating fall: negative slope getting more negative.', concept: 'Language of rates' },
    ],
  },
  'calc-u5-5-10': {
    terms: [['Objective function', 'The quantity to maximise or minimise.'], ['Constraint', 'An equation linking the variables, used to reduce to one variable.'], ['Feasible domain', 'The values of the variable that make physical sense.']],
    ex: ['Setting up a fencing problem', r`A farmer has 200 m of fence to enclose a rectangle along a river (no fence on the river side). Set up the area as a function of one variable.`, r`Let $x$ be the two sides perpendicular to the river and $y$ the side parallel. Constraint: $2x+y=200$, so $y=200-2x$. Objective: $A=xy=x(200-2x)$, with domain $0<x<100$.`],
    pf: ['Once you find where $f\'=0$, the problem is finished.', r`You must check it is the max (or min) you want, using the first or second derivative test or the candidates test, and answer the question asked (often a dimension or a value, with units).`],
    x: ['Optimisation in nature', r`Honeybees build hexagonal cells, which enclose the most area for a given wall length among shapes that tile the plane. Soap films minimise surface area. Many natural forms solve optimisation problems.`],
    steps: [
      [r`For $A=x(200-2x)$, find the critical point.`, r`$A'=200-4x$.`, 50, r`$x=50$ m.`],
      [r`With $x=50$, what is the maximum area?`, r`$y=200-100=100$.`, 5000, '50 × 100 = 5000 m².'],
    ],
    qs: [
      { stem: r`Two non-negative numbers add to 20. What is the largest possible product?`, skill: 'application', num: 100, tol: 0, sol: r`$P=x(20-x)$, $P'=20-2x=0\Rightarrow x=10$; $P=100$.`, concept: 'Setting up an optimisation' },
      { stem: 'A can must hold 500 cm³. To minimise the metal used, what is the objective function and what is the constraint?', skill: 'transfer', opts: [['Minimise surface area $2\\pi r^2+2\\pi rh$ subject to $\\pi r^2h=500$', 'Correct.'], ['Minimise volume subject to fixed area', 'Reversed.'], ['Maximise $h$', 'Not the goal.'], ['Minimise $r$ only', 'That ignores the height.']], sol: 'Metal ~ surface area; volume is fixed.', concept: 'Objective and constraint' },
    ],
  },
  'calc-u5-5-11': {
    terms: [['Justification', 'An argument (derivative test, candidates test) that the critical point gives the required extremum.'], ['Endpoint check', 'Comparing with the ends of the feasible domain.'], ['Answer in context', 'The requested quantity with units.']],
    pf: ['A critical point found in an optimisation problem is automatically the maximum.', 'It could be a minimum or neither. For the box problem, $V\'=0$ at two points; only one is in the domain and gives a max.'],
    x: ['Minimising time with Snell’s law', r`A lifeguard runs on sand at speed $v_1$ and swims at $v_2$. Minimising total time gives $\frac{\sin\theta_1}{v_1}=\frac{\sin\theta_2}{v_2}$, the same law that governs light bending at a surface. Light "chooses" the fastest path (Fermat's principle).`],
    steps: [
      [r`An open box is made from a 12 × 12 cm sheet by cutting squares of side $x$. Its volume is $V=x(12-2x)^2$. What is the feasible domain?`, 'Side lengths must be positive.', [r`$0<x<6$`, r`$0<x<12$`, r`$x>0$`], r`$12-2x>0$.`],
      [r`$V'=(12-2x)(12-6x)$. Which critical point is in the domain?`, 'Solve each factor.', 2, r`$x=2$ (since $x=6$ gives no box).`],
    ],
    qs: [
      { stem: r`Find the point on $y=\sqrt x$ closest to $(3,0)$. Give its $x$-coordinate.`, skill: 'application', num: 2.5, tol: 0.001, sol: r`$D^2=(x-3)^2+x$; derivative $2(x-3)+1=0\Rightarrow x=2.5$.`, concept: 'Distance optimisation' },
      { stem: r`A student finds that $A'(x)=0$ at $x=4$ for an area function on $(0,10)$ and writes "max at $x=4$". What is missing?`, skill: 'transfer', opts: [['A justification, e.g. $A\'$ changes from positive to negative at 4', 'Correct.'], ['The value of $A\'(4)$', 'It is 0.'], ['Nothing', 'A justification is required.'], ['A graph', 'A graph alone does not justify.']], sol: 'State the derivative test that confirms the max.', concept: 'Justifying an optimum' },
    ],
  },
  'calc-u5-5-12': {
    terms: [['Horizontal tangent', r`$\frac{dy}{dx}=0$: numerator of the implicit derivative is 0 (denominator nonzero).`], ['Vertical tangent', r`$\frac{dy}{dx}$ undefined: denominator 0 (numerator nonzero).`], ['Implicit curve', 'The set of points satisfying an equation in $x$ and $y$.']],
    ex: ['Tangents on an ellipse', r`For $x^2+xy+y^2=3$, find points with horizontal tangents.`, r`$2x+y+(x+2y)y'=0\Rightarrow y'=-\frac{2x+y}{x+2y}$. Horizontal: $y=-2x$. Substitute: $x^2-2x^2+4x^2=3\Rightarrow x=\pm1$. Points $(1,-2)$ and $(-1,2)$.`],
    pf: [r`If $\frac{dy}{dx}=\frac00$ at a point, the tangent is vertical.`, r`$\frac00$ is not enough information: the curve may have a cusp, a self-crossing or a smooth tangent. Investigate further.`],
    x: ['Curves that are not functions', r`Implicit curves such as the folium of Descartes $x^3+y^3=3xy$ loop back on themselves. At the origin two branches cross, and $\frac{dy}{dx}=\frac00$ because there are two tangent directions.`],
    steps: [
      [r`For $x^2+y^2=9$, where are the vertical tangents?`, r`$y'=-\frac xy$; denominator zero.`, [r`$(\pm3,0)$`, r`$(0,\pm3)$`, 'nowhere'], r`$y=0$ gives $x=\pm3$.`],
      [r`For $y^2=x^3-3x$, $\frac{dy}{dx}=\frac{3x^2-3}{2y}$. At how many $x$-values can there be horizontal tangents?`, r`Numerator zero: $x=\pm1$. Check the curve exists there.`, 1, r`At $x=1$, $y^2=-2$: no points. Only $x=-1$ ($y=\pm\sqrt2$).`],
    ],
    qs: [
      { stem: r`For $xy^2=4$, find $\frac{dy}{dx}$ at $(1,2)$.`, skill: 'application', num: -1, tol: 0, sol: r`$y^2+2xyy'=0\Rightarrow y'=-\frac{y}{2x}=-1$.`, concept: 'Implicit slopes' },
      { stem: r`A curve has $\frac{dy}{dx}=\frac{x-2}{y+1}$. A particle moves along it and reaches the point $(2,5)$. What is true there?`, skill: 'transfer', opts: [['The tangent is horizontal', 'Correct: numerator 0, denominator 6.'], ['The tangent is vertical', 'The denominator is not 0.'], ['The curve has a cusp', 'No evidence.'], ['The slope is undefined', 'It is 0.']], sol: r`$\frac{0}{6}=0$.`, concept: 'Horizontal and vertical tangents' },
    ],
  },
};

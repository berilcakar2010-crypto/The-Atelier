import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Real Analysis Unit 3: limits and continuity. */
export const raC: NoteSpec[] = [
  {
    id: 'ra-u3-3-1',
    title: 'ε–δ Limits',
    core: r`Let $f$ be defined near $c$ (not necessarily at $c$). Then $\lim_{x\to c}f(x)=L$ means
$$\forall\varepsilon>0\ \exists\delta>0:\ 0<|x-c|<\delta\ \Rightarrow\ |f(x)-L|<\varepsilon.$$
The value $f(c)$, if any, plays no role.

**Finding δ.** Bound $|f(x)-L|$ by a multiple of $|x-c|$.
- Linear: for $f(x)=3x+1$ at $c=2$, $|f(x)-7|=3|x-2|$, so $\delta=\varepsilon/3$ works, and no larger δ does.
- Quadratic: for $x^2$ at $c=3$, $|x^2-9|=|x+3||x-3|$. Restricting to $|x-3|<1$ gives $|x+3|<7$, so $\delta=\min(1,\varepsilon/7)$ works. The largest δ that works for a given ε solves $(3+\delta)^2-9=\varepsilon$.

**Sequential criterion.** $\lim_{x\to c}f(x)=L$ if and only if $f(x_n)\to L$ for every sequence $x_n\to c$ with $x_n\ne c$. Two sequences giving different limits show that no limit exists; for $\sin(1/x)$ at $0$, take $x_n=1/(2\pi n)$ and $x_n=1/(2\pi n+\pi/2)$.

Important limits: $\frac{\sin x}x\to1$, $\frac{1-\cos x}{x^2}\to\frac12$, and $x\sin\frac1x\to0$ by squeezing between $\pm|x|$.`,
    terms: [
      ['Limit of a function', r`$f(x)\to L$ as $x\to c$: for every ε some δ works.`],
      ['Punctured neighbourhood', r`$0<|x-c|<\delta$, which excludes $c$ itself.`],
      ['Sequential criterion', 'f(x) → L if and only if f(xₙ) → L for every sequence xₙ → c.'],
      ['One-sided limit', 'A limit using only x > c or only x < c.'],
    ],
    math: [
      [r`0<|x-c|<\delta\Rightarrow|f(x)-L|<\varepsilon`, 'The ε–δ definition.'],
      [r`\lim_{x\to0}\frac{\sin x}x=1,\qquad\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12`, 'Two standard limits.'],
    ],
    example: {
      title: 'Removing a hole',
      q: r`Find $\lim_{x\to2}\frac{x^2-4}{x-2}$.`,
      a: r`For $x\ne2$ the fraction equals $x+2$, which tends to 4. The function is undefined at 2, but the limit exists.`,
    },
    pitfall: [r`“The limit at $c$ is $f(c)$.”`, r`Only for continuous functions. The limit ignores $f(c)$ entirely.`],
    extension: ['Quantifiers in practice', 'Engineering tolerances follow the same logic: a customer names an output tolerance ε, and the factory must find an input tolerance δ that guarantees it.'],
    checks: [
      { p: r`What is $\lim_{x\to2}\frac{x^2-4}{x-2}$?`, hint: 'Factor.', num: 4, tol: 0, why: r`$x+2\to4$.` },
      { p: r`For $f(x)=3x+1$ at $c=2$ and $\varepsilon=0.03$, what is the largest δ that works?`, hint: r`$|f(x)-7|=3|x-2|$.`, num: 0.01, tol: 0, why: r`$\varepsilon/3$.` },
    ],
    qs: [
      nq('application', r`What is $\lim_{x\to0}\frac{\sin x}x$?`, 1, 0, 'Standard limit (squeeze with cos x ≤ sin x / x ≤ 1).', 'Standard limits'),
      nq('application', r`For $x^2$ at $c=3$ and $\varepsilon=0.07$, what is the largest δ that works? (four decimals)`, 0.0116, 0.0001, r`$(3+\delta)^2-9=0.07$ gives $\delta=\sqrt{9.07}-3\approx0.01164$; the left side is less restrictive.`, 'Finding δ'),
      nq('application', r`What is $\lim_{x\to0}\frac{1-\cos x}{x^2}$?`, 0.5, 0, r`$1-\cos x=2\sin^2(x/2)$.`, 'Standard limits'),
      mc('concept', 'Why does the definition of a limit use 0 < |x − c| rather than |x − c| < δ alone?', [
        ['So that the value of f at c (or its absence) does not matter', 'Correct.'],
        ['Because δ must be positive', 'That is a separate requirement.'],
        ['To make limits unique', 'Uniqueness comes from the Hausdorff property of ℝ.'],
        ['It makes no difference', 'It matters for functions undefined or altered at c.'],
      ], 'Limits look near c, not at c.', 'Definition of limit'),
      mc('transfer', 'A machine part must be within 0.07 mm² of its target area 9 mm² (a square of side 3 mm). How precisely must the side be cut?', [
        ['Within about 0.0116 mm of 3 mm', 'Correct: this is the δ for ε = 0.07.'],
        ['Within 0.07 mm', 'That ignores the factor 2·3 in the derivative.'],
        ['Within 0.0233 mm', 'Too generous by a factor of two.'],
        ['Exactly 3 mm', 'A tolerance exists.'],
      ], 'Output tolerance ε gives input tolerance δ.', 'ε–δ in practice'),
      mc('interpretation', r`Along $x_n=\frac1{2\pi n}$, $\sin(1/x_n)\to0$; along $x_n=\frac1{2\pi n+\pi/2}$, it tends to 1. What follows?`, [
        [r`$\lim_{x\to0}\sin(1/x)$ does not exist`, 'Correct: the sequential criterion fails.'],
        ['The limit is 1/2', 'Averaging is not allowed.'],
        ['The limit is 0', 'Another sequence gives 1.'],
        ['The function is undefined', 'It is defined for x ≠ 0.'],
      ], 'Different limits along sequences mean no limit.', 'Sequential criterion'),
    ],
  },
  {
    id: 'ra-u3-3-2',
    title: 'Continuity',
    core: r`$f$ is **continuous at $c$** if $\lim_{x\to c}f(x)=f(c)$; equivalently, for every $\varepsilon>0$ some $\delta>0$ gives $|f(x)-f(c)|<\varepsilon$ whenever $|x-c|<\delta$. Equivalently again, $x_n\to c$ implies $f(x_n)\to f(c)$.

Sums, products, quotients (where the denominator is non-zero) and compositions of continuous functions are continuous; so polynomials, $\sin$, $\cos$, $e^x$ and their combinations are continuous wherever defined.

**Kinds of discontinuity:**
- **removable**: the limit exists but differs from $f(c)$ or $f(c)$ is undefined, as for $\frac{x^2-1}{x-1}$ at $1$ (define $f(1)=2$);
- **jump**: one-sided limits exist but differ, as for $\lfloor x\rfloor$ at every integer;
- **essential**: worse, as for $\sin(1/x)$ at $0$.

Strange examples:
- $x\sin(1/x)$ with value $0$ at $0$ is continuous everywhere;
- **Thomae’s function**, $f(p/q)=1/q$ in lowest terms and $f(x)=0$ for irrational $x$, is continuous at every irrational and discontinuous at every rational;
- the **Dirichlet function** (1 on rationals, 0 on irrationals) is continuous nowhere.`,
    terms: [
      ['Continuous at c', r`$\lim_{x\to c}f(x)=f(c)$.`],
      ['Removable discontinuity', 'A point where redefining one value makes f continuous.'],
      ['Jump discontinuity', 'A point where the one-sided limits exist but differ.'],
      ['Thomae’s function', '1/q at p/q in lowest terms, 0 at irrationals.'],
    ],
    math: [
      [r`\forall\varepsilon\ \exists\delta:\ |x-c|<\delta\Rightarrow|f(x)-f(c)|<\varepsilon`, 'Continuity at c.'],
      [r`T\big(\tfrac pq\big)=\tfrac1q,\qquad T(x)=0\ (x\notin\mathbb Q)`, 'Thomae’s function.'],
    ],
    example: {
      title: 'Thomae at an irrational',
      q: r`Why is Thomae’s function continuous at $\sqrt2$?`,
      a: r`Given $\varepsilon$, only finitely many rationals near $\sqrt2$ have denominator $q\le1/\varepsilon$. Choose δ to avoid them all; then every $x$ within δ has $|T(x)-T(\sqrt2)|=T(x)<\varepsilon$, since $T(\sqrt2)=0$.`,
    },
    pitfall: [r`“A function continuous at every point of a dense set is continuous everywhere.”`, r`Thomae’s function is continuous at every irrational (a dense set) but discontinuous at every rational.`],
    extension: ['Continuity and measurement', 'Continuity is what makes approximate inputs useful: if f is continuous, an input measured to enough accuracy gives the output to any required accuracy.'],
    checks: [
      { p: r`What value at $x=1$ makes $\frac{x^2-1}{x-1}$ continuous?`, hint: 'Factor.', num: 2, tol: 0, why: r`$x+1\to2$.` },
      { p: r`What is Thomae’s function at $\frac38$?`, hint: 'Lowest terms.', num: 0.125, tol: 0, why: r`$\frac18$.` },
    ],
    qs: [
      nq('application', r`How many discontinuities does $\lfloor x\rfloor$ have in the open interval $(0,3.5)$?`, 3, 0, 'At 1, 2 and 3.', 'Jump discontinuities'),
      nq('application', r`What is $x\sin(1/x)$ at $x=2/\pi$? (three decimals)`, 0.637, 0.001, r`$\frac2\pi\sin\frac\pi2=\frac2\pi$.`, 'Evaluating continuous functions'),
      nq('application', r`What is Thomae’s function at $0.35$?`, 0.05, 0, r`$0.35=\frac7{20}$, so $\frac1{20}$.`, 'Thomae’s function'),
      mc('concept', r`Which statement is equivalent to continuity of $f$ at $c$?`, [
        [r`For every sequence $x_n\to c$, $f(x_n)\to f(c)$`, 'Correct: the sequential criterion.'],
        [r`$f(c)$ is defined`, 'Necessary but not sufficient.'],
        [r`$\lim_{x\to c}f(x)$ exists`, 'It must also equal f(c).'],
        [r`$f$ is differentiable at $c$`, 'Stronger, not equivalent.'],
      ], 'Continuity preserves limits of sequences.', 'Sequential continuity'),
      mc('transfer', 'A thermostat switches the heater fully on below 20 °C and fully off above. As a function of temperature, what kind of discontinuity does the heater power have at 20 °C?', [
        ['A jump discontinuity', 'Correct: the one-sided limits differ.'],
        ['A removable discontinuity', 'The one-sided limits are not equal.'],
        ['An essential discontinuity', 'The one-sided limits exist.'],
        ['None: it is continuous', 'It jumps.'],
      ], 'Switches create jumps.', 'Kinds of discontinuity'),
      mc('interpretation', 'Thomae’s function is continuous at irrationals and discontinuous at rationals. Could some function be continuous exactly at the rationals?', [
        ['No: a theorem says the points of continuity always form a countable intersection of open sets, which ℚ is not', 'Correct (a consequence of the Baire category theorem).'],
        ['Yes: swap the roles in Thomae’s definition', 'That does not produce such a function.'],
        ['Yes: the Dirichlet function', 'It is continuous nowhere.'],
        ['It depends on the definition of continuity', 'The definition is fixed.'],
      ], 'Points of continuity have a structure.', 'Strange continuity sets'),
    ],
  },
  {
    id: 'ra-u3-3-3',
    title: 'Intermediate and Extreme Value Theorems',
    core: r`For a continuous function $f$ on a **closed bounded interval** $[a,b]$:

**Intermediate value theorem (IVT).** $f$ takes every value between $f(a)$ and $f(b)$. In particular, if $f(a)$ and $f(b)$ have opposite signs, $f$ has a zero in $(a,b)$.

**Extreme value theorem (EVT).** $f$ attains a maximum and a minimum on $[a,b]$.

Both rely on completeness: the IVT through the supremum of $\{x:f(x)<0\}$ or bisection, the EVT through Bolzano–Weierstrass. Both fail on $\mathbb Q$, and the EVT fails on open intervals ($f(x)=x$ on $(0,1)$ has no maximum) and for discontinuous functions.

Uses:
- **bisection**: halve the interval, keep the half where the sign changes; after $n$ steps the root is located within $(b-a)/2^n$. For $x^5+x-1$ on $[0,1]$ the root is about $0.7549$;
- counting roots: $x^3-3x+1$ changes sign three times ($f(-2)<0<f(0)$, $f(1)<0<f(2)$), so it has three real roots;
- every polynomial of odd degree has a real root;
- maxima: $x(4-x)$ on $[0,4]$ peaks at 4; $xe^{-x}$ on $[0,5]$ peaks at $1/e$.`,
    terms: [
      ['Intermediate value theorem', 'A continuous function on [a, b] takes every value between f(a) and f(b).'],
      ['Extreme value theorem', 'A continuous function on [a, b] attains its maximum and minimum.'],
      ['Bisection method', 'Locating a root by repeatedly halving an interval where f changes sign.'],
      ['Closed bounded interval', '[a, b], the setting where both theorems hold.'],
    ],
    math: [
      [r`f(a)<0<f(b)\ \Rightarrow\ \exists c\in(a,b):\ f(c)=0`, 'The IVT as a root finder.'],
      [r`\text{width after }n\text{ bisections}=\frac{b-a}{2^n}`, 'Bisection accuracy.'],
    ],
    example: {
      title: 'Counting roots',
      q: r`How many real roots does $x^3-3x+1$ have?`,
      a: r`$f(-2)=-1$, $f(0)=1$, $f(1)=-1$, $f(2)=3$: three sign changes, so at least three roots by the IVT, and a cubic has at most three.`,
    },
    pitfall: [r`“A continuous function on $(0,1)$ has a maximum.”`, r`$f(x)=x$ on $(0,1)$ has supremum 1 but no maximum. The EVT needs a closed bounded interval.`],
    extension: ['The wobbly table', 'A square table with equal legs on a continuous floor can always be made level by rotating it: the IVT applied to the rocking as the table turns through 90° guarantees a balanced position.'],
    checks: [
      { p: r`What is the real root of $x^5+x-1$? (three decimals)`, hint: r`Bisect $[0,1]$.`, num: 0.755, tol: 0.001, why: r`About $0.7549$.` },
      { p: r`What is the maximum of $x(4-x)$ on $[0,4]$?`, hint: 'At the vertex.', num: 4, tol: 0, why: r`At $x=2$.` },
    ],
    qs: [
      nq('application', r`How many real roots does $x^3-3x+1$ have?`, 3, 0, 'Three sign changes.', 'Counting roots'),
      nq('application', r`What is the maximum of $xe^{-x}$ on $[0,5]$? (three decimals)`, 0.368, 0.001, r`At $x=1$: $1/e$.`, 'Extreme values'),
      nq('application', 'How many bisection steps reduce an interval of length 1 to below 10⁻⁶?', 20, 0, r`$2^{-20}\approx9.5\times10^{-7}$, while $2^{-19}\approx1.9\times10^{-6}$.`, 'Bisection'),
      mc('concept', 'Why does the intermediate value theorem fail on ℚ?', [
        ['x² − 2 changes sign on [1, 2] ∩ ℚ but has no rational zero', 'Correct: ℚ is not complete.'],
        ['Polynomials are not continuous on ℚ', 'They are.'],
        ['ℚ has no intervals', 'It has intervals of rationals.'],
        ['It does not fail', 'It does.'],
      ], 'The IVT needs completeness.', 'IVT and completeness'),
      mc('transfer', 'A hiker walks up a mountain path from 8 am to 4 pm one day, and down the same path from 8 am to 4 pm the next. Must there be a time of day at which the hiker is at the same spot on both days?', [
        ['Yes: apply the IVT to the difference of the two positions', 'Correct.'],
        ['Only if the speeds are equal', 'No condition on speed is needed.'],
        ['No', 'The IVT guarantees it.'],
        ['Only if the path is straight', 'The shape of the path does not matter.'],
      ], 'A sign change of a continuous difference.', 'IVT puzzles'),
      mc('interpretation', 'A continuous function on [0, 1] satisfies f(0) = f(1). What does the extreme value theorem guarantee?', [
        ['A maximum and a minimum on [0, 1], at least one of which, if f is not constant, is inside (0, 1)', 'Correct.'],
        ['That f is constant', 'Not at all.'],
        ['That the maximum is at an endpoint', 'Not necessarily.'],
        ['Nothing', 'It guarantees extremes.'],
      ], 'Extremes exist; with equal end values one is interior.', 'EVT'),
    ],
  },
  {
    id: 'ra-u3-3-4',
    title: 'Uniform Continuity',
    core: r`$f$ is **uniformly continuous** on a set $D$ if one δ works for all points at once:
$$\forall\varepsilon>0\ \exists\delta>0\ \forall x,y\in D:\ |x-y|<\delta\Rightarrow|f(x)-f(y)|<\varepsilon.$$
Ordinary continuity lets δ depend on the point; uniform continuity does not.

Examples:
- **Lipschitz** functions, with $|f(x)-f(y)|\le K|x-y|$, are uniformly continuous with $\delta=\varepsilon/K$: $5x$ ($K=5$), $\sin x$ ($K=1$, by the mean value theorem);
- $\sqrt x$ on $[0,\infty)$ is uniformly continuous ($\delta=\varepsilon^2$) though not Lipschitz near 0;
- $x^2$ is uniformly continuous on $[0,10]$ ($|x^2-y^2|\le20|x-y|$) but not on $\mathbb R$;
- $\frac1x$ on $(0,1)$ is not: near $0$ the δ needed shrinks to zero. At $x=0.1$ with $\varepsilon=1$, points to the left must stay within about $0.0091$.

**Heine–Cantor theorem.** A continuous function on a closed bounded interval is uniformly continuous. This is what makes the Riemann integral of a continuous function exist (topic 5.2).

Uniform continuity on a bounded interval implies $f$ is bounded and extends continuously to the endpoints; $\frac1x$ and $\sin\frac1x$ on $(0,1)$ fail this test.`,
    terms: [
      ['Uniform continuity', 'Continuity with one δ for every point.'],
      ['Lipschitz function', r`$|f(x)-f(y)|\le K|x-y|$ for a constant $K$.`],
      ['Heine–Cantor theorem', 'Continuous on [a, b] implies uniformly continuous there.'],
      ['Modulus of continuity', 'How large |f(x) − f(y)| can be when |x − y| < δ.'],
    ],
    math: [
      [r`\forall\varepsilon\ \exists\delta\ \forall x,y:\ |x-y|<\delta\Rightarrow|f(x)-f(y)|<\varepsilon`, 'Uniform continuity.'],
      [r`|f(x)-f(y)|\le K|x-y|\Rightarrow\delta=\varepsilon/K`, 'Lipschitz functions.'],
    ],
    example: {
      title: 'The square root',
      q: r`Show $\sqrt x$ is uniformly continuous on $[0,\infty)$.`,
      a: r`$|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$, so $\delta=\varepsilon^2$ works everywhere. For $\varepsilon=0.1$, $\delta=0.01$.`,
    },
    pitfall: [r`“Continuous on a bounded interval implies uniformly continuous.”`, r`The interval must be closed: $\frac1x$ on $(0,1)$ is continuous but not uniformly continuous.`],
    extension: ['Numerical tables', 'Uniform continuity is what lets a single step size work across a whole table of function values: for a uniformly continuous function, a fine enough grid gives the same accuracy everywhere.'],
    checks: [
      { p: r`For $f(x)=5x$ and $\varepsilon=0.1$, what δ works everywhere?`, hint: r`$\delta=\varepsilon/K$.`, num: 0.02, tol: 0, why: r`$0.1/5$.` },
      { p: r`For $\sqrt x$ with $\varepsilon=0.1$, what is $\delta=\varepsilon^2$?`, hint: 'Square.', num: 0.01, tol: 0, why: r`$0.1^2$.` },
    ],
    qs: [
      nq('application', 'What is the smallest Lipschitz constant of sin x on ℝ?', 1, 0, r`$|\sin x-\sin y|\le|x-y|$, with ratio approaching 1 near 0.`, 'Lipschitz constants'),
      nq('application', r`For $x^2$ on $[0,10]$, the bound $|x^2-y^2|\le20|x-y|$ gives which δ for $\varepsilon=1$?`, 0.05, 0, r`$\varepsilon/20$.`, 'Uniform continuity on an interval'),
      nq('application', r`For $\frac1x$ at $x=0.1$ and $\varepsilon=1$, how far to the left can $y$ go while $\frac1y-\frac1x<1$? (four decimals)`, 0.0091, 0.0001, r`$\frac1y=11$ at $y=\frac1{11}$, so $0.1-\frac1{11}\approx0.00909$.`, 'Failure of uniform continuity'),
      mc('concept', 'What is the difference between continuity and uniform continuity on a set?', [
        ['In uniform continuity one δ works for every point; in continuity δ may depend on the point', 'Correct.'],
        ['Uniform continuity requires differentiability', 'It does not.'],
        ['There is no difference on ℝ', 'x² is continuous but not uniformly continuous on ℝ.'],
        ['Uniform continuity means f is constant', 'No.'],
      ], 'The order of “for all x” and “there exists δ”.', 'Uniform continuity'),
      mc('transfer', 'A digital camera samples brightness on a fixed grid. Why does a fine enough grid capture any continuous image on a closed rectangle to a given accuracy?', [
        ['A continuous function on a closed bounded set is uniformly continuous, so one grid spacing works everywhere', 'Correct: Heine–Cantor.'],
        ['Because images are differentiable', 'Not needed.'],
        ['Because the camera averages pixels', 'Averaging is not the reason.'],
        ['It does not', 'Uniform continuity guarantees it.'],
      ], 'Heine–Cantor.', 'Applications'),
      mc('interpretation', 'For f(x) = 1/x on (0, 1), the δ needed for ε = 1 shrinks to 0 as x approaches 0. What does this show?', [
        ['f is not uniformly continuous on (0, 1)', 'Correct.'],
        ['f is not continuous', 'It is continuous on (0, 1).'],
        ['f is Lipschitz', 'It is not.'],
        ['Nothing', 'It rules out a single δ.'],
      ], 'No single δ works.', 'Failure of uniform continuity'),
    ],
  },
];

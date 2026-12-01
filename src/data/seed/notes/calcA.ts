import type { NoteSpec } from './build';

const r = String.raw;

/** AP Calculus BC: prerequisites and Units 1–4. */
export const calcA: NoteSpec[] = [
  /* ---------------- Unit 0: Prerequisites ---------------- */
  {
    id: 'calc-u0-functions',
    title: 'Functions and Their Representations',
    core: r`A **function** assigns exactly one output to each input in its **domain**. The same function can be shown four ways: a formula, a table, a graph, or a verbal description. Calculus constantly moves between them, so practise translating.

- **Vertical line test**: a graph is a function of $x$ if no vertical line meets it twice.
- **Composition** $(f\circ g)(x)=f(g(x))$: apply $g$ first, then $f$.
- **Inverse** $f^{-1}$ undoes $f$; it exists when $f$ is one-to-one (passes the horizontal line test). Its graph is the reflection of $f$ in $y=x$.
- **Transformations**: $f(x-h)+k$ shifts right $h$ and up $k$; $a\,f(x)$ stretches vertically; $f(bx)$ compresses horizontally by $b$.`,
    terms: [
      ['Domain / range', 'The set of allowed inputs / the set of outputs actually produced.'],
      ['Even / odd', 'Even: f(−x) = f(x), symmetric about the y-axis. Odd: f(−x) = −f(x), symmetric about the origin.'],
    ],
    example: { title: 'Composition', q: r`If $f(x)=x^2+1$ and $g(x)=3x-2$, find $f(g(1))$ and $g(f(1))$.`, a: r`$g(1)=1$, so $f(g(1))=f(1)=2$. $f(1)=2$, so $g(f(1))=g(2)=4$. Order matters.` },
    checks: [{ p: r`If $f(x)=2x+5$, what is $f^{-1}(11)$?`, hint: 'Solve 2x + 5 = 11.', num: 3, tol: 0, why: 'f(3) = 11, so f⁻¹(11) = 3.' }],
  },
  {
    id: 'calc-u0-algebra',
    title: 'Algebraic Manipulation',
    core: r`Most calculus mistakes are algebra mistakes. The moves you will use constantly:

- **Factoring**: common factor, difference of squares $a^2-b^2=(a-b)(a+b)$, trinomials, and $a^3-b^3=(a-b)(a^2+ab+b^2)$.
- **Rationalising**: multiply by the conjugate, e.g. $\dfrac{\sqrt{x}-2}{x-4}\cdot\dfrac{\sqrt{x}+2}{\sqrt{x}+2}=\dfrac{1}{\sqrt{x}+2}$.
- **Exponent laws**: $x^a x^b=x^{a+b}$, $(x^a)^b=x^{ab}$, $x^{-a}=1/x^a$, $x^{1/n}=\sqrt[n]{x}$. Rewrite roots and fractions as powers before differentiating.
- **Combining fractions** over a common denominator, and **completing the square**: $x^2+bx=(x+\tfrac b2)^2-\tfrac{b^2}{4}$.`,
    pitfall: [r`$\sqrt{a^2+b^2}=a+b$ and $(a+b)^2=a^2+b^2$.`, r`Neither is true. Powers and roots distribute over products, not sums: $(a+b)^2=a^2+2ab+b^2$.`],
    checks: [{ p: r`Write $\dfrac{1}{x\sqrt{x}}$ as $x^k$. What is $k$?`, hint: r`$x\sqrt x = x^{1}x^{1/2}$.`, num: -1.5, tol: 0.001, why: r`$x\cdot x^{1/2}=x^{3/2}$, so its reciprocal is $x^{-3/2}$.` }],
    qs: [
      {
        stem: r`Simplify $\dfrac{x^2-9}{x-3}$ for $x\neq 3$.`,
        opts: [[r`$x+3$`, 'Correct: difference of squares.'], [r`$x-3$`, 'Check the factorisation.'], [r`$x^2-3$`, 'You cannot cancel term by term.'], ['$1$', 'Only the common factor cancels.']],
        sol: r`$x^2-9=(x-3)(x+3)$; cancel $x-3$ to get $x+3$.`,
        concept: 'Factor, then cancel common factors',
      },
    ],
  },
  {
    id: 'calc-u0-explog',
    title: 'Exponential and Logarithmic Functions',
    core: r`An **exponential** $f(x)=a\,b^x$ ($b>0$, $b\neq1$) grows by a constant *factor* $b$ for each unit step in $x$. The natural base $e\approx2.71828$ is the one whose graph has slope 1 at $x=0$.

The **logarithm** is the inverse: $\log_b y = x \iff b^x=y$. $\ln$ means $\log_e$.

Laws: $\ln(xy)=\ln x+\ln y$, $\ln(x/y)=\ln x-\ln y$, $\ln(x^k)=k\ln x$, $\ln e=1$, $\ln1=0$, and $e^{\ln x}=x$ for $x>0$. Domain of $\ln x$ is $x>0$.

To solve $b^x=c$, take logs: $x=\ln c/\ln b$.`,
    math: [[r`\log_b x=\frac{\ln x}{\ln b}`, 'change of base']],
    checks: [{ p: r`Solve $e^{2x}=9$. Give $x$ to 3 d.p.`, hint: 'Take ln of both sides.', num: 1.0986, tol: 0.002, why: r`$2x=\ln 9$, $x=\ln 3\approx1.099$.` }],
    qs: [
      {
        stem: r`Which equals $\ln(8)-\ln(2)$?`,
        opts: [[r`$\ln 4$`, 'Correct: ln(8/2).'], [r`$\ln 6$`, 'Subtraction of logs is division, not subtraction.'], [r`$\dfrac{\ln 8}{\ln 2}$`, 'That is log₂ 8 = 3.'], ['$4$', 'Missing the ln.']],
        sol: r`$\ln a-\ln b=\ln(a/b)=\ln 4$.`,
        concept: 'Quotient law of logarithms',
      },
    ],
  },
  {
    id: 'calc-u0-trig',
    title: 'Trigonometric Functions and the Unit Circle',
    core: r`On the **unit circle**, the point at angle $\theta$ (radians, measured anticlockwise from the positive $x$-axis) is $(\cos\theta,\sin\theta)$. Calculus always uses **radians**: $\pi$ rad $=180^\circ$.

Key values: $\sin\frac\pi6=\frac12$, $\sin\frac\pi4=\frac{\sqrt2}{2}$, $\sin\frac\pi3=\frac{\sqrt3}{2}$, and cosines in the reverse order. $\tan\theta=\sin\theta/\cos\theta$, $\sec=1/\cos$, $\csc=1/\sin$, $\cot=1/\tan$.

Identities you need: $\sin^2\theta+\cos^2\theta=1$, $1+\tan^2\theta=\sec^2\theta$, $\sin2\theta=2\sin\theta\cos\theta$, $\cos2\theta=\cos^2\theta-\sin^2\theta=1-2\sin^2\theta$.

$\sin$ and $\cos$ have period $2\pi$; $\tan$ has period $\pi$.`,
    checks: [{ p: r`What is $\cos\left(\frac{2\pi}{3}\right)$?`, hint: 'Second quadrant, reference angle π/3.', num: -0.5, tol: 0.001, why: 'Reference angle π/3 gives 1/2; cosine is negative in quadrant II.' }],
    qs: [
      {
        stem: r`Which identity is correct?`,
        opts: [[r`$1+\tan^2\theta=\sec^2\theta$`, 'Correct: divide sin²+cos²=1 by cos².'], [r`$1+\sec^2\theta=\tan^2\theta$`, 'The terms are swapped.'], [r`$\sin2\theta=2\sin\theta$`, 'sin 2θ = 2 sin θ cos θ.'], [r`$\cos^2\theta-\sin^2\theta=1$`, 'That is cos 2θ, not 1.']],
        sol: r`Divide $\sin^2\theta+\cos^2\theta=1$ by $\cos^2\theta$.`,
        concept: 'Pythagorean identities',
      },
    ],
  },

  /* ---------------- Unit 1: Limits and Continuity ---------------- */
  {
    id: 'calc-u1-1-1',
    title: 'Can Change Occur at an Instant?',
    core: r`Average rate of change over an interval is easy: $\dfrac{f(b)-f(a)}{b-a}$, the slope of a **secant line**. But "speed at exactly 3 seconds" uses an interval of length zero, which gives $0/0$.

Calculus resolves this with **limits**: shrink the interval and see what value the average rates approach. That limiting value is the instantaneous rate of change, the slope of the **tangent line**. Limits are the foundation of both derivatives (instantaneous rates) and integrals (accumulation of infinitely many small pieces).`,
    example: { title: 'Shrinking intervals', q: r`For $s(t)=t^2$, compute the average rate on $[3,3+h]$ for $h=0.1, 0.01, 0.001$.`, a: r`$\frac{(3+h)^2-9}{h}=6+h$: 6.1, 6.01, 6.001. The values approach 6, the instantaneous rate at $t=3$.` },
    checks: [{ p: r`Average rate of change of $f(x)=x^3$ on $[1,3]$?`, hint: '(f(3) − f(1)) / 2', num: 13, tol: 0, why: '(27 − 1)/2 = 13.' }],
    qs: [
      {
        stem: 'Why can\'t instantaneous speed be computed directly as distance ÷ time at one instant?',
        opts: [['Both the distance and time intervals are zero, giving 0/0', 'Correct.'], ['Speed is always constant', 'Not in general.'], ['Time cannot be measured precisely', 'The issue is mathematical, not measurement.'], ['Distance is undefined at an instant', 'Position is defined; the change is zero.']],
        sol: 'At a single instant Δs = 0 and Δt = 0. Limits let us find the value the ratio approaches.',
        concept: 'Instantaneous rate as a limit',
      },
    ],
  },
  {
    id: 'calc-u1-limits',
    title: 'Defining Limits and Using Limit Notation',
    core: r`$\displaystyle\lim_{x\to c} f(x)=L$ means $f(x)$ can be made as close to $L$ as we like by taking $x$ close enough to $c$ (but not equal to $c$). The value $f(c)$ itself is irrelevant; it may not even exist.

**One-sided limits**: $\lim_{x\to c^-}$ (from the left) and $\lim_{x\to c^+}$ (from the right). The two-sided limit exists **only if both one-sided limits exist and are equal**.

A limit can fail to exist because of a jump (one-sided limits differ), unbounded behaviour (vertical asymptote), or oscillation (e.g. $\sin(1/x)$ near 0).`,
    terms: [['Limit', 'The value a function approaches as the input approaches a point, regardless of the value at that point.']],
    pitfall: [r`If $f(c)$ is undefined, the limit at $c$ does not exist.`, r`The limit depends only on nearby values. $\frac{x^2-1}{x-1}$ is undefined at 1, but its limit there is 2.`],
    checks: [{ p: r`$f(x)=x+1$ for $x<2$ and $f(x)=5-x$ for $x\geq2$. Does $\lim_{x\to2}f(x)$ exist? Enter it (or 0 if not).`, hint: 'Compute each side.', num: 3, tol: 0, why: 'Left: 3. Right: 3. Equal, so the limit is 3.' }],
  },
  {
    id: 'calc-u1-1-3',
    title: 'Estimating Limit Values from Graphs',
    core: r`To read $\lim_{x\to c}f(x)$ from a graph, trace the curve toward $x=c$ from each side and note the $y$-value it heads toward. Ignore any filled dot exactly at $x=c$; it gives $f(c)$, not the limit.

- An **open circle** at $(c,L)$ with the curve approaching it: the limit is $L$ even though $f(c)\neq L$ or is undefined.
- A **jump**: left and right heights differ, so the two-sided limit does not exist.
- A **vertical asymptote**: the curve heads to $\pm\infty$; we write $\lim=\infty$ to describe the behaviour, but the limit does not exist as a number.`,
    checks: [{
      p: 'A graph approaches height 4 from both sides of x = 1, but there is a filled dot at (1, 7). What is the limit as x → 1?',
      hint: 'The dot is the function value.',
      choices: ['4', '7', 'Does not exist', '5.5'],
      correct: 0,
      why: 'The limit is where the curve heads (4); f(1) = 7 is a different question.',
    }],
    qs: [
      {
        stem: 'On a graph, the curve approaches y = 2 from the left of x = 3 and y = −1 from the right. Which is true?',
        opts: [['lim x→3 f(x) does not exist', 'Correct: the one-sided limits differ.'], ['lim x→3 f(x) = 2', 'That is only the left-hand limit.'], ['lim x→3 f(x) = 0.5', 'Limits are not averaged.'], ['lim x→3 f(x) = −1', 'That is only the right-hand limit.']],
        sol: 'Left-hand limit 2, right-hand limit −1: unequal, so the two-sided limit does not exist.',
        concept: 'Two-sided limits need matching one-sided limits',
      },
    ],
  },
  {
    id: 'calc-u1-1-4',
    title: 'Estimating Limit Values from Tables',
    core: r`A table of values at inputs closer and closer to $c$ (from both sides) suggests the limit. Look at the trend in the outputs, not one entry.

Caution: tables only *suggest*. A pattern can mislead if the inputs are not close enough, or if the function oscillates. Always check both sides, and confirm algebraically when possible.`,
    example: { title: 'A famous limit', q: r`Estimate $\lim_{x\to0}\frac{\sin x}{x}$ from $x=\pm0.1,\pm0.01$.`, a: r`$\sin(0.1)/0.1\approx0.99833$, $\sin(0.01)/0.01\approx0.99998$ (the function is even, so the negative side matches). The limit appears to be 1, which is correct.` },
    checks: [{ p: r`$x$: 1.9, 1.99, 2.01, 2.1 give $g(x)$: 4.61, 4.96, 5.04, 5.41. Estimate $\lim_{x\to2}g(x)$.`, hint: 'Both sides are closing in on one value.', num: 5, tol: 0.05, why: 'From the left: 4.61 → 4.96; from the right: 5.41 → 5.04. Both approach 5.' }],
    qs: [
      {
        stem: r`Using $x=1.999$ and $x=2.001$, estimate $\lim_{x\to2}\dfrac{x^2-4}{x-2}$.`,
        skill: 'application',
        num: 4,
        tol: 0.01,
        sol: 'At 1.999 the value is 3.999; at 2.001 it is 4.001. The limit is 4 (algebraically, x + 2 → 4).',
        concept: 'Numerical estimation of limits',
      },
    ],
  },
  {
    id: 'calc-u1-1-5',
    title: 'Limits Using Algebraic Properties',
    core: r`If $\lim f=L$ and $\lim g=M$ (both at $x\to c$), then the limit of a sum, difference, product, constant multiple, or quotient is the sum, difference, product, constant multiple or quotient of the limits (quotient needs $M\neq0$). Also $\lim [f]^n=L^n$.

Consequence: for polynomials, rational functions (where the denominator is nonzero), roots, exponentials, logs and trig functions on their domains, **direct substitution works**: $\lim_{x\to c}f(x)=f(c)$.`,
    checks: [{ p: r`If $\lim_{x\to2}f=3$ and $\lim_{x\to2}g=-1$, find $\lim_{x\to2}\,[2f(x)-f(x)g(x)]$.`, hint: 'Apply the limit laws term by term.', num: 9, tol: 0, why: '2·3 − 3·(−1) = 6 + 3 = 9.' }],
    qs: [
      {
        stem: r`Evaluate $\lim_{x\to3}(x^2-2x+4)$.`,
        skill: 'application',
        num: 7,
        tol: 0,
        sol: 'Polynomial, so substitute: 9 − 6 + 4 = 7.',
        concept: 'Direct substitution for continuous functions',
      },
    ],
  },
  {
    id: 'calc-u1-1-6',
    title: 'Limits Using Algebraic Manipulation',
    core: r`When direct substitution gives the **indeterminate form** $\frac00$, the limit may still exist. Rewrite the expression so the troublesome factor cancels, then substitute:

- **Factor and cancel**: $\frac{x^2-x-6}{x-3}=\frac{(x-3)(x+2)}{x-3}=x+2\to5$.
- **Multiply by the conjugate** for roots.
- **Combine fractions** for complex fractions such as $\frac{\frac1x-\frac12}{x-2}$.

Cancelling is legal because the limit ignores the single point $x=c$.`,
    example: { title: 'Conjugate', q: r`$\lim_{x\to0}\frac{\sqrt{x+9}-3}{x}$`, a: r`Multiply by $\frac{\sqrt{x+9}+3}{\sqrt{x+9}+3}$: $\frac{x}{x(\sqrt{x+9}+3)}=\frac{1}{\sqrt{x+9}+3}\to\frac16$.` },
    checks: [{ p: r`$\lim_{x\to-1}\dfrac{x^2-1}{x+1}$`, hint: 'Difference of squares.', num: -2, tol: 0, why: '(x−1)(x+1)/(x+1) = x − 1 → −2.' }],
    qs: [
      {
        stem: r`Evaluate $\lim_{x\to2}\dfrac{\frac1x-\frac12}{x-2}$.`,
        skill: 'application',
        num: -0.25,
        tol: 0.001,
        sol: r`Numerator $=\frac{2-x}{2x}$, so the expression is $\frac{-1}{2x}\to-\frac14$.`,
        concept: 'Simplify complex fractions before substituting',
      },
    ],
  },
  {
    id: 'calc-u1-1-7',
    title: 'Selecting Procedures for Limits',
    core: r`A decision path for $\lim_{x\to c}f(x)$:

1. **Substitute.** A real number? Done (if $f$ is continuous there).
2. **$\frac{\text{nonzero}}{0}$**: vertical asymptote. Check signs on each side; the limit is $\pm\infty$ or does not exist.
3. **$\frac00$**: indeterminate. Factor, rationalise, combine fractions, use a known limit such as $\frac{\sin x}{x}\to1$, or (later) L'Hospital's rule.
4. **Piecewise** functions at a boundary: compute each one-sided limit.
5. Bounded but messy (e.g. $x^2\sin\frac1x$): try the squeeze theorem.`,
    checks: [{
      p: r`Substituting $x=4$ into $\dfrac{x+1}{x-4}$ gives:`,
      hint: 'Numerator 5, denominator 0.',
      choices: ['Nonzero over zero: an asymptote, limit is not a finite number', 'Indeterminate 0/0: factor', 'The limit is 0', 'The limit is 5'],
      correct: 0,
      why: '5/0 signals unbounded behaviour; from the right it is +∞ and from the left −∞.',
    }],
    qs: [
      {
        stem: r`Evaluate $\lim_{x\to0}\dfrac{\sin(3x)}{x}$.`,
        skill: 'application',
        num: 3,
        tol: 0,
        sol: r`$\frac{\sin 3x}{x}=3\cdot\frac{\sin 3x}{3x}\to3\cdot1=3$.`,
        concept: 'Use the known limit sin u / u → 1',
      },
    ],
  },
  {
    id: 'calc-u1-1-8',
    title: 'The Squeeze Theorem',
    core: r`If $g(x)\le f(x)\le h(x)$ near $c$, and $\lim g=\lim h=L$, then $\lim f=L$ as well. The function is trapped.

Classic use: $\lim_{x\to0}x^2\sin\frac1x$. Since $-1\le\sin\frac1x\le1$, we have $-x^2\le x^2\sin\frac1x\le x^2$, and both bounds go to 0. So the limit is 0.

The theorem also proves $\lim_{x\to0}\frac{\sin x}{x}=1$ from the geometric inequality $\cos x\le\frac{\sin x}{x}\le1$.`,
    checks: [{ p: r`If $3-x^2\le f(x)\le 3+x^2$ for all $x$, find $\lim_{x\to0}f(x)$.`, hint: 'Both bounds at x = 0.', num: 3, tol: 0, why: 'Both bounds approach 3.' }],
    qs: [
      {
        stem: r`What is $\lim_{x\to0}x\cos\left(\frac1x\right)$?`,
        opts: [['0', 'Correct: −|x| ≤ x cos(1/x) ≤ |x|.'], ['1', 'cos(1/x) oscillates; it does not approach 1.'], ['Does not exist', 'The oscillation is squeezed to zero.'], ['∞', 'The function is bounded by |x|.']],
        sol: r`$|x\cos(1/x)|\le|x|\to0$, so by the squeeze theorem the limit is 0.`,
        concept: 'Squeeze theorem with bounded oscillation',
      },
    ],
  },
  {
    id: 'calc-u1-1-9',
    title: 'Connecting Representations of Limits',
    core: r`A limit can be found from a graph, a table, a formula, or a verbal description, and the AP exam expects you to translate between them. A table suggests a value; a graph shows one-sided behaviour; algebra confirms it. When representations seem to disagree, check whether the table's inputs were close enough, or whether the graph hides a hole or jump at that exact point.`,
    checks: [{
      p: r`A table suggests $\lim_{x\to1}f(x)=2$; the formula is $f(x)=\frac{x^2+x-2}{x-1}$. What is the true limit?`,
      hint: 'Factor the numerator.',
      choices: ['3', '2', '0', 'Does not exist'],
      correct: 0,
      why: '(x+2)(x−1)/(x−1) = x + 2 → 3. A table with inputs too far from 1 can mislead.',
    }],
    qs: [
      {
        stem: 'Which representation can PROVE that a limit equals a particular value?',
        opts: [['Algebraic simplification of the formula', 'Correct: tables and graphs only suggest.'], ['A table with inputs near c', 'Tables can mislead.'], ['A graphing-calculator picture', 'Graphs can hide holes or rapid oscillation.'], ['Any single function value near c', 'One value says little.']],
        sol: 'Analytic methods (limit laws, algebra, squeeze theorem) establish the value; numerical and graphical methods estimate it.',
        concept: 'Estimate versus proof',
      },
    ],
  },
  {
    id: 'calc-u1-1-10',
    title: 'Types of Discontinuities',
    core: r`Three kinds of discontinuity:

- **Removable** (a hole): $\lim_{x\to c}f$ exists, but $f(c)$ is undefined or different. E.g. $\frac{x^2-4}{x-2}$ at 2.
- **Jump**: both one-sided limits exist but differ. Common in piecewise functions.
- **Infinite** (asymptotic): at least one one-sided limit is $\pm\infty$. E.g. $\frac1x$ at 0.

A rational function has a removable discontinuity where a factor cancels, and a vertical asymptote where the denominator is zero after cancelling.`,
    checks: [{
      p: r`$f(x)=\dfrac{(x-1)(x+3)}{(x-1)(x-2)}$. What happens at $x=1$?`,
      hint: 'Does the factor cancel?',
      choices: ['Removable discontinuity', 'Vertical asymptote', 'Jump discontinuity', 'Continuous'],
      correct: 0,
      why: 'x − 1 cancels, leaving a hole at x = 1. At x = 2 there is a vertical asymptote.',
    }],
    qs: [
      {
        stem: 'A piecewise function has lim from the left = 5 and lim from the right = 2 at x = 0. The discontinuity is',
        opts: [['A jump', 'Correct.'], ['Removable', 'The two-sided limit does not exist.'], ['Infinite', 'Both sides are finite.'], ['Not a discontinuity', 'The limit does not exist, so f is not continuous.']],
        sol: 'Finite but unequal one-sided limits: jump discontinuity.',
        concept: 'Classifying discontinuities',
      },
    ],
  },
  {
    id: 'calc-u1-1-11',
    title: 'Defining Continuity at a Point',
    core: r`$f$ is **continuous at $c$** when all three hold:

1. $f(c)$ is defined;
2. $\lim_{x\to c}f(x)$ exists;
3. $\lim_{x\to c}f(x)=f(c)$.

If any fails, $f$ is discontinuous at $c$. On the AP exam, justify continuity by explicitly checking all three conditions.`,
    math: [[r`\lim_{x\to c}f(x)=f(c)`, 'the one-line definition']],
    checks: [{ p: r`$f(x)=kx+1$ for $x<2$, $f(x)=x^2$ for $x\ge2$. What $k$ makes $f$ continuous at 2?`, hint: 'Match the one-sided limits: 2k + 1 = 4.', num: 1.5, tol: 0.001, why: '2k + 1 = 4 gives k = 3/2.' }],
    qs: [
      {
        stem: 'f(3) = 4 and lim x→3 f(x) = 4. Which condition for continuity at 3 could still fail?',
        opts: [['None: f is continuous at 3', 'Correct: all three hold.'], ['f(3) defined', 'It is: f(3) = 4.'], ['The limit exists', 'Given: it is 4.'], ['The limit equals f(3)', 'Both are 4.']],
        sol: 'All three conditions are satisfied, so f is continuous at 3.',
        concept: 'Three-part definition of continuity',
      },
    ],
  },
  {
    id: 'calc-u1-1-12',
    title: 'Confirming Continuity over an Interval',
    core: r`A function is continuous on an open interval if it is continuous at every point in it; on $[a,b]$ we also need one-sided continuity at the endpoints.

Families continuous on their whole domains: polynomials, rational functions, roots, exponentials, logarithms, sine and cosine. Sums, products, quotients (where the denominator $\neq0$) and compositions of continuous functions are continuous. So to check continuity, look only for the points excluded from the domain and for the "seams" of piecewise definitions.`,
    checks: [{ p: r`On how many points is $f(x)=\dfrac{x}{x^2-9}$ discontinuous?`, hint: 'Where is the denominator zero?', num: 2, tol: 0, why: 'x = 3 and x = −3.' }],
    qs: [
      {
        stem: r`On which interval is $f(x)=\ln(x-1)$ continuous?`,
        opts: [[r`$(1,\infty)$`, 'Correct: the argument of ln must be positive.'], [r`$[1,\infty)$`, 'ln 0 is undefined.'], [r`$(-\infty,\infty)$`, 'ln needs a positive argument.'], [r`$(0,\infty)$`, 'Shifted: x − 1 > 0.']],
        sol: 'ln is continuous on its domain, x − 1 > 0, i.e. x > 1.',
        concept: 'Continuity on the domain',
      },
    ],
  },
  {
    id: 'calc-u1-1-13',
    title: 'Removing Discontinuities',
    core: r`A **removable** discontinuity can be fixed by (re)defining $f(c)$ to equal $\lim_{x\to c}f(x)$. Jump and infinite discontinuities cannot be removed this way.

For piecewise functions with parameters, set the one-sided limits equal at each seam and solve for the parameters.`,
    example: { title: 'Filling a hole', q: r`$g(x)=\dfrac{x^2-5x+6}{x-3}$ for $x\ne3$. What value of $g(3)$ makes $g$ continuous?`, a: r`$\frac{(x-2)(x-3)}{x-3}=x-2\to1$, so define $g(3)=1$.` },
    checks: [{ p: r`$h(x)=\dfrac{\sin x}{x}$ for $x\ne0$. Which value of $h(0)$ removes the discontinuity?`, hint: 'Known limit.', num: 1, tol: 0, why: 'lim x→0 sin x / x = 1.' }],
    qs: [
      {
        stem: r`$f(x)=ax+3$ for $x\le1$ and $f(x)=x^2+2a$ for $x>1$. Find $a$ so $f$ is continuous.`,
        skill: 'application',
        num: 2,
        tol: 0,
        sol: 'Left limit a + 3, right limit 1 + 2a. Setting them equal: a + 3 = 1 + 2a, so a = 2.',
        concept: 'Matching one-sided limits',
      },
    ],
  },
  {
    id: 'calc-u1-1-14',
    title: 'Infinite Limits and Vertical Asymptotes',
    core: r`If $f(x)$ grows without bound as $x\to c$ from one or both sides, the line $x=c$ is a **vertical asymptote**. We write $\lim_{x\to c^+}f(x)=\infty$ to describe the behaviour, though strictly the limit does not exist as a real number.

For a rational function in lowest terms, vertical asymptotes occur where the denominator is zero. Determine the sign on each side by testing a value: e.g. $\frac{1}{x-2}$ is $-\infty$ from the left of 2 and $+\infty$ from the right. $\frac{1}{(x-2)^2}$ is $+\infty$ from both sides.`,
    checks: [{
      p: r`$\lim_{x\to3^-}\dfrac{x}{x-3}$ is`,
      hint: 'Numerator ≈ 3, denominator a small negative number.',
      choices: [r`$-\infty$`, r`$+\infty$`, '0', '1'],
      correct: 0,
      why: '3 divided by a tiny negative number is a huge negative number.',
    }],
    qs: [
      {
        stem: r`Which line is a vertical asymptote of $f(x)=\dfrac{x^2-1}{x^2-x}$?`,
        opts: [['x = 0', 'Correct: after cancelling x − 1, f = (x+1)/x.'], ['x = 1', 'The factor x − 1 cancels: a hole, not an asymptote.'], ['x = −1', 'That is a zero of f.'], ['y = 1', 'That is a horizontal asymptote.']],
        sol: r`$\frac{(x-1)(x+1)}{x(x-1)}=\frac{x+1}{x}$; the denominator vanishes only at $x=0$.`,
        concept: 'Cancel common factors before locating asymptotes',
      },
    ],
  },
  {
    id: 'calc-u1-1-15',
    title: 'Limits at Infinity and Horizontal Asymptotes',
    core: r`$\lim_{x\to\infty}f(x)=L$ means $f(x)$ settles toward $L$ as $x$ grows. Then $y=L$ is a **horizontal asymptote**.

For rational functions compare the degrees of numerator ($n$) and denominator ($d$):
- $n<d$: limit 0.
- $n=d$: limit is the ratio of leading coefficients.
- $n>d$: no horizontal asymptote (the limit is $\pm\infty$).

Growth hierarchy as $x\to\infty$: $\ln x \ll x^p \ll e^x$. So $\frac{x^{100}}{e^x}\to0$.`,
    checks: [{ p: r`$\lim_{x\to\infty}\dfrac{6x^2-x}{3x^2+5}$`, hint: 'Same degree.', num: 2, tol: 0, why: 'Ratio of leading coefficients: 6/3 = 2.' }],
    qs: [
      {
        stem: r`$\lim_{x\to-\infty}\dfrac{\sqrt{x^2+1}}{x}$ equals`,
        opts: [['−1', 'Correct: √(x²) = |x| = −x for negative x.'], ['1', 'Watch the sign: x is negative.'], ['0', 'Degrees match.'], ['∞', 'Degrees match.']],
        sol: r`$\sqrt{x^2+1}\approx|x|=-x$ for $x<0$, so the ratio $\to-1$.`,
        concept: 'Square roots and negative infinity',
        mis: 'Forgetting that √(x²) = |x|.',
      },
    ],
  },
  {
    id: 'calc-u1-1-16',
    title: 'The Intermediate Value Theorem',
    core: r`**IVT**: if $f$ is continuous on $[a,b]$ and $N$ is any number between $f(a)$ and $f(b)$, then there is at least one $c$ in $(a,b)$ with $f(c)=N$.

It guarantees existence, not location or uniqueness. The hypothesis **continuous on the closed interval** must be stated in an AP justification.

Common use: if $f(a)<0<f(b)$, then $f$ has a root in $(a,b)$.`,
    checks: [{
      p: r`$f$ is continuous, $f(1)=-2$, $f(4)=5$. Which must be true?`,
      hint: '0 lies between −2 and 5.',
      choices: ['f(c) = 0 for some c in (1, 4)', 'f(2.5) = 1.5', 'f is increasing on [1, 4]', 'f has exactly one root in (1, 4)'],
      correct: 0,
      why: 'IVT guarantees at least one c, but says nothing about where, how many, or monotonicity.',
    }],
    qs: [
      {
        stem: 'Why can\'t IVT be applied to f(x) = 1/x on [−1, 1] to conclude f has a zero?',
        opts: [['f is not continuous on [−1, 1]', 'Correct: discontinuous at 0.'], ['f(−1) and f(1) have the same sign', 'They are −1 and 1: opposite signs.'], ['IVT only works on open intervals', 'It needs a closed interval.'], ['f has a zero at 0', 'f(0) is undefined.']],
        sol: 'The continuity hypothesis fails at x = 0, so IVT gives no conclusion (and indeed 1/x has no zero).',
        concept: 'Check the hypotheses of IVT',
      },
    ],
  },
  {
    id: 'calc-u1-1-e',
    title: 'The ε–δ Definition of a Limit',
    core: r`The precise definition: $\lim_{x\to c}f(x)=L$ means

> for every $\varepsilon>0$ there is a $\delta>0$ such that $0<|x-c|<\delta$ implies $|f(x)-L|<\varepsilon$.

Read it as a game. Your opponent names a tolerance $\varepsilon$ around $L$; you must answer with a window $\delta$ around $c$ so that every $x$ in the window (except possibly $c$) gives $f(x)$ within the tolerance. If you can always win, the limit is $L$.

For a linear function $f(x)=mx+b$, $|f(x)-L|=|m||x-c|$, so $\delta=\varepsilon/|m|$ always works.`,
    extension: ['Beyond AP', 'This definition is not tested on the AP exam but is the foundation of real analysis. It turns the intuitive phrase "gets close to" into a statement that can be proved.'],
    checks: [{ p: r`For $\lim_{x\to2}(3x-1)=5$ and $\varepsilon=0.06$, what is the largest $\delta$ that works?`, hint: '|3x − 1 − 5| = 3|x − 2|.', num: 0.02, tol: 0.0001, why: '3|x − 2| < 0.06 ⟺ |x − 2| < 0.02.' }],
  },

  /* ---------------- Unit 2: Differentiation basics ---------------- */
  {
    id: 'calc-u2-2-1',
    title: 'Average and Instantaneous Rates of Change',
    core: r`The **average rate of change** of $f$ on $[a,b]$ is the secant slope $\dfrac{f(b)-f(a)}{b-a}$. The **instantaneous rate** at $a$ is the limit of these as $b\to a$, written using $h=b-a$:

$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}.$$

Units: the rate always has units of (output units) per (input unit), e.g. litres per minute.`,
    connect: ['Feel this in the filling-flask experiment, where the water height\'s rate of change depends on the vessel\'s width.', ['calc-u2-derivative']],
    checks: [{ p: r`$f(x)=\sqrt{x}$. Average rate of change on $[4,9]$?`, hint: '(3 − 2)/(9 − 4)', num: 0.2, tol: 0.001, why: '(3 − 2)/5 = 0.2.' }],
    qs: [
      {
        stem: 'A tank holds V(t) litres at t minutes. V(2) = 50 and V(6) = 30. What is the average rate of change of V on [2, 6], in L/min?',
        skill: 'application',
        num: -5,
        tol: 0,
        unit: 'L/min',
        sol: '(30 − 50)/(6 − 2) = −5 L/min: on average the tank loses 5 litres per minute.',
        concept: 'Average rate with units',
      },
    ],
  },
  {
    id: 'calc-u2-2-3',
    title: 'Estimating Derivatives at a Point',
    core: r`Without a formula, estimate $f'(a)$ from data using a nearby secant slope. The **symmetric difference quotient** is usually more accurate:

$$f'(a)\approx\frac{f(a+h)-f(a-h)}{2h}.$$

From a table, use the two data points that bracket $a$ most closely. From a graph, draw the tangent line and measure its rise over run.`,
    checks: [{ p: 'A table gives f(1.8) = 3.24, f(2.0) = 4.00, f(2.2) = 4.84. Estimate f\'(2) using the symmetric quotient.', hint: '(4.84 − 3.24)/0.4', num: 4, tol: 0.001, why: '1.6/0.4 = 4. (These are values of x², whose derivative at 2 is 4.)' }],
    qs: [
      {
        stem: 'Temperature T(t) in °C: T(10) = 62, T(14) = 54. Best estimate of T\'(12)?',
        skill: 'application',
        num: -2,
        tol: 0,
        unit: '°C/min',
        sol: '(54 − 62)/(14 − 10) = −2 °C per minute.',
        concept: 'Estimating derivatives from tables',
      },
    ],
  },
  {
    id: 'calc-u2-2-4',
    title: 'Differentiability and Continuity',
    core: r`**Differentiable ⟹ continuous.** If $f'(c)$ exists, then $f$ is continuous at $c$.

The converse is false. A continuous function can fail to be differentiable at:
- a **corner** (one-sided slopes differ), e.g. $|x|$ at 0;
- a **cusp**, e.g. $x^{2/3}$ at 0;
- a **vertical tangent**, e.g. $\sqrt[3]{x}$ at 0.

And of course, at any discontinuity, $f$ is not differentiable.`,
    pitfall: ['If f is continuous at c, then f is differentiable at c.', 'False: |x| is continuous at 0 but has a corner there.'],
    checks: [{
      p: r`Is $f(x)=|x-3|$ differentiable at $x=3$?`,
      hint: 'Compare the slopes from each side.',
      choices: ['No: corner (slopes −1 and 1)', 'Yes, f\'(3) = 0', 'No: f is discontinuous at 3', 'Yes, f\'(3) = 1'],
      correct: 0,
      why: 'Left slope −1, right slope 1: the derivative does not exist.',
    }],
    qs: [
      {
        stem: 'Which statement is always true?',
        opts: [['If f is differentiable at c, f is continuous at c', 'Correct.'], ['If f is continuous at c, f is differentiable at c', 'Corners and cusps are counterexamples.'], ['If f is not differentiable at c, f is not continuous at c', 'Again, |x| at 0.'], ['If f\'(c) = 0, f is not continuous at c', 'Unrelated.']],
        sol: 'Differentiability implies continuity, not the other way round.',
        concept: 'Differentiability implies continuity',
      },
    ],
  },
  {
    id: 'calc-u2-2-5',
    title: 'The Power Rule',
    core: r`$$\frac{d}{dx}x^n=n\,x^{n-1}$$ for any real $n$.

Rewrite roots and reciprocals as powers first: $\sqrt{x}=x^{1/2}$ gives $\frac12x^{-1/2}$; $\frac{1}{x^3}=x^{-3}$ gives $-3x^{-4}$.`,
    checks: [{ p: r`$f(x)=x^{5}$. Find $f'(2)$.`, hint: '5x⁴', num: 80, tol: 0, why: '5·16 = 80.' }],
    qs: [
      {
        stem: r`$\dfrac{d}{dx}\left(\dfrac{1}{\sqrt{x}}\right)$ is`,
        opts: [[r`$-\frac12x^{-3/2}$`, 'Correct.'], [r`$\frac12x^{-1/2}$`, 'That is the derivative of √x.'], [r`$-\frac12x^{-1/2}$`, 'Subtract 1 from the exponent: −1/2 − 1 = −3/2.'], [r`$\frac{1}{2\sqrt x}$`, 'Wrong sign and exponent.']],
        sol: r`$x^{-1/2}\to-\frac12x^{-3/2}$.`,
        concept: 'Power rule with negative fractional exponents',
      },
    ],
  },
  {
    id: 'calc-u2-2-6',
    title: 'Constant, Sum, Difference and Constant Multiple Rules',
    core: r`- $\frac{d}{dx}c=0$
- $\frac{d}{dx}[c\,f]=c\,f'$
- $\frac{d}{dx}[f\pm g]=f'\pm g'$

Together with the power rule, these differentiate any polynomial term by term.`,
    checks: [{ p: r`$f(x)=4x^3-5x+7$. $f'(1)$?`, hint: '12x² − 5', num: 7, tol: 0, why: '12 − 5 = 7.' }],
    qs: [
      {
        stem: r`Find the slope of the tangent to $y=2x^4-3x^2+x$ at $x=-1$.`,
        skill: 'application',
        num: -1,
        tol: 0,
        sol: "y' = 8x³ − 6x + 1 = −8 + 6 + 1 = −1.",
        concept: 'Term-by-term differentiation',
      },
    ],
  },
  {
    id: 'calc-u2-2-7',
    title: 'Derivatives of sin x, cos x, eˣ and ln x',
    core: r`| $f(x)$ | $f'(x)$ |
|---|---|
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $e^x$ | $e^x$ |
| $\ln x$ | $1/x$ |

These come from the limit definition using $\lim\frac{\sin h}{h}=1$, $\lim\frac{\cos h-1}{h}=0$ and $\lim\frac{e^h-1}{h}=1$. Also $\frac{d}{dx}a^x=a^x\ln a$ and $\frac{d}{dx}\log_ax=\frac{1}{x\ln a}$.`,
    checks: [{ p: r`$f(x)=3\sin x-2\ln x$. Find $f'(1)$ to 3 d.p.`, hint: "3 cos x − 2/x", num: -0.379, tol: 0.002, why: '3 cos 1 − 2 ≈ 1.621 − 2 = −0.379.' }],
    qs: [
      {
        stem: r`$\dfrac{d}{dx}(\cos x)$ =`,
        opts: [[r`$-\sin x$`, 'Correct.'], [r`$\sin x$`, 'Missing the negative sign.'], [r`$-\cos x$`, 'That is the second derivative of cos.'], [r`$\sec x$`, 'No.']],
        sol: 'd/dx cos x = −sin x.',
        concept: 'Trig derivatives',
      },
    ],
  },
  {
    id: 'calc-u2-2-8',
    title: 'The Product Rule',
    core: r`$$\frac{d}{dx}[f g]=f'g+fg'.$$

"Derivative of the first times the second, plus the first times the derivative of the second." The derivative of a product is **not** the product of the derivatives.`,
    example: { title: 'Product', q: r`Differentiate $x^2e^x$.`, a: r`$2x\,e^x+x^2e^x=e^x(x^2+2x)$.` },
    checks: [{ p: r`If $f(2)=3$, $f'(2)=-1$, $g(2)=4$, $g'(2)=5$, find $(fg)'(2)$.`, hint: "f'g + fg'", num: 11, tol: 0, why: '(−1)(4) + (3)(5) = 11.' }],
    qs: [
      {
        stem: r`$\dfrac{d}{dx}(x\sin x)$ =`,
        opts: [[r`$\sin x+x\cos x$`, 'Correct.'], [r`$\cos x$`, 'That multiplies the derivatives.'], [r`$x\cos x$`, 'Missing the first term.'], [r`$\sin x-x\cos x$`, 'The rule uses a plus sign.']],
        sol: '(1)(sin x) + x(cos x).',
        concept: 'Product rule',
        mis: "(fg)' = f'g' is false.",
      },
    ],
  },
  {
    id: 'calc-u2-2-9',
    title: 'The Quotient Rule',
    core: r`$$\frac{d}{dx}\left[\frac fg\right]=\frac{f'g-fg'}{g^2}.$$

Mnemonic: "low d-high minus high d-low, over low squared". Order matters in the numerator because of the minus sign. Sometimes rewriting (e.g. $\frac{x^2+1}{x}=x+x^{-1}$) is quicker than the quotient rule.`,
    checks: [{ p: r`If $f(1)=2$, $f'(1)=3$, $g(1)=1$, $g'(1)=4$, find $(f/g)'(1)$.`, hint: "(f'g − fg')/g²", num: -5, tol: 0, why: '(3·1 − 2·4)/1 = −5.' }],
    qs: [
      {
        stem: r`$\dfrac{d}{dx}\dfrac{x}{x+1}$ =`,
        opts: [[r`$\dfrac{1}{(x+1)^2}$`, 'Correct.'], [r`$\dfrac{-1}{(x+1)^2}$`, 'Check the order in the numerator.'], ['$1$', 'Not d(top)/d(bottom).'], [r`$\dfrac{2x+1}{(x+1)^2}$`, 'Numerator is (1)(x+1) − x(1) = 1.']],
        sol: r`$\frac{(1)(x+1)-x(1)}{(x+1)^2}=\frac{1}{(x+1)^2}$.`,
        concept: 'Quotient rule',
      },
    ],
  },
  {
    id: 'calc-u2-2-10',
    title: 'Derivatives of tan, cot, sec and csc',
    core: r`From the quotient rule:

| $f$ | $f'$ |
|---|---|
| $\tan x$ | $\sec^2x$ |
| $\cot x$ | $-\csc^2x$ |
| $\sec x$ | $\sec x\tan x$ |
| $\csc x$ | $-\csc x\cot x$ |

Pattern: the "co-" functions get a minus sign.`,
    example: { title: 'Deriving tan', q: r`Show $\frac{d}{dx}\tan x=\sec^2x$.`, a: r`$\frac{\cos x\cos x-\sin x(-\sin x)}{\cos^2x}=\frac{1}{\cos^2x}=\sec^2x$.` },
    checks: [{ p: r`Slope of $y=\tan x$ at $x=\pi/4$?`, hint: 'sec²(π/4) = 1/cos²(π/4)', num: 2, tol: 0.001, why: 'cos(π/4) = √2/2, so sec² = 2.' }],
    qs: [
      {
        stem: r`$\dfrac{d}{dx}\sec x$ =`,
        opts: [[r`$\sec x\tan x$`, 'Correct.'], [r`$\sec^2 x$`, 'That is the derivative of tan.'], [r`$-\sec x\tan x$`, 'Only the co- functions have a minus.'], [r`$\tan^2x$`, 'No.']],
        sol: 'd/dx sec x = sec x tan x.',
        concept: 'Reciprocal trig derivatives',
      },
    ],
  },

  /* ---------------- Unit 3: Composite, implicit, inverse ---------------- */
  {
    id: 'calc-u3-3-1',
    title: 'The Chain Rule',
    core: r`For a composition $f(g(x))$:
$$\frac{d}{dx}f(g(x))=f'(g(x))\cdot g'(x).$$
"Derivative of the outside, evaluated at the inside, times the derivative of the inside." In Leibniz form, $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$.

Chains can be long: $\sin^3(2x)$ has three layers: cube, sine, $2x$.`,
    example: { title: 'Three layers', q: r`Differentiate $\sin^3(2x)$.`, a: r`$3\sin^2(2x)\cdot\cos(2x)\cdot2=6\sin^2(2x)\cos(2x)$.` },
    pitfall: [r`$\frac{d}{dx}\sin(x^2)=\cos(x^2)$`, r`Forgot the inner derivative: it is $2x\cos(x^2)$.`],
    checks: [{ p: r`$\dfrac{d}{dx}(3x+1)^4$ at $x=0$?`, hint: '4(3x+1)³ · 3', num: 12, tol: 0, why: '4·1·3 = 12.' }],
    qs: [
      {
        stem: r`$\dfrac{d}{dx}e^{x^2}$ =`,
        opts: [[r`$2x\,e^{x^2}$`, 'Correct.'], [r`$e^{x^2}$`, 'Missing the inner derivative 2x.'], [r`$x^2e^{x^2-1}$`, 'The power rule does not apply to e^u.'], [r`$2xe^{2x}$`, 'The exponent stays x².']],
        sol: "Outer eᵘ, inner x²: e^{x²}·2x.",
        concept: 'Chain rule',
      },
      {
        stem: r`If $h(x)=f(g(x))$, $g(1)=3$, $g'(1)=2$, $f'(3)=5$, find $h'(1)$.`,
        skill: 'application',
        num: 10,
        tol: 0,
        sol: "h'(1) = f'(g(1))·g'(1) = f'(3)·2 = 10.",
        concept: 'Chain rule from values',
      },
    ],
  },
  {
    id: 'calc-u3-3-2',
    title: 'Implicit Differentiation',
    core: r`When $y$ is defined implicitly (e.g. $x^2+y^2=25$), differentiate both sides with respect to $x$, treating $y$ as a function of $x$. Every time you differentiate a $y$ term, the chain rule attaches $\frac{dy}{dx}$. Then solve for $\frac{dy}{dx}$.

$x^2+y^2=25\Rightarrow 2x+2y\frac{dy}{dx}=0\Rightarrow\frac{dy}{dx}=-\frac xy.$`,
    checks: [{ p: r`For $x^2+y^2=25$, find $\frac{dy}{dx}$ at $(3,4)$.`, hint: '−x/y', num: -0.75, tol: 0.001, why: '−3/4.' }],
    qs: [
      {
        stem: r`For $xy=6$, $\dfrac{dy}{dx}$ =`,
        opts: [[r`$-\dfrac yx$`, 'Correct: y + x y\' = 0.'], [r`$\dfrac yx$`, 'Sign error.'], [r`$-\dfrac xy$`, 'That is for a circle.'], ['$0$', 'Product rule needed.']],
        sol: "Product rule: y + x y' = 0, so y' = −y/x.",
        concept: 'Implicit differentiation with the product rule',
      },
    ],
  },
  {
    id: 'calc-u3-3-3',
    title: 'Differentiating Inverse Functions',
    core: r`If $g=f^{-1}$ and $f(a)=b$, then
$$g'(b)=\frac{1}{f'(a)}.$$
The slopes at corresponding points are reciprocals, because the graphs are reflections in $y=x$. Be careful: evaluate $f'$ at $a=g(b)$, not at $b$.`,
    checks: [{ p: r`$f(x)=x^3+x$, $g=f^{-1}$. Find $g'(2)$.`, hint: 'f(1) = 2, so evaluate f\'(1).', num: 0.25, tol: 0.001, why: "f'(x) = 3x² + 1, f'(1) = 4, so g'(2) = 1/4." }],
    qs: [
      {
        stem: "f(4) = 7 and f'(4) = 2. If g = f⁻¹, what is g'(7)?",
        skill: 'application',
        num: 0.5,
        tol: 0.001,
        sol: "g'(7) = 1/f'(g(7)) = 1/f'(4) = 1/2.",
        concept: 'Derivative of an inverse',
        mis: "Using f'(7) instead of f'(4).",
      },
    ],
  },
  {
    id: 'calc-u3-3-4',
    title: 'Derivatives of Inverse Trig Functions',
    core: r`| $f$ | $f'$ |
|---|---|
| $\arcsin x$ | $\dfrac{1}{\sqrt{1-x^2}}$ |
| $\arccos x$ | $\dfrac{-1}{\sqrt{1-x^2}}$ |
| $\arctan x$ | $\dfrac{1}{1+x^2}$ |

With the chain rule: $\frac{d}{dx}\arctan(u)=\frac{u'}{1+u^2}$. These come from implicit differentiation of $\sin y=x$, etc.`,
    checks: [{ p: r`$\frac{d}{dx}\arctan x$ at $x=1$?`, hint: '1/(1 + x²)', num: 0.5, tol: 0.001, why: '1/2.' }],
    qs: [
      {
        stem: r`$\dfrac{d}{dx}\arcsin(2x)$ =`,
        opts: [[r`$\dfrac{2}{\sqrt{1-4x^2}}$`, 'Correct.'], [r`$\dfrac{1}{\sqrt{1-4x^2}}$`, 'Missing chain factor 2.'], [r`$\dfrac{2}{\sqrt{1-2x^2}}$`, 'Square the whole inner function: (2x)² = 4x².'], [r`$\dfrac{2}{1+4x^2}$`, 'That is arctan.']],
        sol: r`$\frac{1}{\sqrt{1-(2x)^2}}\cdot2$.`,
        concept: 'Inverse trig with chain rule',
      },
    ],
  },
  {
    id: 'calc-u3-3-5',
    title: 'Selecting Procedures for Derivatives',
    core: r`Look at the *last* operation in the expression to choose the outer rule:
- a sum → differentiate term by term;
- a product → product rule;
- a quotient → quotient rule (or rewrite as a product with a negative power);
- a function of a function → chain rule;
- an equation in $x$ and $y$ → implicit differentiation;
- a variable in both base and exponent, e.g. $x^x$ → **logarithmic differentiation**: take $\ln$ of both sides first.`,
    example: { title: 'Logarithmic differentiation', q: r`Differentiate $y=x^x$.`, a: r`$\ln y=x\ln x\Rightarrow\frac{y'}{y}=\ln x+1\Rightarrow y'=x^x(\ln x+1)$.` },
    checks: [{
      p: r`What rule applies first to $\dfrac{\sin(x^2)}{x}$?`,
      hint: 'The last operation.',
      choices: ['Quotient rule', 'Chain rule', 'Product rule only', 'Power rule'],
      correct: 0,
      why: 'The outermost operation is division; the chain rule is needed inside for sin(x²).',
    }],
    qs: [
      {
        stem: r`Find $\dfrac{d}{dx}\left[x^2\ln(3x)\right]$ at $x=1$, to 3 d.p.`,
        skill: 'application',
        num: 3.197,
        tol: 0.002,
        sol: "Product: 2x ln(3x) + x²·(1/x) = 2 ln 3 + 1 ≈ 3.197.",
        concept: 'Combining rules',
      },
    ],
  },
  {
    id: 'calc-u3-3-6',
    title: 'Higher-Order Derivatives',
    core: r`The **second derivative** $f''=\frac{d^2y}{dx^2}$ is the derivative of $f'$. It measures how the slope changes (concavity), and in motion it is acceleration.

For implicit relations, differentiate $\frac{dy}{dx}$ again and substitute the expression for $\frac{dy}{dx}$. For $x^2+y^2=25$: $y'=-\frac xy$, so $y''=-\frac{y-xy'}{y^2}=-\frac{x^2+y^2}{y^3}=-\frac{25}{y^3}$.

Patterns: $\frac{d^n}{dx^n}e^{kx}=k^ne^{kx}$; derivatives of $\sin x$ cycle every 4.`,
    checks: [{ p: r`$f(x)=x^4$. $f''(2)$?`, hint: "f'' = 12x²", num: 48, tol: 0, why: '12·4 = 48.' }],
    qs: [
      {
        stem: r`What is the 27th derivative of $\sin x$?`,
        opts: [[r`$-\cos x$`, 'Correct: 27 = 4·6 + 3.'], [r`$\cos x$`, 'That is the 1st (or 25th).'], [r`$-\sin x$`, 'That is the 2nd (or 26th).'], [r`$\sin x$`, 'That is the 4th (or 28th).']],
        sol: 'sin → cos → −sin → −cos → sin. 27 mod 4 = 3 gives −cos x.',
        concept: 'Cyclic higher derivatives',
      },
    ],
  },

  /* ---------------- Unit 4: Contextual applications ---------------- */
  {
    id: 'calc-u4-4-1',
    title: 'The Derivative in Context',
    core: r`$f'(a)$ is the instantaneous rate of change of $f$ at $a$, in **units of $f$ per unit of input**. A complete AP interpretation says:
1. what quantity is changing,
2. at what instant,
3. the rate with units, and
4. whether it is increasing or decreasing.

E.g. "$W'(3)=-1.5$ means that at $t=3$ hours, the water level is decreasing at 1.5 cm per hour."`,
    checks: [{
      p: 'C(x) is the cost in dollars of producing x mugs. What are the units of C\'(x)?',
      hint: 'Output per input.',
      choices: ['Dollars per mug', 'Mugs per dollar', 'Dollars', 'Dollars per mug²'],
      correct: 0,
      why: 'The derivative is (change in dollars) / (change in mugs).',
    }],
    qs: [
      {
        stem: "P(t) is a town's population t years after 2000. Which is the best interpretation of P'(10) = 250?",
        opts: [['In 2010 the population was increasing at about 250 people per year', 'Correct.'], ['In 2010 the population was 250', "That is P(10)."], ['Between 2000 and 2010 the population grew by 250', 'That is an accumulated change.'], ['The population increases by 250 every year', 'The rate is only at t = 10.']],
        sol: "P'(10) is the instantaneous rate at t = 10, in people per year.",
        concept: 'Interpreting the derivative with units',
      },
    ],
  },
  {
    id: 'calc-u4-4-2',
    title: 'Straight-Line Motion',
    core: r`For position $x(t)$:
- velocity $v(t)=x'(t)$; **speed** $=|v(t)|$;
- acceleration $a(t)=v'(t)=x''(t)$.

The particle is moving right when $v>0$, left when $v<0$, and at rest when $v=0$. It changes direction where $v$ changes sign.

**Speeding up** when $v$ and $a$ have the same sign; **slowing down** when they have opposite signs.`,
    pitfall: ['Positive acceleration means speeding up.', 'Only if velocity is also positive. With v < 0 and a > 0 the particle slows down.'],
    checks: [{ p: r`$x(t)=t^3-6t^2+9t$. At what $t>1$ is the particle at rest?`, hint: "v = 3t² − 12t + 9 = 3(t−1)(t−3)", num: 3, tol: 0, why: 'v = 0 at t = 1 and t = 3.' }],
    qs: [
      {
        stem: 'At t = 2, v(2) = −3 and a(2) = 4. At t = 2 the particle is',
        opts: [['Slowing down', 'Correct: opposite signs.'], ['Speeding up', 'v and a must share a sign.'], ['At rest', 'v ≠ 0.'], ['Moving right', 'v < 0 means moving left.']],
        sol: 'v and a have opposite signs, so speed is decreasing.',
        concept: 'Speeding up vs slowing down',
      },
    ],
  },
  {
    id: 'calc-u4-4-3',
    title: 'Rates of Change in Other Contexts',
    core: r`Derivatives model any rate: marginal cost in economics ($C'(x)$ approximates the cost of one more item), reaction rates in chemistry, population growth rates in biology, rate of heat loss, flow rates. The mathematics is identical; only the units and the story change. Always state units and the sign's meaning.`,
    checks: [{ p: r`$C(x)=500+3x+0.01x^2$ dollars for $x$ items. Marginal cost at $x=100$?`, hint: "C'(x) = 3 + 0.02x", num: 5, tol: 0, why: '3 + 2 = 5 dollars per item.' }],
    qs: [
      {
        stem: "A drug's concentration is C(t) mg/L. C'(4) = −0.3. Interpret.",
        opts: [['At 4 hours, concentration is falling at 0.3 mg/L per hour', 'Correct.'], ['After 4 hours, concentration is 0.3 mg/L lower than at the start', 'That is a total change.'], ['The concentration is −0.3 mg/L', 'Concentration cannot be negative; that is the rate.'], ['The drug is cleared in 0.3 hours', 'No.']],
        sol: 'Negative derivative: decreasing at that instant, with units mg/L per hour.',
        concept: 'Interpreting rates in applied settings',
      },
    ],
  },
  {
    id: 'calc-u4-4-4',
    title: 'Introduction to Related Rates',
    core: r`When two quantities are linked by an equation and both change with time, differentiate the equation with respect to $t$ (implicitly) to link their rates.

E.g. a circle's area $A=\pi r^2$ gives $\frac{dA}{dt}=2\pi r\frac{dr}{dt}$. Every variable that changes gets its own $\frac{d}{dt}$ via the chain rule.`,
    connect: ['The filling-flask experiment is a related-rates problem: constant inflow dV/dt, varying width, so dh/dt changes.', ['calc-u4-4-5']],
    checks: [{ p: r`A circle's radius grows at 2 cm/s. How fast is the area growing when $r=5$ cm? (in cm²/s, to 1 d.p.)`, hint: '2π r dr/dt', num: 62.8, tol: 0.1, why: '2π·5·2 = 20π ≈ 62.8 cm²/s.' }],
    qs: [
      {
        stem: r`The side of a cube grows at 0.1 cm/s. How fast is the volume increasing when the side is 4 cm?`,
        skill: 'application',
        num: 4.8,
        tol: 0.01,
        unit: 'cm³/s',
        sol: 'V = s³, dV/dt = 3s² ds/dt = 3·16·0.1 = 4.8 cm³/s.',
        concept: 'Related rates',
      },
    ],
  },
  {
    id: 'calc-u4-4-5',
    title: 'Solving Related Rates Problems',
    core: r`A reliable recipe:
1. Draw a picture; label quantities that change with variables and constants with numbers.
2. Write what you know ($\frac{dx}{dt}=\dots$) and what you want.
3. Find an equation linking the variables (Pythagoras, similar triangles, area/volume formulas). Use similar triangles to eliminate a variable whose rate you don't know.
4. Differentiate with respect to $t$.
5. **Only now** substitute the values at the instant in question, and solve.

Substituting numbers before differentiating is the most common error: it turns variables into constants.`,
    example: { title: 'Sliding ladder', q: r`A 10 m ladder slides; its base moves away at 1 m/s. How fast does the top fall when the base is 6 m out?`, a: r`$x^2+y^2=100$, so $2x\dot x+2y\dot y=0$. At $x=6$, $y=8$: $6(1)+8\dot y=0$, $\dot y=-0.75$ m/s. The top falls at 0.75 m/s.` },
    checks: [{ p: 'Cone of water (point down), radius = half the height. Water enters at 4π cm³/s. How fast is the level rising when h = 4 cm? (cm/s)', hint: 'V = (π/12)h³, dV/dt = (π/4)h² dh/dt.', num: 1, tol: 0.001, why: '4π = (π/4)(16)dh/dt, so dh/dt = 1 cm/s.' }],
    qs: [
      {
        stem: 'In a related-rates problem, when should you substitute the given value of the changing variable?',
        opts: [['After differentiating', 'Correct.'], ['Before differentiating', 'This freezes the variable and loses its rate.'], ['Never', 'You need it to get a number.'], ['Only for constants', 'Constants can be substituted any time; changing variables only after.']],
        sol: 'Differentiate first, then substitute instantaneous values.',
        concept: 'Order of steps in related rates',
      },
    ],
  },
  {
    id: 'calc-u4-4-6',
    title: 'Local Linearity and Linearization',
    core: r`Zoom in far enough on a differentiable function and it looks like its tangent line. So near $a$:
$$f(x)\approx L(x)=f(a)+f'(a)(x-a).$$

Use it to approximate values close to a known point. If $f$ is **concave up** near $a$, the tangent lies below the curve, so $L$ **underestimates**; concave down → overestimates.`,
    checks: [{ p: r`Use the tangent line to $\sqrt x$ at $x=9$ to approximate $\sqrt{9.3}$.`, hint: 'L(x) = 3 + (1/6)(x − 9)', num: 3.05, tol: 0.001, why: '3 + 0.3/6 = 3.05 (true value 3.0496).' }],
    qs: [
      {
        stem: "f(2) = 5, f'(2) = −3, and f'' > 0 near 2. The tangent-line estimate of f(2.1) is",
        opts: [['4.7, an underestimate', 'Correct: concave up means the tangent is below.'], ['4.7, an overestimate', 'Concave up curves lie above their tangents.'], ['5.3, an underestimate', 'The slope is negative.'], ['5.3, an overestimate', 'Wrong sign.']],
        sol: 'L(2.1) = 5 − 3(0.1) = 4.7. Concave up ⟹ underestimate.',
        concept: 'Linearization and concavity',
      },
    ],
  },
  {
    id: 'calc-u4-4-7',
    title: "L'Hospital's Rule",
    core: r`If $\lim\frac{f}{g}$ has the form $\frac00$ or $\frac{\pm\infty}{\pm\infty}$, then
$$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}$$
provided the right-hand limit exists. Differentiate numerator and denominator **separately** (not the quotient rule). It may be applied repeatedly.

You must verify (and on the AP exam, state) the indeterminate form before applying it. Other forms ($0\cdot\infty$, $\infty-\infty$, $1^\infty$) must first be rewritten as a quotient.`,
    pitfall: ["Use the quotient rule in L'Hospital's rule.", 'No: differentiate the top and bottom separately.'],
    checks: [{ p: r`$\lim_{x\to0}\dfrac{e^x-1-x}{x^2}$`, hint: 'Apply the rule twice.', num: 0.5, tol: 0.001, why: '0/0 → (eˣ − 1)/(2x), still 0/0 → eˣ/2 → 1/2.' }],
    qs: [
      {
        stem: r`Evaluate $\lim_{x\to\infty}\dfrac{\ln x}{\sqrt x}$.`,
        opts: [['0', 'Correct: (1/x)/(1/(2√x)) = 2/√x → 0.'], ['1', 'Check the derivative ratio.'], ['∞', 'Logs grow slower than any power.'], ["Doesn't exist", 'The limit exists.']],
        sol: "∞/∞ form; L'Hospital gives 2/√x → 0.",
        concept: "L'Hospital's rule",
      },
    ],
  },
];

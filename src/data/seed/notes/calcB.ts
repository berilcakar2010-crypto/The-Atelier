import type { NoteSpec } from './build';

const r = String.raw;

/** AP Calculus BC Units 5–7. */
export const calcB: NoteSpec[] = [
  /* ---------------- Unit 5: Analytical applications ---------------- */
  {
    id: 'calc-u5-5-1',
    title: 'The Mean Value Theorem',
    core: r`**MVT**: if $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, there is at least one $c$ in $(a,b)$ where
$$f'(c)=\frac{f(b)-f(a)}{b-a}.$$
Somewhere, the instantaneous rate equals the average rate: the tangent is parallel to the secant.

Example: if you drive 120 km in 1 hour, at some instant your speedometer read exactly 120 km/h. **Rolle's theorem** is the special case $f(a)=f(b)$, giving $f'(c)=0$.

Both hypotheses must be checked; $|x|$ on $[-1,1]$ fails differentiability and has no such $c$.`,
    checks: [{ p: r`For $f(x)=x^2$ on $[1,3]$, find the $c$ guaranteed by MVT.`, hint: "Secant slope is 4; solve 2c = 4.", num: 2, tol: 0, why: '(9 − 1)/2 = 4, and f\'(c) = 2c = 4 gives c = 2.' }],
    qs: [
      {
        stem: 'f is differentiable, f(0) = 3 and f(4) = 11. Which must be true?',
        opts: [["f'(c) = 2 for some c in (0, 4)", 'Correct: MVT.'], ["f'(2) = 2", 'MVT does not say where.'], ['f(c) = 2 for some c', 'That would need IVT and 2 between 3 and 11.'], ["f'(c) = 0 for some c", "That needs f(0) = f(4) (Rolle's)."]],
        sol: 'Differentiable ⟹ continuous, so MVT applies: some c has f\'(c) = (11 − 3)/4 = 2.',
        concept: 'Mean Value Theorem',
      },
    ],
  },
  {
    id: 'calc-u5-5-2',
    title: 'Extreme Value Theorem and Critical Points',
    core: r`**EVT**: a function continuous on a closed interval $[a,b]$ attains both an absolute maximum and an absolute minimum there.

A **critical point** is an interior $c$ where $f'(c)=0$ or $f'(c)$ does not exist. Local extrema can only occur at critical points (Fermat's theorem), but not every critical point is an extremum: $x^3$ has $f'(0)=0$ and no extremum.

**Local** (relative) extrema are highest/lowest nearby; **global** (absolute) are highest/lowest on the whole domain.`,
    checks: [{ p: r`How many critical points does $f(x)=x^3-3x$ have?`, hint: "f' = 3x² − 3", num: 2, tol: 0, why: 'x = ±1.' }],
    qs: [
      {
        stem: 'Which function is guaranteed an absolute maximum by the EVT?',
        opts: [['f(x) = x² on [−1, 2]', 'Correct: continuous on a closed interval.'], ['f(x) = x² on (−1, 2)', 'Open interval: not guaranteed.'], ['f(x) = 1/x on [−1, 1]', 'Not continuous at 0.'], ['f(x) = x on (−∞, ∞)', 'Not a closed bounded interval.']],
        sol: 'EVT needs continuity on a closed, bounded interval.',
        concept: 'Hypotheses of EVT',
      },
    ],
  },
  {
    id: 'calc-u5-5-3',
    title: 'Increasing and Decreasing Intervals',
    core: r`$f$ is **increasing** where $f'>0$ and **decreasing** where $f'<0$.

Method: find critical points, split the number line at them (and at domain breaks), and test the sign of $f'$ in each interval (a sign chart). In an AP justification, write "$f$ is increasing on $(a,b)$ because $f'(x)>0$ there."`,
    checks: [{ p: r`$f'(x)=(x-1)(x-4)$. On which interval is $f$ decreasing? Enter its right endpoint.`, hint: 'f\' < 0 between the roots.', num: 4, tol: 0, why: 'f\' < 0 on (1, 4).' }],
    qs: [
      {
        stem: r`On what interval is $f(x)=xe^{-x}$ increasing?`,
        opts: [[r`$(-\infty,1)$`, "Correct: f' = e⁻ˣ(1 − x) > 0 when x < 1."], [r`$(1,\infty)$`, 'That is where it decreases.'], [r`$(0,\infty)$`, 'Check the sign of 1 − x.'], ['Everywhere', 'f\' changes sign at 1.']],
        sol: "f'(x) = e^{−x}(1 − x); eˣ > 0, so the sign is that of 1 − x.",
        concept: 'Sign of the derivative',
      },
    ],
  },
  {
    id: 'calc-u5-5-4',
    title: 'The First Derivative Test',
    core: r`At a critical point $c$ (where $f$ is continuous):
- $f'$ changes **+ to −**: local **maximum**;
- $f'$ changes **− to +**: local **minimum**;
- no sign change: neither.

Justify with the sign change, not just "$f'(c)=0$".`,
    checks: [{
      p: r`$f'(x)=x^2(x-3)$. At $x=0$, $f$ has`,
      hint: 'Check the sign of f\' just left and right of 0.',
      choices: ['Neither a max nor a min', 'A local max', 'A local min', 'An inflection point and a min'],
      correct: 0,
      why: 'x² ≥ 0 and x − 3 < 0 near 0, so f\' is negative on both sides: no sign change.',
    }],
    qs: [
      {
        stem: "f'(x) = (x + 2)(x − 1). Where does f have a local maximum?",
        skill: 'application',
        num: -2,
        tol: 0,
        sol: "f' > 0 for x < −2 and f' < 0 on (−2, 1): + to − at x = −2.",
        concept: 'First derivative test',
      },
    ],
  },
  {
    id: 'calc-u5-5-5',
    title: 'The Candidates Test for Absolute Extrema',
    core: r`To find the absolute max and min of a continuous $f$ on $[a,b]$ (the **closed interval method**):
1. Find critical points in $(a,b)$.
2. Evaluate $f$ at each critical point **and at both endpoints**.
3. The largest value is the absolute max; the smallest is the absolute min.`,
    checks: [{ p: r`Absolute max of $f(x)=x^3-3x$ on $[0,3]$?`, hint: 'Candidates: x = 0, 1, 3.', num: 18, tol: 0, why: 'f(0) = 0, f(1) = −2, f(3) = 18.' }],
    qs: [
      {
        stem: r`What is the absolute minimum of $f(x)=x^2-4x+1$ on $[0,5]$?`,
        skill: 'application',
        num: -3,
        tol: 0,
        sol: 'Critical point x = 2: f(2) = −3. Endpoints: f(0) = 1, f(5) = 6. Minimum −3.',
        concept: 'Candidates test',
        mis: 'Forgetting to check endpoints.',
      },
    ],
  },
  {
    id: 'calc-u5-5-6',
    title: 'Concavity',
    core: r`$f$ is **concave up** where $f''>0$ ($f'$ increasing; graph cups upward) and **concave down** where $f''<0$.

A **point of inflection** is where concavity changes, i.e. where $f''$ changes sign (and $f$ is continuous). $f''(c)=0$ alone is not enough: $x^4$ has $f''(0)=0$ but no inflection.`,
    checks: [{ p: r`Inflection point of $f(x)=x^3-6x^2$: $x$ = ?`, hint: "f'' = 6x − 12", num: 2, tol: 0, why: 'f\'\' changes sign at x = 2.' }],
    qs: [
      {
        stem: "The graph of f' is increasing on (0, 3). On (0, 3), f is",
        opts: [['Concave up', "Correct: f' increasing ⟺ f'' > 0."], ['Increasing', "That needs f' > 0, not f' increasing."], ['Concave down', 'Reverse.'], ['Linear', 'No.']],
        sol: "f' increasing means f'' > 0, so f is concave up.",
        concept: 'Concavity from the graph of f\'',
      },
    ],
  },
  {
    id: 'calc-u5-5-7',
    title: 'The Second Derivative Test',
    core: r`At a critical point with $f'(c)=0$:
- $f''(c)>0$ → local **minimum** (concave up, like a cup);
- $f''(c)<0$ → local **maximum**;
- $f''(c)=0$ → test is inconclusive; use the first derivative test.`,
    checks: [{
      p: r`$f'(2)=0$ and $f''(2)=-5$. At $x=2$, $f$ has`,
      hint: 'Concave down at a flat point.',
      choices: ['A local maximum', 'A local minimum', 'An inflection point', 'No conclusion'],
      correct: 0,
      why: 'Concave down at a horizontal tangent ⟹ local max.',
    }],
    qs: [
      {
        stem: r`For $f(x)=x^4$, what does the second derivative test say at $x=0$?`,
        opts: [['Nothing: f\'\'(0) = 0, the test is inconclusive', 'Correct (it is actually a min).'], ['Local max', 'f\'\'(0) = 0.'], ['Local min', 'True, but the second derivative test cannot show it.'], ['Inflection point', 'Concavity does not change.']],
        sol: "f''(0) = 0, so the test fails; the first derivative test shows a minimum.",
        concept: 'When the second derivative test fails',
      },
    ],
  },
  {
    id: 'calc-u5-5-8',
    title: 'Sketching f and Its Derivatives',
    core: r`Reading graphs:
- Zeros of $f'$ ↔ horizontal tangents of $f$.
- Where $f'$ is above the axis, $f$ rises; below, $f$ falls.
- Extrema of $f'$ ↔ inflection points of $f$.
- Where $f'$ increases, $f$ is concave up.

To sketch $f$ from $f'$: mark where $f'$ crosses zero (extrema of $f$), where $f'$ turns (inflections), then join.`,
    checks: [{
      p: "The graph of f' crosses the x-axis from below to above at x = 3. At x = 3, f has",
      hint: "f' goes − to +.",
      choices: ['A local minimum', 'A local maximum', 'An inflection point', 'A discontinuity'],
      correct: 0,
      why: 'f decreases then increases: a local min.',
    }],
    qs: [
      {
        stem: "The graph of f' has a local maximum at x = 1. What does f have at x = 1?",
        opts: [['A point of inflection', "Correct: f' changes from increasing to decreasing."], ['A local maximum', 'That would need f\' to change sign.'], ['A local minimum', 'No.'], ['A zero', 'Unrelated.']],
        sol: "f'' changes from + to −, so concavity changes: inflection.",
        concept: 'Extrema of f\' are inflections of f',
      },
    ],
  },
  {
    id: 'calc-u5-5-9',
    title: 'Connecting f, f′ and f″',
    core: r`| If… | then $f$ is… |
|---|---|
| $f'>0$ | increasing |
| $f'<0$ | decreasing |
| $f''>0$ ($f'$ increasing) | concave up |
| $f''<0$ ($f'$ decreasing) | concave down |
| $f'$ changes sign | at a local extremum |
| $f''$ changes sign | at an inflection point |

A graph can be increasing and concave down at once (rising but levelling off), e.g. $\ln x$.`,
    checks: [{
      p: 'f is increasing and concave down on an interval. Which describes f\'?',
      hint: 'f\' sign and direction.',
      choices: ['Positive and decreasing', 'Positive and increasing', 'Negative and decreasing', 'Negative and increasing'],
      correct: 0,
      why: 'Increasing ⟹ f\' > 0. Concave down ⟹ f\' decreasing.',
    }],
    qs: [
      {
        stem: 'Population P(t) is increasing at a decreasing rate. Then',
        opts: [["P' > 0 and P'' < 0", 'Correct.'], ["P' > 0 and P'' > 0", 'That is increasing at an increasing rate.'], ["P' < 0 and P'' < 0", 'P is not decreasing.'], ["P' < 0 and P'' > 0", 'No.']],
        sol: "Increasing: P' > 0. Rate decreasing: P'' < 0.",
        concept: 'Language of rates',
      },
    ],
  },
  {
    id: 'calc-u5-5-10',
    title: 'Introduction to Optimization',
    core: r`Optimization finds the best (largest or smallest) value of a quantity subject to a constraint. The key modelling step is writing the quantity to optimize as a function of **one** variable, using the constraint to eliminate the others, and identifying the domain of that variable.

E.g. with 40 m of fencing, a rectangle with sides $x$ and $20-x$ has area $A(x)=x(20-x)$ on $[0,20]$.`,
    checks: [{ p: 'Maximum area of a rectangle with perimeter 40 m (m²)?', hint: 'A = x(20 − x), A\' = 20 − 2x.', num: 100, tol: 0, why: 'x = 10: a 10 × 10 square, area 100 m².' }],
    qs: [
      {
        stem: 'Two positive numbers sum to 12. What is the largest possible value of their product?',
        skill: 'application',
        num: 36,
        tol: 0,
        sol: 'P = x(12 − x), P\' = 12 − 2x = 0 at x = 6; P = 36.',
        concept: 'Setting up an optimization',
      },
    ],
  },
  {
    id: 'calc-u5-5-11',
    title: 'Solving Optimization Problems',
    core: r`Recipe:
1. Draw and label. Name the quantity to optimize.
2. Write it as a function of one variable using the constraint.
3. State the domain.
4. Find critical points.
5. **Justify** it is a max/min: candidates test on a closed interval, or the first/second derivative test.
6. Answer the question asked (it may ask for dimensions, not the maximum value).`,
    example: { title: 'Open box', q: 'Cut squares of side x from the corners of a 12 × 12 sheet and fold up. Maximize the volume.', a: r`$V=x(12-2x)^2$ on $[0,6]$. $V'=(12-2x)(12-6x)=0$ at $x=2$ (or 6). $V(2)=128$, endpoints give 0. Max volume 128 at $x=2$.` },
    checks: [{ p: 'A closed cylinder holds 1000 cm³. The radius minimizing surface area satisfies r³ = 500/π. What is r to 2 d.p.?', hint: 'Cube root of 159.15.', num: 5.42, tol: 0.01, why: '(500/π)^{1/3} ≈ 5.42 cm (height = 2r).' }],
    qs: [
      {
        stem: 'After finding a single critical point x = 4 for area A(x) on (0, ∞), which is a valid justification that it gives the maximum?',
        opts: [["A' > 0 for x < 4 and A' < 0 for x > 4", 'Correct: with one critical point this gives the absolute max.'], ['A(4) is a large number', 'Not a justification.'], ["A'(4) = 0", 'Could be a min or neither.'], ['x = 4 is the midpoint of the domain', 'Irrelevant.']],
        sol: 'The sign change + to − at the only critical point shows an absolute maximum.',
        concept: 'Justifying an optimum',
      },
    ],
  },
  {
    id: 'calc-u5-5-12',
    title: 'Behaviours of Implicit Relations',
    core: r`For a curve given implicitly, find $\frac{dy}{dx}$ implicitly, then:
- **horizontal tangent**: numerator of $\frac{dy}{dx}$ is 0 (denominator not);
- **vertical tangent**: denominator is 0 (numerator not).

Find the actual points by solving together with the original equation. Concavity uses $\frac{d^2y}{dx^2}$ found by differentiating again.`,
    checks: [{ p: r`$x^2+xy+y^2=3$ gives $y'=-\dfrac{2x+y}{x+2y}$. At a horizontal tangent with $x=1$, what is $y$?`, hint: '2x + y = 0.', num: -2, tol: 0, why: 'y = −2x = −2. Check: 1 − 2 + 4 = 3 ✓.' }],
    qs: [
      {
        stem: r`For the circle $x^2+y^2=9$, where are the tangent lines vertical?`,
        opts: [['(3, 0) and (−3, 0)', "Correct: y' = −x/y has denominator 0 when y = 0."], ['(0, 3) and (0, −3)', 'Those are horizontal tangents.'], ['Nowhere', 'Check where y = 0.'], ['At (3, 3)', 'Not on the circle.']],
        sol: "y' = −x/y. The denominator is 0 (numerator not) when y = 0, i.e. x = ±3.",
        concept: 'Vertical tangents from dy/dx',
      },
    ],
  },

  /* ---------------- Unit 6: Integration ---------------- */
  {
    id: 'calc-u6-6-1',
    title: 'Exploring Accumulations of Change',
    core: r`If $r(t)$ is a rate, the **area** under its graph from $a$ to $b$ is the accumulated amount of change. For constant rates this is just rate × time; for varying rates we add up rectangles.

Area above the axis counts as positive change, below as negative. Units: (rate units) × (time units), e.g. (L/min)(min) = L.`,
    checks: [{ p: 'Water flows at 3 L/min for 4 min, then 5 L/min for 2 min. Total water (L)?', hint: 'Add the rectangles.', num: 22, tol: 0, why: '12 + 10 = 22 L.' }],
    qs: [
      {
        stem: 'v(t) in m/s is 4 for 0 ≤ t ≤ 3 and −2 for 3 < t ≤ 5. Net displacement on [0, 5]?',
        skill: 'application',
        num: 8,
        tol: 0,
        unit: 'm',
        sol: '4·3 + (−2)·2 = 12 − 4 = 8 m.',
        concept: 'Signed area as net change',
      },
    ],
  },
  {
    id: 'calc-u6-6-3',
    title: 'Riemann Sums and Definite Integral Notation',
    core: r`A Riemann sum $\sum_{i=1}^n f(x_i^*)\Delta x$ approximates area with $n$ rectangles. Taking $n\to\infty$ gives the **definite integral**:
$$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^n f(x_i)\,\Delta x,\quad \Delta x=\frac{b-a}{n},\ x_i=a+i\Delta x.$$

Recognising the reverse: $\lim\sum_{i=1}^n\left(1+\frac{2i}{n}\right)^2\frac2n=\int_1^3x^2\,dx$ (Δx = 2/n, starting at 1).`,
    checks: [{
      p: r`$\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\sqrt{\tfrac{i}{n}}\cdot\tfrac1n$ equals`,
      hint: 'Δx = 1/n, xᵢ = i/n.',
      choices: [r`$\int_0^1\sqrt x\,dx$`, r`$\int_1^2\sqrt x\,dx$`, r`$\int_0^n\sqrt x\,dx$`, r`$\sqrt{n}$`],
      correct: 0,
      why: 'Δx = 1/n on [0, 1] with right endpoints i/n.',
    }],
    qs: [
      {
        stem: r`Which integral equals $\displaystyle\lim_{n\to\infty}\sum_{i=1}^n\left(2+\frac{3i}{n}\right)^3\frac3n$?`,
        opts: [[r`$\int_2^5x^3\,dx$`, 'Correct: Δx = 3/n starting at 2.'], [r`$\int_0^3x^3\,dx$`, 'The sample points start at 2.'], [r`$\int_2^3x^3\,dx$`, 'The width is 3, not 1.'], [r`$\int_0^5x^3\,dx$`, 'Starts at 2.']],
        sol: 'a = 2, Δx = (b − a)/n = 3/n ⟹ b = 5.',
        concept: 'Converting limits of sums to integrals',
      },
    ],
  },
  {
    id: 'calc-u6-6-4',
    title: 'FTC and Accumulation Functions',
    core: r`An **accumulation function** $F(x)=\int_a^x f(t)\,dt$ gives the area from a fixed start $a$ to a moving end $x$.

**FTC Part 1**: if $f$ is continuous, $F'(x)=f(x)$. Accumulation and differentiation undo each other. With a variable upper limit $g(x)$, the chain rule gives
$$\frac{d}{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x).$$`,
    checks: [{ p: r`$F(x)=\int_0^x\sqrt{t^2+9}\,dt$. Find $F'(4)$.`, hint: 'FTC 1: plug in.', num: 5, tol: 0, why: '√(16 + 9) = 5.' }],
    qs: [
      {
        stem: r`$\dfrac{d}{dx}\displaystyle\int_1^{x^2}\ln t\,dt$ =`,
        opts: [[r`$2x\ln(x^2)$`, 'Correct: chain rule.'], [r`$\ln(x^2)$`, 'Missing g\'(x) = 2x.'], [r`$\ln x$`, 'Substitute the upper limit.'], [r`$\frac{1}{x^2}$`, 'No.']],
        sol: 'f(g(x))g\'(x) = ln(x²)·2x.',
        concept: 'FTC 1 with the chain rule',
      },
    ],
  },
  {
    id: 'calc-u6-6-5',
    title: 'Behaviour of Accumulation Functions',
    core: r`For $g(x)=\int_a^x f(t)\,dt$, the graph of $f$ is the graph of $g'$. So:
- $g$ increases where $f>0$ and decreases where $f<0$;
- $g$ has local extrema where $f$ changes sign;
- $g$ is concave up where $f$ is increasing;
- $g(a)=0$, and values of $g$ are signed areas under $f$ from $a$.`,
    checks: [{ p: r`$f$ is positive on $(0,2)$ and negative on $(2,5)$. $g(x)=\int_0^xf$. At which $x$ is $g$ maximised on $[0,5]$ (if the area on $(2,5)$ is smaller than on $(0,2)$)?`, hint: 'g increases then decreases.', num: 2, tol: 0, why: 'g rises until 2 then falls.' }],
    qs: [
      {
        stem: 'g(x) = ∫₀ˣ f(t) dt. The graph of f is increasing on (1, 3). Then on (1, 3), g is',
        opts: [['Concave up', "Correct: g' = f increasing."], ['Increasing', 'That depends on the sign of f, not its direction.'], ['Concave down', 'Reverse.'], ['Positive', 'Not necessarily.']],
        sol: "g'' = f' > 0, so g is concave up.",
        concept: 'Reading an accumulation function',
      },
    ],
  },
  {
    id: 'calc-u6-6-6',
    title: 'Properties of Definite Integrals',
    core: r`- $\int_a^a f=0$; $\int_b^a f=-\int_a^b f$
- $\int_a^b f+\int_b^c f=\int_a^c f$ (additivity)
- $\int_a^b[kf+g]=k\int_a^b f+\int_a^b g$
- If $f\le g$ on $[a,b]$, then $\int_a^b f\le\int_a^b g$.
- Odd $f$: $\int_{-a}^a f=0$. Even $f$: $\int_{-a}^a f=2\int_0^a f$.`,
    checks: [{ p: r`$\int_0^5 f=7$ and $\int_0^2 f=3$. Find $\int_2^5 f$.`, hint: 'Additivity.', num: 4, tol: 0, why: '7 − 3 = 4.' }],
    qs: [
      {
        stem: r`If $\int_1^4 f(x)\,dx=6$, what is $\int_4^1[2f(x)+1]\,dx$?`,
        skill: 'application',
        num: -15,
        tol: 0,
        sol: '∫₁⁴(2f + 1) = 12 + 3 = 15; reversing limits gives −15.',
        concept: 'Linearity and reversing limits',
      },
    ],
  },
  {
    id: 'calc-u6-6-7',
    title: 'FTC and Definite Integrals',
    core: r`**FTC Part 2**: if $F'=f$ (F is any antiderivative), then
$$\int_a^b f(x)\,dx=F(b)-F(a).$$

Equivalently, the integral of a rate gives net change: $\int_a^b F'(x)\,dx=F(b)-F(a)$, so $F(b)=F(a)+\int_a^bF'(x)\,dx$. This form is used constantly on the AP exam.`,
    checks: [{ p: r`$\int_1^3(2x+1)\,dx$`, hint: 'Antiderivative x² + x.', num: 10, tol: 0, why: '(9 + 3) − (1 + 1) = 10.' }],
    qs: [
      {
        stem: r`$f(2)=5$ and $f'(x)=3x^2$. Find $f(4)$.`,
        skill: 'application',
        num: 61,
        tol: 0,
        sol: 'f(4) = 5 + ∫₂⁴3x² dx = 5 + (64 − 8) = 61.',
        concept: 'Net change theorem',
      },
    ],
  },
  {
    id: 'calc-u6-6-8',
    title: 'Antiderivatives and Indefinite Integrals',
    core: r`The **indefinite integral** $\int f(x)\,dx=F(x)+C$ is the family of all antiderivatives. Don't forget $+C$.

| $\int$ | result |
|---|---|
| $x^n\ (n\neq-1)$ | $\frac{x^{n+1}}{n+1}+C$ |
| $\frac1x$ | $\ln\lvert x\rvert+C$ |
| $e^x$ | $e^x+C$ |
| $\cos x$ | $\sin x+C$ |
| $\sin x$ | $-\cos x+C$ |
| $\sec^2x$ | $\tan x+C$ |
| $\frac{1}{1+x^2}$ | $\arctan x+C$ |
| $\frac{1}{\sqrt{1-x^2}}$ | $\arcsin x+C$ |`,
    checks: [{ p: r`$F(x)=\int(6x^2-4)\,dx$ with $F(0)=1$. Find $F(1)$.`, hint: 'F = 2x³ − 4x + C.', num: -1, tol: 0, why: 'C = 1, F(1) = 2 − 4 + 1 = −1.' }],
    qs: [
      {
        stem: r`$\int\frac{1}{x}\,dx$ =`,
        opts: [[r`$\ln|x|+C$`, 'Correct.'], [r`$\frac{x^0}{0}+C$`, 'The power rule fails at n = −1.'], [r`$-\frac{1}{x^2}+C$`, 'That is a derivative.'], [r`$\ln x$`, 'Needs |x| and +C.']],
        sol: 'The special case n = −1 gives ln|x| + C.',
        concept: 'Basic antiderivatives',
      },
    ],
  },
  {
    id: 'calc-u6-6-9',
    title: 'Integration by Substitution',
    core: r`**u-substitution** reverses the chain rule. Look for a function and its derivative (up to a constant):
1. Let $u=g(x)$; then $du=g'(x)\,dx$.
2. Rewrite everything in $u$.
3. Integrate; substitute back (or, for definite integrals, **change the limits** to $u(a)$ and $u(b)$).`,
    example: { title: 'Substitution', q: r`$\int 2x\cos(x^2)\,dx$`, a: r`$u=x^2$, $du=2x\,dx$: $\int\cos u\,du=\sin(x^2)+C$.` },
    checks: [{ p: r`$\int_0^1 2x(x^2+1)^3\,dx$`, hint: 'u = x² + 1 from 1 to 2.', num: 3.75, tol: 0.001, why: '∫₁²u³du = (16 − 1)/4 = 3.75.' }],
    qs: [
      {
        stem: r`$\int\dfrac{x}{x^2+4}\,dx$ =`,
        opts: [[r`$\frac12\ln(x^2+4)+C$`, 'Correct: u = x² + 4, du = 2x dx.'], [r`$\ln(x^2+4)+C$`, 'Missing the factor 1/2.'], [r`$\frac12\arctan\frac x2+C$`, 'That is ∫1/(x² + 4).'], [r`$\frac{x^2}{2}\ln(x^2+4)$`, 'No.']],
        sol: '½∫du/u = ½ ln|u| + C.',
        concept: 'u-substitution',
      },
    ],
  },
  {
    id: 'calc-u6-6-10',
    title: 'Long Division and Completing the Square',
    core: r`- If the numerator's degree ≥ the denominator's, **divide first**: $\frac{x^2+1}{x+1}=x-1+\frac{2}{x+1}$.
- For $\frac{1}{x^2+bx+c}$ with no real roots, **complete the square** to reach the arctan form:
$$\int\frac{dx}{(x-h)^2+k^2}=\frac1k\arctan\frac{x-h}{k}+C.$$`,
    checks: [{ p: r`$\int_0^1\dfrac{x^2}{x+1}\,dx$ (3 d.p.)`, hint: 'x²/(x+1) = x − 1 + 1/(x+1).', num: 0.193, tol: 0.002, why: '1/2 − 1 + ln 2 ≈ 0.193.' }],
    qs: [
      {
        stem: r`$\int\dfrac{dx}{x^2+2x+5}$ =`,
        opts: [[r`$\frac12\arctan\frac{x+1}{2}+C$`, 'Correct: (x+1)² + 4.'], [r`$\arctan(x+1)+C$`, 'k = 2, not 1.'], [r`$\ln|x^2+2x+5|+C$`, 'Numerator is not the derivative.'], [r`$\frac12\arctan\frac{x-1}{2}+C$`, 'Sign of the shift.']],
        sol: 'x² + 2x + 5 = (x+1)² + 2²; use the arctan form with k = 2.',
        concept: 'Completing the square',
      },
    ],
  },
  {
    id: 'calc-u6-6-11',
    title: 'Integration by Parts',
    core: r`$$\int u\,dv=uv-\int v\,du$$
Reverses the product rule. Choose $u$ to be something that gets simpler when differentiated. **LIATE** order is a guide: Logarithmic, Inverse trig, Algebraic, Trig, Exponential.

Sometimes it must be repeated (e.g. $x^2e^x$), or loops back to the original integral (e.g. $e^x\sin x$), which you then solve for algebraically. A **tabular** method speeds up repeated parts.`,
    example: { title: 'Parts', q: r`$\int xe^x\,dx$`, a: r`$u=x$, $dv=e^xdx$: $xe^x-\int e^x\,dx=e^x(x-1)+C$.` },
    checks: [{ p: r`$\int_1^e\ln x\,dx$`, hint: 'u = ln x, dv = dx.', num: 1, tol: 0.001, why: '[x ln x − x]₁ᵉ = (e − e) − (0 − 1) = 1.' }],
    qs: [
      {
        stem: r`For $\int x\cos x\,dx$, the best choice is`,
        opts: [['u = x, dv = cos x dx', 'Correct: x simplifies to 1.'], ['u = cos x, dv = x dx', 'This makes the integral harder.'], ['u = x cos x, dv = dx', 'No progress.'], ['Substitution u = x²', 'There is no x² inside.']],
        sol: 'u = x gives x sin x − ∫ sin x dx = x sin x + cos x + C.',
        concept: 'Choosing u in integration by parts',
      },
    ],
  },
  {
    id: 'calc-u6-6-12',
    title: 'Linear Partial Fractions',
    core: r`A rational function whose denominator factors into distinct linear factors can be split:
$$\frac{px+q}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b},$$
then each term integrates to a log. Find $A$, $B$ by multiplying through and substituting $x=a$, $x=b$ (the cover-up method).`,
    example: { title: 'Decompose', q: r`$\int\frac{1}{x^2-1}\,dx$`, a: r`$\frac{1}{(x-1)(x+1)}=\frac{1/2}{x-1}-\frac{1/2}{x+1}$, giving $\frac12\ln\left|\frac{x-1}{x+1}\right|+C$.` },
    checks: [{ p: r`$\dfrac{5x-1}{(x-1)(x+1)}=\dfrac{A}{x-1}+\dfrac{B}{x+1}$. Find $A$.`, hint: 'Cover up x − 1, set x = 1.', num: 2, tol: 0, why: '(5 − 1)/(1 + 1) = 2 (and B = 3).' }],
    qs: [
      {
        stem: r`Compute $\int_2^3\dfrac{dx}{x(x-1)}$ to 3 d.p.`,
        skill: 'application',
        num: 0.288,
        tol: 0.002,
        sol: '1/(x(x−1)) = 1/(x−1) − 1/x. [ln(x−1) − ln x]₂³ = (ln 2 − ln 3) − (0 − ln 2) = 2 ln 2 − ln 3 ≈ 0.288.',
        concept: 'Partial fractions',
      },
    ],
  },
  {
    id: 'calc-u6-6-13',
    title: 'Improper Integrals',
    core: r`An integral is **improper** if a limit is infinite or the integrand is unbounded somewhere on the interval. Define it as a limit:
$$\int_1^\infty f(x)\,dx=\lim_{b\to\infty}\int_1^b f(x)\,dx.$$
It **converges** if the limit is finite, otherwise **diverges**.

Key fact: $\int_1^\infty\frac{1}{x^p}\,dx$ converges iff $p>1$; $\int_0^1\frac{1}{x^p}\,dx$ converges iff $p<1$.`,
    checks: [{ p: r`$\int_1^\infty\frac{1}{x^2}\,dx$`, hint: '[−1/x]₁^b → 1', num: 1, tol: 0, why: 'lim (1 − 1/b) = 1.' }],
    qs: [
      {
        stem: r`Which improper integral converges?`,
        opts: [[r`$\int_1^\infty e^{-x}\,dx$`, 'Correct: equals 1/e.'], [r`$\int_1^\infty\frac1x\,dx$`, 'Diverges (ln b → ∞).'], [r`$\int_1^\infty\frac{1}{\sqrt x}\,dx$`, 'p = 1/2 ≤ 1 diverges.'], [r`$\int_0^1\frac{1}{x^2}\,dx$`, 'Near 0 needs p < 1.']],
        sol: '∫₁^∞ e^{−x} dx = lim (e^{−1} − e^{−b}) = 1/e.',
        concept: 'Convergence of improper integrals',
      },
    ],
  },
  {
    id: 'calc-u6-6-14',
    title: 'Selecting Techniques for Antidifferentiation',
    core: r`Decision guide:
1. Basic rule after algebra (expand, split fractions, use identities)?
2. A function and its derivative present? → **substitution**.
3. A product of unlike types ($x\,e^x$, $x\ln x$)? → **parts**.
4. A rational function? → **long division** if top-heavy; **partial fractions** if the denominator factors; **complete the square** (arctan) if it does not.
5. Infinite limit or vertical asymptote? → **improper**: write as a limit.`,
    checks: [{
      p: r`Best technique for $\int\frac{3x^2}{x^3+1}\,dx$?`,
      hint: 'Is the numerator the derivative of the denominator?',
      choices: ['u-substitution', 'Integration by parts', 'Partial fractions', 'Completing the square'],
      correct: 0,
      why: 'u = x³ + 1, du = 3x² dx: answer ln|x³ + 1| + C.',
    }],
    qs: [
      {
        stem: r`Best first step for $\int x^2\ln x\,dx$?`,
        opts: [['Integration by parts with u = ln x', 'Correct (LIATE).'], ['Substitution u = x²', 'No du present.'], ['Partial fractions', 'Not a rational function.'], ['Integration by parts with u = x²', 'Then you must integrate ln x, which is harder.']],
        sol: 'u = ln x, dv = x² dx gives (x³/3) ln x − ∫x²/3 dx = (x³/3) ln x − x³/9 + C.',
        concept: 'Choosing a technique',
      },
    ],
  },

  /* ---------------- Unit 7: Differential equations ---------------- */
  {
    id: 'calc-u7-7-1',
    title: 'Modelling with Differential Equations',
    core: r`A **differential equation** relates a function to its derivatives. Many models come from a sentence about rates:
- "grows at a rate proportional to its size": $\frac{dy}{dt}=ky$;
- "cools at a rate proportional to the difference from room temperature $T_r$" (Newton): $\frac{dT}{dt}=-k(T-T_r)$;
- "proportional to both its size and the room left to grow" (logistic): $\frac{dP}{dt}=kP(L-P)$.`,
    checks: [{
      p: 'Which equation says "the rate of change of V is inversely proportional to the square root of V"?',
      hint: 'Inversely proportional to a quantity: k divided by it.',
      choices: [r`$\frac{dV}{dt}=\frac{k}{\sqrt V}$`, r`$\frac{dV}{dt}=k\sqrt V$`, r`$V=\frac{k}{\sqrt t}$`, r`$\frac{dV}{dt}=-kV^2$`],
      correct: 0,
      why: 'Inverse proportion to √V means k/√V.',
    }],
    qs: [
      {
        stem: 'A rumour spreads at a rate proportional to the product of the number who have heard it (y) and the number who have not (N − y). The model is',
        opts: [[r`$\frac{dy}{dt}=ky(N-y)$`, 'Correct: logistic.'], [r`$\frac{dy}{dt}=ky$`, 'Ignores those who have not heard.'], [r`$\frac{dy}{dt}=k(N-y)$`, 'Ignores y.'], [r`$y=ke^{Nt}$`, 'Not a differential equation.']],
        sol: 'Product of y and N − y gives the logistic form.',
        concept: 'Translating words into differential equations',
      },
    ],
  },
  {
    id: 'calc-u7-7-2',
    title: 'Verifying Solutions',
    core: r`To check that $y=f(x)$ solves a differential equation, compute the needed derivatives and substitute into both sides. If the equation holds for all $x$ in the interval, it is a solution.

A **general solution** contains an arbitrary constant; a **particular solution** has the constant fixed by an initial condition.`,
    checks: [{
      p: r`Which function solves $y''+y=0$?`,
      hint: 'Differentiate twice.',
      choices: [r`$y=3\sin x$`, r`$y=e^x$`, r`$y=x^2$`, r`$y=e^{-x}$`],
      correct: 0,
      why: 'y\'\' = −3 sin x, so y\'\' + y = 0 ✓.',
    }],
    qs: [
      {
        stem: r`For what value of $k$ is $y=e^{kx}$ a solution of $y'=4y$?`,
        skill: 'application',
        num: 4,
        tol: 0,
        sol: 'y\' = k e^{kx} = 4e^{kx} ⟹ k = 4.',
        concept: 'Verifying a solution',
      },
    ],
  },
  {
    id: 'calc-u7-7-3',
    title: 'Sketching Slope Fields',
    core: r`For $\frac{dy}{dx}=F(x,y)$, a **slope field** draws a short segment at each grid point $(x,y)$ with slope $F(x,y)$. Solution curves follow the segments.

Tips: if $F$ depends only on $x$, slopes are the same along each vertical column; if only on $y$, the same along each horizontal row. Where $F=0$ the segments are horizontal.`,
    checks: [{ p: r`For $\frac{dy}{dx}=x-y$, what slope is drawn at $(3,1)$?`, hint: 'Substitute.', num: 2, tol: 0, why: '3 − 1 = 2.' }],
    qs: [
      {
        stem: 'In a slope field, every segment in each horizontal row has the same slope. The differential equation could be',
        opts: [[r`$\frac{dy}{dx}=y^2-1$`, 'Correct: depends only on y.'], [r`$\frac{dy}{dx}=x^2$`, 'That gives constant columns.'], [r`$\frac{dy}{dx}=x+y$`, 'Depends on both.'], [r`$\frac{dy}{dx}=xy$`, 'Depends on both.']],
        sol: 'Constant along rows ⟹ the slope depends on y alone.',
        concept: 'Reading slope fields',
      },
    ],
  },
  {
    id: 'calc-u7-7-4',
    title: 'Reasoning Using Slope Fields',
    core: r`A slope field shows behaviour without solving:
- **Equilibrium solutions**: constant $y=c$ where $\frac{dy}{dx}=0$ for all $x$ (horizontal rows of flat segments).
- **Stable** equilibrium: nearby solutions move toward it; **unstable**: they move away.
- The long-run behaviour ($t\to\infty$) of a solution through a point can be read from the field.`,
    checks: [{ p: r`Equilibrium solutions of $\frac{dy}{dt}=y(3-y)$: enter the positive one.`, hint: 'Set dy/dt = 0.', num: 3, tol: 0, why: 'y = 0 and y = 3.' }],
    qs: [
      {
        stem: r`For $\frac{dy}{dt}=y(3-y)$ with $y(0)=1$, what is $\lim_{t\to\infty}y(t)$?`,
        skill: 'application',
        num: 3,
        tol: 0,
        sol: 'For 0 < y < 3, dy/dt > 0, so y rises toward the stable equilibrium y = 3.',
        concept: 'Stable equilibria',
      },
    ],
  },
  {
    id: 'calc-u7-7-5',
    title: "Euler's Method",
    core: r`Euler's method approximates a solution by walking along tangent lines in steps of size $h$:
$$y_{n+1}=y_n+h\cdot F(x_n,y_n),\qquad x_{n+1}=x_n+h.$$
A smaller step gives a better approximation. If the solution is concave up, Euler **underestimates** (tangent lines lie below the curve); concave down → overestimates.`,
    example: { title: 'Two steps', q: r`$y'=x+y$, $y(0)=1$, $h=0.5$. Approximate $y(1)$.`, a: r`Step 1: slope $0+1=1$, $y_1=1+0.5(1)=1.5$. Step 2: slope $0.5+1.5=2$, $y_2=1.5+0.5(2)=2.5$.` },
    checks: [{ p: r`$y'=2y$, $y(0)=1$, $h=0.1$. One Euler step gives $y(0.1)\approx$ ?`, hint: '1 + 0.1·2', num: 1.2, tol: 0.001, why: 'True value e^{0.2} ≈ 1.221: Euler underestimates (concave up).' }],
    qs: [
      {
        stem: r`$\frac{dy}{dx}=x^2$, $y(1)=2$. Use Euler with two steps of $h=0.5$ to approximate $y(2)$.`,
        skill: 'application',
        num: 3.625,
        tol: 0.001,
        sol: 'Slope at (1, 2): 1 → y = 2.5 at x = 1.5. Slope at 1.5: 2.25 → y = 2.5 + 1.125 = 3.625.',
        concept: "Euler's method",
      },
    ],
  },
  {
    id: 'calc-u7-7-6',
    title: 'Separation of Variables',
    core: r`If $\frac{dy}{dx}=g(x)\,h(y)$, separate and integrate:
$$\int\frac{dy}{h(y)}=\int g(x)\,dx.$$
Add **one** constant $C$ (on the $x$ side), then solve for $y$ if possible. Watch out: dividing by $h(y)$ may lose equilibrium solutions where $h(y)=0$.`,
    example: { title: 'Separate', q: r`Solve $\frac{dy}{dx}=\frac{x}{y}$.`, a: r`$\int y\,dy=\int x\,dx\Rightarrow\frac{y^2}{2}=\frac{x^2}{2}+C\Rightarrow y^2=x^2+C$.` },
    checks: [{
      p: r`Separating $\frac{dy}{dx}=xy^2$ gives`,
      hint: 'y terms with dy.',
      choices: [r`$\int y^{-2}\,dy=\int x\,dx$`, r`$\int y^2\,dy=\int x\,dx$`, r`$\int dy=\int xy^2\,dx$`, r`$\int x\,dy=\int y^2\,dx$`],
      correct: 0,
      why: 'Divide both sides by y² and multiply by dx.',
    }],
    qs: [
      {
        stem: r`The general solution of $\frac{dy}{dx}=3x^2y$ ($y>0$) is`,
        opts: [[r`$y=Ce^{x^3}$`, 'Correct.'], [r`$y=e^{x^3}+C$`, 'C must multiply after exponentiating.'], [r`$y=x^3+C$`, 'Forgot to separate y.'], [r`$y=Ce^{3x^2}$`, 'Integrate 3x², do not copy it.']],
        sol: 'ln y = x³ + C ⟹ y = e^{x³ + C} = Ae^{x³}.',
        concept: 'Separation of variables',
      },
    ],
  },
  {
    id: 'calc-u7-7-7',
    title: 'Particular Solutions from Initial Conditions',
    core: r`After separating and integrating, substitute the initial condition **immediately** (before solving for $y$) to find $C$. Then solve for $y$ and state the domain on which the solution is valid (it must contain the initial $x$ and keep the expression defined).

On the AP exam, a separation-of-variables FRQ awards points for: separating, antiderivatives, the constant of integration, using the initial condition, and solving for $y$.`,
    checks: [{ p: r`$\frac{dy}{dx}=\frac{x}{y}$, $y(0)=3$. Find $y(4)$.`, hint: 'y² = x² + C; use (0, 3).', num: 5, tol: 0, why: 'C = 9, y = √(x² + 9), y(4) = 5.' }],
    qs: [
      {
        stem: r`$\frac{dy}{dx}=2y$, $y(0)=5$. What is $y(1)$ (2 d.p.)?`,
        skill: 'application',
        num: 36.95,
        tol: 0.02,
        sol: 'y = 5e^{2x}; y(1) = 5e² ≈ 36.95.',
        concept: 'Particular solution',
      },
    ],
  },
  {
    id: 'calc-u7-7-8',
    title: 'Exponential Models',
    core: r`$\frac{dy}{dt}=ky$ has solution $y=y_0e^{kt}$. $k>0$: growth; $k<0$: decay.

- **Doubling time** $=\frac{\ln2}{k}$; **half-life** $=\frac{\ln 2}{|k|}$.
- Newton's cooling, $\frac{dT}{dt}=-k(T-T_r)$, gives $T=T_r+(T_0-T_r)e^{-kt}$.`,
    checks: [{ p: 'A culture doubles every 3 hours. What is k (per hour, 3 d.p.)?', hint: 'ln 2 / 3', num: 0.231, tol: 0.001, why: 'k = ln2 / 3 ≈ 0.231.' }],
    qs: [
      {
        stem: 'A substance has a half-life of 10 years. What fraction remains after 30 years?',
        skill: 'application',
        num: 0.125,
        tol: 0.001,
        sol: 'Three half-lives: (1/2)³ = 1/8.',
        concept: 'Half-life',
      },
    ],
  },
  {
    id: 'calc-u7-7-9',
    title: 'Logistic Models',
    core: r`$$\frac{dP}{dt}=kP\left(1-\frac PL\right)$$
models growth limited by a **carrying capacity** $L$. Without solving:
- $P\to L$ as $t\to\infty$ (for $P_0>0$);
- growth is fastest when $P=\frac L2$ (the inflection point of $P$);
- for $P<\frac L2$ the graph is concave up; for $\frac L2<P<L$ concave down.

Solution: $P=\dfrac{L}{1+Ae^{-kt}}$ with $A=\frac{L-P_0}{P_0}$.`,
    checks: [{ p: r`$\frac{dP}{dt}=0.4P\left(1-\frac{P}{800}\right)$. At what population is growth fastest?`, hint: 'L/2.', num: 400, tol: 0, why: 'Half the carrying capacity.' }],
    qs: [
      {
        stem: r`For $\frac{dP}{dt}=0.02P(500-P)$, what is the carrying capacity?`,
        opts: [['500', 'Correct.'], ['0.02', 'That is the rate constant.'], ['250', 'That is where growth is fastest.'], ['10', '0.02 × 500 is the initial relative growth rate.']],
        sol: 'dP/dt = 0 at P = 500, the stable equilibrium.',
        concept: 'Carrying capacity',
      },
    ],
  },
];

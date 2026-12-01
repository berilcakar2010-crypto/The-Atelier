import type { BenchSpec } from '../types';
import { match, order, pick, sort } from './helpers';
import { curve, dial, fmt, slideX, tiltTangent } from './calcKit';

const { PI, sqrt, exp, log, sin, tan, abs, atan, asin } = Math;

/** AP Calculus BC benches, units 0–3. */
export const CALC_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 0 ---------------- */
  {
    id: 'calc-u0-functions',
    title: 'Function Machine',
    intro: 'Feed inputs into functions, chain them, and run them backwards.',
    rounds: [
      match('Match each description to its formula.', [
        ['Double the input, then add 1', '$f(x)=2x+1$'],
        ['Add 1, then double', '$f(x)=2(x+1)$'],
        ['Square the input, then subtract 3', '$f(x)=x^2-3$'],
        ['Subtract 3, then square', '$f(x)=(x-3)^2$'],
      ], 'The order of operations is the order of the machine. Composition is just chaining machines.'),
      slideX({
        prompt: 'The curve is $f(x)=x^3+1$. Slide the point to the input that gives output **9**, i.e. find $f^{-1}(9)$.',
        f: (x) => x ** 3 + 1, x: [-2, 3], y: [-8, 28], target: 2, tol: 0.08, step: 0.02, start: -1,
        readout: (v) => `f(${fmt(v, 2)}) = ${fmt(v ** 3 + 1, 2)}`, guides: [9],
        why: 'An inverse runs the machine backwards: find the input whose output is 9. Here $x^3=8$, so $x=2$.',
      }),
      sort('Is it a function of $x$?', ['Function', 'Not a function'], [
        ['$y=x^2$', 0], ['$x^2+y^2=1$', 1], ['$y=\\sqrt{x}$', 0], ['$x=y^2$', 1], ['$y=|x|$', 0],
      ], 'A function gives exactly one output per input: the vertical line test.'),
    ],
  },
  {
    id: 'calc-u0-algebra',
    title: 'Algebra Workbench',
    intro: 'Factor, cancel and solve without dividing by zero.',
    rounds: [
      order('Put the steps for solving $x^2=5x$ in order.', [
        'Move everything to one side: $x^2-5x=0$',
        'Factor: $x(x-5)=0$',
        'Set each factor to zero',
        'Solutions: $x=0$ or $x=5$',
      ], 'Factoring keeps every solution; dividing by $x$ would lose $x=0$.'),
      match('Match the expression to its factored form.', [
        ['$x^2-9$', '$(x-3)(x+3)$'],
        ['$x^2-5x+6$', '$(x-2)(x-3)$'],
        ['$x^3-1$', '$(x-1)(x^2+x+1)$'],
        ['$x^2+2x+1$', '$(x+1)^2$'],
      ], 'Factoring is the key move for limits like $\\frac{x^2-9}{x-3}$.'),
      slideX({
        prompt: 'The parabola is $y=x^2-5x+6$. Slide the point to its **larger root**.',
        f: (x) => x * x - 5 * x + 6, x: [0, 5], y: [-1, 6], target: 3, tol: 0.08, step: 0.02, start: 4.5, guides: [0],
        why: '$(x-2)(x-3)=0$ gives roots 2 and 3, where the graph crosses the axis.',
      }),
    ],
  },
  {
    id: 'calc-u0-explog',
    title: 'Growth & Logs Bench',
    intro: 'Watch exponentials explode and logs undo them.',
    rounds: [
      slideX({
        prompt: 'The curve is $y=2^x$. Slide to the $x$ where $2^x=10$ (that is, $\\log_2 10$).',
        f: (x) => 2 ** x, x: [0, 4.5], y: [0, 20], target: log(10) / log(2), tol: 0.05, step: 0.01, start: 1,
        readout: (v) => `2^x = ${fmt(2 ** v, 2)}`, guides: [10],
        why: '$x=\\frac{\\ln10}{\\ln2}\\approx3.32$. A logarithm answers "what power gives this number?".',
      }),
      match('Match the rule.', [
        ['$\\ln(ab)$', '$\\ln a+\\ln b$'],
        ['$\\ln(a^k)$', '$k\\ln a$'],
        ['$e^{\\ln x}$', '$x$'],
        ['$\\ln(a/b)$', '$\\ln a-\\ln b$'],
      ], 'Logs turn multiplication into addition and powers into multiplication.'),
      dial({
        prompt: 'A drug decays as $A=100\\cdot(1/2)^{t/5}$ mg. Set $t$ (hours) so that **25 mg** remain.',
        label: 'Time', range: [0, 20], step: 0.1, start: 2, unit: 'h',
        value: (t) => 100 * 0.5 ** (t / 5), target: 25, tol: 1.5,
        readout: (t) => `A = ${fmt(100 * 0.5 ** (t / 5), 1)} mg`,
        reveal: (t) => `At t = ${fmt(t, 1)} h, A = ${fmt(100 * 0.5 ** (t / 5), 1)} mg. Two half-lives (10 h) leave a quarter.`,
        plot: { x: [0, 20], y: [0, 105], xLabel: 'hours', yLabel: 'mg', series: () => [curve((t) => 100 * 0.5 ** (t / 5), 0, 20)], dots: (t) => [[t, 100 * 0.5 ** (t / 5)]], guides: [25] },
        why: 'Each half-life halves the amount: 100 → 50 → 25.',
      }),
    ],
  },
  {
    id: 'calc-u0-trig',
    title: 'Unit Circle Bench',
    intro: 'Spin the angle and read sine and cosine off the circle.',
    rounds: [
      match('Match the angle to $(\\cos\\theta,\\sin\\theta)$.', [
        ['$\\frac{\\pi}{6}$', '$\\left(\\frac{\\sqrt3}{2},\\frac12\\right)$'],
        ['$\\frac{\\pi}{4}$', '$\\left(\\frac{\\sqrt2}{2},\\frac{\\sqrt2}{2}\\right)$'],
        ['$\\frac{\\pi}{3}$', '$\\left(\\frac12,\\frac{\\sqrt3}{2}\\right)$'],
        ['$\\frac{\\pi}{2}$', '$(0,1)$'],
        ['$\\pi$', '$(-1,0)$'],
      ], 'Cosine is the $x$-coordinate and sine the $y$-coordinate of the point on the unit circle.'),
      slideX({
        prompt: 'The curve is $y=\\sin x$. Slide to the first positive $x$ where $\\sin x=\\frac12$.',
        f: sin, x: [0, 2 * PI], y: [-1.2, 1.2], target: PI / 6, tol: 0.05, step: 0.01, start: 2, guides: [0.5],
        why: '$\\sin\\frac\\pi6=\\frac12$, so $x=\\frac\\pi6\\approx0.52$. The next solution is $\\frac{5\\pi}{6}$.',
      }),
      dial({
        prompt: 'Set $b$ so that $y=\\sin(bx)$ has period **$\\pi$** (one full wave between 0 and $\\pi$).',
        label: 'b', range: [0.5, 4], step: 0.05, start: 1,
        value: (b) => (2 * PI) / b, target: PI, tol: 0.2,
        readout: (b) => `period = ${fmt((2 * PI) / b, 3)}`,
        reveal: (b) => `With b = ${fmt(b, 2)} the period is ${fmt((2 * PI) / b, 3)}. Period = 2π/b, so b = 2.`,
        plot: { x: [0, 2 * PI], y: [-1.3, 1.3], xLabel: 'x', yLabel: 'y', series: (b) => [curve((x) => sin(b * x), 0, 2 * PI, 240)] },
        why: 'Multiplying $x$ by $b$ squeezes the wave horizontally by a factor $b$.',
      }),
    ],
  },
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'calc-u1-1-1',
    title: 'Instant Speed Bench',
    intro: 'Shrink the time window until average speed becomes speed at an instant.',
    rounds: [
      dial({
        prompt: 'A ball has $s(t)=t^2$. Shrink the window $h$ until the average speed on $[1,1+h]$ is within **0.05** of the instantaneous speed 2.',
        label: 'Window h', range: [0.01, 1], step: 0.01, start: 1,
        value: (h) => ((1 + h) ** 2 - 1) / h, target: 2, tol: 0.2,
        readout: (h) => `average speed = ${fmt(((1 + h) ** 2 - 1) / h, 3)} m/s`,
        reveal: (h) => `Average speed on [1, ${fmt(1 + h, 2)}] is ${fmt(2 + h, 3)}. It equals 2 + h, so it approaches 2 as h → 0.`,
        plot: { x: [0, 2.2], y: [0, 4.5], xLabel: 't', yLabel: 's', series: (h) => [curve((t) => t * t, 0, 2.2), [[0, 1 - (2 + h)], [2.2, 1 + (2 + h) * 1.2]]], dots: (h) => [[1, 1], [1 + h, (1 + h) ** 2]] },
        why: 'The secant slope $\\frac{(1+h)^2-1}{h}=2+h$ tends to 2: the instantaneous speed is a limit.',
      }),
      order('Order the idea of instantaneous speed.', [
        'Pick two times close together',
        'Compute the average speed between them',
        'Shrink the gap between the times',
        'Read off the value the averages approach',
      ], 'Calculus defines change at an instant as the limit of average change.'),
    ],
  },
  {
    id: 'calc-u1-limits',
    title: 'Limit Detective Bench',
    intro: 'Approach a point from both sides and see where the values head.',
    rounds: [
      dial({
        prompt: 'For $f(x)=\\frac{x^2-4}{x-2}$, move $x$ toward 2 (the function is undefined at 2). Stop when $f(x)$ is within 0.02 of the limit.',
        label: 'x', range: [1, 1.99], step: 0.01, start: 1,
        value: (x) => (x * x - 4) / (x - 2), target: 4, tol: 0.08,
        readout: (x) => `f(${fmt(x, 2)}) = ${fmt((x * x - 4) / (x - 2), 3)}`,
        reveal: (x) => `f(${fmt(x, 2)}) = ${fmt(x + 2, 3)}. The values approach 4: the limit is 4 even though f(2) is undefined.`,
        plot: { x: [0, 4], y: [0, 7], xLabel: 'x', yLabel: 'f(x)', series: () => [curve((x) => (abs(x - 2) < 1e-9 ? NaN : x + 2), 0, 4)], dots: (x) => [[x, x + 2]], guides: [4] },
        why: 'For $x\\neq2$, $f(x)=x+2$. A limit cares about nearby values, not the value at the point.',
      }),
      pick('Which statements about $\\lim_{x\\to a}f(x)=L$ are true?', [
        ['$f(a)$ may be undefined', true],
        ['$f(x)$ gets close to $L$ as $x$ gets close to $a$', true],
        ['$f(a)$ must equal $L$', false],
        ['Both one-sided limits equal $L$', true],
        ['$f(x)$ must reach $L$ exactly', false],
      ], 'A limit is about the trend near $a$ from both sides.'),
    ],
  },
  {
    id: 'calc-u1-1-3',
    title: 'Graph Reading Bench',
    intro: 'Read one-sided limits straight off a graph.',
    rounds: [
      slideX({
        prompt: 'This graph has a jump. Slide the point to the $x$-value where the **two-sided limit fails to exist**.',
        f: (x) => (x < 1 ? x + 2 : x * x + 4), x: [-1, 3], y: [0, 14], target: 1, tol: 0.08, step: 0.02, start: -0.5,
        why: 'At $x=1$ the left side approaches 3 and the right side approaches 5. Different one-sided limits mean no two-sided limit.',
      }),
      match('A graph approaches 3 from the left of $x=1$, 5 from the right, and has a dot at $(1,4)$. Match each quantity.', [
        ['$\\lim_{x\\to1^-}f(x)$', '3'],
        ['$\\lim_{x\\to1^+}f(x)$', '5'],
        ['$f(1)$', '4'],
        ['$\\lim_{x\\to1}f(x)$', 'Does not exist'],
      ], 'Open circles show where the graph heads; a solid dot shows the actual value.'),
    ],
  },
  {
    id: 'calc-u1-1-4',
    title: 'Table Bench',
    intro: 'Estimate a limit by squeezing in from both sides of a table.',
    rounds: [
      dial({
        prompt: 'Estimate $\\lim_{x\\to0}\\frac{\\sin x}{x}$: move $x$ toward 0 until the value stops changing in the third decimal.',
        label: 'x', range: [0.01, 1.5], step: 0.01, start: 1.5,
        value: (x) => sin(x) / x, target: 1, tol: 0.008,
        readout: (x) => `sin(x)/x = ${fmt(sin(x) / x, 4)}`,
        reveal: (x) => `At x = ${fmt(x, 2)}, sin(x)/x = ${fmt(sin(x) / x, 4)}. The table approaches 1.`,
        why: 'This famous limit equals 1 and underpins the derivative of $\\sin x$.',
      }),
      sort('A table near $x=2$: which values support $\\lim_{x\\to 2}f(x)=4$?', ['Supports the limit 4', 'Irrelevant to the limit'], [
        ['$f(1.99)=3.98$', 0], ['$f(2.001)=4.002$', 0], ['$f(1.999)=3.998$', 0], ['$f(2)$ is undefined', 1], ['$f(10)=104$', 1],
      ], 'Only values near 2, from both sides, matter for the limit.'),
    ],
  },
  {
    id: 'calc-u1-1-5',
    title: 'Limit Laws Bench',
    intro: 'Combine known limits with the limit laws.',
    rounds: [
      match('Given $\\lim f=3$ and $\\lim g=-2$ as $x\\to a$, match each limit to its value.', [
        ['$\\lim(f+g)$', '1'],
        ['$\\lim(fg)$', '$-6$'],
        ['$\\lim(2f-g)$', '8'],
        ['$\\lim f^2$', '9'],
        ['$\\lim \\frac{f}{g}$', '$-1.5$'],
      ], 'Limits pass through sums, products, constant multiples and quotients (non-zero denominator).'),
      pick('Which require extra work because the limit laws do not apply directly?', [
        ['$\\lim\\frac fg$ when $\\lim g=0$', true],
        ['$\\lim(f+g)$ when both limits exist', false],
        ['$\\lim(fg)$ when $\\lim f=\\infty$ and $\\lim g=0$', true],
        ['$\\lim 5f$ when $\\lim f=2$', false],
      ], 'Indeterminate forms like 0/0 and ∞·0 need algebra, not the laws.'),
    ],
  },
  {
    id: 'calc-u1-1-6',
    title: 'Algebraic Limit Bench',
    intro: 'Fix 0/0 by factoring or rationalising.',
    rounds: [
      order('Find $\\lim_{x\\to0}\\frac{\\sqrt{x+4}-2}{x}$. Order the steps.', [
        'Substitute: get $\\frac00$, so more work is needed',
        'Multiply top and bottom by $\\sqrt{x+4}+2$',
        'Simplify the top to $x$ and cancel',
        'Substitute into $\\frac{1}{\\sqrt{x+4}+2}$ to get $\\frac14$',
      ], 'The conjugate removes the root that caused 0/0.'),
      match('Match the 0/0 limit to the right algebra.', [
        ['$\\frac{x^2-9}{x-3}$', 'Factor and cancel'],
        ['$\\frac{\\sqrt{x}-3}{x-9}$', 'Multiply by the conjugate'],
        ['$\\frac{\\frac1x-\\frac12}{x-2}$', 'Combine the fractions'],
        ['$\\frac{(2+h)^2-4}{h}$', 'Expand and cancel'],
      ], 'Choose the move that exposes the common factor.'),
    ],
  },
  {
    id: 'calc-u1-1-7',
    title: 'Procedure Picker Bench',
    intro: 'Pick the right tool for each limit.',
    rounds: [
      sort('Which first step?', ['Substitute directly', 'Factor', 'Conjugate', 'Special trig limit'], [
        ['$\\lim_{x\\to2}(x^3+1)$', 0], ['$\\lim_{x\\to1}\\frac{x^2-1}{x-1}$', 1], ['$\\lim_{x\\to9}\\frac{\\sqrt x-3}{x-9}$', 2], ['$\\lim_{x\\to0}\\frac{\\sin5x}{x}$', 3], ['$\\lim_{x\\to\\pi}\\cos x$', 0], ['$\\lim_{x\\to-2}\\frac{x^2-4}{x+2}$', 1],
      ], 'Always try substitution first; 0/0 tells you to reshape the expression.'),
      dial({
        prompt: 'Estimate $\\lim_{x\\to0}\\frac{\\sin 3x}{x}$ by moving $x$ toward 0.',
        label: 'x', range: [0.01, 1], step: 0.01, start: 1,
        value: (x) => sin(3 * x) / x, target: 3, tol: 0.02,
        readout: (x) => `sin(3x)/x = ${fmt(sin(3 * x) / x, 4)}`,
        reveal: (x) => `Value ${fmt(sin(3 * x) / x, 4)}. Since sin(3x)/(3x) → 1, the limit is 3.`,
        why: '$\\frac{\\sin3x}{x}=3\\cdot\\frac{\\sin3x}{3x}\\to3$.',
      }),
    ],
  },
  {
    id: 'calc-u1-1-8',
    title: 'Squeeze Bench',
    intro: 'Trap a wild function between two tame ones.',
    rounds: [
      dial({
        prompt: 'Zoom in on $x^2\\sin\\frac1x$ between the walls $\\pm x^2$. Shrink the window until the walls are within **0.01** of zero.',
        label: 'Window half-width', range: [0.05, 1], step: 0.01, start: 1,
        value: (w) => w * w, target: 0, tol: 0.04,
        readout: (w) => `walls at ±${fmt(w * w, 4)}`,
        reveal: (w) => `Walls at ±${fmt(w * w, 4)}. Both go to 0, so the squeezed function goes to 0.`,
        plot: { x: [-1, 1], y: [-1, 1], xLabel: 'x', yLabel: 'y', series: (w) => [curve((x) => (abs(x) > w ? NaN : x * x * sin(1 / x)), -1, 1, 600), curve((x) => x * x, -1, 1), curve((x) => -x * x, -1, 1)] },
        why: 'If $g\\le f\\le h$ and $g,h\\to L$, then $f\\to L$.',
      }),
      order('Order a squeeze-theorem argument for $\\lim_{x\\to0}x^2\\sin\\frac1x$.', [
        'Note $-1\\le\\sin\\frac1x\\le1$',
        'Multiply by $x^2\\ge0$: $-x^2\\le x^2\\sin\\frac1x\\le x^2$',
        'Both $-x^2$ and $x^2$ go to 0',
        'Conclude the limit is 0',
      ], 'Bound, check both bounds, conclude.'),
    ],
  },
  {
    id: 'calc-u1-1-9',
    title: 'Three Views Bench',
    intro: 'Connect graphs, tables and formulas that describe the same limit.',
    rounds: [
      match('Match each representation of "the limit at 2 is 4 but $f(2)=1$".', [
        ['Graph', 'Open circle at (2, 4), dot at (2, 1)'],
        ['Table', 'Values near 2 approach 4; the entry at 2 is 1'],
        ['Formula', '$f(x)=x+2$ for $x\\neq2$, $f(2)=1$'],
        ['Words', 'Approaching 2 gives values near 4'],
      ], 'All views must tell the same story.'),
      pick('Which are consistent with $\\lim_{x\\to2}f(x)=4$?', [
        ['$f(1.99)=3.99$ and $f(2.01)=4.01$', true],
        ['$f(2)=7$', true],
        ['$f(1.999)=2.1$ and $f(2.001)=6.3$', false],
        ['$f(2)$ undefined', true],
      ], 'The value at 2 can be anything; nearby values must head to 4.'),
    ],
  },
  {
    id: 'calc-u1-1-10',
    title: 'Discontinuity Zoo',
    intro: 'Classify breaks in graphs: holes, jumps and asymptotes.',
    rounds: [
      sort('Classify the discontinuity at the given point.', ['Removable', 'Jump', 'Infinite'], [
        ['$\\frac{x^2-1}{x-1}$ at 1', 0], ['$\\frac{1}{x-3}$ at 3', 2], ['$\\frac{|x|}{x}$ at 0', 1], ['$\\frac{\\sin x}{x}$ at 0', 0], ['$\\tan x$ at $\\frac\\pi2$', 2], ['floor function at 2', 1],
      ], 'Holes have a limit; jumps have different finite one-sided limits; infinite ones blow up.'),
      dial({
        prompt: 'For $f(x)=x+1$ ($x<2$) and $f(x)=x^2+c$ ($x\\ge2$), set $c$ so the **jump size is 0**.',
        label: 'c', range: [-4, 4], step: 0.1, start: 2,
        value: (c) => 4 + c - 3, target: 0, tol: 0.2,
        readout: (c) => `jump = ${fmt(4 + c - 3, 2)}`,
        reveal: (c) => `Right limit ${fmt(4 + c, 2)}, left limit 3. c = −1 closes the jump.`,
        plot: { x: [0, 4], y: [-2, 12], xLabel: 'x', yLabel: 'f(x)', series: (c) => [curve((x) => (x < 2 ? x + 1 : NaN), 0, 4), curve((x) => (x >= 2 ? x * x + c : NaN), 0, 4)] },
        why: 'Making the one-sided limits agree removes a jump.',
      }),
    ],
  },
  {
    id: 'calc-u1-1-11',
    title: 'Continuity Welder',
    intro: 'Weld two pieces of a function together at the seam.',
    rounds: [
      dial({
        prompt: 'Weld $f(x)=kx+1$ ($x<2$) to $f(x)=x^2$ ($x\\ge2$). Set $k$ so there is no gap at $x=2$.',
        label: 'k', range: [-1, 3], step: 0.05, start: 0,
        value: (k) => 2 * k + 1, target: 4, tol: 0.2,
        readout: (k) => `left piece reaches ${fmt(2 * k + 1, 2)} at x = 2`,
        reveal: (k) => `2k + 1 = ${fmt(2 * k + 1, 2)}; it must equal 4, so k = 1.5.`,
        plot: { x: [0, 3], y: [-2, 9], xLabel: 'x', yLabel: 'f(x)', series: (k) => [curve((x) => (x >= 2 ? x * x : NaN), 0, 3), curve((x) => (x < 2 ? k * x + 1 : NaN), 0, 3)], dots: (k) => [[2, 2 * k + 1], [2, 4]] },
        why: 'Continuity at 2 needs the left limit, right limit and value to agree.',
      }),
      order('Order the continuity check at $x=a$.', [
        'Is $f(a)$ defined?',
        'Does $\\lim_{x\\to a}f(x)$ exist?',
        'Is the limit equal to $f(a)$?',
        'If all yes, $f$ is continuous at $a$',
      ], 'Three conditions, in order.'),
    ],
  },
  {
    id: 'calc-u1-1-12',
    title: 'Interval Inspector',
    intro: 'Decide where whole families of functions are continuous.',
    rounds: [
      sort('Continuous on all real numbers?', ['Yes', 'No'], [
        ['$x^5-3x$', 0], ['$\\frac{1}{x^2+1}$', 0], ['$\\frac{1}{x^2-4}$', 1], ['$e^x\\sin x$', 0], ['$\\ln x$', 1], ['$\\tan x$', 1],
      ], 'Polynomials, exponentials, sin and cos are continuous everywhere; quotients fail where the denominator is 0.'),
      slideX({
        prompt: 'The graph is $f(x)=\\frac{x+1}{x^2-5x+6}$. Slide to the **largest** $x$ where it is discontinuous.',
        f: (x) => (x + 1) / (x * x - 5 * x + 6), x: [0, 5], y: [-20, 20], target: 3, tol: 0.08, step: 0.02, start: 0.5,
        why: '$x^2-5x+6=(x-2)(x-3)$: breaks at 2 and 3.',
      }),
    ],
  },
  {
    id: 'calc-u1-1-13',
    title: 'Hole Filler',
    intro: 'Plug holes in graphs with exactly the right value.',
    rounds: [
      dial({
        prompt: '$f(x)=\\frac{x^2-x-6}{x-3}$ has a hole at $x=3$. Drag the filler point to the height that makes $f$ continuous.',
        label: 'f(3)', range: [0, 8], step: 0.1, start: 1,
        value: (v) => v, target: 5, tol: 0.2,
        reveal: (v) => `You set f(3) = ${fmt(v, 1)}. The limit is 3 + 2 = 5.`,
        plot: { x: [0, 6], y: [0, 9], xLabel: 'x', yLabel: 'f(x)', series: () => [curve((x) => (abs(x - 3) < 0.02 ? NaN : x + 2), 0, 6, 300)], dots: (v) => [[3, v]] },
        why: 'Simplify to $x+2$ for $x\\neq3$; the hole is at height 5.',
      }),
      sort('Can the discontinuity be removed by redefining one value?', ['Removable', 'Not removable'], [
        ['$\\frac{\\sin2x}{x}$ at 0', 0], ['$\\frac{1}{x}$ at 0', 1], ['$\\frac{x^2-4}{x+2}$ at $-2$', 0], ['$\\frac{|x|}{x}$ at 0', 1],
      ], 'Only a finite two-sided limit can fill a hole.'),
    ],
  },
  {
    id: 'calc-u1-1-14',
    title: 'Asymptote Bench',
    intro: 'Hunt for vertical asymptotes and tell them apart from holes.',
    rounds: [
      slideX({
        prompt: 'The graph is $\\frac{x-1}{x^2-1}$. Slide to its **vertical asymptote** (not its hole).',
        f: (x) => (x - 1) / (x * x - 1), x: [-3, 3], y: [-6, 6], target: -1, tol: 0.08, step: 0.02, start: 1.5,
        why: 'It simplifies to $\\frac1{x+1}$: the asymptote is $x=-1$; $x=1$ is a removable hole.',
      }),
      match('Match the one-sided behaviour near $x=2$ for $f(x)=\\frac{1}{x-2}$.', [
        ['$\\lim_{x\\to2^+}f(x)$', '$+\\infty$'],
        ['$\\lim_{x\\to2^-}f(x)$', '$-\\infty$'],
        ['$\\lim_{x\\to\\infty}f(x)$', '0'],
      ], 'Check the sign of the denominator on each side.'),
    ],
  },
  {
    id: 'calc-u1-1-15',
    title: 'Long Run Bench',
    intro: 'Zoom out to see where functions settle.',
    rounds: [
      dial({
        prompt: '$P(t)=\\frac{800t}{t+4}$. Push $t$ far enough that $P$ is within **1%** of its long-run level.',
        label: 't', range: [1, 600], step: 1, start: 1,
        value: (t) => (800 * t) / (t + 4), target: 800, tol: 32,
        readout: (t) => `P = ${fmt((800 * t) / (t + 4), 1)}`,
        reveal: (t) => `P(${t}) = ${fmt((800 * t) / (t + 4), 1)}. Same degree on top and bottom: P → 800.`,
        plot: { x: [0, 600], y: [0, 900], xLabel: 't', yLabel: 'P', series: () => [curve((t) => (800 * t) / (t + 4), 0, 600)], dots: (t) => [[t, (800 * t) / (t + 4)]], guides: [800] },
        why: 'Divide top and bottom by $t$: $\\frac{800}{1+4/t}\\to800$.',
      }),
      match('Match the rational function to its horizontal asymptote.', [
        ['$\\frac{3x^2+1}{2x^2-x}$', '$y=\\frac32$'],
        ['$\\frac{5x}{x^2+1}$', '$y=0$'],
        ['$\\frac{x^3}{x^2+1}$', 'None'],
        ['$\\frac{4x-1}{x+7}$', '$y=4$'],
      ], 'Compare degrees: bottom heavier → 0; equal → ratio of leading coefficients; top heavier → none.'),
    ],
  },
  {
    id: 'calc-u1-1-16',
    title: 'Root Trap (IVT)',
    intro: 'Trap a root between a negative and a positive value.',
    rounds: [
      slideX({
        prompt: '$f(x)=x^3+x-1$ is continuous, $f(0)<0<f(1)$. Slide to the root.',
        f: (x) => x ** 3 + x - 1, x: [0, 1], y: [-1.2, 1.2], target: 0.6823278, tol: 0.03, step: 0.005, start: 0.1, guides: [0],
        readout: (v) => `f(${fmt(v, 3)}) = ${fmt(v ** 3 + v - 1, 3)}`,
        why: 'The IVT guarantees a root because the sign changes on a continuous function. Narrowing the sign change (bisection) finds it.',
      }),
      pick('A continuous $f$ has $f(0)=2$, $f(1)=-1$, $f(2)=3$. Which must be true?', [
        ['$f$ has a zero in $(0,1)$', true],
        ['$f$ has a zero in $(1,2)$', true],
        ['$f(x)=1$ somewhere in $(0,1)$', true],
        ['$f$ has exactly two zeros', false],
        ['$f(x)=5$ somewhere in $(0,2)$', false],
      ], 'The IVT gives "at least", never "exactly", and only for values between the endpoint values.'),
    ],
  },
  {
    id: 'calc-u1-1-e',
    title: 'Epsilon–Delta Game',
    intro: 'The challenger names ε; you answer with δ.',
    rounds: [
      dial({
        prompt: 'For $\\lim_{x\\to2}(3x+1)=7$, the challenger sets $\\varepsilon=0.3$ (the horizontal band). Choose the **largest** $\\delta$ that keeps the line inside the band.',
        label: 'δ', range: [0.01, 0.5], step: 0.01, start: 0.4,
        value: (d) => d, target: 0.1, tol: 0.02,
        readout: (d) => `outputs range from ${fmt(7 - 3 * d, 3)} to ${fmt(7 + 3 * d, 3)}`,
        reveal: (d) => `δ = ${fmt(d, 2)} gives outputs within ${fmt(3 * d, 3)} of 7. The largest safe δ is ε/3 = 0.1.`,
        plot: { x: [1.4, 2.6], y: [5, 9], xLabel: 'x', yLabel: 'y', series: (d) => [curve((x) => 3 * x + 1, 1.4, 2.6), [[2 - d, 5], [2 - d, 9]], [[2 + d, 5], [2 + d, 9]]], guides: [6.7, 7.3] },
        why: '$|3x+1-7|=3|x-2|<\\varepsilon$ whenever $|x-2|<\\varepsilon/3$.',
      }),
      order('Order the ε–δ proof for $\\lim_{x\\to2}(3x+1)=7$.', [
        'Let $\\varepsilon>0$ be given',
        'Choose $\\delta=\\varepsilon/3$',
        'Suppose $0<|x-2|<\\delta$',
        'Then $|3x+1-7|=3|x-2|<3\\delta=\\varepsilon$',
      ], 'Given ε, produce δ, then verify.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'calc-u2-2-1',
    title: 'Secant to Tangent Bench',
    intro: 'Slide a second point in until the secant becomes a tangent.',
    rounds: [
      dial({
        prompt: 'On $f(x)=x^3$, slide the second point toward $x=1$ until the secant slope is within **0.05** of the tangent slope.',
        label: 'Second point x', range: [1.01, 2], step: 0.01, start: 2,
        value: (b) => (b ** 3 - 1) / (b - 1), target: 3, tol: 0.2,
        readout: (b) => `secant slope = ${fmt((b ** 3 - 1) / (b - 1), 3)}`,
        reveal: (b) => `Secant slope ${fmt((b ** 3 - 1) / (b - 1), 3)}. As the point approaches 1 it tends to f′(1) = 3.`,
        plot: { x: [0, 2.2], y: [-1, 9], xLabel: 'x', yLabel: 'y', series: (b) => { const m = (b ** 3 - 1) / (b - 1); return [curve((x) => x ** 3, 0, 2.2), [[0, 1 - m], [2.2, 1 + 1.2 * m]]]; }, dots: (b) => [[1, 1], [b, b ** 3]] },
        why: 'The derivative is the limit of secant slopes.',
      }),
      match('$T(h)$ is temperature in °C, $h$ hours after noon. Match each expression to its meaning.', [
        ['$\\frac{T(5)-T(2)}{3}$', 'Average rate from 2 pm to 5 pm'],
        ["$T'(5)$", 'Rate of change at 5 pm'],
        ['$T(5)-T(2)$', 'Total change from 2 pm to 5 pm'],
        ['$T(5)$', 'Temperature at 5 pm'],
      ], 'Averages use two points; instantaneous rates use a limit at one.'),
    ],
  },
  {
    id: 'calc-u2-derivative',
    title: 'Tangent Tilter',
    intro: 'Tilt a line until it just kisses the curve.',
    rounds: [
      tiltTangent({
        prompt: 'Tilt the line through $(1,1)$ until it is tangent to $y=x^2$.',
        f: (x) => x * x, x0: 1, x: [-1, 3], y: [-2, 9], m: [-2, 5], step: 0.05, start: 0,
        why: '$f\'(1)=\\lim_{h\\to0}\\frac{(1+h)^2-1}{h}=2$.',
      }),
      tiltTangent({
        prompt: 'Now judge by eye: tilt the line through $(0,1)$ until it is tangent to $y=e^x$ (no slope readout).',
        f: exp, x0: 0, x: [-2, 2], y: [-1, 6], m: [-1, 3], step: 0.05, start: -0.5, tol: 0.25, showSlope: false,
        why: 'The tangent to $e^x$ at 0 has slope $e^0=1$.',
      }),
      match('Match the notation to its meaning.', [
        ["$f'(a)$", 'Slope of the tangent at $x=a$'],
        ['$\\frac{dy}{dx}$', 'Derivative of $y$ with respect to $x$'],
        ['$\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}$', 'Definition of the derivative at $a$'],
        ['$\\frac{f(b)-f(a)}{b-a}$', 'Slope of a secant line'],
      ], 'Leibniz and prime notation say the same thing.'),
    ],
  },
  {
    id: 'calc-u2-2-3',
    title: 'Estimation Bench',
    intro: 'Estimate slopes from data and from graphs.',
    rounds: [
      tiltTangent({
        prompt: 'Estimate $f\'(2)$ for $f(x)=\\sqrt{x}+x$ by tilting a tangent line by eye.',
        f: (x) => sqrt(x) + x, x0: 2, x: [0, 4], y: [0, 7], m: [0, 3], step: 0.02, start: 2.5, tol: 0.15, showSlope: false,
        why: '$f\'(x)=\\frac{1}{2\\sqrt x}+1$, so $f\'(2)\\approx1.354$.',
      }),
      sort('Which is a reasonable estimate of $f\'(2)$ from $f(1.9)=4.62,\\ f(2)=5,\\ f(2.1)=5.42$?', ['Reasonable', 'Not a slope estimate'], [
        ['$\\frac{5.42-4.62}{0.2}$', 0], ['$\\frac{5.42-5}{0.1}$', 0], ['$\\frac{5-4.62}{0.1}$', 0], ['$5.42-4.62$', 1], ['$\\frac{5}{2}$', 1],
      ], 'Slope = rise over run between nearby points; the symmetric one is usually best.'),
    ],
  },
  {
    id: 'calc-u2-2-4',
    title: 'Smoothness Bench',
    intro: 'Corners, cusps and jumps: where derivatives fail.',
    rounds: [
      sort('Is $f$ differentiable at the point?', ['Differentiable', 'Not differentiable'], [
        ['$|x|$ at 0', 1], ['$x^2$ at 0', 0], ['$x^{1/3}$ at 0 (vertical tangent)', 1], ['$x^{2/3}$ at 0 (cusp)', 1], ['$\\sin x$ at 0', 0], ['A jump at 1', 1],
      ], 'Corners, cusps, vertical tangents and discontinuities all break differentiability.'),
      dial({
        prompt: '$f(x)=x^2$ for $x\\le1$ and $ax-1$ for $x>1$ (already continuous when $a=2$). Set $a$ so there is **no corner** at $x=1$.',
        label: 'a', range: [0, 4], step: 0.05, start: 3,
        value: (a) => a, target: 2, tol: 0.15,
        reveal: (a) => `You chose a = ${fmt(a, 2)}. The left slope is 2, so a = 2 makes it smooth (and continuous, since 2 − 1 = 1).`,
        plot: { x: [-0.5, 2.5], y: [-1, 6], xLabel: 'x', yLabel: 'y', series: (a) => [curve((x) => (x <= 1 ? x * x : NaN), -0.5, 2.5), curve((x) => (x > 1 ? a * x - (a - 1) : NaN), -0.5, 2.5)] },
        why: 'Differentiability needs matching slopes as well as matching values.',
      }),
    ],
  },
  {
    id: 'calc-u2-2-5',
    title: 'Power Rule Press',
    intro: 'Bring the power down, drop it by one.',
    rounds: [
      match('Match $f$ to $f\'$.', [
        ['$x^5$', '$5x^4$'],
        ['$x^{-1}$', '$-x^{-2}$'],
        ['$\\sqrt x$', '$\\frac{1}{2\\sqrt x}$'],
        ['$x^{3/2}$', '$\\frac32x^{1/2}$'],
        ['$7$', '$0$'],
      ], '$\\frac{d}{dx}x^n=nx^{n-1}$ for any real $n$.'),
      tiltTangent({
        prompt: 'Tilt the tangent to $y=x^3$ at $x=1.5$.',
        f: (x) => x ** 3, x0: 1.5, x: [0, 2.5], y: [-2, 14], m: [0, 10], step: 0.05, start: 2,
        why: '$3x^2$ at 1.5 is 6.75.',
      }),
    ],
  },
  {
    id: 'calc-u2-2-6',
    title: 'Rule Combiner',
    intro: 'Differentiate term by term.',
    rounds: [
      order('Differentiate $3x^4-2x+7$. Order the steps.', [
        'Split into terms: $3x^4$, $-2x$, $7$',
        'Power rule on each: $12x^3$, $-2$, $0$',
        'Add the results: $12x^3-2$',
      ], 'Sum and constant-multiple rules let you go term by term.'),
      pick('$g(x)=f(x)+5$ and $h(x)=3f(x)$. Which are true?', [
        ["$g'=f'$", true],
        ["$h'=3f'$", true],
        ["$g'=f'+5$", false],
        ["$h'=f'$", false],
      ], 'Constants added vanish; constant factors stay.'),
    ],
  },
  {
    id: 'calc-u2-2-7',
    title: 'Special Functions Bench',
    intro: 'Discover the derivatives of sin, cos, eˣ and ln x by tilting tangents.',
    rounds: [
      tiltTangent({
        prompt: 'Tilt the tangent to $y=\\sin x$ at $x=0$.',
        f: sin, x0: 0, x: [-3, 3], y: [-1.5, 1.5], m: [-2, 2], step: 0.05, start: -1,
        why: '$\\frac{d}{dx}\\sin x=\\cos x$, and $\\cos0=1$.',
      }),
      tiltTangent({
        prompt: 'Tilt the tangent to $y=\\ln x$ at $x=2$.',
        f: log, x0: 2, x: [0.2, 4], y: [-2, 2], m: [-1, 2], step: 0.05, start: 1.5,
        why: '$\\frac{d}{dx}\\ln x=\\frac1x$, so the slope at 2 is 0.5.',
      }),
      match('Match the function to its derivative.', [
        ['$\\sin x$', '$\\cos x$'],
        ['$\\cos x$', '$-\\sin x$'],
        ['$e^x$', '$e^x$'],
        ['$\\ln x$', '$\\frac1x$'],
      ], 'Four derivatives to know by heart.'),
    ],
  },
  {
    id: 'calc-u2-2-8',
    title: 'Product Rule Bench',
    intro: 'When two things change at once, both changes count.',
    rounds: [
      dial({
        prompt: 'A rectangle has width $w(t)=2+t$ and height $h(t)=3+2t$. Set $t$ so the **area grows at 15 units²/s**.',
        label: 't', range: [0, 5], step: 0.05, start: 0,
        value: (t) => 1 * (3 + 2 * t) + (2 + t) * 2, target: 15, tol: 0.4,
        readout: (t) => `dA/dt = w′h + wh′ = ${fmt(3 + 2 * t + 2 * (2 + t), 2)}`,
        reveal: (t) => `dA/dt = ${fmt(7 + 4 * t, 2)}. It equals 15 at t = 2.`,
        why: '$A=wh$, so $A\'=w\'h+wh\'=(3+2t)+2(2+t)=7+4t$.',
      }),
      sort('Which are correct derivatives?', ['Correct', 'Incorrect'], [
        ['$(x^2e^x)\'=2xe^x+x^2e^x$', 0], ['$(x\\sin x)\'=\\sin x+x\\cos x$', 0], ["$(fg)'=f'g'$", 1], ['$(x^2e^x)\'=2xe^x$', 1],
      ], 'Product rule: first × derivative of second + second × derivative of first.'),
    ],
  },
  {
    id: 'calc-u2-2-9',
    title: 'Quotient Rule Bench',
    intro: 'Low d-high minus high d-low, over low squared.',
    rounds: [
      order('Differentiate $\\frac{x}{x+1}$. Order the steps.', [
        'Name top $x$ and bottom $x+1$',
        'Bottom × derivative of top: $(x+1)\\cdot1$',
        'Subtract top × derivative of bottom: $-x\\cdot1$',
        'Divide by bottom squared: $\\frac{1}{(x+1)^2}$',
      ], 'Order matters in the numerator because of the minus sign.'),
      tiltTangent({
        prompt: 'Tilt the tangent to $y=\\frac{x}{x+1}$ at $x=1$.',
        f: (x) => x / (x + 1), x0: 1, x: [0, 3], y: [0, 1.2], m: [-1, 1.5], step: 0.02, start: 1, tol: 0.08,
        why: '$\\frac{1}{(1+1)^2}=0.25$.',
      }),
    ],
  },
  {
    id: 'calc-u2-2-10',
    title: 'Trig Family Bench',
    intro: 'Derive tan, sec, cot and csc from sin and cos.',
    rounds: [
      match('Match the derivative.', [
        ['$\\tan x$', '$\\sec^2x$'],
        ['$\\sec x$', '$\\sec x\\tan x$'],
        ['$\\cot x$', '$-\\csc^2x$'],
        ['$\\csc x$', '$-\\csc x\\cot x$'],
      ], 'Write each as a quotient of sin and cos and use the quotient rule.'),
      tiltTangent({
        prompt: 'Tilt the tangent to $y=\\tan x$ at $x=\\frac\\pi4$.',
        f: tan, x0: PI / 4, x: [-1.2, 1.2], y: [-3, 3], m: [0, 4], step: 0.05, start: 0.5,
        why: '$\\sec^2\\frac\\pi4=2$.',
      }),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'calc-u3-3-1',
    title: 'Chain Gear Bench',
    intro: 'Gears in a chain: rates multiply.',
    rounds: [
      dial({
        prompt: 'Gear A turns $u$ times per turn of the crank, gear B turns 3 times per turn of A. Set $u$ so B turns **12 times** per crank turn.',
        label: 'u (A per crank)', range: [0.5, 8], step: 0.5, start: 1,
        value: (u) => 3 * u, target: 12, tol: 0.5,
        readout: (u) => `B per crank = ${fmt(3 * u, 1)}`,
        reveal: (u) => `B turns ${fmt(3 * u, 1)} times per crank. Rates multiply: dB/dcrank = (dB/dA)(dA/dcrank).`,
        why: 'This is the chain rule: $\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}$.',
      }),
      match('Match $f$ to $f\'$.', [
        ['$(3x+1)^4$', '$12(3x+1)^3$'],
        ['$\\sin(x^2)$', '$2x\\cos(x^2)$'],
        ['$e^{5x}$', '$5e^{5x}$'],
        ['$\\ln(x^2+1)$', '$\\frac{2x}{x^2+1}$'],
      ], 'Derivative of the outside (inside left alone) × derivative of the inside.'),
    ],
  },
  {
    id: 'calc-u3-3-2',
    title: 'Implicit Curve Bench',
    intro: 'Find slopes on curves that are not functions.',
    rounds: [
      dial({
        prompt: 'On the circle $x^2+y^2=25$, move the point around the top half. Stop where the tangent slope is $-\\frac34$.',
        label: 'x', range: [-4.9, 4.9], step: 0.1, start: -2,
        value: (x) => -x / sqrt(25 - x * x), target: -0.75, tol: 0.06,
        readout: (x) => `dy/dx = −x/y = ${fmt(-x / sqrt(25 - x * x), 3)}`,
        reveal: (x) => `At x = ${fmt(x, 1)}, slope ${fmt(-x / sqrt(25 - x * x), 3)}. The point (3, 4) has slope −3/4.`,
        plot: { x: [-6, 6], y: [-6, 6], xLabel: 'x', yLabel: 'y', series: (x) => { const y = sqrt(25 - x * x); const m = -x / y; return [curve((t) => sqrt(max0(25 - t * t)), -5, 5), curve((t) => -sqrt(max0(25 - t * t)), -5, 5), [[x - 2, y - 2 * m], [x + 2, y + 2 * m]]]; }, dots: (x) => [[x, sqrt(25 - x * x)]] },
        why: '$2x+2yy\'=0$ gives $y\'=-\\frac xy$.',
      }),
      order('Order implicit differentiation of $x^2+y^2=25$.', [
        'Differentiate both sides with respect to $x$',
        'Write $\\frac{d}{dx}y^2=2y\\frac{dy}{dx}$ (chain rule)',
        'Get $2x+2y\\frac{dy}{dx}=0$',
        'Solve: $\\frac{dy}{dx}=-\\frac xy$',
      ], 'Treat $y$ as a function of $x$.'),
    ],
  },
  {
    id: 'calc-u3-3-3',
    title: 'Mirror Bench',
    intro: 'Reflect a function in y = x and watch slopes flip.',
    rounds: [
      dial({
        prompt: '$f(x)=x^3+x$ has $f(1)=2$ with tangent slope 4. Tilt the tangent to $f^{-1}$ at $(2,1)$.',
        label: 'Slope', range: [0, 2], step: 0.01, start: 1,
        value: (m) => m, target: 0.25, tol: 0.05,
        reveal: (m) => `Your slope ${fmt(m, 2)}; the inverse’s slope is 1/4.`,
        plot: { x: [-1, 4], y: [-1, 3], xLabel: 'x', yLabel: 'y', series: (m) => [curve((y) => bisectInv(y), -1, 4, 200), [[-1, 1 + m * -3], [4, 1 + m * 2]], [[-1, -1], [3, 3]]], dots: () => [[2, 1]] },
        why: '$(f^{-1})\'(2)=\\frac{1}{f\'(1)}=\\frac14$: reflecting swaps rise and run.',
      }),
      order('Find $(f^{-1})\'(b)$. Order the steps.', [
        'Find $a$ with $f(a)=b$',
        "Compute $f'(a)$",
        "Take the reciprocal: $\\frac{1}{f'(a)}$",
      ], 'Evaluate the derivative at the matching input, not at $b$.'),
    ],
  },
  {
    id: 'calc-u3-3-4',
    title: 'Inverse Trig Bench',
    intro: 'Slopes of arcsin and arctan.',
    rounds: [
      tiltTangent({
        prompt: 'Tilt the tangent to $y=\\arctan x$ at $x=1$.',
        f: atan, x0: 1, x: [-3, 3], y: [-1.7, 1.7], m: [0, 1.5], step: 0.01, start: 1, tol: 0.06,
        why: '$\\frac{1}{1+x^2}=\\frac12$.',
      }),
      tiltTangent({
        prompt: 'Tilt the tangent to $y=\\arcsin x$ at $x=0.5$.',
        f: asin, x0: 0.5, x: [-1, 1], y: [-1.7, 1.7], m: [0, 3], step: 0.02, start: 0.5, tol: 0.1,
        why: '$\\frac{1}{\\sqrt{1-0.25}}\\approx1.155$.',
      }),
      match('Match.', [
        ['$\\arcsin x$', '$\\frac{1}{\\sqrt{1-x^2}}$'],
        ['$\\arctan x$', '$\\frac{1}{1+x^2}$'],
        ['$\\arccos x$', '$-\\frac{1}{\\sqrt{1-x^2}}$'],
      ], 'All follow from implicit differentiation of $\\sin y=x$, $\\tan y=x$, $\\cos y=x$.'),
    ],
  },
  {
    id: 'calc-u3-3-5',
    title: 'Rule Selector',
    intro: 'Read the structure, pick the rule.',
    rounds: [
      sort('Which rule is used first (outermost)?', ['Chain', 'Product', 'Quotient'], [
        ['$\\sin^3(2x)$', 0], ['$x^2\\ln x$', 1], ['$\\frac{e^x}{x^2+1}$', 2], ['$e^{x^2}$', 0], ['$x\\cos x$', 1], ['$\\frac{\\sin x}{x}$', 2],
      ], 'Look at the last operation you would do when evaluating.'),
      tiltTangent({
        prompt: 'Tilt the tangent to $y=\\ln(x^2+1)$ at $x=1$.',
        f: (x) => log(x * x + 1), x0: 1, x: [-3, 3], y: [-0.5, 2.5], m: [-1, 2], step: 0.02, start: -0.5, tol: 0.1,
        why: '$\\frac{2x}{x^2+1}=1$ at $x=1$.',
      }),
    ],
  },
  {
    id: 'calc-u3-3-6',
    title: 'Derivative Ladder',
    intro: 'Climb from position to velocity to acceleration.',
    rounds: [
      match('$s(t)=t^4$. Match each rung of the ladder.', [
        ['$s(t)$', '$t^4$'],
        ["$s'(t)$", '$4t^3$'],
        ["$s''(t)$", '$12t^2$'],
        ["$s'''(t)$", '$24t$'],
      ], 'Each derivative is the rate of change of the one above.'),
      order('Order the derivatives of $\\sin x$ (starting with $\\sin x$).', [
        '$\\sin x$', '$\\cos x$', '$-\\sin x$', '$-\\cos x$',
      ], 'They cycle every four derivatives.'),
    ],
  },
];

function max0(v: number) {
  return v < 0 ? 0 : v;
}

/** Inverse of x³ + x by bisection, for drawing. */
function bisectInv(y: number): number {
  let lo = -3;
  let hi = 3;
  for (let i = 0; i < 50; i++) {
    const m = (lo + hi) / 2;
    if (m ** 3 + m < y) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}


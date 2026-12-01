import type { BenchSpec } from '../types';
import { match, order, pick, sort } from './helpers';
import { curve, dial, fillArea, fmt, simpson, slideX } from './calcKit';

const { PI, sqrt, exp, sin, cos } = Math;

/** Euler's method path, for drawing and scoring. */
function eulerPath(f: (x: number, y: number) => number, x0: number, y0: number, h: number, n: number): [number, number][] {
  const pts: [number, number][] = [[x0, y0]];
  let x = x0;
  let y = y0;
  for (let i = 0; i < n; i++) {
    y += h * f(x, y);
    x += h;
    pts.push([x, y]);
  }
  return pts;
}

/** AP Calculus BC benches, units 4–7. */
export const CALC_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'calc-u4-4-1',
    title: 'Rates in Words Bench',
    intro: 'Turn derivative statements into plain sentences with units.',
    rounds: [
      match('Match each statement to its meaning.', [
        ["$P'(5)=-200$ (people, years)", 'In year 5 the population falls about 200 per year'],
        ["$C'(100)=7$ (dollars, items)", 'The 101st item costs about 7 dollars'],
        ["$V'(3)=24$ (litres, seconds)", 'At 3 s the volume grows 24 L/s'],
        ["$T'(2)=0$ (°C, hours)", 'At 2 h the temperature is momentarily not changing'],
      ], 'A derivative is a rate: output units per input unit, at one instant.'),
      dial({
        prompt: 'Cost is $C(x)=0.01x^2+5x$ dollars. Choose the production level where the **marginal cost** is 7 dollars per item.',
        label: 'Items x', range: [0, 300], step: 5, start: 250,
        value: (x) => 0.02 * x + 5, target: 7, tol: 0.2,
        readout: (x) => `C′(x) = ${fmt(0.02 * x + 5, 2)} $/item`,
        reveal: (x) => `C′(${x}) = ${fmt(0.02 * x + 5, 2)}. C′(x) = 7 at x = 100.`,
        why: 'Marginal cost is $C\'(x)$: the approximate cost of one more item.',
      }),
    ],
  },
  {
    id: 'calc-u4-4-2',
    title: 'Motion Track',
    intro: 'Watch a particle move back and forth and read its velocity and acceleration.',
    rounds: [
      slideX({
        prompt: 'Position is $s(t)=t^3-6t^2+9t$. Slide to the **later** time when the particle is at rest.',
        f: (t) => t ** 3 - 6 * t * t + 9 * t, x: [0, 4.5], y: [-1, 12], target: 3, tol: 0.08, step: 0.02, start: 4.3, xLabel: 't', yLabel: 's',
        readout: (t) => `v = ${fmt(3 * t * t - 12 * t + 9, 2)}`,
        why: '$v=3t^2-12t+9=3(t-1)(t-3)$ is zero at $t=1$ and $t=3$; the graph of $s$ is flat there.',
      }),
      sort('$s(t)=t^3-6t^2+9t$. Is the particle speeding up or slowing down?', ['Speeding up', 'Slowing down'], [
        ['$t=0.5$ ($v>0$, $a<0$)', 1], ['$t=1.5$ ($v<0$, $a<0$)', 0], ['$t=2.5$ ($v<0$, $a>0$)', 1], ['$t=3.5$ ($v>0$, $a>0$)', 0],
      ], 'Speeding up when $v$ and $a$ share a sign.'),
    ],
  },
  {
    id: 'calc-u4-4-3',
    title: 'Applied Rates Bench',
    intro: 'Rates of change outside physics: cooling, growth, economics.',
    rounds: [
      dial({
        prompt: 'Coffee cools as $T(t)=70+30e^{-0.1t}$ °C. Find the time when it cools at **1 °C/min**.',
        label: 't', range: [0, 30], step: 0.1, start: 2, unit: 'min',
        value: (t) => -3 * exp(-0.1 * t), target: -1, tol: 0.06,
        readout: (t) => `T′(t) = ${fmt(-3 * exp(-0.1 * t), 3)} °C/min`,
        reveal: (t) => `T′(${fmt(t, 1)}) = ${fmt(-3 * exp(-0.1 * t), 3)}. It equals −1 at t = 10 ln 3 ≈ 11 min.`,
        plot: { x: [0, 30], y: [60, 102], xLabel: 'minutes', yLabel: '°C', series: () => [curve((t) => 70 + 30 * exp(-0.1 * t), 0, 30)], dots: (t) => [[t, 70 + 30 * exp(-0.1 * t)]] },
        why: 'Cooling slows as the coffee approaches room temperature (70 °C here is the room, in this hot kitchen).',
      }),
      match('Match the derivative to its units.', [
        ["$D'(t)$, depth in m, $t$ in days", 'm/day'],
        ["$R'(p)$, revenue and price in dollars", 'dollars of revenue per dollar of price'],
        ["$P'(t)$, bacteria, $t$ in hours", 'bacteria/hour'],
      ], 'Units of $f\'$ = units of $f$ ÷ units of the input.'),
    ],
  },
  {
    id: 'calc-u4-4-4',
    title: 'Ripple Bench',
    intro: 'A ripple spreads; its area grows faster and faster.',
    rounds: [
      dial({
        prompt: 'A ripple’s radius grows at 2 cm/s. Choose the radius at which the area grows at **$20\\pi\\approx62.8$ cm²/s**.',
        label: 'r', range: [0, 15], step: 0.1, start: 12, unit: 'cm',
        value: (r) => 2 * PI * r * 2, target: 20 * PI, tol: 2,
        readout: (r) => `dA/dt = ${fmt(4 * PI * r, 2)} cm²/s`,
        reveal: (r) => `dA/dt = 2πr·dr/dt = ${fmt(4 * PI * r, 2)}. It is 20π at r = 5.`,
        why: 'Differentiate $A=\\pi r^2$ with respect to time: $\\frac{dA}{dt}=2\\pi r\\frac{dr}{dt}$.',
      }),
      order('Order a related-rates solution.', [
        'Draw and label the changing quantities',
        'Write an equation relating them',
        'Differentiate both sides with respect to time',
        'Substitute the values at the instant and solve',
      ], 'Substituting before differentiating would freeze the changing quantities.'),
    ],
  },
  {
    id: 'calc-u4-4-5',
    title: 'Sliding Ladder',
    intro: 'Pull the foot of a ladder and watch the top fall.',
    rounds: [
      dial({
        prompt: 'A 10 m ladder’s foot is pulled out at 1 m/s. Choose the foot distance $x$ where the top falls at **1 m/s**.',
        label: 'x', range: [1, 9.5], step: 0.01, start: 3, unit: 'm',
        value: (x) => x / sqrt(100 - x * x), target: 1, tol: 0.05,
        readout: (x) => `top falls at ${fmt(x / sqrt(100 - x * x), 3)} m/s`,
        reveal: (x) => `At x = ${fmt(x, 2)}, ẏ = −x/y = ${fmt(-x / sqrt(100 - x * x), 3)}. Equal speeds when x = y = 5√2 ≈ 7.07 m.`,
        plot: { x: [0, 11], y: [0, 11], xLabel: 'wall distance (m)', yLabel: 'height (m)', series: (x) => [[[x, 0], [0, sqrt(100 - x * x)]], [[0, 0], [0, 11]]], dots: (x) => [[x, 0], [0, sqrt(100 - x * x)]] },
        why: '$x\\dot x+y\\dot y=0$, so $\\dot y=-\\frac xy\\dot x$. The top speeds up as it nears the ground.',
      }),
      pick('Water fills an inverted cone at a constant rate. Which are true?', [
        ['The depth rises fastest when the water is shallow', true],
        ['$\\frac{dV}{dt}$ is constant', true],
        ['$\\frac{dh}{dt}$ is constant', false],
        ['The surface area of the water grows as it fills', true],
      ], 'Same volume per minute spreads over a bigger surface higher up.'),
    ],
  },
  {
    id: 'calc-u4-4-6',
    title: 'Tangent-Line Estimator',
    intro: 'Use a tangent line as a quick calculator.',
    rounds: [
      dial({
        prompt: 'Use the tangent to $\\sqrt x$ at 4 to estimate $\\sqrt{x}$. How far from 4 can you go before the error exceeds **0.01**?',
        label: 'x', range: [4, 6], step: 0.01, start: 6,
        value: (x) => 2 + (x - 4) / 4 - sqrt(x), target: 0.01, tol: 0.0015,
        readout: (x) => `L = ${fmt(2 + (x - 4) / 4, 4)}, √x = ${fmt(sqrt(x), 4)}`,
        reveal: (x) => `Error at x = ${fmt(x, 2)} is ${fmt(2 + (x - 4) / 4 - sqrt(x), 4)}. It reaches 0.01 near x ≈ 4.83.`,
        plot: { x: [0, 9], y: [0, 3.6], xLabel: 'x', yLabel: 'y', series: () => [curve(sqrt, 0, 9), curve((x) => 2 + (x - 4) / 4, 0, 9)], dots: (x) => [[x, sqrt(x)], [x, 2 + (x - 4) / 4]] },
        why: 'The tangent line is accurate near the point of tangency and drifts away; for concave-down $\\sqrt x$ it overestimates.',
      }),
      sort('Is the tangent-line estimate an over- or underestimate?', ['Overestimate', 'Underestimate'], [
        ['$\\sqrt{4.1}$ from $x=4$', 0], ['$e^{0.1}$ from $x=0$', 1], ['$\\ln1.1$ from $x=1$', 0], ['$1.1^2$ from $x=1$', 1],
      ], 'Concave down → tangent above the curve; concave up → below.'),
    ],
  },
  {
    id: 'calc-u4-4-7',
    title: "L'Hôpital Race",
    intro: 'When top and bottom both vanish, race their derivatives.',
    rounds: [
      dial({
        prompt: 'Estimate $\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}$ by moving $x$ toward 0.',
        label: 'x', range: [0.01, 2], step: 0.01, start: 2,
        value: (x) => (1 - cos(x)) / (x * x), target: 0.5, tol: 0.01,
        readout: (x) => `ratio = ${fmt((1 - cos(x)) / (x * x), 4)}`,
        reveal: (x) => `Ratio ${fmt((1 - cos(x)) / (x * x), 4)}. L'Hôpital twice gives 1/2.`,
        why: '$\\frac{\\sin x}{2x}\\to\\frac{\\cos x}{2}\\to\\frac12$.',
      }),
      sort("Can L'Hôpital's rule be applied directly?", ['Yes', 'No'], [
        ['$\\lim_{x\\to0}\\frac{e^x-1}{x}$', 0], ['$\\lim_{x\\to\\infty}\\frac{x}{e^x}$', 0], ['$\\lim_{x\\to1}\\frac{x^2+1}{x+1}$', 1], ['$\\lim_{x\\to0}\\frac{\\sin x}{x}$', 0], ['$\\lim_{x\\to2}\\frac{x}{x-3}$', 1],
      ], 'Only 0/0 or ∞/∞ forms qualify.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'calc-u5-5-1',
    title: 'Mean Value Bench',
    intro: 'Find where the tangent is parallel to the secant.',
    rounds: [
      slideX({
        prompt: 'For $f(x)=\\sqrt x$ on $[0,4]$, slide to the point $c$ where the tangent is parallel to the secant (slope ½).',
        f: sqrt, x: [0, 4], y: [0, 2.4], target: 1, tol: 0.06, step: 0.02, start: 3,
        readout: (v) => `f′(${fmt(v, 2)}) = ${v > 0 ? fmt(1 / (2 * sqrt(v)), 3) : '∞'}`,
        extra: (v) => [[[0, 0], [4, 2]], [[v - 1, sqrt(v) - 0.5], [v + 1, sqrt(v) + 0.5]]],
        why: '$\\frac{1}{2\\sqrt c}=\\frac{2-0}{4-0}$ gives $c=1$.',
      }),
      pick('Which satisfy the hypotheses of the MVT on the interval?', [
        ['$x^2$ on $[1,3]$', true],
        ['$|x|$ on $[-1,1]$', false],
        ['$\\frac1x$ on $[-1,1]$', false],
        ['$\\sin x$ on $[0,\\pi]$', true],
      ], 'Continuous on the closed interval and differentiable on the open one.'),
    ],
  },
  {
    id: 'calc-u5-5-2',
    title: 'Peak Finder',
    intro: 'Find critical points and tell local from global extrema.',
    rounds: [
      slideX({
        prompt: 'On $f(x)=x^3-3x$, slide to the **local maximum**.',
        f: (x) => x ** 3 - 3 * x, x: [-2.5, 2.5], y: [-5, 5], target: -1, tol: 0.06, step: 0.02, start: 1.5,
        readout: (v) => `f′ = ${fmt(3 * v * v - 3, 2)}`,
        why: '$f\'=3x^2-3=0$ at $x=\\pm1$; the graph peaks at $x=-1$.',
      }),
      sort('$f(x)=x^3-3x$ on $[-2.5,2.5]$. Classify each point.', ['Local max', 'Local min', 'Neither'], [
        ['$x=-1$', 0], ['$x=1$', 1], ['$x=0$', 2], ['$x=2$', 2],
      ], 'Critical points are candidates; check whether $f\'$ changes sign.'),
    ],
  },
  {
    id: 'calc-u5-5-3',
    title: 'Uphill / Downhill',
    intro: 'Read where a function rises and falls from its derivative.',
    rounds: [
      slideX({
        prompt: '$f(x)=xe^{-x}$. Slide to the point where it stops increasing.',
        f: (x) => x * exp(-x), x: [-0.5, 5], y: [-0.8, 0.5], target: 1, tol: 0.06, step: 0.02, start: 3,
        readout: (v) => `f′ = ${fmt((1 - v) * exp(-v), 3)}`,
        why: '$f\'=(1-x)e^{-x}$ is positive for $x<1$ and negative after.',
      }),
      sort('$f\'(x)=(x+1)(x-4)$. Increasing or decreasing?', ['Increasing', 'Decreasing'], [
        ['$x=-3$', 0], ['$x=0$', 1], ['$x=2$', 1], ['$x=5$', 0],
      ], 'Sign of $f\'$ on each interval.'),
    ],
  },
  {
    id: 'calc-u5-5-4',
    title: 'Sign Chart Bench',
    intro: 'Use sign changes of f′ to classify extrema.',
    rounds: [
      slideX({
        prompt: '$f(x)=x^3-3x^2$. Slide to the relative minimum.',
        f: (x) => x ** 3 - 3 * x * x, x: [-1, 3.5], y: [-5, 5], target: 2, tol: 0.06, step: 0.02, start: 0.4,
        readout: (v) => `f′ = ${fmt(3 * v * v - 6 * v, 2)}`,
        why: '$f\'=3x(x-2)$ goes from − to + at 2.',
      }),
      order('First derivative test: order the steps.', [
        "Find $f'$",
        "Solve $f'=0$ (and where $f'$ is undefined)",
        "Test the sign of $f'$ on each interval",
        '− to + is a min; + to − is a max',
      ], 'The sign change, not the zero itself, decides.'),
    ],
  },
  {
    id: 'calc-u5-5-5',
    title: 'Candidates Bench',
    intro: 'On a closed interval, test every candidate.',
    rounds: [
      slideX({
        prompt: '$f(x)=x^3-3x$ on $[0,3]$. Slide to where $f$ is **largest** on the interval.',
        f: (x) => x ** 3 - 3 * x, x: [0, 3], y: [-3, 19], target: 3, tol: 0.06, step: 0.02, start: 1,
        readout: (v) => `f = ${fmt(v ** 3 - 3 * v, 3)}`,
        why: 'Candidates: $f(0)=0$, $f(1)=-2$, $f(3)=18$. The maximum is at the endpoint.',
      }),
      pick('Which are candidates for absolute extrema of $f$ on $[a,b]$?', [
        ['$x=a$', true],
        ['$x=b$', true],
        ["Points in $(a,b)$ where $f'=0$", true],
        ["Points in $(a,b)$ where $f'$ is undefined", true],
        ['Points where $f=0$', false],
      ], 'Endpoints plus interior critical points.'),
    ],
  },
  {
    id: 'calc-u5-5-6',
    title: 'Bend Detector',
    intro: 'Find where a graph switches from cupping up to cupping down.',
    rounds: [
      slideX({
        prompt: '$f(x)=x^3-6x^2+1$. Slide to the inflection point.',
        f: (x) => x ** 3 - 6 * x * x + 1, x: [-1, 5], y: [-35, 5], target: 2, tol: 0.06, step: 0.02, start: 4,
        readout: (v) => `f″ = ${fmt(6 * v - 12, 2)}`,
        why: '$f\'\'=6x-12$ changes sign at 2.',
      }),
      sort('Concave up or down at the point?', ['Concave up', 'Concave down'], [
        ['$x^2$ anywhere', 0], ['$-x^2$ anywhere', 1], ['$x^3$ at $x=1$', 0], ['$x^3$ at $x=-1$', 1], ['$\\ln x$ at $x=2$', 1], ['$e^x$ at $x=0$', 0],
      ], 'Sign of $f\'\'$.'),
    ],
  },
  {
    id: 'calc-u5-5-7',
    title: 'Second Derivative Test',
    intro: 'Use curvature at a flat point to call max or min.',
    rounds: [
      dial({
        prompt: '$f(x)=x^4-kx^2$ has a critical point at 0. Choose $k$ so that $f\'\'(0)$ says **local maximum** with $f\'\'(0)=-4$.',
        label: 'k', range: [-4, 4], step: 0.1, start: -2,
        value: (k) => -2 * k, target: -4, tol: 0.3,
        readout: (k) => `f″(0) = ${fmt(-2 * k, 2)}`,
        reveal: (k) => `f″(0) = −2k = ${fmt(-2 * k, 2)}. With k = 2 it is −4 < 0: a local maximum.`,
        plot: { x: [-2, 2], y: [-3, 4], xLabel: 'x', yLabel: 'y', series: (k) => [curve((x) => x ** 4 - k * x * x, -2, 2)], dots: () => [[0, 0]] },
        why: '$f\'\'<0$ at a critical point means concave down: a peak.',
      }),
      sort('At a critical point $c$:', ['Local max', 'Local min', 'Test fails'], [
        ["$f''(c)=-3$", 0], ["$f''(c)=5$", 1], ["$f''(c)=0$", 2], ["$f''(c)=-0.1$", 0],
      ], 'When $f\'\'(c)=0$ use the first derivative test.'),
    ],
  },
  {
    id: 'calc-u5-5-8',
    title: 'Graph Matcher',
    intro: 'Match a function to the graph of its derivative.',
    rounds: [
      match('Match the feature of $f$ to the feature of $f\'$.', [
        ['$f$ has a local max', "$f'$ crosses from + to −"],
        ['$f$ is increasing', "$f'$ is above the axis"],
        ['$f$ has an inflection point', "$f'$ has a local max or min"],
        ['$f$ is concave up', "$f'$ is increasing"],
      ], 'The derivative graph records slopes of the original.'),
      slideX({
        prompt: 'The curve shown is $f\'(x)=(x-1)(x+2)^2$. Slide to where **$f$** has its only relative extremum.',
        f: (x) => (x - 1) * (x + 2) ** 2, x: [-3.5, 2], y: [-6, 8], target: 1, tol: 0.06, step: 0.02, start: -2, guides: [0], yLabel: "f'(x)",
        why: "$f'$ changes sign only at 1; at −2 it touches 0 without changing sign.",
      }),
    ],
  },
  {
    id: 'calc-u5-5-9',
    title: 'Three Graphs Bench',
    intro: "Connect f, f′ and f″ at a glance.",
    rounds: [
      sort("Signs: $f'>0,\\ f''<0$ means…", ['Increasing, concave down', 'Increasing, concave up', 'Decreasing, concave up', 'Decreasing, concave down'], [
        ["$f'>0$, $f''<0$", 0], ["$f'>0$, $f''>0$", 1], ["$f'<0$, $f''>0$", 2], ["$f'<0$, $f''<0$", 3],
      ], 'First derivative → direction; second → bending.'),
      slideX({
        prompt: "The curve shown is $f'(x)=3x^2-6x$. Slide to where $f$ is decreasing **fastest**.",
        f: (x) => 3 * x * x - 6 * x, x: [-1, 3], y: [-4, 10], target: 1, tol: 0.06, step: 0.02, start: 2.5, yLabel: "f'(x)",
        why: "The most negative value of $f'$ is at its minimum, where $f''=6x-6=0$.",
      }),
    ],
  },
  {
    id: 'calc-u5-5-10',
    title: 'Best Rectangle',
    intro: 'Bend 40 m of fence into the biggest rectangle.',
    rounds: [
      dial({
        prompt: 'A rectangle has perimeter 40 m. Choose its width to **maximise the area**.',
        label: 'width', range: [0, 20], step: 0.1, start: 3, unit: 'm',
        value: (w) => w * (20 - w), target: 100, tol: 4,
        readout: (w) => `area = ${fmt(w * (20 - w), 1)} m²`,
        reveal: (w) => `Area ${fmt(w * (20 - w), 1)} m². The best is a 10 × 10 square: 100 m².`,
        plot: { x: [0, 20], y: [0, 110], xLabel: 'width (m)', yLabel: 'area (m²)', series: () => [curve((w) => w * (20 - w), 0, 20)], dots: (w) => [[w, w * (20 - w)]] },
        why: '$A=w(20-w)$; $A\'=20-2w=0$ at $w=10$.',
      }),
      order('Order an optimisation solution.', [
        'Name the quantity to optimise',
        'Use the constraint to write it in one variable',
        'Find critical points on the allowed interval',
        'Compare with endpoints and justify the max or min',
      ], 'Model, reduce, differentiate, justify.'),
    ],
  },
  {
    id: 'calc-u5-5-11',
    title: 'Box Maker',
    intro: 'Cut corners from a sheet and fold the biggest box.',
    rounds: [
      dial({
        prompt: 'From a 12 × 12 cm sheet, cut squares of side $x$ from the corners and fold. Choose $x$ to maximise the volume.',
        label: 'cut x', range: [0, 6], step: 0.05, start: 4, unit: 'cm',
        value: (x) => x * (12 - 2 * x) ** 2, target: 128, tol: 3,
        readout: (x) => `V = ${fmt(x * (12 - 2 * x) ** 2, 1)} cm³`,
        reveal: (x) => `V = ${fmt(x * (12 - 2 * x) ** 2, 1)} cm³. The best cut is x = 2, giving 128 cm³.`,
        plot: { x: [0, 6], y: [0, 140], xLabel: 'cut (cm)', yLabel: 'volume (cm³)', series: () => [curve((x) => x * (12 - 2 * x) ** 2, 0, 6)], dots: (x) => [[x, x * (12 - 2 * x) ** 2]] },
        why: '$V=x(12-2x)^2$; $V\'=(12-2x)(12-6x)=0$ at $x=2$ (the other root, 6, gives no box).',
      }),
      dial({
        prompt: 'Fence three sides of a field against a river with 120 m. Choose the side perpendicular to the river.',
        label: 'side x', range: [0, 60], step: 0.5, start: 50, unit: 'm',
        value: (x) => x * (120 - 2 * x), target: 1800, tol: 40,
        readout: (x) => `area = ${fmt(x * (120 - 2 * x), 0)} m²`,
        reveal: (x) => `Area ${fmt(x * (120 - 2 * x), 0)} m². Best: x = 30, giving 1800 m².`,
        why: '$A=x(120-2x)$, $A\'=120-4x=0$ at 30.',
      }),
    ],
  },
  {
    id: 'calc-u5-5-12',
    title: 'Implicit Explorer',
    intro: 'Find horizontal and vertical tangents on a tilted ellipse.',
    rounds: [
      sort('On $x^2+xy+y^2=3$, $\\frac{dy}{dx}=-\\frac{2x+y}{x+2y}$. Which tangent?', ['Horizontal', 'Vertical', 'Neither'], [
        ['$(1,-2)$', 0], ['$(-1,2)$', 0], ['$(2,-1)$', 1], ['$(-2,1)$', 1], ['$(1,1)$', 2],
      ], 'Numerator 0 → horizontal; denominator 0 → vertical.'),
      dial({
        prompt: 'On the ellipse $4x^2+y^2=16$ (top half), move the point to where the tangent is **vertical**.',
        label: 'x', range: [0, 2], step: 0.01, start: 0.5,
        value: (x) => x, target: 2, tol: 0.05,
        readout: (x) => `dy/dx = ${x < 2 ? fmt((-4 * x) / sqrt(16 - 4 * x * x), 2) : '∞'}`,
        reveal: (x) => `You stopped at x = ${fmt(x, 2)}. dy/dx = −4x/y is undefined when y = 0, at x = 2.`,
        plot: { x: [-3, 3], y: [-5, 5], xLabel: 'x', yLabel: 'y', series: () => [curve((x) => sqrt(Math.max(0, 16 - 4 * x * x)), -2, 2), curve((x) => -sqrt(Math.max(0, 16 - 4 * x * x)), -2, 2)], dots: (x) => [[x, sqrt(Math.max(0, 16 - 4 * x * x))]] },
        why: 'Implicit differentiation gives $8x+2yy\'=0$; vertical tangents occur where $y=0$.',
      }),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'calc-u6-6-1',
    title: 'Tank Filler',
    intro: 'Accumulate water from a rate graph.',
    rounds: [
      fillArea({
        prompt: 'Water flows in at $r(t)=3$ L/min, then drops to 1 L/min after 4 minutes. Drag the time until **14 L** have entered.',
        f: (t) => (t < 4 ? 3 : 1), a: 0, x: [0, 8], y: [0, 4], target: 14, tol: 0.3, step: 0.05, start: 1, label: 'time t', unit: 'L', xLabel: 'minutes', yLabel: 'L/min',
        why: 'Amount = area under the rate graph: $3\\cdot4+1\\cdot2=14$ at $t=6$.',
      }),
      sort('Does the area contribute positively or negatively to net change?', ['Adds', 'Subtracts'], [
        ['Rate graph above the axis', 0], ['Rate graph below the axis', 1], ['Inflow of 2 L/min', 0], ['Outflow of 2 L/min', 1],
      ], 'Signed area: below the axis counts negatively.'),
    ],
  },
  {
    id: 'calc-u6-riemann',
    title: 'Rectangle Stacker',
    intro: 'Stack more and more rectangles under a curve.',
    rounds: [
      dial({
        prompt: 'Left Riemann sum of $x^2$ on $[0,2]$. Increase the number of rectangles until the sum is within **0.1** of the true area $\\frac83$.',
        label: 'rectangles n', range: [1, 60], step: 1, start: 2,
        value: (n) => { let s = 0; for (let i = 0; i < n; i++) s += ((2 * i) / n) ** 2 * (2 / n); return s; },
        target: 8 / 3, tol: 0.4,
        readout: (n) => { let s = 0; for (let i = 0; i < n; i++) s += ((2 * i) / n) ** 2 * (2 / n); return `L_n = ${fmt(s, 4)}`; },
        reveal: (n) => `With n = ${n} the left sum underestimates the area 8/3 ≈ 2.667, because x² is increasing.`,
        plot: { x: [0, 2.1], y: [0, 4.4], xLabel: 'x', yLabel: 'y', series: (n) => { const pts: [number, number][] = []; for (let i = 0; i < n; i++) { const a = (2 * i) / n; const b = (2 * (i + 1)) / n; const h = a * a; pts.push([a, 0], [a, h], [b, h], [b, 0]); } return [curve((x) => x * x, 0, 2.1), pts]; } },
        why: 'Left sums of an increasing function underestimate; the error shrinks like 1/n.',
      }),
      sort('Over- or underestimate?', ['Overestimate', 'Underestimate'], [
        ['Left sum, increasing $f$', 1], ['Right sum, increasing $f$', 0], ['Left sum, decreasing $f$', 0], ['Trapezoid, concave up $f$', 0], ['Midpoint, concave up $f$', 1],
      ], 'Picture each rectangle or trapezoid against the curve.'),
    ],
  },
  {
    id: 'calc-u6-6-3',
    title: 'Sigma Bench',
    intro: 'Read and write summation notation.',
    rounds: [
      match('Match the sum to its value.', [
        ['$\\sum_{k=1}^4 k^2$', '30'],
        ['$\\sum_{k=1}^{4}2k$', '20'],
        ['$\\sum_{k=0}^{3}2^k$', '15'],
        ['$\\sum_{k=1}^{10}1$', '10'],
      ], 'Expand a few terms and add.'),
      match('Match the limit of Riemann sums to its integral.', [
        ['$\\lim\\sum\\left(2+\\frac{3k}{n}\\right)^2\\frac3n$', '$\\int_2^5x^2\\,dx$'],
        ['$\\lim\\sum\\sin\\left(\\frac{k\\pi}{n}\\right)\\frac\\pi n$', '$\\int_0^\\pi\\sin x\\,dx$'],
        ['$\\lim\\sum\\frac{k}{n}\\cdot\\frac1n$', '$\\int_0^1x\\,dx$'],
      ], 'Find $\\Delta x$, the starting point and the function.'),
    ],
  },
  {
    id: 'calc-u6-6-4',
    title: 'Accumulator',
    intro: 'Build a function out of area, then differentiate it.',
    rounds: [
      fillArea({
        prompt: '$g(x)=\\int_0^x t^2\\,dt$. Drag $x$ until $g(x)=9$.',
        f: (t) => t * t, a: 0, x: [0, 4], y: [0, 16], target: 9, tol: 0.3, step: 0.02, start: 1, label: 'x',
        why: '$g(x)=\\frac{x^3}{3}=9$ at $x=3$, and there $g\'(3)=9$ too.',
      }),
      match('Match.', [
        ['$\\frac{d}{dx}\\int_0^x t^2\\,dt$', '$x^2$'],
        ['$\\frac{d}{dx}\\int_1^{x^2}\\cos t\\,dt$', '$2x\\cos(x^2)$'],
        ['$\\frac{d}{dx}\\int_x^5 e^t\\,dt$', '$-e^x$'],
      ], 'FTC part 1, with the chain rule for a variable upper limit and a sign flip for a lower one.'),
    ],
  },
  {
    id: 'calc-u6-6-5',
    title: 'Area Function Explorer',
    intro: 'Watch an accumulation function rise and fall as area piles up.',
    rounds: [
      slideX({
        prompt: '$g(x)=\\int_0^x(t-2)\\,dt$ is plotted. Slide to its minimum.',
        f: (x) => simpson((t) => t - 2, 0, x), x: [0, 5], y: [-2.5, 3], target: 2, tol: 0.06, step: 0.02, start: 4.5, yLabel: 'g(x)',
        readout: (v) => `g′(x) = ${fmt(v - 2, 2)}`,
        why: 'g decreases while the integrand is negative and increases after; the turn is where $t-2=0$.',
      }),
      sort('$g(x)=\\int_0^xf$. Where $f$ is…', ['g increasing', 'g decreasing', 'g concave up', 'g concave down'], [
        ['positive', 0], ['negative', 1], ['increasing', 2], ['decreasing', 3],
      ], "$g'=f$ and $g''=f'$."),
    ],
  },
  {
    id: 'calc-u6-6-6',
    title: 'Integral Properties Bench',
    intro: 'Split, flip and scale integrals.',
    rounds: [
      match('$\\int_0^5f=7$, $\\int_0^2f=3$. Match.', [
        ['$\\int_2^5f$', '4'],
        ['$\\int_5^0f$', '$-7$'],
        ['$\\int_0^52f$', '14'],
        ['$\\int_2^2f$', '0'],
      ], 'Additivity, reversal and constant multiples.'),
      pick('Which equal zero?', [
        ['$\\int_{-3}^3x^3\\,dx$', true],
        ['$\\int_{-\\pi}^{\\pi}\\sin x\\,dx$', true],
        ['$\\int_{-1}^1x^2\\,dx$', false],
        ['$\\int_4^4f(x)\\,dx$', true],
      ], 'Odd integrands over symmetric intervals, and zero-width intervals, give 0.'),
    ],
  },
  {
    id: 'calc-u6-6-7',
    title: 'FTC Bench',
    intro: 'Evaluate area with an antiderivative instead of rectangles.',
    rounds: [
      fillArea({
        prompt: 'Drag $b$ until $\\int_0^b\\sin x\\,dx=2$.',
        f: sin, a: 0, x: [0, 2 * PI], y: [-1.2, 1.2], target: 2, tol: 0.05, step: 0.01, start: 1,
        why: '$[-\\cos x]_0^b=1-\\cos b=2$ at $b=\\pi$. Beyond $\\pi$ the area below the axis subtracts.',
      }),
      order('Evaluate $\\int_1^3x^2\\,dx$. Order the steps.', [
        'Find an antiderivative: $\\frac{x^3}{3}$',
        'Evaluate at the top: $9$',
        'Evaluate at the bottom: $\\frac13$',
        'Subtract: $\\frac{26}{3}$',
      ], '$\\int_a^bf=F(b)-F(a)$.'),
    ],
  },
  {
    id: 'calc-u6-6-8',
    title: 'Antiderivative Bench',
    intro: 'Run derivatives backwards and pin down the constant.',
    rounds: [
      match('Match $f$ to an antiderivative.', [
        ['$3x^2$', '$x^3+C$'],
        ['$\\cos x$', '$\\sin x+C$'],
        ['$\\frac1x$', '$\\ln|x|+C$'],
        ['$e^x$', '$e^x+C$'],
        ['$\\sec^2x$', '$\\tan x+C$'],
      ], 'Check by differentiating.'),
      dial({
        prompt: "$F'(x)=2x$. Slide the constant $C$ until the curve $F=x^2+C$ passes through $(1,3)$.",
        label: 'C', range: [-3, 5], step: 0.1, start: -2,
        value: (c) => 1 + c, target: 3, tol: 0.15,
        readout: (c) => `F(1) = ${fmt(1 + c, 2)}`,
        reveal: (c) => `F(1) = ${fmt(1 + c, 2)}. C = 2 fits the initial condition.`,
        plot: { x: [-2, 2], y: [-3, 8], xLabel: 'x', yLabel: 'F', series: (c) => [curve((x) => x * x + c, -2, 2)], dots: () => [[1, 3]] },
        why: 'Every vertical shift has the same derivative; the initial condition picks one.',
      }),
    ],
  },
  {
    id: 'calc-u6-6-9',
    title: 'Substitution Bench',
    intro: 'Spot the inside function and its derivative.',
    rounds: [
      match('Match the integral to the best $u$.', [
        ['$\\int2x(x^2+1)^3dx$', '$u=x^2+1$'],
        ['$\\int\\sin x\\cos x\\,dx$', '$u=\\sin x$'],
        ['$\\int\\frac{e^{\\sqrt x}}{\\sqrt x}dx$', '$u=\\sqrt x$'],
        ['$\\int\\frac{\\ln x}{x}dx$', '$u=\\ln x$'],
      ], 'Choose $u$ so that $du$ is already a factor.'),
      order('Order the substitution steps for $\\int_0^1 2x(x^2+1)^3dx$.', [
        'Let $u=x^2+1$, so $du=2x\\,dx$',
        'Change limits: $x=0\\to u=1$, $x=1\\to u=2$',
        'Integrate: $\\int_1^2u^3du=\\left[\\frac{u^4}{4}\\right]_1^2$',
        'Evaluate: $\\frac{16-1}{4}=\\frac{15}{4}$',
      ], 'Change the limits so you never return to $x$.'),
    ],
  },
  {
    id: 'calc-u6-6-10',
    title: 'Divide & Complete Bench',
    intro: 'Reshape fractions before integrating.',
    rounds: [
      match('Match the integrand to its rewritten form.', [
        ['$\\frac{x^2+1}{x+1}$', '$x-1+\\frac{2}{x+1}$'],
        ['$\\frac{1}{x^2+2x+2}$', '$\\frac{1}{(x+1)^2+1}$'],
        ['$\\frac{x+3}{x+1}$', '$1+\\frac{2}{x+1}$'],
        ['$\\frac{1}{x^2-4x+13}$', '$\\frac{1}{(x-2)^2+9}$'],
      ], 'Long division for improper fractions; completing the square for arctan forms.'),
      sort('Which technique first?', ['Long division', 'Complete the square'], [
        ['$\\int\\frac{x^3}{x-1}dx$', 0], ['$\\int\\frac{dx}{x^2+6x+10}$', 1], ['$\\int\\frac{x^2}{x+2}dx$', 0], ['$\\int\\frac{dx}{x^2-2x+5}$', 1],
      ], 'Degree of top ≥ bottom → divide; irreducible quadratic below → complete the square.'),
    ],
  },
  {
    id: 'calc-u6-6-11',
    title: 'Parts Bench',
    intro: 'Pick u and dv wisely.',
    rounds: [
      sort('Which factor should be $u$?', ['Log', 'Algebraic', 'Trig'], [
        ['$\\int x^2\\ln x\\,dx$: $u=$', 0], ['$\\int xe^x\\,dx$: $u=$', 1], ['$\\int x\\sin x\\,dx$: $u=$', 1], ['$\\int\\ln x\\,dx$: $u=$', 0], ['$\\int e^x\\sin x\\,dx$ (either works): $u=$', 2],
      ], 'LIATE: Logs, Inverse trig, Algebraic, Trig, Exponential.'),
      order('Order $\\int xe^x\\,dx$ by parts.', [
        'Choose $u=x$, $dv=e^x\\,dx$',
        'Then $du=dx$, $v=e^x$',
        'Apply $uv-\\int v\\,du=xe^x-\\int e^x\\,dx$',
        'Result: $xe^x-e^x+C$',
      ], '$\\int u\\,dv=uv-\\int v\\,du$.'),
    ],
  },
  {
    id: 'calc-u6-6-12',
    title: 'Fraction Splitter',
    intro: 'Split a fraction into simple pieces.',
    rounds: [
      dial({
        prompt: '$\\frac{5x+1}{(x-1)(x+2)}=\\frac{A}{x-1}+\\frac{3}{x+2}$. Set $A$ so both sides match at $x=0$.',
        label: 'A', range: [-5, 5], step: 0.1, start: -2,
        value: (A) => A / -1 + 3 / 2, target: 1 / (-1 * 2), tol: 0.1,
        readout: (A) => `right side at x = 0: ${fmt(-A + 1.5, 2)} (left side: −0.5)`,
        reveal: (A) => `With A = ${fmt(A, 1)} the right side is ${fmt(-A + 1.5, 2)}. A = 2 makes it −0.5.`,
        why: 'Cover-up: at $x=1$, $A=\\frac{5+1}{1+2}=2$.',
      }),
      order('Order $\\int\\frac{dx}{x(x-1)}$.', [
        'Factor the denominator: $x(x-1)$',
        'Write $\\frac{A}{x}+\\frac{B}{x-1}$ and solve: $A=-1$, $B=1$',
        'Integrate: $-\\ln|x|+\\ln|x-1|$',
        'Combine: $\\ln\\left|\\frac{x-1}{x}\\right|+C$',
      ], 'Decompose, integrate each log, combine.'),
    ],
  },
  {
    id: 'calc-u6-6-13',
    title: 'Infinite Area Bench',
    intro: 'Stretch an area to infinity and see if it stays finite.',
    rounds: [
      fillArea({
        prompt: 'Drag $b$ right. How far must you go for $\\int_1^b\\frac{dx}{x^2}$ to reach **0.95**?',
        f: (x) => 1 / (x * x), a: 1, x: [1, 30], y: [0, 1.1], target: 0.95, tol: 0.005, step: 0.1, start: 2,
        why: '$1-\\frac1b=0.95$ at $b=20$. As $b\\to\\infty$ the area approaches 1: the improper integral converges.',
      }),
      sort('Converges or diverges?', ['Converges', 'Diverges'], [
        ['$\\int_1^\\infty\\frac{dx}{x^2}$', 0], ['$\\int_1^\\infty\\frac{dx}{x}$', 1], ['$\\int_0^\\infty e^{-x}dx$', 0], ['$\\int_0^1\\frac{dx}{\\sqrt x}$', 0], ['$\\int_0^1\\frac{dx}{x}$', 1],
      ], '$\\int_1^\\infty x^{-p}$ converges for $p>1$; $\\int_0^1x^{-p}$ converges for $p<1$.'),
    ],
  },
  {
    id: 'calc-u6-6-14',
    title: 'Technique Sorter',
    intro: 'Choose the integration technique at a glance.',
    rounds: [
      sort('Best first technique?', ['u-substitution', 'Parts', 'Partial fractions', 'Basic rule'], [
        ['$\\int\\frac{x}{x^2+1}dx$', 0], ['$\\int x^2e^x\\,dx$', 1], ['$\\int\\frac{dx}{x^2-4}$', 2], ['$\\int(3x^2+\\cos x)dx$', 3], ['$\\int\\cos(5x)\\,dx$', 0], ['$\\int x\\ln x\\,dx$', 1],
      ], 'Look for an inside function, a product of unlike types, or a factorable denominator.'),
      pick('Which are valid antiderivatives of $\\frac{x}{x^2+1}$?', [
        ['$\\frac12\\ln(x^2+1)$', true],
        ['$\\frac12\\ln(x^2+1)+5$', true],
        ['$\\ln(x^2+1)$', false],
        ['$\\arctan x$', false],
      ], 'Differentiate each to check.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'calc-u7-7-1',
    title: 'Model Builder',
    intro: 'Translate stories into differential equations.',
    rounds: [
      match('Match the story to the equation.', [
        ['Growth proportional to the amount', '$\\frac{dy}{dt}=ky$'],
        ['Cooling toward room temperature 20', '$\\frac{dT}{dt}=-k(T-20)$'],
        ['Rumour: proportional to heard × not heard', '$\\frac{dy}{dt}=ky(N-y)$'],
        ['Constant leak of 3 L/min', '$\\frac{dV}{dt}=-3$'],
      ], '"Proportional to" means "equals $k$ times".'),
      dial({
        prompt: '$\\frac{dy}{dt}=ky$. When $y=50$, $y$ is growing at 10 per hour. Set $k$.',
        label: 'k', range: [0, 1], step: 0.01, start: 0.5,
        value: (k) => 50 * k, target: 10, tol: 0.4,
        readout: (k) => `dy/dt at y = 50: ${fmt(50 * k, 2)}`,
        reveal: (k) => `50k = ${fmt(50 * k, 2)}; k = 0.2.`,
        why: 'Substitute: $10=k\\cdot50$.',
      }),
    ],
  },
  {
    id: 'calc-u7-7-2',
    title: 'Solution Checker',
    intro: 'Plug candidates into a differential equation.',
    rounds: [
      dial({
        prompt: 'Find $r$ so that $y=e^{rx}$ solves $y\'\'-5y\'+6y=0$ (choose the larger root). The readout shows the left side at $x=0$.',
        label: 'r', range: [0, 5], step: 0.05, start: 1,
        value: (r) => r * r - 5 * r + 6, target: 0, tol: 0.1,
        readout: (r) => `r² − 5r + 6 = ${fmt(r * r - 5 * r + 6, 3)}`,
        reveal: (r) => `With r = ${fmt(r, 2)} the residual is ${fmt(r * r - 5 * r + 6, 3)}. Roots are 2 and 3.`,
        why: 'Substituting gives $e^{rx}(r^2-5r+6)=0$.',
      }),
      sort('Does the function solve $\\frac{dy}{dx}=2y$?', ['Solves it', 'Does not'], [
        ['$y=e^{2x}$', 0], ['$y=5e^{2x}$', 0], ['$y=e^{x}$', 1], ['$y=0$', 0], ['$y=x^2$', 1],
      ], 'Substitute and compare both sides.'),
    ],
  },
  {
    id: 'calc-u7-7-3',
    title: 'Slope Field Painter',
    intro: 'Read slopes off a differential equation.',
    rounds: [
      dial({
        prompt: 'For $\\frac{dy}{dx}=x+y$, tilt the segment at $(1,2)$ to the slope the field would draw there.',
        label: 'slope', range: [-4, 6], step: 0.1, start: 0,
        value: (m) => m, target: 3, tol: 0.2,
        reveal: (m) => `You drew slope ${fmt(m, 1)}; x + y = 3.`,
        plot: { x: [-1, 3], y: [0, 4], xLabel: 'x', yLabel: 'y', series: (m) => [[[0.6, 2 - 0.4 * m], [1.4, 2 + 0.4 * m]], ...field((x, y) => x + y, [-1, 3], [0, 4])], dots: () => [[1, 2]] },
        why: 'Each segment has slope $x+y$ at its point.',
      }),
      match('Match the field description to the equation.', [
        ['Slopes depend only on $x$', '$\\frac{dy}{dx}=x^2$'],
        ['Slopes depend only on $y$', '$\\frac{dy}{dx}=y-1$'],
        ['Slopes are 0 along $y=-x$', '$\\frac{dy}{dx}=x+y$'],
        ['Slopes are 0 on both axes', '$\\frac{dy}{dx}=xy$'],
      ], 'Look at where slopes are zero and what they ignore.'),
    ],
  },
  {
    id: 'calc-u7-7-4',
    title: 'Equilibrium Bench',
    intro: 'Find where solutions settle and where they flee.',
    rounds: [
      dial({
        prompt: '$\\frac{dy}{dx}=y(4-y)$. Choose a starting value $y(0)$ whose solution **stays constant**, other than 0.',
        label: 'y(0)', range: [0.5, 6], step: 0.1, start: 1,
        value: (y) => y * (4 - y), target: 0, tol: 0.3,
        readout: (y) => `dy/dx at start = ${fmt(y * (4 - y), 2)}`,
        reveal: (y) => `Slope ${fmt(y * (4 - y), 2)}. y = 4 is an equilibrium.`,
        plot: { x: [0, 3], y: [0, 6], xLabel: 'x', yLabel: 'y', series: (y0) => [eulerPath((_x, y) => y * (4 - y), 0, y0, 0.01, 300)], guides: [4] },
        why: 'Equilibria are where $\\frac{dy}{dx}=0$ for all $x$: $y=0$ and $y=4$.',
      }),
      sort('$\\frac{dy}{dx}=y(4-y)$. Long-run behaviour from $y(0)$:', ['Goes to 4', 'Stays at 0'], [
        ['$y(0)=1$', 0], ['$y(0)=6$', 0], ['$y(0)=0$', 1], ['$y(0)=3.9$', 0],
      ], 'Between 0 and 4 solutions rise to 4; above 4 they fall to 4.'),
    ],
  },
  {
    id: 'calc-u7-7-5',
    title: "Euler Stepper",
    intro: 'Walk along tangent lines in small steps.',
    rounds: [
      dial({
        prompt: "$y'=y$, $y(0)=1$. Euler's method to $x=1$ with $n$ steps. Increase $n$ until the estimate is within **0.05** of $e$.",
        label: 'steps n', range: [1, 60], step: 1, start: 2,
        value: (n) => (1 + 1 / n) ** n, target: Math.E, tol: 0.2,
        readout: (n) => `estimate = ${fmt((1 + 1 / n) ** n, 4)}`,
        reveal: (n) => `With ${n} steps the estimate is ${fmt((1 + 1 / n) ** n, 4)}; e ≈ 2.7183. Euler underestimates here because y = eˣ is concave up.`,
        plot: { x: [0, 1.05], y: [0.9, 2.9], xLabel: 'x', yLabel: 'y', series: (n) => [curve(exp, 0, 1.05), eulerPath((_x, y) => y, 0, 1, 1 / n, n)] },
        why: 'Each step multiplies by $1+h$, giving $(1+\\frac1n)^n\\to e$.',
      }),
      order("Order one Euler step from $(x_0,y_0)$.", [
        'Compute the slope $m=f(x_0,y_0)$',
        'Multiply by the step: $\\Delta y=m\\,h$',
        'New point: $(x_0+h,\\ y_0+\\Delta y)$',
      ], 'Follow the tangent line for one step.'),
    ],
  },
  {
    id: 'calc-u7-7-6',
    title: 'Separation Bench',
    intro: 'Separate the variables and integrate both sides.',
    rounds: [
      order('Solve $\\frac{dy}{dx}=xy$, $y(0)=2$. Order the steps.', [
        'Separate: $\\frac{dy}{y}=x\\,dx$',
        'Integrate: $\\ln|y|=\\frac{x^2}{2}+C$',
        'Exponentiate: $y=Ae^{x^2/2}$',
        'Use $y(0)=2$: $A=2$',
      ], 'Keep +C (or A) until the initial condition fixes it.'),
      dial({
        prompt: 'The general solution is $y=Ae^{x^2/2}$. Choose $A$ so the curve passes through $(0,2)$.',
        label: 'A', range: [-3, 4], step: 0.1, start: 0.5,
        value: (A) => A, target: 2, tol: 0.15,
        reveal: (A) => `A = ${fmt(A, 1)}; the curve through (0, 2) needs A = 2.`,
        plot: { x: [-2, 2], y: [-4, 16], xLabel: 'x', yLabel: 'y', series: (A) => [curve((x) => A * exp((x * x) / 2), -2, 2)], dots: () => [[0, 2]] },
        why: 'At $x=0$, $y=A$.',
      }),
    ],
  },
  {
    id: 'calc-u7-7-7',
    title: 'Particular Solution Bench',
    intro: 'Choose the one curve that passes through the starting point.',
    rounds: [
      dial({
        prompt: '$\\frac{dy}{dx}=6x^2$ has solutions $y=2x^3+C$. Choose $C$ so that $y(1)=3$.',
        label: 'C', range: [-4, 4], step: 0.1, start: -2,
        value: (C) => 2 + C, target: 3, tol: 0.15,
        readout: (C) => `y(1) = ${fmt(2 + C, 2)}`,
        reveal: (C) => `y(1) = ${fmt(2 + C, 2)}. C = 1 fits.`,
        plot: { x: [-1.5, 1.8], y: [-6, 14], xLabel: 'x', yLabel: 'y', series: (C) => [curve((x) => 2 * x ** 3 + C, -1.5, 1.8)], dots: () => [[1, 3]] },
        why: 'The initial condition selects one member of the family.',
      }),
      pick('$y=\\frac{1}{1-x}$ solves $y\'=y^2$, $y(0)=1$. Which are true?', [
        ['It is valid for $x<1$', true],
        ['It has a vertical asymptote at $x=1$', true],
        ['It is valid for all real $x$', false],
        ['$y(0.5)=2$', true],
      ], 'A particular solution lives on the interval containing the initial point.'),
    ],
  },
  {
    id: 'calc-u7-7-8',
    title: 'Half-Life Lab',
    intro: 'Watch exponential decay and growth play out.',
    rounds: [
      dial({
        prompt: 'A sample has half-life 5 years. Choose $k$ in $y=100e^{-kt}$ so the curve passes through **50 g at 5 years**.',
        label: 'k', range: [0, 0.4], step: 0.001, start: 0.3,
        value: (k) => 100 * exp(-5 * k), target: 50, tol: 1,
        readout: (k) => `y(5) = ${fmt(100 * exp(-5 * k), 2)} g`,
        reveal: (k) => `y(5) = ${fmt(100 * exp(-5 * k), 2)}. k = ln2/5 ≈ 0.139.`,
        plot: { x: [0, 20], y: [0, 105], xLabel: 'years', yLabel: 'grams', series: (k) => [curve((t) => 100 * exp(-k * t), 0, 20)], dots: () => [[5, 50]] },
        why: '$e^{-5k}=\\frac12\\Rightarrow k=\\frac{\\ln2}{5}$.',
      }),
      match('Match.', [
        ['Doubling time with $k=0.07$', '$\\frac{\\ln2}{0.07}\\approx9.9$'],
        ['Half-life with $k=0.1$', '$\\frac{\\ln2}{0.1}\\approx6.9$'],
        ['$y$ after 2 half-lives from 80', '20'],
      ], '$y=y_0e^{kt}$; time to double or halve is $\\frac{\\ln 2}{|k|}$.'),
    ],
  },
  {
    id: 'calc-u7-7-9',
    title: 'Logistic Lab',
    intro: 'Grow a population into a ceiling.',
    rounds: [
      dial({
        prompt: '$\\frac{dP}{dt}=0.2P\\left(1-\\frac{P}{500}\\right)$. Choose the population where growth is **fastest**.',
        label: 'P', range: [0, 500], step: 5, start: 400,
        value: (P) => 0.2 * P * (1 - P / 500), target: 25, tol: 0.6,
        readout: (P) => `dP/dt = ${fmt(0.2 * P * (1 - P / 500), 2)}`,
        reveal: (P) => `dP/dt = ${fmt(0.2 * P * (1 - P / 500), 2)}. The maximum, 25, is at P = K/2 = 250.`,
        plot: { x: [0, 500], y: [0, 28], xLabel: 'P', yLabel: 'dP/dt', series: () => [curve((P) => 0.2 * P * (1 - P / 500), 0, 500)], dots: (P) => [[P, 0.2 * P * (1 - P / 500)]] },
        why: 'The growth rate is a downward parabola in $P$ with its vertex at $K/2$.',
      }),
      sort('Logistic with $K=500$. Starting population:', ['Rises to 500', 'Falls to 500', 'Stays put'], [
        ['$P_0=50$', 0], ['$P_0=800$', 1], ['$P_0=500$', 2], ['$P_0=0$', 2], ['$P_0=499$', 0],
      ], 'Below K grows, above K shrinks, at 0 or K stays.'),
    ],
  },
];

/** Short slope-field segments on a grid. */
function field(f: (x: number, y: number) => number, xr: [number, number], yr: [number, number]): [number, number][][] {
  const segs: [number, number][][] = [];
  const dx = (xr[1] - xr[0]) / 8;
  const dy = (yr[1] - yr[0]) / 8;
  for (let i = 0; i <= 8; i++)
    for (let j = 0; j <= 8; j++) {
      const x = xr[0] + i * dx;
      const y = yr[0] + j * dy;
      const m = f(x, y);
      const len = 0.35 * dx;
      const ux = len / sqrt(1 + m * m);
      segs.push([[x - ux, y - m * ux], [x + ux, y + m * ux]]);
    }
  return segs;
}


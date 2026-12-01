import type { BenchSpec } from '../types';
import { match, order, pick, sort } from './helpers';
import { curve, dial, fillArea, fmt, simpson } from './calcKit';

const { PI, sqrt, exp, log, sin, cos, abs } = Math;
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const partial = (f: (k: number) => number, from: number, n: number) => {
  let s = 0;
  for (let k = from; k < from + n; k++) s += f(k);
  return s;
};
/** Points (0, 0), (1, S_1) … (n, S_n) for plotting partial sums. */
const sums = (f: (k: number) => number, from: number, n: number): [number, number][] => {
  const pts: [number, number][] = [[0, 0]];
  let s = 0;
  for (let k = 0; k < n; k++) {
    s += f(from + k);
    pts.push([k + 1, s]);
  }
  return pts;
};

/** AP Calculus BC benches, units 8–10. */
export const CALC_BENCHES_3: BenchSpec[] = [
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'calc-u8-8-1',
    title: 'Level the Water',
    intro: 'Find the flat height that holds the same area as a curve.',
    rounds: [
      dial({
        prompt: 'Drag the horizontal line until the rectangle under it on $[0,3]$ has the same area as the region under $y=x^2$.',
        label: 'height', range: [0, 9], step: 0.05, start: 6,
        value: (h) => 3 * h, target: simpson((x) => x * x, 0, 3), tol: 0.3,
        readout: (h) => `rectangle area = ${fmt(3 * h, 2)} (curve area = 9)`,
        reveal: (h) => `Height ${fmt(h, 2)}. The average value is 9/3 = 3.`,
        plot: { x: [0, 3.2], y: [0, 10], xLabel: 'x', yLabel: 'y', series: (h) => [curve((x) => x * x, 0, 3.2), [[0, h], [3, h], [3, 0]]] },
        why: 'Average value $=\\frac{1}{b-a}\\int_a^bf$: the height of the rectangle with the same area.',
      }),
      match('Match the average value on the interval.', [
        ['$\\sin x$ on $[0,\\pi]$', '$\\frac2\\pi$'],
        ['$x$ on $[0,4]$', '2'],
        ['$x^2$ on $[0,3]$', '3'],
        ['$5$ on $[1,7]$', '5'],
      ], 'Integrate, then divide by the length.'),
    ],
  },
  {
    id: 'calc-u8-8-2',
    title: 'Odometer vs Displacement',
    intro: 'Drive back and forth and compare distance with displacement.',
    rounds: [
      dial({
        prompt: '$v(t)=t^2-4$ m/s. Choose the end time $T$ when the particle is **back where it started** (displacement 0).',
        label: 'T', range: [0.5, 5], step: 0.002, start: 1,
        value: (T) => T ** 3 / 3 - 4 * T, target: 0, tol: 0.1,
        readout: (T) => `displacement = ${fmt(T ** 3 / 3 - 4 * T, 3)} m, distance = ${fmt(simpson((t) => abs(t * t - 4), 0, T), 3)} m`,
        reveal: (T) => `At T = ${fmt(T, 2)} displacement is ${fmt(T ** 3 / 3 - 4 * T, 3)} m. It returns to 0 at T = 2√3 ≈ 3.46, though it has travelled 32/3 m.`,
        plot: { x: [0, 5], y: [-5, 21], xLabel: 't', yLabel: 'v', series: () => [curve((t) => t * t - 4, 0, 5)], guides: [0] },
        why: 'Displacement integrates $v$; distance integrates $|v|$.',
      }),
      sort('Distance or displacement?', ['Total distance', 'Displacement'], [
        ['$\\int_0^3|v(t)|\\,dt$', 0], ['$\\int_0^3v(t)\\,dt$', 1], ['$s(3)-s(0)$', 1], ['Odometer reading change', 0],
      ], 'Absolute value counts backward motion as distance.'),
    ],
  },
  {
    id: 'calc-u8-8-3',
    title: 'Flow Meter',
    intro: 'Accumulate an amount from a changing rate.',
    rounds: [
      fillArea({
        prompt: 'A tank leaks at $r(t)=20e^{-0.1t}$ gal/min. Drag the time until **100 gallons** have leaked.',
        f: (t) => 20 * exp(-0.1 * t), a: 0, x: [0, 25], y: [0, 22], target: 100, tol: 2, step: 0.05, start: 2, label: 'time t', unit: 'gal', xLabel: 'minutes', yLabel: 'gal/min',
        why: '$200(1-e^{-0.1t})=100$ at $t=10\\ln2\\approx6.93$ minutes.',
      }),
      order('A tank starts with 50 L; inflow $3t$, outflow 4 L/min. Find the amount at $t=4$.', [
        'Net rate: $3t-4$',
        'Integrate: $\\int_0^4(3t-4)\\,dt=8$',
        'Add the start: $50+8=58$ L',
      ], 'Amount = initial + ∫(in − out).'),
    ],
  },
  {
    id: 'calc-u8-8-4',
    title: 'Region Painter (dx)',
    intro: 'Measure the space between two curves with vertical strips.',
    rounds: [
      fillArea({
        prompt: 'The curve shown is the gap $x-x^2$ between $y=x$ and $y=x^2$. Drag $b$ to 1 and read the area between them.',
        f: (x) => x - x * x, a: 0, x: [0, 1.2], y: [-0.3, 0.35], target: 1 / 6, tol: 0.005, step: 0.01, start: 0.3, yLabel: 'top − bottom',
        why: '$\\int_0^1(x-x^2)\\,dx=\\frac16$; past 1 the gap turns negative because the curves swap.',
      }),
      order('Find the area between two curves. Order the steps.', [
        'Find the intersection points',
        'Decide which curve is on top on each interval',
        'Integrate top − bottom over each interval',
        'Add the pieces',
      ], 'Area between curves is always positive.'),
    ],
  },
  {
    id: 'calc-u8-8-5',
    title: 'Region Painter (dy)',
    intro: 'Slice sideways when the region is bounded left and right.',
    rounds: [
      fillArea({
        prompt: 'Between $x=y^2$ and $x=y+2$, the horizontal gap is $y+2-y^2$. Starting at $y=-1$, drag up until all of the area is collected.',
        f: (y) => y + 2 - y * y, a: -1, x: [-1, 2.5], y: [-1.5, 2.5], target: 4.5, tol: 0.05, step: 0.01, start: 0, label: 'top y', xLabel: 'y', yLabel: 'right − left',
        why: 'They meet at $y=-1$ and $y=2$: $\\int_{-1}^2(y+2-y^2)\\,dy=\\frac92$.',
      }),
      sort('Easier with $dx$ or $dy$?', ['dx (vertical strips)', 'dy (horizontal strips)'], [
        ['Between $y=x$ and $y=x^2$', 0], ['Between $x=y^2$ and $x=y+2$', 1], ['Between $x=y^2$ and $x=4$', 1], ['Under $y=\\sin x$ on $[0,\\pi]$', 0],
      ], 'Pick the direction with one top/bottom (or right/left) pair.'),
    ],
  },
  {
    id: 'calc-u8-8-6',
    title: 'Crossing Curves Bench',
    intro: 'When curves cross, split the area.',
    rounds: [
      fillArea({
        prompt: 'The curve is $|\\sin x-\\cos x|$. Drag $b$ to $\\pi$ to collect the area between $\\sin$ and $\\cos$ on $[0,\\pi]$.',
        f: (x) => abs(sin(x) - cos(x)), a: 0, x: [0, 3.5], y: [0, 1.6], target: 2 * Math.SQRT2, tol: 0.06, step: 0.01, start: 0.8,
        why: 'Split at $\\frac\\pi4$ where they cross: total $2\\sqrt2\\approx2.83$.',
      }),
      pick('Which give the area between $y=x^3$ and $y=x$ on $[-1,1]$?', [
        ['$\\int_{-1}^1|x^3-x|\\,dx$', true],
        ['$2\\int_0^1(x-x^3)\\,dx$', true],
        ['$\\int_{-1}^1(x^3-x)\\,dx$', false],
        ['$\\int_{-1}^0(x^3-x)dx+\\int_0^1(x-x^3)dx$', true],
      ], 'Signed integrals cancel; area needs top − bottom on each piece.'),
    ],
  },
  {
    id: 'calc-u8-8-7',
    title: 'Square Slicer',
    intro: 'Build a solid from square slices.',
    rounds: [
      fillArea({
        prompt: 'Square slices on the base under $y=\\sqrt x$ have area $(\\sqrt x)^2=x$. Drag $b$ until the solid’s volume is **8**.',
        f: (x) => x, a: 0, x: [0, 5], y: [0, 5.5], target: 8, tol: 0.2, step: 0.02, start: 1.5, yLabel: 'slice area A(x)', unit: '',
        why: '$\\int_0^b x\\,dx=\\frac{b^2}{2}=8$ at $b=4$.',
      }),
      order('Volume with known cross sections: order the steps.', [
        'Find the side length of a slice at position $x$',
        'Write the slice area $A(x)$',
        'Integrate $A(x)$ over the base',
      ], '$V=\\int A(x)\\,dx$.'),
    ],
  },
  {
    id: 'calc-u8-8-8',
    title: 'Shape Slicer',
    intro: 'Swap squares for triangles and semicircles.',
    rounds: [
      match('Match the cross section (with side or diameter $s$) to its area.', [
        ['Square', '$s^2$'],
        ['Semicircle on diameter $s$', '$\\frac\\pi8s^2$'],
        ['Equilateral triangle', '$\\frac{\\sqrt3}{4}s^2$'],
        ['Isosceles right triangle on a leg', '$\\frac12s^2$'],
      ], 'Same base, different shapes: only the area formula changes.'),
      dial({
        prompt: 'Base under $y=\\sqrt x$ on $[0,4]$. Choose the shape constant $c$ in $A=c\\,s^2$ that gives volume $\\pi$ (semicircles).',
        label: 'c', range: [0, 1], step: 0.001, start: 0.9,
        value: (c) => c * 8, target: PI, tol: 0.06,
        readout: (c) => `volume = ${fmt(8 * c, 3)}`,
        reveal: (c) => `Volume ${fmt(8 * c, 3)}. Semicircles have c = π/8 ≈ 0.393.`,
        why: '$\\int_0^4 c\\,x\\,dx=8c$; semicircles give $\\pi$.',
      }),
    ],
  },
  {
    id: 'calc-u8-8-9',
    title: 'Lathe (Discs)',
    intro: 'Spin a curve to turn a solid.',
    rounds: [
      dial({
        prompt: 'Spin the region under $y=\\sqrt x$ about the $x$-axis from 0 to $b$. Choose $b$ for volume $8\\pi\\approx25.1$.',
        label: 'b', range: [0, 6], step: 0.02, start: 2,
        value: (b) => (PI * b * b) / 2, target: 8 * PI, tol: 0.6,
        readout: (b) => `V = ${fmt((PI * b * b) / 2, 2)}`,
        reveal: (b) => `V = π b²/2 = ${fmt((PI * b * b) / 2, 2)}. b = 4 gives 8π.`,
        plot: { x: [0, 6], y: [-2.6, 2.6], xLabel: 'x', yLabel: 'y', series: (b) => [curve(sqrt, 0, 6), curve((x) => -sqrt(x), 0, 6), [[b, -sqrt(b)], [b, sqrt(b)]]] },
        why: '$\\pi\\int_0^b(\\sqrt x)^2dx=\\frac{\\pi b^2}{2}$.',
      }),
      sort('Disc radius when spinning about the $x$-axis:', ['Radius is $f(x)$', 'Not the radius'], [
        ['Height of the curve', 0], ['$\\sqrt x$ for $y=\\sqrt x$', 0], ['The thickness $dx$', 1], ['The $x$-coordinate', 1],
      ], 'Radius = distance from the axis to the curve.'),
    ],
  },
  {
    id: 'calc-u8-8-10',
    title: 'Off-Axis Lathe',
    intro: 'Spin around a line that is not an axis.',
    rounds: [
      match('Radius from the axis to the curve $y=f(x)$:', [
        ['Axis $y=-3$', '$f(x)+3$'],
        ['Axis $y=2$ (above the curve)', '$2-f(x)$'],
        ['Axis $y=0$', '$f(x)$'],
        ['Axis $y=-1$', '$f(x)+1$'],
      ], 'Distance from the axis, always positive.'),
      dial({
        prompt: 'Spin the region between $y=x^2$ and $y=1$ about $y=1$. Set the radius offset $k$ in $R=k-x^2$ to the correct value.',
        label: 'k', range: [0, 3], step: 0.05, start: 2,
        value: (k) => PI * simpson((x) => (k - x * x) ** 2, -1, 1), target: (16 * PI) / 15, tol: 0.1,
        readout: (k) => `V = ${fmt(PI * simpson((x) => (k - x * x) ** 2, -1, 1), 3)}`,
        reveal: (k) => `With k = ${fmt(k, 2)}. The axis is y = 1, so R = 1 − x² and V = 16π/15 ≈ 3.35.`,
        why: 'Radius = axis − curve = $1-x^2$.',
      }),
    ],
  },
  {
    id: 'calc-u8-8-11',
    title: 'Washer Press',
    intro: 'Cut a hole in every disc.',
    rounds: [
      dial({
        prompt: 'Region between $y=x$ (outer) and $y=x^2$ (inner), spun about the $x$-axis. Choose the inner exponent $p$ in $r=x^p$ that gives the correct volume $\\frac{2\\pi}{15}$.',
        label: 'p', range: [1, 4], step: 0.05, start: 3,
        value: (p) => PI * simpson((x) => x * x - x ** (2 * p), 0, 1), target: (2 * PI) / 15, tol: 0.02,
        readout: (p) => `V = ${fmt(PI * simpson((x) => x * x - x ** (2 * p), 0, 1), 4)}`,
        reveal: (p) => `p = ${fmt(p, 2)}. The inner curve is x², so p = 2 and V = 2π/15 ≈ 0.419.`,
        why: '$\\pi\\int_0^1(x^2-x^4)\\,dx$.',
      }),
      pick('Which give the washer volume between outer $R(x)$ and inner $r(x)$?', [
        ['$\\pi\\int(R^2-r^2)\\,dx$', true],
        ['$\\pi\\int R^2dx-\\pi\\int r^2dx$', true],
        ['$\\pi\\int(R-r)^2dx$', false],
        ['$\\int(R-r)\\,dx$', false],
      ], 'Outer disc minus the hole.'),
    ],
  },
  {
    id: 'calc-u8-8-12',
    title: 'Off-Axis Washer',
    intro: 'Washers around a shifted axis.',
    rounds: [
      sort('Spin the region between $y=x$ and $y=x^2$ ($0\\le x\\le1$) about the line. Which curve is the outer radius?', ['$y=x$ is outer', '$y=x^2$ is outer'], [
        ['Axis $y=-1$', 0], ['Axis $y=2$', 1], ['Axis $y=0$', 0], ['Axis $y=1.5$', 1],
      ], 'Outer = farther from the axis. Below the region, the higher curve is farther; above, the lower one.'),
      dial({
        prompt: 'Spin about $y=2$. Choose the outer radius as $R=2-x^m$; find the $m$ that gives $V=\\frac{8\\pi}{15}$ (inner radius $2-x$).',
        label: 'm', range: [1, 4], step: 0.05, start: 3.5,
        value: (m) => PI * simpson((x) => (2 - x ** m) ** 2 - (2 - x) ** 2, 0, 1), target: (8 * PI) / 15, tol: 0.03,
        readout: (m) => `V = ${fmt(PI * simpson((x) => (2 - x ** m) ** 2 - (2 - x) ** 2, 0, 1), 4)}`,
        reveal: (m) => `m = ${fmt(m, 2)}. The lower curve x² is farther from y = 2, so m = 2.`,
        why: '$R=2-x^2$, $r=2-x$.',
      }),
    ],
  },
  {
    id: 'calc-u8-8-13',
    title: 'Tape Measure',
    intro: 'Measure a curve with a flexible tape.',
    rounds: [
      dial({
        prompt: 'Approximate the length of $y=x^2/2$ on $[0,1]$ with $n$ straight segments. Increase $n$ until it is within 0.001 of the true length.',
        label: 'segments n', range: [1, 30], step: 1, start: 1,
        value: (n) => { let L = 0; for (let i = 0; i < n; i++) { const a = i / n; const b = (i + 1) / n; L += Math.hypot(b - a, (b * b - a * a) / 2); } return L; },
        target: simpson((x) => sqrt(1 + x * x), 0, 1), tol: 0.004,
        readout: (n) => { let L = 0; for (let i = 0; i < n; i++) { const a = i / n; const b = (i + 1) / n; L += Math.hypot(b - a, (b * b - a * a) / 2); } return `length ≈ ${fmt(L, 5)}`; },
        reveal: () => `True length ∫√(1 + x²) dx ≈ ${fmt(simpson((x) => sqrt(1 + x * x), 0, 1), 5)}.`,
        plot: { x: [0, 1.05], y: [0, 0.6], xLabel: 'x', yLabel: 'y', series: (n) => [curve((x) => (x * x) / 2, 0, 1.05), Array.from({ length: n + 1 }, (_, i) => [i / n, (i / n) ** 2 / 2] as [number, number])] },
        why: 'Each segment has length $\\sqrt{\\Delta x^2+\\Delta y^2}$; in the limit this is $\\int\\sqrt{1+(y\')^2}dx$.',
      }),
      order('Find an arc length. Order the steps.', [
        "Find $y'$",
        "Form $\\sqrt{1+(y')^2}$",
        'Integrate over the interval',
      ], 'Pythagoras on tiny pieces.'),
    ],
  },
  /* ---------------- Unit 9 ---------------- */
  {
    id: 'calc-u9-param-9-1',
    title: 'Parametric Tracer',
    intro: 'Trace a curve with a time parameter.',
    rounds: [
      dial({
        prompt: '$x=t^2$, $y=t^3$. Move $t$ to where the tangent slope $\\frac{dy}{dx}$ is **3**.',
        label: 't', range: [0.1, 3], step: 0.01, start: 0.5,
        value: (t) => (3 * t) / 2, target: 3, tol: 0.06,
        readout: (t) => `dy/dx = (3t²)/(2t) = ${fmt(1.5 * t, 3)}`,
        reveal: (t) => `At t = ${fmt(t, 2)} the slope is ${fmt(1.5 * t, 3)}. It equals 3 at t = 2.`,
        plot: { x: [0, 9.5], y: [0, 28], xLabel: 'x', yLabel: 'y', series: () => [Array.from({ length: 121 }, (_, i) => { const t = (3 * i) / 120; return [t * t, t ** 3] as [number, number]; })], dots: (t) => [[t * t, t ** 3]] },
        why: '$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.',
      }),
      sort('Tangent at the point:', ['Horizontal', 'Vertical'], [
        ['$\\frac{dy}{dt}=0,\\ \\frac{dx}{dt}=2$', 0], ['$\\frac{dx}{dt}=0,\\ \\frac{dy}{dt}=5$', 1], ['$\\frac{dy}{dt}=0,\\ \\frac{dx}{dt}=-1$', 0], ['$\\frac{dx}{dt}=0,\\ \\frac{dy}{dt}=-3$', 1],
      ], 'Zero $dy/dt$ → horizontal; zero $dx/dt$ → vertical.'),
    ],
  },
  {
    id: 'calc-u9-param-9-2',
    title: 'Parametric Concavity',
    intro: 'Find how a parametric curve bends.',
    rounds: [
      order('Find $\\frac{d^2y}{dx^2}$ for $x=t^2$, $y=t^3$. Order the steps.', [
        '$\\frac{dy}{dx}=\\frac{3t^2}{2t}=\\frac32t$',
        'Differentiate with respect to $t$: $\\frac32$',
        'Divide by $\\frac{dx}{dt}=2t$',
        '$\\frac{d^2y}{dx^2}=\\frac{3}{4t}$',
      ], 'Differentiate $dy/dx$ in $t$, then divide by $dx/dt$.'),
      sort('$\\frac{d^2y}{dx^2}=\\frac{3}{4t}$ for $x=t^2,y=t^3$. Concave up or down?', ['Concave up', 'Concave down'], [
        ['$t=1$', 0], ['$t=-1$', 1], ['$t=0.2$', 0], ['$t=-3$', 1],
      ], 'Sign of the second derivative.'),
    ],
  },
  {
    id: 'calc-u9-param-9-3',
    title: 'Path Length Bench',
    intro: 'Measure how far a moving point travels along its path.',
    rounds: [
      dial({
        prompt: '$x=3\\cos t$, $y=3\\sin t$. Run time from 0 to $T$ until the path length is **$3\\pi\\approx9.42$**.',
        label: 'T', range: [0, 2 * PI], step: 0.01, start: 1,
        value: (T) => 3 * T, target: 3 * PI, tol: 0.1,
        readout: (T) => `length = ${fmt(3 * T, 3)}`,
        reveal: (T) => `Length 3T = ${fmt(3 * T, 3)}. Half the circle (T = π) has length 3π.`,
        plot: { x: [-3.5, 3.5], y: [-3.5, 3.5], xLabel: 'x', yLabel: 'y', series: (T) => [Array.from({ length: 61 }, (_, i) => [3 * cos((T * i) / 60), 3 * sin((T * i) / 60)] as [number, number]), Array.from({ length: 121 }, (_, i) => [3 * cos((2 * PI * i) / 120), 3 * sin((2 * PI * i) / 120)] as [number, number])], dots: (T) => [[3 * cos(T), 3 * sin(T)]] },
        why: 'Speed $\\sqrt{x\'^2+y\'^2}=3$, so length = $3T$.',
      }),
      pick('Which equal the length of a parametric path for $a\\le t\\le b$ traced once?', [
        ["$\\int_a^b\\sqrt{x'(t)^2+y'(t)^2}\\,dt$", true],
        ['$\\int_a^b$ speed $dt$', true],
        ['$\\sqrt{(x(b)-x(a))^2+(y(b)-y(a))^2}$', false],
        ["$\\int_a^b(x'+y')\\,dt$", false],
      ], 'Arc length integrates speed; the straight-line distance is shorter.'),
    ],
  },
  {
    id: 'calc-u9-vector-9-4',
    title: 'Velocity Arrow',
    intro: 'Read velocity and speed from a position vector.',
    rounds: [
      dial({
        prompt: '$\\mathbf r(t)=\\langle t^3,\\ 2t\\rangle$. Choose $t$ where the speed is $\\sqrt{13}\\approx3.61$ (with $t>0$).',
        label: 't', range: [0, 2], step: 0.01, start: 0.3,
        value: (t) => sqrt(9 * t ** 4 + 4), target: sqrt(13), tol: 0.06,
        readout: (t) => `v = ⟨${fmt(3 * t * t, 2)}, 2⟩, speed ${fmt(sqrt(9 * t ** 4 + 4), 3)}`,
        reveal: (t) => `Speed ${fmt(sqrt(9 * t ** 4 + 4), 3)}; at t = 1 the velocity is ⟨3, 2⟩.`,
        plot: { x: [0, 8.5], y: [0, 4.5], xLabel: 'x', yLabel: 'y', series: (t) => [Array.from({ length: 101 }, (_, i) => { const s = (2 * i) / 100; return [s ** 3, 2 * s] as [number, number]; }), [[t ** 3, 2 * t], [t ** 3 + 0.4 * 3 * t * t, 2 * t + 0.4 * 2]]], dots: (t) => [[t ** 3, 2 * t]] },
        why: '$\\mathbf v=\\langle3t^2,2\\rangle$, speed $\\sqrt{9t^4+4}$.',
      }),
      match('Match.', [
        ['$\\mathbf r(t)$', 'Position'],
        ["$\\mathbf r'(t)$", 'Velocity'],
        ["$\\lVert\\mathbf r'(t)\\rVert$", 'Speed'],
        ["$\\mathbf r''(t)$", 'Acceleration'],
      ], 'Differentiate component by component.'),
    ],
  },
  {
    id: 'calc-u9-vector-9-5',
    title: 'Vector Integrator',
    intro: 'Rebuild a path from its velocity.',
    rounds: [
      dial({
        prompt: '$\\mathbf v(t)=\\langle 2t,\\ 3\\rangle$ and the particle starts at $(1,0)$. Choose $T$ when it reaches $x=5$.',
        label: 'T', range: [0, 3], step: 0.01, start: 0.5,
        value: (T) => 1 + T * T, target: 5, tol: 0.1,
        readout: (T) => `position = (${fmt(1 + T * T, 2)}, ${fmt(3 * T, 2)})`,
        reveal: (T) => `x(T) = 1 + T² = ${fmt(1 + T * T, 2)}; x = 5 at T = 2, where y = 6.`,
        plot: { x: [0, 10], y: [0, 9.5], xLabel: 'x', yLabel: 'y', series: () => [Array.from({ length: 61 }, (_, i) => { const t = (3 * i) / 60; return [1 + t * t, 3 * t] as [number, number]; })], dots: (T) => [[1 + T * T, 3 * T]] },
        why: '$\\mathbf r(T)=\\mathbf r(0)+\\int_0^T\\mathbf v\\,dt=\\langle1+T^2,\\ 3T\\rangle$.',
      }),
      order('Find position from velocity. Order the steps.', [
        'Integrate each component of $\\mathbf v$',
        'Add a constant vector',
        'Use the initial position to find the constant',
      ], 'One constant per component.'),
    ],
  },
  {
    id: 'calc-u9-vector-9-6',
    title: 'Plane Motion Bench',
    intro: 'Distance and displacement in two dimensions.',
    rounds: [
      dial({
        prompt: '$\\mathbf v(t)=\\langle\\cos t,\\ \\sin t\\rangle$ (unit speed). Choose $T$ so the **displacement** is zero again (back to start).',
        label: 'T', range: [0.5, 8], step: 0.01, start: 2,
        value: (T) => Math.hypot(sin(T), 1 - cos(T)), target: 0, tol: 0.06,
        readout: (T) => `distance = ${fmt(T, 2)}, |displacement| = ${fmt(Math.hypot(sin(T), 1 - cos(T)), 3)}`,
        reveal: (T) => `At T = ${fmt(T, 2)}: back at the start when T = 2π ≈ 6.28, after travelling 2π.`,
        why: 'The path is a unit circle: distance grows steadily, displacement returns to 0 after one lap.',
      }),
      sort('Which integral gives it?', ['Displacement vector', 'Distance travelled'], [
        ['$\\int\\mathbf v\\,dt$', 0], ['$\\int\\lVert\\mathbf v\\rVert\\,dt$', 1], ['$\\mathbf r(b)-\\mathbf r(a)$', 0], ['$\\int\\sqrt{x\'^2+y\'^2}dt$', 1],
      ], 'Vector integral vs integral of speed.'),
    ],
  },
  {
    id: 'calc-u9-polar-9-7',
    title: 'Polar Plotter',
    intro: 'Plot points by angle and distance.',
    rounds: [
      dial({
        prompt: 'The curve is $r=2\\sin\\theta$ (a circle). Choose $\\theta$ where the point is at the **top** of the circle.',
        label: 'θ', range: [0, PI], step: 0.01, start: 0.4,
        value: (t) => 2 * sin(t) * sin(t), target: 2, tol: 0.03,
        readout: (t) => `(x, y) = (${fmt(2 * sin(t) * cos(t), 3)}, ${fmt(2 * sin(t) * sin(t), 3)})`,
        reveal: (t) => `y = r sin θ = ${fmt(2 * sin(t) ** 2, 3)}. The top (0, 2) is at θ = π/2.`,
        plot: { x: [-1.5, 1.5], y: [-0.2, 2.3], xLabel: 'x', yLabel: 'y', series: (t) => [Array.from({ length: 121 }, (_, i) => { const a = (PI * i) / 120; return [2 * sin(a) * cos(a), 2 * sin(a) ** 2] as [number, number]; }), [[0, 0], [2 * sin(t) * cos(t), 2 * sin(t) ** 2]]], dots: (t) => [[2 * sin(t) * cos(t), 2 * sin(t) ** 2]] },
        why: '$x=r\\cos\\theta$, $y=r\\sin\\theta$.',
      }),
      match('Match polar to Cartesian.', [
        ['$r=2$', '$x^2+y^2=4$'],
        ['$\\theta=\\frac\\pi4$', '$y=x$'],
        ['$r=2\\sin\\theta$', '$x^2+(y-1)^2=1$'],
        ['$r\\cos\\theta=3$', '$x=3$'],
      ], 'Use $x=r\\cos\\theta$, $y=r\\sin\\theta$, $r^2=x^2+y^2$.'),
    ],
  },
  {
    id: 'calc-u9-polar-9-8',
    title: 'Polar Sweeper',
    intro: 'Sweep a radius around and collect area.',
    rounds: [
      dial({
        prompt: 'Sweep $r=\\sin2\\theta$ from 0 to $\\Theta$. Stop when you have exactly **one petal** (area $\\frac\\pi8\\approx0.393$).',
        label: 'Θ', range: [0, PI], step: 0.01, start: 0.5,
        value: (T) => 0.5 * simpson((t) => sin(2 * t) ** 2, 0, T), target: PI / 8, tol: 0.01,
        readout: (T) => `area swept = ${fmt(0.5 * simpson((t) => sin(2 * t) ** 2, 0, T), 4)}`,
        reveal: (T) => `Area ${fmt(0.5 * simpson((t) => sin(2 * t) ** 2, 0, T), 4)}. One petal is traced as θ goes from 0 to π/2.`,
        plot: { x: [-1.1, 1.1], y: [-1.1, 1.1], xLabel: 'x', yLabel: 'y', series: (T) => [Array.from({ length: 61 }, (_, i) => { const a = (T * i) / 60; const r = sin(2 * a); return [r * cos(a), r * sin(a)] as [number, number]; }), Array.from({ length: 241 }, (_, i) => { const a = (2 * PI * i) / 240; const r = sin(2 * a); return [r * cos(a), r * sin(a)] as [number, number]; })] },
        why: '$\\frac12\\int_0^{\\pi/2}\\sin^22\\theta\\,d\\theta=\\frac\\pi8$.',
      }),
      pick('Which are true about polar area $\\frac12\\int r^2d\\theta$?', [
        ['It adds up thin sectors', true],
        ['The limits are angles', true],
        ['It is the same as $\\int r\\,d\\theta$', false],
        ['Negative $r$ still gives positive $r^2$', true],
      ], 'Sector area is ½ r² Δθ.'),
    ],
  },
  {
    id: 'calc-u9-polar-9-9',
    title: 'Polar Overlap',
    intro: 'Area inside one polar curve and outside another.',
    rounds: [
      dial({
        prompt: '$r=3\\cos\\theta$ and $r=1+\\cos\\theta$ cross at $\\theta=\\pm\\alpha$. Find $\\alpha$.',
        label: 'α', range: [0, PI / 2], step: 0.005, start: 0.3,
        value: (a) => 3 * cos(a) - (1 + cos(a)), target: 0, tol: 0.03,
        readout: (a) => `3cos α − (1 + cos α) = ${fmt(2 * cos(a) - 1, 3)}`,
        reveal: (a) => `Difference ${fmt(2 * cos(a) - 1, 3)}. cos α = 1/2, so α = π/3 ≈ 1.047.`,
        plot: { x: [-0.5, 3.2], y: [-1.7, 1.7], xLabel: 'x', yLabel: 'y', series: (a) => [Array.from({ length: 121 }, (_, i) => { const t = -PI / 2 + (PI * i) / 120; const r = 3 * cos(t); return [r * cos(t), r * sin(t)] as [number, number]; }), Array.from({ length: 241 }, (_, i) => { const t = (2 * PI * i) / 240; const r = 1 + cos(t); return [r * cos(t), r * sin(t)] as [number, number]; }), [[0, 0], [3 * cos(a) * cos(a), 3 * cos(a) * sin(a)]]] },
        why: 'Set the radii equal: $3\\cos\\theta=1+\\cos\\theta$.',
      }),
      order('Area inside $R(\\theta)$ and outside $r(\\theta)$: order the steps.', [
        'Find the intersection angles',
        'Check which curve is outer between them',
        'Integrate $\\frac12(R^2-r^2)$ between the angles',
      ], 'Same idea as washers, in polar form.'),
    ],
  },
  /* ---------------- Unit 10 ---------------- */
  {
    id: 'calc-u10-10-1',
    title: 'Partial Sum Stacker',
    intro: 'Add terms one at a time and watch the total settle.',
    rounds: [
      dial({
        prompt: 'Add terms of $\\sum\\frac{1}{n(n+1)}$. How many terms until the partial sum is within **0.05** of its limit 1?',
        label: 'terms N', range: [1, 40], step: 1, start: 1,
        value: (N) => partial((k) => 1 / (k * (k + 1)), 1, N), target: 1, tol: 0.2,
        readout: (N) => `S_N = ${fmt(partial((k) => 1 / (k * (k + 1)), 1, N), 4)}`,
        reveal: (N) => `S_${N} = 1 − 1/${N + 1} = ${fmt(1 - 1 / (N + 1), 4)}. The partial sums approach 1.`,
        plot: { x: [0, 41], y: [0, 1.1], xLabel: 'N', yLabel: 'S_N', series: (N) => [sums((k) => 1 / (k * (k + 1)), 1, N)], guides: [1] },
        why: 'Telescoping: $\\frac1n-\\frac{1}{n+1}$, so $S_N=1-\\frac{1}{N+1}$.',
      }),
      pick('Which statements are true?', [
        ['A series converges when its partial sums converge', true],
        ['Terms going to 0 guarantees convergence', false],
        ['A convergent series can have infinitely many terms', true],
        ['If partial sums grow without bound, the series diverges', true],
      ], 'Convergence is about partial sums.'),
    ],
  },
  {
    id: 'calc-u10-10-2',
    title: 'Bouncing Ball',
    intro: 'Each bounce is a fraction of the last: a geometric series.',
    rounds: [
      dial({
        prompt: 'A ball dropped from 10 m bounces to ratio $r$ of its previous height. Choose $r$ so the **total distance** is 30 m.',
        label: 'ratio r', range: [0, 0.9], step: 0.01, start: 0.8,
        value: (r) => 10 + (2 * 10 * r) / (1 - r), target: 30, tol: 0.8,
        readout: (r) => `total distance = ${fmt(10 + (20 * r) / (1 - r), 2)} m`,
        reveal: (r) => `Distance = 10 + 20r/(1 − r) = ${fmt(10 + (20 * r) / (1 - r), 2)}. r = 1/2 gives 30 m.`,
        plot: { x: [0, 12], y: [0, 11], xLabel: 'bounce', yLabel: 'height', series: (r) => [Array.from({ length: 12 }, (_, i) => [i, 10 * r ** i] as [number, number])] },
        why: 'Up-and-down distances form a geometric series with sum $\\frac{a}{1-r}$.',
      }),
      match('Match the series to its sum.', [
        ['$\\sum_{n=0}^\\infty3\\left(\\frac12\\right)^n$', '6'],
        ['$\\sum_{n=1}^\\infty\\left(\\frac23\\right)^n$', '2'],
        ['$\\sum_{n=0}^\\infty\\left(-\\frac12\\right)^n$', '$\\frac23$'],
        ['$\\sum_{n=0}^\\infty 2^n$', 'Diverges'],
      ], 'First term over (1 − ratio), when |ratio| < 1.'),
    ],
  },
  {
    id: 'calc-u10-10-3',
    title: 'nth Term Gate',
    intro: 'A quick gate: terms that do not shrink to 0 mean divergence.',
    rounds: [
      sort('What does the $n$th term test say?', ['Diverges (test decides)', 'Test says nothing'], [
        ['$\\sum\\frac{n}{2n+1}$', 0], ['$\\sum\\frac1n$', 1], ['$\\sum\\left(1+\\frac1n\\right)^n$', 0], ['$\\sum\\frac1{n^2}$', 1], ['$\\sum\\cos(n\\pi)$', 0],
      ], 'Terms not → 0 means divergence; terms → 0 means "use another test".'),
      dial({
        prompt: 'Terms of $\\sum\\frac{n}{2n+1}$. Push $n$ until the term is within 0.005 of its limit.',
        label: 'n', range: [1, 200], step: 1, start: 1,
        value: (n) => n / (2 * n + 1), target: 0.5, tol: 0.02,
        readout: (n) => `a_n = ${fmt(n / (2 * n + 1), 4)}`,
        reveal: (n) => `a_${n} = ${fmt(n / (2 * n + 1), 4)}. The terms approach 1/2, not 0, so the series diverges.`,
        why: 'Adding infinitely many terms near ½ cannot give a finite sum.',
      }),
    ],
  },
  {
    id: 'calc-u10-10-4',
    title: 'Integral Test Bench',
    intro: 'Compare a series with the area under a curve.',
    rounds: [
      fillArea({
        prompt: 'Drag $b$ until $\\int_1^b\\frac{dx}{x^3}$ reaches **0.48** (its total is 0.5).',
        f: (x) => 1 / x ** 3, a: 1, x: [1, 10], y: [0, 1.05], target: 0.48, tol: 0.004, step: 0.01, start: 1.5,
        why: '$\\frac12-\\frac{1}{2b^2}=0.48$ at $b=5$. The area is finite, so $\\sum\\frac1{n^3}$ converges.',
      }),
      pick('Which conditions must $f$ meet for the integral test?', [
        ['Positive', true], ['Continuous', true], ['Decreasing', true], ['Alternating', false], ['Periodic', false],
      ], 'Positive, continuous, decreasing (eventually).'),
    ],
  },
  {
    id: 'calc-u10-10-5',
    title: 'p-Series Dial',
    intro: 'Tune the power p and watch sums converge or run away.',
    rounds: [
      dial({
        prompt: 'Choose $p$ so that 2000 terms of $\\sum\\frac1{n^p}$ sum to about **1.64** (close to $\\frac{\\pi^2}{6}$).',
        label: 'p', range: [0.5, 3], step: 0.05, start: 1,
        value: (p) => partial((k) => 1 / k ** p, 1, 2000), target: PI ** 2 / 6, tol: 0.05,
        readout: (p) => `S_2000 = ${fmt(partial((k) => 1 / k ** p, 1, 2000), 3)}`,
        reveal: (p) => `p = ${fmt(p, 2)}. With p = 2 the sum approaches π²/6 ≈ 1.645; with p ≤ 1 it keeps growing.`,
        why: '$\\sum\\frac1{n^p}$ converges exactly when $p>1$.',
      }),
      sort('Converges or diverges?', ['Converges', 'Diverges'], [
        ['$\\sum\\frac1{n^2}$', 0], ['$\\sum\\frac1n$', 1], ['$\\sum\\frac1{\\sqrt n}$', 1], ['$\\sum\\frac1{n^{1.01}}$', 0], ['$\\sum\\frac{1}{n^{3/2}}$', 0],
      ], 'p-series: converge iff p > 1.'),
    ],
  },
  {
    id: 'calc-u10-10-6',
    title: 'Comparison Bench',
    intro: 'Judge a series by a simpler neighbour.',
    rounds: [
      sort('Best comparison series:', ['$\\sum\\frac1{n^2}$', '$\\sum\\frac1n$', '$\\sum\\frac1{2^n}$'], [
        ['$\\sum\\frac{1}{n^2+n}$', 0], ['$\\sum\\frac{1}{2^n+1}$', 2], ['$\\sum\\frac{1}{n+5}$', 1], ['$\\sum\\frac{3}{n^2+1}$', 0], ['$\\sum\\frac{n}{n^2+1}$', 1],
      ], 'Keep the dominant terms.'),
      match('Direct comparison: match the situation to the conclusion ($0\\le a_n\\le b_n$).', [
        ['$\\sum b_n$ converges', '$\\sum a_n$ converges'],
        ['$\\sum a_n$ diverges', '$\\sum b_n$ diverges'],
        ['$\\sum b_n$ diverges', 'No conclusion about $\\sum a_n$'],
      ], 'Smaller than convergent converges; bigger than divergent diverges.'),
    ],
  },
  {
    id: 'calc-u10-10-7',
    title: 'Zig-Zag Sums',
    intro: 'Alternating series zig-zag toward their sum.',
    rounds: [
      dial({
        prompt: 'Add terms of $1-\\frac12+\\frac13-\\dots$. How many terms until the partial sum is within **0.02** of $\\ln2$?',
        label: 'terms N', range: [1, 60], step: 1, start: 1,
        value: (N) => partial((k) => (k % 2 ? 1 : -1) / k, 1, N), target: log(2), tol: 0.08,
        readout: (N) => `S_N = ${fmt(partial((k) => (k % 2 ? 1 : -1) / k, 1, N), 4)}`,
        reveal: (N) => `S_${N} = ${fmt(partial((k) => (k % 2 ? 1 : -1) / k, 1, N), 4)}; ln 2 ≈ 0.6931. The sums alternate above and below.`,
        plot: { x: [0, 61], y: [0.4, 1.05], xLabel: 'N', yLabel: 'S_N', series: (N) => [sums((k) => (k % 2 ? 1 : -1) / k, 1, N)], guides: [log(2)] },
        why: 'The error is at most the next term, $\\frac1{N+1}$.',
      }),
      pick('Which satisfy the alternating series test?', [
        ['$\\sum\\frac{(-1)^n}{n}$', true],
        ['$\\sum\\frac{(-1)^n}{\\sqrt n}$', true],
        ['$\\sum(-1)^n$', false],
        ['$\\sum\\frac{(-1)^nn}{n+1}$', false],
      ], 'Terms must decrease in size to 0.'),
    ],
  },
  {
    id: 'calc-u10-10-8',
    title: 'Ratio Meter',
    intro: 'Measure how fast terms shrink compared with the one before.',
    rounds: [
      dial({
        prompt: 'For $\\sum\\frac{n}{3^n}$, push $n$ until the ratio $\\frac{a_{n+1}}{a_n}$ is within 0.005 of its limit.',
        label: 'n', range: [1, 200], step: 1, start: 1,
        value: (n) => (n + 1) / (3 * n), target: 1 / 3, tol: 0.02,
        readout: (n) => `ratio = ${fmt((n + 1) / (3 * n), 4)}`,
        reveal: (n) => `Ratio ${fmt((n + 1) / (3 * n), 4)} → 1/3 < 1, so the series converges.`,
        why: 'Ratio limit $<1$ converges, $>1$ diverges, $=1$ inconclusive.',
      }),
      sort('Ratio test result:', ['Converges', 'Diverges', 'Inconclusive'], [
        ['$\\sum\\frac{n}{3^n}$ (L = 1/3)', 0], ['$\\sum\\frac{3^n}{n}$ (L = 3)', 1], ['$\\sum\\frac1n$ (L = 1)', 2], ['$\\sum\\frac{n!}{n^n}$ (L = 1/e)', 0], ['$\\sum\\frac1{n^2}$ (L = 1)', 2],
      ], 'L = 1 needs another test.'),
    ],
  },
  {
    id: 'calc-u10-10-9',
    title: 'Absolute or Conditional',
    intro: 'Strip the signs and see if the series still converges.',
    rounds: [
      sort('Classify.', ['Absolutely convergent', 'Conditionally convergent', 'Divergent'], [
        ['$\\sum\\frac{(-1)^n}{n^2}$', 0], ['$\\sum\\frac{(-1)^n}{n}$', 1], ['$\\sum\\frac{(-1)^n}{\\sqrt n}$', 1], ['$\\sum(-1)^n\\frac{n}{n+1}$', 2], ['$\\sum\\frac{(-1)^n}{2^n}$', 0],
      ], 'Test $\\sum|a_n|$ first; if it diverges, test the alternating series.'),
      order('Classify a series. Order the steps.', [
        'Check the $n$th term: does $a_n\\to0$?',
        'Test $\\sum|a_n|$ for convergence',
        'If $\\sum|a_n|$ diverges, test $\\sum a_n$ itself (e.g. alternating test)',
        'Name it: absolute, conditional or divergent',
      ], 'Absolute convergence implies convergence.'),
    ],
  },
  {
    id: 'calc-u10-10-10',
    title: 'Error Bound Bench',
    intro: 'Decide how many terms you need.',
    rounds: [
      dial({
        prompt: 'For $\\sum\\frac{(-1)^{n+1}}{n^2}$, choose the fewest terms $N$ that guarantee an error below **0.001**.',
        label: 'terms N', range: [1, 60], step: 1, start: 5,
        value: (N) => N, target: 31, tol: 1,
        readout: (N) => `bound = 1/(N+1)² = ${fmt(1 / (N + 1) ** 2, 5)}`,
        reveal: (N) => `With ${N} terms the bound is ${fmt(1 / (N + 1) ** 2, 5)}. The first N with bound < 0.001 is 31.`,
        why: 'The error is at most the first omitted term: $\\frac{1}{(N+1)^2}<0.001$ needs $N+1\\ge32$.',
      }),
      pick('An alternating series has $S_4=0.78$ and next term $-0.04$. Which are true?', [
        ['The true sum is between 0.74 and 0.78', true],
        ['$S_4$ overestimates the sum', true],
        ['The error is exactly 0.04', false],
        ['The error is at most 0.04', true],
      ], 'The sum lies between consecutive partial sums.'),
    ],
  },
  {
    id: 'calc-u10-10-11',
    title: 'Taylor Builder',
    intro: 'Add polynomial terms until they hug the curve.',
    rounds: [
      dial({
        prompt: 'Add Maclaurin terms of $e^x$. Choose the degree $n$ that gets $e^{2}$ within 0.1.',
        label: 'degree n', range: [0, 12], step: 1, start: 1,
        value: (n) => partial((k) => 2 ** k / fact(k), 0, n + 1), target: exp(2), tol: 0.4,
        readout: (n) => `P_n(2) = ${fmt(partial((k) => 2 ** k / fact(k), 0, n + 1), 4)} (e² ≈ 7.3891)`,
        reveal: (n) => `Degree ${n} gives ${fmt(partial((k) => 2 ** k / fact(k), 0, n + 1), 4)}. Degree 6 is the first within 0.1.`,
        plot: { x: [-2, 3], y: [-2, 20], xLabel: 'x', yLabel: 'y', series: (n) => [curve(exp, -2, 3), curve((x) => partial((k) => x ** k / fact(k), 0, n + 1), -2, 3)], dots: () => [[2, exp(2)]] },
        why: 'Each term matches one more derivative at 0; farther from 0 needs more terms.',
      }),
      match('Match the function to its Maclaurin series.', [
        ['$e^x$', '$1+x+\\frac{x^2}{2!}+\\dots$'],
        ['$\\sin x$', '$x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\dots$'],
        ['$\\cos x$', '$1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\dots$'],
        ['$\\frac{1}{1-x}$', '$1+x+x^2+\\dots$'],
      ], 'Four series to know by heart.'),
    ],
  },
  {
    id: 'calc-u10-10-12',
    title: 'Lagrange Guard',
    intro: 'Guarantee how wrong an approximation can be.',
    rounds: [
      dial({
        prompt: 'Approximate $e^{x}$ by $1+x+\\frac{x^2}{2}$. Choose the largest $x$ for which the Lagrange bound $\\frac{e^{x}x^3}{6}$ stays below **0.01**.',
        label: 'x', range: [0, 1], step: 0.002, start: 0.8,
        value: (x) => (exp(x) * x ** 3) / 6, target: 0.01, tol: 0.0012,
        readout: (x) => `bound = ${fmt((exp(x) * x ** 3) / 6, 5)}, actual error = ${fmt(exp(x) - 1 - x - (x * x) / 2, 5)}`,
        reveal: (x) => `Bound ${fmt((exp(x) * x ** 3) / 6, 5)}. It reaches 0.01 near x ≈ 0.37; the actual error is always below the bound.`,
        why: 'The bound uses the maximum of $|f\'\'\'|$ on the interval, here $e^x$.',
      }),
      order('Use the Lagrange error bound. Order the steps.', [
        'Find the next derivative $f^{(n+1)}$',
        'Bound it by $M$ on the interval',
        'Compute $\\frac{M}{(n+1)!}|x-a|^{n+1}$',
      ], 'Next derivative, its maximum, then the formula.'),
    ],
  },
  {
    id: 'calc-u10-10-13',
    title: 'Convergence Window',
    intro: 'Find the interval where a power series works.',
    rounds: [
      dial({
        prompt: '$\\sum\\frac{x^n}{3^n}$. Move $x$ toward the edge of convergence: find the radius.',
        label: 'x', range: [0, 5], step: 0.05, start: 1,
        value: (x) => x, target: 3, tol: 0.1,
        readout: (x) => `ratio |x/3| = ${fmt(x / 3, 3)} → ${x / 3 < 1 ? 'converges' : 'diverges'}`,
        reveal: (x) => `You stopped at ${fmt(x, 2)}. The series converges for |x| < 3.`,
        why: 'Geometric with ratio $\\frac x3$: needs $|x|<3$.',
      }),
      sort('$\\sum\\frac{(x-2)^n}{n}$: converges at…', ['Converges', 'Diverges'], [
        ['$x=1$', 0], ['$x=3$', 1], ['$x=2.5$', 0], ['$x=0$', 1], ['$x=1.5$', 0],
      ], 'Interval [1, 3): alternating harmonic at 1, harmonic at 3.'),
    ],
  },
  {
    id: 'calc-u10-10-14',
    title: 'Coefficient Bench',
    intro: 'Read Taylor coefficients from derivatives.',
    rounds: [
      match('Match the coefficient.', [
        ['$x^3$ in $e^{2x}$', '$\\frac43$'],
        ['$x^4$ in $\\cos x$', '$\\frac1{24}$'],
        ['$x^2$ in $\\frac1{1-x}$', '1'],
        ['$x^3$ in $\\sin x$', '$-\\frac16$'],
      ], 'Coefficient of $x^k$ is $\\frac{f^{(k)}(0)}{k!}$.'),
      dial({
        prompt: '$f(0)=2$, $f\'(0)=-1$, $f\'\'(0)=6$. Set the $x^2$ coefficient of the Maclaurin polynomial.',
        label: 'c₂', range: [-6, 6], step: 0.1, start: 6,
        value: (c) => c, target: 3, tol: 0.15,
        reveal: (c) => `You chose ${fmt(c, 1)}. c₂ = f″(0)/2! = 3.`,
        plot: { x: [-1.5, 1.5], y: [-2, 10], xLabel: 'x', yLabel: 'y', series: (c) => [curve((x) => 2 - x + c * x * x, -1.5, 1.5)] },
        why: 'Divide each derivative by the factorial.',
      }),
    ],
  },
  {
    id: 'calc-u10-10-15',
    title: 'Series Factory',
    intro: 'Build new series from the geometric series.',
    rounds: [
      match('Match the move to the result (starting from $\\frac{1}{1-x}=\\sum x^n$).', [
        ['Replace $x$ by $-x^2$', '$\\frac1{1+x^2}=\\sum(-1)^nx^{2n}$'],
        ['Differentiate', '$\\frac1{(1-x)^2}=\\sum nx^{n-1}$'],
        ['Integrate', '$-\\ln(1-x)=\\sum\\frac{x^{n+1}}{n+1}$'],
        ['Multiply by $x$', '$\\frac x{1-x}=\\sum x^{n+1}$'],
      ], 'Substitution, differentiation and integration all keep the radius.'),
      dial({
        prompt: '$\\frac{1}{1+4x^2}=\\sum(-4x^2)^n$. Find the radius of convergence.',
        label: 'R', range: [0, 2], step: 0.01, start: 1.5,
        value: (R) => R, target: 0.5, tol: 0.03,
        reveal: (R) => `You chose ${fmt(R, 2)}. Need |4x²| < 1, so |x| < 1/2.`,
        plot: { x: [-0.8, 0.8], y: [-0.5, 2], xLabel: 'x', yLabel: 'y', series: (R) => [curve((x) => 1 / (1 + 4 * x * x), -0.8, 0.8), curve((x) => (abs(x) <= R ? partial((k) => (-4 * x * x) ** k, 0, 12) : NaN), -0.8, 0.8)] },
        why: 'Geometric: $|\\text{ratio}|=|4x^2|<1$.',
      }),
    ],
  },
];

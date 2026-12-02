import type { BenchSpec } from '../types';
import { curve, dial, fillArea, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { planeDial, seg } from './laKit';
import { arrow, circle, ellipseAB, field, square } from './mvKit';

const r = String.raw;
const { cos, sin, sqrt, acos, PI } = Math;
const rad = (d: number) => (d * PI) / 180;

/* Least-squares data for unit 5. */
const PTS: [number, number][] = [[0, 1], [1, 3], [2, 4]];
const bFor = (m: number) => (8 - 3 * m) / 3;
const SSE = (m: number) => PTS.reduce((s, [x, y]) => s + (y - m * x - bFor(m)) ** 2, 0);

/** Multivariable Calculus benches, units 5–8. */
export const MVC_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'mvc-u5-5-1',
    title: 'Fit the Line',
    intro: 'Tilt a line through three points until the squared error is as small as possible.',
    rounds: [
      planeDial({
        prompt: r`Fit $y=mx+b$ to $(0,1)$, $(1,3)$, $(2,4)$. For each slope $m$ the best intercept is used. Tilt until the sum of squared errors is smallest.`,
        label: 'm', range: [0, 3], step: 0.05, start: 0.3,
        value: SSE, target: 1 / 6, tol: 0.05,
        readout: (m) => `b = ${fmt(bFor(m), 3)}, squared error = ${fmt(SSE(m), 4)}`,
        reveal: (m) => `You chose m = ${fmt(m)}. The minimum is at m = 1.5, b = 7/6, with squared error 1/6.`,
        draw: (m) => [[[-0.5, bFor(m) - 0.5 * m], [2.8, bFor(m) + 2.8 * m]], ...PTS.map(([x, y]) => seg([x, y], [x, m * x + bFor(m)]))],
        dots: () => PTS,
        x: [-0.6, 3.4], y: [-0.5, 5], xLabel: 'x', yLabel: 'y',
        why: r`Setting $\partial S/\partial m=\partial S/\partial b=0$ gives the normal equations $5m+3b=11$, $3m+3b=8$. The red segments are the residuals being squared.`,
      }),
      match('Match each critical point to its type.', [
        [r`$(1,1)$ of $x^3-3xy+y^3$`, 'Local minimum'],
        [r`$(0,0)$ of $x^3-3xy+y^3$`, 'Saddle'],
        [r`$(0,0)$ of $-x^2-y^2$`, 'Local maximum'],
        [r`$(0,0)$ of $x^4+y^4$`, 'Minimum, but D = 0'],
      ], 'Classify with D, and look at the function when D = 0.'),
      pick('Pick every correct statement.', [
        ['At an interior extremum of a differentiable f, ∇f = 0', true],
        ['A saddle point has ∇f = 0', true],
        ['A convex function’s critical point is a global minimum', true],
        ['Every critical point is a maximum or a minimum', false],
        ['∇f = 0 tells you the value of f', false],
      ], 'Zero gradient is necessary, not sufficient.'),
    ],
  },
  {
    id: 'mvc-u5-5-2',
    title: 'Hottest Point on the Rim',
    intro: 'Search the boundary of a plate for its hottest point.',
    rounds: [
      planeDial({
        prompt: r`A disk plate has temperature $T=x^2+2y^2-x$. Move the probe around the rim $x=\cos\theta$, $y=\sin\theta$ to the hottest point.`,
        label: 'θ', unit: '°', range: [0, 360], step: 1, start: 0,
        value: (t) => { const x = cos(rad(t)); return 2 - x * x - x; }, target: 2.25, tol: 0.1,
        readout: (t) => { const x = cos(rad(t)); return `T = ${fmt(2 - x * x - x, 3)}`; },
        reveal: (t) => `You chose θ = ${fmt(t, 0)}°. The rim maximum is 2.25 at x = −1/2 (θ = 120° or 240°); the interior critical point (1/2, 0) is only −0.25.`,
        draw: () => [circle(1.8), circle(1.8 * 0.02, 0.9, 0)],
        dots: (t) => [[1.8 * cos(rad(t)), 1.8 * sin(rad(t))]],
        xLabel: 'x (scaled)', yLabel: 'y (scaled)',
        why: r`On the rim $y^2=1-x^2$, so $T=2-x^2-x$, a downward parabola in $x$ with vertex $x=-\tfrac12$. Compare with the interior candidate: the absolute maximum is $2.25$.`,
      }),
      order('Put the closed-region method in order.', [
        'Find critical points inside the region and evaluate f there',
        'Parametrise each piece of the boundary',
        'Find the extremes of f on each boundary piece, including corners',
        'Compare all candidate values: largest is the maximum, smallest the minimum',
      ], 'Interior + boundary + corners, then compare.'),
      sort('Is an absolute maximum guaranteed?', ['Guaranteed', 'Not guaranteed'], [
        [r`$x+y$ on the closed disk $x^2+y^2\le1$`, 0],
        [r`$x$ on the open disk $x^2+y^2<1$`, 1],
        [r`$x$ on the whole plane`, 1],
        [r`$xy$ on the square $[0,1]^2$`, 0],
        [r`$e^{x}$ on the half-plane $x\ge0$`, 1],
      ], 'Continuous on closed and bounded: guaranteed.'),
    ],
  },
  {
    id: 'mvc-u5-5-3',
    title: 'Touch the Constraint',
    intro: 'Slide along a circle until a level line of f just touches it.',
    rounds: [
      planeDial({
        prompt: r`Maximise $f=x+2y$ on the circle $x^2+y^2=5$. Slide the point around the circle; the dashed line is the level line of $f$ through it.`,
        label: 'θ', unit: '°', range: [0, 360], step: 0.5, start: 180,
        value: (t) => sqrt(5) * (cos(rad(t)) + 2 * sin(rad(t))), target: 5, tol: 0.15,
        readout: (t) => `f = ${fmt(sqrt(5) * (cos(rad(t)) + 2 * sin(rad(t))), 3)}`,
        reveal: (t) => `You chose θ = ${fmt(t, 1)}°. The maximum 5 is at (1, 2), θ ≈ 63.4°, where the level line is tangent to the circle.`,
        draw: (t) => { const x = sqrt(5) * cos(rad(t)); const y = sqrt(5) * sin(rad(t)); const c = x + 2 * y; return [circle(sqrt(5)), [[-6, (c + 6) / 2], [6, (c - 6) / 2]]]; },
        dots: (t) => [[sqrt(5) * cos(rad(t)), sqrt(5) * sin(rad(t))]],
        x: [-5, 5], y: [-2.5, 2.5], xLabel: 'x', yLabel: 'y',
        why: r`At the optimum $\nabla f=\langle1,2\rangle$ is parallel to $\nabla g=\langle2x,2y\rangle$, so $y=2x$. The level line can no longer move outward while still touching the circle.`,
      }),
      order('Put the Lagrange method in order.', [
        'Write the constraint as g(x, y) = k',
        'Set up ∇f = λ∇g together with g = k',
        'Solve the system for x, y and λ',
        'Evaluate f at every solution and compare',
      ], 'Tangency of level curves, then compare candidates.'),
      match('Match each quantity to its meaning.', [
        ['λ', 'Rate of change of the optimal value as k changes'],
        ['∇g', 'Normal to the constraint curve'],
        ['A level curve of f tangent to g = k', 'Candidate optimum'],
        ['g = k', 'The constraint'],
      ], 'λ is the shadow price.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'mvc-u6-6-1',
    title: 'Level the Lid',
    intro: 'Find the average height of a surface by levelling a flat lid.',
    rounds: [
      dial({
        prompt: r`Over $R=[0,3]\times[1,2]$, integrating $f=x^2y$ in $y$ leaves the slice areas $A(x)=1.5x^2$. Raise a flat lid of height $h$ (as a slice area) until the lid holds the same volume: $3h=\iint_Rf\,dA$.`,
        label: 'h', range: [0, 13], step: 0.05, start: 1,
        value: (h) => 3 * h, target: 13.5, tol: 0.6,
        readout: (h) => `lid volume = ${fmt(3 * h, 2)}`,
        reveal: (h) => `You chose h = ${fmt(h)}. The integral is (∫₀³x²dx)(∫₁²y dy) = 9 × 1.5 = 13.5, so h = 4.5.`,
        plot: { x: [0, 3], y: [0, 14], xLabel: 'x', yLabel: 'slice area A(x)', series: (h) => [curve((x) => 1.5 * x * x, 0, 3), [[0, h], [3, h]]], dots: (h) => [[0, h]] },
        why: r`Fubini: $\iint_Rf\,dA=\int_0^3A(x)\,dx$. The lid level is the average of $A$; dividing by the length of $y$-interval gives the average of $f$, here $13.5/3=4.5$.`,
      }),
      order(r`Evaluate $\int_0^1\int_0^2(x+2y)\,dx\,dy$ in order.`, [
        'Hold y fixed and integrate in x from 0 to 2',
        'Get 2 + 4y',
        'Integrate 2 + 4y in y from 0 to 1',
        'Get 4',
      ], 'Inner integral first.'),
      pick('Pick every correct statement.', [
        ['For continuous f on a rectangle, either order gives the same value', true],
        ['∬ 1 dA is the area of R', true],
        ['If f = g(x)h(y), the integral over a rectangle factors', true],
        ['A double integral is always positive', false],
        ['The inner limits go with the outer differential', false],
      ], 'Fubini and the meaning of double integrals.'),
    ],
  },
  {
    id: 'mvc-u6-6-2',
    title: 'Split the Lens',
    intro: 'Cut the region between two curves in half.',
    rounds: [
      fillArea({
        prompt: r`The lens between $y=x^2$ and $y=x$ has strip heights $x-x^2$ and total area $\tfrac16$. Move the cut $b$ until the part from 0 to $b$ has area $\tfrac1{12}$.`,
        f: (x) => x - x * x, a: 0, target: 1 / 12, tol: 0.008, step: 0.01, start: 0.9,
        x: [0, 1], y: [0, 0.3], xLabel: 'x', yLabel: 'strip height x − x²', label: 'cut b',
        why: r`$\int_0^b(x-x^2)\,dx=\tfrac{b^2}2-\tfrac{b^3}3$, which is $\tfrac18-\tfrac1{24}=\tfrac1{12}$ at $b=\tfrac12$, as symmetry about $x=\tfrac12$ predicts.`,
      }),
      match(r`Match each iterated integral to its region.`, [
        [r`$\int_0^1\int_{x^2}^{x}\,dy\,dx$`, 'Between y = x² and y = x'],
        [r`$\int_0^1\int_0^{y}\,dx\,dy$`, 'Triangle above y = x, cut into horizontal strips'],
        [r`$\int_0^2\int_0^{x/2}\,dy\,dx$`, 'Triangle under y = x/2 from 0 to 2'],
        [r`$\int_0^1\int_0^1\,dy\,dx$`, 'The unit square'],
      ], 'Read the inner limits as the bottom and top of each strip.'),
      order(r`Reverse the order of $\int_0^1\int_x^1e^{y^2}\,dy\,dx$.`, [
        'Sketch the region: 0 ≤ x ≤ 1 and x ≤ y ≤ 1',
        'See it is the triangle with vertices (0,0), (0,1), (1,1)',
        'Describe it with y outside: 0 ≤ y ≤ 1, 0 ≤ x ≤ y',
        'Integrate in x first: ∫₀¹ y e^{y²} dy = (e − 1)/2',
      ], 'Always re-derive limits from a sketch.'),
    ],
  },
  {
    id: 'mvc-u6-6-3',
    title: 'Half the Hill',
    intro: 'Use polar coordinates to split the volume under a paraboloid.',
    rounds: [
      dial({
        prompt: r`The hill $z=9-r^2$ has volume $\tfrac{81\pi}2$. Choose the radius $R$ of a central disk that holds exactly half: $V(R)=2\pi\left(\tfrac{9R^2}2-\tfrac{R^4}4\right)=\tfrac{81\pi}4$.`,
        label: 'R', range: [0, 3], step: 0.01, start: 2.6,
        value: (R) => 2 * PI * (4.5 * R * R - R ** 4 / 4), target: (81 * PI) / 4, tol: 3,
        readout: (R) => `volume inside R = ${fmt(2 * PI * (4.5 * R * R - R ** 4 / 4), 2)} (target ${fmt((81 * PI) / 4, 2)})`,
        reveal: (R) => `You chose R = ${fmt(R)}. Half the volume lies inside R ≈ 1.62, a little over half the hill’s radius.`,
        plot: { x: [-3, 3], y: [0, 10], xLabel: 'r (cross-section)', yLabel: 'z', series: (R) => [curve((x) => 9 - x * x, -3, 3), [[-R, 0], [-R, 9 - R * R]], [[R, 0], [R, 9 - R * R]]] },
        why: r`$dA=r\,dr\,d\theta$, so $V(R)=\int_0^{2\pi}\int_0^R(9-r^2)r\,dr\,d\theta$. Solving $2R^4-36R^2+81=0$ gives $R^2=9-\tfrac{9}{\sqrt2}$, $R\approx1.624$.`,
      }),
      pick('Pick every region that is simple in polar coordinates.', [
        ['A disk centred at the origin', true],
        ['A ring 1 ≤ r ≤ 2', true],
        ['A pie slice 0 ≤ θ ≤ π/3', true],
        ['A square [0,1] × [0,1]', false],
        ['A triangle with vertices (1,0), (2,0), (1,1)', false],
      ], 'Polar rectangles are disks, rings and sectors.'),
      match('Match each integral to its value.', [
        [r`$\int_0^{2\pi}\int_0^1r\,dr\,d\theta$`, 'π'],
        [r`$\int_0^{2\pi}\int_0^2r^3\,dr\,d\theta$`, '8π'],
        [r`$\int_0^{2\pi}\int_1^2\tfrac1r\,dr\,d\theta$`, '2π ln 2'],
        [r`$\int_{-\infty}^{\infty}e^{-x^2}dx$`, '√π'],
      ], 'Remember the r in dA.'),
    ],
  },
  {
    id: 'mvc-u6-6-4',
    title: 'Balance the Pyramid',
    intro: 'Find where a solid tetrahedron balances.',
    rounds: [
      dial({
        prompt: r`The tetrahedron $x,y,z\ge0$, $x+y+z\le1$ has cross-sections of area $A(z)=\tfrac{(1-z)^2}2$. Move the pivot height $c$ until the moment $\int_0^1(z-c)A(z)\,dz$ is zero.`,
        label: 'c', range: [0, 1], step: 0.005, start: 0.5,
        value: (c) => 1 / 24 - c / 6, target: 0, tol: 0.005,
        readout: (c) => `moment = ${fmt(1 / 24 - c / 6, 4)}`,
        reveal: (c) => `You chose c = ${fmt(c, 3)}. The balance height is z̄ = (1/24)/(1/6) = 1/4.`,
        plot: { x: [0, 1], y: [0, 0.55], xLabel: 'z', yLabel: 'A(z)', series: (c) => [curve((z) => (1 - z) ** 2 / 2, 0, 1), [[c, 0], [c, 0.5]]] },
        why: r`$\iiint z\,dV=\int_0^1zA(z)\,dz=\tfrac1{24}$ and $V=\tfrac16$. Most of the volume is near the base, so the centroid sits low.`,
      }),
      match('Match each triple integral to what it measures.', [
        ['∭ 1 dV', 'Volume'],
        ['∭ ρ dV', 'Mass'],
        ['(1/m) ∭ zρ dV', 'Height of the centre of mass'],
        ['∭ (x² + y²)ρ dV', 'Moment of inertia about the z-axis'],
      ], 'Weights inside the integral change the meaning.'),
      order('Set up a triple integral over a solid in order.', [
        'Sketch the solid and its shadow D in the xy-plane',
        'Find the bottom and top surfaces z = u₁(x, y) and z = u₂(x, y)',
        'Describe D with constant outer limits',
        'Integrate in z, then over D',
      ], 'Shadow first, then the vertical extent.'),
    ],
  },
  {
    id: 'mvc-u6-6-5',
    title: 'Scoop the Cone',
    intro: 'Open an ice-cream cone until it holds a target volume.',
    rounds: [
      planeDial({
        prompt: r`The solid $\rho\le1$, $0\le\varphi\le\varphi_0$ has volume $\tfrac{2\pi}3(1-\cos\varphi_0)$. Open the cone angle $\varphi_0$ until the volume is 1.`,
        label: 'φ₀', unit: '°', range: [0, 180], step: 0.5, start: 20,
        value: (p) => ((2 * PI) / 3) * (1 - cos(rad(p))), target: 1, tol: 0.05,
        readout: (p) => `volume = ${fmt(((2 * PI) / 3) * (1 - cos(rad(p))), 3)}`,
        reveal: (p) => `You chose φ₀ = ${fmt(p, 1)}°. Volume 1 needs cos φ₀ = 1 − 3/(2π), so φ₀ ≈ ${fmt((acos(1 - 3 / (2 * PI)) * 180) / PI, 1)}°.`,
        draw: (p) => { const a = PI / 2 - rad(p); const b = PI / 2 + rad(p); return [[[0, 0], [2 * cos(a), 2 * sin(a)], ...circle(2, 0, 0, a, b, 60), [0, 0]], circle(2)]; },
        x: [-4.4, 4.4], y: [-2.2, 2.2], xLabel: 'x', yLabel: 'z',
        why: r`$\int_0^{2\pi}\int_0^{\varphi_0}\int_0^1\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot(1-\cos\varphi_0)\cdot\tfrac13$. At $\varphi_0=180^\circ$ it gives the whole ball, $\tfrac43\pi$.`,
      }),
      sort('Which coordinates suit the region best?', ['Cylindrical', 'Spherical'], [
        ['A can: r ≤ 2, 0 ≤ z ≤ 5', 0],
        ['A ball of radius 3', 1],
        ['A spherical shell 1 ≤ ρ ≤ 2', 1],
        ['The region under the paraboloid z = 4 − x² − y²', 0],
        ['An ice-cream cone with vertex at the origin', 1],
        ['A pipe 1 ≤ r ≤ 2 of length 10', 0],
      ], 'Pick the system in which the region is a box.'),
      match('Match each coordinate system to its volume element.', [
        ['Cartesian', 'dx dy dz'],
        ['Cylindrical', 'r dz dr dθ'],
        ['Spherical', 'ρ² sin φ dρ dφ dθ'],
        ['Polar (2D area)', 'r dr dθ'],
      ], 'Each factor is a Jacobian.'),
    ],
  },
  {
    id: 'mvc-u6-6-6',
    title: 'Stretch the Circle',
    intro: 'Map a unit disk to an ellipse and track the area factor.',
    rounds: [
      planeDial({
        prompt: r`The map $x=3u$, $y=bv$ sends the unit disk to an ellipse with area $\pi\cdot3\cdot b$. Choose $b$ so that the area is $6\pi\approx18.85$.`,
        label: 'b', range: [0.2, 2.3], step: 0.05, start: 0.5,
        value: (b) => 3 * PI * b, target: 6 * PI, tol: 0.4,
        readout: (b) => `|∂(x,y)/∂(u,v)| = ${fmt(3 * b, 2)}, area = ${fmt(3 * PI * b, 2)}`,
        reveal: (b) => `You chose b = ${fmt(b)}. Area 6π needs 3b = 6, so b = 2.`,
        draw: (b) => [ellipseAB(3, b), circle(1)],
        xLabel: 'x', yLabel: 'y',
        why: r`The Jacobian of $(u,v)\mapsto(3u,bv)$ is $3b$, so every area is multiplied by $3b$; the unit disk’s $\pi$ becomes $3b\pi$.`,
      }),
      match('Match each substitution to its |Jacobian|.', [
        ['x = au, y = bv', 'ab'],
        ['u = x + y, v = x − y (so x, y in terms of u, v)', '1/2'],
        ['x = r cos θ, y = r sin θ', 'r'],
        ['x = u + 2v, y = v', '1'],
      ], 'Compute det of the matrix of partials of x, y with respect to u, v.'),
      order('Put the change-of-variables procedure in order.', [
        'Choose u, v that simplify the region or the integrand',
        'Express x, y in terms of u, v (or invert the Jacobian)',
        'Compute |∂(x, y)/∂(u, v)|',
        'Rewrite the region and the integrand, then integrate in u, v',
      ], 'Never forget the absolute Jacobian.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'mvc-u7-7-1',
    title: 'Weaken the Pull',
    intro: 'Move away from a mass in an inverse-square field.',
    rounds: [
      dial({
        prompt: r`The field $\mathbf F=\mathbf r/\|\mathbf r\|^3$ has strength $1/r^2$. Move outward until the strength is 0.04.`,
        label: 'distance r', range: [1, 8], step: 0.05, start: 2,
        value: (d) => 1 / (d * d), target: 0.04, tol: 0.005,
        readout: (d) => `‖F‖ = ${fmt(1 / (d * d), 4)}`,
        reveal: (d) => `You chose r = ${fmt(d)}. 1/r² = 0.04 at r = 5: doubling the distance quarters the pull.`,
        plot: { x: [1, 8], y: [0, 0.3], xLabel: 'r', yLabel: '‖F‖', series: () => [curve((d) => 1 / (d * d), 1, 8), [[1, 0.04], [8, 0.04]]], dots: (d) => [[d, 1 / (d * d)]] },
        why: r`$\|\mathbf r/\|\mathbf r\|^3\|=\|\mathbf r\|/\|\mathbf r\|^3=1/\|\mathbf r\|^2$: Newton’s and Coulomb’s laws.`,
      }),
      match('Match each field to its picture.', [
        [r`$\langle-y,x\rangle$`, 'Counter-clockwise swirl'],
        [r`$\langle x,y\rangle$`, 'Arrows pointing straight out'],
        [r`$\langle-x,-y\rangle$`, 'Arrows pointing straight in'],
        [r`$\langle1,0\rangle$`, 'Uniform flow to the right'],
      ], 'Check one point, such as (1, 0).'),
      pick('Pick every gradient (conservative) field.', [
        [r`$\langle2x,2y\rangle$`, true],
        [r`$\langle y,x\rangle$`, true],
        [r`$\langle1,0\rangle$`, true],
        [r`$\langle-y,x\rangle$`, false],
        [r`$\langle y,0\rangle$`, false],
      ], 'Look for a potential f, or test P_y = Q_x.'),
    ],
  },
  {
    id: 'mvc-u7-7-2',
    title: 'Weigh the Spring',
    intro: 'Accumulate mass along a helical wire with varying density.',
    rounds: [
      dial({
        prompt: r`A wire follows $\langle\cos t,\sin t,t\rangle$ with density $\delta=z$. Its mass up to $t=T$ is $\int_0^Tt\sqrt2\,dt=\tfrac{\sqrt2}{2}T^2$. Choose $T$ so the mass is 10.`,
        label: 'T', range: [0, 6.3], step: 0.01, start: 1,
        value: (T) => (sqrt(2) / 2) * T * T, target: 10, tol: 0.3,
        readout: (T) => `mass = ${fmt((sqrt(2) / 2) * T * T, 3)}`,
        reveal: (T) => `You chose T = ${fmt(T)}. Mass 10 needs T² = 10√2, T ≈ 3.761.`,
        plot: { x: [0, 6.3], y: [0, 30], xLabel: 'T', yLabel: 'mass', series: () => [curve((T) => (sqrt(2) / 2) * T * T, 0, 6.3), [[0, 10], [6.3, 10]]], dots: (T) => [[T, (sqrt(2) / 2) * T * T]] },
        why: r`$ds=\|\mathbf r'\|dt=\sqrt2\,dt$ and $\delta=z=t$. Mass grows quadratically because both the length and the density grow.`,
      }),
      order(r`Evaluate $\int_Cf\,ds$ in order.`, [
        'Parametrise C as r(t), a ≤ t ≤ b',
        'Compute the speed ‖r′(t)‖',
        'Substitute r(t) into f',
        'Integrate f(r(t)) ‖r′(t)‖ from a to b',
      ], 'Do not forget the speed.'),
      pick(r`Pick every correct statement about $\int_Cf\,ds$.`, [
        ['It does not depend on the direction of travel', true],
        ['∫_C 1 ds is the length of C', true],
        ['It does not depend on the parametrisation', true],
        ['It changes sign when C is reversed', false],
        ['It equals ∫ f(r(t)) dt without the speed', false],
      ], 'Arc length has no direction.'),
    ],
  },
  {
    id: 'mvc-u7-7-3',
    title: 'Ride the Whirlpool',
    intro: 'Collect work from a rotating field along a circular arc.',
    rounds: [
      planeDial({
        prompt: r`In the field $\mathbf F=\langle-y,x\rangle$, move counter-clockwise along the circle of radius 2 from angle 0. Stop when the work done is $2\pi$.`,
        label: 'arc angle', unit: '°', range: [0, 360], step: 1, start: 20,
        value: (t) => 4 * rad(t), target: 2 * PI, tol: 0.3,
        readout: (t) => `work = 4 × angle = ${fmt(4 * rad(t), 3)}`,
        reveal: (t) => `You stopped at ${fmt(t, 0)}°. Work 2π needs an angle of π/2, i.e. 90°.`,
        draw: (t) => [circle(2, 0, 0, 0, rad(t), 60), circle(2), ...field((x, y) => [-y, x], [-3.6, -1, 1, 3.6], [-1.5, 1.5], 0.22)],
        dots: (t) => [[2 * cos(rad(t)), 2 * sin(rad(t))]],
        xLabel: 'x', yLabel: 'y',
        why: r`On the circle $\mathbf F\cdot\mathbf r'=4\sin^2t+4\cos^2t=4$: the field pushes along the path with constant strength, so the work is $4\times$ angle.`,
      }),
      sort(r`Sign of $\int_C\mathbf F\cdot d\mathbf r$`, ['Positive', 'Zero', 'Negative'], [
        ['Walking with the wind', 0],
        ['Walking against the wind', 2],
        ['Walking across the wind at right angles', 1],
        [r`$\langle-y,x\rangle$ around a circle counter-clockwise`, 0],
        [r`$\langle-y,x\rangle$ around a circle clockwise`, 2],
        [r`$\langle x,y\rangle$ around a circle centred at the origin`, 1],
      ], 'Only the component along the motion counts.'),
      match('Match each notation to its meaning.', [
        ['∫_C F · dr', 'Work along C'],
        ['∮_C F · dr', 'Circulation around a closed C'],
        ['∫_C P dx + Q dy', 'The same work in components'],
        ['∫_{−C} F · dr', 'Minus the work along C'],
      ], 'Orientation matters for vector line integrals.'),
    ],
  },
  {
    id: 'mvc-u7-7-4',
    title: 'Make It Conservative',
    intro: 'Tune a field until its circulation around every loop vanishes.',
    rounds: [
      planeDial({
        prompt: r`$\mathbf F=\langle2xy,\ kx^2\rangle$. Its circulation around the unit square is $k-1$. Adjust $k$ until the field is conservative.`,
        label: 'k', range: [-1, 3], step: 0.05, start: 2,
        value: (k) => k - 1, target: 0, tol: 0.1,
        readout: (k) => `∮ F · dr around the square = ${fmt(k - 1, 2)}`,
        reveal: (k) => `You chose k = ${fmt(k)}. At k = 1, P_y = 2x = Q_x and F = ∇(x²y).`,
        draw: (k) => [square(1), ...field((x, y) => [2 * x * y, k * x * x], [0.25, 0.75], [0.25, 0.75], 0.3)],
        x: [-1.2, 2.2], y: [-0.35, 1.35], xLabel: 'x', yLabel: 'y',
        why: r`By Green’s theorem the circulation is $\iint(Q_x-P_y)\,dA=\iint(2k-2)x\,dA=k-1$. It vanishes for every loop only when $Q_x=P_y$.`,
      }),
      order('Find a potential for ⟨2xy + 1, x² + 3y²⟩ in order.', [
        'Check P_y = Q_x (both 2x)',
        'Integrate P in x: f = x²y + x + g(y)',
        'Differentiate in y and match with Q: g′(y) = 3y²',
        'Conclude f = x²y + x + y³',
      ], 'Integrate one component, fix the unknown function with the other.'),
      sort('Conservative on the given region?', ['Yes', 'No'], [
        [r`$\langle y,x\rangle$ on the plane`, 0],
        [r`$\langle-y,x\rangle$ on the plane`, 1],
        [r`$\langle-y,x\rangle/(x^2+y^2)$ on the plane minus the origin`, 1],
        [r`$\langle2x,2y\rangle$ on the plane`, 0],
        [r`$\langle yz,xz,xy\rangle$ in space`, 0],
      ], 'Test the partials, and watch for holes.'),
    ],
  },
  {
    id: 'mvc-u7-7-5',
    title: 'Only the Endpoints Matter',
    intro: 'Use a potential to choose where a path must end.',
    rounds: [
      dial({
        prompt: r`$\mathbf F=\nabla f$ with $f=x^2y+y^3$. A path runs from $(0,0)$ to $(2,y)$. Choose the end height $y$ so that the work is 5, whatever the path.`,
        label: 'end y', range: [-1, 2], step: 0.01, start: 0,
        value: (y) => 4 * y + y ** 3, target: 5, tol: 0.2,
        readout: (y) => `work = f(2, y) − f(0, 0) = ${fmt(4 * y + y ** 3, 3)}`,
        reveal: (y) => `You chose y = ${fmt(y)}. 4y + y³ = 5 at y = 1.`,
        plot: { x: [-1, 2], y: [-6, 17], xLabel: 'end y', yLabel: 'work', series: () => [curve((y) => 4 * y + y ** 3, -1, 2), [[-1, 5], [2, 5]]], dots: (y) => [[y, 4 * y + y ** 3]] },
        why: r`The fundamental theorem for line integrals: $\int_C\nabla f\cdot d\mathbf r=f(B)-f(A)$. No parametrisation is needed.`,
      }),
      pick('Pick every statement equivalent to “F is conservative” (open connected region).', [
        ['F = ∇f for some f', true],
        ['Line integrals of F depend only on the endpoints', true],
        ['∮ F · dr = 0 around every closed curve', true],
        ['‖F‖ is constant', false],
        ['F is parallel to the x-axis', false],
      ], 'Three equivalent conditions.'),
      match('Match each physical setting to its potential.', [
        ['Gravity near Earth’s surface', 'mgz'],
        ['Electrostatics', 'Voltage V'],
        ['A spring', '½ k x²'],
        ['Hiking', 'Altitude'],
      ], 'Work done = drop in potential energy.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'mvc-u8-8-1',
    title: 'Grow the Square',
    intro: 'Let Green’s theorem turn a loop integral into an area.',
    rounds: [
      planeDial({
        prompt: r`For $\oint_C(x^2-y)\,dx+x\,dy$, $Q_x-P_y=2$. Grow the square $[0,s]^2$ until the loop integral around it is 8.`,
        label: 's', range: [0.5, 2.3], step: 0.05, start: 1,
        value: (s) => 2 * s * s, target: 8, tol: 0.4,
        readout: (s) => `∮ = 2 × area = ${fmt(2 * s * s, 3)}`,
        reveal: (s) => `You chose s = ${fmt(s)}. 2s² = 8 at s = 2.`,
        draw: (s) => [square(s), arrow([s / 2, 0], [0.4, 0]), arrow([s, s / 2], [0, 0.4]), arrow([s / 2, s], [-0.4, 0]), arrow([0, s / 2], [0, -0.4])],
        x: [-2.2, 4.4], y: [-0.4, 2.9], xLabel: 'x', yLabel: 'y',
        why: r`Green: $\oint_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA=2\cdot\text{Area}$. The arrows show the positive (counter-clockwise) orientation.`,
      }),
      match('Match each loop integral to what Green’s theorem turns it into.', [
        ['∮ x dy', 'Area of D'],
        ['∮ −y dx + x dy', 'Twice the area of D'],
        ['∮ P dx + Q dy (clockwise)', '−∬ (Q_x − P_y) dA'],
        ['∮ ∇f · dr', '0'],
      ], 'Compute Q_x − P_y, watch the orientation.'),
      pick('Pick every hypothesis of Green’s theorem.', [
        ['C is a simple closed curve', true],
        ['C is oriented counter-clockwise', true],
        ['P and Q have continuous partial derivatives on the region', true],
        ['D must be a rectangle', false],
        ['F must be conservative', false],
      ], 'It works for general regions, even with holes if the boundary is oriented correctly.'),
    ],
  },
  {
    id: 'mvc-u8-8-2',
    title: 'Stop the Leak',
    intro: 'Tune a flow until it has no sources or sinks.',
    rounds: [
      planeDial({
        prompt: r`The flow $\mathbf v=\langle x,\ ky\rangle$ has $\operatorname{div}\mathbf v=1+k$. Adjust $k$ until the flow is incompressible.`,
        label: 'k', range: [-2, 1], step: 0.05, start: 0.5,
        value: (k) => 1 + k, target: 0, tol: 0.1,
        readout: (k) => `div v = ${fmt(1 + k, 2)}`,
        reveal: (k) => `You chose k = ${fmt(k)}. At k = −1, v = ⟨x, −y⟩: a stagnation flow that squeezes in y as fast as it stretches in x.`,
        draw: (k) => field((x, y) => [x, k * y], [-3, -1.5, 0, 1.5, 3], [-1.6, -0.8, 0, 0.8, 1.6], 0.35),
        xLabel: 'x', yLabel: 'y',
        why: r`$\operatorname{div}\mathbf v=\partial_x(x)+\partial_y(ky)=1+k$. Zero divergence means fluid is neither created nor destroyed at any point.`,
      }),
      sort('Divergence or curl?', ['Measures divergence (spreading)', 'Measures curl (rotation)'], [
        ['A paddle wheel spinning in a stream', 1],
        ['Air rushing out of a punctured tyre', 0],
        ['Water draining into a plughole (inflow part)', 0],
        ['A hurricane’s swirl', 1],
        ['Gas expanding as it is heated', 0],
        ['Vorticity on a weather map', 1],
      ], 'Divergence: outflow per volume. Curl: rotation.'),
      match('Match each expression to its value or type.', [
        ['div(curl F)', '0 (always)'],
        ['curl(∇f)', 'The zero vector (always)'],
        ['div ⟨x, y, z⟩', '3'],
        ['curl ⟨−y, x, 0⟩', '⟨0, 0, 2⟩'],
      ], 'Two identities and two computations.'),
    ],
  },
  {
    id: 'mvc-u8-8-3',
    title: 'Glaze the Bowl',
    intro: 'Find how deep a paraboloid bowl must be for a given surface area.',
    rounds: [
      dial({
        prompt: r`The bowl $z=x^2+y^2$, $0\le z\le h$, has area $A(h)=\tfrac\pi6\left((1+4h)^{3/2}-1\right)$. Choose the depth $h$ so that the area is about 5.33.`,
        label: 'h', range: [0.1, 3], step: 0.01, start: 2,
        value: (h) => (PI / 6) * ((1 + 4 * h) ** 1.5 - 1), target: (PI / 6) * (5 * sqrt(5) - 1), tol: 0.3,
        readout: (h) => `area = ${fmt((PI / 6) * ((1 + 4 * h) ** 1.5 - 1), 3)}`,
        reveal: (h) => `You chose h = ${fmt(h)}. The target π(5√5 − 1)/6 ≈ 5.330 is the cap of depth h = 1.`,
        plot: { x: [0, 3], y: [0, 25], xLabel: 'h', yLabel: 'surface area', series: () => [curve((h) => (PI / 6) * ((1 + 4 * h) ** 1.5 - 1), 0, 3), [[0, 5.33], [3, 5.33]]], dots: (h) => [[h, (PI / 6) * ((1 + 4 * h) ** 1.5 - 1)]] },
        why: r`$dS=\sqrt{1+4r^2}\,r\,dr\,d\theta$ and the rim is at $r=\sqrt h$. The flat footprint $\pi h$ underestimates the curved area.`,
      }),
      match('Match each surface to a parametrisation.', [
        ['Sphere of radius a', '⟨a sin φ cos θ, a sin φ sin θ, a cos φ⟩'],
        ['Cylinder of radius a', '⟨a cos θ, a sin θ, z⟩'],
        ['Graph z = g(x, y)', '⟨x, y, g(x, y)⟩'],
        ['Plane through P spanned by u, v', 'P + s u + t v'],
      ], 'Two parameters trace out a surface.'),
      order('Compute a surface area in order.', [
        'Parametrise the surface as r(u, v) over a region D',
        'Compute the tangent vectors r_u and r_v',
        'Compute ‖r_u × r_v‖',
        'Integrate ‖r_u × r_v‖ over D',
      ], 'The cross product’s length is the area stretch factor.'),
    ],
  },
  {
    id: 'mvc-u8-8-4',
    title: 'Tilt the Net',
    intro: 'Tilt a square net in a vertical stream and watch the flux change.',
    rounds: [
      planeDial({
        prompt: r`Water flows straight up with $\mathbf F=\langle0,0,1\rangle$ through a unit-square net. Tilt the net by angle $\alpha$ until the flux is 0.5.`,
        label: 'tilt α', unit: '°', range: [0, 90], step: 0.5, start: 10,
        value: (a) => cos(rad(a)), target: 0.5, tol: 0.05,
        readout: (a) => `flux = F · n × area = cos α = ${fmt(cos(rad(a)), 3)}`,
        reveal: (a) => `You chose α = ${fmt(a, 1)}°. cos α = 0.5 at α = 60°.`,
        draw: (a) => [[[-cos(rad(a)), -sin(rad(a))], [cos(rad(a)), sin(rad(a))]], seg([-0.8 * sin(rad(a)), 0.8 * cos(rad(a))]), ...[-2.5, -1.5, 1.5, 2.5].map((x) => arrow([x, -1.5], [0, 1], 2.6))],
        xLabel: 'side view', yLabel: 'z',
        why: r`Only the normal component counts: flux $=\mathbf F\cdot\mathbf n\times\text{area}=\cos\alpha$. Edge-on ($\alpha=90^\circ$) nothing passes through.`,
      }),
      sort('What happens to the value?', ['Changes sign', 'Unchanged'], [
        ['Flux, when the normal is reversed', 0],
        ['∬ f dS, when the normal is reversed', 1],
        ['Surface area, when the normal is reversed', 1],
        ['Outward flux, switched to inward', 0],
        ['∬ f dS, under a new parametrisation', 1],
      ], 'Only flux depends on orientation.'),
      match('Match each integral to its meaning.', [
        ['∬_S 1 dS', 'Surface area'],
        ['∬_S δ dS', 'Mass of a thin shell'],
        ['∬_S v · n dS', 'Volume of fluid crossing S per unit time'],
        ['∬_S E · n dS', 'Electric flux'],
      ], 'Scalar integrals total a quantity; flux integrals count crossings.'),
    ],
  },
  {
    id: 'mvc-u8-8-5',
    title: 'Size the Loop',
    intro: 'Match the circulation around a loop with the curl flux through it.',
    rounds: [
      planeDial({
        prompt: r`$\mathbf F=\langle-y,x,0\rangle$ has $\operatorname{curl}\mathbf F=\langle0,0,2\rangle$. Grow the loop radius $R$ until the circulation $\oint\mathbf F\cdot d\mathbf r=2\pi R^2$ is $18\pi\approx56.5$.`,
        label: 'R', range: [0.5, 3.2], step: 0.05, start: 1,
        value: (R) => 2 * PI * R * R, target: 18 * PI, tol: 2,
        readout: (R) => `circulation = flux of curl = 2 × πR² = ${fmt(2 * PI * R * R, 2)}`,
        reveal: (R) => `You chose R = ${fmt(R)}. 2πR² = 18π at R = 3.`,
        draw: (R) => [circle(R), ...field((x, y) => [-y, x], [-4.5, -2, 0, 2, 4.5], [-2, 0, 2], 0.2)],
        x: [-6.4, 6.4], y: [-3.2, 3.2], xLabel: 'x', yLabel: 'y',
        why: r`Stokes: $\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathbf k\,dS=2\cdot\pi R^2$. Directly: speed $R$ times length $2\pi R$.`,
      }),
      pick('Pick every correct consequence of Stokes’ theorem.', [
        ['Surfaces with the same boundary give the same flux of curl F', true],
        ['Green’s theorem is the flat special case', true],
        ['If curl F = 0, circulation around a loop bounding a surface in the domain is 0', true],
        ['The orientation of C can be chosen freely', false],
        ['It applies only to spheres', false],
      ], 'Right-hand rule links C and n.'),
      order('Apply Stokes’ theorem in order.', [
        'Identify the boundary curve C and pick a convenient surface S it bounds',
        'Orient C and n by the right-hand rule',
        'Compute curl F',
        'Integrate curl F · n over S',
      ], 'Choose the easiest surface.'),
    ],
  },
  {
    id: 'mvc-u8-8-6',
    title: 'Count the Sources',
    intro: 'Size a sphere so that the flux out of it matches a target.',
    rounds: [
      dial({
        prompt: r`$\mathbf F=\langle x^3,y^3,z^3\rangle$ has $\operatorname{div}\mathbf F=3\rho^2$, so the outward flux through the sphere of radius $R$ is $\tfrac{12\pi}5R^5$. Choose $R$ so that the flux is $\tfrac{12\pi}5\approx7.54$.`,
        label: 'R', range: [0.3, 1.6], step: 0.01, start: 1.4,
        value: (R) => ((12 * PI) / 5) * R ** 5, target: (12 * PI) / 5, tol: 0.4,
        readout: (R) => `flux = ${fmt(((12 * PI) / 5) * R ** 5, 3)}`,
        reveal: (R) => `You chose R = ${fmt(R)}. The target is the unit sphere, R = 1.`,
        plot: { x: [0.3, 1.6], y: [0, 30], xLabel: 'R', yLabel: 'outward flux', series: () => [curve((R) => ((12 * PI) / 5) * R ** 5, 0.3, 1.6), [[0.3, 7.54], [1.6, 7.54]]], dots: (R) => [[R, ((12 * PI) / 5) * R ** 5]] },
        why: r`Divergence theorem: flux $=\iiint3\rho^2\,dV=3\cdot4\pi\int_0^R\rho^4\,d\rho=\tfrac{12\pi}5R^5$. The sources grow towards the outside, so flux rises steeply with $R$.`,
      }),
      match('Match each field to its outward flux through the unit sphere.', [
        [r`$\langle x,y,z\rangle$`, '4π'],
        [r`$\langle y,z,x\rangle$`, '0'],
        [r`$\langle x^3,y^3,z^3\rangle$`, '12π/5'],
        [r`$\langle 2x,0,0\rangle$`, '8π/3'],
      ], 'Integrate the divergence over the ball.'),
      sort('Net outward flux through a closed surface', ['Positive', 'Zero', 'Negative'], [
        ['A source of gas inside, nothing outside', 0],
        ['Incompressible water, no sources', 1],
        ['A sink absorbing fluid inside', 2],
        ['Electric field around a positive charge inside', 0],
        ['Electric field when the charge is outside the surface', 1],
      ], 'Flux out = total divergence inside (Gauss’s law for E).'),
    ],
  },
];

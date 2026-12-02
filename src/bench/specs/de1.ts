import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { planeDial, seg, type V2 } from './laKit';
import { arrow, circle, ellipseAB } from './mvKit';
import { graph, solve2, traj } from './deKit';

const r = String.raw;
const { exp, cos, sin, sqrt, log, PI } = Math;

/** Unit-length arrows of a planar field on a grid. */
const dirField = (F: (x: number, y: number) => V2, xs: number[], ys: number[], s = 0.35) =>
  xs.flatMap((x) =>
    ys.map((y) => {
      const [u, v] = F(x, y);
      const L = Math.hypot(u, v) || 1;
      return arrow([x, y], [u / L, v / L], s);
    }),
  );
const grid = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));

/** Euler estimate of y(1) for y′ = −2y, y(0) = 1, with N steps. */
const euler = (N: number) => Math.pow(1 - 2 / N, N);
const eulerPath = (N: number): [number, number][] => Array.from({ length: N + 1 }, (_, i) => [i / N, Math.pow(1 - 2 / N, i)]);

/** Branches of the level curve x³ + xy + y² = c. */
const levelBranches = (c: number) => {
  const disc = (x: number) => x * x - 4 * (x * x * x - c);
  return [graph((x) => (disc(x) >= 0 ? (-x + sqrt(disc(x))) / 2 : NaN), -4.8, 4.8, 400), graph((x) => (disc(x) >= 0 ? (-x - sqrt(disc(x))) / 2 : NaN), -4.8, 4.8, 400)];
};

/** Steady-state amplitude of y″ + 0.2y′ + 4y = cos ωt. */
const amp = (w: number) => 1 / sqrt((4 - w * w) ** 2 + (0.2 * w) ** 2);

/** SIR epidemic with γ = 0.1, I(0) = 0.001: infected fraction over 80 days. */
const sirI = (beta: number): [number, number][] => traj(([S, I]) => [-beta * S * I, beta * S * I - 0.1 * I], [0.999, 0.001], 80, 400).map(([, I], i) => [(i * 80) / 400, I]);

/** Differential Equations benches, units 1–4. */
export const DE_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'de-u1-1-1',
    title: 'Cooling Curve',
    intro: 'Fit Newton’s law of cooling to a measured temperature, then match models to the stories they tell.',
    rounds: [
      dial({
        prompt: r`Tea at $90^\circ$C cools in a $20^\circ$C room: $T(t)=20+70e^{-kt}$. A thermometer reads $45.75^\circ$C after 10 minutes. Adjust $k$ until the curve passes through that reading.`,
        label: 'k', unit: ' /min', range: [0.02, 0.3], step: 0.005, start: 0.2,
        value: (k) => 20 + 70 * exp(-10 * k), target: 45.75, tol: 0.6,
        readout: (k) => `T(10) = ${fmt(20 + 70 * exp(-10 * k), 2)} °C`,
        reveal: (k) => `You chose k = ${fmt(k, 3)}. Exactly: 70e^(−10k) = 25.75 gives k = 0.100 per minute.`,
        plot: { x: [0, 30], y: [0, 95], xLabel: 't (min)', yLabel: 'T (°C)', series: (k) => [curve((t) => 20 + 70 * exp(-k * t), 0, 30)], dots: (k) => [[10, 20 + 70 * exp(-10 * k)]], guides: [45.75, 20] },
        why: r`The gap to room temperature shrinks by the factor $e^{-k}$ every minute. One reading fixes $k$: $k=-\tfrac1{10}\ln\tfrac{25.75}{70}\approx0.100$.`,
      }),
      match('Match each situation to its model.', [
        ['A population with unlimited food', r`$P'=rP$`],
        ['A population that levels off at a carrying capacity', r`$P'=rP(1-P/K)$`],
        ['A hot object in a cool room', r`$T'=-k(T-A)$`],
        ['Salt in a tank with fresh water flowing through', r`$S'=-\tfrac{q}{V}S$`],
      ], 'Each model says how the rate of change depends on the current state.'),
      sort('Is each equation linear or nonlinear in y?', ['Linear', 'Nonlinear'], [
        [r`$y''+t^2y=e^t$`, 0],
        [r`$y'=y^2$`, 1],
        [r`$y'+\sin(t)\,y=0$`, 0],
        [r`$y''+\sin y=0$`, 1],
        [r`$y\,y'=t$`, 1],
        [r`$t\,y'''-y=\cos t$`, 0],
      ], 'Linearity concerns how y and its derivatives appear, not how t appears.'),
    ],
  },
  {
    id: 'de-u1-1-2',
    title: 'Euler Walker',
    intro: 'Walk along a direction field with Euler’s method and see how the step size controls the error.',
    rounds: [
      dial({
        prompt: r`Euler’s method for $y'=-2y$, $y(0)=1$ with $N$ steps of size $h=1/N$. Increase $N$ until the estimate of $y(1)$ is within $0.0075$ of the exact $e^{-2}\approx0.1353$.`,
        label: 'N', range: [1, 40], step: 1, start: 2,
        value: euler, target: exp(-2), tol: 0.03,
        readout: (N) => `Euler y(1) = ${fmt(euler(N), 4)}   (error ${fmt(exp(-2) - euler(N), 4)})`,
        reveal: (N) => `With N = ${N} the estimate is ${fmt(euler(N), 4)}. N = 20 gives 0.1216 and N = 40 gives 0.1285: doubling N roughly halves the error.`,
        plot: { x: [0, 1], y: [-0.2, 1.05], xLabel: 't', yLabel: 'y', series: (N) => [eulerPath(N), curve((t) => exp(-2 * t), 0, 1)], dots: (N) => [[1, euler(N)]] },
        why: r`Each step multiplies by $1-2h$, so the estimate is $(1-2/N)^N\to e^{-2}$. The error shrinks roughly in proportion to $h$: Euler is a first-order method.`,
      }),
      sort(r`For $y'=y(1-y)(y-3)$, is each equilibrium stable or unstable?`, ['Stable', 'Unstable'], [
        [r`$y=0$`, 0],
        [r`$y=1$`, 1],
        [r`$y=3$`, 0],
        [r`$y=0$ for $y'=y$`, 1],
      ], r`Check the sign of $f$ on each side: solutions move towards a stable equilibrium from both sides. For $y'=y(1-y)(y-3)$: $f<0$ just above 0, $f>0$ between 1 and 3 just above 1, and $f<0$ above 3.`),
      pick('Pick every true statement about direction fields.', [
        ['Solution curves are tangent to the segments everywhere', true],
        ['For an autonomous equation, segments along each horizontal line are parallel', true],
        ['An isocline is a curve along which all segments have the same slope', true],
        ['Two different solution curves can cross where the field is smooth', false],
        ['The field shows only the solution through the origin', false],
      ], 'The field shows the slope of every solution at every point; uniqueness stops smooth solutions from crossing.'),
    ],
  },
  {
    id: 'de-u1-1-3',
    title: 'Logistic Fit',
    intro: 'Separate variables to get the logistic curve and fit its growth rate.',
    rounds: [
      dial({
        prompt: r`A population follows $P(t)=\dfrac{1000}{1+9e^{-rt}}$ (from $P(0)=100$, $K=1000$). After 10 years it is $451$. Adjust $r$.`,
        label: 'r', unit: ' /yr', range: [0.05, 0.5], step: 0.01, start: 0.4,
        value: (k) => 1000 / (1 + 9 * exp(-10 * k)), target: 450.9, tol: 15,
        readout: (k) => `P(10) = ${fmt(1000 / (1 + 9 * exp(-10 * k)), 1)}`,
        reveal: (k) => `You chose r = ${fmt(k, 2)}. Exactly: 9e^(−10r) = 1000/450.9 − 1 gives r = 0.200 per year.`,
        plot: { x: [0, 40], y: [0, 1050], xLabel: 't (years)', yLabel: 'P', series: (k) => [curve((t) => 1000 / (1 + 9 * exp(-k * t)), 0, 40)], dots: (k) => [[10, 1000 / (1 + 9 * exp(-10 * k))]], guides: [1000, 500] },
        why: r`Separating $\frac{dP}{P(1-P/K)}=r\,dt$ and using partial fractions gives the logistic curve. Its steepest point is at $P=K/2$.`,
      }),
      order('Put the steps for solving a separable equation in order.', [
        r`Write the equation as $\frac{dy}{dx}=g(x)h(y)$`,
        r`Check for constant solutions where $h(y)=0$`,
        r`Divide by $h(y)$ and integrate both sides`,
        r`Use the initial condition to find the constant`,
        r`Solve for $y$ if possible and state where the solution is valid`,
      ], 'Constant solutions must be noted before dividing by h(y), or they are lost.'),
      pick(r`Pick every separable equation.`, [
        [r`$y'=xy^2$`, true],
        [r`$y'=e^{x+y}$`, true],
        [r`$y'=\dfrac{\cos x}{y}$`, true],
        [r`$y'=x+y$`, false],
        [r`$y'=\sin(xy)$`, false],
      ], r`$e^{x+y}=e^xe^y$ factors; $x+y$ and $\sin(xy)$ do not.`),
    ],
  },
  {
    id: 'de-u1-1-4',
    title: 'Mixing Tank',
    intro: 'Set the flow rate of a brine tank and solve it with an integrating factor.',
    rounds: [
      dial({
        prompt: r`A 100 L tank of fresh water receives brine (0.5 kg/L) at $q$ L/min and drains at $q$ L/min, so $S'=0.5q-\tfrac{q}{100}S$ and $S=50\left(1-e^{-qt/100}\right)$. Choose $q$ so that the tank holds 31.6 kg after 10 minutes.`,
        label: 'q', unit: ' L/min', range: [1, 30], step: 0.5, start: 25,
        value: (q) => 50 * (1 - exp(-q / 10)), target: 31.61, tol: 1.5,
        readout: (q) => `S(10) = ${fmt(50 * (1 - exp(-q / 10)), 2)} kg`,
        reveal: (q) => `You chose q = ${fmt(q, 1)}. Exactly: 50(1 − e^(−q/10)) = 31.61 at q = 10 L/min.`,
        plot: { x: [0, 60], y: [0, 55], xLabel: 't (min)', yLabel: 'S (kg)', series: (q) => [curve((t) => 50 * (1 - exp((-q * t) / 100)), 0, 60)], dots: (q) => [[10, 50 * (1 - exp(-q / 10))]], guides: [50] },
        why: r`The integrating factor $e^{qt/100}$ turns the equation into $(e^{qt/100}S)'=0.5q\,e^{qt/100}$. The salt approaches $50$ kg, the inflow concentration times the volume.`,
      }),
      order(r`Put the integrating-factor steps for $y'+p(t)y=g(t)$ in order.`, [
        r`Put the equation in standard form (coefficient of $y'$ equal to 1)`,
        r`Compute $\mu=e^{\int p\,dt}$`,
        r`Multiply through: $(\mu y)'=\mu g$`,
        r`Integrate both sides`,
        r`Divide by $\mu$ and apply the initial condition`,
      ], 'Standard form first, or μ is wrong.'),
      match('Match each equation to its integrating factor.', [
        [r`$y'+2y=e^t$`, r`$e^{2t}$`],
        [r`$y'+\tfrac1t\,y=t$`, r`$t$`],
        [r`$y'-3y=1$`, r`$e^{-3t}$`],
        [r`$y'+2t\,y=0$`, r`$e^{t^2}$`],
      ], r`$\mu=e^{\int p}$ with $p$ the coefficient of $y$.`),
    ],
  },
  {
    id: 'de-u1-1-5',
    title: 'Level Curves of a Potential',
    intro: 'Solutions of an exact equation are level curves of a potential. Pick the level through a given point.',
    rounds: [
      planeDial({
        prompt: r`$(3x^2+y)\,dx+(x+2y)\,dy=0$ is exact with potential $F=x^3+xy+y^2$. Its solutions are the curves $F=c$. Change $c$ until the curve passes through $(1,1)$.`,
        label: 'c', range: [0.5, 6], step: 0.1, start: 1,
        value: (c) => c, target: 3, tol: 0.2,
        readout: (c) => `curve F = ${fmt(c, 1)};  F(1, 1) = 3`,
        reveal: (c) => `You chose c = ${fmt(c, 1)}. The solution through (1, 1) is x³ + xy + y² = 3.`,
        draw: (c) => levelBranches(c),
        dots: () => [[1, 1]],
        xLabel: 'x', yLabel: 'y',
        why: r`Exactness ($M_y=1=N_x$) means $dF=M\,dx+N\,dy$, so $dF=0$ along solutions and $F$ is constant. The initial point fixes the constant: $F(1,1)=3$.`,
      }),
      sort('Is each equation exact?', ['Exact', 'Not exact'], [
        [r`$(2x+y)\,dx+(x+2y)\,dy=0$`, 0],
        [r`$y\,dx-x\,dy=0$`, 1],
        [r`$(e^y+1)\,dx+x e^y\,dy=0$`, 0],
        [r`$x^2y\,dx+xy\,dy=0$`, 1],
        [r`$2xy\,dx+x^2\,dy=0$`, 0],
      ], r`Exact means $M_y=N_x$.`),
      order('Put the steps for solving an exact equation in order.', [
        r`Check $M_y=N_x$`,
        r`Integrate $M$ with respect to $x$: $F=\int M\,dx+g(y)$`,
        r`Differentiate $F$ with respect to $y$ and set it equal to $N$ to find $g'(y)$`,
        r`Write the solution as $F(x,y)=C$ and use the initial point`,
      ], 'The unknown g(y) absorbs everything that ∫M dx cannot see.'),
    ],
  },
  {
    id: 'de-u1-1-6',
    title: 'Race to Blow-Up',
    intro: 'Nonlinear equations can have solutions that escape to infinity in finite time. Control when it happens.',
    rounds: [
      dial({
        prompt: r`$y'=y^2$, $y(0)=y_0$ has solution $y=\dfrac{y_0}{1-y_0t}$. Choose $y_0$ so that the solution blows up at $t=0.5$.`,
        label: 'y₀', range: [0.5, 4], step: 0.05, start: 1,
        value: (a) => 1 / a, target: 0.5, tol: 0.05,
        readout: (a) => `blow-up time 1/y₀ = ${fmt(1 / a, 3)}`,
        reveal: (a) => `You chose y₀ = ${fmt(a, 2)}. Blow-up happens at t = 1/y₀, so y₀ = 2 gives t = 0.5.`,
        plot: { x: [0, 2], y: [0, 10], xLabel: 't', yLabel: 'y', series: (a) => [graph((t) => (t < 1 / a ? a / (1 - a * t) : NaN), 0, 2, 400, 12)], dots: (a) => [[1 / a, 0]] },
        why: r`$f=y^2$ is smooth, so the solution exists and is unique near $t=0$, but the theorem only promises a short interval. Larger starting values blow up sooner.`,
      }),
      sort('Does the existence and uniqueness theorem guarantee exactly one solution near the start?', ['Guaranteed', 'Not guaranteed'], [
        [r`$y'=t^2+y^2$, $y(0)=0$`, 0],
        [r`$y'=\sqrt{y}$, $y(0)=0$`, 1],
        [r`$y'=3y^{2/3}$, $y(0)=0$`, 1],
        [r`$y'=\sin(ty)$, $y(1)=2$`, 0],
        [r`$y'=\dfrac{1}{t-3}\,y$, $y(1)=1$`, 0],
      ], r`The theorem needs $f$ and $\partial f/\partial y$ continuous near the starting point.`),
      pick('Pick every true statement.', [
        ['Picard iteration builds the solution as a limit of successive approximations', true],
        ['A linear equation with continuous coefficients has a solution on the whole interval of continuity', true],
        ['If f is continuous, the solution is always unique', false],
        ['A smooth right-hand side guarantees a solution for all time', false],
      ], r`Continuity gives existence; uniqueness needs more (a continuous $f_y$). Nonlinear solutions can blow up.`),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'de-u2-2-1',
    title: 'Fit Two Conditions',
    intro: 'Combine two independent solutions to meet an initial value and an initial slope.',
    rounds: [
      dial({
        prompt: r`$y=c_1e^t+c_2e^{2t}$ solves $y''-3y'+2y=0$. With $c_1=1-c_2$ the curve already has $y(0)=1$. Adjust $c_2$ until it also starts flat: $y'(0)=0$.`,
        label: 'c₂', range: [-2, 1], step: 0.05, start: 0.5,
        value: (c) => 1 - c + 2 * c, target: 0, tol: 0.1,
        readout: (c) => `y′(0) = ${fmt(1 + c, 2)}`,
        reveal: (c) => `You chose c₂ = ${fmt(c, 2)}. Exactly c₂ = −1 and c₁ = 2: y = 2eᵗ − e^(2t).`,
        plot: { x: [-1, 1.2], y: [-3, 4], xLabel: 't', yLabel: 'y', series: (c) => [curve((t) => (1 - c) * exp(t) + c * exp(2 * t), -1, 1.2)], dots: () => [[0, 1]], guides: [1] },
        why: r`$y(0)=c_1+c_2$ and $y'(0)=c_1+2c_2$. Two independent solutions (nonzero Wronskian) can always meet two conditions.`,
      }),
      pick(r`Pick every pair that forms a fundamental set for its equation.`, [
        [r`$\cos t,\ \sin t$ for $y''+y=0$`, true],
        [r`$e^t,\ e^{-t}$ for $y''-y=0$`, true],
        [r`$e^t,\ 3e^t$ for $y''-3y'+2y=0$`, false],
        [r`$e^{2t},\ te^{2t}$ for $y''-4y'+4y=0$`, true],
        [r`$\sin t,\ \sin(t+\pi)$ for $y''+y=0$`, false],
      ], r`A fundamental set needs two solutions with a nonzero Wronskian. $\sin(t+\pi)=-\sin t$.`),
      match('Match each statement to the principle it uses.', [
        ['c₁y₁ + c₂y₂ solves the homogeneous equation', 'Superposition'],
        ['Two solutions of the forced equation differ by a homogeneous solution', 'Structure of solutions'],
        ['y₁y₂′ − y₁′y₂ ≠ 0', 'Independence (Wronskian)'],
        ['p, q, g continuous on an interval give one solution there', 'Existence and uniqueness'],
      ], 'These four facts organise all of linear second-order theory.'),
    ],
  },
  {
    id: 'de-u2-2-2',
    title: 'Damping Dial',
    intro: 'Turn up the damping on an oscillator and watch it pass from ringing to creeping.',
    rounds: [
      dial({
        prompt: r`$y''+by'+y=0$, $y(0)=1$, $y'(0)=0$. Increase $b$ until the motion is critically damped (the discriminant $b^2-4$ is zero).`,
        label: 'b', range: [0, 4], step: 0.05, start: 0.5,
        value: (b) => b * b - 4, target: 0, tol: 0.4,
        readout: (b) => `b² − 4 = ${fmt(b * b - 4, 2)}`,
        reveal: (b) => `You chose b = ${fmt(b, 2)}. Critical damping is b = 2: the characteristic root −1 is repeated and y = (1 + t)e^(−t).`,
        plot: { x: [0, 15], y: [-1, 1.1], xLabel: 't', yLabel: 'y', series: (b) => [solve2((_, y, v) => -b * v - y, 1, 0, 15)], guides: [0] },
        why: r`For $b<2$ the roots $\frac{-b\pm\sqrt{b^2-4}}2$ are complex and the motion oscillates; for $b>2$ they are real and it creeps back. $b=2$ is the fastest return without overshoot.`,
      }),
      sort(r`What does each characteristic equation give?`, ['Decaying oscillation', 'Pure oscillation', 'Decay without oscillation', 'Growth'], [
        [r`$r^2+2r+5=0$`, 0],
        [r`$r^2+9=0$`, 1],
        [r`$r^2+5r+6=0$`, 2],
        [r`$r^2-r-6=0$`, 3],
        [r`$r^2+4r+4=0$`, 2],
        [r`$r^2+0.2r+1=0$`, 0],
      ], 'Complex roots oscillate; the sign of the real parts decides growth or decay.'),
      match('Match the roots to the general solution.', [
        [r`$2,\ -3$`, r`$c_1e^{2t}+c_2e^{-3t}$`],
        [r`$-2$ (double)`, r`$(c_1+c_2t)e^{-2t}$`],
        [r`$-1\pm3i$`, r`$e^{-t}(c_1\cos3t+c_2\sin3t)$`],
        [r`$\pm2i$`, r`$c_1\cos2t+c_2\sin2t$`],
      ], 'Distinct, repeated and complex roots each have their own form.'),
    ],
  },
  {
    id: 'de-u2-2-3',
    title: 'Guess the Coefficient',
    intro: 'Tune an undetermined coefficient until the guess satisfies the equation.',
    rounds: [
      dial({
        prompt: r`Try $y_p=Ae^t$ in $y''+3y'+2y=4e^t$. Substituting gives $6Ae^t$. Adjust $A$ until the residual $6A-4$ vanishes.`,
        label: 'A', range: [0, 2], step: 0.01, start: 1.5,
        value: (a) => 6 * a - 4, target: 0, tol: 0.3,
        readout: (a) => `L[Ae^t] − 4e^t = (${fmt(6 * a - 4, 2)}) e^t`,
        reveal: (a) => `You chose A = ${fmt(a, 2)}. Exactly A = 4/6 = 2/3, the exponential response 4e^t/p(1) with p(1) = 6.`,
        plot: { x: [0, 1.5], y: [0, 30], xLabel: 't', yLabel: 'value', series: (a) => [curve((t) => 6 * a * exp(t), 0, 1.5), curve((t) => 4 * exp(t), 0, 1.5)] },
        why: r`$p(D)e^{kt}=p(k)e^{kt}$, so $y_p=\dfrac{e^{kt}}{p(k)}$ whenever $p(k)\ne0$. Here $p(r)=r^2+3r+2$.`,
      }),
      match('Match each forcing to the right first guess (for y″ + y′ − 2y = g).', [
        [r`$g=3t^2$`, r`$At^2+Bt+C$`],
        [r`$g=e^{t}$`, r`$Ate^{t}$`],
        [r`$g=e^{-3t}$`, r`$Ae^{-3t}$`],
        [r`$g=\cos t$`, r`$A\cos t+B\sin t$`],
      ], r`The roots are $1$ and $-2$, so $e^t$ needs an extra factor $t$.`),
      pick('Pick every true statement about undetermined coefficients.', [
        ['The initial conditions are fitted to y_h + y_p, not to y_h alone', true],
        ['A sine forcing needs both sine and cosine in the guess', true],
        ['It works for any continuous forcing', false],
        ['If the guess solves the homogeneous equation, multiply it by t', true],
        ['The guess for a polynomial of degree 2 is a single term At²', false],
      ], 'The method needs forcings whose derivatives stay in a finite family; guesses must be complete.'),
    ],
  },
  {
    id: 'de-u2-2-4',
    title: 'Zero-Start Response',
    intro: 'Variation of parameters with integrals from 0 gives the response that starts at rest. Read it off.',
    rounds: [
      dial({
        prompt: r`For $y''+4y=8$, variation of parameters with integrals from $0$ gives $y=2-2\cos2t$, the solution starting at rest. Move $t$ to the first moment the response reaches $4$.`,
        label: 't', range: [0, 3], step: 0.01, start: 0.5,
        value: (t) => 2 - 2 * cos(2 * t), target: 4, tol: 0.1,
        readout: (t) => `y(t) = ${fmt(2 - 2 * cos(2 * t), 3)}`,
        reveal: (t) => `You stopped at t = ${fmt(t, 2)}. The peak 4 is first reached at t = π/2 ≈ 1.571.`,
        plot: { x: [0, 3], y: [-0.2, 4.4], xLabel: 't', yLabel: 'y', series: () => [curve((t) => 2 - 2 * cos(2 * t), 0, 3)], dots: (t) => [[t, 2 - 2 * cos(2 * t)]], guides: [4, 2] },
        why: r`$y_p=-\cos2t\int_0^t\tfrac{\sin2s\cdot8}{2}ds+\sin2t\int_0^t\tfrac{\cos2s\cdot8}{2}ds=2-2\cos2t$. A constant push of 8 makes the spring oscillate about its new rest point 2, overshooting to 4.`,
      }),
      order(r`Put the steps of variation of parameters for $y''+py'+qy=g$ in order.`, [
        r`Find two independent homogeneous solutions $y_1,y_2$`,
        r`Compute the Wronskian $W=y_1y_2'-y_1'y_2$`,
        r`Set $u_1'=-y_2g/W$ and $u_2'=y_1g/W$`,
        r`Integrate to get $u_1,u_2$`,
        r`Form $y_p=u_1y_1+u_2y_2$`,
      ], 'It all rests on knowing the homogeneous solutions first.'),
      sort('Which method would you use for the particular solution of y″ + y = g?', ['Undetermined coefficients', 'Variation of parameters'], [
        [r`$g=t^2e^t$`, 0],
        [r`$g=\tan t$`, 1],
        [r`$g=\sec t$`, 1],
        [r`$g=e^{-t}\sin2t$`, 0],
        [r`$g=\ln t$`, 1],
        [r`$g=5$`, 0],
      ], 'Guessing works only for forcings whose derivatives repeat in form.'),
    ],
  },
  {
    id: 'de-u2-2-5',
    title: 'Resonance Hunt',
    intro: 'Sweep the forcing frequency of a lightly damped spring to find where it responds most.',
    rounds: [
      dial({
        prompt: r`$y''+0.2y'+4y=\cos\omega t$. Sweep $\omega$ to the frequency with the largest steady-state amplitude $A(\omega)=\dfrac{1}{\sqrt{(4-\omega^2)^2+(0.2\omega)^2}}$.`,
        label: 'ω', unit: ' rad/s', range: [0.5, 3.5], step: 0.01, start: 1,
        value: amp, target: amp(sqrt(3.98)), tol: 0.1,
        readout: (w) => `A(ω) = ${fmt(amp(w), 3)}`,
        reveal: (w) => `You chose ω = ${fmt(w, 2)}. The peak is at ω = √(4 − 0.02) ≈ 1.995, just below ω₀ = 2, with A ≈ 2.503.`,
        plot: { x: [0.5, 3.5], y: [0, 2.8], xLabel: 'ω', yLabel: 'A(ω)', series: () => [curve(amp, 0.5, 3.5, 300)], dots: (w) => [[w, amp(w)]] },
        why: r`Light damping gives a tall, narrow peak near $\omega_0=\sqrt{k/m}=2$. The peak sits at $\sqrt{\omega_0^2-c^2/(2m^2)}$, a little below $\omega_0$.`,
      }),
      sort('Classify each spring–mass–damper (m, c, k).', ['Underdamped', 'Critically damped', 'Overdamped'], [
        ['m = 1, c = 1, k = 4', 0],
        ['m = 1, c = 4, k = 4', 1],
        ['m = 1, c = 6, k = 4', 2],
        ['m = 2, c = 20, k = 50', 1],
        ['m = 0.5, c = 0.1, k = 8', 0],
        ['m = 1, c = 10, k = 1', 2],
      ], 'Compare c² with 4mk.'),
      match('Match the mechanical quantity to its electrical analogue (Lq″ + Rq′ + q/C = E).', [
        ['Mass m', 'Inductance L'],
        ['Damping c', 'Resistance R'],
        ['Stiffness k', 'Inverse capacitance 1/C'],
        ['Applied force F(t)', 'Voltage source E(t)'],
      ], 'Both systems obey the same second-order linear equation.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'de-u3-3-1',
    title: 'Two Tanks',
    intro: 'Follow salt through two tanks in a row and find when the second tank peaks.',
    rounds: [
      dial({
        prompt: r`Tank 1 empties into tank 2: $x_1'=-0.1x_1$, $x_2'=0.1x_1-0.1x_2$, with $x_1(0)=50$, $x_2(0)=0$. Then $x_2=5te^{-0.1t}$. Move $t$ to the moment tank 2 holds the most salt.`,
        label: 't', unit: ' min', range: [0, 40], step: 0.1, start: 2,
        value: (t) => 5 * t * exp(-0.1 * t), target: 50 * exp(-1), tol: 0.3,
        readout: (t) => `x₁ = ${fmt(50 * exp(-0.1 * t), 2)} kg, x₂ = ${fmt(5 * t * exp(-0.1 * t), 2)} kg`,
        reveal: (t) => `You stopped at t = ${fmt(t, 1)}. The peak is at t = 10 min with 50/e ≈ 18.39 kg.`,
        plot: { x: [0, 40], y: [0, 52], xLabel: 't (min)', yLabel: 'salt (kg)', series: () => [curve((t) => 5 * t * exp(-0.1 * t), 0, 40), curve((t) => 50 * exp(-0.1 * t), 0, 40)], dots: (t) => [[t, 5 * t * exp(-0.1 * t)]] },
        why: r`$x_2'=0.1x_1-0.1x_2=0$ when inflow equals outflow, i.e. $x_1=x_2$: $50e^{-0.1t}=5te^{-0.1t}$ at $t=10$.`,
      }),
      order(r`Put the steps for writing $y''+py'+qy=0$ as a system in order.`, [
        r`Name the state variables $x_1=y$, $x_2=y'$`,
        r`Write $x_1'=x_2$`,
        r`Use the equation: $x_2'=y''=-qx_1-px_2$`,
        r`Collect into $\mathbf x'=A\mathbf x$ with $A=\begin{pmatrix}0&1\\-q&-p\end{pmatrix}$`,
      ], 'An nth-order equation becomes an n-dimensional first-order system.'),
      sort('Classify each system.', ['Homogeneous linear', 'Nonhomogeneous linear', 'Nonlinear'], [
        [r`$x'=2x-y,\ y'=x$`, 0],
        [r`$x'=x+e^t,\ y'=x-y$`, 1],
        [r`$x'=xy,\ y'=-y$`, 2],
        [r`$x'=y,\ y'=-\sin x$`, 2],
        [r`$x'=-x+3,\ y'=y$`, 1],
      ], 'Forcing terms are free of the unknowns; products or functions of the unknowns make it nonlinear.'),
    ],
  },
  {
    id: 'de-u3-3-2',
    title: 'Find the Eigen-line',
    intro: 'Turn a direction until the matrix only stretches it: that is a straight-line solution.',
    rounds: [
      planeDial({
        prompt: r`$A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. Turn the unit vector $\mathbf v$ (angle $\alpha$) until $A\mathbf v$ points the same way, so $e^{\lambda t}\mathbf v$ is a solution of $\mathbf x'=A\mathbf x$.`,
        label: 'α', unit: '°', range: [0, 90], step: 0.5, start: 10,
        value: (a) => {
          const c = cos((a * PI) / 180), s = sin((a * PI) / 180);
          return c * (2 * c + 3 * s) - s * (4 * c + s);
        },
        target: 0, tol: 0.1,
        readout: (a) => {
          const c = cos((a * PI) / 180), s = sin((a * PI) / 180);
          return `Av = (${fmt(4 * c + s, 2)}, ${fmt(2 * c + 3 * s, 2)}), v × Av = ${fmt(c * (2 * c + 3 * s) - s * (4 * c + s), 3)}`;
        },
        reveal: (a) => `You chose α = ${fmt(a, 1)}°. At 45°, v = (1, 1)/√2 and Av = 5v: the eigenvalue is 5.`,
        draw: (a) => {
          const c = cos((a * PI) / 180), s = sin((a * PI) / 180);
          return [seg([c, s]), seg([(4 * c + s) / 2.5, (2 * c + 3 * s) / 2.5])];
        },
        xLabel: 'x₁', yLabel: 'x₂',
        why: r`$A\mathbf v=\lambda\mathbf v$ is exactly the condition for $\mathbf x=e^{\lambda t}\mathbf v$ to solve $\mathbf x'=A\mathbf x$. The other eigenvector, $(1,-2)$ with $\lambda=2$, lies outside this range. ($A\mathbf v$ is drawn at 2/5 scale.)`,
      }),
      sort(r`A solution starts on an eigenvector line. What does it do?`, ['Moves out along the line', 'Moves in along the line', 'Stays put'], [
        [r`$\lambda=3$`, 0],
        [r`$\lambda=-1$`, 1],
        [r`$\lambda=0$`, 2],
        [r`$\lambda=0.2$`, 0],
        [r`$\lambda=-5$`, 1],
      ], r`$\mathbf x=c\,e^{\lambda t}\mathbf v$ stays on the line and scales by $e^{\lambda t}$.`),
      pick(r`Pick every true statement about $\mathbf x'=A\mathbf x$ with distinct real eigenvalues.`, [
        ['The general solution is c₁e^(λ₁t)v₁ + c₂e^(λ₂t)v₂', true],
        ['For large t, solutions line up with the eigenvector of the largest eigenvalue', true],
        ['The sum of the eigenvalues is the trace of A', true],
        ['The eigenvalues are always the diagonal entries of A', false],
        ['Solutions starting on an eigenvector leave that line', false],
      ], 'Eigenvector lines are invariant; trace = sum, determinant = product.'),
    ],
  },
  {
    id: 'de-u3-3-3',
    title: 'Spiral Speed',
    intro: 'Set the real part of complex eigenvalues so that a spiral shrinks by a chosen factor each turn.',
    rounds: [
      planeDial({
        prompt: r`$A=\begin{pmatrix}a&2\\-2&a\end{pmatrix}$ has eigenvalues $a\pm2i$. From $(1,0)$ the solution is $e^{at}(\cos2t,-\sin2t)$, one turn every $\pi$. Choose $a$ so that each turn shrinks the distance to $0.2$ of its value.`,
        label: 'a', range: [-1, 0.5], step: 0.005, start: 0.2,
        value: (a) => exp(a * PI), target: 0.2, tol: 0.02,
        readout: (a) => `distance after one turn: e^(aπ) = ${fmt(exp(a * PI), 3)}`,
        reveal: (a) => `You chose a = ${fmt(a, 3)}. Exactly a = ln(0.2)/π ≈ −0.512.`,
        draw: (a) => [Array.from({ length: 241 }, (_, i): [number, number] => [exp((a * i * PI) / 240) * cos((2 * i * PI) / 240), -exp((a * i * PI) / 240) * sin((2 * i * PI) / 240)]), circle(1)],
        dots: (a) => [[1, 0], [exp(a * PI), 0]],
        xLabel: 'x₁', yLabel: 'x₂',
        why: r`The real part sets the growth per unit time, the imaginary part the turning rate. One turn takes $2\pi/\beta=\pi$, so the factor per turn is $e^{a\pi}$.`,
      }),
      sort('What does the phase portrait look like near the origin?', ['Spiral in', 'Spiral out', 'Closed orbits', 'No rotation'], [
        [r`$\lambda=-1\pm2i$`, 0],
        [r`$\lambda=0.3\pm i$`, 1],
        [r`$\lambda=\pm3i$`, 2],
        [r`$\lambda=-2$ (double)`, 3],
        [r`$\lambda=-0.1\pm5i$`, 0],
        [r`$\lambda=1,\ -4$`, 3],
      ], 'Imaginary parts rotate; the sign of the real part decides in or out.'),
      match('Match each term to its meaning.', [
        ['Generalised eigenvector', r`$\mathbf w$ with $(A-\lambda I)\mathbf w=\mathbf v$`],
        ['Defective matrix', 'Fewer independent eigenvectors than its size'],
        ['Conjugate pair', r`$\alpha+i\beta$ and $\alpha-i\beta$`],
        ['Second solution for a defective double eigenvalue', r`$e^{\lambda t}(t\mathbf v+\mathbf w)$`],
      ], 'Repeated and complex eigenvalues need these extra ideas.'),
    ],
  },
  {
    id: 'de-u3-3-4',
    title: 'Series to Rotation',
    intro: 'Add terms of the matrix exponential series and watch a vector land on the exact rotation.',
    rounds: [
      planeDial({
        prompt: r`$A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, so $e^{A}$ rotates by 1 radian clockwise. Add terms of $I+A+\frac{A^2}{2!}+\cdots$ (up to $\frac{A^N}{N!}$) until the top-left entry is within $0.0025$ of $\cos1\approx0.5403$.`,
        label: 'N', range: [0, 10], step: 1, start: 0,
        value: (N) => {
          let s = 0, f = 1;
          for (let k = 0; k <= N; k += 1) { if (k > 0) f *= k; if (k % 2 === 0) s += (k % 4 === 0 ? 1 : -1) / f; }
          return s;
        },
        target: cos(1), tol: 0.01,
        readout: (N) => {
          let c = 0, s = 0, f = 1;
          for (let k = 0; k <= N; k += 1) { if (k > 0) f *= k; if (k % 2 === 0) c += (k % 4 === 0 ? 1 : -1) / f; else s += (k % 4 === 1 ? 1 : -1) / f; }
          return `partial sum applied to (1, 0): (${fmt(c, 4)}, ${fmt(-s, 4)});  exact (0.5403, −0.8415)`;
        },
        reveal: (N) => `You used terms up to A^${N}/${N}!. From N = 4 the top-left entry is 0.5417, within 0.0014 of cos 1.`,
        draw: (N) => {
          let c = 0, s = 0, f = 1;
          for (let k = 0; k <= N; k += 1) { if (k > 0) f *= k; if (k % 2 === 0) c += (k % 4 === 0 ? 1 : -1) / f; else s += (k % 4 === 1 ? 1 : -1) / f; }
          return [seg([c * 2, -s * 2]), seg([2 * cos(1), -2 * sin(1)]), circle(2)];
        },
        xLabel: 'x₁', yLabel: 'x₂',
        why: r`$A^2=-I$, so the even terms build $\cos1\,I$ and the odd terms build $\sin1\,A$: $e^{A}=\begin{pmatrix}\cos1&\sin1\\-\sin1&\cos1\end{pmatrix}$. Vectors are drawn at twice their length.`,
      }),
      match(r`Match each matrix to $e^{At}$.`, [
        [r`$\begin{pmatrix}2&0\\0&-1\end{pmatrix}$`, r`$\begin{pmatrix}e^{2t}&0\\0&e^{-t}\end{pmatrix}$`],
        [r`$\begin{pmatrix}0&1\\0&0\end{pmatrix}$`, r`$\begin{pmatrix}1&t\\0&1\end{pmatrix}$`],
        [r`$\begin{pmatrix}0&1\\-1&0\end{pmatrix}$`, r`$\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}$`],
        [r`$\begin{pmatrix}3&1\\0&3\end{pmatrix}$`, r`$e^{3t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$`],
      ], 'Diagonal: exponentiate the diagonal. Nilpotent: the series stops. λI + N: factor out e^(λt).'),
      pick('Pick every true property of the matrix exponential.', [
        [r`$\frac{d}{dt}e^{At}=Ae^{At}$`, true],
        [r`$\det e^{At}=e^{(\operatorname{tr}A)t}$`, true],
        [r`$e^{A+B}=e^Ae^B$ for all $A,B$`, false],
        [r`$e^{A}$ is found by exponentiating each entry`, false],
        [r`$\mathbf x(t)=e^{At}\mathbf x_0$ solves $\mathbf x'=A\mathbf x$, $\mathbf x(0)=\mathbf x_0$`, true],
      ], 'The exponent law needs commuting matrices; the exponential is not entrywise.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'de-u4-4-1',
    title: 'Nullcline Crossing',
    intro: 'Find where predators and prey are in balance by moving along a nullcline.',
    rounds: [
      planeDial({
        prompt: r`Lotka–Volterra: $x'=x(3-y)$ (prey), $y'=y(x-2)$ (predators). On the line $x=2$ the predators hold steady. Move up that line until the prey stop changing too.`,
        label: 'y', range: [0, 4.5], step: 0.05, start: 1,
        value: (y) => 2 * (3 - y), target: 0, tol: 0.2,
        readout: (y) => `at (2, ${fmt(y, 2)}):  x′ = ${fmt(2 * (3 - y), 2)},  y′ = 0`,
        reveal: (y) => `You stopped at y = ${fmt(y, 2)}. The coexistence equilibrium is (2, 3).`,
        draw: () => [[[2, -0.5], [2, 4.5]], [[-2, 3], [8, 3]], ...dirField((x, y) => [x * (3 - y), y * (x - 2)], grid(0.5, 7.5, 8), grid(0.4, 4.2, 5), 0.4)],
        dots: (y) => [[2, y]],
        x: [-2, 8], y: [-0.5, 4.5], xLabel: 'x (prey)', yLabel: 'y (predators)',
        why: r`Equilibria are where nullclines of different types cross: $x'=0$ on $y=3$ (and $x=0$), $y'=0$ on $x=2$ (and $y=0$). Arrows show the direction of motion only.`,
      }),
      sort('Where is the motion at each point of the Lotka–Volterra plane?', ['Prey rising, predators rising', 'Prey falling, predators rising', 'Prey falling, predators falling', 'Prey rising, predators falling'], [
        ['(3, 1)', 0],
        ['(3, 4)', 1],
        ['(1, 4)', 2],
        ['(1, 1)', 3],
        ['(5, 2)', 0],
        ['(0.5, 3.5)', 2],
      ], 'Prey rise when y < 3; predators rise when x > 2.'),
      pick('Pick every true statement about the phase plane.', [
        ['Trajectories of an autonomous system never cross', true],
        ['A closed trajectory is a periodic solution', true],
        ['Equilibria lie where an x-nullcline meets a y-nullcline', true],
        ['The phase plane shows how long each loop takes', false],
        ['Trajectories can pass through an equilibrium', false],
      ], 'Time is hidden in the phase plane; uniqueness forbids crossings.'),
    ],
  },
  {
    id: 'de-u4-4-2',
    title: 'Spiral or Node',
    intro: 'Raise the damping of an oscillator in the phase plane until the spiral becomes a node.',
    rounds: [
      planeDial({
        prompt: r`$x'=v$, $v'=-4x-bv$, so $T=-b$ and $D=4$. Increase $b$ until the origin is on the node–spiral boundary $T^2=4D$.`,
        label: 'b', range: [0, 6], step: 0.05, start: 1,
        value: (b) => b * b - 16, target: 0, tol: 0.8,
        readout: (b) => `T² − 4D = ${fmt(b * b - 16, 2)}`,
        reveal: (b) => `You chose b = ${fmt(b, 2)}. The boundary is b = 4, where the eigenvalue −2 is repeated.`,
        draw: (b) => [traj(([x, v]) => [v, -4 * x - b * v], [1.5, 0], 12, 800), traj(([x, v]) => [v, -4 * x - b * v], [-1.5, 2], 12, 800)],
        dots: () => [[1.5, 0], [-1.5, 2]],
        x: [-4.8, 4.8], y: [-3.5, 3.5], xLabel: 'x', yLabel: 'v',
        why: r`Eigenvalues $\tfrac12(T\pm\sqrt{T^2-4D})$ are complex when $T^2<4D$ (spiral) and real when $T^2>4D$ (node). With $T<0$, $D>0$ both are stable.`,
      }),
      sort(r`Classify the origin for each matrix (trace $T$, determinant $D$).`, ['Saddle', 'Stable node', 'Stable spiral', 'Centre', 'Unstable spiral'], [
        [r`$\begin{pmatrix}2&1\\1&-3\end{pmatrix}$`, 0],
        [r`$\begin{pmatrix}-3&1\\1&-3\end{pmatrix}$`, 1],
        [r`$\begin{pmatrix}-1&-4\\1&-1\end{pmatrix}$`, 2],
        [r`$\begin{pmatrix}0&2\\-2&0\end{pmatrix}$`, 3],
        [r`$\begin{pmatrix}1&-2\\2&1\end{pmatrix}$`, 4],
        [r`$\begin{pmatrix}1&3\\1&-1\end{pmatrix}$`, 0],
      ], 'D < 0: saddle. D > 0: compare T² with 4D, then look at the sign of T.'),
      match('Match each region of the trace–determinant plane to its type.', [
        ['D < 0', 'Saddle'],
        ['D > 0, T = 0', 'Centre'],
        ['D > 0, T < 0, T² > 4D', 'Stable node'],
        ['D > 0, T > 0, T² < 4D', 'Unstable spiral'],
      ], 'Two numbers classify every planar linear system.'),
    ],
  },
  {
    id: 'de-u4-4-3',
    title: 'Epidemic Threshold',
    intro: 'Linearise an SIR model to read off the early growth rate, then set the transmission rate.',
    rounds: [
      dial({
        prompt: r`SIR model with recovery rate $\gamma=0.1$/day and almost everyone susceptible. Linearising gives $I'\approx(\beta-\gamma)I$. Set $\beta$ so that early cases double every $3.47$ days.`,
        label: 'β', unit: ' /day', range: [0.15, 0.6], step: 0.005, start: 0.5,
        value: (b) => log(2) / (b - 0.1), target: log(2) / 0.2, tol: 0.15,
        readout: (b) => `doubling time ln2/(β − γ) = ${fmt(log(2) / (b - 0.1), 2)} days,  R₀ = ${fmt(b / 0.1, 2)}`,
        reveal: (b) => `You chose β = ${fmt(b, 3)}. Exactly β = 0.3 (R₀ = 3) gives growth rate 0.2/day and doubling time 3.47 days.`,
        plot: { x: [0, 80], y: [0, 0.6], xLabel: 't (days)', yLabel: 'infected fraction', series: (b) => [sirI(b)] },
        why: r`At the disease-free state $S\approx1$, $I'=\beta SI-\gamma I\approx(\beta-\gamma)I$. The curve shows the full nonlinear model: growth slows as susceptibles run out.`,
      }),
      order('Put the steps of linearising a nonlinear system in order.', [
        'Find the equilibria by solving f = 0 and g = 0',
        'Compute the Jacobian matrix of partial derivatives',
        'Evaluate the Jacobian at each equilibrium',
        'Classify each equilibrium from its trace and determinant',
        'Check that the equilibrium is hyperbolic before trusting the result',
      ], 'Hartman–Grobman only applies when no eigenvalue has zero real part.'),
      sort(r`Damped pendulum $\theta'=\omega$, $\omega'=-\sin\theta-0.5\omega$: classify each equilibrium.`, ['Stable spiral', 'Saddle'], [
        [r`$(0,0)$`, 0],
        [r`$(\pi,0)$`, 1],
        [r`$(2\pi,0)$`, 0],
        [r`$(-\pi,0)$`, 1],
      ], r`$J=\begin{pmatrix}0&1\\-\cos\theta&-0.5\end{pmatrix}$: $D=\cos\theta$, so hanging positions are spirals and upright ones saddles.`),
    ],
  },
  {
    id: 'de-u4-4-4',
    title: 'Lyapunov Bowl',
    intro: 'Shape a quadratic bowl so that the flow always runs downhill.',
    rounds: [
      planeDial({
        prompt: r`For $x'=-x-2y$, $y'=x-y$, try $V=x^2+c\,y^2$. Then $\dot V=-2x^2+(2c-4)xy-2cy^2$. Choose $c$ to remove the cross term, so $\dot V<0$ away from the origin.`,
        label: 'c', range: [0.25, 4], step: 0.05, start: 0.5,
        value: (c) => 2 * c - 4, target: 0, tol: 0.2,
        readout: (c) => `cross-term coefficient 2c − 4 = ${fmt(2 * c - 4, 2)}`,
        reveal: (c) => `You chose c = ${fmt(c, 2)}. With c = 2, V̇ = −2x² − 4y² < 0: the origin is asymptotically stable.`,
        draw: (c) => [ellipseAB(1.6, 1.6 / sqrt(c)), ...dirField((x, y) => [-x - 2 * y, x - y], [-1.6, -0.8, 0, 0.8, 1.6], [-1.6 / sqrt(c), 0, 1.6 / sqrt(c)], 0.3)],
        xLabel: 'x', yLabel: 'y',
        why: r`$V$ is positive definite for $c>0$. On a level curve of $V$ the flow must point inwards for $\dot V<0$; with the cross term present it points outwards somewhere.`,
      }),
      match('Match each stability notion to its meaning.', [
        ['Stable', 'Starting close means staying close'],
        ['Asymptotically stable', 'Starting close means staying close and converging'],
        ['Unstable', 'Some nearby starts move away'],
        ['Lyapunov function', 'A positive definite V that never increases along solutions'],
      ], 'Asymptotic stability adds convergence to stability.'),
      pick('Pick every valid conclusion.', [
        [r`$V>0$, $\dot V<0$ away from 0 ⇒ asymptotically stable`, true],
        [r`$V>0$, $\dot V\le0$ ⇒ stable`, true],
        [r`One trial $V$ has $\dot V>0$ somewhere ⇒ unstable`, false],
        [r`All Jacobian eigenvalues have negative real part ⇒ asymptotically stable`, true],
        [r`Jacobian is the zero matrix ⇒ unstable`, false],
      ], 'A failed Lyapunov function proves nothing; a zero Jacobian is simply inconclusive.'),
    ],
  },
  {
    id: 'de-u4-4-5',
    title: 'Find the Cycle',
    intro: 'Grow a limit cycle through a Hopf bifurcation and watch trajectories settle onto it.',
    rounds: [
      planeDial({
        prompt: r`$r'=r(\mu-r^2)$, $\theta'=1$. Raise $\mu$ until the stable limit cycle has radius $1.5$.`,
        label: 'μ', range: [0, 4], step: 0.05, start: 0.5,
        value: (m) => sqrt(m), target: 1.5, tol: 0.05,
        readout: (m) => `cycle radius √μ = ${fmt(sqrt(m), 3)}`,
        reveal: (m) => `You chose μ = ${fmt(m, 2)}. Radius 1.5 needs μ = 2.25.`,
        draw: (m) => {
          const F = ([x, y]: V2): V2 => [x * (m - x * x - y * y) - y, y * (m - x * x - y * y) + x];
          return [circle(sqrt(m)), traj(F, [0.1, 0], 25, 1500), traj(F, [2.3, 0], 25, 1500)];
        },
        dots: () => [[0.1, 0], [2.3, 0]],
        xLabel: 'x', yLabel: 'y',
        why: r`For $\mu<0$ the origin is a stable spiral. At $\mu=0$ its eigenvalues $\mu\pm i$ cross the imaginary axis and a cycle of radius $\sqrt\mu$ appears: a Hopf bifurcation. Orbits from inside and outside approach it.`,
      }),
      sort('Is the closed orbit a limit cycle or a member of a family?', ['Limit cycle', 'Family of closed orbits (centre-like)'], [
        ['Van der Pol oscillator', 0],
        ['Undamped linear spring x″ + x = 0', 1],
        ['Lotka–Volterra predator–prey', 1],
        ['FitzHugh–Nagumo neuron firing repetitively', 0],
        [r`$r'=r(1-r^2),\ \theta'=1$`, 0],
      ], 'A limit cycle is isolated and attracts or repels; a centre has a whole family with amplitudes set by the start.'),
      pick('Pick every true statement.', [
        ['If the divergence keeps one sign in a simply connected region, there is no closed orbit there', true],
        ['A trapped region with no equilibria in the plane contains a closed orbit', true],
        ['Planar autonomous systems can be chaotic', false],
        ['A stable limit cycle’s amplitude does not depend on the starting point', true],
        ['Every closed orbit is a limit cycle', false],
      ], 'Bendixson rules cycles out, Poincaré–Bendixson rules them in; chaos needs three dimensions.'),
    ],
  },
];

import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { planeDial } from './laKit';
import { arrow, circle } from './mvKit';
import { poly } from './cmKit';

const r = String.raw;
const { sin, cos, exp, sqrt, acos, atan2, hypot, PI } = Math;
const g = 9.8;
const rad = (d: number) => (d * PI) / 180;
const deg = (x: number) => (x * 180) / PI;

/** Peak-to-peak ratio over one period for m = 1, k = 100 and damping b. */
const peakRatio = (b: number) => {
  const gam = b / 2;
  return exp((-gam * 2 * PI) / sqrt(100 - gam * gam));
};

/** Phase lag (degrees) and amplitude for ω₀ = 10, γ = 1, F₀/m = 10. */
const lag = (w: number) => deg(atan2(2 * w, 100 - w * w));
const ampl = (w: number) => 10 / sqrt((100 - w * w) ** 2 + 4 * w * w);

/** Coupled pendulums with m = k = 1 and coupling k′: time for a full energy transfer. */
const swap = (kp: number) => PI / (sqrt(1 + 2 * kp) - 1);

/** Snell crossing: from (−2, 1.5) in fast medium to (2, −1.5) in slow medium (speed ratio 0.75). */
const sinRatio = (x: number) => (x + 2) / hypot(x + 2, 1.5) / ((2 - x) / hypot(2 - x, 1.5));
const travel = (x: number) => hypot(x + 2, 1.5) + hypot(2 - x, 1.5) / 0.75;

/** Bead on a hoop (R = 0.1 m) spinning at ω: equilibrium angle from the bottom. */
const beadAngle = (w: number) => (w * w * 0.1 > g ? deg(acos(g / (w * w * 0.1))) : 0);

/** Pendulum with g/L = 1: largest angle (degrees) for angular speed s at the bottom. */
const maxAngle = (s: number) => (s >= 2 ? 180 : deg(acos(1 - (s * s) / 2)));
const phaseCurve = (s: number, sign: number) => curve((t) => sign * sqrt(Math.max(s * s - 2 * (1 - cos(t)), 0)), -PI, PI, 240);
/** The phase curve through (0, s): a closed loop for a swing, two open branches for a rotation. */
const phaseOrbit = (s: number): [number, number][][] => {
  if (s >= 2) return [phaseCurve(s, 1), phaseCurve(s, -1)];
  const m = acos(1 - (s * s) / 2);
  const top = curve((t) => sqrt(Math.max(s * s - 2 * (1 - cos(t)), 0)), -m, m, 240);
  return [[...top, ...top.map(([t, v]) => [t, -v] as [number, number]).reverse()]];
};

/** Classical Mechanics benches, units 5–7. */
export const CM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'cm-u5-5-1',
    title: 'Spring Clock',
    intro: 'Choose a mass that makes a spring tick once a second, then find where each quantity peaks.',
    rounds: [
      dial({
        prompt: r`A spring has $k=20$ N/m. Choose the mass so the oscillator’s period is exactly 1 s.`,
        label: 'm', unit: ' kg', range: [0.05, 2], step: 0.001, start: 1.5,
        value: (m) => 2 * PI * sqrt(m / 20), target: 1, tol: 0.01,
        readout: (m) => `T = ${fmt(2 * PI * sqrt(m / 20), 4)} s`,
        reveal: (m) => `You chose ${fmt(m, 3)} kg. m = kT²/4π² = 20/39.48 ≈ 0.507 kg.`,
        plot: { x: [0, 3], y: [-1.2, 1.2], xLabel: 't (s)', yLabel: 'x / A', series: (m) => [curve((t) => cos((2 * PI * t) / (2 * PI * sqrt(m / 20))), 0, 3, 300)], dots: () => [[1, 1], [2, 1]] },
        why: r`$T=2\pi\sqrt{m/k}$ depends only on mass and stiffness, not amplitude. The dots mark where the peaks should fall.`,
      }),
      match('In simple harmonic motion, where does each quantity reach its maximum?', [
        ['Speed', 'At the centre'],
        ['Size of the acceleration', 'At the ends'],
        ['Potential energy', 'At the ends, where the spring is most stretched or squeezed'],
        ['Kinetic energy', 'At the centre, where the spring is relaxed'],
      ], r`$a=-\omega^2x$ is largest at the ends; energy moves between $\tfrac12kx^2$ and $\tfrac12mv^2$.`),
      pick('Pick every true statement about a simple pendulum at small angles.', [
        ['Its period does not depend on the mass of the bob', true],
        ['Its period doubles if its length doubles', false],
        ['It would swing more slowly on the Moon', true],
        ['Its period grows slightly at large amplitudes', true],
        ['Its period depends on the amplitude even at small angles', false],
      ], r`$T=2\pi\sqrt{L/g}$: doubling $L$ multiplies $T$ by $\sqrt2$.`),
    ],
  },
  {
    id: 'cm-u5-5-2',
    title: 'Shock Absorber',
    intro: 'Tune damping by reading a decay curve, then classify oscillators by damping.',
    rounds: [
      dial({
        prompt: r`$m=1$ kg, $k=100$ N/m. Adjust the damping $b$ until each peak is a quarter of the one before.`,
        label: 'b', unit: ' kg/s', range: [0.2, 15], step: 0.01, start: 1,
        value: peakRatio, target: 0.25, tol: 0.01,
        readout: (b) => `peak ratio = ${fmt(peakRatio(b), 3)}`,
        reveal: (b) => `You chose b = ${fmt(b, 2)}. γT_d = ln 4 with ω_d = √(100 − γ²) gives γ ≈ 2.154, b ≈ 4.31 kg/s (Q ≈ 2.3).`,
        plot: { x: [0, 2], y: [-1.05, 1.05], xLabel: 't (s)', yLabel: 'x', series: (b) => { const gam = b / 2, wd = sqrt(Math.max(100 - gam * gam, 0)); return [curve((t) => exp(-gam * t) * cos(wd * t), 0, 2, 400), curve((t) => exp(-gam * t), 0, 2), curve((t) => -exp(-gam * t), 0, 2)]; }, guides: [0] },
        why: r`Successive peaks are one damped period $2\pi/\omega_d$ apart, and the envelope $e^{-\gamma t}$ shrinks by $e^{-2\pi\gamma/\omega_d}$ in that time. The dashed curves are the envelope.`,
      }),
      sort(r`Classify each oscillator $m\ddot x+b\dot x+kx=0$ (values $m$, $b$, $k$).`, ['Underdamped', 'Critically damped', 'Overdamped'], [
        ['m = 1, b = 2, k = 100', 0],
        ['m = 1, b = 20, k = 100', 1],
        ['m = 1, b = 50, k = 100', 2],
        ['m = 4, b = 8, k = 4', 1],
        ['m = 2, b = 1, k = 8', 0],
        ['m = 1, b = 10, k = 4', 2],
      ], r`Compare $b$ with $2\sqrt{km}$: smaller is underdamped, equal is critical, larger is overdamped.`),
      pick('Pick every true statement about the quality factor Q.', [
        ['A higher Q means lighter damping', true],
        ['A high-Q oscillator rings for many cycles', true],
        ['Energy decays twice as fast as amplitude', true],
        ['Critically damped systems have very high Q', false],
        ['Q is the number of cycles until the motion stops completely', false],
      ], r`$Q=\omega_0/2\gamma$; critical damping is $Q=\tfrac12$. Motion never stops exactly; it decays exponentially.`),
    ],
  },
  {
    id: 'cm-u5-5-3',
    title: 'Resonance Hunt',
    intro: 'Sweep the driving frequency to find the half-power point, then read phase and sharpness.',
    rounds: [
      dial({
        prompt: r`$\omega_0=10$ rad/s, $\gamma=1$ s⁻¹. Sweep the driving frequency up from below until the displacement lags the force by exactly $45^\circ$.`,
        label: 'ω', unit: ' rad/s', range: [1, 20], step: 0.01, start: 3,
        value: lag, target: 45, tol: 1,
        readout: (w) => `lag δ = ${fmt(lag(w), 2)}°;  amplitude ${fmt(ampl(w), 3)}`,
        reveal: (w) => `You chose ${fmt(w, 2)} rad/s. tan δ = 1 means 2γω = ω₀² − ω², so ω = √101 − 1 ≈ 9.05 rad/s. This is a half-power point; the other is at √101 + 1.`,
        plot: { x: [1, 20], y: [0, 0.55], xLabel: 'ω (rad/s)', yLabel: 'amplitude (m)', series: () => [curve(ampl, 1, 20, 400)], dots: (w) => [[w, ampl(w)]] },
        why: r`$\tan\delta=2\gamma\omega/(\omega_0^2-\omega^2)$. The two $45^\circ$ points are exactly $2\gamma$ apart, so they measure the width of the resonance.`,
      }),
      match('Match each driving regime to the response.', [
        ['Far below resonance', 'Follows the force, nearly in phase'],
        ['At resonance', 'Lags by 90°, with velocity in phase with the force'],
        ['Far above resonance', 'Small, nearly opposite to the force'],
        ['Turning the drive off', 'Decays at the natural frequency'],
      ], 'Stiffness dominates at low frequency, damping at resonance, inertia at high frequency.'),
      pick('Pick every true statement about resonance.', [
        ['Higher Q gives a taller, narrower peak', true],
        ['The steady state oscillates at the driving frequency', true],
        ['With damping, the amplitude peak is slightly below ω₀', true],
        ['The transient never dies away', false],
        ['At resonance, displacement is in phase with the force', false],
      ], r`The peak is at $\sqrt{\omega_0^2-2\gamma^2}$; the transient decays like $e^{-\gamma t}$.`),
    ],
  },
  {
    id: 'cm-u5-5-4',
    title: 'Coupled Pendulums',
    intro: 'Set the coupling so energy swaps every 20 seconds, then recognise mode shapes.',
    rounds: [
      dial({
        prompt: r`Two identical oscillators ($m=k=1$) are joined by a spring $k'$. Starting with only the first one moving, choose $k'$ so the energy moves completely to the second in 20 s.`,
        label: "k′", range: [0.01, 1], step: 0.0005, start: 0.5,
        value: swap, target: 20, tol: 0.3,
        readout: (kp) => `modes ω₁ = 1, ω₂ = ${fmt(sqrt(1 + 2 * kp), 4)};  transfer time ${fmt(swap(kp), 2)} s`,
        reveal: (kp) => `You chose k′ = ${fmt(kp, 4)}. π/(ω₂ − 1) = 20 gives ω₂ ≈ 1.1571 and k′ = (ω₂² − 1)/2 ≈ 0.169.`,
        plot: { x: [0, 60], y: [-1.1, 1.1], xLabel: 't (s)', yLabel: 'x₁', series: (kp) => { const w2 = sqrt(1 + 2 * kp); return [curve((t) => cos(((1 + w2) * t) / 2) * cos(((w2 - 1) * t) / 2), 0, 60, 900)]; }, guides: [0] },
        why: r`Starting one mass is an equal mix of the two modes: $x_1=\cos\frac{(\omega_1+\omega_2)t}2\cos\frac{(\omega_2-\omega_1)t}2$. The slow envelope empties the first oscillator after $\pi/(\omega_2-\omega_1)$.`,
      }),
      match('Match each normal mode of two masses between walls to its frequency.', [
        ['Both masses swing together, middle spring unstretched', r`$\sqrt{k/m}$`],
        ['Masses move oppositely, middle spring stretched twice as much', r`$\sqrt{(k+2k')/m}$`],
        ['A free molecule translating as a whole', '0'],
      ], r`Each mode is an eigenvector of $M^{-1}K$; its eigenvalue is $\omega^2$.`),
      order('Order the steps of a normal-mode analysis.', [
        'Write the equations of motion as M x″ = −K x',
        r`Try $\mathbf x=\mathbf a\cos\omega t$`,
        r`Solve $\det(K-\omega^2M)=0$ for the frequencies`,
        'Find each mode shape a',
        'Fit the initial conditions with a sum of modes',
      ], 'Linear equations: find the modes, then superpose them.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'cm-u6-6-1',
    title: 'Degrees of Freedom',
    intro: 'Build kinetic energy in polar coordinates, then count the degrees of freedom of real systems.',
    rounds: [
      planeDial({
        prompt: r`A 2 kg particle at $r=2$ m moves outwards at $\dot r=1$ m/s. Choose $\dot\theta$ so its kinetic energy $T=\tfrac12m(\dot r^2+r^2\dot\theta^2)$ is 10 J. The arrows show the radial and sideways velocity.`,
        label: 'θ̇', unit: ' rad/s', range: [0, 3], step: 0.005, start: 2.5,
        value: (w) => 1 + 4 * w * w, target: 10, tol: 0.1,
        readout: (w) => `v_r = 1, v_θ = ${fmt(2 * w, 2)} m/s;  T = ${fmt(1 + 4 * w * w, 3)} J`,
        reveal: (w) => `You chose ${fmt(w, 3)} rad/s. 1 + 4θ̇² = 10 gives θ̇ = 1.5 rad/s.`,
        draw: (w) => [arrow([2, 0], [1, 2 * w], 0.5), arrow([2, 0], [1, 0], 0.5), arrow([2, 0], [0, 2 * w], 0.5), [[0, 0], [2, 0]]],
        dots: () => [[0, 0], [2, 0]],
        xLabel: 'x (m)', yLabel: 'y (m)',
        why: r`In polar coordinates the velocity has parts $\dot r$ and $r\dot\theta$ at right angles. Writing $T$ in generalised coordinates is the first step of every Lagrangian problem.`,
      }),
      sort('How many degrees of freedom?', ['1', '2', '6'], [
        ['A plane pendulum', 0],
        ['A bead on a fixed wire', 0],
        ['A double pendulum in a plane', 1],
        ['A particle on the surface of a sphere', 1],
        ['A free rigid body', 2],
        ['Three particles joined into a rigid triangle', 2],
      ], r`$3N$ coordinates minus independent constraints.`),
      pick('Pick every true statement about generalised coordinates.', [
        ['They can be angles', true],
        ['There are as many as there are degrees of freedom', true],
        ['They must be Cartesian lengths', false],
        ['Good choices make constraint forces disappear from the equations', true],
        ['Each system has only one valid set', false],
      ], 'Any independent set that fixes the configuration will do.'),
    ],
  },
  {
    id: 'cm-u6-6-2',
    title: 'Fermat’s Shortcut',
    intro: 'Find the path of least time across a boundary, then match variational problems to their answers.',
    rounds: [
      planeDial({
        prompt: r`Light goes from $A=(-2,1.5)$ above a boundary to $B=(2,-1.5)$ below it, where it moves at 0.75 of its upper speed. Slide the crossing point until the path obeys Snell’s law, $\sin\theta_1/\sin\theta_2=4/3$.`,
        label: 'x', range: [-1.8, 1.8], step: 0.002, start: -1,
        value: sinRatio, target: 4 / 3, tol: 0.02,
        readout: (x) => `sin θ₁ / sin θ₂ = ${fmt(sinRatio(x), 3)};  travel time ${fmt(travel(x), 4)}`,
        reveal: (x) => `You chose x = ${fmt(x, 3)}. Snell’s law holds at x ≈ 0.698, which is exactly where the travel time is smallest (≈ 5.735).`,
        draw: (x) => [[[-2, 1.5], [x, 0], [2, -1.5]], [[-4.8, 0], [4.8, 0]], [[-2, 1.5], [2, -1.5]]],
        dots: (x) => [[-2, 1.5], [2, -1.5], [x, 0]],
        xLabel: 'x', yLabel: 'y',
        why: r`Making the time $\frac{|AP|}{v_1}+\frac{|PB|}{v_2}$ stationary in the crossing point gives $\sin\theta_1/v_1=\sin\theta_2/v_2$. The straight line (dashed) is shorter but slower.`,
      }),
      match('Match each variational problem to its answer.', [
        ['Shortest path in a plane', 'A straight line'],
        ['Fastest frictionless slide between two points', 'A cycloid'],
        ['Light crossing a boundary between media', 'Snell’s law'],
        ['A hanging chain (least potential energy)', 'A catenary'],
      ], 'Each comes from an Euler–Lagrange equation for a different integrand.'),
      order('Order the derivation of the Euler–Lagrange equation.', [
        r`Perturb the path: $y\to y+\epsilon\eta$ with $\eta=0$ at the ends`,
        r`Expand $J$ to first order in $\epsilon$`,
        r`Integrate the $\eta'$ term by parts; the boundary term vanishes`,
        r`Require the first-order change to vanish for every $\eta$`,
        r`Conclude $\partial F/\partial y-\frac{d}{dx}\partial F/\partial y'=0$`,
      ], 'The fundamental lemma turns “for every η” into a pointwise equation.'),
    ],
  },
  {
    id: 'cm-u6-6-3',
    title: 'Bead on a Hoop',
    intro: 'Spin a hoop until a bead settles at 60°, then build a Lagrangian step by step.',
    rounds: [
      planeDial({
        prompt: r`A bead slides on a hoop of radius 0.1 m spinning about its vertical diameter. Choose the spin rate $\omega$ so the bead rests at $60^\circ$ from the bottom.`,
        label: 'ω', unit: ' rad/s', range: [5, 25], step: 0.01, start: 20,
        value: beadAngle, target: 60, tol: 0.5,
        readout: (w) => `equilibrium angle = ${fmt(beadAngle(w), 2)}°${w * w * 0.1 <= g ? ' (bottom is stable)' : ''}`,
        reveal: (w) => `You chose ${fmt(w, 2)} rad/s. cos θ = g/ω²R = 1/2 gives ω² = 196, ω = 14 rad/s. Below √(g/R) ≈ 9.9 rad/s the bead stays at the bottom.`,
        draw: (w) => { const t = rad(beadAngle(w)); return [circle(1), [[0, -1.6], [0, 1.6]], [[0, 0], [sin(t), -cos(t)]]]; },
        dots: (w) => { const t = rad(beadAngle(w)); return [[sin(t), -cos(t)]]; },
        xLabel: 'x (×0.1 m)', yLabel: 'y (×0.1 m)',
        why: r`$L=\tfrac12mR^2(\dot\theta^2+\omega^2\sin^2\theta)+mgR\cos\theta$. Setting $\ddot\theta=0$ gives $\sin\theta(\omega^2\cos\theta-g/R)=0$: the side equilibrium exists once $\omega^2>g/R$.`,
      }),
      order('Put the Lagrangian recipe in order.', [
        'Choose generalised coordinates',
        'Write T and V in those coordinates',
        'Form L = T − V',
        'Compute ∂L/∂q̇ and ∂L/∂q',
        'Write d/dt(∂L/∂q̇) = ∂L/∂q and solve',
      ], 'No forces of constraint appear at any step.'),
      pick('Pick every true statement about the Lagrangian method.', [
        ['It uses T − V, not T + V', true],
        ['It needs the tension in a pendulum rod as an input', false],
        ['It gives the same equations as Newton’s laws', true],
        ['A coordinate missing from L has a conserved momentum', true],
        ['It only works in Cartesian coordinates', false],
      ], 'Hamilton’s principle in any generalised coordinates reproduces Newton’s laws.'),
    ],
  },
  {
    id: 'cm-u6-6-4',
    title: 'Vertical Circle',
    intro: 'Find the speed at which a string’s tension equals the weight at the top of a loop, then sort constraints.',
    rounds: [
      planeDial({
        prompt: r`A 0.5 kg ball whirls in a vertical circle on a 0.8 m string. Choose its speed at the top so the tension there equals its weight, 4.9 N.`,
        label: 'v', unit: ' m/s', range: [0, 6], step: 0.005, start: 5.5,
        value: (v) => (0.5 * v * v) / 0.8 - 0.5 * g, target: 4.9, tol: 0.1,
        readout: (v) => { const T = (0.5 * v * v) / 0.8 - 0.5 * g; return T < 0 ? `string goes slack (needs ${fmt(-T, 2)} N more)` : `tension at top = ${fmt(T, 3)} N`; },
        reveal: (v) => `You chose ${fmt(v, 3)} m/s. T + mg = mv²/L with T = mg gives v = √(2gL) ≈ 3.96 m/s.`,
        draw: (v) => [circle(0.8), arrow([0, 0.8], [1, 0], Math.min(v / 3, 2)), [[0, 0], [0, 0.8]]],
        dots: () => [[0, 0.8], [0, 0]],
        x: [-1.9, 1.9], y: [-1, 1], xLabel: 'x (m)', yLabel: 'y (m)',
        why: r`The multiplier for the constraint $r=L$ is the tension: $T=mL\dot\theta^2-mg$ at the top. Below $\sqrt{gL}=2.8$ m/s it would be negative, so the string goes slack.`,
      }),
      sort('Is each constraint holonomic?', ['Holonomic', 'Non-holonomic'], [
        ['A pendulum’s rigid rod', 0],
        ['A bead threaded on a wire', 0],
        ['A coin rolling upright on a table, free to steer', 1],
        ['A car’s wheels that cannot slide sideways', 1],
        ['A wheel rolling along a straight rail', 0],
      ], r`Holonomic: an equation among coordinates. Rolling on a plane restricts velocities in a way that cannot be integrated.`),
      match('Match each constraint to the force it produces.', [
        ['A particle confined to a surface', 'Normal force'],
        ['A pendulum bob on a string', 'Tension'],
        ['A wheel rolling without slipping', 'Static friction'],
        ['A bead on a rotating wire', 'Sideways push from the wire'],
      ], 'Each multiplier term is the force that enforces its constraint.'),
    ],
  },
  {
    id: 'cm-u6-6-5',
    title: 'Noether’s Ledger',
    intro: 'Use conserved angular momentum to predict a spin-up, then connect symmetries to conservation laws.',
    rounds: [
      planeDial({
        prompt: r`A puck on a frictionless table is tied to a string through a hole. At $r=3$ m it turns at 1 rad/s. Pull the string in until it turns at 9 rad/s.`,
        label: 'r', unit: ' m', range: [0.5, 3], step: 0.005, start: 2.5,
        value: (rr) => 9 / (rr * rr), target: 9, tol: 0.2,
        readout: (rr) => `θ̇ = ${fmt(9 / (rr * rr), 3)} rad/s`,
        reveal: (rr) => `You chose ${fmt(rr, 3)} m. r²θ̇ is fixed at 9, so θ̇ = 9 needs r = 1 m.`,
        draw: (rr) => [circle(rr), circle(3), [[0, 0], [rr, 0]]],
        dots: (rr) => [[rr, 0], [0, 0]],
        x: [-6, 6], y: [-3.2, 3.2], xLabel: 'x (m)', yLabel: 'y (m)',
        why: r`The string pulls towards the hole, so $L$ has no $\theta$ dependence: $\theta$ is cyclic and $p_\theta=mr^2\dot\theta$ is conserved. The work done pulling the string raises the kinetic energy.`,
      }),
      match('Match each symmetry to its conserved quantity.', [
        ['Laws the same at every place', 'Linear momentum'],
        ['Laws the same in every direction', 'Angular momentum'],
        ['Laws the same at every time', 'Energy'],
      ], 'Noether’s theorem: continuous symmetry ↔ conservation law.'),
      sort('Which momentum is conserved for each Lagrangian?', [r`$p_x$`, r`$p_\theta$`, 'Neither'], [
        [r`$\tfrac12m(\dot x^2+\dot y^2)-mgy$`, 0],
        [r`$\tfrac12m(\dot r^2+r^2\dot\theta^2)+k/r$`, 1],
        [r`$\tfrac12m\dot x^2-\tfrac12kx^2$`, 2],
        [r`$\tfrac12m(\dot x^2+\dot y^2)-V(y)$`, 0],
        [r`$\tfrac12mL^2\dot\theta^2+mgL\cos\theta$`, 2],
      ], 'A coordinate absent from L (only its velocity appears) has a conserved momentum.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'cm-u7-7-1',
    title: 'Legendre Machine',
    intro: 'Find where a curve has a given slope to compute a Legendre transform, then assemble a Hamiltonian.',
    rounds: [
      dial({
        prompt: r`For $f(x)=x^4/4$, the Legendre transform at slope $s=8$ is $g(8)=8x-f(x)$, taken where $f'(x)=8$. Slide $x$ until the tangent has slope 8.`,
        label: 'x', range: [0, 3], step: 0.001, start: 2.8,
        value: (x) => x ** 3, target: 8, tol: 0.1,
        readout: (x) => `slope f′(x) = ${fmt(x ** 3, 3)};  8x − f(x) = ${fmt(8 * x - x ** 4 / 4, 3)}`,
        reveal: (x) => `You chose x = ${fmt(x, 3)}. x³ = 8 gives x = 2, so g(8) = 16 − 4 = 12. The tangent of slope 8 crosses the vertical axis at −12.`,
        plot: { x: [-0.5, 3], y: [-14, 20], xLabel: 'x', yLabel: 'f(x)', series: (x) => [curve((t) => t ** 4 / 4, -0.5, 3), curve((t) => x ** 4 / 4 + 8 * (t - x), -0.5, 3)], dots: (x) => [[x, x ** 4 / 4], [0, x ** 4 / 4 - 8 * x]], guides: [-12] },
        why: r`The Legendre transform records a convex function by the intercepts of its tangent lines: $-g(s)$ is the intercept of the tangent of slope $s$. With $L$ and $p=\partial L/\partial\dot q$, the same move gives $H$.`,
      }),
      order('Order the steps for building a Hamiltonian from a Lagrangian.', [
        'Write L(q, q̇)',
        'Define p = ∂L/∂q̇',
        'Solve for q̇ in terms of p',
        'Form H = p q̇ − L',
        'Write Hamilton’s equations q̇ = ∂H/∂p, ṗ = −∂H/∂q',
      ], 'The Legendre transform swaps q̇ for p.'),
      match('Match each Hamiltonian to its system.', [
        [r`$\dfrac{p^2}{2m}+\tfrac12kq^2$`, 'Mass on a spring'],
        [r`$\dfrac{p^2}{2mL^2}-mgL\cos\theta$`, 'Pendulum'],
        [r`$\dfrac{p_r^2}{2m}+\dfrac{p_\theta^2}{2mr^2}-\dfrac kr$`, 'Kepler problem'],
        [r`$\dfrac{p^2}{2m}$`, 'Free particle'],
      ], 'For ordinary systems H = T + V written with momenta.'),
    ],
  },
  {
    id: 'cm-u7-7-2',
    title: 'Phase Portrait',
    intro: 'Launch a pendulum so it swings to a set angle and watch its phase curve, then classify fixed points.',
    rounds: [
      dial({
        prompt: r`A pendulum with $g/L=1$ starts at the bottom with angular speed $\dot\theta_0$. Choose $\dot\theta_0$ so it swings out to $120^\circ$. The dashed curve is the separatrix.`,
        label: 'θ̇₀', range: [0.2, 2.5], step: 0.002, start: 0.5,
        value: maxAngle, target: 120, tol: 1,
        readout: (s) => (s >= 2 ? 'goes over the top: rotation' : `largest angle = ${fmt(maxAngle(s), 2)}°`),
        reveal: (s) => `You chose ${fmt(s, 3)}. ½θ̇₀² = 1 − cos 120° = 1.5 gives θ̇₀ = √3 ≈ 1.732. At θ̇₀ = 2 the curve meets the separatrix.`,
        plot: { x: [-PI, PI], y: [-2.6, 2.6], xLabel: 'θ', yLabel: 'θ̇', series: (s) => [...phaseOrbit(s), curve((t) => 2 * cos(t / 2), -PI, PI), curve((t) => -2 * cos(t / 2), -PI, PI)], dots: (s) => [[0, s]] },
        why: r`Energy $\tfrac12\dot\theta^2-\cos\theta$ is constant along each curve. Closed loops are swings; above the separatrix ($\dot\theta_0=2$) the pendulum goes round.`,
      }),
      match('Match each fixed point or curve of the pendulum’s phase portrait to its type.', [
        ['Hanging straight down at rest', 'Centre (stable)'],
        ['Balanced upside down at rest', 'Saddle (unstable)'],
        ['The curve through the saddles', 'Separatrix'],
        ['A wavy curve that never closes', 'Rotation over the top'],
      ], 'Linearise: a minimum of the potential gives a centre, a maximum a saddle.'),
      pick('Pick every true statement about phase space.', [
        ['One point fixes the whole future of the system', true],
        ['Trajectories can cross at an ordinary point', false],
        ['With time-independent H, trajectories lie on curves of constant H', true],
        ['An oscillator’s orbits are ellipses', true],
        ['Phase space has one dimension per degree of freedom', false],
      ], 'Phase space has 2n dimensions: one q and one p per degree of freedom.'),
    ],
  },
  {
    id: 'cm-u7-7-3',
    title: 'Bracket Calculator',
    intro: 'Use a Poisson bracket to find where a quantity stops growing, then evaluate brackets.',
    rounds: [
      planeDial({
        prompt: r`For $H=\tfrac12(p^2+q^2)$, a state moves clockwise around a circle. The bracket gives $\frac{d}{dt}(qp)=\{qp,H\}=p^2-q^2$. Move the state (angle $\varphi$ from the $p$-axis) until $qp$ stops growing.`,
        label: 'φ', unit: '°', range: [0, 90], step: 0.1, start: 10,
        value: (f) => cos(rad(f)) ** 2 - sin(rad(f)) ** 2, target: 0, tol: 0.05,
        readout: (f) => `q = ${fmt(2 * sin(rad(f)), 2)}, p = ${fmt(2 * cos(rad(f)), 2)};  d(qp)/dt = ${fmt(4 * (cos(rad(f)) ** 2 - sin(rad(f)) ** 2), 3)}`,
        reveal: (f) => `You chose ${fmt(f, 1)}°. p² = q² at 45°, where qp = 2 is largest.`,
        draw: (f) => { const q = 2 * sin(rad(f)), p = 2 * cos(rad(f)); return [circle(2), arrow([q, p], [p, -q], 0.35), [[0, 0], [q, p]]]; },
        dots: (f) => [[2 * sin(rad(f)), 2 * cos(rad(f))]],
        x: [-4.3, 4.3], y: [-2.3, 2.3], xLabel: 'q', yLabel: 'p',
        why: r`$\{qp,H\}=\frac{\partial(qp)}{\partial q}\frac{\partial H}{\partial p}-\frac{\partial(qp)}{\partial p}\frac{\partial H}{\partial q}=p\cdot p-q\cdot q$. The bracket gives any rate of change without solving the motion.`,
      }),
      sort('Evaluate each bracket.', ['1', '−1', '0'], [
        [r`$\{q,p\}$`, 0],
        [r`$\{p,q\}$`, 1],
        [r`$\{q,q\}$`, 2],
        [r`$\{p,p\}$`, 2],
        [r`$\{x,p_y\}$`, 2],
        [r`$\{q,p+q\}$`, 0],
        [r`$\{p,q+p\}$`, 1],
        [r`$\{H,H\}$`, 2],
      ], r`$\{q_i,p_j\}=\delta_{ij}$, antisymmetry, and linearity.`),
      pick('Pick every true statement about Poisson brackets.', [
        [r`$\dot f=\{f,H\}$ for $f$ with no explicit time dependence`, true],
        [r`$\{f,g\}=\{g,f\}$`, false],
        ['The bracket of two conserved quantities is conserved', true],
        [r`$\{L_x,L_y\}=L_z$`, true],
        ['A quantity commuting with q is conserved', false],
      ], 'Conservation means a zero bracket with H, not with q.'),
    ],
  },
  {
    id: 'cm-u7-7-4',
    title: 'Liouville Patch',
    intro: 'Watch a patch of free-particle states shear while its area stays fixed, then sort flows that keep or shrink volume.',
    rounds: [
      planeDial({
        prompt: r`Free particles ($m=1$) start with $q\in[0,0.5]$, $p\in[0,1]$. Advance time until the patch spans 3 units in $q$. Watch the area.`,
        label: 't', range: [0, 5], step: 0.01, start: 4,
        value: (t) => 0.5 + t, target: 3, tol: 0.05,
        readout: (t) => `spread in q = ${fmt(0.5 + t, 2)};  area = 0.5`,
        reveal: (t) => `You chose t = ${fmt(t, 2)}. The spread is 0.5 + t, so t = 2.5. The area stays 0.5 throughout.`,
        draw: (t) => [poly([0, 0], [0.5, 0], [0.5 + t, 1], [t, 1]), poly([0, 0], [0.5, 0], [0.5, 1], [0, 1])],
        x: [-0.3, 6.3], y: [-0.4, 1.35], xLabel: 'q', yLabel: 'p',
        why: r`$q(t)=q_0+p_0t$: faster particles get ahead, shearing the rectangle into a parallelogram with the same base and height. Hamiltonian flow is incompressible.`,
      }),
      sort('Does the flow in phase space keep volume or shrink it?', ['Keeps volume', 'Shrinks volume'], [
        ['A frictionless pendulum', 0],
        ['A planet orbiting the Sun', 0],
        ['A damped oscillator', 1],
        ['A ball falling with air drag', 1],
        ['A charged particle in a magnetic field', 0],
        ['The Lorenz weather model', 1],
      ], 'Hamiltonian systems keep volume; friction and drag make it shrink onto attractors.'),
      pick('Pick every true statement.', [
        ['Liouville’s theorem says phase-space density is constant along trajectories', true],
        ['A region’s shape stays the same', false],
        ['Attractors cannot occur in Hamiltonian systems', true],
        ['A damped oscillator’s area shrinks like e^(−2γt)', true],
        ['Volume is conserved in position space alone', false],
      ], 'Volume in the full (q, p) space is conserved; shapes stretch and fold.'),
    ],
  },
  {
    id: 'cm-u7-7-5',
    title: 'Canonical Check',
    intro: 'Rescale momentum to make a transformation canonical, then spot canonical maps and adiabatic invariants.',
    rounds: [
      planeDial({
        prompt: r`The map $Q=3q$, $P=cp$ sends the unit square (dashed) to a rectangle. Choose $c$ to make the map canonical, $\{Q,P\}=1$.`,
        label: 'c', range: [0, 1], step: 0.001, start: 0.6,
        value: (c) => 3 * c, target: 1, tol: 0.02,
        readout: (c) => `{Q, P} = ${fmt(3 * c, 3)};  rectangle area = ${fmt(3 * c, 3)}`,
        reveal: (c) => `You chose c = ${fmt(c, 3)}. {Q, P} = 3c = 1 needs c = 1/3, and then the area is preserved too.`,
        draw: (c) => [poly([0, 0], [3, 0], [3, c], [0, c]), poly([0, 0], [1, 0], [1, 1], [0, 1])],
        x: [-0.5, 3.8], y: [-0.4, 1.9], xLabel: 'Q (or q)', yLabel: 'P (or p)',
        why: r`For one degree of freedom $\{Q,P\}$ is the Jacobian determinant of the map, so canonical maps are exactly the area-preserving ones. Stretching $q$ must be paid for by squeezing $p$.`,
      }),
      sort('Is each map canonical?', ['Canonical', 'Not canonical'], [
        [r`$Q=p,\ P=-q$`, 0],
        [r`$Q=q,\ P=2p$`, 1],
        [r`$Q=2q,\ P=p/2$`, 0],
        [r`$Q=q,\ P=p+q^2$`, 0],
        [r`$Q=p,\ P=q$`, 1],
      ], r`Check $\{Q,P\}=1$. Swapping without the minus sign gives $-1$.`),
      pick('Pick every true statement about action and adiabatic invariance.', [
        ['For an oscillator, the action is E/ω', true],
        ['If ω slowly doubles, the energy doubles', true],
        ['The action is the area of the orbit divided by 2π', true],
        ['Adiabatic invariance holds for sudden changes', false],
        ['In action–angle variables the angle stays fixed', false],
      ], r`$H=\omega I$; slow changes keep $I$, so $E\propto\omega$. The angle advances at $\dot\theta=\omega$.`),
    ],
  },
];

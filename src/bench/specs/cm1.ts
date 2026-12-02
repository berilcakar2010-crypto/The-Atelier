import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { planeDial } from './laKit';
import { arrow, circle } from './mvKit';
import { orbit, rk } from './cmKit';

const r = String.raw;
const { sin, cos, tan, atan, sqrt, log, tanh, PI } = Math;
const g = 9.8;
const rad = (d: number) => (d * PI) / 180;
const deg = (x: number) => (x * 180) / PI;

/** Projectile at 20 m/s and angle θ (degrees): range and path. */
const range = (th: number) => (400 * sin(2 * rad(th))) / g;
const flight = (th: number) => curve((x) => x * tan(rad(th)) - (g * x * x) / (2 * 400 * cos(rad(th)) ** 2), 0, Math.max(range(th), 0.01));

/** Skater: body 1.5 kg·m² plus two 2 kg hands at radius r; L fixed by ω = 2 rad/s at r = 0.9 m. */
const skaterL = 2 * (1.5 + 4 * 0.81);
const skaterW = (rr: number) => skaterL / (1.5 + 4 * rr * rr);

/** Energy lost when 2 kg at 4 m/s hits 1 kg at rest with restitution e. */
const keLost = (e: number) => (16 / 3) * (1 - e * e);

/** Outer turning point for μ = k = 1, E = −1/4 and angular momentum L. */
const outerTurn = (L: number) => 2 + sqrt(Math.max(4 - 2 * L * L, 0));

/** Rutherford deflection (degrees) for head-on distance d = 30 fm and impact parameter b. */
const deflect = (b: number) => deg(2 * atan(30 / (2 * b)));

/** Growth rate of wobbles when spinning at 1 rad/s about axis 2, with I₁ = 1 and I₃ = 3. */
const growth = (I2: number) => sqrt(Math.max(((I2 - 1) * (3 - I2)) / 3, 0));

/** Gyroscope precession period (s) at spin ω for M = 0.5 kg, d = 0.1 m, I₃ = 6.25 × 10⁻⁴ kg·m². */
const precT = (w: number) => (2 * PI * 6.25e-4 * w) / (0.5 * g * 0.1);

/** Classical Mechanics benches, units 1–4. */
export const CM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'cm-u1-1-1',
    title: 'Projectile Range',
    intro: 'Aim a launcher at a target, then connect vector kinematics to its pieces.',
    rounds: [
      dial({
        prompt: r`A ball leaves level ground at 20 m/s. Set the launch angle $\theta$ so it lands on a target 30 m away. Ignore air resistance.`,
        label: 'θ', unit: '°', range: [5, 45], step: 0.05, start: 40,
        value: range, target: 30, tol: 0.5,
        readout: (th) => `range = ${fmt(range(th), 2)} m`,
        reveal: (th) => `You chose ${fmt(th, 2)}°. Exactly: sin 2θ = 30 · 9.8 / 400 = 0.735, so θ ≈ 23.65°. The complementary angle 66.35° lands in the same place.`,
        plot: { x: [0, 42], y: [0, 12], xLabel: 'x (m)', yLabel: 'y (m)', series: (th) => [flight(th)], dots: () => [[30, 0]] },
        why: r`Horizontal and vertical motions are independent. The flight time is $2v\sin\theta/g$ and the horizontal speed $v\cos\theta$, so $R=v^2\sin2\theta/g$.`,
      }),
      match('Match each term of the polar-coordinate acceleration to its meaning.', [
        [r`$\ddot r$`, 'Speeding up or slowing down along the radius'],
        [r`$-r\dot\theta^2$`, 'Centripetal acceleration towards the origin'],
        [r`$r\ddot\theta$`, 'Angular acceleration times radius'],
        [r`$2\dot r\dot\theta$`, 'Extra sideways term when the radius changes while turning'],
      ], r`$\mathbf a=(\ddot r-r\dot\theta^2)\hat{\mathbf r}+(r\ddot\theta+2\dot r\dot\theta)\hat{\boldsymbol\theta}$; the extra terms come from the turning unit vectors.`),
      pick('Pick every true statement about projectile motion without air resistance.', [
        ['The horizontal velocity stays constant', true],
        ['At the top of the path the acceleration is zero', false],
        ['Launch angles of 30° and 60° give the same range at the same speed', true],
        ['A heavier ball lands farther away', false],
        ['The acceleration is 9.8 m/s² downwards throughout', true],
      ], 'Gravity is the only force: constant downward acceleration, independent of mass. At the top only the vertical velocity is zero.'),
    ],
  },
  {
    id: 'cm-u1-1-2',
    title: 'Atwood Balance',
    intro: 'Tune a pulley system, then sort action–reaction pairs from forces that merely balance.',
    rounds: [
      dial({
        prompt: r`An Atwood machine has $m_1=2$ kg on one side. Choose $m_2$ so the masses accelerate at $1.96$ m/s² $(=g/5)$.`,
        label: 'm₂', unit: ' kg', range: [2, 6], step: 0.05, start: 5,
        value: (m2) => ((m2 - 2) * g) / (m2 + 2), target: 1.96, tol: 0.08,
        readout: (m2) => `a = ${fmt(((m2 - 2) * g) / (m2 + 2), 3)} m/s²`,
        reveal: (m2) => `You chose ${fmt(m2, 2)} kg. Exactly: (m₂ − 2)/(m₂ + 2) = 1/5 gives m₂ = 3 kg.`,
        plot: { x: [2, 6], y: [0, 5], xLabel: 'm₂ (kg)', yLabel: 'a (m/s²)', series: () => [curve((m) => ((m - 2) * g) / (m + 2), 2, 6)], dots: (m2) => [[m2, ((m2 - 2) * g) / (m2 + 2)]], guides: [1.96] },
        why: r`The net driving force is $(m_2-m_1)g$ and it accelerates the total mass $m_1+m_2$, because a taut string gives both the same acceleration.`,
      }),
      sort('A book rests on a table. Is each pair of forces a third-law pair?', ['Third-law pair', 'Not a pair'], [
        ['Earth pulls the book down; the book pulls the Earth up', 0],
        ['The table pushes the book up; the book pushes the table down', 0],
        ['The Earth pulls the book down; the table pushes the book up', 1],
        ['The book pushes the table down; the floor pushes the table up', 1],
        ['A rocket pushes exhaust back; the exhaust pushes the rocket forwards', 0],
      ], 'A third-law pair is one interaction: two forces of the same kind, on two different bodies.'),
      order('Put the steps for solving a Newton’s-law problem in order.', [
        'Isolate one body',
        'Draw every force acting on it',
        'Choose axes, ideally along the acceleration',
        'Write ΣF = ma for each component',
        'Add constraints linking bodies and solve',
      ], 'Free-body first, equations second, constraints to close the system.'),
    ],
  },
  {
    id: 'cm-u1-1-3',
    title: 'Friction Ramp',
    intro: 'Tilt a ramp until a block slips, then name the force that supplies each centripetal pull.',
    rounds: [
      dial({
        prompt: r`A block sits on a ramp with $\mu_s=0.4$. Raise the angle until it is just about to slip.`,
        label: 'θ', unit: '°', range: [0, 45], step: 0.05, start: 35,
        value: (th) => th, target: deg(atan(0.4)), tol: 0.3,
        readout: (th) => `pull down the slope: ${fmt(sin(rad(th)), 3)} mg;  maximum static friction: ${fmt(0.4 * cos(rad(th)), 3)} mg`,
        reveal: (th) => `You chose ${fmt(th, 2)}°. Slipping starts when sin θ = 0.4 cos θ, so tan θ = 0.4 and θ ≈ 21.80°.`,
        plot: { x: [0, 45], y: [0, 0.75], xLabel: 'θ (°)', yLabel: 'force / mg', series: () => [curve((t) => sin(rad(t)), 0, 45), curve((t) => 0.4 * cos(rad(t)), 0, 45)], dots: (th) => [[th, sin(rad(th))], [th, 0.4 * cos(rad(th))]] },
        why: r`Static friction grows to match the pull down the slope until it reaches $\mu_sN=\mu_smg\cos\theta$. The angle of repose satisfies $\tan\theta=\mu_s$, whatever the mass.`,
      }),
      match('Which real force supplies the centripetal force?', [
        ['A car rounding a flat bend', 'Static friction from the road'],
        ['The Moon orbiting the Earth', 'Gravity'],
        ['A stone whirled on a string', 'Tension'],
        ['A rider at the bottom of a loop', 'The normal force (minus weight)'],
      ], 'Centripetal force is a role, not a new kind of force.'),
      pick('Pick every true statement about friction.', [
        [r`Static friction can be smaller than $\mu_sN$`, true],
        ['Kinetic friction always opposes the sliding of the surfaces', true],
        ['A box at rest on a level floor with no push feels static friction', false],
        [r`For most surfaces $\mu_k<\mu_s$`, true],
        ['Friction always opposes the motion of the body', false],
      ], 'Static friction is only as large as needed. It opposes relative sliding, which is why friction drives a car or walker forwards.'),
    ],
  },
  {
    id: 'cm-u1-1-4',
    title: 'Terminal Velocity',
    intro: 'Fit a drag coefficient to a skydiver’s terminal speed, then sort linear and quadratic drag.',
    rounds: [
      dial({
        prompt: r`An 80 kg skydiver feels drag $cv^2$. Choose $c$ so that her terminal speed is 50 m/s.`,
        label: 'c', unit: ' kg/m', range: [0.1, 0.6], step: 0.002, start: 0.5,
        value: (c) => sqrt((80 * g) / c), target: 50, tol: 1,
        readout: (c) => `terminal speed = ${fmt(sqrt((80 * g) / c), 2)} m/s`,
        reveal: (c) => `You chose c = ${fmt(c, 3)}. At terminal speed cv² = mg, so c = 784/2500 = 0.3136 kg/m.`,
        plot: { x: [0, 25], y: [0, 100], xLabel: 't (s)', yLabel: 'v (m/s)', series: (c) => { const vt = sqrt((80 * g) / c); return [curve((t) => vt * tanh((g * t) / vt), 0, 25)]; }, guides: [50] },
        why: r`With quadratic drag, $v(t)=v_t\tanh(gt/v_t)$ and $v_t=\sqrt{mg/c}$. The curve flattens as drag approaches the weight.`,
      }),
      sort('Is drag on each object closer to linear (∝ v) or quadratic (∝ v²)?', ['Linear', 'Quadratic'], [
        ['A bacterium swimming', 0],
        ['A tiny oil drop falling in air (Millikan’s experiment)', 0],
        ['A skydiver', 1],
        ['A car at motorway speed', 1],
        ['A thrown baseball', 1],
        ['A grain of pollen settling in still air', 0],
      ], 'Small, slow objects in viscous fluids feel linear drag; large, fast ones push fluid aside and feel quadratic drag.'),
      order('Order the stages of a skydive from the moment of jumping.', [
        'Speed rises with acceleration close to g',
        'Drag grows and the acceleration shrinks',
        'Drag balances weight at terminal speed',
        'The parachute opens and drag exceeds weight',
        'A new, lower terminal speed is reached',
      ], 'Net force = weight − drag at every stage; terminal speed is where it vanishes.'),
    ],
  },
  {
    id: 'cm-u1-1-5',
    title: 'Rotating Frames',
    intro: 'Place a Foucault pendulum on the globe, then match the fictitious forces to their effects.',
    rounds: [
      dial({
        prompt: r`A Foucault pendulum’s swing plane turns once in $T=23.93/\sin\lambda$ hours at latitude $\lambda$. Find the latitude where the turn takes 32 hours.`,
        label: 'λ', unit: '°', range: [10, 90], step: 0.05, start: 80,
        value: (l) => 23.93 / sin(rad(l)), target: 32, tol: 0.3,
        readout: (l) => `T = ${fmt(23.93 / sin(rad(l)), 2)} h`,
        reveal: (l) => `You chose ${fmt(l, 2)}°. sin λ = 23.93/32 gives λ ≈ 48.40°, close to Paris (48.85°), where Foucault showed it in 1851.`,
        plot: { x: [10, 90], y: [20, 140], xLabel: 'latitude (°)', yLabel: 'T (h)', series: () => [curve((l) => 23.93 / sin(rad(l)), 10, 90)], dots: (l) => [[l, 23.93 / sin(rad(l))]], guides: [32] },
        why: r`Only the component $\Omega\sin\lambda$ of the Earth’s rotation about the local vertical turns the swing plane. At the pole it takes one sidereal day; at the equator it never turns.`,
      }),
      match('Match each fictitious force to what it does.', [
        ['Centrifugal force', 'Points outwards from the rotation axis'],
        ['Coriolis force', 'Deflects moving bodies sideways'],
        [r`Force $-m\mathbf A$ in an accelerating car`, 'Pushes you back into the seat'],
        ['Euler force', 'Appears when the rotation rate changes'],
      ], r`In a rotating frame: $-m\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)$, $-2m\boldsymbol\Omega\times\mathbf v$ and $-m\dot{\boldsymbol\Omega}\times\mathbf r$.`),
      pick('Pick every true statement about the Coriolis force on Earth.', [
        ['In the northern hemisphere it deflects moving bodies to the right', true],
        ['It acts on bodies at rest relative to the ground', false],
        ['It shapes the rotation of large storms', true],
        ['It decides which way a bathroom sink drains', false],
        ['It is zero for motion parallel to the rotation axis', true],
      ], r`$-2m\boldsymbol\Omega\times\mathbf v$ needs motion across the axis. For a sink it is tiny compared with leftover swirls in the water.`),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'cm-u2-2-1',
    title: 'Rocket Burn',
    intro: 'Size a rocket with Tsiolkovsky’s equation, then judge how impulse protects people.',
    rounds: [
      dial({
        prompt: r`Exhaust leaves at $u=3$ km/s. Choose the mass ratio $m_0/m_f$ so the rocket gains $\Delta v=9$ km/s, roughly what reaching low orbit costs.`,
        label: 'm₀/m_f', range: [1, 30], step: 0.05, start: 5,
        value: (R) => 3 * log(R), target: 9, tol: 0.1,
        readout: (R) => `Δv = ${fmt(3 * log(R), 3)} km/s`,
        reveal: (R) => `You chose ${fmt(R, 2)}. ln(m₀/m_f) = 3 gives m₀/m_f = e³ ≈ 20.1: about 95% of the launch mass must be propellant.`,
        plot: { x: [1, 30], y: [0, 11], xLabel: 'm₀/m_f', yLabel: 'Δv (km/s)', series: () => [curve((R) => 3 * log(R), 1, 30)], dots: (R) => [[R, 3 * log(R)]], guides: [9] },
        why: r`Momentum conservation for each bit of exhaust gives $m\,dv=-u\,dm$, so $\Delta v=u\ln(m_0/m_f)$. The logarithm is why rockets use stages.`,
      }),
      sort('Does each design lower the peak force in a collision?', ['Lowers peak force', 'Does not'], [
        ['An airbag', 0],
        ['A car’s crumple zone', 0],
        ['A rigid steel bumper', 1],
        ['Bending your knees when you land', 0],
        ['Catching a ball with stiff, locked arms', 1],
      ], r`The impulse $\Delta p$ is fixed; spreading it over a longer time $\Delta t$ lowers the average force $F=\Delta p/\Delta t$.`),
      pick('Pick every true statement about the centre of mass.', [
        ['With no external force it moves at constant velocity', true],
        ['It must lie inside the body', false],
        ['Internal forces cannot change its motion', true],
        ['After a firework explodes in mid-air, it keeps following the original parabola', true],
        ['It is always at the heaviest part of the body', false],
      ], r`$M\ddot{\mathbf R}=\mathbf F_{\text{ext}}$; internal forces cancel in pairs. A ring’s centre of mass is in the empty middle.`),
    ],
  },
  {
    id: 'cm-u2-2-2',
    title: 'Spring Launcher',
    intro: 'Load a spring to launch a ball at a set speed, then decide the sign of work in everyday cases.',
    rounds: [
      dial({
        prompt: r`A spring with $k=200$ N/m launches a 50 g ball from a frictionless track. How far must you compress it for a launch speed of 5 m/s?`,
        label: 'x', unit: ' cm', range: [0, 15], step: 0.05, start: 12,
        value: (x) => (x / 100) * sqrt(200 / 0.05), target: 5, tol: 0.15,
        readout: (x) => `stored energy ${fmt(100 * (x / 100) ** 2, 3)} J → speed ${fmt((x / 100) * sqrt(4000), 3)} m/s`,
        reveal: (x) => `You chose ${fmt(x, 2)} cm. ½kx² = ½mv² gives x = v√(m/k) ≈ 7.91 cm.`,
        plot: { x: [0, 15], y: [0, 10], xLabel: 'compression (cm)', yLabel: 'v (m/s)', series: () => [curve((x) => (x / 100) * sqrt(4000), 0, 15)], dots: (x) => [[x, (x / 100) * sqrt(4000)]], guides: [5] },
        why: r`The spring does work $\tfrac12kx^2$ on the ball, all of which becomes kinetic energy: speed is proportional to compression.`,
      }),
      sort('Is the work done by the named force positive, negative or zero?', ['Positive', 'Negative', 'Zero'], [
        ['Gravity on a falling apple', 0],
        ['Friction on a sliding, slowing box', 1],
        ['The string’s tension on a stone in uniform circular motion', 2],
        ['Your hand lifting a book upwards', 0],
        ['Gravity on a ball thrown upwards, while it rises', 1],
        ['The normal force on a box sliding along a level floor', 2],
      ], r`$W=\int\mathbf F\cdot d\mathbf s$: positive along the motion, negative against it, zero when perpendicular.`),
      pick('Pick every true statement.', [
        ['The net work on a body equals its change in kinetic energy', true],
        ['A force perpendicular to the velocity changes the speed', false],
        ['Power is the rate of doing work, F·v', true],
        ['Holding a heavy box still does mechanical work on it', false],
        ['Doubling the speed quadruples the kinetic energy', true],
      ], 'Work–energy theorem: W_net = ΔK. Holding still tires muscles but does no work on the box.'),
    ],
  },
  {
    id: 'cm-u2-2-3',
    title: 'Loop the Loop',
    intro: 'Find the lowest starting height that carries a cart round a loop, then read a potential-energy diagram.',
    rounds: [
      planeDial({
        prompt: r`A frictionless cart starts from rest at height $h$ and enters a loop of radius 5 m. Set $h$ so it **just** makes the top, where $v^2=gR$. The dial reads $v_{\text{top}}^2/gR$.`,
        label: 'h', unit: ' m', range: [8, 20], step: 0.05, start: 18,
        value: (h) => (2 * (h - 10)) / 5, target: 1, tol: 0.05,
        readout: (h) => `v²_top / gR = ${fmt((2 * (h - 10)) / 5, 3)}`,
        reveal: (h) => `You chose ${fmt(h, 2)} m. Energy: g(h − 2R) = ½gR, so h = 2.5R = 12.5 m.`,
        draw: (h) => [circle(5, 0, 5), [[-20, h], [20, h]], [[-20, 0], [20, 0]]],
        dots: () => [[0, 10]],
        x: [-22, 22], y: [-1, 22], xLabel: 'x (m)', yLabel: 'height (m)',
        why: r`At the top the track pushes down (or not at all), so gravity alone must at least supply $mv^2/R$: $v^2\ge gR$. Energy conservation from height $h$ gives $v^2=2g(h-2R)$. The dashed line marks the starting height.`,
      }),
      sort('Is each force conservative?', ['Conservative', 'Non-conservative'], [
        ['Gravity', 0],
        ['An ideal spring', 0],
        ['Kinetic friction', 1],
        ['Air drag', 1],
        ['The electrostatic force between charges', 0],
        ['A push from your hand that follows a set route', 1],
      ], r`A force is conservative if the work around every closed path is zero (equivalently $\nabla\times\mathbf F=\mathbf 0$ on a simply connected region).`),
      match('Match each feature of a potential-energy graph to its meaning.', [
        ['A minimum of U', 'Stable equilibrium'],
        ['A maximum of U', 'Unstable equilibrium'],
        ['Where the energy line meets U', 'Turning point'],
        ['Where U lies above the energy line', 'Forbidden region'],
      ], r`$F=-dU/dx$ and $K=E-U\ge0$.`),
    ],
  },
  {
    id: 'cm-u2-2-4',
    title: 'Spinning Skater',
    intro: 'Pull in a skater’s arms to reach a target spin, then sort what does and does not change.',
    rounds: [
      dial({
        prompt: r`A skater (body $1.5$ kg·m², two 2 kg hands) spins at 2 rad/s with hands at 0.9 m. How far in must she pull her hands to spin at 5 rad/s?`,
        label: 'r', unit: ' m', range: [0.1, 0.9], step: 0.002, start: 0.8,
        value: skaterW, target: 5, tol: 0.1,
        readout: (rr) => `I = ${fmt(1.5 + 4 * rr * rr, 3)} kg·m² → ω = ${fmt(skaterW(rr), 3)} rad/s`,
        reveal: (rr) => `You chose ${fmt(rr, 3)} m. L = 2 × 4.74 = 9.48 kg·m²/s; ω = 5 needs I = 1.896, so r ≈ 0.315 m.`,
        plot: { x: [0.1, 0.9], y: [0, 6.5], xLabel: 'hand radius (m)', yLabel: 'ω (rad/s)', series: () => [curve(skaterW, 0.1, 0.9)], dots: (rr) => [[rr, skaterW(rr)]], guides: [5] },
        why: r`No external torque about the vertical axis, so $L=I\omega$ is conserved. Kinetic energy $L^2/2I$ rises; her arm muscles supply the extra work.`,
      }),
      sort('When the skater pulls in her arms, does each quantity increase, decrease or stay the same?', ['Increases', 'Decreases', 'Stays the same'], [
        ['Angular velocity', 0],
        ['Moment of inertia', 1],
        ['Angular momentum', 2],
        ['Rotational kinetic energy', 0],
        ['Her mass', 2],
      ], r`$L=I\omega$ fixed; $K=L^2/2I$ grows as $I$ shrinks.`),
      pick('Pick every true statement about torque and angular momentum.', [
        [r`$\boldsymbol\tau=d\mathbf L/dt$`, true],
        ['A force through the pivot exerts no torque about it', true],
        ['A particle moving in a straight line has zero angular momentum about every point', false],
        ['Angular momentum depends on the choice of origin', true],
        ['Torque has the same units as energy, so it is energy', false],
      ], r`$\mathbf L=\mathbf r\times\mathbf p$ depends on the origin; a straight-line path has $L=mvb$ about a point at distance $b$.`),
    ],
  },
  {
    id: 'cm-u2-2-5',
    title: 'Collision Lab',
    intro: 'Tune the bounciness of a collision to a measured energy loss, then classify collisions.',
    rounds: [
      dial({
        prompt: r`A 2 kg cart at 4 m/s hits a 1 kg cart at rest. Set the coefficient of restitution $e$ so that exactly 2 J of kinetic energy is lost.`,
        label: 'e', range: [0, 1], step: 0.005, start: 0.2,
        value: keLost, target: 2, tol: 0.1,
        readout: (e) => `after: ${fmt(((2 - e) * 4) / 3, 2)} and ${fmt(((1 + e) * 8) / 3, 2)} m/s;  lost ${fmt(keLost(e), 3)} J`,
        reveal: (e) => `You chose e = ${fmt(e, 3)}. Loss = ½μu²(1 − e²) = (16/3)(1 − e²) = 2 gives e ≈ 0.791.`,
        plot: { x: [0, 1], y: [0, 6], xLabel: 'e', yLabel: 'KE lost (J)', series: () => [curve(keLost, 0, 1)], dots: (e) => [[e, keLost(e)]], guides: [2] },
        why: r`Momentum is conserved whatever $e$ is. In the centre-of-mass frame the relative speed is scaled by $e$, so the kinetic energy of relative motion, $\tfrac12\mu u^2$, is scaled by $e^2$.`,
      }),
      sort('Classify each collision.', ['Elastic (KE kept)', 'Inelastic', 'Perfectly inelastic (stick together)'], [
        ['Two ideal billiard balls', 0],
        ['A bullet embedding in a block', 2],
        ['A tennis ball bouncing to half its drop height', 1],
        ['Two railway wagons coupling', 2],
        ['A gas molecule bouncing off a wall (on average)', 0],
        ['A car crash where the cars bounce apart', 1],
      ], r`Momentum is conserved in all three; kinetic energy only in the elastic case. Sticking together loses the most energy allowed by momentum conservation.`),
      order('Order the steps for finding a bullet’s speed with a ballistic pendulum.', [
        'Measure how high the block swings',
        'Use energy conservation to find the block’s speed just after impact',
        'Use momentum conservation in the impact to relate that speed to the bullet’s speed',
        'Solve for the bullet’s speed',
      ], 'Energy is not conserved in the impact, but momentum is; after the impact, energy is conserved in the swing.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'cm-u3-3-1',
    title: 'Barycentre',
    intro: 'Balance a binary star about its centre of mass, then compute reduced masses.',
    rounds: [
      planeDial({
        prompt: r`Two stars 10 AU apart: star A has $2M_\odot$. Choose star B’s mass so that the barycentre is 4 AU from A. Both stars orbit the barycentre (the origin).`,
        label: 'm_B', unit: ' M☉', range: [0.1, 4], step: 0.005, start: 3.5,
        value: (m) => (10 * m) / (2 + m), target: 4, tol: 0.05,
        readout: (m) => `A orbits at ${fmt((10 * m) / (2 + m), 3)} AU, B at ${fmt(20 / (2 + m), 3)} AU`,
        reveal: (m) => `You chose ${fmt(m, 3)} M☉. 10m/(2 + m) = 4 gives m = 4/3 ≈ 1.333 M☉.`,
        draw: (m) => [circle((10 * m) / (2 + m)), circle(20 / (2 + m)), [[-(10 * m) / (2 + m), 0], [20 / (2 + m), 0]]],
        dots: (m) => [[-(10 * m) / (2 + m), 0], [20 / (2 + m), 0], [0, 0]],
        x: [-12, 12], y: [-6.3, 6.3], xLabel: 'x (AU)', yLabel: 'y (AU)',
        why: r`The barycentre divides the separation in inverse ratio to the masses: $r_A/r_B=m_B/m_A$. The stars stay on opposite sides and share one period.`,
      }),
      match('Match each pair of masses to its reduced mass.', [
        ['1 kg and 1 kg', '0.5 kg'],
        ['2 kg and 3 kg', '1.2 kg'],
        ['2 kg and 2 kg', '1 kg'],
        [r`1 kg and $10^6$ kg`, 'just under 1 kg'],
      ], r`$\mu=m_1m_2/(m_1+m_2)$, never more than the smaller mass.`),
      pick('Pick every true statement about central forces.', [
        ['Angular momentum about the centre is conserved', true],
        ['The motion stays in a plane', true],
        ['Equal areas in equal times needs an inverse-square force', false],
        ['The orbit must be an ellipse', false],
        ['Reducing two bodies to one uses the reduced mass', true],
      ], 'Planarity and equal areas come from zero torque alone; ellipses need 1/r².'),
    ],
  },
  {
    id: 'cm-u3-3-2',
    title: 'Effective Potential',
    intro: 'Shape an orbit’s turning points with angular momentum, then classify orbits by energy.',
    rounds: [
      dial({
        prompt: r`With $\mu=k=1$ and energy $E=-0.25$ (dashed line), choose $L$ so that the outer turning point is at $r=3$.`,
        label: 'L', range: [0.3, 1.4], step: 0.002, start: 0.6,
        value: outerTurn, target: 3, tol: 0.05,
        readout: (L) => `turning points r = ${fmt(4 - outerTurn(L), 3)} and ${fmt(outerTurn(L), 3)}`,
        reveal: (L) => `You chose L = ${fmt(L, 3)}. −1/4 = L²/18 − 1/3 gives L² = 1.5, L ≈ 1.225; the inner turning point is then r = 1.`,
        plot: { x: [0.2, 6], y: [-1, 0.6], xLabel: 'r', yLabel: 'U_eff', series: (L) => [curve((x) => (L * L) / (2 * x * x) - 1 / x, 0.2, 6, 240), curve((x) => -1 / x, 0.2, 6)], dots: (L) => [[outerTurn(L), -0.25], [4 - outerTurn(L), -0.25]], guides: [-0.25, 0] },
        why: r`Turning points solve $E=U_{\text{eff}}(r)$: here $r^2-4r+2L^2=0$. More angular momentum raises the barrier, squeezing the turning points together until they meet at the circular orbit.`,
      }),
      match(r`Match the energy (in $U=-k/r$) to the orbit.`, [
        [r`$E$ at the minimum of $U_{\text{eff}}$`, 'Circle'],
        [r`$U_{\text{eff,min}}<E<0$`, 'Ellipse'],
        [r`$E=0$`, 'Parabola'],
        [r`$E>0$`, 'Hyperbola'],
      ], 'Energy sets whether the orbit is bound and how stretched it is.'),
      pick('Pick every true statement about the centrifugal barrier.', [
        [r`It is the term $L^2/2\mu r^2$`, true],
        ['It is a real force from outside the system', false],
        ['It keeps a particle with L ≠ 0 from reaching r = 0 in a 1/r potential', true],
        ['It vanishes for head-on motion (L = 0)', true],
        ['It makes every orbit circular', false],
      ], 'It is kinetic energy of sideways motion, written as a function of r through conserved L.'),
    ],
  },
  {
    id: 'cm-u3-3-3',
    title: 'Kepler’s Third Law',
    intro: 'Place a planet on the orbit that gives a two-year year, then tie each Kepler law to its physics.',
    rounds: [
      planeDial({
        prompt: r`Around the Sun, $T^2=a^3$ in years and AU. Set the semi-major axis of the new planet’s orbit (solid) so its year lasts 2 Earth years. The dashed circle is the Earth’s orbit.`,
        label: 'a', unit: ' AU', range: [0.3, 4], step: 0.002, start: 3,
        value: (a) => a ** 1.5, target: 2, tol: 0.03,
        readout: (a) => `T = ${fmt(a ** 1.5, 3)} years`,
        reveal: (a) => `You chose ${fmt(a, 3)} AU. a = 2^(2/3) ≈ 1.587 AU, between the orbits of Mars (1.52) and the asteroid belt.`,
        draw: (a) => [circle(a, -0.3 * a, 0).map(([x, y]) => [x, y * sqrt(1 - 0.09)] as [number, number]), circle(1)],
        dots: () => [[0, 0]],
        x: [-8.5, 8.5], y: [-4.5, 4.5], xLabel: 'x (AU)', yLabel: 'y (AU)',
        why: r`For a circle, gravity supplies the centripetal force: $GM/a^2=4\pi^2a/T^2$, giving $T^2\propto a^3$. The same holds for ellipses with $a$ the semi-major axis; the orbit drawn has $e=0.3$ with the Sun at a focus.`,
      }),
      match('Match each of Kepler’s laws to the physics behind it.', [
        ['Orbits are ellipses with the Sun at a focus', r`The $1/r^2$ force law`],
        ['Equal areas in equal times', 'Conservation of angular momentum'],
        [r`$T^2\propto a^3$`, 'Balancing gravity against centripetal acceleration'],
      ], 'Newton derived all three from F = ma and universal gravitation.'),
      pick('Pick every true statement about an elliptical orbit.', [
        ['The planet is fastest at perihelion', true],
        ['The energy depends only on the semi-major axis', true],
        ['The Sun is at the centre of the ellipse', false],
        [r`$r_pv_p=r_av_a$`, true],
        ['A more eccentric orbit with the same a has a longer period', false],
      ], r`$E=-k/2a$ and $T\propto a^{3/2}$ ignore $e$; angular momentum links speeds at the ends.`),
    ],
  },
  {
    id: 'cm-u3-3-4',
    title: 'Rutherford Scattering',
    intro: 'Aim an alpha particle at a nucleus to hit a chosen angle, then decide which launches escape the Earth.',
    rounds: [
      planeDial({
        prompt: r`An alpha particle approaches a gold nucleus (at the origin) with head-on distance $d=k/E=30$ fm. Set the impact parameter $b$ so it is deflected by $60^\circ$.`,
        label: 'b', unit: ' fm', range: [2, 80], step: 0.05, start: 60,
        value: deflect, target: 60, tol: 1,
        readout: (b) => `deflection Θ = ${fmt(deflect(b), 2)}°`,
        reveal: (b) => `You chose b = ${fmt(b, 2)} fm. tan(Θ/2) = d/2b gives b = 15/tan 30° ≈ 25.98 fm.`,
        draw: (b) => [orbit((x, y) => { const r3 = Math.hypot(x, y) ** 3; return [(15 * x) / r3, (15 * y) / r3]; }, [-250, b], [1, 0], 500, 1500), [[-250, b], [250, b]]],
        dots: () => [[0, 0]],
        x: [-140, 140], y: [-20, 130], xLabel: 'x (fm)', yLabel: 'y (fm)',
        why: r`Energy and angular momentum fix a hyperbola; its asymptotes meet at angle $\Theta$ with $\tan(\Theta/2)=k/2Eb$. The dashed line is the undeflected path. Halving $b$ roughly doubles a small deflection.`,
      }),
      sort(r`Launched from the Earth’s surface (no air, $v_{\text{esc}}=11.19$ km/s), does the projectile escape?`, ['Escapes', 'Falls back or orbits'], [
        ['8 km/s horizontally', 1],
        ['11.0 km/s straight up', 1],
        ['11.5 km/s at 45°', 0],
        ['15 km/s horizontally', 0],
        ['10 km/s straight up', 1],
      ], 'Escape depends on the speed alone: E ≥ 0 when v ≥ √(2GM/R).'),
      pick('Pick every conclusion that follows from Rutherford’s scattering results.', [
        ['The positive charge of the atom sits in a tiny nucleus', true],
        ['Most of the atom is empty space', true],
        ['Electrons are stationary', false],
        ['The nucleus holds nearly all the mass', true],
        ['Gold atoms are hard spheres in contact', false],
      ], 'Rare large-angle scattering needs an intense, concentrated field: a small, heavy, charged nucleus.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'cm-u4-4-1',
    title: 'Rolling Wheel',
    intro: 'Find the point on a rolling rim moving at one and a half times the axle speed, then rank speeds around the wheel.',
    rounds: [
      planeDial({
        prompt: r`A wheel rolls to the right without slipping. Move the marked point round the rim (angle $\varphi$ from the contact point, measured at the centre) until it moves at $1.5\,v_{\text{cm}}$.`,
        label: 'φ', unit: '°', range: [0, 180], step: 0.1, start: 170,
        value: (p) => 2 * sin(rad(p) / 2), target: 1.5, tol: 0.03,
        readout: (p) => `speed = ${fmt(2 * sin(rad(p) / 2), 3)} v_cm`,
        reveal: (p) => `You chose ${fmt(p, 1)}°. The point turns about the contact point at distance 2R sin(φ/2), so 2 sin(φ/2) = 1.5 gives φ ≈ 97.2°.`,
        draw: (p) => {
          const P: [number, number] = [sin(rad(p)), -cos(rad(p))];
          return [arrow(P, [1 - cos(rad(p)), -sin(rad(p))], 1), circle(1), [[-4.8, -1], [4.8, -1]], [[0, -1], P]];
        },
        dots: (p) => [[sin(rad(p)), -cos(rad(p))], [0, 0]],
        xLabel: 'x', yLabel: 'y',
        why: r`$\mathbf v=\mathbf v_{\text{cm}}+\boldsymbol\omega\times\mathbf r$. Every point moves perpendicular to the line from the contact point, at a speed proportional to its distance from it.`,
      }),
      match('Match each point of a wheel rolling at speed v to its speed.', [
        ['Contact point', '0'],
        ['Centre', 'v'],
        ['Front point level with the axle', '√2 v'],
        ['Top of the rim', '2v'],
      ], 'The wheel rotates instantaneously about the contact point.'),
      pick('Pick every true statement about angular velocity.', [
        ['It is a vector along the rotation axis', true],
        ['Angular velocities about a common point add as vectors', true],
        ['Finite rotations commute', false],
        ['Every point of a rigid body has the same angular velocity', true],
        ['Points farther from the axis have larger angular velocity', false],
      ], r`One $\boldsymbol\omega$ per rigid body; linear speed $\omega r_\perp$ grows with distance.`),
    ],
  },
  {
    id: 'cm-u4-4-2',
    title: 'Inertia Race',
    intro: 'Design an object that reaches a set speed at the foot of a slope, then match bodies to their moments of inertia.',
    rounds: [
      dial({
        prompt: r`An object rolls without slipping from rest down a slope 2 m high. Choose its shape factor $\beta=I/MR^2$ so it reaches the bottom at 5 m/s. Dots mark a sphere (0.4), a disc (0.5) and a hoop (1).`,
        label: 'β', range: [0, 1.2], step: 0.002, start: 1,
        value: (b) => sqrt((2 * g * 2) / (1 + b)), target: 5, tol: 0.05,
        readout: (b) => `speed at bottom = ${fmt(sqrt(39.2 / (1 + b)), 3)} m/s`,
        reveal: (b) => `You chose β = ${fmt(b, 3)}. 25 = 39.2/(1 + β) gives β = 0.568, between a disc and a hoop: a thick-walled cylinder would do.`,
        plot: { x: [0, 1.2], y: [3.5, 6.5], xLabel: 'β = I/MR²', yLabel: 'v (m/s)', series: () => [curve((b) => sqrt(39.2 / (1 + b)), 0, 1.2)], dots: (b) => [[b, sqrt(39.2 / (1 + b))], [0.4, sqrt(39.2 / 1.4)], [0.5, sqrt(39.2 / 1.5)], [1, sqrt(39.2 / 2)]], guides: [5] },
        why: r`$Mgh=\tfrac12Mv^2(1+\beta)$. The mass and radius cancel; only how the mass is spread matters. More mass far from the axis means more energy locked in rotation.`,
      }),
      match('Match each body to its moment of inertia about the stated axis.', [
        ['Thin rod about its centre', r`$ML^2/12$`],
        ['Thin rod about one end', r`$ML^2/3$`],
        ['Solid disc about its axis', r`$MR^2/2$`],
        ['Solid sphere about a diameter', r`$2MR^2/5$`],
        ['Hoop about its axis', r`$MR^2$`],
      ], r`$I=\sum mr_\perp^2$; the parallel-axis theorem links centre and end: $ML^2/12+M(L/2)^2=ML^2/3$.`),
      pick('Pick every true statement about the inertia tensor.', [
        ['It is symmetric', true],
        ['It always has three perpendicular principal axes', true],
        ['L is parallel to ω for every axis of a dumbbell', false],
        ['A symmetry axis of a body is a principal axis', true],
        ['Its eigenvalues can be negative', false],
      ], r`A real symmetric matrix has real eigenvalues and orthogonal eigenvectors; here the eigenvalues are sums of $mr_\perp^2\ge0$.`),
    ],
  },
  {
    id: 'cm-u4-4-3',
    title: 'Tennis Racket',
    intro: 'Tune a body’s middle moment to set how fast it flips, then sort stable and unstable spins.',
    rounds: [
      dial({
        prompt: r`A body with $I_1=1$ and $I_3=3$ spins at 1 rad/s about axis 2. Choose $I_2$ so small wobbles grow at $\lambda=0.5$ s⁻¹. The plot shows $\omega_2(t)$ from Euler’s equations, starting with a tiny wobble.`,
        label: 'I₂', range: [1, 3], step: 0.005, start: 2,
        value: growth, target: 0.5, tol: 0.02,
        readout: (I2) => `λ = ${fmt(growth(I2), 3)} s⁻¹`,
        reveal: (I2) => `You chose I₂ = ${fmt(I2, 3)}. (I₂ − 1)(3 − I₂)/3 = 0.25 gives I₂ = 1.5 or 2.5. The middle value 2 flips fastest.`,
        plot: {
          x: [0, 40], y: [-1.2, 1.2], xLabel: 't (s)', yLabel: 'ω₂ (rad/s)',
          series: (I2) => {
            const path = rk(([a, b, c]) => [((I2 - 3) * b * c) / 1, ((3 - 1) * c * a) / I2, ((1 - I2) * a * b) / 3], [0.01, 1, 0.01], 40, 800);
            return [path.map((y, i) => [(i * 40) / 800, y[1]] as [number, number])];
          },
          guides: [0],
        },
        why: r`Linearising Euler’s equations about spin on axis 2 gives $\ddot\omega_1=\frac{(I_2-I_1)(I_3-I_2)}{I_1I_3}\omega^2\omega_1$, positive when $I_2$ is the middle moment: exponential growth, then a full flip.`,
      }),
      sort(r`A rigid body with principal moments $(I_1,I_2,I_3)=(1,2,3)$ spins freely. Is each spin stable?`, ['Stable', 'Unstable'], [
        ['About the axis with moment 1', 0],
        ['About the axis with moment 2', 1],
        ['About the axis with moment 3', 0],
        ['A book spun about its middle-length axis', 1],
        ['A coin spun about its symmetry axis (largest moment)', 0],
      ], 'Largest and smallest axes are stable for a rigid body; the intermediate axis is not.'),
      order('Order what happened to Explorer 1 (1958).', [
        'It was spun about its long axis, the axis of least inertia',
        'Its flexible antennas flexed and dissipated energy',
        'At fixed L, losing energy pushed it towards the axis of greatest inertia',
        'It ended up tumbling end over end',
      ], r`At fixed $L$, $E=L^2/2I$ is smallest for the largest $I$; dissipation drives a non-rigid body there.`),
    ],
  },
  {
    id: 'cm-u4-4-4',
    title: 'Gyroscope',
    intro: 'Spin a gyroscope fast enough for a two-second precession, then match the motions of tops.',
    rounds: [
      dial({
        prompt: r`A 0.5 kg disc gyroscope ($I_3=6.25\times10^{-4}$ kg·m²) is supported 10 cm from its centre. Choose the spin $\omega_3$ so it precesses once every 2 s.`,
        label: 'ω₃', unit: ' rad/s', range: [50, 500], step: 0.5, start: 100,
        value: precT, target: 2, tol: 0.03,
        readout: (w) => `precession: Ω = ${fmt((2 * PI) / precT(w), 3)} rad/s, one turn per ${fmt(precT(w), 3)} s`,
        reveal: (w) => `You chose ${fmt(w, 1)} rad/s. Ω = π rad/s needs ω₃ = Mgd/(I₃Ω) = 0.49/(6.25×10⁻⁴ π) ≈ 249.6 rad/s.`,
        plot: { x: [50, 500], y: [0, 4.2], xLabel: 'ω₃ (rad/s)', yLabel: 'precession period (s)', series: () => [curve(precT, 50, 500)], dots: (w) => [[w, precT(w)]], guides: [2] },
        why: r`Torque $Mgd$ turns $L=I_3\omega_3$ sideways at rate $\Omega=Mgd/I_3\omega_3$, so the precession period grows in proportion to the spin.`,
      }),
      match('Match each motion of a spinning body to its description.', [
        ['Precession', 'The spin axis sweeps slowly round the vertical'],
        ['Nutation', 'The spin axis nods up and down while precessing'],
        ['A sleeping top', 'Spins upright without precessing'],
        ['Torque-free precession', r`The axis circles a fixed $\mathbf L$ with no torque`],
      ], 'All four come from how L and the body axis move relative to each other.'),
      pick('Pick every true statement about a fast top.', [
        ['Spinning it faster makes it precess more slowly', true],
        ['Gravity exerts no torque on a spinning top', false],
        ['The gravitational torque is perpendicular to L', true],
        ['Below a critical spin, the upright position becomes unstable', true],
        ['Precession needs friction at the tip', false],
      ], r`$\Omega_p=Mgd/I_3\omega_3$; a sleeping top needs $I_3^2\omega_3^2>4I_1Mgd$.`),
    ],
  },
];


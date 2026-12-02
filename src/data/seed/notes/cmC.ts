import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Classical Mechanics Units 5 and 6: oscillations and Lagrangian mechanics. Take g = 9.8 m/s². */
export const cmC: NoteSpec[] = [
  {
    id: 'cm-u5-5-1',
    title: 'Simple Harmonic Motion',
    core: r`A restoring force proportional to displacement, $F=-kx$, gives $m\ddot x=-kx$. The solution is **simple harmonic motion**:
$$x(t)=A\cos(\omega t+\phi),\qquad \omega=\sqrt{k/m},\qquad T=\frac{2\pi}{\omega}.$$
- The amplitude $A$ and phase $\phi$ come from the initial conditions: $A=\sqrt{x_0^2+(v_0/\omega)^2}$.
- The period does **not** depend on the amplitude.
- Energy sloshes between kinetic and potential, with constant total $E=\tfrac12kA^2$.
- Maximum speed $v_{\max}=A\omega$, at the centre. At position $x$, $v=\omega\sqrt{A^2-x^2}$.

**Why it is everywhere.** Near a minimum $x_0$ of any smooth potential, $U\approx U(x_0)+\tfrac12U''(x_0)(x-x_0)^2$. Small oscillations are therefore harmonic, with $k=U''(x_0)$.

**Pendulum.** For small angles $\sin\theta\approx\theta$, giving $\omega=\sqrt{g/L}$ and $T=2\pi\sqrt{L/g}$. At larger amplitudes the period grows slightly: about 0.8% longer at $20^\circ$.

SHM is the shadow of uniform circular motion: the projection of a point moving round a circle at rate $\omega$.`,
    terms: [
      ['Simple harmonic motion', r`Motion with $\ddot x=-\omega^2x$, a sinusoid of fixed period.`],
      ['Angular frequency', r`$\omega=2\pi/T$, in rad/s.`],
      ['Amplitude', 'The maximum displacement from equilibrium.'],
    ],
    math: [
      [r`\omega=\sqrt{\frac km},\qquad E=\tfrac12kA^2`, 'Frequency and energy of a mass on a spring.'],
      [r`T=2\pi\sqrt{\frac Lg}`, 'Small-angle pendulum.'],
    ],
    example: {
      title: 'A mass on a spring',
      q: r`$k=200$ N/m, $m=0.5$ kg, amplitude 5 cm. Find $\omega$, $T$, the top speed and the energy.`,
      a: r`$\omega=\sqrt{400}=20$ rad/s, $T=2\pi/20\approx0.314$ s, $v_{\max}=0.05\cdot20=1$ m/s, $E=\tfrac12\cdot200\cdot0.05^2=0.25$ J.`,
    },
    pitfall: ['A bigger swing takes longer, so the period grows with amplitude.', r`For SHM, larger amplitude means proportionally larger speed, and the period is unchanged. Only a real pendulum at large angles (where $\sin\theta\ne\theta$) shows a small amplitude dependence.`],
    extension: ['Pendulum clocks and gravity', r`Because $T=2\pi\sqrt{L/g}$, a pendulum measures $g$. Jean Richer found in 1672 that his clock ran slow near the equator. Newton explained it: rotation and the Earth’s bulge make $g$ smaller there.`],
    checks: [
      { p: r`$k=50$ N/m, $m=2$ kg. Angular frequency (rad/s)?`, hint: r`$\sqrt{k/m}$.`, num: 5, tol: 0, why: r`$\sqrt{25}=5$.` },
      { p: 'Period of a 1 m pendulum (s)?', hint: r`$2\pi\sqrt{L/g}$.`, num: 2.007, tol: 0.002, why: r`$2\pi\sqrt{1/9.8}\approx2.007$ s.` },
    ],
    qs: [
      nq('application', r`An oscillator with $\omega=10$ rad/s starts at $x_0=0.03$ m with $v_0=0.4$ m/s. Amplitude (m)?`, 0.05, 0.0001, r`$A=\sqrt{0.03^2+(0.4/10)^2}=\sqrt{0.0009+0.0016}=0.05$ m.`, 'Initial conditions'),
      nq('application', 'Length of a pendulum with period exactly 2 s (m)?', 0.993, 0.001, r`$L=g(T/2\pi)^2=9.8/\pi^2\approx0.993$ m: the “seconds pendulum”.`, 'Pendulum'),
      nq('application', r`$\omega=10$ rad/s, $A=0.1$ m. Speed at $x=0.05$ m (m/s)?`, 0.866, 0.001, r`$v=\omega\sqrt{A^2-x^2}=10\sqrt{0.0075}\approx0.866$.`, 'Energy in SHM'),
      mc('concept', 'You double the amplitude of a mass on a spring. What happens to the period?', [
        ['It stays the same', 'Correct.'],
        ['It doubles', 'Speed doubles too.'],
        [r`It grows by $\sqrt2$`, 'Period is independent of amplitude.'],
        ['It halves', 'No.'],
      ], r`$T=2\pi\sqrt{m/k}$ has no $A$.`, 'Isochronism'),
      mc('transfer', 'A pendulum clock accurate at sea level is carried to a high mountain where g is smaller. What happens?', [
        ['It runs slow, because its period gets longer', r`Correct: $T\propto1/\sqrt g$.`],
        ['It runs fast', 'Smaller g means a longer period.'],
        ['It keeps perfect time', 'Its period depends on g.'],
        ['It stops', 'It still swings.'],
      ], 'Lower g, longer period.', 'Pendulum'),
      mc('interpretation', 'A graph shows kinetic energy of an oscillator against time. How does its period compare with the period of x(t)?', [
        ['Half: KE peaks twice per oscillation', r`Correct: $\sin^2$ has half the period.`],
        ['Equal', 'KE peaks at both passes through the centre.'],
        ['Double', 'It is shorter, not longer.'],
        ['KE is constant', 'Only total energy is constant.'],
      ], r`$K\propto\sin^2(\omega t+\phi)$.`, 'Energy in SHM', 3),
    ],
  },
  {
    id: 'cm-u5-5-2',
    title: 'Damped Oscillations',
    core: r`Add a drag force proportional to velocity:
$$m\ddot x+b\dot x+kx=0,\qquad \gamma=\frac b{2m},\qquad \omega_0=\sqrt{\frac km}.$$
Try $x=e^{st}$: $s=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$. Three cases:
- **Underdamped** ($\gamma<\omega_0$): $x=Ae^{-\gamma t}\cos(\omega_dt+\phi)$, oscillating at $\omega_d=\sqrt{\omega_0^2-\gamma^2}$ inside a decaying envelope.
- **Critically damped** ($\gamma=\omega_0$, so $b=2\sqrt{km}$): $x=(C_1+C_2t)e^{-\omega_0t}$. It returns to rest fastest without overshooting.
- **Overdamped** ($\gamma>\omega_0$): a sum of two decaying exponentials, with no oscillation and a slow return.

The amplitude decays like $e^{-\gamma t}$; the energy decays like $e^{-2\gamma t}$, twice as fast.

The **quality factor** $Q=\omega_0/2\gamma$ counts how lightly damped the oscillator is. For large $Q$, the oscillator loses a fraction $2\pi/Q$ of its energy each cycle, and it rings for about $Q/\pi$ cycles before its amplitude falls by $e^{-1}$.`,
    terms: [
      ['Damping rate', r`$\gamma=b/2m$; the amplitude decays like $e^{-\gamma t}$.`],
      ['Critical damping', r`$\gamma=\omega_0$: fastest return without overshoot.`],
      ['Quality factor', r`$Q=\omega_0/2\gamma$, high for lightly damped oscillators.`],
    ],
    math: [[r`x=Ae^{-\gamma t}\cos(\omega_dt+\phi),\qquad\omega_d=\sqrt{\omega_0^2-\gamma^2}`, 'Underdamped motion.']],
    example: {
      title: 'A lightly damped spring',
      q: r`$m=1$ kg, $k=100$ N/m, $b=2$ kg/s. Classify the motion and find $\omega_d$ and $Q$.`,
      a: r`$\omega_0=10$, $\gamma=1$: underdamped. $\omega_d=\sqrt{99}\approx9.95$ rad/s and $Q=10/2=5$.`,
    },
    pitfall: ['More damping always brings the system to rest faster.', r`Beyond critical damping, extra damping slows the return: the overdamped system creeps back. Critical damping is the fastest non-oscillating case.`],
    extension: ['Tuning forks and atomic clocks', r`A steel tuning fork has $Q$ of a few thousand and rings for seconds. A quartz watch crystal has $Q\sim10^4$–$10^5$; the optical transitions used in the best atomic clocks have $Q$ above $10^{15}$. High $Q$ means a sharply defined frequency.`],
    checks: [
      { p: r`$m=1$ kg, $k=100$ N/m. Damping constant $b$ for critical damping (kg/s)?`, hint: r`$2\sqrt{km}$.`, num: 20, tol: 0, why: r`$2\sqrt{100}=20$.` },
      { p: r`$\gamma=1$ s⁻¹. Time for the amplitude to halve (s)?`, hint: r`$\ln2/\gamma$.`, num: 0.693, tol: 0.001, why: r`$e^{-\gamma t}=1/2$.` },
    ],
    qs: [
      nq('application', r`For the example ($\gamma=1$, $\omega_d=\sqrt{99}$), what fraction of the energy remains after one period of oscillation?`, 0.283, 0.001, r`$T=2\pi/\omega_d\approx0.6315$ s; $e^{-2\gamma T}\approx0.283$.`, 'Energy decay'),
      nq('application', 'A car corner has 250 kg on a spring of 25 000 N/m. Damping constant for critical damping (N·s/m)?', 5000, 1, r`$b=2\sqrt{km}=2\sqrt{6.25\times10^6}=5000$ N·s/m.`, 'Critical damping'),
      nq('application', r`A 440 Hz tuning fork has $Q=1000$. Time for its amplitude to fall by a factor $e$ (s)?`, 0.723, 0.002, r`$1/\gamma=2Q/\omega_0=2000/(2\pi\cdot440)\approx0.723$ s.`, 'Quality factor'),
      mc('concept', 'Which system returns to equilibrium fastest without overshooting?', [
        ['A critically damped one', 'Correct.'],
        ['A heavily overdamped one', 'It creeps back slowly.'],
        ['An undamped one', 'It oscillates forever.'],
        ['A lightly underdamped one', 'It overshoots.'],
      ], r`$\gamma=\omega_0$ is the boundary case.`, 'Damping regimes'),
      mc('transfer', 'Why are a car’s shock absorbers designed close to critical damping?', [
        ['So the car settles quickly after a bump without bouncing', 'Correct.'],
        ['So the car bounces longer for comfort', 'Bouncing reduces control.'],
        ['To raise the natural frequency', 'Damping barely changes it.'],
        ['To store energy for later', 'Dampers dissipate energy.'],
      ], 'Fast settling, no oscillation.', 'Critical damping'),
      mc('interpretation', 'A recording of a damped oscillator shows the peaks shrinking by the same factor every cycle. What does that tell you?', [
        ['The damping is proportional to velocity, giving exponential decay', 'Correct.'],
        ['The damping is constant friction', 'Dry friction shrinks the peaks by equal amounts, not equal factors.'],
        ['There is no damping', 'The peaks would not shrink.'],
        ['The oscillator is overdamped', 'Overdamped motion has no peaks to compare.'],
      ], 'Equal ratios mean exponential decay.', 'Exponential envelope', 3),
    ],
  },
  {
    id: 'cm-u5-5-3',
    title: 'Driven Oscillations and Resonance',
    core: r`Drive a damped oscillator with $F_0\cos\omega t$:
$$\ddot x+2\gamma\dot x+\omega_0^2x=\frac{F_0}{m}\cos\omega t.$$
The solution is a transient, which dies away like $e^{-\gamma t}$, plus a **steady state** $x=A\cos(\omega t-\delta)$ at the **driving** frequency:
$$A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(2\gamma\omega)^2}},\qquad \tan\delta=\frac{2\gamma\omega}{\omega_0^2-\omega^2}.$$

**Phase lag** $\delta$:
- $\omega\ll\omega_0$: $\delta\approx0$; the oscillator follows the force.
- $\omega=\omega_0$: $\delta=90^\circ$; velocity is in phase with the force, so power input is greatest.
- $\omega\gg\omega_0$: $\delta\to180^\circ$; the response is small and opposite.

**Resonance.** The amplitude peaks at $\omega_r=\sqrt{\omega_0^2-2\gamma^2}$, close to $\omega_0$ for light damping. At $\omega_0$ the amplitude is $Q$ times the static displacement $F_0/k$. The peak in power has full width at half maximum about $2\gamma=\omega_0/Q$, so a high-$Q$ oscillator responds strongly but only to a narrow band of frequencies.`,
    terms: [
      ['Steady state', 'The long-time response at the driving frequency.'],
      ['Resonance', 'Large response when the driving frequency is near the natural frequency.'],
      ['Bandwidth', r`The width of the resonance peak, about $\omega_0/Q$.`],
    ],
    math: [[r`A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(2\gamma\omega)^2}}`, 'Steady-state amplitude.']],
    example: {
      title: 'Driving at resonance',
      q: r`$m=1$ kg, $k=100$ N/m, $b=2$ kg/s, $F_0=10$ N. Amplitude when driven at $\omega_0$?`,
      a: r`$\omega_0=10$, $\gamma=1$. $A=\dfrac{10}{2\cdot1\cdot10}=0.5$ m. The static displacement is $F_0/k=0.1$ m, so the gain is $5=Q$.`,
    },
    pitfall: ['At resonance the displacement is in phase with the force.', r`At $\omega_0$ the displacement lags by $90^\circ$. It is the **velocity** that is in phase with the force, which is why the force does the most work there.`],
    extension: ['Tuning a radio', r`An LC circuit obeys the same equation, with inductance as mass, inverse capacitance as stiffness and resistance as damping. Turning the dial changes $C$, moving $\omega_0$ onto one station’s frequency; a high $Q$ rejects neighbouring stations.`],
    checks: [
      { p: 'Phase lag of displacement behind force at ω = ω₀ (degrees)?', hint: r`$\tan\delta\to\infty$.`, num: 90, tol: 0, why: r`Denominator $\omega_0^2-\omega^2=0$.` },
      { p: r`Same oscillator as the example, driven very slowly ($\omega\to0$). Amplitude (m)?`, hint: r`$F_0/k$.`, num: 0.1, tol: 0, why: 'The spring just follows the force.' },
    ],
    qs: [
      nq('application', r`Same oscillator, driven at $\omega=8$ rad/s. Amplitude (m)?`, 0.2538, 0.0005, r`$\dfrac{10}{\sqrt{(100-64)^2+16^2}}=\dfrac{10}{39.40}\approx0.254$ m.`, 'Steady-state amplitude'),
      nq('application', 'Same oscillator: frequency of the amplitude peak (rad/s)?', 9.899, 0.001, r`$\sqrt{\omega_0^2-2\gamma^2}=\sqrt{98}\approx9.899$.`, 'Resonance'),
      nq('application', r`An oscillator has $\omega_0=10$ rad/s and $Q=5$. Approximate width of its power resonance (rad/s)?`, 2, 0.001, r`$\Delta\omega\approx\omega_0/Q=2$.`, 'Bandwidth'),
      mc('concept', 'A mass on a spring is driven far above its natural frequency. How does it move?', [
        ['With small amplitude, nearly opposite in phase to the force', 'Correct: δ → 180°.'],
        ['With huge amplitude', 'That is resonance.'],
        ['In phase with the force', 'That is the low-frequency limit.'],
        ['At its natural frequency', 'Steady state is at the driving frequency.'],
      ], 'Inertia dominates at high frequency.', 'Phase response'),
      mc('transfer', 'Why does a radio pick up one station and not its neighbours?', [
        ['Its tuned circuit has high Q, so it responds strongly only in a narrow band around its resonance', 'Correct.'],
        ['Other stations are switched off', 'They broadcast continuously.'],
        ['The antenna blocks other frequencies completely', 'Selectivity comes from the tuned circuit.'],
        ['Low Q gives sharp tuning', 'Sharp tuning needs high Q.'],
      ], 'Bandwidth ≈ ω₀/Q.', 'Resonance'),
      mc('interpretation', 'Two resonance curves have the same peak frequency; curve A is tall and narrow, curve B is low and broad. Which has less damping?', [
        ['A', 'Correct: high Q.'],
        ['B', 'Broad and low means heavy damping.'],
        ['They have the same damping', 'Width depends on damping.'],
        ['It cannot be told from the shapes', 'Height and width both reveal Q.'],
      ], 'Narrow and tall means high Q.', 'Quality factor', 3),
    ],
  },
  {
    id: 'cm-u5-5-4',
    title: 'Coupled Oscillators and Normal Modes',
    core: r`Two masses $m$ between walls, joined by springs $k$ (to each wall) and $k'$ (between them):
$$m\ddot x_1=-kx_1-k'(x_1-x_2),\qquad m\ddot x_2=-kx_2-k'(x_2-x_1).$$
In matrix form $M\ddot{\mathbf x}=-K\mathbf x$. A **normal mode** is a motion in which every part oscillates at one frequency: $\mathbf x=\mathbf a\cos\omega t$. Substituting gives the eigenvalue problem
$$\det(K-\omega^2M)=0.$$
Here the modes are:
- **In phase**, $\mathbf a=(1,1)$: the middle spring never stretches, so $\omega_1=\sqrt{k/m}$.
- **Out of phase**, $\mathbf a=(1,-1)$: $\omega_2=\sqrt{(k+2k')/m}$.

Any motion is a superposition of normal modes. With weak coupling, $\omega_1\approx\omega_2$. Start one mass moving and the energy drifts to the other and back: **beats**. A full transfer takes time $\pi/(\omega_2-\omega_1)$.

$N$ masses give $N$ modes. A zero-frequency mode is a free motion, such as a translation of the whole molecule.`,
    terms: [
      ['Normal mode', 'A motion in which all parts oscillate at the same frequency with fixed amplitude ratios.'],
      ['Normal coordinate', r`A combination of coordinates (here $x_1\pm x_2$) that oscillates independently.`],
      ['Beats', 'Slow energy exchange between weakly coupled oscillators.'],
    ],
    math: [[r`\det(K-\omega^2M)=0`, 'Normal-mode frequencies.']],
    example: {
      title: 'Two masses, three springs',
      q: r`$m=1$ kg, $k=1$ N/m, $k'=1.5$ N/m. Find the normal-mode frequencies.`,
      a: r`$\omega_1=\sqrt{k/m}=1$ rad/s (in phase) and $\omega_2=\sqrt{(1+3)/1}=2$ rad/s (out of phase).`,
    },
    pitfall: ['In a normal mode, each mass oscillates at its own natural frequency.', 'All parts share one frequency; that is what makes it a mode. A mass’s motion in general is a mixture of several mode frequencies, and need not be periodic.'],
    extension: ['Molecules and infrared light', r`A linear molecule like CO₂ has three masses in a line. Along the line its modes are a free translation, a symmetric stretch (carbon still) and an asymmetric stretch. Only the asymmetric stretch moves charge back and forth, so only it absorbs infrared light along the axis, near 2349 cm⁻¹. That absorption, together with the bending modes, is why CO₂ is a greenhouse gas.`],
    checks: [
      { p: r`Two masses $m=1$ with wall springs $k=9$: in-phase frequency (rad/s)?`, hint: r`$\sqrt{k/m}$.`, num: 3, tol: 0, why: 'The middle spring does not stretch.' },
      { p: r`Same, with $k'=8$: out-of-phase frequency (rad/s)?`, hint: r`$\sqrt{(k+2k')/m}$.`, num: 5, tol: 0, why: r`$\sqrt{25}=5$.` },
    ],
    qs: [
      nq('application', r`Weakly coupled pendulums have mode frequencies 1.0 and 1.1 rad/s. How long does a full energy transfer from one to the other take (s)?`, 31.42, 0.02, r`$\pi/(\omega_2-\omega_1)=\pi/0.1\approx31.4$ s.`, 'Beats'),
      nq('application', r`Find the larger normal-mode frequency of $\ddot{\mathbf x}=-\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\mathbf x$ (rad/s).`, 1.732, 0.001, r`Eigenvalues of the matrix are 1 and 3, so $\omega=1$ and $\sqrt3\approx1.732$.`, 'Eigenvalue problem'),
      nq('application', r`A linear triatomic molecule has end masses 16 and centre mass 12 (like CO₂), springs $k$. The stretch frequencies are $\sqrt{k/m}$ and $\sqrt{(k/m)(1+2m/M)}$. Their ratio?`, 1.915, 0.001, r`$\sqrt{1+32/12}=\sqrt{3.667}\approx1.915$. The measured ratio 2349/1388 ≈ 1.69 differs because real bonds are not ideal springs.`, 'Linear triatomic molecule'),
      mc('concept', 'What defines a normal mode?', [
        ['Every part oscillates at the same frequency with fixed relative amplitudes', 'Correct.'],
        ['Only one mass moves', 'Usually all move.'],
        ['The springs are unstretched', 'Not in general.'],
        ['The motion is damped', 'Modes exist without damping.'],
      ], r`$\mathbf x=\mathbf a\cos\omega t$.`, 'Normal modes'),
      mc('transfer', 'Why does a bridge or building have several dangerous frequencies, not one?', [
        ['A structure has many normal modes, each with its own frequency', 'Correct.'],
        ['Its material changes with time', 'Not the main reason.'],
        ['Every frequency is equally dangerous', 'Danger peaks at mode frequencies.'],
        ['Only its lowest frequency matters', 'Higher modes can also be excited.'],
      ], 'N degrees of freedom, N modes.', 'Normal modes'),
      mc('interpretation', 'A normal-mode calculation for a free molecule gives one frequency equal to zero. What does that mode describe?', [
        ['The whole molecule translating (or rotating) without stretching any bond', 'Correct.'],
        ['A broken bond', 'Nothing breaks.'],
        ['A numerical error', 'It is expected physics.'],
        ['The fastest vibration', 'It has zero frequency.'],
      ], 'Zero restoring force means zero frequency.', 'Zero modes', 3),
    ],
  },
  {
    id: 'cm-u6-6-1',
    title: 'Generalised Coordinates',
    core: r`The **degrees of freedom** of a system are the number of independent numbers needed to fix its configuration. For $N$ particles in 3D with $c$ independent constraint equations, that is $3N-c$.

Examples:
- A plane pendulum: 1 (the angle $\theta$).
- A double pendulum in a plane: 2 (two angles).
- A bead on a wire: 1.
- A free rigid body: 6 (three for position, three for orientation).

**Generalised coordinates** $q_1,\dots,q_n$ are any set of $n$ independent numbers that fix the configuration. They need not be lengths: angles are common. The space of all configurations is **configuration space**.

The key step in Lagrangian mechanics is writing the kinetic and potential energy in terms of $q$ and $\dot q$. Examples:
- Polar coordinates: $T=\tfrac12m(\dot r^2+r^2\dot\theta^2)$.
- Pendulum: $T=\tfrac12mL^2\dot\theta^2$ and $V=-mgL\cos\theta$.

Constraint forces, like the tension in the pendulum rod, never appear: choosing good coordinates builds the constraint in.`,
    terms: [
      ['Degrees of freedom', 'The number of independent coordinates needed to fix the configuration.'],
      ['Generalised coordinates', r`Independent variables $q_i$ that fix the configuration.`],
      ['Configuration space', 'The space of all possible configurations.'],
    ],
    math: [[r`n=3N-c`, 'Degrees of freedom of N particles with c constraints.']],
    example: {
      title: 'Counting a double pendulum',
      q: 'Two bobs move in a vertical plane, the first on a rod from a fixed pivot, the second on a rod from the first bob. How many degrees of freedom?',
      a: r`Two particles in a plane need 4 numbers; the two rods are 2 constraints, so $4-2=2$. Use the two angles $\theta_1,\theta_2$.`,
    },
    pitfall: ['Generalised coordinates must be Cartesian lengths.', r`Any independent set will do: angles, arc lengths, even combinations like $x_1+x_2$. Choose whatever makes the constraints automatic and the energy simple.`],
    extension: ['Robot arms', r`A robot arm with six rotary joints has six degrees of freedom, enough to place its tool at any position and orientation within reach. The joint angles are its generalised coordinates, and its controller computes the inertia matrix in those coordinates.`],
    checks: [
      { p: 'Degrees of freedom of a free rigid body in 3D?', hint: 'Position plus orientation.', num: 6, tol: 0, why: '3 + 3.' },
      { p: 'Degrees of freedom of a particle confined to the surface of a sphere?', hint: r`$3-1$.`, num: 2, tol: 0, why: 'Latitude and longitude.' },
    ],
    qs: [
      nq('application', 'Three particles in 3D are joined by three rigid rods into a triangle. Degrees of freedom?', 6, 0, r`$9-3=6$, as for any rigid body.`, 'Counting'),
      nq('application', r`A 2 kg particle in the plane has $r=2$ m, $\dot r=1$ m/s, $\dot\theta=1.5$ rad/s. Kinetic energy (J)?`, 10, 0.001, r`$T=\tfrac12m(\dot r^2+r^2\dot\theta^2)=1\cdot(1+9)=10$ J.`, 'Kinetic energy in polar coordinates'),
      nq('application', r`A pendulum with $m=2$ kg, $L=3$ m swings with $\dot\theta=1$ rad/s. Kinetic energy (J)?`, 9, 0.001, r`$\tfrac12mL^2\dot\theta^2=\tfrac12\cdot2\cdot9=9$ J.`, 'Kinetic energy in angles'),
      mc('concept', 'Why are generalised coordinates useful?', [
        ['They build constraints in, so constraint forces never need to be found', 'Correct.'],
        ['They are always Cartesian', 'They are often angles.'],
        ['They make every system linear', 'Nonlinearity stays.'],
        ['They remove the need for energy', 'The Lagrangian is built from energy.'],
      ], 'Fewer variables, no constraint forces.', 'Generalised coordinates'),
      mc('transfer', 'An industrial robot has six rotary joints. Why is six the usual number?', [
        ['A tool needs six numbers to fix its position and orientation in space', 'Correct.'],
        ['Six motors fit on a base', 'Not the reason.'],
        ['Fewer joints would be unstable', 'Stability is a control issue.'],
        ['Six is the number of axes in space', 'There are three axes; plus three rotations.'],
      ], 'Rigid-body configuration has 6 degrees of freedom.', 'Degrees of freedom'),
      mc('interpretation', 'A bead slides on a circular hoop that is forced to rotate at constant rate about a vertical diameter. How many degrees of freedom does the bead have?', [
        ['One: its angle on the hoop', 'Correct: the hoop’s rotation is prescribed, not free.'],
        ['Two: its angle and the hoop’s angle', 'The hoop’s angle is a given function of time.'],
        ['Three', 'It is confined to a curve.'],
        ['Zero', 'It can slide.'],
      ], 'Time-dependent constraints still remove freedoms.', 'Degrees of freedom', 3),
    ],
  },
  {
    id: 'cm-u6-6-2',
    title: 'The Calculus of Variations',
    core: r`A **functional** assigns a number to a whole function, for example
$$J[y]=\int_{x_1}^{x_2}F(y,y',x)\,dx.$$
We look for the function $y(x)$, with fixed end values, that makes $J$ **stationary**: changing $y$ by a small $\eta(x)$ (zero at the ends) changes $J$ only at second order. Integrating by parts gives the **Euler–Lagrange equation**
$$\frac{\partial F}{\partial y}-\frac{d}{dx}\frac{\partial F}{\partial y'}=0.$$
If $F$ does not depend on $x$, there is a first integral (the **Beltrami identity**): $F-y'\,\partial F/\partial y'=\text{const}$.

Classic problems:
- **Shortest path in a plane.** $F=\sqrt{1+y'^2}$ gives $y''=0$: a straight line.
- **Brachistochrone**, the curve of fastest descent under gravity. The time is $\int\sqrt{(1+y'^2)/2gy}\,dx$, measuring $y$ downwards; the answer is a **cycloid**.
- **Fermat’s principle.** Light takes a path of stationary travel time, which gives the law of refraction.

“Stationary” is the precise word: the extremum may be a minimum, a maximum or a saddle.`,
    terms: [
      ['Functional', 'A map from functions to numbers, such as an integral along a path.'],
      ['Stationary path', 'A path for which small variations change the functional only at second order.'],
      ['Brachistochrone', 'The curve of fastest descent between two points: a cycloid.'],
    ],
    math: [[r`\frac{\partial F}{\partial y}-\frac{d}{dx}\frac{\partial F}{\partial y'}=0`, 'Euler–Lagrange equation.']],
    example: {
      title: 'The shortest path',
      q: r`Show that the shortest path between two points in a plane is straight.`,
      a: r`$F=\sqrt{1+y'^2}$ has $\partial F/\partial y=0$, so $\partial F/\partial y'=y'/\sqrt{1+y'^2}$ is constant. Then $y'$ is constant: a straight line.`,
    },
    pitfall: ['The fastest slide between two points is the straight ramp.', r`The straight line is shortest, not fastest. A curve that drops steeply first builds up speed early. From $(0,0)$ to $(\pi,-2)$ m, the cycloid takes about 1.00 s and the straight ramp about 1.19 s.`],
    extension: ['A 1696 challenge', r`Johann Bernoulli posed the brachistochrone problem in 1696. Solutions came from Newton, Leibniz, Jakob Bernoulli and others; Jakob’s method grew into the calculus of variations, which Euler and Lagrange later made systematic.`],
    checks: [
      { p: 'Length of the straight path from (0,0) to (3,4)?', hint: 'Pythagoras.', num: 5, tol: 0, why: r`$\sqrt{9+16}=5$.` },
      { p: r`For $J=\int_0^1y'^2\,dx$ with $y(0)=0$, $y(1)=1$, the extremal is $y=x$. What is $J$ there?`, hint: r`$y'=1$.`, num: 1, tol: 0, why: r`$\int_0^11\,dx=1$.` },
    ],
    qs: [
      nq('application', r`Same functional, trial function $y=x^2$. Value of $J$?`, 1.3333, 0.0005, r`$\int_0^1(2x)^2dx=4/3$, larger than 1: the straight line is a minimum.`, 'Testing trial functions'),
      nq('application', r`A bead slides without friction on a straight ramp from $(0,0)$ to $(\pi,-2)$ m. Time (s)?`, 1.190, 0.002, r`Length $\sqrt{\pi^2+4}\approx3.724$ m; $a=g\cdot2/3.724\approx5.26$ m/s²; $t=\sqrt{2L/a}\approx1.190$ s.`, 'Brachistochrone'),
      nq('application', r`On the cycloid $x=\theta-\sin\theta$, $y=-(1-\cos\theta)$ (radius 1 m) from $\theta=0$ to $\pi$, the time is $\pi\sqrt{R/g}$. Value (s)?`, 1.0035, 0.0005, r`$\pi/\sqrt{9.8}\approx1.0035$ s, faster than the ramp.`, 'Brachistochrone'),
      mc('concept', 'What does the Euler–Lagrange equation guarantee about its solution?', [
        ['The functional is stationary there; it may be a minimum, maximum or saddle', 'Correct.'],
        ['It is always a minimum', 'Only stationary is guaranteed.'],
        ['It is always a maximum', 'No.'],
        ['It is the only path with fixed ends', 'Many paths share the ends.'],
      ], 'First-order variation vanishes.', 'Stationarity'),
      mc('transfer', 'Light bends when it passes from air into water. Which principle explains the bend?', [
        ['Light takes the path of stationary travel time (Fermat’s principle)', 'Correct: it gives Snell’s law.'],
        ['Light takes the shortest path in distance', 'Then it would not bend.'],
        ['Light avoids water', 'It enters the water.'],
        ['Light speeds up in water', 'It slows down.'],
      ], 'A variational principle for optics.', 'Fermat’s principle'),
      mc('interpretation', r`$F(y,y')$ has no explicit $x$. What extra information do you get?`, [
        [r`A first integral: $F-y'\partial F/\partial y'$ is constant`, 'Correct: the Beltrami identity.'],
        [r`$y$ is constant`, 'No.'],
        [r`$y'$ is zero`, 'No.'],
        ['The functional has no extremum', 'It still can.'],
      ], 'Like energy conservation when L has no t.', 'Beltrami identity', 3),
    ],
  },
  {
    id: 'cm-u6-6-3',
    title: 'The Euler–Lagrange Equations',
    core: r`**Hamilton’s principle.** Define the **Lagrangian** $L=T-V$ in generalised coordinates, and the **action**
$$S=\int_{t_1}^{t_2}L(q,\dot q,t)\,dt.$$
The true motion between fixed configurations at $t_1$ and $t_2$ makes $S$ stationary. Applying the calculus of variations to each coordinate gives **Lagrange’s equations**:
$$\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}=0.$$

Recipe:
1. Choose generalised coordinates.
2. Write $T$ and $V$ in terms of them.
3. Form $L$ and differentiate.

Examples:
- **Pendulum.** $L=\tfrac12mL^2\dot\theta^2+mgL\cos\theta$ gives $mL^2\ddot\theta=-mgL\sin\theta$.
- **Central force.** $L=\tfrac12m(\dot r^2+r^2\dot\theta^2)-U(r)$ gives $m\ddot r=mr\dot\theta^2-U'(r)$ and conserved $mr^2\dot\theta$.
- **Bead on a hoop rotating at $\omega$** (radius $R$, angle $\theta$ from the bottom). $L=\tfrac12mR^2(\dot\theta^2+\omega^2\sin^2\theta)+mgR\cos\theta$. For $\omega^2>g/R$ the bottom becomes unstable and the bead rests at $\cos\theta=g/\omega^2R$.

The quantity $p_i=\partial L/\partial\dot q_i$ is the **generalised momentum**.`,
    terms: [
      ['Lagrangian', r`$L=T-V$.`],
      ['Action', r`$S=\int L\,dt$, stationary for the true motion.`],
      ['Generalised momentum', r`$p_i=\partial L/\partial\dot q_i$.`],
    ],
    math: [[r`\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}=\frac{\partial L}{\partial q_i}`, 'Lagrange’s equations.']],
    example: {
      title: 'The pendulum',
      q: r`Derive the pendulum equation from $L=\tfrac12mL^2\dot\theta^2+mgL\cos\theta$.`,
      a: r`$\partial L/\partial\dot\theta=mL^2\dot\theta$ and $\partial L/\partial\theta=-mgL\sin\theta$. So $mL^2\ddot\theta=-mgL\sin\theta$, or $\ddot\theta=-(g/L)\sin\theta$, with no tension needed.`,
    },
    pitfall: [r`The Lagrangian is the total energy $T+V$.`, r`It is $T-V$. Using $T+V$ flips the sign of the force terms, so a pendulum would be pushed away from the bottom.`],
    extension: ['Why least action?', r`Feynman’s path-integral formulation of quantum mechanics gives each path a phase $e^{iS/\hbar}$. Paths far from stationary action cancel; near the stationary path the phases agree and add up. Classical mechanics is the limit where $S\gg\hbar$.`],
    checks: [
      { p: r`A bead on a hoop of radius 0.1 m rotating at 14 rad/s. Equilibrium angle from the bottom (degrees)?`, hint: r`$\cos\theta=g/\omega^2R$.`, num: 60, tol: 0.05, why: r`$9.8/19.6=0.5$.` },
      { p: 'Find the Atwood acceleration (3 kg and 5 kg) from the Lagrangian (m/s²).', hint: r`$L=\tfrac12(m_1+m_2)\dot x^2+(m_2-m_1)gx$.`, num: 2.45, tol: 0.005, why: r`$8\ddot x=2g$.` },
    ],
    qs: [
      nq('application', r`A hoop of radius 0.2 m rotates about a vertical diameter. Above what angular speed does the bottom become unstable for a bead (rad/s)?`, 7, 0.001, r`$\omega_c=\sqrt{g/R}=\sqrt{49}=7$ rad/s.`, 'Bead on a rotating hoop'),
      nq('application', r`$L=\tfrac12m(\dot r^2+r^2\dot\theta^2)-\tfrac12kr^2$ with $m=1$, $k=10$. At $r=2$, $\dot\theta=3$, what is $\ddot r$?`, -2, 0.001, r`$\ddot r=r\dot\theta^2-kr/m=18-20=-2$.`, 'Radial equation'),
      nq('application', r`For $L=\tfrac12m\dot x^2-mgx$ with $m=2$, what is $\ddot x$?`, -9.8, 0.001, r`$m\ddot x=-mg$, so $\ddot x=-9.8$.`, 'Simple Lagrangian'),
      mc('concept', 'Which statement is Hamilton’s principle?', [
        [r`The true path makes $\int(T-V)\,dt$ stationary`, 'Correct.'],
        [r`The true path minimises $\int(T+V)\,dt$`, 'Wrong Lagrangian.'],
        ['The true path minimises distance', 'That is geometry, not dynamics.'],
        ['The true path keeps T constant', 'T changes in general.'],
      ], 'Stationary action.', 'Hamilton’s principle'),
      mc('transfer', 'Why do robotics engineers usually derive arm dynamics with Lagrange’s equations?', [
        ['Joint angles are natural coordinates, and constraint forces at the joints drop out', 'Correct.'],
        ['Newton’s laws do not apply to robots', 'They do; they are just clumsier here.'],
        ['Lagrange’s equations ignore gravity', 'Gravity is in V.'],
        ['It gives approximate answers faster', 'It is exact.'],
      ], 'Generalised coordinates and no constraint forces.', 'Lagrangian method'),
      mc('interpretation', r`In a Lagrangian, a coordinate $\phi$ appears only as $\dot\phi$. What follows?`, [
        [r`Its generalised momentum $\partial L/\partial\dot\phi$ is conserved`, 'Correct: φ is cyclic.'],
        [r`$\phi$ is constant`, r`$\dot\phi$ need not be zero.`],
        ['The system has no energy', 'No.'],
        [r`$\phi$ is a constraint`, 'It is a free coordinate.'],
      ], r`$\frac{d}{dt}p_\phi=\partial L/\partial\phi=0$.`, 'Cyclic coordinates', 3),
    ],
  },
  {
    id: 'cm-u6-6-4',
    title: 'Constraints',
    core: r`A **holonomic** constraint is an equation among coordinates (and perhaps time), $f(q,t)=0$. Examples are a rigid rod ($x^2+y^2=L^2$) and a bead on a wire. It can be used to eliminate a coordinate, as we did with generalised coordinates.

**Finding constraint forces with Lagrange multipliers.** Keep the extra coordinate and add $\lambda f$ to the Lagrangian:
$$\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}=\lambda\frac{\partial f}{\partial q_i}.$$
The multiplier $\lambda$ gives the constraint force. For a pendulum in polar coordinates with $f=r-L$, the radial equation gives the tension
$$T=mg\cos\theta+mL\dot\theta^2.$$

A **non-holonomic** constraint restricts velocities in a way that cannot be integrated to a relation among coordinates. Example: a coin or a car wheel rolling without slipping on a plane. The wheel can still reach any position and heading, but only by manoeuvring. That is why parallel parking works.

Constraint forces that do no work (normal forces, tensions perpendicular to motion) leave energy conserved.`,
    terms: [
      ['Holonomic constraint', r`A constraint of the form $f(q,t)=0$.`],
      ['Lagrange multiplier', r`An extra unknown $\lambda$ whose value gives the constraint force.`],
      ['Non-holonomic constraint', 'A non-integrable restriction on velocities, such as rolling on a plane.'],
    ],
    math: [[r`\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}=\lambda\frac{\partial f}{\partial q_i}`, 'Lagrange’s equations with a multiplier.']],
    example: {
      title: 'Pendulum tension',
      q: 'A 1 kg bob on a 1 m string passes the bottom at 2 m/s. Tension (N)?',
      a: r`$T=mg\cos0+mL\dot\theta^2=9.8+1\cdot1\cdot2^2=13.8$ N. The multiplier gives the same answer as Newton’s law $T-mg=mv^2/L$.`,
    },
    pitfall: ['Rolling without slipping is always a holonomic constraint.', r`A wheel rolling in a straight line has $x=R\theta$, which is holonomic. A disc rolling on a plane, free to steer, has velocity constraints that cannot be integrated; its position and heading are not fixed by its rotation angle.`],
    extension: ['Parallel parking', r`A car can only drive forwards or backwards and steer: two controls. Yet its configuration has three numbers $(x,y,\text{heading})$. Because the no-sideways-slip constraint is non-holonomic, combining small forward, steer and reverse moves produces a net sideways shift.`],
    checks: [
      { p: 'Tension at the bottom: m = 1 kg, L = 1 m, v = 2 m/s (N)?', hint: r`$mg+mv^2/L$.`, num: 13.8, tol: 0.001, why: r`$9.8+4$.` },
      { p: 'A hoop rolls without slipping down a 30° slope. Acceleration (m/s²)?', hint: r`With $x=R\theta$ and $I=MR^2$, $a=g\sin\theta/2$.`, num: 2.45, tol: 0.001, why: r`$4.9/2$.` },
    ],
    qs: [
      nq('application', 'A 0.5 kg ball on a 0.8 m string moves in a vertical circle at 4 m/s at the top. Tension there (N)?', 5.1, 0.001, r`At the top $T+mg=mv^2/L$: $T=0.5\cdot20-4.9=5.1$ N.`, 'Constraint forces'),
      nq('application', 'Minimum speed at the top for the string in the previous question to stay taut (m/s)?', 2.8, 0.001, r`$T=0$ gives $v=\sqrt{gL}=\sqrt{7.84}=2.8$ m/s.`, 'Constraint forces'),
      nq('application', r`A disc rolls upright on a plane. Its configuration needs $(x,y,\text{heading},\text{spin angle})$. How many independent velocity directions does rolling without slipping allow?`, 2, 0, r`Two constraints (no slip in two directions) leave 2: rolling and turning. Yet all 4 coordinates can be reached.`, 'Non-holonomic constraints'),
      mc('concept', 'What does the Lagrange multiplier represent physically?', [
        ['The size of the constraint force', 'Correct.'],
        ['The energy of the system', 'No.'],
        ['A new degree of freedom', 'It is not dynamical.'],
        ['The time step', 'No.'],
      ], r`$\lambda\,\partial f/\partial q$ is the generalised constraint force.`, 'Lagrange multipliers'),
      mc('transfer', 'A car cannot move sideways, yet a driver can park it in a gap beside the kerb. Why?', [
        ['The no-sideways-slip constraint is non-holonomic, so combined manoeuvres reach sideways positions', 'Correct.'],
        ['Tyres slip sideways during parking', 'Ideal parking needs no slip.'],
        ['The constraint is holonomic', 'Then sideways positions would be unreachable.'],
        ['Steering adds a third control', 'There are still only two controls.'],
      ], 'Velocity constraints do not restrict reachable positions.', 'Non-holonomic constraints'),
      mc('interpretation', 'A Lagrange-multiplier calculation for a bead on a wire gives λ that changes sign during the motion. What does that mean?', [
        ['The wire pushes the bead one way, then the other', 'Correct.'],
        ['The bead leaves the wire', 'A bead on a wire cannot leave.'],
        ['Energy is not conserved', 'λ’s sign does not affect that.'],
        ['The calculation is wrong', 'Sign changes are normal.'],
      ], 'λ tracks the constraint force, including its direction.', 'Constraint forces', 3),
    ],
  },
  {
    id: 'cm-u6-6-5',
    title: 'Symmetries and Noether’s Theorem',
    core: r`**Cyclic coordinates.** If $L$ does not depend on a coordinate $q$, Lagrange’s equation gives $\dot p_q=0$: its generalised momentum is conserved.

**Noether’s theorem** (1918) generalises this. Every continuous symmetry of the action gives a conserved quantity:

| Symmetry | Conserved quantity |
|---|---|
| Translation in space | Linear momentum |
| Rotation | Angular momentum |
| Translation in time ($L$ has no explicit $t$) | Energy function $h$ |

The **energy function** is
$$h=\sum_i\dot q_i\frac{\partial L}{\partial\dot q_i}-L.$$
- When the coordinates are time-independent and $V$ depends only on position, $h=T+V$, the total energy.
- With a moving constraint (a bead on a hoop driven at fixed $\omega$), $h$ is still conserved but it is not $T+V$. The motor feeds energy in and out.

Symmetry is often easier to see than to compute with. A potential depending only on $r$ immediately gives conserved angular momentum. A potential independent of $x$ gives conserved $p_x$.`,
    terms: [
      ['Cyclic (ignorable) coordinate', r`A coordinate absent from $L$; its momentum is conserved.`],
      ['Noether’s theorem', 'Each continuous symmetry of the action gives a conserved quantity.'],
      ['Energy function', r`$h=\sum\dot q\,\partial L/\partial\dot q-L$, conserved when $L$ has no explicit $t$.`],
    ],
    math: [[r`h=\sum_i\dot q_i\frac{\partial L}{\partial\dot q_i}-L`, 'The energy function.']],
    example: {
      title: 'Central force',
      q: r`$L=\tfrac12m(\dot r^2+r^2\dot\theta^2)-U(r)$. Which quantity is conserved because of rotational symmetry?`,
      a: r`$\theta$ is cyclic, so $p_\theta=mr^2\dot\theta$, the angular momentum, is constant.`,
    },
    pitfall: [r`The energy function $h$ is always $T+V$.`, r`Only when the coordinates are related to Cartesian ones without explicit time. For a bead on a hoop forced to spin, $h=T_{\text{rel}}-\tfrac12mR^2\omega^2\sin^2\theta+V$ is conserved, but $T+V$ is not.`],
    extension: ['Emmy Noether', r`Noether proved the theorem in 1918 while helping Hilbert and Klein understand energy conservation in general relativity. It now organises all of physics: conservation of electric charge, for instance, comes from a symmetry of the phase of the quantum wavefunction.`],
    checks: [
      { p: r`$m=2$, $r=3$, $\dot\theta=0.5$. Angular momentum $p_\theta$?`, hint: r`$mr^2\dot\theta$.`, num: 9, tol: 0, why: r`$2\cdot9\cdot0.5=9$.` },
      { p: r`$L=\tfrac12m(\dot x^2+\dot y^2)-mgy$, $m=3$, $\dot x=2$. Conserved $p_x$?`, hint: r`$x$ is cyclic.`, num: 6, tol: 0, why: r`$m\dot x=6$.` },
    ],
    qs: [
      nq('application', r`A particle under a central force moves from $r=2$ with $\dot\theta=1$ rad/s to $r=1$. New $\dot\theta$ (rad/s)?`, 4, 0.001, r`$r^2\dot\theta$ is constant: $4\cdot1=1\cdot\dot\theta$.`, 'Conserved angular momentum'),
      nq('application', r`For $L=\tfrac12m\dot x^2-\tfrac12kx^2$ with $m=1$, $k=4$, $x=1$, $\dot x=2$: value of $h$?`, 4, 0.001, r`$h=\dot x\cdot m\dot x-L=\tfrac12m\dot x^2+\tfrac12kx^2=2+2=4$.`, 'Energy function'),
      nq('application', r`A bead on a hoop ($R=1$ m, $m=1$ kg) driven at $\omega=5$ rad/s sits at rest at $\theta=90^\circ$ (level with the centre). Value of the term $-\tfrac12mR^2\omega^2\sin^2\theta$ in $h$ (J)?`, -12.5, 0.001, r`$-\tfrac12\cdot1\cdot1\cdot25\cdot1=-12.5$ J.`, 'Energy function with moving constraints'),
      mc('concept', 'Which symmetry gives conservation of energy?', [
        ['Invariance under translation in time', 'Correct.'],
        ['Invariance under translation in space', 'That gives momentum.'],
        ['Invariance under rotation', 'That gives angular momentum.'],
        ['Invariance under reflection', 'A discrete symmetry; no Noether charge.'],
      ], 'Time symmetry ↔ energy.', 'Noether’s theorem'),
      mc('transfer', 'An experiment is done today and repeated identically next year with the same result. Which conservation law reflects this?', [
        ['Conservation of energy', 'Correct: laws that do not change in time.'],
        ['Conservation of momentum', 'That reflects sameness at different places.'],
        ['Conservation of angular momentum', 'That reflects sameness in all directions.'],
        ['Conservation of mass', 'Not a Noether consequence here.'],
      ], 'Time-translation symmetry.', 'Noether’s theorem'),
      mc('interpretation', r`A potential depends on $x$ and $z$ but not on $y$. What do you conclude?`, [
        [r`$p_y$ is conserved`, 'Correct.'],
        [r`$p_x$ is conserved`, r`$V$ depends on $x$.`],
        ['Angular momentum is conserved', 'Needs rotational symmetry.'],
        ['Energy is not conserved', 'It is, if V has no t.'],
      ], 'Translation symmetry in y.', 'Cyclic coordinates', 3),
    ],
  },
];

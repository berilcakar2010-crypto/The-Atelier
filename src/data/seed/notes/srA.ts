import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Special Relativity Units 1–2: postulates and spacetime, Lorentz
 * transformations. Constants used throughout: c = 2.998 × 10⁸ m/s, muon
 * lifetime τ = 2.197 μs. γ = 1/√(1 − β²) with β = v/c.
 */
export const srA: NoteSpec[] = [
  {
    id: 'sr-u1-1-1',
    title: 'Einstein’s Postulates',
    core: r`Special relativity rests on two postulates (1905).

**1. The principle of relativity.** The laws of physics take the same form in every **inertial frame**, a frame in which a free body moves in a straight line at constant speed. No experiment done inside a closed, smoothly moving laboratory can reveal its velocity.

**2. The constancy of the speed of light.** Light in vacuum travels at $c=2.998\times10^8$ m/s in every inertial frame, whatever the motion of its source or of the observer.

Together they clash with the everyday rule of adding velocities. In Galilean physics a headlight on a train moving at $0.6c$ would send light forward at $1.6c$; in fact every observer measures $c$.

**The Michelson–Morley experiment** (1887) looked for the Earth’s motion ($v\approx3\times10^4$ m/s) through a supposed light-carrying ether. With arms of effective length $L=11$ m and light of 500 nm, rotating the apparatus should shift the fringes by
$$\Delta N=\frac{2Lv^2}{\lambda c^2}\approx0.44 ,$$
yet the observed shift was below a twentieth of that. Einstein’s postulates make the null result automatic: there is no preferred frame.

**Scale.** Light takes about 499 s to arrive from the Sun ($1.496\times10^{11}$ m) and travels 29.98 cm in a nanosecond. A light-year is $9.46\times10^{15}$ m. Relativistic effects are governed by $\beta=v/c$; for the Earth’s orbital speed $\beta\approx10^{-4}$, which is why Newtonian mechanics works so well in daily life.`,
    terms: [
      ['Inertial frame', 'A frame of reference in which a body with no net force moves at constant velocity.'],
      ['Principle of relativity', 'The laws of physics have the same form in all inertial frames.'],
      ['Invariance of c', 'Light in vacuum has the same speed c in every inertial frame.'],
      ['Ether', 'The hypothetical medium for light that Michelson and Morley failed to detect.'],
      ['β', 'The speed as a fraction of the speed of light, β = v/c.'],
    ],
    math: [
      [r`c=2.998\times10^{8}\ \text{m/s}`, 'Speed of light in vacuum, the same in every inertial frame.'],
      [r`\Delta N=\frac{2Lv^2}{\lambda c^2}`, 'Fringe shift the ether theory predicted for Michelson and Morley.'],
    ],
    example: {
      title: 'The shift that never came',
      q: r`Michelson and Morley used $L=11$ m, $\lambda=500$ nm and $v=3.0\times10^4$ m/s. What fringe shift did the ether theory predict?`,
      a: r`$\Delta N=2(11)(3.0\times10^4)^2/(5.0\times10^{-7}\times(2.998\times10^8)^2)\approx0.44$ fringe. They saw less than 0.02.`,
    },
    pitfall: ['“The second postulate only says that light is fast.”', 'It says the speed is the same for every inertial observer, which forces time and length to depend on the frame.'],
    extension: ['Lorentz invariance today', 'Modern tests compare optical cavities and atomic clocks and have found no direction or velocity dependence of c, at precisions many orders of magnitude beyond Michelson and Morley.'],
    checks: [
      { p: 'How many seconds does light take to travel the 1.496 × 10¹¹ m from the Sun to the Earth? One decimal.', hint: r`$t=d/c$.`, num: 499.0, tol: 0.1, why: '1.496 × 10¹¹ / 2.998 × 10⁸ ≈ 499.0 s.' },
      { p: 'What fringe shift did the ether theory predict for Michelson and Morley (L = 11 m, λ = 500 nm, v = 3.0 × 10⁴ m/s)? Two decimals.', hint: r`$\Delta N=2Lv^2/(\lambda c^2)$.`, num: 0.44, tol: 0.01, why: '2 × 11 × 9 × 10⁸ / (5 × 10⁻⁷ × 8.988 × 10¹⁶) ≈ 0.44.' },
    ],
    qs: [
      nq('application', 'How many metres are in a light-year (365.25 days)? Give the answer in units of 10¹⁵ m, two decimals.', 9.46, 0.01, r`$2.998\times10^8\times365.25\times86400\approx9.46\times10^{15}$ m.`, 'Scale'),
      nq('application', 'How far, in centimetres, does light travel in one nanosecond? Two decimals.', 29.98, 0.01, r`$2.998\times10^8\times10^{-9}$ m = 29.98 cm.`, 'Scale'),
      nq('application', 'The Earth orbits at 3.0 × 10⁴ m/s. What is β = v/c, in units of 10⁻⁴? Three decimals.', 1.001, 0.001, r`$3.0\times10^4/2.998\times10^8\approx1.001\times10^{-4}$.`, 'β'),
      mc('concept', 'What does the second postulate assert?', [
        ['Every inertial observer measures the same speed for light in vacuum', 'Correct.'],
        ['Light is the fastest thing in the universe', 'That is a consequence, not the postulate.'],
        ['Light needs a medium to travel through', 'The postulates remove the need for one.'],
        ['The speed of light depends on the source’s speed', 'It does not.'],
      ], 'The speed is independent of the motion of source and observer.', 'Invariance of c'),
      mc('transfer', 'A sealed, windowless train glides along a perfectly smooth straight track at constant speed. What can an experiment inside it reveal about its speed?', [
        ['Nothing: all inertial frames are equivalent', 'Correct.'],
        ['Its speed, by timing light across the carriage', 'Light has speed c in every inertial frame.'],
        ['Its speed, by dropping a ball', 'The ball falls straight down in the train frame.'],
        ['Its direction, by a pendulum', 'A pendulum behaves as on a platform.'],
      ], 'This is the principle of relativity.', 'Principle of relativity'),
      mc('interpretation', 'Michelson and Morley expected a shift of about 0.44 fringe and saw less than 0.02. What is the best reading of this result?', [
        ['There is no detectable motion relative to a light medium, as the postulates imply', 'Correct.'],
        ['The Earth is at rest in the universe', 'The Earth moves round the Sun, changing direction over the year.'],
        ['The apparatus was too short to see anything', 'The predicted shift was over twenty times the sensitivity.'],
        ['Light slows down along the Earth’s motion', 'Then a shift would have been seen.'],
      ], 'The null result is what invariance of c predicts.', 'Ether'),
    ],
  },
  {
    id: 'sr-u1-1-2',
    title: 'Simultaneity',
    core: r`Two events that happen at the same time in one frame need not do so in another. This **relativity of simultaneity** is the root of every surprise in special relativity.

**Einstein’s train.** Lightning strikes both ends of a moving train. An observer on the platform halfway between the strikes receives both flashes together and calls the strikes simultaneous. An observer at the middle of the train moves toward the front flash, receives it first, and, since light has speed $c$ in the train frame too, concludes that the front strike happened first.

**The formula.** If two events are separated by $\Delta t$ and $\Delta x$ in frame S, then in a frame S′ moving at $v$ along $x$
$$\Delta t'=\gamma\left(\Delta t-\frac{v\,\Delta x}{c^2}\right),\qquad \gamma=\frac1{\sqrt{1-v^2/c^2}} .$$
For events simultaneous in S ($\Delta t=0$), $\Delta t'=-\gamma v\Delta x/c^2$: the event further along the direction of motion happens *earlier* in S′.

Two strikes 600 m apart, viewed from a frame moving at $0.6c$ ($\gamma=1.25$), are $1.25\times0.6\times600/c\approx1.50$ μs apart.

**Causality survives.** The order of two events can be reversed only if $|\Delta x|>c|\Delta t|$, so that no signal could connect them. An event 3 light-years away and 1 year later is simultaneous with the first event in a frame moving at $c/3$, and in faster frames it comes first, but neither event could have caused the other.`,
    terms: [
      ['Event', 'Something that happens at a single place and time, labelled (t, x, y, z).'],
      ['Relativity of simultaneity', 'Events simultaneous in one inertial frame are generally not simultaneous in another.'],
      ['Lorentz factor', 'γ = 1/√(1 − v²/c²), at least 1.'],
      ['Causality', 'A cause precedes its effect in every frame; this holds for events a signal at speed ≤ c could connect.'],
      ['Clock synchronisation', 'Setting distant clocks by light signals, assuming the same speed c in both directions.'],
    ],
    math: [
      [r`\Delta t'=\gamma\left(\Delta t-v\Delta x/c^2\right)`, 'Time separation in a frame moving at v.'],
      [r`\gamma=1/\sqrt{1-\beta^2}`, 'The Lorentz factor.'],
    ],
    example: {
      title: 'Strikes on a platform',
      q: r`Two lightning strikes 900 m apart are simultaneous in the platform frame. How far apart in time are they for a rocket passing at $0.8c$?`,
      a: r`$\gamma=5/3$, so $|\Delta t'|=\gamma v\Delta x/c^2=(5/3)(0.8)(900)/(2.998\times10^8)\approx4.00$ μs. The strike ahead of the rocket comes first.`,
    },
    pitfall: ['“The strikes only seem non-simultaneous because light takes time to arrive.”', 'The time difference remains after the light travel time is subtracted; it is a property of the frame, not of the signals.'],
    extension: ['Conventionality', 'Einstein’s synchronisation assumes the one-way speed of light equals its two-way speed; only the round-trip speed can be measured without a convention.'],
    checks: [
      { p: 'Two events are simultaneous in S and 600 m apart along x. How far apart in time are they, in μs, in a frame moving at 0.6c along x? Three decimals.', hint: r`$|\Delta t'|=\gamma v\Delta x/c^2$ with $\gamma=1.25$.`, num: 1.501, tol: 0.001, why: '1.25 × 0.6 × 600 / 2.998 × 10⁸ ≈ 1.501 μs.' },
      { p: 'Two events are simultaneous in S and 3 light-years apart. How many years apart are they in a frame moving at 0.8c along the line joining them? Two decimals.', hint: r`$|\Delta t'|=\gamma\beta\,(\Delta x/c)$ with $\gamma=5/3$.`, num: 4.0, tol: 0.01, why: '(5/3)(0.8)(3 yr) = 4.00 yr.' },
    ],
    qs: [
      nq('application', 'Two strikes 900 m apart are simultaneous on the ground. How far apart in time are they, in μs, for a rocket moving at 0.8c along the line joining them? Three decimals.', 4.003, 0.001, r`$(5/3)(0.8)(900)/2.998\times10^8\approx4.003$ μs.`, 'Relativity of simultaneity'),
      nq('application', 'Event B happens 3 light-years from event A and 1 year after it. In a frame moving at βc along the line from A to B the two are simultaneous. What is β? Three decimals.', 0.333, 0.001, r`$\Delta t'=0$ needs $v=c^2\Delta t/\Delta x=c/3$.`, 'Causality'),
      nq('application', 'What is the Lorentz factor γ at 0.9c? Three decimals.', 2.294, 0.001, r`$1/\sqrt{1-0.81}\approx2.294$.`, 'Lorentz factor'),
      mc('concept', 'For which pairs of events can different inertial observers disagree about which happened first?', [
        ['Pairs too far apart in space for light to link them', 'Correct.'],
        ['Any pair of events', 'Not for events a light signal could connect.'],
        ['Only events at the same place', 'Those have the same order in every frame.'],
        ['None: time order is absolute', 'Simultaneity is relative.'],
      ], 'Order can flip only if |Δx| > c|Δt|.', 'Causality'),
      mc('transfer', 'Strikes at both ends of a train are simultaneous for the platform. The train moves toward the east. Which strike comes first in the train frame?', [
        ['The eastern (front) strike', 'Correct.'],
        ['The western (rear) strike', 'Δt′ = −γvΔx/c² is negative for the front.'],
        ['They are simultaneous in the train frame too', 'Simultaneity is frame-dependent.'],
        ['It depends on where the observer stands in the train', 'Corrected for light travel time, every train observer agrees.'],
      ], 'The event further along the direction of motion happens earlier in the moving frame.', 'Relativity of simultaneity'),
      mc('interpretation', 'A supernova and a radio burst are 10 light-years apart and 2 years apart in one frame. What does this say about a causal link between them?', [
        ['Neither could have caused the other, since light could not cover the distance in time', 'Correct.'],
        ['The supernova certainly caused the burst', 'Light would need 10 years.'],
        ['The burst caused the supernova in some frames', 'No signal at or below c links them.'],
        ['Nothing, because time order is the same in every frame', 'Their order depends on the frame.'],
      ], '10 ly > c × 2 yr: the separation is spacelike.', 'Causality'),
    ],
  },
  {
    id: 'sr-u1-1-3',
    title: 'Spacetime Diagrams',
    core: r`A **spacetime diagram** plots $ct$ upward and $x$ across, so light rays run at 45°. A particle’s history is its **world line**: vertical for a body at rest, tilted for a moving one, never flatter than 45°.

**The Lorentz transformation.** The coordinates of an event in a frame S′ moving at $v$ along $x$ are
$$ct'=\gamma\,(ct-\beta x),\qquad x'=\gamma\,(x-\beta\,ct),\qquad y'=y,\quad z'=z .$$
It replaces the Galilean $x'=x-vt$, $t'=t$ and reduces to it when $\beta\ll1$.

**The moving axes.** The $ct'$ axis is the world line $x'=0$, that is $x=\beta ct$: it tilts from the $ct$ axis by $\arctan\beta$. The $x'$ axis, $ct'=0$, is the line $ct=\beta x$: it tilts up from the $x$ axis by the same angle. The two axes close in like scissors on the 45° light line, which is why both frames measure the same light speed. For $\beta=0.6$ each axis tilts by $30.96°$.

**Reading a diagram.** Lines parallel to the $x'$ axis join events simultaneous in S′. The event $(ct,x)=(5,3)$ light-years lies on the $ct'$ axis for $\beta=0.6$: $x'=1.25(3-0.6\times5)=0$ and $ct'=1.25(5-0.6\times3)=4$ light-years.

**The light cone.** The 45° lines through an event split spacetime into its absolute future, its absolute past and an elsewhere region whose events no signal can reach.`,
    terms: [
      ['World line', 'The path of a particle through spacetime.'],
      ['Lorentz transformation', 'The linear map between coordinates of two inertial frames that preserves c.'],
      ['Light cone', 'The set of events reachable from an event by light signals, at 45° on a spacetime diagram.'],
      ['Line of simultaneity', 'A line of constant t′; it is parallel to the x′ axis.'],
      ['Boost', 'A Lorentz transformation to a frame moving with constant velocity.'],
    ],
    math: [
      [r`ct'=\gamma(ct-\beta x),\quad x'=\gamma(x-\beta ct)`, 'Lorentz transformation along x.'],
      [r`\tan\alpha=\beta`, 'Tilt of the ct′ and x′ axes.'],
    ],
    example: {
      title: 'An event on the moving time axis',
      q: r`In frame S an event is at $ct=5$ ly, $x=3$ ly. Where is it in a frame moving at $0.6c$?`,
      a: r`$\gamma=1.25$; $ct'=1.25(5-1.8)=4$ ly and $x'=1.25(3-3)=0$. It happens at the origin of S′, 4 years after the shared origin event.`,
    },
    pitfall: ['“The moving x′ axis tilts downward, like a rotated axis.”', 'Both primed axes tilt toward the light line; a Lorentz boost is not a rotation.'],
    extension: ['Rapidity', 'Writing β = tanh φ turns the boost into ct′ = ct cosh φ − x sinh φ, a hyperbolic rotation.'],
    checks: [
      { p: 'By how many degrees does the ct′ axis tilt from the ct axis for β = 0.6? Two decimals.', hint: r`$\alpha=\arctan\beta$.`, num: 30.96, tol: 0.01, why: 'arctan 0.6 ≈ 30.96°.' },
      { p: 'An event is at ct = 5 ly, x = 3 ly in S. What is ct′, in light-years, for a frame moving at 0.6c? Two decimals.', hint: r`$ct'=\gamma(ct-\beta x)$ with $\gamma=1.25$.`, num: 4.0, tol: 0.01, why: '1.25 × (5 − 1.8) = 4.00 ly.' },
    ],
    qs: [
      nq('application', 'An event has ct = 2 m, x = 5 m in S. What is x′, in metres, for a frame moving at 0.8c? Three decimals.', 5.667, 0.001, r`$\gamma=5/3$; $x'=(5/3)(5-0.8\times2)\approx5.667$ m.`, 'Lorentz transformation'),
      nq('application', 'By how many degrees does the x′ axis tilt above the x axis for β = 0.8? Two decimals.', 38.66, 0.01, r`$\arctan0.8\approx38.66°$.`, 'Boost'),
      nq('application', 'An event has ct = 4 ly, x = 5 ly in S. What is x′, in light-years, for a frame moving at 0.6c? Two decimals.', 3.25, 0.01, r`$1.25(5-0.6\times4)=3.25$ ly.`, 'Lorentz transformation'),
      mc('concept', 'Why can no world line be flatter than 45° on a spacetime diagram with ct upward?', [
        ['A flatter line would mean travelling faster than light', 'Correct.'],
        ['Because time must always increase', 'A flatter line still has increasing time.'],
        ['Because the axes are in different units', 'Using ct makes them the same units.'],
        ['Because world lines must be straight', 'Accelerated world lines curve.'],
      ], 'The slope dx/d(ct) = β must be below 1.', 'World line'),
      mc('transfer', 'Two events lie on a line parallel to the x′ axis of frame S′. What can you conclude?', [
        ['They are simultaneous in S′', 'Correct.'],
        ['They are simultaneous in S', 'Only lines parallel to the x axis mean that.'],
        ['They happen at the same place in S′', 'That needs a line parallel to the ct′ axis.'],
        ['They are joined by a light ray', 'Light rays run at 45°.'],
      ], 'Lines of constant t′ are parallel to the x′ axis.', 'Line of simultaneity'),
      mc('interpretation', 'As β → 1, what happens to the ct′ and x′ axes on the S diagram?', [
        ['Both close in on the 45° light line', 'Correct.'],
        ['They stay perpendicular and rotate', 'A boost is not a rotation.'],
        ['They swap places', 'They approach but never cross the light line.'],
        ['They move away from the light line', 'Both tilt toward it by arctan β.'],
      ], 'Each tilts by arctan β, approaching 45°.', 'Boost'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'sr-u2-2-1',
    title: 'Time Dilation',
    core: r`A clock moving at speed $v$ runs slow by the Lorentz factor. If a clock ticks an interval $\Delta\tau$ in its own rest frame (its **proper time**), observers who see it moving measure
$$\Delta t=\gamma\,\Delta\tau .$$

**The light clock.** A pulse bounces between mirrors a distance $D$ apart: one tick takes $2D/c$ at rest. Seen moving, the pulse travels diagonally, a longer path at the same speed $c$, and Pythagoras gives exactly the factor $\gamma$.

**Muons.** Cosmic-ray muons are made about 10 km up and live $\tau=2.197$ μs at rest. Without dilation, even at $c$ they would travel only about 660 m on average. At $0.995c$, $\gamma\approx10.01$ and their mean range is $\gamma\beta c\tau\approx6.56$ km, so many reach the ground.

**Everyday clocks.** For small speeds $\gamma-1\approx\beta^2/2$. A GPS satellite at 3874 m/s loses about 7.2 μs per day to this effect (gravity makes it gain more, about 45 μs per day, which is general relativity).

**The twin paradox.** A twin who flies out at $0.8c$ and back while 10 years pass on Earth ages only 6 years. The situation is not symmetric: the travelling twin changes inertial frame at turnaround, the Earth twin does not.`,
    terms: [
      ['Proper time', 'Time measured by a clock in its own rest frame, between events at the same place in that frame.'],
      ['Time dilation', 'A moving clock is measured to run slow: Δt = γΔτ.'],
      ['Light clock', 'A thought-experiment clock built from a light pulse between two mirrors.'],
      ['Mean lifetime', 'The average time before an unstable particle decays, measured in its rest frame.'],
      ['Twin paradox', 'The travelling twin ages less; the asymmetry is the change of inertial frame.'],
    ],
    math: [
      [r`\Delta t=\gamma\,\Delta\tau`, 'Time dilation.'],
      [r`\gamma-1\approx\tfrac12\beta^2\quad(\beta\ll1)`, 'Slow-speed approximation.'],
    ],
    example: {
      title: 'How far does a muon get?',
      q: r`A muon (mean life 2.197 μs) moves at $0.995c$. What is its mean distance before decay in the Earth frame?`,
      a: r`$\gamma=1/\sqrt{1-0.995^2}\approx10.01$; distance $=\gamma\beta c\tau\approx10.01\times0.995\times2.998\times10^8\times2.197\times10^{-6}\approx6.56$ km.`,
    },
    pitfall: ['“The moving clock is broken or slowed by its motion through something.”', 'Each observer sees the other’s clocks run slow; the effect is about measurements in different frames, not about a mechanism inside the clock.'],
    extension: ['Particle accelerators', 'Muons stored at γ ≈ 29.3 in the Brookhaven and Fermilab rings live about 64 μs in the lab, exactly as time dilation predicts.'],
    checks: [
      { p: 'What is γ for a muon at 0.995c? Two decimals.', hint: r`$\gamma=1/\sqrt{1-\beta^2}$.`, num: 10.01, tol: 0.01, why: '1/√(1 − 0.990025) ≈ 10.01.' },
      { p: 'A muon (τ = 2.197 μs) moves at 0.995c. What is its mean range in the Earth frame, in km? Two decimals.', hint: r`Range $=\gamma\beta c\tau$.`, num: 6.56, tol: 0.01, why: '10.01 × 0.995 × 2.998 × 10⁸ × 2.197 × 10⁻⁶ m ≈ 6.56 km.' },
    ],
    qs: [
      nq('application', 'An astronaut travels at 0.8c while 6.0 years pass on Earth. How many years pass for the astronaut? One decimal.', 3.6, 0.1, r`$\Delta\tau=\Delta t/\gamma=6.0\times0.6=3.6$ yr.`, 'Time dilation'),
      nq('application', 'A GPS satellite moves at 3874 m/s. Using γ − 1 ≈ β²/2, how many microseconds per day does its clock lose to time dilation? Two decimals.', 7.21, 0.01, r`$\tfrac12(3874/2.998\times10^8)^2\times86400\text{ s}\approx7.21$ μs.`, 'Time dilation'),
      nq('application', 'At what fraction of c is γ = 2? Three decimals.', 0.866, 0.001, r`$\beta=\sqrt{1-1/4}\approx0.866$.`, 'Time dilation'),
      mc('concept', 'Which interval is the proper time?', [
        ['The one measured by a clock present at both events', 'Correct.'],
        ['The longest interval any observer measures', 'Proper time is the shortest.'],
        ['The interval measured on Earth', 'Only if both events happen at one place on Earth.'],
        ['The interval measured by the fastest observer', 'Speed is relative.'],
      ], 'Proper time is measured where the two events happen at the same place.', 'Proper time'),
      mc('transfer', 'Pions made in an accelerator live longer in the lab than at rest. In the pion’s own frame, how does it reach the detector?', [
        ['The lab distance is length-contracted, so less distance must be covered', 'Correct.'],
        ['Its internal clock is slowed in its own frame', 'In its rest frame it lives its normal lifetime.'],
        ['It travels faster than light', 'Nothing does.'],
        ['It does not reach the detector in its own frame', 'All frames agree on whether it arrives.'],
      ], 'Time dilation in one frame is length contraction in the other.', 'Time dilation'),
      mc('interpretation', 'Twins compare ages after one flew to a star and back at 0.8c. Why is the traveller younger rather than the stay-at-home twin?', [
        ['Only the traveller changed inertial frames, so the situation is not symmetric', 'Correct.'],
        ['Motion relative to the stars slows clocks', 'There is no absolute rest frame.'],
        ['The Earth twin moved relative to the traveller', 'True, but the Earth twin stayed in one frame.'],
        ['They are the same age when they meet', 'Clocks that reunite show different readings.'],
      ], 'The Earth twin’s world line is straight; the traveller’s bends.', 'Twin paradox'),
    ],
  },
  {
    id: 'sr-u2-2-2',
    title: 'Length Contraction',
    core: r`An object of length $L_0$ in its own rest frame (its **proper length**) is measured shorter along its motion:
$$L=\frac{L_0}{\gamma} .$$
Lengths perpendicular to the motion are unchanged.

**Why.** Measuring a moving rod means marking both ends *at the same time* in your frame. Events simultaneous for you are not simultaneous for the rod, and the Lorentz transformation turns that difference into a shorter length.

**Examples.** A 100 m spaceship at $0.6c$ ($\gamma=1.25$) is 80 m long in the Earth frame. In a muon’s frame at $0.995c$, 10 km of atmosphere shrinks to about 0.999 km, which it crosses within its normal life: the muon and the Earth tell the same story in different words.

**Tilted rods.** A rod at 30° to the direction of motion in its rest frame has its parallel component shortened, so it looks steeper: $\tan\theta'=\gamma\tan\theta$, giving about 43.9° at $0.8c$.

**The ladder (barn–pole) paradox.** A 20 m pole and a 15 m barn: at $\beta=0.661$ ($\gamma=4/3$) the pole fits in the barn frame. In the pole frame the barn is shorter still. Both are right, because “both doors closed at once” is simultaneous only in the barn frame.

(What a camera *photographs* is different again: light from the far end left earlier, and a moving sphere still looks round. This is Terrell–Penrose rotation.)`,
    terms: [
      ['Proper length', 'The length of an object measured in its own rest frame.'],
      ['Length contraction', 'A moving object is measured shorter along its motion, L = L₀/γ.'],
      ['Transverse length', 'A length perpendicular to the motion, unchanged by a boost.'],
      ['Ladder paradox', 'A puzzle about a pole fitting a barn, resolved by the relativity of simultaneity.'],
      ['Terrell–Penrose rotation', 'What a moving object looks like in a photograph, as opposed to its measured shape.'],
    ],
    math: [
      [r`L=L_0/\gamma`, 'Length contraction along the motion.'],
      [r`\tan\theta'=\gamma\tan\theta`, 'Angle of a moving rod measured from the direction of motion.'],
    ],
    example: {
      title: 'Fitting the pole',
      q: r`How fast must a 20 m pole move to fit, in the barn frame, inside a 15 m barn?`,
      a: r`$\gamma=20/15=4/3$, so $\beta=\sqrt{1-(3/4)^2}\approx0.661$.`,
    },
    pitfall: ['“Length contraction squashes objects in all directions.”', 'Only the dimension along the motion shrinks; the transverse dimensions stay the same.'],
    extension: ['Bell’s spaceship paradox', 'Two rockets accelerating identically keep a fixed separation in the launch frame, so a string between them, which tries to contract, is stretched and breaks.'],
    checks: [
      { p: 'How long, in metres, is a 100 m spaceship moving at 0.6c, as measured from Earth? One decimal.', hint: r`$L=L_0/\gamma$ with $\gamma=1.25$.`, num: 80.0, tol: 0.1, why: '100/1.25 = 80.0 m.' },
      { p: 'In the frame of a muon at 0.995c, how thick (in km) is a 10 km layer of atmosphere? Three decimals.', hint: r`$L=10/\gamma$ with $\gamma\approx10.01$.`, num: 0.999, tol: 0.001, why: '10/10.0125 ≈ 0.999 km.' },
    ],
    qs: [
      nq('application', 'At what fraction of c is a rod measured at 60 % of its proper length? Three decimals.', 0.8, 0.001, r`$1/\gamma=0.6$ so $\beta=0.8$.`, 'Length contraction'),
      nq('application', 'A rod makes 30° with the x axis in its rest frame and moves along x at 0.8c. What angle, in degrees, does it make in the lab? One decimal.', 43.9, 0.1, r`$\tan\theta'=(5/3)\tan30°$ gives 43.9°.`, 'Length contraction'),
      nq('application', 'How fast, as a fraction of c, must a 20 m pole move to fit in a 15 m barn in the barn frame? Three decimals.', 0.661, 0.001, r`$\gamma=4/3$, $\beta=\sqrt{1-0.5625}\approx0.661$.`, 'Ladder paradox'),
      mc('concept', 'Why does measuring the length of a moving rod involve simultaneity?', [
        ['Both ends must be marked at the same time in the measuring frame', 'Correct.'],
        ['Light from the ends arrives at different times', 'That is about seeing, not measuring.'],
        ['The rod changes length while it moves', 'Its proper length is constant.'],
        ['It does not; length is absolute', 'Length depends on the frame.'],
      ], 'Simultaneity in one frame is not simultaneity in the other.', 'Length contraction'),
      mc('transfer', 'A cube moves at 0.8c along one edge. What shape is it measured to have?', [
        ['A box shortened to 0.6 of its side along the motion, other sides unchanged', 'Correct.'],
        ['A smaller cube', 'Transverse sides do not change.'],
        ['A cube of the same size', 'The parallel side contracts.'],
        ['A box longer along the motion', 'It contracts, not stretches.'],
      ], 'Only the parallel dimension contracts, by 1/γ = 0.6.', 'Transverse length'),
      mc('interpretation', 'In the ladder paradox, the barn observer says the pole fit with both doors shut at once; the pole observer says it never fit. Who is right?', [
        ['Both: “both doors shut at once” holds only in the barn frame', 'Correct.'],
        ['Only the barn observer', 'The pole frame is equally valid.'],
        ['Only the pole observer', 'The barn frame is equally valid.'],
        ['Neither: the pole must break', 'With doors opened in time, nothing breaks.'],
      ], 'The disagreement is about simultaneity of the door events.', 'Ladder paradox'),
    ],
  },
  {
    id: 'sr-u2-2-3',
    title: 'Velocity Addition',
    core: r`If an object moves at $u'$ along $x$ in frame S′, and S′ moves at $v$ relative to S, then in S
$$u=\frac{u'+v}{1+u'v/c^2} .$$
It follows from differentiating the Lorentz transformation. For small speeds the denominator is close to 1 and we recover $u=u'+v$.

**No speed exceeds c.** A probe fired at $0.6c$ from a ship moving at $0.6c$ moves at $1.2/1.36\approx0.882c$, not $1.2c$. Two ships approaching Earth at $0.8c$ from opposite sides each see the other at $1.6/1.64\approx0.976c$. If $u'=c$ then $u=c$ exactly: the second postulate is built in.

**Going the other way.** The speed in the moving frame is $u'=(u-v)/(1-uv/c^2)$. A probe moving at $0.5c$ in the Earth frame is seen from a ship at $0.8c$ moving backward at $(0.5-0.8)/(1-0.4)=-0.5c$.

**Rapidity.** With $\beta=\tanh\phi$, collinear boosts simply add rapidities: $\phi=\phi_1+\phi_2$.

**Fizeau’s experiment** (1851). Light in water moving at $v$ travels at $c/n+v(1-1/n^2)$, to first order. For water ($n=1.33$) the “drag coefficient” $1-1/n^2\approx0.435$ was measured long before relativity explained it.`,
    terms: [
      ['Velocity addition', 'u = (u′ + v)/(1 + u′v/c²) for collinear motion.'],
      ['Relative speed', 'The speed of one object measured in the rest frame of another.'],
      ['Rapidity', 'φ = artanh β, which adds for collinear boosts.'],
      ['Fresnel drag coefficient', '1 − 1/n², the fraction of a medium’s speed passed on to light inside it.'],
      ['Closing speed', 'The rate at which the distance between two objects shrinks in a third frame; it can exceed c.'],
    ],
    math: [
      [r`u=\frac{u'+v}{1+u'v/c^2}`, 'Relativistic velocity addition.'],
      [r`\tanh^{-1}\beta=\tanh^{-1}\beta_1+\tanh^{-1}\beta_2`, 'Rapidities add.'],
    ],
    example: {
      title: 'A probe from a fast ship',
      q: r`A ship moving at $0.9c$ fires a probe forward at $0.9c$ relative to the ship. How fast is the probe in the Earth frame?`,
      a: r`$u=1.8/(1+0.81)\approx0.9945c$.`,
    },
    pitfall: ['“Two ships approaching at 0.8c each have a closing speed of 1.6c, which breaks relativity.”', 'A closing speed in the Earth frame may exceed c; what cannot is the speed of one ship in the other’s rest frame, 0.976c.'],
    extension: ['Aberration', 'The transverse velocity components transform too, which tilts the apparent direction of starlight for a moving observer.'],
    checks: [
      { p: 'A ship at 0.6c fires a probe forward at 0.6c relative to itself. What is the probe’s speed in the Earth frame, as a fraction of c? Three decimals.', hint: r`$u=(0.6+0.6)/(1+0.36)$.`, num: 0.882, tol: 0.001, why: '1.2/1.36 ≈ 0.882.' },
      { p: 'A ship at 0.9c fires a probe forward at 0.9c relative to itself. What is the probe’s speed in the Earth frame, as a fraction of c? Four decimals.', hint: r`$u=1.8/1.81$.`, num: 0.9945, tol: 0.0001, why: '1.8/1.81 ≈ 0.9945.' },
    ],
    qs: [
      nq('application', 'Two ships approach Earth from opposite sides, each at 0.8c. How fast does one move in the other’s rest frame, as a fraction of c? Four decimals.', 0.9756, 0.0001, r`$1.6/1.64\approx0.9756$.`, 'Relative speed'),
      nq('application', 'A probe moves at +0.5c in the Earth frame. What is its velocity, as a fraction of c, in the frame of a ship moving at +0.8c? One decimal.', -0.5, 0.01, r`$(0.5-0.8)/(1-0.4)=-0.5$.`, 'Velocity addition'),
      nq('application', 'What is the Fresnel drag coefficient 1 − 1/n² for water (n = 1.33)? Three decimals.', 0.435, 0.001, r`$1-1/1.7689\approx0.435$.`, 'Fresnel drag coefficient'),
      mc('concept', 'A ship moving at 0.5c shines a laser forward. What speed does Earth measure for the light?', [
        ['c', 'Correct.'],
        ['1.5c', 'That is the Galilean answer.'],
        ['0.5c', 'Light does not slow down.'],
        ['c/1.5', 'u = (c + v)/(1 + v/c) = c.'],
      ], 'Setting u′ = c in the addition law gives u = c.', 'Velocity addition'),
      mc('transfer', 'Three boosts of rapidity 0.5 each are applied one after another along x. What is the final β?', [
        ['tanh 1.5 ≈ 0.905', 'Correct.'],
        ['3 tanh 0.5 ≈ 1.39', 'Velocities do not add linearly.'],
        ['tanh 0.5 ≈ 0.462', 'Rapidities add.'],
        ['1, the speed of light', 'Finite rapidity never reaches c.'],
      ], 'Collinear rapidities add to 1.5.', 'Rapidity'),
      mc('interpretation', 'Fizeau found light in moving water gains only 0.435 of the water’s speed. What does relativity say about this?', [
        ['It is exactly the first-order velocity addition of c/n and v', 'Correct.'],
        ['The water drags only part of the ether', 'That was the pre-relativity explanation.'],
        ['The experiment must be wrong', 'It has been repeated many times.'],
        ['Light in water exceeds c', 'c/n + 0.435v is far below c.'],
      ], 'Expanding (c/n + v)/(1 + v/(nc)) gives c/n + v(1 − 1/n²).', 'Fresnel drag coefficient'),
    ],
  },
  {
    id: 'sr-u2-2-4',
    title: 'The Invariant Interval',
    core: r`Different frames disagree about $\Delta t$ and $\Delta x$, but they all agree on the **spacetime interval**
$$\Delta s^2=(c\Delta t)^2-\Delta x^2-\Delta y^2-\Delta z^2 .$$
Substituting the Lorentz transformation shows it unchanged, just as rotations leave $x^2+y^2$ unchanged.

**Three kinds of separation.**
- **Timelike** ($\Delta s^2>0$): a frame exists where both events happen at the same place, and $\tau=\Delta s/c$ is the proper time between them. One can cause the other.
- **Lightlike** ($\Delta s^2=0$): a light signal links them.
- **Spacelike** ($\Delta s^2<0$): a frame exists where they are simultaneous, and $\sqrt{-\Delta s^2}$ is the **proper distance**. Neither can cause the other.

**Example.** Events $c\Delta t=5$ ly, $\Delta x=3$ ly apart have $\Delta s^2=25-9=16$: proper time 4 years, measured in the frame moving at $\beta=3/5=0.6$. Swap the numbers ($c\Delta t=3$, $\Delta x=5$) and the separation is spacelike with proper distance 4 ly.

**Proper time along a path.** A clock measures $\tau=\int\sqrt{1-\beta^2}\,dt$. A round trip to a star 4 ly away at $0.8c$ takes 10 years on Earth but $10\times0.6=6$ years aboard. Straight (inertial) world lines have the *longest* proper time between two events, the reverse of Euclidean geometry.`,
    terms: [
      ['Spacetime interval', 'Δs² = (cΔt)² − Δx² − Δy² − Δz², the same in every inertial frame.'],
      ['Timelike', 'Δs² > 0: the events can be causally connected.'],
      ['Lightlike', 'Δs² = 0: the events lie on one light ray.'],
      ['Spacelike', 'Δs² < 0: no signal can connect the events.'],
      ['Proper distance', '√(−Δs²), the distance between spacelike events in the frame where they are simultaneous.'],
    ],
    math: [
      [r`\Delta s^2=(c\Delta t)^2-\Delta x^2-\Delta y^2-\Delta z^2`, 'The invariant interval (signature + − − −).'],
      [r`\tau=\int\sqrt{1-\beta^2}\,dt`, 'Proper time along a world line.'],
    ],
    example: {
      title: 'The frame where both events happen at one place',
      q: r`Two events are separated by $c\Delta t=5$ ly and $\Delta x=3$ ly. What proper time separates them, and in which frame is it measured?`,
      a: r`$\Delta s^2=25-9=16$, so $\tau=4$ yr. A frame moving at $\beta=\Delta x/(c\Delta t)=0.6$ sees both at the same place.`,
    },
    pitfall: ['“The straight path between two events has the least proper time, like the shortest distance in space.”', 'The minus signs reverse this: the inertial world line has the most proper time, which is why the travelling twin is younger.'],
    extension: ['Hyperbolae', 'Events at a fixed interval from the origin lie on a hyperbola (ct)² − x² = s², which boosts slide events along.'],
    checks: [
      { p: 'Two events are separated by cΔt = 5 ly and Δx = 3 ly. What proper time separates them, in years? One decimal.', hint: r`$\tau=\sqrt{25-9}$ yr.`, num: 4.0, tol: 0.1, why: '√16 = 4.0 yr.' },
      { p: 'For the same events, at what fraction of c must a frame move to see both at the same place? Two decimals.', hint: r`$\beta=\Delta x/(c\Delta t)$.`, num: 0.6, tol: 0.01, why: '3/5 = 0.60.' },
    ],
    qs: [
      nq('application', 'Two events are separated by cΔt = 3 ly and Δx = 5 ly. What is their proper distance, in light-years? One decimal.', 4.0, 0.1, r`$\sqrt{25-9}=4.0$ ly.`, 'Proper distance'),
      nq('application', 'A ship travels at 0.6c while 10 years pass on Earth. How many years does its clock record? One decimal.', 8.0, 0.1, r`$10\sqrt{1-0.36}=8.0$ yr.`, 'Spacetime interval'),
      nq('application', 'A twin travels to a star 4 ly away at 0.8c and returns at the same speed. How many years pass for the traveller? One decimal.', 6.0, 0.1, r`Earth time 10 yr; traveller $10\times0.6=6.0$ yr.`, 'Spacetime interval'),
      mc('concept', 'Why is Δs² more useful than Δt or Δx alone?', [
        ['All inertial observers agree on it', 'Correct.'],
        ['It is always positive', 'It can be negative or zero.'],
        ['It equals the distance light travels', 'Only for lightlike separations is it zero.'],
        ['It is the time measured on Earth', 'It is frame-independent.'],
      ], 'Δs² is a Lorentz invariant.', 'Spacetime interval'),
      mc('transfer', 'Events A and B have Δs² < 0. What must be true?', [
        ['Some inertial frame sees them as simultaneous', 'Correct.'],
        ['A caused B', 'No signal can link them.'],
        ['A light ray joins them', 'That needs Δs² = 0.'],
        ['They happen at one place in some frame', 'That needs Δs² > 0.'],
      ], 'Spacelike separation allows a frame with Δt′ = 0.', 'Spacelike'),
      mc('interpretation', 'Of all world lines between two timelike-separated events, which records the most proper time?', [
        ['The straight, inertial world line', 'Correct.'],
        ['The most curved world line', 'Curving reduces proper time.'],
        ['A light-speed zigzag', 'Light-speed segments record zero proper time.'],
        ['All record the same time', 'Proper time depends on the path.'],
      ], 'Spacetime geometry reverses the Euclidean triangle inequality.', 'Spacetime interval'),
    ],
  },
];

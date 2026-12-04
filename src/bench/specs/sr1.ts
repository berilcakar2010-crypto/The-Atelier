import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
export const C = 2.998e8;
export const TAU_MU = 2.197e-6;
const gamma = (b: number) => 1 / Math.sqrt(1 - b * b);

/** Michelson–Morley ether-theory fringe shift for arm length L (m), v = 3 × 10⁴ m/s, λ = 500 nm. */
export const mmShift = (L: number) => (2 * L * 3e4 ** 2) / (500e-9 * C ** 2);
/** Time separation (μs) in a frame moving at β of two events simultaneous in S and 900 m apart. */
export const simDt = (b: number) => ((gamma(b) * b * 900) / C) * 1e6;
/** Tilt (degrees) of the ct′ axis from the ct axis for speed β. */
export const axisTilt = (b: number) => (Math.atan(b) * 180) / Math.PI;
/** Mean muon range (km) at speed β. */
export const muonRange = (b: number) => (gamma(b) * b * C * TAU_MU) / 1e3;
/** Measured length (m) of a 100 m ship moving at β. */
export const shipLength = (b: number) => 100 * Math.sqrt(1 - b * b);
/** Earth-frame speed (units of c) of a probe fired at u′ from a ship moving at 0.7c. */
export const addTo07 = (u: number) => (u + 0.7) / (1 + 0.7 * u);
/** Proper time between events with cΔt = 5 and spatial separation Δx (light units). */
export const properTime = (dx: number) => Math.sqrt(25 - dx * dx);

/** Special Relativity benches, units 1–2. */
export const SR_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'sr-u1-1-1',
    title: 'Design the Ether Test',
    intro: 'Michelson and Morley expected a fringe shift ΔN = 2Lv²/(λc²) from the Earth’s motion through an ether.',
    rounds: [
      dial({
        prompt: r`With $v=3.0\times10^4$ m/s and $\lambda=500$ nm, slide the arm length until the ether theory predicts a shift of **0.40** fringe.`,
        label: 'L (m)', range: [1, 30], step: 0.01, start: 20,
        value: mmShift, target: 0.4, tol: 0.01,
        readout: (L) => `ΔN = ${mmShift(L).toFixed(4)}`,
        reveal: (L) => `You chose L = ${L.toFixed(2)} m. L = 0.40 λc²/(2v²) ≈ 9.99 m; the real apparatus used about 11 m of folded path and saw almost no shift.`,
        why: 'Solve ΔN = 2Lv²/(λc²) for L.',
      }),
      sort('Does this follow from Einstein’s two postulates?', ['Follows', 'Does not follow'], [
        ['Light from a moving lamp is measured at speed c', 0],
        ['No experiment in a smoothly moving closed lab reveals its speed', 0],
        ['Distant events simultaneous in one frame need not be in another', 0],
        ['There is a preferred rest frame for light', 1],
        ['Light speeds add like ordinary speeds', 1],
        ['All clocks everywhere agree on the time between any two events', 1],
      ], 'The postulates give one speed of light in every inertial frame and no preferred frame; absolute time cannot survive.'),
    ],
  },
  {
    id: 'sr-u1-1-2',
    title: 'Pull the Strikes 2 μs Apart',
    intro: 'Events simultaneous in S are separated by Δt′ = γvΔx/c² in a frame moving at v.',
    rounds: [
      dial({
        prompt: r`Two lightning strikes 900 m apart are simultaneous on the ground. Slide the rocket’s speed until they are **2.00 μs** apart in its frame.`,
        label: 'β', range: [0, 0.99], step: 0.0001, start: 0.2,
        value: simDt, target: 2, tol: 0.01,
        readout: (b) => `Δt′ = ${simDt(b).toFixed(4)} μs`,
        reveal: (b) => `You chose β = ${b.toFixed(4)}. γβ = 2 μs × c/900 m ≈ 0.666 gives β ≈ 0.5544.`,
        why: 'Solve γβ = cΔt′/Δx for β.',
      }),
      pick('Pick every statement that all inertial observers agree on.', [
        ['The speed of light in vacuum', true],
        ['Whether two events at the same place and time coincide', true],
        ['The order of two events that a light signal connects', true],
        ['The interval Δs² between two events', true],
        ['Whether two distant events are simultaneous', false],
        ['The time between two distant events', false],
      ], 'Invariants and causal order are shared; simultaneity and time separations of distant events are not.'),
    ],
  },
  {
    id: 'sr-u1-1-3',
    title: 'Tilt the Axes to 20°',
    intro: 'On a spacetime diagram the ct′ and x′ axes of a moving frame each tilt by arctan β toward the light line.',
    rounds: [
      dial({
        prompt: r`Slide the frame’s speed until its $ct'$ axis tilts **20°** from the $ct$ axis.`,
        label: 'β', range: [0, 0.99], step: 0.0001, start: 0.6,
        value: axisTilt, target: 20, tol: 0.05,
        readout: (b) => `tilt = ${axisTilt(b).toFixed(3)}°`,
        reveal: (b) => `You chose β = ${b.toFixed(4)}. β = tan 20° ≈ 0.3640.`,
        why: 'The tilt angle is arctan β.',
      }),
      match('Match each line on a spacetime diagram (ct upward) with what it shows.', [
        ['A vertical line', 'A body at rest in S'],
        ['A line at 45°', 'A light signal'],
        ['A straight line steeper than 45°', 'Uniform motion slower than light'],
        ['A curved line, everywhere steeper than 45°', 'Accelerated motion'],
        ['A horizontal line', 'Events simultaneous in S'],
      ], 'Slope dx/d(ct) = β: zero at rest, one for light, varying when accelerated; horizontal lines have constant t.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'sr-u2-2-1',
    title: 'Send a Muon 5 km',
    intro: 'A muon lives τ = 2.197 μs at rest; in the Earth frame its mean range is γβcτ.',
    rounds: [
      dial({
        prompt: r`Slide the muon’s speed until its mean range in the Earth frame is **5.00 km**.`,
        label: 'β', range: [0.9, 0.9999], step: 0.00001, start: 0.95,
        value: muonRange, target: 5, tol: 0.02,
        readout: (b) => `range = ${muonRange(b).toFixed(4)} km`,
        reveal: (b) => `You chose β = ${b.toFixed(5)}. γβ = 5 km/(cτ) ≈ 7.59 gives β ≈ 0.99143.`,
        why: 'Solve γβcτ = 5 km for β.',
      }),
      sort('Which time does each clock measure?', ['Proper time', 'Dilated time'], [
        ['A muon’s own clock, from its creation to its decay', 0],
        ['A ground clock timing that muon’s life', 1],
        ['An astronaut’s watch from launch to return', 0],
        ['Mission control’s clock for that round trip', 1],
        ['A satellite clock between two of its own ticks', 0],
        ['A ground station timing those satellite ticks', 1],
      ], 'Proper time is measured by the clock present at both events.'),
    ],
  },
  {
    id: 'sr-u2-2-2',
    title: 'Halve the Ship',
    intro: 'A body of proper length L₀ is measured at L₀/γ along its motion.',
    rounds: [
      dial({
        prompt: r`A ship is 100 m long at rest. Slide its speed until Earth measures it at **50.0 m**.`,
        label: 'β', range: [0, 0.99], step: 0.0001, start: 0.3,
        value: shipLength, target: 50, tol: 0.1,
        readout: (b) => `L = ${shipLength(b).toFixed(3)} m`,
        reveal: (b) => `You chose β = ${b.toFixed(4)}. γ = 2 needs β = √3/2 ≈ 0.8660.`,
        why: 'Solve √(1 − β²) = 1/2.',
      }),
      order('Put these 100 m ships in order of measured length, shortest first.', [
        'At 0.99c',
        'At 0.9c',
        'With γ = 2',
        'At 0.6c',
        'At 0.1c',
      ], 'L = 100/γ: about 14.1, 43.6, 50, 80 and 99.5 m.'),
    ],
  },
  {
    id: 'sr-u2-2-3',
    title: 'Reach 0.95c',
    intro: 'Velocities combine as u = (u′ + v)/(1 + u′v/c²).',
    rounds: [
      dial({
        prompt: r`A ship moves at $0.7c$. Slide the speed at which it fires a probe forward until the probe moves at **0.950c** in the Earth frame.`,
        label: 'u′/c', range: [0, 0.99], step: 0.0001, start: 0.3,
        value: addTo07, target: 0.95, tol: 0.001,
        readout: (u) => `u = ${addTo07(u).toFixed(5)}c`,
        reveal: (u) => `You chose u′ = ${u.toFixed(4)}c. u′ = (0.95 − 0.7)/(1 − 0.665) ≈ 0.7463c.`,
        why: 'Invert the addition law: u′ = (u − v)/(1 − uv/c²).',
      }),
      pick('Pick every true statement about relativistic velocity addition.', [
        ['Light emitted from a moving ship travels at c in every frame', true],
        ['For small speeds it reduces to u ≈ u′ + v', true],
        ['Collinear rapidities simply add', true],
        ['A closing speed measured in a third frame can exceed c', true],
        ['Two speeds below c can combine to more than c', false],
        ['The formula applies only to light', false],
      ], 'The law keeps every combined speed below c and is built from the Lorentz transformation.'),
    ],
  },
  {
    id: 'sr-u2-2-4',
    title: 'Find the Proper Time',
    intro: 'Every frame agrees on Δs² = (cΔt)² − Δx²; for timelike events τ = Δs/c.',
    rounds: [
      dial({
        prompt: r`Two events are $c\Delta t=5$ light-years apart in time. Slide their spatial separation until the proper time between them is **3.00 years**.`,
        label: 'Δx (ly)', range: [0, 4.99], step: 0.001, start: 1,
        value: properTime, target: 3, tol: 0.01,
        readout: (x) => `τ = ${properTime(x).toFixed(4)} yr`,
        reveal: (x) => `You chose Δx = ${x.toFixed(3)} ly. 25 − Δx² = 9 gives Δx = 4 ly.`,
        why: 'Solve (cΔt)² − Δx² = (cτ)².',
      }),
      sort('Classify each pair of events (light units).', ['Timelike', 'Lightlike', 'Spacelike'], [
        ['cΔt = 5, Δx = 3', 0],
        ['cΔt = 10, Δx = 0', 0],
        ['cΔt = 4, Δx = 4', 1],
        ['cΔt = 7, Δx = 7', 1],
        ['cΔt = 3, Δx = 5', 2],
        ['cΔt = 0, Δx = 2', 2],
      ], 'Sign of Δs² = (cΔt)² − Δx²: positive, zero or negative.'),
    ],
  },
];

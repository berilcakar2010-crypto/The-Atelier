import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Fall time √(2h/g) with g = 9.8. */
export const fallTime = (h: number) => Math.sqrt((2 * h) / 9.8);
/** km/h to m/s. */
export const kmhToMs = (v: number) => v / 3.6;
/** Small-swing pendulum period 2π√(L/9.8). */
export const pendulumPeriod = (L: number) => 2 * Math.PI * Math.sqrt(L / 9.8);
/** Scaled time τ = rt at t = 10. */
export const scaledTime = (rate: number) => 10 * rate;
/** |f′(x*)| = |2 − r| at the logistic map’s nonzero fixed point. */
export const logisticSlope = (rr: number) => Math.abs(2 - rr);
/** Newton cooling from 90° in a 20° room: temperature after 10 minutes. */
export const coolAt10 = (k: number) => 20 + 70 * Math.exp(-10 * k);
/** Discriminant τ² − 4Δ of [[0, 1], [−4, −c]]. */
export const dampDisc = (c: number) => c * c - 16;

/** Mathematical Modeling benches, units 1–3. */
export const MOD_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'mod-u1-1-1',
    title: 'Drop the Stone',
    intro: 'Without air resistance, fall time grows like the square root of height.',
    rounds: [
      dial({
        prompt: r`Slide the drop height $h$ until the model $t=\sqrt{2h/g}$ predicts a fall time of **3 s** ($g=9.8$).`,
        label: 'h (m)', range: [0, 80], step: 0.1, start: 10,
        value: fallTime, target: 3, tol: 0.02,
        readout: (h) => `t = ${fallTime(h).toFixed(3)} s`,
        reveal: (h) => `You chose h = ${h.toFixed(1)} m. h = gt²/2 = 9.8 · 9/2 = 44.1 m.`,
        why: 'Invert t = √(2h/g): h = gt²/2.',
      }),
      order('Put the steps of the modelling cycle in order.', [
        'State the question',
        'Make simplifying assumptions',
        'Formulate the equations',
        'Solve the model',
        'Interpret the solution',
        'Validate against data and revise',
      ], 'Question, assumptions, formulation, solution, interpretation, validation.'),
    ],
  },
  {
    id: 'mod-u1-1-2',
    title: 'Mind the Units',
    intro: 'One kilometre per hour is 1/3.6 metres per second.',
    rounds: [
      dial({
        prompt: r`Slide the speed in km/h until it equals **25 m/s**.`,
        label: 'speed (km/h)', range: [0, 150], step: 1, start: 50,
        value: kmhToMs, target: 25, tol: 0.2,
        readout: (v) => `${v.toFixed(0)} km/h = ${kmhToMs(v).toFixed(2)} m/s`,
        reveal: (v) => `You chose ${v.toFixed(0)} km/h. 25 × 3.6 = 90 km/h.`,
        why: 'Multiply m/s by 3600/1000 = 3.6.',
      }),
      sort('Is each quantity less or more than a million?', ['Less than a million', 'More than a million'], [
        ['Seconds in a day', 0],
        ['Minutes in a 365-day year', 0],
        ['Hours in a century of 365-day years', 0],
        ['Seconds in a 365-day year', 1],
        ['Heartbeats in a year at 70 per minute', 1],
        ['Millimetres in 10 km', 1],
      ], '86 400; 525 600; 876 000; 31 536 000; 36 792 000; 10 000 000.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'mod-u2-2-1',
    title: 'A Two-Second Pendulum',
    intro: 'The period scales as the square root of the length.',
    rounds: [
      dial({
        prompt: r`Slide the length $L$ until the period $2\pi\sqrt{L/g}$ is **2 s** ($g=9.8$).`,
        label: 'L (m)', range: [0.1, 2], step: 0.01, start: 0.5,
        value: pendulumPeriod, target: 2, tol: 0.02,
        readout: (L) => `T = ${pendulumPeriod(L).toFixed(3)} s`,
        reveal: (L) => `You chose L = ${L.toFixed(2)} m. L = g(T/2π)² ≈ 0.993 m.`,
        why: 'T² is proportional to L.',
      }),
      sort('Is each combination dimensionless? (ρ density, v speed, d length, μ viscosity, g acceleration, T time, L length)', ['Dimensionless', 'Has dimensions'], [
        ['ρvd/μ', 0],
        ['gT²/L', 0],
        ['v²/(gL)', 0],
        ['ρv²', 1],
        ['gL', 1],
        ['μ/ρ', 1],
      ], 'Add up the powers of M, L and T for each.'),
    ],
  },
  {
    id: 'mod-u2-2-2',
    title: 'Natural Units of Time',
    intro: 'Logistic growth runs on the clock τ = rt.',
    rounds: [
      dial({
        prompt: r`Slide the growth rate $r$ until $t=10$ days corresponds to scaled time $\tau=rt=$ **3**.`,
        label: 'r (per day)', range: [0, 1], step: 0.01, start: 0.1,
        value: scaledTime, target: 3, tol: 0.05,
        readout: (rr) => `τ = ${scaledTime(rr).toFixed(2)}`,
        reveal: (rr) => `You chose r = ${rr.toFixed(2)}. τ = 10r = 3 at r = 0.3.`,
        why: '1/r is the natural time unit.',
      }),
      match('Match each variable with its natural scale.', [
        ['N in logistic growth', 'K, the carrying capacity'],
        ['t in logistic growth', '1/r'],
        ['t for a mass on a spring', '√(m/k)'],
        ['t for a ball thrown up at v₀', 'v₀/g'],
      ], 'Scales come from the parameters with the right units.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'mod-u3-3-1',
    title: 'The First Doubling',
    intro: 'The logistic map’s fixed point loses stability when |f′(x*)| reaches 1.',
    rounds: [
      dial({
        prompt: r`Slide $r$ (from 1.5 up) until $|f'(x^*)|=|2-r|$ reaches **1**, where the fixed point of $x_{n+1}=rx_n(1-x_n)$ loses stability.`,
        label: 'r', range: [1.5, 4], step: 0.05, start: 2,
        value: logisticSlope, target: 1, tol: 0.05,
        readout: (rr) => `x* = ${(1 - 1 / rr).toFixed(3)}, |f′(x*)| = ${logisticSlope(rr).toFixed(2)}`,
        reveal: (rr) => `You chose r = ${rr.toFixed(2)}. At r = 3 the fixed point gives way to a 2-cycle.`,
        why: '|2 − r| = 1 at r = 3 (and at r = 1, below this range).',
      }),
      sort('For the logistic map, is the nonzero fixed point stable at each r?', ['Stable', 'Unstable'], [
        ['r = 1.5', 0],
        ['r = 2.5', 0],
        ['r = 2.9', 0],
        ['r = 3.2', 1],
        ['r = 3.5', 1],
        ['r = 3.9', 1],
      ], 'Stable exactly when 1 < r < 3.'),
    ],
  },
  {
    id: 'mod-u3-3-2',
    title: 'Coffee Break',
    intro: 'The cooling constant k sets how fast the excess temperature decays.',
    rounds: [
      dial({
        prompt: r`Coffee at 90° cools in a 20° room by $T'=-k(T-20)$. Slide $k$ until it reads **40°** after 10 minutes.`,
        label: 'k (per minute)', range: [0, 0.5], step: 0.001, start: 0.05,
        value: coolAt10, target: 40, tol: 0.5,
        readout: (k) => `T(10) = ${coolAt10(k).toFixed(2)}°`,
        reveal: (k) => `You chose k = ${k.toFixed(3)}. 70e^(−10k) = 20 gives k = ln(3.5)/10 ≈ 0.125.`,
        why: 'Solve 20 + 70e^(−10k) = 40.',
      }),
      sort('Is each equilibrium stable or unstable?', ['Stable', 'Unstable'], [
        ['y* = 1 of y′ = y(1 − y)', 0],
        ['T* = 20 of T′ = −0.1(T − 20)', 0],
        ['y* = −2 of y′ = y² − 4', 0],
        ['y* = 0 of y′ = y(1 − y)', 1],
        ['y* = 2 of y′ = y² − 4', 1],
        ['y* = 0 of y′ = y', 1],
      ], 'Stable where f′(y*) < 0.'),
    ],
  },
  {
    id: 'mod-u3-3-3',
    title: 'Critical Damping',
    intro: 'Spirals turn into nodes when τ² − 4Δ crosses zero.',
    rounds: [
      dial({
        prompt: r`For $x''+cx'+4x=0$, slide the damping $c$ until $\tau^2-4\Delta=c^2-16$ is **0**.`,
        label: 'c', range: [0, 8], step: 0.1, start: 1,
        value: dampDisc, target: 0, tol: 0.5,
        readout: (c) => `τ² − 4Δ = ${dampDisc(c).toFixed(2)} (${dampDisc(c) < 0 ? 'spiral' : 'node'})`,
        reveal: (c) => `You chose c = ${c.toFixed(1)}. Critical damping is c = 4.`,
        why: 'The trace is −c and the determinant 4.',
      }),
      match('Match each matrix with the type of equilibrium at the origin.', [
        ['[[−1, 0], [0, −2]]', 'Stable node'],
        ['[[1, 0], [0, −1]]', 'Saddle'],
        ['[[0, 1], [−1, 0]]', 'Centre'],
        ['[[−1, 2], [−2, −1]]', 'Stable spiral'],
        ['[[1, 0], [0, 2]]', 'Unstable node'],
      ], 'Use the trace, the determinant and τ² − 4Δ.'),
    ],
  },
];

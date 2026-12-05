import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { order, sort } from './helpers';

const r = String.raw;

/** Forward Euler energy factor after time 10 for a unit-frequency oscillator with step h. */
export const eulerEnergy = (h: number) => Math.exp((10 / h) * Math.log(1 + h * h));
/** Velocity Verlet frequency error (per cent) for ẍ = −x with step h. */
export const verletFreqErr = (h: number) => 100 * ((2 / h) * Math.asin(h / 2) - 1);
/** log₁₀ of the RK4 global error at t = 1 for dy/dt = −y with n equal steps. */
export const rk4LogErr = (n: number) => {
  const h = 1 / n;
  const g = 1 - h + (h * h) / 2 - (h ** 3) / 6 + (h ** 4) / 24;
  return Math.log10(Math.abs(g ** n - Math.exp(-1)));
};
/** Standard error of hit-or-miss π with N points. */
export const piError = (N: number) => { const p = Math.PI / 4; return 4 * Math.sqrt((p * (1 - p)) / N); };
/** Metropolis acceptance of an uphill move ΔE = 1 at temperature kT. */
export const acceptUphill = (kT: number) => Math.exp(-1 / kT);
/** Onsager spontaneous magnetisation of the square-lattice Ising model at kT/J. */
export const onsagerM = (T: number) => { const s = Math.sinh(2 / T) ** -4; return s >= 1 ? 0 : (1 - s) ** 0.125; };

export const CPH_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'cph-u1-1-1',
    title: 'Tame the Euler Drift',
    intro: 'Forward Euler on a harmonic oscillator (ω = 1) multiplies the energy by 1 + h² every step, so over a time 10 it grows by (1 + h²)^(10/h).',
    rounds: [
      dial({
        prompt: r`Slide the step until the energy grows by only **50 %** over a time of 10.`,
        label: 'h', range: [0.001, 0.5], step: 0.0001, start: 0.3,
        value: eulerEnergy, target: 1.5, tol: 0.01,
        readout: (h) => `energy × ${eulerEnergy(h).toFixed(4)}`,
        reveal: (h) => `You chose h = ${h.toFixed(4)}. The answer is near 0.0406: about 250 steps for a time of 10.`,
        why: 'For small h the factor is about e^(10h), so h ≈ ln 1.5/10.',
      }),
      sort('Is each integrator explicit or implicit?', ['Explicit', 'Implicit'], [
        ['Forward Euler', 0],
        ['Euler–Cromer', 0],
        ['Velocity Verlet', 0],
        ['Classical RK4', 0],
        ['Backward Euler', 1],
        ['Crank–Nicolson', 1],
        ['Trapezoidal rule', 1],
        ['Implicit midpoint rule', 1],
      ], 'Implicit methods need the unknown new state on the right-hand side, so each step solves an equation.'),
    ],
  },
  {
    id: 'cph-u1-1-2',
    title: 'Keep the Clock Honest',
    intro: 'Velocity Verlet on ẍ = −x oscillates at Ω with sin(Ωh/2) = h/2, slightly faster than ω = 1.',
    rounds: [
      dial({
        prompt: r`Slide the step until the frequency error is **0.1 %**.`,
        label: 'h', range: [0.01, 1.9], step: 0.0001, start: 1,
        value: verletFreqErr, target: 0.1, tol: 0.005,
        readout: (h) => `error = ${verletFreqErr(h).toFixed(4)} %`,
        reveal: (h) => `You chose h = ${h.toFixed(4)}. The answer is near 0.1547, about 41 steps per period.`,
        why: 'The error grows like h²/24, so halving the step quarters it.',
      }),
      sort('Is each integrator symplectic?', ['Symplectic', 'Not symplectic'], [
        ['Velocity Verlet', 0],
        ['Leapfrog', 0],
        ['Euler–Cromer', 0],
        ['Implicit midpoint rule', 0],
        ['Forward Euler', 1],
        ['Backward Euler', 1],
        ['Classical RK4', 1],
        ['Heun’s method', 1],
      ], 'On a linear oscillator a symplectic step has determinant 1; Euler gives 1 + h², backward Euler 1/(1 + h²), and RK4 and Heun differ slightly from 1.'),
    ],
  },
  {
    id: 'cph-u1-1-3',
    title: 'Buy Eight Digits',
    intro: 'Classical RK4 on dy/dt = −y from y(0) = 1 to t = 1, with n equal steps.',
    rounds: [
      dial({
        prompt: r`Choose the number of steps that brings the error to **10⁻⁸**.`,
        label: 'steps n', range: [2, 60], step: 1, start: 5,
        value: rk4LogErr, target: -8, tol: 0.1,
        readout: (n) => `error = 10^${rk4LogErr(n).toFixed(2)}`,
        reveal: (n) => `You chose n = ${n}. n = 24 gives 10^−8.02.`,
        why: 'The error falls like n⁻⁴, about a factor 16 for every doubling.',
      }),
      order('Put these methods in order of their global order of accuracy, lowest first.', [
        'Forward Euler',
        'Heun’s method',
        'Kutta’s third-order method',
        'Classical RK4',
        'Dormand–Prince fifth-order solution',
      ], 'Orders 1, 2, 3, 4 and 5; halving h cuts the error by 2, 4, 8, 16 and 32.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'cph-u2-2-1',
    title: 'Pin Down Pi',
    intro: 'Hit-or-miss estimates π from the fraction of random points inside a quarter circle; its standard error is 4√(p(1 − p)/N), p = π/4.',
    rounds: [
      dial({
        prompt: r`Slide the number of points until the standard error is **0.01**.`,
        label: 'points N', range: [100, 100000], step: 10, start: 1000,
        value: piError, target: 0.01, tol: 0.0002,
        readout: (n) => `σ = ${piError(n).toFixed(5)}`,
        reveal: (n) => `You chose N = ${n}. About 26 970 points are needed.`,
        why: 'The error falls as 1/√N, so each extra digit costs 100 times more points.',
      }),
      order('Put these estimates in order of standard error, smallest first.', [
        '∫₀¹ x² dx by the mean value, N = 1 000 000',
        '∫₀¹ x² dx by the mean value, N = 10 000',
        'π by hit-or-miss, N = 10 000',
        'π by hit-or-miss, N = 100',
        'π by hit-or-miss, N = 10',
      ], 'σ = 0.0003, 0.0030, 0.016, 0.16 and 0.52.'),
    ],
  },
  {
    id: 'cph-u2-2-2',
    title: 'Set the Metropolis Temperature',
    intro: 'Metropolis accepts a move that raises the energy by ΔE with probability e^(−ΔE/kT).',
    rounds: [
      dial({
        prompt: r`Slide the temperature until an uphill move of ΔE = 1 is accepted **25 %** of the time.`,
        label: 'kT', range: [0.1, 5], step: 0.0001, start: 3,
        value: acceptUphill, target: 0.25, tol: 0.005,
        readout: (t) => `A = ${acceptUphill(t).toFixed(4)}`,
        reveal: (t) => `You chose kT = ${t.toFixed(4)}. 1/ln 4 ≈ 0.7213.`,
        why: 'Hotter systems accept uphill moves more readily.',
      }),
      sort('At kT = 1, is each move always accepted or accepted only sometimes?', ['Always accepted', 'Sometimes rejected'], [
        ['ΔE = −2', 0],
        ['ΔE = −0.5', 0],
        ['ΔE = 0', 0],
        ['ΔE = −10', 0],
        ['ΔE = +0.1', 1],
        ['ΔE = +1', 1],
        ['ΔE = +3', 1],
        ['ΔE = +10', 1],
      ], 'min(1, e^(−ΔE)) is 1 for ΔE ≤ 0 and below 1 for any uphill move.'),
    ],
  },
  {
    id: 'cph-u2-2-3',
    title: 'Melt the Magnet',
    intro: 'Onsager’s square-lattice Ising model has spontaneous magnetisation m = [1 − sinh⁻⁴(2J/kT)]^(1/8) below kT_c = 2.269J.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the magnetisation is **0.8**.`,
        label: 'kT/J', range: [1, 2.26], step: 0.0001, start: 1.5,
        value: onsagerM, target: 0.8, tol: 0.005,
        readout: (t) => `m = ${onsagerM(t).toFixed(4)}`,
        reveal: (t) => `You chose kT = ${t.toFixed(4)}J. The answer is near 2.1877J, only 4 % below T_c.`,
        why: 'The magnetisation stays near 1 until close to T_c, then plunges with exponent 1/8.',
      }),
      order('Put these temperatures in order of spontaneous magnetisation, smallest first.', [
        'kT = 2.26J',
        'kT = 2.2J',
        'kT = 2.0J',
        'kT = 1.5J',
        'kT = 1.0J',
      ], 'm = 0.613, 0.785, 0.911, 0.986 and 0.999.'),
    ],
  },
];

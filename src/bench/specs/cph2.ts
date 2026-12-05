import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Amplitude left in the sin πx mode of diffusion on [0, 1] (D = 1) at time t. */
export const modeLeft = (t: number) => Math.exp(-Math.PI * Math.PI * t);
/** Optimal SOR factor for an N × N grid. */
export const sorOmega = (N: number) => 2 / (1 + Math.sin(Math.PI / N));
/** Leapfrog phase-speed ratio at C = 0.5 with P points per wavelength. */
export const phaseRatio = (P: number) => { const k = (2 * Math.PI) / P; return (2 * Math.asin(0.5 * Math.sin(k / 2))) / (0.5 * k); };
/** Lennard-Jones energy (units of ε) at r (units of σ). */
export const ljV = (x: number) => 4 * (x ** -12 - x ** -6);
/** rms speed (m/s) of argon at temperature T (K). */
export const argonVrms = (T: number) => Math.sqrt((3 * 1.380649e-23 * T) / (39.948 * 1.66053907e-27));
/** Relative error of the box ground state with N interior grid points. */
export const boxErr = (N: number) => { const x = Math.PI / (2 * (N + 1)); return 1 - (Math.sin(x) / x) ** 2; };
/** Transmission through a barrier of height 1 at E = 0.5 (ħ = m = 1), width a. */
export const barrierT = (a: number) => 1 / (1 + Math.sinh(a) ** 2);

export const CPH_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'cph-u3-3-1',
    title: 'Watch the Heat Spread',
    intro: 'On [0, 1] with both ends held at zero and D = 1, the mode sin πx decays as e^(−π²t).',
    rounds: [
      dial({
        prompt: r`Slide the time until **half** of the mode is left.`,
        label: 't', range: [0, 0.5], step: 0.0001, start: 0.3,
        value: modeLeft, target: 0.5, tol: 0.005,
        readout: (t) => `amplitude = ${modeLeft(t).toFixed(4)}`,
        reveal: (t) => `You chose t = ${t.toFixed(4)}. ln 2/π² ≈ 0.0702.`,
        why: 'Each Fourier mode decays at its own rate Dk²; short waves vanish first.',
      }),
      sort('Is each diffusion scheme stable for any time step?', ['Unconditionally stable', 'Needs a small time step'], [
        ['Crank–Nicolson', 0],
        ['Backward Euler in time (BTCS)', 0],
        ['Peaceman–Rachford ADI in 2D', 0],
        ['θ-method with θ = 0.75', 0],
        ['FTCS in 1D', 1],
        ['FTCS in 2D', 1],
        ['RK4 in time with centred space', 1],
        ['θ-method with θ = 0.25', 1],
      ], 'Von Neumann factors: implicit weights of one half or more keep |G| ≤ 1 for every r; explicit ones exceed 1 once r is large.'),
    ],
  },
  {
    id: 'cph-u3-3-2',
    title: 'Over-Relax the Grid',
    intro: 'Successive over-relaxation converges fastest with ω = 2/(1 + sin(π/N)) on an N × N grid.',
    rounds: [
      dial({
        prompt: r`Choose the grid size whose optimal factor is **ω = 1.9**.`,
        label: 'grid N', range: [10, 200], step: 1, start: 20,
        value: sorOmega, target: 1.9, tol: 0.003,
        readout: (n) => `ω = ${sorOmega(n).toFixed(4)}`,
        reveal: (n) => `You chose N = ${n}. N = 60 gives 1.9005.`,
        why: 'Finer grids need ω ever closer to 2.',
      }),
      order('On a 50 × 50 grid, put these methods in order of sweeps needed to cut the error by 10⁻⁶, fewest first.', [
        'SOR with the optimal ω',
        'SOR with ω = 1.95',
        'SOR with ω = 1.5',
        'Gauss–Seidel',
        'Jacobi',
      ], 'About 110, 269, 1156, 3497 and 6994 sweeps.'),
    ],
  },
  {
    id: 'cph-u3-3-3',
    title: 'Resolve the Wave',
    intro: 'Leapfrog waves at Courant number C = 0.5 travel at a speed set by sin(ωΔt/2) = C sin(kΔx/2).',
    rounds: [
      dial({
        prompt: r`Slide the points per wavelength until waves travel at **99 %** of the true speed.`,
        label: 'points per wavelength', range: [3, 40], step: 0.01, start: 4,
        value: phaseRatio, target: 0.99, tol: 0.001,
        readout: (p) => `speed ratio = ${phaseRatio(p).toFixed(5)}`,
        reveal: (p) => `You chose ${p.toFixed(2)}. About 11.1 points per wavelength are needed.`,
        why: 'Dispersion error falls like (kΔx)², so a few more points help a lot.',
      }),
      sort('Is the leapfrog wave scheme stable in each case?', ['Stable', 'Unstable'], [
        ['1D, C = 0.5', 0],
        ['1D, C = 1.0', 0],
        ['2D, C = 0.7', 0],
        ['3D, C = 0.5', 0],
        ['1D, C = 1.1', 1],
        ['2D, C = 0.75', 1],
        ['3D, C = 0.6', 1],
        ['1D, C = 2', 1],
      ], 'The limit is C ≤ 1/√d: 1, 0.707 and 0.577 in one, two and three dimensions.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'cph-u4-4-1',
    title: 'Find the Half-Depth',
    intro: 'The Lennard-Jones potential V = 4ε[(σ/r)¹² − (σ/r)⁶] has its minimum −ε at r = 1.1225σ.',
    rounds: [
      dial({
        prompt: r`On the outer side of the well, slide r until **V = −0.5ε**.`,
        label: 'r/σ', range: [1.13, 3], step: 0.0001, start: 2.5,
        value: ljV, target: -0.5, tol: 0.005,
        readout: (x) => `V = ${ljV(x).toFixed(4)} ε`,
        reveal: (x) => `You chose r = ${x.toFixed(4)}σ. (σ/r)⁶ = (1 − √0.5)/2 gives r ≈ 1.3774σ.`,
        why: 'The well is narrow: it is half as deep only 23 % beyond the minimum.',
      }),
      match('Match each feature of the Lennard-Jones potential with its formula.', [
        ['Position of the minimum', 'r = 2^(1/6) σ'],
        ['Depth of the well', 'V = −ε'],
        ['Where V crosses zero', 'r = σ'],
        ['Short-range repulsion', 'the term in r⁻¹²'],
        ['Van der Waals attraction', 'the term in r⁻⁶'],
      ], 'Setting dV/dr = 0 gives the minimum; the positive term dominates at short range.'),
    ],
  },
  {
    id: 'cph-u4-4-2',
    title: 'Heat the Argon',
    intro: 'Equipartition gives argon atoms (39.948 u) an rms speed √(3kT/m).',
    rounds: [
      dial({
        prompt: r`Slide the thermostat target until the rms speed is **300 m/s**.`,
        label: 'T (K)', range: [10, 500], step: 0.1, start: 300,
        value: argonVrms, target: 300, tol: 0.5,
        readout: (t) => `v_rms = ${argonVrms(t).toFixed(2)} m/s`,
        reveal: (t) => `You chose ${t.toFixed(1)} K. m v²/3k ≈ 144.1 K.`,
        why: 'Speed grows as √T, so doubling the speed needs four times the temperature.',
      }),
      order('Put these systems in order of relative temperature fluctuation, smallest first.', [
        '100 000 atoms',
        '10 000 atoms',
        '1000 atoms',
        '100 atoms',
        '10 atoms',
      ], '√(2/3N): 0.26 %, 0.82 %, 2.6 %, 8.2 % and 26 %.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'cph-u5-5-1',
    title: 'Refine the Box',
    intro: 'With N interior points, the grid ground state of a particle in a box is low by 1 − (sin x/x)², x = π/2(N + 1).',
    rounds: [
      dial({
        prompt: r`Choose the fewest points that bring the error to **0.1 %**.`,
        label: 'points N', range: [3, 200], step: 1, start: 5,
        value: boxErr, target: 0.001, tol: 0.0001,
        readout: (n) => `error = ${(100 * boxErr(n)).toFixed(4)} %`,
        reveal: (n) => `You chose N = ${n}. N = 28 gives 0.098 %; N = 27 gives 0.105 %.`,
        why: 'The error falls like 1/N², the Δx² of the three-point Laplacian.',
      }),
      order('Put these particle-in-a-box energies in order, lowest first (E ∝ n²/L²).', [
        'n = 1, L = 2',
        'n = 1, L = 1',
        'n = 2, L = 1.5',
        'n = 2, L = 1',
        'n = 3, L = 1',
      ], 'n²/L² = 0.25, 1, 1.78, 4 and 9.'),
    ],
  },
  {
    id: 'cph-u5-5-2',
    title: 'Thicken the Barrier',
    intro: 'A rectangular barrier of height 1 at E = 0.5 (ħ = m = 1, κ = 1) transmits T = 1/(1 + sinh²a).',
    rounds: [
      dial({
        prompt: r`Slide the width until only **1 %** gets through.`,
        label: 'width a', range: [0.1, 6], step: 0.0001, start: 1,
        value: barrierT, target: 0.01, tol: 0.0005,
        readout: (a) => `T = ${barrierT(a).toFixed(5)}`,
        reveal: (a) => `You chose a = ${a.toFixed(4)}. sinh²a = 99 at a ≈ 2.993.`,
        why: 'For thick barriers T ≈ 4e^(−2κa): each extra unit of width cuts it by e² ≈ 7.4.',
      }),
      sort('Does each time stepper keep the total probability exactly?', ['Exactly unitary', 'Not unitary'], [
        ['Crank–Nicolson (Cayley form)', 0],
        ['Split-operator with exact phase factors', 0],
        ['Exact propagator e^(−iHΔt)', 0],
        ['Forward Euler', 1],
        ['Backward Euler', 1],
        ['Classical RK4', 1],
        ['Second-order Taylor series', 1],
      ], 'Only factors of modulus 1 for every energy keep the norm: forward Euler and Taylor grow it, backward Euler and RK4 shrink it.'),
    ],
  },
];

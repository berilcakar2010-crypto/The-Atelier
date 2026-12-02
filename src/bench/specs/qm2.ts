import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { arrow, circle } from './mvKit';
import { HBAR } from './qm1';

const r = String.raw;
const { sin, cos, sqrt, exp, log, PI } = Math;
const rad = (d: number) => (d * PI) / 180;

/** CO rotational line spacing (GHz) for bond length r pm; reduced mass of ¹²C¹⁶O. */
const MU_CO = ((12 * 15.9949) / (12 + 15.9949)) * 1.660539e-27;
export const coSpacing = (rpm: number) => (HBAR / (2 * PI * MU_CO * (rpm * 1e-12) ** 2)) / 1e9;

/** Hydrogen 1s: probability within R (units of a₀). */
export const inside1s = (x: number) => 1 - exp(-2 * x) * (1 + 2 * x + 2 * x * x);

/** Antisymmetric pair density in a box, states 1 and 2, with x₁ = 0.3 L. */
const phi = (n: number, x: number) => sqrt(2) * sin(n * PI * x);
export const pairDensity = (x2: number) => 0.5 * (phi(1, 0.3) * phi(2, x2) - phi(2, 0.3) * phi(1, x2)) ** 2;
const PAIR_MAX = Math.max(...Array.from({ length: 2001 }, (_, i) => pairDensity(i / 2000)));

/** Exact ground-state shift of [[0, V], [V, 1]] (eV). */
export const twoLevelShift = (V: number) => (1 - sqrt(1 + 4 * V * V)) / 2;

/** Helium variational energy (eV) with effective charge Z. */
export const heliumE = (Z: number) => 27.2114 * (Z * Z - 3.375 * Z);

/** Zeno survival after N equally spaced checks over a π/2 rotation. */
export const zeno = (N: number) => cos(PI / (2 * N)) ** (2 * N);

/** CHSH |S| with a = 0°, a′ = 90°, b = 45° and b′ variable, singlet correlations. */
export const chsh = (bp: number) => {
  const E = (x: number, y: number) => -cos(rad(x - y));
  return Math.abs(E(0, 45) - E(0, bp) + E(90, 45) + E(90, bp));
};

/** Quantum Mechanics benches, units 5–8. */
export const QM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'qm-u5-5-1',
    title: 'Weigh a Molecule by Its Spin',
    intro: 'Fit the bond length of carbon monoxide to its microwave lines, then match angular-momentum labels.',
    rounds: [
      dial({
        prompt: r`Carbon monoxide’s rotational lines are spaced by **115.27 GHz**. Treating it as a rigid rotor, $E=\hbar^2l(l+1)/2I$, choose the bond length that gives this spacing.`,
        label: 'r', unit: ' pm', range: [90, 140], step: 0.05, start: 130,
        value: coSpacing, target: 115.27, tol: 0.5,
        readout: (rr) => `line spacing = ${fmt(coSpacing(rr), 2)} GHz`,
        reveal: (rr) => `You chose ${fmt(rr, 2)} pm. Spacing ħ/(2πI) = 115.27 GHz gives I ≈ 1.456 × 10⁻⁴⁶ kg·m² and r ≈ 113.1 pm (the accepted bond length is about 112.8 pm).`,
        plot: { x: [90, 140], y: [60, 180], xLabel: 'bond length (pm)', yLabel: 'spacing (GHz)', series: () => [curve(coSpacing, 90, 140)], dots: (rr) => [[rr, coSpacing(rr)]], guides: [115.27] },
        why: r`The lowest line $l=0\to1$ has frequency $\hbar/(2\pi I)$ and lines are evenly spaced by that amount; $I=\mu r^2$ gives the bond length.`,
      }),
      match('Match each value of l to its letter and multiplicity.', [
        ['l = 0', 's: 1 state'],
        ['l = 1', 'p: 3 states'],
        ['l = 2', 'd: 5 states'],
        ['l = 3', 'f: 7 states'],
      ], r`$m=-l,\dots,l$ gives $2l+1$ states.`),
      pick('Pick every true statement about orbital angular momentum.', [
        [r`$L^2$ and $L_z$ can be sharp together`, true],
        [r`$L_x$ and $L_z$ can be sharp together (for l > 0)`, false],
        [r`$|\mathbf L|=\sqrt{l(l+1)}\hbar$ always exceeds the largest $L_z$`, true],
        ['In a central potential, energy does not depend on m', true],
        ['l can be ½ for orbital motion', false],
      ], 'The algebra [Lₓ, L_y] = iħL_z and single-valued wave functions.'),
    ],
  },
  {
    id: 'qm-u5-5-2',
    title: 'Polar Caps of a p Orbital',
    intro: 'Open a cone around the z-axis until it holds a quarter of a p_z electron, then sort harmonics by parity.',
    rounds: [
      dial({
        prompt: r`For $Y_1^0\propto\cos\theta$, open a cone of half-angle $\theta_c$ about $+z$ until it contains **25%** of the probability.`,
        label: 'θc', unit: '°', range: [0, 90], step: 0.05, start: 70,
        value: (t) => (1 - cos(rad(t)) ** 3) / 2, target: 0.25, tol: 0.006,
        readout: (t) => `probability inside = ${fmt((1 - cos(rad(t)) ** 3) / 2, 4)}`,
        reveal: (t) => `You chose ${fmt(t, 2)}°. (1 − cos³θ)/2 = 1/4 gives cos θ = 2^(−1/3), θ ≈ 37.47°.`,
        plot: { x: [0, 90], y: [0, 0.55], xLabel: 'θc (°)', yLabel: 'probability', series: () => [curve((t) => (1 - cos(rad(t)) ** 3) / 2, 0, 90)], dots: (t) => [[t, (1 - cos(rad(t)) ** 3) / 2]], guides: [0.25] },
        why: r`$\int|Y_1^0|^2d\Omega=\frac32\int_{\cos\theta_c}^1u^2du$. The lobes concentrate probability near the axis: half of each hemisphere’s share lies within about 37°.`,
      }),
      sort('Even or odd under parity?', ['Even', 'Odd'], [
        [r`$Y_0^0$`, 0],
        [r`$Y_1^0$`, 1],
        [r`$Y_2^1$`, 0],
        [r`$Y_3^{-2}$`, 1],
        [r`$Y_4^4$`, 0],
        [r`$Y_1^{1}$`, 1],
      ], r`Parity is $(-1)^l$, whatever $m$ is.`),
      match('Match each orbital to its angular form.', [
        [r`$s$`, r`$Y_0^0$, constant`],
        [r`$p_z$`, r`$Y_1^0\propto\cos\theta$`],
        [r`$p_x$`, r`$\propto\sin\theta\cos\phi$, a mix of $m=\pm1$`],
        [r`$d_{z^2}$`, r`$Y_2^0\propto3\cos^2\theta-1$`],
      ], 'Real orbitals are combinations of spherical harmonics.'),
    ],
  },
  {
    id: 'qm-u5-5-3',
    title: 'The Size of Hydrogen',
    intro: 'Grow a sphere around the proton until it holds half the 1s electron, then sort spectral lines into series.',
    rounds: [
      dial({
        prompt: r`Choose the radius $R$ (in Bohr radii) of a sphere that contains the 1s electron with probability **0.5**.`,
        label: 'R', unit: ' a₀', range: [0.2, 3], step: 0.001, start: 2.5,
        value: inside1s, target: 0.5, tol: 0.006,
        readout: (x) => `P(r < R) = ${fmt(inside1s(x), 4)}`,
        reveal: (x) => `You chose ${fmt(x, 3)} a₀. Solving 1 − e^(−2x)(1 + 2x + 2x²) = 0.5 gives R ≈ 1.337 a₀: bigger than the most probable radius a₀.`,
        plot: { x: [0, 5], y: [0, 0.6], xLabel: 'r / a₀', yLabel: 'radial density', series: (x) => [curve((u) => 4 * u * u * exp(-2 * u), 0, 5), [[x, 0], [x, 4 * x * x * exp(-2 * x)]]] },
        why: r`The radial density $4r^2e^{-2r/a_0}/a_0^3$ peaks at $a_0$ but has a long tail, so the median radius (1.34 $a_0$) and the mean (1.5 $a_0$) lie further out.`,
      }),
      sort('Which series does each hydrogen line belong to?', ['Lyman (ends on n = 1, ultraviolet)', 'Balmer (ends on n = 2, visible)', 'Paschen (ends on n = 3, infrared)'], [
        ['2 → 1', 0],
        ['3 → 1', 0],
        ['3 → 2', 1],
        ['4 → 2', 1],
        ['4 → 3', 2],
        ['5 → 3', 2],
      ], r`$hf=13.6\,\text{eV}(1/n_f^2-1/n_i^2)$; the final level sets the series.`),
      pick('Pick every true statement about hydrogen.', [
        ['Levels with the same n have the same energy (ignoring fine structure)', true],
        ['The electron orbits at exactly a₀', false],
        ['Level n has n² states without spin', true],
        ['The ground state has l = 1', false],
        ['Ionising from n = 2 takes about 3.4 eV', true],
      ], r`$E_n=-13.6/n^2$ eV, $l<n$, degeneracy $n^2$.`),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'qm-u6-6-1',
    title: 'Point the Spin',
    intro: 'Tilt a spin on the Bloch circle until it reads up 90% of the time, then match the Pauli matrices.',
    rounds: [
      dial({
        prompt: r`A spin points at angle $\theta$ from $+z$. Tilt it so a $z$ measurement gives **up** with probability **0.90**.`,
        label: 'θ', unit: '°', range: [0, 180], step: 0.1, start: 120,
        value: (t) => cos(rad(t) / 2) ** 2, target: 0.9, tol: 0.006,
        readout: (t) => `P(up along z) = ${fmt(cos(rad(t) / 2) ** 2, 4)}`,
        reveal: (t) => `You chose ${fmt(t, 1)}°. cos²(θ/2) = 0.9 gives θ ≈ 36.87°.`,
        plot: { x: [-1.3, 1.3], y: [-1.3, 1.3], xLabel: 'x', yLabel: 'z', series: (t) => [circle(1), arrow([0, 0], [sin(rad(t)), cos(rad(t))])] },
        why: r`The state up along $\hat{\mathbf n}$ is $\binom{\cos(\theta/2)}{e^{i\phi}\sin(\theta/2)}$, so angles on the Bloch sphere are halved in amplitudes.`,
      }),
      match('Match each fact to the Pauli matrices.', [
        [r`$\sigma_x^2$`, 'The identity'],
        [r`$\sigma_x\sigma_y$`, r`$i\sigma_z$`],
        [r`Eigenvalues of $\sigma_y$`, r`$+1$ and $-1$`],
        [r`$\hat S_z$`, r`$\frac\hbar2\sigma_z$`],
      ], 'Pauli algebra.'),
      pick('Pick every true statement about spin.', [
        ['Any spin component measures ±ħ/2', true],
        ['Spin is the electron physically rotating', false],
        ['Every pure spin-½ state points up along some direction', true],
        ['A magnetic field makes ⟨S⟩ precess', true],
        ['Spinors have three components', false],
      ], 'Spin-½ is a two-level system with its own angular momentum algebra.'),
    ],
  },
  {
    id: 'qm-u6-6-2',
    title: 'The Middle Analyser',
    intro: 'Place a middle analyser to turn +z atoms into as many −z atoms as possible, then count beams.',
    rounds: [
      dial({
        prompt: r`Atoms leave a $+z$ filter, pass a filter that keeps “up” along an axis at angle $\theta$, then a final filter keeps $-z$. Choose $\theta$ to **maximise** the fraction that gets through.`,
        label: 'θ', unit: '°', range: [0, 180], step: 0.5, start: 30,
        value: (t) => sin(rad(t)) ** 2 / 4, target: 0.25, tol: 0.004,
        readout: (t) => `fraction through = ${fmt(sin(rad(t)) ** 2 / 4, 4)}`,
        reveal: (t) => `You chose ${fmt(t, 1)}°. The fraction is cos²(θ/2)·sin²(θ/2) = sin²θ/4, largest (1/4) at θ = 90°.`,
        plot: { x: [0, 180], y: [0, 0.3], xLabel: 'θ (°)', yLabel: 'fraction', series: () => [curve((t) => sin(rad(t)) ** 2 / 4, 0, 180)], dots: (t) => [[t, sin(rad(t)) ** 2 / 4]] },
        why: r`Without the middle filter no atom passes ($+z$ and $-z$ are orthogonal). The middle measurement is incompatible with $S_z$ and resets it.`,
      }),
      sort('How many beams does a Stern–Gerlach magnet make?', ['1 beam', '2 beams', '3 beams'], [
        ['Silver atoms (one outer electron, spin ½)', 1],
        ['Helium-4 atoms (total spin 0)', 0],
        ['Spin-1 atoms', 2],
        ['Neutrons (spin ½)', 1],
        ['Deuterons (spin 1)', 2],
      ], r`$2s+1$ beams.`),
      order('Put the three-filter experiment in order.', [
        'Select +z atoms',
        'Pass them through an x analyser and keep +x',
        'Measure z again',
        'Find +z and −z each half the time',
      ], 'Measuring x erases the z information.'),
    ],
  },
  {
    id: 'qm-u6-6-3',
    title: 'Singlet or Triplet',
    intro: 'Mix two spin states until the pair is a singlet, then add angular momenta.',
    rounds: [
      dial({
        prompt: r`Two spins are in $\cos\alpha\,|{\uparrow\downarrow}\rangle+\sin\alpha\,|{\downarrow\uparrow}\rangle$. Choose $\alpha$ so that $\langle\mathbf S_1\cdot\mathbf S_2\rangle=-\frac34\hbar^2$, the singlet value.`,
        label: 'α', unit: '°', range: [0, 180], step: 0.5, start: 60,
        value: (a) => -0.25 + sin(2 * rad(a)) / 2, target: -0.75, tol: 0.008,
        readout: (a) => `⟨S₁·S₂⟩ = ${fmt(-0.25 + sin(2 * rad(a)) / 2, 4)} ħ²`,
        reveal: (a) => `You chose ${fmt(a, 1)}°. −¼ + ½ sin 2α = −¾ needs sin 2α = −1, α = 135°: the singlet (|↑↓⟩ − |↓↑⟩)/√2. At α = 45° you get the triplet value +¼.`,
        plot: { x: [0, 180], y: [-0.8, 0.3], xLabel: 'α (°)', yLabel: '⟨S₁·S₂⟩ / ħ²', series: () => [curve((a) => -0.25 + sin(2 * rad(a)) / 2, 0, 180)], dots: (a) => [[a, -0.25 + sin(2 * rad(a)) / 2]], guides: [-0.75, 0.25] },
        why: r`$\langle\mathbf S_1\cdot\mathbf S_2\rangle=\frac{\hbar^2}2[S(S+1)-\frac32]$: $+\frac14$ for $S=1$, $-\frac34$ for $S=0$.`,
      }),
      sort('Triplet (S = 1) or singlet (S = 0)?', ['Triplet', 'Singlet'], [
        [r`$|{\uparrow\uparrow}\rangle$`, 0],
        [r`$\frac1{\sqrt2}(|{\uparrow\downarrow}\rangle+|{\downarrow\uparrow}\rangle)$`, 0],
        [r`$\frac1{\sqrt2}(|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle)$`, 1],
        [r`$|{\downarrow\downarrow}\rangle$`, 0],
        ['Antisymmetric under exchanging the spins', 1],
      ], 'Three symmetric states and one antisymmetric.'),
      match('Match each combination to its allowed totals.', [
        [r`$\frac12\otimes\frac12$`, 'j = 0, 1'],
        [r`$1\otimes\frac12$`, 'j = 1/2, 3/2'],
        [r`$1\otimes1$`, 'j = 0, 1, 2'],
        [r`$2\otimes\frac12$`, 'j = 3/2, 5/2'],
      ], r`$j=|j_1-j_2|,\dots,j_1+j_2$.`),
    ],
  },
  {
    id: 'qm-u6-6-4',
    title: 'Where Fermions Avoid Each Other',
    intro: 'Find where a second fermion is most likely to be found given the first, then sort particles by statistics.',
    rounds: [
      dial({
        prompt: r`Two spin-polarised fermions in a box occupy $\phi_1$ and $\phi_2$. One is found at $x_1=0.3L$. Move $x_2$ to where the pair density is **largest**.`,
        label: 'x₂', unit: ' L', range: [0, 1], step: 0.001, start: 0.35,
        value: pairDensity, target: PAIR_MAX, tol: 0.03 * PAIR_MAX,
        readout: (x) => `pair density = ${fmt(pairDensity(x), 4)}`,
        reveal: (x) => `You chose x₂ = ${fmt(x, 3)}L. The antisymmetric density vanishes at x₂ = x₁ and peaks on the far side of the box: the exchange “hole”.`,
        plot: { x: [0, 1], y: [0, PAIR_MAX * 1.15], xLabel: 'x₂ / L', yLabel: '|ψ(0.3L, x₂)|²', series: () => [curve(pairDensity, 0, 1, 300)], dots: (x) => [[x, pairDensity(x)]] },
        why: r`$\psi_A(x_1,x_2)\propto\phi_1(x_1)\phi_2(x_2)-\phi_2(x_1)\phi_1(x_2)$ is zero when $x_2=x_1$. Identical fermions with the same spin keep apart even without any force.`,
      }),
      sort('Boson or fermion?', ['Boson', 'Fermion'], [
        ['Photon', 0],
        ['Electron', 1],
        ['Helium-4 atom', 0],
        ['Proton', 1],
        ['Neutron', 1],
        ['Pion (spin 0)', 0],
      ], 'Integer spin: boson; half-integer: fermion.'),
      pick('Pick every true statement.', [
        ['Two electrons can share a spatial orbital only with opposite spins', true],
        ['Pauli exclusion is a force', false],
        ['Shell n holds 2n² electrons', true],
        ['Many bosons can occupy one state', true],
        ['Identical particles can be labelled and tracked', false],
      ], 'Exchange symmetry shapes atoms, metals and lasers.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'qm-u7-7-1',
    title: 'How Small Is Small?',
    intro: 'Turn up a coupling until the ground state drops by 0.05 eV and compare with second-order theory.',
    rounds: [
      dial({
        prompt: r`$H=\begin{pmatrix}0&V\\V&1\end{pmatrix}$ eV. Increase the coupling $V$ until the exact ground-state shift is **−0.050 eV**.`,
        label: 'V', unit: ' eV', range: [0, 0.5], step: 0.0005, start: 0.4,
        value: twoLevelShift, target: -0.05, tol: 0.0015,
        readout: (V) => `exact shift ${fmt(twoLevelShift(V), 4)} eV; second order −V² = ${fmt(-V * V, 4)} eV`,
        reveal: (V) => `You chose ${fmt(V, 4)} eV. Exactly: (1 − √(1 + 4V²))/2 = −0.05 gives V ≈ 0.2291 eV. Second order predicts −0.0525 eV, 5% too deep.`,
        plot: { x: [0, 0.5], y: [-0.3, 0.02], xLabel: 'V (eV)', yLabel: 'ground shift (eV)', series: () => [curve(twoLevelShift, 0, 0.5), curve((V) => -V * V, 0, 0.5)], dots: (V) => [[V, twoLevelShift(V)]], guides: [-0.05] },
        why: r`Second order gives $-V^2/\Delta$. It works while $V\ll\Delta$; as $V$ grows the exact curve bends away (here, upwards).`,
      }),
      match('Match each formula to its meaning.', [
        [r`$\langle n|\hat H'|n\rangle$`, 'First-order energy shift'],
        [r`$\sum_{m\ne n}\frac{|H'_{mn}|^2}{E_n-E_m}$`, 'Second-order energy shift'],
        [r`$|H'_{mn}|\ll|E_n-E_m|$`, 'Condition for the expansion to work'],
        [r`$\sum_{m\ne n}\frac{H'_{mn}}{E_n-E_m}|m\rangle$`, 'First-order change of the state'],
      ], 'Non-degenerate perturbation theory.'),
      pick('Pick every true statement.', [
        ['The ground state always shifts down at second order', true],
        ['First-order shifts need the perturbed state', false],
        ['Nearby levels contribute most at second order', true],
        ['Hydrogen’s ground state has a linear Stark shift', false],
        ['A constant perturbation shifts every level equally', true],
      ], 'Level repulsion and parity.'),
    ],
  },
  {
    id: 'qm-u7-7-2',
    title: 'Stark Splitting',
    intro: 'Switch on an electric field until hydrogen’s n = 2 level spreads over 1 meV, then work through degenerate perturbation theory.',
    rounds: [
      dial({
        prompt: r`The linear Stark effect shifts two $n=2$ states by $\pm3ea_0\mathcal E$. Choose the field so the outer two levels are **1.00 meV** apart.`,
        label: 'ℰ', unit: ' MV/m', range: [0.5, 10], step: 0.01, start: 8,
        value: (E) => 6 * 0.0529177 * E, target: 1, tol: 0.01,
        readout: (E) => `splitting = ${fmt(6 * 0.0529177 * E, 4)} meV`,
        reveal: (E) => `You chose ${fmt(E, 2)} MV/m. 6ea₀ℰ = 1 meV gives ℰ ≈ 3.15 MV/m.`,
        plot: { x: [0, 10], y: [-2, 2], xLabel: 'field (MV/m)', yLabel: 'shift (meV)', series: () => [curve((E) => 3 * 0.0529177 * E, 0, 10), curve((E) => -3 * 0.0529177 * E, 0, 10), [[0, 0], [10, 0]]], dots: (E) => [[E, 3 * 0.0529177 * E], [E, -3 * 0.0529177 * E]] },
        why: r`Inside the degenerate $n=2$ level the field mixes $2s$ and $2p_0$, giving shifts $\pm3ea_0\mathcal E$, linear in the field. $2p_{\pm1}$ stay at zero.`,
      }),
      order('Put degenerate perturbation theory in order.', [
        'Identify the states that share the unperturbed energy',
        'Build the matrix W of the perturbation in that subspace',
        'Find the eigenvalues of W: the first-order shifts',
        'Its eigenvectors are the correct zeroth-order states',
      ], 'Diagonalise inside the degenerate subspace first.'),
      sort('Ordinary or degenerate perturbation theory?', ['Ordinary is enough', 'Needs degenerate theory'], [
        ['Hydrogen 1s in a weak field', 0],
        ['Hydrogen n = 2 in a weak field', 1],
        ['An anharmonic correction to the oscillator ground state', 0],
        ['A 2D square box’s (1,2) and (2,1) states under a perturbation', 1],
        ['An l = 1 level in a magnetic field (if you start from p_x, p_y, p_z)', 1],
      ], 'Degenerate levels need the right basis.'),
    ],
  },
  {
    id: 'qm-u7-7-3',
    title: 'Screening Helium',
    intro: 'Choose an effective nuclear charge that minimises helium’s energy, then order the variational method.',
    rounds: [
      dial({
        prompt: r`Helium’s trial energy is $E(Z)=27.21\,(Z^2-\tfrac{27}{8}Z)$ eV. Choose $Z_{\text{eff}}$ to make it as **low** as possible.`,
        label: 'Z_eff', range: [1, 2.5], step: 0.001, start: 2.3,
        value: heliumE, target: heliumE(27 / 16), tol: 0.15,
        readout: (Z) => `E = ${fmt(heliumE(Z), 2)} eV`,
        reveal: (Z) => `You chose ${fmt(Z, 3)}. The minimum is at Z = 27/16 = 1.6875, E ≈ −77.49 eV, above the measured −79.0 eV as the variational principle demands.`,
        plot: { x: [1, 2.5], y: [-80, -60], xLabel: 'Z_eff', yLabel: 'E (eV)', series: () => [curve(heliumE, 1, 2.5)], dots: (Z) => [[Z, heliumE(Z)]], guides: [-79.0] },
        why: r`Each electron partly screens the nucleus from the other, so the best $Z_{\text{eff}}$ is below 2. Every trial energy lies above the true ground energy (dashed).`,
      }),
      order('Put the variational method in order.', [
        'Guess a trial wave function with adjustable parameters',
        'Normalise it',
        'Compute ⟨H⟩ as a function of the parameters',
        'Minimise over the parameters',
        'Report the minimum as an upper bound on E₀',
      ], r`$\langle H\rangle\ge E_0$ for every state.`),
      pick('Pick every true statement.', [
        ['A variational energy can never be below the true ground energy', true],
        ['Energy errors are second order in wave-function errors', true],
        ['A lower variational result is closer to the truth', true],
        ['The method gives an exact wave function', false],
        ['Hartree–Fock is an example of a variational method', true],
      ], 'Upper bounds that improve as the trial improves.'),
    ],
  },
  {
    id: 'qm-u7-7-4',
    title: 'Pulse a Qubit',
    intro: 'Time a resonant pulse to make an equal superposition, then sort allowed and forbidden transitions.',
    rounds: [
      dial({
        prompt: r`A two-level atom is driven on resonance with Rabi frequency $\Omega=2\pi\times1$ MHz. Choose the pulse length so the transfer probability is **0.5** (a π/2 pulse).`,
        label: 't', unit: ' μs', range: [0, 1], step: 0.001, start: 0.7,
        value: (t) => sin(PI * t) ** 2, target: 0.5, tol: 0.01,
        readout: (t) => `P(excited) = ${fmt(sin(PI * t) ** 2, 4)}`,
        reveal: (t) => `You chose ${fmt(t, 3)} μs. sin²(Ωt/2) = ½ first at Ωt = π/2, t = 0.25 μs. (0.75 μs also works: a 3π/2 pulse.)`,
        plot: { x: [0, 1], y: [0, 1.05], xLabel: 't (μs)', yLabel: 'P(excited)', series: () => [curve((t) => sin(PI * t) ** 2, 0, 1, 300)], dots: (t) => [[t, sin(PI * t) ** 2]], guides: [0.5] },
        why: r`On resonance $P=\sin^2(\Omega t/2)$. Coherent driving swings the population back and forth; a π pulse at 0.5 μs flips it fully.`,
      }),
      sort('Is each single-photon electric-dipole transition in hydrogen allowed?', ['Allowed', 'Forbidden'], [
        ['2p → 1s', 0],
        ['2s → 1s', 1],
        ['3d → 2p', 0],
        ['3d → 1s', 1],
        ['3p → 2s', 0],
        ['3s → 2s', 1],
      ], r`Dipole selection rules: $\Delta l=\pm1$, parity changes.`),
      match('Match each regime to its behaviour.', [
        ['Resonant drive, no decay', 'Rabi oscillations'],
        ['Drive into a continuum of final states', 'Steady rate: Fermi’s golden rule'],
        ['Large detuning', 'Small, fast-oscillating transfer'],
        ['Very short, weak pulse', r`$P\approx(\Omega t/2)^2$, first-order theory`],
      ], 'Discrete levels oscillate; continua give rates.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'qm-u8-8-1',
    title: 'Freeze It by Watching',
    intro: 'Check a rotating state often enough to keep it 90% of the time, then order the measurement postulate.',
    rounds: [
      dial({
        prompt: r`A state rotates fully away (angle $\pi/2$) over a fixed time. You check it $N$ times at equal intervals. Choose $N$ so it survives with probability about **0.90**.`,
        label: 'N', range: [1, 40], step: 1, start: 2,
        value: zeno, target: 0.9, tol: 0.01,
        readout: (N) => `survival = ${fmt(zeno(N), 4)}`,
        reveal: (N) => `You chose N = ${fmt(N, 0)}. cos^(2N)(π/2N) passes 0.9 between N = 23 (0.898) and N = 24 (0.902).`,
        plot: { x: [0, 40], y: [0, 1.02], xLabel: 'N checks', yLabel: 'survival', series: () => [curve(zeno, 1, 40, 200)], dots: (N) => [[N, zeno(N)]], guides: [0.9] },
        why: r`Each check projects the state back; between checks it only drifts by a small angle, losing about $(\pi/2N)^2$. The losses add to roughly $\pi^2/4N$, which shrinks as $N$ grows: the quantum Zeno effect.`,
      }),
      order('Put the measurement postulate in order.', [
        'Write the observable as Σ a P_a',
        'Compute p(a) = ⟨ψ|P_a|ψ⟩',
        'One result a occurs at random with that probability',
        'Replace the state by P_a|ψ⟩ / √p(a)',
        'A repeat measurement gives a again',
      ], 'Born rule, then projection.'),
      pick('Pick every true statement.', [
        ['A coarse measurement can keep a superposition within a subspace', true],
        ['The outcome was always fixed before the measurement', false],
        ['Between measurements, states evolve smoothly by the Schrödinger equation', true],
        ['Frequent measurement can slow down a transition', true],
        ['Measurement leaves the state unchanged', false],
      ], 'Projective measurement and the Zeno effect.'),
    ],
  },
  {
    id: 'qm-u8-8-2',
    title: 'Mix Two States',
    intro: 'Blend |0⟩ and |+⟩ into the most mixed ensemble you can, then separate pure states from mixtures.',
    rounds: [
      dial({
        prompt: r`$\hat\rho=p|0\rangle\langle0|+(1-p)|{+}\rangle\langle{+}|$. Choose $p$ to make the purity $\text{Tr}\,\hat\rho^2$ as **small** as possible.`,
        label: 'p', range: [0, 1], step: 0.005, start: 0.1,
        value: (p) => (1 + p * p + (1 - p) ** 2) / 2, target: 0.75, tol: 0.004,
        readout: (p) => `Bloch vector (${fmt(1 - p, 3)}, 0, ${fmt(p, 3)}), purity = ${fmt((1 + p * p + (1 - p) ** 2) / 2, 4)}`,
        reveal: (p) => `You chose p = ${fmt(p, 3)}. Purity = ½(1 + |r|²) with |r|² = p² + (1 − p)², smallest (0.75) at p = ½. Two non-orthogonal pure states can never mix to I/2.`,
        plot: { x: [-1.3, 1.3], y: [-1.3, 1.3], xLabel: 'x', yLabel: 'z', series: (p) => [circle(1), arrow([0, 0], [1 - p, p])] },
        why: r`Mixing averages Bloch vectors. $|0\rangle$ and $|{+}\rangle$ are 90° apart on the sphere, so their average is at best $1/\sqrt2$ long: purity $\frac12(1+\frac12)=0.75$.`,
      }),
      sort('Pure state or mixture?', ['Pure', 'Mixed'], [
        [r`$\frac1{\sqrt2}(|0\rangle+|1\rangle)$`, 0],
        [r`50% $|0\rangle$, 50% $|1\rangle$`, 1],
        [r`Bloch vector of length 1`, 0],
        [r`$\hat\rho=I/2$`, 1],
        [r`$\text{Tr}\,\hat\rho^2=1$`, 0],
        ['One half of a Bell pair, on its own', 1],
      ], 'Purity 1 only for pure states.'),
      match('Match each formula to its meaning.', [
        [r`$\text{Tr}(\hat\rho\hat A)$`, 'Expectation value'],
        [r`$\text{Tr}\,\hat\rho^2$`, 'Purity'],
        [r`$-\text{Tr}\,\hat\rho\log_2\hat\rho$`, 'von Neumann entropy (bits)'],
        [r`Off-diagonal $\rho_{01}$`, 'Coherence'],
      ], 'Density-matrix toolkit.'),
    ],
  },
  {
    id: 'qm-u8-8-3',
    title: 'Beat the Bell Bound',
    intro: 'Turn one detector until the CHSH value is as large as quantum mechanics allows, then sort entangled states.',
    rounds: [
      dial({
        prompt: r`Singlet pairs; Alice uses $a=0^\circ$ and $a'=90^\circ$, Bob uses $b=45^\circ$ and $b'$. Turn $b'$ to make $|S|$ as **large** as possible.`,
        label: "b′", unit: '°', range: [0, 180], step: 0.5, start: 60,
        value: chsh, target: 2 * sqrt(2), tol: 0.01,
        readout: (b) => `|S| = ${fmt(chsh(b), 4)}  (local limit 2)`,
        reveal: (b) => `You chose ${fmt(b, 1)}°. The maximum 2√2 ≈ 2.828 comes at b′ = 135°: no local hidden-variable model can exceed 2.`,
        plot: { x: [0, 180], y: [0, 3], xLabel: "b′ (°)", yLabel: '|S|', series: () => [curve(chsh, 0, 180, 360)], dots: (b) => [[b, chsh(b)]], guides: [2] },
        why: r`With $E(x,y)=-\cos(x-y)$ the four correlations add to $2\sqrt2$ for settings 45° apart in turn. Experiments confirm the violation.`,
      }),
      sort('Entangled or product state?', ['Product', 'Entangled'], [
        [r`$|00\rangle$`, 0],
        [r`$\frac1{\sqrt2}(|00\rangle+|11\rangle)$`, 1],
        [r`$\frac1{\sqrt2}(|00\rangle+|01\rangle)$`, 0],
        [r`$\frac1{\sqrt2}(|01\rangle-|10\rangle)$`, 1],
        [r`$\frac12(|0\rangle+|1\rangle)(|0\rangle+|1\rangle)$`, 0],
        [r`$\frac1{\sqrt2}(|01\rangle+|10\rangle)$`, 1],
      ], r`A product factorises as $|a\rangle|b\rangle$; $(|00\rangle+|01\rangle)/\sqrt2=|0\rangle(|0\rangle+|1\rangle)/\sqrt2$.`),
      pick('Pick every true statement.', [
        ['Bell’s theorem rules out local hidden variables', true],
        ['Entanglement allows faster-than-light messages', false],
        ['Each half of a Bell pair is maximally mixed on its own', true],
        ['Quantum mechanics allows |S| up to 2√2', true],
        ['Bell violations have never been seen in experiments', false],
      ], 'Correlations beyond local realism, without signalling.'),
    ],
  },
  {
    id: 'qm-u8-8-4',
    title: 'Watch Coherence Fade',
    intro: 'Let a superposition decohere until only 10% of its coherence is left, then match interpretations to their claims.',
    rounds: [
      dial({
        prompt: r`A coherence decays as $e^{-t/\tau_d}$ with $\tau_d=2$ μs. Run the clock until **10%** remains.`,
        label: 't', unit: ' μs', range: [0, 10], step: 0.005, start: 1,
        value: (t) => exp(-t / 2), target: 0.1, tol: 0.004,
        readout: (t) => `coherence left = ${fmt(exp(-t / 2), 4)}`,
        reveal: (t) => `You chose ${fmt(t, 3)} μs. e^(−t/2) = 0.1 gives t = 2 ln 10 ≈ ${fmt(2 * log(10), 3)} μs.`,
        plot: { x: [0, 10], y: [0, 1.05], xLabel: 't (μs)', yLabel: '|ρ₀₁(t)| / |ρ₀₁(0)|', series: () => [curve((t) => exp(-t / 2), 0, 10)], dots: (t) => [[t, exp(-t / 2)]], guides: [0.1] },
        why: r`Entanglement with the environment drains the off-diagonal terms; the populations stay. For macroscopic objects $\tau_d$ is so short that interference between alternatives is never seen.`,
      }),
      match('Match each interpretation to its central claim.', [
        ['Many worlds', 'The wave function never collapses; all outcomes occur in branches'],
        ['Pilot-wave theory', 'Particles have definite positions guided by the wave function'],
        ['Objective collapse (GRW)', 'Collapse is a real, spontaneous physical process'],
        ['QBism', 'The wave function expresses an agent’s expectations'],
      ], 'Same rules, different stories.'),
      sort('Does each interpretation reproduce standard quantum predictions exactly?', ['Same predictions', 'Modified dynamics (testable differences)'], [
        ['Many worlds', 0],
        ['Pilot-wave theory', 0],
        ['GRW collapse', 1],
        ['Copenhagen-style views', 0],
        ['Continuous spontaneous localisation', 1],
      ], 'Only collapse models change the equations.'),
    ],
  },
];

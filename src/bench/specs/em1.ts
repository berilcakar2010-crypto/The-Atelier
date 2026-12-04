import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';

const r = String.raw;
const K = 8.99e9;
const EPS0 = 8.85e-12;
const QE = 1.6e-19;
const ME = 9.11e-31;

/** Coulomb force (N) between 2 μC and 3 μC at distance d. */
export const coulomb23 = (d: number) => (K * 6e-12) / (d * d);
/** On-axis field (N/C) of a 10 nC ring of radius 0.1 m at distance z. */
export const ringField = (z: number) => (K * 1e-8 * z) / (z * z + 0.01) ** 1.5;
/** Flux (N·m²/C) of 500 N/C through 0.2 m² with the normal at θ degrees. */
export const tiltFlux = (deg: number) => 500 * 0.2 * Math.cos((deg * Math.PI) / 180);
/** Flux (N·m²/C) through a closed surface enclosing q nC. */
export const gaussFlux = (qn: number) => (qn * 1e-9) / EPS0;
/** Charge density (μC/m³) of E = a(x, y, z). */
export const rhoOf = (a: number) => 3 * a * EPS0 * 1e6;
/** Field (N/C) inside a 1 nC uniform ball of radius 0.1 m at radius s ≤ 0.1. */
export const ballField = (s: number) => (K * 1e-9 * s) / 1e-3;
/** Electron speed (10⁶ m/s) after acceleration from rest through V volts. */
export const gunSpeed = (V: number) => Math.sqrt((2 * QE * V) / ME) / 1e6;

/** Centre value of a 9 × 9 grid relaxed with one edge at 1 V and the rest at 0 (Jacobi sweeps). */
export function relaxedCentre(n = 9, sweeps = 3000) {
  let g: number[][] = Array.from({ length: n }, (_, i) => Array.from({ length: n }, () => (i === 0 ? 1 : 0)));
  for (let s = 0; s < sweeps; s++) {
    g = g.map((row, i) => row.map((v, j) => (i === 0 || j === 0 || i === n - 1 || j === n - 1 ? v : (g[i - 1][j] + g[i + 1][j] + g[i][j - 1] + g[i][j + 1]) / 4)));
  }
  return g[(n - 1) / 2][(n - 1) / 2];
}
const CENTRE = relaxedCentre();
/** Centre potential (V) of the relaxed grid with the top edge at V volts. */
export const gridCentre = (V: number) => V * CENTRE;
/** Parallel-plate capacitance (pF) for 0.01 m² at a gap of d mm. */
export const plateC = (dmm: number) => ((EPS0 * 0.01) / (dmm / 1000)) * 1e12;

/** Electromagnetism benches, units 1–3. */
export const EM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'em-u1-1-1',
    title: 'One Newton Apart',
    intro: 'The Coulomb force falls as the square of the distance.',
    rounds: [
      dial({
        prompt: r`Slide the separation $d$ of a 2 μC and a 3 μC charge until they push apart with **1 N** ($k=8.99\times10^9$).`,
        label: 'd (m)', range: [0.05, 1], step: 0.001, start: 0.5,
        value: coulomb23, target: 1, tol: 0.01,
        readout: (d) => `F = ${coulomb23(d).toFixed(4)} N`,
        reveal: (d) => `You chose d = ${d.toFixed(3)} m. d = √(k × 6 × 10⁻¹²) ≈ 0.232 m.`,
        why: 'Solve kq₁q₂/d² = 1 for d.',
      }),
      sort('Do these pairs of charges attract or repel?', ['Repel', 'Attract'], [
        ['+2 μC and +3 μC', 0],
        ['−1 μC and −4 μC', 0],
        ['+5 nC and +5 nC', 0],
        ['+1 μC and −1 μC', 1],
        ['−2 nC and +7 nC', 1],
        ['+3 μC and −0.5 μC', 1],
      ], 'Like charges repel; unlike charges attract.'),
    ],
  },
  {
    id: 'em-u1-1-2',
    title: 'Peak of the Ring',
    intro: 'A ring’s axial field is zero at the centre and fades far away, so it peaks in between.',
    rounds: [
      dial({
        prompt: r`A 10 nC ring has radius 0.1 m. Slide the distance $z$ along its axis to where the field is largest, about **3460 N/C**.`,
        label: 'z (m)', range: [0, 0.4], step: 0.001, start: 0.3,
        value: ringField, target: 3460, tol: 20,
        readout: (z) => `E = ${ringField(z).toFixed(1)} N/C`,
        reveal: (z) => `You chose z = ${z.toFixed(3)} m. The peak is at z = R/√2 ≈ 0.0707 m.`,
        why: 'dE/dz = 0 where z² + R² = 3z², so z = R/√2.',
      }),
      match('Match each charge distribution with how its field depends on distance r.', [
        ['Point charge', '1/r²'],
        ['Infinite line charge', '1/r'],
        ['Infinite plane of charge', 'Independent of r'],
        ['Point dipole, far away', '1/r³'],
      ], 'Gauss’s law and the far-field limit give each power.'),
    ],
  },
  {
    id: 'em-u1-1-3',
    title: 'Tilt the Window',
    intro: 'Flux is EA cos θ: it falls as the window turns edge-on.',
    rounds: [
      dial({
        prompt: r`A 0.2 m² window sits in a uniform 500 N/C field. Turn it until the flux through it is **50 N·m²/C**.`,
        label: 'angle θ between normal and field (°)', range: [0, 90], step: 1, start: 0,
        value: tiltFlux, target: 50, tol: 1,
        readout: (t) => `Φ = ${tiltFlux(t).toFixed(2)} N·m²/C`,
        reveal: (t) => `You chose θ = ${t.toFixed(0)}°. cos θ = 0.5 at θ = 60°.`,
        why: 'Solve 100 cos θ = 50 for the angle θ.',
      }),
      pick('Pick every true statement about electric flux.', [
        ['A uniform field gives zero net flux through any closed surface', true],
        ['The flux of a point charge through a centred sphere does not depend on the radius', true],
        ['Flux through a flat sheet parallel to the field is zero', true],
        ['Doubling the enclosed charge doubles the flux through a closed surface', true],
        ['Flux through a closed surface depends on charges outside it', false],
        ['Flux is a vector', false],
      ], 'Flux is a scalar fixed by the enclosed charge.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'em-u2-2-1',
    title: 'Count What’s Inside',
    intro: 'Only the enclosed charge sets the flux through a closed surface.',
    rounds: [
      dial({
        prompt: r`Slide the enclosed charge until the flux through the surface is **500 N·m²/C** ($\varepsilon_0=8.85\times10^{-12}$).`,
        label: 'enclosed charge (nC)', range: [0, 10], step: 0.01, start: 1,
        value: gaussFlux, target: 500, tol: 4,
        readout: (q) => `Φ = ${gaussFlux(q).toFixed(1)} N·m²/C`,
        reveal: (q) => `You chose ${q.toFixed(2)} nC. Q = ε₀Φ = 4.425 nC.`,
        why: 'Gauss’s law: Q = ε₀Φ.',
      }),
      sort('A closed box is drawn around some charges. Is the net flux through it zero?', ['Zero', 'Not zero'], [
        ['+2 nC and −2 nC inside', 0],
        ['Nothing inside, +5 nC just outside', 0],
        ['+1 nC, +1 nC and −2 nC inside', 0],
        ['+3 nC and −1 nC inside', 1],
        ['−4 nC inside, +4 nC outside', 1],
        ['+1 nC inside, −1 nC outside', 1],
      ], 'Only the net enclosed charge counts.'),
    ],
  },
  {
    id: 'em-u2-2-2',
    title: 'Find the Source',
    intro: 'The divergence of E is the charge density over ε₀.',
    rounds: [
      dial({
        prompt: r`$\mathbf E=a(x,y,z)$. Slide $a$ until the charge density $\rho=\varepsilon_0\nabla\cdot\mathbf E$ is **1 μC/m³**.`,
        label: 'a (V/m²)', range: [0, 100000], step: 100, start: 10000,
        value: rhoOf, target: 1, tol: 0.02,
        readout: (a) => `ρ = ${rhoOf(a).toFixed(4)} μC/m³`,
        reveal: (a) => `You chose a = ${a.toFixed(0)}. ∇·E = 3a, so a = 10⁻⁶/(3ε₀) ≈ 37 665.`,
        why: 'The divergence of a(x, y, z) is 3a.',
      }),
      sort('Is the divergence of each field zero (away from the origin)?', ['Zero', 'Not zero'], [
        ['(y, x, 0)', 0],
        ['(−y, x, 0)', 0],
        ['r̂/r²', 0],
        ['(x, y, z)', 1],
        ['(x², 0, 0)', 1],
        ['(0, 0, z)', 1],
      ], 'Add the three partial derivatives.'),
    ],
  },
  {
    id: 'em-u2-2-3',
    title: 'Inside the Ball',
    intro: 'Inside a uniformly charged ball the field grows linearly from the centre.',
    rounds: [
      dial({
        prompt: r`A ball of radius 0.1 m holds 1 nC uniformly. Slide the radius $s$ inside it until the field is **600 N/C**.`,
        label: 's (m)', range: [0, 0.1], step: 0.0005, start: 0.02,
        value: ballField, target: 600, tol: 10,
        readout: (s) => `E = ${ballField(s).toFixed(1)} N/C`,
        reveal: (s) => `You chose s = ${s.toFixed(4)} m. kQs/R³ = 600 at s ≈ 0.0667 m.`,
        why: 'Inside, E = kQs/R³ because Q_enc ∝ s³.',
      }),
      match('Match each configuration with its field.', [
        ['Inside a uniform spherical shell', '0'],
        ['Outside a spherical charge Q', 'kQ/r²'],
        ['Near an infinite sheet', 'σ/(2ε₀)'],
        ['Between plates with ±σ', 'σ/ε₀'],
      ], 'Choose the Gaussian surface that fits each symmetry.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'em-u3-3-1',
    title: 'Electron Gun',
    intro: 'Falling through a potential difference V gives an electron energy eV.',
    rounds: [
      dial({
        prompt: r`Slide the accelerating voltage until an electron from rest reaches **10⁷ m/s** ($m_e=9.11\times10^{-31}$ kg).`,
        label: 'V (volts)', range: [0, 500], step: 1, start: 100,
        value: gunSpeed, target: 10, tol: 0.05,
        readout: (V) => `v = ${gunSpeed(V).toFixed(3)} × 10⁶ m/s`,
        reveal: (V) => `You chose ${V.toFixed(0)} V. V = mv²/(2e) ≈ 285 V.`,
        why: 'Energy conservation: eV = ½mv².',
      }),
      sort('A charge moves between two points. Does its kinetic energy rise or fall?', ['Rises', 'Falls'], [
        ['Proton from 50 V to 20 V', 0],
        ['Electron from 20 V to 50 V', 0],
        ['Proton from 0 V to −10 V', 0],
        ['Proton from 20 V to 50 V', 1],
        ['Electron from 50 V to 20 V', 1],
        ['Electron from 0 V to −10 V', 1],
      ], 'Energy conservation: ΔK = −qΔV.'),
    ],
  },
  {
    id: 'em-u3-3-2',
    title: 'Relax the Grid',
    intro: 'Laplace’s equation on a grid: each value is the average of its neighbours.',
    rounds: [
      dial({
        prompt: r`A square grid has three edges at 0 V and the top edge at $V$. After relaxation, slide $V$ until the centre reads **30 V**.`,
        label: 'top edge V (volts)', range: [0, 200], step: 1, start: 50,
        value: gridCentre, target: 30, tol: 0.5,
        readout: (V) => `centre = ${gridCentre(V).toFixed(2)} V`,
        reveal: (V) => `You chose V = ${V.toFixed(0)} V. By symmetry the centre is V/4, so V = 120 V.`,
        why: 'Rotating the hot edge to each side and adding gives V everywhere, so each edge gives V/4 at the centre.',
      }),
      pick('Pick every true statement about solutions of Laplace’s equation.', [
        ['Each value equals the average around any circle about it', true],
        ['Its maximum lies on the boundary of the region', true],
        ['Boundary values determine it uniquely', true],
        ['In one dimension it is a straight line', true],
        ['It can have a minimum inside a charge-free region', false],
        ['A charge can rest stably in it under electric forces alone', false],
      ], 'The mean-value property, uniqueness and Earnshaw’s theorem.'),
    ],
  },
  {
    id: 'em-u3-3-3',
    title: 'Set the Gap',
    intro: 'Parallel-plate capacitance is ε₀A/d: halve the gap, double C.',
    rounds: [
      dial({
        prompt: r`Plates of 0.01 m². Slide the gap until the capacitance is **50 pF**.`,
        label: 'gap d (mm)', range: [0.2, 5], step: 0.01, start: 1,
        value: plateC, target: 50, tol: 0.5,
        readout: (d) => `C = ${plateC(d).toFixed(2)} pF`,
        reveal: (d) => `You chose ${d.toFixed(2)} mm. d = ε₀A/C = 1.77 mm.`,
        why: 'Solve C = ε₀A/d for the gap.',
      }),
      sort('How does each change affect a parallel-plate capacitance?', ['Increases', 'Decreases'], [
        ['Doubling the plate area', 0],
        ['Halving the gap', 0],
        ['Filling the gap with a dielectric of εᵣ = 3', 0],
        ['Doubling the gap', 1],
        ['Halving the plate area', 1],
        ['Removing a dielectric of εᵣ = 2', 1],
      ], 'C = εᵣε₀A/d.'),
    ],
  },
];

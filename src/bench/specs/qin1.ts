import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** Probability of reading 1 from a qubit at polar angle θ (degrees). */
export const pOne = (th: number) => Math.sin(rad(th) / 2) ** 2;
/** Probability of reading 1 after H, a phase φ (degrees), H on |0⟩. */
export const phaseP1 = (ph: number) => Math.sin(rad(ph) / 2) ** 2;
/** Concurrence of cos θ|00⟩ + sin θ|11⟩ (θ in degrees). */
export const concurrence = (th: number) => Math.abs(Math.sin(2 * rad(th)));
/** CHSH |S| for the singlet with settings a = 0, b = δ, a′ = 2δ, b′ = −δ (δ in degrees). */
export const chshS = (d: number) => 3 * Math.cos(rad(d)) - Math.cos(3 * rad(d));
/** Binary entropy (bits) of a Schmidt probability λ. */
export const entropy2 = (l: number) => (l <= 0 || l >= 1 ? 0 : -l * Math.log2(l) - (1 - l) * Math.log2(1 - l));
/** Concurrence left by a controlled phase φ (degrees) acting on |+⟩|+⟩. */
export const cphaseC = (ph: number) => Math.abs(Math.sin(rad(ph) / 2));
/** Average teleportation fidelity with singlet fraction F. */
export const teleFid = (F: number) => (2 * F + 1) / 3;

export const QIN_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'qin-u1-1-1',
    title: 'Tilt a Qubit',
    intro: 'A qubit at polar angle θ on the Bloch sphere reads 1 with probability sin²(θ/2).',
    rounds: [
      dial({
        prompt: r`Slide the polar angle until the qubit reads 1 with probability **0.30**.`,
        label: 'θ (°)', range: [0, 180], step: 0.01, start: 120,
        value: pOne, target: 0.3, tol: 0.005,
        readout: (t) => `P(1) = ${pOne(t).toFixed(4)}`,
        reveal: (t) => `You chose θ = ${t.toFixed(2)}°. 2 arcsin √0.3 ≈ 66.42°.`,
        why: 'P(1) = sin²(θ/2), so θ = 2 arcsin √P(1).',
      }),
      order('Put these states in order of their probability of reading 1, lowest first.', [
        '|0⟩',
        'cos(π/8)|0⟩ + sin(π/8)|1⟩',
        '|+⟩',
        '√0.2|0⟩ + √0.8|1⟩',
        '|1⟩',
      ], 'P(1) = |β|²: 0, 0.146, 0.5, 0.8 and 1.'),
    ],
  },
  {
    id: 'qin-u1-1-2',
    title: 'Turn Phase into Probability',
    intro: 'Between two Hadamards a phase φ on |1⟩ becomes a probability: H, phase φ, H on |0⟩ reads 1 with probability sin²(φ/2).',
    rounds: [
      dial({
        prompt: r`Slide the phase until the circuit reads 1 with probability **0.90**.`,
        label: 'φ (°)', range: [0, 180], step: 0.01, start: 45,
        value: phaseP1, target: 0.9, tol: 0.005,
        readout: (p) => `P(1) = ${phaseP1(p).toFixed(4)}`,
        reveal: (p) => `You chose φ = ${p.toFixed(2)}°. 2 arcsin √0.9 ≈ 143.13°.`,
        why: 'The two paths to |1⟩ carry amplitudes ½ and −½e^(iφ); they add to a magnitude sin(φ/2).',
      }),
      sort('Is each gate its own inverse?', ['Its own inverse', 'Not its own inverse'], [
        ['X', 0],
        ['Y', 0],
        ['Z', 0],
        ['H', 0],
        ['S', 1],
        ['T', 1],
        ['√X', 1],
        ['R_z(π/3)', 1],
      ], 'Half-turns square to the identity; S, T, √X and R_z(π/3) are smaller turns.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'qin-u2-2-1',
    title: 'Dial the Entanglement',
    intro: 'The state cos θ|00⟩ + sin θ|11⟩ has concurrence 2|ad − bc| = sin 2θ.',
    rounds: [
      dial({
        prompt: r`Slide θ until the concurrence is **0.5**.`,
        label: 'θ (°)', range: [0, 45], step: 0.01, start: 40,
        value: concurrence, target: 0.5, tol: 0.005,
        readout: (t) => `C = ${concurrence(t).toFixed(4)}`,
        reveal: (t) => `You chose θ = ${t.toFixed(2)}°. sin 2θ = 0.5 at θ = 15°.`,
        why: 'At θ = 0 the state is |00⟩, a product; at 45° it is the Bell state Φ⁺.',
      }),
      sort('Is each two-qubit state a product or entangled?', ['Product', 'Entangled'], [
        ['(|00⟩ + |01⟩)/√2', 0],
        ['(|00⟩ − |01⟩ + |10⟩ − |11⟩)/2', 0],
        ['|01⟩', 0],
        ['(|00⟩ + |10⟩)/√2', 0],
        ['(|00⟩ + |11⟩)/√2', 1],
        ['(|01⟩ − |10⟩)/√2', 1],
        ['(|00⟩ + |01⟩ + |10⟩)/√3', 1],
        ['(|00⟩ + |01⟩ + |10⟩ − |11⟩)/2', 1],
      ], 'A state factors exactly when ad − bc = 0.'),
    ],
  },
  {
    id: 'qin-u2-2-2',
    title: 'Beat the Local Bound',
    intro: 'For the singlet with settings a = 0, b = δ, a′ = 2δ, b′ = −δ, the CHSH value is |S| = 3 cos δ − cos 3δ. Local models give at most 2.',
    rounds: [
      dial({
        prompt: r`Slide the spacing above 45° until **|S| = 2.40**.`,
        label: 'δ (°)', range: [45, 90], step: 0.01, start: 85,
        value: chshS, target: 2.4, tol: 0.005,
        readout: (d) => `|S| = ${chshS(d).toFixed(4)}`,
        reveal: (d) => `You chose δ = ${d.toFixed(2)}°. The answer is near 62.06°; the peak 2√2 is at 45°.`,
        why: 'Three correlations are −cos δ and one is −cos 3δ.',
      }),
      sort('Does each setup violate the CHSH inequality?', ['Violates (|S| > 2)', 'Does not violate'], [
        ['Singlet, δ = 45°', 0],
        ['Singlet, δ = 30°', 0],
        ['Singlet, δ = 60°', 0],
        ['Singlet, δ = 10°', 0],
        ['Singlet, δ = 70°', 1],
        ['Singlet, δ = 0°', 1],
        ['Product state |00⟩, δ = 45°', 1],
      ], '|S| = 3 cos δ − cos 3δ: 2.83, 2.60, 2.50, 2.09, 1.89 and 2.00; the product state gives 2 cos δ = 1.41.'),
    ],
  },
  {
    id: 'qin-u2-2-3',
    title: 'Measure an Ebit',
    intro: 'The pair √λ|00⟩ + √(1 − λ)|11⟩ has entanglement entropy h(λ) = −λ log₂ λ − (1 − λ) log₂(1 − λ).',
    rounds: [
      dial({
        prompt: r`Slide λ until the entanglement entropy is **0.5 ebit**.`,
        label: 'λ', range: [0.5, 1], step: 0.0001, start: 0.6,
        value: entropy2, target: 0.5, tol: 0.005,
        readout: (l) => `S = ${entropy2(l).toFixed(4)} ebit`,
        reveal: (l) => `You chose λ = ${l.toFixed(4)}. h(λ) = 0.5 at λ ≈ 0.8900.`,
        why: 'Bob’s reduced state is diag(λ, 1 − λ).',
      }),
      order('Put these states in order of entanglement entropy, lowest first.', [
        '|00⟩',
        '√0.95|00⟩ + √0.05|11⟩',
        '√0.8|00⟩ + √0.2|11⟩',
        '√0.6|00⟩ + √0.4|11⟩',
        '|Φ⁺⟩',
      ], 'h(λ): 0, 0.286, 0.722, 0.971 and 1.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'qin-u3-3-1',
    title: 'Entangle with a Phase',
    intro: 'A controlled phase CP(φ) multiplies |11⟩ by e^(iφ). On |+⟩|+⟩ it leaves a state of concurrence |sin(φ/2)|.',
    rounds: [
      dial({
        prompt: r`Slide the phase until the concurrence is **0.5**.`,
        label: 'φ (°)', range: [0, 180], step: 0.1, start: 150,
        value: cphaseC, target: 0.5, tol: 0.005,
        readout: (p) => `C = ${cphaseC(p).toFixed(4)}`,
        reveal: (p) => `You chose φ = ${p.toFixed(1)}°. sin(φ/2) = 0.5 at φ = 60°; CZ (180°) makes a maximally entangled state.`,
        why: 'The coefficients are ½(1, 1, 1, e^(iφ)), so 2|ad − bc| = |e^(iφ) − 1|/2.',
      }),
      match('Match each gate with what it does.', [
        ['CNOT', 'Flips the second qubit when the first is 1'],
        ['CZ', 'Multiplies |11⟩ by −1'],
        ['SWAP', 'Exchanges the two qubits'],
        ['Toffoli', 'Flips the third qubit when the first two are 1'],
        ['Hadamard', 'Maps |0⟩ to |+⟩ and |1⟩ to |−⟩'],
      ], 'Each is a small unitary matrix; the controlled gates act only on the control-is-1 block.'),
    ],
  },
  {
    id: 'qin-u3-3-2',
    title: 'Teleport Through Noise',
    intro: 'With a resource of singlet fraction F, teleportation reaches average fidelity (2F + 1)/3. The best scheme without entanglement reaches 2/3.',
    rounds: [
      dial({
        prompt: r`Slide the singlet fraction until the average fidelity is **0.75**.`,
        label: 'F', range: [0, 1], step: 0.001, start: 0.3,
        value: teleFid, target: 0.75, tol: 0.002,
        readout: (f) => `fidelity = ${teleFid(f).toFixed(4)}`,
        reveal: (f) => `You chose F = ${f.toFixed(3)}. (2F + 1)/3 = 0.75 needs F = 0.625.`,
        why: 'F = 1/2 gives exactly the classical 2/3; only F > 1/2 helps.',
      }),
      order('Put the steps of teleportation in order.', [
        'Alice and Bob share a Bell pair',
        'Alice applies a CNOT from the input qubit to her half',
        'Alice applies H to the input qubit',
        'Alice measures both of her qubits',
        'Alice sends the two bits to Bob',
        'Bob applies X^m₂ and then Z^m₁',
      ], 'The Bell measurement comes before the classical message, and Bob’s correction depends on it.'),
    ],
  },
];

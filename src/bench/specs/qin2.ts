import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Grover success probability after k iterations for N = 1024, M = 1. */
export const groverP = (k: number) => Math.sin((2 * k + 1) * Math.asin(1 / 32)) ** 2;
/** Gates (Hadamards and controlled phases) in an n-qubit QFT. */
export const qftGates = (n: number) => (n * (n + 1)) / 2;
/** Logical error rate of the three-qubit bit-flip code. */
export const bitFlipPL = (p: number) => 3 * p * p - 2 * p ** 3;
/** log₁₀ of the surface-code estimate 0.1 (p/p_th)^((d+1)/2) at p/p_th = 0.1. */
export const surfaceLog = (d: number) => -1 - (d + 1) / 2;
const h2 = (q: number) => (q <= 0 || q >= 1 ? 0 : -q * Math.log2(q) - (1 - q) * Math.log2(1 - q));
/** Secret fraction 1 − 2h(Q) of a BB84 key. */
export const keyRate = (Q: number) => 1 - 2 * h2(Q);
/** log₁₀ of the PLOB bound through L km of 0.2 dB/km fibre. */
export const plobLog = (L: number) => Math.log10(-Math.log2(1 - 10 ** (-0.02 * L)));

export const QIN_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'qin-u4-4-1',
    title: 'Stop Grover in Time',
    intro: 'Searching N = 1024 items for one marked item, k Grover iterations succeed with probability sin²((2k + 1)θ), sin θ = 1/32.',
    rounds: [
      dial({
        prompt: r`Choose the number of iterations that makes success **as close to certain as possible**.`,
        label: 'iterations k', range: [0, 40], step: 1, start: 10,
        value: groverP, target: 1, tol: 0.005,
        readout: (k) => `P = ${groverP(k).toFixed(4)}`,
        reveal: (k) => `You chose k = ${k}. The best is 25, giving 0.9995; 24 gives 0.9985 and 26 gives 0.9927.`,
        why: 'Each iteration turns the state by 2θ; π/(4θ) − ½ ≈ 24.6.',
      }),
      order('Put these searches in order of the best number of Grover iterations, fewest first (one marked item).', [
        'N = 16',
        'N = 64',
        'N = 256',
        'N = 1024',
        'N = 4096',
      ], 'About (π/4)√N: 3, 6, 12, 25 and 50.'),
    ],
  },
  {
    id: 'qin-u4-4-2',
    title: 'Build a Fourier Transform',
    intro: 'The quantum Fourier transform on n qubits uses n Hadamards and n(n − 1)/2 controlled phases: n(n + 1)/2 gates.',
    rounds: [
      dial({
        prompt: r`Choose the number of qubits whose QFT uses **210 gates**.`,
        label: 'qubits n', range: [1, 40], step: 1, start: 5,
        value: qftGates, target: 210, tol: 1,
        readout: (n) => `${qftGates(n)} gates`,
        reveal: (n) => `You chose n = ${n}. 20 × 21/2 = 210.`,
        why: 'Qubit j needs one Hadamard and a controlled phase from each later qubit.',
      }),
      match('Match each base and modulus with the order r (smallest r with a^r ≡ 1).', [
        ['2 mod 15', '4'],
        ['4 mod 15', '2'],
        ['2 mod 21', '6'],
        ['4 mod 21', '3'],
        ['3 mod 11', '5'],
      ], 'Shor’s algorithm finds exactly these orders, then factors with gcd(a^(r/2) ± 1, N).'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'qin-u5-5-1',
    title: 'Protect a Bit',
    intro: 'The three-qubit code fails when two or more qubits flip: p_L = 3p² − 2p³.',
    rounds: [
      dial({
        prompt: r`Slide the physical flip probability until the logical error rate is **1 %**.`,
        label: 'p', range: [0, 0.5], step: 0.0001, start: 0.2,
        value: bitFlipPL, target: 0.01, tol: 0.0002,
        readout: (p) => `p_L = ${bitFlipPL(p).toFixed(5)}`,
        reveal: (p) => `You chose p = ${p.toFixed(4)}. 3p² − 2p³ = 0.01 at p ≈ 0.0589.`,
        why: 'A single flip is corrected; two or three defeat the majority vote.',
      }),
      sort('Does the three-qubit bit-flip code repair each error on α|000⟩ + β|111⟩?', ['Repaired', 'Not repaired'], [
        ['No error', 0],
        ['X on qubit 1', 0],
        ['X on qubit 2', 0],
        ['X on qubit 3', 0],
        ['X on qubits 1 and 2', 1],
        ['Z on qubit 1', 1],
        ['Y on qubit 2', 1],
        ['X on all three qubits', 1],
      ], 'Single bit flips are located by the parities; two flips are mistaken for one, and Z errors are invisible to Z parities.'),
    ],
  },
  {
    id: 'qin-u5-5-2',
    title: 'Size a Surface Code',
    intro: 'Below threshold, p_L ≈ 0.1 (p/p_th)^((d+1)/2). Here p/p_th = 0.1.',
    rounds: [
      dial({
        prompt: r`Choose the code distance that brings the logical error rate to **10⁻⁹**.`,
        label: 'distance d', range: [3, 31], step: 2, start: 5,
        value: surfaceLog, target: -9, tol: 0.1,
        readout: (d) => `p_L = 10^${surfaceLog(d).toFixed(1)}`,
        reveal: (d) => `You chose d = ${d}. (d + 1)/2 = 8 needs d = 15.`,
        why: 'Each increase of d by 2 gains another factor p/p_th = 0.1.',
      }),
      order('Put these codes in order of physical qubits per logical qubit, fewest first.', [
        '[[5,1,3]] five-qubit code',
        '[[7,1,3]] Steane code',
        '[[9,1,3]] Shor code',
        'Rotated surface code, d = 3, with measure qubits',
        'Rotated surface code, d = 5, data qubits only',
      ], '5, 7, 9, 2 × 3² − 1 = 17 and 5² = 25.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'qin-u6-6-1',
    title: 'Spot the Eavesdropper',
    intro: 'In BB84 the sifted key keeps a secret fraction 1 − 2h(Q), where Q is the bit error rate.',
    rounds: [
      dial({
        prompt: r`Slide the error rate until half of the sifted key is secret: **1 − 2h(Q) = 0.5**.`,
        label: 'Q', range: [0.001, 0.15], step: 0.0001, start: 0.1,
        value: keyRate, target: 0.5, tol: 0.005,
        readout: (q) => `r = ${keyRate(q).toFixed(4)}`,
        reveal: (q) => `You chose Q = ${q.toFixed(4)}. h(Q) = 0.25 at Q ≈ 0.0417.`,
        why: 'One h(Q) pays for error correction and one for privacy amplification.',
      }),
      sort('Can each task be done, by the rules of quantum mechanics?', ['Possible', 'Impossible'], [
        ['Copy the state |0⟩ onto a blank qubit', 0],
        ['Tell |0⟩ from |1⟩ with certainty', 0],
        ['Teleport an unknown qubit with one ebit and two bits', 0],
        ['Swap two unknown qubits', 0],
        ['Copy an unknown qubit', 1],
        ['Tell |0⟩ from |+⟩ with certainty', 1],
        ['Send a message using only a shared Bell pair', 1],
        ['Read a BB84 photon without disturbing it, not knowing the basis', 1],
      ], 'Known orthogonal states can be copied and distinguished; unknown or non-orthogonal ones cannot, and entanglement alone carries no message.'),
    ],
  },
  {
    id: 'qin-u6-6-2',
    title: 'Stretch the Link',
    intro: 'Through L km of 0.2 dB/km fibre, η = 10^(−0.02L), and no protocol without repeaters beats −log₂(1 − η) secret bits per use.',
    rounds: [
      dial({
        prompt: r`Slide the fibre length until the bound is **10⁻³ bits per use**.`,
        label: 'L (km)', range: [50, 300], step: 0.01, start: 100,
        value: plobLog, target: -3, tol: 0.01,
        readout: (l) => `R ≤ 10^${plobLog(l).toFixed(3)}`,
        reveal: (l) => `You chose L = ${l.toFixed(2)} km. η = 1 − 2^(−0.001) ≈ 6.93 × 10⁻⁴ needs L ≈ 157.97 km.`,
        why: 'For small η the bound is about 1.44η, which falls tenfold every 50 km.',
      }),
      order('Put these fibre links in order of transmittance, lowest first.', [
        '400 km of fibre',
        '200 km of fibre',
        '100 km of fibre',
        '50 km of fibre',
        '10 km of fibre',
      ], 'η = 10^(−0.02L): 10⁻⁸, 10⁻⁴, 10⁻², 0.1 and 0.63.'),
    ],
  },
];

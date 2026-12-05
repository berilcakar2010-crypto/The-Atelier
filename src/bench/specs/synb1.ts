import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Four-part devices from a registry with n coding sequences (20 promoters, 10 RBSs, 5 terminators). */
export const deviceCount = (n: number) => 20 * 10 * n * 5;
/** Steady-state mRNA copies at 0.5 transcripts per second for a half-life of t minutes. */
export const mrnaSteady = (t: number) => (0.5 * t * 60) / Math.LN2;
/** Percentage of maximal expression left at twice K for a Hill coefficient of n. */
export const hillLeft = (n: number) => 100 / (1 + 2 ** n);
/** Period in minutes of a three-repressor ring with a per-step delay of t minutes. */
export const ringPeriod = (t: number) => 6 * t;
/** Coefficient of variation, as a percentage, for a mean of 100 and bursts of mean size b. */
export const burstCv = (b: number) => 10 * Math.sqrt(1 + b);

export const SYNB_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'synb-u1-1-1',
    title: 'Stock the Registry',
    intro: 'A registry is worth the product of its columns, which is why adding one part to the shortest column is worth more than adding ten to the longest.',
    rounds: [
      dial({
        prompt: r`With 20 promoters, 10 ribosome binding sites and 5 terminators, slide the number of coding sequences until the registry builds **30 000** devices.`,
        label: 'coding sequences', range: [1, 100], step: 1, start: 10,
        value: deviceCount, target: 30000, tol: 100,
        readout: (x) => `${deviceCount(x).toLocaleString('en-GB')} devices`,
        reveal: (x) => `You chose ${x}. The answer is 30.`,
        why: '20 × 10 × 30 × 5 = 30 000. Note which column pays: doubling the terminators from 5 to 10 adds as many devices as doubling the coding sequences from 30 to 60, because only the product matters.',
      }),
      order('Put the stages of one design-build-test-learn cycle in order.', [
        'Specify what the device must do, in measurable terms',
        'Choose parts and an assembly route for the construct',
        'Build the construct and verify its sequence',
        'Measure its behaviour against the specification, in the intended host',
        'Compare the measurement with the prediction and find where they diverge',
        'Update the part characterisations and the model before redesigning',
      ], 'The loop is only a loop if the last step happens: a measurement that does not change the model leaves the next design exactly as uninformed as the last.'),
    ],
  },
  {
    id: 'synb-u1-1-2',
    title: 'Set the Expression',
    intro: 'A steady state is a ratio of rates, and the half-life is the half of it designers most often forget they control.',
    rounds: [
      dial({
        prompt: r`Transcription runs at 0.5 mRNA per second. Slide the mRNA half-life until the steady-state level reaches **108.2** copies.`,
        label: 'mRNA half-life', unit: 'min', range: [0.5, 10], step: 0.001, start: 5,
        value: mrnaSteady, target: 108.2, tol: 0.5,
        readout: (x) => `${mrnaSteady(x).toFixed(1)} mRNA at steady state`,
        reveal: (x) => `You chose ${x.toFixed(3)} min. The answer is 2.500 min.`,
        why: 'k/γ with γ = ln2/150 s gives 108.2 copies. The level is linear in the half-life, so an mRNA stabilised twofold is worth exactly as much as a promoter made twice as strong — and costs the cell less polymerase.',
      }),
      match('Match each quantity to what sets it.', [
        ['Transcription rate', 'The strength of the promoter'],
        ['Translation initiation rate', 'The ribosome binding site and the folding of the message around it'],
        ['mRNA half-life', 'Ribonuclease cleavage and the secondary structure that shields it'],
        ['Protein loss rate in a growing cell', 'The doubling time, unless a degradation tag is added'],
        ['Relative promoter unit', 'The output divided by a reference measured in the same cells'],
      ], 'Each of the four rates has its own handle, and knowing which handle moves which rate is most of what a datasheet is for.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'synb-u2-2-1',
    title: 'Sharpen the Repression',
    intro: 'The Hill exponent is the difference between a dimmer and a switch.',
    rounds: [
      dial({
        prompt: r`A repressor sits at twice its half-maximal concentration $K$. Slide the Hill coefficient until the remaining expression falls to **20 %**.`,
        label: 'Hill coefficient', range: [0.5, 6], step: 0.01, start: 1,
        value: hillLeft, target: 20, tol: 0.2,
        readout: (x) => `${hillLeft(x).toFixed(2)} % of maximum remains`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 2.00.`,
        why: '1/(1 + 2²) = 0.2. At n = 1 the same twofold excess leaves 33 %, which is why a monomeric repressor cannot make a switch however strong the promoter behind it.',
      }),
      sort('Sort these statements by whether they describe a bistable toggle or a monostable circuit.', ['Bistable toggle', 'Monostable circuit'], [
        ['Two repressors each block the other, with a Hill coefficient above one', 0],
        ['The symmetric steady state is unstable and sits on a separatrix', 0],
        ['The output persists after the input that set it is removed', 0],
        ['Mutual repression by monomers, at any promoter strength', 1],
        ['A single gene repressing itself', 1],
        ['The output tracks the input and returns when it is withdrawn', 1],
      ], 'Memory needs two stable states, and two stable states need a response sharper than first order — amplitude will not substitute for it.'),
    ],
  },
  {
    id: 'synb-u2-2-2',
    title: 'Time the Ring',
    intro: 'A ring oscillator keeps time by being late, and the delay per step is what you actually build.',
    rounds: [
      dial({
        prompt: r`A repressilator has three repressors. Slide the per-step delay until the period reaches **48 minutes**.`,
        label: 'delay per step', unit: 'min', range: [1, 20], step: 0.01, start: 5,
        value: ringPeriod, target: 48, tol: 0.5,
        readout: (x) => `period about ${ringPeriod(x).toFixed(1)} min`,
        reveal: (x) => `You chose ${x.toFixed(2)} min. The answer is 8.00 min.`,
        why: '2 × 3 × 8 = 48 min. Add a fourth repressor and the period goes to 64 min without the amplitude improving, which is why oscillators are tuned by degradation rather than by ring length.',
      }),
      order('Put the stages a signal passes through in one step around the ring, in order.', [
        'The upstream repressor falls below its operator’s half-maximal concentration',
        'RNA polymerase initiates at the freed promoter',
        'The message is elongated and released',
        'Ribosomes translate it into the next repressor',
        'That repressor folds and, where needed, dimerises',
        'It binds the operator of the gene after it and shuts it down',
      ], 'Every one of these costs time, and their sum is the delay the oscillation is built on — which is why folding and dimerisation are not details here.'),
    ],
  },
  {
    id: 'synb-u2-2-3',
    title: 'Measure the Burst',
    intro: 'A Fano factor above one is not noise in the measurement; it is the burst size, read off directly.',
    rounds: [
      dial({
        prompt: r`A protein sits at a mean of 100 copies. Slide the mean burst size until the coefficient of variation reaches **45.83 %**.`,
        label: 'burst size', range: [1, 60], step: 0.01, start: 5,
        value: burstCv, target: 45.83, tol: 0.05,
        readout: (x) => `CV ${burstCv(x).toFixed(2)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 20.00.`,
        why: 'CV = √((1+b)/100) = 45.83 % at b = 20. Cut the burst size to 5 at the same mean and the CV falls to 24.5 % — a weak promoter read often beats a strong one read rarely.',
      }),
      match('Match each observation to what it tells you about the noise.', [
        ['A Fano factor of 1', 'Molecules arrive one at a time, as a Poisson process'],
        ['A Fano factor of 21', 'Protein arrives in bursts of about twenty'],
        ['Scatter along the diagonal of a two-colour plot', 'Extrinsic variation, shared by both reporters'],
        ['Scatter across the diagonal of a two-colour plot', 'Intrinsic variation, independent at each gene'],
        ['The coefficient of variation halving when the mean quadruples', 'Noise falling as the square root of the mean, with the burst size unchanged'],
      ], 'Each of these is a different question about the same histogram, and the two-colour plot is the one that separates the cell from the chemistry.'),
    ],
  },
];

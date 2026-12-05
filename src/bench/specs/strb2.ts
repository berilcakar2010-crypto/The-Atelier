import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** First CTF zero in Å at 300 kV for a defocus of f micrometres. */
export const firstZero = (f: number) => Math.sqrt(0.0197 * f * 1e4);
/** Signal-to-noise ratio after averaging n particles, each at 0.05. */
export const averagedSnr = (n: number) => 0.05 * Math.sqrt(n);
/** Empirical backbone RMSD in Å of a homology model at p per cent identity. */
export const modelRmsd = (p: number) => 0.4 * Math.exp(1.87 * (1 - p / 100));
/** Mean pLDDT of the remaining residues when n of 400 average 38 and all 400 average 82. */
export const restMean = (n: number) => (82 * 400 - n * 38) / (400 - n);

export const STRB_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'strb-u4-4-1',
    title: 'Set the Defocus',
    intro: 'Defocus buys contrast at low frequency and pays for it with a zero in the transfer function.',
    rounds: [
      dial({
        prompt: r`At 300 kV, with $\lambda = 0.0197$ Å, slide the defocus until the first CTF zero falls at **14.04 Å**.`,
        label: 'defocus', unit: 'μm', range: [0.2, 4], step: 0.001, start: 2.5,
        value: firstZero, target: 14.04, tol: 0.05,
        readout: (x) => `first zero at ${firstZero(x).toFixed(2)} Å`,
        reveal: (x) => `You chose ${x.toFixed(3)} μm. The answer is 1.000 μm.`,
        why: '√(λΔf) = 14.04 Å gives Δf = 1 μm. Go to 2.5 μm and the particles are easier to see but the first zero moves out to 22 Å, and no correction can restore a frequency the image never transferred.',
      }),
      order('Put the stages of a single-particle cryo-EM experiment in order.', [
        'Vitrify the sample on a grid in liquid ethane',
        'Screen grids for ice thickness and particle distribution',
        'Collect dose-fractionated movies across a range of defocus',
        'Correct beam-induced motion and estimate the CTF for each micrograph',
        'Pick particles and sort them by two- and three-dimensional classification',
        'Refine the orientations and reconstruct, then estimate the resolution from half-maps',
      ], 'Motion correction and CTF estimation come before any averaging, because averaging images that have not been brought onto a common footing destroys exactly the high-frequency signal you are trying to keep.'),
    ],
  },
  {
    id: 'strb-u4-4-2',
    title: 'Average the Noise',
    intro: 'Averaging independent images raises the signal-to-noise ratio as the square root of their number, and that square root is unforgiving.',
    rounds: [
      dial({
        prompt: r`A single image has a signal-to-noise ratio of 0.05. Slide the particle count until the average reaches **10**.`,
        label: 'particles', range: [100, 200000], step: 100, start: 2500,
        value: averagedSnr, target: 10, tol: 0.05,
        readout: (x) => `SNR ${averagedSnr(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toLocaleString('en-GB')}. The answer is 40,000.`,
        why: '0.05√N = 10 gives N = 40 000. Resolution then improves only as N^(−1/4), so going from 4.0 to 2.8 Å costs a further factor of 4.16 in particles — and in practice heterogeneity usually stops you first.',
      }),
      sort('Sort these changes by their effect on the resolution a reconstruction can reach.', ['Improves it', 'Limits it'], [
        ['Collecting many more particles of the same quality', 0],
        ['Removing a heterogeneous subpopulation by classification', 0],
        ['Correcting beam-induced motion frame by frame', 0],
        ['A flexible domain that adopts many positions', 1],
        ['Particles adopting only one orientation in the ice', 1],
        ['Ice that is thicker than the particle', 1],
      ], 'Everything on the right breaks the assumption that the images are independent views of one identical object, which is the assumption averaging rests on.'),
    ],
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'strb-u5-5-1',
    title: 'Model from a Template',
    intro: 'The accuracy of a homology model is set almost entirely by how similar the template is.',
    rounds: [
      dial({
        prompt: r`Using $\mathrm{RMSD}\approx 0.4\,e^{1.87(1-f)}$, slide the sequence identity until the predicted RMSD falls to **1.23 Å**.`,
        label: 'sequence identity', unit: '%', range: [10, 90], step: 0.01, start: 70,
        value: modelRmsd, target: 1.23, tol: 0.01,
        readout: (x) => `RMSD ${modelRmsd(x).toFixed(3)} Å`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 40 %.`,
        why: '0.4 exp(1.87 × 0.6) = 1.23 Å. The curve steepens below 30 % not because the fold changes but because the alignment starts to be wrong, and a misaligned region is modelled confidently and incorrectly.',
      }),
      sort('Sort these facts about a modelling attempt by what they imply.', ['Supports a usable model', 'Warns against one'], [
        ['The template shares 55 % sequence identity over the full length', 0],
        ['The alignment has no gaps in the secondary structure elements', 0],
        ['Several templates of the same family agree with one another', 0],
        ['Identity is 18 % and the alignment needs long insertions', 1],
        ['The region to be modelled is a loop absent from every template', 1],
        ['The family has fewer than fifty known sequences', 1],
      ], 'Everything on the right is a sign that the alignment, not the fold, is the weak link — and an alignment error produces a model that looks exactly as plausible as a correct one.'),
    ],
  },
  {
    id: 'strb-u5-5-2',
    title: 'Weigh the Confidence',
    intro: 'A mean confidence over a whole model hides the two populations it is made of.',
    rounds: [
      dial({
        prompt: r`A 400-residue model averages pLDDT 82, and its low-confidence residues average 38. Slide how many are low-confidence until the rest average **89.76**.`,
        label: 'residues below 50', range: [0, 200], step: 1, start: 10,
        value: restMean, target: 89.76, tol: 0.1,
        readout: (x) => `the other ${400 - x} residues average ${restMean(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x}. The answer is 60.`,
        why: '(82 × 400 − 60 × 38)/340 = 89.76. The folded part of this model is far better than its mean suggests, and the 60 residues dragging the mean down are most likely a disordered region rather than a failure.',
      }),
      match('Match each confidence measure to what it tells you.', [
        ['pLDDT above 90', 'A residue whose local environment is predicted with high confidence'],
        ['pLDDT below 50', 'A region that is probably not a folded domain at all'],
        ['A low-error block in the PAE matrix', 'A set of residues whose relative positions are confidently placed'],
        ['High PAE between two confident domains', 'Two good domains of unknown relative orientation'],
        ['Agreement with a later experimental structure', 'The only direct test of whether the model was right'],
      ], 'pLDDT is local and PAE is pairwise, so a model can be confident everywhere and still have its domains in the wrong arrangement.'),
    ],
  },
];

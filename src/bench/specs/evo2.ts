import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Consistency index when a dataset's minimum is 12 steps and the tree requires s. */
export const consistencyIndex = (s: number) => 12 / s;
/** Jukes–Cantor corrected distance from an observed proportion of differing sites. */
export const jukesCantor = (p: number) => -0.75 * Math.log(1 - (4 * p) / 3);
/** Age in years of a carbon-14 sample retaining a fraction f of its original isotope. */
export const radiocarbonAge = (f: number) => 5730 * Math.log2(1 / f);
/** Million years for a clade to quadruple at net diversification rate r. */
export const quadrupleTime = (rate: number) => Math.log(4) / rate;
/** Encephalization quotient for a brain of m grams in a 62 kg body. */
export const encephalization = (m: number) => m / (0.12 * Math.pow(62000, 0.67));
/** Generations for an allele with advantage s to rise from 1 % to 99 %. */
export const sweepTime = (s: number) => Math.log(9801) / s;

export const EVO_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'evo-u5-5-1',
    title: 'Score the Conflict',
    intro: 'A consistency index is not a grade on the tree. It is a measurement of how much the characters disagree.',
    rounds: [
      dial({
        prompt: r`A dataset could in principle be explained in 12 character-state changes. Slide the number of steps the best tree actually requires until the consistency index falls to **0.750**.`,
        label: 'steps required by the best tree', range: [12, 60], step: 1, start: 30,
        value: consistencyIndex, target: 0.75, tol: 0.005,
        readout: (x) => `CI = ${consistencyIndex(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 16.`,
        why: 'CI = 12/16 = 0.75, so the homoplasy index is 0.25 and a quarter of the changes are convergences or reversals. The dial cannot go below 12: no tree can explain the data in fewer steps than the characters themselves require.',
      }),
      sort('Sort these similarities by whether they can define a group.', ['Defines a group', 'Defines no group'], [
        ['A derived state that arose in the group’s own common ancestor', 0],
        ['A novel structure shared only by the taxa in question', 0],
        ['Vertebrae, shared with everything outside the group as well', 1],
        ['Wings in birds and in bats, arisen independently', 1],
        ['A reversal to the ancestral condition in one lineage', 1],
        ['Overall similarity in general appearance', 1],
      ], 'Only shared derived states group taxa. Shared ancestral states are shared with the outgroup, and homoplasy mimics synapomorphy without the common ancestry that would justify it.'),
    ],
  },
  {
    id: 'evo-u5-5-2',
    title: 'Correct for the Hidden Hits',
    intro: 'Two sequences can keep diverging long after the differences you can count have stopped rising.',
    rounds: [
      dial({
        prompt: r`Slide the observed proportion of differing sites until the Jukes–Cantor corrected distance reaches **0.3831** substitutions per site.`,
        label: 'observed proportion of sites differing', range: [0, 0.7], step: 0.001, start: 0.1,
        value: jukesCantor, target: 0.3831192, tol: 0.004,
        readout: (x) => `d = ${jukesCantor(x).toFixed(4)} substitutions per site`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.300.`,
        why: '−0.75 ln(1 − 0.4) = 0.3831, a 28 % correction on the observed 0.30. Push the dial towards 0.75 and the readout runs away to infinity: that is the model reporting saturation, not an enormous age.',
      }),
      order('Order these steps of a molecular dating analysis in the order they must be done.', [
        'Align the sequences so that homologous sites are compared',
        'Count the proportion of sites that differ between the sequences',
        'Correct that proportion for multiple hits with a substitution model',
        'Calibrate the substitution rate against a dated fossil or geological event',
        'Divide the corrected distance by twice the rate to get the divergence time',
        'Report the interval, which inherits the calibration’s uncertainty',
      ], 'Every molecular date rests on a calibration taken from outside the sequences, so the published interval can never be narrower than the uncertainty in that calibration — however many sites were sequenced.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'evo-u6-6-1',
    title: 'Date the Sample',
    intro: 'One exponential covers every radiometric method. Only the half-life changes.',
    rounds: [
      dial({
        prompt: r`Carbon-14 has a half-life of 5730 years. Slide the fraction of the original isotope remaining until the age reaches **19 035 years**.`,
        label: 'fraction of carbon-14 remaining', range: [0.02, 1], step: 0.001, start: 0.5,
        value: radiocarbonAge, target: 19034.65, tol: 60,
        readout: (x) => `${radiocarbonAge(x).toFixed(0)} years old`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.100.`,
        why: 't = 5730 log₂(1/0.1) = 5730 × 3.322 = 19 035 years. Slide towards the left end and the age keeps rising, but in a real sample the remaining isotope sinks below contamination long before it — which is why the method stops being usable around 50 000 years.',
      }),
      match('Match each dating problem to the method that fits it.', [
        ['A charcoal hearth about 12 000 years old', 'Carbon-14, comfortably inside its usable range'],
        ['A lava flow about 3 billion years old', 'Potassium-argon, with a 1.25 billion year half-life'],
        ['A layer identified by a widespread short-lived species', 'Biostratigraphy, which gives a relative date cheaply'],
        ['A bone 3 million years old', 'Not carbon-14: over 500 half-lives leave nothing to measure'],
        ['A lineage missing from five successive horizons', 'Possibly nothing: at 10 % recovery that happens 59 % of the time by luck'],
      ], 'Each isotope is informative for roughly a tenth to ten half-lives, and outside that window the answer is to use another method rather than to extrapolate.'),
    ],
  },
  {
    id: 'evo-u6-6-2',
    title: 'Rebuild a Clade',
    intro: 'Recovery is slow because exponential growth from a small base is slow, not because origination stops.',
    rounds: [
      dial({
        prompt: r`Slide the net diversification rate until a clade takes **27.73 million years** to quadruple.`,
        label: 'net diversification rate', unit: 'per lineage per My', range: [0.01, 0.5], step: 0.001, start: 0.2,
        value: quadrupleTime, target: 27.72589, tol: 0.06,
        readout: (x) => `${quadrupleTime(x).toFixed(2)} My to quadruple`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.050.`,
        why: 'ln 4/0.05 = 27.73 My, which is what λ = 0.3 and μ = 0.25 net out to. The readout depends only on the difference between origination and extinction, so a clade with high turnover and one with low turnover sit at the same dial setting.',
      }),
      sort('Sort these by whether they are characteristic of a mass extinction or of the background.', ['Mass extinction', 'Background'], [
        ['Extinction rates far above baseline in unrelated clades at once', 0],
        ['Losses on land and in the sea within the same interval', 0],
        ['Survival predicted by geographic range rather than competitive success', 0],
        ['A genus duration averaging about 10 million years', 1],
        ['Specialised diet and large body size raising extinction risk', 1],
        ['Steady turnover with diversity roughly constant', 1],
      ], 'What defines a mass extinction is rate and taxonomic breadth, not a body count — and the traits that predict survival differ between the two regimes, which is why surviving one says little about ordinary fitness.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'evo-u7-7-1',
    title: 'Scale the Brain',
    intro: 'Brain mass means nothing until body mass has been divided out.',
    rounds: [
      dial({
        prompt: r`A body mass of 62 kg is fixed. Slide the brain mass until the encephalization quotient reaches **6.92**.`,
        label: 'brain mass', unit: 'g', range: [200, 2000], step: 1, start: 600,
        value: encephalization, target: 6.92229, tol: 0.04,
        readout: (x) => `EQ = ${encephalization(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(0)} g. The answer is 1350 g.`,
        why: 'EQ = 1350/(0.12 × 62 000^0.67) = 1350/195.0 = 6.92. A chimpanzee at 400 g and 45 kg reaches 2.54, so the scaled ratio between the species is 2.7 rather than the 3.4 that raw brain masses suggest.',
      }),
      order('Order these events in the hominin record from earliest to latest.', [
        'Bipedal pelvic and femoral anatomy, from about 4 million years ago',
        'Endocranial volumes around 450 cm³ in early Australopithecus',
        'Oldowan stone tools, with brains near 600 to 700 cm³',
        'Acheulean handaxes, a more standardised industry',
        'Endocranial volumes above 1000 cm³ within the last million years',
        'Modern endocranial volumes averaging about 1350 cm³',
      ], 'Bipedalism comes first by millions of years and tools appear well below the maximum brain size, which together rule out any account in which brain expansion drove the rest.'),
    ],
  },
  {
    id: 'evo-u7-7-2',
    title: 'Time a Sweep',
    intro: 'A sweep is visible only while recombination has not yet taken the haplotype apart.',
    rounds: [
      dial({
        prompt: r`Slide the selective advantage until an allele takes **459.5 generations** to rise from 1 % to 99 %.`,
        label: 'selective advantage', range: [0.005, 0.2], step: 0.0001, start: 0.05,
        value: sweepTime, target: 459.512, tol: 2,
        readout: (x) => `${sweepTime(x).toFixed(1)} generations`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 0.0200.`,
        why: 'ln(9801)/0.02 = 460 generations, about 13 000 years at 29 years per generation. That is why sweeps of this strength are still detectable: the haplotype they carried has not had time to be broken down.',
      }),
      match('Match each genomic observation to what it does and does not establish.', [
        ['Neanderthal ancestry averaging 2 % in non-African genomes', 'About 60 million bases per person, from ancient admixture'],
        ['Short introgressed tracts of known length distribution', 'A date for the admixture, from the genetic map and not a mutation rate'],
        ['A worldwide Fst near 0.12 at neutral markers', '88 % of the variation lying within any single population'],
        ['Low diversity and long shared haplotypes at one locus', 'A recent selective sweep in that population'],
        ['A sweep signal at a locus in a population', 'Nothing about an untested individual, and no advice for any individual'],
      ], 'Every entry is a population-level statement about allele frequencies over thousands of years. None of them describes a person, and none of them is advice for any individual.'),
    ],
  },
];

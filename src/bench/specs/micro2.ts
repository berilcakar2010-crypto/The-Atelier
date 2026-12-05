import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Linear compaction needed to fit a kb double-stranded genome into a 60 nm capsid. */
export const compaction = (kb: number) => (kb * 1000 * 0.34) / 60;
/** Percentage of cells left uninfected at a given multiplicity of infection. */
export const uninfected = (moi: number) => 100 * Math.exp(-moi);
/** Percentage infected at dose d under the one-hit model with an ID50 of 1000. */
export const infectPct = (d: number) => 100 * (1 - Math.exp((-d * Math.LN2) / 1000));
/** Herd immunity threshold (%) for a basic reproduction number R0. */
export const herdPct = (R0: number) => 100 * (1 - 1 / R0);
/** Generations for a resistant strain to fall from 10 % to 1 % at a per-generation cost s. */
export const genToFall = (s: number) => Math.log(0.010101010101010102 / 0.1111111111111111) / Math.log(1 - s);
/** Effective species number for a community of one species at p and four sharing the rest. */
export const effSpecies = (p: number) => {
  const q = (1 - p) / 4;
  return Math.exp(-(p * Math.log(p) + 4 * q * Math.log(q)));
};
/** Residence time (millions of years) of a 4.0e9 Tg pool at a flux of f Tg per year. */
export const residenceMy = (f: number) => 4.0e9 / f / 1e6;

export const MICRO_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'micro-u5-5-1',
    title: 'Pack the Capsid',
    intro: 'A double-stranded genome is 0.34 nm per base pair, and it has to fit a shell 60 nm across.',
    rounds: [
      dial({
        prompt: r`Slide the genome size until the linear compaction into a 60 nm capsid reaches **283**.`,
        label: 'genome', unit: 'kb', range: [5, 200], step: 0.01, start: 100,
        value: compaction, target: 283.3, tol: 1,
        readout: (x) => `compaction ${compaction(x).toFixed(1)}×`,
        reveal: (x) => `You chose ${x.toFixed(2)} kb. The answer is 50 kb.`,
        why: '50 kb is 17 μm of DNA against a 60 nm shell, which is why phage genomes are pumped in by one of the strongest motors known.',
      }),
      sort('Sort these statements by which cycle they describe.', ['Lytic cycle', 'Lysogeny'], [
        ['The host bursts and releases progeny', 0],
        ['Progeny appear within an hour', 0],
        ['The host is destroyed in the process', 0],
        ['The genome integrates into the host chromosome', 1],
        ['The viral genome is copied with the host’s own DNA', 1],
        ['Toxin genes are carried along and expressed by the host', 1],
      ], 'Lysogeny trades immediate progeny for survival, and it is how several bacterial toxin genes travel.'),
    ],
  },
  {
    id: 'micro-u5-5-2',
    title: 'Choose the Multiplicity',
    intro: 'Phage land at random, so the uninfected fraction follows the Poisson law e^(−MOI).',
    rounds: [
      dial({
        prompt: r`Slide the multiplicity of infection until only **1 %** of cells escape infection.`,
        label: 'MOI', range: [0.1, 8], step: 0.0001, start: 0.5,
        value: uninfected, target: 1, tol: 0.05,
        readout: (x) => `${uninfected(x).toFixed(2)} % uninfected`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 4.6052.`,
        why: '−ln 0.01 = 4.61 phage per cell: randomness means even five times as many particles as cells leaves some cells empty.',
      }),
      order('Put the stages of a one-step growth experiment in order.', [
        'Infect at low multiplicity so few cells get two phage',
        'Wash away the phage that have not adsorbed',
        'Sample through the latent period, while the titre stays flat',
        'Watch the titre rise as the first cells lyse',
        'Read the burst size from the plateau per infected cell',
      ], 'The flat section is the latent period and the height of the step divided by the infected cells is the burst size.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'micro-u6-6-1',
    title: 'Raise the Dose',
    intro: 'Under the one-hit model each organism acts independently, so the chance of infection is 1 − e^(−rd).',
    rounds: [
      dial({
        prompt: r`Slide the dose until **90 %** of those exposed are infected, for an ID50 of 1000.`,
        label: 'dose', unit: 'organisms', range: [10, 6000], step: 0.1, start: 1000,
        value: infectPct, target: 90, tol: 0.2,
        readout: (x) => `${infectPct(x).toFixed(2)} % infected`,
        reveal: (x) => `You chose ${x.toFixed(1)}. The answer is about 3321.9.`,
        why: 'ln10/r with r = ln2/1000 gives 3322 organisms: a median dose is not a threshold, and the curve has no dose at which the risk is exactly zero.',
      }),
      sort('Sort these by the kind of virulence factor they are.', ['Helps the pathogen establish or spread', 'Damages the host directly'], [
        ['An adhesin binding a host surface receptor', 0],
        ['A capsule that resists being engulfed', 0],
        ['A hyaluronidase that loosens connective tissue', 0],
        ['A secreted exotoxin that blocks protein synthesis', 1],
        ['Lipid A of the outer membrane, provoking inflammation', 1],
        ['A pore-forming cytolysin', 1],
      ], 'Establishment and damage are separate jobs, and an organism can be good at one and poor at the other.'),
    ],
  },
  {
    id: 'micro-u6-6-2',
    title: 'Reach Herd Immunity',
    intro: 'Transmission stops once each case makes fewer than one new case, which needs 1 − 1/R₀ immune.',
    rounds: [
      dial({
        prompt: r`Slide the basic reproduction number until the herd immunity threshold reaches **80 %**.`,
        label: 'R₀', range: [1.1, 12], step: 0.001, start: 3,
        value: herdPct, target: 80, tol: 0.1,
        readout: (x) => `threshold ${herdPct(x).toFixed(2)} %`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 5.`,
        why: '1 − 1/R₀ = 0.8 gives R₀ = 5: the threshold rises steeply at first and then flattens, which is why very transmissible diseases need near-universal coverage.',
      }),
      match('Match each measure to what it reports.', [
        ['Incidence', 'New cases per population per unit time'],
        ['Prevalence', 'The share of the population affected at one moment'],
        ['Basic reproduction number', 'Secondary cases from one case in a susceptible population'],
        ['Case fatality rate', 'Deaths among diagnosed cases'],
        ['Serial interval', 'The time between one case and those it causes'],
      ], 'Prevalence is roughly incidence times duration, so the two can move in opposite directions.'),
    ],
  },
  {
    id: 'micro-u6-6-3',
    title: 'Pay the Fitness Cost',
    intro: 'Without the drug a resistant strain is out-competed, but only as fast as its fitness cost allows.',
    rounds: [
      dial({
        prompt: r`Slide the per-generation cost until the resistant strain takes **100 generations** to fall from 10 % to 1 %.`,
        label: 'fitness cost', range: [0.005, 0.2], step: 0.0001, start: 0.05,
        value: genToFall, target: 100, tol: 0.2,
        readout: (x) => `${genToFall(x).toFixed(1)} generations`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 0.0237.`,
        why: 'A cost of about 2.4 % per generation takes a hundred generations to clear a tenfold excess, which is why withdrawing a drug does not reliably reverse resistance.',
      }),
      order('Put these drug concentrations in order of the two-fold dilution series, from the first tube.', [
        '64 μg/mL',
        '32 μg/mL',
        '16 μg/mL',
        '8 μg/mL',
        '4 μg/mL',
      ], 'The MIC is the first tube with no visible growth, so a series of five halvings from 64 reports an MIC of 4 μg/mL.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'micro-u7-7-1',
    title: 'Even the Community',
    intro: 'Shannon diversity rewards evenness, and e^H converts it back into a number of species.',
    rounds: [
      dial({
        prompt: r`Slide the dominant species’ share until five species behave like **4.0** equal ones.`,
        label: 'dominant share', range: [0.2, 0.9], step: 0.0001, start: 0.3,
        value: effSpecies, target: 4, tol: 0.02,
        readout: (x) => `effective species ${effSpecies(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 0.5.`,
        why: 'With one species at half and four sharing the rest, e^H = 4.0: a fifth of the diversity is lost to the dominance alone.',
      }),
      sort('Sort these by whether a pure culture preserves them.', ['Survives into a pure culture', 'Lost in a pure culture'], [
        ['The organism’s growth rate on a defined medium', 0],
        ['Its antibiotic susceptibility', 0],
        ['Its genome sequence', 0],
        ['Syntrophic exchange with a partner', 1],
        ['Chemical gradients across a biofilm', 1],
        ['Competition with the rest of the community', 1],
      ], 'Everything that depends on neighbours is lost, which is why most sequenced lineages have never been cultured.'),
    ],
  },
  {
    id: 'micro-u7-7-2',
    title: 'Time the Nitrogen',
    intro: 'A reservoir’s residence time is its pool divided by the flux through it.',
    rounds: [
      dial({
        prompt: r`Slide the fixation flux until the residence time of the fixed nitrogen pool falls to **20 million years**.`,
        label: 'fixation flux', unit: 'Tg/yr', range: [50, 500], step: 0.01, start: 140,
        value: residenceMy, target: 20, tol: 0.05,
        readout: (x) => `${residenceMy(x).toFixed(2)} million years`,
        reveal: (x) => `You chose ${x.toFixed(2)} Tg/yr. The answer is 200 Tg/yr.`,
        why: '4.0 × 10⁹ Tg divided by 200 Tg per year is 20 million years; at the biological flux of about 140 it is nearer 29 million.',
      }),
      order('Put these steps of the nitrogen cycle in the order a nitrogen atom meets them, starting in the air.', [
        'Fixation of N₂ to ammonia',
        'Assimilation of ammonia into amino acids',
        'Ammonification as the organism decays',
        'Nitrification of ammonia to nitrate',
        'Denitrification of nitrate back to N₂',
      ], 'Only the first and last steps cross between the atmosphere and the biosphere, and both are microbial monopolies.'),
    ],
  },
];

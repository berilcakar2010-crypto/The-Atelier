import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { order, sort } from './helpers';

const r = String.raw;

/** Chance that at least one of n children of Aa × Aa parents is aa. */
export const atLeastOne = (n: number) => 1 - 0.75 ** n;
/** Replication time (min) of 4.6 × 10⁶ bp with two forks at v nucleotides per second. */
export const replTime = (v: number) => 4.6e6 / (2 * v) / 60;
/** Hardy–Weinberg carrier frequency 2pq for recessive allele frequency q. */
export const carriers = (q: number) => 2 * q * (1 - q);
/** Jukes–Cantor distance for observed difference p. */
export const jukesCantor = (p: number) => -0.75 * Math.log(1 - (4 * p) / 3);
/** Flow relative to a vessel of radius 1 for radius ratio x (Poiseuille). */
export const flowRatio = (x: number) => x ** 4;
/** Basal metabolic rate (W) by Kleiber’s law, 70 W at 70 kg. */
export const kleiber = (M: number) => 70 * (M / 70) ** 0.75;
/** Doubling time (years) for growth rate r per year. */
export const doubling = (rate: number) => Math.log(2) / rate;
/** Percentage of producer energy reaching the fourth trophic level at efficiency e. */
export const topShare = (e: number) => 100 * e ** 3;

export const GBIO_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'gbio-u5-5-1',
    title: 'Count the Children',
    intro: 'Each child of Aa × Aa parents is aa with probability 1/4, independently.',
    rounds: [
      dial({
        prompt: r`Slide the number of children until there is a **90 %** chance that at least one is aa.`,
        label: 'n', range: [1, 30], step: 1, start: 2,
        value: atLeastOne, target: 0.9, tol: 0.02,
        readout: (x) => `P = ${atLeastOne(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x}. The answer is 8, which gives 0.8999.`,
        why: '1 − (3/4)ⁿ reaches 0.9 at n ≈ 8.',
      }),
      order('Put these crosses in order of the chance that an offspring shows every recessive trait, least likely first.', [
        'AaBbCc × AaBbCc',
        'AaBb × AaBb',
        'Aa × Aa',
        'Aa × aa',
        'aa × aa',
      ], 'The chances are 1/64, 1/16, 1/4, 1/2 and 1.'),
    ],
  },
  {
    id: 'gbio-u5-5-2',
    title: 'Race the Forks',
    intro: 'A bacterial chromosome of 4.6 × 10⁶ bp is copied by two forks moving in opposite directions.',
    rounds: [
      dial({
        prompt: r`Slide the fork speed until replication takes **40 minutes**.`,
        label: 'v', unit: 'nt/s', range: [100, 3000], step: 0.1, start: 1000,
        value: replTime, target: 40, tol: 0.05,
        readout: (x) => `t = ${replTime(x).toFixed(3)} min`,
        reveal: (x) => `You chose ${x.toFixed(1)} nt/s. The answer is about 958 nt/s.`,
        why: 'v = 4.6 × 10⁶/(2 × 2400 s).',
      }),
      order('Put the steps from a eukaryotic gene to a protein in order.', [
        'RNA polymerase binds the promoter',
        'The gene is transcribed into pre-mRNA',
        'Introns are spliced out and the mRNA is capped and tailed',
        'The mRNA leaves the nucleus',
        'A ribosome starts translation at AUG',
        'The ribosome reaches a stop codon and releases the protein',
      ], 'Transcription and processing happen in the nucleus, translation in the cytoplasm.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'gbio-u6-6-1',
    title: 'Hide an Allele',
    intro: 'Under Hardy–Weinberg, carriers of a recessive allele of frequency q make up 2q(1 − q).',
    rounds: [
      dial({
        prompt: r`Slide q until carriers are **10 %** of the population.`,
        label: 'q', range: [0, 0.5], step: 0.0001, start: 0.2,
        value: carriers, target: 0.1, tol: 0.002,
        readout: (x) => `2pq = ${carriers(x).toFixed(4)}`,
        reveal: (x) => `You chose q = ${x.toFixed(4)}. The answer is about 0.0528.`,
        why: '2q(1 − q) = 0.1 has the root q ≈ 0.0528.',
      }),
      order('Put these populations in order of the heterozygosity they keep by drift alone, least first.', [
        'N = 10, after 50 generations',
        'N = 25, after 50 generations',
        'N = 50, after 20 generations',
        'N = 100, after 10 generations',
        'N = 1000, after 10 generations',
      ], 'H_t/H₀ = (1 − 1/2N)^t: about 0.08, 0.36, 0.82, 0.95 and 0.995.'),
    ],
  },
  {
    id: 'gbio-u6-6-2',
    title: 'Correct a Distance',
    intro: 'The Jukes–Cantor distance d = −¾ ln(1 − 4p/3) corrects an observed difference p for hidden changes.',
    rounds: [
      dial({
        prompt: r`Slide the observed difference until the corrected distance is **0.500**.`,
        label: 'p', range: [0, 0.7], step: 0.0001, start: 0.3,
        value: jukesCantor, target: 0.5, tol: 0.002,
        readout: (x) => `d = ${jukesCantor(x).toFixed(4)}`,
        reveal: (x) => `You chose p = ${x.toFixed(4)}. The answer is about 0.3649.`,
        why: 'p = ¾(1 − e^(−2/3)).',
      }),
      sort('Sort these reproductive barriers.', ['Prezygotic', 'Postzygotic'], [
        ['Two species breed in different seasons', 0],
        ['Two species live in different habitats', 0],
        ['Courtship songs are not recognised', 0],
        ['Hybrid embryos die early', 1],
        ['Hybrids are sterile', 1],
        ['Second-generation hybrids are weak', 1],
      ], 'Prezygotic barriers act before fertilisation, postzygotic ones after.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'gbio-u7-7-1',
    title: 'Widen a Vessel',
    intro: 'Flow through a xylem vessel grows as the fourth power of its radius.',
    rounds: [
      dial({
        prompt: r`Slide the radius ratio until the flow is **10 times** larger.`,
        label: 'r/r₀', range: [1, 3], step: 0.0001, start: 2,
        value: flowRatio, target: 10, tol: 0.05,
        readout: (x) => `flow × ${flowRatio(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 10^(1/4) ≈ 1.778.`,
        why: 'r/r₀ = 10^(1/4).',
      }),
      order('Put the steps of water’s path through a plant in order.', [
        'Water enters root hairs from the soil',
        'It crosses the root cortex',
        'It passes the endodermis',
        'It rises in the xylem',
        'It reaches the leaf mesophyll',
        'It evaporates through the stomata',
      ], 'Water follows falling water potential from soil to air.'),
    ],
  },
  {
    id: 'gbio-u7-7-2',
    title: 'Scale a Mammal',
    intro: 'By Kleiber’s law, basal metabolic rate is 70 W × (M/70 kg)^(3/4).',
    rounds: [
      dial({
        prompt: r`Slide the body mass until the resting metabolic rate is **10 W**.`,
        label: 'M', unit: 'kg', range: [0.1, 100], step: 0.01, start: 70,
        value: kleiber, target: 10, tol: 0.05,
        readout: (x) => `B = ${kleiber(x).toFixed(3)} W`,
        reveal: (x) => `You chose ${x.toFixed(2)} kg. The answer is about 5.23 kg.`,
        why: 'M = 70 × (10/70)^(4/3).',
      }),
      sort('Sort these by the kind of feedback they involve.', ['Negative feedback', 'Positive feedback'], [
        ['Sweating when body temperature rises', 0],
        ['Insulin release when blood glucose rises', 0],
        ['Shivering when body temperature falls', 0],
        ['Platelets recruiting more platelets at a cut', 1],
        ['Contractions strengthening during birth', 1],
        ['Ripening fruit releasing ethylene that ripens more fruit', 1],
      ], 'Negative feedback restores a set point; positive feedback drives a change to completion.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'gbio-u8-8-1',
    title: 'Double a Population',
    intro: 'A population growing exponentially at rate r doubles every ln 2/r.',
    rounds: [
      dial({
        prompt: r`Slide the growth rate until the doubling time is **7 years**.`,
        label: 'r', unit: 'per year', range: [0.01, 0.5], step: 0.0001, start: 0.035,
        value: doubling, target: 7, tol: 0.02,
        readout: (x) => `t₂ = ${doubling(x).toFixed(3)} years`,
        reveal: (x) => `You chose r = ${x.toFixed(4)}. The answer is about 0.099.`,
        why: 'r = ln 2/7.',
      }),
      order('Put these populations in order of doubling time, longest first.', [
        'r = 0.01 per year',
        'r = 0.035 per year',
        'r = 0.07 per year',
        'r = 0.2 per year',
        'r = 0.7 per year',
      ], 'ln 2/r: about 69, 20, 10, 3.5 and 1 years.'),
    ],
  },
  {
    id: 'gbio-u8-8-2',
    title: 'Feed the Top',
    intro: 'With transfer efficiency e, the fourth trophic level gets e³ of the producers’ energy.',
    rounds: [
      dial({
        prompt: r`Slide the efficiency until **1 %** of producer energy reaches the fourth level.`,
        label: 'e', range: [0.01, 0.5], step: 0.0001, start: 0.1,
        value: topShare, target: 1, tol: 0.005,
        readout: (x) => `${topShare(x).toFixed(4)} % reaches the top`,
        reveal: (x) => `You chose e = ${x.toFixed(4)}. The answer is about 0.215.`,
        why: 'e = 0.01^(1/3).',
      }),
      sort('Sort these processes by their effect on atmospheric CO₂.', ['Adds CO₂', 'Removes CO₂'], [
        ['Cellular respiration', 0],
        ['Burning fossil fuels', 0],
        ['Decomposition of dead matter', 0],
        ['Photosynthesis', 1],
        ['CO₂ dissolving into the ocean', 1],
        ['Burial of carbonate shells in sediments', 1],
      ], 'Respiration and combustion release carbon; photosynthesis and the ocean take it up.'),
    ],
  },
];

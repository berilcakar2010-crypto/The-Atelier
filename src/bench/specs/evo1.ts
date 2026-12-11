import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Response to selection, in cm, from heritability h with a 4 cm selection differential. */
export const breederResponse = (h: number) => 4 * h;
/** Per-generation change in a favoured allele at p = 0.5 with selection coefficient s. */
export const deltaP = (s: number) => (s * 0.25) / (1 + 0.5 * s);
/** Percentage of heterozygotes at allele frequency p, taking p above one half. */
export const heteroPct = (p: number) => 2 * p * (1 - p) * 100;
/** Percentage of heterozygosity remaining after 100 generations at effective size Ne. */
export const hetRemaining = (ne: number) => Math.pow(1 - 1 / (2 * ne), 100) * 100;
/** Variance of a Brownian trait after t million years, with a rate of 0.04 per million years. */
export const brownianVar = (t: number) => 0.04 * t;
/** Extra offspring bought by five extra mates at a Bateman gradient of b. */
export const bateman = (b: number) => 5 * b;
/** Total isolation, as a percentage, when barriers pass 0.2, 0.5 and f in sequence. */
export const totalIsolation = (f: number) => (1 - 0.2 * 0.5 * f) * 100;
/** Tension-zone width, in km, from selection s against hybrids with 2 km dispersal. */
export const clineWidth = (s: number) => 2 / Math.sqrt(s);

export const EVO_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'evo-u1-1-1',
    title: 'Predict the Response',
    intro: 'Selection acts on the phenotype, but only the heritable part of it comes through to the next generation.',
    rounds: [
      dial({
        prompt: r`Breeders are 4.0 cm above the population mean. Slide the narrow-sense heritability until the response in the next generation reaches **2.60 cm**.`,
        label: 'narrow-sense heritability', range: [0, 1], step: 0.01, start: 0.2,
        value: breederResponse, target: 2.6, tol: 0.02,
        readout: (x) => `${breederResponse(x).toFixed(2)} cm of response`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 0.65.`,
        why: 'R = h²S = 0.65 × 4.0 = 2.60 cm. Note what the dial cannot do: it cannot exceed the differential, because at h² = 1 the response equals it exactly and no amount of selection moves a trait further than the selected parents already differ.',
      }),
      sort('Sort these into sources of phenotypic variance that the breeder’s equation transmits and sources it does not.', ['Transmitted', 'Not transmitted'], [
        ['Additive effects of alleles at many loci', 0],
        ['Average effect of substituting one allele for another', 0],
        ['Dominance interactions within a locus', 1],
        ['Epistatic interactions between loci', 1],
        ['Soil fertility differences between plots', 1],
        ['Measurement error in the trait', 1],
      ], 'Only the additive component is predictably passed on, which is why h² uses V_A and not the whole genetic variance — a trait can be entirely genetic and still respond hardly at all.'),
    ],
  },
  {
    id: 'evo-u1-1-2',
    title: 'Tune the Advantage',
    intro: 'A selection coefficient of a few per cent looks negligible per generation and is overwhelming over a thousand.',
    rounds: [
      dial({
        prompt: r`A favoured allele sits at p = 0.5. Slide the selection coefficient until the change in one generation reaches **0.01923**.`,
        label: 'selection coefficient', range: [0, 0.4], step: 0.001, start: 0.2,
        value: deltaP, target: 0.019230769, tol: 0.0003,
        readout: (x) => `Δp = ${deltaP(x).toFixed(5)} per generation`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.080.`,
        why: 'Δp = sp(1 − p)/(1 + sp) = 0.08 × 0.25/1.04 = 0.01923. At that rate the allele moves about 2 % of the way per generation near p = 0.5, which is where selection is fastest.',
      }),
      order('Order these frequencies by how long selection takes to move a favoured allele through them, shortest interval first, for equal frequency spans.', [
        'From 0.45 to 0.55, the fastest span because heterozygote variation is maximal',
        'From 0.25 to 0.35, still fast with ample variation to act on',
        'From 0.05 to 0.15, slower because few copies of the allele exist',
        'From 0.90 to 0.99, slow because the remaining alternative allele is hidden in heterozygotes',
        'From 0.99 to 0.999, the slowest span, where the last copies are almost never exposed',
      ], 'Selection acts through the variance p(1 − p), which is largest at 0.5 and vanishes at both ends. That is why eliminating the last few per cent of a deleterious recessive takes longer than everything before it.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'evo-u2-2-1',
    title: 'Count the Carriers',
    intro: 'Hardy–Weinberg is not a law about populations. It is the expectation you compare a population with.',
    rounds: [
      dial({
        prompt: r`Slide the frequency of the commoner allele, taking it above one half, until heterozygotes make up **42.0 %** of the population.`,
        label: 'frequency of the commoner allele', range: [0.5, 1], step: 0.001, start: 0.95,
        value: heteroPct, target: 42, tol: 0.3,
        readout: (x) => `${heteroPct(x).toFixed(1)} % heterozygous`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.700.`,
        why: '2pq = 2 × 0.7 × 0.3 = 0.42. The dial is restricted above 0.5 for a reason: 2pq is symmetric about one half, so p = 0.3 gives the same 42 % and the heterozygote frequency alone never tells you which allele is the common one.',
      }),
      match('Match each observation to what it says about Hardy–Weinberg expectations.', [
        ['Observed heterozygotes well below 2pq', 'Inbreeding, population structure, or two samples pooled'],
        ['Observed heterozygotes above 2pq', 'Heterozygote advantage, or recent mixing of two populations'],
        ['Genotypes matching 2pq closely', 'No detectable departure, which is not evidence that nothing is happening'],
        ['One per cent recessive phenotypes', 'A recessive allele frequency of 0.1 and 18 % carriers'],
        ['A locus fixed for one allele', 'No variation left for selection or drift to act on at all'],
      ], 'A match to the null is weak evidence of anything, because selection of a few per cent, which is strong evolutionarily, shifts genotype frequencies far less than a typical sample can detect.'),
    ],
  },
  {
    id: 'evo-u2-2-2',
    title: 'Drift the Heterozygosity Away',
    intro: 'Drift is a sampling error that never corrects itself, and its rate is set by one number.',
    rounds: [
      dial({
        prompt: r`A population is followed for 100 generations. Slide the effective population size until **36.60 %** of the original heterozygosity remains.`,
        label: 'effective population size', range: [10, 300], step: 1, start: 20,
        value: hetRemaining, target: 36.6032, tol: 0.25,
        readout: (x) => `${hetRemaining(x).toFixed(2)} % of heterozygosity remains`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 50.`,
        why: 'Each generation keeps a fraction 1 − 1/(2Ne) = 0.99, and 0.99¹⁰⁰ = 0.366. Note what halving the dial does: at Ne = 25 only 13.3 % survives, which is the square of the fraction at Ne = 50, because the per-generation loss doubles and the losses compound.',
      }),
      sort('Sort these factors by whether they lower the effective population size relative to the census size or leave it near it.', ['Lowers Ne', 'Leaves Ne near the census size'], [
        ['A single generation of very small size in the recent past', 0],
        ['A strongly unequal sex ratio among breeders', 0],
        ['High variance in offspring number between individuals', 0],
        ['Equal sex ratio with near-Poisson offspring number', 1],
        ['A stable census size over many generations', 1],
        ['Random mating with no family-size variance', 1],
      ], 'Ne is a harmonic mean over time and is dragged down by its smallest term, which is why a bottleneck leaves a signature for far longer than it lasted.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'evo-u3-3-1',
    title: 'Spread a Trait by Chance Alone',
    intro: 'Before claiming adaptation, find out what a trait does when nothing is pushing it.',
    rounds: [
      dial({
        prompt: r`A trait drifts as Brownian motion at a rate of 0.04 units² per million years. Slide the elapsed time until the expected variance among descendant lineages reaches **0.600 units²**.`,
        label: 'elapsed time', unit: 'My', range: [0, 40], step: 0.1, start: 5,
        value: brownianVar, target: 0.6, tol: 0.008,
        readout: (x) => `variance ${brownianVar(x).toFixed(3)} units²`,
        reveal: (x) => `You chose ${x.toFixed(1)} My. The answer is 15.0 My.`,
        why: 'Var = σ²t = 0.04 × 15 = 0.60 units². The null model grows without limit, which is exactly why an observed variance smaller than this is evidence for constraint or stabilising selection rather than for drift.',
      }),
      match('Match each claim about a trait to the evidence that would actually support it.', [
        ['The trait is an adaptation for its current function', 'Independent origins in the same ecological context across the tree'],
        ['The trait is an exaptation', 'A dated origin predating the function it now serves'],
        ['The trait differs more than drift predicts', 'A comparison against σ²t on a dated phylogeny'],
        ['The trait is developmentally constrained', 'Absence of the variant despite an apparent fitness benefit'],
        ['The trait improves fitness now', 'A manipulation experiment measuring survival or reproduction'],
      ], 'Each claim needs its own kind of evidence, and the commonest error is to support the first with a plausible story about function rather than with repeated independent origins.'),
    ],
  },
  {
    id: 'evo-u3-3-2',
    title: 'Measure the Mating Gradient',
    intro: 'Sexual selection is measurable as a slope, and the slope says which sex competes.',
    rounds: [
      dial({
        prompt: r`An individual gains five extra mates. Slide the Bateman gradient until those mates buy **4.00** extra offspring.`,
        label: 'Bateman gradient', range: [0, 2], step: 0.01, start: 0.3,
        value: bateman, target: 4, tol: 0.03,
        readout: (x) => `${bateman(x).toFixed(2)} extra offspring`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 0.80.`,
        why: '5 × 0.8 = 4.0 offspring. A gradient near zero in the other sex is the standard signature: extra mates buy that sex almost nothing, so it has nothing to gain from competing and everything to gain from choosing.',
      }),
      sort('Sort these into trade-offs and constraints.', ['Trade-off', 'Constraint'], [
        ['Energy put into growth is unavailable for reproduction', 0],
        ['A larger clutch means lower survival per chick', 0],
        ['Investment in a display shortens adult lifespan', 0],
        ['The vertebrate retina is wired with photoreceptors behind the nerve layer', 1],
        ['No terrestrial vertebrate has evolved wheels on axles', 1],
        ['Selecting for one trait drags a genetically correlated trait along', 1],
      ], 'Trade-offs predict an optimum, because a cost can be balanced. Constraints predict an absence, because the variant selection would need never arises.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'evo-u4-4-1',
    title: 'Stack the Barriers',
    intro: 'Isolation is a product of fractions, and a barrier only acts on what reaches it.',
    rounds: [
      dial({
        prompt: r`Two barriers pass 0.2 and then 0.5 of what reaches them. Slide the third barrier’s pass fraction until total isolation reaches **99.0 %**.`,
        label: 'fraction passed by the third barrier', range: [0, 1], step: 0.001, start: 0.6,
        value: totalIsolation, target: 99, tol: 0.1,
        readout: (x) => `${totalIsolation(x).toFixed(2)} % of gene flow blocked`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.100.`,
        why: '0.2 × 0.5 × 0.1 = 0.01 passes, so 99 % is blocked. Watch what the dial cannot do: even a perfect third barrier, passing nothing, only reaches 100 % — but it can contribute at most the 10 % of flow that reached it, which is why late barriers are weak contributors however absolute they are.',
      }),
      order('Order these barriers by when they act, earliest first.', [
        'Habitat isolation: the two forms rarely meet at all',
        'Temporal isolation: they breed in different seasons',
        'Behavioural isolation: courtship signals are not recognised',
        'Gametic incompatibility: sperm fails to fertilise the egg',
        'Hybrid inviability: the zygote develops abnormally',
        'Hybrid sterility: the adult hybrid produces no functional gametes',
      ], 'The order is the accounting. Each barrier acts only on the matings the earlier ones allowed, so the first three are usually responsible for most of the isolation even when the last three are absolute.'),
    ],
  },
  {
    id: 'evo-u4-4-2',
    title: 'Read Selection off a Transect',
    intro: 'A hybrid zone’s width is a measurement, if you know how far the organisms move.',
    rounds: [
      dial({
        prompt: r`Dispersal is 2 km per generation. Slide the selection coefficient against hybrids until the tension zone is **20.0 km** wide.`,
        label: 'selection against hybrids', range: [0.002, 0.4], step: 0.0001, start: 0.05,
        value: clineWidth, target: 20, tol: 0.2,
        readout: (x) => `${clineWidth(x).toFixed(2)} km wide`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 0.0100.`,
        why: 'w = σ/√s = 2/0.1 = 20 km. The square root is the point: to halve the zone’s width selection must be four times stronger, so wide zones are compatible with real selection and narrow ones do not require much.',
      }),
      match('Match each observation at a hybrid zone to what it supports.', [
        ['Prezygotic isolation stronger in sympatry than allopatry', 'Reinforcement driven by selection against unfit hybrids'],
        ['A narrow cline with independently measured long dispersal', 'Strong selection against hybrids'],
        ['A broad cline with independently measured short dispersal', 'Weak selection against hybrids'],
        ['The zone’s position shifting over decades at constant width', 'A tension zone moving, which implies nothing about its selection'],
        ['A clade reaching 100 species in 20 million years', 'A net diversification rate of 0.196 per lineage per million years'],
      ], 'Width needs dispersal to be interpreted, position needs nothing to be interpreted because it carries no information, and a tip count gives only the net rate.'),
    ],
  },
];

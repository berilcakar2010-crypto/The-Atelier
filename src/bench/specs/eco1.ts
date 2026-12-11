import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Cooling, in °C, of air rising z km at the environmental lapse rate. */
export const lapseCooling = (z: number) => 6.5 * z;
/** Rate at 30 °C, given 4 units at 20 °C and a Q10 of q. */
export const q10Rate = (q: number) => 4 * q;
/** Net reproductive rate of the course's three-row life table, with fecundity m at age 2. */
export const netReproductive = (m: number) => 0.5 * 2 + 0.2 * m;
/** Logistic growth, in individuals per year, at abundance N with r = 0.1 and K = 1000. */
export const logisticRate = (n: number) => 0.1 * n * (1 - n / 1000);
/** Zero-growth abundance of species 1 with K1 = 1000 and α12 = 0.8, given N2. */
export const isoclineN1 = (n2: number) => 1000 - 0.8 * n2;
/** Holling type II intake at prey density N, with a = 0.1 and h = 0.5. */
export const hollingIntake = (n: number) => (0.1 * n) / (1 + 0.1 * 0.5 * n);
/** Percentage of species remaining after 90 % habitat loss, at species–area exponent z. */
export const speciesLeftPct = (z: number) => 100 * Math.pow(0.1, z);
/** Connectance of a ten-species web with L feeding links. */
export const connectance = (L: number) => L / 100;

export const ECO_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'eco-u1-1-1',
    title: 'Climb into Another Biome',
    intro: 'A mountainside crosses in kilometres what a journey to the pole crosses in thousands.',
    rounds: [
      dial({
        prompt: r`Air cools at the environmental lapse rate of 6.5 °C per kilometre. Slide the elevation gained until the temperature has fallen **13.0 °C**.`,
        label: 'elevation gained', unit: 'km', range: [0, 5], step: 0.01, start: 0.5,
        value: lapseCooling, target: 13, tol: 0.1,
        readout: (x) => `${lapseCooling(x).toFixed(2)} °C colder`,
        reveal: (x) => `You chose ${x.toFixed(2)} km. The answer is 2.00 km.`,
        why: '2.0 × 6.5 = 13 °C, which is roughly the temperature difference between a temperate forest and a boreal one. The same climb at the dry adiabatic rate of 10 °C per km would cost 20 °C — the rate depends on whether the air is saturated.',
      }),
      match('Match each climate description to the biome it predicts.', [
        ['Warm all year with over 2000 mm of rain', 'Tropical rainforest'],
        ['Warm with a long dry season and seasonal fires', 'Savanna'],
        ['Under about 250 mm of precipitation a year', 'Desert'],
        ['Cold winters, warm summers and moderate rain', 'Temperate grassland'],
        ['Short growing season over permanently frozen ground', 'Tundra'],
      ], 'Two numbers — mean annual temperature and precipitation — place a site in the climate graph, and the biomes occupy distinct regions of it on every continent.'),
    ],
  },
  {
    id: 'eco-u1-1-2',
    title: 'Turn Up the Temperature',
    intro: 'A Q₁₀ multiplies a rate. Ten degrees is not a small change to an ectotherm.',
    rounds: [
      dial({
        prompt: r`A larva develops at 4 units per day at 20 °C. Slide the Q₁₀ until the rate at 30 °C reaches **10.0 units per day**.`,
        label: 'Q₁₀', range: [1, 5], step: 0.01, start: 1.5,
        value: q10Rate, target: 10, tol: 0.1,
        readout: (x) => `${q10Rate(x).toFixed(2)} units per day at 30 °C`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 2.50.`,
        why: '4 × 2.5 = 10 units per day, so development takes 2.5 times fewer days. Note the left end of the dial: a Q₁₀ of 1 means no temperature response at all, which almost nothing biological shows.',
      }),
      sort('Sort these into what a laboratory tolerance experiment measures and what a field distribution measures.', ['Tolerance in the laboratory', 'Distribution in the field'], [
        ['The span of temperatures at which performance stays positive', 0],
        ['The upper lethal limit of an individual', 0],
        ['The Q₁₀ of a metabolic rate', 0],
        ['The realized niche, already trimmed by competitors', 1],
        ['Where predators allow the species to persist', 1],
        ['The range a map would show', 1],
      ], 'The field tells you where a species is, which is a result of physiology and of every other species present. Only a controlled experiment separates the two, which is why a distribution map is a weak measure of tolerance.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'eco-u2-2-1',
    title: 'Balance the Life Table',
    intro: 'Two columns, two sums, and the population’s whole future.',
    rounds: [
      dial({
        prompt: r`A life table has l = 1, 0.5, 0.2 at ages 0, 1 and 2, with 2 offspring at age 1. Slide the fecundity at age 2 until the net reproductive rate reaches **1.60**.`,
        label: 'offspring at age 2', range: [0, 10], step: 0.01, start: 6,
        value: netReproductive, target: 1.6, tol: 0.02,
        readout: (x) => `R₀ = ${netReproductive(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 3.00.`,
        why: '0.5 × 2 + 0.2 × 3 = 1.6 offspring per newborn. Slide down to zero and R₀ falls to 1.0 — exactly replacement — which shows how much of this population’s growth rests on the small fraction surviving to age 2.',
      }),
      match('Match each survivorship pattern to the life history it belongs to.', [
        ['Type I: most individuals survive to old age', 'Few offspring with heavy parental investment'],
        ['Type II: constant mortality at every age', 'Many birds and lizards, with no age refuge'],
        ['Type III: almost all die very young', 'A fish releasing a million unattended eggs'],
        ['R₀ below 1 over a whole cohort', 'A population failing to replace itself'],
        ['A long generation time with high R₀', 'Slow growth in time despite high lifetime output'],
      ], 'The shape of a survivorship curve is the visible end of the trade-off between offspring number and offspring investment, and R₀ with T turns it into a growth rate.'),
    ],
  },
  {
    id: 'eco-u2-2-2',
    title: 'Find the Fastest Growth',
    intro: 'The biggest population is not the fastest-growing one, and a fishery lives on that difference.',
    rounds: [
      dial({
        prompt: r`A logistic population has r = 0.1 per year and K = 1000. Starting above half capacity, slide the abundance until growth falls to **16.0 individuals per year**.`,
        label: 'abundance', range: [500, 1000], step: 1, start: 520,
        value: logisticRate, target: 16, tol: 0.2,
        readout: (x) => `${logisticRate(x).toFixed(2)} individuals added per year`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 800.`,
        why: '0.1 × 800 × 0.2 = 16 per year, against 25 at N = 500. The dial is restricted above half capacity for a reason: the curve is symmetric, so 200 individuals would also add 16 — and a population there is recovering rather than being harvested.',
      }),
      order('Order these stages of a logistic trajectory from a small founding population.', [
        'Growth is nearly exponential, with resources barely limiting',
        'The per-capita rate begins to fall as density rises',
        'Absolute growth peaks at half the carrying capacity',
        'Growth slows as the remaining room shrinks',
        'The population approaches the carrying capacity asymptotically',
      ], 'Absolute growth and per-capita growth peak at opposite ends: per-capita growth is highest when the population is smallest, and absolute growth is highest in the middle.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'eco-u3-3-1',
    title: 'Draw the Isocline',
    intro: 'A competition coefficient converts one species’ individuals into the other’s.',
    rounds: [
      dial({
        prompt: r`Species 1 has K₁ = 1000 and a competition coefficient α₁₂ of 0.8. Slide the abundance of species 2 until species 1 stops growing at **600 individuals**.`,
        label: 'abundance of species 2', range: [0, 1250], step: 1, start: 100,
        value: isoclineN1, target: 600, tol: 2,
        readout: (x) => `species 1 holds at ${isoclineN1(x).toFixed(0)}`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 500.`,
        why: '1000 − 0.8 × 500 = 600. Slide to the right-hand end and the isocline reaches zero at 1250 competitors, which is K₁/α₁₂ — the abundance of species 2 that would exclude species 1 entirely.',
      }),
      sort('Sort these into conditions that favour coexistence and conditions that favour exclusion.', ['Favours coexistence', 'Favours exclusion'], [
        ['Each species limits itself more than it limits the other', 0],
        ['The two species use different parts of a resource gradient', 0],
        ['A fluctuating environment that reverses the advantage', 0],
        ['Both species limited by exactly one shared resource', 1],
        ['α₁₂α₂₁ above 1 in a constant environment', 1],
        ['One species superior at every resource level', 1],
      ], 'Competitive exclusion assumes a single shared limiting resource in a constant, well-mixed environment; every escape from it works by violating one of those assumptions.'),
    ],
  },
  {
    id: 'eco-u3-3-2',
    title: 'Saturate the Predator',
    intro: 'Handling time puts a ceiling on a predator, and the ceiling is what destabilises a prey population.',
    rounds: [
      dial({
        prompt: r`A predator has an attack rate of 0.1 and a handling time of 0.5. Slide the prey density until the intake reaches **1.00 prey per unit time**.`,
        label: 'prey density', range: [0, 200], step: 0.1, start: 100,
        value: hollingIntake, target: 1, tol: 0.02,
        readout: (x) => `${hollingIntake(x).toFixed(3)} prey per unit time`,
        reveal: (x) => `You chose ${x.toFixed(1)}. The answer is 20.0.`,
        why: 'At the half-saturation density 1/(ah) = 20 the predator takes half its maximum of 1/h = 2. Push the dial to the far end and the readout barely moves: that flattening is why a prey population at high density escapes its predator’s control.',
      }),
      match('Match each quantity in the predator–prey model to what it is set by.', [
        ['Maximum intake per predator', 'The reciprocal of handling time, 1/h'],
        ['Half-saturation prey density', '1/(ah), where the intake is half its maximum'],
        ['Equilibrium prey abundance', 'The predator’s parameters, m/(ca)'],
        ['Equilibrium predator abundance', 'The prey’s parameters, r/a'],
        ['Per-prey mortality under a Type II response', 'A falling fraction as prey become more abundant'],
      ], 'Each equilibrium is set by the other species’ parameters, which is why enriching the prey raises the predator and leaves the prey unchanged.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'eco-u4-4-1',
    title: 'Price the Habitat Loss',
    intro: 'A power law decides how many species a lost habitat takes with it.',
    rounds: [
      dial({
        prompt: r`Ninety per cent of a habitat is destroyed. Slide the species–area exponent z until the fraction of species remaining reaches **56.2 %**.`,
        label: 'species–area exponent z', range: [0.05, 0.5], step: 0.001, start: 0.1,
        value: speciesLeftPct, target: 56.234, tol: 0.3,
        readout: (x) => `${speciesLeftPct(x).toFixed(2)} % of species remain`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.250.`,
        why: '0.1^0.25 = 0.562, so about 44 % of species are lost with 90 % of the habitat. Slide z up towards the island values of 0.35 and the loss grows sharply — which is why the exponent has to be chosen to match the kind of loss being modelled.',
      }),
      sort('Sort these statements about diversity measurement into sound and unsound.', ['Sound', 'Unsound'], [
        ['Rarefy to a common sample size before comparing richness', 0],
        ['Report evenness alongside richness', 0],
        ['Choose the index to suit the question being asked', 0],
        ['Compare raw richness between samples of different size', 1],
        ['Treat a single index as the true diversity', 1],
        ['Infer regional diversity from local richness alone', 1],
      ], 'Richness rises with effort indefinitely, Simpson and Shannon weight common and rare species differently, and local richness can hold steady while a region homogenises.'),
    ],
  },
  {
    id: 'eco-u4-4-2',
    title: 'Wire Up a Food Web',
    intro: 'Connectance is a graph statistic, and graph statistics constrain theories.',
    rounds: [
      dial({
        prompt: r`A food web has 10 species, so 100 directed links are possible. Slide the number of realised links until the connectance reaches **0.250**.`,
        label: 'realised feeding links', range: [0, 100], step: 1, start: 70,
        value: connectance, target: 0.25, tol: 0.005,
        readout: (x) => `C = ${connectance(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 25.`,
        why: '25/100 = 0.25 of the possible links. A web of 20 species at the same connectance would need 100 links, and real large webs fall short of that — connectance falls with size, so links per species stays roughly constant.',
      }),
      order('Order these events after a glacier retreats, leaving bare rock.', [
        'Lichens and mosses colonise bare rock with no soil',
        'Weathering and dead tissue begin to build a thin soil',
        'Nitrogen-fixing pioneers raise the soil’s nitrogen',
        'Fast-growing herbs and shrubs establish',
        'Longer-lived trees shade out the early colonists',
      ], 'Primary succession is paced by soil formation, at something like a millimetre every fifty years, which is why it runs for millennia where secondary succession runs for decades.'),
    ],
  },
];

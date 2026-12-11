import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Net primary production, in g C m⁻² y⁻¹, from a gross production of 2000 and respiration R. */
export const netProduction = (resp: number) => 2000 - resp;
/** Top-predator concentration, in ppm, from 0.01 ppm in water magnified b-fold at each of three transfers. */
export const magnified = (b: number) => 0.01 * Math.pow(b, 3);
/** Residence time, in years, of 870 Pg C leaving at a given flux. */
export const residenceTime = (flux: number) => 870 / flux;
/** Supply ratio of 50 µmol of nitrogen to p µmol of phosphorus. */
export const supplyRatio = (p: number) => 50 / p;
/** Percentage of heterozygosity lost over 50 generations at effective size Ne. */
export const hetLostPct = (ne: number) => 100 * (1 - Math.pow(1 - 1 / (2 * ne), 50));
/** Equilibrium warming, in °C, from 280 to 420 ppm at climate sensitivity S. */
export const warmingFor = (s: number) => s * Math.log2(1.5);

export const ECO_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'eco-u5-5-1',
    title: 'Pay the Respiration Bill',
    intro: 'Gross production is what is fixed. Net production is what is left for everything else.',
    rounds: [
      dial({
        prompt: r`A forest fixes 2000 g C m⁻² y⁻¹. Slide its own respiration until the net primary production falls to **800 g C m⁻² y⁻¹**.`,
        label: 'plant respiration', unit: 'g C m⁻² y⁻¹', range: [0, 2000], step: 1, start: 400,
        value: netProduction, target: 800, tol: 5,
        readout: (x) => `NPP = ${netProduction(x).toFixed(0)} g C m⁻² y⁻¹`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 1200.`,
        why: '2000 − 1200 = 800 g C m⁻² y⁻¹ available to herbivores and decomposers. Respiration claims 60 % here, which is typical of a forest: most of what is fixed is spent on staying alive rather than on growing.',
      }),
      sort('Sort these into quantities that are rates and quantities that are stocks.', ['A rate', 'A stock'], [
        ['Net primary production in g C m⁻² y⁻¹', 0],
        ['Trophic transfer in g C m⁻² y⁻¹', 0],
        ['Respiration in g C m⁻² y⁻¹', 0],
        ['Standing crop in g C m⁻²', 1],
        ['Biomass of a trophic level at an instant', 1],
        ['Carbon held in a forest per hectare', 1],
      ], 'Dividing a stock by a rate gives a turnover time, and most confusion about ecosystem figures comes from comparing one kind of quantity with the other.'),
    ],
  },
  {
    id: 'eco-u5-5-2',
    title: 'Magnify up the Chain',
    intro: 'Energy is spent at each transfer. A persistent fat-soluble molecule is not.',
    rounds: [
      dial({
        prompt: r`Water holds 0.01 ppm of a contaminant, and three trophic transfers lie between it and the top predator. Slide the magnification factor per transfer until the predator carries **10.0 ppm**.`,
        label: 'magnification per transfer', range: [1, 20], step: 0.01, start: 4,
        value: magnified, target: 10, tol: 0.2,
        readout: (x) => `${magnified(x).toFixed(3)} ppm in the predator`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 10.00.`,
        why: '10³ = 1000-fold, so 0.01 ppm becomes 10 ppm. At the left end of the dial, a factor of 1 means no magnification at all — which is what a water-soluble, readily excreted substance does.',
      }),
      match('Match each observation to what it implies about a substance or a pyramid.', [
        ['High in top predators, undetectable in water', 'Fat-soluble, persistent and poorly excreted'],
        ['Present in prey but cleared from predators', 'Readily metabolised, so it does not magnify'],
        ['More consumer biomass than producer biomass', 'Rapid producer turnover, not a thermodynamic breach'],
        ['An inverted pyramid of energy flow', 'Impossible, and never observed'],
        ['Standing crop divided by production', 'A turnover time, in days for plankton and centuries for forests'],
      ], 'Energy always narrows upwards because each transfer spends most of it; biomass need not, because biomass is a stock and the stock depends on how fast it is replaced.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'eco-u6-6-1',
    title: 'Time the Carbon',
    intro: 'A pool divided by a flux is a time, and that time is what a cycle diagram is really telling you.',
    rounds: [
      dial({
        prompt: r`The atmosphere holds 870 Pg C. Slide the flux leaving it until the residence time falls to **4.14 years**.`,
        label: 'flux leaving the atmosphere', unit: 'Pg C per year', range: [50, 500], step: 1, start: 100,
        value: residenceTime, target: 4.142857, tol: 0.05,
        readout: (x) => `${residenceTime(x).toFixed(2)} years`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 210.`,
        why: '870/210 = 4.14 years for an individual molecule. The excess carbon dioxide added by emissions persists for centuries, because it can only leave by net uptake into pools that are themselves filling — turnover time and perturbation lifetime are different quantities.',
      }),
      order('Order these carbon reservoirs from the shortest residence time to the longest.', [
        'The atmosphere, about four years at a 210 Pg C flux',
        'Living vegetation, turning over in years to decades',
        'Soil organic carbon, over decades to centuries',
        'The ocean, about four hundred years',
        'Sedimentary rock, over millions of years',
      ], 'Residence time is pool over flux, and it is what decides how fast each reservoir can respond to a change in its inputs — which is why the ocean cannot keep step with an atmosphere that mixes in months.'),
    ],
  },
  {
    id: 'eco-u6-6-2',
    title: 'Find the Limiting Nutrient',
    intro: 'Compare the supply ratio with what plankton are made of, and the answer falls out.',
    rounds: [
      dial({
        prompt: r`A water body receives 50 µmol of nitrogen. Slide the phosphorus supply until the N : P ratio reaches **25.0**, well above the Redfield requirement of 16.`,
        label: 'phosphorus supplied', unit: 'µmol', range: [0.5, 20], step: 0.01, start: 10,
        value: supplyRatio, target: 25, tol: 0.2,
        readout: (x) => `N : P = ${supplyRatio(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(2)} µmol. The answer is 2.00 µmol.`,
        why: '50/2 = 25 atoms of nitrogen per atom of phosphorus, above the 16 : 1 that plankton need, so phosphorus runs out first. Slide towards 3.125 µmol and the ratio hits 16 exactly, where neither nutrient limits.',
      }),
      sort('Sort these into features of the nitrogen cycle and features of the phosphorus cycle.', ['Nitrogen', 'Phosphorus'], [
        ['A vast atmospheric reservoir held by a triple bond', 0],
        ['Biological fixation, and industrial fixation since 1913', 0],
        ['Denitrification returning the element to the air', 0],
        ['No gas phase at any stage', 1],
        ['Weathered from rock and lost to sediments', 1],
        ['Usually the limiting nutrient in fresh water', 1],
      ], 'The presence or absence of an atmospheric reservoir is the whole difference: nitrogen can be fixed from the air, and phosphorus cannot be replenished on any human timescale once it reaches the deep ocean.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'eco-u7-7-1',
    title: 'Hold the Variation',
    intro: 'A small population spends its genetic variation, and the rate is one over twice the effective size.',
    rounds: [
      dial({
        prompt: r`A population is followed for 50 generations. Slide the effective size until **22.2 %** of its heterozygosity has been lost.`,
        label: 'effective population size', range: [20, 400], step: 1, start: 40,
        value: hetLostPct, target: 22.168744, tol: 0.25,
        readout: (x) => `${hetLostPct(x).toFixed(2)} % of heterozygosity lost`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 100.`,
        why: '1 − (1 − 1/200)^50 = 0.222. At the left end, an effective size of 20 loses more than 70 % over the same span — which is the arithmetic behind every captive-breeding programme’s obsession with founder number.',
      }),
      match('Match each conservation observation to what it actually measures.', [
        ['A minimum viable population of 500', 'A size meeting a stated persistence probability over a stated time'],
        ['A viability analysis reporting 36 % persistence', 'The rates fed into the model, which are estimated from short records'],
        ['A population falling 5 % a year', 'A trend, which dominates current abundance under exponential decline'],
        ['Reserve area raised tenfold at z = 0.25', 'About 1.78 times as many species, not ten times'],
        ['The same area split into many fragments', 'Far more edge and much less interior habitat'],
      ], 'Each of these is a calculation with stated assumptions; the mistakes in conservation arithmetic are almost always made by reading one of them as an unconditional fact.'),
    ],
  },
  {
    id: 'eco-u7-7-2',
    title: 'Set the Sensitivity',
    intro: 'Warming is logarithmic in concentration, which makes one number do a lot of work.',
    rounds: [
      dial({
        prompt: r`Carbon dioxide rises from 280 to 420 ppm. Slide the climate sensitivity until the equilibrium warming reaches **1.75 °C**.`,
        label: 'climate sensitivity', unit: '°C per doubling', range: [0.5, 6], step: 0.01, start: 1.5,
        value: warmingFor, target: 1.7548875, tol: 0.02,
        readout: (x) => `${warmingFor(x).toFixed(3)} °C at equilibrium`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 3.00.`,
        why: '3 × log₂(1.5) = 1.75 °C, which is more than has yet appeared because the ocean is still absorbing heat. A full doubling to 560 ppm at the same sensitivity would give the whole 3 °C.',
      }),
      order('Order these steps of turning a temperature target into a mitigation rate.', [
        'State the target warming, in °C above a baseline',
        'Convert it to a cumulative carbon budget, since warming tracks the total emitted',
        'Subtract what has already been emitted to get the remaining budget',
        'Divide by current emissions to find how many years the budget allows',
        'Compute the annual reduction that keeps cumulative emissions inside it',
      ], 'Each step is arithmetic with stated assumptions. What the arithmetic cannot settle is which target to choose, which is a question about values and costs rather than about physics.'),
    ],
  },
];

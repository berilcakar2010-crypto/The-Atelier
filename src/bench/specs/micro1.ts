import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Surface-to-volume ratio (per μm) of a sphere of diameter d μm. */
export const svRatio = (d: number) => 6 / d;
/** Resolution (nm) at λ = 500 nm for numerical aperture na. */
export const resolveNm = (na: number) => 500 / (2 * na);
/** Generations in 600 minutes at generation time g (min). */
export const generations = (g: number) => 600 / g;
/** Percentage surviving t seconds of a disinfectant with D = 20 s. */
export const survivingPct = (t: number) => 100 * 10 ** (-t / 20);
/** An ATP yield as a percentage of the 38 ATP of aerobic respiration. */
export const pctOfAerobic = (y: number) => (100 * y) / 38;
/** Generation time (min) at chemostat dilution rate D per hour. */
export const chemostatGen = (D: number) => (Math.LN2 / D) * 60;
/** Chance (%) of at least one mutant in x billion cells at 2.5e-9 per division. */
export const mutantChance = (x: number) => 100 * (1 - Math.exp(-2.5 * x));
/** Carriage (%) after four hours from 1 %, multiplying k-fold each hour. */
export const carriage = (k: number) => k ** 4;

export const MICRO_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'micro-u1-1-1',
    title: 'Shrink the Cell',
    intro: 'A sphere has 6/d of membrane per unit of cytoplasm, so size decides how fast nutrients can be supplied.',
    rounds: [
      dial({
        prompt: r`Slide the cell diameter until the surface-to-volume ratio reaches **12 μm⁻¹**.`,
        label: 'diameter', unit: 'μm', range: [0.2, 5], step: 0.001, start: 1,
        value: svRatio, target: 12, tol: 0.05,
        readout: (x) => `S/V = ${svRatio(x).toFixed(2)} μm⁻¹`,
        reveal: (x) => `You chose ${x.toFixed(3)} μm. The answer is 0.5 μm.`,
        why: '6/d = 12 gives d = 0.5 μm: halving the diameter doubles the membrane available per unit of cytoplasm, which is the whole advantage of being small.',
      }),
      sort('Sort these features by whether a bacterium has them.', ['Found in a bacterium', 'Not found in a bacterium'], [
        ['A nucleoid holding a supercoiled chromosome', 0],
        ['A peptidoglycan cell wall', 0],
        ['70S ribosomes', 0],
        ['A membrane-bound nucleus', 1],
        ['Mitochondria', 1],
        ['A nuclear envelope with pores', 1],
      ], 'The defining absence is the membrane-bound compartment, which is why the chromosome sits free in the cytoplasm.'),
    ],
  },
  {
    id: 'micro-u1-1-2',
    title: 'Sharpen the Lens',
    intro: 'Abbe’s limit is λ/2NA, so only the numerical aperture buys real detail.',
    rounds: [
      dial({
        prompt: r`Slide the numerical aperture until the resolution at 500 nm reaches **150 nm**.`,
        label: 'numerical aperture', range: [0.5, 2], step: 0.0001, start: 1.25,
        value: resolveNm, target: 150, tol: 0.5,
        readout: (x) => `resolves ${resolveNm(x).toFixed(1)} nm`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 1.6667.`,
        why: '500/(2 NA) = 150 gives NA = 1.667, beyond what immersion oil at n = 1.515 can reach, which is why 200 nm is the practical floor for a light microscope.',
      }),
      match('Match each stain to what it reveals.', [
        ['Gram stain', 'Thick against thin peptidoglycan walls'],
        ['Acid-fast stain', 'A waxy mycolic acid envelope'],
        ['Endospore stain', 'A dormant, heat-resistant internal structure'],
        ['Capsule stain', 'An unstained halo of secreted polysaccharide'],
        ['Simple stain', 'Shape and arrangement, with no distinction between cells'],
      ], 'A differential stain exploits one structure each; a simple stain only adds contrast.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'micro-u2-2-1',
    title: 'Time the Doubling',
    intro: 'In exponential growth the number of generations is the elapsed time divided by the generation time.',
    rounds: [
      dial({
        prompt: r`Slide the generation time until a 10-hour culture completes **20 generations**.`,
        label: 'generation time', unit: 'min', range: [10, 120], step: 0.01, start: 60,
        value: generations, target: 20, tol: 0.05,
        readout: (x) => `${generations(x).toFixed(2)} generations in 10 h`,
        reveal: (x) => `You chose ${x.toFixed(2)} min. The answer is 30 min.`,
        why: '600/g = 20 gives g = 30 min, which is also what a culture doing 10³ to 10⁹ cells in ten hours works out at.',
      }),
      order('Put the phases of a batch culture in the order they occur.', [
        'Lag: enzymes are made and nothing divides',
        'Exponential: every cell divides at the same rate',
        'Stationary: division balances death as a nutrient runs out',
        'Death: viable counts fall exponentially',
        'Long-term survival on the products of lysed cells',
      ], 'Only the exponential phase has a single growth rate, which is why every rate measurement is taken there.'),
    ],
  },
  {
    id: 'micro-u2-2-2',
    title: 'Hold the Disinfectant',
    intro: 'Killing is exponential: a decimal reduction time of 20 seconds means a tenfold fall every 20 seconds.',
    rounds: [
      dial({
        prompt: r`Slide the contact time until only **0.1 %** of the population survives.`,
        label: 'contact time', unit: 's', range: [0, 180], step: 0.01, start: 45,
        value: survivingPct, target: 0.1, tol: 0.002,
        readout: (x) => `${survivingPct(x).toFixed(4)} % surviving`,
        reveal: (x) => `You chose ${x.toFixed(2)} s. The answer is 60 s.`,
        why: 'Three decimal reductions at D = 20 s is 60 seconds, and no finite time takes the survivors to zero.',
      }),
      sort('Sort these treatments by what they achieve.', ['Sterilises, spores included', 'Reduces the load without killing spores'], [
        ['An autoclave at 121 °C for 20 minutes', 0],
        ['Dry heat at 170 °C for two hours', 0],
        ['Filtration to 0.22 μm, for spores as particles', 0],
        ['70 % ethanol on a bench', 1],
        ['Pasteurisation at 72 °C for 15 seconds', 1],
        ['A quaternary ammonium surface spray', 1],
      ], 'Sterilisation is defined against the most resistant form present, which is why spores decide the category.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'micro-u3-3-1',
    title: 'Weigh the Yields',
    intro: 'Aerobic respiration returns about 38 ATP per glucose; every other route returns less.',
    rounds: [
      dial({
        prompt: r`Slide the ATP yield until it reaches **50 %** of the aerobic figure.`,
        label: 'ATP per glucose', range: [2, 38], step: 0.1, start: 26,
        value: pctOfAerobic, target: 50, tol: 0.2,
        readout: (x) => `${pctOfAerobic(x).toFixed(2)} % of the aerobic yield`,
        reveal: (x) => `You chose ${x.toFixed(1)}. The answer is 19 ATP.`,
        why: '19/38 is half, between nitrate respiration at 26 and fermentation at 2: the ranking of acceptors is a ranking of yields.',
      }),
      order('Put these terminal electron acceptors in order of the yield they return, lowest first.', [
        'An organic intermediate, in fermentation',
        'Carbon dioxide, in methanogenesis',
        'Sulfate',
        'Nitrate',
        'Oxygen',
      ], 'The order of a sediment’s layers is this list read from the bottom up: the best acceptor is used first and exhausted first.'),
    ],
  },
  {
    id: 'micro-u3-3-2',
    title: 'Run the Chemostat',
    intro: 'At steady state the dilution rate is the growth rate, so the pump sets the generation time.',
    rounds: [
      dial({
        prompt: r`Slide the dilution rate until the generation time falls to **60 minutes**.`,
        label: 'dilution rate', unit: '/h', range: [0.1, 2], step: 0.0001, start: 0.3,
        value: chemostatGen, target: 60, tol: 0.2,
        readout: (x) => `generation time ${chemostatGen(x).toFixed(1)} min`,
        reveal: (x) => `You chose ${x.toFixed(4)} /h. The answer is about 0.6931 /h.`,
        why: 'ln2/D = 1 hour gives D = ln2 = 0.693 /h: the dilution rate and the generation time are the same statement twice.',
      }),
      sort('Sort these changes by what they do to the steady-state biomass in a chemostat.', ['Raises it', 'Lowers it'], [
        ['A richer feed, at the same dilution rate', 0],
        ['A higher yield coefficient', 0],
        ['A lower maintenance requirement', 0],
        ['A dilution rate close to the maximum growth rate', 1],
        ['A feed diluted with water', 1],
        ['A higher maintenance requirement', 1],
      ], 'Biomass is the yield times the substrate actually consumed, so anything that lowers either lowers the steady state.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'micro-u4-4-1',
    title: 'Find the Mutant',
    intro: 'Mutants arrive by a Poisson process, so the chance of finding one depends only on how many divisions occurred.',
    rounds: [
      dial({
        prompt: r`Slide the culture size until there is a **95 %** chance of at least one mutant at 2.5 × 10⁻⁹ per division.`,
        label: 'cells', unit: 'billion', range: [0.1, 5], step: 0.0001, start: 0.5,
        value: mutantChance, target: 95, tol: 0.2,
        readout: (x) => `${mutantChance(x).toFixed(2)} % chance of a mutant`,
        reveal: (x) => `You chose ${x.toFixed(4)} billion. The answer is about 1.1983 billion.`,
        why: '−ln(0.05)/2.5 × 10⁻⁹ = 1.20 × 10⁹ cells: a selection experiment has to be large enough for the mutant to exist before selection can find it.',
      }),
      sort('Sort these statements by whether the fluctuation test supports them.', ['Supported by the fluctuation test', 'Ruled out by it'], [
        ['Mutations arise at random during growth, before selection', 0],
        ['Parallel cultures give wildly different mutant counts', 0],
        ['An early mutation produces a very large clone', 0],
        ['Selection induces the mutations it then reveals', 1],
        ['Parallel cultures should give similar counts', 1],
        ['Mutant frequency equals the mutation rate', 1],
      ], 'The variance far exceeding the mean is the whole result: it can only happen if mutations predate the selection.'),
    ],
  },
  {
    id: 'micro-u4-4-2',
    title: 'Spread the Plasmid',
    intro: 'A conjugative plasmid multiplies its carriage each hour without waiting for the host to divide.',
    rounds: [
      dial({
        prompt: r`Slide the hourly multiplication until carriage rises from 1 % to **81 %** in four hours.`,
        label: 'multiplication per hour', unit: '×', range: [1, 5], step: 0.001, start: 2,
        value: carriage, target: 81, tol: 0.5,
        readout: (x) => `${carriage(x).toFixed(1)} % after 4 h`,
        reveal: (x) => `You chose ${x.toFixed(3)}×. The answer is 3×.`,
        why: '3⁴ = 81: horizontal spread is not limited by the generation time, which is why plasmid-borne resistance outruns chromosomal resistance.',
      }),
      match('Match each route of transfer to what carries the DNA.', [
        ['Transformation', 'Naked DNA taken up from the surroundings'],
        ['Transduction', 'A bacteriophage particle packaging host DNA'],
        ['Conjugation', 'A pilus joining donor to recipient'],
        ['Transposition', 'A mobile element moving within one genome'],
        ['Vertical inheritance', 'The parent cell itself, at division'],
      ], 'Only the last of these is inheritance in the ordinary sense; the rest cross between cells and often between species.'),
    ],
  },
];

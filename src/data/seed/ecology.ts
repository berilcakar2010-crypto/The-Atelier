import type { CourseSpec } from '../build';

/**
 * Ecology: organisms, populations, communities and the biosphere, taught
 * as the quantitative discipline it is. Seven units follow the catalog's
 * own list — organisms and environment, population ecology, species
 * interactions, community ecology, ecosystems and energy flow,
 * biogeochemical cycles, and conservation and global change — with two
 * topics each. Every topic pairs the mechanism with the arithmetic an
 * ecologist actually does: lapse rates, Q10 coefficients, life tables,
 * logistic growth, Lotka-Volterra isoclines, functional responses,
 * diversity indices, species-area curves, connectance, trophic
 * efficiencies, biomagnification factors, residence times, Redfield
 * ratios, viability arithmetic and carbon budgets.
 *
 * Scope follows one open text, cited by numbered section: OpenStax
 * “Biology 2e” (CC BY-NC-SA 4.0). Wording, examples and questions are
 * original. Every numeric answer is recomputed by
 * docs/verification/ecology_check.py.
 * Verification: docs/verification/ecology.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const ecology: CourseSpec = {
  subject: {
    id: 'eco',
    name: 'Ecology',
    shortName: 'Ecology',
    description: 'Ecology as measurement: how climate and the lapse rate put biomes where they are, and how a tolerance curve and a Q₁₀ turn physiology into a distribution; life tables, survivorship and the net reproductive rate that decide whether a population grows; exponential and logistic growth and the density dependence behind them; competition read off Lotka–Volterra isoclines, and predation read off a functional response; diversity measured with Simpson and Shannon indices, evenness and the species–area curve that turns habitat loss into extinctions; succession, food-web connectance and keystone effects; primary production, trophic efficiency, pyramids and biomagnification; the carbon, nitrogen and phosphorus cycles as pools and fluxes with residence times, the Redfield ratio and eutrophication; and extinction risk in small populations, reserve design, carbon budgets and the range shifts a warming climate forces.',
    level: 'AP / first-year university',
    category: 'Life sciences',
    objectives: [
      'Predict where a biome sits from climate, lapse rates and rain shadows, and turn a tolerance curve into a range.',
      'Build a life table, compute R₀, generation time and the intrinsic rate of increase.',
      'Use exponential and logistic models to predict growth, doubling times and density dependence.',
      'Read competition and predation from Lotka–Volterra isoclines and a Holling functional response.',
      'Measure diversity and evenness, and use a species–area curve to estimate the cost of habitat loss.',
      'Compute primary production, trophic efficiency and biomagnification through a food chain.',
      'Treat a biogeochemical cycle as pools and fluxes with residence times, and quantify extinction risk and a carbon budget.',
    ],
    scope: 'Seven units for a first university course, following the catalog’s units, with two topics each. Every topic is quantitative: the mechanism is explained and then made to predict a number, and the note says where the prediction stops being reliable. The emphasis throughout is that ecological models are simple and their parameters are hard to estimate, so the honest result is usually an order of magnitude with its assumptions stated.',
    priorKnowledge: 'General Biology, and algebra at the level of logarithms, exponentials and a ratio.',
    targetProficiency: 'A first university or AP-level course in ecology.',
    weeklyHours: 6,
    emblem: 'leaf',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'ecology', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'eco-ref-bio2e', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://openstax.org/books/biology-2e/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'eco-c',
  courseTitle: 'Ecology',
  courseSummary: 'Seven units from a lapse rate to a carbon budget, with every answer recomputed.',
  units: [
    {
      id: 'eco-u1', code: '1', title: 'Organisms and Environment',
      summary: 'What climate does to put life where it is, and what physiology does to keep it there.',
      rationale: 'Distribution is the first ecological observation, and it is explained by a small number of physical and physiological quantities.',
      objectives: ['Use lapse rates and rain shadows to predict climate, and climate to predict a biome.', 'Turn a tolerance curve and a Q₁₀ into a range and a rate.'],
      terms: ['biome', 'lapse rate', 'rain shadow', 'fundamental niche', 'tolerance curve'],
      topics: T('1', ['Climate, Biomes and the Distribution of Life', 'Tolerance, Niche and Physiological Limits']),
    },
    {
      id: 'eco-u2', code: '2', title: 'Population Ecology', prereqs: ['eco-u1'],
      summary: 'Counting a population, and predicting what it does next.',
      rationale: 'Almost every applied question in ecology — harvest, pest, endangered species — is a population growth model with its parameters estimated.',
      objectives: ['Build a life table and compute R₀, generation time and r.', 'Apply exponential and logistic growth, doubling times and density dependence.'],
      terms: ['life table', 'survivorship curve', 'net reproductive rate', 'carrying capacity', 'logistic growth'],
      topics: T('2', ['Life Tables, Survivorship and Demography', 'Exponential and Logistic Growth']),
    },
    {
      id: 'eco-u3', code: '3', title: 'Species Interactions', prereqs: ['eco-u2'],
      summary: 'Two species in one place, and the equations that say whether both stay.',
      rationale: 'Interactions are where population models stop being about one species, and where coexistence becomes a condition you can check.',
      objectives: ['Read coexistence and exclusion from Lotka–Volterra isoclines and competition coefficients.', 'Fit a Holling functional response and find predator–prey equilibria.'],
      terms: ['interspecific competition', 'competition coefficient', 'competitive exclusion', 'functional response', 'handling time'],
      topics: T('3', ['Competition and the Lotka–Volterra Model', 'Predation, Herbivory and Functional Responses']),
    },
    {
      id: 'eco-u4', code: '4', title: 'Community Ecology', prereqs: ['eco-u3'],
      summary: 'Measuring how many kinds there are, and what holds the arrangement together.',
      rationale: 'A community is more than a species list, and the indices that summarise it are what make habitat loss quantitative.',
      objectives: ['Compute richness, Simpson and Shannon indices and evenness.', 'Use a species–area curve, and quantify succession, connectance and keystone effects.'],
      terms: ['species richness', 'Simpson’s index', 'species–area relationship', 'succession', 'keystone species'],
      topics: T('4', ['Diversity, Evenness and Species–Area Curves', 'Succession, Food Webs and Keystone Species']),
    },
    {
      id: 'eco-u5', code: '5', title: 'Ecosystems and Energy Flow', prereqs: ['eco-u4'],
      summary: 'Where the energy enters, how little of it moves up, and what that implies.',
      rationale: 'Trophic efficiency is the one number that explains food-chain length, pyramid shape and the cost of eating high on the chain.',
      objectives: ['Compute gross and net primary production and trophic efficiency.', 'Build biomass and energy pyramids, and compute biomagnification through a chain.'],
      terms: ['gross primary production', 'net primary production', 'trophic efficiency', 'biomass pyramid', 'biomagnification'],
      topics: T('5', ['Primary Production and Trophic Efficiency', 'Food Chains, Pyramids and Biomagnification']),
    },
    {
      id: 'eco-u6', code: '6', title: 'Biogeochemical Cycles', prereqs: ['eco-u5'],
      summary: 'Pools, fluxes and the residence times that decide how fast a cycle responds.',
      rationale: 'Every global change question is a pool-and-flux problem, and residence time is what turns an emission into a concentration.',
      objectives: ['Compute residence times from pools and fluxes, and convert emissions to concentrations.', 'Apply the Redfield ratio to identify a limiting nutrient and quantify eutrophication.'],
      terms: ['carbon pool', 'flux', 'residence time', 'limiting nutrient', 'Redfield ratio'],
      topics: T('6', ['Carbon, Residence Time and the Global Budget', 'Nitrogen, Phosphorus and Eutrophication']),
    },
    {
      id: 'eco-u7', code: '7', title: 'Conservation and Global Change', prereqs: ['eco-u6'],
      summary: 'What makes a small population fail, and what a warming climate costs.',
      rationale: 'Conservation is the applied end of every earlier unit, and its decisions are made under explicit arithmetic rather than sentiment.',
      objectives: ['Quantify extinction risk, inbreeding and persistence probability in small populations.', 'Compute a carbon budget, a warming from climate sensitivity, and the range shift it forces.'],
      terms: ['minimum viable population', 'inbreeding depression', 'population viability analysis', 'carbon budget', 'climate sensitivity'],
      topics: T('7', ['Extinction Risk, Small Populations and Reserves', 'Climate Change, Carbon Budgets and Mitigation']),
    },
  ],
};

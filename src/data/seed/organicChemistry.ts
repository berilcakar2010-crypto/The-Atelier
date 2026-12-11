import type { CourseSpec } from '../build';

/**
 * Organic Chemistry: the structure, reactivity and synthesis of carbon
 * compounds, taught so that every mechanism has a number attached. Eight
 * units follow the catalog's own list — structure and bonding,
 * stereochemistry, substitution and elimination, alkenes and alkynes,
 * aromatic compounds, carbonyl chemistry, spectroscopy for structure
 * determination, and synthesis — with two topics each.
 *
 * Scope follows one open text, cited by chapter: OpenStax “Organic
 * Chemistry: A Tenth Edition” by John E. McMurry (CC BY-NC-SA 4.0). The
 * book's own web pages do not render a table of contents or a section
 * list to a fetch, so citation here is at chapter level and the chapter
 * titles come from the official OpenStax study guide for this edition.
 * Wording, examples and questions are original. Every numeric answer is
 * recomputed by docs/verification/organic_chemistry_check.py.
 * Verification: docs/verification/organic-chemistry.md.
 */
const T = (unit: string, titles: string[], minutes = 55) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const organicChemistry: CourseSpec = {
  subject: {
    id: 'orgc',
    name: 'Organic Chemistry',
    shortName: 'Organic Chem',
    description: 'Organic chemistry as quantitative reasoning: hybridisation, geometry and bond energies, and the polarity, resonance and pKa arithmetic that decides which proton comes off; conformational energies and ring strain, then chirality, configuration and the specific rotation that measures it; the SN2 and SN1 reactions as rate laws rather than slogans, and the E2 and E1 pathways that compete with them; alkene stability, Markovnikov addition and the hydroboration, oxidation and reduction that build on it; aromaticity by Hückel’s rule, and the directing effects that make electrophilic aromatic substitution predictable; nucleophilic addition to carbonyls, acyl substitution and enolate condensations; mass spectrometry, infrared, NMR and ultraviolet spectroscopy used together to assign a structure; and retrosynthesis, overall yield, selectivity and the green metrics that decide whether a route is worth running.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Predict geometry, hybridisation and bond polarity, and rank acidity from pKa and resonance.',
      'Assign configurations, count stereoisomers and compute conformational and ring-strain energies.',
      'Write rate laws for SN2, SN1, E2 and E1 and predict which pathway a substrate and solvent select.',
      'Apply electrophilic addition, hydroboration, oxidation and reduction to alkenes and alkynes with regio- and stereochemistry.',
      'Test aromaticity by Hückel’s rule and predict the product of an electrophilic aromatic substitution from directing effects.',
      'Predict carbonyl reactivity, equilibrium position and the products of acyl substitution and condensation.',
      'Assign a structure from a mass spectrum, an infrared spectrum, an NMR spectrum and a UV absorption.',
      'Plan a synthesis backwards, and compute overall yield, selectivity and atom economy for the route.',
    ],
    scope: 'Eight units for an upper-division course, following the catalog’s units, with two topics each. Every topic is quantitative: a mechanism is explained and then made to predict a number — an energy, a rate ratio, a pKa difference, a rotation, a chemical shift, a yield — and the note says where the prediction stops being reliable. Reaction arrows are described in words and formulae rather than drawn, because the app renders text and mathematics rather than structures.',
    priorKnowledge: 'General chemistry at AP level: Lewis structures, equilibrium, thermodynamics and kinetics, plus logarithms and simple algebra.',
    targetProficiency: 'A two-semester upper-division organic chemistry course.',
    weeklyHours: 8,
    emblem: 'flasks',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-chem', courseId: 'organic-chemistry', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'orgc-ref-mcmurry', title: 'Organic Chemistry: A Tenth Edition', author: 'John E. McMurry (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://openstax.org/books/organic-chemistry/pages/dedication-and-preface', note: 'Cited by chapter. The book’s own pages do not render a section list, so chapter titles are taken from the official OpenStax study guide for this edition.' },
    ],
  },
  courseId: 'orgc-c',
  courseTitle: 'Organic Chemistry',
  courseSummary: 'Eight units from a hybrid orbital to a synthetic route, with every number recomputed.',
  units: [
    {
      id: 'orgc-u1', code: '1', title: 'Structure and Bonding',
      summary: 'What a carbon atom can do, and how polarity and resonance decide where a reaction starts.',
      rationale: 'Every later prediction rests on geometry, electronegativity and the resonance stabilisation that sets acidity.',
      objectives: ['Assign hybridisation and geometry, and use bond energies to compare structures.', 'Rank acidity from pKa, and explain the ranking by resonance and induction.'],
      terms: ['hybridisation', 'sigma bond', 'bond dissociation energy', 'resonance', 'pKa'],
      topics: T('1', ['Hybridisation, Geometry and Bond Energies', 'Polarity, Resonance and Acidity']),
    },
    {
      id: 'orgc-u2', code: '2', title: 'Stereochemistry', prereqs: ['orgc-u1'],
      summary: 'Shape as a measurable energy, and handedness as a measurable rotation.',
      rationale: 'Conformational energies and configuration are the two places where organic chemistry becomes arithmetic about three dimensions.',
      objectives: ['Compute conformational and ring-strain energies and the populations they imply.', 'Assign R and S, count stereoisomers and use specific rotation and enantiomeric excess.'],
      terms: ['conformation', 'ring strain', 'chirality', 'specific rotation', 'enantiomeric excess'],
      topics: T('2', ['Conformations, Ring Strain and Energy', 'Chirality, Configuration and Optical Activity']),
    },
    {
      id: 'orgc-u3', code: '3', title: 'Substitution and Elimination', prereqs: ['orgc-u2'],
      summary: 'Four pathways, two rate laws, and the conditions that choose between them.',
      rationale: 'This is the first place where a mechanism is decided by numbers — an order, a solvent effect, a temperature — rather than by a rule of thumb.',
      objectives: ['Write and use the SN2 and SN1 rate laws, and predict stereochemical outcome.', 'Predict the E2 and E1 products and the substitution–elimination ratio from substrate, base and temperature.'],
      terms: ['SN2 reaction', 'SN1 reaction', 'carbocation', 'E2 reaction', 'Zaitsev’s rule'],
      topics: T('3', ['The SN2 and SN1 Reactions', 'E2, E1 and the Competition Between Pathways']),
    },
    {
      id: 'orgc-u4', code: '4', title: 'Alkenes and Alkynes', prereqs: ['orgc-u3'],
      summary: 'A π bond as a nucleophile, and the regio- and stereochemistry of what happens next.',
      rationale: 'Alkene chemistry is where selectivity becomes quantitative, and where every reagent has a predictable orientation.',
      objectives: ['Rank alkene stability from hydrogenation heats, and apply Markovnikov addition through its carbocation.', 'Apply hydroboration, halogenation, epoxidation, oxidative cleavage and alkyne chemistry with their selectivities.'],
      terms: ['degree of unsaturation', 'Markovnikov’s rule', 'carbocation rearrangement', 'hydroboration', 'acetylide anion'],
      topics: T('4', ['Alkene Stability and Electrophilic Addition', 'Alkene and Alkyne Transformations']),
    },
    {
      id: 'orgc-u5', code: '5', title: 'Aromatic Compounds', prereqs: ['orgc-u4'],
      summary: 'A counting rule for stability, and a directing rule for substitution.',
      rationale: 'Aromaticity is the clearest case in the course of a structural property following an exact arithmetic criterion.',
      objectives: ['Apply Hückel’s rule and resonance energies to decide whether a ring is aromatic.', 'Predict the position and rate of an electrophilic aromatic substitution from directing and activating effects.'],
      terms: ['aromaticity', 'Hückel’s rule', 'resonance energy', 'electrophilic aromatic substitution', 'directing effect'],
      topics: T('5', ['Aromaticity and Hückel’s Rule', 'Electrophilic Aromatic Substitution and Directing Effects']),
    },
    {
      id: 'orgc-u6', code: '6', title: 'Carbonyl Chemistry', prereqs: ['orgc-u5'],
      summary: 'One functional group, two reactivity patterns, and an equilibrium you can calculate.',
      rationale: 'Carbonyl chemistry is the largest single body of reactions in the subject, and almost all of it follows from the polarity of one bond.',
      objectives: ['Predict nucleophilic addition to aldehydes and ketones, and compute hydration and acetal equilibria.', 'Predict acyl substitution reactivity, and use enolate alkylation and condensation to build carbon skeletons.'],
      terms: ['nucleophilic addition', 'hydration equilibrium', 'nucleophilic acyl substitution', 'enolate', 'aldol condensation'],
      topics: T('6', ['Nucleophilic Addition to Aldehydes and Ketones', 'Acyl Substitution and Enolate Condensations']),
    },
    {
      id: 'orgc-u7', code: '7', title: 'Spectroscopy for Structure Determination', prereqs: ['orgc-u6'],
      summary: 'Four instruments, four kinds of number, one structure.',
      rationale: 'Structure determination is the part of organic chemistry that is entirely measurement, and each method answers a different question.',
      objectives: ['Read a molecular formula and a fragmentation pattern from a mass spectrum, and a functional group from an infrared band.', 'Assign a structure from chemical shifts, integrations and splitting, and use the Woodward–Fieser rules on a UV maximum.'],
      terms: ['mass spectrum', 'degree of unsaturation', 'wavenumber', 'chemical shift', 'spin–spin coupling'],
      topics: T('7', ['Mass Spectrometry and Infrared Spectroscopy', 'NMR and Ultraviolet Spectroscopy']),
    },
    {
      id: 'orgc-u8', code: '8', title: 'Synthesis', prereqs: ['orgc-u7'],
      summary: 'Working backwards from a target, and counting the cost of the route.',
      rationale: 'A synthesis is where every earlier unit is used at once, and where arithmetic decides between routes that are all chemically sound.',
      objectives: ['Plan a route by retrosynthesis, identifying the key bond-forming step and the protecting groups it needs.', 'Compute overall yield, selectivity, atom economy and the mass intensity of a route.'],
      terms: ['retrosynthesis', 'synthon', 'protecting group', 'overall yield', 'atom economy'],
      topics: T('8', ['Retrosynthesis and Reaction Planning', 'Yield, Selectivity and Green Metrics']),
    },
  ],
};

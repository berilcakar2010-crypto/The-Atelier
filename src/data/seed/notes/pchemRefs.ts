import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Physical Chemistry topic.
 *
 * LT: “Physical Chemistry (LibreTexts)”, authored, remixed and/or
 * curated by LibreTexts. Its book page states that the text “is shared
 * under a CC BY-NC-SA 4.0 license”, read on 2026-12-11, and names
 * Delmar Larsen and LibreTexts Inc. in its metadata.
 *
 * Citation here is at SECTION level. The numbered section titles below
 * were read verbatim from the book's own chapter pages on 2026-12-11
 * (chapters 3, 4, 5, 6, 13, 14, 17, 18, 19, 20, 22, 23, 25, 26, 28 and
 * 29). Two notes on the source are worth keeping:
 *   - chapter 19 lists “Pressure-Volume Work” twice, as 19.2 and 19.8;
 *     only 19.2 is cited here.
 *   - the title of 18.8 as the page gives it reads “…Depend on the Sphar
 *     of the Molecule”, which is a typographical error in the source for
 *     “Shape”. That section is not cited here.
 *
 * Where a topic's subject is not named in a section title — the
 * Gibbs-Helmholtz route to an activation entropy, anharmonicity
 * constants, and residual entropy — the topic says so in a note, and the
 * report explains the limitation.
 */

const LT = {
  title: 'Physical Chemistry (LibreTexts)',
  author: 'LibreTexts (authored, remixed and/or curated)',
  url: 'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)',
};

/** Numbered section titles, read verbatim from the book's chapter pages. */
const S: Record<string, string> = {
  '3.1': 'The Schrödinger Equation',
  '3.4': 'Wavefunctions Have a Probabilistic Interpretation',
  '3.5': 'The Energy of a Particle in a Box is Quantized',
  '3.6': 'Wavefunctions Must Be Normalized',
  '3.8': 'The Uncertainty Principle - Estimating Uncertainties from Wavefunctions',
  '3.9': 'A Particle in a Three-Dimensional Box',
  '4.1': 'The Wavefunction Specifies the State of a System',
  '4.3': 'Observable Quantities Must Be Eigenvalues of Quantum Mechanical Operators',
  '4.6': 'Commuting Operators Allow Infinite Precision',
  '5.2': 'The Equation for a Harmonic-Oscillator Model of a Diatomic Molecule Contains the Reduced Mass of the Molecule',
  '5.4': 'The Harmonic Oscillator Energy Levels',
  '5.5': 'The Harmonic Oscillator and Infrared Spectra',
  '5.8': 'The Energy Levels of a Rigid Rotor',
  '5.9': 'The Rigid Rotator is a Model for a Rotating Diatomic Molecule',
  '6.1': 'The Schrodinger Equation for the Hydrogen Atom Can Be Solved Exactly',
  '6.4': 'Hydrogen Atomic Orbitals Depend upon Three Quantum Numbers',
  '13.1': 'The Electromagnetic Spectrum',
  '13.2': 'Rotations Accompany Vibrational Transitions',
  '13.3': 'Unequal Spacings in Vibration-Rotation Spectra',
  '13.4': 'Unequal Spacings in Pure Rotational Spectra',
  '13.5': 'Vibrational Overtones',
  '13.6': 'Electronic Spectra Contain Electronic, Vibrational, and Rotational Information',
  '13.7': 'The Franck-Condon Principle',
  '13.12': 'The Selection Rule for the Rigid Rotor',
  '13.13': 'The Harmonic Oscillator Selection Rule',
  '14.2': 'Magnetic Moments Interact with Magnetic Fields',
  '14.3': 'Proton NMR Spectrometers Operate at Frequencies Between 60 MHz and 750 MHz',
  '14.4': 'The Magnetic Field Acting upon Nuclei in Molecules is Shielded',
  '14.5': 'Chemical Shifts Depend upon the Chemical Environment of the Nucleus',
  '14.6': 'Spin-Spin Coupling Can Lead to Multiplets in NMR Spectra',
  '14.8': 'The n+1 Rule Applies Only to First-Order Spectra',
  '17.1': 'The Boltzmann Factor is used to Approximate the Fraction of Particles in a Large System',
  '17.2': 'The Boltzmann Distribution represents a Thermally Equilibrated Distribution',
  '17.3': 'The Average Ensemble Energy is Equal to the Observed Energy of a System',
  '17.4': 'Heat Capacity at Constant Volume is the Change in Internal Energy with Temperature',
  '17.8': 'Partition Functions can be Decomposed into Partition Functions of Each Degree of Freedom',
  '18.1': 'Translational Partition Functions of Monotonic Gases',
  '18.4': 'Most Molecules are in the Ground Vibrational State',
  '18.5': 'Most Molecules are Rotationally Excited at Ordinary Temperatures',
  '18.6': 'Rotational Partition Functions of Diatomic Gases Contain a Symmetry Number',
  '18.9': 'Molar Heat Capacities',
  '18.11': 'The Equipartition Principle',
  '19.1': 'Overview of Classical Thermodynamics',
  '19.2': 'Pressure-Volume Work',
  '19.3': 'Work and Heat are not State Functions',
  '19.4': 'Energy is a State Function',
  '19.6': 'The Temperature of a Gas Decreases in a Reversible Adiabatic Expansion',
  '19.9': 'Heat Capacity is a Path Function',
  '19.12': 'Heats of Reactions Can Be Calculated from Tabulated Heats of Formation',
  '19.13': 'The Temperature Dependence of ΔH',
  '20.3': 'Unlike heat, Entropy is a State Function',
  '20.4': 'The Second Law of Thermodynamics',
  '20.5': 'The Famous Equation of Statistical Thermodynamics is S=k ln W',
  '20.6': 'We Must Always Devise a Reversible Process to Calculate Entropy Changes',
  '20.8': 'Entropy Can Be Expressed in Terms of a Partition Function',
  '22.2': 'Gibbs Energy Determines the Direction of Spontaneity at Constant Pressure and Temperature',
  '22.3': 'The Maxwell Relations',
  '22.7': 'The Gibbs-Helmholtz Equation',
  '23.1': 'A Phase Diagram Summarizes the Solid-Liquid-Gas Behavior of a Substance',
  '23.3': 'The Chemical Potentials of a Pure Substance in Two Phases in Equilibrium',
  '23.4': 'The Clausius-Clapeyron Equation',
  '25.3': 'Colligative Properties Depend only on Number Density',
  '25.4': 'Osmotic Pressure can Determine Molecular Masses',
  '25.6': 'The Debye-Hückel Theory',
  '26.1': 'Equilibrium Results when Gibbs Energy is Minimized',
  '26.2': 'An Equilibrium Constant is a Function of Temperature Only',
  '26.3': 'Standard Gibbs Energies of Formation Can Be Used to Calculate Equilibrium Constants',
  '26.7': "The van 't Hoff Equation",
  '26.8': 'Equilibrium Constants in Terms of Partition Functions',
  '28.1': 'The Time Dependence of a Chemical Reaction is Described by a Rate Law',
  '28.2': 'Rate Laws Must Be Determined Experimentally',
  '28.3': 'First-Order Reactions Show an Exponential Decay of Reactant Concentration with Time',
  '28.4': 'Different Rate Laws Predict Different Kinetics',
  '28.7': 'Rate Constants Are Usually Strongly Temperature Dependent',
  '28.8': 'Transition-State Theory Can Be Used to Estimate Reaction Rate Constants',
  '29.1': 'A Mechanism is a Sequence of Elementary Reactions',
  '29.4': 'The Steady-State Approximation',
  '29.5': 'Rate Laws Do Not Imply Unique Mechanism',
  '29.6': 'The Lindemann Mechanism',
  '29.9': 'The Michaelis-Menten Mechanism for Enzyme Catalysis',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'pchem-u1-1-1': { s: ['19.1', '19.2', '19.3', '19.4', '19.6', '19.9'] },
  'pchem-u1-1-2': { s: ['20.3', '20.4', '20.6', '22.2', '22.3'] },
  'pchem-u2-2-1': { s: ['26.1', '26.2', '26.3', '26.7'] },
  'pchem-u2-2-2': { s: ['23.1', '23.3', '23.4', '25.3', '25.4', '25.6'] },
  'pchem-u3-3-1': { s: ['28.1', '28.2', '28.3', '28.4'] },
  'pchem-u3-3-2': {
    s: ['29.1', '29.4', '29.5', '29.6', '29.9', '28.7', '28.8'],
    note: 'The activation entropy is not named in a section title; it is the entropic half of the transition-state expression in the section on transition-state theory cited here, read together with the Gibbs-Helmholtz section 22.7.',
  },
  'pchem-u4-4-1': { s: ['3.1', '3.4', '3.5', '3.6', '3.8', '3.9', '4.1', '4.3', '4.6'] },
  'pchem-u4-4-2': { s: ['5.2', '5.4', '5.8', '5.9', '6.1', '6.4'] },
  'pchem-u5-5-1': {
    s: ['13.1', '13.2', '13.3', '13.4', '13.5', '13.12', '13.13', '5.5'],
    note: 'The anharmonicity constant is not named in a section title; it is the quantity the sections on vibrational overtones and on unequal spacings in vibration-rotation spectra are about, and it is defined in those sections rather than in a heading.',
  },
  'pchem-u5-5-2': { s: ['13.6', '13.7', '14.2', '14.3', '14.4', '14.5', '14.6', '14.8'] },
  'pchem-u6-6-1': { s: ['17.1', '17.2', '17.3', '17.4', '17.8'] },
  'pchem-u6-6-2': {
    s: ['18.1', '18.4', '18.5', '18.6', '18.9', '18.11', '20.5', '20.8', '26.8'],
    note: 'Residual entropy is not named in a section title; it follows directly from the Boltzmann entropy section cited here, where S = k ln W is applied to a count of microstates.',
  },
};

export function pchemTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => ({
    id: `ref-pchem-${id}-s${k.replace('.', '-')}`,
    title: `${LT.title}, section ${k} “${S[k]}”`,
    author: LT.author,
    url: LT.url,
  }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withPchemRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? pchemTopicRefs(s.id) }));

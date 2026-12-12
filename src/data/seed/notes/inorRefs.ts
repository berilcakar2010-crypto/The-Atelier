import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Inorganic Chemistry topic.
 *
 * One book: “Inorganic Chemistry (LibreTexts)”, authored, remixed and
 * curated by Kathryn Haas of Duke University. Its front page states
 * “shared under a CC BY 4.0 license” and tags the licence as
 * license:ccby, licenseversion:40, read on 2026-12-11. Its individual
 * chapter pages state “shared under a not declared license”, which is
 * recorded in the verification report; the book-level declaration is
 * followed here.
 *
 * Section titles were read verbatim from the book's own chapter pages
 * for chapters 4, 5, 7, 8, 9, 10, 11, 12, 13 and 14 on 2026-12-11.
 * Citation is at SECTION level throughout, including the book's
 * three-level subsections where those are what a topic rests on.
 *
 * Two oddities of the source are worth recording. Chapter 8 lists
 * several groups twice under different names — 8.8 “Group 15” beside
 * 8.9 “The Nitrogen Family”, 8.10 “Group 16” beside 8.11 “The Oxygen
 * Family (The Chalcogens)”, 8.12 “Group 17 (The Halogens)” beside 8.13
 * “The Halogens” — and chapter 14's problem sections are labelled
 * “Chapter 12” rather than 14. Neither affects what is cited.
 *
 * Where a topic's subject is not named in a section title — the
 * radius-ratio rule and the Born–Landé equation, and the spin-only
 * magnetic moment — the topic says so in a note, and the report
 * explains the limitation.
 */

const HA = {
  key: 'haas',
  title: 'Inorganic Chemistry (LibreTexts)',
  author: 'Kathryn Haas, Duke University',
  url: 'https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)',
};

/** Numbered section titles, read verbatim from the chapter pages. */
const S: Record<string, string> = {
  '4.1': 'Symmetry Elements and Operations',
  '4.2': 'Point Groups',
  '4.2.1': 'Groups of Low and High Symmetry',
  '4.2.2': 'Other Groups',
  '4.3': 'Properties and Representations of Groups',
  '4.3.1': 'Matrices',
  '4.3.2': 'Representations of Point Groups',
  '4.3.3': 'Character Tables',
  '4.4': 'Examples and Applications of Symmetry',
  '4.4.1': 'Chirality',
  '4.4.2': 'Molecular Vibrations',
  '5.1': 'Formation of Molecular Orbitals from Atomic Orbitals',
  '5.1.1': 'Molecular Orbitals from s Orbitals',
  '5.1.2': 'Molecular Orbitals from p Orbitals',
  '5.1.4': 'Nonbonding Orbitals and Other Factors',
  '5.2': 'Homonuclear Diatomic Molecules',
  '5.2.2': 'Orbital Mixing',
  '5.2.3': 'Diatomic Molecules of the First and Second Periods',
  '5.3': 'Heteronuclear Diatomic Molecules',
  '5.3.1': 'Orbital ionization energies',
  '5.3.2': 'Polar bonds',
  '5.4': 'Larger (Polyatomic) Molecules',
  '5.4.2': 'Carbon Dioxide',
  '5.4.3': 'H₂O',
  '5.4.4': 'NH₃',
  '5.4.6': 'BF₃',
  '7.1': 'Molecular Orbitals and Band Structure',
  '7.2': 'Formulas and Structures of Solids',
  '7.3': 'Superconductivity',
  '7.4': 'Bonding in Ionic Crystals',
  '7.5': 'Imperfections in Solids',
  '7.7': 'Thermodynamics of Ionic Crystal Formation',
  '8.1': 'What are the main group elements and why should anyone care about them?',
  '8.2': 'General Trends in Main Group Chemistry',
  '8.3': 'Group 1, The Alkali Metals',
  '8.4': 'Hydrogen',
  '8.5': 'Group 2, The Alkaline Earth Metals',
  '8.6': 'Group 13 (and a note on the post-transition metals)',
  '8.7': 'Group 14',
  '8.8': 'Group 15',
  '8.10': 'Group 16',
  '8.12': 'Group 17 (The Halogens)',
  '8.14': 'The Noble Gases',
  '9.3': 'Nomenclature and Ligands',
  '9.4': 'Isomerism',
  '9.5': 'Coordination Numbers and Structures',
  '9.6': 'Coordination Frameworks',
  '10.1': 'Evidence for Electronic Structures',
  '10.1.2': 'Magnetic Susceptibility',
  '10.2': 'Bonding Theories',
  '10.2.1': 'Crystal Field Theory',
  '10.3': 'Ligand Field Theory',
  '10.3.2': 'Orbital Splitting and Electron Spin',
  '10.3.3': 'Ligand Field Stabilization Energy',
  '10.3.4': 'Tetrahedral Complexes',
  '10.3.5': 'Square-Planar Complexes',
  '10.4.4': 'The Spectrochemical Series',
  '10.5': 'The Jahn-Teller Effect',
  '11.1': 'Absorption of Light',
  '11.2': 'Quantum Numbers of Multielectron Atoms',
  '11.2.1': 'Finding Microstates and Term Symbols',
  '11.3': 'Electronic Spectra of Coordination Compounds',
  '11.3.1': 'Selection Rules',
  '11.3.3': 'Tanabe-Sugano Diagrams',
  '11.3.5': 'Applications of Tanabe-Sugano Diagrams',
  '11.3.7': 'Charge-Transfer Spectra',
  '12.2': 'Substitutions Reactions',
  '12.2.2': 'Inert and Labile Complexes',
  '12.3': 'Kinetics Hint at the Reaction Mechanism',
  '12.3.1': 'Rate Law for Dissociative Mechanisms',
  '12.3.3': 'Rate Law for Associative Mechanisms',
  '12.3.5': 'Activation Parameters',
  '12.6': 'Substitutions in Square Planar Complexes',
  '12.7': 'The Trans Effect',
  '12.8': 'Redox Mechanisms',
  '12.8.1': 'Outer Sphere Electron Transfer',
  '12.8.2': 'Inner Sphere Electron Transfer',
  '13.2': 'Nomenclature, Ligands, and Classification',
  '13.3': 'Electron Counting in Organometallic Complexes',
  '13.3.1': 'The 18 Electron Rule',
  '13.4.1': 'Carbon Monoxide (Carbonyl Complexes)',
  '13.5.2': 'Cyclic π systems',
  '14.1.1': 'Ligand Dissociation and Substitution',
  '14.1.2': 'Oxidative Addition',
  '14.1.3': 'Reductive Elimination',
  '14.2.2': 'CO Insertions (Alkyl Migration)',
  '14.2.4': 'β-Elimination Reactions',
  '14.3.2': 'Hydroformylation',
  '14.3.3': 'Monsanto Acetic Acid Process',
  '14.3.6': 'Olefin Metathesis',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'inor-u1-1-1': { s: ['4.1', '4.2', '4.2.1', '4.2.2'] },
  'inor-u1-1-2': { s: ['4.3', '4.3.1', '4.3.2', '4.3.3', '4.4', '4.4.1', '4.4.2'] },
  'inor-u2-2-1': { s: ['5.1', '5.1.1', '5.1.2', '5.1.4', '5.2', '5.2.2', '5.2.3', '5.3', '5.3.1', '5.3.2'] },
  'inor-u2-2-2': { s: ['5.4', '5.4.2', '5.4.3', '5.4.4', '5.4.6'] },
  'inor-u3-3-1': { s: ['9.3', '9.4', '9.5', '9.6'] },
  'inor-u3-3-2': {
    s: ['10.2', '10.2.1', '10.3', '10.3.2', '10.3.3', '10.3.4', '10.3.5', '10.4.4', '10.5', '10.1', '10.1.2'],
    note: 'The spin-only magnetic moment formula μ = √(n(n+2)) is not named in a section title; it is used inside the section on magnetic susceptibility cited here, and is derived in this topic from the spin angular momentum rather than taken from the source.',
  },
  'inor-u3-3-3': { s: ['11.1', '11.2', '11.2.1', '11.3', '11.3.1', '11.3.3', '11.3.5', '11.3.7'] },
  'inor-u3-3-4': { s: ['12.2', '12.2.2', '12.3', '12.3.1', '12.3.3', '12.3.5', '12.6', '12.7', '12.8', '12.8.1', '12.8.2'] },
  'inor-u4-4-1': { s: ['8.1', '8.2', '8.3', '8.5'] },
  'inor-u4-4-2': { s: ['8.4', '8.6', '8.7', '8.8', '8.10', '8.12', '8.14'] },
  'inor-u5-5-1': { s: ['13.2', '13.3', '13.3.1', '13.4.1', '13.5.2'] },
  'inor-u5-5-2': { s: ['14.1.1', '14.1.2', '14.1.3', '14.2.2', '14.2.4', '14.3.2', '14.3.3', '14.3.6'] },
  'inor-u6-6-1': {
    s: ['7.2', '7.4', '7.7'],
    note: 'The radius-ratio rule is not named in a section title, and the Born–Landé equation is not named in a section title either; both are developed inside the sections on the structures of solids, on bonding in ionic crystals and on the thermodynamics of ionic crystal formation cited here, and the numbers in this topic are computed from first principles rather than taken from the source.',
  },
  'inor-u6-6-2': { s: ['7.1', '7.3', '7.5'] },
};

export function inorTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => ({
    id: `ref-inor-${id}-s${k.replace(/\./g, '-')}`,
    title: `${HA.title}, section ${k} “${S[k]}”`,
    author: HA.author,
    url: HA.url,
  }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withInorRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? inorTopicRefs(s.id) }));

import type { NoteSpec } from './build';
import type { Reference } from '../../../domain/types';

/**
 * Sources for the Biochemistry topics.
 *
 * One book: “Fundamentals of Biochemistry” by Henry Jakubowski and
 * Patricia Flatt, on LibreTexts. LICENCE CONFLICT, recorded rather than
 * smoothed over: the book's own front page states that it is “shared
 * under a CC BY-NC-SA 4.0 license”, with the tags license:ccbyncsa and
 * licenseversion:40, while its unit pages (Unit I and Unit II) state
 * “shared under a CC BY-SA 4.0 license”. The more restrictive
 * declaration, CC BY-NC-SA 4.0, is the one followed here.
 *
 * The book's chapter pages do render their numbered section lists to a
 * fetch, so citation is at section level and every title below was read
 * verbatim from those pages on 2026-12-12.
 */
const JF = {
  title: 'Fundamentals of Biochemistry',
  author: 'Henry Jakubowski and Patricia Flatt (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)',
  url: 'https://bio.libretexts.org/Bookshelves/Biochemistry/Fundamentals_of_Biochemistry_(Jakubowski_and_Flatt)',
};

/** Section titles, verbatim from the book's chapter pages (read 2026-12-12). */
const S: Record<string, string> = {
  '3.1': 'Amino Acids and Peptides',
  '3.2': 'The Structure of Proteins- An Overview',
  '3.3': 'Protein Purification',
  '3.4': 'Analyses of Protein Structure',
  '4.1': 'Main Chain Conformations',
  '4.2': 'Secondary Structure and Loops',
  '4.3': 'Tertiary, Quaternary, and Symmetrical Structures',
  '4.4': 'Secondary Structural Motifs and Domains',
  '4.8': 'Protein Folding and Unfolding (Denaturation) - Dynamics',
  '4.9': 'Protein Stability - Thermodynamics',
  '4.12': 'Laboratory Determination of the Thermodynamic Parameters for Protein Denaturation',
  '6.1': 'How Enzymes Work',
  '6.2': 'Kinetics without Enzymes',
  '6.3': 'Kinetics with Enzymes',
  '6.4': 'Enzyme Inhibition',
  '6.5': 'Enzyme Reaction Mechanisms - Arrow Pushing',
  '6.6': 'Enzyme Reaction Mechanisms - Quantiative Analyses of Serine Protease Catalysis',
  '6.7': 'Enzymes and Protein Regulation',
  '6.9': 'Cofactors and Catalysis - A Little Help From My Friends',
  '7.1': 'Monosaccharides and Disaccharides',
  '7.2': 'Polysaccharides',
  '7.3': 'Glycoconjugates - Proteoglycans, Glycoproteins, Glycolipids and Cell Walls',
  '7.4': 'The Sugar Code and Lectin Decoding',
  '7.5': 'Working with Carbohydrates',
  '8.1': 'Nucleic Acids - Structure and Function',
  '8.2': 'Nucleic Acids - RNA Structure and Function',
  '8.3': 'Nucleic Acids - Comparison of DNA and RNA',
  '8.4': 'Chromosomes and Chromatin',
  '9.1': 'DNA Isolation, Sequencing, and Synthesis',
  '9.2': 'Bioinformatics',
  '9.3': 'Cloning and Recombinant Expression',
  '9.4': 'DNA Microarrays',
  '10.1': 'Introduction to lipids',
  '10.2': 'Lipids Aggregates in Water - Micelles and Liposomes',
  '10.3': 'Membrane Bilayer and Monolayer Assemblies - Structures and Dynamics',
  '10.4': 'Working with Lipids',
  '12.1': 'Biochemical Reactions and Energy Changes',
  '12.2': 'Phosphoryl Group Transfers and ATP',
  '12.3': 'The Chemistry and Biochemistry of Dioxygen',
  '12.4': 'Biological Oxidation-Reduction Reactions',
  '13.1': 'Glycolysis',
  '13.2': 'Fates of Pyruvate under Anaerobic Conditions- Fermentation',
  '13.3': 'Gluconeogenesis',
  '13.4': 'Pentose Phosphate Pathway of Glucose Oxidation',
  '14.1': 'Regulation of Metabolic Pathways',
  '14.2': 'Basic Principles of Metabolic Control Analysis (MCA)',
  '14.3': 'The Flux Control Coefficient',
  '14.4': 'Concentration Control and Elasticity Coefficients',
  '14.5': 'Metabolism and Signaling: The Steady State, Adaptation and Homeostasis',
  '15.1': 'Insulin Signaling in the Liver',
  '15.2': 'Glycogenesis',
  '15.3': 'Glycogenolysis and its Regulation by Glucagon and Epinephrine Signaling',
  '15.4': 'Regulation of Glycolysis',
  '15.5': 'Regulation of Gluconeogenesis',
  '16.1': 'Production of Acetyl-CoA (Activated Acetate)',
  '16.2': 'Reactions of the Citric Acid Cycle',
  '16.3': 'Regulation of the Citric Acid Cycle',
  '16.4': 'Variants of the Citric Acid Cycle',
  '19.1': 'Electron-Transfer Reactions in Mitochondria',
  '19.2': 'ATP Synthesis',
  '19.3': 'Regulation of Oxidative Phosphorylation',
  '20.1': 'Light Absorption in Photosynthesis - An Overview',
  '20.3': 'Plant Electron Transport and ATP Synthesis',
  '20.4': 'CO₂ uptake - Calvin Cycle and C3 organisms',
  '20.5': 'CO2 uptake - C4 and CAM Pathways',
  '20.6': 'Biosynthesis of Starch, Sucrose and Cellulose',
};

/**
 * Which sections each topic rests on, and where the source does not name
 * the topic's subject in a section title.
 */
const MAP: Record<string, { s: string[]; note?: string }> = {
  'bioc-u1-1-1': { s: ['3.1', '3.2'] },
  'bioc-u1-1-2': { s: ['4.1', '4.2', '4.3', '4.4', '4.8', '4.9', '4.12'] },
  'bioc-u2-2-1': { s: ['6.1', '6.2', '6.3'] },
  'bioc-u2-2-2': { s: ['6.4', '6.5', '6.6', '6.7', '6.9'] },
  'bioc-u3-3-1': { s: ['7.1', '7.2', '7.3', '7.4', '7.5'] },
  'bioc-u3-3-2': { s: ['10.1', '10.2', '10.3', '10.4'] },
  'bioc-u4-4-1': {
    s: ['8.1', '8.2', '8.3', '8.4'],
    note: 'The nearest-neighbour melting model is not named in a section title; the sections cited here cover helix structure, stability and the comparison of DNA with RNA, and the melting temperatures in this topic are computed from published nearest-neighbour parameters in the verification script rather than taken from the source.',
  },
  'bioc-u4-4-2': { s: ['9.1', '9.2', '9.3', '9.4'] },
  'bioc-u5-5-1': { s: ['12.1', '12.2'] },
  'bioc-u5-5-2': { s: ['12.3', '12.4'] },
  'bioc-u6-6-1': { s: ['13.1', '13.2', '13.3', '13.4'] },
  'bioc-u6-6-2': { s: ['16.1', '16.2', '16.3', '16.4'] },
  'bioc-u7-7-1': {
    s: ['19.1', '19.2', '19.3'],
    note: 'The proton-to-ATP stoichiometry that fixes the ATP yield per glucose is not named in a section title; the sections cited here cover electron transfer, ATP synthesis and its regulation, and the yields in this topic are computed from the stated stoichiometry in the verification script rather than taken from the source.',
  },
  'bioc-u7-7-2': { s: ['20.1', '20.3', '20.4', '20.5', '20.6'] },
  'bioc-u8-8-1': { s: ['14.1', '14.2', '14.3', '14.4', '14.5'] },
  'bioc-u8-8-2': { s: ['15.1', '15.2', '15.3', '15.4', '15.5'] },
};

export function biocTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => ({
    id: `ref-bioc-${id}-s${k.replace(/\./g, '-')}`,
    title: `${JF.title}, section ${k} “${S[k]}”`,
    author: JF.author,
    url: JF.url,
  }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withBiocRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? biocTopicRefs(s.id) }));

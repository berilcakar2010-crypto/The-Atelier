import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every General Biology topic: OpenStax “Biology 2e” by Mary
 * Ann Clark, Matthew Douglas and Jung Choi (Creative Commons
 * Attribution-NonCommercial-ShareAlike 4.0, as its preface states), cited by
 * numbered section. Section titles were read from each chapter’s outline on
 * openstax.org; the chapter pages show only “Introduction” as a heading, so
 * chapter titles are not given. Topics whose subject is not named in a
 * section title say so in a note.
 * The report is docs/verification/general-biology.md.
 */

const OS = { title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax)', url: 'https://openstax.org/books/biology-2e/pages/preface' };

const S: Record<string, string> = {
  '1.1': 'The Science of Biology', '1.2': 'Themes and Concepts of Biology',
  '2.1': 'Atoms, Isotopes, Ions, and Molecules: The Building Blocks', '2.2': 'Water', '2.3': 'Carbon',
  '3.1': 'Synthesis of Biological Macromolecules', '3.2': 'Carbohydrates', '3.3': 'Lipids', '3.4': 'Proteins', '3.5': 'Nucleic Acids',
  '4.1': 'Studying Cells', '4.2': 'Prokaryotic Cells', '4.3': 'Eukaryotic Cells',
  '5.1': 'Components and Structure', '5.2': 'Passive Transport', '5.3': 'Active Transport', '5.4': 'Bulk Transport',
  '6.1': 'Energy and Metabolism', '6.2': 'Potential, Kinetic, Free, and Activation Energy', '6.4': 'ATP: Adenosine Triphosphate', '6.5': 'Enzymes',
  '7.2': 'Glycolysis', '7.4': 'Oxidative Phosphorylation', '7.5': 'Metabolism without Oxygen',
  '8.1': 'Overview of Photosynthesis', '8.2': 'The Light-Dependent Reactions of Photosynthesis', '8.3': 'Using Light Energy to Make Organic Molecules',
  '12.1': 'Mendel’s Experiments and the Laws of Probability', '12.3': 'Laws of Inheritance',
  '14.2': 'DNA Structure and Sequencing', '14.3': 'Basics of DNA Replication', '15.1': 'The Genetic Code', '15.5': 'Ribosomes and Protein Synthesis',
  '18.1': 'Understanding Evolution', '18.2': 'Formation of New Species', '18.3': 'Reconnection and Speciation Rates',
  '19.1': 'Population Evolution', '19.2': 'Population Genetics', '19.3': 'Adaptive Evolution',
  '30.1': 'The Plant Body', '30.5': 'Transport of Water and Solutes in Plants',
  '33.1': 'Animal Form and Function', '33.2': 'Animal Primary Tissues', '33.3': 'Homeostasis',
  '45.1': 'Population Demography', '45.3': 'Environmental Limits to Population Growth', '45.4': 'Population Dynamics and Regulation',
  '46.1': 'Ecology of Ecosystems', '46.2': 'Energy Flow through Ecosystems', '46.3': 'Biogeochemical Cycles',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'gbio-u1-1-1': { s: ['1.1'], note: 'Experimental statistics (standard error, chi-square) are not named in a section title; this section treats the scientific method.' },
  'gbio-u1-1-2': { s: ['1.2'], note: 'Scale and surface-to-volume ratios are not named in a section title; this section treats levels of organisation.' },
  'gbio-u2-2-1': { s: ['2.1', '2.2', '2.3'] },
  'gbio-u2-2-2': { s: ['3.1', '3.2', '3.3', '3.4', '3.5'] },
  'gbio-u3-3-1': { s: ['4.1', '4.2', '4.3'] },
  'gbio-u3-3-2': { s: ['5.1', '5.2', '5.3', '5.4'] },
  'gbio-u4-4-1': { s: ['6.1', '6.2', '6.4', '6.5'] },
  'gbio-u4-4-2': { s: ['7.2', '7.4', '7.5', '8.1', '8.2', '8.3'] },
  'gbio-u5-5-1': { s: ['12.1', '12.3'] },
  'gbio-u5-5-2': { s: ['14.2', '14.3', '15.1', '15.5'] },
  'gbio-u6-6-1': { s: ['19.1', '19.2', '19.3'] },
  'gbio-u6-6-2': { s: ['18.1', '18.2', '18.3'], note: 'Molecular clocks and tree counting are not named in a section title; these sections treat evolution and speciation.' },
  'gbio-u7-7-1': { s: ['30.1', '30.5'] },
  'gbio-u7-7-2': { s: ['33.1', '33.2', '33.3'], note: 'Metabolic scaling is not named in a section title; these sections treat animal form and homeostasis.' },
  'gbio-u8-8-1': { s: ['45.1', '45.3', '45.4'] },
  'gbio-u8-8-2': { s: ['46.1', '46.2', '46.3'] },
};

export function gbioTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k, i) => ({ id: `ref-gbio-${id}-${i}`, title: `${OS.title}, section ${k} “${S[k]}”`, author: OS.author, url: OS.url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withGbioRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? gbioTopicRefs(s.id) }));

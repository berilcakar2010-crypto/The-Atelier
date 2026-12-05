import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Microbiology topic: OpenStax “Microbiology” by Nina
 * Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M.
 * Forster (Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as
 * its preface states), cited by numbered section. Section titles were read
 * from each chapter's outline page on openstax.org; those pages show only
 * “Introduction” as a chapter heading, so chapter titles are taken from the
 * preface's brief table of contents and are not repeated here. Topics whose
 * subject is not named in a section title say so in a note.
 * The report is docs/verification/microbiology.md.
 */

const OS = { title: 'Microbiology', author: 'Nina Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M. Forster (OpenStax)', url: 'https://openstax.org/books/microbiology/pages/preface' };

const S: Record<string, string> = {
  '2.1': 'The Properties of Light', '2.3': 'Instruments of Microscopy', '2.4': 'Staining Microscopic Specimens',
  '3.3': 'Unique Characteristics of Prokaryotic Cells', '3.4': 'Unique Characteristics of Eukaryotic Cells',
  '4.1': 'Prokaryote Habitats, Relationships, and Microbiomes', '4.6': 'Archaea',
  '6.1': 'Viruses', '6.2': 'The Viral Life Cycle', '6.3': 'Isolation, Culture, and Identification of Viruses',
  '8.1': 'Energy, Matter, and Enzymes', '8.2': 'Catabolism of Carbohydrates', '8.3': 'Cellular Respiration', '8.4': 'Fermentation', '8.7': 'Biogeochemical Cycles',
  '9.1': 'How Microbes Grow', '9.6': 'Media Used for Bacterial Growth',
  '11.5': 'Mutations', '11.6': 'How Asexual Prokaryotes Achieve Genetic Diversity',
  '12.1': 'Microbes and the Tools of Genetic Engineering',
  '13.1': 'Controlling Microbial Growth', '13.2': 'Using Physical Methods to Control Microorganisms', '13.4': 'Testing the Effectiveness of Antiseptics and Disinfectants',
  '14.2': 'Fundamentals of Antimicrobial Chemotherapy', '14.3': 'Mechanisms of Antibacterial Drugs', '14.5': 'Drug Resistance', '14.6': 'Testing the Effectiveness of Antimicrobials',
  '15.1': 'Characteristics of Infectious Disease', '15.2': 'How Pathogens Cause Disease', '15.3': 'Virulence Factors of Bacterial and Viral Pathogens',
  '16.1': 'The Language of Epidemiologists', '16.2': 'Tracking Infectious Diseases', '16.3': 'Modes of Disease Transmission',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'micro-u1-1-1': { s: ['3.3', '3.4'] },
  'micro-u1-1-2': { s: ['2.1', '2.3', '2.4'] },
  'micro-u2-2-1': { s: ['9.1', '9.6'] },
  'micro-u2-2-2': { s: ['13.1', '13.2', '13.4'] },
  'micro-u3-3-1': { s: ['8.3', '8.4'] },
  'micro-u3-3-2': { s: ['8.1', '8.2'], note: 'Growth yield per mole of substrate is not named in a section title; these sections cover the energetics and the catabolism behind it.' },
  'micro-u4-4-1': { s: ['11.5'] },
  'micro-u4-4-2': { s: ['11.6', '12.1'] },
  'micro-u5-5-1': { s: ['6.1', '6.2'] },
  'micro-u5-5-2': { s: ['6.3'] },
  'micro-u6-6-1': { s: ['15.1', '15.2', '15.3'] },
  'micro-u6-6-2': { s: ['16.1', '16.2', '16.3'] },
  'micro-u6-6-3': { s: ['14.2', '14.3', '14.5', '14.6'] },
  'micro-u7-7-1': { s: ['4.1', '4.6'] },
  'micro-u7-7-2': { s: ['8.7'] },
};

export function microTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => ({ id: `ref-micro-${id}-s${k}`, title: `${OS.title}, section ${k} “${S[k]}”`, author: OS.author, url: OS.url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withMicroRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? microTopicRefs(s.id) }));

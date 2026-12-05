import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Structural Biology topic, cited by numbered section:
 *
 * - FOB: Henry Jakubowski and Patricia Flatt, “Fundamentals of
 *   Biochemistry”, LibreTexts. The book-level page states CC BY-NC-SA
 *   4.0; its Unit I page states CC BY-SA 4.0 and the individual chapter
 *   pages declare no licence, so the book-level licence is the one
 *   followed and the conflict is disclosed in the report.
 * - PM: Pavan M. V. Raja and Andrew R. Barron, “Physical Methods in
 *   Chemistry and Nano Science”, LibreTexts, CC BY 4.0.
 *
 * Section titles were read from each chapter's page on libretexts.org.
 * Topics whose subject is not named in a section title say so in a note.
 * The report is docs/verification/structural-biology.md.
 */

const FOB = { title: 'Fundamentals of Biochemistry', author: 'Henry Jakubowski and Patricia Flatt (LibreTexts)', url: 'https://bio.libretexts.org/Bookshelves/Biochemistry/Fundamentals_of_Biochemistry_%28Jakubowski_and_Flatt%29' };
const PM = { title: 'Physical Methods in Chemistry and Nano Science', author: 'Pavan M. V. Raja and Andrew R. Barron (LibreTexts)', url: 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Book:_Physical_Methods_in_Chemistry_and_Nano_Science_(Barron)' };

const S: Record<string, { b: typeof FOB; t: string }> = {
  '3.2': { b: FOB, t: 'The Structure of Proteins- An Overview' },
  '3.4': { b: FOB, t: 'Analyses of Protein Structure' },
  '4.1': { b: FOB, t: 'Main Chain Conformations' },
  '4.2': { b: FOB, t: 'Secondary Structure and Loops' },
  '4.3': { b: FOB, t: 'Tertiary, Quaternary, and Symmetrical Structures' },
  '4.4': { b: FOB, t: 'Secondary Structural Motifs and Domains' },
  '4.8': { b: FOB, t: 'Protein Folding and Unfolding (Denaturation) - Dynamics' },
  '4.9': { b: FOB, t: 'Protein Stability - Thermodynamics' },
  '4.13': { b: FOB, t: 'Predicting Structure and Function of Biomolecules Through Natural Language Processing Tools' },
  '4.14': { b: FOB, t: 'Predicting Structure from Sequence and Sequence from Structure/Function' },
  'PM4.7': { b: PM, t: 'NMR Spectroscopy' },
  'PM7.1': { b: PM, t: 'Crystal Structure' },
  'PM7.3': { b: PM, t: 'X-ray Crystallography' },
  'PM8.2': { b: PM, t: 'Transmission Electron Microscopy' },
};

const NUM = (k: string) => (k.startsWith('PM') ? k.slice(2) : k);

const MAP: Record<string, { s: string[]; note?: string }> = {
  'strb-u1-1-1': { s: ['3.2', '4.1', '4.2'] },
  'strb-u1-1-2': { s: ['4.2', '4.3', '4.4', '4.8', '4.9'] },
  'strb-u2-2-1': { s: ['PM7.1', 'PM7.3'] },
  'strb-u2-2-2': { s: ['PM7.3', '3.4'], note: 'The phase problem, R-factors and B-factors are not named in a section title; these sections cover the crystallographic method and the analysis of protein structure that rests on it.' },
  'strb-u3-3-1': { s: ['PM4.7'] },
  'strb-u3-3-2': { s: ['PM4.7', '3.4'], note: 'The nuclear Overhauser effect and distance restraints are not named in a section title; these sections cover the spectroscopy and the structural analysis they belong to.' },
  'strb-u4-4-1': { s: ['PM8.2'], note: 'Cryo-electron microscopy and the contrast transfer function are not named in a section title; this section covers transmission electron microscopy, the technique they belong to.' },
  'strb-u4-4-2': { s: ['PM8.2', '3.4'], note: 'Single-particle averaging is not named in a section title; these sections cover transmission electron microscopy and the analysis of protein structure.' },
  'strb-u5-5-1': { s: ['4.14'] },
  'strb-u5-5-2': { s: ['4.13', '4.14'] },
};

export function strbTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => {
    const e = S[k];
    return { id: `ref-strb-${id}-s${k}`, title: `${e.b.title}, section ${NUM(k)} “${e.t}”`, author: e.b.author, url: e.b.url };
  });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withStrbRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? strbTopicRefs(s.id) }));

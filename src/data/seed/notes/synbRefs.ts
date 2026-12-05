import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Synthetic Biology topic.
 *
 * - CB: Manolis Kellis et al., “Computational Biology: Genomes,
 *   Networks, and Evolution”, MIT OpenCourseWare on LibreTexts. The
 *   book-level page states CC BY-NC-SA 4.0; its chapter pages declare no
 *   licence, so the book-level licence is the one followed and the gap is
 *   disclosed in the report. Cited by numbered chapter, except inside
 *   chapter 25 where the four section titles are used.
 * - MB: OpenStax “Microbiology”, CC BY-NC-SA 4.0, cited by numbered
 *   section.
 * - B2: OpenStax “Biology 2e”, CC BY-NC-SA 4.0, cited by numbered
 *   section.
 *
 * Every title was read from the book's own pages. Topics whose subject is
 * not named in a chapter or section title say so in a note.
 * The report is docs/verification/synthetic-biology.md.
 */

const CB = { title: 'Computational Biology: Genomes, Networks, and Evolution', author: 'Manolis Kellis et al. (MIT OpenCourseWare, on LibreTexts)', url: 'https://bio.libretexts.org/Bookshelves/Computational_Biology/Book%3A_Computational_Biology_-_Genomes_Networks_and_Evolution_(Kellis_et_al.)' };
const MB = { title: 'Microbiology', author: 'Nina Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M. Forster (OpenStax)', url: 'https://openstax.org/books/microbiology/pages/preface' };
const B2 = { title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax)', url: 'https://openstax.org/books/biology-2e/pages/preface' };

/** `k` is the citation key; `w` is the word used in the citation, `n` the number shown. */
const S: Record<string, { b: typeof CB; t: string; w: 'chapter' | 'section'; n: string }> = {
  'CB20': { b: CB, t: 'Networks I- Inference, Structure, Spectral Methods', w: 'chapter', n: '20' },
  'CB21': { b: CB, t: 'Regulatory Networks- Inference, Analysis, Application', w: 'chapter', n: '21' },
  'CB23': { b: CB, t: 'Introduction to Steady State Metabolic Modeling', w: 'chapter', n: '23' },
  'CB32': { b: CB, t: 'Personal Genomes, Synthetic Genomes, Computing in C vs. Si', w: 'chapter', n: '32' },
  'CB35': { b: CB, t: 'Genome Editing', w: 'chapter', n: '35' },
  'CB25.1': { b: CB, t: 'Introduction to Synthetic Biology', w: 'section', n: '25.1' },
  'CB25.2': { b: CB, t: 'Current Research Directions', w: 'section', n: '25.2' },
  'CB25.3': { b: CB, t: 'Tools and Techniques', w: 'section', n: '25.3' },
  'MB12.1': { b: MB, t: 'Microbes and the Tools of Genetic Engineering', w: 'section', n: '12.1' },
  'MB12.3': { b: MB, t: 'Whole Genome Methods and Pharmaceutical Applications of Genetic Engineering', w: 'section', n: '12.3' },
  'MB13.1': { b: MB, t: 'Controlling Microbial Growth', w: 'section', n: '13.1' },
  'B216.2': { b: B2, t: 'Prokaryotic Gene Regulation', w: 'section', n: '16.2' },
  'B217.1': { b: B2, t: 'Biotechnology', w: 'section', n: '17.1' },
  'B217.4': { b: B2, t: 'Applying Genomics', w: 'section', n: '17.4' },
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'synb-u1-1-1': { s: ['CB25.1', 'CB25.3', 'MB12.1', 'B217.1'] },
  'synb-u1-1-2': { s: ['B216.2', 'CB21'], note: 'Promoter strength and ribosome binding sites are not named in a chapter or section title; these cover prokaryotic gene regulation and the analysis of regulatory networks the quantities belong to.' },
  'synb-u2-2-1': { s: ['CB25.1', 'CB20', 'B216.2'], note: 'Hill functions and the toggle switch are not named in a chapter or section title; these cover synthetic biology, network structure and prokaryotic repression, which the circuit is built from.' },
  'synb-u2-2-2': { s: ['CB25.2', 'CB21'], note: 'The repressilator is not named in a chapter or section title; these cover current directions in synthetic biology and the analysis of regulatory networks.' },
  'synb-u2-2-3': { s: ['CB25.2', 'CB20'], note: 'Transcriptional bursting and genetic logic gates are not named in a chapter or section title; these cover current directions in synthetic biology and network inference and structure.' },
  'synb-u3-3-1': { s: ['CB23'] },
  'synb-u3-3-2': { s: ['CB23', 'MB12.3'], note: 'Titre and productivity are not named in a chapter or section title; these cover steady-state metabolic modelling and the pharmaceutical applications of genetic engineering.' },
  'synb-u4-4-1': { s: ['MB13.1', 'CB35'], note: 'Biocontainment and kill switches are not named in a chapter or section title; these cover the control of microbial growth and genome editing, the techniques they are built from.' },
  'synb-u4-4-2': { s: ['CB32', 'B217.4', 'CB25.2'], note: 'Dual use and sequence screening are not named in a chapter or section title; these cover synthetic genomes, the application of genomics and current directions in synthetic biology.' },
};

export function synbTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => {
    const e = S[k];
    return { id: `ref-synb-${id}-s${k}`, title: `${e.b.title}, ${e.w} ${e.n} “${e.t}”`, author: e.b.author, url: e.b.url };
  });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withSynbRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? synbTopicRefs(s.id) }));

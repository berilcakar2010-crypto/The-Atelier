import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Genetics & Genomics topic: OpenStax “Biology 2e” by Mary
 * Ann Clark, Matthew Douglas and Jung Choi (Creative Commons
 * Attribution-NonCommercial-ShareAlike 4.0, as its preface states), cited by
 * numbered section. Section titles were read from the chapter outlines and
 * summary pages on openstax.org; those pages do not show chapter titles, so
 * none are given. Topics whose subject is not named in a section title say so
 * in a note.
 * The report is docs/verification/genetics-genomics.md.
 */

const OS = { title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax)', url: 'https://openstax.org/books/biology-2e/pages/preface' };

const S: Record<string, string> = {
  '12.1': 'Mendel’s Experiments and the Laws of Probability', '12.3': 'Laws of Inheritance',
  '13.1': 'Chromosomal Theory and Genetic Linkage', '13.2': 'Chromosomal Basis of Inherited Disorders',
  '17.1': 'Biotechnology', '17.2': 'Mapping Genomes', '17.3': 'Whole-Genome Sequencing', '17.4': 'Applying Genomics', '17.5': 'Genomics and Proteomics',
  '19.1': 'Population Evolution', '19.2': 'Population Genetics', '19.3': 'Adaptive Evolution',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'ggen-u1-1-1': { s: ['12.1'] },
  'ggen-u1-1-2': { s: ['12.1', '12.3'] },
  'ggen-u2-2-1': { s: ['13.1'], note: 'Sex linkage is treated in the chapter’s other sections; this section covers the chromosomal theory and linkage.' },
  'ggen-u2-2-2': { s: ['13.1'] },
  'ggen-u2-2-3': { s: ['13.1', '13.2'] },
  'ggen-u3-3-1': { s: ['12.3'], note: 'Polygenic traits are not named in a section title; this section treats the laws of inheritance and their extensions.' },
  'ggen-u3-3-2': { s: ['19.1'], note: 'Heritability and the breeder’s equation are not named in a section title; this section treats variation in populations.' },
  'ggen-u4-4-1': { s: ['19.1', '19.2'] },
  'ggen-u4-4-2': { s: ['19.2', '19.3'] },
  'ggen-u5-5-1': { s: ['17.2'], note: 'Genome size and the C-value paradox are not named in a section title; this section treats genome mapping.' },
  'ggen-u5-5-2': { s: ['17.2', '17.5'], note: 'Gene families and transposons are not named in a section title; these sections treat genome mapping and genomics.' },
  'ggen-u6-6-1': { s: ['17.3'] },
  'ggen-u6-6-2': { s: ['17.5'] },
  'ggen-u6-6-3': { s: ['17.3', '17.4'] },
  'ggen-u7-7-1': { s: ['17.1'], note: 'CRISPR–Cas9 is not named in a section title; this section treats biotechnology methods.' },
  'ggen-u7-7-2': { s: ['17.1'], note: 'Editing outcomes and gene drives go beyond the source; this section treats biotechnology methods.' },
};

export function ggenTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k, i) => ({ id: `ref-ggen-${id}-${i}`, title: `${OS.title}, section ${k} “${S[k]}”`, author: OS.author, url: OS.url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withGgenRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? ggenTopicRefs(s.id) }));

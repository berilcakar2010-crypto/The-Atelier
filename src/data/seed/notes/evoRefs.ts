import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Evolutionary Biology topic.
 *
 * B2: OpenStax “Biology 2e”, whose preface states CC BY-NC-SA 4.0.
 * Cited by numbered section. The section titles of chapters 18 and 19
 * were verified for the General Biology course and are repeated here
 * from src/data/seed/notes/gbioRefs.ts; those of chapters 20 and 29 were
 * read from the book's own chapter-summary pages on 2026-12-05.
 *
 * Biology 2e is a general introductory text, so much of the quantitative
 * material of a dedicated evolution course — the breeder's equation,
 * effective population size, independent contrasts, cline widths, tree
 * counting, the Jukes–Cantor correction, radiometric arithmetic,
 * diversification rates and encephalization — is not named in any
 * section title. Topics in that position say so in a note, and the
 * report explains the limitation.
 */

const B2 = {
  title: 'Biology 2e',
  author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax)',
  url: 'https://openstax.org/books/biology-2e/pages/preface',
};

const S: Record<string, string> = {
  '18.1': 'Understanding Evolution',
  '18.2': 'Formation of New Species',
  '18.3': 'Reconnection and Speciation Rates',
  '19.1': 'Population Evolution',
  '19.2': 'Population Genetics',
  '19.3': 'Adaptive Evolution',
  '20.1': 'Organizing Life on Earth',
  '20.2': 'Determining Evolutionary Relationships',
  '20.3': 'Perspectives on the Phylogenetic Tree',
  '29.7': 'The Evolution of Primates',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'evo-u1-1-1': { s: ['19.3', '19.1'], note: 'Heritability and the breeder’s equation are not named in a section title; these sections cover adaptive evolution and the population as the unit that evolves.' },
  'evo-u1-1-2': { s: ['19.2', '19.3'], note: 'Selection coefficients and sweep times are not named in a section title; these sections cover population genetics and adaptive evolution, where the quantities belong.' },
  'evo-u2-2-1': { s: ['19.1', '19.2'] },
  'evo-u2-2-2': { s: ['19.2'], note: 'Effective population size and the decay of heterozygosity are not named in a section title; this is the book’s population-genetics section, which treats drift and gene flow.' },
  'evo-u3-3-1': { s: ['18.1', '20.2'], note: 'The comparative method and independent contrasts are not named in a section title; these sections cover the evidence for evolution and how relationships are determined, which the method rests on.' },
  'evo-u3-3-2': { s: ['19.3'], note: 'Trade-offs, the Bateman gradient and the opportunity for selection are not named in a section title; this section covers adaptive evolution including sexual selection.' },
  'evo-u4-4-1': { s: ['18.2'] },
  'evo-u4-4-2': { s: ['18.3', '18.2'] },
  'evo-u5-5-1': { s: ['20.1', '20.2'] },
  'evo-u5-5-2': { s: ['20.2', '20.3'], note: 'Molecular clocks and the Jukes–Cantor correction are not named in a section title; these sections cover how relationships are determined and the limits of the tree.' },
  'evo-u6-6-1': { s: ['18.1', '20.3'], note: 'Radiometric dating and preservation bias are not named in a section title; these sections cover the evidence for evolution and the limits of what a tree can record.' },
  'evo-u6-6-2': { s: ['18.3', '20.3'], note: 'Mass extinction and diversification rates are not named in a section title; these sections cover speciation rates and perspectives on the tree of life.' },
  'evo-u7-7-1': { s: ['29.7'], note: 'Encephalization and the hominin record in detail are not named in a section title; this is the book’s section on primate evolution.' },
  'evo-u7-7-2': { s: ['29.7', '19.2'], note: 'Admixture, introgression and selective sweeps are not named in a section title; these sections cover primate evolution and population genetics.' },
};

export function evoTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => ({
    id: `ref-evo-${id}-s${k}`,
    title: `${B2.title}, section ${k} “${S[k]}”`,
    author: B2.author,
    url: B2.url,
  }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withEvoRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? evoTopicRefs(s.id) }));

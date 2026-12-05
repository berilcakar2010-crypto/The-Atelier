import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Molecular Biology topic: OpenStax “Biology 2e” by Mary
 * Ann Clark, Matthew Douglas and Jung Choi (Creative Commons
 * Attribution-NonCommercial-ShareAlike 4.0, as its preface states), cited by
 * numbered section. Section titles were read from the chapter summary pages
 * on openstax.org (chapters 14, 16 and 17) and the chapter 15 outline; those
 * pages do not show chapter titles, so none are given. Topics whose subject
 * is not named in a section title say so in a note.
 * The report is docs/verification/molecular-biology.md.
 */

const OS = { title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax)', url: 'https://openstax.org/books/biology-2e/pages/preface' };

const S: Record<string, string> = {
  '14.2': 'DNA Structure and Sequencing', '14.3': 'Basics of DNA Replication', '14.4': 'DNA Replication in Prokaryotes',
  '14.5': 'DNA Replication in Eukaryotes', '14.6': 'DNA Repair',
  '15.1': 'The Genetic Code', '15.2': 'Prokaryotic Transcription', '15.3': 'Eukaryotic Transcription',
  '15.4': 'RNA Processing in Eukaryotes', '15.5': 'Ribosomes and Protein Synthesis',
  '16.1': 'Regulation of Gene Expression', '16.2': 'Prokaryotic Gene Regulation', '16.3': 'Eukaryotic Epigenetic Gene Regulation',
  '16.5': 'Eukaryotic Post-transcriptional Gene Regulation', '16.7': 'Cancer and Gene Regulation', '16.6': 'Eukaryotic Translational and Post-translational Gene Regulation',
  '17.1': 'Biotechnology', '17.3': 'Whole-Genome Sequencing',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'molb-u1-1-1': { s: ['14.2'] },
  'molb-u1-1-2': { s: ['14.3', '14.4', '14.5'] },
  'molb-u2-2-1': { s: ['14.6'] },
  'molb-u2-2-2': { s: ['14.6'], note: 'Homologous recombination and genetic mapping are not named in a section title; this section treats DNA repair.' },
  'molb-u3-3-1': { s: ['15.2'] },
  'molb-u3-3-2': { s: ['15.3'], note: 'The telegraph model of bursting goes beyond the source and is not named in a section title.' },
  'molb-u4-4-1': { s: ['15.4'] },
  'molb-u4-4-2': { s: ['15.4'] },
  'molb-u5-5-1': { s: ['15.1'] },
  'molb-u5-5-2': { s: ['15.5'] },
  'molb-u6-6-1': { s: ['16.1', '16.2'] },
  'molb-u6-6-2': { s: ['16.2'], note: 'Attenuation and negative autoregulation are not named in a section title; this section treats prokaryotic gene regulation.' },
  'molb-u7-7-1': { s: ['16.3'] },
  'molb-u7-7-2': { s: ['16.5', '16.6'] },
  'molb-u7-7-3': { s: ['16.3', '16.7'] },
  'molb-u8-8-1': { s: ['17.1'], note: 'Quantitative PCR is not named in a section title; this section treats biotechnology methods.' },
  'molb-u8-8-2': { s: ['17.1', '17.3'] },
};

export function molbTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k, i) => ({ id: `ref-molb-${id}-${i}`, title: `${OS.title}, section ${k} “${S[k]}”`, author: OS.author, url: OS.url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withMolbRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? molbTopicRefs(s.id) }));

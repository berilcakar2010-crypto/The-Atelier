import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Cell Biology topic: OpenStax “Biology 2e” by Mary Ann
 * Clark, Matthew Douglas and Jung Choi (Creative Commons
 * Attribution-NonCommercial-ShareAlike 4.0, as its preface states), cited by
 * numbered section. Section titles were read from the chapter outlines on
 * openstax.org (chapters 4, 5, 9 and 10); the chapter pages show only
 * “Introduction” as a heading, so chapter titles are not given. Topics whose
 * subject is not named in a section title say so in a note.
 * The report is docs/verification/cell-biology.md.
 */

const OS = { title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax)', url: 'https://openstax.org/books/biology-2e/pages/preface' };

const S: Record<string, string> = {
  '4.1': 'Studying Cells', '4.2': 'Prokaryotic Cells', '4.3': 'Eukaryotic Cells', '4.4': 'The Endomembrane System and Proteins',
  '4.5': 'The Cytoskeleton', '4.6': 'Connections between Cells and Cellular Activities',
  '5.1': 'Components and Structure', '5.2': 'Passive Transport', '5.3': 'Active Transport', '5.4': 'Bulk Transport',
  '9.1': 'Signaling Molecules and Cellular Receptors', '9.2': 'Propagation of the Signal', '9.3': 'Response to the Signal', '9.4': 'Signaling in Single-Celled Organisms',
  '10.1': 'Cell Division', '10.2': 'The Cell Cycle', '10.3': 'Control of the Cell Cycle', '10.4': 'Cancer and the Cell Cycle', '10.5': 'Prokaryotic Cell Division',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'cbio-u1-1-1': { s: ['4.2', '4.3'] },
  'cbio-u1-1-2': { s: ['4.1'], note: 'Cell fractionation and centrifugation are not named in a section title; this section treats microscopy.' },
  'cbio-u1-1-3': { s: ['4.3', '4.4'] },
  'cbio-u2-2-1': { s: ['5.1'], note: 'Lipid bilayers are treated within this section on membrane components and structure.' },
  'cbio-u2-2-2': { s: ['5.1'], note: 'Membrane proteins are treated within this section on membrane components and structure.' },
  'cbio-u2-2-3': { s: ['5.1'], note: 'Membrane fluidity is treated within this section on membrane components and structure.' },
  'cbio-u3-3-1': { s: ['5.2'] },
  'cbio-u3-3-2': { s: ['5.3'] },
  'cbio-u3-3-3': { s: ['4.4', '5.4'], note: 'Vesicular traffic is not named in a section title; these sections treat the endomembrane system and bulk transport.' },
  'cbio-u3-3-4': { s: ['5.4'] },
  'cbio-u4-4-1': { s: ['4.5'] },
  'cbio-u4-4-2': { s: ['4.5'] },
  'cbio-u4-4-3': { s: ['4.5'], note: 'Motor proteins are not named in a section title; this section treats the cytoskeleton.' },
  'cbio-u5-5-1': { s: ['9.1'] },
  'cbio-u5-5-2': { s: ['9.2'] },
  'cbio-u5-5-3': { s: ['9.2', '9.3'], note: 'Signal integration is not named in a section title; these sections treat how signals spread and are answered.' },
  'cbio-u6-6-1': { s: ['10.2', '10.3'] },
  'cbio-u6-6-2': { s: ['10.1', '10.2', '10.5'] },
  'cbio-u6-6-4': { s: ['10.3', '10.4'] },
  'cbio-u6-6-3': { s: ['9.3'], note: 'Apoptosis is not named in a section title; this section treats it under the heading “Cell Death”.' },
};

export function cbioTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k, i) => ({ id: `ref-cbio-${id}-${i}`, title: `${OS.title}, section ${k} “${S[k]}”`, author: OS.author, url: OS.url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withCbioRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? cbioTopicRefs(s.id) }));

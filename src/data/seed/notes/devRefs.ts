import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Developmental Biology topic: Ajna Rivera, “Evolutionary
 * Developmental Biology” (University of the Pacific, Creative Commons
 * Attribution-NonCommercial-ShareAlike 4.0, as its LibreTexts page states),
 * cited by numbered chapter, since the book has no numbered sections; and
 * OpenStax “Biology 2e” (CC BY-NC-SA 4.0, as its preface states), cited by
 * numbered section, with titles read from the chapter 43 pages on
 * openstax.org. Topics whose subject is not named in a chapter or section
 * title say so in a note.
 * The report is docs/verification/developmental-biology.md.
 */

const RIV = { title: 'Evolutionary Developmental Biology', author: 'Ajna Rivera (University of the Pacific)', url: 'https://bio.libretexts.org/Bookshelves/Evolutionary_Developmental_Biology/Book%3A_Evolutionary_Developmental_Biology_(Rivera)' };
const OS = { title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax)', url: 'https://openstax.org/books/biology-2e/pages/preface' };

const C: Record<string, string> = {
  '1': 'Introduction to Evolutionary Developmental Biology (EvoDevo)',
  '2': 'Fertilization and Cortical Rotation',
  '3': 'Cleavage and Gastrulation',
  '4': 'Genetic Toolkit',
  '5': 'Regionalization and Organizers',
  '6': 'Genetic Basis of Complexity',
  '7': 'Patterning',
  '8': 'Novelty',
  '9': 'Evolvability and Plasticity',
  '10': 'Case Studies',
};

const S: Record<string, string> = {
  '43.2': 'Fertilization',
  '43.3': 'Human Reproductive Anatomy and Gametogenesis',
  '43.4': 'Hormonal Control of Human Reproduction',
  '43.5': 'Human Pregnancy and Birth',
  '43.6': 'Fertilization and Early Embryonic Development',
  '43.7': 'Organogenesis and Vertebrate Axis Formation',
};

const MAP: Record<string, { c?: string[]; s?: string[]; note?: string }> = {
  'dev-u1-1-1': { c: ['2'], s: ['43.2'] },
  'dev-u1-1-2': { c: ['3'], s: ['43.6'] },
  'dev-u1-1-3': { s: ['43.3', '43.4'], note: 'Assisted reproduction is not named in a section title; these sections cover human reproductive anatomy and its hormonal control.' },
  'dev-u2-2-1': { c: ['2'] },
  'dev-u2-2-2': { c: ['5'], s: ['43.7'] },
  'dev-u3-3-1': { c: ['7'], note: 'The synthesis–diffusion–degradation model of a gradient goes beyond the source and is not named in a chapter title.' },
  'dev-u3-3-2': { c: ['7'], note: 'The French-flag model and boundary precision are not named in a chapter title; this chapter treats patterning.' },
  'dev-u4-4-1': { c: ['5'], s: ['43.7'], note: 'The segmentation clock is not named in a chapter or section title; these cover regionalization and vertebrate axis formation.' },
  'dev-u4-4-2': { c: ['7'], note: 'Limb development is not named in a chapter title; this chapter treats patterning.' },
  'dev-u4-4-3': { s: ['43.5', '43.6'] },
  'dev-u5-5-1': { c: ['6'], note: 'Potency and stem-cell niches are not named in a chapter title; this chapter treats the genetic basis of complexity.' },
  'dev-u5-5-2': { c: ['9'], note: 'Regeneration and reprogramming are not named in a chapter title; this chapter treats evolvability and plasticity.' },
  'dev-u6-6-1': { c: ['4', '1'] },
  'dev-u6-6-2': { c: ['8', '9'] },
};

export function devTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  for (const k of row.c ?? []) out.push({ id: `ref-dev-${id}-c${k}`, title: `${RIV.title}, chapter ${k} “${C[k]}”`, author: RIV.author, url: RIV.url });
  for (const k of row.s ?? []) out.push({ id: `ref-dev-${id}-s${k}`, title: `${OS.title}, section ${k} “${S[k]}”`, author: OS.author, url: OS.url });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withDevRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? devTopicRefs(s.id) }));

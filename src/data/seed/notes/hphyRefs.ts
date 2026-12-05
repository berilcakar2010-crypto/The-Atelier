import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Human Physiology topic.
 *
 * AP: OpenStax “Anatomy and Physiology 2e”, whose preface states
 * Creative Commons Attribution-NonCommercial-ShareAlike 4.0. Cited by
 * numbered chapter. The chapter titles below were read from the book's
 * own preface, which lists all 28 chapters under six units; the numbered
 * section titles are not rendered on the pages this build could read, so
 * every citation here is at chapter level rather than section level. That
 * limitation is stated in docs/verification/human-physiology.md and in
 * LIMITATIONS.md.
 *
 * Topics whose subject is not named in a chapter title say so in a note.
 */

const AP = {
  title: 'Anatomy and Physiology 2e',
  author: 'J. Gordon Betts, Peter DeSaix, Eddie Johnson, Jody E. Johnson, Oksana Korol, Dean H. Kruse, Brandon Poe, James A. Wise, Mark Womble and Kelly A. Young (OpenStax)',
  url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/preface',
};

/** `k` is the citation key; `n` the chapter number shown, `t` its title as the preface spells it. */
const S: Record<string, { t: string; n: string }> = {
  'C1': { t: 'An Introduction to the Human Body', n: '1' },
  'C10': { t: 'Muscle Tissue', n: '10' },
  'C11': { t: 'The Muscular System', n: '11' },
  'C12': { t: 'Introduction to the Nervous System', n: '12' },
  'C13': { t: 'The Anatomy of the Nervous System', n: '13' },
  'C17': { t: 'The Endocrine System', n: '17' },
  'C18': { t: 'Blood', n: '18' },
  'C19': { t: 'The Cardiovascular System: The Heart', n: '19' },
  'C20': { t: 'The Cardiovascular System: Blood Vessels and Circulation', n: '20' },
  'C22': { t: 'The Respiratory System', n: '22' },
  'C23': { t: 'The Digestive System', n: '23' },
  'C24': { t: 'Nutrition and Metabolism', n: '24' },
  'C25': { t: 'The Urinary System', n: '25' },
  'C26': { t: 'Fluid, Electrolyte, and Acid–Base Balance', n: '26' },
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'hphy-u1-1-1': { s: ['C1'] },
  'hphy-u1-1-2': { s: ['C26', 'C1'] },
  'hphy-u2-2-1': { s: ['C12'], note: 'The resting potential and the action potential are not named in a chapter title; chapter 12 is the book’s introduction to nervous tissue and its electrical signalling.' },
  'hphy-u2-2-2': { s: ['C12', 'C13'], note: 'Synaptic summation and reflex timing are not named in a chapter title; these are the book’s chapters on nervous tissue and on the anatomy the reflex arc runs through.' },
  'hphy-u3-3-1': { s: ['C10'] },
  'hphy-u3-3-2': { s: ['C10', 'C11'], note: 'Motor units, recruitment and fatigue are not named in a chapter title; these are the book’s chapters on muscle tissue and on the muscular system.' },
  'hphy-u4-4-1': { s: ['C17'], note: 'Dose–response and receptor occupancy are not named in a chapter title; chapter 17 is the book’s endocrine chapter, where hormones and their receptors are treated.' },
  'hphy-u4-4-2': { s: ['C17'] },
  'hphy-u5-5-1': { s: ['C19'] },
  'hphy-u5-5-2': { s: ['C20', 'C18'] },
  'hphy-u6-6-1': { s: ['C22'], note: 'Dead space and alveolar gas are not named in a chapter title; chapter 22 is the book’s respiratory chapter, which covers ventilation and gas exchange.' },
  'hphy-u6-6-2': { s: ['C22', 'C18'] },
  'hphy-u7-7-1': { s: ['C25'], note: 'Clearance and glomerular filtration rate are not named in a chapter title; chapter 25 is the book’s urinary chapter, where filtration is treated.' },
  'hphy-u7-7-2': { s: ['C25', 'C26'] },
  'hphy-u8-8-1': { s: ['C23'] },
  'hphy-u8-8-2': { s: ['C23', 'C24'] },
};

export function hphyTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => {
    const e = S[k];
    return { id: `ref-hphy-${id}-s${k}`, title: `${AP.title}, chapter ${e.n} “${e.t}”`, author: AP.author, url: AP.url };
  });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withHphyRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? hphyTopicRefs(s.id) }));

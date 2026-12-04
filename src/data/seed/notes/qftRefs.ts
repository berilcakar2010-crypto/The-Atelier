import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Quantum Field Theory topic:
 * - David Tong, Quantum Field Theory (Cambridge lecture notes, no licence
 *   stated; linked only), by chapter;
 * - John C. Collins, Renormalization (Cambridge University Press, open
 *   access, CC BY-NC-ND 4.0), by chapter;
 * - Daniel Arovas, Thermodynamics and Statistical Mechanics, LibreTexts
 *   edition (CC BY-NC-SA), section 9.1.
 * Topics whose subject is not named in a chapter or section title say so in a note.
 * The report is docs/verification/quantum-field-theory.md.
 */

const TONG = 'https://davidtong.org/teaching/quantum-field-theory/';
const COLLINS = 'https://library.oapen.org/bitstream/20.500.12657/64008/1/9781009401807.pdf';
const AROVAS = 'https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Thermodynamics_and_Statistical_Mechanics_(Arovas)/09%3A_Renormalization/9.01%3A_The_Program_of_Renormalization';

type Src = { book: 'tong' | 'collins' | 'arovas'; ch: string };

const BOOK = {
  tong: { title: 'Quantum Field Theory', author: 'David Tong (lecture notes)', url: TONG },
  collins: { title: 'Renormalization', author: 'John C. Collins (Cambridge University Press)', url: COLLINS },
  arovas: { title: 'Thermodynamics and Statistical Mechanics', author: 'Daniel Arovas (LibreTexts)', url: AROVAS },
};

const CFT = 'chapter 1 “Classical Field Theory”';
const CQ = 'chapter 2 “Canonical Quantization”';
const INT = 'chapter 3 “Interacting Fields”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'qft-u1-1-1': { s: [{ book: 'tong', ch: CFT }] },
  'qft-u1-1-2': { s: [{ book: 'tong', ch: CFT }], note: 'Noether’s theorem is not named in the chapter title; it is treated in this chapter.' },
  'qft-u2-2-1': { s: [{ book: 'tong', ch: CQ }] },
  'qft-u2-2-2': { s: [{ book: 'tong', ch: CQ }] },
  'qft-u2-2-3': { s: [{ book: 'tong', ch: CQ }, { book: 'tong', ch: INT }], note: 'Propagators are not named in the chapter titles; these chapters are the nearest.' },
  'qft-u3-3-1': { s: [{ book: 'tong', ch: INT }] },
  'qft-u3-3-2': { s: [{ book: 'tong', ch: INT }, { book: 'collins', ch: 'chapter 2 “Quantum field theory”' }] },
  'qft-u3-3-3': { s: [{ book: 'tong', ch: INT }], note: 'Cross-sections and decay rates are not named in the chapter title; this chapter is the nearest.' },
  'qft-u4-4-1': { s: [{ book: 'tong', ch: 'chapter 4 “The Dirac Equation”' }] },
  'qft-u4-4-2': { s: [{ book: 'tong', ch: 'chapter 5 “Quantizing the Dirac Field”' }] },
  'qft-u4-4-3': { s: [{ book: 'tong', ch: 'chapter 6 “Quantum Electrodynamics”' }] },
  'qft-u5-5-1': { s: [{ book: 'collins', ch: 'chapter 4 “Dimensional regularization”' }, { book: 'collins', ch: 'chapter 5 “Renormalization”' }] },
  'qft-u5-5-2': { s: [{ book: 'collins', ch: 'chapter 7 “Renormalization group”' }, { book: 'arovas', ch: 'chapter 9 “Renormalization”, section 9.1 “The Program of Renormalization”' }] },
};

export function qftTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-qft-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withQftRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? qftTopicRefs(s.id) }));

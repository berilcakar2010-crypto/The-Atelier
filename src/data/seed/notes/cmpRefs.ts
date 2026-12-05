import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Condensed Matter Physics topic:
 * - OpenStax, University Physics Volume 3, LibreTexts edition (CC BY 4.0),
 *   chapter 9 “Condensed Matter Physics”, by section (LibreTexts numbering);
 * - OpenStax, University Physics Volume 2, LibreTexts edition (CC BY 4.0),
 *   section 12.8 “Magnetism in Matter”;
 * - David Tong, Solid State Physics (Cambridge lecture notes, no licence
 *   stated; linked only), by chapter.
 * Topics whose subject is not named in a section or chapter title say so in a note.
 * The report is docs/verification/condensed-matter-physics.md.
 */

const OS3 = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)';
const OS2 = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax)';
const TONG = 'https://davidtong.org/teaching/solid-state-physics/';

type Src = { book: 'os3' | 'os2' | 'tong'; ch: string };

const BOOK = {
  os3: { title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts)', url: OS3 },
  os2: { title: 'University Physics Volume 2', author: 'OpenStax (LibreTexts)', url: OS2 },
  tong: { title: 'Solid State Physics', author: 'David Tong (Cambridge lecture notes)', url: TONG },
};

const O9 = 'chapter 9 “Condensed Matter Physics”';
const MAG = 'chapter 12 “Sources of Magnetic Fields”, section 12.8 “Magnetism in Matter”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'cmp-u1-1-1': { s: [{ book: 'os3', ch: `${O9}, section 9.4 “Bonding in Crystalline Solids”` }] },
  'cmp-u1-1-2': { s: [{ book: 'tong', ch: 'chapter 2 “Band Structure”' }], note: 'Diffraction and the reciprocal lattice are not named in the chapter titles read; this chapter is the nearest.' },
  'cmp-u2-2-1': { s: [{ book: 'tong', ch: 'chapter 4 “Phonons”' }] },
  'cmp-u2-2-2': { s: [{ book: 'tong', ch: 'chapter 4 “Phonons”' }], note: 'Heat capacity is not named in the chapter title; it is treated in this chapter’s topic.' },
  'cmp-u3-3-1': { s: [{ book: 'tong', ch: 'chapter 3 “Electron Dynamics in Solids”' }, { book: 'os3', ch: `${O9}, section 9.5 “Free Electron Model of Metals”` }], note: 'The Drude model is not named in the titles read; these are the nearest.' },
  'cmp-u3-3-2': { s: [{ book: 'os3', ch: `${O9}, section 9.5 “Free Electron Model of Metals”` }] },
  'cmp-u4-4-1': { s: [{ book: 'os3', ch: `${O9}, section 9.6 “Band Theory of Solids”` }, { book: 'tong', ch: 'chapter 2 “Band Structure”' }] },
  'cmp-u4-4-2': { s: [{ book: 'tong', ch: 'chapter 2 “Band Structure”' }, { book: 'tong', ch: 'chapter 3 “Electron Dynamics in Solids”' }] },
  'cmp-u5-5-1': { s: [{ book: 'os3', ch: `${O9}, section 9.7 “Semiconductors and Doping”` }] },
  'cmp-u5-5-2': { s: [{ book: 'os3', ch: `${O9}, section 9.8 “Semiconductor Devices”` }] },
  'cmp-u6-6-1': { s: [{ book: 'os2', ch: MAG }, { book: 'tong', ch: 'chapter 1 “Particles in Magnetic Fields”' }] },
  'cmp-u6-6-2': { s: [{ book: 'os2', ch: MAG }] },
  'cmp-u7-7-1': { s: [{ book: 'os3', ch: `${O9}, section 9.9 “Superconductivity”` }] },
  'cmp-u7-7-2': { s: [{ book: 'os3', ch: `${O9}, section 9.9 “Superconductivity”` }], note: 'The Josephson effects are not named in the section title; this section is the nearest.' },
};

export function cmpTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-cmp-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withCmpRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? cmpTopicRefs(s.id) }));

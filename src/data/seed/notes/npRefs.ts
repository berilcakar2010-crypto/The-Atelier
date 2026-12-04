import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Nuclear & Particle Physics topic:
 * - OpenStax, University Physics Volume 3, LibreTexts edition (CC BY 4.0),
 *   chapters 10 “Nuclear Physics” and 11 “Particle Physics and Cosmology”,
 *   by section (LibreTexts numbering, which runs one above openstax.org);
 * - Niels Walet, Nuclear and Particle Physics, LibreTexts edition (CC
 *   BY-NC-SA 2.0), by chapter, and by section for chapter 3.
 * Topics whose subject is not named in a section or chapter title say so in a note.
 * The report is docs/verification/nuclear-particle-physics.md.
 */

const OS = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)';
const WA = 'https://phys.libretexts.org/Bookshelves/Nuclear_and_Particle_Physics/Nuclear_and_Particle_Physics_(Walet)';

type Src = { book: 'os' | 'wa'; ch: string };

const BOOK = {
  os: { title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts)', url: OS },
  wa: { title: 'Nuclear and Particle Physics', author: 'Niels Walet (LibreTexts)', url: WA },
};

const O10 = 'chapter 10 “Nuclear Physics”';
const O11 = 'chapter 11 “Particle Physics and Cosmology”';
const W3 = 'chapter 3 “Nuclear Masses”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'np-u1-1-1': { s: [{ book: 'os', ch: `${O10}, section 10.2 “Properties of Nuclei”` }] },
  'np-u1-1-2': { s: [{ book: 'os', ch: `${O10}, section 10.3 “Nuclear Binding Energy”` }, { book: 'wa', ch: `${W3}, sections 3.4 “Nuclear mass formula” and 3.5 “Stability of Nuclei”` }] },
  'np-u1-1-3': { s: [{ book: 'wa', ch: 'chapter 4 “Nuclear Models”' }], note: 'The shell model is not named in the chapter titles read; this chapter is the nearest.' },
  'np-u2-2-1': { s: [{ book: 'os', ch: `${O10}, section 10.4 “Radioactive Decay”` }] },
  'np-u2-2-2': { s: [{ book: 'os', ch: `${O10}, section 10.4 “Radioactive Decay”` }, { book: 'wa', ch: `${W3}, section 3.5 “Stability of Nuclei”` }] },
  'np-u3-3-1': { s: [{ book: 'os', ch: `${O10}, sections 10.5 “Nuclear Reactions” and 10.6 “Fission”` }] },
  'np-u3-3-2': { s: [{ book: 'os', ch: `${O10}, section 10.7 “Nuclear Fusion”` }] },
  'np-u4-4-1': { s: [{ book: 'os', ch: `${O11}, section 11.2 “Introduction to Particle Physics”` }, { book: 'wa', ch: 'chapter 1 “A History of Particle Physics”' }] },
  'np-u4-4-2': { s: [{ book: 'wa', ch: 'chapter 6 “The Four Fundamental Forces”' }, { book: 'os', ch: `${O11}, section 11.6 “The Standard Model”` }], note: 'Feynman diagrams are not named in the titles read; these are the nearest.' },
  'np-u4-4-3': { s: [{ book: 'os', ch: `${O11}, section 11.5 “Particle Accelerators and Detectors”` }, { book: 'wa', ch: 'chapter 9 “Relativistic Kinematics”' }] },
  'np-u5-5-1': { s: [{ book: 'os', ch: `${O11}, section 11.3 “Particle Conservation Laws”` }, { book: 'wa', ch: 'chapter 7 “Symmetries and Particle Physics”' }] },
  'np-u5-5-2': { s: [{ book: 'os', ch: `${O11}, section 11.4 “Quarks”` }, { book: 'wa', ch: 'chapter 8 “Symmetries of the theory of strong interactions”' }] },
  'np-u6-6-1': { s: [{ book: 'wa', ch: 'chapter 8 “Symmetries of the theory of strong interactions”' }, { book: 'os', ch: `${O11}, section 11.4 “Quarks”` }], note: 'Colour and QCD are not named in the titles read; these are the nearest.' },
  'np-u6-6-2': { s: [{ book: 'os', ch: `${O11}, section 11.6 “The Standard Model”` }, { book: 'wa', ch: 'chapter 6 “The Four Fundamental Forces”' }], note: 'Electroweak theory is not named in the titles read; these are the nearest.' },
};

export function npTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-np-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withNpRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? npTopicRefs(s.id) }));

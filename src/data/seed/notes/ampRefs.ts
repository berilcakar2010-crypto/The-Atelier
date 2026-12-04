import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Atomic & Molecular Physics topic, by section:
 * - OpenStax, University Physics Volume 3, LibreTexts edition (CC BY 4.0),
 *   chapters 8 “Atomic Structure” and 9 “Condensed Matter Physics”;
 * - Richard Fitzpatrick, Introductory Quantum Mechanics, LibreTexts edition
 *   (CC BY-NC-SA 4.0), chapter 11 “Time-Independent Perturbation Theory”;
 * - Physical Chemistry (LibreTexts; CC BY-NC-SA 4.0), chapter 13
 *   “Molecular Spectroscopy”.
 * Topics whose subject is not named in a section title say so in a note.
 * The report is docs/verification/atomic-molecular-physics.md.
 */

const OS = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)';
const FZ = 'https://phys.libretexts.org/Bookshelves/Quantum_Mechanics/Introductory_Quantum_Mechanics_(Fitzpatrick)';
const PC = 'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)';

type Src = { book: 'os' | 'fz' | 'pc'; ch: string };

const BOOK = {
  os: { title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts)', url: OS },
  fz: { title: 'Introductory Quantum Mechanics', author: 'Richard Fitzpatrick (LibreTexts)', url: FZ },
  pc: { title: 'Physical Chemistry', author: 'LibreTexts', url: PC },
};

const O8 = 'chapter 8 “Atomic Structure”';
const O9 = 'chapter 9 “Condensed Matter Physics”';
const F11 = 'chapter 11 “Time-Independent Perturbation Theory”';
const P13 = 'chapter 13 “Molecular Spectroscopy”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'amp-u1-1-1': { s: [{ book: 'os', ch: `${O8}, section 8.2 “The Hydrogen Atom”` }] },
  'amp-u1-1-2': { s: [{ book: 'fz', ch: `${F11}, sections 11.7 “Fine Structure of Hydrogen” and 11.9 “Hyperfine Structure”` }, { book: 'os', ch: `${O8}, section 8.4 “Electron Spin”` }] },
  'amp-u2-2-1': { s: [{ book: 'os', ch: `${O8}, sections 8.4 “Electron Spin” and 8.5 “The Exclusion Principle and the Periodic Table”` }] },
  'amp-u2-2-2': { s: [{ book: 'os', ch: `${O8}, section 8.5 “The Exclusion Principle and the Periodic Table”` }], note: 'Term symbols and Hund’s rules are not named in the section titles read; this section is the nearest.' },
  'amp-u2-2-3': { s: [{ book: 'os', ch: `${O8}, section 8.6 “Atomic Spectra and X-rays”` }] },
  'amp-u3-3-1': { s: [{ book: 'os', ch: `${O8}, section 8.3 “Orbital Magnetic Dipole Moment of the Electron”` }, { book: 'fz', ch: `${F11}, section 11.8 “Zeeman Effect”` }] },
  'amp-u3-3-2': { s: [{ book: 'fz', ch: `${F11}, sections 11.4 “Quadratic Stark Effect” and 11.6 “Linear Stark Effect”` }] },
  'amp-u4-4-1': { s: [{ book: 'os', ch: `${O9}, section 9.2 “Types of Molecular Bonds”` }] },
  'amp-u4-4-2': { s: [{ book: 'os', ch: `${O9}, sections 9.2 “Types of Molecular Bonds” and 9.3 “Molecular Spectra”` }, { book: 'pc', ch: `${P13}, section 13.5 “Vibrational Overtones”` }], note: 'The Morse potential is not named in the section titles read; these are the nearest.' },
  'amp-u5-5-1': { s: [{ book: 'os', ch: `${O9}, section 9.3 “Molecular Spectra”` }, { book: 'pc', ch: `${P13}, sections 13.4 “Unequal Spacings in Pure Rotational Spectra” and 13.12 “The Selection Rule for the Rigid Rotor”` }] },
  'amp-u5-5-2': { s: [{ book: 'pc', ch: `${P13}, sections 13.2 “Rotations Accompany Vibrational Transitions”, 13.3 “Unequal Spacings in Vibration-Rotation Spectra”, 13.5 “Vibrational Overtones” and 13.13 “The Harmonic Oscillator Selection Rule”` }, { book: 'os', ch: `${O9}, section 9.3 “Molecular Spectra”` }] },
  'amp-u6-6-1': { s: [{ book: 'os', ch: `${O8}, section 8.7 “Lasers”` }, { book: 'pc', ch: `${P13}, section 13.11 “Time-Dependent Perturbation Theory”` }], note: 'Einstein coefficients are not named in the section titles read; these are the nearest.' },
  'amp-u6-6-2': { s: [{ book: 'pc', ch: `${P13}, sections 13.7 “The Franck-Condon Principle”, 13.12 “The Selection Rule for the Rigid Rotor” and 13.13 “The Harmonic Oscillator Selection Rule”` }, { book: 'os', ch: `${O8}, section 8.6 “Atomic Spectra and X-rays”` }], note: 'Line broadening is not named in the section titles read; these are the nearest.' },
};

export function ampTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-amp-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withAmpRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? ampTopicRefs(s.id) }));

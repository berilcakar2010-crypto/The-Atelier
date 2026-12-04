import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Optics & Photonics topic, by chapter (and, where the
 * section title was read, by section):
 * - OpenStax, University Physics Volume 3, LibreTexts edition (CC BY 4.0);
 * - Justin Peatross and Michael Ware, Physics of Light and Optics, BYU
 *   (free to download; all rights reserved; cited and linked only);
 * - Steven W. Ellingson, Electromagnetics II, LibreTexts edition (CC BY-SA);
 * - Andrea M. Mitofsky, Direct Energy, LibreTexts edition (CC BY-NC 4.0).
 * Topics whose subject is not named in a chapter or section title say so in
 * a note. The report is docs/verification/optics-photonics.md.
 */

const OS = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)';
const PW = 'https://optics.byu.edu/docs/opticsBook.pdf';
const EL = 'https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Electromagnetics_II_(Ellingson)';
const MI = 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Direct_Energy_(Mitofsky)';

type Src = { book: 'os' | 'pw' | 'el' | 'mi'; ch: string };

const BOOK = {
  os: { title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts)', url: OS },
  pw: { title: 'Physics of Light and Optics', author: 'Justin Peatross and Michael Ware (BYU)', url: PW },
  el: { title: 'Electromagnetics II', author: 'Steven W. Ellingson (LibreTexts)', url: EL },
  mi: { title: 'Direct Energy', author: 'Andrea M. Mitofsky (LibreTexts)', url: MI },
};

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'opt-u1-1-1': { s: [{ book: 'os', ch: 'chapter 1 “The Nature of Light”, sections 1.3 “The Law of Reflection”, 1.4 “Refraction”, 1.5 “Total Internal Reflection” and 1.6 “Dispersion”' }, { book: 'el', ch: 'chapter 5 “Wave Reflection and Transmission”, sections 5.8 “Angles of Reflection and Refraction” and 5.11 “Total Internal Reflection”' }] },
  'opt-u1-1-2': { s: [{ book: 'os', ch: 'chapter 2 “Geometric Optics and Image Formation”' }] },
  'opt-u1-1-3': { s: [{ book: 'os', ch: 'chapter 2 “Geometric Optics and Image Formation”' }], note: 'Section titles of this chapter were not read; optical instruments are assumed to be covered in it.' },
  'opt-u2-2-1': { s: [{ book: 'pw', ch: 'chapter 1 “Electromagnetic Phenomena” and chapter 2 “Plane Waves and Refractive Index”' }, { book: 'el', ch: 'chapter 6 “Waveguides”, section 6.1 “Phase and Group Velocity”' }] },
  'opt-u2-2-2': { s: [{ book: 'pw', ch: 'chapter 7 “Superposition of Quasi-Parallel Plane Waves” and chapter 8 “Coherence Theory”' }] },
  'opt-u3-3-1': { s: [{ book: 'os', ch: 'chapter 3 “Interference”' }] },
  'opt-u3-3-2': { s: [{ book: 'os', ch: 'chapter 3 “Interference”' }, { book: 'pw', ch: 'chapter 4 “Multiple Parallel Interfaces”' }] },
  'opt-u3-3-3': { s: [{ book: 'os', ch: 'chapter 3 “Interference”' }, { book: 'pw', ch: 'chapter 4 “Multiple Parallel Interfaces” and chapter 12 “Interferograms and Holography”' }], note: 'Interferometers are not named in the chapter titles; these are the nearest.' },
  'opt-u4-4-1': { s: [{ book: 'os', ch: 'chapter 4 “Diffraction”' }, { book: 'pw', ch: 'chapter 10 “Diffraction”' }] },
  'opt-u4-4-2': { s: [{ book: 'os', ch: 'chapter 4 “Diffraction”' }, { book: 'pw', ch: 'chapter 11 “Diffraction Applications”' }] },
  'opt-u5-5-1': { s: [{ book: 'os', ch: 'chapter 1 “The Nature of Light”, section 1.8 “Polarization”' }, { book: 'pw', ch: 'chapter 6 “Polarization of Light”' }] },
  'opt-u5-5-2': { s: [{ book: 'el', ch: 'chapter 5 “Wave Reflection and Transmission”, sections 5.9 “TE Reflection in Non-magnetic Media” and 5.10 “TM Reflection in Non-magnetic Media”' }, { book: 'pw', ch: 'chapter 3 “Reflection and Refraction”' }], note: 'No section title read names Brewster’s angle; the TE/TM reflection sections are the nearest.' },
  'opt-u5-5-3': { s: [{ book: 'pw', ch: 'chapter 5 “Propagation in Anisotropic Media” and chapter 6 “Polarization of Light”' }] },
  'opt-u6-6-1': { s: [{ book: 'mi', ch: 'chapter 7 “Lamps, LEDs, and Lasers”, sections 7.1 “Absorption, Spontaneous Emission, Stimulated Emission” and 7.3 “Devices Involving Stimulated Emission”' }] },
  'opt-u6-6-2': { s: [{ book: 'pw', ch: 'section 9.8 “Stability of Laser Cavities” and section 11.7 “Gaussian Laser Beams”' }, { book: 'mi', ch: 'chapter 7 “Lamps, LEDs, and Lasers”, section 7.3 “Devices Involving Stimulated Emission”' }] },
  'opt-u7-7-1': { s: [{ book: 'el', ch: 'chapter 8 “Optical Fiber”, sections 8.1 “Optical Fiber- Method of Operation”, 8.2 “Acceptance Angle” and 8.3 “Dispersion in Optical Fiber”' }], note: 'Mode counting (the V-number) and attenuation in decibels are not named in these section titles.' },
  'opt-u7-7-2': { s: [{ book: 'mi', ch: 'chapter 7 “Lamps, LEDs, and Lasers”, sections 7.2 “Devices Involving Spontaneous Emission” and 7.4 “Relationship Between Devices”' }], note: 'Photodetectors are not named in these section titles; this chapter is the nearest.' },
};

export function optTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-opt-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withOptRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? optTopicRefs(s.id) }));

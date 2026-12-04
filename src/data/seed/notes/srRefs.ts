import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Special Relativity topic:
 * - OpenStax, University Physics Volume 3, LibreTexts edition, chapter 5
 *   “Relativity”, cited by section (LibreTexts numbering 5.2–5.10). The
 *   LibreTexts page is tagged CC BY 4.0; openstax.org currently states
 *   CC BY-NC-SA 4.0 for the same book. The course only cites and links it.
 * - David Tong, Lectures on Dynamics and Relativity (Cambridge), chapter 7
 *   “Special Relativity”, cited by the topic names its contents list gives.
 * - David Tong, Lectures on Electromagnetism (Cambridge), chapter 4
 *   “Electromagnetism and Relativity”, cited by its listed topics.
 * Tong’s pages state no licence; both are cited and linked only.
 * The report is docs/verification/special-relativity.md.
 */

const OS = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)';
const DR = 'https://davidtong.org/teaching/dynamics-and-relativity/';
const EM = 'https://davidtong.org/teaching/electromagnetism/';

type Src = { book: 'os' | 'dr' | 'em'; ch: string };

const BOOK = {
  os: { title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts)', url: OS },
  dr: { title: 'Lectures on Dynamics and Relativity', author: 'David Tong (University of Cambridge)', url: DR },
  em: { title: 'Lectures on Electromagnetism', author: 'David Tong (University of Cambridge)', url: EM },
};

const OSC = 'chapter 5 “Relativity”';
const DRC = 'chapter 7 “Special Relativity”';
const EMC = 'chapter 4 “Electromagnetism and Relativity”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'sr-u1-1-1': { s: [{ book: 'os', ch: `${OSC}, section 5.2 “Invariance of Physical Laws”` }, { book: 'dr', ch: `${DRC}, topic “Lorentz Transformations”` }] },
  'sr-u1-1-2': { s: [{ book: 'os', ch: `${OSC}, section 5.3 “Relativity of Simultaneity”` }, { book: 'dr', ch: `${DRC}, topics “Simultaneity” and “Causality”` }] },
  'sr-u1-1-3': { s: [{ book: 'dr', ch: `${DRC}, topics “Lorentz Transformations” and “Spacetime Diagrams”` }, { book: 'os', ch: `${OSC}, section 5.6 “The Lorentz Transformation”` }] },
  'sr-u2-2-1': { s: [{ book: 'os', ch: `${OSC}, section 5.4 “Time Dilation”` }, { book: 'dr', ch: `${DRC}, topic “Time Dilation”` }] },
  'sr-u2-2-2': { s: [{ book: 'os', ch: `${OSC}, section 5.5 “Length Contraction”` }, { book: 'dr', ch: `${DRC}, topics “Length Contraction” and “Terrell-Penrose Rotations”` }] },
  'sr-u2-2-3': { s: [{ book: 'os', ch: `${OSC}, section 5.7 “Relativistic Velocity Transformation”` }, { book: 'dr', ch: `${DRC}, topic “Addition of Velocities”` }] },
  'sr-u2-2-4': { s: [{ book: 'dr', ch: `${DRC}, topic “The Geometry of Spacetime”` }, { book: 'os', ch: `${OSC}, section 5.6 “The Lorentz Transformation”` }], note: 'No section title read names the invariant interval; these are the nearest.' },
  'sr-u3-3-1': { s: [{ book: 'dr', ch: `${DRC}, topics “The Lorentz Group” and “Kinematics”` }, { book: 'os', ch: `${OSC}, section 5.8 “Doppler Effect for Light”` }], note: 'Four-vectors are not named in the titles read; Tong’s kinematics topic is the nearest.' },
  'sr-u3-3-2': { s: [{ book: 'os', ch: `${OSC}, sections 5.9 “Relativistic Momentum” and 5.10 “Relativistic Energy”` }, { book: 'dr', ch: `${DRC}, topic “Kinematics”` }] },
  'sr-u3-3-3': { s: [{ book: 'os', ch: `${OSC}, section 5.10 “Relativistic Energy”` }] },
  'sr-u3-3-4': { s: [{ book: 'dr', ch: `${DRC}, topic “Particle Physics”` }, { book: 'os', ch: `${OSC}, section 5.10 “Relativistic Energy”` }] },
  'sr-u4-4-1': { s: [{ book: 'em', ch: `${EMC}, topics “Review of Special Relativity” and “Indices”` }, { book: 'dr', ch: `${DRC}, topic “The Lorentz Group”` }] },
  'sr-u4-4-2': { s: [{ book: 'em', ch: `${EMC}, topic “Indices”` }, { book: 'dr', ch: `${DRC}, topics “The Geometry of Spacetime” and “The Lorentz Group”` }], note: 'The metric tensor is not named in the titles read; these are the nearest.' },
  'sr-u4-4-3': { s: [{ book: 'em', ch: `${EMC}, topics “Continuity Equation”, “Magnetism and Relativity”, “Maxwell Equations in Covariant Form” and “Lorentz Force Law”` }] },
};

export function srTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-sr-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withSrRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? srTopicRefs(s.id) }));

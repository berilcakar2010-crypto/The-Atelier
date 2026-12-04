import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Statistical Mechanics topic, by chapter title:
 * - Daniel Arovas, Thermodynamics and Statistical Mechanics, LibreTexts
 *   edition (the page’s licence tag reads CC BY-NC-SA; the footer sentence
 *   was not read);
 * - David Tong, Lectures on Statistical Physics, University of Cambridge
 *   (no licence stated; cited and linked only).
 * Topics whose subject is not named in either source’s chapter or topic
 * titles say so in a note. The report is docs/verification/statistical-mechanics.md.
 */

const AROVAS = 'https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Thermodynamics_and_Statistical_Mechanics_(Arovas)';
const TONG = 'https://davidtong.org/teaching/statistical-physics/';

const A: Record<number, string> = {
  1: 'Fundamentals of Probability',
  4: 'Statistical Ensembles',
  5: 'Noninteracting Quantum Systems',
  6: 'Classical Interacting Systems',
  7: 'Mean Field Theory of Phase Transitions',
};
const TG: Record<number, string> = {
  1: 'Fundamentals of Statistical Mechanics',
  2: 'Classical Gases',
  3: 'Quantum Gases',
  5: 'Phase Transitions',
};

type Row = { a?: number[]; t?: number[]; note?: string };

const MAP: Record<string, Row> = {
  'sm-u1-1-1': { a: [1], t: [1], note: 'Counting microstates is not named in either source’s titles; Arovas’s probability chapter and Tong’s microcanonical-ensemble topic are the nearest.' },
  'sm-u1-1-2': { a: [4], t: [1] },
  'sm-u1-1-3': { t: [1] },
  'sm-u2-2-1': { a: [4], t: [1], note: 'The Boltzmann factor is not named in either source’s titles; the canonical-ensemble chapters are the nearest.' },
  'sm-u2-2-2': { a: [4], t: [1, 2] },
  'sm-u2-2-3': { t: [2] },
  'sm-u3-3-1': { a: [4], t: [1] },
  'sm-u3-3-2': { a: [4], t: [1] },
  'sm-u3-3-3': { a: [4], t: [1] },
  'sm-u4-4-1': { a: [5], t: [3] },
  'sm-u4-4-2': { t: [3] },
  'sm-u4-4-3': { a: [5], t: [3], note: 'Degenerate gases are not named as such; Tong’s Fermi-gas, white-dwarf and Bose–Einstein-condensation topics are the nearest.' },
  'sm-u5-5-1': { a: [6], t: [5] },
  'sm-u5-5-2': { a: [7], t: [5] },
  'sm-u5-5-3': { a: [7], t: [5] },
};

export function smTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  for (const n of row.a ?? []) {
    out.push({ id: `ref-arovas-${id}-${n}`, title: `Thermodynamics and Statistical Mechanics, chapter ${n} “${A[n]}”`, author: 'Daniel Arovas (LibreTexts)', url: AROVAS });
  }
  for (const n of row.t ?? []) {
    out.push({ id: `ref-tong-${id}-${n}`, title: `Lectures on Statistical Physics, chapter ${n} “${TG[n]}”`, author: 'David Tong (University of Cambridge)', url: TONG });
  }
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withSmRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? smTopicRefs(s.id) }));

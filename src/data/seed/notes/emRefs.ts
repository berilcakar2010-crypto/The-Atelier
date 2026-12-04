import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Electromagnetism topic, by chapter title (the LibreTexts
 * book pages list chapters only; section titles were not read):
 * - OpenStax, University Physics Volume 2, LibreTexts edition (CC BY 4.0);
 * - Steven W. Ellingson, Electromagnetics I, LibreTexts edition (CC BY-SA 4.0).
 * Topics whose subject is not named in either book’s chapter titles say so in
 * a note. The report is docs/verification/electromagnetism.md.
 */

const OPENSTAX = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax)';
const ELLINGSON = 'https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Electromagnetics_I_(Ellingson)';

const O: Record<number, string> = {
  5: 'Electric Charges and Fields',
  6: 'Gauss’s Law',
  7: 'Electric Potential',
  8: 'Capacitance',
  11: 'Magnetic Forces and Fields',
  12: 'Sources of Magnetic Fields',
  13: 'Electromagnetic Induction',
  14: 'Inductance',
  16: 'Electromagnetic Waves',
};
const E: Record<number, string> = {
  2: 'Electric and Magnetic Fields',
  4: 'Vector Analysis',
  5: 'Electrostatics',
  7: 'Magnetostatics',
  8: 'Time-Varying Fields',
  9: 'Plane Waves in Lossless Media',
};

type Row = { o?: number[]; e?: number[]; note?: string };

const MAP: Record<string, Row> = {
  'em-u1-1-1': { o: [5], e: [5] },
  'em-u1-1-2': { o: [5], e: [5] },
  'em-u1-1-3': { o: [5, 6] },
  'em-u2-2-1': { o: [6], e: [5] },
  'em-u2-2-2': { e: [4, 5], note: 'Neither book names the differential form of Gauss’s law in its chapter titles; Ellingson’s vector-analysis and electrostatics chapters are the nearest.' },
  'em-u2-2-3': { o: [6], e: [5] },
  'em-u3-3-1': { o: [7], e: [5] },
  'em-u3-3-2': { e: [5], note: 'Neither book names Poisson’s or Laplace’s equation in its chapter titles; the electrostatics chapter is the nearest.' },
  'em-u3-3-3': { o: [6, 8], e: [5] },
  'em-u4-4-1': { o: [11], e: [2] },
  'em-u4-4-2': { o: [12], e: [7] },
  'em-u4-4-3': { o: [12], e: [7] },
  'em-u4-4-4': { e: [7], note: 'Neither book names the vector potential in its chapter titles; the magnetostatics chapter is the nearest.' },
  'em-u5-5-1': { o: [13], e: [8] },
  'em-u5-5-2': { o: [14] },
  'em-u5-5-3': { o: [14] },
  'em-u6-6-1': { o: [16], e: [8], note: 'The displacement current is not named in either book’s chapter titles; the chapters cited cover time-varying fields and Maxwell’s equations.' },
  'em-u6-6-2': { o: [16], e: [8], note: 'Maxwell’s equations in matter are not named in either book’s chapter titles; the chapters cited are the nearest.' },
  'em-u6-6-3': { o: [16], note: 'Conservation laws and Poynting’s theorem are not named in either book’s chapter titles; the waves chapter is the nearest.' },
  'em-u7-7-1': { o: [16], e: [9] },
  'em-u7-7-2': { o: [16], e: [9] },
  'em-u7-7-3': { o: [16] },
  'em-u7-7-4': { o: [16], note: 'Radiation from accelerated charges and the Larmor formula are not named in either book’s chapter titles; the waves chapter is the nearest.' },
};

export function emTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  for (const n of row.o ?? []) {
    out.push({ id: `ref-openstax-${id}-${n}`, title: `University Physics Volume 2, chapter ${n} “${O[n]}”`, author: 'OpenStax (CC BY 4.0)', url: OPENSTAX });
  }
  for (const n of row.e ?? []) {
    out.push({ id: `ref-ellingson-${id}-${n}`, title: `Electromagnetics I, chapter ${n} “${E[n]}”`, author: 'Steven W. Ellingson (CC BY-SA 4.0)', url: ELLINGSON });
  }
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withEmRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? emTopicRefs(s.id) }));

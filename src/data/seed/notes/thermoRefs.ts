import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Thermodynamics topic, by chapter title (the LibreTexts
 * book pages list chapters; section titles were read only for OpenStax
 * chapter 4):
 * - OpenStax, University Physics Volume 2, LibreTexts edition (CC BY 4.0);
 * - Jeremy Tatum, Heat and Thermodynamics, LibreTexts edition (CC BY-NC 4.0).
 * Topics whose subject is not named in either book’s chapter titles say so in
 * a note. The report is docs/verification/thermodynamics.md.
 */

const OPENSTAX = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax)';
const TATUM = 'https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Heat_and_Thermodynamics_(Tatum)';

const O: Record<number, string> = {
  1: 'Temperature and Heat',
  2: 'The Kinetic Theory of Gases',
  3: 'The First Law of Thermodynamics',
  4: 'The Second Law of Thermodynamics',
};
const TT: Record<number, string> = {
  3: 'Temperature',
  6: 'Properties of Gases',
  7: 'The First and Second Laws of Thermodynamics',
  8: 'Heat Capacity and the Expansion of Gases',
  11: 'Heat Engines',
  12: 'Free Energy',
  13: 'Expansion, Compression and the TdS Equations',
  14: 'The Clausius-Clapeyron Equation',
  16: 'Nernst’s Heat Theorem and the Third Law of Thermodynamics',
  17: 'Chemical Thermodynamics',
};

type Row = { o?: number[]; t?: number[]; note?: string };

const MAP: Record<string, Row> = {
  'thermo-u1-1-1': { o: [1, 2], t: [3, 6] },
  'thermo-u1-1-2': { o: [3], t: [7, 8] },
  'thermo-u1-1-3': { o: [4], t: [7] },
  'thermo-u1-1-4': { t: [16] },
  'thermo-u2-2-1': { o: [4], t: [7] },
  'thermo-u2-2-2': { o: [4], t: [7] },
  'thermo-u2-2-3': { o: [4], t: [7], note: 'Entropy generation and lost work are not named in either book’s chapter titles; the chapters cited cover reversibility and entropy.' },
  'thermo-u3-3-1': { t: [12] },
  'thermo-u3-3-2': { t: [12, 13], note: 'Maxwell relations are not named in either book’s chapter titles; Tatum’s free-energy and TdS chapters are the nearest.' },
  'thermo-u3-3-3': { t: [17], note: 'The chemical potential is not named in either book’s chapter titles; Tatum’s chemical-thermodynamics chapter is the nearest.' },
  'thermo-u4-4-1': { o: [4], t: [11] },
  'thermo-u4-4-2': { o: [4] },
  'thermo-u4-4-3': { t: [11], note: 'The Otto and Brayton cycles and the Curzon–Ahlborn efficiency are not named in either book’s chapter titles; the heat-engines chapter is the nearest.' },
  'thermo-u5-5-1': { t: [14], note: 'Phase diagrams and the phase rule are not named in either book’s chapter titles; the Clausius–Clapeyron chapter is the nearest.' },
  'thermo-u5-5-2': { t: [14] },
};

export function thermoTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  for (const n of row.o ?? []) {
    out.push({ id: `ref-openstax-${id}-${n}`, title: `University Physics Volume 2, chapter ${n} “${O[n]}”`, author: 'OpenStax (CC BY 4.0)', url: OPENSTAX });
  }
  for (const n of row.t ?? []) {
    out.push({ id: `ref-tatum-${id}-${n}`, title: `Heat and Thermodynamics, chapter ${n} “${TT[n]}”`, author: 'Jeremy Tatum (CC BY-NC 4.0)', url: TATUM });
  }
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withThermoRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? thermoTopicRefs(s.id) }));

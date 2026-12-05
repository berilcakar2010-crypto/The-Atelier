import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Astrophysics topic:
 * - OpenStax “Astronomy 2e” by Andrew Fraknoi, David Morrison and Sidney
 *   Wolff (Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as its
 *   preface states), by chapter and section; section titles were read from
 *   the Open Textbook Library’s table of contents;
 * - Jeremy Tatum, “Stellar Atmospheres” on LibreTexts (CC BY-NC 4.0, as the
 *   page states), by chapter, for Unit 1.
 * Topics whose subject is not named in a title say so in a note.
 * The report is docs/verification/astrophysics.md.
 */

const OS = { title: 'Astronomy 2e', author: 'Andrew Fraknoi, David Morrison and Sidney Wolff (OpenStax)', url: 'https://openstax.org/books/astronomy-2e/pages/preface' };
const TA = { title: 'Stellar Atmospheres', author: 'Jeremy Tatum (LibreTexts; CC BY-NC 4.0)', url: 'https://phys.libretexts.org/Bookshelves/Astronomy__Cosmology/Stellar_Atmospheres_(Tatum)' };

const O5_1 = 'chapter 5 “Radiation and Spectra”, section 5.1 “The Behavior of Light”';
const O5_5 = 'chapter 5 “Radiation and Spectra”, section 5.5 “Formation of Spectral Lines”';
const O16_2 = 'chapter 16 “The Sun: A Nuclear Powerhouse”, section 16.2 “Mass, Energy, and the Theory of Relativity”';
const O16_3 = 'chapter 16 “The Sun: A Nuclear Powerhouse”, section 16.3 “The Solar Interior: Theory”';
const O20_1 = 'chapter 20 “Between the Stars: Gas and Dust in Space”, section 20.1 “The Interstellar Medium”';
const O20_2 = 'chapter 20 “Between the Stars: Gas and Dust in Space”, section 20.2 “Interstellar Gas”';
const O20_3 = 'chapter 20 “Between the Stars: Gas and Dust in Space”, section 20.3 “Cosmic Dust”';
const O21_1 = 'chapter 21 “The Birth of Stars and the Discovery of Planets outside the Solar System”, section 21.1 “Star Formation”';
const O22_1 = 'chapter 22 “Stars from Adolescence to Old Age”, section 22.1 “Evolution from the Main Sequence to Red Giants”';
const O22_2 = 'chapter 22 “Stars from Adolescence to Old Age”, section 22.2 “Star Clusters”';
const O23_1 = 'chapter 23 “The Death of Stars”, section 23.1 “The Death of Low-Mass Stars”';
const O23_4 = 'chapter 23 “The Death of Stars”, section 23.4 “Pulsars and the Discovery of Neutron Stars”';
const O23_5 = 'chapter 23 “The Death of Stars”, section 23.5 “The Evolution of Binary Star Systems”';
const O25_3 = 'chapter 25 “The Milky Way Galaxy”, section 25.3 “The Mass of the Galaxy”';
const O27_1 = 'chapter 27 “Active Galaxies, Quasars, and Supermassive Black Holes”, section 27.1 “Quasars”';
const O27_2 = 'chapter 27 “Active Galaxies, Quasars, and Supermassive Black Holes”, section 27.2 “Supermassive Black Holes: What Quasars Really Are”';
const T4 = 'chapter 4 “Flux, Specific Intensity and other Astrophysical Terms”';
const T5 = 'chapter 5 “Absorption, Scattering, Extinction and the Equation of Transfer”';
const T8 = 'chapter 8 “Boltzmann’s and Saha’s Equations”';
const T10 = 'chapter 10 “Line Profiles”';

type Src = ['os' | 'ta', string];

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'aph-u1-1-1': { s: [['ta', T5], ['ta', T4], ['os', O5_1]] },
  'aph-u1-1-2': { s: [['ta', T10], ['ta', T8], ['os', O5_5]] },
  'aph-u2-2-1': { s: [['os', O16_3]], note: 'Hydrostatic equilibrium is not named in a title; this section treats it.' },
  'aph-u2-2-2': { s: [['os', O16_2], ['os', O16_3], ['os', O22_1]], note: 'Energy generation and transport are not named in a title; these sections treat them.' },
  'aph-u3-3-1': { s: [['os', O23_1]], note: 'White dwarfs and degeneracy are not named in a title; this section treats them.' },
  'aph-u3-3-2': { s: [['os', O23_4]] },
  'aph-u4-4-1': { s: [['os', O20_1], ['os', O20_2], ['os', O20_3]] },
  'aph-u4-4-2': { s: [['os', O21_1]], note: 'The Jeans criterion is not named in a title; this section treats star formation.' },
  'aph-u5-5-1': { s: [['os', O25_3]], note: 'Rotation curves are not named in a title; this section treats them.' },
  'aph-u5-5-2': { s: [['os', O22_2]], note: 'Stellar encounters and relaxation are not named in a title; this section treats star clusters.' },
  'aph-u6-6-1': { s: [['os', O23_5], ['os', O27_2]], note: 'Accretion and the Eddington limit are not named in a title; these sections treat accretion.' },
  'aph-u6-6-2': { s: [['os', O27_1], ['os', O27_2]], note: 'Synchrotron radiation and jets are not named in a title; these sections treat them.' },
};

export function aphTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map(([b, ch], i) => {
    const src = b === 'os' ? OS : TA;
    return { id: `ref-aph-${id}-${i}`, title: `${src.title}, ${ch}`, author: src.author, url: src.url };
  });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withAphRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? aphTopicRefs(s.id) }));

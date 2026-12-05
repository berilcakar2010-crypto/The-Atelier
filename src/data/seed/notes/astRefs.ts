import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Astronomy topic: OpenStax “Astronomy 2e” by Andrew
 * Fraknoi, David Morrison and Sidney Wolff (Creative Commons
 * Attribution-NonCommercial-ShareAlike 4.0, as its preface states), by
 * chapter and section. Chapter titles were read from the OpenStax preface;
 * section titles from the Open Textbook Library’s table of contents.
 * Topics whose subject is not named in a title say so in a note.
 * The report is docs/verification/astronomy.md.
 */

const URL = 'https://openstax.org/books/astronomy-2e/pages/preface';
const TITLE = 'Astronomy 2e';
const AUTHOR = 'Andrew Fraknoi, David Morrison and Sidney Wolff (OpenStax)';

const CH: Record<number, string> = {
  3: 'Orbits and Gravity',
  4: 'Earth, Moon, and Sky',
  5: 'Radiation and Spectra',
  6: 'Astronomical Instruments',
  7: 'Other Worlds: An Introduction to the Solar System',
  13: 'Comets and Asteroids: Debris of the Solar System',
  14: 'Cosmic Samples and the Origin of the Solar System',
  16: 'The Sun: A Nuclear Powerhouse',
  17: 'Analyzing Starlight',
  18: 'The Stars: A Celestial Census',
  19: 'Celestial Distances',
  21: 'The Birth of Stars and the Discovery of Planets outside the Solar System',
  22: 'Stars from Adolescence to Old Age',
  23: 'The Death of Stars',
  24: 'Black Holes and Curved Spacetime',
  25: 'The Milky Way Galaxy',
  26: 'Galaxies',
};

type Src = [number, string?];

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'ast-u1-1-1': { s: [[3, '3.1 “The Laws of Planetary Motion”'], [3, '3.3 “Newton’s Universal Law of Gravitation”']] },
  'ast-u1-1-2': { s: [[4, '4.2 “The Seasons”'], [4, '4.5 “Phases and Motions of the Moon”'], [4, '4.7 “Eclipses of the Sun and Moon”']] },
  'ast-u2-2-1': { s: [[5, '5.2 “The Electromagnetic Spectrum”'], [5, '5.6 “The Doppler Effect”'], [17, '17.2 “Colors of Stars”']], note: 'Blackbody radiation is not named in a section title; these sections treat it.' },
  'ast-u2-2-2': { s: [[6, '6.1 “Telescopes”'], [6, '6.5 “Observations outside Earth’s Atmosphere”']] },
  'ast-u3-3-1': { s: [[7, '7.1 “Overview of Our Planetary System”'], [7, '7.2 “Composition and Structure of Planets”']], note: 'Equilibrium temperature is not named in a section title; these sections treat the planets’ properties.' },
  'ast-u3-3-2': { s: [[13, '13.1 “Asteroids”'], [7, '7.3 “Dating Planetary Surfaces”'], [14, '14.3 “Formation of the Solar System”']] },
  'ast-u4-4-1': { s: [[19, '19.2 “Surveying the Stars”'], [17, '17.1 “The Brightness of Stars”']] },
  'ast-u4-4-2': { s: [[17, '17.3 “The Spectra of Stars (and Brown Dwarfs)”'], [18, '18.2 “Measuring Stellar Masses”'], [18, '18.4 “The H–R Diagram”']] },
  'ast-u5-5-1': { s: [[16], [22, '22.1 “Evolution from the Main Sequence to Red Giants”']], note: 'Chapter 16 is cited without a section because its section titles were not read.' },
  'ast-u5-5-2': { s: [[23, '23.1 “The Death of Low-Mass Stars”'], [23, '23.4 “Pulsars and the Discovery of Neutron Stars”'], [24, '24.5 “Black Holes”']], note: 'White dwarfs are not named in a section title; section 23.1 treats them.' },
  'ast-u6-6-1': { s: [[25, '25.3 “The Mass of the Galaxy”'], [25, '25.5 “Stellar Populations in the Galaxy”']] },
  'ast-u6-6-2': { s: [[26, '26.4 “The Extragalactic Distance Scale”'], [26, '26.5 “The Expanding Universe”']], note: 'Hubble’s law is not named in a section title; section 26.5 treats it.' },
  'ast-u7-7-1': { s: [[21, '21.4 “Planets beyond the Solar System: Search and Discovery”']] },
  'ast-u7-7-2': { s: [[21, '21.5 “Exoplanets Everywhere: What We Are Learning”']], note: 'Habitable zones are not named in a section title; this section treats them.' },
};

export function astTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map(([ch, sec], i) => ({
    id: `ref-ast-${id}-${i}`,
    title: `${TITLE}, chapter ${ch} “${CH[ch]}”${sec ? `, section ${sec}` : ''}`,
    author: AUTHOR,
    url: URL,
  }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withAstRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? astTopicRefs(s.id) }));

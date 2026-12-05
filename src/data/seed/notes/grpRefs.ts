import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Gravitational Physics topic:
 * - Benjamin Crowell, “General Relativity” on LibreTexts (Creative Commons
 *   Attribution-ShareAlike 4.0, as the LibreTexts page states), by chapter;
 * - Sean M. Carroll, “Lecture Notes on General Relativity” (arXiv
 *   gr-qc/9712019; no licence stated on the pages read, linked only), by
 *   chapter;
 * - OpenStax “Astronomy 2e” by Andrew Fraknoi, David Morrison and Sidney
 *   Wolff (CC BY-NC-SA 4.0, as its preface states), by chapter and section;
 *   section titles were read from the Open Textbook Library’s table of contents.
 * Topics whose subject is not named in a title cite the nearest chapters or
 * sections and say so in a note.
 * The report is docs/verification/gravitational-physics.md.
 */

const CR = { title: 'General Relativity', author: 'Benjamin Crowell (LibreTexts, CC BY-SA 4.0)', url: 'https://phys.libretexts.org/Bookshelves/Relativity/General_Relativity_(Crowell)' };
const CA = { title: 'Lecture Notes on General Relativity', author: 'Sean M. Carroll (arXiv gr-qc/9712019; no licence stated, linked only)', url: 'https://arxiv.org/abs/gr-qc/9712019' };
const OS = { title: 'Astronomy 2e', author: 'Andrew Fraknoi, David Morrison and Sidney Wolff (OpenStax)', url: 'https://openstax.org/books/astronomy-2e/pages/preface' };

const C6 = 'chapter 6 “Vacuum Solutions”';
const C9 = 'chapter 9 “Gravitational Waves”';
const K6 = 'chapter 6 “Weak Fields and Gravitational Radiation”';
const K7 = 'chapter 7 “The Schwarzschild Solution and Black Holes”';
const O23_4 = 'chapter 23 “The Death of Stars”, section 23.4 “Pulsars and the Discovery of Neutron Stars”';
const O24_3 = 'chapter 24 “Black Holes and Curved Spacetime”, section 24.3 “Tests of General Relativity”';
const O24_5 = 'chapter 24 “Black Holes and Curved Spacetime”, section 24.5 “Black Holes”';
const O24_6 = 'chapter 24 “Black Holes and Curved Spacetime”, section 24.6 “Evidence for Black Holes”';
const O24_7 = 'chapter 24 “Black Holes and Curved Spacetime”, section 24.7 “Gravitational Wave Astronomy”';

type Src = ['cr' | 'ca' | 'os', string];

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'grp-u1-1-1': { s: [['cr', C9], ['ca', K6], ['os', O24_7]], note: 'Compact-binary inspirals are not named in a title; these are the nearest chapters and section.' },
  'grp-u1-1-2': { s: [['ca', K6], ['cr', C9]], note: 'Strain and radiated energy are not named in a title; these chapters treat gravitational radiation.' },
  'grp-u1-1-3': { s: [['os', O23_4], ['ca', K6]], note: 'Continuous-wave sources are not named in a title; these treat pulsars and gravitational radiation.' },
  'grp-u2-2-1': { s: [['os', O24_7], ['cr', C9]], note: 'Laser interferometers are not named in a title; these treat gravitational-wave detection.' },
  'grp-u2-2-2': { s: [['os', O24_7], ['cr', C9]], note: 'Detector noise is not named in a title; these are the nearest section and chapter.' },
  'grp-u2-2-3': { s: [['os', O24_7], ['ca', K6]], note: 'Matched filtering is not named in a title; these are the nearest section and chapter.' },
  'grp-u3-3-1': { s: [['ca', K7], ['cr', C6]], note: 'Horizon area and the area theorem are not named in a title; these chapters treat black holes.' },
  'grp-u3-3-2': { s: [['ca', K7], ['os', O24_5]], note: 'Black-hole entropy is not named in a title; these are the nearest chapter and section.' },
  'grp-u3-3-3': { s: [['ca', K7], ['os', O24_5]], note: 'Hawking radiation is not named in a title; these are the nearest chapter and section.' },
  'grp-u4-4-1': { s: [['os', O24_3], ['cr', C6]] },
  'grp-u4-4-2': { s: [['os', O23_4], ['ca', K6]], note: 'Binary pulsars are not named in a title; these treat pulsars and gravitational radiation.' },
  'grp-u4-4-3': { s: [['os', O24_6], ['os', O24_7], ['ca', K7]], note: 'Strong-field tests are not named in a title; these treat black-hole evidence and gravitational waves.' },
};

export function grpTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map(([b, ch], i) => {
    const src = b === 'cr' ? CR : b === 'ca' ? CA : OS;
    return { id: `ref-grp-${id}-${i}`, title: `${src.title}, ${ch}`, author: src.author, url: src.url };
  });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withGrpRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? grpTopicRefs(s.id) }));

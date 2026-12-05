import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Cosmology topic:
 * - OpenStax “Astronomy 2e” by Andrew Fraknoi, David Morrison and Sidney
 *   Wolff (Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as its
 *   preface states), by chapter and section; section titles were read from
 *   the Open Textbook Library’s table of contents;
 * - Rishi Khatri, “Lecture notes on cosmology” (TIFR; all rights reserved,
 *   linked only), by chapter.
 * Topics whose subject is not named in a title say so in a note.
 * The report is docs/verification/cosmology.md.
 */

const OS = { title: 'Astronomy 2e', author: 'Andrew Fraknoi, David Morrison and Sidney Wolff (OpenStax)', url: 'https://openstax.org/books/astronomy-2e/pages/preface' };
const KH = { title: 'Lecture notes on cosmology', author: 'Rishi Khatri (Tata Institute of Fundamental Research; all rights reserved, linked only)', url: 'https://theory.tifr.res.in/~khatri/lecturenotes/cosmology/cosmology.pdf' };

const O26 = 'chapter 26 “Galaxies”, section 26.5 “The Expanding Universe”';
const O28_3 = 'chapter 28 “The Evolution and Distribution of Galaxies”, section 28.3 “The Distribution of Galaxies in Space”';
const O28_4 = 'chapter 28 “The Evolution and Distribution of Galaxies”, section 28.4 “The Challenge of Dark Matter”';
const O28_5 = 'chapter 28 “The Evolution and Distribution of Galaxies”, section 28.5 “The Formation and Evolution of Galaxies and Structure in the Universe”';
const O29_1 = 'chapter 29 “The Big Bang”, section 29.1 “The Age of the Universe”';
const O29_2 = 'chapter 29 “The Big Bang”, section 29.2 “A Model of the Universe”';
const O29_3 = 'chapter 29 “The Big Bang”, section 29.3 “The Beginning of the Universe”';
const O29_4 = 'chapter 29 “The Big Bang”, section 29.4 “The Cosmic Microwave Background”';
const O29_5 = 'chapter 29 “The Big Bang”, section 29.5 “What Is the Universe Really Made Of?”';
const K1 = 'chapter 1 “The expanding Universe”';
const K2 = 'chapter 2 “Thermal history of the Universe”';
const K4 = 'chapter 4 “Cosmic Microwave Background: homogeneous Universe”';
const K7 = 'chapter 7 “Cosmic microwave background: perturbations”';

type Src = ['os' | 'kh', string];

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'cos-u1-1-1': { s: [['os', O26], ['os', O29_1], ['kh', K1]], note: 'Hubble’s law is not named in a title; these sections treat it.' },
  'cos-u1-1-2': { s: [['os', O29_2], ['kh', K1]], note: 'The Friedmann equations are not named in a title; these treat them.' },
  'cos-u1-1-3': { s: [['os', O29_2], ['kh', K1]], note: 'The scale factor is not named in a title; these treat it.' },
  'cos-u2-2-1': { s: [['os', O29_3], ['kh', K2]], note: 'Nucleosynthesis is a subsection (2.2.2) of the Khatri chapter, not its title.' },
  'cos-u2-2-2': { s: [['os', O29_4], ['kh', K4]], note: 'Recombination is not named in a title; these treat it.' },
  'cos-u3-3-1': { s: [['os', O29_4], ['kh', K4]] },
  'cos-u3-3-2': { s: [['kh', K7], ['os', O29_4]] },
  'cos-u4-4-1': { s: [['os', O28_4], ['os', O29_5]] },
  'cos-u4-4-2': { s: [['os', O29_5], ['os', O29_2]], note: 'Accelerating expansion is not named in a title; these sections treat it.' },
  'cos-u4-4-3': { s: [['os', O29_5], ['kh', K1]], note: 'The ΛCDM model is not named in a title; these treat its ingredients.' },
  'cos-u5-5-1': { s: [['os', O28_5], ['kh', K7]], note: 'Linear growth of perturbations is not named in a title; these treat it.' },
  'cos-u5-5-2': { s: [['os', O28_3], ['os', O28_5]] },
};

export function cosTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map(([b, ch], i) => {
    const src = b === 'os' ? OS : KH;
    return { id: `ref-cos-${id}-${i}`, title: `${src.title}, ${ch}`, author: src.author, url: src.url };
  });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withCosRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? cosTopicRefs(s.id) }));

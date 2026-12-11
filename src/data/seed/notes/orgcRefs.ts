import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Organic Chemistry topic.
 *
 * MC: OpenStax “Organic Chemistry: A Tenth Edition” by John E. McMurry.
 * Its Customization section states that the book “is licensed under a
 * Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC BY-NC-SA)
 * license”, read from the dedication-and-preface page on 2026-12-11.
 *
 * Citation here is at CHAPTER level. The book's own web pages do not
 * render a table of contents or a numbered section list to a fetch — a
 * section page shows only its own heading and unlabelled Next and
 * Previous links — so the 31 chapter titles below were read from the
 * official OpenStax study guide for this edition
 * (assets.openstax.org/oscms-prodcms/media/documents/OrganicChemistry10e-StudyGuide_G784CPZ.pdf)
 * on 2026-12-11. That document's own section headings are paraphrases
 * rather than the book's wording, so no section titles are cited.
 *
 * Where a topic's subject is not named in a chapter title — specific
 * rotation and enantiomeric excess, hydration equilibria, the
 * Woodward-Fieser rules, retrosynthetic planning, atom economy — the
 * topic says so in a note, and the report explains the limitation.
 */

const MC = {
  title: 'Organic Chemistry: A Tenth Edition',
  author: 'John E. McMurry (OpenStax)',
  url: 'https://openstax.org/books/organic-chemistry/pages/dedication-and-preface',
};

const C: Record<string, string> = {
  '1': 'Structure and Bonding',
  '2': 'Polar Covalent Bonds; Acids and Bases',
  '3': 'Organic Compounds: Alkanes and Their Stereochemistry',
  '4': 'Organic Compounds: Cycloalkanes and Their Stereochemistry',
  '5': 'Stereochemistry at Tetrahedral Centers',
  '6': 'An Overview of Organic Reactions',
  '7': 'Alkenes: Structure and Reactivity',
  '8': 'Alkenes: Reactions and Synthesis',
  '9': 'Alkynes: An Introduction to Organic Synthesis',
  '10': 'Organohalides',
  '11': 'Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations',
  '12': 'Structure Determination: Mass Spectrometry and Infrared Spectroscopy',
  '13': 'Structure Determination: Nuclear Magnetic Resonance Spectroscopy',
  '14': 'Conjugated Compounds and Ultraviolet Spectroscopy',
  '15': 'Benzene and Aromaticity',
  '16': 'Chemistry of Benzene: Electrophilic Aromatic Substitution',
  '17': 'Alcohols and Phenols',
  '19': 'Aldehydes and Ketones: Nucleophilic Addition Reactions',
  '20': 'Carboxylic Acids and Nitriles',
  '21': 'Carboxylic Acid Derivatives: Nucleophilic Acyl Substitution Reactions',
  '22': 'Carbonyl Alpha-Substitution Reactions',
  '23': 'Carbonyl Condensation Reactions',
  '31': 'Synthetic Polymers',
};

const MAP: Record<string, { c: string[]; note?: string }> = {
  'orgc-u1-1-1': { c: ['1'] },
  'orgc-u1-1-2': { c: ['2'] },
  'orgc-u2-2-1': { c: ['3', '4'] },
  'orgc-u2-2-2': { c: ['5'], note: 'Specific rotation and enantiomeric excess are not named in a chapter title; this chapter covers stereochemistry at tetrahedral centres, including optical activity and the resolution of enantiomers.' },
  'orgc-u3-3-1': { c: ['11', '10'] },
  'orgc-u3-3-2': { c: ['11', '6'] },
  'orgc-u4-4-1': { c: ['7'] },
  'orgc-u4-4-2': { c: ['8', '9'] },
  'orgc-u5-5-1': { c: ['15'] },
  'orgc-u5-5-2': { c: ['16'] },
  'orgc-u6-6-1': { c: ['19'], note: 'Hydration and acetal equilibrium constants are not named in a chapter title; this chapter covers nucleophilic addition to aldehydes and ketones, of which they are the equilibrium form.' },
  'orgc-u6-6-2': { c: ['21', '20', '22', '23'] },
  'orgc-u7-7-1': { c: ['12'] },
  'orgc-u7-7-2': { c: ['13', '14'], note: 'The Woodward–Fieser rules are not named in a chapter title; they belong to the chapter on conjugated compounds and ultraviolet spectroscopy cited here.' },
  'orgc-u8-8-1': { c: ['9', '6', '17'], note: 'Retrosynthetic analysis is not named in a chapter title; the chapter on alkynes is the book’s introduction to organic synthesis, and the other two supply the reaction overview and the alcohol chemistry a route turns on.' },
  'orgc-u8-8-2': { c: ['11', '31'], note: 'Atom economy, mass intensity and overall yield are not named in a chapter title; the chapter on substitution and elimination carries the book’s green-chemistry feature, and the polymer chapter is where process scale is discussed.' },
};

export function orgcTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.c.map((k) => ({
    id: `ref-orgc-${id}-c${k}`,
    title: `${MC.title}, chapter ${k} “${C[k]}”`,
    author: MC.author,
    url: MC.url,
  }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withOrgcRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? orgcTopicRefs(s.id) }));

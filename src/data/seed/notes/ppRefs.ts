import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Particle Physics topic:
 * - Niels Walet, “Nuclear and Particle Physics” (LibreTexts,
 *   CC BY-NC-SA 2.0), by chapter and section;
 * - Particle Data Group, Review of Particle Physics 2024 (S. Navas et al.,
 *   Phys. Rev. D 110, 030001; no licence stated, linked only), by review,
 *   written here as “chapter N” with the review number.
 * Topics whose subject is not named in a chapter or section title say so in a note.
 * The report is docs/verification/particle-physics.md.
 */

const WALET = 'https://phys.libretexts.org/Bookshelves/Nuclear_and_Particle_Physics/Nuclear_and_Particle_Physics_(Walet)';
const PDG_KIN = 'https://pdg.lbl.gov/2024/reviews/kinematics_and_cross_sections.html';
const PDG_EXP = 'https://pdg.lbl.gov/2024/reviews/experimental_methods_and_colliders.html';
const PDG_SM = 'https://pdg.lbl.gov/2024/reviews/standard_model_and_related.html';
const PDG_ASTRO = 'https://pdg.lbl.gov/2024/reviews/astro-cosmo.html';

type Book = 'walet' | 'pdgKin' | 'pdgExp' | 'pdgSm' | 'pdgAstro';
type Src = { book: Book; ch: string };

const PDG_TITLE = 'Review of Particle Physics 2024';
const PDG_AUTHOR = 'Particle Data Group (S. Navas et al., Phys. Rev. D 110, 030001)';
const BOOK: Record<Book, { title: string; author: string; url: string }> = {
  walet: { title: 'Nuclear and Particle Physics', author: 'Niels Walet (LibreTexts)', url: WALET },
  pdgKin: { title: PDG_TITLE, author: PDG_AUTHOR, url: PDG_KIN },
  pdgExp: { title: PDG_TITLE, author: PDG_AUTHOR, url: PDG_EXP },
  pdgSm: { title: PDG_TITLE, author: PDG_AUTHOR, url: PDG_SM },
  pdgAstro: { title: PDG_TITLE, author: PDG_AUTHOR, url: PDG_ASTRO },
};

const W2 = 'chapter 2 “Experimental Tools”';
const W6 = 'chapter 6 “The Four Fundamental Forces”';
const W7 = 'chapter 7 “Symmetries and Particle Physics”';
const W8 = 'chapter 8 “Symmetries of the theory of strong interactions”';
const W9 = 'chapter 9 “Relativistic Kinematics”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'pp-u1-1-1': { s: [{ book: 'walet', ch: W9 }, { book: 'pdgKin', ch: 'chapter 49 “Kinematics”' }] },
  'pp-u1-1-2': { s: [{ book: 'walet', ch: W9 }, { book: 'pdgKin', ch: 'chapter 49 “Kinematics”' }] },
  'pp-u2-2-1': { s: [{ book: 'walet', ch: `${W8}, section 8.3 “The quark model of strong interactions”` }] },
  'pp-u2-2-2': { s: [{ book: 'walet', ch: `${W7}, section 7.8 “Symmetries and Selection Rules”` }] },
  'pp-u3-3-1': { s: [{ book: 'walet', ch: `${W6}, section 6.4 “Weak Nuclear Force”` }, { book: 'pdgSm', ch: 'chapter 10 “Electroweak model and constraints on new physics”' }] },
  'pp-u3-3-2': { s: [{ book: 'walet', ch: `${W7}, section 7.10 “Broken Symmetries”` }, { book: 'pdgSm', ch: 'chapter 10 “Electroweak model and constraints on new physics”' }, { book: 'pdgSm', ch: 'chapter 11 “Higgs boson physics, status of”' }] },
  'pp-u3-3-3': { s: [{ book: 'walet', ch: `${W7}, section 7.6 “CP Violation”` }], note: 'Quark mixing is not named in the section title; this section and its chapter are the nearest.' },
  'pp-u4-4-1': { s: [{ book: 'walet', ch: `${W8}, section 8.5 “Color Symmetry”` }, { book: 'pdgSm', ch: 'chapter 9 “Quantum chromodynamics”' }] },
  'pp-u4-4-2': { s: [{ book: 'walet', ch: `${W8}, section 8.7 “Jets and QCD”` }, { book: 'pdgSm', ch: 'chapter 9 “Quantum chromodynamics”' }], note: 'Parton distributions are not named in the titles; the QCD review treats them.' },
  'pp-u5-5-1': { s: [{ book: 'pdgExp', ch: 'chapter 34 “Passage of particles through matter”' }, { book: 'walet', ch: W2 }] },
  'pp-u5-5-2': { s: [{ book: 'pdgExp', ch: 'chapter 35 “Particle detectors at accelerators”' }, { book: 'walet', ch: W2 }], note: 'Statistics of discovery is not named in the titles; these are the nearest.' },
  'pp-u6-6-1': { s: [{ book: 'pdgSm', ch: 'chapter 14 “Neutrino masses, mixing, and oscillations”' }] },
  'pp-u6-6-2': { s: [{ book: 'pdgAstro', ch: 'chapter 27 “Dark matter”' }] },
};

export function ppTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-pp-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withPpRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? ppTopicRefs(s.id) }));

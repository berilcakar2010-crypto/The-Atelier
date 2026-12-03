import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Number Theory topic: Raji, Elementary
 * Number Theory (CC BY, LibreTexts), with Judson, Abstract Algebra: Theory
 * and Applications (GNU FDL 1.3) where its chapters cover the same ground.
 * Chapter titles were read from the LibreTexts contents pages; topics are
 * matched to chapters by subject. The report is
 * docs/verification/number-theory.md.
 */

const RAJI: Record<number, string> = {
  1: 'Introduction', 2: 'Prime Numbers', 3: 'Congruences', 4: 'Multiplicative Number Theoretic Functions',
  5: 'Primitive Roots and Quadratic Residues', 6: 'Introduction to Continued Fractions',
  7: 'Introduction to Analytic Number Theory', 8: 'Other Topics in Number Theory',
};
const JUDSON: Record<number, string> = { 2: 'The Integers', 6: 'Cosets and Lagrange’s Theorem', 7: 'Introduction to Cryptography' };

const MAP: Record<string, { raji: number[]; judson?: number[] }> = {
  'nt-u1-1-1': { raji: [1], judson: [2] }, 'nt-u1-1-2': { raji: [1], judson: [2] },
  'nt-u1-1-3': { raji: [2], judson: [2] }, 'nt-u1-1-4': { raji: [2, 7] },
  'nt-u2-2-1': { raji: [3] }, 'nt-u2-2-2': { raji: [3] }, 'nt-u2-2-3': { raji: [3] }, 'nt-u2-2-4': { raji: [3], judson: [6] },
  'nt-u3-3-1': { raji: [4] }, 'nt-u3-3-2': { raji: [5] }, 'nt-u3-3-3': { raji: [5] },
  'nt-u4-4-1': { raji: [1, 3] }, 'nt-u4-4-2': { raji: [6] }, 'nt-u4-4-3': { raji: [8], judson: [7] },
};

export function ntTopicRefs(id: string): Reference[] {
  const m = MAP[id];
  if (!m) throw new Error(`No sources for ${id}`);
  const refs: Reference[] = [
    {
      id: `ref-raji-${id}`,
      title: `Elementary Number Theory: ${m.raji.map((c) => `ch. ${c} ${RAJI[c]}`).join('; ')}`,
      author: 'W. Raji (free online, Creative Commons Attribution licence; LibreTexts edition)',
      url: 'https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/Elementary_Number_Theory_(Raji)',
    },
  ];
  if (m.judson)
    refs.push({
      id: `ref-judson-${id}`,
      title: `Abstract Algebra: Theory and Applications: ${m.judson.map((c) => `ch. ${c} ${JUDSON[c]}`).join('; ')}`,
      author: 'T. W. Judson (free online, GNU Free Documentation Licence 1.3; LibreTexts edition)',
      url: 'https://math.libretexts.org/Bookshelves/Abstract_and_Geometric_Algebra/Abstract_Algebra:_Theory_and_Applications_(Judson)',
    });
  return refs;
}

/** Attaches the sources to each spec. */
export const withNtRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? ntTopicRefs(s.id) }));

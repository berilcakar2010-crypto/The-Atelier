import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Abstract Algebra topic: Judson, Abstract
 * Algebra: Theory and Applications (GNU FDL 1.3). Chapter numbers and titles
 * were read from the LibreTexts edition's contents page. The verification
 * report is docs/verification/abstract-algebra.md.
 */

const CH: Record<number, string> = {
  2: 'The Integers', 3: 'Groups', 4: 'Cyclic Groups', 5: 'Permutation Groups', 6: 'Cosets and Lagrange’s Theorem', 7: 'Introduction to Cryptography',
  9: 'Isomorphisms', 10: 'Normal Subgroups and Factor Groups', 11: 'Homomorphisms', 13: 'The Structure of Groups', 14: 'Group Actions', 15: 'The Sylow Theorems',
  16: 'Rings', 17: 'Polynomials', 18: 'Integral Domains', 21: 'Fields', 22: 'Finite Fields', 23: 'Galois Theory',
};

const MAP: Record<string, number[]> = {
  'aa-u1-1-1': [3], 'aa-u1-1-2': [3], 'aa-u1-1-3': [4, 9], 'aa-u1-1-4': [5, 9], 'aa-u1-1-5': [6, 7],
  'aa-u2-2-1': [9, 11], 'aa-u2-2-2': [10], 'aa-u2-2-3': [10], 'aa-u2-2-4': [11],
  'aa-u3-3-1': [14], 'aa-u3-3-2': [15], 'aa-u3-3-3': [13],
  'aa-u4-4-1': [16], 'aa-u4-4-2': [17], 'aa-u4-4-3': [16, 18], 'aa-u4-4-4': [18],
  'aa-u5-5-1': [21], 'aa-u5-5-2': [22], 'aa-u5-5-3': [23], 'aa-u5-5-4': [23, 10],
};

export function aaTopicRefs(id: string): Reference[] {
  const chs = MAP[id];
  if (!chs) throw new Error(`No sources for ${id}`);
  return [
    {
      id: `ref-judson-${id}`,
      title: `Abstract Algebra: Theory and Applications: ${chs.map((c) => `ch. ${c} ${CH[c]}`).join('; ')}`,
      author: 'T. W. Judson (free online, GNU Free Documentation Licence 1.3; LibreTexts edition)',
      url: 'https://math.libretexts.org/Bookshelves/Abstract_and_Geometric_Algebra/Abstract_Algebra:_Theory_and_Applications_(Judson)',
    },
  ];
}

/** Attaches the sources to each spec. */
export const withAaRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? aaTopicRefs(s.id) }));

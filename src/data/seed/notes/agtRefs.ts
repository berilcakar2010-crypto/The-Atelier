import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Advanced Graph Theory topic. Units 1–4
 * and 6 cite Diestel, Graph Theory; chapter titles were read from the
 * contents file on the book's site, which names no edition. Unit 5 cites
 * Spielman's draft Spectral and Algebraic Graph Theory (incomplete draft
 * dated April 2, 2025, all rights reserved; chapter titles from its chapter
 * list). Topics are matched to chapters by subject; the report is
 * docs/verification/advanced-graph-theory.md.
 */

const DIESTEL: Record<number, string> = {
  2: 'Matching, Covering and Packing', 3: 'Connectivity', 5: 'Colouring', 6: 'Flows', 7: 'Extremal Graph Theory', 9: 'Ramsey Theory for Graphs', 11: 'Random Graphs',
};
const SPIELMAN: Record<number, string> = {
  3: 'The Laplacian and Graph Drawing',
  4: 'Adjacency matrices, Eigenvalue Interlacing, and the Perron-Frobenius Theorem',
  5: 'Fundamental Graphs',
  13: 'Random Spanning Trees',
  19: 'Independent Sets and Coloring',
  21: 'Cheeger’s Inequality',
  27: 'Properties of Expander Graphs',
};

/** [Diestel chapters, Spielman chapters]. */
const MAP: Record<string, [number[], number[]]> = {
  'agt-u1-1-1': [[2], []], 'agt-u1-1-2': [[2], []], 'agt-u1-1-3': [[2], []],
  'agt-u2-2-1': [[3], []], 'agt-u2-2-2': [[3], []], 'agt-u2-2-3': [[6], []],
  'agt-u3-3-1': [[5], []], 'agt-u3-3-2': [[5], []], 'agt-u3-3-3': [[5], []],
  'agt-u4-4-1': [[7], []], 'agt-u4-4-2': [[9], []], 'agt-u4-4-3': [[7], []],
  'agt-u5-5-1': [[], [4, 5, 19]], 'agt-u5-5-2': [[], [3, 13]], 'agt-u5-5-3': [[], [21, 27]],
  'agt-u6-6-1': [[11], []], 'agt-u6-6-2': [[11], []], 'agt-u6-6-3': [[11], []],
};

export function agtTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [d, s] = row;
  const refs: Reference[] = [];
  if (d.length)
    refs.push({
      id: `ref-diestel-${id}`,
      title: `Graph Theory: ${d.map((c) => `chapter “${DIESTEL[c]}” (${c})`).join('; ')}`,
      author: 'R. Diestel (Springer GTM; free electronic edition on the book’s site)',
      url: 'https://www.diestel-graph-theory.com/',
    });
  if (s.length)
    refs.push({
      id: `ref-spielman-${id}`,
      title: `Spectral and Algebraic Graph Theory: ${s.map((c) => `chapter “${SPIELMAN[c]}” (${c})`).join('; ')}`,
      author: 'D. A. Spielman (incomplete draft, April 2025)',
      url: 'https://www.cs.yale.edu/homes/spielman/sagt',
    });
  return refs;
}

/** Attaches the sources to each spec. */
export const withAgtRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? agtTopicRefs(s.id) }));

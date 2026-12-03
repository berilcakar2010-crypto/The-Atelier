import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter- and section-level sources for every Foundations of Mathematics
 * topic. Book of Proof chapter titles were read from the Open Textbook
 * Library record of the third edition; Precalculus 2e section titles from the
 * LibreTexts edition. The verification report is
 * docs/verification/foundations-of-mathematics.md.
 */

const PRECALC: Record<string, string> = {
  '3.2': 'Complex Numbers', '3.4': 'Power Functions and Polynomial Functions', '3.6': 'Dividing Polynomials', '3.7': 'Zeros of Polynomial Functions', '3.8': 'Rational Functions',
  '4.2': 'Exponential Functions', '4.4': 'Logarithmic Functions', '4.6': 'Logarithmic Properties', '4.7': 'Exponential and Logarithmic Equations', '4.8': 'Exponential and Logarithmic Models',
  '5.2': 'Angles', '5.3': 'Unit Circle - Sine and Cosine Functions', '5.4': 'The Other Trigonometric Functions',
  '11.2': 'Sequences and Their Notations', '11.3': 'Arithmetic Sequences', '11.4': 'Geometric Sequences', '11.5': 'Series and Their Notations',
};

/** [Book of Proof chapter titles, Precalculus 2e sections]. */
type Row = [string[], string[]];

const MAP: Record<string, Row> = {
  'fm-u1-1-1': [['Logic'], []],
  'fm-u1-1-2': [['Logic'], []],
  'fm-u1-1-3': [['Direct Proof', 'Proving Non-Conditional Statements'], []],
  'fm-u1-1-4': [['Contrapositive Proof', 'Proof by Contradiction', 'Disproof'], []],
  'fm-u1-1-5': [['Mathematical Induction'], []],
  'fm-u2-2-1': [['Sets', 'Proofs Involving Sets', 'Counting'], []],
  'fm-u2-2-2': [['Relations'], []],
  'fm-u2-2-3': [['Functions'], []],
  'fm-u2-2-4': [['Cardinality of Sets'], []],
  'fm-u3-3-1': [['Direct Proof', 'Mathematical Induction'], []],
  'fm-u3-3-2': [['Proof by Contradiction'], []],
  'fm-u3-3-3': [['Proofs in Calculus'], []],
  'fm-u3-3-4': [[], ['3.2']],
  'fm-u4-4-1': [[], ['3.4', '3.6', '3.7', '3.8']],
  'fm-u4-4-2': [[], ['4.2', '4.4', '4.6', '4.7', '4.8']],
  'fm-u4-4-3': [[], ['5.2', '5.3', '5.4']],
  'fm-u4-4-4': [['Mathematical Induction'], ['11.2', '11.3', '11.4', '11.5']],
};

export function fmTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [ch, sec] = row;
  const refs: Reference[] = [];
  if (ch.length)
    refs.push({
      id: `ref-hammack-${id}`,
      title: `Book of Proof, 3rd ed.: ${ch.join('; ')}`,
      author: 'R. Hammack (free online, Creative Commons licence)',
      url: 'https://www.people.vcu.edu/~rhammack/BookOfProof/',
    });
  if (sec.length)
    refs.push({
      id: `ref-precalc2e-${id}`,
      title: `Precalculus 2e: ${sec.map((s) => `§${s} ${PRECALC[s]}`).join('; ')}`,
      author: 'J. Abramson et al., OpenStax (CC BY 4.0; LibreTexts edition)',
      url: 'https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)',
    });
  return refs;
}

/** Attaches the sources to each spec. */
export const withFmRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? fmTopicRefs(s.id) }));

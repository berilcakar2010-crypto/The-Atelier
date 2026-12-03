import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Differential Geometry topic: Shifrin,
 * Differential Geometry: A First Course in Curves and Surfaces (free online
 * from the author, University of Georgia, April 2021 version) for units 1–3
 * and the hyperbolic plane, and Carroll, Lecture Notes on General Relativity
 * (arXiv gr-qc/9712019, December 1997) for units 4–5. Shifrin's section
 * numbers and titles were read from its table of contents; Carroll's notes
 * are cited by chapter title, as the contents page gives no numbers. Topics
 * are matched to sections by subject. The report is
 * docs/verification/differential-geometry.md.
 */

const SHI: Record<string, string> = {
  '1.1': '§1.1 Examples, Arclength Parametrization',
  '1.2': '§1.2 Local Theory: Frenet Frame',
  '1.3': '§1.3 Some Global Results',
  '2.1': '§2.1 Parametrized Surfaces and the First Fundamental Form',
  '2.2': '§2.2 The Gauss Map and the Second Fundamental Form',
  '2.3': '§2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory',
  '2.4': '§2.4 Covariant Differentiation, Parallel Translation, and Geodesics',
  '3.1': '§3.1 Holonomy and the Gauss-Bonnet Theorem',
  '3.2': '§3.2 An Introduction to Hyperbolic Geometry',
  '3.3': '§3.3 Surface Theory with Differential Forms',
};
const CAR = { man: 'chapter “Manifolds”', curv: 'chapter “Curvature”', schw: 'chapter “The Schwarzschild Solution and Black Holes”' } as const;

const MAP: Record<string, { shi?: string[]; car?: (keyof typeof CAR)[] }> = {
  'dg-u1-1-1': { shi: ['1.1'] }, 'dg-u1-1-2': { shi: ['1.1', '1.2'] }, 'dg-u1-1-3': { shi: ['1.2'] }, 'dg-u1-1-4': { shi: ['1.3'] },
  'dg-u2-2-1': { shi: ['2.1'] }, 'dg-u2-2-2': { shi: ['2.1'] }, 'dg-u2-2-3': { shi: ['2.1', '2.3'] },
  'dg-u3-3-1': { shi: ['2.2'] }, 'dg-u3-3-2': { shi: ['2.2'] }, 'dg-u3-3-3': { shi: ['2.3'] }, 'dg-u3-3-4': { shi: ['2.4'] }, 'dg-u3-3-5': { shi: ['3.1'] },
  'dg-u4-4-1': { car: ['man'] }, 'dg-u4-4-2': { car: ['man'] }, 'dg-u4-4-3': { car: ['man'], shi: ['3.3'] },
  'dg-u5-5-1': { shi: ['3.2'], car: ['man'] }, 'dg-u5-5-2': { car: ['curv'], shi: ['2.4', '3.1'] }, 'dg-u5-5-3': { car: ['curv', 'schw'] },
};

export function dgTopicRefs(id: string): Reference[] {
  const m = MAP[id];
  if (!m) throw new Error(`No sources for ${id}`);
  const refs: Reference[] = [];
  const shifrin = () =>
    m.shi &&
    refs.push({
      id: `ref-shifrin-${id}`,
      title: `Differential Geometry: A First Course in Curves and Surfaces: ${m.shi.map((s) => SHI[s]).join('; ')}`,
      author: 'T. Shifrin (free online from the author, University of Georgia)',
      url: 'https://www.math.uga.edu/sites/default/files/inline-files/ShifrinDiffGeo.pdf',
    });
  const carroll = () =>
    m.car &&
    refs.push({
      id: `ref-carroll-${id}`,
      title: `Lecture Notes on General Relativity: ${m.car.map((c) => CAR[c]).join('; ')}`,
      author: 'S. M. Carroll (arXiv gr-qc/9712019)',
      url: 'https://arxiv.org/abs/gr-qc/9712019',
    });
  // Units 4–5 lead with Carroll, except the hyperbolic plane, which leads with Shifrin.
  if (id.startsWith('dg-u4') || id === 'dg-u5-5-2' || id === 'dg-u5-5-3') {
    carroll();
    shifrin();
  } else {
    shifrin();
    carroll();
  }
  return refs;
}

/** Attaches the sources to each spec. */
export const withDgRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? dgTopicRefs(s.id) }));

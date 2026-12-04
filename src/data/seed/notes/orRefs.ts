import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Optimization & OR topic:
 * - Christopher Griffin, Linear Programming: Lecture Notes, version 1.8.3.1,
 *   Penn State MATH 484 (CC BY-NC-SA 3.0 US), by chapter and section as
 *   listed in its table of contents;
 * - Applied Combinatorics, Open Textbook Library edition (CC BY-SA 4.0), by
 *   chapter title only, since the record lists no sections;
 * - Kyle Siegrist, Probability, Mathematical Statistics, Stochastic
 *   Processes (CC BY 2.0), for queues.
 * Griffin’s contents list no sections on sensitivity analysis, integer
 * programming, gradient descent or stochastic gradient descent; those topics
 * cite the nearest sections and say so in a note. The report is
 * docs/verification/optimization.md.
 */

const GRIFFIN = 'https://roam.libraries.psu.edu/system/files/e-books/MATH484-Linear_Programming.pdf';
const AC = 'https://open.umn.edu/opentextbooks/textbooks/applied-combinatorics';
const SIEGRIST = 'https://www.randomservices.org/random/';

type Row = { g?: [string, number, string[]][]; ac?: [string, number][]; siegrist?: [string, number, string[]]; note?: string };

const CH1 = 'Introduction to Optimization';
const CH2 = 'Simple Linear Programming Problems';
const CH4 = 'Convex Sets, Functions and Cones and Polyhedral Theory';
const CH5 = 'The Simplex Method';
const CH7 = 'Degeneracy and Convergence';
const CH8 = 'The Revised Simplex Method and Optimality Conditions';
const CH9 = 'Duality';

const MAP: Record<string, Row> = {
  'or-u1-1-1': { g: [[CH1, 1, ['1. A General Maximization Formulation']], [CH2, 2, ['1. Modeling Assumptions in Linear Programming']]] },
  'or-u1-1-2': { g: [[CH1, 1, ['1. A General Maximization Formulation']], [CH2, 2, ['1. Modeling Assumptions in Linear Programming']]] },
  'or-u2-2-1': { g: [[CH2, 2, ['2. Graphically Solving Linear Programs Problems with Two Variables (Bounded Case)', '4. Problems with Alternative Optimal Solutions', '5. Problems with No Solution', '6. Problems with Unbounded Feasible Regions']], [CH5, 5, ['1. Linear Programming and Extreme Points']]] },
  'or-u2-2-2': { g: [[CH5, 5, ['3. The Simplex Algorithm–Algebraic Form', '4. Simplex Method–Tableau Form', '5. Identifying Unboundedness', '7. Degeneracy and Convergence']], [CH7, 7, ['3. Bland’s Rule, Entering Variable Rules and Other Considerations']]] },
  'or-u2-2-3': { g: [[CH9, 9, ['1. The Dual Problem', '2. Weak Duality', '3. Strong Duality', '5. Economic Interpretation of the Dual Problem']]] },
  'or-u2-2-4': { g: [[CH9, 9, ['5. Economic Interpretation of the Dual Problem']], [CH8, 8, ['4. Relating the KKT Conditions to the Tableau']]], note: 'Griffin’s contents list no section on sensitivity analysis; the sections cited cover shadow prices and the final tableau that ranging uses.' },
  'or-u3-3-1': { g: [[CH2, 2, ['1. Modeling Assumptions in Linear Programming']], [CH9, 9, ['6. The Dual Simplex Method']]], note: 'Neither source lists a section on integer programming or branch and bound; the sections cited cover the modelling assumptions of linear programming, which integer programs relax, and the dual simplex method used to re-solve subproblems.' },
  'or-u3-3-2': { ac: [['Graph Algorithms', 12]] },
  'or-u3-3-3': { ac: [['Network Flows', 13], ['Combinatorial Applications of Network Flows', 14]] },
  'or-u4-4-1': { g: [[CH4, 4, ['1. Convex Sets', '2. Convex and Concave Functions', '3. Polyhedral Sets']]] },
  'or-u4-4-2': { g: [[CH8, 8, ['2. Farkas’ Lemma and Theorems of the Alternative', '3. The Karush-Kuhn-Tucker Conditions']]] },
  'or-u5-5-1': { g: [[CH1, 1, ['3. Gradients, Constraints and Optimization']]], note: 'Griffin’s section covers gradients and the direction of steepest ascent; no gradient-descent algorithm is named in the contents.' },
  'or-u5-5-2': { g: [[CH1, 1, ['3. Gradients, Constraints and Optimization']]], note: 'No source used for this course covers stochastic gradient descent; the section cited covers gradients only.' },
  'or-u5-5-3': { siegrist: ['Markov Processes', 15, ['Continuous Time Birth-Death Chains', 'Queuing Chains']], note: 'Little’s law and Monte Carlo standard errors are not named in the sections cited.' },
};

const q = (xs: string[]) => xs.map((s) => `“${s}”`).join(', ');

export function orTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  for (const [chapter, n, sections] of row.g ?? []) {
    out.push({ id: `ref-griffin-${id}-${n}`, title: `Linear Programming: Lecture Notes, chapter ${n} “${chapter}”, sections ${q(sections)}`, author: 'Christopher Griffin (CC BY-NC-SA 3.0 US)', url: GRIFFIN });
  }
  for (const [chapter, n] of row.ac ?? []) {
    out.push({ id: `ref-ac-${id}-${n}`, title: `Applied Combinatorics, chapter ${n} “${chapter}”`, author: 'Open Textbook Library (CC BY-SA 4.0)', url: AC });
  }
  if (row.siegrist) {
    const [chapter, n, sections] = row.siegrist;
    out.push({ id: `ref-siegrist-${id}`, title: `Probability, Mathematical Statistics, Stochastic Processes: chapter ${n} “${chapter}”, sections ${q(sections)}`, author: 'Kyle Siegrist (CC BY 2.0)', url: SIEGRIST });
  }
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withOrRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? orTopicRefs(s.id) }));

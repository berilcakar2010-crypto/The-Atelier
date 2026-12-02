import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Linear Algebra topic, so a learner can check
 * each lesson against a textbook chapter and a lecture. Section titles were
 * copied from the books' own contents (Strang 6th ed. contents PDF; Hefferon's
 * LaTeX source, version of 2021-10-12) and the MIT OCW 18.06 lecture list.
 * The full verification report is docs/verification/linear-algebra.md.
 */

const STRANG: Record<string, string> = {
  '1.1': 'Vectors and Linear Combinations', '1.2': 'Lengths and Angles from Dot Products', '1.3': 'Matrices and Their Column Spaces', '1.4': 'Matrix Multiplication AB and CR',
  '2.1': 'Elimination and Back Substitution', '2.2': 'Elimination Matrices and Inverse Matrices', '2.3': 'Matrix Computations and A = LU',
  '3.1': 'Vector Spaces and Subspaces', '3.2': 'Computing the Nullspace by Elimination: A = CR', '3.3': 'The Complete Solution to Ax = b', '3.4': 'Independence, Basis, and Dimension', '3.5': 'Dimensions of the Four Subspaces',
  '4.1': 'Orthogonality of Vectors and Subspaces', '4.2': 'Projections onto Lines and Subspaces', '4.3': 'Least Squares Approximations', '4.4': 'Orthonormal Bases and Gram-Schmidt',
  '5.1': '3 by 3 Determinants and Cofactors', '5.2': 'Computing and Using Determinants', '5.3': 'Areas and Volumes by Determinants',
  '6.1': 'Introduction to Eigenvalues', '6.2': 'Diagonalizing a Matrix', '6.3': 'Symmetric Positive Definite Matrices', '6.4': 'Complex Numbers and Vectors and Matrices',
  '7.1': 'Singular Values and Singular Vectors', '7.2': 'Image Processing by Linear Algebra', '7.3': 'Principal Component Analysis (PCA by the SVD)',
  '8.1': 'The Idea of a Linear Transformation', '8.2': 'The Matrix of a Linear Transformation', '8.3': 'The Search for a Good Basis',
  '9.1': 'Minimizing a Multivariable Function', '10.3': 'Mean, Variance, and Covariance', 'A8': 'Appendix 8: Markov Matrices and Perron-Frobenius',
};

const OCW: Record<number, string> = {
  1: 'The geometry of linear equations', 2: 'Elimination with matrices', 3: 'Multiplication and inverse matrices', 4: 'Factorization into A = LU', 5: 'Transposes, permutations, spaces Rⁿ',
  6: 'Column space and nullspace', 7: 'Solving Ax = 0: pivot variables, special solutions', 8: 'Solving Ax = b: row reduced form R', 9: 'Independence, basis, and dimension', 10: 'The four fundamental subspaces',
  14: 'Orthogonal vectors and subspaces', 15: 'Projections onto subspaces', 16: 'Projection matrices and least squares', 17: 'Orthogonal matrices and Gram-Schmidt',
  18: 'Properties of determinants', 19: 'Determinant formulas and cofactors', 20: 'Cramer’s rule, inverse matrix, and volume', 21: 'Eigenvalues and eigenvectors', 22: 'Diagonalization and powers of A',
  24: 'Markov matrices; Fourier series', 25: 'Symmetric matrices and positive definiteness', 26: 'Complex matrices; fast Fourier transform', 27: 'Positive definite matrices and minima', 28: 'Similar matrices and Jordan form',
  29: 'Singular value decomposition', 30: 'Linear transformations and their matrices', 31: 'Change of basis; image compression',
};

/** [Strang sections, Hefferon sections (chapter.section — subsection or Topic), OCW 18.06 lectures, extra sources]. */
type Row = [string[], string[], number[], Reference[]?];

const NOVEMBRE: Reference = { id: 'ref-novembre-2008', title: 'Genes mirror geography within Europe', author: 'J. Novembre et al., Nature 456, 98–101 (2008)', url: 'https://pubmed.ncbi.nlm.nih.gov/18758442/', note: 'PCA of European genotypes reproduces the map.' };
const ECKART: Reference = { id: 'ref-eckart-young-1936', title: 'The approximation of one matrix by another of lower rank', author: 'C. Eckart & G. Young, Psychometrika 1, 211–218 (1936)', url: 'https://www.doi.org/10.1007/BF02288367' };
const HMT: Reference = { id: 'ref-hmt-2011', title: 'Finding structure with randomness: probabilistic algorithms for constructing approximate matrix decompositions', author: 'N. Halko, P.-G. Martinsson & J. A. Tropp, SIAM Review 53 (2011)', url: 'https://arxiv.org/abs/0909.4061' };
const KOREN: Reference = { id: 'ref-koren-2009', title: 'Matrix factorization techniques for recommender systems', author: 'Y. Koren, R. Bell & C. Volinsky, IEEE Computer 42(8) (2009)', url: 'https://dblp.org/rec/journals/computer/KorenBV09' };
const CUNNINGHAM: Reference = { id: 'ref-cunningham-yu-2014', title: 'Dimensionality reduction for large-scale neural recordings', author: 'J. P. Cunningham & B. M. Yu, Nature Neuroscience 17, 1500–1509 (2014)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4433019' };
const CANDES: Reference = { id: 'ref-candes-2006', title: 'Robust uncertainty principles: exact signal reconstruction from highly incomplete frequency information', author: 'E. Candès, J. Romberg & T. Tao, IEEE Trans. Inf. Theory 52 (2006)', url: 'https://arxiv.org/abs/math/0409186' };

const MAP: Record<string, Row> = {
  'la-u1-1-1': [['2.1'], ['One.I.1 Gauss’s Method'], [1, 2]],
  'la-u1-1-2': [['3.2'], ['One.III.1 Gauss-Jordan Reduction'], [7, 8]],
  'la-u1-1-3': [['1.1', '1.3'], ['One.I.2 Describing the Solution Set', 'One.II Linear Geometry'], [1]],
  'la-u1-1-4': [['3.3'], ['One.I.3 General = Particular + Homogeneous'], [8]],
  'la-u2-2-1': [['1.4'], ['Three.IV.2–3 Matrix Multiplication'], [3]],
  'la-u2-2-2': [['2.2'], ['Three.IV.4 Inverses'], [3]],
  'la-u2-2-3': [['2.2', '3.5'], ['Three.IV.4 Inverses'], [3, 10]],
  'la-u2-2-4': [['2.3'], ['Topic: Accuracy of Computations'], [4]],
  'la-u3-3-1': [['3.1'], ['Two.I.2 Subspaces and Spanning Sets'], [5, 6]],
  'la-u3-3-2': [['3.1', '3.2'], ['Three.II.2 Range Space and Null Space'], [6, 7]],
  'la-u3-3-3': [['3.4'], ['Two.II Linear Independence'], [9]],
  'la-u3-3-4': [['3.4'], ['Two.III.1 Basis', 'Two.III.2 Dimension'], [9]],
  'la-u3-3-5': [['8.2', '8.3'], ['Three.V.1 Changing Representations of Vectors'], [31]],
  'la-u3-3-6': [['3.5'], ['Two.III.3 Vector Spaces and Linear Systems'], [10]],
  'la-u4-4-1': [['5.1'], ['Four.III Laplace’s Formula'], [19]],
  'la-u4-4-2': [['5.2'], ['Four.I.2 Properties of Determinants'], [18]],
  'la-u4-4-3': [['5.3'], ['Four.II Geometry of Determinants'], [20]],
  'la-u4-4-4': [['5.2', '5.3'], ['Topic: Cramer’s Rule'], [20]],
  'la-u5-5-1': [['8.1'], ['Three.II.1 Homomorphisms: Definition'], [30]],
  'la-u5-5-2': [['8.2'], ['Three.III Computing Linear Maps'], [30]],
  'la-u5-5-3': [['8.1', '3.5'], ['Three.II.2 Range Space and Null Space'], [30]],
  'la-u5-5-4': [['3.5'], ['Three.II.2 Range Space and Null Space'], [10]],
  'la-u5-5-5': [['8.2', '8.3'], ['Three.V.2 Changing Map Representations', 'Five.II.1 Similarity'], [28]],
  'la-u6-6-1': [['6.1'], ['Five.II.3 Eigenvalues and Eigenvectors', 'Topic: Page Ranking'], [21]],
  'la-u6-6-2': [['6.1'], ['Five.II.3 Eigenvalues and Eigenvectors'], [21]],
  'la-u6-6-3': [['6.2'], ['Five.II.2 Diagonalizability', 'Topic: Linear Recurrences'], [22]],
  'la-u6-6-4': [['6.4'], ['Five.I Complex Vector Spaces'], [26]],
  'la-u6-6-5': [['6.2', 'A8'], ['Topic: Markov Chains', 'Topic: Stable Populations', 'Topic: Page Ranking'], [22, 24]],
  'la-u7-7-1': [['1.2', '4.1'], ['One.II.2 Lengths and Angles', 'Topic: Inner Product'], [14]],
  'la-u7-7-2': [['4.2'], ['Three.VI.1 Orthogonal Projection Into a Line', 'Three.VI.3 Projection Into a Subspace'], [15]],
  'la-u7-7-3': [['4.4'], ['Three.VI.2 Gram-Schmidt Orthogonalization'], [17]],
  'la-u7-7-4': [['4.3'], ['Topic: Line of Best Fit'], [16]],
  'la-u7-7-5': [['4.4'], ['Three.VI.2 Gram-Schmidt Orthogonalization'], [17]],
  'la-u8-8-1': [['6.3'], [], [25]],
  'la-u8-8-2': [['6.3', '9.1'], [], [27]],
  'la-u8-8-3': [['7.1'], [], [29], [KOREN]],
  'la-u8-8-4': [['7.2'], [], [31], [ECKART, HMT]],
  'la-u8-8-5': [['7.3', '10.3'], [], [29], [NOVEMBRE, CUNNINGHAM]],
};
// Compressed sensing is mentioned as an interpretation question in rank–nullity.
MAP['la-u5-5-4'][3] = [CANDES];

export function laTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [s, h, l, extra = []] = row;
  const refs: Reference[] = [
    {
      id: `ref-strang6-${id}`,
      title: `Introduction to Linear Algebra, 6th ed.: ${s.map((k) => (k.startsWith('A') ? STRANG[k] : `§${k} ${STRANG[k]}`)).join('; ')}`,
      author: 'G. Strang (Wellesley-Cambridge Press, 2023)',
      url: 'https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html',
    },
  ];
  if (h.length) refs.push({ id: `ref-hefferon-${id}`, title: `Linear Algebra (free textbook): ${h.join('; ')}`, author: 'J. Hefferon', url: 'https://hefferon.net/linearalgebra/' });
  if (l.length)
    refs.push({
      id: `ref-ocw1806-${id}`,
      title: `MIT 18.06 video lectures: ${l.map((n) => `${n}. ${OCW[n]}`).join('; ')}`,
      author: 'G. Strang, MIT OpenCourseWare',
      url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/',
    });
  return [...refs, ...extra];
}

/** Attaches the section-level sources to each spec. */
export const withLaRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? laTopicRefs(s.id) }));

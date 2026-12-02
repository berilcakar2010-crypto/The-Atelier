import type { BenchSpec } from '../types';
import { fmt, match, order, pick, sort } from './helpers';
import { parallelogram, planeDial, seg, vfmt } from './laKit';

const r = String.raw;
const { hypot, abs } = Math;

/** Linear Algebra benches, units 1–4. */
export const LA_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'la-u1-1-1',
    title: 'Where the Lines Cross',
    intro: 'Find a solution by eye, then by elimination.',
    rounds: [
      planeDial({
        prompt: r`Slide the point along the line $x_1+2x_2=5$ until it also lies on $3x_1-x_2=1$.`,
        label: 'x₁', range: [-3, 5], step: 0.05, start: -2,
        value: (x) => 3 * x - (5 - x) / 2, target: 1, tol: 0.4,
        readout: (x) => `point = ${vfmt([x, (5 - x) / 2])}, 3x₁ − x₂ = ${fmt(3 * x - (5 - x) / 2, 2)}`,
        reveal: (x) => `You stopped at x₁ = ${fmt(x, 2)}. The lines cross at (1, 2): the unique solution.`,
        draw: (x) => [[[-3.6, 4.3], [5.6, -0.3]], [[-1, -4], [2, 5]], seg([x, (5 - x) / 2], [x, 0])],
        dots: (x) => [[x, (5 - x) / 2]],
        x: [-3.6, 5.6], y: [-1, 4],
        why: r`A solution must satisfy every equation: geometrically, it lies on every line. $R_2-3R_1$ gives $-7x_2=-14$, so $x_2=2$, $x_1=1$.`,
      }),
      pick('Pick every **elementary row operation**.', [
        [r`Add $-3$ times row 1 to row 2`, true],
        ['Swap rows 2 and 3', true],
        [r`Multiply row 1 by $\tfrac12$`, true],
        ['Multiply row 3 by 0', false],
        ['Square every entry of row 2', false],
        ['Delete a row you do not like', false],
      ], 'Elementary operations are reversible: replacement, interchange and non-zero scaling. They never change the solution set.'),
      sort('How many solutions?', ['None', 'Exactly one', 'Infinitely many'], [
        ['Two parallel, distinct lines', 0],
        ['Two lines crossing at a point', 1],
        ['The same line written twice', 2],
        [r`A row reduces to $[0\ 0\mid 3]$`, 0],
        ['Three planes meeting along a common line', 2],
        ['A pivot in every column, no contradiction', 1],
      ], 'Linear systems have 0, 1 or infinitely many solutions, never exactly 2.'),
    ],
  },
  {
    id: 'la-u1-1-2',
    title: 'The Echelon Staircase',
    intro: 'Recognise echelon forms and run the row-reduction algorithm.',
    rounds: [
      sort('Classify each matrix.', ['Reduced echelon form', 'Echelon form, not reduced', 'Not echelon form'], [
        [r`$\begin{bmatrix}1&0&2\\0&1&3\end{bmatrix}$`, 0],
        [r`$\begin{bmatrix}1&0&0\\0&0&1\\0&0&0\end{bmatrix}$`, 0],
        [r`$\begin{bmatrix}2&1&4\\0&3&1\end{bmatrix}$`, 1],
        [r`$\begin{bmatrix}1&5&0\\0&0&2\end{bmatrix}$`, 1],
        [r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`, 2],
        [r`$\begin{bmatrix}1&2\\0&0\\0&1\end{bmatrix}$`, 2],
      ], 'Echelon: zero rows at the bottom, each leading entry to the right of the one above, zeros below it. Reduced: also leading 1s with zeros above.'),
      order('Put the row-reduction algorithm in order.', [
        'Find the leftmost non-zero column: it holds the first pivot',
        'Swap rows if needed so the pivot entry is non-zero',
        'Use replacements to create zeros below the pivot',
        'Cover that row and repeat on the rows below',
        'Working upward from the last pivot, create zeros above each pivot and scale pivots to 1',
      ], 'Forward phase gives an echelon form; the backward phase gives the unique reduced echelon form.'),
      match('Match the reduced echelon form to its solution set (variables x₁, x₂, x₃).', [
        [r`$\left[\begin{array}{ccc|c}1&0&0&2\\0&1&0&1\\0&0&1&4\end{array}\right]$`, 'Unique solution (2, 1, 4)'],
        [r`$\left[\begin{array}{ccc|c}1&0&3&2\\0&1&-1&1\\0&0&0&0\end{array}\right]$`, 'A line: x₃ is free'],
        [r`$\left[\begin{array}{ccc|c}1&2&0&0\\0&0&1&0\\0&0&0&1\end{array}\right]$`, 'No solution'],
        [r`$\left[\begin{array}{ccc|c}1&2&-1&5\\0&0&0&0\\0&0&0&0\end{array}\right]$`, 'A plane: two free variables'],
      ], 'Pivot columns give basic variables; others are free. A pivot in the last column means inconsistency.'),
    ],
  },
  {
    id: 'la-u1-1-3',
    title: 'Mix the Columns',
    intro: 'Reach a target vector as a combination of two columns.',
    rounds: [
      planeDial({
        prompt: r`$\mathbf a_1=(1,0.5)$, $\mathbf a_2=(-1,1)$. The first weight is fixed at 2. Turn the second weight $c$ until $2\mathbf a_1+c\,\mathbf a_2$ lands on $\mathbf b=(0.5,2.5)$.`,
        label: 'c', range: [-3, 3], step: 0.05, start: -1,
        value: (c) => hypot(2 - c - 0.5, 1 + c - 2.5), target: 0, tol: 0.3,
        readout: (c) => `2a₁ + c·a₂ = ${vfmt([2 - c, 1 + c])}`,
        reveal: (c) => `c = ${fmt(c, 2)}. The exact weight is 1.5: b = 2a₁ + 1.5a₂, so Ax = b has solution x = (2, 1.5).`,
        draw: (c) => [seg([2, 1]), seg([2 - c, 1 + c], [2, 1]), [[0, 0], [0.5, 2.5]]],
        dots: (c) => [[2 - c, 1 + c], [0.5, 2.5]],
        x: [-2.6, 4.4], y: [-0.6, 2.9],
        why: r`$A\mathbf x$ is the combination $x_1\mathbf a_1+x_2\mathbf a_2$ of the columns. Solving $A\mathbf x=\mathbf b$ means finding the weights that reach $\mathbf b$.`,
      }),
      match('Match the three ways of writing the same problem.', [
        [r`$2x_1-x_2=3,\ x_1+4x_2=5$`, 'A system of equations'],
        [r`$x_1\begin{bmatrix}2\\1\end{bmatrix}+x_2\begin{bmatrix}-1\\4\end{bmatrix}=\begin{bmatrix}3\\5\end{bmatrix}$`, 'A vector equation'],
        [r`$\begin{bmatrix}2&-1\\1&4\end{bmatrix}\mathbf x=\begin{bmatrix}3\\5\end{bmatrix}$`, 'A matrix equation'],
        [r`$\left[\begin{array}{cc|c}2&-1&3\\1&4&5\end{array}\right]$`, 'The augmented matrix'],
      ], 'All four have the same solution set; each viewpoint helps in a different way.'),
      pick(r`Pick every statement equivalent to “$A\mathbf x=\mathbf b$ is consistent for every $\mathbf b$ in $\mathbb R^m$”.`, [
        [r`The columns of $A$ span $\mathbb R^m$`, true],
        [r`$A$ has a pivot in every row`, true],
        [r`Every $\mathbf b$ is a combination of the columns of $A$`, true],
        [r`$A$ has a pivot in every column`, false],
        [r`$A$ is square`, false],
      ], 'Spanning is about rows having pivots (no zero row that could become a contradiction).'),
    ],
  },
  {
    id: 'la-u1-1-4',
    title: 'Shift the Solution Set',
    intro: 'See how the solutions of Ax = b relate to those of Ax = 0.',
    rounds: [
      sort(r`$A\mathbf x=\mathbf 0$ (homogeneous) or $A\mathbf x=\mathbf b$, $\mathbf b\ne\mathbf 0$?`, ['Only the homogeneous system', 'Only the non-homogeneous system', 'Both'], [
        [r`Always has the solution $\mathbf x=\mathbf 0$`, 0],
        ['Its solution set is a subspace', 0],
        ['May be inconsistent', 1],
        ['Solution set is a translate of a subspace (when consistent)', 1],
        ['Free variables give infinitely many solutions (when consistent)', 2],
      ], r`Solutions of $A\mathbf x=\mathbf b$ are $\mathbf p+\mathbf v_h$: one particular solution plus any homogeneous solution.`),
      order('Write the solution in parametric vector form. Order the steps.', [
        'Row reduce the augmented matrix to reduced echelon form',
        'Write each basic variable in terms of the free variables',
        'Write x as a vector with those expressions',
        'Split it into a constant vector plus free-variable multiples of fixed vectors',
      ], r`The result looks like $\mathbf x=\mathbf p+s\mathbf u+t\mathbf v$: a plane through $\mathbf p$ parallel to $\operatorname{Span}\{\mathbf u,\mathbf v\}$.`),
      pick(r`$\mathbf p=(1,2,0)$ solves $A\mathbf x=\mathbf b$ and $\operatorname{Nul}A=\operatorname{Span}\{(1,-1,1)\}$. Pick every other solution.`, [
        [r`$(2,1,1)$`, true],
        [r`$(0,3,-1)$`, true],
        [r`$(4,-1,3)$`, true],
        [r`$(1,-1,1)$`, false],
        [r`$(2,2,0)$`, false],
      ], r`Solutions are $\mathbf p+t(1,-1,1)$. $(1,-1,1)$ itself solves $A\mathbf x=\mathbf 0$, not $A\mathbf x=\mathbf b$.`),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'la-u2-2-1',
    title: 'Multiplication Table',
    intro: 'Compute matrix products and test the rules that break.',
    rounds: [
      match(r`Match each product with $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, $B=\begin{bmatrix}0&1\\1&0\end{bmatrix}$.`, [
        [r`$AB$`, r`$\begin{bmatrix}2&1\\1&0\end{bmatrix}$`],
        [r`$BA$`, r`$\begin{bmatrix}0&1\\1&2\end{bmatrix}$`],
        [r`$A^2$`, r`$\begin{bmatrix}1&4\\0&1\end{bmatrix}$`],
        [r`$B^2$`, r`$\begin{bmatrix}1&0\\0&1\end{bmatrix}$`],
      ], r`Row of the left factor times column of the right factor. $AB\ne BA$: order matters.`),
      pick('Pick every statement that is TRUE for all square matrices of the same size.', [
        [r`$(AB)C=A(BC)$`, true],
        [r`$A(B+C)=AB+AC$`, true],
        [r`$(AB)^{\mathsf T}=B^{\mathsf T}A^{\mathsf T}$`, true],
        [r`$AB=BA$`, false],
        [r`$AB=0$ implies $A=0$ or $B=0$`, false],
        [r`$(A+B)^2=A^2+2AB+B^2$`, false],
      ], r`Matrix algebra keeps associativity and distributivity but loses commutativity and the cancellation law.`),
      sort('Is the product defined? (A is 2×3, B is 3×4, C is 4×2.)', ['Defined', 'Not defined'], [
        ['AB', 0], ['BC', 0], ['CA', 0], ['BA', 1], ['AC', 1], ['CB', 1],
      ], 'An m×n matrix can multiply an n×p matrix: the inner sizes must agree.'),
    ],
  },
  {
    id: 'la-u2-2-2',
    title: 'Make It Singular',
    intro: 'Find when a matrix loses its inverse.',
    rounds: [
      planeDial({
        prompt: r`$A=\begin{bmatrix}2&k\\1&3\end{bmatrix}$. Turn $k$ until the columns line up and $A$ has **no inverse**.`,
        label: 'k', range: [0, 10], step: 0.1, start: 2,
        value: (k) => 6 - k, target: 0, tol: 0.8,
        readout: (k) => `column 2 = ${vfmt([k, 3], 1)}`,
        reveal: (k) => `det A = 6 − k = ${fmt(6 - k, 2)}. At k = 6 column 2 is 3 × column 1, det A = 0 and A is singular.`,
        draw: (k) => [seg([2, 1]), seg([k, 3]), [[-0.5, -0.25], [11, 5.5]]],
        dots: (k) => [[2, 1], [k, 3]],
        x: [-1, 10.5], y: [-0.6, 5.6],
        why: r`A $2\times2$ matrix is invertible iff $ad-bc\ne0$, iff its columns are not parallel.`,
      }),
      order(r`Find $A^{-1}$ by row reduction. Order the steps.`, [
        r`Form the augmented matrix $[A\mid I]$`,
        r`Row reduce the left block towards $I$`,
        r`If a row of zeros appears on the left, stop: $A$ is not invertible`,
        r`When the left block is $I$, read $A^{-1}$ from the right block`,
        r`Check that $AA^{-1}=I$`,
      ], r`Row operations that turn $A$ into $I$, applied to $I$, build $A^{-1}$.`),
      match('Match each matrix with its inverse.', [
        [r`$\begin{bmatrix}2&0\\0&5\end{bmatrix}$`, r`$\begin{bmatrix}1/2&0\\0&1/5\end{bmatrix}$`],
        [r`$\begin{bmatrix}1&3\\0&1\end{bmatrix}$`, r`$\begin{bmatrix}1&-3\\0&1\end{bmatrix}$`],
        [r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`, r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$ (itself)`],
        [r`$\begin{bmatrix}4&7\\2&6\end{bmatrix}$`, r`$\frac1{10}\begin{bmatrix}6&-7\\-2&4\end{bmatrix}$`],
      ], r`For $2\times2$: swap the diagonal, negate the off-diagonal, divide by $ad-bc$.`),
    ],
  },
  {
    id: 'la-u2-2-3',
    title: 'The Great Equivalence',
    intro: 'Sort the many faces of “invertible”.',
    rounds: [
      sort(r`For an $n\times n$ matrix $A$: equivalent to “$A$ is invertible”, or not?`, ['Equivalent to invertible', 'Not equivalent'], [
        [r`$A\mathbf x=\mathbf 0$ has only the trivial solution`, 0],
        [r`The columns of $A$ span $\mathbb R^n$`, 0],
        [r`$A$ has $n$ pivot positions`, 0],
        [r`$A^{\mathsf T}$ is invertible`, 0],
        [r`$\det A\ne0$`, 0],
        [r`$A$ has no zero entries`, 1],
        [r`$A$ is symmetric`, 1],
        [r`$A$ is upper triangular`, 1],
      ], 'All the IMT conditions stand or fall together. Entry patterns like “no zeros” or symmetry are irrelevant.'),
      pick(r`$A$ is $5\times5$ and $A\mathbf x=\mathbf b$ has two different solutions for some $\mathbf b$. Pick every conclusion that follows.`, [
        [r`$A$ is not invertible`, true],
        [r`Some $\mathbf b$ makes $A\mathbf x=\mathbf b$ inconsistent`, true],
        [r`$\operatorname{Nul}A\ne\{\mathbf 0\}$`, true],
        [r`$A\mathbf x=\mathbf b$ has a solution for every $\mathbf b$`, false],
        [r`$A$ has 5 pivots`, false],
      ], 'Non-uniqueness for one b ⇒ non-trivial null space ⇒ singular ⇒ the columns do not span.'),
    ],
  },
  {
    id: 'la-u2-2-4',
    title: 'Factor Once, Solve Many',
    intro: 'Build A = LU and use it to solve.',
    rounds: [
      order(r`Solve $A\mathbf x=\mathbf b$ with $A=LU$. Order the steps.`, [
        r`Reduce $A$ to echelon form $U$ by row replacements only`,
        r`Record the multipliers in the unit lower-triangular $L$`,
        r`Forward-substitute: solve $L\mathbf y=\mathbf b$`,
        r`Back-substitute: solve $U\mathbf x=\mathbf y$`,
      ], 'Two triangular solves cost about n² each; the factorisation (n³) is reused for every new b.'),
      match(r`$A=\begin{bmatrix}2&1\\6&8\end{bmatrix}=LU$. Match each piece.`, [
        ['Multiplier used to clear the (2,1) entry', '3'],
        [r`$U$`, r`$\begin{bmatrix}2&1\\0&5\end{bmatrix}$`],
        [r`$L$`, r`$\begin{bmatrix}1&0\\3&1\end{bmatrix}$`],
        [r`$\det A$`, r`$10$ (product of U’s pivots)`],
      ], r`$R_2-3R_1$ gives $U$; the multiplier 3 goes below the diagonal of $L$.`),
      pick('Pick every situation where LU factorisation pays off.', [
        ['Solving the same structure with 500 different load vectors', true],
        ['Simulating heat flow with a fixed matrix over many time steps', true],
        ['Computing a determinant of a large matrix', true],
        ['Solving one tiny 2 × 2 system once', false],
        ['Checking whether two vectors are parallel', false],
      ], 'Factor once, solve many: the more right-hand sides, the bigger the gain.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'la-u3-3-1',
    title: 'Subspace Inspector',
    intro: 'Apply the three subspace checks.',
    rounds: [
      sort('Subspace or not?', ['Subspace', 'Not a subspace'], [
        [r`$\{(x,y,z):2x-y+z=0\}$ in $\mathbb R^3$`, 0],
        [r`The $z$-axis in $\mathbb R^3$`, 0],
        [r`Polynomials $p$ in $\mathbb P_3$ with $p(1)=0$`, 0],
        [r`$\{\mathbf 0\}$`, 0],
        [r`$\{(x,y):y=x+1\}$`, 1],
        [r`$\{(x,y):x\ge0,\ y\ge0\}$`, 1],
        [r`$\{(x,y):xy=0\}$`, 1],
        [r`Invertible $2\times2$ matrices`, 1],
      ], 'Contains 0; closed under addition; closed under scaling. One failure is enough.'),
      match('Match each failed set with the condition it breaks first.', [
        [r`The plane $x+y+z=1$`, 'Does not contain 0'],
        [r`The first quadrant $x,y\ge0$`, 'Not closed under scalar multiplication'],
        [r`The union of the two axes`, 'Not closed under addition'],
        [r`Vectors of length 1`, 'Contains no zero vector and is not closed under either operation'],
      ], 'Testing 0 first is quick; then look for a sum or a multiple that escapes.'),
    ],
  },
  {
    id: 'la-u3-3-2',
    title: 'Inputs and Outputs',
    intro: 'Tell the null space from the column space.',
    rounds: [
      sort(r`$A$ is $3\times5$. Where does each object live?`, [r`In $\mathbb R^5$ (inputs)`, r`In $\mathbb R^3$ (outputs)`], [
        [r`$\operatorname{Nul}A$`, 0],
        [r`$\operatorname{Col}A$`, 1],
        [r`A solution $\mathbf x$ of $A\mathbf x=\mathbf b$`, 0],
        [r`The right-hand side $\mathbf b$`, 1],
        [r`Each row of $A$`, 0],
        [r`Each column of $A$`, 1],
      ], r`$A$ maps $\mathbb R^5\to\mathbb R^3$: null space vectors are inputs, column space vectors are outputs.`),
      pick(r`$A=\begin{bmatrix}1&2&-1\\2&4&-2\end{bmatrix}$. Pick every vector in $\operatorname{Nul}A$.`, [
        [r`$(-2,1,0)$`, true],
        [r`$(1,0,1)$`, true],
        [r`$(0,0,0)$`, true],
        [r`$(1,1,1)$`, false],
        [r`$(2,1,0)$`, false],
      ], r`Test by multiplying: $x_1+2x_2-x_3=0$ (the second row is twice the first).`),
      order(r`Find a basis of $\operatorname{Col}A$. Order the steps.`, [
        r`Row reduce $A$ to echelon form`,
        'Locate the pivot columns',
        r`Take the corresponding columns of the original $A$`,
        'Those columns form a basis of Col A',
      ], 'Row operations change the column space, so return to A itself.'),
    ],
  },
  {
    id: 'la-u3-3-3',
    title: 'Line Them Up',
    intro: 'Find when two vectors become dependent.',
    rounds: [
      planeDial({
        prompt: r`$\mathbf u=(2,3)$ is fixed and $\mathbf v=(1,h)$. Turn $h$ until $\{\mathbf u,\mathbf v\}$ becomes **linearly dependent**.`,
        label: 'h', range: [-2, 2.4], step: 0.02, start: -1,
        value: (h) => 2 * h - 3, target: 0, tol: 0.3,
        readout: (h) => `v = ${vfmt([1, h])}`,
        reveal: (h) => `h = ${fmt(h, 2)}. At h = 1.5, u = 2v: the vectors are parallel and dependent.`,
        draw: (h) => [seg([1, h]), seg([2, 3])],
        dots: (h) => [[1, h]],
        x: [-3.2, 3.2], y: [-2.2, 3.3],
        why: r`Two vectors are dependent iff one is a multiple of the other, iff $\det[\mathbf u\ \mathbf v]=2h-3=0$.`,
      }),
      sort('Independent or dependent?', ['Independent', 'Dependent'], [
        [r`$(1,0,0),(0,1,0),(0,0,1)$`, 0],
        [r`$(1,1),(1,-1)$`, 0],
        [r`$(1,2,3),(2,4,6)$`, 1],
        [r`$(1,0),(0,1),(5,7)$`, 1],
        [r`$(0,0,0),(1,2,3)$`, 1],
        [r`$(1,0,0),(1,1,0),(1,1,1)$`, 0],
      ], 'Look for a multiple, a zero vector, or more vectors than entries; otherwise row reduce.'),
    ],
  },
  {
    id: 'la-u3-3-4',
    title: 'Count the Dimensions',
    intro: 'Find bases and dimensions.',
    rounds: [
      match('Match each space with its dimension.', [
        [r`A plane through 0 in $\mathbb R^3$`, '2'],
        [r`$\mathbb P_3$ (polynomials of degree ≤ 3)`, '4'],
        [r`$2\times3$ matrices`, '6'],
        [r`$\{\mathbf 0\}$`, '0'],
        [r`A line through 0 in $\mathbb R^5$`, '1'],
      ], 'Dimension = number of vectors in any basis.'),
      sort(r`Which sets are a basis of $\mathbb R^2$?`, ['Basis', 'Spans but dependent', 'Independent but does not span'], [
        [r`$(1,2),(3,1)$`, 0],
        [r`$(1,0),(0,1)$`, 0],
        [r`$(1,0),(0,1),(1,1)$`, 1],
        [r`$(1,1),(2,2),(0,1)$`, 1],
        [r`$(4,5)$`, 2],
        [r`$(0,3)$`, 2],
      ], 'In a 2-dimensional space a basis has exactly 2 vectors; more is dependent, fewer cannot span.'),
    ],
  },
  {
    id: 'la-u3-3-5',
    title: 'Skewed Graph Paper',
    intro: 'Read coordinates on a tilted grid.',
    rounds: [
      planeDial({
        prompt: r`Basis $\mathbf b_1=(1,0.5)$, $\mathbf b_2=(-0.5,1)$. The point $\mathbf x=(1.5,2)$ has second coordinate $c_2=1$. Turn $c_1$ until $c_1\mathbf b_1+\mathbf b_2$ reaches $\mathbf x$.`,
        label: 'c₁', range: [-3, 4], step: 0.05, start: 0,
        value: (c) => hypot(c - 0.5 - 1.5, 0.5 * c + 1 - 2), target: 0, tol: 0.3,
        readout: (c) => `c₁b₁ + b₂ = ${vfmt([c - 0.5, 0.5 * c + 1])}`,
        reveal: (c) => `c₁ = ${fmt(c, 2)}. Exactly: [x]_B = (2, 1), since 2(1, 0.5) + (−0.5, 1) = (1.5, 2).`,
        draw: (c) => [seg([c, 0.5 * c]), seg([c - 0.5, 0.5 * c + 1], [c, 0.5 * c]), [[-4.8, -2.4], [4.8, 2.4]], [[1.2, -2.4], [-1.3, 2.6]]],
        dots: (c) => [[c - 0.5, 0.5 * c + 1], [1.5, 2]],
        why: r`$[\mathbf x]_{\mathcal B}$ lists the weights on the basis vectors: $\mathbf x=P_{\mathcal B}[\mathbf x]_{\mathcal B}$.`,
      }),
      match(r`$\mathcal B=\{(1,1),(1,-1)\}$. Match each vector to its $\mathcal B$-coordinates.`, [
        [r`$(2,0)$`, r`$(1,1)$`],
        [r`$(0,2)$`, r`$(1,-1)$`],
        [r`$(3,1)$`, r`$(2,1)$`],
        [r`$(1,1)$`, r`$(1,0)$`],
      ], r`Solve $c_1(1,1)+c_2(1,-1)=\mathbf x$: $c_1=(x_1+x_2)/2$, $c_2=(x_1-x_2)/2$.`),
    ],
  },
  {
    id: 'la-u3-3-6',
    title: 'Rank Detective',
    intro: 'Read the rank and use the rank theorem.',
    rounds: [
      match('Match each matrix with its rank.', [
        [r`$\begin{bmatrix}1&2\\2&4\end{bmatrix}$`, '1'],
        [r`$\begin{bmatrix}1&0&2\\0&1&3\end{bmatrix}$`, '2'],
        [r`$I_3$`, '3'],
        [r`$\begin{bmatrix}0&0\\0&0\end{bmatrix}$`, '0'],
      ], 'Rank = number of pivots = number of independent columns (or rows).'),
      sort('Possible or impossible?', ['Possible', 'Impossible'], [
        [r`A $3\times5$ matrix of rank 3`, 0],
        [r`A $5\times3$ matrix with a 0-dimensional null space`, 0],
        [r`A $4\times4$ matrix of rank 2 with a 2-dimensional null space`, 0],
        [r`A $3\times5$ matrix of rank 4`, 1],
        [r`A $4\times6$ matrix with a 1-dimensional null space`, 1],
        [r`A $5\times5$ invertible matrix of rank 4`, 1],
      ], r`rank ≤ min(m, n) and rank + nullity = n. A $4\times6$ matrix has nullity at least 2.`),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'la-u4-4-1',
    title: 'Cofactor Chessboard',
    intro: 'Expand determinants and keep track of signs.',
    rounds: [
      match('Match each matrix with its determinant.', [
        [r`$\begin{bmatrix}3&2\\1&4\end{bmatrix}$`, '10'],
        [r`$\begin{bmatrix}2&7&-1\\0&3&5\\0&0&-4\end{bmatrix}$`, '−24'],
        [r`$\begin{bmatrix}2&1&3\\0&4&1\\1&0&2\end{bmatrix}$`, '5'],
        [r`$\begin{bmatrix}1&2\\2&4\end{bmatrix}$`, '0'],
      ], 'ad − bc for 2 × 2; product of the diagonal for triangular; cofactor expansion otherwise.'),
      sort(r`Sign of the cofactor $C_{ij}=(-1)^{i+j}\det A_{ij}$ in a $4\times4$ matrix.`, ['+', '−'], [
        [r`$C_{11}$`, 0], [r`$C_{22}$`, 0], [r`$C_{13}$`, 0], [r`$C_{12}$`, 1], [r`$C_{23}$`, 1], [r`$C_{41}$`, 1],
      ], 'A checkerboard starting with + in the top-left corner: + when i + j is even.'),
      order('Compute a 3 × 3 determinant by cofactor expansion. Order the steps.', [
        'Choose the row or column with the most zeros',
        'For each non-zero entry, delete its row and column to get a 2 × 2 minor',
        'Compute each minor as ad − bc',
        'Attach the checkerboard sign and multiply by the entry',
        'Add the terms',
      ], 'Every row or column gives the same answer; zeros just save work.'),
    ],
  },
  {
    id: 'la-u4-4-2',
    title: 'What Row Operations Do',
    intro: 'Track the determinant through row reduction.',
    rounds: [
      sort(r`Effect on $\det A$.`, ['Unchanged', 'Changes sign', 'Multiplied by a factor'], [
        ['Add 5 × row 1 to row 3', 0],
        ['Transpose the matrix', 0],
        ['Swap rows 1 and 2', 1],
        ['Swap two columns', 1],
        ['Multiply row 2 by 3', 2],
        [r`Replace $A$ by $2A$ ($3\times3$)`, 2],
      ], r`Replacement: no change. Interchange: sign flip. Scaling a row by $k$: times $k$; scaling all $n$ rows: times $k^n$.`),
      match(r`$\det A=3$, $\det B=-2$, both $3\times3$. Match.`, [
        [r`$\det(AB)$`, '−6'],
        [r`$\det(A^{-1})$`, '1/3'],
        [r`$\det(2A)$`, '24'],
        [r`$\det(A^{\mathsf T})$`, '3'],
        [r`$\det(B^2)$`, '4'],
      ], r`$\det$ is multiplicative, $\det A^{\mathsf T}=\det A$, and $\det(cA)=c^n\det A$.`),
    ],
  },
  {
    id: 'la-u4-4-3',
    title: 'Stretch the Parallelogram',
    intro: 'See the determinant as an area.',
    rounds: [
      planeDial({
        prompt: r`The columns $(3,0)$ and $(1,h)$ span a parallelogram. Turn $h$ until its **area is 4.5**.`,
        label: 'h', range: [0, 2.5], step: 0.02, start: 0.5,
        value: (h) => abs(3 * h), target: 4.5, tol: 0.4,
        readout: (h) => `height h = ${fmt(h, 2)}`,
        reveal: (h) => `Area = |det| = 3h = ${fmt(3 * h, 2)}. The target needs h = 1.5.`,
        draw: (h) => [parallelogram([3, 0], [1, h]), seg([3, 0]), seg([1, h])],
        dots: (h) => [[1, h]],
        x: [-0.6, 4.9], y: [-0.3, 2.7],
        why: r`For a $2\times2$ matrix, $|\det A|$ is the area of the parallelogram spanned by its columns: here base 3 times height $h$.`,
      }),
      sort(r`What does the map $\mathbf x\mapsto A\mathbf x$ do?`, ['Keeps orientation', 'Reverses orientation', 'Flattens the plane'], [
        [r`$\det A=2$`, 0],
        [r`A rotation by 30°`, 0],
        [r`$\det A=-1$`, 1],
        [r`A reflection in the $x$-axis`, 1],
        [r`$\det A=0$`, 2],
        [r`Projection onto a line`, 2],
      ], 'Sign of det: orientation. Zero det: the image has zero area.'),
      match('Match the region area after mapping.', [
        [r`Unit square by $\begin{bmatrix}2&0\\0&3\end{bmatrix}$`, '6'],
        [r`Unit disc by $\begin{bmatrix}3&0\\0&2\end{bmatrix}$`, r`$6\pi$`],
        [r`Area-5 triangle by a map with $\det=-2$`, '10'],
        [r`Unit square by a shear $\begin{bmatrix}1&4\\0&1\end{bmatrix}$`, '1'],
      ], r`New area = $|\det A|$ × old area, for every region.`),
    ],
  },
  {
    id: 'la-u4-4-4',
    title: 'Cramer’s Recipe',
    intro: 'Solve small systems with determinants.',
    rounds: [
      order(r`Solve $A\mathbf x=\mathbf b$ for $x_2$ by Cramer’s rule. Order the steps.`, [
        r`Check $\det A\ne0$`,
        r`Replace column 2 of $A$ by $\mathbf b$ to form $A_2(\mathbf b)$`,
        r`Compute $\det A_2(\mathbf b)$`,
        r`Divide: $x_2=\det A_2(\mathbf b)/\det A$`,
      ], 'One determinant per unknown, plus det A.'),
      match(r`$x_1+2x_2=4$, $3x_1+4x_2=10$. Match.`, [
        [r`$\det A$`, '−2'],
        [r`$\det A_1(\mathbf b)$`, '−4'],
        [r`$\det A_2(\mathbf b)$`, '−2 (again)'],
        [r`$x_1$`, '2'],
        [r`$x_2$`, '1'],
      ], r`$\det A=4-6$, $\det A_1=16-20$, $\det A_2=10-12$; then divide.`),
      pick('Pick every good use of Cramer’s rule.', [
        ['A 2 × 2 system with symbolic coefficients, to see how the answer depends on a parameter', true],
        ['Proving that solutions depend continuously on the data', true],
        ['Solving a 1000 × 1000 system on a computer', false],
        [r`A square system with $\det A=0$`, false],
      ], 'Cramer’s rule is a theoretical and small-scale tool.'),
    ],
  },
];

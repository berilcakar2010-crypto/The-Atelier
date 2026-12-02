import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Linear Algebra Units 1–2: linear systems and matrix operations. */
export const laA: NoteSpec[] = [
  /* ---------------- Unit 1: Systems of Linear Equations ---------------- */
  {
    id: 'la-u1-1-1',
    title: 'Linear Systems and Row Reduction',
    core: r`A **linear equation** in $x_1,\dots,x_n$ has the form $a_1x_1+\dots+a_nx_n=b$: no products of unknowns, no powers, no functions of them. A **linear system** is a collection of such equations, and a **solution** is a list of numbers that satisfies all of them at once.

Geometrically, each equation in two unknowns is a line. Two lines can meet in **one point**, be **parallel** (no solution) or **coincide** (infinitely many). The same three possibilities hold in any number of unknowns: a linear system has **no solution, exactly one, or infinitely many**. It can never have exactly two.

We store a system compactly in its **augmented matrix**: one row per equation, one column per unknown, and a last column for the right-hand sides. Three **elementary row operations** change the system without changing its solutions:

1. **Replacement**: add a multiple of one row to another.
2. **Interchange**: swap two rows.
3. **Scaling**: multiply a row by a non-zero constant.

Each is reversible, so the new system has exactly the same solutions. **Row reduction** (Gaussian elimination) uses them to clear the entries below each leading entry, then solves from the bottom up (back substitution).`,
    terms: [
      ['Linear system', 'A finite set of linear equations in the same unknowns.'],
      ['Augmented matrix', r`The coefficient matrix with the column of constants attached: $[A\mid \mathbf b]$.`],
      ['Row equivalent', 'Two matrices are row equivalent if one can be turned into the other by elementary row operations; row-equivalent systems have the same solution set.'],
      ['Consistent', 'A system with at least one solution. An inconsistent system has none.'],
    ],
    math: [[r`\left[\begin{array}{cc|c}1&2&5\\3&-1&1\end{array}\right]\xrightarrow{R_2-3R_1}\left[\begin{array}{cc|c}1&2&5\\0&-7&-14\end{array}\right]`, 'One replacement step: the second equation now involves only x₂.']],
    example: {
      title: 'Solve by elimination',
      q: r`Solve $x_1+2x_2=5$, $3x_1-x_2=1$.`,
      a: r`$R_2-3R_1$ gives $-7x_2=-14$, so $x_2=2$. Back-substitute: $x_1=5-2(2)=1$. The unique solution is $(1,2)$; check: $3(1)-2=1$ ✓.`,
    },
    pitfall: ['Row operations can multiply a row by zero to simplify it.', 'Scaling by 0 is not allowed: it destroys an equation and cannot be undone, so the solution set can grow. Only non-zero scalings are elementary operations.'],
    extension: ['Why “linear”?', r`The left side $a_1x_1+\dots+a_nx_n$ is a **linear function** of $\mathbf x$: doubling $\mathbf x$ doubles it, and it respects sums. That single property (Unit 5) is what makes the theory of solutions so complete; non-linear systems like $x^2+y^2=1$, $y=x^3$ can have any number of solutions.`],
    checks: [
      { p: r`How many solutions can a linear system have? Pick the impossible number.`, hint: 'Think of two lines in the plane.', choices: ['Exactly two', 'None', 'Exactly one', 'Infinitely many'], correct: 0, why: 'If two solutions exist, every point on the line through them is a solution too, so there are infinitely many.' },
      { p: r`Solve $x+y=4$, $x-y=2$. What is $x$?`, hint: 'Add the equations.', num: 3, tol: 0, why: r`Adding gives $2x=6$, so $x=3$ and $y=1$.` },
    ],
    qs: [
      mc('concept', 'Which equation is linear in x₁, x₂, x₃?', [
        [r`$2x_1-\sqrt3\,x_2+x_3=\pi$`, 'Correct: coefficients may be any numbers, including √3 and π.'],
        [r`$x_1x_2+x_3=1$`, 'A product of unknowns is not linear.'],
        [r`$x_1^2+x_2=0$`, 'A square of an unknown is not linear.'],
        [r`$\sin x_1+x_2=0$`, 'A function of an unknown is not linear.'],
      ], 'Linear means each unknown appears to the first power, multiplied only by constants.', 'Linear equations', 1),
      mc('concept', 'Which of these is NOT an elementary row operation?', [
        ['Multiply a row by 0', 'Correct: scaling must be by a non-zero constant, or the operation cannot be reversed.'],
        ['Swap two rows', 'Interchange is elementary.'],
        ['Add 5 times row 1 to row 3', 'Replacement is elementary.'],
        ['Multiply a row by −2', 'Non-zero scaling is elementary.'],
      ], 'Elementary operations are reversible, so they preserve the solution set.', 'Row operations', 1),
      nq('application', r`Solve $2x+y=7$, $x-y=-1$. Give $y$.`, 3, 0, r`Add: $3x=6$, $x=2$; then $y=7-4=3$.`, 'Elimination'),
      mc('application', r`Row reduction of a system ends with the row $[\,0\;\;0\;\;0\mid 5\,]$. What can you conclude?`, [
        ['The system is inconsistent', 'Correct: the row says 0 = 5, which no choice of unknowns satisfies.'],
        ['The system has infinitely many solutions', 'A zero row with 0 on the right would leave a free variable; 5 on the right is a contradiction.'],
        [r`$x_3=5$`, 'The row has no x₃ term.'],
        ['The row should be deleted', 'You cannot delete a contradiction; it is the answer.'],
      ], 'A row 0 = b with b ≠ 0 means no solution.', 'Consistency'),
      mc('transfer', 'A bakery sells three cakes. You know the total flour, sugar and butter used today and the recipe of each cake. Why is “how many of each cake were baked” a linear-system problem?', [
        ['Each ingredient total is a sum of (amount per cake) × (number of cakes), linear in the unknown counts', 'Correct: one equation per ingredient, three unknowns.'],
        ['Because cakes are round', 'Shape is irrelevant.'],
        ['Because the answer must be a whole number', 'Integrality is an extra condition, not what makes it linear.'],
        ['Because ingredients multiply together', 'They add; multiplication of unknowns would make it non-linear.'],
      ], 'Totals built as weighted sums of unknowns give linear equations.', 'Modelling with linear systems'),
      mc('interpretation', 'Three planes in space are given by three linear equations. They meet along a common line. How many solutions does the system have?', [
        ['Infinitely many, one for each point on the line', 'Correct.'],
        ['Exactly three', 'Linear systems never have exactly three solutions.'],
        ['Exactly one', 'That would be a single point.'],
        ['None', 'They do meet.'],
      ], 'The solution set is the intersection of the planes, here a line.', 'Geometry of solutions'),
    ],
  },
  {
    id: 'la-u1-1-2',
    title: 'Echelon Forms',
    core: r`Row reduction aims at a standard shape. A matrix is in **echelon form** when

1. all zero rows are at the bottom,
2. each row’s leading (first non-zero) entry is to the right of the one above,
3. everything below a leading entry is zero.

It is in **reduced row echelon form (RREF)** if, in addition, every leading entry is 1 and is the only non-zero entry in its column. Every matrix is row equivalent to **exactly one** RREF, so the RREF is a fingerprint of the matrix.

The positions of the leading entries are **pivot positions**, and their columns are **pivot columns**. In the augmented matrix of a system, unknowns in pivot columns are **basic variables**; the others are **free variables** and can take any value. The system is consistent exactly when the last (augmented) column is **not** a pivot column. If it is consistent, there is a unique solution when there are no free variables, and infinitely many otherwise.

The algorithm: work left to right, choose a pivot (swap if needed), clear below it, move down; then clear above each pivot from the bottom up.`,
    terms: [
      ['Pivot position', 'A location that holds a leading 1 in the RREF of the matrix.'],
      ['Basic / free variable', 'A variable whose column has a pivot is basic; one without a pivot is free (a parameter).'],
      ['RREF', 'The unique reduced row echelon form of a matrix.'],
    ],
    math: [[r`\left[\begin{array}{ccc|c}1&0&-2&3\\0&1&1&4\\0&0&0&0\end{array}\right]\;\Rightarrow\;\begin{cases}x_1=3+2x_3\\x_2=4-x_3\\x_3\text{ free}\end{cases}`, 'Reading the general solution off an RREF.']],
    example: {
      title: 'Count the solutions',
      q: r`An augmented matrix reduces to $\left[\begin{array}{ccc|c}1&3&0&2\\0&0&1&-1\end{array}\right]$. Describe the solutions.`,
      a: r`Pivots in columns 1 and 3; the last column has no pivot, so the system is consistent. $x_2$ is free: $x_1=2-3x_2$, $x_3=-1$. Infinitely many solutions, one for each value of $x_2$.`,
    },
    pitfall: ['Any echelon form tells you the solutions, so different people will find different answers.', 'Echelon forms are not unique, but the RREF is, and so are the pivot positions. The solution set never depends on the route.'],
    extension: ['Counting the work', r`Gaussian elimination on an $n\times n$ system takes about $\tfrac23n^3$ arithmetic operations. Doubling $n$ multiplies the work by 8, which is why large scientific computations use structured or iterative methods (Numerical Analysis).`],
    checks: [
      { p: r`A $3\times 5$ coefficient matrix has 3 pivots. How many free variables does $A\mathbf x=\mathbf 0$ have?`, hint: 'Unknowns minus pivots.', num: 2, tol: 0, why: '5 unknowns − 3 basic = 2 free.' },
      { p: 'The last column of an augmented matrix is a pivot column. The system is…', hint: 'What does that row say?', choices: ['Inconsistent', 'Consistent with a unique solution', 'Consistent with infinitely many'], correct: 0, why: 'A pivot in the last column means a row [0 … 0 | 1], i.e. 0 = 1.' },
    ],
    qs: [
      mc('concept', 'Which matrix is in reduced row echelon form?', [
        [r`$\begin{bmatrix}1&0&4\\0&1&-2\end{bmatrix}$`, 'Correct: leading 1s with zeros above and below.'],
        [r`$\begin{bmatrix}1&2&4\\0&2&-2\end{bmatrix}$`, 'The second leading entry is 2, not 1, and there is a 2 above it.'],
        [r`$\begin{bmatrix}0&1&4\\1&0&-2\end{bmatrix}$`, 'Leading entries must step to the right going down.'],
        [r`$\begin{bmatrix}1&3&4\\0&0&0\\0&1&1\end{bmatrix}$`, 'Zero rows must be at the bottom.'],
      ], 'RREF: echelon form, leading 1s, and each pivot column otherwise zero.', 'RREF', 1),
      nq('application', r`A consistent system has 6 unknowns and its coefficient matrix has 4 pivots. How many free variables?`, 2, 0, '6 − 4 = 2 free variables.', 'Free variables'),
      mc('application', r`Which RREF of an augmented matrix gives a **unique** solution?`, [
        [r`$\left[\begin{array}{cc|c}1&0&3\\0&1&-1\end{array}\right]$`, 'Correct: every variable is basic and the system is consistent.'],
        [r`$\left[\begin{array}{cc|c}1&2&3\\0&0&0\end{array}\right]$`, 'x₂ is free: infinitely many.'],
        [r`$\left[\begin{array}{cc|c}1&0&3\\0&0&1\end{array}\right]$`, 'Last column is a pivot: inconsistent.'],
        [r`$\left[\begin{array}{ccc|c}1&0&2&1\\0&1&1&0\end{array}\right]$`, 'x₃ is free.'],
      ], 'Unique ⇔ consistent and no free variables.', 'Existence and uniqueness'),
      mc('concept', 'Is the reduced row echelon form of a matrix unique?', [
        ['Yes: each matrix is row equivalent to exactly one RREF', 'Correct.'],
        ['No: it depends on the order of operations', 'Echelon forms vary, but the RREF does not.'],
        ['Only for square matrices', 'Uniqueness holds for every matrix.'],
        ['Only if the matrix is invertible', 'It holds for every matrix.'],
      ], 'Uniqueness of RREF is why pivot positions are well defined.', 'Uniqueness of RREF', 1),
      mc('transfer', 'A traffic engineer models flows at four junctions with 4 equations in 6 unknown street flows; the system is consistent. What does linear algebra guarantee?', [
        ['At least 2 free variables, so many flow patterns satisfy the counts', 'Correct: at most 4 pivots for 6 unknowns.'],
        ['Exactly one flow pattern', 'More unknowns than equations cannot give a unique solution.'],
        ['No flow pattern exists', 'It is consistent.'],
        ['All flows must be equal', 'Nothing forces that.'],
      ], 'A consistent system with more unknowns than equations has infinitely many solutions.', 'Underdetermined systems'),
      mc('interpretation', r`In the RREF $\left[\begin{array}{ccc|c}1&0&-2&3\\0&1&1&4\\0&0&0&0\end{array}\right]$, what does the zero row tell you?`, [
        ['One of the original equations was a combination of the others', 'Correct: it added no new information.'],
        ['The system is inconsistent', 'Inconsistency needs a non-zero number on the right.'],
        [r`$x_3=0$`, 'The row has no x₃ term; x₃ is free.'],
        ['There was an arithmetic error', 'Zero rows are normal.'],
      ], 'A zero row means a redundant equation.', 'Redundant equations'),
    ],
  },
  {
    id: 'la-u1-1-3',
    title: 'Vector and Matrix Equations',
    core: r`A vector in $\mathbb R^n$ is an ordered list of $n$ numbers, drawn as an arrow from the origin. Vectors add componentwise and can be multiplied by scalars. A **linear combination** of $\mathbf v_1,\dots,\mathbf v_p$ is any vector $c_1\mathbf v_1+\dots+c_p\mathbf v_p$.

The same system can be written three equivalent ways:

- as **equations**: $x_1+2x_2=5,\;3x_1-x_2=1$;
- as a **vector equation**: $x_1\begin{bmatrix}1\\3\end{bmatrix}+x_2\begin{bmatrix}2\\-1\end{bmatrix}=\begin{bmatrix}5\\1\end{bmatrix}$;
- as a **matrix equation** $A\mathbf x=\mathbf b$.

The product $A\mathbf x$ is *defined* as the linear combination of the **columns** of $A$ with weights the entries of $\mathbf x$. So “does $A\mathbf x=\mathbf b$ have a solution?” is the same question as “is $\mathbf b$ in the **span** of the columns of $A$?”, where the span is the set of all linear combinations.

The span of one non-zero vector in $\mathbb R^3$ is a line through the origin; the span of two non-parallel vectors is a plane through the origin. The columns of an $m\times n$ matrix span all of $\mathbb R^m$ exactly when $A$ has a pivot in **every row**.`,
    terms: [
      ['Linear combination', r`$c_1\mathbf v_1+\dots+c_p\mathbf v_p$ for scalars $c_i$ (the weights).`],
      ['Span', r`$\operatorname{Span}\{\mathbf v_1,\dots,\mathbf v_p\}$: the set of all linear combinations of the vectors.`],
      ['Matrix–vector product', r`$A\mathbf x=x_1\mathbf a_1+\dots+x_n\mathbf a_n$, where $\mathbf a_j$ are the columns of $A$.`],
    ],
    math: [[r`A\mathbf x=\begin{bmatrix}\mathbf a_1&\cdots&\mathbf a_n\end{bmatrix}\begin{bmatrix}x_1\\\vdots\\x_n\end{bmatrix}=x_1\mathbf a_1+\dots+x_n\mathbf a_n`, 'The column picture of a matrix product.']],
    example: {
      title: 'Computing Ax two ways',
      q: r`Compute $\begin{bmatrix}1&2\\3&-1\end{bmatrix}\begin{bmatrix}1\\2\end{bmatrix}$.`,
      a: r`Columns: $1\begin{bmatrix}1\\3\end{bmatrix}+2\begin{bmatrix}2\\-1\end{bmatrix}=\begin{bmatrix}5\\1\end{bmatrix}$. Row rule (dot each row with $\mathbf x$): $1+4=5$, $3-2=1$. Same answer: $(1,2)$ solves the system of 1.1.`,
    },
    pitfall: ['The span of two vectors in ℝ³ is always a plane.', 'Only if they are not parallel. Two parallel non-zero vectors span just a line, and two zero vectors span only the origin.'],
    extension: ['Row picture versus column picture', 'Strang’s two views: the **row picture** intersects hyperplanes (one per equation); the **column picture** asks how to combine column vectors to reach b. In high dimensions the column picture is usually the more useful one.'],
    checks: [
      { p: r`Compute the first entry of $\begin{bmatrix}2&1\\0&3\end{bmatrix}\begin{bmatrix}4\\-1\end{bmatrix}$.`, hint: 'Row 1 · x.', num: 7, tol: 0, why: r`$2\cdot4+1\cdot(-1)=7$.` },
      { p: r`Is $\mathbf b$ in the span of the columns of $A$ exactly when…`, hint: 'Weights are unknowns.', choices: [r`$A\mathbf x=\mathbf b$ is consistent`, r`$A$ is square`, r`$\mathbf b=\mathbf 0$`], correct: 0, why: 'A solution x is exactly a set of weights producing b.' },
    ],
    qs: [
      nq('application', r`Compute the second entry of $\begin{bmatrix}1&-2&0\\3&1&4\end{bmatrix}\begin{bmatrix}2\\1\\-1\end{bmatrix}$.`, 3, 0, r`$3\cdot2+1\cdot1+4\cdot(-1)=3$.`, 'Matrix–vector product'),
      mc('concept', r`$A$ is $3\times 4$. For $A\mathbf x$ to be defined, $\mathbf x$ must be in…`, [
        [r`$\mathbb R^4$`, 'Correct: one weight per column.'],
        [r`$\mathbb R^3$`, 'That is where Ax lives.'],
        [r`$\mathbb R^{12}$`, 'No.'],
        [r`$\mathbb R^7$`, 'No.'],
      ], 'An m×n matrix maps ℝⁿ to ℝᵐ.', 'Sizes', 1),
      mc('application', r`Is $\begin{bmatrix}3\\6\end{bmatrix}$ in $\operatorname{Span}\left\{\begin{bmatrix}1\\2\end{bmatrix}\right\}$?`, [
        ['Yes: it is 3 times that vector', 'Correct.'],
        ['No: a span of one vector is only that vector', 'It is every multiple.'],
        ['No: it is longer', 'Length does not matter; direction does.'],
        ['Only if we add a second vector', 'Not needed.'],
      ], 'The span of one vector is all of its multiples (a line through 0).', 'Span'),
      mc('concept', r`The columns of a $4\times 4$ matrix span $\mathbb R^4$. Which must be true?`, [
        ['A has a pivot in every row', 'Correct.'],
        ['A has a zero column', 'That would not help.'],
        [r`$A\mathbf x=\mathbf b$ has no solution for some b`, 'The opposite.'],
        ['The first column is zero', 'No.'],
      ], 'Columns span ℝᵐ ⇔ pivot in every row ⇔ Ax = b solvable for every b.', 'Spanning ℝᵐ'),
      mc('transfer', 'A paint shop mixes three base colours (each an RGB vector) in any non-negative amounts. Which question is a span question (ignoring the sign constraint)?', [
        ['Can a target RGB colour be written as a combination of the three bases?', 'Correct: a vector equation with weights = amounts.'],
        ['Which base is the most popular?', 'Not about combinations.'],
        ['How heavy is the paint?', 'No.'],
        ['Is red brighter than blue?', 'No.'],
      ], 'Mixing is linear combination; reachability is span (with an extra non-negativity condition: a cone).', 'Span in applications'),
      mc('interpretation', r`Two non-zero vectors $\mathbf u,\mathbf v$ in $\mathbb R^3$ span only a line. What does that tell you?`, [
        ['They are parallel (one is a multiple of the other)', 'Correct.'],
        ['They are perpendicular', 'Perpendicular vectors span a plane.'],
        ['One is zero', 'Both are non-zero.'],
        ['They span ℝ³', 'Two vectors never span ℝ³.'],
      ], 'Non-parallel pairs span planes; parallel pairs span lines.', 'Geometry of span'),
    ],
  },
  {
    id: 'la-u1-1-4',
    title: 'Solution Sets',
    core: r`A system $A\mathbf x=\mathbf 0$ is **homogeneous**. It always has the **trivial solution** $\mathbf x=\mathbf 0$, and it has a non-trivial solution exactly when there is at least one free variable.

Writing the general solution in **parametric vector form** shows its geometry. If $x_3$ is free and $x_1=2x_3$, $x_2=-x_3$, then
$$\mathbf x=x_3\begin{bmatrix}2\\-1\\1\end{bmatrix},$$
a line through the origin. With two free variables the solutions form a plane through the origin, and so on.

For a non-homogeneous system $A\mathbf x=\mathbf b$ that is consistent, every solution has the form
$$\mathbf x=\mathbf p+\mathbf v_h,$$
where $\mathbf p$ is **one particular solution** and $\mathbf v_h$ runs over all solutions of the homogeneous system. Geometrically, the solution set of $A\mathbf x=\mathbf b$ is the solution set of $A\mathbf x=\mathbf 0$ **translated** by $\mathbf p$: a parallel line or plane that misses the origin. The same structure reappears for linear differential equations (general = particular + homogeneous).`,
    terms: [
      ['Homogeneous system', r`$A\mathbf x=\mathbf 0$. Always consistent.`],
      ['Parametric vector form', r`The general solution written as $\mathbf p+t_1\mathbf v_1+\dots+t_k\mathbf v_k$ with free parameters $t_i$.`],
      ['Particular solution', r`Any single solution $\mathbf p$ of $A\mathbf x=\mathbf b$.`],
    ],
    math: [[r`\{\mathbf x: A\mathbf x=\mathbf b\}=\mathbf p+\{\mathbf v: A\mathbf v=\mathbf 0\}`, 'Solutions of Ax = b are a translate of the homogeneous solutions.']],
    example: {
      title: 'Parametric form',
      q: r`Solve $x_1-2x_2+x_3=4$ (one equation, three unknowns) in parametric vector form.`,
      a: r`$x_2,x_3$ free; $x_1=4+2x_2-x_3$. So $\mathbf x=\begin{bmatrix}4\\0\\0\end{bmatrix}+x_2\begin{bmatrix}2\\1\\0\end{bmatrix}+x_3\begin{bmatrix}-1\\0\\1\end{bmatrix}$: a plane through $(4,0,0)$ parallel to the plane $x_1-2x_2+x_3=0$.`,
    },
    pitfall: [r`The solution set of $A\mathbf x=\mathbf b$ is a subspace, just like that of $A\mathbf x=\mathbf 0$.`, r`If $\mathbf b\ne\mathbf 0$ it does not contain $\mathbf 0$, so it is not a subspace: it is a shifted copy (an affine set).`],
    extension: ['Superposition', r`If $A\mathbf p_1=\mathbf b_1$ and $A\mathbf p_2=\mathbf b_2$, then $A(\mathbf p_1+\mathbf p_2)=\mathbf b_1+\mathbf b_2$. This **superposition principle** is how engineers and physicists split a complicated load into simple pieces, solve each and add the answers.`],
    checks: [
      { p: r`A homogeneous system has 3 unknowns and 1 pivot. The solution set is…`, hint: 'Count free variables.', choices: ['A plane through the origin', 'A line through the origin', 'Only the origin'], correct: 0, why: 'Two free variables → a plane.' },
      { p: r`If $\mathbf p$ solves $A\mathbf x=\mathbf b$ and $A\mathbf v=\mathbf 0$, what is $A(\mathbf p+5\mathbf v)$?`, hint: 'Use linearity.', choices: [r`$\mathbf b$`, r`$5\mathbf b$`, r`$\mathbf 0$`], correct: 0, why: r`$A\mathbf p+5A\mathbf v=\mathbf b+\mathbf 0$.` },
    ],
    qs: [
      mc('concept', 'When does a homogeneous system have a non-trivial solution?', [
        ['When it has at least one free variable', 'Correct.'],
        ['Always', 'Only the trivial solution exists if every variable is basic.'],
        ['Never', 'It does whenever there is a free variable.'],
        ['Only when b ≠ 0', 'Homogeneous means b = 0.'],
      ], 'Free variable ⇔ non-trivial solutions.', 'Homogeneous systems', 1),
      mc('application', r`The general solution of a system is $\mathbf x=\begin{bmatrix}1\\2\end{bmatrix}+t\begin{bmatrix}3\\-1\end{bmatrix}$. Which is also a solution?`, [
        [r`$\begin{bmatrix}4\\1\end{bmatrix}$`, 'Correct: t = 1.'],
        [r`$\begin{bmatrix}3\\-1\end{bmatrix}$`, 'That solves the homogeneous system, not this one.'],
        [r`$\begin{bmatrix}0\\0\end{bmatrix}$`, 'No value of t gives the origin.'],
        [r`$\begin{bmatrix}1\\3\end{bmatrix}$`, 'Not on the line.'],
      ], 'Choose t = 1: (1+3, 2−1).', 'Parametric form'),
      nq('application', r`$A$ is $4\times 7$ with 4 pivots. The solution set of $A\mathbf x=\mathbf 0$ is described with how many parameters?`, 3, 0, '7 − 4 = 3 free variables.', 'Dimension of solution sets'),
      mc('concept', r`Why can the solution set of $A\mathbf x=\mathbf b$ with $\mathbf b\neq\mathbf 0$ never contain $\mathbf 0$?`, [
        [r`$A\mathbf 0=\mathbf 0\ne\mathbf b$`, 'Correct.'],
        ['Because b is not a matrix', 'Irrelevant.'],
        ['It can, sometimes', 'It cannot.'],
        ['Because A is not square', 'Shape is irrelevant.'],
      ], 'The origin always maps to 0.', 'Affine solution sets'),
      mc('transfer', r`In a circuit, $A\mathbf x=\mathbf b$ gives the currents for a battery setting $\mathbf b$. You know one solution $\mathbf p$, and $A\mathbf x=\mathbf 0$ has only the trivial solution. What can you conclude?`, [
        [r`$\mathbf p$ is the only current pattern for this battery setting`, 'Correct: solutions are p + (homogeneous solutions) = p + 0.'],
        ['There are infinitely many current patterns', 'Only if the homogeneous system had non-trivial solutions.'],
        ['There is no solution', 'p is one.'],
        ['The circuit is broken', 'Nothing suggests that.'],
      ], 'Uniqueness of Ax = b follows from uniqueness for Ax = 0.', 'Structure of solutions'),
      mc('interpretation', 'Geometrically, how do the solution sets of Ax = b (consistent) and Ax = 0 relate?', [
        ['They are parallel: the first is the second shifted by a particular solution', 'Correct.'],
        ['They are perpendicular', 'They are parallel.'],
        ['They are the same set', 'Only if b = 0.'],
        ['They never have the same dimension', 'They always do.'],
      ], 'Translate the homogeneous solution set by p.', 'Geometry of solutions'),
    ],
  },

  /* ---------------- Unit 2: Matrix Operations ---------------- */
  {
    id: 'la-u2-2-1',
    title: 'Matrix Algebra',
    core: r`Matrices of the same size add entrywise and scale entrywise. The interesting operation is the **product**. If $A$ is $m\times n$ and $B$ is $n\times p$, then $AB$ is the $m\times p$ matrix whose $j$-th column is $A\mathbf b_j$. Entry by entry,
$$(AB)_{ij}=\sum_k a_{ik}b_{kj}\quad(\text{row } i\text{ of }A\cdot\text{column } j\text{ of }B).$$

Why this definition? Because $(AB)\mathbf x=A(B\mathbf x)$: the product matrix does **first** $B$, **then** $A$. Matrix multiplication is composition of linear maps.

Rules that hold: $A(BC)=(AB)C$, $A(B+C)=AB+AC$, $I A=AI=A$. Rules that **fail**:

- $AB\ne BA$ in general (rotations and reflections do not commute);
- $AB=0$ does not imply $A=0$ or $B=0$;
- $AB=AC$ does not imply $B=C$.

The **transpose** $A^T$ swaps rows and columns, and $(AB)^T=B^TA^T$ (order reverses). Powers $A^k$ make sense for square $A$.`,
    terms: [
      ['Matrix product', 'AB has columns Ab₁, …, Ab_p; defined only when the inner sizes agree.'],
      ['Identity matrix', r`$I_n$: ones on the diagonal, zeros elsewhere; $I\mathbf x=\mathbf x$.`],
      ['Transpose', r`$A^T$ with $(A^T)_{ij}=a_{ji}$.`],
    ],
    math: [[r`(AB)^T=B^TA^T,\qquad (AB)\mathbf x=A(B\mathbf x)`, 'Transpose reverses order; products compose maps.']],
    example: {
      title: 'Order matters',
      q: r`Let $A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\1&1\end{bmatrix}$. Compute $AB$ and $BA$.`,
      a: r`$AB=\begin{bmatrix}2&1\\1&1\end{bmatrix}$, $BA=\begin{bmatrix}1&1\\1&2\end{bmatrix}$. Different: two shears applied in opposite orders give different maps.`,
    },
    pitfall: [r`If $AB=0$ then $A=0$ or $B=0$, as with numbers.`, r`False: $\begin{bmatrix}1&0\\0&0\end{bmatrix}\begin{bmatrix}0&0\\0&1\end{bmatrix}=0$. Matrices can have “zero divisors”, so you cannot cancel freely.`],
    extension: ['Four views of AB', 'Strang lists four ways to compute AB: entries (row·column), columns (A times each column of B), rows (each row of A times B), and a sum of outer products (column k of A times row k of B). The last view is the seed of the SVD (Unit 8).'],
    checks: [
      { p: r`$A$ is $2\times3$, $B$ is $3\times4$. How many columns does $AB$ have?`, hint: 'Outer sizes.', num: 4, tol: 0, why: '(2×3)(3×4) = 2×4.' },
      { p: r`Compute the (1,1) entry of $\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}5&6\\7&8\end{bmatrix}$.`, hint: 'Row 1 · column 1.', num: 19, tol: 0, why: '1·5 + 2·7 = 19.' },
    ],
    qs: [
      nq('application', r`Compute the (2,2) entry of $\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}5&6\\7&8\end{bmatrix}$.`, 50, 0, '3·6 + 4·8 = 50.', 'Matrix product'),
      mc('concept', r`$A$ is $3\times 2$ and $B$ is $3\times 2$. Which product is defined?`, [
        [r`$A^TB$`, 'Correct: (2×3)(3×2) = 2×2.'],
        [r`$AB$`, 'Inner sizes 2 and 3 do not match.'],
        [r`$BA$`, 'Inner sizes 2 and 3 do not match.'],
        ['None of them', 'AᵀB is defined.'],
      ], 'The inner dimensions must agree.', 'Conformability', 1),
      mc('concept', r`Which identity is always true?`, [
        [r`$(AB)^T=B^TA^T$`, 'Correct.'],
        [r`$(AB)^T=A^TB^T$`, 'The order reverses.'],
        [r`$AB=BA$`, 'False in general.'],
        [r`$(A+B)^2=A^2+2AB+B^2$`, 'Needs AB = BA; in general it is A² + AB + BA + B².'],
      ], 'Transposes and inverses of products reverse order.', 'Algebra rules'),
      mc('application', r`What is $(A+B)^2$ for square matrices?`, [
        [r`$A^2+AB+BA+B^2$`, 'Correct.'],
        [r`$A^2+2AB+B^2$`, 'Only if A and B commute.'],
        [r`$A^2+B^2$`, 'Missing cross terms.'],
        [r`$2A+2B$`, 'No.'],
      ], 'Expand carefully, keeping order.', 'Non-commutativity'),
      mc('transfer', 'A photo app first rotates an image by 90° and then mirrors it left–right. In matrix form, with R the rotation and M the mirror, the combined map on a pixel position x is…', [
        [r`$MR\mathbf x$`, 'Correct: the first map applied is written on the right.'],
        [r`$RM\mathbf x$`, 'That mirrors first, then rotates: a different image in general.'],
        [r`$(M+R)\mathbf x$`, 'Composition is a product, not a sum.'],
        [r`$R^TM^T\mathbf x$`, 'No transposes are involved.'],
      ], 'Composition: the matrix nearest x acts first.', 'Composition of maps'),
      mc('interpretation', r`For square $A$, $A^2=0$ but $A\ne0$, e.g. $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$. What does $A$ do to vectors?`, [
        [r`It sends $\mathbf e_2$ to $\mathbf e_1$ and $\mathbf e_1$ to $\mathbf 0$, so doing it twice kills everything`, 'Correct: a nilpotent shift.'],
        ['It is the identity', 'No.'],
        ['It rotates by 90°', 'A rotation squared is not zero.'],
        ['It cannot exist', 'It does.'],
      ], 'Nilpotent matrices show that matrix algebra differs from number algebra.', 'Nilpotent matrices'),
    ],
  },
  {
    id: 'la-u2-2-2',
    title: 'The Inverse of a Matrix',
    core: r`A square matrix $A$ is **invertible** if there is a matrix $A^{-1}$ with $AA^{-1}=A^{-1}A=I$. Then $A\mathbf x=\mathbf b$ has the unique solution $\mathbf x=A^{-1}\mathbf b$ for every $\mathbf b$.

For $2\times2$:
$$\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix},\quad ad-bc\ne0.$$
If $ad-bc=0$ the matrix is **singular** (no inverse).

For larger matrices, row reduce $[A\mid I]$. If $A$ reduces to $I$, the right block becomes $A^{-1}$; if not, $A$ is not invertible. This works because each row operation is multiplication by an **elementary matrix**, and the product of those that turn $A$ into $I$ is $A^{-1}$.

Rules: $(A^{-1})^{-1}=A$, $(AB)^{-1}=B^{-1}A^{-1}$ (socks and shoes: undo in reverse order), $(A^T)^{-1}=(A^{-1})^T$.

In computation, one rarely forms $A^{-1}$: solving $A\mathbf x=\mathbf b$ by elimination (or LU, 2.4) is faster and more accurate.`,
    terms: [
      ['Invertible (non-singular)', r`Square $A$ with an inverse; equivalently $A\mathbf x=\mathbf b$ is uniquely solvable for every $\mathbf b$.`],
      ['Singular', 'A square matrix with no inverse.'],
      ['Elementary matrix', 'The result of one row operation applied to I; multiplying by it performs that row operation.'],
    ],
    math: [[r`[A\mid I]\;\sim\;[I\mid A^{-1}]`, 'The inverse algorithm.']],
    example: {
      title: 'A 2×2 inverse',
      q: r`Invert $A=\begin{bmatrix}3&1\\5&2\end{bmatrix}$ and solve $A\mathbf x=\begin{bmatrix}1\\0\end{bmatrix}$.`,
      a: r`$ad-bc=6-5=1$, so $A^{-1}=\begin{bmatrix}2&-1\\-5&3\end{bmatrix}$. Then $\mathbf x=A^{-1}\mathbf b=\begin{bmatrix}2\\-5\end{bmatrix}$. Check: $3(2)+1(-5)=1$, $5(2)+2(-5)=0$ ✓.`,
    },
    pitfall: [r`$(AB)^{-1}=A^{-1}B^{-1}$.`, r`The order reverses: $(AB)^{-1}=B^{-1}A^{-1}$. Check: $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=I$.`],
    extension: ['Condition number', r`Even an invertible matrix can be nearly singular. The **condition number** $\kappa(A)=\|A\|\,\|A^{-1}\|$ measures how much errors in $\mathbf b$ can be amplified in $\mathbf x$. A matrix with $\kappa\approx10^{12}$ loses about 12 of the 16 digits a computer keeps.`],
    checks: [
      { p: r`What is $ad-bc$ for $\begin{bmatrix}2&4\\1&2\end{bmatrix}$?`, hint: '2·2 − 4·1.', num: 0, tol: 0, why: 'Zero: the matrix is singular (row 1 is twice row 2).' },
      { p: r`$(AB)^{-1}$ equals…`, hint: 'Undo the last thing first.', choices: [r`$B^{-1}A^{-1}$`, r`$A^{-1}B^{-1}$`, r`$AB$`], correct: 0, why: 'Reverse order.' },
    ],
    qs: [
      nq('application', r`For $A=\begin{bmatrix}4&7\\2&6\end{bmatrix}$, find the (1,1) entry of $A^{-1}$.`, 0.6, 0.001, r`$\det=24-14=10$; $A^{-1}=\tfrac1{10}\begin{bmatrix}6&-7\\-2&4\end{bmatrix}$, so 0.6.`, '2×2 inverse'),
      mc('concept', r`Which matrix is NOT invertible?`, [
        [r`$\begin{bmatrix}1&2\\2&4\end{bmatrix}$`, 'Correct: ad − bc = 0.'],
        [r`$\begin{bmatrix}1&2\\3&4\end{bmatrix}$`, 'ad − bc = −2 ≠ 0.'],
        [r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`, 'ad − bc = −1; it is its own inverse.'],
        [r`$\begin{bmatrix}2&0\\0&3\end{bmatrix}$`, 'Diagonal with non-zero entries.'],
      ], 'Parallel rows (or columns) make a matrix singular.', 'Singular matrices', 1),
      mc('application', r`Row reducing $[A\mid I]$ produces a row of zeros on the left. What follows?`, [
        [r`$A$ is not invertible`, 'Correct: A is not row equivalent to I.'],
        [r`$A^{-1}$ has a zero row`, 'There is no inverse.'],
        ['You made an error; it always works', 'It reveals singularity.'],
        [r`$A=I$`, 'No.'],
      ], 'A is invertible ⇔ A ~ I.', 'Inverse algorithm'),
      mc('concept', r`If $A$ is invertible, how many solutions does $A\mathbf x=\mathbf b$ have?`, [
        ['Exactly one for every b', 'Correct.'],
        ['None for some b', 'No: x = A⁻¹b always works.'],
        ['Infinitely many', 'No.'],
        ['Depends on b', 'Always exactly one.'],
      ], 'x = A⁻¹b, and it is unique.', 'Using the inverse', 1),
      mc('transfer', 'A secret message is encoded by multiplying blocks of numbers by a fixed 2×2 matrix E. Which property must E have so the receiver can decode?', [
        ['E must be invertible; decoding multiplies by E⁻¹', 'Correct (this is the Hill cipher).'],
        ['E must be symmetric', 'Not needed.'],
        ['E must have only positive entries', 'Not needed.'],
        ['E must be the identity', 'Then nothing is hidden.'],
      ], 'Encoding is a linear map; decoding is its inverse.', 'Inverses in applications'),
      mc('interpretation', r`A shear $S=\begin{bmatrix}1&k\\0&1\end{bmatrix}$ slides points horizontally by $k$ times their height. What is $S^{-1}$ and why?`, [
        [r`$\begin{bmatrix}1&-k\\0&1\end{bmatrix}$: slide back by the same amount`, 'Correct.'],
        [r`$\begin{bmatrix}1&1/k\\0&1\end{bmatrix}$`, 'Inverting entries is not inverting the matrix.'],
        [r`$S$ itself`, 'Only if k = 0.'],
        ['It has none', 'det = 1, so it is invertible.'],
      ], 'The inverse undoes the geometric action.', 'Geometric inverses'),
    ],
  },
  {
    id: 'la-u2-2-3',
    title: 'The Invertible Matrix Theorem',
    core: r`For a **square** $n\times n$ matrix $A$, the following statements are all equivalent: either all true or all false.

1. $A$ is invertible.
2. $A$ is row equivalent to $I_n$.
3. $A$ has $n$ pivot positions.
4. $A\mathbf x=\mathbf 0$ has only the trivial solution.
5. The columns of $A$ are linearly independent.
6. $A\mathbf x=\mathbf b$ has at least one solution for every $\mathbf b$.
7. The columns of $A$ span $\mathbb R^n$.
8. The map $\mathbf x\mapsto A\mathbf x$ is one-to-one; equivalently, it is onto.
9. $A^T$ is invertible.
10. $\det A\neq 0$ (Unit 4).
11. $0$ is not an eigenvalue of $A$ (Unit 6).

The theorem is powerful because some conditions are easy to check (a pivot count, a determinant) and others are what you actually need (unique solvability, a basis). For **square** matrices, one-to-one and onto come together; for rectangular matrices they do not.`,
    terms: [
      ['One-to-one', r`Different inputs give different outputs; for linear maps, equivalent to $A\mathbf x=\mathbf 0\Rightarrow \mathbf x=\mathbf 0$.`],
      ['Onto', r`Every $\mathbf b$ is $A\mathbf x$ for some $\mathbf x$.`],
    ],
    math: [[r`A\ \text{invertible}\iff \operatorname{rank}A=n\iff\det A\ne0`, 'Three quick tests of one property.']],
    example: {
      title: 'Using the theorem',
      q: r`A $5\times5$ matrix $A$ has a column that equals the sum of two others. Is $A\mathbf x=\mathbf b$ solvable for every $\mathbf b$?`,
      a: r`No. The columns are dependent (5 fails), so all the statements fail, including 6: some $\mathbf b$ have no solution.`,
    },
    pitfall: ['The theorem applies to every matrix.', 'Only to square matrices. A 3×2 matrix can have independent columns (one-to-one) without its columns spanning ℝ³ (not onto).'],
    extension: ['Left and right inverses', r`For square matrices, $BA=I$ already forces $AB=I$, a consequence of the theorem. For a $3\times2$ matrix with independent columns there are many left inverses $B$ with $BA=I_2$ (e.g. $(A^TA)^{-1}A^T$, used in least squares), but no right inverse.`],
    checks: [
      { p: r`A $4\times4$ matrix has 3 pivots. Is it invertible?`, hint: 'Need n pivots.', choices: ['No', 'Yes', 'Cannot tell'], correct: 0, why: 'It needs 4 pivots.' },
      { p: r`$A$ is $n\times n$ and $A\mathbf x=\mathbf 0$ has a non-trivial solution. Are the columns of $A$ a basis of $\mathbb R^n$?`, hint: 'Independence fails.', choices: ['No', 'Yes'], correct: 0, why: 'A non-trivial solution is a dependence relation among the columns.' },
    ],
    qs: [
      mc('concept', r`For an $n\times n$ matrix, which is NOT equivalent to invertibility?`, [
        ['A has a zero entry', 'Correct: zero entries say nothing about invertibility.'],
        ['The columns span ℝⁿ', 'Equivalent.'],
        [r`$A\mathbf x=\mathbf 0$ has only the trivial solution`, 'Equivalent.'],
        [r`$A^T$ is invertible`, 'Equivalent.'],
      ], 'All IMT conditions are structural, not about individual entries.', 'Invertible matrix theorem', 1),
      mc('application', r`$A$ is $3\times3$ and $A\mathbf x=\mathbf b$ has a unique solution for one particular $\mathbf b$. What can you conclude?`, [
        ['A is invertible', 'Correct: uniqueness means no free variables, so 3 pivots.'],
        ['Nothing about A', 'Uniqueness tells you the pivot count.'],
        ['A is singular', 'The opposite.'],
        ['A = I', 'Too strong.'],
      ], 'Unique solution ⇒ every column has a pivot ⇒ n pivots for square A.', 'Using IMT'),
      mc('application', r`A $3\times3$ matrix has columns $\mathbf a_1,\mathbf a_2,\mathbf a_3$ with $\mathbf a_3=2\mathbf a_1-\mathbf a_2$. Which vector solves $A\mathbf x=\mathbf 0$ non-trivially?`, [
        [r`$(2,-1,-1)$`, 'Correct: 2a₁ − a₂ − a₃ = 0.'],
        [r`$(1,1,1)$`, 'Gives a₁ + a₂ + a₃, not zero in general.'],
        [r`$(0,0,0)$`, 'That is trivial.'],
        [r`$(2,-1,1)$`, 'Gives 2a₁ − a₂ + a₃ = 2a₃ ≠ 0.'],
      ], 'A dependence relation is a non-trivial solution of Ax = 0.', 'Dependence and Ax = 0'),
      nq('application', r`How many pivots must an invertible $6\times6$ matrix have?`, 6, 0, 'n pivots.', 'Pivots'),
      mc('transfer', 'A sensor network uses 4 sensors to estimate 4 unknown temperatures; the readings are A·t = reading with A square. Engineers find two sensors measure exactly the same combination. What goes wrong?', [
        ['A is singular, so some temperature patterns cannot be told apart', 'Correct: dependent rows mean Ax = 0 has non-trivial solutions, invisible to the sensors.'],
        ['Nothing; four readings are enough', 'Only three are independent.'],
        ['The readings will be negative', 'No.'],
        ['A becomes symmetric', 'Irrelevant.'],
      ], 'Redundant measurements make the system singular.', 'Identifiability'),
      mc('interpretation', r`Why does “one-to-one” imply “onto” for $\mathbf x\mapsto A\mathbf x$ when $A$ is square, but not when $A$ is $3\times2$?`, [
        ['Square: n pivots in n columns means a pivot in every row too; 3×2: at most 2 pivots for 3 rows', 'Correct.'],
        ['Because square matrices are symmetric', 'They need not be.'],
        ['It also holds for 3×2', 'It does not: a plane in ℝ³ is not all of ℝ³.'],
        ['Because determinants exist', 'That is a consequence, not the reason.'],
      ], 'Counting pivots against rows and columns.', 'Square versus rectangular'),
    ],
  },
  {
    id: 'la-u2-2-4',
    title: 'LU Factorisation',
    core: r`Gaussian elimination without row swaps can be recorded as a factorisation
$$A=LU,$$
where $U$ is the **upper triangular** echelon form and $L$ is **lower triangular with 1s on the diagonal**, holding the multipliers used. If you subtracted $\ell$ times row $j$ from row $i$, then $L_{ij}=\ell$.

To solve $A\mathbf x=\mathbf b$:
1. **Forward substitution**: solve $L\mathbf y=\mathbf b$ (top to bottom).
2. **Back substitution**: solve $U\mathbf x=\mathbf y$ (bottom to top).

The expensive step (about $\tfrac23n^3$ operations) is computing $L$ and $U$ once. Each new right-hand side then costs only about $2n^2$. That is why software (and engineers solving the same structure under many loads) factor once and reuse.

If a zero pivot appears, rows must be swapped: $PA=LU$ with a **permutation matrix** $P$. In floating-point arithmetic, software also swaps to use the largest available pivot (**partial pivoting**) to control round-off error.`,
    terms: [
      ['Lower / upper triangular', 'All entries above (lower) or below (upper) the main diagonal are zero.'],
      ['LU factorisation', 'A = LU with L unit lower triangular and U upper triangular.'],
      ['Permutation matrix', 'I with its rows reordered; PA reorders the rows of A.'],
    ],
    math: [[r`\begin{bmatrix}2&1\\6&8\end{bmatrix}=\begin{bmatrix}1&0\\3&1\end{bmatrix}\begin{bmatrix}2&1\\0&5\end{bmatrix}`, 'Multiplier 3 (R₂ − 3R₁) is stored in L.']],
    example: {
      title: 'Solve with LU',
      q: r`Use $A=\begin{bmatrix}1&0\\3&1\end{bmatrix}\begin{bmatrix}2&1\\0&5\end{bmatrix}$ to solve $A\mathbf x=\begin{bmatrix}3\\19\end{bmatrix}$.`,
      a: r`$L\mathbf y=\mathbf b$: $y_1=3$, $y_2=19-9=10$. $U\mathbf x=\mathbf y$: $5x_2=10\Rightarrow x_2=2$; $2x_1+2=3\Rightarrow x_1=\tfrac12$. Check: $2(\tfrac12)+2=3$, $6(\tfrac12)+16=19$ ✓.`,
    },
    pitfall: ['Every square matrix has an LU factorisation.', r`Not without row swaps: $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ has a zero first pivot. With a permutation, $PA=LU$ always exists for invertible $A$.`],
    extension: ['Cholesky', r`For symmetric positive definite matrices (Unit 8), $A=LL^T$ (Cholesky) needs half the work of LU and no pivoting. It is used everywhere from least squares to Gaussian processes.`],
    checks: [
      { p: r`In $A=\begin{bmatrix}2&1\\6&8\end{bmatrix}$, what is the multiplier $\ell_{21}$?`, hint: 'R₂ − ℓR₁ clears the 6.', num: 3, tol: 0, why: '6/2 = 3.' },
      { p: r`Why factor once and reuse $L,U$?`, hint: 'Cost per right-hand side.', choices: ['Each new b then costs only O(n²)', 'L and U are smaller than A', 'It avoids all rounding'], correct: 0, why: 'Factoring is O(n³); substitutions are O(n²).' },
    ],
    qs: [
      nq('application', r`For $A=\begin{bmatrix}4&3\\8&7\end{bmatrix}=LU$, what is the (2,2) entry of $U$?`, 1, 0, r`$\ell=2$; row 2 becomes $(8,7)-2(4,3)=(0,1)$.`, 'Computing U'),
      mc('concept', 'In A = LU (no pivoting), where do the elimination multipliers go?', [
        ['Below the diagonal of L', 'Correct.'],
        ['On the diagonal of U', 'U holds the pivots.'],
        ['Above the diagonal of U', 'Those are entries of the echelon form.'],
        ['They are discarded', 'They are exactly L.'],
      ], 'L records the row operations.', 'Structure of L', 1),
      mc('application', 'Solving Ly = b with L unit lower triangular proceeds…', [
        ['From the first equation down (forward substitution)', 'Correct.'],
        ['From the last equation up', 'That is for U.'],
        ['By computing L⁻¹ first', 'Unnecessary.'],
        ['By Cramer’s rule', 'Far slower.'],
      ], 'Triangular systems are solved by substitution.', 'Forward substitution'),
      mc('concept', 'When is a permutation matrix needed (PA = LU)?', [
        ['When a zero (or, in practice, tiny) pivot appears', 'Correct.'],
        ['Always', 'Many matrices factor without swaps.'],
        ['When A is symmetric', 'Symmetry is irrelevant.'],
        ['When b has zeros', 'b plays no role in factoring.'],
      ], 'Row swaps handle zero pivots and improve stability.', 'Pivoting'),
      mc('transfer', 'A bridge designer must compute deflections for 500 different traffic loads on the same structure (same stiffness matrix K, different load vectors f). Best strategy?', [
        ['Factor K = LU once, then do forward and back substitution 500 times', 'Correct.'],
        ['Row reduce [K | f] from scratch 500 times', 'Wastes O(n³) work each time.'],
        ['Use Cramer’s rule', 'Hopelessly slow.'],
        ['Invert K by hand', 'LU is cheaper and more accurate.'],
      ], 'Factor once, solve many.', 'Reusing factorisations'),
      mc('interpretation', r`Why does partial pivoting (choosing the largest pivot) matter on a computer even when no pivot is exactly zero?`, [
        ['Dividing by tiny pivots makes huge multipliers that magnify rounding errors', 'Correct.'],
        ['It changes the exact solution', 'In exact arithmetic the solution is the same.'],
        ['It makes L symmetric', 'No.'],
        ['It is only a convention', 'It has real numerical consequences.'],
      ], 'Stability, not exactness, motivates pivoting.', 'Numerical stability'),
    ],
  },
];

import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Linear Algebra Units 3–4: vector spaces and determinants. */
export const laB: NoteSpec[] = [
  /* ---------------- Unit 3: Vector Spaces ---------------- */
  {
    id: 'la-u3-3-1',
    title: 'Vector Spaces and Subspaces',
    core: r`A **vector space** is a set $V$ with an addition and a scalar multiplication that obey the familiar rules of arithmetic: addition is commutative and associative, there is a zero vector, every vector has a negative, and scalars distribute over sums. Arrows in $\mathbb R^n$ are the model, but polynomials, continuous functions, $m\times n$ matrices and solutions of a linear differential equation are all vector spaces too. Anything proved from the axioms holds for all of them at once.

A **subspace** of $V$ is a subset $H$ that is itself a vector space under the same operations. Because the rules are inherited, only three checks are needed:

1. $\mathbf 0\in H$;
2. $H$ is **closed under addition**: $\mathbf u,\mathbf v\in H\Rightarrow \mathbf u+\mathbf v\in H$;
3. $H$ is **closed under scalar multiplication**: $\mathbf u\in H\Rightarrow c\mathbf u\in H$.

In $\mathbb R^3$ the subspaces are exactly: $\{\mathbf 0\}$, lines through the origin, planes through the origin, and $\mathbb R^3$ itself. A plane that misses the origin is **not** a subspace. The **span** of any set of vectors is always a subspace: it is the smallest subspace containing them.`,
    terms: [
      ['Vector space', 'A set with addition and scalar multiplication satisfying the ten vector-space axioms.'],
      ['Subspace', 'A subset containing 0 and closed under addition and scalar multiplication.'],
      ['Span', r`$\operatorname{Span}\{\mathbf v_1,\dots,\mathbf v_p\}$: all linear combinations $c_1\mathbf v_1+\dots+c_p\mathbf v_p$.`],
      ['Zero subspace', r`The set $\{\mathbf 0\}$, the smallest subspace of any space.`],
    ],
    math: [[r`H=\{(x,y,z): x-2y+z=0\}\ \text{is a subspace};\quad H'=\{(x,y,z): x-2y+z=1\}\ \text{is not}`, 'A homogeneous equation cuts out a subspace; a non-homogeneous one misses 0.']],
    example: {
      title: 'Checking the three conditions',
      q: r`Is $W=\{(a,b)\in\mathbb R^2: a\ge 0\}$ a subspace of $\mathbb R^2$?`,
      a: r`$\mathbf 0=(0,0)\in W$ and $W$ is closed under addition (sum of non-negatives is non-negative). But $(1,0)\in W$ while $-1\cdot(1,0)=(-1,0)\notin W$. Not closed under scalar multiplication, so **not a subspace**.`,
    },
    pitfall: ['Any set that contains the zero vector is a subspace.', 'Containing 0 is necessary but far from sufficient; the half-plane a ≥ 0 contains 0 and fails closure under negative scalars.'],
    extension: ['Function spaces', r`The set $C[0,1]$ of continuous functions on $[0,1]$ is a vector space; the polynomials of degree at most $n$, $\mathbb P_n$, form a subspace of it. Fourier series and quantum states live in such infinite-dimensional spaces, where the same axioms apply but “basis” needs more care.`],
    checks: [
      { p: r`Is the line $y=2x+1$ in $\mathbb R^2$ a subspace?`, hint: 'Test the zero vector first.', choices: ['No', 'Yes'], correct: 0, why: r`$(0,0)$ does not satisfy $0=2\cdot0+1$, so the line misses the origin.` },
      { p: r`Is the set of $2\times2$ matrices with trace 0 a subspace of all $2\times2$ matrices?`, hint: 'Trace is additive and scales.', choices: ['Yes', 'No'], correct: 0, why: r`$\operatorname{tr}(A+B)=\operatorname{tr}A+\operatorname{tr}B$ and $\operatorname{tr}(cA)=c\operatorname{tr}A$, and the zero matrix has trace 0.` },
    ],
    qs: [
      mc('concept', 'Which subset of ℝ³ is a subspace?', [
        [r`$\{(x,y,z): x+y+z=0\}$`, 'Correct: a plane through the origin.'],
        [r`$\{(x,y,z): x+y+z=1\}$`, 'Misses the origin.'],
        [r`$\{(x,y,z): x\ge0\}$`, 'Not closed under multiplication by −1.'],
        [r`$\{(x,y,z): xyz=0\}$`, 'The union of three planes is not closed under addition: (1,1,0)+(0,0,1)=(1,1,1).'],
      ], 'Subspaces of ℝ³ are {0}, lines and planes through 0, and ℝ³.', 'Subspace test', 1),
      mc('concept', 'Which of these is a vector space under the usual operations?', [
        ['Polynomials of degree at most 3', 'Correct: closed under addition and scaling, contains the zero polynomial.'],
        ['Polynomials of degree exactly 3', 'x³ + (−x³) = 0 has no degree 3, so not closed.'],
        ['Invertible 2×2 matrices', 'I + (−I) = 0 is not invertible.'],
        ['Vectors in ℝ² of length 1', 'Not closed under addition or scaling.'],
      ], 'Watch for sums that leave the set.', 'Vector space examples'),
      mc('application', r`Let $H=\{(a, 3a, b): a,b\in\mathbb R\}$. Which description is right?`, [
        [r`$H=\operatorname{Span}\{(1,3,0),(0,0,1)\}$, a plane through 0`, 'Correct: (a,3a,b) = a(1,3,0) + b(0,0,1).'],
        ['H is a line', 'Two free parameters give a plane.'],
        ['H is not a subspace', 'Every span is a subspace.'],
        [r`$H=\mathbb R^3$`, 'Vectors like (1,0,0) are missing.'],
      ], 'Write the set as a span to see it is a subspace.', 'Span'),
      mc('application', 'The union of the x-axis and the y-axis in ℝ² is…', [
        ['Not a subspace: (1,0) + (0,1) is on neither axis', 'Correct.'],
        ['A subspace, because each axis is one', 'Unions of subspaces are rarely subspaces.'],
        ['Equal to ℝ²', 'Most points are on neither axis.'],
        ['A subspace of dimension 2', 'It is not a subspace at all.'],
      ], 'Intersections of subspaces are subspaces; unions usually are not.', 'Unions and intersections'),
      mc('transfer', 'An audio engineer adds two sound waves that each satisfy the wave equation, and scales one by a volume factor. Why is the result guaranteed to satisfy the wave equation too?', [
        ['Solutions of a linear homogeneous equation form a vector space (a subspace of all functions)', 'Correct: the superposition principle is closure under addition and scaling.'],
        ['Because sound is always periodic', 'Periodicity is not the reason.'],
        ['Because the engineer used decibels', 'Units are irrelevant.'],
        ['It is not guaranteed', 'For a linear homogeneous equation it is.'],
      ], 'Superposition is subspace closure.', 'Superposition'),
      mc('interpretation', 'A physicist says: “the set of all states with total energy exactly 5 J is a vector space.” Assuming energy is a linear function of the state, how should you respond?', [
        ['It is not a subspace: the zero state has energy 0, and doubling a state doubles its energy to 10 J', 'Correct: a level set E = 5 is like a plane missing the origin.'],
        ['It is a subspace because energy is linear', 'Only the level set E = 0 is a subspace.'],
        ['It is a subspace of dimension 5', 'Dimension is not the energy value.'],
        ['It depends on the units', 'Changing units changes 5, not the failure at 0.'],
      ], 'Level sets f = c of a linear function are subspaces only when c = 0.', 'Level sets and subspaces', 2),
    ],
  },
  {
    id: 'la-u3-3-2',
    title: 'Null Space and Column Space',
    core: r`Every $m\times n$ matrix $A$ comes with two subspaces.

The **null space** $\operatorname{Nul}A=\{\mathbf x\in\mathbb R^n: A\mathbf x=\mathbf 0\}$ is the solution set of the homogeneous system. It lives in $\mathbb R^n$ (the input side). It is described **implicitly**: you get a test for membership (multiply by $A$), but to list its vectors you must solve. Row reduce $[A\mid\mathbf 0]$, write the solution in parametric vector form, and the vectors multiplying the free variables form a **basis** of $\operatorname{Nul}A$.

The **column space** $\operatorname{Col}A=\operatorname{Span}\{\mathbf a_1,\dots,\mathbf a_n\}=\{A\mathbf x\}$ is the set of all outputs. It lives in $\mathbb R^m$ (the output side). It is described **explicitly**: its vectors are easy to write down, but testing whether a given $\mathbf b$ is in it needs a row reduction of $[A\mid\mathbf b]$. A basis of $\operatorname{Col}A$ is the set of **pivot columns** of $A$ itself (not of its echelon form).

$A\mathbf x=\mathbf b$ is consistent exactly when $\mathbf b\in\operatorname{Col}A$, and its solutions are unique exactly when $\operatorname{Nul}A=\{\mathbf 0\}$.`,
    terms: [
      ['Null space', r`$\operatorname{Nul}A$: all solutions of $A\mathbf x=\mathbf 0$; a subspace of $\mathbb R^n$.`],
      ['Column space', r`$\operatorname{Col}A$: the span of the columns, the set of all $A\mathbf x$; a subspace of $\mathbb R^m$.`],
      ['Homogeneous system', r`A system with right-hand side $\mathbf 0$; always consistent.`],
    ],
    math: [[r`A=\begin{bmatrix}1&2&3\\2&4&7\end{bmatrix}\sim\begin{bmatrix}1&2&0\\0&0&1\end{bmatrix}\Rightarrow \operatorname{Nul}A=\operatorname{Span}\left\{\begin{bmatrix}-2\\1\\0\end{bmatrix}\right\}`, 'x₂ is free; columns 1 and 3 of A are pivot columns and form a basis of Col A.']],
    example: {
      title: 'Membership tests',
      q: r`With $A$ as above, is $\mathbf u=(4,-2,0)$ in $\operatorname{Nul}A$? Is $\mathbf b=(1,0)$ in $\operatorname{Col}A$?`,
      a: r`$A\mathbf u=(4-4+0,\ 8-8+0)=(0,0)$, so $\mathbf u\in\operatorname{Nul}A$. Since $A$ has a pivot in every row, its columns span $\mathbb R^2$, so every $\mathbf b$, including $(1,0)$, lies in $\operatorname{Col}A$.`,
    },
    pitfall: ['The pivot columns of the echelon form are a basis for Col A.', 'Row operations change the column space. Use the echelon form only to find which columns are pivots, then take those columns from the original A.'],
    extension: ['Four fundamental subspaces', r`Strang organises everything around $\operatorname{Col}A$, $\operatorname{Nul}A$, the row space $\operatorname{Col}A^{\mathsf T}$ and the left null space $\operatorname{Nul}A^{\mathsf T}$. In Unit 7 you will see that $\operatorname{Nul}A$ is the orthogonal complement of the row space.`],
    checks: [
      { p: r`$A$ is $5\times 8$. Of which space $\mathbb R^k$ is $\operatorname{Nul}A$ a subspace? Give $k$.`, hint: 'Null space vectors are inputs x.', num: 8, tol: 0, why: r`$A\mathbf x$ needs $\mathbf x\in\mathbb R^8$.` },
      { p: r`Same $A$: $\operatorname{Col}A$ is a subspace of $\mathbb R^k$. Give $k$.`, hint: 'Columns have as many entries as A has rows.', num: 5, tol: 0, why: 'Each column has 5 entries.' },
    ],
    qs: [
      mc('concept', r`For a $3\times 7$ matrix, where do $\operatorname{Nul}A$ and $\operatorname{Col}A$ live?`, [
        [r`$\operatorname{Nul}A\subseteq\mathbb R^7$, $\operatorname{Col}A\subseteq\mathbb R^3$`, 'Correct.'],
        [r`$\operatorname{Nul}A\subseteq\mathbb R^3$, $\operatorname{Col}A\subseteq\mathbb R^7$`, 'Reversed.'],
        [r`Both in $\mathbb R^7$`, 'Columns have 3 entries.'],
        [r`Both in $\mathbb R^3$`, 'Inputs have 7 entries.'],
      ], 'Null space: inputs. Column space: outputs.', 'Where the subspaces live', 1),
      mc('concept', r`$A\mathbf x=\mathbf b$ is consistent exactly when…`, [
        [r`$\mathbf b\in\operatorname{Col}A$`, 'Correct: Ax is a combination of the columns.'],
        [r`$\mathbf b\in\operatorname{Nul}A$`, 'b and Nul A live in different spaces in general.'],
        [r`$\operatorname{Nul}A=\{\mathbf 0\}$`, 'That governs uniqueness, not existence.'],
        ['A is square', 'Not required.'],
      ], 'Existence ↔ column space; uniqueness ↔ null space.', 'Consistency'),
      nq('application', r`$A$ is $4\times 6$ and its echelon form has 4 pivots. How many vectors are in the standard basis of $\operatorname{Nul}A$ (one per free variable)?`, 2, 0, r`$6-4=2$ free variables, so two basis vectors.`, 'Free variables'),
      mc('application', r`Row reducing $A=[\mathbf a_1\ \mathbf a_2\ \mathbf a_3\ \mathbf a_4]$ gives pivots in columns 1, 2 and 4. A basis of $\operatorname{Col}A$ is…`, [
        [r`$\{\mathbf a_1,\mathbf a_2,\mathbf a_4\}$ from the original matrix`, 'Correct.'],
        ['Columns 1, 2 and 4 of the echelon form', 'Row operations change the column space.'],
        [r`$\{\mathbf a_1,\mathbf a_2,\mathbf a_3,\mathbf a_4\}$`, 'a₃ is a combination of the others; the set is dependent.'],
        [r`$\{\mathbf a_3\}$`, 'a₃ is the non-pivot column.'],
      ], 'Pivot columns of A itself.', 'Basis for Col A'),
      mc('transfer', 'A recommender system stores ratings as R (users × films). A “taste vector” x with Rx = 0 is invisible: it changes no prediction. In linear-algebra terms, the set of invisible taste vectors is…', [
        ['The null space of R', 'Correct: exactly the inputs sent to 0.'],
        ['The column space of R', 'That is the set of possible outputs.'],
        ['Empty', 'Nul R always contains 0, and often more.'],
        ['All of ℝⁿ', 'Only if R = 0.'],
      ], 'Directions killed by a map form its null space.', 'Null space in models'),
      mc('interpretation', r`An engineer finds $\operatorname{Nul}A$ is a line in $\mathbb R^3$ and one solution $\mathbf p$ of $A\mathbf x=\mathbf b$. What does the full solution set look like?`, [
        [r`The line $\mathbf p+\operatorname{Nul}A$, parallel to the null space through $\mathbf p$`, 'Correct.'],
        [r`Just $\mathbf p$`, 'Adding any null vector gives another solution.'],
        ['The null space itself', r`Only if $\mathbf b=\mathbf 0$.`],
        ['A plane', 'The null space is a line, so the translate is a line.'],
      ], 'Solutions = particular + homogeneous.', 'Structure of solutions'),
    ],
  },
  {
    id: 'la-u3-3-3',
    title: 'Linear Independence',
    core: r`Vectors $\mathbf v_1,\dots,\mathbf v_p$ are **linearly independent** if the only solution of
$$c_1\mathbf v_1+\dots+c_p\mathbf v_p=\mathbf 0$$
is $c_1=\dots=c_p=0$. Otherwise they are **dependent**, and some vector is a combination of the others: it adds nothing new to the span.

To test, put the vectors as columns of $A$ and solve $A\mathbf c=\mathbf 0$. The columns are independent **iff there is a pivot in every column** (no free variables), iff $\operatorname{Nul}A=\{\mathbf 0\}$.

Shortcuts:
- One vector is independent iff it is non-zero.
- Two vectors are dependent iff one is a multiple of the other.
- Any set containing $\mathbf 0$ is dependent.
- **More vectors than entries** ($p>n$ in $\mathbb R^n$) is always dependent: there are at most $n$ pivots.

Independence is about **redundancy**: an independent set describes its span with no wasted vectors, which is exactly what a basis needs.`,
    terms: [
      ['Linearly independent', 'Only the trivial combination gives the zero vector.'],
      ['Linear dependence relation', r`A non-trivial equation $c_1\mathbf v_1+\dots+c_p\mathbf v_p=\mathbf 0$.`],
      ['Trivial solution', 'All coefficients equal to zero.'],
    ],
    math: [[r`\begin{bmatrix}1&4&2\\2&5&1\\3&6&0\end{bmatrix}\sim\begin{bmatrix}1&4&2\\0&-3&-3\\0&0&0\end{bmatrix}`, 'Column 3 has no pivot, so the columns are dependent: v₃ = −2v₁ + v₂.']],
    example: {
      title: 'Find the dependence',
      q: r`Show that $\mathbf v_1=(1,2,3)$, $\mathbf v_2=(4,5,6)$, $\mathbf v_3=(2,1,0)$ are dependent and find a relation.`,
      a: r`From the echelon form, $c_3$ is free. Take $c_3=1$: $-3c_2-3=0\Rightarrow c_2=-1$; $c_1+4(-1)+2=0\Rightarrow c_1=2$. So $2\mathbf v_1-\mathbf v_2+\mathbf v_3=\mathbf 0$. Check the first entries: $2-4+2=0$ ✓.`,
    },
    pitfall: ['If no vector is a multiple of another, the set is independent.', r`Pairwise non-parallel is not enough for three or more vectors: $(1,0),(0,1),(1,1)$ are pairwise non-parallel but dependent.`],
    extension: ['Independence of functions', r`$1, x, x^2$ are independent in $\mathbb P_2$: if $c_0+c_1x+c_2x^2=0$ for all $x$, then all $c_i=0$. The **Wronskian** determinant tests independence of differentiable functions, a tool you will meet in differential equations.`],
    checks: [
      { p: r`Are 4 vectors in $\mathbb R^3$ necessarily dependent?`, hint: 'Count possible pivots.', choices: ['Yes', 'No', 'Only if one is zero'], correct: 0, why: 'A 3×4 matrix has at most 3 pivots, so some column is free.' },
      { p: r`For what $h$ are $(1,h)$ and $(2,6)$ dependent?`, hint: 'Make one a multiple of the other.', num: 3, tol: 0, why: r`$(2,6)=2(1,3)$, so $h=3$.` },
    ],
    qs: [
      mc('concept', 'Which set is linearly independent?', [
        [r`$\{(1,0,0),(1,1,0),(1,1,1)\}$`, 'Correct: the matrix is triangular with non-zero diagonal, so three pivots.'],
        [r`$\{(1,2),(2,4)\}$`, 'Parallel.'],
        [r`$\{(0,0,0),(1,2,3)\}$`, 'Contains the zero vector.'],
        [r`$\{(1,0),(0,1),(3,4)\}$`, 'Three vectors in ℝ².'],
      ], 'Pivot in every column ⇔ independent.', 'Testing independence', 1),
      mc('concept', r`The columns of $A$ are independent exactly when…`, [
        [r`$A\mathbf x=\mathbf 0$ has only the trivial solution`, 'Correct.'],
        [r`$A\mathbf x=\mathbf b$ is consistent for every $\mathbf b$`, 'That is spanning, a different property.'],
        ['A is square', 'Neither necessary nor sufficient.'],
        ['A has no zero entries', 'Irrelevant.'],
      ], 'Independence ⇔ trivial null space.', 'Null space link'),
      nq('application', r`For which $k$ are $(1,1,0)$, $(0,1,1)$, $(1,k,1)$ dependent?`, 2, 0, r`$(1,k,1)=(1,1,0)+(0,1,1)$ requires $k=2$. Equivalently the determinant of the matrix with these columns is $2-k$ vanishes at $k=2$.`, 'Parameter for dependence'),
      mc('application', r`$\{\mathbf u,\mathbf v,\mathbf w\}$ is independent. Is $\{\mathbf u,\mathbf u+\mathbf v,\mathbf u+\mathbf v+\mathbf w\}$ independent?`, [
        ['Yes', r`Correct: $a\mathbf u+b(\mathbf u+\mathbf v)+c(\mathbf u+\mathbf v+\mathbf w)=\mathbf 0$ gives $c=0$, then $b=0$, then $a=0$.`],
        ['No', 'Solve for the coefficients: they must all be zero.'],
        ['Only if u, v, w are orthogonal', 'Orthogonality is not needed.'],
        ['Cannot be determined', 'It can, from independence of u, v, w.'],
      ], 'Triangular changes of a basis keep independence.', 'Combining independent vectors', 3),
      mc('transfer', 'A nutritionist models meals with vectors (protein, carbs, fat). Three base foods have nutrient vectors that are linearly dependent. What does that mean in practice?', [
        ['One food’s nutrient profile can be reproduced by mixing the other two, so it adds no new nutrient combinations', 'Correct.'],
        ['The foods are unhealthy', 'Dependence says nothing about health.'],
        ['Every nutrient target can be reached', 'Dependent vectors span less, not more.'],
        ['Two foods are identical', 'Only that one is a combination of the others.'],
      ], 'Dependence = redundancy.', 'Redundancy in models'),
      mc('interpretation', 'A data scientist finds that the columns of a feature matrix are linearly dependent. Which statement is a sound interpretation?', [
        ['At least one feature is an exact linear combination of others (perfect multicollinearity), so model coefficients are not uniquely determined', 'Correct.'],
        ['The data contain errors', 'Dependence can be exact and intentional, e.g. a total column.'],
        ['The model will fit perfectly', 'Dependence does not imply a perfect fit.'],
        ['There are fewer rows than columns', 'That causes dependence, but dependence can occur with many rows too.'],
      ], 'Dependent columns ⇒ non-trivial null space ⇒ non-unique coefficients.', 'Multicollinearity'),
    ],
  },
  {
    id: 'la-u3-3-4',
    title: 'Basis and Dimension',
    core: r`A **basis** of a subspace $H$ is a set of vectors that is (1) **linearly independent** and (2) **spans** $H$. It is the most economical description of $H$: big enough to reach everything, small enough to have no redundancy.

Every vector in $H$ is then a combination of basis vectors in **exactly one** way. The standard basis of $\mathbb R^n$ is $\mathbf e_1,\dots,\mathbf e_n$; of $\mathbb P_n$ it is $1,t,\dots,t^n$.

Key theorem: all bases of $H$ have the **same number of vectors**. That number is the **dimension** $\dim H$. So $\dim\mathbb R^n=n$, $\dim\mathbb P_n=n+1$, a line through 0 has dimension 1, a plane through 0 dimension 2, and $\dim\{\mathbf 0\}=0$.

Two useful consequences in a space of dimension $p$:
- Any $p$ independent vectors automatically span: they are a basis (**basis theorem**).
- Any $p$ spanning vectors are automatically independent.
- An independent set can be **extended** to a basis; a spanning set can be **pruned** to one.

For a matrix: $\dim\operatorname{Nul}A$ = number of free variables, $\dim\operatorname{Col}A$ = number of pivots.`,
    terms: [
      ['Basis', 'An independent spanning set.'],
      ['Dimension', 'The number of vectors in any basis.'],
      ['Spanning set', r`A set whose span is all of $H$.`],
      ['Basis theorem', r`In a $p$-dimensional space, $p$ independent vectors form a basis, and so do $p$ spanning vectors.`],
    ],
    math: [[r`\dim\operatorname{Col}A=\#\text{pivots},\qquad \dim\operatorname{Nul}A=\#\text{free variables}`, 'Read both off the echelon form.']],
    example: {
      title: 'Dimension of a plane',
      q: r`Find a basis and the dimension of $H=\{(x,y,z): x-2y+3z=0\}$.`,
      a: r`$x=2y-3z$ with $y,z$ free: $(x,y,z)=y(2,1,0)+z(-3,0,1)$. The vectors $(2,1,0)$ and $(-3,0,1)$ are independent (neither is a multiple of the other) and span $H$, so they form a basis and $\dim H=2$.`,
    },
    pitfall: ['A subspace has one basis.', 'Every non-zero subspace has infinitely many bases; what is unique is the number of vectors in them.'],
    extension: ['Infinite dimensions', r`The space of all polynomials has the infinite basis $1,t,t^2,\dots$; continuous functions on $[0,1]$ have no countable algebraic basis at all. Analysis replaces finite combinations with convergent series (Fourier, Hilbert bases).`],
    checks: [
      { p: r`What is $\dim\mathbb P_3$ (polynomials of degree ≤ 3)?`, hint: 'Count 1, t, t², t³.', num: 4, tol: 0, why: 'The basis 1, t, t², t³ has four elements.' },
      { p: r`Three independent vectors in $\mathbb R^3$: do they span $\mathbb R^3$?`, hint: 'Basis theorem.', choices: ['Yes, always', 'Only if orthogonal', 'Not necessarily'], correct: 0, why: 'In a 3-dimensional space, three independent vectors form a basis.' },
    ],
    qs: [
      mc('concept', 'Which set is a basis of ℝ²?', [
        [r`$\{(1,1),(1,-1)\}$`, 'Correct: two independent vectors in a 2-dimensional space.'],
        [r`$\{(1,2)\}$`, 'Too few to span.'],
        [r`$\{(1,0),(0,1),(1,1)\}$`, 'Spans but dependent.'],
        [r`$\{(2,4),(1,2)\}$`, 'Parallel.'],
      ], 'Basis = independent + spanning.', 'Recognising a basis', 1),
      nq('concept', r`What is the dimension of the space of all $2\times3$ matrices?`, 6, 0, 'One basis matrix per entry: 2 × 3 = 6.', 'Dimension of matrix spaces'),
      nq('application', r`$A$ is $5\times7$ with 3 pivot columns. What is $\dim\operatorname{Nul}A$?`, 4, 0, r`Free variables: $7-3=4$.`, 'Dimension of the null space'),
      mc('application', r`Which vector can be added to $\{(1,0,1),(0,1,1)\}$ to give a basis of $\mathbb R^3$?`, [
        [r`$(0,0,1)$`, 'Correct: the three are independent (triangular structure after reordering).'],
        [r`$(1,1,2)$`, 'That is the sum of the two, so dependent.'],
        [r`$(2,0,2)$`, 'A multiple of the first.'],
        [r`$(0,0,0)$`, 'Zero is never in a basis.'],
      ], 'Extend an independent set by a vector outside its span.', 'Extending to a basis'),
      mc('transfer', 'Colour on screens is specified by three numbers (red, green, blue). Why do printers need at least three inks (cyan, magenta, yellow) for full colour, and why do some add more?', [
        ['The perceived colour space is three-dimensional, so three independent primaries are needed; extra inks are a practical, not a dimensional, choice', 'Correct.'],
        ['Because 3 is the largest dimension possible', 'Dimension is not capped at 3.'],
        ['Any two inks suffice if mixed well', 'Two vectors span at most a plane of colours.'],
        ['Because printers use binary numbers', 'Irrelevant.'],
      ], 'A basis of a 3-dimensional space needs exactly 3 vectors.', 'Dimension in applications'),
      mc('interpretation', 'Survey responses to 20 questions are recorded for 500 people. Analysis shows all response vectors lie in a 4-dimensional subspace of ℝ²⁰. What does that suggest?', [
        ['About four underlying factors explain all the answers; the 20 questions are highly redundant', 'Correct.'],
        ['Only four people answered', 'Dimension counts directions, not people.'],
        ['Only four questions were answered', 'All 20 were; their answers are linked.'],
        ['The survey failed', 'It reveals structure, which is useful.'],
      ], 'Low dimension = few independent directions of variation (the idea behind PCA).', 'Interpreting dimension'),
    ],
  },
  {
    id: 'la-u3-3-5',
    title: 'Coordinates and Change of Basis',
    core: r`If $\mathcal B=\{\mathbf b_1,\dots,\mathbf b_n\}$ is a basis of $V$, every $\mathbf x\in V$ has unique weights with $\mathbf x=c_1\mathbf b_1+\dots+c_n\mathbf b_n$. The list $[\mathbf x]_{\mathcal B}=(c_1,\dots,c_n)$ is the **coordinate vector** of $\mathbf x$ relative to $\mathcal B$.

In $\mathbb R^n$, put the basis vectors as columns of the **change-of-coordinates matrix** $P_{\mathcal B}=[\mathbf b_1\ \cdots\ \mathbf b_n]$. Then
$$\mathbf x=P_{\mathcal B}[\mathbf x]_{\mathcal B},\qquad [\mathbf x]_{\mathcal B}=P_{\mathcal B}^{-1}\mathbf x.$$
$P_{\mathcal B}$ is invertible because its columns are a basis.

The **coordinate map** $\mathbf x\mapsto[\mathbf x]_{\mathcal B}$ is a one-to-one linear map from $V$ onto $\mathbb R^n$ (an **isomorphism**). This is why any $n$-dimensional space, polynomials included, can be computed with as if it were $\mathbb R^n$.

To change between two bases $\mathcal B$ and $\mathcal C$, use $P_{\mathcal C\leftarrow\mathcal B}$, whose columns are $[\mathbf b_j]_{\mathcal C}$: $[\mathbf x]_{\mathcal C}=P_{\mathcal C\leftarrow\mathcal B}[\mathbf x]_{\mathcal B}$. In $\mathbb R^n$, $P_{\mathcal C\leftarrow\mathcal B}=P_{\mathcal C}^{-1}P_{\mathcal B}$, which you can get by row reducing $[P_{\mathcal C}\mid P_{\mathcal B}]$.`,
    terms: [
      ['Coordinate vector', r`$[\mathbf x]_{\mathcal B}$: the weights expressing $\mathbf x$ in basis $\mathcal B$.`],
      ['Change-of-coordinates matrix', r`$P_{\mathcal B}$ (to standard) or $P_{\mathcal C\leftarrow\mathcal B}$ (between bases).`],
      ['Isomorphism', 'A one-to-one linear map onto another space; it preserves all vector-space structure.'],
    ],
    math: [[r`\mathcal B=\left\{\begin{bmatrix}2\\1\end{bmatrix},\begin{bmatrix}-1\\1\end{bmatrix}\right\},\ \mathbf x=\begin{bmatrix}4\\5\end{bmatrix}\ \Rightarrow\ [\mathbf x]_{\mathcal B}=\begin{bmatrix}3\\2\end{bmatrix}`, 'Check: 3(2,1) + 2(−1,1) = (4,5).']],
    example: {
      title: 'Coordinates in a polynomial basis',
      q: r`Find the coordinates of $p(t)=3+2t-t^2$ relative to $\mathcal B=\{1,\ 1+t,\ t^2\}$.`,
      a: r`Write $3+2t-t^2=c_1\cdot1+c_2(1+t)+c_3t^2$. Matching $t^2$: $c_3=-1$; matching $t$: $c_2=2$; constants: $c_1+c_2=3\Rightarrow c_1=1$. So $[p]_{\mathcal B}=(1,2,-1)$.`,
    },
    pitfall: [r`$[\mathbf x]_{\mathcal B}=P_{\mathcal B}\mathbf x$.`, r`$P_{\mathcal B}$ goes **from** $\mathcal B$-coordinates **to** standard coordinates. To get $\mathcal B$-coordinates, solve $P_{\mathcal B}\mathbf c=\mathbf x$ (or multiply by $P_{\mathcal B}^{-1}$).`],
    extension: ['Why change basis?', r`A good basis makes a problem simple: eigenvector bases diagonalise a matrix (Unit 6), orthonormal bases make coordinates dot products (Unit 7), and Fourier or wavelet bases make signals sparse, which is how JPEG and MP3 compress.`],
    checks: [
      { p: r`$\mathcal B=\{(1,0),(1,1)\}$ and $\mathbf x=(5,2)$. What is the first coordinate $c_1$ of $[\mathbf x]_{\mathcal B}$?`, hint: r`Solve $c_1(1,0)+c_2(1,1)=(5,2)$.`, num: 3, tol: 0, why: r`$c_2=2$ from the second entry, then $c_1+2=5$, $c_1=3$.` },
      { p: r`If $[\mathbf x]_{\mathcal B}=(2,-1)$ with $\mathcal B=\{(1,2),(3,1)\}$, what is the first entry of $\mathbf x$?`, hint: 'Form the combination.', num: -1, tol: 0, why: r`$2(1,2)-(3,1)=(-1,3)$.` },
    ],
    qs: [
      mc('concept', r`In $\mathbb R^n$, with $P_{\mathcal B}=[\mathbf b_1\cdots\mathbf b_n]$, which formula is right?`, [
        [r`$\mathbf x=P_{\mathcal B}[\mathbf x]_{\mathcal B}$`, 'Correct: the matrix combines the basis vectors with the coordinates as weights.'],
        [r`$[\mathbf x]_{\mathcal B}=P_{\mathcal B}\mathbf x$`, 'That needs the inverse.'],
        [r`$\mathbf x=P_{\mathcal B}^{\mathsf T}[\mathbf x]_{\mathcal B}$`, 'Transpose only equals inverse for orthonormal bases.'],
        [r`$[\mathbf x]_{\mathcal B}=\mathbf x$`, 'Only for the standard basis.'],
      ], 'P_B converts B-coordinates to standard ones.', 'Change-of-coordinates matrix', 1),
      nq('application', r`$\mathcal B=\{(1,1),(1,-1)\}$, $\mathbf x=(6,2)$. Find the second coordinate $c_2$.`, 2, 0, r`$c_1+c_2=6$, $c_1-c_2=2$ ⇒ $c_1=4$, $c_2=2$.`, 'Computing coordinates'),
      nq('application', r`In $\mathbb P_2$ with $\mathcal B=\{1,t,t^2\}$, the polynomial $(1+t)^2$ has coordinate vector $(a,b,c)$. What is $b$?`, 2, 0, r`$(1+t)^2=1+2t+t^2$.`, 'Polynomial coordinates', ),
      mc('concept', 'Why is the coordinate map x ↦ [x]_B useful for abstract spaces like ℙ₂?', [
        ['It is an isomorphism onto ℝⁿ, so independence, span and dimension questions become matrix computations', 'Correct.'],
        ['It makes all polynomials have integer coefficients', 'No.'],
        ['It changes the dimension to make problems smaller', 'Isomorphisms preserve dimension.'],
        ['It only works for the standard basis', 'Any basis gives an isomorphism.'],
      ], 'Coordinates turn any n-dimensional space into ℝⁿ.', 'Isomorphism'),
      mc('transfer', 'A robot arm reports a point in its own gripper frame (a rotated basis). To command the base motors you need the point in the room frame. Which operation do you apply?', [
        ['Multiply the gripper-frame coordinates by the matrix whose columns are the gripper axes written in room coordinates', 'Correct: x = P_B [x]_B.'],
        ['Multiply by the inverse of that matrix', 'That converts room to gripper.'],
        ['Add the two frames', 'Frames do not add.'],
        ['Nothing; coordinates are frame-independent', 'Coordinates depend on the basis.'],
      ], 'Change of basis in robotics and graphics.', 'Frames of reference'),
      mc('interpretation', r`Two students give different coordinate vectors for the same vector $\mathbf x$. Both may be right because…`, [
        ['They used different bases; coordinates describe x relative to a basis, not x itself', 'Correct.'],
        ['Coordinates are not unique for a basis', 'For a fixed basis they are unique.'],
        ['One must have made an arithmetic error', 'Not necessarily.'],
        ['Vectors have no fixed meaning', 'The vector is fixed; its description changes.'],
      ], 'Same vector, different descriptions.', 'Meaning of coordinates'),
    ],
  },
  {
    id: 'la-u3-3-6',
    title: 'Rank',
    core: r`The **rank** of $A$ is $\dim\operatorname{Col}A$, the number of pivot columns. The **row space** $\operatorname{Row}A$ (the span of the rows, $=\operatorname{Col}A^{\mathsf T}$) has the same dimension: the non-zero rows of an echelon form are a basis for it, and there is one per pivot. So
$$\operatorname{rank}A=\operatorname{rank}A^{\mathsf T}.$$

For an $m\times n$ matrix the **rank theorem** says
$$\operatorname{rank}A+\dim\operatorname{Nul}A=n,$$
because every column is either a pivot column or a free-variable column.

Rank is the true “size” of a matrix: the number of independent directions in its output. A $1000\times1000$ matrix of rank 3 carries only three directions of information. Rank bounds: $\operatorname{rank}A\le\min(m,n)$; $\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$.

The **Invertible Matrix Theorem** gains new entries: for $n\times n$ $A$, invertible ⇔ $\operatorname{rank}A=n$ ⇔ $\operatorname{Nul}A=\{\mathbf 0\}$ ⇔ the columns form a basis of $\mathbb R^n$.`,
    terms: [
      ['Rank', r`$\dim\operatorname{Col}A$, the number of pivots.`],
      ['Row space', 'The span of the rows; same dimension as the column space.'],
      ['Rank theorem', r`$\operatorname{rank}A+\dim\operatorname{Nul}A=$ number of columns.`],
      ['Full rank', r`$\operatorname{rank}A=\min(m,n)$.`],
    ],
    math: [[r`\operatorname{rank}A+\operatorname{nullity}A=n`, 'Pivots plus free variables equals columns.']],
    example: {
      title: 'Using the rank theorem',
      q: r`A $7\times 9$ matrix has a 2-dimensional null space. What is its rank? Can $A\mathbf x=\mathbf b$ be consistent for every $\mathbf b\in\mathbb R^7$?`,
      a: r`$\operatorname{rank}A=9-2=7$. The column space is a 7-dimensional subspace of $\mathbb R^7$, so it is all of $\mathbb R^7$: yes, every $\mathbf b$ works.`,
    },
    pitfall: ['Row operations preserve the column space, so you can read a basis of Col A from the echelon form.', 'Row operations preserve the row space and the rank, not the column space. Read Col A’s basis from the original pivot columns.'],
    extension: ['Numerical rank', r`In floating point, a matrix is rarely exactly rank-deficient. Numerical rank counts singular values above a tolerance (Unit 8); it is how data scientists decide how many dimensions a data set really has.`],
    checks: [
      { p: r`A $4\times 6$ matrix has rank 4. What is $\dim\operatorname{Nul}A$?`, hint: 'Rank theorem.', num: 2, tol: 0, why: r`$6-4=2$.` },
      { p: r`Can a $5\times3$ matrix have rank 4?`, hint: 'Rank ≤ min(m, n).', choices: ['No', 'Yes'], correct: 0, why: 'At most 3 pivots, one per column.' },
    ],
    qs: [
      nq('concept', r`A $6\times 10$ matrix has rank 6. What is $\dim\operatorname{Nul}A$?`, 4, 0, r`$10-6=4$.`, 'Rank theorem', ),
      mc('concept', r`Which is always true for any matrix $A$?`, [
        [r`$\operatorname{rank}A=\operatorname{rank}A^{\mathsf T}$`, 'Correct: row rank equals column rank.'],
        [r`$\operatorname{Col}A=\operatorname{Col}A^{\mathsf T}$`, 'They may live in different spaces.'],
        [r`$\operatorname{rank}A=$ number of rows`, 'Only for full row rank.'],
        [r`$\dim\operatorname{Nul}A=\dim\operatorname{Nul}A^{\mathsf T}$`, 'Only for square matrices.'],
      ], 'Row rank = column rank.', 'Row and column rank'),
      nq('application', r`What is the rank of $\begin{bmatrix}1&2&3\\2&4&6\\1&1&1\end{bmatrix}$?`, 2, 0, r`Row 2 is twice row 1; rows 1 and 3 are independent. Rank 2.`, 'Computing rank'),
      mc('application', r`$A$ is $8\times 5$ with rank 5. Which is true?`, [
        [r`$A\mathbf x=\mathbf 0$ has only the trivial solution, but some $\mathbf b\in\mathbb R^8$ give inconsistent systems`, 'Correct: 5 pivots in 5 columns, only 5 of 8 rows.'],
        [r`$A\mathbf x=\mathbf b$ is consistent for every $\mathbf b$`, 'Col A is 5-dimensional in ℝ⁸.'],
        ['A is invertible', 'Only square matrices are invertible.'],
        [r`$\dim\operatorname{Nul}A=3$`, '5 − 5 = 0.'],
      ], 'Full column rank: unique solutions when they exist.', 'Consequences of rank'),
      mc('transfer', 'A 1000 × 1000 image matrix turns out to have rank 20. Why does that matter for storing it?', [
        ['It can be written as a sum of 20 outer products, needing about 20 × 2000 numbers instead of a million', 'Correct: low rank = compressible.'],
        ['The image has only 20 pixels', 'It has a million; they are highly correlated.'],
        ['The image is invertible', 'Rank 20 < 1000, so not invertible.'],
        ['It does not matter', 'Low rank is the basis of compression.'],
      ], 'Rank r matrix = r rank-one pieces.', 'Low rank and compression'),
      mc('interpretation', 'In a linear model of an economy, the 12 × 12 input–output matrix has rank 11. What should the analyst conclude?', [
        ['One sector’s requirements are a combination of others; some demand vectors cannot be met and others have infinitely many production plans', 'Correct: not invertible.'],
        ['The economy has 11 sectors', 'It has 12; one is redundant in this description.'],
        ['Every demand has exactly one production plan', 'That needs rank 12.'],
        ['Rank does not affect the model', 'It decides solvability.'],
      ], 'Rank deficiency breaks existence and uniqueness.', 'Interpreting rank deficiency'),
    ],
  },

  /* ---------------- Unit 4: Determinants ---------------- */
  {
    id: 'la-u4-4-1',
    title: 'Definition by Cofactor Expansion',
    core: r`The **determinant** assigns a number to each square matrix. For $2\times2$:
$$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc.$$
For larger matrices it is defined recursively. Delete row $i$ and column $j$ to get the **minor** $A_{ij}$; the **cofactor** is $C_{ij}=(-1)^{i+j}\det A_{ij}$. Then for any fixed row $i$,
$$\det A=a_{i1}C_{i1}+a_{i2}C_{i2}+\dots+a_{in}C_{in},$$
and the same works down any column. The signs $(-1)^{i+j}$ form a checkerboard starting with $+$ in the top left.

Choose the row or column with the **most zeros**: those terms vanish. For a **triangular** matrix, expanding repeatedly down the first column shows $\det A$ is the **product of the diagonal entries**.

Cofactor expansion is a definition and a proof tool, not a computation method for big matrices: it takes about $n!$ multiplications, astronomically many for $n=25$. Row reduction (next topic) needs about $n^3$.`,
    terms: [
      ['Minor', r`$\det A_{ij}$, the determinant after deleting row $i$ and column $j$.`],
      ['Cofactor', r`$C_{ij}=(-1)^{i+j}\det A_{ij}$.`],
      ['Triangular matrix', 'All entries below (or above) the diagonal are zero.'],
    ],
    math: [[r`\det\begin{bmatrix}1&5&0\\2&4&-1\\0&-2&0\end{bmatrix}=-(-2)\cdot\det\begin{bmatrix}1&0\\2&-1\end{bmatrix}=2\cdot(-1)=-2`, 'Expanded along row 3: only the middle entry is non-zero, and its sign is (−1)³⁺² = −1.']],
    example: {
      title: 'A 3 × 3 determinant',
      q: r`Compute $\det\begin{bmatrix}2&1&3\\0&4&1\\1&0&2\end{bmatrix}$.`,
      a: r`Expand along row 1: $2(4\cdot2-1\cdot0)-1(0\cdot2-1\cdot1)+3(0\cdot0-4\cdot1)=2(8)-1(-1)+3(-4)=16+1-12=5$.`,
    },
    pitfall: ['All cofactors have a plus sign.', 'Cofactors carry the checkerboard sign (−1)^{i+j}. Forgetting it is the most common error in 3 × 3 determinants.'],
    extension: ['The permutation formula', r`Equivalently $\det A=\sum_{\sigma}\operatorname{sgn}(\sigma)\,a_{1\sigma(1)}\cdots a_{n\sigma(n)}$ over all $n!$ permutations. It shows $\det$ is the unique function that is linear in each row, alternating, and equals 1 on $I$.`],
    checks: [
      { p: r`$\det\begin{bmatrix}3&2\\1&4\end{bmatrix}=?$`, hint: 'ad − bc.', num: 10, tol: 0, why: r`$12-2=10$.` },
      { p: r`What is the sign of cofactor $C_{23}$?`, hint: r`$(-1)^{2+3}$.`, choices: ['−', '+'], correct: 0, why: 'Exponent 5 is odd.' },
    ],
    qs: [
      nq('concept', r`$\det\begin{bmatrix}5&-2\\3&1\end{bmatrix}$`, 11, 0, r`$5\cdot1-(-2)\cdot3=5+6=11$.`, '2 × 2 determinant', ),
      nq('application', r`$\det\begin{bmatrix}2&7&-1\\0&3&5\\0&0&-4\end{bmatrix}$`, -24, 0, r`Triangular: $2\cdot3\cdot(-4)=-24$.`, 'Triangular matrices'),
      nq('application', r`$\det\begin{bmatrix}1&0&2\\3&1&0\\0&2&1\end{bmatrix}$`, 13, 0, r`Row 1: $1(1-0)-0+2(6-0)=1+12=13$.`, 'Cofactor expansion'),
      mc('concept', 'For cofactor expansion of a 4 × 4 matrix, which row or column is the best choice?', [
        ['The one with the most zero entries', 'Correct: zero entries kill their terms.'],
        ['Always row 1', 'Any row or column gives the same value.'],
        ['The one with the largest entries', 'Size does not reduce work.'],
        ['The diagonal', 'The diagonal is not a row or column.'],
      ], 'Expand along a sparse line.', 'Choosing an expansion'),
      mc('transfer', 'A programmer plans to compute 20 × 20 determinants by recursive cofactor expansion. What should you tell them?', [
        ['It needs about 20! ≈ 2.4 × 10¹⁸ products; use row reduction (about n³ operations) instead', 'Correct.'],
        ['It is the fastest exact method', 'It is the slowest.'],
        ['It works only for symmetric matrices', 'It works for all, just slowly.'],
        ['20 × 20 determinants do not exist', 'They do.'],
      ], 'Factorial vs cubic cost.', 'Computational cost'),
      mc('interpretation', r`Expanding along row 2 gives $\det A=7$; a classmate expanding along column 3 gets $-7$. What is most likely?`, [
        ['Someone dropped a checkerboard sign; every expansion must give the same value', 'Correct.'],
        ['Both are right; the determinant depends on the expansion', 'It does not.'],
        ['The matrix is not square', 'Then neither would make sense.'],
        ['The determinant is 0', 'Both got non-zero magnitudes of 7.'],
      ], 'All cofactor expansions agree.', 'Consistency of expansions'),
    ],
  },
  {
    id: 'la-u4-4-2',
    title: 'Properties of Determinants',
    core: r`How row operations affect $\det A$:
- **Replacement** (add a multiple of one row to another): $\det$ **unchanged**.
- **Interchange** (swap two rows): $\det$ **changes sign**.
- **Scaling** a row by $k$: $\det$ is **multiplied** by $k$.

So reduce $A$ to an echelon form $U$ with $r$ swaps and no scalings: $\det A=(-1)^r\cdot$(product of the pivots of $U$). This costs about $\tfrac23n^3$ operations.

The key theorem: $A$ is **invertible** iff $\det A\ne0$. (An echelon form of a singular matrix has a zero on the diagonal.)

Further properties:
$$\det A^{\mathsf T}=\det A,\qquad \det(AB)=\det A\,\det B,\qquad \det(A^{-1})=\frac1{\det A},\qquad \det(cA)=c^n\det A.$$
Because $\det A^{\mathsf T}=\det A$, every statement about rows holds for columns. But $\det(A+B)\ne\det A+\det B$ in general: the determinant is multiplicative, not additive.`,
    terms: [
      ['Singular matrix', r`A square matrix with $\det A=0$; not invertible.`],
      ['Multiplicative property', r`$\det(AB)=\det A\det B$.`],
      ['Multilinearity', 'The determinant is linear in each row separately when the other rows are fixed.'],
    ],
    math: [[r`\det(cA)=c^n\det A\quad(A\ \text{is}\ n\times n)`, 'Scaling the whole matrix scales each of the n rows.']],
    example: {
      title: 'Row reduce, then multiply pivots',
      q: r`Compute $\det\begin{bmatrix}0&2&4\\1&3&5\\2&8&9\end{bmatrix}$.`,
      a: r`Swap $R_1,R_2$ (sign flips): $\begin{bmatrix}1&3&5\\0&2&4\\2&8&9\end{bmatrix}$. $R_3-2R_1$: $(0,2,-1)$. $R_3-R_2$: $(0,0,-5)$. Pivots $1,2,-5$, product $-10$; one swap, so $\det A=+10$.`,
    },
    pitfall: [r`$\det(A+B)=\det A+\det B$.`, r`False in general: $\det(I+I)=\det(2I)=2^n$, not $1+1=2$ (for $n\ge2$).`],
    extension: ['Why det(AB) = det A det B', r`Write $A$ as a product of elementary matrices; each multiplies the determinant by a fixed factor. Geometrically (next topic), $AB$ scales volume by the product of the two scale factors.`],
    checks: [
      { p: r`$\det A=3$ for a $4\times4$ matrix. What is $\det(2A)$?`, hint: r`$c^n$.`, num: 48, tol: 0, why: r`$2^4\cdot3=48$.` },
      { p: r`$\det A=5$. What is $\det(A^{-1})$?`, hint: 'Reciprocal.', num: 0.2, tol: 0.001, why: r`$1/5=0.2$.` },
    ],
    qs: [
      mc('concept', 'Which row operation leaves the determinant unchanged?', [
        ['Adding 4 times row 1 to row 3', 'Correct.'],
        ['Swapping rows 1 and 2', 'Flips the sign.'],
        ['Multiplying row 2 by 4', 'Multiplies det by 4.'],
        ['Replacing row 1 by 2(row 1) + row 2', 'That includes a scaling by 2, so det doubles.'],
      ], 'Replacement preserves det.', 'Row operations and det', 1),
      nq('application', r`$\det A=-2$, $\det B=6$ ($3\times3$). Find $\det(AB^{\mathsf T})$.`, -12, 0, r`$\det A\cdot\det B^{\mathsf T}=(-2)(6)=-12$.`, 'Multiplicative property'),
      nq('application', r`$\det A=4$ for a $3\times3$ matrix. Find $\det(-A)$.`, -4, 0, r`$(-1)^3\cdot4=-4$.`, 'Scaling a matrix'),
      mc('concept', r`If $A$ is $n\times n$ and $\det A=0$, then…`, [
        [r`$A\mathbf x=\mathbf 0$ has non-trivial solutions`, 'Correct: A is singular.'],
        ['A has a zero row', 'Not necessarily; rows may just be dependent.'],
        [r`$A\mathbf x=\mathbf b$ has a unique solution for each $\mathbf b$`, 'That requires det ≠ 0.'],
        ['A = 0', 'Many non-zero matrices are singular.'],
      ], 'det = 0 ⇔ singular.', 'Determinant and invertibility'),
      mc('transfer', r`An orthogonal matrix $Q$ (used for rotations and reflections) satisfies $Q^{\mathsf T}Q=I$. What can $\det Q$ be?`, [
        ['Only +1 or −1', r`Correct: $(\det Q)^2=\det(Q^{\mathsf T}Q)=1$.`],
        ['Any non-zero number', 'The identity forces the square to be 1.'],
        ['Only 0', 'Q is invertible.'],
        ['Only +1', 'Reflections have det −1.'],
      ], 'Apply det to a matrix identity.', 'Using det properties'),
      mc('interpretation', r`A computer returns $\det A=3\times10^{-15}$ for a $50\times50$ matrix. Is $A$ nearly singular?`, [
        ['Not necessarily; det scales like cⁿ, so it is a poor measure of near-singularity. Check the condition number or singular values', 'Correct.'],
        ['Yes, certainly', 'Scaling A by 2 multiplies det by 2⁵⁰ without changing its conditioning.'],
        ['No, because det ≠ 0', 'A tiny det can accompany a well-conditioned matrix, and vice versa.'],
        ['The computer is broken', 'Such values are normal.'],
      ], 'Small det ≠ nearly singular; use singular values.', 'Numerical meaning of det', 3),
    ],
  },
  {
    id: 'la-u4-4-3',
    title: 'Volume and Orientation',
    core: r`For a $2\times2$ matrix $A=[\mathbf a_1\ \mathbf a_2]$, the parallelogram spanned by the columns has **area** $|\det A|$. For $3\times3$, the parallelepiped spanned by the columns has **volume** $|\det A|$.

More generally, the linear map $T(\mathbf x)=A\mathbf x$ multiplies **every** area (or volume) by $|\det A|$:
$$\operatorname{area}(T(S))=|\det A|\cdot\operatorname{area}(S).$$
This is why $|\det|$ appears as the Jacobian in the change-of-variables formula of multivariable calculus.

The **sign** records **orientation**. $\det A>0$: the map keeps the order of the axes (a counter-clockwise turn from $\mathbf e_1$ to $\mathbf e_2$ stays counter-clockwise). $\det A<0$: it **reflects**, reversing orientation. $\det A=0$: it **flattens** space onto a lower-dimensional set, so the volume is 0 and the map cannot be undone, which is the geometric reason singular matrices have no inverse.`,
    terms: [
      ['Parallelepiped', 'The 3D box spanned by three vectors (all combinations with weights in [0, 1]).'],
      ['Orientation', 'The handedness of an ordered basis; preserved when det > 0, reversed when det < 0.'],
      ['Area scale factor', r`$|\det A|$: the factor by which $A$ multiplies every area.`],
    ],
    math: [[r`\operatorname{area}\big(\text{parallelogram on }(3,1),(1,2)\big)=\left|\det\begin{bmatrix}3&1\\1&2\end{bmatrix}\right|=|6-1|=5`, 'Columns are the edge vectors.']],
    example: {
      title: 'Image of an ellipse',
      q: r`The unit disc (area $\pi$) is mapped by $A=\begin{bmatrix}3&0\\0&2\end{bmatrix}$. What is the area of the image?`,
      a: r`The image is an ellipse with semi-axes 3 and 2. Area $=|\det A|\cdot\pi=6\pi$, matching the ellipse formula $\pi ab$.`,
    },
    pitfall: [r`A negative determinant means negative area.`, 'Areas are never negative. The magnitude |det A| is the area factor; the sign only says whether orientation is reversed.'],
    extension: ['Jacobians', r`For a non-linear map, near each point it behaves like its derivative matrix $J$. Small areas scale by $|\det J|$, giving $\iint f\,dx\,dy=\iint f\,|\det J|\,du\,dv$. Polar coordinates: $|\det J|=r$.`],
    checks: [
      { p: r`Area of the parallelogram with edges $(4,0)$ and $(1,3)$?`, hint: '|det|.', num: 12, tol: 0, why: r`$|4\cdot3-0\cdot1|=12$.` },
      { p: r`A map has $\det=-2$. A triangle of area 5 is mapped. New area?`, hint: 'Use |det|.', num: 10, tol: 0, why: r`$|-2|\cdot5=10$.` },
    ],
    qs: [
      nq('application', r`Volume of the parallelepiped with edges $(1,0,0)$, $(0,2,0)$, $(1,1,3)$?`, 6, 0, r`The matrix is upper triangular after ordering columns; $\det=1\cdot2\cdot3=6$.`, 'Volume'),
      mc('concept', r`What does $\det A<0$ say about the map $\mathbf x\mapsto A\mathbf x$ in $\mathbb R^2$?`, [
        ['It reverses orientation (involves a reflection)', 'Correct.'],
        ['It shrinks areas', 'Shrinking is |det| < 1.'],
        ['It is not invertible', 'Invertible as long as det ≠ 0.'],
        ['It is a rotation', 'Rotations have det = +1.'],
      ], 'Sign = orientation.', 'Orientation', 1),
      nq('application', r`A region of area 4 is mapped by $\begin{bmatrix}2&5\\1&3\end{bmatrix}$. Area of the image?`, 4, 0, r`$\det=6-5=1$, so area is unchanged: 4.`, 'Area scaling'),
      mc('concept', r`A $3\times3$ matrix has $\det A=0$. What happens to the unit cube?`, [
        ['It is flattened onto a plane, line or point, so its image has volume 0', 'Correct.'],
        ['It is reflected', 'Reflection has det < 0.'],
        ['It keeps volume 1', 'That is |det| = 1.'],
        ['It becomes infinitely large', 'No.'],
      ], 'det = 0 collapses dimension.', 'Singular maps'),
      mc('transfer', 'In polar coordinates, a small rectangle of size dr × dθ corresponds to a region of area r dr dθ in the plane. Where does the factor r come from?', [
        ['It is |det| of the derivative (Jacobian) matrix of (r, θ) ↦ (r cos θ, r sin θ)', 'Correct.'],
        ['It is the circumference', 'Not quite; it is a local scale factor.'],
        ['It is a convention', 'It is computed.'],
        ['From the Pythagorean theorem', 'Not directly.'],
      ], 'Local area scaling = |det J|.', 'Jacobian'),
      mc('interpretation', 'A computer-graphics shader computes det of the 2 × 2 transform for each triangle and finds it negative for some triangles. What is the usual interpretation?', [
        ['Those triangles have been flipped (their vertex order reversed), e.g. they face away from the viewer', 'Correct: back-face culling uses this sign.'],
        ['Those triangles have negative area and should be deleted', 'Area is |det|.'],
        ['The transform is singular', 'Singular means det = 0.'],
        ['The triangles are larger', 'Size is |det|, not sign.'],
      ], 'Sign of det = winding order.', 'Orientation in graphics'),
    ],
  },
  {
    id: 'la-u4-4-4',
    title: 'Cramer’s Rule',
    core: r`If $A$ is $n\times n$ and invertible, the unique solution of $A\mathbf x=\mathbf b$ is given by **Cramer’s rule**:
$$x_i=\frac{\det A_i(\mathbf b)}{\det A},\qquad i=1,\dots,n,$$
where $A_i(\mathbf b)$ is $A$ with column $i$ replaced by $\mathbf b$.

The same idea gives a formula for the inverse: $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$, where the **adjugate** $\operatorname{adj}A$ is the transpose of the matrix of cofactors. For $2\times2$ this is the familiar
$$\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}.$$

Cramer’s rule is a **theoretical** tool: it shows each $x_i$ is a ratio of polynomials in the entries, so solutions depend smoothly on the data and change sign in predictable ways. It is useful for $2\times2$ and $3\times3$ systems with symbolic entries. For numerical work it is far slower than elimination ($n+1$ determinants) and less stable.`,
    terms: [
      ['Cramer’s rule', r`$x_i=\det A_i(\mathbf b)/\det A$.`],
      ['Adjugate', 'The transpose of the cofactor matrix.'],
      [r`$A_i(\mathbf b)$`, r`$A$ with its $i$-th column replaced by $\mathbf b$.`],
    ],
    math: [[r`3x_1-2x_2=6,\ -5x_1+4x_2=8:\quad x_1=\frac{\begin{vmatrix}6&-2\\8&4\end{vmatrix}}{\begin{vmatrix}3&-2\\-5&4\end{vmatrix}}=\frac{40}{2}=20`, 'Replace column 1 by b, divide by det A = 12 − 10 = 2.']],
    example: {
      title: 'The second unknown',
      q: r`For the same system, find $x_2$ and check.`,
      a: r`$x_2=\det\begin{bmatrix}3&6\\-5&8\end{bmatrix}/2=(24+30)/2=27$. Check: $3(20)-2(27)=60-54=6$ ✓ and $-5(20)+4(27)=-100+108=8$ ✓.`,
    },
    pitfall: ['Cramer’s rule works for any square system.', r`It needs $\det A\ne0$. If $\det A=0$ the system has no solution or infinitely many, and the formula divides by zero.`],
    extension: ['Sensitivity analysis', r`Because $x_i$ is a ratio of determinants, economists use Cramer’s rule for **comparative statics**: differentiating it shows how an equilibrium price moves when a parameter (a tax, a demand shift) changes, often just by sign.`],
    checks: [
      { p: r`$2x+y=5$, $x+3y=5$. Using Cramer’s rule, what is $\det A$?`, hint: 'Coefficient matrix only.', num: 5, tol: 0, why: r`$2\cdot3-1\cdot1=5$.` },
      { p: r`Same system: $x=\det A_1(\mathbf b)/\det A$. What is $x$?`, hint: r`$A_1(\mathbf b)=\begin{bmatrix}5&1\\5&3\end{bmatrix}$.`, num: 2, tol: 0, why: r`$(15-5)/5=2$.` },
    ],
    qs: [
      nq('application', r`Solve $x+2y=4$, $3x+4y=10$ by Cramer’s rule. Give $y$.`, 1, 0, r`$\det A=4-6=-2$; $\det A_2=10-12=-2$; $y=1$. (And $x=(16-20)/(-2)=2$.)`, 'Cramer’s rule'),
      mc('concept', 'When can Cramer’s rule be applied to Ax = b?', [
        ['A is square with det A ≠ 0', 'Correct.'],
        ['A is any matrix', 'Determinants need square matrices.'],
        ['A is square with det A = 0', 'Division by zero.'],
        ['b = 0 only', 'Any b works when A is invertible.'],
      ], 'Square and invertible.', 'Conditions', 1),
      mc('application', r`The inverse of $\begin{bmatrix}4&7\\2&6\end{bmatrix}$ is…`, [
        [r`$\frac1{10}\begin{bmatrix}6&-7\\-2&4\end{bmatrix}$`, 'Correct: det = 24 − 14 = 10.'],
        [r`$\frac1{10}\begin{bmatrix}4&-7\\-2&6\end{bmatrix}$`, 'Swap the diagonal entries.'],
        [r`$\frac1{10}\begin{bmatrix}6&7\\2&4\end{bmatrix}$`, 'Negate the off-diagonal entries.'],
        [r`$\begin{bmatrix}6&-7\\-2&4\end{bmatrix}$`, 'Divide by det.'],
      ], 'Swap, negate, divide by det.', 'Adjugate formula'),
      nq('application', r`For a $3\times3$ system, $\det A=4$ and $\det A_3(\mathbf b)=-10$. What is $x_3$?`, -2.5, 0.001, r`$-10/4=-2.5$.`, 'Single unknown'),
      mc('transfer', 'An economist models a market with demand and supply equations whose coefficients include a tax rate t. Why is Cramer’s rule attractive here, even though elimination is faster numerically?', [
        ['It gives the equilibrium as an explicit formula in t, so its dependence on the tax can be read off or differentiated', 'Correct.'],
        ['It is more accurate on computers', 'It is less stable.'],
        ['It works when det A = 0', 'It does not.'],
        ['Economists cannot use elimination', 'They can; formulas are the point.'],
      ], 'Symbolic solutions for sensitivity.', 'Comparative statics'),
      mc('interpretation', r`Solving a $100\times100$ system by Cramer’s rule means evaluating how many $100\times100$ determinants?`, [
        ['101: det A and one for each unknown, which is why it is impractical', 'Correct.'],
        ['1', 'Each unknown needs its own determinant.'],
        ['100', 'You also need det A.'],
        ['10,000', 'One per unknown plus one.'],
      ], 'n + 1 determinants.', 'Cost of Cramer’s rule'),
    ],
  },
];

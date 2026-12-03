import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Topology Units 4–5: metric spaces and the fundamental group. */
export const topD: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'top-u4-4-1',
    title: 'Metrics and Open Balls',
    core: r`A **metric** on $X$ is a function $d:X\times X\to[0,\infty)$ with
1. $d(x,y)=0$ exactly when $x=y$;
2. $d(x,y)=d(y,x)$;
3. $d(x,z)\le d(x,y)+d(y,z)$ (the **triangle inequality**).

The **open ball** $B(x,r)=\{y:d(x,y)<r\}$, and the open balls form a basis for the **metric topology**. Three metrics on $\mathbb R^2$:
- Euclidean $d_2=\sqrt{(\Delta x)^2+(\Delta y)^2}$, whose unit ball is a disc of area $\pi$;
- taxicab $d_1=|\Delta x|+|\Delta y|$, whose unit ball is a diamond of area 2;
- maximum $d_\infty=\max(|\Delta x|,|\Delta y|)$, whose unit ball is a square of area 4.

They satisfy $d_\infty\le d_2\le d_1\le2d_\infty$, so every ball of one contains a ball of another around the same centre. Such metrics are **equivalent**: they give the same open sets, although the balls look different.

The **discrete metric** ($d=1$ for distinct points) gives the discrete topology. Every metric space is Hausdorff.`,
    terms: [
      ['Metric', 'A distance function obeying the three axioms.'],
      ['Triangle inequality', r`$d(x,z)\le d(x,y)+d(y,z)$.`],
      ['Open ball', r`$B(x,r)=\{y:d(x,y)<r\}$.`],
      ['Equivalent metrics', 'Metrics that give the same open sets.'],
    ],
    math: [[r`d_\infty(p,q)\le d_2(p,q)\le d_1(p,q)\le 2\,d_\infty(p,q)\quad(p,q\in\mathbb R^2)`, 'The three standard metrics on the plane are equivalent.']],
    example: {
      title: 'Three distances',
      q: r`Find $d_1$, $d_2$ and $d_\infty$ between $(1,2)$ and $(4,-2)$.`,
      a: r`$\Delta x=3$, $\Delta y=-4$. So $d_1=7$, $d_2=5$, $d_\infty=4$, in the order the inequalities predict.`,
    },
    pitfall: [r`“$d(x,y)=(x-y)^2$ is a metric on $\mathbb R$.”`, r`The triangle inequality fails: $d(0,2)=4>d(0,1)+d(1,2)=2$.`],
    extension: ['Chessboard distances', 'A king needs d∞ moves to cross the board, a rook moving one square at a time needs d₁.'],
    checks: [
      { p: r`Find the taxicab distance between $(1,2)$ and $(4,-2)$.`, hint: r`$|\Delta x|+|\Delta y|$.`, num: 7, tol: 0, why: r`$3+4$.` },
      { p: r`Find the maximum-metric distance between them.`, hint: r`$\max(|\Delta x|,|\Delta y|)$.`, num: 4, tol: 0, why: r`$\max(3,4)$.` },
    ],
    qs: [
      nq('application', r`Find the Euclidean distance between $(1,2)$ and $(4,-2)$.`, 5, 0, r`$\sqrt{9+16}$.`, 'Euclidean metric'),
      nq('application', 'What is the area of the unit ball of the taxicab metric on the plane?', 2, 0.001, r`A square with diagonals of length 2: area $2\cdot2/2$.`, 'Unit balls'),
      nq('application', 'What is the area of the unit ball of the maximum metric on the plane?', 4, 0.001, 'The square [−1, 1]².', 'Unit balls'),
      mc('concept', 'Which function is a metric on ℝ?', [
        [r`$d(x,y)=\min(|x-y|,1)$`, 'Correct: it satisfies all three axioms.'],
        [r`$d(x,y)=(x-y)^2$`, 'It breaks the triangle inequality.'],
        [r`$d(x,y)=x-y$`, 'It can be negative.'],
        [r`$d(x,y)=|x|-|y|$`, 'It can be negative, and d(1, −1) = 0.'],
      ], 'Check positivity, symmetry and the triangle inequality.', 'Metric axioms'),
      mc('transfer', 'A delivery robot in a city with a square grid of streets measures how far it must drive. Which metric is right?', [
        ['The taxicab metric', 'Correct: it moves along the grid.'],
        ['The Euclidean metric', 'It cannot drive through buildings.'],
        ['The maximum metric', 'That would allow diagonal moves at no extra cost.'],
        ['The discrete metric', 'It ignores distance entirely.'],
      ], 'Choose the metric that matches the allowed moves.', 'Metrics in use'),
      mc('interpretation', r`A sequence converges to $p$ in the taxicab metric on $\mathbb R^2$. What about the Euclidean metric?`, [
        ['It converges to p there too, because the metrics are equivalent', r`Correct: $d_2\le d_1$.`],
        ['It may not converge', 'Equivalent metrics have the same convergent sequences.'],
        ['It converges to a different point', 'Limits agree.'],
        ['The question makes no sense', 'Both are metrics on the same set.'],
      ], 'Equivalent metrics share open sets and limits.', 'Equivalent metrics'),
    ],
  },
  {
    id: 'top-u4-4-2',
    title: 'Sequences and Completeness',
    core: r`In a metric space $x_n\to x$ means $d(x_n,x)\to0$, and closed sets are exactly those containing the limits of their convergent sequences.

A sequence is **Cauchy** if its terms get arbitrarily close to each other: for every $\varepsilon>0$ there is $N$ with $d(x_m,x_n)<\varepsilon$ for $m,n\ge N$. Every convergent sequence is Cauchy. A space is **complete** when every Cauchy sequence converges.

- $\mathbb R$ and $\mathbb R^n$ are complete; so is every closed subset of a complete space.
- $\mathbb Q$ is not: the decimal truncations $1, 1.4, 1.41, 1.414,\dots$ of $\sqrt2$ are Cauchy with no rational limit. $(0,1)$ is not: $\frac1n$ is Cauchy but its limit 0 is missing.

**Contraction mapping theorem (Banach).** If $X$ is complete and $f:X\to X$ satisfies $d(f(x),f(y))\le k\,d(x,y)$ with $k<1$, then $f$ has exactly one fixed point $x^*$, and iterating $x_{n+1}=f(x_n)$ from any start converges to it, with
$$d(x_n,x^*)\le\frac{k^n}{1-k}\,d(x_0,x_1).$$
Example: $\cos$ maps $[0,1]$ into itself with $|\cos'|=|\sin|\le\sin1\approx0.84$, so iterating $\cos$ converges to the unique solution of $\cos x=x$, about $0.7391$.`,
    terms: [
      ['Cauchy sequence', 'Terms eventually stay within any ε of each other.'],
      ['Complete space', 'Every Cauchy sequence converges.'],
      ['Contraction', r`$d(f(x),f(y))\le k\,d(x,y)$ with $k<1$.`],
      ['Fixed point', r`$f(x^*)=x^*$.`],
    ],
    math: [[r`d(x_n,x^*)\le\frac{k^n}{1-k}\,d(x_0,x_1)`, 'The a priori error bound of the contraction mapping theorem.']],
    example: {
      title: 'Iterating a contraction',
      q: r`Iterate $f(x)=\frac x2+1$ from $x_0=0$.`,
      a: r`$0,1,1.5,1.75,1.875,\dots$ The fixed point solves $x=\frac x2+1$, so $x^*=2$, and the error halves each step: $|x_n-2|=2\cdot2^{-n}$.`,
    },
    pitfall: [r`“A Cauchy sequence always converges.”`, r`Only in a complete space; in $\mathbb Q$ the truncations of $\sqrt2$ do not.`],
    extension: ['Existence theorems', 'The Picard–Lindelöf theorem for differential equations is a contraction argument on a complete space of functions.'],
    checks: [
      { p: r`Find the fixed point of $\cos$ (four decimals).`, hint: 'Iterate cos from 1.', num: 0.7391, tol: 0.001, why: r`$\cos0.7391\approx0.7391$.` },
      { p: r`Find the fixed point of $f(x)=\frac x2+1$.`, hint: r`Solve $x=\frac x2+1$.`, num: 2, tol: 0, why: r`$\frac x2=1$.` },
    ],
    qs: [
      nq('application', r`What contraction constant $\sup|\cos'|$ does $\cos$ have on $[0,1]$ (four decimals)?`, 0.8415, 0.0005, r`$\sup_{[0,1]}|\sin x|=\sin1$.`, 'Contraction constant'),
      nq('application', r`A contraction has $k=\frac12$ and $d(x_0,x_1)=1$. What bound does the theorem give for $d(x_0,x^*)$?`, 2, 0, r`$\frac{1}{1-k}=2$.`, 'Error bound'),
      nq('application', r`Iterating $f(x)=\frac x2+1$ from 0, after how many steps is $x_n$ first within 0.001 of 2?`, 11, 0, r`$2\cdot2^{-n}<0.001$ needs $2^n>2000$: $n=11$.`, 'Convergence rate'),
      mc('concept', 'Which space is complete?', [
        [r`$[0,1]$ with the usual metric`, 'Correct: a closed subset of ℝ.'],
        [r`$(0,1)$`, r`$\frac1n$ is Cauchy without a limit in it.`],
        [r`$\mathbb Q$`, 'Truncations of √2.'],
        [r`$\mathbb R\setminus\{0\}$`, r`$\frac1n$ again.`],
      ], 'Closed subsets of complete spaces are complete.', 'Completeness'),
      mc('transfer', 'A numerical solver iterates a map with contraction constant 0.9. How does the error shrink?', [
        ['By a factor of about 0.9 per step, so roughly 22 steps per extra decimal digit', 'Correct: 0.9²² ≈ 0.098.'],
        ['It halves each step', 'That needs k = 0.5.'],
        ['It may grow', 'A contraction shrinks errors.'],
        ['It vanishes after one step', 'Only if k = 0.'],
      ], 'Smaller k means faster convergence.', 'Convergence rate'),
      mc('interpretation', r`A sequence of rational numbers is Cauchy but has no limit in $\mathbb Q$. What does this show?`, [
        [r`$\mathbb Q$ is not complete; the limit exists in $\mathbb R$`, 'Correct.'],
        ['The sequence is not Cauchy', 'It was given as Cauchy.'],
        [r`$\mathbb R$ is not complete`, 'ℝ is complete.'],
        ['Cauchy sequences never converge', 'In complete spaces they do.'],
      ], 'Completeness fills the gaps.', 'Completeness'),
    ],
  },
  {
    id: 'top-u4-4-3',
    title: 'Metrics in Applications',
    core: r`Metrics measure difference far beyond geometry.

**Hamming distance** between two strings of the same length is the number of positions where they differ: $d(10110,11011)=3$. It is a metric on $\{0,1\}^n$. A code whose codewords are at least $d_{\min}$ apart can **detect** up to $d_{\min}-1$ errors and **correct** up to $\lfloor(d_{\min}-1)/2\rfloor$, because the balls of that radius around codewords are disjoint. The ball of radius 1 around a word of length $n$ has $n+1$ words.

**Levenshtein (edit) distance** is the least number of single-character insertions, deletions and substitutions turning one string into another. It is computed by dynamic programming: $D[i][j]$ is the distance between the first $i$ characters of one string and the first $j$ of the other, with
$$D[i][j]=\min\bigl(D[i-1][j]+1,\ D[i][j-1]+1,\ D[i-1][j-1]+[a_i\ne b_j]\bigr).$$
The classic example kitten → sitting has distance 3: two substitutions and one insertion. Spell checkers and DNA alignment use variants of it.`,
    terms: [
      ['Hamming distance', 'The number of differing positions.'],
      ['Minimum distance', 'The smallest distance between two codewords.'],
      ['Levenshtein distance', 'Fewest insertions, deletions and substitutions.'],
      ['Error correction', r`Up to $\lfloor(d_{\min}-1)/2\rfloor$ errors.`],
    ],
    math: [[r`t=\Bigl\lfloor\frac{d_{\min}-1}2\Bigr\rfloor\ \text{errors corrected};\quad |B(w,1)|=n+1\ \text{in}\ \{0,1\}^n`, 'Error correction from minimum distance, and the size of a radius-1 Hamming ball.']],
    example: {
      title: 'Editing words',
      q: 'Find the Levenshtein distance from “kitten” to “sitting”.',
      a: 'k→s, e→i, and insert g: 3 edits. No two edits suffice, since the strings differ in length by 1 and in at least two aligned letters.',
    },
    pitfall: ['“Hamming distance works for strings of different lengths.”', 'It is defined only for equal lengths; edit distance handles insertions and deletions.'],
    extension: ['The Hamming code', 'The [7, 4] Hamming code has minimum distance 3: 16 codewords whose radius-1 balls of 8 words each exactly fill the 128 words of length 7.'],
    checks: [
      { p: 'Find the Hamming distance between 10110 and 11011.', hint: 'Compare position by position.', num: 3, tol: 0, why: 'Positions 2, 3 and 5 differ.' },
      { p: 'Find the Levenshtein distance from “kitten” to “sitting”.', hint: 'Substitute twice, insert once.', num: 3, tol: 0, why: 'kitten → sitten → sittin → sitting.' },
    ],
    qs: [
      nq('application', 'A code has minimum Hamming distance 3. How many errors per word can it correct?', 1, 0, r`$\lfloor(3-1)/2\rfloor=1$.`, 'Error correction'),
      nq('application', 'Find the Levenshtein distance from “flaw” to “lawn”.', 2, 0, 'Delete f, append n.', 'Edit distance'),
      nq('application', 'How many binary words of length 5 are within Hamming distance 1 of a given word (including itself)?', 6, 0, 'The word itself and 5 single flips.', 'Hamming balls'),
      mc('concept', 'Why can a code with minimum distance 3 correct one error?', [
        ['Radius-1 balls around different codewords do not overlap, so a word with one error is closest to the right codeword', 'Correct: the triangle inequality.'],
        ['Because 3 is odd', 'Oddness alone is not the reason.'],
        ['Because it detects 3 errors', 'It detects 2.'],
        ['It cannot', 'It can correct one.'],
      ], 'Disjoint balls make decoding unambiguous.', 'Error correction'),
      mc('transfer', 'A spell checker suggests “their” for the typo “thier”. Under plain Levenshtein distance, how far apart are they?', [
        ['2, since swapping two adjacent letters takes two substitutions', 'Correct; the Damerau variant counts a swap as 1.'],
        ['1', 'Only if transpositions count as one edit.'],
        ['0', 'The strings differ.'],
        ['5', 'Most letters agree.'],
      ], 'Plain edit distance has no transposition move.', 'Edit distance'),
      mc('interpretation', 'Two DNA strings of equal length have Hamming distance 4 but Levenshtein distance 2. What does this suggest?', [
        ['An insertion and a deletion shifted part of the string, which Hamming distance counts as many mismatches', 'Correct.'],
        ['One of the computations is wrong, since the two always agree', 'Edit distance can be smaller.'],
        ['The strings are identical', 'Both distances are positive.'],
        ['Levenshtein distance is always larger', 'It is never larger than Hamming distance for equal lengths.'],
      ], 'Shifts inflate Hamming distance.', 'Comparing metrics'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'top-u5-5-1',
    title: 'Homotopy and the Fundamental Group',
    core: r`Two paths with the same endpoints are **homotopic** if one can be deformed continuously into the other with the endpoints held fixed. For a base point $x_0$, the **fundamental group** $\pi_1(X,x_0)$ is the set of homotopy classes of loops at $x_0$, with the product “go round the first loop, then the second”. The identity is the constant loop and the inverse runs a loop backwards.

- In a **convex** set, such as a disc or $\mathbb R^n$, every loop shrinks to a point along straight lines: $\pi_1$ is trivial. Spaces with trivial $\pi_1$ (and path connected) are **simply connected**; spheres $S^n$ with $n\ge2$ are too.
- $\pi_1(S^1)\cong\mathbb Z$ (next topic), $\pi_1(S^1\times S^1)\cong\mathbb Z^2$, since $\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y)$.
- The figure eight has a **free** fundamental group on two generators: going round loop $a$ then $b$ is not homotopic to $b$ then $a$.
- The projective plane has $\pi_1\cong\mathbb Z/2$: a loop that is not contractible becomes contractible when traversed twice.

A continuous map $f:X\to Y$ induces a homomorphism $f_*:\pi_1(X)\to\pi_1(Y)$, and homeomorphic spaces have isomorphic fundamental groups. That makes $\pi_1$ an invariant that sees holes.`,
    terms: [
      ['Homotopy', 'A continuous deformation, here with endpoints fixed.'],
      ['Fundamental group', 'Homotopy classes of loops at a base point.'],
      ['Simply connected', r`Path connected with trivial $\pi_1$.`],
      ['Induced homomorphism', r`$f_*[\gamma]=[f\circ\gamma]$.`],
    ],
    math: [[r`\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y),\quad \pi_1(S^1)\cong\mathbb Z,\quad \pi_1(\mathbb{RP}^2)\cong\mathbb Z/2`, 'Products and three basic fundamental groups.']],
    example: {
      title: 'Contracting a loop in a disc',
      q: r`Why is every loop $\gamma$ in the closed disc $D$ null-homotopic?`,
      a: r`$H(s,t)=(1-t)\gamma(s)+t\,x_0$ stays in $D$ by convexity, is continuous, and deforms $\gamma$ to the constant loop.`,
    },
    pitfall: [r`“$\mathbb R^3$ with a point removed has nontrivial $\pi_1$, like the plane with a point removed.”`, r`In $\mathbb R^3\setminus\{0\}$ every loop can slide off the missing point; the space is simply connected. Removing a line instead gives $\mathbb Z$.`],
    extension: ['Higher homotopy groups', 'π₂ uses spheres instead of loops; π₂(S²) ≅ ℤ although S² is simply connected.'],
    checks: [
      { p: r`What is the order of $\pi_1$ of a closed disc?`, hint: 'Convex sets.', num: 1, tol: 0, why: 'The trivial group.' },
      { p: r`$\pi_1$ of the torus is $\mathbb Z^r$. What is $r$?`, hint: r`$S^1\times S^1$.`, num: 2, tol: 0, why: r`$\mathbb Z\times\mathbb Z$.` },
    ],
    qs: [
      nq('application', r`What is the order of $\pi_1(\mathbb{RP}^2)$?`, 2, 0, r`$\mathbb Z/2$.`, 'Projective plane'),
      nq('application', r`$\pi_1$ of the figure eight is free on how many generators?`, 2, 0, 'One for each circle.', 'Figure eight'),
      nq('application', r`What is the order of $\pi_1(\mathbb R^3\setminus\{0\})$?`, 1, 0, 'It is simply connected.', 'Simply connected spaces'),
      mc('concept', 'Which space is simply connected?', [
        ['The 2-sphere', 'Correct.'],
        ['The circle', 'π₁ = ℤ.'],
        ['The torus', 'π₁ = ℤ².'],
        ['The plane minus a point', 'A loop round the hole cannot shrink.'],
      ], 'Simply connected means every loop shrinks.', 'Simply connected spaces'),
      mc('transfer', 'A cable is wound around a pole and both ends are fixed to the ground. Why can it not be unwound without cutting it or lifting it over the pole?', [
        ['The loop is a nontrivial element of π₁ of the ground minus the pole', 'Correct: the plane minus a point has π₁ ≅ ℤ.'],
        ['Friction', 'Even without friction it cannot be unwound.'],
        ['Because the cable is long', 'Length is irrelevant.'],
        ['It can be unwound by sliding', 'Only by passing through the pole.'],
      ], 'Winding around a hole is topological.', 'Fundamental group'),
      mc('interpretation', r`Two spaces have $\pi_1\cong\mathbb Z$ and $\pi_1\cong\mathbb Z^2$. What can be concluded?`, [
        ['They are not homeomorphic', 'Correct: π₁ is an invariant.'],
        ['They are homeomorphic', 'Different groups rule that out.'],
        ['Neither is path connected', 'Unrelated.'],
        ['Nothing', 'Different fundamental groups do distinguish spaces.'],
      ], 'Non-isomorphic π₁ means non-homeomorphic.', 'Invariants'),
    ],
  },
  {
    id: 'top-u5-5-2',
    title: 'The Circle and Winding Numbers',
    core: r`**Theorem.** $\pi_1(S^1)\cong\mathbb Z$. The integer attached to a loop is its **winding number** (or degree): how many times it goes round, counted with sign (anticlockwise positive).

The proof lifts loops through the map $p:\mathbb R\to S^1$, $p(t)=(\cos2\pi t,\sin2\pi t)$. A loop starting at $p(0)$ lifts to a unique path in $\mathbb R$ starting at 0, and it ends at an integer: that integer is the winding number. Homotopic loops have the same lift endpoint.

For a closed curve $\gamma$ in the plane avoiding the origin, the winding number about 0 is the total change of angle divided by $2\pi$:
- $t\mapsto(\cos3t,\sin3t)$, $0\le t\le2\pi$, winds $3$ times;
- $t\mapsto(\cos t,-\sin t)$ winds $-1$ times;
- $t\mapsto(2+\cos t,\sin t)$ winds $0$ times, since its disc does not contain the origin;
- concatenating loops adds winding numbers.

Consequences: there is no retraction of the disc onto its boundary circle, which gives the **Brouwer fixed point theorem** in dimension 2. And the image of $|z|=R$ under a polynomial of degree $n$ winds $n$ times round 0 for large $R$, which proves the **fundamental theorem of algebra**.`,
    terms: [
      ['Winding number', 'Signed number of turns around a point.'],
      ['Lift', r`A path $\tilde\gamma$ in $\mathbb R$ with $p\circ\tilde\gamma=\gamma$.`],
      ['Retraction', 'A continuous map onto a subspace that fixes it.'],
      ['Brouwer fixed point theorem', 'Every continuous map of the disc to itself has a fixed point.'],
    ],
    math: [[r`\pi_1(S^1)\cong\mathbb Z,\qquad w(\gamma,0)=\frac1{2\pi}\oint_\gamma d\theta`, 'The fundamental group of the circle and the winding number as total angle.']],
    example: {
      title: 'Counting zeros by winding',
      q: r`How many times does the image of $|z|=2$ under $f(z)=z^3+1$ wind round 0?`,
      a: r`On $|z|=2$, $|1|<|z^3|=8$, so $f$ winds like $z^3$: 3 times. By the argument principle $f$ has 3 zeros inside, the three cube roots of $-1$.`,
    },
    pitfall: [r`“Any closed curve around the origin has winding number 1.”`, 'It can be any integer: a curve can go round several times, or backwards.'],
    extension: ['Robotics and physics', 'Winding numbers count how many times a cable wraps a drum and classify vortices in fluids and superconductors.'],
    checks: [
      { p: r`What is the winding number of $t\mapsto(\cos3t,\sin3t)$, $0\le t\le2\pi$, about the origin?`, hint: 'Count the turns.', num: 3, tol: 0, why: r`The angle increases by $6\pi$.` },
      { p: r`What is the winding number of $t\mapsto(\cos t,-\sin t)$?`, hint: 'Which way does it turn?', num: -1, tol: 0, why: 'Once round, clockwise.' },
    ],
    qs: [
      nq('application', r`What is the winding number of $t\mapsto(2+\cos t,\sin t)$ about the origin?`, 0, 0, 'The circle of radius 1 around (2, 0) does not surround 0.', 'Winding number'),
      nq('application', r`How many zeros does $z^3+1$ have inside $|z|=2$?`, 3, 0, 'Its image winds 3 times round 0.', 'Argument principle'),
      nq('application', r`A loop goes once round the unit circle anticlockwise, then twice more. What is its winding number?`, 3, 0, 'Winding numbers add under concatenation.', 'Concatenation'),
      mc('concept', 'Why is there no continuous retraction of the closed disc onto its boundary circle?', [
        ['It would make the identity of π₁(S¹) = ℤ factor through the trivial group π₁(disc)', 'Correct.'],
        ['The disc is not compact', 'It is compact.'],
        ['The circle is not connected', 'It is connected.'],
        ['There is one: project radially', 'Radial projection is undefined at the centre.'],
      ], 'Fundamental groups obstruct retractions.', 'No retraction'),
      mc('transfer', 'A map of a country, lying flat on a table inside that country, is crumpled and dropped back onto the table area. Why is some point of the map directly above the place it represents?', [
        ['The Brouwer fixed point theorem for a disc', 'Correct.'],
        ['The intermediate value theorem in one variable', 'One variable is not enough here.'],
        ['Because maps are drawn to scale', 'Crumpling destroys scale.'],
        ['There need not be such a point', 'Brouwer guarantees one.'],
      ], 'Continuous self-maps of a disc have fixed points.', 'Brouwer'),
      mc('interpretation', 'A computed curve winds −2 times around a point. What does this mean?', [
        ['It goes round the point twice, clockwise on balance', 'Correct.'],
        ['It does not surround the point', 'That would be 0.'],
        ['The computation is wrong, since winding numbers are positive', 'They can be negative.'],
        ['It passes through the point', 'Then the winding number is undefined.'],
      ], 'Winding numbers are signed.', 'Winding number'),
    ],
  },
  {
    id: 'top-u5-5-3',
    title: 'Covering Spaces',
    core: r`A **covering map** $p:\tilde X\to X$ is a continuous surjection such that every point of $X$ has an open neighbourhood $U$ whose preimage is a disjoint union of open sets, each mapped homeomorphically onto $U$ (“evenly covered”). The number of these sheets is constant on a connected base: the number of **sheets**.

Examples:
- $\mathbb R\to S^1$, $t\mapsto e^{2\pi it}$, with infinitely many sheets;
- $S^1\to S^1$, $z\mapsto z^n$, with $n$ sheets;
- the sphere $S^2\to\mathbb{RP}^2$, identifying antipodal points, with 2 sheets.

**Path lifting**: a path in $X$ lifts uniquely once the starting point upstairs is chosen, and homotopies lift too. This is how winding numbers were defined. A **simply connected** cover such as $\mathbb R\to S^1$ or $S^2\to\mathbb{RP}^2$ is the **universal cover**, and then the number of sheets equals $|\pi_1(X)|$: infinite for the circle, 2 for the projective plane.

For finite covers of surfaces, Euler characteristics multiply: an $n$-sheeted cover $\tilde S\to S$ has $\chi(\tilde S)=n\,\chi(S)$.`,
    terms: [
      ['Covering map', 'Locally a stack of homeomorphic copies.'],
      ['Sheets', 'The number of preimages of each point.'],
      ['Path lifting', 'Paths lift uniquely from a chosen starting point.'],
      ['Universal cover', 'A simply connected covering space.'],
    ],
    math: [[r`\text{universal cover: }\#\text{sheets}=|\pi_1(X)|;\qquad n\text{-sheeted cover of a surface: }\chi(\tilde S)=n\,\chi(S)`, 'Sheets and fundamental groups; Euler characteristics in covers.']],
    example: {
      title: 'Lifting a loop',
      q: r`The loop $\gamma(s)=e^{2\pi i\cdot3s}$, $0\le s\le1$, is lifted through $t\mapsto e^{2\pi it}$ starting at $0$. Where does the lift end?`,
      a: r`The lift is $\tilde\gamma(s)=3s$, which ends at $3$: the winding number.`,
    },
    pitfall: [r`“$z\mapsto z^2$ on $\mathbb C$ is a covering map.”`, 'At 0 there is only one preimage, so 0 is not evenly covered. Removing 0 gives a 2-sheeted covering of ℂ∖{0}.'],
    extension: ['Riemann surfaces', 'Covering spaces explain multivalued functions such as √z and log z, which become single-valued on suitable covers.'],
    checks: [
      { p: r`How many sheets does $z\mapsto z^4$ on the unit circle have?`, hint: 'Count preimages of 1.', num: 4, tol: 0, why: 'The fourth roots of unity.' },
      { p: r`A loop winding 3 times round $S^1$ is lifted to $\mathbb R$ from 0. Where does the lift end?`, hint: 'The lift endpoint is the winding number.', num: 3, tol: 0, why: r`$\tilde\gamma(1)=3$.` },
    ],
    qs: [
      nq('application', r`How many sheets does the covering $S^2\to\mathbb{RP}^2$ have?`, 2, 0, 'Each line through the origin meets the sphere twice.', 'Universal cover'),
      nq('application', 'A 3-sheeted cover of the genus-2 surface (χ = −2) has what Euler characteristic?', -6, 0, r`$3\cdot(-2)$.`, 'Euler characteristic of covers'),
      nq('application', 'What is the genus of that cover?', 4, 0, r`$2-2g=-6$ gives $g=4$.`, 'Genus'),
      mc('concept', r`Why is $z\mapsto z^2$ a covering of $\mathbb C\setminus\{0\}$ but not of $\mathbb C$?`, [
        ['0 has one preimage, so no neighbourhood of 0 is evenly covered', 'Correct.'],
        ['ℂ is not connected', 'It is connected.'],
        ['The map is not continuous at 0', 'It is continuous.'],
        ['It is a covering of both', 'Not at 0.'],
      ], 'Covering maps need evenly covered neighbourhoods everywhere.', 'Covering maps'),
      mc('transfer', 'A phase angle is measured on a circle, but a controller tracks the total accumulated angle as a real number. Which construction is the controller using?', [
        ['Lifting the path through the covering ℝ → S¹', 'Correct: “phase unwrapping”.'],
        ['A quotient map', 'It goes the other way.'],
        ['A homeomorphism', 'ℝ and S¹ are not homeomorphic.'],
        ['A retraction', 'Unrelated.'],
      ], 'Unwrapping angles is path lifting.', 'Path lifting'),
      mc('interpretation', r`A simply connected space covers $X$ with exactly 2 sheets. What is $|\pi_1(X)|$?`, [
        ['2', 'Correct: sheets of the universal cover match π₁.'],
        ['1', 'Then the cover would be one sheet.'],
        ['Infinite', 'There are only 2 sheets.'],
        ['It cannot be determined', 'The universal cover determines it.'],
      ], 'Universal cover sheets equal |π₁|.', 'Universal cover'),
    ],
  },
  {
    id: 'top-u5-5-4',
    title: 'Surfaces and Euler Characteristic',
    core: r`For a surface cut into polygons with $V$ vertices, $E$ edges and $F$ faces, the **Euler characteristic** $\chi=V-E+F$ does not depend on how it is cut: it is a topological invariant.

- Sphere: a cube gives $8-12+6=2$; any convex polyhedron does (Euler’s formula).
- Torus: the glued square gives $1-2+1=0$.
- Projective plane: $2-2+1=1$; Klein bottle: $1-2+1=0$.

**Connected sums** (cut a disc from each surface and glue along the circles) subtract 2: $\chi(S\#T)=\chi(S)+\chi(T)-2$. So the orientable surface of genus $g$ has $\chi=2-2g$, and the sum of $k$ projective planes has $\chi=2-k$.

**Classification of surfaces.** Every closed connected surface is homeomorphic to exactly one of: the sphere, a connected sum of $g\ge1$ tori, or a connected sum of $k\ge1$ projective planes. Two closed surfaces are homeomorphic exactly when they have the same Euler characteristic and are both orientable or both non-orientable.`,
    terms: [
      ['Euler characteristic', r`$\chi=V-E+F$.`],
      ['Genus', 'The number of handles of an orientable surface.'],
      ['Connected sum', r`$\chi(S\#T)=\chi(S)+\chi(T)-2$.`],
      ['Orientable', 'Contains no Möbius band.'],
    ],
    math: [[r`\chi=V-E+F,\qquad \chi(\Sigma_g)=2-2g,\qquad \chi(\#_k\mathbb{RP}^2)=2-k`, 'Euler characteristic and its values on the classified surfaces.']],
    example: {
      title: 'The icosahedron',
      q: 'An icosahedron has 12 vertices and 30 edges. How many faces?',
      a: r`It is a sphere, so $12-30+F=2$ and $F=20$.`,
    },
    pitfall: ['“Surfaces with the same Euler characteristic are homeomorphic.”', 'The torus and the Klein bottle both have χ = 0; one is orientable, the other is not.'],
    extension: ['Soccer balls', 'A ball made of pentagons and hexagons with three faces at each vertex must have exactly 12 pentagons, by Euler’s formula.'],
    checks: [
      { p: 'What is the Euler characteristic of the surface of a cube?', hint: 'V − E + F.', num: 2, tol: 0, why: r`$8-12+6$.` },
      { p: 'What is the Euler characteristic of the torus?', hint: 'Use the glued square.', num: 0, tol: 0, why: r`$1-2+1$.` },
    ],
    qs: [
      nq('application', 'What is the Euler characteristic of the orientable surface of genus 3?', -4, 0, r`$2-2\cdot3$.`, 'Genus'),
      nq('application', 'What is the Euler characteristic of the connected sum of 3 projective planes?', -1, 0, r`$2-3$.`, 'Non-orientable surfaces'),
      nq('application', 'An icosahedron has 12 vertices and 30 edges. How many faces does it have?', 20, 0, r`$F=2-12+30$.`, 'Euler’s formula'),
      mc('concept', 'Which surface has Euler characteristic 0 and is non-orientable?', [
        ['The Klein bottle', 'Correct.'],
        ['The torus', 'It is orientable.'],
        ['The projective plane', 'χ = 1.'],
        ['The sphere', 'χ = 2.'],
      ], 'χ and orientability together classify closed surfaces.', 'Classification'),
      mc('transfer', 'A football is stitched from pentagons and hexagons, three panels at each corner. How many pentagons must it have?', [
        ['12', 'Correct: Euler’s formula forces 12 whatever the number of hexagons.'],
        ['20', 'That is the number of hexagons on the usual ball.'],
        ['32', 'That is the total number of panels on the usual ball.'],
        ['It depends on the number of hexagons', 'It does not.'],
      ], 'Euler’s formula constrains polyhedra.', 'Euler’s formula'),
      mc('interpretation', 'A triangulated closed orientable surface is found to have V − E + F = −2. What is it?', [
        ['The surface of genus 2', 'Correct: 2 − 2g = −2.'],
        ['The torus', 'χ = 0.'],
        ['The sphere', 'χ = 2.'],
        ['It cannot be determined', 'Orientable plus χ determines it.'],
      ], 'The classification turns χ into a name.', 'Classification'),
    ],
  },
];

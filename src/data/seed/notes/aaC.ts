import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Abstract Algebra Unit 3: group actions. */
export const aaC: NoteSpec[] = [
  {
    id: 'aa-u3-3-1',
    title: 'Group Actions and Orbits',
    core: r`A group $G$ **acts** on a set $X$ when each $g$ gives a map $x\mapsto g\cdot x$ with $e\cdot x=x$ and $g\cdot(h\cdot x)=(gh)\cdot x$. Examples: the rotations of a cube act on its faces; $S_n$ acts on $\{1,\dots,n\}$; $G$ acts on itself by conjugation.

For $x\in X$:

- the **orbit** $Gx=\{g\cdot x\}$ is everywhere $x$ can be moved;
- the **stabiliser** $G_x=\{g:g\cdot x=x\}$ is a subgroup of $G$.

The orbits partition $X$, and the **orbit–stabiliser theorem** says

$$|Gx|=[G:G_x],\qquad\text{so}\qquad |G|=|Gx|\cdot|G_x|.$$

**Burnside’s lemma** counts orbits by averaging fixed points: with $\operatorname{Fix}(g)=\{x:g\cdot x=x\}$,

$$\#\text{orbits}=\frac1{|G|}\sum_{g\in G}|\operatorname{Fix}(g)|.$$

This counts objects “up to symmetry”. For necklaces of 4 beads in 2 colours under rotation: the identity fixes $2^4=16$ colourings, the quarter-turns fix 2 each, the half-turn fixes $2^2=4$, so there are $(16+2+4+2)/4=6$ necklaces. In general a rotation by $k$ steps of an $n$-bead necklace fixes $c^{\gcd(k,n)}$ colourings.`,
    terms: [
      ['Group action', r`A rule $g\cdot x$ compatible with the group operation.`],
      ['Orbit', 'All images of one point.'],
      ['Stabiliser', 'The group elements that fix a point.'],
      ['Burnside’s lemma', 'Number of orbits = average number of fixed points.'],
    ],
    math: [[r`|G|=|Gx|\,|G_x|,\qquad \#(X/G)=\frac1{|G|}\sum_{g\in G}|\operatorname{Fix}(g)|`, 'The orbit–stabiliser theorem and Burnside’s lemma.']],
    example: {
      title: 'The rotation group of a cube',
      q: 'How many rotations does a cube have?',
      a: r`Rotations act on the 6 faces, and any face can be moved to any other: the orbit has size 6. The rotations fixing the top face are the four turns about the vertical axis. So $|G|=6\cdot4=24$.`,
    },
    pitfall: ['To count necklaces, divide the number of colourings by the number of rotations.', r`That only works when no colouring is fixed by a non-identity rotation. For 4 beads in 2 colours, $16/4=4$ is wrong; Burnside gives 6, because colourings like “all black” are fixed by every rotation.`],
    extension: ['Counting molecules', 'Pólya extended Burnside’s lemma to count chemical isomers: the substitutions on a molecule up to its symmetries.'],
    checks: [
      { p: 'The rotations of a cube move a face to any of the 6 faces, and 4 rotations fix a given face. How many rotations are there?', hint: 'Orbit size × stabiliser size.', num: 24, tol: 0, why: r`$6\cdot4=24$.` },
      { p: 'How many 4-bead necklaces in 2 colours are there up to rotation?', hint: 'Burnside: average the fixed colourings of the 4 rotations.', num: 6, tol: 0, why: r`$(16+2+4+2)/4=6$.` },
    ],
    qs: [
      nq('application', 'How many 2-colourings of the corners of a square are there up to all 8 symmetries (rotations and reflections)?', 6, 0, r`Rotations fix $16+2+4+2$; diagonal reflections fix $2^3=8$ each; edge reflections fix $2^2=4$ each. $(24+16+8)/8=6$.`, 'Burnside’s lemma'),
      nq('application', 'How many 6-bead necklaces in 2 colours are there up to rotation?', 14, 0, r`Fixed counts $2^{\gcd(k,6)}$: $64+2+4+8+4+2=84$; $84/6=14$.`, 'Burnside’s lemma'),
      nq('application', 'The symmetry group of a regular pentagon has 10 elements, and 2 of them fix a given vertex. How many vertices are in the orbit of that vertex?', 5, 0, r`$10/2=5$.`, 'Orbit–stabiliser'),
      mc('concept', 'What does the orbit–stabiliser theorem say?', [
        ['The size of an orbit times the size of the stabiliser equals |G|', 'Correct.'],
        ['All orbits have the same size', 'Orbits can differ in size.'],
        ['The stabiliser is normal', 'Stabilisers need not be normal.'],
        ['Every point is fixed by some non-identity element', 'Free actions fix nothing.'],
      ], r`$|Gx|=[G:G_x]$.`, 'Orbit–stabiliser', 1),
      mc('transfer', 'A game board is a 3×3 grid; two colourings count as the same if a rotation of the board turns one into the other. Which tool counts the distinct boards?', [
        ['Burnside’s lemma with the rotation group of order 4', 'Correct.'],
        ['Dividing 2⁹ by 4', 'Symmetric boards are fixed by rotations, so plain division fails.'],
        ['Lagrange’s theorem', 'It does not count orbits.'],
        ['The Sylow theorems', 'They concern subgroups of prime-power order.'],
      ], 'Up to symmetry means counting orbits.', 'Burnside’s lemma'),
      mc('interpretation', 'In an action, a point x has a stabiliser equal to the whole group. What is its orbit?', [
        ['Just {x}', 'Correct: every g fixes x.'],
        ['The whole set X', 'That would be a transitive action.'],
        ['Empty', 'An orbit always contains x.'],
        ['It has |G| points', 'The orbit has |G|/|G| = 1 point.'],
      ], 'A fixed point is an orbit of size 1.', 'Orbits'),
    ],
  },
  {
    id: 'aa-u3-3-2',
    title: 'Sylow Theorems',
    core: r`Lagrange’s converse fails, but it holds for prime powers. Write $|G|=p^km$ with $p\nmid m$. A **Sylow $p$-subgroup** is a subgroup of order $p^k$, the largest power of $p$ allowed.

- **First Sylow theorem**: Sylow $p$-subgroups exist. (In particular **Cauchy’s theorem**: if $p\mid|G|$, $G$ has an element of order $p$.)
- **Second**: any two Sylow $p$-subgroups are conjugate.
- **Third**: the number $n_p$ of Sylow $p$-subgroups divides $m$ and satisfies $n_p\equiv1\pmod p$.

Because conjugates of a Sylow subgroup are the Sylow subgroups, $n_p=1$ exactly when the Sylow $p$-subgroup is normal. This is how one proves groups of a given order are not simple.

Worked case, $|G|=15=3\cdot5$: $n_5\mid3$ and $n_5\equiv1\pmod5$ give $n_5=1$; $n_3\mid5$ and $n_3\equiv1\pmod3$ give $n_3=1$. Both Sylow subgroups are normal and cyclic, and $G\cong\mathbb Z_3\times\mathbb Z_5\cong\mathbb Z_{15}$: every group of order 15 is cyclic.

In $S_4$ ($|S_4|=24=2^3\cdot3$) the Sylow 3-subgroups are generated by 3-cycles, and there are 4 of them; the Sylow 2-subgroups have order 8 and are copies of $D_4$.`,
    terms: [
      ['Sylow p-subgroup', r`A subgroup of order $p^k$, the full power of $p$ in $|G|$.`],
      ['Cauchy’s theorem', r`If $p\mid|G|$, some element has order $p$.`],
      [r`$n_p$`, r`The number of Sylow $p$-subgroups.`],
      ['p-group', 'A group whose order is a power of p.'],
    ],
    math: [[r`|G|=p^km,\ p\nmid m:\qquad n_p\mid m,\qquad n_p\equiv1\ (\mathrm{mod}\ p),\qquad n_p=1\iff P\trianglelefteq G`, 'The Sylow counting conditions and the normality criterion.']],
    example: {
      title: 'No simple group of order 20',
      q: r`Show that a group of order 20 has a normal subgroup of order 5.`,
      a: r`$20=2^2\cdot5$. $n_5\mid4$ and $n_5\equiv1\pmod5$; of 1, 2, 4 only 1 works. So the Sylow 5-subgroup is unique, hence normal, and the group is not simple.`,
    },
    pitfall: [r`“$n_p$ divides $|G|$, so any divisor $\equiv1$ mod $p$ is possible.”`, r`$n_p$ must divide $m$, the part of $|G|$ prime to $p$. For $|G|=45=3^2\cdot5$, $n_3$ divides 5, not 45.`],
    extension: ['Building the classification', 'Sylow arguments settle the structure of groups of many orders: every group of order pq with p < q and p ∤ q − 1 is cyclic.'],
    checks: [
      { p: r`A group has order 72. What is the order of a Sylow 3-subgroup?`, hint: r`$72=2^3\cdot3^2$.`, num: 9, tol: 0, why: r`The full power of 3 is $3^2=9$.` },
      { p: r`For a group of order 15, how many Sylow 5-subgroups are there?`, hint: r`$n_5\mid3$, $n_5\equiv1\pmod5$.`, num: 1, tol: 0, why: r`Of 1 and 3, only 1 is $\equiv1\pmod5$.` },
    ],
    qs: [
      nq('application', r`How many Sylow 3-subgroups does $S_4$ have?`, 4, 0, r`Each is generated by a 3-cycle and contains 2 of the 8 three-cycles: $8/2=4$. (Check: $4\mid8$ and $4\equiv1\pmod3$.)`, 'Counting Sylow subgroups'),
      nq('application', r`How many Sylow 2-subgroups does $S_3$ have?`, 3, 0, r`They are the three subgroups $\langle(1\,2)\rangle,\langle(1\,3)\rangle,\langle(2\,3)\rangle$; $3\mid3$, $3\equiv1\pmod2$.`, 'Counting Sylow subgroups'),
      nq('application', r`For any group of order 28, how many Sylow 7-subgroups are there?`, 1, 0, r`$n_7\mid4$ and $n_7\equiv1\pmod7$: only 1.`, 'Sylow theorems'),
      mc('concept', r`A group of order 12 must contain an element of which order?`, [
        ['3', 'Correct: Cauchy’s theorem, since 3 divides 12.'],
        ['12', 'A₄ has order 12 and no element of order 12.'],
        ['6', 'A₄ has no element of order 6.'],
        ['4', 'A₄ has no element of order 4.'],
      ], 'Cauchy guarantees elements of prime order p for every prime p dividing |G|.', 'Cauchy’s theorem', 1),
      mc('transfer', 'A researcher wants to show that no group of order 35 is simple. Which step works?', [
        [r`$n_7\mid5$ and $n_7\equiv1\pmod7$ force $n_7=1$, so the Sylow 7-subgroup is normal`, 'Correct.'],
        ['35 is odd, so the group is abelian', 'Odd order does not imply abelian (there are non-abelian groups of order 21).'],
        ['By Lagrange there is a subgroup of order 7', 'Lagrange does not give existence.'],
        ['35 is not prime', 'Composite orders can still have simple groups (60).'],
      ], 'A unique Sylow subgroup is normal.', 'Sylow theorems'),
      mc('interpretation', r`In a group $G$, $n_5=6$. What does that say about the Sylow 5-subgroups?`, [
        ['None of them is normal; they are all conjugate', 'Correct: n_p = 1 is needed for normality.'],
        ['Exactly one is normal', 'Normal would force n₅ = 1.'],
        ['They are all equal', 'There are six different ones.'],
        ['G has order 6', 'n₅ = 6 means 6 divides the part of |G| prime to 5.'],
      ], 'All Sylow p-subgroups are conjugate, so normality means uniqueness.', 'Sylow theorems'),
    ],
  },
  {
    id: 'aa-u3-3-3',
    title: 'Classification of Finite Abelian Groups',
    core: r`Every finite abelian group is a direct product of cyclic groups of prime-power order, uniquely up to order:

$$G\cong\mathbb Z_{p_1^{a_1}}\times\mathbb Z_{p_2^{a_2}}\times\cdots\times\mathbb Z_{p_r^{a_r}}.$$

These prime powers are the **elementary divisors**. Grouping them differently gives the **invariant factor** form $\mathbb Z_{d_1}\times\cdots\times\mathbb Z_{d_s}$ with $d_1\mid d_2\mid\cdots\mid d_s$.

To list the abelian groups of order $n=p_1^{e_1}\cdots p_r^{e_r}$, choose a **partition** of each exponent $e_i$ independently. So the number of abelian groups of order $n$ is $P(e_1)\cdots P(e_r)$, where $P$ is the partition function ($P(1)=1$, $P(2)=2$, $P(3)=3$, $P(4)=5$).

Order 8: partitions $3$, $2+1$, $1+1+1$ give $\mathbb Z_8$, $\mathbb Z_4\times\mathbb Z_2$, $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_2$.

The largest element order in an abelian group is the largest invariant factor $d_s$, the lcm of the cyclic factors. The group is cyclic exactly when its order equals that lcm.`,
    terms: [
      ['Elementary divisors', 'The prime powers in the decomposition.'],
      ['Invariant factors', r`$d_1\mid d_2\mid\cdots\mid d_s$ with $G\cong\prod\mathbb Z_{d_i}$.`],
      ['Partition', 'A way of writing a number as an unordered sum of positive integers.'],
      ['Exponent of a group', 'The lcm of the element orders.'],
    ],
    math: [[r`\#\{\text{abelian groups of order }p_1^{e_1}\cdots p_r^{e_r}\}=P(e_1)\cdots P(e_r)`, 'Counting abelian groups with the partition function.']],
    example: {
      title: 'Abelian groups of order 36',
      q: r`List the abelian groups of order $36=2^2\cdot3^2$.`,
      a: r`Each exponent 2 has partitions $2$ and $1+1$, giving $2\cdot2=4$ groups: $\mathbb Z_4\times\mathbb Z_9\cong\mathbb Z_{36}$, $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_9$, $\mathbb Z_4\times\mathbb Z_3\times\mathbb Z_3$ and $\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_3\times\mathbb Z_3$.`,
    },
    pitfall: [r`“$\mathbb Z_2\times\mathbb Z_6$ and $\mathbb Z_{12}$ are the same, since both have order 12.”`, r`$\mathbb Z_2\times\mathbb Z_6\cong\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_3$ has no element of order 4, unlike $\mathbb Z_{12}$.`],
    extension: ['Error-correcting codes', 'Linear codes are subgroups of ℤ₂ⁿ, an elementary abelian group; their structure is the classification theorem in its simplest case.'],
    checks: [
      { p: 'How many abelian groups of order 8 are there, up to isomorphism?', hint: 'Partitions of 3.', num: 3, tol: 0, why: r`$P(3)=3$.` },
      { p: 'How many abelian groups of order 72 are there?', hint: r`$72=2^3\cdot3^2$.`, num: 6, tol: 0, why: r`$P(3)P(2)=3\cdot2=6$.` },
    ],
    qs: [
      nq('application', 'How many abelian groups of order 16 are there?', 5, 0, r`$P(4)=5$: $4$, $3+1$, $2+2$, $2+1+1$, $1+1+1+1$.`, 'Classification'),
      nq('application', r`What is the largest order of an element of $\mathbb Z_4\times\mathbb Z_6$?`, 12, 0, r`$\operatorname{lcm}(4,6)=12$.`, 'Element orders'),
      nq('application', 'How many abelian groups of order 1000 are there?', 9, 0, r`$1000=2^3\cdot5^3$: $P(3)^2=9$.`, 'Classification'),
      mc('concept', r`Which group is isomorphic to $\mathbb Z_6\times\mathbb Z_{10}$?`, [
        [r`$\mathbb Z_2\times\mathbb Z_{30}$`, 'Correct: both are ℤ₂ × ℤ₂ × ℤ₃ × ℤ₅.'],
        [r`$\mathbb Z_{60}$`, 'gcd(6,10) = 2, so the product is not cyclic.'],
        [r`$\mathbb Z_4\times\mathbb Z_{15}$`, 'That is cyclic (ℤ₆₀).'],
        [r`$\mathbb Z_2\times\mathbb Z_2\times\mathbb Z_{15}\times\mathbb Z_2$`, 'That has order 120.'],
      ], 'Compare elementary divisors.', 'Elementary divisors', 1),
      mc('transfer', 'A cryptographer needs a cyclic abelian group of order 77. Which is it?', [
        [r`$\mathbb Z_{77}\cong\mathbb Z_7\times\mathbb Z_{11}$, the only abelian group of that order`, 'Correct: 77 is squarefree, so there is just one.'],
        [r`$\mathbb Z_7\times\mathbb Z_7\times\mathbb Z_{11}$`, 'That has order 539.'],
        ['There are two abelian groups of order 77', 'All exponents are 1, so there is one.'],
        ['No abelian group of order 77 is cyclic', 'ℤ₇₇ is.'],
      ], 'Squarefree order means one abelian group, the cyclic one.', 'Classification'),
      mc('interpretation', 'An abelian group of order 24 has no element of order 24. What can you conclude?', [
        ['It is not cyclic: it is ℤ₂ × ℤ₁₂ or ℤ₂ × ℤ₂ × ℤ₆', 'Correct: only ℤ₂₄ has an element of order 24.'],
        ['It is not abelian', 'It was given as abelian.'],
        ['It must be ℤ₂ × ℤ₂ × ℤ₂ × ℤ₃', 'That has order 24 but other options exist.'],
        ['Its largest element order is 2', 'ℤ₂ × ℤ₁₂ has elements of order 12.'],
      ], 'The cyclic group is the one whose exponent equals its order.', 'Invariant factors'),
    ],
  },
];

import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Abstract Algebra Unit 5: fields and Galois theory. */
export const aaE: NoteSpec[] = [
  {
    id: 'aa-u5-5-1',
    title: 'Field Extensions',
    core: r`A **field extension** $K/F$ is a field $K$ containing a field $F$. Then $K$ is a vector space over $F$, and its dimension is the **degree** $[K:F]$.

An element $\alpha\in K$ is **algebraic** over $F$ if it is a root of a nonzero polynomial in $F[x]$. Its **minimal polynomial** is the monic polynomial of least degree with $\alpha$ as a root. That polynomial is irreducible, and

$$[F(\alpha):F]=\deg(\text{minimal polynomial of }\alpha),$$

with basis $1,\alpha,\dots,\alpha^{n-1}$. Equivalently $F(\alpha)\cong F[x]/(m_\alpha(x))$. Examples: $\sqrt2$ has minimal polynomial $x^2-2$, so $[\mathbb Q(\sqrt2):\mathbb Q]=2$; $\sqrt[3]2$ has $x^3-2$ (irreducible by Eisenstein), so the degree is 3. Numbers such as $\pi$ and $e$ are **transcendental**: they are roots of no rational polynomial.

The **tower law**: for $F\subseteq K\subseteq L$, $[L:F]=[L:K][K:F]$. So $[\mathbb Q(\sqrt2,\sqrt3):\mathbb Q]=2\cdot2=4$, with basis $1,\sqrt2,\sqrt3,\sqrt6$. The tower law also explains the classical impossibilities: a length constructible by straightedge and compass lies in an extension of degree a power of 2. Doubling the cube needs $\sqrt[3]2$, of degree 3, so it cannot be done.`,
    terms: [
      ['Degree of an extension', r`$[K:F]=\dim_F K$.`],
      ['Algebraic element', 'A root of a nonzero polynomial over the base field.'],
      ['Minimal polynomial', 'The monic irreducible polynomial of least degree with the element as a root.'],
      ['Tower law', r`$[L:F]=[L:K][K:F]$.`],
    ],
    math: [[r`[F(\alpha):F]=\deg m_\alpha,\qquad F(\alpha)\cong F[x]/(m_\alpha),\qquad [L:F]=[L:K]\,[K:F]`, 'Degree of a simple extension, its quotient description, and the tower law.']],
    example: {
      title: 'The minimal polynomial of √2 + √3',
      q: r`Find the minimal polynomial of $\alpha=\sqrt2+\sqrt3$ over $\mathbb Q$.`,
      a: r`$\alpha^2=5+2\sqrt6$, so $(\alpha^2-5)^2=24$, giving $\alpha^4-10\alpha^2+1=0$. Since $\mathbb Q(\alpha)=\mathbb Q(\sqrt2,\sqrt3)$ has degree 4, this quartic is the minimal polynomial.`,
    },
    pitfall: [r`“$[\mathbb Q(\sqrt2,\sqrt8):\mathbb Q]=4$.”`, r`$\sqrt8=2\sqrt2$ already lies in $\mathbb Q(\sqrt2)$, so the field is just $\mathbb Q(\sqrt2)$, of degree 2. Adjoining an element only raises the degree if it is new.`],
    extension: ['Ruler-and-compass problems', 'The same degree argument shows that trisecting a general angle and constructing a regular 7-gon are impossible, while a regular 17-gon can be built.'],
    checks: [
      { p: r`What is $[\mathbb Q(\sqrt2):\mathbb Q]$?`, hint: r`Minimal polynomial $x^2-2$.`, num: 2, tol: 0, why: r`Basis $1,\sqrt2$.` },
      { p: r`What is $[\mathbb Q(\sqrt[3]2):\mathbb Q]$?`, hint: r`$x^3-2$ is irreducible by Eisenstein.`, num: 3, tol: 0, why: r`Basis $1,\sqrt[3]2,\sqrt[3]4$.` },
    ],
    qs: [
      nq('application', r`What is $[\mathbb Q(\sqrt2,\sqrt3):\mathbb Q]$?`, 4, 0, r`$[\mathbb Q(\sqrt2,\sqrt3):\mathbb Q(\sqrt2)]=2$ because $\sqrt3\notin\mathbb Q(\sqrt2)$; tower law gives $2\cdot2$.`, 'Tower law'),
      nq('application', r`Let $\omega=e^{2\pi i/3}$. What is $[\mathbb Q(\sqrt[3]2,\omega):\mathbb Q]$?`, 6, 0, r`$[\mathbb Q(\sqrt[3]2):\mathbb Q]=3$ and $\omega\notin\mathbb R$ has degree 2 over it: $3\cdot2=6$.`, 'Tower law'),
      nq('application', r`The minimal polynomial of $\sqrt2+\sqrt3$ is $x^4+ax^2+1$. What is $a$?`, -10, 0, r`$x^4-10x^2+1$.`, 'Minimal polynomials'),
      mc('concept', r`Why is $[\mathbb Q(\sqrt[3]2):\mathbb Q]=3$ and not 2?`, [
        [r`Its minimal polynomial $x^3-2$ is irreducible of degree 3`, 'Correct.'],
        [r`Because $\sqrt[3]2$ is irrational`, '√2 is irrational and has degree 2.'],
        [r`Because $\sqrt[3]2$ is real`, 'Being real says nothing about the degree.'],
        [r`Because $3$ is odd`, 'The degree comes from the minimal polynomial.'],
      ], 'Degree of a simple extension = degree of the minimal polynomial.', 'Degree', 1),
      mc('transfer', 'Can a cube of volume 2 be constructed with straightedge and compass from a unit length?', [
        [r`No: its side $\sqrt[3]2$ has degree 3, not a power of 2`, 'Correct.'],
        [r`Yes, since $\sqrt[3]2$ is a real number`, 'Constructible numbers are a small subfield of ℝ.'],
        ['Yes, by bisecting angles', 'Bisection only produces degree-2 steps.'],
        ['Only approximately with a better compass', 'The question is about exact construction.'],
      ], 'Constructible lengths live in towers of quadratic extensions.', 'Constructibility'),
      mc('interpretation', r`$[K:\mathbb Q]=5$ and $\alpha\in K$ is irrational. What is $[\mathbb Q(\alpha):\mathbb Q]$?`, [
        ['5', 'Correct: it divides 5 by the tower law and is not 1.'],
        ['2', '2 does not divide 5.'],
        ['It could be any number up to 5', 'It must divide 5.'],
        ['1', 'Degree 1 would mean α ∈ ℚ.'],
      ], r`$[\mathbb Q(\alpha):\mathbb Q]$ divides $[K:\mathbb Q]$.`, 'Tower law'),
    ],
  },
  {
    id: 'aa-u5-5-2',
    title: 'Finite Fields',
    core: r`Every finite field has $p^n$ elements for a prime $p$ (its characteristic) and some $n\ge1$, and for each prime power there is exactly one such field up to isomorphism, written $\mathbb F_{p^n}$ or $GF(p^n)$.

- **Construction**: $\mathbb F_{p^n}\cong\mathbb Z_p[x]/(f(x))$ for any irreducible $f$ of degree $n$. For example $\mathbb F_4=\mathbb Z_2[x]/(x^2+x+1)=\{0,1,\alpha,\alpha+1\}$ with $\alpha^2=\alpha+1$.
- **The multiplicative group** $\mathbb F_{q}^\times$ is cyclic of order $q-1$; a generator is a **primitive element**, and there are $\varphi(q-1)$ of them.
- **Subfields**: $\mathbb F_{p^m}\subseteq\mathbb F_{p^n}$ exactly when $m\mid n$, so $\mathbb F_{p^n}$ has one subfield for each divisor of $n$.
- **Frobenius**: $x\mapsto x^p$ is an automorphism of $\mathbb F_{p^n}$ (the “freshman’s dream” $(a+b)^p=a^p+b^p$ holds in characteristic $p$).
- Every element of $\mathbb F_q$ is a root of $x^q-x$, which is the product of all monic irreducibles over $\mathbb Z_p$ whose degree divides $n$. Counting degrees gives the number of irreducibles: over $\mathbb Z_2$ there is 1 of degree 2 and 2 of degree 3 ($x^3+x+1$, $x^3+x^2+1$).`,
    terms: [
      [r`$\mathbb F_{p^n}$`, r`The unique field with $p^n$ elements.`],
      ['Primitive element', 'A generator of the cyclic group of nonzero elements.'],
      ['Frobenius map', r`$x\mapsto x^p$.`],
      ['Characteristic p', r`$p\cdot1=0$.`],
    ],
    math: [[r`|\mathbb F|=p^n,\qquad \mathbb F_q^\times\cong\mathbb Z_{q-1},\qquad \mathbb F_{p^m}\subseteq\mathbb F_{p^n}\iff m\mid n,\qquad x^q-x=\prod_{a\in\mathbb F_q}(x-a)`, 'Sizes, the cyclic multiplicative group, subfields, and every element as a root of x^q − x.']],
    example: {
      title: 'Arithmetic in 𝔽₄',
      q: r`In $\mathbb F_4=\{0,1,\alpha,\alpha+1\}$ with $\alpha^2=\alpha+1$, compute $\alpha^3$ and the inverse of $\alpha$.`,
      a: r`$\alpha^3=\alpha\cdot\alpha^2=\alpha^2+\alpha=(\alpha+1)+\alpha=1$ (since $2\alpha=0$). So $\alpha$ has order 3 and $\alpha^{-1}=\alpha^2=\alpha+1$. The group $\mathbb F_4^\times$ is cyclic of order 3.`,
    },
    pitfall: [r`“$\mathbb Z_4$ is the field with four elements.”`, r`$\mathbb Z_4$ has the zero divisor 2 ($2\cdot2=0$). $\mathbb F_4$ is a different ring of characteristic 2, built from $x^2+x+1$.`],
    extension: ['AES encryption', 'The AES cipher does its byte arithmetic in the field with 256 elements, built as 𝔽₂[x] modulo an irreducible polynomial of degree 8.'],
    checks: [
      { p: r`How many elements does $GF(2^3)$ have?`, hint: r`$p^n$.`, num: 8, tol: 0, why: r`$2^3=8$.` },
      { p: r`What is the order of the multiplicative group of $GF(9)$?`, hint: 'Remove zero.', num: 8, tol: 0, why: r`$9-1=8$.` },
    ],
    qs: [
      nq('application', r`How many primitive elements (generators of the multiplicative group) does $GF(16)$ have?`, 8, 0, r`$\varphi(15)=8$.`, 'Primitive elements'),
      nq('application', r`How many subfields does $GF(2^6)$ have (including itself and $GF(2)$)?`, 4, 0, r`One for each divisor of 6: $GF(2),GF(4),GF(8),GF(64)$.`, 'Subfields'),
      nq('application', r`How many monic irreducible cubics are there in $\mathbb Z_2[x]$?`, 2, 0, r`$x^3+x+1$ and $x^3+x^2+1$; the other six monic cubics have a root.`, 'Irreducibles over 𝔽₂'),
      mc('concept', 'Which number is the size of a finite field?', [
        ['49', 'Correct: 7².'],
        ['6', 'Not a prime power.'],
        ['12', 'Not a prime power.'],
        ['100', 'Not a prime power.'],
      ], 'Finite fields have prime-power order.', 'Finite fields', 1),
      mc('transfer', 'A QR-code standard specifies arithmetic “in GF(256)”. What is it?', [
        [r`$\mathbb Z_2[x]$ modulo an irreducible polynomial of degree 8`, 'Correct.'],
        [r`$\mathbb Z_{256}$`, 'ℤ₂₅₆ has zero divisors such as 16 · 16 = 0.'],
        ['The integers 0–255 under ordinary arithmetic', 'Not closed: 255 + 1 overflows.'],
        [r`$\mathbb Z_2^8$ with componentwise multiplication`, 'That has zero divisors.'],
      ], 'Prime-power fields are polynomial quotients, not ℤₙ.', 'Construction'),
      mc('interpretation', r`$GF(8)$ contains $GF(2)$. Does it contain $GF(4)$?`, [
        ['No, because 2 does not divide 3', 'Correct: subfields of 𝔽_{2ⁿ} are 𝔽_{2ᵐ} with m | n.'],
        ['Yes, because 4 < 8', 'Size alone is not enough.'],
        ['Yes, every field of characteristic 2 contains GF(4)', 'GF(2) does not.'],
        ['It depends on the irreducible polynomial chosen', 'All constructions give isomorphic fields.'],
      ], r`Also by the tower law: $[GF(8):GF(2)]=3$ would have to be divisible by 2.`, 'Subfields'),
    ],
  },
  {
    id: 'aa-u5-5-3',
    title: 'Galois Correspondence',
    core: r`For a field extension $K/F$, the **Galois group** $\operatorname{Gal}(K/F)$ is the group of automorphisms of $K$ that fix every element of $F$. An automorphism permutes the roots of each polynomial over $F$, so for a splitting field it is a group of permutations of the roots.

$K/F$ is **Galois** when $K$ is the splitting field of a polynomial with distinct roots (in characteristic 0, any splitting field). Then $|\operatorname{Gal}(K/F)|=[K:F]$, and the **fundamental theorem of Galois theory** gives an inclusion-reversing bijection

$$\{\text{subgroups }H\le\operatorname{Gal}(K/F)\}\ \longleftrightarrow\ \{\text{fields }F\subseteq E\subseteq K\},$$

sending $H$ to its fixed field $K^H$ and $E$ to $\operatorname{Gal}(K/E)$, with $[K:E]=|H|$. Normal subgroups correspond to intermediate fields that are themselves Galois over $F$.

Two examples:

- $K=\mathbb Q(\sqrt2,\sqrt3)$: four automorphisms, flipping the signs of $\sqrt2$ and $\sqrt3$ independently, so $\operatorname{Gal}\cong\mathbb Z_2\times\mathbb Z_2$. Its 5 subgroups match the 5 fields $\mathbb Q$, $\mathbb Q(\sqrt2)$, $\mathbb Q(\sqrt3)$, $\mathbb Q(\sqrt6)$, $K$.
- The splitting field of $x^3-2$ has degree 6 and Galois group $S_3$, all permutations of the three roots. Its 6 subgroups match 6 intermediate fields.

For finite fields $\operatorname{Gal}(\mathbb F_{p^n}/\mathbb F_p)\cong\mathbb Z_n$, generated by Frobenius.`,
    terms: [
      ['Galois group', 'Automorphisms of K fixing F.'],
      ['Galois extension', 'A splitting field of a separable polynomial.'],
      ['Fixed field', r`$K^H$, the elements fixed by every automorphism in $H$.`],
      ['Fundamental theorem', 'Subgroups correspond to intermediate fields, reversing inclusion.'],
    ],
    math: [[r`|\operatorname{Gal}(K/F)|=[K:F],\qquad H\mapsto K^H,\quad E\mapsto\operatorname{Gal}(K/E),\qquad [K:K^H]=|H|`, 'The Galois correspondence for a Galois extension.']],
    example: {
      title: 'The automorphisms of ℚ(√2, √3)',
      q: r`Which field is fixed by the automorphism $\sigma$ with $\sqrt2\mapsto-\sqrt2$, $\sqrt3\mapsto-\sqrt3$?`,
      a: r`$\sigma(\sqrt6)=\sigma(\sqrt2)\sigma(\sqrt3)=\sqrt6$. On the basis $1,\sqrt2,\sqrt3,\sqrt6$, $\sigma$ fixes $1$ and $\sqrt6$ only, so the fixed field of $\{e,\sigma\}$ is $\mathbb Q(\sqrt6)$, of degree 2, matching $[K:\mathbb Q(\sqrt6)]=|\{e,\sigma\}|=2$.`,
    },
    pitfall: [r`“$\operatorname{Gal}(\mathbb Q(\sqrt[3]2)/\mathbb Q)$ has order 3.”`, r`$\mathbb Q(\sqrt[3]2)$ is real and contains only one root of $x^3-2$, so the only automorphism is the identity. The extension is not Galois; its Galois closure has degree 6.`],
    extension: ['Symmetry of equations', 'Galois groups measure how symmetric the roots of a polynomial are; the bigger the group, the less the roots can be told apart by rational relations.'],
    checks: [
      { p: r`What is $|\operatorname{Gal}(\mathbb Q(\sqrt2,\sqrt3)/\mathbb Q)|$?`, hint: 'Equal to the degree.', num: 4, tol: 0, why: r`$[K:\mathbb Q]=4$.` },
      { p: r`How many fields $E$ with $\mathbb Q\subseteq E\subseteq\mathbb Q(\sqrt2,\sqrt3)$ are there, including both ends?`, hint: r`Count subgroups of $\mathbb Z_2\times\mathbb Z_2$.`, num: 5, tol: 0, why: r`$\{e\}$, three of order 2, and the whole group.` },
    ],
    qs: [
      nq('application', r`What is the order of the Galois group of the splitting field of $x^3-2$ over $\mathbb Q$?`, 6, 0, r`The degree is 6, so the group (it is $S_3$) has order 6.`, 'Galois groups'),
      nq('application', r`How many intermediate fields (including both ends) does the splitting field of $x^3-2$ have?`, 6, 0, r`$S_3$ has 6 subgroups.`, 'Galois correspondence'),
      nq('application', r`What is $|\operatorname{Gal}(GF(3^4)/GF(3))|$?`, 4, 0, r`Cyclic of order $n=4$, generated by Frobenius.`, 'Finite fields'),
      mc('concept', 'In the Galois correspondence, a larger subgroup corresponds to…', [
        ['a smaller fixed field', 'Correct: more automorphisms fix fewer elements.'],
        ['a larger fixed field', 'Inclusion is reversed.'],
        ['the same field', 'Different subgroups give different fields.'],
        ['no field at all', 'Every subgroup has a fixed field.'],
      ], 'The correspondence reverses inclusion.', 'Fundamental theorem', 1),
      mc('transfer', 'A polynomial has Galois group ℤ₂ × ℤ₂ over ℚ. How many quadratic subfields does its splitting field have?', [
        ['3', 'Correct: one for each subgroup of order 2.'],
        ['2', 'There are three subgroups of order 2.'],
        ['4', 'That is the group order.'],
        ['1', 'Only cyclic groups of order 4 give one.'],
      ], r`Subgroups of index 2 ↔ subfields of degree 2.`, 'Galois correspondence'),
      mc('interpretation', 'An intermediate field E corresponds to a normal subgroup H of Gal(K/F). What does that tell you?', [
        ['E is itself a Galois extension of F, with Gal(E/F) ≅ Gal(K/F)/H', 'Correct.'],
        ['E = F', 'Normal subgroups need not be the whole group.'],
        ['E is not Galois over F', 'It is the opposite.'],
        ['H is trivial', 'Any normal subgroup qualifies.'],
      ], 'Normal subgroups ↔ Galois subextensions.', 'Fundamental theorem'),
    ],
  },
  {
    id: 'aa-u5-5-4',
    title: 'Insolvability of the Quintic',
    core: r`A polynomial is **solvable by radicals** if its roots can be written using $+,-,\times,\div$ and $k$-th roots, as the quadratic, cubic and quartic formulas do. Galois translated this into group theory.

A group $G$ is **solvable** if it has a chain $\{e\}=G_0\trianglelefteq G_1\trianglelefteq\cdots\trianglelefteq G_k=G$ with every quotient $G_{i+1}/G_i$ abelian. Equivalently, the **derived series** $G\supseteq G'\supseteq G''\supseteq\cdots$ (commutator subgroups) reaches $\{e\}$.

**Galois’ theorem**: over $\mathbb Q$, a polynomial is solvable by radicals exactly when its Galois group is solvable. Adjoining a $k$-th root contributes an abelian step, which is why solvability is the right condition.

- $S_4$ is solvable: $S_4\supset A_4\supset V_4\supset\{e\}$, with quotients $\mathbb Z_2$, $\mathbb Z_3$, $\mathbb Z_2\times\mathbb Z_2$. This is the shadow of the quartic formula.
- $S_5$ is not: its only normal subgroups are $\{e\}$, $A_5$ and $S_5$, and $A_5$ (order 60) is simple and non-abelian. Its 60 elements fall into conjugacy classes of sizes 1, 12, 12, 15, 20; no union of classes including the identity has a size dividing 60 other than 1 and 60.
- An irreducible quintic over $\mathbb Q$ with exactly three real roots has Galois group $S_5$: the group contains a 5-cycle (5 divides its order) and a transposition (complex conjugation swaps the two non-real roots). For example $x^5-4x+2$, irreducible by Eisenstein with $p=2$, has three real roots.

So there is no general formula in radicals for degree 5 or more (the Abel–Ruffini theorem). Particular quintics, like $x^5-2$, can still be solvable.`,
    terms: [
      ['Solvable by radicals', 'Roots expressible with arithmetic and k-th roots.'],
      ['Solvable group', 'A group with a normal series whose quotients are abelian.'],
      ['Derived series', r`$G\supseteq G'\supseteq G''\cdots$ by commutator subgroups.`],
      ['Simple group', 'A group with no proper non-trivial normal subgroup.'],
    ],
    math: [[r`\text{solvable by radicals}\iff\operatorname{Gal}\text{ solvable},\qquad S_4\triangleright A_4\triangleright V_4\triangleright\{e\},\qquad A_5\ \text{simple},\ |A_5|=60`, 'Galois’ criterion, the solvable series of S₄, and the obstruction in S₅.']],
    example: {
      title: 'Why the class sizes rule out normal subgroups',
      q: r`Use the class sizes $1,12,12,15,20$ of $A_5$ to show it is simple.`,
      a: r`A normal subgroup is a union of classes containing $\{e\}$, and its order must divide 60. Sums $1+12=13$, $1+15=16$, $1+20=21$, $1+12+12=25$, $1+12+15=28$, $1+15+20=36$, $1+12+12+15=40$, … none divides 60 except $1$ and $1+12+12+15+20=60$. So $A_5$ has no proper non-trivial normal subgroup.`,
    },
    pitfall: ['“No quintic can be solved by radicals.”', r`Only the general quintic fails. $x^5-2$ has roots $\sqrt[5]2\,\zeta^k$, and its Galois group (order 20) is solvable.`],
    extension: ['Numerical root-finding', 'Since no formula exists, computers find roots of quintics numerically, for example by Newton’s method or by eigenvalues of a companion matrix.'],
    checks: [
      { p: r`What is $|S_5|$?`, hint: r`$5!$.`, num: 120, tol: 0, why: r`$5!=120$.` },
      { p: r`$A_5$ has conjugacy classes of sizes $1,12,12,15,20$. How many conjugacy classes does it have?`, hint: 'Count the sizes.', num: 5, tol: 0, why: r`Five classes; their sizes sum to 60.` },
    ],
    qs: [
      nq('application', r`How many 5-cycles are there in $S_5$?`, 24, 0, r`$5!/5=24$.`, 'Permutations'),
      nq('application', r`How many real roots does $x^5-4x+2$ have?`, 3, 0, r`$f(-2)=-22<0$, $f(0)=2>0$, $f(1)=-1<0$, $f(2)=26>0$: three sign changes give three real roots, and $f'(x)=5x^4-4$ has only two real zeros, so there are no more.`, 'Galois group S₅'),
      nq('application', r`What is the derived length of $S_4$ (the number of steps until the derived series reaches $\{e\}$)?`, 3, 0, r`$S_4'=A_4$, $A_4'=V_4$, $V_4'=\{e\}$.`, 'Solvable groups'),
      mc('concept', 'Why can the general quintic not be solved by radicals?', [
        [r`Its Galois group $S_5$ is not solvable, because $A_5$ is simple and non-abelian`, 'Correct.'],
        ['Because 5 is prime', 'x⁵ − 2 is solvable despite degree 5.'],
        ['Because quintics have no real roots', 'Every real quintic has a real root.'],
        ['Because nobody has found the formula yet', 'Galois theory proves no formula exists.'],
      ], 'Radicals give abelian steps; S₅ has no chain of them.', 'Insolvability', 1),
      mc('transfer', 'An engineer needs the roots of 3x⁵ − 7x + 1 to 6 decimal places. What is the sensible approach?', [
        ['A numerical method such as Newton’s method', 'Correct: no radical formula exists in general, but numerics work fine.'],
        ['The quintic formula', 'There is no general one.'],
        ['Factor over ℚ by trial', 'The rational root test finds only rational roots, and this has none.'],
        ['It cannot be done', 'Numerical approximation is routine.'],
      ], 'Insolvability by radicals is not insolvability.', 'Insolvability'),
      mc('interpretation', 'A degree-5 polynomial over ℚ has a solvable Galois group. What follows?', [
        ['Its roots can be expressed by radicals', 'Correct: Galois’ criterion.'],
        ['Its Galois group is S₅', 'S₅ is not solvable.'],
        ['It has five rational roots', 'Solvable is much weaker than splitting over ℚ.'],
        ['It is reducible', 'Irreducible quintics such as x⁵ − 2 can be solvable.'],
      ], 'Solvable group ⇔ solvable by radicals.', 'Galois’ theorem'),
    ],
  },
];

import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Abstract Algebra Unit 1: groups. */
export const aaA: NoteSpec[] = [
  {
    id: 'aa-u1-1-1',
    title: 'Definition and Examples',
    core: r`A **group** is a set $G$ with an operation $\ast$ such that:

- **closure**: $a\ast b\in G$ for all $a,b\in G$;
- **associativity**: $(a\ast b)\ast c=a\ast(b\ast c)$;
- **identity**: there is $e\in G$ with $e\ast a=a\ast e=a$ for every $a$;
- **inverses**: every $a$ has some $a^{-1}$ with $a\ast a^{-1}=a^{-1}\ast a=e$.

If also $a\ast b=b\ast a$ for all $a,b$, the group is **abelian**. The number of elements $|G|$ is the **order** of the group.

Examples to keep in mind:

- $\mathbb Z$, $\mathbb Q$, $\mathbb R$ under addition (infinite, abelian);
- $\mathbb Z_n=\{0,1,\dots,n-1\}$ under addition mod $n$ (order $n$, abelian);
- $U(n)$, the residues mod $n$ that are coprime to $n$, under multiplication mod $n$ (order $\varphi(n)$, abelian);
- the **dihedral group** $D_n$ of the $2n$ symmetries of a regular $n$-gon: $n$ rotations and $n$ reflections (not abelian for $n\ge3$);
- $GL_2(\mathbb R)$, the invertible $2\times2$ matrices under multiplication (not abelian).

The **order of an element** $a$ is the smallest $k\ge1$ with $a^k=e$ (in additive notation, $ka=0$). In $\mathbb Z_n$ the element $a$ has order $n/\gcd(a,n)$. Two facts follow from the axioms alone: the identity is unique, and each element has exactly one inverse, with $(ab)^{-1}=b^{-1}a^{-1}$, the “socks and shoes” rule.`,
    terms: [
      ['Group', 'A set with an associative operation, an identity and inverses, closed under the operation.'],
      ['Abelian group', 'A group whose operation is commutative.'],
      ['Order of an element', r`The least $k\ge1$ with $a^k=e$.`],
      [r`$U(n)$`, r`The units mod $n$: residues coprime to $n$ under multiplication.`],
    ],
    math: [[r`|U(n)|=\varphi(n),\qquad \operatorname{ord}_{\mathbb Z_n}(a)=\frac{n}{\gcd(a,n)},\qquad (ab)^{-1}=b^{-1}a^{-1}`, 'The order of the unit group, the order of an element of the cyclic group, and the inverse of a product.']],
    example: {
      title: 'Orders in U(10)',
      q: r`List $U(10)$ and find the order of each element.`,
      a: r`$U(10)=\{1,3,7,9\}$. $1$ has order 1. $3^2=9$, $3^3=27\equiv7$, $3^4=21\equiv1$, so 3 has order 4; likewise 7 has order 4. $9^2=81\equiv1$, so 9 has order 2. Since 3 has order $4=|U(10)|$, its powers fill the whole group.`,
    },
    pitfall: [r`“$\mathbb Z_n$ under multiplication is a group.”`, r`It is not: $0$ has no inverse, and in $\mathbb Z_6$ neither does $2$ ($2x$ is always even). Only the units $U(n)$ form a group under multiplication.`],
    extension: ['Symmetry in chemistry and crystals', 'The symmetry operations of a molecule form a group (its point group); crystallographers classify the 230 space groups of crystals the same way.'],
    checks: [
      { p: r`What is the order of $3$ in $\mathbb Z_{12}$?`, hint: 'Add 3 to itself until you reach a multiple of 12.', num: 4, tol: 0, why: r`$3,6,9,12\equiv0$: order $12/\gcd(3,12)=4$.` },
      { p: 'How many symmetries does a square have (rotations and reflections)?', hint: 'Count rotations, then reflections.', num: 8, tol: 0, why: r`4 rotations and 4 reflections: $|D_4|=8$.` },
    ],
    qs: [
      nq('application', r`What is the order of $2$ in $U(11)$?`, 10, 0, r`$2^5=32\equiv10\ne1$ and $2^2=4\ne1$; the order divides 10, so it is 10.`, 'Order of an element'),
      nq('application', r`How many elements does $U(20)$ have?`, 8, 0, r`$\varphi(20)=20\cdot\tfrac12\cdot\tfrac45=8$: $\{1,3,7,9,11,13,17,19\}$.`, 'Unit groups'),
      nq('application', r`Find the inverse of $7$ in $U(30)$ (a number from 1 to 29).`, 13, 0, r`$7\cdot13=91=3\cdot30+1$.`, 'Inverses'),
      mc('concept', 'Which of these is a group?', [
        [r`The nonzero rationals under multiplication`, 'Correct: closed, associative, identity 1, inverse 1/q.'],
        [r`The integers under multiplication`, 'Only ±1 have inverses.'],
        [r`The natural numbers under addition`, 'No inverses for positive numbers.'],
        [r`$\mathbb Z_6$ under multiplication`, '0, 2, 3 and 4 have no inverses.'],
      ], 'Check every axiom; inverses are usually the one that fails.', 'Group axioms', 1),
      mc('transfer', 'A Rubik’s cube’s moves can be undone and combined. Which property of the move group shows that doing F then R is usually different from R then F?', [
        ['It is not abelian', 'Correct: the order of operations matters.'],
        ['It has no identity', 'Doing nothing is the identity.'],
        ['It is not associative', 'Composition of moves is associative.'],
        ['It is infinite', 'The cube group is finite.'],
      ], 'Composition of symmetries is associative but rarely commutative.', 'Abelian groups'),
      mc('interpretation', r`In some group, $a^{12}=e$. What can you conclude about the order of $a$?`, [
        ['It divides 12', 'Correct: if a^k = e then the order divides k.'],
        ['It equals 12', 'It could be smaller, for example a = e.'],
        ['It is at least 12', 'The order is the least such k, so it is at most 12.'],
        ['Nothing at all', 'Division with remainder gives that the order divides 12.'],
      ], r`Write $12=q\cdot\operatorname{ord}(a)+r$ with $0\le r<\operatorname{ord}(a)$; then $a^r=e$, forcing $r=0$.`, 'Order of an element'),
    ],
  },
  {
    id: 'aa-u1-1-2',
    title: 'Subgroups',
    core: r`A **subgroup** $H\le G$ is a subset that is itself a group under the same operation. The **subgroup test**: a non-empty $H\subseteq G$ is a subgroup if and only if $ab^{-1}\in H$ whenever $a,b\in H$. For a finite non-empty subset, closure alone is enough.

Standard subgroups:

- the **trivial** subgroup $\{e\}$ and $G$ itself;
- the **cyclic subgroup** $\langle a\rangle=\{a^k:k\in\mathbb Z\}$, whose size is the order of $a$;
- the **centre** $Z(G)=\{z: zg=gz\text{ for all }g\}$;
- the subgroups of $\mathbb Z$, which are exactly $n\mathbb Z$ for $n\ge0$.

In $\mathbb Z_n$ there is exactly one subgroup of each order $d$ dividing $n$, namely $\langle n/d\rangle$; so $\mathbb Z_n$ has as many subgroups as $n$ has divisors. The intersection of two subgroups is a subgroup, but the union usually is not: $2\mathbb Z\cup3\mathbb Z$ contains 2 and 3 but not $5$.`,
    terms: [
      ['Subgroup', 'A subset that is a group under the same operation.'],
      ['Cyclic subgroup', r`$\langle a\rangle$, all powers of one element.`],
      ['Centre', 'The elements that commute with everything.'],
      ['Subgroup test', r`Non-empty and closed under $ab^{-1}$.`],
    ],
    math: [[r`H\le G\iff H\ne\varnothing\ \text{and}\ ab^{-1}\in H\ \ \forall a,b\in H;\qquad |\langle a\rangle|=\operatorname{ord}(a)`, 'The one-step subgroup test, and the size of a cyclic subgroup.']],
    example: {
      title: 'The subgroups of Z₁₂',
      q: r`List the subgroups of $\mathbb Z_{12}$.`,
      a: r`One for each divisor $d$ of 12: $\langle0\rangle$ (order 1), $\langle6\rangle$ (2), $\langle4\rangle$ (3), $\langle3\rangle$ (4), $\langle2\rangle$ (6) and $\langle1\rangle$ (12). Six subgroups in all.`,
    },
    pitfall: ['Any subset containing the identity is a subgroup.', r`The identity is necessary but not sufficient: $\{0,1\}\subseteq\mathbb Z_4$ contains 0 but $1+1=2\notin\{0,1\}$.`],
    extension: ['Lattice of subgroups', 'Drawing subgroups with lines for inclusion gives the subgroup lattice; for ℤₙ it is the divisor lattice of n, a picture of the group’s inner structure.'],
    checks: [
      { p: r`How many subgroups does $\mathbb Z_{12}$ have?`, hint: 'One for each divisor of 12.', num: 6, tol: 0, why: '1, 2, 3, 4, 6, 12.' },
      { p: r`What is the order of the subgroup $\langle4\rangle$ of $\mathbb Z_{10}$?`, hint: 'Find the order of 4.', num: 5, tol: 0, why: r`$10/\gcd(4,10)=5$: $\{0,4,8,2,6\}$.` },
    ],
    qs: [
      nq('application', r`How many subgroups does $\mathbb Z_{30}$ have?`, 8, 0, r`30 has divisors 1, 2, 3, 5, 6, 10, 15, 30.`, 'Subgroups of cyclic groups'),
      nq('application', r`What is the order of the centre of $D_4$, the symmetry group of a square?`, 2, 0, r`Only the identity and the half-turn commute with every symmetry: $Z(D_4)=\{e,r^2\}$.`, 'Centre'),
      nq('application', r`How many subgroups does $S_3$ have (including the trivial one and $S_3$)?`, 6, 0, r`$\{e\}$, three of order 2 (one per transposition), $A_3$ of order 3, and $S_3$.`, 'Subgroups'),
      mc('concept', r`$H$ and $K$ are subgroups of $G$. Which set is always a subgroup?`, [
        [r`$H\cap K$`, 'Correct: it contains e and is closed under ab⁻¹.'],
        [r`$H\cup K$`, r`$2\mathbb Z\cup3\mathbb Z$ is not closed.`],
        [r`$G\setminus H$`, 'It does not contain the identity.'],
        [r`$\{hk^{-1}:h\in H,k\in K\}$ always`, 'This is a subgroup only in special cases.'],
      ], 'Intersections of subgroups are subgroups; unions rarely are.', 'Subgroup test', 1),
      mc('transfer', 'The even permutations of a deck shuffle form a subgroup of all shuffles. Which check proves it?', [
        ['The product of two even permutations is even, and the inverse of an even permutation is even', 'Correct: closure and inverses, with the identity even.'],
        ['There are as many even as odd permutations', 'True for n ≥ 2, but that is not a subgroup check.'],
        ['Some even permutations commute', 'Commuting is irrelevant.'],
        ['The identity is odd', 'The identity is even (zero transpositions).'],
      ], 'Closure plus inverses, or the one-step test.', 'Subgroup test'),
      mc('interpretation', r`A student finds that a subset $H$ of a finite group is closed under the operation. What else must they check to conclude $H\le G$?`, [
        ['Only that H is non-empty', 'Correct: in a finite group, closure gives inverses, since a has finite order.'],
        ['That H is abelian', 'Subgroups need not be abelian.'],
        ['That |H| divides |G|', 'That is a consequence, not a test.'],
        ['Associativity in H', 'Associativity is inherited from G.'],
      ], r`If $a$ has order $k$ then $a^{-1}=a^{k-1}$, a power of $a$, which lies in $H$ by closure.`, 'Finite subgroup test'),
    ],
  },
  {
    id: 'aa-u1-1-3',
    title: 'Cyclic Groups',
    core: r`A group is **cyclic** if some element $a$ generates it: $G=\langle a\rangle$. Every cyclic group is isomorphic to $\mathbb Z$ (if infinite) or to $\mathbb Z_n$ (if of order $n$), and every cyclic group is abelian.

The structure of $\mathbb Z_n$ is completely known:

- the **generators** are the $k$ with $\gcd(k,n)=1$; there are $\varphi(n)$ of them;
- every subgroup is cyclic, and there is exactly one subgroup of each order $d\mid n$;
- the number of elements of order $d$ is $\varphi(d)$, which gives the identity $\sum_{d\mid n}\varphi(d)=n$.

A direct product $\mathbb Z_m\times\mathbb Z_n$ is cyclic exactly when $\gcd(m,n)=1$; then $\mathbb Z_m\times\mathbb Z_n\cong\mathbb Z_{mn}$ (the Chinese remainder theorem). The order of $(a,b)$ is the lcm of the orders of $a$ and $b$. The groups $U(n)$ are cyclic only for $n=1,2,4,p^k,2p^k$ with $p$ an odd prime.`,
    terms: [
      ['Cyclic group', 'A group generated by a single element.'],
      ['Generator', r`An element $a$ with $\langle a\rangle=G$.`],
      ['Euler’s φ', r`$\varphi(n)$, the number of $1\le k\le n$ coprime to $n$.`],
      ['Direct product', r`Pairs $(g,h)$ with componentwise operation.`],
    ],
    math: [[r`\#\{\text{generators of }\mathbb Z_n\}=\varphi(n),\qquad \operatorname{ord}(a,b)=\operatorname{lcm}(\operatorname{ord}a,\operatorname{ord}b),\qquad \mathbb Z_m\times\mathbb Z_n\cong\mathbb Z_{mn}\iff\gcd(m,n)=1`, 'Generators, orders in a product, and when a product is cyclic.']],
    example: {
      title: 'Is ℤ₂ × ℤ₃ cyclic?',
      q: r`Find the order of $(1,1)$ in $\mathbb Z_2\times\mathbb Z_3$.`,
      a: r`The orders are 2 and 3, so $(1,1)$ has order $\operatorname{lcm}(2,3)=6=|\mathbb Z_2\times\mathbb Z_3|$. It generates, so $\mathbb Z_2\times\mathbb Z_3\cong\mathbb Z_6$. In $\mathbb Z_2\times\mathbb Z_2$ every element has order at most 2, so that group (the Klein four-group) is not cyclic.`,
    },
    pitfall: [r`“$\mathbb Z_4\times\mathbb Z_6$ is cyclic of order 24.”`, r`$\gcd(4,6)=2$, so it is not: the largest element order is $\operatorname{lcm}(4,6)=12<24$.`],
    extension: ['Clock arithmetic and calendars', 'Days of the week form ℤ₇, months ℤ₁₂; because gcd(7,12)=1, a weekday–month pair repeats only after 84 steps, the Chinese remainder theorem at work.'],
    checks: [
      { p: r`How many generators does $\mathbb Z_{12}$ have?`, hint: 'Count k coprime to 12.', num: 4, tol: 0, why: r`1, 5, 7, 11: $\varphi(12)=4$.` },
      { p: r`What is the order of $8$ in $\mathbb Z_{20}$?`, hint: r`$n/\gcd(a,n)$.`, num: 5, tol: 0, why: r`$20/\gcd(8,20)=20/4=5$.` },
    ],
    qs: [
      nq('application', r`How many generators does $\mathbb Z_{36}$ have?`, 12, 0, r`$\varphi(36)=36\cdot\tfrac12\cdot\tfrac23=12$.`, 'Generators'),
      nq('application', r`How many elements of order 5 does $\mathbb Z_{25}$ have?`, 4, 0, r`They generate the unique subgroup of order 5; it has $\varphi(5)=4$ generators.`, 'Elements of a given order'),
      nq('application', r`What is the order of $(1,1)$ in $\mathbb Z_4\times\mathbb Z_6$?`, 12, 0, r`$\operatorname{lcm}(4,6)=12$.`, 'Direct products'),
      mc('concept', 'Which group is cyclic?', [
        [r`$\mathbb Z_3\times\mathbb Z_5$`, 'Correct: gcd(3,5)=1, so it is ℤ₁₅.'],
        [r`$\mathbb Z_2\times\mathbb Z_2$`, 'Every element has order ≤ 2.'],
        [r`$\mathbb Z_6\times\mathbb Z_9$`, 'gcd(6,9)=3.'],
        [r`$S_3$`, 'It is not even abelian.'],
      ], r`$\mathbb Z_m\times\mathbb Z_n$ is cyclic exactly when $\gcd(m,n)=1$.`, 'Cyclic products', 1),
      mc('transfer', 'Two gears with 15 and 28 teeth turn together. Why does every pair of teeth eventually meet?', [
        [r`Because $\gcd(15,28)=1$, so $\mathbb Z_{15}\times\mathbb Z_{28}$ is cyclic and $(1,1)$ visits every pair`, 'Correct: the step (1,1) has order 420 = 15·28.'],
        ['Because 28 is larger than 15', 'Size does not matter; coprimality does.'],
        ['Because both numbers are composite', '15 and 28 are composite, but that is not the reason.'],
        ['Every pair always meets, whatever the numbers', 'With 12 and 18 teeth only a sixth of the pairs ever meet.'],
      ], 'The orbit of (1,1) has size lcm(m,n); all mn pairs are reached only when the lcm is mn.', 'Chinese remainder theorem'),
      mc('interpretation', r`A group of order 10 has an element of order 10. What does this tell you?`, [
        [r`The group is cyclic, isomorphic to $\mathbb Z_{10}$`, 'Correct: that element generates all 10 elements.'],
        ['Nothing, many groups of order 10 have such elements', 'Only the cyclic one does; D₅ has none.'],
        ['The group is the dihedral group D₅', 'D₅ has no element of order 10.'],
        ['Every element has order 10', 'The identity has order 1.'],
      ], r`$|\langle a\rangle|=\operatorname{ord}(a)=|G|$ forces $\langle a\rangle=G$.`, 'Cyclic groups'),
    ],
  },
  {
    id: 'aa-u1-1-4',
    title: 'Permutation Groups',
    core: r`The **symmetric group** $S_n$ consists of all bijections of $\{1,\dots,n\}$ under composition; $|S_n|=n!$. Every permutation is a product of **disjoint cycles**, unique up to order: $(1\,3\,5)(2\,4)$ sends $1\to3\to5\to1$ and swaps 2 and 4.

- The **order** of a permutation is the lcm of its cycle lengths.
- Every cycle is a product of transpositions: $(a_1\,a_2\,\dots\,a_k)=(a_1\,a_k)(a_1\,a_{k-1})\cdots(a_1\,a_2)$, using $k-1$ of them.
- A permutation is **even** or **odd** according to the parity of the number of transpositions in any such product; the parity never depends on the choice.
- The even permutations form the **alternating group** $A_n$, of order $n!/2$ for $n\ge2$.

**Cayley’s theorem** says every group of order $n$ is isomorphic to a subgroup of $S_n$: each $g$ permutes the elements by left multiplication. So permutation groups contain every finite group.

We compose right to left, like functions: in $\sigma\tau$, apply $\tau$ first.`,
    terms: [
      [r`$S_n$`, r`All permutations of $n$ symbols; order $n!$.`],
      ['Cycle notation', 'Writing a permutation as disjoint cycles.'],
      ['Transposition', 'A 2-cycle.'],
      [r`$A_n$`, r`The even permutations; order $n!/2$.`],
    ],
    math: [[r`\operatorname{ord}(\sigma)=\operatorname{lcm}(\text{cycle lengths}),\qquad \operatorname{sgn}(a_1\cdots a_k)=(-1)^{k-1},\qquad |A_n|=\tfrac{n!}2`, 'Order and sign of a permutation, and the size of the alternating group.']],
    example: {
      title: 'Composing permutations',
      q: r`Compute $(1\,2\,3)(2\,3\,4)$ in $S_4$ and find its order.`,
      a: r`Right to left: $1\to1\to2$; $2\to3\to1$; $3\to4\to4$; $4\to2\to3$. So the product is $(1\,2)(3\,4)$, of order $\operatorname{lcm}(2,2)=2$. Both factors are even (3-cycles), and so is the product.`,
    },
    pitfall: ['A k-cycle is even when k is even.', r`It is the other way round: a $k$-cycle is a product of $k-1$ transpositions, so a 3-cycle is even and a transposition (2-cycle) is odd.`],
    extension: ['Shuffling cards', 'A riffle shuffle is a permutation of 52 cards; asking how many shuffles mix a deck well is a question about how quickly products of random permutations spread out over S₅₂.'],
    checks: [
      { p: r`What is the order of $(1\,2\,3)(4\,5)$?`, hint: 'lcm of the cycle lengths.', num: 6, tol: 0, why: r`$\operatorname{lcm}(3,2)=6$.` },
      { p: r`How many 3-cycles are there in $S_4$?`, hint: 'Choose the 3 symbols, then the cyclic order.', num: 8, tol: 0, why: r`$\binom43\cdot2=8$.` },
    ],
    qs: [
      nq('application', r`What is the order of $A_5$?`, 60, 0, r`$5!/2=60$.`, 'Alternating group'),
      nq('application', r`What is the largest order of an element of $S_7$?`, 12, 0, r`Cycle types of 7: $4+3$ gives $\operatorname{lcm}(4,3)=12$; $5+2$ gives 10; $7$ gives 7; nothing beats 12.`, 'Orders of permutations'),
      nq('application', r`What is the least number of transpositions whose product is $(1\,2\,3\,4\,5)$?`, 4, 0, r`A $k$-cycle needs $k-1$ transpositions.`, 'Transpositions'),
      mc('concept', r`Is $(1\,2)(3\,4\,5)$ even or odd?`, [
        ['Odd', 'Correct: 1 + 2 = 3 transpositions.'],
        ['Even', 'The transposition contributes one, the 3-cycle two: three in all.'],
        ['Neither, because the cycles are disjoint', 'Every permutation has a parity.'],
        ['It depends on how it is written', 'The parity is independent of the factorisation.'],
      ], r`A $k$-cycle contributes $k-1$ transpositions.`, 'Parity', 1),
      mc('transfer', 'In the 15-puzzle, a position with only tiles 14 and 15 swapped cannot be solved. Which fact explains it?', [
        ['Every legal sequence of moves that returns the blank to its corner is an even permutation of the tiles, and a single swap is odd', 'Correct: this is the classic parity argument.'],
        ['The puzzle group is abelian', 'It is not; and that would not explain it.'],
        ['There are too many positions to search', 'The obstruction is parity, not size.'],
        ['Tiles 14 and 15 cannot move', 'They can move.'],
      ], 'Parity is an invariant that no sequence of legal moves can change.', 'Parity'),
      mc('interpretation', r`A permutation $\sigma\in S_9$ has order 1. What is it?`, [
        ['The identity', 'Correct: σ¹ = e means σ = e.'],
        ['A transposition', 'Transpositions have order 2.'],
        ['A 9-cycle', '9-cycles have order 9.'],
        ['Any even permutation', 'Even permutations can have many orders.'],
      ], 'Only the identity has order 1.', 'Orders of permutations'),
    ],
  },
  {
    id: 'aa-u1-1-5',
    title: 'Cosets and Lagrange’s Theorem',
    core: r`For $H\le G$ and $g\in G$, the **left coset** is $gH=\{gh:h\in H\}$. Cosets have three key properties:

- any two left cosets are equal or disjoint;
- every coset has exactly $|H|$ elements (left multiplication by $g$ is a bijection $H\to gH$);
- the cosets cover $G$.

So $G$ is split into equal-sized pieces. The number of left cosets is the **index** $[G:H]$, and

$$|G|=[G:H]\,|H|.$$

This is **Lagrange’s theorem**: the order of a subgroup divides the order of the group. Consequences:

- the order of every element divides $|G|$, and $a^{|G|}=e$;
- a group of prime order is cyclic;
- **Fermat’s little theorem**: $a^{p-1}\equiv1\pmod p$ for $p\nmid a$ (apply Lagrange to $U(p)$);
- **Euler’s theorem**: $a^{\varphi(n)}\equiv1\pmod n$ for $\gcd(a,n)=1$.

The converse of Lagrange fails: $A_4$ has order 12 but no subgroup of order 6.`,
    terms: [
      ['Coset', r`$gH$, a translate of the subgroup $H$.`],
      ['Index', r`$[G:H]$, the number of cosets of $H$.`],
      ['Lagrange’s theorem', r`$|H|$ divides $|G|$ for every subgroup.`],
      ['Euler’s theorem', r`$a^{\varphi(n)}\equiv1\pmod n$ when $\gcd(a,n)=1$.`],
    ],
    math: [[r`|G|=[G:H]\,|H|,\qquad a^{p-1}\equiv1\ (\mathrm{mod}\ p),\qquad a^{\varphi(n)}\equiv1\ (\mathrm{mod}\ n)`, 'Lagrange’s theorem and its two arithmetic corollaries.']],
    example: {
      title: 'A large power mod 13',
      q: r`Find $2^{100}\bmod 13$.`,
      a: r`By Fermat, $2^{12}\equiv1$. Since $100=8\cdot12+4$, $2^{100}\equiv2^4=16\equiv3\pmod{13}$.`,
    },
    pitfall: [r`“A group of order 12 has a subgroup of every order dividing 12.”`, r`Lagrange only says subgroup orders divide 12. $A_4$ has order 12 and no subgroup of order 6.`],
    extension: ['RSA', 'RSA decryption works because of Euler’s theorem: raising to the power ed ≡ 1 (mod φ(n)) returns the original message.'],
    checks: [
      { p: r`What is the index of $\langle4\rangle$ in $\mathbb Z_{12}$?`, hint: r`$|\langle4\rangle|=3$.`, num: 4, tol: 0, why: r`$12/3=4$ cosets.` },
      { p: r`A group has order 35. How many different values could the order of one of its elements take?`, hint: 'List the divisors of 35.', num: 4, tol: 0, why: '1, 5, 7, 35.' },
    ],
    qs: [
      nq('application', r`Find $3^{100}\bmod 7$.`, 4, 0, r`$3^6\equiv1$ and $100=16\cdot6+4$, so $3^{100}\equiv3^4=81\equiv4$.`, 'Fermat’s little theorem'),
      nq('application', r`What is the last digit of $7^{222}$?`, 9, 0, r`$\varphi(10)=4$ and $222\equiv2\pmod4$, so $7^{222}\equiv7^2=49\equiv9\pmod{10}$.`, 'Euler’s theorem'),
      nq('application', r`What is the index of the subgroup $\langle(1\,2\,3\,4\,5)\rangle$ in $S_5$?`, 24, 0, r`$120/5=24$.`, 'Index'),
      mc('concept', r`Which could be the order of a subgroup of a group of order 20?`, [
        ['4', 'Correct: 4 divides 20.'],
        ['3', '3 does not divide 20.'],
        ['6', '6 does not divide 20.'],
        ['8', '8 does not divide 20.'],
      ], 'Lagrange: subgroup orders divide the group order.', 'Lagrange’s theorem', 1),
      mc('transfer', 'A message encoder multiplies residues mod 101 by a fixed nonzero key. Why does every nonzero residue have a decoding key?', [
        ['101 is prime, so the nonzero residues form the group U(101) and every element has an inverse', 'Correct.'],
        ['Because 101 is odd', 'Oddness is not enough: mod 15, 3 has no inverse.'],
        ['Because multiplication is commutative', 'Commutativity does not give inverses.'],
        ['It does not: some keys cannot be undone', 'For a prime modulus all nonzero keys can be undone.'],
      ], r`$U(p)$ is a group of order $p-1$.`, 'Unit groups'),
      mc('interpretation', 'Every non-identity element of a group G has order 7. What can |G| be?', [
        ['A power of 7', 'Correct: by Cauchy’s theorem any other prime factor would give an element of that order (Unit 3).'],
        ['Exactly 7', 'Larger groups such as ℤ₇ × ℤ₇ also qualify.'],
        ['Any multiple of 7', 'A factor such as 2 would force an element of order 2.'],
        ['Any number', 'Element orders constrain the group order.'],
      ], 'Lagrange gives divisibility; Cauchy’s theorem rules out other prime factors.', 'Lagrange’s theorem'),
    ],
  },
];

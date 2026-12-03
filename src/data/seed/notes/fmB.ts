import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Foundations of Mathematics Unit 2: sets and functions. */
export const fmB: NoteSpec[] = [
  {
    id: 'fm-u2-2-1',
    title: 'Sets and Operations',
    core: r`A **set** is a collection of distinct objects, its **elements**; order and repetition do not matter, so $\{1,2,2\}=\{2,1\}$. Sets are written by listing, $\{1,2,3\}$, or by a property, $\{x\in\mathbb Z: x^2<10\}$. The **empty set** $\varnothing$ has no elements. $A\subseteq B$ means every element of $A$ is in $B$; $A=B$ exactly when $A\subseteq B$ and $B\subseteq A$, which is how equality of sets is proved.

Operations, inside a universal set $U$:

- **union** $A\cup B$, **intersection** $A\cap B$, **difference** $A\setminus B$, **complement** $\overline A=U\setminus A$;
- **Cartesian product** $A\times B=\{(a,b): a\in A,\ b\in B\}$, with $|A\times B|=|A|\,|B|$;
- **power set** $\mathcal P(A)$, the set of all subsets of $A$, with $|\mathcal P(A)|=2^{|A|}$.

For finite sets, **inclusion–exclusion** counts a union: $|A\cup B|=|A|+|B|-|A\cap B|$. De Morgan’s laws hold for sets just as for statements: $\overline{A\cup B}=\overline A\cap\overline B$.

Sets are the raw material of mathematics: numbers, functions, relations and spaces are all built as sets.`,
    terms: [
      ['Subset', r`$A\subseteq B$: every element of $A$ is an element of $B$.`],
      ['Power set', r`$\mathcal P(A)$: the set of all subsets of $A$.`],
      ['Cartesian product', r`$A\times B$: all ordered pairs $(a,b)$.`],
      ['Inclusion–exclusion', r`$|A\cup B|=|A|+|B|-|A\cap B|$.`],
    ],
    math: [[r`|A\cup B|=|A|+|B|-|A\cap B|,\qquad |A\times B|=|A|\,|B|,\qquad |\mathcal P(A)|=2^{|A|}`, 'Counting with sets.']],
    example: {
      title: 'Proving two sets equal',
      q: r`Show $A\setminus B=A\cap\overline B$.`,
      a: r`$x\in A\setminus B$ $\iff$ $x\in A$ and $x\notin B$ $\iff$ $x\in A$ and $x\in\overline B$ $\iff$ $x\in A\cap\overline B$. Each step is reversible, so both inclusions hold.`,
    },
    pitfall: [r`$\varnothing$ and $\{\varnothing\}$ are the same set.`, r`$\varnothing$ has no elements; $\{\varnothing\}$ has one element, the empty set. So $|\mathcal P(\varnothing)|=1$: its only subset is $\varnothing$.`],
    extension: ['Russell’s paradox', r`If any property defined a set, $R=\{x: x\notin x\}$ would be a set, and $R\in R$ if and only if $R\notin R$. Axiomatic set theory (ZFC) avoids this by only allowing sets built from existing ones.`],
    checks: [
      { p: r`$A=\{1,2,3,4\}$, $B=\{3,4,5\}$. Find $|A\cup B|$.`, hint: r`$|A|+|B|-|A\cap B|$.`, num: 5, tol: 0, why: r`$\{1,2,3,4,5\}$: $4+3-2=5$.` },
      { p: r`With the same sets, find $|A\times B|$.`, hint: 'Multiply.', num: 12, tol: 0, why: r`$4\cdot3=12$.` },
    ],
    qs: [
      nq('application', r`$A=\{1,2,3,4\}$. How many elements does $\mathcal P(A)$ have?`, 16, 0, r`$2^4=16$.`, 'Power sets'),
      nq('application', 'Of 30 students, 18 study French, 15 study Spanish and 8 study both. How many study neither?', 5, 0, r`$|F\cup S|=18+15-8=25$; $30-25=5$.`, 'Inclusion–exclusion'),
      nq('application', r`How many subsets of $\{1,2,\dots,10\}$ contain the element 1?`, 512, 0, r`Decide freely for the other 9 elements: $2^9=512$.`, 'Counting subsets'),
      mc('concept', r`Which is true for every set $A$?`, [
        [r`$\varnothing\subseteq A$`, 'Correct: the empty set has no element that could fail to be in A.'],
        [r`$\varnothing\in A$`, r`Only if $\varnothing$ is one of A’s elements.`],
        [r`$A\in A$`, 'Not in standard set theory.'],
        [r`$\mathcal P(A)\subseteq A$`, r`$\mathcal P(A)$ is much larger than $A$.`],
      ], 'Subset and element are different relations.', 'Subsets', 1),
      mc('transfer', 'Two mailing lists have 400 and 250 addresses, with 120 on both. A campaign sends one email per distinct address. How many emails go out?', [
        ['530', 'Correct: 400 + 250 − 120.'],
        ['650', 'That counts the shared addresses twice.'],
        ['770', 'That adds the overlap instead of subtracting it.'],
        ['280', 'That is 400 − 120, only one list’s unique addresses.'],
      ], 'Inclusion–exclusion removes double counting.', 'Inclusion–exclusion'),
      mc('interpretation', r`A database stores pairs (customer, product). In set terms, the table of every possible pair is which set?`, [
        [r`The Cartesian product $C\times P$`, 'Correct: all ordered pairs.'],
        [r`$C\cup P$`, 'That mixes customers and products into one set.'],
        [r`$C\cap P$`, 'Customers and products share no elements.'],
        [r`$\mathcal P(C)$`, 'That is the set of groups of customers.'],
      ], 'Tables of pairs are subsets of Cartesian products.', 'Cartesian products'),
    ],
  },
  {
    id: 'fm-u2-2-2',
    title: 'Relations and Equivalence Classes',
    core: r`A **relation** $R$ on a set $A$ is a subset of $A\times A$; we write $x\,R\,y$ when $(x,y)\in R$. Examples on $\mathbb Z$: $<$, $=$, “divides”, “has the same remainder on division by 5”. A relation can be:

- **reflexive**: $x\,R\,x$ for every $x$;
- **symmetric**: $x\,R\,y$ implies $y\,R\,x$;
- **transitive**: $x\,R\,y$ and $y\,R\,z$ imply $x\,R\,z$;
- **antisymmetric**: $x\,R\,y$ and $y\,R\,x$ imply $x=y$.

An **equivalence relation** is reflexive, symmetric and transitive: it says when two things are “the same in some respect”. Its **equivalence class** $[x]=\{y: y\,R\,x\}$ collects everything equivalent to $x$. The classes form a **partition** of $A$: non-empty, pairwise disjoint, and covering $A$. Conversely, every partition comes from exactly one equivalence relation.

**Congruence modulo $n$**: $a\equiv b\pmod n$ when $n\mid a-b$. It has $n$ classes $[0],[1],\dots,[n-1]$, the possible remainders; this is the set $\mathbb Z_n$ used in clock arithmetic, cryptography and check digits. A reflexive, antisymmetric, transitive relation such as $\le$ or “divides” on the positive integers is instead a **partial order**.`,
    terms: [
      ['Relation', r`A subset of $A\times A$.`],
      ['Equivalence relation', 'Reflexive, symmetric and transitive.'],
      ['Equivalence class', r`$[x]$: all elements related to $x$.`],
      ['Partition', 'A division of a set into non-empty, disjoint pieces that cover it.'],
    ],
    math: [[r`a\equiv b\pmod n\iff n\mid(a-b),\qquad \mathbb Z_n=\{[0],[1],\dots,[n-1]\}`, 'Congruence modulo n and its classes.']],
    example: {
      title: 'Checking an equivalence relation',
      q: r`On $\mathbb Z$, let $a\sim b$ when $a-b$ is even. Is $\sim$ an equivalence relation? What are its classes?`,
      a: r`Reflexive: $a-a=0$ is even. Symmetric: if $a-b$ is even so is $b-a$. Transitive: $(a-c)=(a-b)+(b-c)$ is a sum of evens. Two classes: the even and the odd integers.`,
    },
    pitfall: ['A symmetric and transitive relation must be reflexive.', r`Not if some element is related to nothing. On $\{1,2\}$, $R=\{(1,1)\}$ is symmetric and transitive but $2\not R\,2$.`],
    extension: ['Building numbers from classes', r`The rationals can be built as equivalence classes of pairs $(a,b)$ with $b\ne0$, where $(a,b)\sim(c,d)$ when $ad=bc$: “$1/2$” is the class $\{(1,2),(2,4),(3,6),\dots\}$.`],
    checks: [
      { p: r`How many equivalence classes does congruence modulo 5 have on $\mathbb Z$?`, hint: 'Possible remainders.', num: 5, tol: 0, why: r`$[0],[1],[2],[3],[4]$.` },
      { p: r`How many relations are there on a 3-element set (subsets of $A\times A$)?`, hint: r`$|A\times A|=9$.`, num: 512, tol: 0, why: r`$2^9=512$.` },
    ],
    qs: [
      nq('application', 'How many equivalence relations are there on a 4-element set? (Count its partitions.)', 15, 0, 'Partitions of 4 elements by block sizes: 4 (1), 3+1 (4), 2+2 (3), 2+1+1 (6), 1+1+1+1 (1): total 15.', 'Partitions'),
      nq('application', 'How many reflexive relations are there on a 3-element set?', 64, 0, r`The 3 diagonal pairs are forced; the other 6 pairs are free: $2^6=64$.`, 'Reflexive relations'),
      nq('application', r`Which remainder in $\{0,1,2,3,4\}$ names the class of $17$ modulo 5?`, 2, 0, r`$17=3\cdot5+2$.`, 'Congruence'),
      mc('concept', 'Why do the equivalence classes of an equivalence relation never partly overlap?', [
        ['If two classes share one element, transitivity and symmetry make them equal', 'Correct: z ~ x and z ~ y give x ~ y, so [x] = [y].'],
        ['Because classes always have one element', 'Classes can be large.'],
        ['Because relations are finite', 'They need not be.'],
        ['They can partly overlap', 'Classes are equal or disjoint.'],
      ], 'Equal or disjoint: that is why classes partition the set.', 'Equivalence classes', 1),
      mc('transfer', 'An ISBN-10 check digit makes the weighted digit sum congruent to 0 modulo 11. Which idea is used?', [
        ['Congruence classes modulo 11', 'Correct: a valid ISBN lies in the class [0].'],
        ['A partial order on books', 'No ordering is involved.'],
        ['The power set of digits', 'Not relevant.'],
        ['Cardinality of the digits', 'Not relevant.'],
      ], 'Modular arithmetic detects copying errors.', 'Congruence'),
      mc('interpretation', 'A survey groups people by “lives in the same city as”. What does it mean that this is an equivalence relation?', [
        ['The groups (cities) split everyone into non-overlapping groups', 'Correct, assuming each person lives in exactly one city.'],
        ['Everyone is related to everyone', 'Only within a city.'],
        ['Cities are ordered by size', 'That would be an order, not an equivalence.'],
        ['Nothing, it is only notation', 'It guarantees a partition.'],
      ], 'Equivalence relations and partitions are the same thing.', 'Partitions'),
    ],
  },
  {
    id: 'fm-u2-2-3',
    title: 'Functions, Injections, Surjections, Bijections',
    core: r`A **function** $f:A\to B$ assigns to each element of the **domain** $A$ exactly one element $f(a)$ of the **codomain** $B$. Formally it is a relation in $A\times B$ with exactly one pair for each $a$. The **range** (or image) $f(A)$ is the set of values actually hit.

- $f$ is **injective** (one-to-one) if $f(a_1)=f(a_2)$ implies $a_1=a_2$: different inputs give different outputs.
- $f$ is **surjective** (onto) if every $b\in B$ equals $f(a)$ for some $a$: the range is all of $B$.
- $f$ is **bijective** if it is both. Then it has an **inverse** $f^{-1}:B\to A$ with $f^{-1}(f(a))=a$ and $f(f^{-1}(b))=b$.

The answer depends on the domain and codomain: $x\mapsto x^2$ is neither injective nor surjective from $\mathbb R$ to $\mathbb R$, but bijective from $[0,\infty)$ to $[0,\infty)$.

**Composition** $(g\circ f)(a)=g(f(a))$ preserves each property: compositions of injections are injective, and so on. For finite sets with $|A|=m$, $|B|=n$ there are $n^m$ functions, $n(n-1)\cdots(n-m+1)$ injections, and an injection or surjection between sets of the same size is automatically a bijection.`,
    terms: [
      ['Injective', 'Different inputs give different outputs.'],
      ['Surjective', 'Every element of the codomain is hit.'],
      ['Bijective', 'Injective and surjective; it has an inverse.'],
      ['Composition', r`$(g\circ f)(a)=g(f(a))$.`],
    ],
    math: [[r`\#\{f:A\to B\}=n^m,\qquad \#\{\text{injections}\}=\frac{n!}{(n-m)!}`, r`Counting functions from an $m$-set to an $n$-set.`]],
    example: {
      title: 'Inverting a bijection',
      q: r`Show $f:\mathbb R\to\mathbb R$, $f(x)=3x+2$ is a bijection and find $f^{-1}$.`,
      a: r`Injective: $3x_1+2=3x_2+2\Rightarrow x_1=x_2$. Surjective: given $y$, $x=(y-2)/3$ gives $f(x)=y$. So $f^{-1}(y)=(y-2)/3$.`,
    },
    pitfall: ['A function is injective if every input has one output.', 'That is the definition of a function. Injective is about outputs: no output comes from two different inputs.'],
    extension: ['Hashing', 'A hash function maps huge inputs into a small codomain, so it cannot be injective: by the pigeonhole principle collisions must exist. Good hashes only make them hard to find.'],
    checks: [
      { p: r`$|A|=3$ and $|B|=4$. How many functions $A\to B$ are there?`, hint: 'Each of 3 inputs has 4 choices.', num: 64, tol: 0, why: r`$4^3=64$.` },
      { p: r`With the same sets, how many injections $A\to B$ are there?`, hint: 'Choices shrink by one each time.', num: 24, tol: 0, why: r`$4\cdot3\cdot2=24$.` },
    ],
    qs: [
      nq('application', 'How many bijections are there from a 5-element set to itself?', 120, 0, r`$5!=120$.`, 'Bijections'),
      nq('application', 'How many surjections are there from a 4-element set onto a 2-element set?', 14, 0, r`All $2^4=16$ functions except the 2 constant ones.`, 'Surjections'),
      nq('application', r`$f(x)=3x+2$. Find $f^{-1}(11)$.`, 3, 0, r`$(11-2)/3=3$.`, 'Inverse functions'),
      mc('concept', r`Is $f:\mathbb Z\to\mathbb Z$, $f(n)=2n$ injective, surjective, both or neither?`, [
        ['Injective but not surjective', 'Correct: 2n = 2m forces n = m, but odd numbers are never hit.'],
        ['Surjective but not injective', 'Odd numbers are missed.'],
        ['Bijective', 'It misses the odd numbers.'],
        ['Neither', 'It is injective.'],
      ], 'Check each property separately against the codomain.', 'Injective and surjective', 1),
      mc('transfer', 'A school gives every student a unique ID number and every ID number in use belongs to a student. As a function from students to IDs in use, it is…', [
        ['A bijection', 'Correct: unique (injective) and every ID used (surjective).'],
        ['Injective only', 'Every ID in use is hit, so it is also surjective.'],
        ['Surjective only', 'IDs are unique, so it is injective too.'],
        ['Not a function', 'Each student gets exactly one ID.'],
      ], 'Unique labels that are all used form a bijection.', 'Bijections'),
      mc('interpretation', 'A function from 10 students to 7 grades is chosen. What must be true?', [
        ['Two students get the same grade', 'Correct: no injection from 10 to 7 elements exists (pigeonhole).'],
        ['Every grade is used', 'Not necessarily surjective.'],
        ['It has an inverse', 'It cannot be injective.'],
        ['Some student has no grade', 'Every input has an output.'],
      ], 'No injection from a larger finite set into a smaller one.', 'Pigeonhole principle'),
    ],
  },
  {
    id: 'fm-u2-2-4',
    title: 'Cardinality',
    core: r`Two sets have the **same cardinality**, $|A|=|B|$, when there is a bijection between them. For finite sets this is counting; for infinite sets it is the only sensible definition, and it gives surprises.

A set is **countably infinite** if it is in bijection with $\mathbb N=\{0,1,2,\dots\}$: its elements can be listed in a sequence. Examples:

- the even numbers ($n\mapsto2n$): a proper subset can be as large as the whole;
- the integers ($0,1,-1,2,-2,\dots$);
- $\mathbb N\times\mathbb N$, listed diagonal by diagonal by the **Cantor pairing** $\pi(x,y)=\frac{(x+y)(x+y+1)}2+y$;
- the rationals, since each is a pair of integers.

**Cantor’s diagonal argument** shows $\mathbb R$ is **uncountable**. Suppose the numbers in $(0,1)$ were listed $r_1,r_2,\dots$. Build $d$ whose $n$-th decimal digit differs from the $n$-th digit of $r_n$ (avoiding 0 and 9). Then $d$ differs from every $r_n$, so the list was incomplete.

More generally, **Cantor’s theorem**: $|\mathcal P(A)|>|A|$ for every set $A$, so there is no largest infinity. The **Schröder–Bernstein theorem** says injections both ways, $A\to B$ and $B\to A$, give a bijection.`,
    terms: [
      ['Same cardinality', 'There is a bijection between the sets.'],
      ['Countable', r`Finite, or in bijection with $\mathbb N$.`],
      ['Uncountable', r`Infinite but not countable, such as $\mathbb R$.`],
      ['Diagonal argument', 'Builds an element that differs from every item of a supposed complete list.'],
    ],
    math: [[r`\pi(x,y)=\frac{(x+y)(x+y+1)}2+y,\qquad |\mathcal P(A)|>|A|`, 'The Cantor pairing bijection ℕ×ℕ→ℕ, and Cantor’s theorem.']],
    example: {
      title: 'The integers are countable',
      q: r`Give a bijection $\mathbb N\to\mathbb Z$.`,
      a: r`$f(n)=n/2$ for even $n$ and $f(n)=-(n+1)/2$ for odd $n$: $0,1,2,3,4,\dots\mapsto0,-1,1,-2,2,\dots$ Every integer appears exactly once.`,
    },
    pitfall: [r`$\mathbb Q$ is uncountable because between any two rationals there are infinitely many more.`, r`Density is not size. The rationals can still be listed; it is $\mathbb R$ that cannot.`],
    extension: ['The continuum hypothesis', r`Is there a set strictly between $\mathbb N$ and $\mathbb R$ in size? Gödel (1940) and Cohen (1963) showed the usual axioms of set theory can neither prove nor disprove that there is none.`],
    checks: [
      { p: r`How many elements does $\mathcal P(\{a,b,c\})$ have?`, hint: r`$2^3$.`, num: 8, tol: 0, why: r`$2^3=8$, more than 3, as Cantor’s theorem says.` },
      { p: r`Compute the Cantor pairing $\pi(2,1)$.`, hint: r`$x+y=3$.`, num: 7, tol: 0, why: r`$\frac{3\cdot4}2+1=7$.` },
    ],
    qs: [
      nq('application', r`Compute the Cantor pairing $\pi(3,4)$.`, 32, 0, r`$\frac{7\cdot8}2+4=32$.`, 'Cantor pairing'),
      nq('application', r`How many fractions $p/q$ in lowest terms lie in $(0,1]$ with $1\le q\le5$?`, 10, 0, r`For each $q$ count $p\le q$ coprime to $q$: $1+1+2+2+4=10$.`, 'Listing the rationals'),
      nq('application', r`How many elements does $\mathcal P(\mathcal P(\varnothing))$ have?`, 2, 0, r`$\mathcal P(\varnothing)=\{\varnothing\}$ has 1 element, so its power set has $2^1=2$.`, 'Power sets'),
      mc('concept', 'Why can the diagonal argument not be used to show the rationals are uncountable?', [
        ['The diagonal number it builds need not be rational, so it is not missing from a list of rationals', 'Correct: the constructed decimal is typically irrational.'],
        ['Because rationals have no decimal expansions', 'They do.'],
        ['Because it can; the rationals are uncountable', 'They are countable.'],
        ['Because the list of rationals is finite', 'It is infinite.'],
      ], 'The argument works only when the constructed element belongs to the set.', 'Diagonal argument', 1),
      mc('transfer', 'A hotel with infinitely many rooms, all full, gets one new guest. Every guest moves from room n to room n + 1. What does this show?', [
        ['ℕ and ℕ minus one element have the same cardinality', 'Correct: n ↦ n + 1 is a bijection onto a proper subset.'],
        ['The hotel was not full', 'It was full; infinite sets behave differently.'],
        ['ℕ is uncountable', 'It is countable.'],
        ['Infinity plus one is larger than infinity', 'Not for cardinality.'],
      ], 'Hilbert’s hotel: an infinite set matches a proper subset of itself.', 'Countable sets'),
      mc('interpretation', 'Computer programs are finite strings over a finite alphabet. What follows from Cantor’s work?', [
        ['There are countably many programs but uncountably many functions ℕ → {0,1}, so most such functions cannot be computed', 'Correct: there are not enough programs.'],
        ['Every function can be computed', 'There are too many functions.'],
        ['There are uncountably many programs', 'Finite strings can be listed.'],
        ['Nothing about computing', 'This is a basic limit of computation.'],
      ], 'Counting arguments show uncomputable functions exist.', 'Uncountable sets'),
    ],
  },
];

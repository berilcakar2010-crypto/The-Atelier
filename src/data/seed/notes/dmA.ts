import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Discrete Mathematics Units 1–2: logic, proof and counting. */
export const dmA: NoteSpec[] = [
  {
    id: 'dm-u1-1-1',
    title: 'Propositional and Predicate Logic',
    core: r`A **proposition** is a statement that is true or false. Propositions combine with the **connectives** $\neg$ (not), $\wedge$ (and), $\vee$ (or), $\to$ (if … then) and $\leftrightarrow$ (if and only if). A **truth table** lists every assignment of truth values: with $n$ variables it has $2^n$ rows.

**Implication.** $P\to Q$ is false only when $P$ is true and $Q$ is false, so it is true in 3 of its 4 rows. Related statements:
- the **converse** $Q\to P$ (not equivalent);
- the **contrapositive** $\neg Q\to\neg P$ (equivalent);
- $P\to Q\equiv\neg P\vee Q$.

**Equivalences.** Two formulas are equivalent if they have the same truth table. **De Morgan’s laws:** $\neg(P\wedge Q)\equiv\neg P\vee\neg Q$ and $\neg(P\vee Q)\equiv\neg P\wedge\neg Q$. A formula true in every row is a **tautology**.

**Predicates and quantifiers.** A predicate $P(x)$ becomes a proposition once $x$ is fixed or quantified: $\forall x\,P(x)$ (for all) and $\exists x\,P(x)$ (there exists). Negation swaps them:
$$\neg\forall x\,P(x)\equiv\exists x\,\neg P(x),\qquad\neg\exists x\,P(x)\equiv\forall x\,\neg P(x).$$
The order of mixed quantifiers matters: $\forall x\,\exists y\,(y>x)$ is true for integers, $\exists y\,\forall x\,(y>x)$ is false.`,
    terms: [
      ['Proposition', 'A statement that is either true or false.'],
      ['Implication', 'P → Q: false only when P is true and Q is false.'],
      ['Contrapositive', '¬Q → ¬P, equivalent to P → Q.'],
      ['Converse', 'Q → P, not equivalent to P → Q in general.'],
      ['Tautology', 'A formula true under every assignment.'],
      ['Quantifier', '∀ (for all) or ∃ (there exists).'],
    ],
    math: [
      [r`P\to Q\ \equiv\ \neg P\vee Q\ \equiv\ \neg Q\to\neg P`, 'Implication and contrapositive.'],
      [r`\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)`, 'Negating a quantifier.'],
    ],
    example: {
      title: 'Negating a definition',
      q: r`Negate “for every $\varepsilon>0$ there is $N$ such that $|a_n|<\varepsilon$ for all $n\ge N$”.`,
      a: r`Push the negation inward, swapping each quantifier: “there is $\varepsilon>0$ such that for every $N$ some $n\ge N$ has $|a_n|\ge\varepsilon$”.`,
    },
    pitfall: ['“If P → Q is true, then Q → P is true.”', 'The converse is a different statement. “If it is a square, it is a rectangle” is true; “if it is a rectangle, it is a square” is not.'],
    extension: ['Circuits', 'Logic gates implement connectives in hardware. De Morgan’s laws let a circuit built only from NAND gates compute any Boolean function.'],
    checks: [
      { p: 'How many rows does a truth table with 4 variables have?', hint: 'Each variable doubles the count.', num: 16, tol: 0, why: r`$2^4=16$.` },
      { p: r`In how many of the 4 rows of its truth table is $P\to Q$ true?`, hint: 'It fails only for P true, Q false.', num: 3, tol: 0, why: 'Only one row makes it false.' },
    ],
    qs: [
      nq('application', 'How many different Boolean functions of 2 variables are there (different truth tables with 4 rows)?', 16, 0, r`Each of the 4 rows can output T or F: $2^4=16$.`, 'Truth tables'),
      nq('application', r`In how many of the 8 rows is $(P\vee Q)\wedge\neg R$ true?`, 3, 0, r`$R$ must be false (4 rows), and $P\vee Q$ true in 3 of those.`, 'Truth tables'),
      nq('application', r`On the domain $\{1,\dots,10\}$, for how many $x$ is $\neg(x>3\wedge x\text{ even})$ true?`, 6, 0, r`$x>3$ and even holds for 4, 6, 8, 10; the negation holds for the other 6.`, 'Predicates'),
      mc('concept', 'What is the negation of “every student passed some exam”?', [
        ['Some student failed every exam', 'Correct: ¬∀x∃y P ≡ ∃x∀y ¬P.'],
        ['Every student failed some exam', 'That keeps ∀ in front.'],
        ['No student passed any exam', 'That is much stronger than the negation.'],
        ['Some student passed some exam', 'That is not a negation at all.'],
      ], 'Negation swaps each quantifier and negates the predicate.', 'Negating quantifiers'),
      mc('transfer', 'A rule says: “if it rains, the match is cancelled”. The match was not cancelled. What follows?', [
        ['It did not rain', 'Correct: this is the contrapositive (modus tollens).'],
        ['It rained', 'That contradicts the rule.'],
        ['Nothing follows', 'The contrapositive gives a conclusion.'],
        ['The match was played indoors', 'The rule says nothing about that.'],
      ], 'P → Q is equivalent to ¬Q → ¬P.', 'Contrapositive'),
      mc('interpretation', 'Why can a proof of P → Q start by assuming ¬Q and deducing ¬P?', [
        ['Because P → Q and ¬Q → ¬P have the same truth table', 'Correct.'],
        ['Because P → Q is the same as Q → P', 'The converse is not equivalent.'],
        ['Because ¬Q is always true', 'It is an assumption, not a fact.'],
        ['Because every implication is a tautology', 'Most are not.'],
      ], 'Equivalent statements can be proved in place of each other.', 'Contrapositive'),
    ],
  },
  {
    id: 'dm-u1-1-2',
    title: 'Proof Strategies',
    core: r`A **proof** derives a statement from definitions and earlier results. The main strategies for “if $P$ then $Q$”:
- **Direct proof:** assume $P$, deduce $Q$. Example: if $n$ is odd, $n=2k+1$, so $n^2=4k^2+4k+1$ is odd.
- **Contrapositive:** assume $\neg Q$, deduce $\neg P$. Example: “if $n^2$ is even then $n$ is even” follows from “if $n$ is odd then $n^2$ is odd”.
- **Contradiction:** assume the statement is false and derive something impossible. Example: if $\sqrt2=\frac pq$ in lowest terms then $p^2=2q^2$, so $p$ is even, then $q$ is even, contradicting lowest terms.
- **Cases:** split into exhaustive cases. Example: $n^2+n=n(n+1)$ is even because one of $n$, $n+1$ is even.

**Disproving a universal claim** takes one **counterexample**. The polynomial $n^2+n+41$ is prime for $n=0,1,\dots,39$, but $n=40$ gives $1681=41^2$. Many checked cases are evidence, never proof.

**Existence proofs** can be constructive (exhibit the object) or non-constructive (show it must exist, for example by the pigeonhole principle).`,
    terms: [
      ['Direct proof', 'Assume the hypothesis and deduce the conclusion.'],
      ['Proof by contrapositive', 'Prove ¬Q → ¬P instead of P → Q.'],
      ['Proof by contradiction', 'Assume the statement fails and derive an impossibility.'],
      ['Proof by cases', 'Split into exhaustive cases and prove each.'],
      ['Counterexample', 'A single instance showing a universal claim is false.'],
    ],
    math: [
      [r`n=2k+1\ \Rightarrow\ n^2=2(2k^2+2k)+1`, 'The square of an odd number is odd.'],
      [r`1+3+5+\dots+(2n-1)=n^2`, 'Sum of the first n odd numbers.'],
    ],
    example: {
      title: 'Odd squares and 8',
      q: r`Prove that $n^2-1$ is divisible by 8 for every odd $n$.`,
      a: r`Write $n=2k+1$. Then $n^2-1=4k(k+1)$, and $k(k+1)$ is even (cases: $k$ even or $k+1$ even), so $n^2-1$ is a multiple of $8$. For $n=17$: $288=8\cdot36$.`,
    },
    pitfall: ['“The formula works for the first 40 values, so it always works.”', 'n² + n + 41 is prime for n = 0 to 39 and fails at n = 40. Checking cases is not a proof.'],
    extension: ['Fermat’s mistake', 'Fermat conjectured that every number 2^(2^n) + 1 is prime. Euler found the counterexample 2³² + 1 = 641 × 6,700,417.'],
    checks: [
      { p: r`What is the smallest $n\ge0$ for which $n^2+n+41$ is not prime?`, hint: 'Try n = 40.', num: 40, tol: 0, why: r`$40^2+40+41=1681=41^2$.` },
      { p: 'What is the sum of the first 10 odd numbers?', hint: 'It is a square.', num: 100, tol: 0, why: r`$1+3+\dots+19=10^2$.` },
    ],
    qs: [
      nq('application', r`What is the smallest $n\ge2$ with $2^n>n^3$?`, 10, 0, r`$2^9=512<729$ but $2^{10}=1024>1000$.`, 'Testing claims'),
      nq('application', r`For odd $n$, $n^2-1$ is a multiple of 8. What is $(17^2-1)/8$?`, 36, 0, r`$288/8=36$.`, 'Direct proof'),
      nq('application', r`What is the smallest prime factor of $2^{32}+1$?`, 641, 0, r`Euler: $2^{32}+1=641\cdot6700417$.`, 'Counterexamples'),
      mc('concept', 'To prove “if n² is even then n is even” by contrapositive, what do you assume?', [
        ['That n is odd', 'Correct: assume ¬Q and prove ¬P, “n² is odd”.'],
        ['That n² is even', 'That is the direct approach.'],
        ['That n² is odd', 'That is the conclusion of the contrapositive.'],
        ['That n is even and n² is odd', 'That is the contradiction setup.'],
      ], 'The contrapositive of P → Q is ¬Q → ¬P.', 'Contrapositive proof'),
      mc('transfer', 'A program passes 10,000 random tests. What does this establish?', [
        ['Evidence, but not a proof, that it is correct on all inputs', 'Correct: a single failing input would refute it.'],
        ['That it is correct on all inputs', 'Testing is not proof.'],
        ['That it fails somewhere', 'Nothing shows that.'],
        ['Nothing at all', 'It is evidence.'],
      ], 'Examples support a claim; only a proof or a counterexample settles it.', 'Counterexamples'),
      mc('interpretation', 'In the proof that √2 is irrational, what is the contradiction?', [
        ['p and q are both even, though p/q was in lowest terms', 'Correct.'],
        ['p² = 2q²', 'That is a step, not the contradiction.'],
        ['√2 is greater than 1', 'True and harmless.'],
        ['q = 0', 'That never arises.'],
      ], 'A proof by contradiction ends by contradicting an assumption.', 'Proof by contradiction'),
    ],
  },
  {
    id: 'dm-u1-1-3',
    title: 'Induction and Recursion',
    core: r`**Mathematical induction** proves $P(n)$ for all $n\ge n_0$ in two steps:
- **base case:** prove $P(n_0)$;
- **inductive step:** assume $P(k)$ (the **inductive hypothesis**) and prove $P(k+1)$.

Example: $1+2+\dots+n=\frac{n(n+1)}2$. The base case is $1=1$; and if the formula holds for $k$, adding $k+1$ gives $\frac{k(k+1)}2+k+1=\frac{(k+1)(k+2)}2$.

**Strong induction** assumes $P(n_0),\dots,P(k)$ to prove $P(k+1)$. Example: every amount of at least 8 cents is a sum of 3s and 5s. Check 8, 9 and 10; then $n+1=(n-2)+3$. The largest amount that is not is 7.

**Recursion** defines a sequence or structure from smaller cases. The Tower of Hanoi with $n$ discs takes $h_n=2h_{n-1}+1$ moves with $h_1=1$, so $h_n=2^n-1$, proved by induction. Recursive definitions and inductive proofs fit together: the proof follows the definition.`,
    terms: [
      ['Base case', 'The first value for which the statement is checked directly.'],
      ['Inductive step', 'P(k) ⇒ P(k + 1).'],
      ['Inductive hypothesis', 'The assumption P(k) in the inductive step.'],
      ['Strong induction', 'Assume every earlier case, not just the previous one.'],
      ['Recursive definition', 'A definition of each term from earlier terms.'],
    ],
    math: [
      [r`P(n_0)\ \wedge\ \forall k\ge n_0\,(P(k)\to P(k+1))\ \Rightarrow\ \forall n\ge n_0\,P(n)`, 'Induction.'],
      [r`\sum_{k=1}^nk=\frac{n(n+1)}2,\qquad\sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6`, 'Two sums proved by induction.'],
    ],
    example: {
      title: 'The Tower of Hanoi',
      q: 'How many moves does the Tower of Hanoi with 6 discs need?',
      a: r`To move $n$ discs, move $n-1$ out of the way, move the largest, and move the $n-1$ back: $h_n=2h_{n-1}+1$. By induction $h_n=2^n-1$, so $h_6=63$.`,
    },
    pitfall: ['“All horses are the same colour: in any group of n + 1 horses, the first n and the last n overlap.”', 'The step fails from 1 to 2: the first horse and the last horse do not overlap. Every step must work, including the smallest.'],
    extension: ['Loop invariants', 'Programmers prove loops correct the same way: a statement true before the loop (base case) and kept by each pass (inductive step) holds when the loop ends.'],
    checks: [
      { p: r`What is $1+2+\dots+100$?`, hint: 'Use n(n + 1)/2.', num: 5050, tol: 0, why: r`$100\cdot101/2=5050$.` },
      { p: 'How many moves does the Tower of Hanoi with 6 discs need?', hint: '2ⁿ − 1.', num: 63, tol: 0, why: r`$2^6-1=63$.` },
    ],
    qs: [
      nq('application', r`What is $1^2+2^2+\dots+10^2$?`, 385, 0, r`$\frac{10\cdot11\cdot21}6=385$.`, 'Sums by induction'),
      nq('application', r`With $a_1=1$ and $a_{n+1}=2a_n+1$, what is $a_8$?`, 255, 0, r`$a_n=2^n-1$, so $a_8=255$.`, 'Recursion'),
      nq('application', 'What is the largest whole number of cents that cannot be paid exactly with 3-cent and 5-cent stamps?', 7, 0, '8 = 3 + 5, 9 = 3 + 3 + 3, 10 = 5 + 5, and strong induction adds 3; 7 is impossible.', 'Strong induction'),
      mc('concept', 'What does the inductive step prove?', [
        ['That P(k) implies P(k + 1) for every k ≥ n₀', 'Correct.'],
        ['That P(k) is true for every k', 'That is the conclusion, using both steps.'],
        ['That P(n₀) is true', 'That is the base case.'],
        ['That P(k + 1) implies P(k)', 'That is the wrong direction.'],
      ], 'Base case plus inductive step give every case.', 'Induction'),
      mc('transfer', 'A loop keeps the statement “total equals the sum of the items read so far” true on every pass. Why does this prove the final total is right?', [
        ['It is an induction on the number of passes', 'Correct: true at the start and kept by each pass.'],
        ['Because the loop terminates', 'Termination alone says nothing about the value.'],
        ['Because it was tested', 'Tests are not proof.'],
        ['It does not prove anything', 'A loop invariant is a proof.'],
      ], 'Loop invariants are inductive proofs.', 'Induction in programs'),
      mc('interpretation', 'Where does the “all horses are the same colour” induction break?', [
        ['In the step from 1 horse to 2, where the two groups do not overlap', 'Correct.'],
        ['In the base case', 'One horse is one colour.'],
        ['In the step from 2 to 3', 'That step would work if 2 did.'],
        ['Nowhere; the proof is valid', 'The conclusion is false.'],
      ], 'Every step of the chain must hold.', 'Faulty induction'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'dm-u2-2-1',
    title: 'Permutations and Combinations',
    core: r`**Multiplication principle.** If a task has $m$ ways for one step and $n$ for the next, it has $mn$ ways. **Addition principle.** Disjoint choices add.

**Permutations.** An ordered arrangement of $k$ of $n$ distinct objects: $P(n,k)=\frac{n!}{(n-k)!}$. All $n$ objects: $n!$. With repeated objects, divide by the arrangements of each repeated group: MISSISSIPPI has $\frac{11!}{4!\,4!\,2!}=34650$ arrangements.

**Combinations.** An unordered selection of $k$ of $n$: $\binom nk=\frac{n!}{k!(n-k)!}$. A 5-card hand from 52 cards: $\binom{52}5=2598960$.

**Stars and bars.** The number of solutions of $x_1+\dots+x_m=n$ in non-negative integers is $\binom{n+m-1}{m-1}$: arrange $n$ stars and $m-1$ bars.

**Pascal’s identity** $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$ (either a given object is chosen or not) and the **binomial theorem** $(x+y)^n=\sum\binom nkx^ky^{n-k}$.`,
    terms: [
      ['Permutation', 'An ordered arrangement.'],
      ['Combination', 'An unordered selection.'],
      ['Binomial coefficient', 'C(n, k) = n!/(k!(n − k)!).'],
      ['Stars and bars', 'Counting solutions of x₁ + … + xₘ = n in non-negative integers.'],
      ['Multinomial coefficient', 'n!/(k₁! k₂! ⋯), arrangements with repeated objects.'],
    ],
    math: [
      [r`P(n,k)=\frac{n!}{(n-k)!},\qquad\binom nk=\frac{n!}{k!\,(n-k)!}`, 'Ordered and unordered selections.'],
      [r`\#\{x_1+\dots+x_m=n,\ x_i\ge0\}=\binom{n+m-1}{m-1}`, 'Stars and bars.'],
    ],
    example: {
      title: 'Committees and officers',
      q: 'From 10 people, how many ways are there to choose a committee of 3, and how many to choose a president, secretary and treasurer?',
      a: r`A committee is unordered: $\binom{10}3=120$. Officers are ordered: $P(10,3)=10\cdot9\cdot8=720=3!\cdot120$.`,
    },
    pitfall: ['“Choosing 3 people from 10 gives 10 · 9 · 8 committees.”', 'That counts each committee 3! = 6 times, once for each order. Divide by 6: 120.'],
    extension: ['Lotteries', 'A 6-from-49 lottery has C(49, 6) = 13,983,816 equally likely tickets, so one ticket wins with probability about 1 in 14 million.'],
    checks: [
      { p: r`What is $\binom{10}3$?`, hint: '10 · 9 · 8 / 3!.', num: 120, tol: 0, why: r`$720/6=120$.` },
      { p: r`What is $P(10,3)$?`, hint: 'Ordered choices.', num: 720, tol: 0, why: r`$10\cdot9\cdot8=720$.` },
    ],
    qs: [
      nq('application', 'How many distinct arrangements of the letters of MISSISSIPPI are there?', 34650, 0, r`$\frac{11!}{4!\,4!\,2!}=34650$.`, 'Repeated objects'),
      nq('application', 'How many 5-card hands can be dealt from a 52-card deck?', 2598960, 0, r`$\binom{52}5=2598960$.`, 'Combinations'),
      nq('application', r`How many solutions does $x_1+x_2+x_3=10$ have in non-negative integers?`, 66, 0, r`$\binom{12}2=66$.`, 'Stars and bars'),
      mc('concept', 'When do you count with C(n, k) rather than P(n, k)?', [
        ['When the order of the chosen objects does not matter', 'Correct.'],
        ['When objects can repeat', 'Repetition is a separate question.'],
        ['When k is larger than n', 'Then both are 0.'],
        ['When the objects are identical', 'Then there is only one selection.'],
      ], 'Combinations ignore order.', 'Order'),
      mc('transfer', 'A lottery draws 6 numbers from 49, and order does not matter. How many tickets are possible?', [
        ['C(49, 6) = 13,983,816', 'Correct.'],
        ['P(49, 6)', 'That counts orders as different.'],
        ['49⁶', 'That allows repeats and order.'],
        ['6⁴⁹', 'That swaps the roles.'],
      ], 'An unordered draw without replacement is a combination.', 'Combinations'),
      mc('interpretation', 'Why does C(n, k) = C(n − 1, k − 1) + C(n − 1, k)?', [
        ['A chosen set either contains a fixed object or does not', 'Correct: the two cases count those sets.'],
        ['Because n! = n · (n − 1)!', 'That is a different identity.'],
        ['Because C(n, k) = C(n, n − k)', 'That is symmetry.'],
        ['It is only true for k = 1', 'It holds for all 1 ≤ k ≤ n.'],
      ], 'Counting one set in two ways proves identities.', 'Pascal’s identity'),
    ],
  },
  {
    id: 'dm-u2-2-2',
    title: 'Pigeonhole Principle',
    core: r`**Pigeonhole principle.** If more than $n$ objects go into $n$ boxes, some box gets at least two. **Generalised:** if $N$ objects go into $n$ boxes, some box gets at least $\lceil N/n\rceil$. So $12(k-1)+1$ people guarantee $k$ with the same birth month, and fewer do not.

**Choosing the boxes** is the art.
- Among any 5 integers, two leave the same remainder mod 4, so their difference is a multiple of 4.
- Among 5 points in a unit square, cut into four squares of side $\frac12$, two share a small square, so they are at most $\frac{\sqrt2}2\approx0.707$ apart.
- **Erdős–Szekeres:** any sequence of $n^2+1$ distinct numbers has an increasing or a decreasing subsequence of length $n+1$; for length 5 it takes 17 terms, and 16 are not enough.

The principle proves **existence without construction**: it says two people share a birthday month but not which two.`,
    terms: [
      ['Pigeonhole principle', 'More objects than boxes forces two objects into one box.'],
      ['Generalised pigeonhole principle', 'N objects in n boxes put at least ⌈N/n⌉ in some box.'],
      ['Ceiling', '⌈x⌉, the smallest integer at least x.'],
      ['Monotone subsequence', 'A subsequence that only increases or only decreases.'],
    ],
    math: [
      [r`N\text{ objects},\ n\text{ boxes}\ \Rightarrow\ \text{some box has}\ \ge\lceil N/n\rceil`, 'Generalised pigeonhole principle.'],
      [r`n^2+1\text{ distinct terms}\ \Rightarrow\ \text{monotone subsequence of length } n+1`, 'Erdős–Szekeres.'],
    ],
    example: {
      title: 'Socks in the dark',
      q: 'A drawer holds black, white and grey socks. How many must you take to be sure of a pair of one colour?',
      a: 'Three colours are three boxes. Three socks could all differ, but 4 socks in 3 boxes force two of one colour. So 4.',
    },
    pitfall: ['“Among 13 people, two share a birthday.”', '13 people guarantee a shared birth month, not birthday. A shared birthday needs 367 people (366 possible days, counting 29 February).'],
    extension: ['Hash collisions', 'A hash function maps a huge set of inputs to a fixed number of outputs, so by the pigeonhole principle collisions must exist; good hash functions only make them hard to find.'],
    checks: [
      { p: 'How many people guarantee that two share a birth month?', hint: '12 boxes.', num: 13, tol: 0, why: '12 could all differ; 13 cannot.' },
      { p: 'A drawer has socks of 3 colours. How many must you take to be sure of a pair?', hint: '3 boxes.', num: 4, tol: 0, why: 'One more than the number of colours.' },
    ],
    qs: [
      nq('application', 'How many people guarantee that 3 of them share a birth month?', 25, 0, r`$12\cdot2+1=25$; 24 people could be 2 per month.`, 'Generalised pigeonhole'),
      nq('application', 'Five points lie in a unit square. Pigeonhole on four half-size squares bounds the distance of some pair. What is that bound?', 0.7071067811865476, 0.001, r`The diagonal of a square of side $\frac12$: $\frac{\sqrt2}2$.`, 'Choosing boxes'),
      nq('application', 'What is the shortest length of a sequence of distinct numbers that must contain an increasing or a decreasing subsequence of length 5?', 17, 0, r`Erdős–Szekeres with $n=4$: $4^2+1=17$.`, 'Erdős–Szekeres'),
      mc('concept', 'What does the pigeonhole principle give you?', [
        ['Existence of a box with two objects, without saying which box', 'Correct.'],
        ['A way to find the box', 'It does not construct it.'],
        ['The number of boxes with two objects', 'It gives only a lower bound for one box.'],
        ['A probability', 'It is a certainty, not a probability.'],
      ], 'Pigeonhole is a non-constructive existence proof.', 'Existence'),
      mc('transfer', 'A hash function maps every file to a 256-bit value. Why must two different files share a hash?', [
        ['There are more possible files than 2²⁵⁶ hash values', 'Correct: pigeonhole.'],
        ['Because hash functions are badly designed', 'Even perfect ones collide.'],
        ['Because files are random', 'Randomness is not needed.'],
        ['They need not', 'The counting forces it.'],
      ], 'More objects than boxes force a collision.', 'Applications'),
      mc('interpretation', 'Among 5 integers, why do two differ by a multiple of 4?', [
        ['There are only 4 remainders mod 4, so two integers share one', 'Correct.'],
        ['Because one of them is a multiple of 4', 'Not necessarily.'],
        ['Because 5 is odd', 'Parity is irrelevant here.'],
        ['They need not', 'Pigeonhole forces it.'],
      ], 'Remainders make natural boxes.', 'Choosing boxes'),
    ],
  },
  {
    id: 'dm-u2-2-3',
    title: 'Inclusion–Exclusion',
    core: r`**Two and three sets.**
$$|A\cup B|=|A|+|B|-|A\cap B|,$$
$$|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|.$$
In general, add the single sets, subtract the pairwise intersections, add the triple ones, and so on with alternating signs.

**Divisibility.** Among $1,\dots,100$, multiples of 2 or 3: $50+33-16=67$. Among $1,\dots,1000$, numbers divisible by none of 2, 3, 5: $1000-(500+333+200)+(166+100+66)-33=266$.

**Derangements.** A permutation with no fixed point. Subtracting the permutations fixing each point,
$$D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!},$$
so $D_4=9$, $D_5=44$, and $D_n/n!\to1/e\approx0.3679$.

**Surjections** from an $m$-set onto an $n$-set: $\sum_{k=0}^n(-1)^k\binom nk(n-k)^m$. For $m=5$, $n=3$: $243-96+3=150$.`,
    terms: [
      ['Inclusion–exclusion', 'Counting a union by alternately adding and subtracting intersections.'],
      ['Derangement', 'A permutation with no fixed points.'],
      ['Surjection', 'A function onto its target: every element is hit.'],
      ['Complement counting', 'Counting what is excluded and subtracting.'],
    ],
    math: [
      [r`\Big|\bigcup_iA_i\Big|=\sum_i|A_i|-\sum_{i<j}|A_i\cap A_j|+\sum_{i<j<k}|A_i\cap A_j\cap A_k|-\cdots`, 'Inclusion–exclusion.'],
      [r`D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}`, 'Derangements.'],
    ],
    example: {
      title: 'Letters in the wrong envelopes',
      q: 'Five letters are put into five addressed envelopes at random. What is the chance that none is in its own envelope?',
      a: r`$D_5=120\big(1-1+\frac12-\frac16+\frac1{24}-\frac1{120}\big)=44$, so the chance is $\frac{44}{120}\approx0.367$, already close to $1/e$.`,
    },
    pitfall: ['“|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B ∩ C|.”', 'The pairwise intersections must be subtracted and the triple intersection added back. Elements in exactly two sets are otherwise counted twice.'],
    extension: ['Secret Santa', 'When n people draw names from a hat, the chance that nobody draws their own name is Dₙ/n!, about 37% for any group of 5 or more.'],
    checks: [
      { p: 'How many of 1, …, 100 are divisible by 2 or 3?', hint: '50 + 33 − 16.', num: 67, tol: 0, why: 'Multiples of 6 are counted twice.' },
      { p: r`$|A|=20$, $|B|=15$, $|A\cap B|=5$. What is $|A\cup B|$?`, hint: 'Subtract the overlap.', num: 30, tol: 0, why: r`$20+15-5=30$.` },
    ],
    qs: [
      nq('application', 'How many of 1, …, 1000 are divisible by none of 2, 3 and 5?', 266, 0, r`$1000-1033+332-33=266$.`, 'Three sets'),
      nq('application', 'How many derangements of 5 objects are there?', 44, 0, r`$120-120+60-20+5-1=44$.`, 'Derangements'),
      nq('application', 'How many functions from a 5-element set onto a 3-element set are there?', 150, 0, r`$3^5-3\cdot2^5+3\cdot1^5=150$.`, 'Surjections'),
      mc('concept', 'Why do the signs alternate in inclusion–exclusion?', [
        ['Each correction over- or under-counts the elements in more sets, and the next term fixes it', 'Correct: an element in r sets is counted 1 − (1 − 1)ʳ = 1 time in total.'],
        ['Because the sets are disjoint', 'For disjoint sets no correction is needed.'],
        ['To keep the count positive', 'That is not the reason.'],
        ['It is a convention', 'It is forced by the counting.'],
      ], 'Alternating corrections count each element exactly once.', 'Inclusion–exclusion'),
      mc('transfer', 'In a Secret Santa with 30 people, about what is the chance nobody draws their own name?', [
        ['About 37%, close to 1/e', 'Correct: D₃₀/30! is 1/e to many digits.'],
        ['About 1/30', 'That is the chance a given person draws themselves.'],
        ['About 97%', 'That ignores the many ways to fail.'],
        ['Exactly 0', 'Derangements exist.'],
      ], 'Dₙ/n! → 1/e quickly.', 'Derangements'),
      mc('interpretation', 'Counting surjections, what does the term C(3, 1) · 2⁵ subtract?', [
        ['Functions that miss a given one of the 3 targets', 'Correct.'],
        ['Functions that hit every target', 'Those are what we want to keep.'],
        ['Injective functions', 'There are none from 5 to 3.'],
        ['Constant functions only', 'Those are added back later.'],
      ], 'Inclusion–exclusion removes the functions missing some target.', 'Surjections'),
    ],
  },
  {
    id: 'dm-u2-2-4',
    title: 'Generating Functions',
    core: r`The **generating function** of a sequence $a_0,a_1,a_2,\dots$ is the formal power series $A(x)=\sum a_nx^n$. Operations on series become operations on sequences.

**Basic series.**
- $\frac1{1-x}=1+x+x^2+\cdots$ (all ones);
- $\frac1{1-ax}=\sum a^nx^n$;
- $\frac1{(1-x)^k}=\sum\binom{n+k-1}{k-1}x^n$, which is stars and bars;
- $(1+x)^n=\sum\binom nkx^k$.

**Products count combinations.** The coefficient of $x^n$ in $A(x)B(x)$ is $\sum a_kb_{n-k}$. So the number of ways to pay $n$ cents with 1-, 2- and 5-cent coins is the coefficient of $x^n$ in
$$\frac1{(1-x)(1-x^2)(1-x^5)},$$
which is 10 for $n=10$.

**Recurrences.** The Fibonacci numbers $F_0=0$, $F_1=1$, $F_n=F_{n-1}+F_{n-2}$ have $F(x)=\frac x{1-x-x^2}$; partial fractions then give the closed form.`,
    terms: [
      ['Generating function', 'The power series Σ aₙxⁿ of a sequence.'],
      ['Coefficient extraction', 'Reading aₙ as the coefficient of xⁿ.'],
      ['Convolution', 'The sequence Σ aₖbₙ₋ₖ, coefficients of a product.'],
      ['Formal power series', 'A series manipulated algebraically, without worrying about convergence.'],
    ],
    math: [
      [r`\frac1{(1-x)^k}=\sum_{n\ge0}\binom{n+k-1}{k-1}x^n`, 'Multisets and stars and bars.'],
      [r`\sum_{n\ge0}F_nx^n=\frac x{1-x-x^2}`, 'Fibonacci generating function.'],
    ],
    example: {
      title: 'Making change',
      q: 'In how many ways can you pay 10 cents with 1-, 2- and 5-cent coins?',
      a: r`Each coin type contributes a factor $\frac1{1-x^c}$. Expanding, with no 5s there are 6 ways (0 to 5 twos), with one 5 there are 3, with two 5s 1: the coefficient of $x^{10}$ is 10.`,
    },
    pitfall: ['“A generating function must converge, so it only works for small x.”', 'Formal power series are manipulated coefficient by coefficient; convergence matters only when you evaluate them as functions.'],
    extension: ['Probability generating functions', 'For a random variable on 0, 1, 2, …, E[sˣ] is a generating function; the distribution of a sum of independent variables is the product of their generating functions.'],
    checks: [
      { p: r`What is the coefficient of $x^3$ in $(1+x)^5$?`, hint: 'Binomial theorem.', num: 10, tol: 0, why: r`$\binom53=10$.` },
      { p: r`What is the coefficient of $x^4$ in $\frac1{(1-x)^2}$?`, hint: 'n + 1.', num: 5, tol: 0, why: r`$\binom{4+1}1=5$.` },
    ],
    qs: [
      nq('application', 'In how many ways can 10 cents be paid with 1-, 2- and 5-cent coins?', 10, 0, '6 + 3 + 1 = 10 by the number of 5s.', 'Products of series'),
      nq('application', r`What is the coefficient of $x^5$ in $\frac1{(1-x)(1-x^2)}$?`, 3, 0, 'Partitions of 5 into 1s and 2s: 0, 1 or 2 twos.', 'Coefficient extraction'),
      nq('application', r`What is the coefficient of $x^{10}$ in $\frac x{1-x-x^2}$?`, 55, 0, r`It is $F_{10}=55$.`, 'Fibonacci'),
      mc('concept', 'Why does multiplying generating functions count combined choices?', [
        ['The coefficient of xⁿ in the product sums aₖbₙ₋ₖ over the ways to split n', 'Correct.'],
        ['Because series add term by term', 'That is the sum, not the product.'],
        ['Because xⁿ is always positive', 'Irrelevant.'],
        ['It does not', 'Convolution is exactly combined counting.'],
      ], 'Products of series are convolutions of sequences.', 'Convolution'),
      mc('transfer', 'Two independent dice are rolled. Which generating function gives the distribution of the total?', [
        ['((x + x² + ⋯ + x⁶)/6)²', 'Correct: the product of the two dice’s functions.'],
        ['(x + x² + ⋯ + x⁶)/6 + (x + x² + ⋯ + x⁶)/6', 'That is a sum, not a product.'],
        ['x¹²/36', 'That is only the double six.'],
        ['1/(1 − x)⁶', 'That counts something else.'],
      ], 'Sums of independent variables multiply generating functions.', 'Applications'),
      mc('interpretation', 'Why can you divide by 1 − x − x² without worrying whether a series converges?', [
        ['Formal power series are manipulated by their coefficients', 'Correct.'],
        ['Because |x| < 1 always', 'x is a formal symbol.'],
        ['Because the Fibonacci numbers are small', 'They grow exponentially.'],
        ['You cannot', 'Formal division is valid since the constant term is 1.'],
      ], 'Generating functions are algebra on sequences.', 'Formal series'),
    ],
  },
];

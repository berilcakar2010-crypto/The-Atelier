import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Foundations of Mathematics Unit 1: logic and proof. */
export const fmA: NoteSpec[] = [
  {
    id: 'fm-u1-1-1',
    title: 'Propositions and Connectives',
    core: r`A **proposition** (or statement) is a sentence that is either true or false, though we may not know which: “$7$ is prime”, “$2+2=5$”, “every even number greater than 2 is a sum of two primes”. Questions, commands and sentences with a free variable such as “$x>3$” are not propositions.

Propositions combine with **connectives**:

- **negation** $\neg p$ (“not $p$”) is true exactly when $p$ is false;
- **conjunction** $p\wedge q$ (“$p$ and $q$”) is true when both are true;
- **disjunction** $p\vee q$ (“$p$ or $q$”) is true when at least one is true. Mathematical “or” is inclusive;
- **implication** $p\Rightarrow q$ (“if $p$ then $q$”) is false only when $p$ is true and $q$ is false;
- **biconditional** $p\Leftrightarrow q$ (“$p$ if and only if $q$”) is true when $p$ and $q$ have the same truth value.

A **truth table** lists every combination of truth values; with $n$ propositions there are $2^n$ rows. Two statements are **logically equivalent** when their columns agree in every row. Key equivalences: $p\Rightarrow q\equiv\neg p\vee q$, **De Morgan’s laws** $\neg(p\wedge q)\equiv\neg p\vee\neg q$ and $\neg(p\vee q)\equiv\neg p\wedge\neg q$, and $\neg(p\Rightarrow q)\equiv p\wedge\neg q$. A statement true in every row is a **tautology**; one false in every row is a **contradiction**.

The implication surprises people: “if $p$ then $q$” makes no promise when $p$ is false, so it counts as true then (it is “vacuously true”). It only fails when the promise is broken.`,
    terms: [
      ['Proposition', 'A sentence that is either true or false.'],
      ['Implication', r`$p\Rightarrow q$: false only when $p$ is true and $q$ is false.`],
      ['Logically equivalent', 'Having the same truth value in every row of the truth table.'],
      ['Tautology', 'A statement that is true for every assignment of truth values.'],
    ],
    math: [[r`p\Rightarrow q\;\equiv\;\neg p\vee q,\qquad \neg(p\wedge q)\equiv\neg p\vee\neg q,\qquad \neg(p\vee q)\equiv\neg p\wedge\neg q`, 'Implication as a disjunction, and De Morgan’s laws.']],
    example: {
      title: 'Is it a tautology?',
      q: r`Show that $(p\wedge(p\Rightarrow q))\Rightarrow q$ is a tautology.`,
      a: r`The only way the implication could fail is if $p\wedge(p\Rightarrow q)$ is true and $q$ false. But then $p$ is true and $p\Rightarrow q$ is true, which forces $q$ true. So no row makes it false. This tautology is the rule **modus ponens**.`,
    },
    pitfall: [r`“If $p$ then $q$” means the same as “if $q$ then $p$”.`, r`That is the **converse**, a different statement. “If it is a square, it is a rectangle” is true; its converse is false. The statement equivalent to $p\Rightarrow q$ is the **contrapositive** $\neg q\Rightarrow\neg p$.`],
    extension: ['Connectives in circuits', 'Every truth table can be built from NAND alone (“not both”). This is why a chip can be made from one kind of gate; logic design is propositional logic in silicon.'],
    checks: [
      { p: 'How many rows does a truth table with three propositions p, q, r have?', hint: 'Each proposition is true or false.', num: 8, tol: 0, why: r`$2^3=8$.` },
      { p: r`In the four-row truth table of $p\Rightarrow q$, in how many rows is it false?`, hint: 'When is a promise broken?', num: 1, tol: 0, why: r`Only when $p$ is true and $q$ is false.` },
    ],
    qs: [
      nq('application', 'How many rows does a truth table with four propositions have?', 16, 0, r`$2^4=16$.`, 'Truth tables'),
      nq('application', r`In the eight-row truth table of $p\wedge(q\vee r)$, in how many rows is the statement true?`, 3, 0, r`$p$ must be true (4 rows), and $q\vee r$ is true in 3 of those 4.`, 'Truth tables'),
      nq('application', 'How many different truth functions of two propositions are there (different possible final columns of a four-row table)?', 16, 0, r`Each of the 4 rows can be true or false: $2^4=16$.`, 'Connectives'),
      mc('concept', r`Which statement is the negation of $p\Rightarrow q$?`, [
        [r`$p\wedge\neg q$`, 'Correct: the implication fails exactly when p holds and q does not.'],
        [r`$\neg p\Rightarrow\neg q$`, 'That is the inverse, which is not the negation.'],
        [r`$q\Rightarrow p$`, 'That is the converse.'],
        [r`$\neg p\wedge\neg q$`, r`That is $\neg(p\vee q)$, not $\neg(p\Rightarrow q)$.`],
      ], r`$\neg(p\Rightarrow q)\equiv\neg(\neg p\vee q)\equiv p\wedge\neg q$.`, 'Negating implications', 1),
      mc('transfer', 'A program runs `if not (logged_in and verified): deny()`. Which condition is equivalent?', [
        ['`if (not logged_in) or (not verified): deny()`', 'Correct: De Morgan’s law.'],
        ['`if (not logged_in) and (not verified): deny()`', 'That would let a logged-in but unverified user through.'],
        ['`if logged_in or verified: deny()`', 'That denies the users who should be allowed.'],
        ['`if not logged_in: deny()`', 'That ignores the verification check.'],
      ], 'Negating an “and” gives an “or” of negations.', 'De Morgan’s laws'),
      mc('interpretation', 'A rule says: “If it rains, the match is cancelled.” It did not rain, and the match was cancelled anyway. Was the rule broken?', [
        ['No: the rule only promises something when it rains', 'Correct: with a false hypothesis the implication is true.'],
        ['Yes: the match should only be cancelled when it rains', 'That would be “only if it rains”, a different rule.'],
        ['It cannot be decided', 'The truth table decides it: the implication is true.'],
        ['Yes, because the converse is false', 'The converse is a different statement.'],
      ], 'An implication is broken only by a true hypothesis with a false conclusion.', 'Implication'),
    ],
  },
  {
    id: 'fm-u1-1-2',
    title: 'Quantifiers',
    core: r`An **open sentence** such as $P(x)$: “$x^2>4$” becomes a proposition once $x$ is given a value, or once it is **quantified**:

- the **universal quantifier** $\forall x\in S,\ P(x)$ says $P(x)$ holds for every $x$ in $S$;
- the **existential quantifier** $\exists x\in S,\ P(x)$ says at least one $x$ in $S$ makes $P(x)$ true.

The **domain** $S$ matters: $\exists x,\ x^2=2$ is true in $\mathbb R$ and false in $\mathbb Q$.

**Negation** swaps the quantifier and negates the inside: $\neg(\forall x,\ P(x))\equiv\exists x,\ \neg P(x)$ and $\neg(\exists x,\ P(x))\equiv\forall x,\ \neg P(x)$. To disprove a universal claim you need one **counterexample**; to prove it you need an argument covering every case.

With two quantifiers the **order matters**. “$\forall x\,\exists y,\ x+y=0$” on $\mathbb Z$ is true: each $x$ has its own $y=-x$. “$\exists y\,\forall x,\ x+y=0$” is false: no single $y$ works for every $x$. The definition of a limit, “for every $\varepsilon>0$ there is a $\delta>0$ such that …”, is exactly a $\forall\exists$ statement, and $\delta$ may depend on $\varepsilon$.`,
    terms: [
      ['Universal quantifier', r`$\forall$: “for all”.`],
      ['Existential quantifier', r`$\exists$: “there exists (at least one)”.`],
      ['Counterexample', 'A single case showing a universal statement is false.'],
      ['Domain', 'The set the quantified variable ranges over.'],
    ],
    math: [[r`\neg\big(\forall x\,\exists y,\ P(x,y)\big)\;\equiv\;\exists x\,\forall y,\ \neg P(x,y)`, 'Negating nested quantifiers: swap each one and negate the inside.']],
    example: {
      title: 'Negating a definition',
      q: r`A function $f$ is bounded if $\exists M\ \forall x,\ |f(x)|\le M$. Write “$f$ is unbounded” without the word “not”.`,
      a: r`Negate step by step: $\forall M\ \exists x,\ |f(x)|>M$. Whatever bound you propose, some $x$ beats it. For $f(x)=x$, given $M$ take $x=M+1$.`,
    },
    pitfall: [r`“$\forall x\,\exists y$” and “$\exists y\,\forall x$” say the same thing.`, r`The second is much stronger: one $y$ must work for every $x$. “Everyone has a mother” is $\forall\exists$; “someone is everyone’s mother” is $\exists\forall$.`],
    extension: ['Quantifiers and games', r`A $\forall\exists$ statement is a game: an opponent picks $x$, you answer with $y$. The statement is true when you have a winning strategy. Proving a limit is showing you can always answer the opponent’s $\varepsilon$ with a good $\delta$.`],
    checks: [
      { p: r`Domain $\{1,2,\dots,10\}$. How many $x$ satisfy $x^2>50$?`, hint: r`$7^2=49$.`, num: 3, tol: 0, why: r`$x=8,9,10$.` },
      { p: r`Domain $\{1,2,\dots,10\}$. How many counterexamples are there to “$\forall x,\ x^2\ge2x$”?`, hint: r`$x^2\ge2x$ means $x\ge2$ for positive $x$.`, num: 1, tol: 0, why: r`Only $x=1$: $1<2$.` },
    ],
    qs: [
      nq('application', r`Domain $\{1,2,\dots,20\}$. How many counterexamples are there to “every odd $n$ is prime”?`, 3, 0, r`The odd non-primes up to 20 are $1, 9, 15$ (1 is not prime).`, 'Counterexamples'),
      nq('application', r`How many ordered pairs $(x,y)$ with $x,y\in\{1,2,3\}$ satisfy $x<y$?`, 3, 0, r`$(1,2),(1,3),(2,3)$.`, 'Predicates of two variables'),
      nq('application', r`Domain $\{1,\dots,6\}$. How many $x$ satisfy “$\forall y,\ x\ge y$”?`, 1, 0, r`Only $x=6$ is at least every $y$.`, 'Nested quantifiers'),
      mc('concept', r`What is the negation of “$\forall\varepsilon>0\ \exists\delta>0$ such that $P(\varepsilon,\delta)$”?`, [
        [r`$\exists\varepsilon>0\ \forall\delta>0,\ \neg P(\varepsilon,\delta)$`, 'Correct: swap each quantifier and negate the inside.'],
        [r`$\forall\varepsilon>0\ \exists\delta>0,\ \neg P(\varepsilon,\delta)$`, 'The quantifiers must swap too.'],
        [r`$\exists\varepsilon\le0\ \forall\delta\le0,\ P(\varepsilon,\delta)$`, 'The domains stay the same; only the quantifiers and P change.'],
        [r`$\neg\forall\varepsilon\ \neg\exists\delta,\ P$`, 'This is not simplified, and it is not equivalent.'],
      ], 'Negation passes through quantifiers by swapping them.', 'Negating quantifiers'),
      mc('transfer', 'A database query asks for “a supplier who delivers every product”. Which form is it?', [
        [r`$\exists s\ \forall p$: $s$ delivers $p$`, 'Correct: one supplier must cover all products.'],
        [r`$\forall p\ \exists s$: $s$ delivers $p$`, 'That only asks that every product has some supplier.'],
        [r`$\forall s\ \forall p$: $s$ delivers $p$`, 'That asks every supplier to deliver everything.'],
        [r`$\exists s\ \exists p$: $s$ delivers $p$`, 'That only asks for one delivery.'],
      ], 'The order of the quantifiers changes the question.', 'Order of quantifiers'),
      mc('interpretation', 'Someone claims “all swans are white” and shows a thousand white swans. What does this establish?', [
        ['Nothing conclusive: one black swan would disprove it', 'Correct: examples cannot prove a universal claim over a domain you have not exhausted.'],
        ['It is proved, because a thousand is many', 'Examples never prove a universal statement over an unchecked domain.'],
        ['It is disproved', 'Nothing here contradicts it.'],
        ['It proves that some swan is white, and so all are', 'An existential claim does not give a universal one.'],
      ], 'A universal claim needs a proof; one counterexample refutes it.', 'Counterexamples'),
    ],
  },
  {
    id: 'fm-u1-1-3',
    title: 'Direct Proof',
    core: r`A **direct proof** of $p\Rightarrow q$ assumes $p$ and reaches $q$ by a chain of steps, each justified by a definition, an axiom or an earlier result. The work is mostly in **unpacking definitions**:

- $n$ is **even** if $n=2k$ for some integer $k$; **odd** if $n=2k+1$;
- $a$ **divides** $b$ ($a\mid b$) if $b=ak$ for some integer $k$.

**Theorem.** If $n$ is odd, then $n^2$ is odd.
*Proof.* Suppose $n$ is odd, so $n=2k+1$ for some integer $k$. Then $n^2=4k^2+4k+1=2(2k^2+2k)+1$. Since $2k^2+2k$ is an integer, $n^2$ is odd. $\blacksquare$

A good proof states what is assumed, names new variables (“for some integer $k$”), shows each step, and ends with the conclusion in the words of the definition. Proofs of “if and only if” statements need two directions. Proofs **by cases** split the hypothesis (for example $n$ even or odd) and prove each case.

Checking examples is how you find a proof, not how you finish one: $1^2, 3^2, 5^2$ being odd suggests the theorem; only the algebra proves it for every odd $n$.`,
    terms: [
      ['Direct proof', r`Assume the hypothesis $p$ and deduce the conclusion $q$.`],
      ['Even / odd', r`$n=2k$ / $n=2k+1$ for some integer $k$.`],
      ['Divides', r`$a\mid b$ means $b=ak$ for some integer $k$.`],
      ['Proof by cases', 'Split the hypothesis into exhaustive cases and prove each.'],
    ],
    math: [[r`n=2k+1\ \Rightarrow\ n^2=2(2k^2+2k)+1`, 'The square of an odd number is odd.']],
    example: {
      title: 'Divisibility is transitive',
      q: r`Prove: if $a\mid b$ and $b\mid c$, then $a\mid c$.`,
      a: r`Since $a\mid b$, $b=ak$ for some integer $k$; since $b\mid c$, $c=bm$ for some integer $m$. Then $c=(ak)m=a(km)$, and $km$ is an integer, so $a\mid c$. $\blacksquare$`,
    },
    pitfall: ['Showing the statement for several numbers proves it.', r`Examples only suggest. $n^2+n+41$ is prime for $n=0,1,\dots,39$, but not for $n=40$: $40^2+40+41=41^2$.`],
    extension: ['Proof assistants', 'Systems such as Lean and Coq check every step of a proof by computer. Large parts of undergraduate mathematics have been formalised this way, and the habit of naming every assumption carries over directly.'],
    checks: [
      { p: r`To show that the sum of two even numbers is even, write $a=2k$, $b=2m$, so $a+b=2(k+m)$. For $a=6$ and $b=10$, what is $k+m$?`, hint: r`$k=3$, $m=5$.`, num: 8, tol: 0, why: r`$6+10=16=2\cdot8$.` },
      { p: r`In the proof that odd squares are odd, $n=2k+1$ gives $n^2=2(2k^2+2k)+1$. For $k=4$, what is $2k^2+2k$?`, hint: r`$n=9$, $n^2=81$.`, num: 40, tol: 0, why: r`$2\cdot16+8=40$, and $81=2\cdot40+1$.` },
    ],
    qs: [
      nq('application', r`Write $7^2$ as $2j+1$. What is $j$?`, 24, 0, r`$49=2\cdot24+1$.`, 'Odd numbers'),
      nq('application', r`In the proof that $a\mid b$ and $b\mid c$ give $a\mid c$, $b=ak$ and $c=bm$. With $a=3$, $k=4$, $m=5$, $c=a\cdot(km)$. What is $km$?`, 20, 0, r`$b=12$, $c=60=3\cdot20$.`, 'Divisibility'),
      nq('application', r`The sum of the first $n$ odd numbers is $n^2$. What is $1+3+5+\dots+19$?`, 100, 0, r`There are 10 terms, so $10^2=100$.`, 'Direct proof'),
      mc('concept', r`To prove “if $n$ is even then $n^2$ is even” directly, how should you begin?`, [
        [r`Assume $n=2k$ for some integer $k$`, 'Correct: assume the hypothesis, in the words of the definition.'],
        [r`Assume $n^2$ is even`, 'That assumes the conclusion.'],
        [r`Check $n=2,4,6$`, 'Examples are not a proof.'],
        [r`Assume $n$ is odd`, 'That begins a different proof (of the contrapositive).'],
      ], 'A direct proof starts from the hypothesis.', 'Direct proof', 1),
      mc('transfer', 'A programmer wants to show a loop always leaves a variable even. Which plan matches a direct proof?', [
        ['Show the variable starts even and each pass adds an even number', 'Correct: a chain of justified steps from the starting assumption.'],
        ['Run the loop on 100 random inputs', 'Testing gives evidence, not proof.'],
        ['Assume the result and check nothing breaks', 'That is circular.'],
        ['Show the converse', 'The converse is a different statement.'],
      ], 'Proof means every case, by reasoning.', 'Direct proof'),
      mc('interpretation', r`A student proves “$n^2+n$ is even for every integer $n$” by writing $n^2+n=n(n+1)$ and noting one of two consecutive integers is even. What kind of proof is this?`, [
        ['A direct proof using a fact about consecutive integers (or, unpacked, proof by cases)', 'Correct: the parity of n splits into two cases, each giving an even factor.'],
        ['A proof by contradiction', 'Nothing is assumed false.'],
        ['Not a proof, only an example', 'It covers every integer.'],
        ['A proof by induction', 'There is no base case or inductive step.'],
      ], 'Factoring often turns a claim into a known fact.', 'Proof by cases'),
    ],
  },
  {
    id: 'fm-u1-1-4',
    title: 'Contradiction and Contrapositive',
    core: r`Two indirect methods prove statements that resist a direct attack.

**Contrapositive.** $p\Rightarrow q$ is logically equivalent to $\neg q\Rightarrow\neg p$. To prove “if $n^2$ is even then $n$ is even”, prove instead “if $n$ is odd then $n^2$ is odd”, which is direct. The **converse** $q\Rightarrow p$ and the **inverse** $\neg p\Rightarrow\neg q$ are *not* equivalent to the original (they are equivalent to each other).

**Contradiction.** To prove $q$, assume $\neg q$ and derive something impossible. Two classics:

- **$\sqrt2$ is irrational.** Suppose $\sqrt2=p/q$ in lowest terms. Then $p^2=2q^2$, so $p^2$ is even, so $p$ is even (by the contrapositive above): $p=2r$. Then $4r^2=2q^2$, so $q^2=2r^2$ and $q$ is even too, contradicting lowest terms.
- **There are infinitely many primes** (Euclid). Suppose $p_1,\dots,p_n$ are all the primes. Then $N=p_1p_2\cdots p_n+1$ leaves remainder 1 on division by each $p_i$, so none divides it. But $N>1$ has a prime factor, which must be a new prime.

The **pigeonhole principle** is a contradiction argument too: if more than $n$ objects go into $n$ boxes, some box holds two, because otherwise there would be at most $n$ objects.`,
    terms: [
      ['Contrapositive', r`$\neg q\Rightarrow\neg p$, equivalent to $p\Rightarrow q$.`],
      ['Converse', r`$q\Rightarrow p$; not equivalent to $p\Rightarrow q$.`],
      ['Proof by contradiction', 'Assume the statement is false and derive an impossibility.'],
      ['Pigeonhole principle', r`$n+1$ objects in $n$ boxes put two in one box.`],
    ],
    math: [[r`p\Rightarrow q\ \equiv\ \neg q\Rightarrow\neg p,\qquad N=p_1p_2\cdots p_n+1`, 'The contrapositive, and Euclid’s number.']],
    example: {
      title: 'Euclid’s number need not be prime',
      q: r`Compute $2\cdot3\cdot5\cdot7\cdot11\cdot13+1$. Is it prime?`,
      a: r`It is $30031=59\cdot509$. It is not prime, but its prime factors 59 and 509 are new primes, not in the list. The proof only needs *some* prime factor outside the list.`,
    },
    pitfall: ['Proving the converse proves the statement.', r`“If $n$ is divisible by 4 then $n$ is even” is true; its converse “if $n$ is even then it is divisible by 4” is false ($n=2$). Only the contrapositive is equivalent.`],
    extension: ['Constructive objections', r`Some mathematicians (intuitionists) reject proofs by contradiction of existence statements, because they show something exists without constructing it. Euclid’s argument survives: it gives an explicit way to find a new prime.`],
    checks: [
      { p: r`The contrapositive of “if $n^2$ is even then $n$ is even” is “if $n$ is odd then $n^2$ is odd”. What is the remainder of $9^2$ on division by 2?`, hint: r`$81$.`, num: 1, tol: 0, why: r`$81=2\cdot40+1$: odd, as the contrapositive says.` },
      { p: r`Compute Euclid’s number $2\cdot3\cdot5\cdot7+1$.`, hint: r`$210+1$.`, num: 211, tol: 0, why: r`$211$, which happens to be prime.` },
    ],
    qs: [
      nq('application', r`$2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031$. What is its smallest prime factor?`, 59, 0, r`$30031=59\cdot509$.`, 'Euclid’s argument'),
      nq('application', 'How many people must be in a room to guarantee that two share a birth month?', 13, 0, 'Twelve months are twelve boxes; the 13th person must share.', 'Pigeonhole principle'),
      nq('application', 'Of the four statements p ⇒ q, its converse, its inverse and its contrapositive, how many are always logically equivalent to p ⇒ q (counting p ⇒ q itself)?', 2, 0, 'Only the statement itself and its contrapositive.', 'Contrapositive'),
      mc('concept', r`To prove $\sqrt3$ irrational by contradiction, what do you assume?`, [
        [r`$\sqrt3=p/q$ for integers $p,q$ with no common factor`, 'Correct: assume the negation, in its most useful form.'],
        [r`$\sqrt3$ is irrational`, 'That is the conclusion.'],
        [r`$\sqrt3$ is an integer`, 'That is a special case, not the negation.'],
        [r`$p^2=3q^2$ has no solutions`, 'That is equivalent to the conclusion.'],
      ], 'Contradiction starts from the negation of what you want.', 'Proof by contradiction', 1),
      mc('transfer', 'You must show: “if a program’s output is wrong, then some input check failed.” Checks are easy to inspect; outputs are not. Which approach is easiest?', [
        ['Prove the contrapositive: if every check passes, the output is right', 'Correct: it starts from the easy side and is equivalent.'],
        ['Prove the converse: if a check fails, the output is wrong', 'The converse is a different claim.'],
        ['Test many wrong outputs', 'Testing is evidence, not proof.'],
        ['Prove the inverse', 'The inverse is equivalent to the converse, not the original.'],
      ], 'Choose the equivalent form that starts where you have information.', 'Contrapositive'),
      mc('interpretation', 'In Euclid’s proof, why does the argument not claim that p₁p₂⋯pₙ + 1 is prime?', [
        ['Because it only needs a prime factor of N outside the list, and N itself may be composite', 'Correct: 30031 = 59 · 509 shows N need not be prime.'],
        ['Because N is always prime', 'It is not always prime.'],
        ['Because primes cannot be multiplied', 'They can.'],
        ['Because the argument is by induction', 'It is by contradiction.'],
      ], 'Read a proof for exactly what it claims.', 'Euclid’s argument'),
    ],
  },
  {
    id: 'fm-u1-1-5',
    title: 'Mathematical Induction',
    core: r`**Induction** proves a statement $P(n)$ for every integer $n\ge n_0$ in two steps:

1. **Base case:** prove $P(n_0)$.
2. **Inductive step:** prove that for every $k\ge n_0$, if $P(k)$ is true (the **inductive hypothesis**) then $P(k+1)$ is true.

Like dominoes: the first falls, and each one knocks over the next, so all fall.

**Example.** $1+2+\dots+n=\dfrac{n(n+1)}2$. Base: $n=1$ gives $1=1$. Step: if $1+\dots+k=\frac{k(k+1)}2$, then $1+\dots+k+(k+1)=\frac{k(k+1)}2+(k+1)=\frac{(k+1)(k+2)}2$, which is $P(k+1)$.

**Strong induction** assumes $P(n_0),\dots,P(k)$ all hold when proving $P(k+1)$. It is needed when a case depends on several earlier ones, as in recurrences such as the Fibonacci numbers or in proving that every integer $n\ge2$ is a product of primes.

Both steps are essential. Without a base case you can “prove” false things (if $n=n+1$ then $n+1=n+2$). Without a valid step for *every* $k$, the chain breaks: the famous “all horses are the same colour” argument fails exactly at $k=1$.`,
    terms: [
      ['Base case', r`The first value $n_0$, proved directly.`],
      ['Inductive hypothesis', r`The assumption that $P(k)$ holds, used to prove $P(k+1)$.`],
      ['Strong induction', r`Assumes $P(n_0),\dots,P(k)$ to prove $P(k+1)$.`],
      ['Well-ordering', 'Every non-empty set of natural numbers has a least element; equivalent to induction.'],
    ],
    math: [[r`\sum_{i=1}^n i=\frac{n(n+1)}2,\qquad \sum_{i=0}^{n-1}2^i=2^n-1,\qquad \sum_{i=1}^n i^2=\frac{n(n+1)(2n+1)}6`, 'Three sums proved by induction.']],
    example: {
      title: 'A geometric sum',
      q: r`Prove $1+2+4+\dots+2^{n-1}=2^n-1$ for $n\ge1$.`,
      a: r`Base: $n=1$: $1=2^1-1$. Step: if $1+\dots+2^{k-1}=2^k-1$, add $2^k$: the sum is $2^k-1+2^k=2^{k+1}-1$. $\blacksquare$`,
    },
    pitfall: ['If the inductive step works, the base case can be skipped.', r`The step alone proves nothing. “$n>n+1\Rightarrow n+1>n+2$” is a valid step for a false statement; it has no true base case to start from.`],
    extension: ['Induction on structures', 'Computer scientists prove facts about lists, trees and programs by structural induction: prove it for the smallest structures, then show building a bigger one preserves it. Recursive functions are induction in code.'],
    checks: [
      { p: r`Use the formula to compute $1+2+\dots+100$.`, hint: r`$\frac{n(n+1)}2$.`, num: 5050, tol: 0, why: r`$\frac{100\cdot101}2=5050$.` },
      { p: r`Compute $2^0+2^1+\dots+2^9$.`, hint: r`$2^{10}-1$.`, num: 1023, tol: 0, why: r`$1024-1=1023$.` },
    ],
    qs: [
      nq('application', r`Compute $1^2+2^2+\dots+10^2$.`, 385, 0, r`$\frac{10\cdot11\cdot21}6=385$.`, 'Sums by induction'),
      nq('application', r`What is the smallest $N$ such that $2^n>n^2$ for every integer $n\ge N$? (Choose the base case for an induction proof.)`, 5, 0, r`$2^4=16=4^2$ fails, $2^5=32>25$, and the step $2^{k+1}=2\cdot2^k>2k^2\ge(k+1)^2$ works for $k\ge3$.`, 'Choosing the base case'),
      nq('application', r`A $2\times n$ strip is tiled with $1\times2$ dominoes. The number of tilings $t_n$ satisfies $t_1=1$, $t_2=2$, $t_n=t_{n-1}+t_{n-2}$. Find $t_8$.`, 34, 0, r`$1,2,3,5,8,13,21,34$.`, 'Strong induction'),
      mc('concept', 'In the inductive step you assume P(k). Why is this not circular?', [
        ['You prove the implication P(k) ⇒ P(k+1) for every k, not P(k) itself', 'Correct: the truth of P(k) comes from the chain started by the base case.'],
        ['Because P(k) is obviously true', 'It is not assumed true outright.'],
        ['It is circular, but accepted', 'It is not circular.'],
        ['Because k is fixed at 1', 'k is arbitrary.'],
      ], 'Induction proves a chain of implications plus a starting point.', 'Inductive step'),
      mc('transfer', 'A recursive function computes the n-th triangular number by adding n to its value at n − 1, with value 1 at n = 1. How would you prove it returns n(n+1)/2?', [
        ['By induction on n, following the recursion', 'Correct: the base case and the recursive step mirror the proof.'],
        ['By testing n = 1 to 10', 'Testing is not a proof.'],
        ['By contradiction only', 'Possible in principle, but induction matches the structure.'],
        ['It cannot be proved', 'It can.'],
      ], 'Recursion and induction are the same idea.', 'Induction and recursion'),
      mc('interpretation', 'The “all horses are the same colour” argument assumes any k horses share a colour, removes one horse from a group of k + 1, and so on. Where does it fail?', [
        ['At k = 1: the two groups of one horse do not overlap, so the colours need not match', 'Correct: the step from 1 to 2 is invalid.'],
        ['At the base case: one horse has many colours', 'The base case is fine.'],
        ['Induction cannot be used on horses', 'The method is not the problem.'],
        ['At very large k', 'The step works for k ≥ 2; it breaks only at k = 1.'],
      ], 'The step must hold for every k, including the smallest.', 'Valid inductive steps'),
    ],
  },
];

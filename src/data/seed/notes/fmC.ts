import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Foundations of Mathematics Unit 3: number systems. */
export const fmC: NoteSpec[] = [
  {
    id: 'fm-u3-3-1',
    title: 'Natural Numbers and Integers',
    core: r`The **natural numbers** $\mathbb N=\{0,1,2,\dots\}$ (some books start at 1) are characterised by induction: start at 0 and keep adding 1. They allow addition and multiplication but not subtraction; the **integers** $\mathbb Z=\{\dots,-2,-1,0,1,2,\dots\}$ add negatives so that $a-b$ always exists.

The **division algorithm**: for integers $a$ and $b>0$ there are unique integers $q$ (quotient) and $r$ (remainder) with $a=bq+r$ and $0\le r<b$.

The **greatest common divisor** $\gcd(a,b)$ is found by the **Euclidean algorithm**, which repeats the division algorithm: $\gcd(a,b)=\gcd(b,r)$, until the remainder is 0. **Bézout’s identity** says $\gcd(a,b)=ax+by$ for some integers $x,y$, found by running the algorithm backwards.

A **prime** is an integer $p>1$ whose only positive divisors are 1 and $p$. The **Fundamental Theorem of Arithmetic**: every integer $n>1$ is a product of primes, uniquely apart from order. Existence follows by strong induction; uniqueness from **Euclid’s lemma** (if $p\mid ab$ then $p\mid a$ or $p\mid b$), itself a consequence of Bézout. From the factorisation $n=p_1^{a_1}\cdots p_k^{a_k}$, $n$ has $(a_1+1)\cdots(a_k+1)$ positive divisors, and $\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab$.`,
    terms: [
      ['Division algorithm', r`$a=bq+r$ with $0\le r<b$.`],
      ['Greatest common divisor', 'The largest integer dividing both numbers.'],
      ['Prime', 'An integer greater than 1 with no positive divisors except 1 and itself.'],
      ['Fundamental Theorem of Arithmetic', 'Unique factorisation into primes.'],
    ],
    math: [[r`\gcd(a,b)=\gcd(b,\ a\bmod b),\qquad \gcd(a,b)\,\operatorname{lcm}(a,b)=ab`, 'The Euclidean algorithm, and gcd times lcm.']],
    example: {
      title: 'The Euclidean algorithm',
      q: r`Find $\gcd(252,198)$ and write it as $252x+198y$.`,
      a: r`$252=1\cdot198+54$, $198=3\cdot54+36$, $54=1\cdot36+18$, $36=2\cdot18$. So the gcd is 18. Back-substituting: $18=54-36=54-(198-3\cdot54)=4\cdot54-198=4(252-198)-198=4\cdot252-5\cdot198$.`,
    },
    pitfall: ['1 is a prime number.', 'By convention it is not; otherwise factorisations would not be unique (6 = 2·3 = 1·2·3 = 1·1·2·3).'],
    extension: ['Primes and cryptography', 'RSA encryption relies on the fact that multiplying two large primes is easy but factoring the product appears to be hard. Bézout’s identity, computed by the extended Euclidean algorithm, finds the private key.'],
    checks: [
      { p: r`Find $\gcd(84,36)$.`, hint: r`$84=2\cdot36+12$.`, num: 12, tol: 0, why: r`$84=2\cdot36+12$, $36=3\cdot12$: the gcd is 12.` },
      { p: r`Divide 84 by 36: $84=36q+r$ with $0\le r<36$. What is $r$?`, hint: r`$q=2$.`, num: 12, tol: 0, why: r`$84-72=12$.` },
    ],
    qs: [
      nq('application', r`Find $\operatorname{lcm}(12,18)$.`, 36, 0, r`$\gcd=6$, so $\operatorname{lcm}=12\cdot18/6=36$.`, 'gcd and lcm'),
      nq('application', 'How many positive divisors does 360 have?', 24, 0, r`$360=2^3\cdot3^2\cdot5$: $(3+1)(2+1)(1+1)=24$.`, 'Counting divisors'),
      nq('application', 'How many primes are less than 50?', 15, 0, '2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.', 'Primes'),
      mc('concept', 'Why does the Euclidean algorithm always stop?', [
        ['The remainders are non-negative integers that strictly decrease', 'Correct: a decreasing sequence of natural numbers must reach 0 (well-ordering).'],
        ['Because the numbers are prime', 'They need not be.'],
        ['Because the quotients decrease', 'It is the remainders that decrease.'],
        ['It does not always stop', 'It always stops.'],
      ], 'Well-ordering guarantees termination.', 'Euclidean algorithm', 1),
      mc('transfer', 'Two gears have 84 and 36 teeth. After how many teeth pass does the same pair of teeth meet again?', [
        ['252, the least common multiple', 'Correct: lcm(84, 36) = 84 · 36 / 12 = 252.'],
        ['12, the gcd', 'The gcd tells how many tooth positions repeat, not when the pairing resets.'],
        ['3024, the product', 'The pairing repeats sooner, at the lcm.'],
        ['120, the sum', 'Not relevant.'],
      ], 'Periodic events realign at the least common multiple.', 'gcd and lcm'),
      mc('interpretation', 'Why does unique factorisation matter, if every number is a product of primes anyway?', [
        ['Because it lets you read off divisors, gcds and lcms from the exponents, which fails in number systems without it', 'Correct: e.g. in ℤ[√−5], 6 = 2·3 = (1+√−5)(1−√−5).'],
        ['It does not matter', 'Many results depend on it.'],
        ['Because primes are rare', 'Not the reason.'],
        ['Because it shows there are infinitely many primes', 'That is Euclid’s separate theorem.'],
      ], 'Uniqueness is what makes factorisations useful.', 'Fundamental Theorem of Arithmetic'),
    ],
  },
  {
    id: 'fm-u3-3-2',
    title: 'Rationals and Irrationals',
    core: r`The **rational numbers** $\mathbb Q=\{p/q: p,q\in\mathbb Z,\ q\ne0\}$ allow division by any non-zero number. Every rational can be written in **lowest terms** ($\gcd(p,q)=1$, $q>0$) in exactly one way. In decimal, a number is rational exactly when its expansion **terminates or repeats**:

- $p/q$ in lowest terms terminates exactly when $q$ has no prime factors other than 2 and 5;
- otherwise it repeats, with a period of at most $q-1$ digits (long division has at most $q-1$ non-zero remainders);
- a repeating decimal is converted back by multiplying by a power of 10 and subtracting: if $x=0.\overline{27}$ then $100x-x=27$, so $x=27/99=3/11$.

An **irrational** number is a real number that is not rational: $\sqrt2$ (proof by contradiction, Topic 1.4), $\sqrt p$ for any prime $p$, $\log_2 3$, $\pi$ and $e$. The rationals are **dense**: between any two reals there is a rational. Yet they have **gaps**: the set $\{x\in\mathbb Q: x^2<2\}$ has no least upper bound in $\mathbb Q$.

Irrationals are approximated by rationals. The convergents of $\sqrt2$ are $1,\ \frac32,\ \frac75,\ \frac{17}{12},\ \frac{41}{29},\dots$, satisfying $p^2-2q^2=\pm1$, and they are the best approximations for their size of denominator.`,
    terms: [
      ['Rational number', r`A ratio $p/q$ of integers with $q\ne0$.`],
      ['Irrational number', 'A real number that is not rational.'],
      ['Lowest terms', r`$p/q$ with $\gcd(p,q)=1$ and $q>0$.`],
      ['Dense', 'Between any two reals there is a rational.'],
    ],
    math: [[r`0.\overline{27}=\frac{27}{99}=\frac3{11},\qquad p^2-2q^2=\pm1\ \text{for }\tfrac pq=\tfrac32,\tfrac75,\tfrac{17}{12},\dots`, 'A repeating decimal as a fraction; the convergents of √2.']],
    example: {
      title: 'A rational plus an irrational',
      q: r`Prove that if $r$ is rational and $x$ is irrational, then $r+x$ is irrational.`,
      a: r`Suppose $r+x=s$ is rational. Then $x=s-r$ is a difference of rationals, so it is rational: a contradiction. $\blacksquare$ (A sum of two irrationals can be rational: $\sqrt2+(-\sqrt2)=0$.)`,
    },
    pitfall: [r`$0.999\ldots$ is slightly less than 1.`, r`They are equal: $x=0.\overline9$ gives $10x-x=9$, so $x=1$. A real number can have two decimal expansions.`],
    extension: ['How irrational?', r`Some irrationals are well approximated by rationals and some badly. The golden ratio is the “most irrational” number: its continued fraction is all 1s, so its convergents improve as slowly as possible.`],
    checks: [
      { p: r`Write $0.\overline{27}=0.272727\ldots$ as a fraction in lowest terms. What is the numerator?`, hint: r`$100x-x=27$.`, num: 3, tol: 0, why: r`$27/99=3/11$.` },
      { p: r`Write $0.125$ as a fraction in lowest terms. What is the denominator?`, hint: r`$125/1000$.`, num: 8, tol: 0, why: r`$125/1000=1/8$.` },
    ],
    qs: [
      nq('application', r`Write $0.1\overline6=0.1666\ldots$ as a fraction in lowest terms. What is the denominator?`, 6, 0, r`$x=0.1\overline6$: $100x-10x=15$, $x=15/90=1/6$.`, 'Repeating decimals'),
      nq('application', r`For the convergent $17/12$ of $\sqrt2$, compute $|17^2-2\cdot12^2|$.`, 1, 0, r`$289-288=1$.`, 'Rational approximation'),
      nq('application', r`How many digits are in the repeating block of the decimal of $1/7$?`, 6, 0, r`$1/7=0.\overline{142857}$.`, 'Repeating decimals'),
      mc('concept', r`Which fraction has a terminating decimal expansion?`, [
        [r`$7/40$`, r`Correct: $40=2^3\cdot5$, so $7/40=0.175$.`],
        [r`$1/3$`, 'The denominator has the prime 3.'],
        [r`$5/12$`, 'In lowest terms the denominator has the prime 3.'],
        [r`$2/7$`, 'The denominator has the prime 7.'],
      ], 'Only the primes 2 and 5 divide powers of 10.', 'Terminating decimals', 1),
      mc('transfer', 'A computer stores numbers in binary. Which value cannot be stored exactly as a finite binary fraction?', [
        ['0.1', 'Correct: 1/10 has the prime 5 in its denominator, so its binary expansion repeats; this is why 0.1 + 0.2 ≠ 0.3 in floating point.'],
        ['0.5', '1/2 is exact in binary.'],
        ['0.25', '1/4 is exact in binary.'],
        ['0.375', '3/8 is exact in binary.'],
      ], 'In base 2, only denominators that are powers of 2 terminate.', 'Rationals in other bases'),
      mc('interpretation', r`The set $\{x\in\mathbb Q: x^2<2\}$ has no least upper bound in $\mathbb Q$. What does this say about the rationals?`, [
        ['They have gaps: a bounded set can fail to have a supremum among them', 'Correct: the would-be supremum √2 is missing.'],
        ['There are only finitely many rationals', 'There are infinitely many.'],
        ['The set has no upper bound at all', '2 is an upper bound.'],
        ['The rationals are not dense', 'They are dense, but still incomplete.'],
      ], 'Density is not completeness; the reals fill the gaps.', 'Incompleteness of ℚ'),
    ],
  },
  {
    id: 'fm-u3-3-3',
    title: 'The Real Line',
    core: r`The **real numbers** $\mathbb R$ are an ordered field (the usual algebra and order rules hold) with one extra property that the rationals lack:

**Completeness (least-upper-bound property).** Every non-empty set of reals that is bounded above has a **least upper bound**, or **supremum**, $\sup S$.

$M$ is an upper bound of $S$ if $s\le M$ for all $s\in S$; $\sup S$ is the smallest such $M$. It need not belong to $S$: $\sup\{1-\frac1n: n\ge1\}=1$, which is never reached. The **infimum** is defined similarly. Completeness is what makes calculus work: it guarantees $\sqrt2$ exists, that bounded monotone sequences converge, and the intermediate value theorem.

Two consequences used constantly:

- **Archimedean property:** for every real $x$ there is an integer $n>x$; so $1/n\to0$.
- **Nested intervals / bisection:** halving an interval that keeps a root inside pins the root down; after $k$ halvings of $[a,b]$ the root is known to within $(b-a)/2^k$.

The **absolute value** $|x|$ is the distance from 0, and $|x-a|$ the distance between $x$ and $a$. So $|x-a|<\delta$ is the open interval $(a-\delta,a+\delta)$. The **triangle inequality** $|x+y|\le|x|+|y|$ is the workhorse of analysis.`,
    terms: [
      ['Upper bound', r`$M$ with $s\le M$ for every $s\in S$.`],
      ['Supremum', 'The least upper bound.'],
      ['Completeness', 'Every non-empty set bounded above has a supremum.'],
      ['Triangle inequality', r`$|x+y|\le|x|+|y|$.`],
    ],
    math: [[r`|x-a|<\delta\iff a-\delta<x<a+\delta,\qquad |x+y|\le|x|+|y|`, 'Absolute value as distance, and the triangle inequality.']],
    example: {
      title: 'Finding a supremum',
      q: r`Find $\sup S$ for $S=\{x\in\mathbb R: x^2<5\}$ and prove it.`,
      a: r`$S=(-\sqrt5,\sqrt5)$. $\sqrt5$ is an upper bound. If $M<\sqrt5$ then some $x$ with $M<x<\sqrt5$ is in $S$, so $M$ is not an upper bound. Hence $\sup S=\sqrt5\approx2.2361$, not in $S$.`,
    },
    pitfall: ['Every bounded set has a maximum.', r`$(0,1)$ is bounded but has no largest element; its supremum 1 is not in the set. A maximum is a supremum that belongs to the set.`],
    extension: ['Constructing the reals', r`The reals can be built from the rationals, either as Dedekind cuts (splitting $\mathbb Q$ into a lower and upper part) or as equivalence classes of Cauchy sequences. Both give the same complete ordered field, unique up to isomorphism.`],
    checks: [
      { p: r`Find $\sup\{1-\tfrac1n: n=1,2,3,\dots\}$.`, hint: 'The terms approach a limit.', num: 1, tol: 0, why: r`The terms $0,\frac12,\frac23,\dots$ approach 1 but never reach it.` },
      { p: r`The set $\{x: |x-3|<2\}$ is an open interval. What is its length?`, hint: r`$(1,5)$.`, num: 4, tol: 0, why: r`$(3-2,3+2)=(1,5)$.` },
    ],
    qs: [
      nq('application', r`Find $\sup\{x\in\mathbb R: x^2<5\}$. (4 decimal places)`, 2.2361, 0.0001, r`$\sqrt5\approx2.2361$.`, 'Supremum'),
      nq('application', r`Bisection starts with $[1,2]$ containing $\sqrt2$. After 10 halvings, how wide is the interval known to contain it? (decimal, 6 places)`, 0.000977, 0.000001, r`$1/2^{10}=1/1024\approx0.000977$.`, 'Bisection'),
      nq('application', r`How many integers lie in the interval $(-2.5,\ 3.7)$?`, 6, 0, r`$-2,-1,0,1,2,3$.`, 'Intervals'),
      mc('concept', 'Which property does ℝ have that ℚ lacks?', [
        ['Every non-empty set bounded above has a least upper bound', 'Correct: completeness.'],
        ['Between any two numbers there is another', 'Both are dense.'],
        ['Addition is commutative', 'Both are fields.'],
        ['It is ordered', 'Both are ordered.'],
      ], 'Completeness is the defining extra property of ℝ.', 'Completeness', 1),
      mc('transfer', 'A root-finding program halves an interval each step. How many steps does it need to locate a root in [0, 1] to within 10⁻⁶?', [
        ['20', 'Correct: 2⁻²⁰ ≈ 9.5 × 10⁻⁷ < 10⁻⁶, while 2⁻¹⁹ ≈ 1.9 × 10⁻⁶ is too wide.'],
        ['6', 'Each step gains one binary digit, not one decimal digit.'],
        ['1,000,000', 'Halving is far faster than that.'],
        ['10', '2⁻¹⁰ ≈ 10⁻³ only.'],
      ], 'Each halving adds one binary digit of accuracy.', 'Bisection'),
      mc('interpretation', 'The intermediate value theorem says a continuous function negative at a and positive at b has a root between them. Why would it fail over ℚ?', [
        ['x² − 2 changes sign on [1, 2] but has no rational root: the gap at √2', 'Correct: completeness is what guarantees the root.'],
        ['It would not fail', 'Over ℚ it does fail.'],
        ['Polynomials are not continuous over ℚ', 'They are.'],
        ['ℚ has no negative numbers', 'It does.'],
      ], 'Calculus theorems rest on completeness.', 'Completeness'),
    ],
  },
  {
    id: 'fm-u3-3-4',
    title: 'Complex Numbers',
    core: r`The equation $x^2+1=0$ has no real solution. The **complex numbers** $\mathbb C=\{a+bi: a,b\in\mathbb R\}$ add a number $i$ with $i^2=-1$. Addition and multiplication follow algebra with $i^2=-1$: $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$. The **conjugate** of $z=a+bi$ is $\bar z=a-bi$, and $z\bar z=a^2+b^2$, which makes division possible: $\frac1z=\frac{\bar z}{|z|^2}$.

Geometrically $z=a+bi$ is the point $(a,b)$ of the **complex plane**. Its **modulus** $|z|=\sqrt{a^2+b^2}$ is the distance from 0 and its **argument** $\arg z$ is the angle from the positive real axis. In **polar form**, $z=r(\cos\theta+i\sin\theta)=re^{i\theta}$ (Euler’s formula). Multiplying multiplies moduli and **adds arguments**, so

$$\big(r e^{i\theta}\big)^n=r^ne^{in\theta}\qquad\text{(De Moivre).}$$

The equation $z^n=1$ has exactly $n$ solutions, the **$n$-th roots of unity** $e^{2\pi ik/n}$, evenly spaced on the unit circle. More generally the **Fundamental Theorem of Algebra** says every non-constant polynomial with complex coefficients has a complex root, so a degree-$n$ polynomial has exactly $n$ roots counted with multiplicity. Unlike $\mathbb R$, $\mathbb C$ cannot be ordered compatibly with its algebra.`,
    terms: [
      ['Imaginary unit', r`$i$ with $i^2=-1$.`],
      ['Modulus', r`$|a+bi|=\sqrt{a^2+b^2}$.`],
      ['Argument', 'The angle of z from the positive real axis.'],
      ['Roots of unity', r`The $n$ solutions $e^{2\pi ik/n}$ of $z^n=1$.`],
    ],
    math: [[r`e^{i\theta}=\cos\theta+i\sin\theta,\qquad (re^{i\theta})^n=r^ne^{in\theta}`, 'Euler’s formula and De Moivre’s theorem.']],
    example: {
      title: 'Powers by polar form',
      q: r`Compute $(1+i)^8$.`,
      a: r`$1+i=\sqrt2\,e^{i\pi/4}$, so $(1+i)^8=(\sqrt2)^8e^{2\pi i}=16$. Check: $(1+i)^2=2i$, $(2i)^4=16$.`,
    },
    pitfall: [r`$\sqrt{ab}=\sqrt a\sqrt b$ for all numbers.`, r`Not for negatives: $\sqrt{-1}\sqrt{-1}=i^2=-1$, but $\sqrt{(-1)(-1)}=1$. The rule holds for $a,b\ge0$.`],
    extension: ['Why engineers love ℂ', r`Alternating currents and waves are written as $Ae^{i\omega t}$: differentiation becomes multiplication by $i\omega$, and phase shifts become multiplication by a unit complex number.`],
    checks: [
      { p: r`Find $|3+4i|$.`, hint: r`$\sqrt{9+16}$.`, num: 5, tol: 0, why: r`$\sqrt{25}=5$.` },
      { p: r`Find the real part of $(3+4i)^2$.`, hint: r`$(a+bi)^2=a^2-b^2+2abi$.`, num: -7, tol: 0, why: r`$9-16=-7$ (and the imaginary part is 24).` },
    ],
    qs: [
      nq('application', r`Compute $(1+i)^8$.`, 16, 0, r`$(\sqrt2)^8e^{2\pi i}=16$.`, 'De Moivre'),
      nq('application', r`Find $\arg(1+i)$ in degrees.`, 45, 0, r`The point $(1,1)$ lies on the line at $45^\circ$.`, 'Argument'),
      nq('application', r`How many of the six 6th roots of unity have a positive real part?`, 3, 0, r`Angles $0^\circ, 60^\circ, 300^\circ$ have positive cosine; $90^\circ$ is not among them.`, 'Roots of unity'),
      mc('concept', 'What happens geometrically when you multiply a complex number by i?', [
        ['It rotates by 90° counter-clockwise about 0', 'Correct: i = e^{iπ/2} has modulus 1 and argument 90°.'],
        ['It reflects in the real axis', 'That is conjugation.'],
        ['It doubles the modulus', 'i has modulus 1.'],
        ['It moves one unit up', 'That is adding i.'],
      ], 'Multiplication adds arguments and multiplies moduli.', 'Polar form', 1),
      mc('transfer', 'A signal is modelled as A e^{iωt}. Shifting it by a phase φ corresponds to…', [
        ['Multiplying by e^{iφ}', 'Correct: a rotation in the complex plane.'],
        ['Adding φ to A', 'That changes the amplitude, not the phase.'],
        ['Squaring the signal', 'That doubles the frequency.'],
        ['Taking the conjugate', 'That reverses the rotation.'],
      ], 'Phases add like arguments.', 'Complex numbers in signals'),
      mc('interpretation', 'Why is there no ordering of ℂ that works like the ordering of ℝ?', [
        ['In an ordered field squares are non-negative, but i² = −1', 'Correct: either i > 0 or i < 0 would force i² > 0.'],
        ['Because ℂ is uncountable', 'ℝ is uncountable too.'],
        ['Because complex numbers have two parts', 'The plane can be ordered as a set (e.g. lexicographically), just not compatibly with multiplication.'],
        ['There is one', 'No ordering is compatible with the field operations.'],
      ], 'ℂ gains algebraic closure but loses order.', 'Properties of ℂ'),
    ],
  },
];

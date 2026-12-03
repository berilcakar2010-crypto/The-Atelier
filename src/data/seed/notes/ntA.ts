import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Number Theory Unit 1: divisibility and primes. */
export const ntA: NoteSpec[] = [
  {
    id: 'nt-u1-1-1',
    title: 'Division Algorithm',
    core: r`We say $a$ **divides** $b$, written $a\mid b$, if $b=ak$ for some integer $k$. Divisibility is transitive ($a\mid b$ and $b\mid c$ give $a\mid c$), and if $a$ divides $b$ and $c$ it divides every combination $bx+cy$.

The **division algorithm**: for any integer $a$ and positive integer $b$ there are unique integers $q$ (the quotient) and $r$ (the remainder) with

$$a=bq+r,\qquad 0\le r<b.$$

The proof takes $r$ to be the least non-negative number of the form $a-bq$ (well ordering). Two points matter in practice:

- the remainder is never negative, so for $a=-17$, $b=5$ we get $-17=5\cdot(-4)+3$, not $5\cdot(-3)-2$;
- $q=\lfloor a/b\rfloor$, the floor of the exact quotient.

Counting with the division algorithm: the number of multiples of $b$ in $1,\dots,N$ is $\lfloor N/b\rfloor$. Combining with inclusion–exclusion counts numbers divisible by $b$ or $c$: $\lfloor N/b\rfloor+\lfloor N/c\rfloor-\lfloor N/\operatorname{lcm}(b,c)\rfloor$. Writing numbers in base $b$ is repeated division: the remainders are the digits.`,
    terms: [
      [r`$a\mid b$`, r`$a$ divides $b$: $b=ak$ for an integer $k$.`],
      ['Quotient and remainder', r`The unique $q,r$ with $a=bq+r$ and $0\le r<b$.`],
      ['Floor', r`$\lfloor x\rfloor$, the greatest integer at most $x$.`],
      ['Linear combination', r`$bx+cy$ with integers $x,y$.`],
    ],
    math: [[r`a=bq+r,\ 0\le r<b,\qquad q=\lfloor a/b\rfloor,\qquad \#\{1\le n\le N: b\mid n\}=\lfloor N/b\rfloor`, 'The division algorithm and counting multiples.']],
    example: {
      title: 'Writing 2026 in base 7',
      q: r`Write $2026$ in base 7.`,
      a: r`$2026=7\cdot289+3$, $289=7\cdot41+2$, $41=7\cdot5+6$, $5=7\cdot0+5$. Reading the remainders from the last: $2026=(5623)_7$. Check: $5\cdot343+6\cdot49+2\cdot7+3=1715+294+14+3=2026$.`,
    },
    pitfall: [r`“The remainder of $-17$ on division by 5 is $-2$.”`, r`Remainders are required to satisfy $0\le r<b$: $-17=5\cdot(-4)+3$, so the remainder is 3. Many programming languages’ \% operator returns $-2$ here, which is a common source of bugs.`],
    extension: ['Check digits', 'Bar codes and ISBNs add a digit chosen so that a weighted sum has remainder 0; a single mistyped digit changes the remainder and is caught.'],
    checks: [
      { p: r`Divide $100$ by $7$: $100=7q+r$. What is $q$?`, hint: r`$\lfloor 100/7\rfloor$.`, num: 14, tol: 0, why: r`$7\cdot14=98$.` },
      { p: 'With the same division, what is the remainder r?', hint: '100 − 98.', num: 2, tol: 0, why: r`$100-98=2$.` },
    ],
    qs: [
      nq('application', r`Write $-17=5q+r$ with $0\le r<5$. What is $r$?`, 3, 0, r`$-17=5\cdot(-4)+3$.`, 'Negative dividends'),
      nq('application', r`How many multiples of 7 are there from 1 to 1000?`, 142, 0, r`$\lfloor1000/7\rfloor=142$.`, 'Counting multiples'),
      nq('application', r`How many integers from 1 to 100 are divisible by 3 or by 5?`, 47, 0, r`$33+20-6=47$ (subtracting the 6 multiples of 15).`, 'Inclusion–exclusion'),
      mc('concept', r`If $d\mid a$ and $d\mid b$, which number must $d$ also divide?`, [
        [r`$3a-5b$`, 'Correct: d divides every integer combination.'],
        [r`$a/b$`, 'a/b need not be an integer.'],
        [r`$a+1$`, 'Adding 1 breaks divisibility.'],
        [r`$\gcd(a,b)+1$`, 'Adding 1 breaks divisibility.'],
      ], r`$a=dk$, $b=dm$ give $3a-5b=d(3k-5m)$.`, 'Divisibility', 1),
      mc('transfer', 'A program computes (−17) % 5 and gets −2. How should it compute the mathematical remainder?', [
        ['((−17 % 5) + 5) % 5, which gives 3', 'Correct: shift into the range 0..4.'],
        ['abs(−17) % 5, which gives 2', '17 has remainder 2, but −17 has remainder 3.'],
        ['−(17 % 5), which gives −2', 'That is the truncated remainder again.'],
        ['17 % −5', 'The sign of the divisor does not fix it.'],
      ], r`The mathematical remainder lies in $0\le r<b$.`, 'Division algorithm'),
      mc('interpretation', 'The division algorithm says q and r are unique. What does uniqueness buy us?', [
        ['“The remainder of a mod b” is a well-defined number, so we can compare remainders', 'Correct.'],
        ['Every number is prime', 'Unrelated.'],
        ['q is always positive', 'q is negative for negative a.'],
        ['r is always 0', 'Only when b divides a.'],
      ], 'Uniqueness is what makes remainders usable as labels.', 'Uniqueness'),
    ],
  },
  {
    id: 'nt-u1-1-2',
    title: 'GCD and Euclid’s Algorithm',
    core: r`The **greatest common divisor** $\gcd(a,b)$ is the largest integer dividing both. The **Euclidean algorithm** finds it by repeated division: since $\gcd(a,b)=\gcd(b,r)$ when $a=bq+r$, replace $(a,b)$ by $(b,r)$ until the remainder is 0; the last nonzero remainder is the gcd.

$$1071=2\cdot462+147,\quad 462=3\cdot147+21,\quad 147=7\cdot21+0,\qquad \gcd=21.$$

**Bézout’s identity**: there are integers $x,y$ with $ax+by=\gcd(a,b)$. Run the algorithm backwards (the **extended Euclidean algorithm**): $21=462-3\cdot147=462-3(1071-2\cdot462)=7\cdot462-3\cdot1071$. Consequences:

- $\gcd(a,b)$ is the smallest positive integer combination of $a$ and $b$;
- $a$ and $b$ are **coprime** exactly when $ax+by=1$ is solvable;
- **Euclid’s lemma**: if $p$ is prime and $p\mid ab$ then $p\mid a$ or $p\mid b$.

The **least common multiple** satisfies $\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab$. The algorithm is fast: the number of steps is at most about five times the number of decimal digits of the smaller number (Lamé), with consecutive Fibonacci numbers as the worst case. A neat identity: $\gcd(2^m-1,2^n-1)=2^{\gcd(m,n)}-1$.`,
    terms: [
      ['gcd', 'The greatest common divisor.'],
      ['Euclidean algorithm', r`Repeatedly replace $(a,b)$ by $(b,a\bmod b)$.`],
      ['Bézout’s identity', r`$ax+by=\gcd(a,b)$ has integer solutions.`],
      ['Coprime', r`$\gcd(a,b)=1$.`],
    ],
    math: [[r`\gcd(a,b)=\gcd(b,\,a\bmod b),\qquad ax+by=\gcd(a,b),\qquad \gcd(a,b)\operatorname{lcm}(a,b)=ab`, 'The Euclidean step, Bézout’s identity and the gcd–lcm product.']],
    example: {
      title: 'An inverse from Bézout',
      q: r`Find integers $x,y$ with $17x+5y=1$.`,
      a: r`$17=3\cdot5+2$, $5=2\cdot2+1$. Back-substitute: $1=5-2\cdot2=5-2(17-3\cdot5)=7\cdot5-2\cdot17$. So $x=-2$, $y=7$; adding 5 to $x$ and subtracting 17 from $y$ gives the solution $x=3$, $y=-10$.`,
    },
    pitfall: [r`“$\gcd(a,b)\cdot\operatorname{lcm}(a,b)=abc$ works for three numbers too.”`, r`The product formula is for two numbers. For $2,4,8$: $\gcd=2$, $\operatorname{lcm}=8$, product 16, but $2\cdot4\cdot8=64$.`],
    extension: ['Fast enough for cryptography', 'The extended Euclidean algorithm computes RSA private keys from public ones in microseconds, even for numbers with hundreds of digits.'],
    checks: [
      { p: r`Find $\gcd(1071,462)$.`, hint: 'Run the algorithm.', num: 21, tol: 0, why: r`$1071\to462\to147\to21\to0$.` },
      { p: r`How many division steps does the Euclidean algorithm take on $(1071,462)$, counting the one with remainder 0?`, hint: 'Count the lines above.', num: 3, tol: 0, why: 'Three divisions.' },
    ],
    qs: [
      nq('application', r`Find $\operatorname{lcm}(21,6)$.`, 42, 0, r`$21\cdot6/\gcd(21,6)=126/3=42$.`, 'lcm'),
      nq('application', r`Find the solution of $17x+5y=1$ with $0\le x<5$. What is $x$?`, 3, 0, r`$17\cdot3=51=10\cdot5+1$, so $y=-10$.`, 'Bézout’s identity'),
      nq('application', r`Find $\gcd(2^{12}-1,\,2^{18}-1)$.`, 63, 0, r`$2^{\gcd(12,18)}-1=2^6-1=63$.`, 'gcd identities'),
      mc('concept', r`$\gcd(a,b)=6$. Which equation must have an integer solution?`, [
        [r`$ax+by=18$`, 'Correct: 18 is a multiple of 6.'],
        [r`$ax+by=3$`, 'Every combination is a multiple of 6.'],
        [r`$ax+by=1$`, 'Only if a and b are coprime.'],
        [r`$ax+by=10$`, '10 is not a multiple of 6.'],
      ], r`The values of $ax+by$ are exactly the multiples of $\gcd(a,b)$.`, 'Bézout’s identity', 1),
      mc('transfer', 'Tiles of 1071 mm and 462 mm are laid in two rows. What is the shortest positive offset in mm you can make between the row ends by combining whole tiles?', [
        ['21 mm, the gcd', 'Correct: Bézout says the smallest positive combination is the gcd.'],
        ['462 mm', 'Combinations can be much smaller.'],
        ['1 mm', 'Every combination is a multiple of 21.'],
        ['609 mm', 'That is 1071 − 462, a combination but not the smallest.'],
      ], 'Smallest positive integer combination = gcd.', 'Bézout’s identity'),
      mc('interpretation', r`A run of the extended algorithm outputs $7\cdot462-3\cdot1071=21$. What does it tell you?`, [
        [r`$\gcd(1071,462)=21$ and one pair of Bézout coefficients is $(-3,7)$`, 'Correct.'],
        ['21 is prime', '21 = 3 · 7.'],
        ['1071 and 462 are coprime', 'Their gcd is 21.'],
        ['The coefficients are unique', 'Adding multiples of (462/21, −1071/21) gives others.'],
      ], 'Bézout coefficients exist but are not unique.', 'Extended Euclid'),
    ],
  },
  {
    id: 'nt-u1-1-3',
    title: 'Fundamental Theorem of Arithmetic',
    core: r`A **prime** is an integer $p>1$ whose only positive divisors are 1 and $p$. The **fundamental theorem of arithmetic**: every integer $n>1$ is a product of primes, uniquely apart from the order,

$$n=p_1^{a_1}p_2^{a_2}\cdots p_k^{a_k}.$$

Existence comes from strong induction; uniqueness from Euclid’s lemma. Factorisations answer many questions at once:

- $d\mid n$ exactly when every exponent of $d$ is at most the matching exponent of $n$;
- the **number of divisors** is $\tau(n)=(a_1+1)\cdots(a_k+1)$;
- the **sum of divisors** is $\sigma(n)=\prod\frac{p_i^{a_i+1}-1}{p_i-1}$;
- $\gcd$ takes the smaller exponent of each prime, $\operatorname{lcm}$ the larger.

**Legendre’s formula** gives the exponent of $p$ in $n!$: $\lfloor n/p\rfloor+\lfloor n/p^2\rfloor+\lfloor n/p^3\rfloor+\cdots$. The number of trailing zeros of $n!$ is the exponent of 5 (there are more 2s than 5s).

To find factors, trial division needs only primes up to $\sqrt n$: a composite $n$ has a prime factor at most $\sqrt n$. Mersenne numbers $2^p-1$ can be composite even for prime $p$: $2^{11}-1=2047=23\cdot89$.`,
    terms: [
      ['Prime', 'An integer greater than 1 with no divisors except 1 and itself.'],
      ['Prime factorisation', 'Writing n as a product of prime powers.'],
      [r`$\tau(n)$`, 'The number of positive divisors.'],
      [r`$\sigma(n)$`, 'The sum of positive divisors.'],
    ],
    math: [[r`n=\prod p_i^{a_i},\qquad \tau(n)=\prod(a_i+1),\qquad v_p(n!)=\sum_{k\ge1}\Big\lfloor\frac n{p^k}\Big\rfloor`, 'Unique factorisation, the divisor count and Legendre’s formula.']],
    example: {
      title: 'Divisors of 360',
      q: r`How many divisors does $360$ have, and what is their sum?`,
      a: r`$360=2^3\cdot3^2\cdot5$. $\tau=4\cdot3\cdot2=24$. $\sigma=(1+2+4+8)(1+3+9)(1+5)=15\cdot13\cdot6=1170$.`,
    },
    pitfall: ['“1 is prime: it has no divisors but 1 and itself.”', r`By convention 1 is not prime; otherwise factorisation would not be unique ($6=2\cdot3=1\cdot2\cdot3$).`],
    extension: ['Why factoring matters', 'Multiplying two 300-digit primes is instant, but no known classical method factors their product in a practical time; RSA security rests on that gap.'],
    checks: [
      { p: r`How many positive divisors does $720=2^4\cdot3^2\cdot5$ have?`, hint: 'Add 1 to each exponent and multiply.', num: 30, tol: 0, why: r`$5\cdot3\cdot2=30$.` },
      { p: r`What is the exponent of 2 in $100!$?`, hint: 'Legendre’s formula.', num: 97, tol: 0, why: r`$50+25+12+6+3+1=97$.` },
    ],
    qs: [
      nq('application', r`How many trailing zeros does $100!$ have?`, 24, 0, r`Exponent of 5: $20+4=24$.`, 'Legendre’s formula'),
      nq('application', r`What is the smallest prime factor of $2^{11}-1=2047$?`, 23, 0, r`$2047=23\cdot89$.`, 'Trial division'),
      nq('application', r`What is $\sigma(28)$, the sum of the divisors of 28?`, 56, 0, r`$(1+2+4)(1+7)=56=2\cdot28$: 28 is perfect.`, 'Sum of divisors'),
      mc('concept', 'Why is it enough to test prime divisors up to √n to decide whether n is prime?', [
        ['If n = ab with 1 < a ≤ b, then a ≤ √n, and a has a prime factor at most a', 'Correct.'],
        ['Because primes are rare', 'Rarity is not the reason.'],
        ['Because √n is always prime', 'It usually is not even an integer.'],
        ['It is not enough', 'It is enough.'],
      ], 'The smaller factor of a composite is at most √n.', 'Trial division', 1),
      mc('transfer', 'Two gears have 360 and 84 teeth. Using factorisations, after how many teeth do they realign?', [
        [r`$2^3\cdot3^2\cdot5\cdot7=2520$`, 'Correct: the lcm takes the larger exponents.'],
        [r`$2^2\cdot3=12$`, 'That is the gcd.'],
        [r`$360\cdot84=30240$`, 'That counts the gcd twice over.'],
        ['444', 'That is the sum.'],
      ], r`$360=2^3 3^2 5$, $84=2^2\cdot3\cdot7$.`, 'lcm from factorisations'),
      mc('interpretation', r`Someone claims $n$ has exactly 9 divisors. What can you conclude about its factorisation?`, [
        [r`$n=p^8$ or $n=p^2q^2$ for distinct primes $p,q$`, 'Correct: 9 = 9 or 3 · 3.'],
        [r`$n$ is prime`, 'Primes have 2 divisors.'],
        [r`$n=9$`, '9 has 3 divisors.'],
        [r`$n$ is a cube`, 'Cubes p³ have 4 divisors.'],
      ], r`$\tau(n)=\prod(a_i+1)=9$.`, 'Counting divisors'),
    ],
  },
  {
    id: 'nt-u1-1-4',
    title: 'Distribution of Primes',
    core: r`**Euclid’s theorem**: there are infinitely many primes. If $p_1,\dots,p_k$ were all of them, $N=p_1\cdots p_k+1$ would have a prime factor not on the list.

The primes thin out, but slowly. Let $\pi(x)$ count the primes up to $x$. The **prime number theorem** (proved in 1896 by Hadamard and de la Vallée Poussin) says

$$\pi(x)\sim\frac{x}{\ln x},$$

so near $x$ about one number in $\ln x$ is prime. The logarithmic integral $\operatorname{li}(x)=\int_2^x dt/\ln t$ is a much better approximation. Values: $\pi(100)=25$, $\pi(1000)=168$, $\pi(10^6)=78498$.

Patterns and open problems:

- **gaps** can be as long as we like: $n!+2,\dots,n!+n$ are all composite;
- **Bertrand’s postulate**: there is always a prime between $n$ and $2n$;
- **Dirichlet’s theorem**: if $\gcd(a,m)=1$ there are infinitely many primes $\equiv a\pmod m$, and they share the primes evenly in the limit;
- unproved: the **twin prime conjecture** (infinitely many $p$ with $p+2$ prime) and **Goldbach’s conjecture** (every even number above 2 is a sum of two primes), which has been checked by computer far beyond any practical range.`,
    terms: [
      [r`$\pi(x)$`, r`The number of primes at most $x$.`],
      ['Prime number theorem', r`$\pi(x)\sim x/\ln x$.`],
      ['Twin primes', r`Primes $p$ and $p+2$.`],
      ['Goldbach’s conjecture', 'Every even number above 2 is a sum of two primes (unproved).'],
    ],
    math: [[r`\pi(x)\sim\frac x{\ln x},\qquad \operatorname{li}(x)=\int_2^x\frac{dt}{\ln t},\qquad n!+2,\ n!+3,\ \dots,\ n!+n\ \text{composite}`, 'The prime number theorem, the logarithmic integral, and arbitrarily long gaps.']],
    example: {
      title: 'How good is x/ln x?',
      q: r`Compare $\pi(1000)=168$ with $1000/\ln1000$.`,
      a: r`$1000/6.908\approx144.8$, about 14% too low. The ratio $\pi(x)/(x/\ln x)$ tends to 1, but slowly: it is about 1.16 at $x=1000$ and 1.08 at $x=10^6$.`,
    },
    pitfall: [r`“$p_1p_2\cdots p_k+1$ is always prime.”`, r`It only has a prime factor outside the list: $2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031=59\cdot509$.`],
    extension: ['The Riemann hypothesis', 'How closely π(x) follows li(x) is controlled by the zeros of the Riemann zeta function; the Riemann hypothesis would give the best possible error bound.'],
    checks: [
      { p: r`What is $\pi(100)$?`, hint: 'Count the primes up to 100.', num: 25, tol: 0, why: '2, 3, 5, …, 97: 25 primes.' },
      { p: r`How many primes lie between 100 and 200?`, hint: r`$\pi(200)-\pi(100)$, with $\pi(200)=46$.`, num: 21, tol: 0, why: r`$46-25=21$.` },
    ],
    qs: [
      nq('application', 'How many twin prime pairs (p, p + 2) are there with p + 2 < 100?', 8, 0, '(3,5), (5,7), (11,13), (17,19), (29,31), (41,43), (59,61), (71,73).', 'Twin primes'),
      nq('application', 'What is the largest gap between consecutive primes below 100?', 8, 0, 'From 89 to 97.', 'Prime gaps'),
      nq('application', r`In how many ways is $100=p+q$ with primes $p\le q$?`, 6, 0, r`$3+97$, $11+89$, $17+83$, $29+71$, $41+59$, $47+53$.`, 'Goldbach partitions'),
      mc('concept', 'What does the prime number theorem say about the 1,000,000th prime?', [
        ['It is roughly n ln n ≈ 13.8 million (the true value is about 15.5 million)', 'Correct: inverting π(x) ≈ x/ln x gives p_n ≈ n ln n.'],
        ['It is about 1,000,000', 'Primes thin out.'],
        ['It is about 10¹²', 'Far too large.'],
        ['The theorem says nothing about it', 'Inverting it estimates p_n.'],
      ], r`$p_n\sim n\ln n$.`, 'Prime number theorem', 1),
      mc('transfer', 'A password generator needs a random 1024-bit prime. Roughly how many random odd 1024-bit numbers must it test?', [
        ['About ln(2¹⁰²⁴)/2 ≈ 355', 'Correct: density about 1/ln x, doubled by skipping even numbers.'],
        ['About 2', 'Primes are much rarer than that.'],
        ['About 2¹⁰²⁴', 'Primes are far more common than that.'],
        ['Primes that large are not known', 'They are found routinely.'],
      ], r`$\ln2^{1024}=1024\ln2\approx710$.`, 'Density of primes'),
      mc('interpretation', 'A computer checks Goldbach’s conjecture up to 4 × 10¹⁸ and finds no counterexample. What has been shown?', [
        ['Every even number up to that bound is a sum of two primes; the conjecture itself remains unproved', 'Correct.'],
        ['Goldbach’s conjecture is proved', 'Checking cases does not prove a statement about all integers.'],
        ['There is a counterexample just above the bound', 'Nothing suggests that.'],
        ['The twin prime conjecture is proved', 'A different problem.'],
      ], 'Evidence is not proof.', 'Open problems'),
    ],
  },
];

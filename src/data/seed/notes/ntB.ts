import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Number Theory Unit 2: congruences. */
export const ntB: NoteSpec[] = [
  {
    id: 'nt-u2-2-1',
    title: 'Modular Arithmetic',
    core: r`We write $a\equiv b\pmod n$ (“$a$ is congruent to $b$ modulo $n$”) when $n\mid a-b$, that is, when $a$ and $b$ leave the same remainder on division by $n$. Congruence is an equivalence relation, and it respects arithmetic: if $a\equiv b$ and $c\equiv d$ then

$$a+c\equiv b+d,\qquad ac\equiv bd,\qquad a^k\equiv b^k\pmod n.$$

So we may reduce at every step. To compute a large power use **repeated squaring**: $3^{20}=((3^5)^2)^2$, or in general square and multiply along the binary digits of the exponent, which needs only about $2\log_2 k$ multiplications.

Divisibility tests are congruences in disguise. Since $10\equiv1\pmod9$, a number is congruent to its digit sum mod 9 (and mod 3). Since $10\equiv-1\pmod{11}$, it is congruent to its alternating digit sum mod 11.

Division is the one operation that needs care: $ac\equiv bc$ lets you cancel $c$ only when $\gcd(c,n)=1$. For example $2\cdot3\equiv2\cdot8\pmod{10}$ but $3\not\equiv8$.`,
    terms: [
      ['Congruence', r`$a\equiv b\pmod n$ when $n\mid a-b$.`],
      ['Residue', r`A remainder $0,1,\dots,n-1$ representing a class.`],
      ['Repeated squaring', 'Computing powers by squaring and multiplying along the binary digits of the exponent.'],
      ['Casting out nines', 'A number is congruent to its digit sum mod 9.'],
    ],
    math: [[r`a\equiv b,\ c\equiv d\ (\mathrm{mod}\ n)\Rightarrow a+c\equiv b+d,\ ac\equiv bd;\qquad 10\equiv1\ (\mathrm{mod}\ 9),\ 10\equiv-1\ (\mathrm{mod}\ 11)`, 'Congruences respect sums and products; the digit tests for 9 and 11.']],
    example: {
      title: 'A power by repeated squaring',
      q: r`Find $5^{13}\bmod 7$.`,
      a: r`$5^2=25\equiv4$, $5^4\equiv16\equiv2$, $5^8\equiv4$. Since $13=8+4+1$, $5^{13}\equiv4\cdot2\cdot5=40\equiv5\pmod7$.`,
    },
    pitfall: [r`“$2x\equiv2y\pmod{10}$ gives $x\equiv y\pmod{10}$.”`, r`Cancelling 2 is not allowed because $\gcd(2,10)=2$. The correct conclusion is $x\equiv y\pmod5$.`],
    extension: ['Calendars', 'The day of the week of any date is a computation mod 7; Zeller’s congruence packages it into one formula.'],
    checks: [
      { p: r`Find $2^{10}\bmod 11$.`, hint: r`$2^5=32\equiv-1$.`, num: 1, tol: 0, why: r`$(-1)^2=1$.` },
      { p: r`Find $17\cdot23\bmod 7$.`, hint: 'Reduce each factor first.', num: 6, tol: 0, why: r`$17\equiv3$, $23\equiv2$, $3\cdot2=6$.` },
    ],
    qs: [
      nq('application', r`Find $7^{100}\bmod 5$.`, 1, 0, r`$7\equiv2$, $2^4=16\equiv1$, $100=4\cdot25$.`, 'Powers mod n'),
      nq('application', r`What number do the last two digits of $3^{20}$ form?`, 1, 0, r`$3^{20}\bmod100$: $3^5=243\equiv43$, $43^2=1849\equiv49$, $49^2=2401\equiv1$. So $3^{20}\equiv1$ and the last two digits are 01.`, 'Repeated squaring'),
      nq('application', r`Find $123456789\bmod 9$.`, 0, 0, r`Digit sum $45\equiv0\pmod9$.`, 'Casting out nines'),
      mc('concept', r`Which statement is always true?`, [
        [r`If $a\equiv b\pmod n$ then $a^2\equiv b^2\pmod n$`, 'Correct: congruences respect products.'],
        [r`If $a^2\equiv b^2\pmod n$ then $a\equiv b\pmod n$`, r`$1^2\equiv4^2\pmod5$ but $1\not\equiv4$.`],
        [r`If $ac\equiv bc\pmod n$ then $a\equiv b\pmod n$`, 'Only when gcd(c, n) = 1.'],
        [r`If $a\equiv b\pmod n$ then $2^a\equiv2^b\pmod n$`, r`$1\equiv4\pmod3$ but $2\not\equiv16\equiv1$.`],
      ], 'Congruences respect +, − and ×, but not cancellation or exponents.', 'Congruence rules', 1),
      mc('transfer', 'A shop till checks totals by casting out nines. Which error does it miss?', [
        ['Swapping two digits, such as 2,736 typed as 2,376', 'Correct: the digit sum is unchanged.'],
        ['Typing one digit 1 too high', 'The digit sum changes by 1.'],
        ['Dropping a 5', 'The digit sum changes by 5.'],
        ['Adding an extra 1', 'The digit sum changes by 1.'],
      ], 'Transpositions keep the digit sum; that is why ISBNs use weights.', 'Divisibility tests'),
      mc('interpretation', r`A computer reports $a\bmod 12=5$ and $b\bmod12=9$. What can you say about $ab\bmod12$?`, [
        ['It is 9, since 5 · 9 = 45 ≡ 9', 'Correct: reduce the product of the residues.'],
        ['It cannot be determined without a and b', 'Products respect congruence.'],
        ['It is 45', 'Reduce mod 12.'],
        ['It is 14', 'That is the sum of the residues.'],
      ], 'Only residues matter.', 'Modular products'),
    ],
  },
  {
    id: 'nt-u2-2-2',
    title: 'Linear Congruences',
    core: r`A **linear congruence** is $ax\equiv b\pmod n$. Let $d=\gcd(a,n)$.

- If $d\nmid b$ there is **no** solution.
- If $d\mid b$ there are exactly $d$ solutions modulo $n$. Divide through by $d$ to get $\frac ad x\equiv\frac bd\pmod{\frac nd}$, which has one solution $x_0$; the solutions mod $n$ are $x_0,\ x_0+\frac nd,\ \dots,\ x_0+(d-1)\frac nd$.

When $\gcd(a,n)=1$, $a$ has a **modular inverse** $a^{-1}$ with $aa^{-1}\equiv1$, found from Bézout’s identity $ax+ny=1$, and the unique solution is $x\equiv a^{-1}b$.

Example: $4x\equiv8\pmod{12}$. Here $d=4\mid8$, so there are 4 solutions. Dividing gives $x\equiv2\pmod3$, so $x\in\{2,5,8,11\}$ mod 12.

The **affine cipher** $x\mapsto ax+b\pmod{26}$ encrypts letters; it can be decrypted only when $\gcd(a,26)=1$, using $a^{-1}\bmod26$.`,
    terms: [
      ['Linear congruence', r`$ax\equiv b\pmod n$.`],
      ['Modular inverse', r`$a^{-1}$ with $aa^{-1}\equiv1\pmod n$.`],
      ['Solvability', r`$ax\equiv b$ is solvable iff $\gcd(a,n)\mid b$.`],
      ['Affine cipher', r`Encryption $x\mapsto ax+b\pmod{26}$.`],
    ],
    math: [[r`ax\equiv b\ (\mathrm{mod}\ n)\ \text{solvable}\iff d=\gcd(a,n)\mid b,\ \text{and then it has } d \text{ solutions mod } n`, 'When a linear congruence is solvable, and how many solutions it has.']],
    example: {
      title: 'Inverting 7 mod 40',
      q: r`Solve $7x\equiv3\pmod{40}$.`,
      a: r`Bézout: $40=5\cdot7+5$, $7=1\cdot5+2$, $5=2\cdot2+1$; back-substitution gives $1=3\cdot40-17\cdot7$, so $7^{-1}\equiv-17\equiv23$. Then $x\equiv23\cdot3=69\equiv29\pmod{40}$. Check: $7\cdot29=203=5\cdot40+3$.`,
    },
    pitfall: [r`“$6x\equiv9\pmod{15}$ has no solution because 6 has no inverse mod 15.”`, r`No inverse means not a unique solution, not no solution. $\gcd(6,15)=3$ divides 9, so there are 3 solutions: $x\equiv4,9,14\pmod{15}$.`],
    extension: ['Hashing', 'Hash tables often store key k in slot ak + b mod m; choosing a coprime to m makes the map a bijection, so keys spread over every slot.'],
    checks: [
      { p: r`Solve $3x\equiv4\pmod7$ with $0\le x<7$.`, hint: r`$3^{-1}\equiv5$.`, num: 6, tol: 0, why: r`$3\cdot6=18\equiv4$.` },
      { p: r`How many solutions modulo 12 does $4x\equiv8\pmod{12}$ have?`, hint: r`$\gcd(4,12)$.`, num: 4, tol: 0, why: r`$d=4$ divides 8: four solutions.` },
    ],
    qs: [
      nq('application', r`Find the inverse of $11$ modulo $26$ (from 1 to 25).`, 19, 0, r`$11\cdot19=209=8\cdot26+1$.`, 'Modular inverse'),
      nq('application', r`How many solutions modulo 15 does $6x\equiv9\pmod{15}$ have?`, 3, 0, r`$\gcd(6,15)=3$ divides 9.`, 'Counting solutions'),
      nq('application', r`Find the smallest positive $x$ with $7x\equiv1\pmod{40}$.`, 23, 0, r`$7\cdot23=161=4\cdot40+1$.`, 'Modular inverse'),
      mc('concept', r`Which congruence has no solution?`, [
        [r`$6x\equiv4\pmod{9}$`, r`Correct: $\gcd(6,9)=3$ does not divide 4.`],
        [r`$4x\equiv6\pmod{10}$`, r`$\gcd(4,10)=2$ divides 6, so $x\equiv4,9$.`],
        [r`$5x\equiv3\pmod{7}$`, '5 is invertible mod 7.'],
        [r`$9x\equiv3\pmod{12}$`, 'gcd 3 divides 3.'],
      ], r`Solvable iff $\gcd(a,n)\mid b$.`, 'Solvability', 1),
      mc('transfer', 'An affine cipher uses x ↦ 13x + 5 (mod 26). Why is it a bad key?', [
        ['gcd(13, 26) = 13, so different letters encrypt to the same letter and decryption is impossible', 'Correct.'],
        ['13 is prime', 'Primality of a is not the issue; coprimality with 26 is.'],
        ['5 is too small', 'b can be anything.'],
        ['It is a fine key', 'Every letter encrypts to one of just two letters, since 13x is 0 or 13 mod 26.'],
      ], 'The multiplier must be invertible mod 26.', 'Affine cipher'),
      mc('interpretation', r`A solver finds that $ax\equiv b\pmod n$ has exactly 6 solutions mod $n$. What must be true?`, [
        [r`$\gcd(a,n)=6$ and $6\mid b$`, 'Correct.'],
        [r`$n=6$`, 'n can be any multiple of 6.'],
        [r`$a$ is invertible mod $n$`, 'Then there would be exactly one solution.'],
        [r`$b=6$`, 'b only needs to be divisible by the gcd.'],
      ], 'The number of solutions is the gcd.', 'Counting solutions'),
    ],
  },
  {
    id: 'nt-u2-2-3',
    title: 'Chinese Remainder Theorem',
    core: r`**Chinese remainder theorem (CRT)**: if $n_1,\dots,n_k$ are pairwise coprime, the system

$$x\equiv a_1\pmod{n_1},\quad\dots,\quad x\equiv a_k\pmod{n_k}$$

has exactly one solution modulo $N=n_1n_2\cdots n_k$. Equivalently, $\mathbb Z_N\cong\mathbb Z_{n_1}\times\cdots\times\mathbb Z_{n_k}$ as rings.

**Construction**: with $N_i=N/n_i$ and $M_i\equiv N_i^{-1}\pmod{n_i}$, the solution is $x=\sum a_iN_iM_i\bmod N$. For small systems, **sieving** is quicker: list numbers $\equiv a_1$ and test the next condition.

Example: $x\equiv2\pmod3$, $x\equiv3\pmod5$. Numbers $\equiv3\pmod5$: $3,8,13$; $8\equiv2\pmod3$. So $x\equiv8\pmod{15}$.

Consequences:

- a polynomial congruence mod $N$ splits into congruences mod the prime-power factors; the solution counts multiply. $x^2\equiv1\pmod{15}$ has $2\cdot2=4$ solutions: $1,4,11,14$;
- $\varphi$ is multiplicative: $\varphi(mn)=\varphi(m)\varphi(n)$ for coprime $m,n$;
- computations mod a large $N$ can be split into smaller moduli and recombined, which speeds up RSA decryption.

If the moduli are not coprime, the system is solvable exactly when the conditions agree modulo the gcds.`,
    terms: [
      ['Chinese remainder theorem', 'A system with pairwise coprime moduli has a unique solution modulo their product.'],
      ['Pairwise coprime', 'Every two of the numbers are coprime.'],
      ['Sieving', 'Testing the members of one residue class against the next condition.'],
      ['Multiplicative', r`$f(mn)=f(m)f(n)$ for coprime $m,n$.`],
    ],
    math: [[r`x=\sum_i a_iN_iM_i\ (\mathrm{mod}\ N),\quad N_i=\frac N{n_i},\ M_i\equiv N_i^{-1}\ (\mathrm{mod}\ n_i);\qquad \mathbb Z_N\cong\prod\mathbb Z_{n_i}`, 'The CRT formula and the ring isomorphism.']],
    example: {
      title: 'A classic puzzle',
      q: r`A number leaves remainder 2 when divided by 3, 3 when divided by 5 and 2 when divided by 7. Find the least positive one.`,
      a: r`From $x\equiv8\pmod{15}$, try $8,23,38,\dots$; $23=3\cdot7+2$. So $x=23$, unique modulo 105.`,
    },
    pitfall: [r`“$x\equiv1\pmod4$ and $x\equiv2\pmod6$ has a solution by CRT.”`, r`4 and 6 are not coprime. Mod 2 the conditions say $x$ odd and $x$ even: no solution.`],
    extension: ['Secret sharing', 'Splitting a secret into remainders modulo several coprime numbers lets any group holding enough remainders rebuild it with CRT.'],
    checks: [
      { p: r`Solve $x\equiv2\pmod3$, $x\equiv3\pmod5$ with $0\le x<15$.`, hint: 'Sieve 3, 8, 13.', num: 8, tol: 0, why: r`$8\equiv2\pmod3$.` },
      { p: r`The solution is unique modulo which number?`, hint: 'Multiply the moduli.', num: 15, tol: 0, why: r`$3\cdot5=15$.` },
    ],
    qs: [
      nq('application', r`Find the least positive $x$ with $x\equiv2\pmod3$, $x\equiv3\pmod5$, $x\equiv2\pmod7$.`, 23, 0, r`Sieve $8,23$: $23\equiv2\pmod7$.`, 'CRT'),
      nq('application', r`Find the least positive $x$ with $x\equiv1\pmod4$ and $x\equiv2\pmod9$.`, 29, 0, r`$1,5,9,\dots,29$: $29=27+2$.`, 'CRT'),
      nq('application', r`How many solutions does $x^2\equiv1\pmod{15}$ have modulo 15?`, 4, 0, r`Two mod 3 and two mod 5: $1,4,11,14$.`, 'Counting solutions with CRT'),
      mc('concept', 'Which system is guaranteed a unique solution modulo the product of the moduli?', [
        [r`$x\equiv1\ (\mathrm{mod}\ 8)$, $x\equiv2\ (\mathrm{mod}\ 9)$`, 'Correct: 8 and 9 are coprime.'],
        [r`$x\equiv1\ (\mathrm{mod}\ 6)$, $x\equiv2\ (\mathrm{mod}\ 9)$`, 'gcd 3; it is not solvable here.'],
        [r`$x\equiv1\ (\mathrm{mod}\ 4)$, $x\equiv3\ (\mathrm{mod}\ 6)$`, 'gcd 2; solutions are unique only mod 12.'],
        [r`$x\equiv0\ (\mathrm{mod}\ 10)$, $x\equiv5\ (\mathrm{mod}\ 15)$`, 'gcd 5; unique only mod 30.'],
      ], 'Pairwise coprime moduli are the hypothesis of CRT.', 'CRT', 1),
      mc('transfer', 'A server decrypts RSA messages mod N = pq by working mod p and mod q separately and recombining. Which theorem makes the recombination possible?', [
        ['The Chinese remainder theorem', 'Correct: ℤ_N ≅ ℤ_p × ℤ_q.'],
        ['Fermat’s last theorem', 'Unrelated.'],
        ['The prime number theorem', 'It counts primes.'],
        ['Quadratic reciprocity', 'It concerns squares.'],
      ], 'CRT speeds up RSA decryption by roughly a factor of four in practice.', 'Applications of CRT'),
      mc('interpretation', 'A planet’s three moons return to the same position every 4, 9 and 25 days. They are lined up today. When are they next all lined up?', [
        ['In 900 days', 'Correct: the moduli are coprime, so the first common time is 4 · 9 · 25.'],
        ['In 38 days', 'That is the sum.'],
        ['In 225 days', 'Only two of the periods divide 225.'],
        ['Never', 'Coprime periods always realign.'],
      ], 'With coprime periods the joint period is the product.', 'CRT'),
    ],
  },
  {
    id: 'nt-u2-2-4',
    title: 'Fermat and Euler Theorems',
    core: r`**Fermat’s little theorem**: if $p$ is prime and $p\nmid a$, then

$$a^{p-1}\equiv1\pmod p,$$

and $a^p\equiv a$ for every $a$. Proof idea: multiplying $1,2,\dots,p-1$ by $a$ permutes them mod $p$, so $a^{p-1}(p-1)!\equiv(p-1)!$.

**Euler’s theorem** generalises it: if $\gcd(a,n)=1$ then $a^{\varphi(n)}\equiv1\pmod n$, where $\varphi(n)$ counts $1\le k\le n$ coprime to $n$. For $n=p^a\cdots$, $\varphi(n)=n\prod_{p\mid n}(1-1/p)$.

**Wilson’s theorem**: $p$ is prime exactly when $(p-1)!\equiv-1\pmod p$.

Uses:

- **reducing exponents**: $2^{1000}\bmod13$: since $2^{12}\equiv1$ and $1000=83\cdot12+4$, the answer is $2^4=16\equiv3$;
- **primality testing**: if $a^{n-1}\not\equiv1\pmod n$ then $n$ is certainly composite (a Fermat witness). The converse fails: $341=11\cdot31$ satisfies $2^{340}\equiv1\pmod{341}$ (a **pseudoprime** to base 2), and **Carmichael numbers** such as $561=3\cdot11\cdot17$ pass the test for every base coprime to them. Practical tests (Miller–Rabin) strengthen the check so that no composite fools them for most bases.`,
    terms: [
      ['Fermat’s little theorem', r`$a^{p-1}\equiv1\pmod p$ for $p\nmid a$.`],
      ['Euler’s φ', r`The number of $1\le k\le n$ coprime to $n$.`],
      ['Wilson’s theorem', r`$(p-1)!\equiv-1\pmod p$ exactly for primes.`],
      ['Carmichael number', 'A composite n with a^(n−1) ≡ 1 (mod n) for every a coprime to n.'],
    ],
    math: [[r`a^{p-1}\equiv1\ (\mathrm{mod}\ p),\qquad a^{\varphi(n)}\equiv1\ (\mathrm{mod}\ n),\qquad (p-1)!\equiv-1\ (\mathrm{mod}\ p),\qquad \varphi(n)=n\prod_{p\mid n}\Big(1-\frac1p\Big)`, 'Fermat, Euler, Wilson, and the product formula for φ.']],
    example: {
      title: 'A composite exposed',
      q: r`Show that 91 is composite using base 2.`,
      a: r`$2^{90}\bmod91$: $2^6=64$, $2^{12}=4096\equiv4096-45\cdot91=1$. So $2^{90}=(2^{12})^7\cdot2^6\equiv64\ne1$. By Fermat, 91 is not prime (indeed $91=7\cdot13$).`,
    },
    pitfall: [r`“$a^{n-1}\equiv1\pmod n$ proves $n$ is prime.”`, r`It only fails to prove $n$ composite. $561$ satisfies it for every $a$ coprime to 561, yet $561=3\cdot11\cdot17$.`],
    extension: ['RSA works because of Euler', 'RSA decryption raises to the power d with ed ≡ 1 (mod φ(N)); Euler’s theorem makes (mᵉ)ᵈ ≡ m.'],
    checks: [
      { p: r`What is $\varphi(36)$?`, hint: r`$36(1-\tfrac12)(1-\tfrac13)$.`, num: 12, tol: 0, why: r`$36\cdot\tfrac12\cdot\tfrac23=12$.` },
      { p: r`Find $3^{12}\bmod13$.`, hint: 'Fermat.', num: 1, tol: 0, why: r`$13$ is prime and $13\nmid3$.` },
    ],
    qs: [
      nq('application', r`Find $2^{1000}\bmod13$.`, 3, 0, r`$1000\equiv4\pmod{12}$, so $2^4=16\equiv3$.`, 'Reducing exponents'),
      nq('application', r`Find $10!\bmod11$.`, 10, 0, r`Wilson: $10!\equiv-1\equiv10\pmod{11}$.`, 'Wilson’s theorem'),
      nq('application', r`$341=11\cdot31$. Find $2^{340}\bmod341$.`, 1, 0, r`$2^{10}=1024=3\cdot341+1\equiv1$, so $2^{340}=(2^{10})^{34}\equiv1$: 341 is a pseudoprime to base 2.`, 'Pseudoprimes'),
      mc('concept', r`Which statement follows from Euler’s theorem?`, [
        [r`$7^{40}\equiv1\pmod{100}$`, r`Correct: $\gcd(7,100)=1$ and $\varphi(100)=40$.`],
        [r`$2^{40}\equiv1\pmod{100}$`, r`$\gcd(2,100)\ne1$.`],
        [r`$7^{100}\equiv1\pmod{100}$ because 100 is the modulus`, r`The exponent is $\varphi(n)$, not $n$; this one happens to be true, but not for that reason.`],
        [r`$7^{39}\equiv1\pmod{100}$`, 'The order of 7 mod 100 is 4, which does not divide 39.'],
      ], r`$a^{\varphi(n)}\equiv1$ for $a$ coprime to $n$.`, 'Euler’s theorem', 1),
      mc('transfer', 'A quick primality check tests 2^(n−1) mod n. It returns 1 for n = 341. What should the program do?', [
        ['Treat n as “probably prime” and run a stronger test such as Miller–Rabin', 'Correct: 341 = 11 · 31 is a base-2 pseudoprime.'],
        ['Declare n prime', 'Pseudoprimes pass this test.'],
        ['Declare n composite', 'Passing the test does not show compositeness.'],
        ['Try base 1', 'Base 1 passes for every n.'],
      ], 'Fermat’s test can only prove compositeness.', 'Primality testing'),
      mc('interpretation', r`For some odd $n$, $(n-1)!\equiv-1\pmod n$. What does Wilson’s theorem let you conclude?`, [
        [r`$n$ is prime`, 'Correct: the congruence holds exactly for primes.'],
        [r`$n$ is a Carmichael number`, 'Carmichael numbers fail Wilson.'],
        [r`$n$ is composite`, 'The opposite.'],
        ['Nothing', 'Wilson’s theorem is an if-and-only-if.'],
      ], 'Wilson is a perfect but impractical primality test.', 'Wilson’s theorem'),
    ],
  },
];

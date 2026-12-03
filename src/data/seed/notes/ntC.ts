import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Number Theory Unit 3: arithmetic functions, primitive roots, quadratic residues. */
export const ntC: NoteSpec[] = [
  {
    id: 'nt-u3-3-1',
    title: 'Multiplicative Functions',
    core: r`An **arithmetic function** assigns a number to each positive integer. It is **multiplicative** when $f(mn)=f(m)f(n)$ whenever $\gcd(m,n)=1$, so it is fixed by its values on prime powers. The main examples, for $n=p_1^{a_1}\cdots p_k^{a_k}$:

- the number of divisors $\tau(n)=\prod(a_i+1)$;
- the sum of divisors $\sigma(n)=\prod\frac{p_i^{a_i+1}-1}{p_i-1}$;
- Euler’s function $\varphi(n)=n\prod\left(1-\frac1{p_i}\right)$;
- the Möbius function $\mu(n)$, which is $(-1)^k$ if $n$ is a product of $k$ distinct primes and $0$ if a square divides $n$.

For example $72=2^3\cdot3^2$ gives $\tau(72)=4\cdot3=12$, and $\sigma(72)=15\cdot13=195$.

**Möbius inversion**: if $F(n)=\sum_{d\mid n}f(d)$ then $f(n)=\sum_{d\mid n}\mu(d)F(n/d)$. Gauss’s identity $\sum_{d\mid n}\varphi(d)=n$ is the classic instance.

A number is **perfect** when $\sigma(n)=2n$. Euclid showed that $2^{p-1}(2^p-1)$ is perfect whenever $2^p-1$ is prime, and Euler showed every even perfect number has this form: $6, 28, 496, 8128,\dots$`,
    terms: [
      ['Multiplicative', r`$f(mn)=f(m)f(n)$ when $\gcd(m,n)=1$.`],
      [r`$\tau,\ \sigma$`, 'The number and the sum of the positive divisors.'],
      ['Möbius function', r`$\mu(n)=(-1)^k$ for a product of $k$ distinct primes, $0$ otherwise.`],
      ['Perfect number', r`$\sigma(n)=2n$.`],
    ],
    math: [[r`\tau(n)=\prod(a_i+1),\quad \sigma(n)=\prod\frac{p_i^{a_i+1}-1}{p_i-1},\quad \varphi(n)=n\prod\Bigl(1-\frac1{p_i}\Bigr),\quad \sum_{d\mid n}\varphi(d)=n`, 'Formulas from the prime factorisation, and Gauss’s identity.']],
    example: {
      title: 'Divisors of 360',
      q: r`Find $\tau(360)$ and $\varphi(360)$.`,
      a: r`$360=2^3\cdot3^2\cdot5$. So $\tau=4\cdot3\cdot2=24$ and $\varphi=360\cdot\frac12\cdot\frac23\cdot\frac45=96$.`,
    },
    pitfall: [r`“$\varphi(8)=\varphi(2)\varphi(4)=1\cdot2=2$.”`, r`Multiplicativity needs coprime factors. $\varphi(8)=8\cdot\frac12=4$ (the odd numbers 1, 3, 5, 7).`],
    extension: ['Dirichlet convolution', r`Writing $(f*g)(n)=\sum_{d\mid n}f(d)g(n/d)$ turns arithmetic functions into a ring; $\mu$ is the inverse of the constant function 1, which is Möbius inversion.`],
    checks: [
      { p: r`Find $\tau(72)$.`, hint: r`$72=2^3\cdot3^2$.`, num: 12, tol: 0, why: r`$(3+1)(2+1)=12$.` },
      { p: r`Find $\sigma(12)$.`, hint: 'Add the divisors 1, 2, 3, 4, 6, 12.', num: 28, tol: 0, why: r`$\sigma(4)\sigma(3)=7\cdot4=28$.` },
    ],
    qs: [
      nq('application', r`Find $\varphi(100)$.`, 40, 0, r`$100\cdot\frac12\cdot\frac45=40$.`, 'Euler φ'),
      nq('application', r`Find $\mu(30)$.`, -1, 0, r`$30=2\cdot3\cdot5$, three distinct primes: $(-1)^3$.`, 'Möbius function'),
      nq('application', r`Find $\sigma(496)$.`, 992, 0, r`$496=2^4\cdot31$; $\sigma=31\cdot32=992=2\cdot496$, so 496 is perfect.`, 'Sum of divisors'),
      mc('concept', 'Which function is NOT multiplicative?', [
        [r`$f(n)=n+1$`, r`Correct: $f(6)=7$ but $f(2)f(3)=12$.`],
        [r`$\tau(n)$`, 'It is multiplicative.'],
        [r`$\varphi(n)$`, 'It is multiplicative.'],
        [r`$\mu(n)$`, 'It is multiplicative.'],
      ], 'Multiplicative means f(mn) = f(m)f(n) for coprime m, n.', 'Multiplicativity'),
      mc('transfer', 'A locker puzzle: 100 lockers start closed, and person k toggles every k-th locker, for k = 1 to 100. Which lockers end open?', [
        ['The perfect squares, because only they have an odd number of divisors', 'Correct: τ(n) is odd exactly for squares.'],
        ['The primes', 'A prime is toggled twice.'],
        ['The even numbers', 'Parity of n is irrelevant; parity of τ(n) matters.'],
        ['None', 'Ten lockers stay open.'],
      ], 'Divisors pair up as d and n/d except at √n.', 'Number of divisors'),
      mc('interpretation', r`A table lists $\sum_{d\mid n}\varphi(d)$ for $n=1,\dots,20$. What does it show?`, [
        [r`Exactly $n$ in every row`, 'Correct: Gauss’s identity.'],
        [r`$\sigma(n)$`, 'That sums d, not φ(d).'],
        [r`$\tau(n)$`, 'That counts the divisors.'],
        ['Values growing like n²', 'The sum is linear in n.'],
      ], 'Each fraction k/n in lowest terms has a denominator d dividing n, and φ(d) fractions have denominator d.', 'Gauss identity'),
    ],
  },
  {
    id: 'nt-u3-3-2',
    title: 'Primitive Roots',
    core: r`For $\gcd(a,n)=1$, the **order** $\mathrm{ord}_n(a)$ is the least $k\ge1$ with $a^k\equiv1\pmod n$. It always divides $\varphi(n)$, and $a^m\equiv1$ exactly when $\mathrm{ord}_n(a)\mid m$.

A **primitive root** mod $n$ is an $a$ of order exactly $\varphi(n)$; its powers then run through every unit mod $n$. For example $3$ is a primitive root mod 7: its powers are $3,2,6,4,5,1$.

- Primitive roots exist exactly for $n=1,2,4,p^k,2p^k$ ($p$ an odd prime). There is none mod 8.
- If one exists there are exactly $\varphi(\varphi(n))$ of them; mod a prime $p$ there are $\varphi(p-1)$.
- **Test**: $g$ is a primitive root mod $p$ iff $g^{(p-1)/q}\not\equiv1$ for every prime $q\mid p-1$.

With a primitive root $g$, every unit is $g^k$, and $k$ is its **discrete logarithm** $\log_g$. Discrete logs turn products into sums mod $p-1$, which is why they are easy to define but believed hard to compute for large $p$.`,
    terms: [
      ['Order', r`Least $k$ with $a^k\equiv1\pmod n$.`],
      ['Primitive root', r`A unit of order $\varphi(n)$; it generates all units.`],
      ['Discrete logarithm', r`The exponent $k$ in $g^k\equiv a$.`],
      ['Existence', r`$n=1,2,4,p^k,2p^k$.`],
    ],
    math: [[r`\mathrm{ord}_n(a)\mid\varphi(n);\qquad \#\{\text{primitive roots mod } p\}=\varphi(p-1)`, 'Orders divide φ(n), and the count of primitive roots mod a prime.']],
    example: {
      title: 'Testing 2 mod 11',
      q: r`Is 2 a primitive root mod 11?`,
      a: r`$p-1=10=2\cdot5$. Check $2^{10/2}=32\equiv10\not\equiv1$ and $2^{10/5}=4\not\equiv1$. Both fail to be 1, so 2 has order 10: yes.`,
    },
    pitfall: [r`“Every prime $p$ has 2 as a primitive root.”`, r`Mod 7, $2^3=8\equiv1$, so 2 has order 3. Whether 2 is a primitive root for infinitely many primes is Artin’s conjecture, still open.`],
    extension: ['Diffie–Hellman', r`Two parties publish $g^a$ and $g^b$ mod $p$ and both compute $g^{ab}$; an eavesdropper would need a discrete logarithm.`],
    checks: [
      { p: r`Find $\mathrm{ord}_7(2)$.`, hint: r`$2^3=8$.`, num: 3, tol: 0, why: r`$2^1=2$, $2^2=4$, $2^3\equiv1$.` },
      { p: r`How many primitive roots are there mod 13?`, hint: r`$\varphi(12)$.`, num: 4, tol: 0, why: r`$\varphi(12)=4$: they are 2, 6, 7, 11.` },
    ],
    qs: [
      nq('application', r`Find the smallest primitive root mod 7.`, 3, 0, r`2 has order 3; the powers of 3 are $3,2,6,4,5,1$.`, 'Primitive root'),
      nq('application', r`Find $k$ with $0\le k<6$ and $3^k\equiv6\pmod7$.`, 3, 0, r`$3^3=27=3\cdot7+6$.`, 'Discrete logarithm'),
      nq('application', r`How many primitive roots are there mod 23?`, 10, 0, r`$\varphi(22)=\varphi(2)\varphi(11)=10$.`, 'Counting primitive roots'),
      mc('concept', 'For which modulus is there NO primitive root?', [
        ['8', r`Correct: every odd square is $\equiv1\pmod8$, so all units have order at most 2 while $\varphi(8)=4$.`],
        ['9', r`$9=3^2$; 2 is a primitive root.`],
        ['10', r`$10=2\cdot5$; 3 is a primitive root.`],
        ['11', 'A prime; 2 is a primitive root.'],
      ], 'Primitive roots exist only for 1, 2, 4, pᵏ and 2pᵏ.', 'Existence'),
      mc('transfer', r`A system uses $g=2$ and $p=7$ for Diffie–Hellman. What is wrong?`, [
        [r`2 has order 3 mod 7, so $g^a$ takes only 3 values`, 'Correct: the key space is tiny (and p is far too small anyway).'],
        ['2 is even', 'Parity is irrelevant.'],
        ['7 is prime', 'The modulus should be prime.'],
        ['Nothing', 'The generator should have large order.'],
      ], 'The base should generate a large subgroup.', 'Discrete logarithm'),
      mc('interpretation', r`A program lists $\mathrm{ord}_{31}(a)$ for $a=1,\dots,30$. Which value can never appear?`, [
        ['7', r`Correct: orders divide $\varphi(31)=30$, and 7 does not.`],
        ['5', '5 divides 30.'],
        ['15', '15 divides 30.'],
        ['30', 'These are the primitive roots.'],
      ], 'Orders divide φ(n).', 'Order'),
    ],
  },
  {
    id: 'nt-u3-3-3',
    title: 'Quadratic Residues and Reciprocity',
    core: r`For an odd prime $p$ and $p\nmid a$, $a$ is a **quadratic residue** (QR) mod $p$ if $x^2\equiv a$ has a solution, and a non-residue otherwise. Exactly half of the nonzero residues, $(p-1)/2$ of them, are QRs, because $x$ and $-x$ have the same square. Mod 7 the QRs are $1,2,4$.

The **Legendre symbol** $\left(\frac ap\right)$ is $1$ for a QR and $-1$ for a non-residue. It is multiplicative in $a$, and **Euler’s criterion** computes it: $\left(\frac ap\right)\equiv a^{(p-1)/2}\pmod p$.

Supplements: $\left(\frac{-1}p\right)=1$ iff $p\equiv1\pmod4$; $\left(\frac2p\right)=1$ iff $p\equiv\pm1\pmod8$.

**Quadratic reciprocity** (Gauss): for distinct odd primes $p,q$,
$$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}.$$
So the two symbols agree unless both primes are $\equiv3\pmod4$, in which case they are opposite. This lets you flip and reduce: $\left(\frac{3}{11}\right)=-\left(\frac{11}{3}\right)=-\left(\frac23\right)=1$, and indeed $5^2=25\equiv3\pmod{11}$.`,
    terms: [
      ['Quadratic residue', r`$a$ with $x^2\equiv a\pmod p$ solvable.`],
      ['Legendre symbol', r`$\left(\frac ap\right)=\pm1$ for QR / non-residue.`],
      ['Euler’s criterion', r`$\left(\frac ap\right)\equiv a^{(p-1)/2}\pmod p$.`],
      ['Reciprocity', r`$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\frac{q-1}2}$.`],
    ],
    math: [[r`\Bigl(\frac ap\Bigr)\equiv a^{(p-1)/2},\quad \Bigl(\frac{-1}p\Bigr)=(-1)^{\frac{p-1}2},\quad \Bigl(\frac2p\Bigr)=(-1)^{\frac{p^2-1}8}`, 'Euler’s criterion and the two supplementary laws.']],
    example: {
      title: 'Is 5 a square mod 7?',
      q: r`Compute $\left(\frac57\right)$.`,
      a: r`Since $5\equiv1\pmod4$, reciprocity gives $\left(\frac57\right)=\left(\frac75\right)=\left(\frac25\right)$. As $5\equiv5\pmod8$, $\left(\frac25\right)=-1$. Check: the squares mod 7 are $1,4,2$, and 5 is not among them.`,
    },
    pitfall: [r`“$\left(\frac{a}{p}\right)=1$ means $a$ is a perfect square.”`, r`It means $a$ is a square mod $p$: $\left(\frac{2}{7}\right)=1$ because $3^2=9\equiv2$, though 2 is not a square integer.`],
    extension: ['Primality and factoring', r`The Jacobi symbol extends $\left(\frac an\right)$ to odd $n$ and powers the Solovay–Strassen probabilistic primality test.`],
    checks: [
      { p: r`How many nonzero quadratic residues are there mod 11?`, hint: r`$(p-1)/2$.`, num: 5, tol: 0, why: r`They are $1,4,9,5,3$.` },
      { p: r`Find $\left(\frac27\right)$ (answer 1 or −1).`, hint: r`$7\equiv7\pmod8$.`, num: 1, tol: 0, why: r`$3^2=9\equiv2\pmod7$.` },
    ],
    qs: [
      nq('application', r`Find $\left(\frac3{11}\right)$.`, 1, 0, r`$5^2=25\equiv3\pmod{11}$.`, 'Legendre symbol'),
      nq('application', r`Find $\left(\frac57\right)$.`, -1, 0, r`The QRs mod 7 are $1,2,4$.`, 'Legendre symbol'),
      nq('application', r`Find $\left(\frac{-1}{13}\right)$.`, 1, 0, r`$13\equiv1\pmod4$; indeed $5^2=25\equiv-1$.`, 'First supplement'),
      mc('concept', r`For which primes is $-1$ a quadratic residue?`, [
        [r`$p=2$ and the primes $p\equiv1\pmod4$`, r`Correct: by Euler’s criterion $(-1)^{(p-1)/2}$ (and mod 2, $-1\equiv1=1^2$).`],
        [r`All odd primes`, r`Mod 3, $-1\equiv2$ is not a square.`],
        [r`Primes $p\equiv3\pmod4$`, 'That is exactly where it fails.'],
        [r`No primes`, r`Mod 5, $2^2=4\equiv-1$.`],
      ], 'The first supplementary law.', 'Supplementary laws'),
      mc('transfer', r`To decide if $x^2\equiv 3\pmod{p}$ is solvable for a large prime $p$, which is most efficient?`, [
        [r`Compute $3^{(p-1)/2}\bmod p$ by repeated squaring`, 'Correct: Euler’s criterion needs about 2 log₂ p multiplications.'],
        [r`Try all $x$ from 1 to $p-1$`, 'That takes p steps.'],
        ['Factor p − 1', 'Not needed.'],
        ['It is always solvable', 'Only half the residues are squares.'],
      ], 'Euler’s criterion is a fast test.', 'Euler criterion'),
      mc('interpretation', 'A table counts the quadratic residues among 1, …, p − 1 for many odd primes p. What pattern appears?', [
        ['Exactly half, (p − 1)/2, every time', 'Correct.'],
        ['About a third', 'x and −x pair up, giving half.'],
        ['It depends on p mod 4', 'That affects whether −1 is a QR, not the count.'],
        ['All of them', 'Squaring is 2-to-1 on units.'],
      ], 'Squaring is two-to-one on nonzero residues.', 'Counting residues'),
    ],
  },
];

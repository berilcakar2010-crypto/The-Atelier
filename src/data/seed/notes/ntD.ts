import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Number Theory Unit 4: Diophantine equations, continued fractions, RSA. */
export const ntD: NoteSpec[] = [
  {
    id: 'nt-u4-4-1',
    title: 'Diophantine Equations',
    core: r`A **Diophantine equation** asks for integer solutions.

**Linear**: $ax+by=c$ is solvable iff $d=\gcd(a,b)\mid c$. If $(x_0,y_0)$ is one solution, all of them are
$$x=x_0+\frac bd\,t,\qquad y=y_0-\frac ad\,t,\qquad t\in\mathbb Z.$$
For example $3x+5y=30$ has $(10,0)$, and the general solution $x=10+5t$, $y=-3t$; the nonnegative ones are $(10,0),(5,3),(0,6)$.

**Frobenius (coin) problem**: with coprime coin values $a,b$, the largest amount that cannot be paid is $ab-a-b$. With 5 and 7 that is 23.

**Pythagorean triples**: every primitive solution of $x^2+y^2=z^2$ is
$$x=m^2-n^2,\quad y=2mn,\quad z=m^2+n^2$$
with $m>n>0$ coprime and of opposite parity. $m=2,n=1$ gives $(3,4,5)$; $m=3,n=2$ gives $(5,12,13)$.

Not every equation is this tame: $x^n+y^n=z^n$ has no positive solutions for $n\ge3$ (Fermat’s Last Theorem, proved by Wiles in 1995), and by Matiyasevich’s theorem no algorithm decides every Diophantine equation (Hilbert’s tenth problem).`,
    terms: [
      ['Diophantine equation', 'An equation to be solved in integers.'],
      ['General solution', r`$x_0+\frac bd t,\ y_0-\frac ad t$.`],
      ['Frobenius number', r`$ab-a-b$ for coprime $a,b$.`],
      ['Primitive triple', r`$x^2+y^2=z^2$ with $\gcd(x,y,z)=1$.`],
    ],
    math: [[r`ax+by=c:\ (x,y)=\Bigl(x_0+\tfrac bd t,\ y_0-\tfrac ad t\Bigr);\qquad (m^2-n^2,\ 2mn,\ m^2+n^2)`, 'All solutions of a linear equation, and Euclid’s formula for triples.']],
    example: {
      title: 'Stamps',
      q: r`Can you pay exactly 100 cents using 7-cent and 11-cent stamps?`,
      a: r`Solve $7x+11y=100$: we need $100-11y$ to be a multiple of 7. For $y=0,1,2,3,4$ it is $100,89,78,67,56$, and $56=7\cdot8$. So $x=8$, $y=4$.`,
    },
    pitfall: [r`“$6x+9y=10$ has no solution because the numbers are too far apart.”`, r`The reason is divisibility: $\gcd(6,9)=3$ does not divide 10. Size does not matter: $6x+9y=3$ is solvable with $x=-1,y=1$.`],
    extension: ['Elliptic curves', r`Equations like $y^2=x^3+ax+b$ have rational points that form a group; this structure underlies modern cryptography and Wiles’s proof.`],
    checks: [
      { p: r`How many solutions of $3x+5y=30$ have $x,y\ge0$?`, hint: r`$x=10+5t$, $y=-3t$.`, num: 3, tol: 0, why: r`$(10,0),(5,3),(0,6)$.` },
      { p: r`What is the smallest positive $c$ for which $6x+9y=c$ is solvable?`, hint: 'The gcd.', num: 3, tol: 0, why: r`$\gcd(6,9)=3$.` },
    ],
    qs: [
      nq('application', r`Euclid’s formula with $m=3$, $n=2$ gives a triple. What is its hypotenuse?`, 13, 0, r`$m^2+n^2=13$; the triple is $(5,12,13)$.`, 'Pythagorean triples'),
      nq('application', 'With only 5-cent and 7-cent coins, what is the largest amount that cannot be paid?', 23, 0, r`$5\cdot7-5-7=23$.`, 'Frobenius number'),
      nq('application', 'How many primitive Pythagorean triples have hypotenuse less than 30?', 5, 0, r`$(3,4,5),(5,12,13),(8,15,17),(7,24,25),(20,21,29)$.`, 'Pythagorean triples'),
      mc('concept', r`$(x_0,y_0)$ solves $4x+6y=10$. Which is also a solution?`, [
        [r`$(x_0+3,\ y_0-2)$`, r`Correct: $d=2$, so the step is $(6/2,\,-4/2)$.`],
        [r`$(x_0+6,\ y_0-4)$`, 'This is a solution too, but it skips every other one.'],
        [r`$(x_0+2,\ y_0+3)$`, 'This adds 26.'],
        [r`$(x_0+1,\ y_0-1)$`, 'This changes the total by −2.'],
      ], 'Divide the coefficients by the gcd to get the smallest step.', 'General solution'),
      mc('transfer', 'A chicken shop sells boxes of 6, 9 and 20. Why is there a largest number of pieces you cannot buy exactly?', [
        ['gcd(6, 9, 20) = 1, so every large enough number is a combination', 'Correct: this is the Frobenius problem with three values (the answer is 43).'],
        ['Because 20 is not a multiple of 3', 'That is part of why the gcd is 1, but the reason is the gcd.'],
        ['There is no such number', 'Small numbers like 1 are impossible.'],
        ['Because 6 + 9 + 20 is odd', 'Parity is irrelevant.'],
      ], 'With coprime values, all large amounts are reachable.', 'Frobenius problem'),
      mc('interpretation', r`A search over $m>n>0$ lists triples $(m^2-n^2,2mn,m^2+n^2)$ and gets $(6,8,10)$ from $m=3,n=1$. What does this show?`, [
        ['m and n of the same parity give non-primitive triples', 'Correct: (6, 8, 10) = 2 · (3, 4, 5).'],
        ['The formula is wrong', 'It still gives a triple.'],
        ['(6, 8, 10) is primitive', 'All entries are even.'],
        ['m must be prime', 'Coprimality and opposite parity are the conditions.'],
      ], 'The conditions on m and n make the triple primitive.', 'Pythagorean triples'),
    ],
  },
  {
    id: 'nt-u4-4-2',
    title: 'Continued Fractions',
    core: r`A **simple continued fraction** is
$$[a_0;a_1,a_2,\dots]=a_0+\cfrac1{a_1+\cfrac1{a_2+\cdots}}.$$
For a rational number the digits come straight from Euclid’s algorithm: $43=2\cdot19+5$, $19=3\cdot5+4$, $5=1\cdot4+1$, $4=4\cdot1$ gives $\frac{43}{19}=[2;3,1,4]$. Rationals have finite expansions; irrationals infinite ones.

The **convergents** $p_k/q_k$ satisfy $p_k=a_kp_{k-1}+p_{k-2}$ and $q_k=a_kq_{k-1}+q_{k-2}$. They alternate around the target and are the best rational approximations: $|x-p_k/q_k|<1/q_k^2$. For $\sqrt2=[1;2,2,2,\dots]$ they are $1,\frac32,\frac75,\frac{17}{12},\dots$; for $\pi=[3;7,15,1,292,\dots]$ they include $\frac{22}7$ and $\frac{355}{113}$.

**Lagrange’s theorem**: the expansion is eventually periodic exactly for quadratic irrationals. For example $\sqrt7=[2;\overline{1,1,1,4}]$, period 4.

**Pell’s equation** $x^2-Dy^2=1$ ($D$ not a square) has infinitely many solutions, and the smallest comes from a convergent of $\sqrt D$: for $D=2$ it is $(3,2)$.`,
    terms: [
      ['Continued fraction', r`$[a_0;a_1,\dots]$, the nested-fraction expansion.`],
      ['Convergent', r`$p_k/q_k$, the truncation after $a_k$.`],
      ['Periodic expansion', 'Eventually repeating digits; exactly the quadratic irrationals.'],
      ['Pell equation', r`$x^2-Dy^2=1$.`],
    ],
    math: [[r`p_k=a_kp_{k-1}+p_{k-2},\quad q_k=a_kq_{k-1}+q_{k-2},\quad \Bigl|x-\frac{p_k}{q_k}\Bigr|<\frac1{q_k^2}`, 'The recurrence for convergents and their approximation quality.']],
    example: {
      title: 'Evaluating a continued fraction',
      q: r`Write $[2;3,4]$ as a fraction.`,
      a: r`From the inside: $3+\frac14=\frac{13}4$, then $2+\frac4{13}=\frac{30}{13}$.`,
    },
    pitfall: [r`“$355/113$ is a good approximation of $\pi$ only by luck.”`, r`It is a convergent: the next digit 292 is large, so the error is tiny, about $2.7\times10^{-7}$.`],
    extension: ['Calendars and gears', 'The year is about 365.2422 days; the convergents of 0.2422 explain leap-year rules, and gear designers use convergents to approximate ratios with small tooth counts.'],
    checks: [
      { p: r`Write $[2;3,4]$ as $p/q$ in lowest terms. What is $p$?`, hint: 'Work from the inside out.', num: 30, tol: 0, why: r`$\frac{30}{13}$.` },
      { p: r`$\frac{43}{19}=[2;a_1,\dots]$. Find $a_1$.`, hint: r`$43=2\cdot19+5$, then $19/5$.`, num: 3, tol: 0, why: r`$19=3\cdot5+4$; the full expansion is $[2;3,1,4]$.` },
    ],
    qs: [
      nq('application', r`The convergents of $\sqrt2$ are $1,\frac32,\frac pq,\dots$. Find $p$.`, 7, 0, r`$p=2\cdot3+1=7$, $q=2\cdot2+1=5$.`, 'Convergents'),
      nq('application', r`What is the period length of the continued fraction of $\sqrt7$?`, 4, 0, r`$\sqrt7=[2;\overline{1,1,1,4}]$.`, 'Periodic expansions'),
      nq('application', r`Find the smallest $x>1$ with $x^2-2y^2=1$ for some positive integer $y$.`, 3, 0, r`$9-2\cdot4=1$.`, 'Pell equation'),
      mc('concept', 'Which number has an eventually periodic continued fraction?', [
        [r`$\frac{1+\sqrt5}2$`, 'Correct: it is [1; 1, 1, 1, …], a quadratic irrational.'],
        [r`$\pi$`, 'Its digits show no period.'],
        [r`$e$`, 'Its expansion has a pattern but is not periodic.'],
        [r`$\sqrt[3]2$`, 'A cubic irrational is not periodic.'],
      ], 'Periodic exactly for quadratic irrationals (Lagrange).', 'Lagrange theorem'),
      mc('transfer', 'A gear train must approximate a ratio of 1.41421… with at most 20 teeth on each gear. What is the best choice?', [
        ['17 : 12, a convergent of √2', 'Correct: convergents are the best approximations with small denominators.'],
        ['14 : 10', 'That is 1.4, a worse approximation.'],
        ['3 : 2', 'Also a convergent but much coarser.'],
        ['20 : 14', 'That is 1.4286.'],
      ], 'Use convergents to approximate ratios.', 'Best approximation'),
      mc('interpretation', r`The convergents of a number $x$ go $3,\ 3.1429,\ 3.14151,\ 3.14159292$. What does the pattern show?`, [
        ['They alternate below and above x, closing in fast', 'Correct: these are the convergents of π.'],
        ['They increase steadily to x', '3.1429 is above π and 3.14151 below.'],
        ['x is rational', 'The expansion continues.'],
        ['The error is constant', 'It drops quickly.'],
      ], 'Convergents alternate around the target.', 'Convergents'),
    ],
  },
  {
    id: 'nt-u4-4-3',
    title: 'Public-Key Cryptography (RSA)',
    core: r`**RSA** (Rivest, Shamir and Adleman, 1977) builds a public lock from two secret primes.

1. Choose primes $p,q$ and set $n=pq$ and $\varphi(n)=(p-1)(q-1)$.
2. Choose $e$ with $\gcd(e,\varphi(n))=1$, and compute $d\equiv e^{-1}\pmod{\varphi(n)}$ by the extended Euclidean algorithm.
3. Publish $(n,e)$. Keep $d$ (and $p,q$) secret.
4. Encrypt $c\equiv m^e\pmod n$; decrypt $m\equiv c^d\pmod n$.

Decryption works because $ed=1+k\varphi(n)$, so by Euler’s theorem $m^{ed}=m\cdot(m^{\varphi(n)})^k\equiv m$ (the case $\gcd(m,n)>1$ follows from the Chinese remainder theorem).

Worked example: $p=61$, $q=53$, $n=3233$, $\varphi=3120$, $e=17$, $d=2753$, since $17\cdot2753=46801=15\cdot3120+1$. The message $m=65$ encrypts to $65^{17}\equiv2790\pmod{3233}$.

Security rests on the belief that factoring $n$ is hard: anyone who factors $n$ can compute $\varphi(n)$ and then $d$. Real keys use primes of hundreds of digits. **Signatures** run the same maths backwards: $s\equiv m^d$ can be checked by anyone with $s^e\equiv m$.`,
    terms: [
      ['Public key', r`$(n,e)$.`],
      ['Private key', r`$d\equiv e^{-1}\pmod{\varphi(n)}$.`],
      ['Trapdoor', r`Easy to compute $m^e$, hard to invert without $\varphi(n)$.`],
      ['Digital signature', r`$s=m^d$, checked by $s^e\equiv m$.`],
    ],
    math: [[r`n=pq,\quad ed\equiv1\ (\mathrm{mod}\ \varphi(n)),\quad c\equiv m^e,\quad m\equiv c^d\ (\mathrm{mod}\ n)`, 'RSA key generation, encryption and decryption.']],
    example: {
      title: 'A toy key',
      q: r`With $p=5$, $q=11$ and $e=3$, find $d$.`,
      a: r`$n=55$ and $\varphi=40$. We need $3d\equiv1\pmod{40}$: $3\cdot27=81=2\cdot40+1$, so $d=27$.`,
    },
    pitfall: [r`“Since $n$ is public, $d$ is easy to find.”`, r`Finding $d$ needs $\varphi(n)$, and knowing $\varphi(n)$ and $n$ is as hard as factoring $n$: $p$ and $q$ are the roots of $x^2-(n-\varphi(n)+1)x+n$.`],
    extension: ['Beyond RSA', 'Shor’s algorithm would factor quickly on a large quantum computer, which is why post-quantum schemes based on lattices are being standardised.'],
    checks: [
      { p: r`With $p=61$ and $q=53$, find $n$.`, hint: 'Multiply.', num: 3233, tol: 0, why: r`$61\cdot53=3233$.` },
      { p: r`Find $\varphi(n)$ for that $n$.`, hint: r`$(p-1)(q-1)$.`, num: 3120, tol: 0, why: r`$60\cdot52=3120$.` },
    ],
    qs: [
      nq('application', r`With $\varphi(n)=3120$ and $e=17$, find $d$ with $0<d<3120$.`, 2753, 0, r`$17\cdot2753=46801=15\cdot3120+1$.`, 'Private key'),
      nq('application', r`With $n=3233$ and $e=17$, encrypt $m=65$.`, 2790, 0, r`$65^{17}\bmod3233=2790$ by repeated squaring.`, 'Encryption'),
      nq('application', r`With $p=5$, $q=11$ and $e=3$, find $d$.`, 27, 0, r`$\varphi=40$ and $3\cdot27=81\equiv1$.`, 'Private key'),
      mc('concept', r`Why must $\gcd(e,\varphi(n))=1$?`, [
        [r`So that $e$ has an inverse $d$ mod $\varphi(n)$`, 'Correct: otherwise decryption is impossible.'],
        [r`So that $n$ is prime`, 'n is a product of two primes.'],
        ['So that encryption is fast', 'Speed comes from small e and repeated squaring.'],
        [r`So that $m<n$`, 'That is a separate requirement.'],
      ], 'The decryption exponent is the inverse of e.', 'Key generation'),
      mc('transfer', 'Two servers generated RSA keys n₁ and n₂ that accidentally share a prime factor. What can an attacker do?', [
        ['Compute gcd(n₁, n₂) to find the shared prime and factor both keys', 'Correct: the gcd is fast, unlike factoring.'],
        ['Nothing, since each key is still a product of two primes', 'The shared factor leaks through the gcd.'],
        ['Only read messages encrypted with e = 3', 'Both keys fall completely.'],
        ['Multiply the keys', 'That does not help.'],
      ], 'Euclid’s algorithm breaks keys with a shared prime.', 'Security'),
      mc('interpretation', r`A student decrypts with $d=2753$ and gets back 65 from 2790. What has been checked?`, [
        [r`That $m^{ed}\equiv m\pmod{3233}$ for this $m$`, 'Correct: one round trip works.'],
        ['That RSA is secure', 'Correctness is not security.'],
        ['That 3233 is prime', '3233 = 61 · 53.'],
        ['That every e works', 'Only e coprime to φ(n) works.'],
      ], 'A round trip checks correctness, not security.', 'Decryption'),
    ],
  },
];

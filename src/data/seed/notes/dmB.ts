import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Discrete Mathematics Units 3–4: recurrences, graphs and trees. */
export const dmB: NoteSpec[] = [
  {
    id: 'dm-u3-3-1',
    title: 'Recurrence Relations',
    core: r`A **recurrence relation** defines each term of a sequence from earlier terms; **initial conditions** fix where it starts.
- Arithmetic: $a_n=a_{n-1}+d$, so $a_n=a_0+nd$.
- Geometric: $a_n=ra_{n-1}$, so $a_n=a_0r^n$. Savings at 5% a year: $a_n=1.05\,a_{n-1}$.
- Fibonacci: $F_n=F_{n-1}+F_{n-2}$ with $F_0=0$, $F_1=1$.

**Setting up a recurrence** means splitting the objects of size $n$ by their first step.
- Binary strings of length $n$ with no two consecutive 1s: those starting with 0 are followed by any good string of length $n-1$; those starting with 1 must continue with 0 and then a good string of length $n-2$. So $s_n=s_{n-1}+s_{n-2}$, $s_1=2$, $s_2=3$, and $s_n=F_{n+2}$.
- Tilings of a $2\times n$ board by dominoes: the first column is one vertical domino or two horizontal ones covering two columns, so $t_n=t_{n-1}+t_{n-2}$ with $t_1=1$, $t_2=2$, and $t_n=F_{n+1}$.

Iterating a recurrence by hand or by computer always works; a **closed form** (next topic) gives the answer directly.`,
    terms: [
      ['Recurrence relation', 'A rule giving each term from earlier terms.'],
      ['Initial conditions', 'The first terms, needed to start the recurrence.'],
      ['Arithmetic sequence', 'aₙ = aₙ₋₁ + d.'],
      ['Geometric sequence', 'aₙ = r aₙ₋₁.'],
      ['Fibonacci numbers', 'F₀ = 0, F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂.'],
    ],
    math: [
      [r`a_n=a_0+nd,\qquad a_n=a_0r^n`, 'Arithmetic and geometric closed forms.'],
      [r`s_n=s_{n-1}+s_{n-2}`, 'Strings with no two consecutive 1s.'],
    ],
    example: {
      title: 'Strings without 11',
      q: 'How many binary strings of length 6 have no two consecutive 1s?',
      a: r`$s_1=2$, $s_2=3$, then $5, 8, 13, 21$. So $s_6=21=F_8$.`,
    },
    pitfall: ['“The recurrence aₙ = aₙ₋₁ + aₙ₋₂ determines the sequence.”', 'Only together with two initial conditions. The same rule gives the Fibonacci numbers, the Lucas numbers 2, 1, 3, 4, 7, … and many others.'],
    extension: ['Population models', 'Fibonacci introduced his numbers for a rabbit population; discrete-time models of populations, loans and epidemics are all recurrences.'],
    checks: [
      { p: r`With $a_0=3$ and $a_n=a_{n-1}+4$, what is $a_{10}$?`, hint: 'Arithmetic.', num: 43, tol: 0, why: r`$3+10\cdot4=43$.` },
      { p: r`With $a_0=1$ and $a_n=3a_{n-1}$, what is $a_5$?`, hint: 'Geometric.', num: 243, tol: 0, why: r`$3^5=243$.` },
    ],
    qs: [
      nq('application', 'How many binary strings of length 6 have no two consecutive 1s?', 21, 0, r`$2,3,5,8,13,21$.`, 'Setting up recurrences'),
      nq('application', r`€1000 grows by 5% a year: $a_n=1.05\,a_{n-1}$. What is $a_{10}$ (to the cent)?`, 1628.894626777442, 0.01, r`$1000\cdot1.05^{10}\approx1628.89$.`, 'Geometric recurrences'),
      nq('application', r`In how many ways can a $2\times8$ board be tiled by $1\times2$ dominoes?`, 34, 0, r`$t_n=t_{n-1}+t_{n-2}$ from $1,2$: $t_8=34$.`, 'Setting up recurrences'),
      mc('concept', 'Why does the recurrence for strings without 11 look back two steps?', [
        ['A string starting with 1 must continue with 0, using up two positions', 'Correct.'],
        ['Because strings have two letters', 'The alphabet size is not the reason.'],
        ['Because every recurrence has order 2', 'Many have order 1.'],
        ['Because of the initial conditions', 'Those come after the rule.'],
      ], 'Split by the first step and see how much is used up.', 'Setting up recurrences'),
      mc('transfer', 'A loan of L grows by monthly rate r and is paid down by P each month. Which recurrence models the balance?', [
        ['bₙ = (1 + r)bₙ₋₁ − P', 'Correct.'],
        ['bₙ = bₙ₋₁ − P', 'That ignores interest.'],
        ['bₙ = (1 + r)ⁿL', 'That ignores the payments.'],
        ['bₙ = bₙ₋₁ + bₙ₋₂', 'That is Fibonacci.'],
      ], 'Financial balances are first-order recurrences.', 'Modelling'),
      mc('interpretation', 'Two sequences follow aₙ = aₙ₋₁ + aₙ₋₂ but differ. What must be different?', [
        ['Their initial conditions', 'Correct.'],
        ['Their recurrence', 'It is the same.'],
        ['Nothing; they must be equal', 'Fibonacci and Lucas numbers differ.'],
        ['Their growth rate', 'Both grow like φⁿ.'],
      ], 'Rule plus initial conditions determine the sequence.', 'Initial conditions'),
    ],
  },
  {
    id: 'dm-u3-3-2',
    title: 'Solving Linear Recurrences',
    core: r`A **linear homogeneous recurrence with constant coefficients** has the form $a_n=c_1a_{n-1}+\dots+c_ka_{n-k}$. Try $a_n=r^n$: it works exactly when $r$ solves the **characteristic equation**
$$r^k=c_1r^{k-1}+\dots+c_k.$$

**Order 2.** For $a_n=c_1a_{n-1}+c_2a_{n-2}$ with roots $r_1,r_2$:
- distinct roots: $a_n=\alpha r_1^n+\beta r_2^n$;
- a repeated root $r$: $a_n=(\alpha+\beta n)r^n$.
The constants come from the initial conditions.

**Examples.**
- $a_n=a_{n-1}+2a_{n-2}$, $a_0=0$, $a_1=3$: roots $2$ and $-1$, so $a_n=2^n-(-1)^n$.
- $a_n=4a_{n-1}-4a_{n-2}$, $a_0=1$, $a_1=4$: double root 2, so $a_n=(1+n)2^n$.
- Fibonacci: roots $\varphi=\frac{1+\sqrt5}2$ and $\psi=\frac{1-\sqrt5}2$, giving **Binet’s formula** $F_n=\frac{\varphi^n-\psi^n}{\sqrt5}$. Since $|\psi|<1$, $F_{n+1}/F_n\to\varphi\approx1.618$.

**Non-homogeneous** recurrences $a_n=c_1a_{n-1}+\dots+f(n)$ add a particular solution to the general homogeneous one.`,
    terms: [
      ['Characteristic equation', 'The polynomial equation for r obtained by trying aₙ = rⁿ.'],
      ['Homogeneous recurrence', 'One with no term independent of the sequence.'],
      ['Repeated root', 'A double root r gives solutions rⁿ and n rⁿ.'],
      ['Binet’s formula', 'Fₙ = (φⁿ − ψⁿ)/√5.'],
      ['Golden ratio', 'φ = (1 + √5)/2 ≈ 1.618.'],
    ],
    math: [
      [r`a_n=\alpha r_1^n+\beta r_2^n\quad(r_1\ne r_2),\qquad a_n=(\alpha+\beta n)r^n\quad(\text{double root})`, 'Order-two solutions.'],
      [r`F_n=\frac{\varphi^n-\psi^n}{\sqrt5},\qquad\varphi,\psi=\frac{1\pm\sqrt5}2`, 'Binet’s formula.'],
    ],
    example: {
      title: 'A recurrence with roots 2 and −1',
      q: r`Solve $a_n=a_{n-1}+2a_{n-2}$ with $a_0=0$, $a_1=3$.`,
      a: r`$r^2=r+2$ gives $r=2,-1$. From $\alpha+\beta=0$ and $2\alpha-\beta=3$: $\alpha=1$, $\beta=-1$. So $a_n=2^n-(-1)^n$; for example $a_5=33$.`,
    },
    pitfall: ['“With a double root r, the solution is α rⁿ + β rⁿ.”', 'That is only one free constant. A double root needs (α + βn)rⁿ to fit two initial conditions.'],
    extension: ['Growth rates of algorithms', 'The largest root of the characteristic equation sets the growth rate. Naive recursive Fibonacci takes time proportional to φⁿ, which is why it is slow.'],
    checks: [
      { p: r`What is the larger root of the characteristic equation of $a_n=5a_{n-1}-6a_{n-2}$?`, hint: 'r² − 5r + 6 = 0.', num: 3, tol: 0, why: 'The roots are 2 and 3.' },
      { p: r`For $a_n=a_{n-1}+2a_{n-2}$ with $a_0=0$, $a_1=3$, what is $a_5$?`, hint: 'aₙ = 2ⁿ − (−1)ⁿ.', num: 33, tol: 0, why: r`$32+1=33$.` },
    ],
    qs: [
      nq('application', r`What is $F_{20}$?`, 6765, 0, r`Iterate or use Binet: $F_{20}=6765$.`, 'Fibonacci'),
      nq('application', r`For $a_n=4a_{n-1}-4a_{n-2}$ with $a_0=1$, $a_1=4$, what is $a_4$?`, 80, 0, r`$a_n=(1+n)2^n$, so $a_4=5\cdot16=80$.`, 'Repeated roots'),
      nq('application', r`What is $\lim F_{n+1}/F_n$?`, 1.618033988749895, 0.001, r`The golden ratio $\frac{1+\sqrt5}2$.`, 'Binet’s formula'),
      mc('concept', 'Why does trying aₙ = rⁿ work for linear recurrences with constant coefficients?', [
        ['Substituting rⁿ reduces the recurrence to a polynomial equation in r', 'Correct.'],
        ['Because every sequence is geometric', 'Most are combinations of geometric ones.'],
        ['Because r must be an integer', 'Roots can be irrational, like φ.'],
        ['It only works for order 1', 'It works for every order.'],
      ], 'The characteristic equation comes from trying rⁿ.', 'Characteristic equation'),
      mc('transfer', 'A recursive function calls itself on n − 1 and n − 2. Roughly how does its running time grow?', [
        ['Like φⁿ, the growth of the Fibonacci numbers', 'Correct.'],
        ['Linearly in n', 'Without memoisation, it repeats work.'],
        ['Like n²', 'It is exponential.'],
        ['Like 2ⁿ exactly', 'Close, but the base is φ ≈ 1.618.'],
      ], 'The call count satisfies a Fibonacci-like recurrence.', 'Growth rates'),
      mc('interpretation', 'Why is Fₙ the nearest integer to φⁿ/√5?', [
        ['Because |ψⁿ/√5| < 1/2 for every n ≥ 0', 'Correct: |ψ| < 1.'],
        ['Because φ is an integer', 'It is irrational.'],
        ['Because ψ = 0', 'ψ ≈ −0.618.'],
        ['It is not', 'It is, by Binet’s formula.'],
      ], 'The smaller root’s term is a vanishing correction.', 'Binet’s formula'),
    ],
  },
  {
    id: 'dm-u3-3-3',
    title: 'Divide-and-Conquer Recurrences',
    core: r`A **divide-and-conquer** algorithm splits a problem of size $n$ into $a$ subproblems of size $n/b$ and spends $f(n)$ on splitting and combining:
$$T(n)=a\,T(n/b)+f(n).$$
- **Binary search:** $T(n)=T(n/2)+1$, so $T(n)=\log_2n+1$ comparisons with $T(1)=1$; 11 for $n=1024$.
- **Merge sort:** $T(n)=2T(n/2)+n$ with $T(1)=0$, so $T(2^k)=k\,2^k$, that is $n\log_2n$.
- **Karatsuba multiplication:** $T(n)=3T(n/2)+O(n)$, so $T(n)=\Theta(n^{\log_23})\approx\Theta(n^{1.585})$, faster than the schoolbook $n^2$.

**Master theorem** (for $f(n)=\Theta(n^d)$): compare $a$ with $b^d$.
- $a<b^d$: $T(n)=\Theta(n^d)$;
- $a=b^d$: $T(n)=\Theta(n^d\log n)$;
- $a>b^d$: $T(n)=\Theta(n^{\log_ba})$.
For $T(n)=4T(n/2)+n$: $a=4>2$, so $\Theta(n^2)$.

The **recursion tree** explains it: level $j$ has $a^j$ subproblems of cost $f(n/b^j)$, and which levels dominate depends on whether these sums shrink, stay level or grow.`,
    terms: [
      ['Divide and conquer', 'Splitting a problem into smaller copies of itself.'],
      ['Recursion tree', 'The tree of subproblems, used to add up the work level by level.'],
      ['Master theorem', 'The rule comparing a with b^d.'],
      ['Θ notation', 'Growth up to constant factors.'],
    ],
    math: [
      [r`T(n)=aT(n/b)+\Theta(n^d)`, 'Divide-and-conquer recurrence.'],
      [r`T(n)=\Theta(n^d),\ \Theta(n^d\log n),\ \Theta(n^{\log_ba})\ \text{ as }a<,=,>b^d`, 'Master theorem.'],
    ],
    example: {
      title: 'Merge sort on 8 items',
      q: r`With $T(1)=0$ and $T(n)=2T(n/2)+n$, compute $T(8)$.`,
      a: r`$T(2)=2$, $T(4)=2\cdot2+4=8$, $T(8)=2\cdot8+8=24=8\log_28$.`,
    },
    pitfall: ['“Splitting into halves always gives n log n.”', 'It depends on the number of halves solved and the combining cost: T(n) = T(n/2) + 1 is log n, while T(n) = 4T(n/2) + n is n².'],
    extension: ['Fast Fourier transform', 'The FFT computes a discrete Fourier transform by two half-size transforms plus linear work, T(n) = 2T(n/2) + n, so n log n instead of n². It underlies digital audio, imaging and fast multiplication.'],
    checks: [
      { p: r`With $T(1)=0$ and $T(n)=2T(n/2)+n$, what is $T(8)$?`, hint: 'n log₂ n.', num: 24, tol: 0, why: r`$8\cdot3=24$.` },
      { p: r`With $T(1)=1$ and $T(n)=T(n/2)+1$, what is $T(1024)$?`, hint: 'log₂ 1024 + 1.', num: 11, tol: 0, why: r`$10+1=11$.` },
    ],
    qs: [
      nq('application', r`$T(n)=4T(n/2)+n$ grows like $n^e$. What is $e$?`, 2, 0, r`$a=4>b^d=2$: $e=\log_24=2$.`, 'Master theorem'),
      nq('application', r`Karatsuba’s recurrence $T(n)=3T(n/2)+n$ grows like $n^e$. What is $e$?`, 1.584962500721156, 0.001, r`$\log_23\approx1.585$.`, 'Master theorem'),
      nq('application', r`With $T(1)=0$ and $T(n)=2T(n/2)+n$, what is $T(1024)$?`, 10240, 0, r`$1024\cdot10$.`, 'Merge sort'),
      mc('concept', 'In the master theorem, what decides which case applies?', [
        ['How a compares with b^d', 'Correct: whether the work per level shrinks, stays or grows.'],
        ['Whether n is a power of b', 'That only simplifies the arithmetic.'],
        ['The value of T(1)', 'It does not change the growth rate.'],
        ['Whether a is even', 'Parity is irrelevant.'],
      ], 'Compare the branching with the shrinking of the work.', 'Master theorem'),
      mc('transfer', 'An algorithm splits n items into 2 halves, solves both and merges in constant time. How does its running time grow?', [
        ['Linearly, Θ(n)', 'Correct: a = 2 > b^d = 1, so Θ(n^(log₂2)) = Θ(n).'],
        ['Θ(n log n)', 'That needs linear merging.'],
        ['Θ(log n)', 'That needs only one half solved.'],
        ['Θ(n²)', 'That needs 4 halves.'],
      ], 'T(n) = 2T(n/2) + 1 is linear.', 'Applications'),
      mc('interpretation', 'For T(n) = 2T(n/2) + n, what does the recursion tree show?', [
        ['Each of the log₂ n levels costs n in total', 'Correct: hence n log₂ n.'],
        ['The top level dominates', 'All levels cost the same.'],
        ['The leaves dominate', 'That is the case a > b^d.'],
        ['The tree has n levels', 'It has log₂ n levels.'],
      ], 'Equal work per level gives the extra log factor.', 'Recursion trees'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'dm-u4-4-1',
    title: 'Graph Terminology',
    core: r`A **graph** $G=(V,E)$ has vertices and edges joining pairs of vertices. A **simple** graph has no loops and no repeated edges. Two vertices joined by an edge are **adjacent**; the **degree** of a vertex is its number of edges.

**Handshake lemma.** $\sum_v\deg v=2|E|$, since each edge has two ends. So every graph has an even number of vertices of odd degree.

**Special graphs.**
- **Complete graph** $K_n$: all $\binom n2$ edges.
- **Cycle** $C_n$ and **path** $P_n$.
- **Complete bipartite** $K_{m,n}$: two sides, every cross edge; $mn$ edges.
- **Cube** $Q_3$: 8 vertices, 12 edges, every degree 3.

**Degree sequences.** Not every list of numbers is the degree sequence of a simple graph. The **Havel–Hakimi** test removes the largest degree $d$ and subtracts 1 from the next $d$ degrees, repeating until all degrees are 0 (yes) or something goes negative (no). $(3,3,3,1)$ fails; $(3,3,2,2,2)$ works.

The **complement** $\bar G$ has the edges $G$ lacks; the complement of $C_5$ is again a 5-cycle. **Isomorphic** graphs are the same up to renaming vertices.`,
    terms: [
      ['Degree', 'The number of edges at a vertex.'],
      ['Handshake lemma', 'The degrees add up to twice the number of edges.'],
      ['Complete graph', 'Kₙ, every pair of vertices adjacent.'],
      ['Bipartite graph', 'Vertices split into two sides with edges only across.'],
      ['Isomorphism', 'A renaming of vertices preserving adjacency.'],
      ['Degree sequence', 'The list of degrees, usually in decreasing order.'],
    ],
    math: [
      [r`\sum_{v\in V}\deg v=2|E|`, 'Handshake lemma.'],
      [r`|E(K_n)|=\binom n2,\qquad|E(K_{m,n})|=mn`, 'Edge counts.'],
    ],
    example: {
      title: 'A degree sequence that fails',
      q: r`Is $(3,3,3,1)$ the degree sequence of a simple graph?`,
      a: r`Havel–Hakimi: remove a 3 and subtract 1 from the next three: $(2,2,0)$. Remove a 2: $(1,-1)$, negative. So no: two vertices of degree 3 would each need the degree-1 vertex.`,
    },
    pitfall: ['“Any list of degrees with an even sum is a degree sequence.”', 'An even sum is necessary but not enough: (3, 3, 3, 1) has an even sum and fails Havel–Hakimi.'],
    extension: ['Social networks', 'In a friendship network the degree is the number of friends; the handshake lemma says the average degree is twice the number of friendships divided by the number of people.'],
    checks: [
      { p: r`How many edges does $K_6$ have?`, hint: 'C(6, 2).', num: 15, tol: 0, why: r`$\binom62=15$.` },
      { p: 'A graph has 12 edges. What is the sum of its degrees?', hint: 'Handshake lemma.', num: 24, tol: 0, why: r`$2\cdot12=24$.` },
    ],
    qs: [
      nq('application', r`How many edges does the complement of $C_5$ have?`, 5, 0, r`$\binom52-5=5$.`, 'Complements'),
      nq('application', 'A graph has degree sequence (3, 3, 2, 2, 2). How many edges does it have?', 6, 0, r`$12/2=6$.`, 'Handshake lemma'),
      nq('application', r`How many edges does $K_{3,4}$ have?`, 12, 0, r`$3\cdot4=12$.`, 'Bipartite graphs'),
      mc('concept', 'Why must every graph have an even number of odd-degree vertices?', [
        ['The degrees sum to 2|E|, an even number', 'Correct.'],
        ['Because edges come in pairs', 'Edges need not pair up.'],
        ['Because graphs are bipartite', 'Most are not.'],
        ['It is false for large graphs', 'It holds for all graphs.'],
      ], 'The handshake lemma forces parity.', 'Handshake lemma'),
      mc('transfer', 'At a party, 7 guests each claim to have shaken exactly 3 hands. What can you conclude?', [
        ['Someone is wrong: seven odd degrees cannot occur', 'Correct: the degree sum 21 would be odd.'],
        ['There were 21 handshakes', 'Handshakes are half the degree sum.'],
        ['There were 10.5 handshakes', 'That is impossible, which is the point.'],
        ['The claims are consistent', 'They violate the handshake lemma.'],
      ], 'The degree sum must be even.', 'Handshake lemma'),
      mc('interpretation', 'What does it mean that two graphs are isomorphic?', [
        ['The vertices of one can be renamed to give exactly the other', 'Correct.'],
        ['They have the same number of vertices', 'Necessary, not sufficient.'],
        ['They have the same degree sequence', 'Also necessary, not sufficient.'],
        ['They are drawn the same way', 'Drawings do not matter.'],
      ], 'Isomorphism is sameness of structure.', 'Isomorphism'),
    ],
  },
  {
    id: 'dm-u4-4-2',
    title: 'Paths, Cycles and Connectivity',
    core: r`A **walk** is a sequence of vertices joined by edges; a **path** repeats no vertex; a **cycle** is a closed path. A graph is **connected** if every two vertices are joined by a path; otherwise it splits into **components**. A connected graph on $n$ vertices needs at least $n-1$ edges.

**Euler circuits.** A closed walk using every edge once exists exactly when the graph is connected (apart from isolated vertices) and **every degree is even**; an open Euler trail exists when exactly two degrees are odd. The Königsberg bridges graph has four odd vertices, so no walk crosses every bridge once.

**Hamiltonian cycles** visit every vertex once. No simple test is known; $K_n$ has $\frac{(n-1)!}2$ of them (12 for $K_5$).

**Counting walks.** With adjacency matrix $A$, the entry $(A^k)_{ij}$ counts walks of length $k$ from $i$ to $j$. In $K_4$, the number of walks of length $k$ between two different vertices is $\frac{3^k-(-1)^k}4$, and from a vertex back to itself $\frac{3^k+3(-1)^k}4$.`,
    terms: [
      ['Walk', 'A sequence of vertices with consecutive ones adjacent.'],
      ['Path', 'A walk with no repeated vertex.'],
      ['Connected graph', 'Every two vertices are joined by a path.'],
      ['Euler circuit', 'A closed walk using every edge exactly once.'],
      ['Hamiltonian cycle', 'A cycle through every vertex exactly once.'],
      ['Adjacency matrix', 'A with Aᵢⱼ = 1 when i and j are adjacent.'],
    ],
    math: [
      [r`(A^k)_{ij}=\#\{\text{walks of length }k\text{ from }i\text{ to }j\}`, 'Counting walks.'],
      [r`\text{Euler circuit}\iff\text{connected and every degree even}`, 'Euler’s theorem.'],
    ],
    example: {
      title: 'The bridges of Königsberg',
      q: 'Four land masses are joined by seven bridges, with degrees 5, 3, 3, 3. Can you cross every bridge exactly once and return?',
      a: 'No: an Euler circuit needs every degree even, and here all four are odd. Not even an open trail exists, which needs exactly two odd degrees.',
    },
    pitfall: ['“Euler circuits and Hamiltonian cycles are equally easy to find.”', 'Euler circuits have a simple degree test and fast algorithms; deciding whether a Hamiltonian cycle exists is NP-complete.'],
    extension: ['Route planning', 'Snow ploughs and postal routes want to traverse every street once: that is an Euler problem. Delivery routes visiting every address once are Hamiltonian, much harder.'],
    checks: [
      { p: 'How many vertices of odd degree does the Königsberg bridges graph have?', hint: 'Degrees 5, 3, 3, 3.', num: 4, tol: 0, why: 'All four are odd.' },
      { p: 'What is the fewest edges a connected graph on 10 vertices can have?', hint: 'A tree.', num: 9, tol: 0, why: r`$n-1=9$.` },
    ],
    qs: [
      nq('application', r`How many walks of length 2 join two given different vertices of $K_4$?`, 2, 0, 'Go through either of the other two vertices.', 'Counting walks'),
      nq('application', r`How many Hamiltonian cycles does $K_5$ have (as cycles, ignoring start and direction)?`, 12, 0, r`$\frac{4!}2=12$.`, 'Hamiltonian cycles'),
      nq('application', r`How many closed walks of length 3 start and end at a given vertex of $K_4$?`, 6, 0, r`$\frac{27-3}4=6$: around one of the 3 triangles, in 2 directions.`, 'Counting walks'),
      mc('concept', 'When does a connected graph have an Euler circuit?', [
        ['When every vertex has even degree', 'Correct.'],
        ['When every vertex has odd degree', 'Then no Euler circuit exists.'],
        ['When it has a Hamiltonian cycle', 'That is unrelated.'],
        ['Always', 'Königsberg is a counterexample.'],
      ], 'Each visit uses an edge in and an edge out.', 'Euler circuits'),
      mc('transfer', 'A street sweeper must cover every street of a district once and return to the depot. Which question is this?', [
        ['Whether the street graph has an Euler circuit', 'Correct.'],
        ['Whether it has a Hamiltonian cycle', 'That visits intersections, not streets.'],
        ['Whether it is planar', 'Not the question.'],
        ['Whether it is a tree', 'Not the question.'],
      ], 'Covering every edge is Euler’s problem.', 'Applications'),
      mc('interpretation', 'What does (A³)ᵢᵢ count?', [
        ['Closed walks of length 3 at vertex i, twice the triangles through i', 'Correct.'],
        ['The degree of i', 'That is (A²)ᵢᵢ.'],
        ['Paths of length 3 from i', 'Walks may repeat vertices.'],
        ['The number of edges', 'Not from a diagonal entry.'],
      ], 'Matrix powers count walks.', 'Adjacency matrix'),
    ],
  },
  {
    id: 'dm-u4-4-3',
    title: 'Trees',
    core: r`A **tree** is a connected graph with no cycles. For a graph $T$ on $n$ vertices the following are equivalent:
- $T$ is a tree;
- $T$ is connected with $n-1$ edges;
- $T$ has no cycles and $n-1$ edges;
- every two vertices are joined by exactly one path.
Every tree with at least two vertices has at least two **leaves** (vertices of degree 1).

**Rooted trees.** Choosing a root orders the tree in levels. A **full binary tree** has 0 or 2 children at each vertex, and $i$ internal vertices give $i+1$ leaves. A complete binary tree with $2^h-1$ vertices has $h$ levels.

**Spanning trees** of a connected graph keep all vertices and enough edges to connect them. **Cayley’s formula:** $K_n$ has $n^{n-2}$ spanning trees (labelled trees on $n$ vertices), 125 for $n=5$. The **matrix-tree theorem** counts spanning trees of any graph as a determinant of the Laplacian with one row and column deleted: $K_4$ with one edge removed has 8, the cycle $C_n$ has $n$.`,
    terms: [
      ['Tree', 'A connected graph without cycles.'],
      ['Leaf', 'A vertex of degree 1.'],
      ['Rooted tree', 'A tree with one vertex chosen as the root.'],
      ['Spanning tree', 'A tree containing every vertex of a graph.'],
      ['Cayley’s formula', 'There are nⁿ⁻² labelled trees on n vertices.'],
      ['Laplacian matrix', 'Degree matrix minus adjacency matrix.'],
    ],
    math: [
      [r`|E(T)|=|V(T)|-1`, 'Edges of a tree.'],
      [r`\tau(K_n)=n^{n-2}`, 'Cayley’s formula.'],
    ],
    example: {
      title: 'Spanning trees of a square with one diagonal',
      q: r`How many spanning trees does $K_4$ minus one edge have?`,
      a: r`$K_4$ has $4^2=16$ spanning trees, and each edge lies in the same number of them: $16\cdot3/6=8$ contain a given edge. Removing it leaves $16-8=8$. The matrix-tree theorem gives the same.`,
    },
    pitfall: ['“A graph with n − 1 edges is a tree.”', 'Only if it is also connected (or acyclic). A triangle plus an isolated vertex has 3 = 4 − 1 edges and is not a tree.'],
    extension: ['Network design', 'A minimum spanning tree connects all sites with the least total cable; Kruskal’s and Prim’s greedy algorithms find it.'],
    checks: [
      { p: 'How many edges does a tree on 20 vertices have?', hint: 'n − 1.', num: 19, tol: 0, why: 'Trees have one edge fewer than vertices.' },
      { p: 'A full binary tree has 7 internal vertices. How many leaves does it have?', hint: 'i + 1.', num: 8, tol: 0, why: 'Each internal vertex adds one more leaf than it removes.' },
    ],
    qs: [
      nq('application', 'How many labelled trees are there on 5 vertices?', 125, 0, r`$5^3=125$.`, 'Cayley’s formula'),
      nq('application', r`How many spanning trees does $K_4$ minus one edge have?`, 8, 0, r`$16-8=8$.`, 'Spanning trees'),
      nq('application', 'How many levels does a complete binary tree with 1023 vertices have?', 10, 0, r`$2^{10}-1=1023$.`, 'Rooted trees'),
      mc('concept', 'Why is a tree minimally connected?', [
        ['Removing any edge disconnects it, because each edge is the only path between its ends', 'Correct.'],
        ['Because it has no leaves', 'Trees have at least two leaves.'],
        ['Because it has n edges', 'It has n − 1.'],
        ['Because it is bipartite', 'True but not the reason.'],
      ], 'Unique paths make every edge essential.', 'Trees'),
      mc('transfer', 'Ten towns must be linked by roads so that every town can reach every other, using as few roads as possible. How many roads?', [
        ['9, forming a spanning tree', 'Correct.'],
        ['10', 'One road would be redundant.'],
        ['45', 'That links every pair directly.'],
        ['5', 'Too few to connect 10 towns.'],
      ], 'Minimal connected networks are trees.', 'Spanning trees'),
      mc('interpretation', 'What does Cayley’s formula nⁿ⁻² count?', [
        ['The labelled trees on n vertices, that is, spanning trees of Kₙ', 'Correct.'],
        ['The unlabelled trees on n vertices', 'Far fewer: 3 for n = 5.'],
        ['The edges of Kₙ', 'That is C(n, 2).'],
        ['The paths in Kₙ', 'Not that.'],
      ], 'Labels make different drawings different trees.', 'Cayley’s formula'),
    ],
  },
  {
    id: 'dm-u4-4-4',
    title: 'Planarity and Colouring',
    core: r`A graph is **planar** if it can be drawn in the plane without crossing edges. For a connected planar drawing with $V$ vertices, $E$ edges and $F$ faces (counting the outer face), **Euler’s formula** holds:
$$V-E+F=2.$$
The cube has $8-12+6=2$.

**Consequences.** In a simple planar graph with $V\ge3$, each face has at least 3 edges, so $E\le3V-6$; if there are no triangles (for example bipartite), $E\le2V-4$. Hence
- $K_5$ is not planar: $10>3\cdot5-6=9$;
- $K_{3,3}$ is not planar: $9>2\cdot6-4=8$.
**Kuratowski’s theorem:** a graph is planar exactly when it contains no subdivision of $K_5$ or $K_{3,3}$.

**Colouring.** A proper colouring gives adjacent vertices different colours; the least number of colours is the **chromatic number** $\chi(G)$. $\chi(K_n)=n$, a bipartite graph has $\chi\le2$, and odd cycles need 3. The **four colour theorem:** every planar graph has $\chi\le4$. The **chromatic polynomial** counts colourings with $k$ colours: $k(k-1)^{n-1}$ for a tree, $(k-1)^n+(-1)^n(k-1)$ for $C_n$.`,
    terms: [
      ['Planar graph', 'A graph that can be drawn without edge crossings.'],
      ['Face', 'A region of a planar drawing, including the outer one.'],
      ['Euler’s formula', 'V − E + F = 2 for connected planar drawings.'],
      ['Chromatic number', 'The fewest colours in a proper colouring.'],
      ['Chromatic polynomial', 'The number of proper colourings with k colours.'],
    ],
    math: [
      [r`V-E+F=2,\qquad E\le3V-6`, 'Euler’s formula and the edge bound.'],
      [r`P(C_n,k)=(k-1)^n+(-1)^n(k-1)`, 'Colourings of a cycle.'],
    ],
    example: {
      title: 'Why K₅ is not planar',
      q: r`Use Euler’s formula to show $K_5$ cannot be drawn without crossings.`,
      a: r`If it could, each face would have at least 3 edges and each edge borders 2 faces, so $3F\le2E=20$ and $F\le6$. Then $V-E+F\le5-10+6=1<2$, contradicting Euler’s formula.`,
    },
    pitfall: ['“A graph drawn with crossings is not planar.”', 'Planarity asks whether some drawing avoids crossings. K₄ is usually drawn as a square with both diagonals crossing, but it is planar.'],
    extension: ['Scheduling', 'Exams that share a student cannot be at the same time. Colour a graph of exams with clashes as edges: the chromatic number is the fewest time slots needed.'],
    checks: [
      { p: 'The cube has 8 vertices and 12 edges. How many faces does Euler’s formula give?', hint: 'V − E + F = 2.', num: 6, tol: 0, why: r`$2-8+12=6$.` },
      { p: r`What is the chromatic number of $C_5$?`, hint: 'An odd cycle.', num: 3, tol: 0, why: 'Two colours would have to alternate around an odd cycle.' },
    ],
    qs: [
      nq('application', 'What is the largest number of edges a simple planar graph on 10 vertices can have?', 24, 0, r`$3\cdot10-6=24$.`, 'Edge bound'),
      nq('application', r`How many proper 3-colourings does $C_4$ have?`, 18, 0, r`$(3-1)^4+(3-1)=18$.`, 'Chromatic polynomial'),
      nq('application', r`A planar graph on 6 vertices with no triangles has at most how many edges?`, 8, 0, r`$2\cdot6-4=8$, which is why $K_{3,3}$ with 9 edges is not planar.`, 'Edge bound'),
      mc('concept', 'Why does E ≤ 3V − 6 hold in a simple planar graph with V ≥ 3?', [
        ['Every face has at least 3 edges and every edge borders at most 2 faces, so 3F ≤ 2E; Euler’s formula does the rest', 'Correct.'],
        ['Because every vertex has degree at most 6', 'Not true in general.'],
        ['Because planar graphs are trees', 'Most are not.'],
        ['It is an axiom', 'It follows from Euler’s formula.'],
      ], 'Count edge–face incidences.', 'Edge bound'),
      mc('transfer', 'Exams are scheduled so that no student has two at once. What does the chromatic number of the clash graph give?', [
        ['The fewest time slots needed', 'Correct.'],
        ['The number of students', 'Not that.'],
        ['The number of clashes', 'That is the number of edges.'],
        ['The longest exam', 'Not that.'],
      ], 'Colours are time slots.', 'Colouring'),
      mc('interpretation', 'Why does the four colour theorem not say every graph is 4-colourable?', [
        ['It applies only to planar graphs; K₅ needs 5 colours', 'Correct.'],
        ['Because it is unproved', 'It was proved in 1976.'],
        ['Because colourings are not unique', 'Irrelevant.'],
        ['It does say that', 'It does not.'],
      ], 'Planarity is the hypothesis.', 'Four colour theorem'),
    ],
  },
];

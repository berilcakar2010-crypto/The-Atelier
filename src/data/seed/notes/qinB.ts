import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Quantum Information Units 4–6: algorithms, error correction and
 * cryptography. h(p) = −p log₂ p − (1 − p) log₂(1 − p) is the binary entropy.
 */
export const qinB: NoteSpec[] = [
  {
    id: 'qin-u4-4-1',
    title: 'Oracle Algorithms and Grover’s Search',
    core: r`**Oracles.** Many quantum speed-ups are stated for a black-box function $f$ given as a unitary **oracle** $|x\rangle|y\rangle\mapsto|x\rangle|y\oplus f(x)\rangle$. With the target in $|-\rangle$, the oracle simply flips the sign of $|x\rangle$ when $f(x)=1$: **phase kickback**.

**Deutsch–Jozsa.** Promised that $f:\{0,1\}^n\to\{0,1\}$ is constant or balanced, a quantum computer decides which with one query: Hadamards, the oracle, Hadamards, and the outcome $0\cdots0$ appears with certainty only if $f$ is constant. A deterministic classical method may need $2^{n-1}+1$ queries in the worst case, 513 for $n=10$.

**Grover’s search.** Among $N$ items, $M$ are marked. Start in the uniform superposition and repeat the **Grover iteration**: the oracle’s sign flip, then reflection about the mean. Writing $\sin\theta=\sqrt{M/N}$, after $k$ iterations
$$P_k=\sin^2\big((2k+1)\theta\big).$$
- Each iteration turns the state by $2\theta$ towards the marked items.
- The best number is the integer nearest $\pi/(4\theta)-1/2\approx\frac\pi4\sqrt{N/M}$: 25 for $N=1024$, $M=1$, reaching $P=0.9995$.
- For $N=4$ one iteration finds the item with certainty; for $N=8$ it gives 0.781.
- Going past the optimum makes things worse: the state turns past the target.

**How big is the speed-up?** Classical search needs about $N/2$ queries on average; Grover needs about $\frac\pi4\sqrt N$. This square-root speed-up is optimal: no quantum algorithm searches an unstructured list faster (Bennett, Bernstein, Brassard and Vazirani, 1997).`,
    terms: [
      ['Oracle', 'A unitary that evaluates a black-box function reversibly.'],
      ['Phase kickback', 'With the target in |−⟩, an oracle multiplies |x⟩ by (−1)^f(x).'],
      ['Deutsch–Jozsa algorithm', 'Decides constant versus balanced with one quantum query.'],
      ['Grover iteration', 'Oracle sign flip followed by reflection about the mean amplitude.'],
      ['Amplitude amplification', 'The general method of turning a state towards a target by repeated reflections.'],
    ],
    math: [
      [r`\sin\theta=\sqrt{M/N}`, 'Grover angle.'],
      [r`P_k=\sin^2\big((2k+1)\theta\big)`, 'Success probability after k iterations.'],
      [r`k_{\text{opt}}\approx\frac\pi4\sqrt{N/M}`, 'Optimal number of iterations.'],
    ],
    example: {
      title: 'Searching 1024 items',
      q: r`How many Grover iterations find one marked item among 1024, and with what probability?`,
      a: r`$\theta=\arcsin(1/32)=0.03126$; $\pi/(4\theta)-1/2=24.6$, so 25 iterations, giving $\sin^2(51\theta)\approx0.9995$.`,
    },
    pitfall: ['“More Grover iterations always help.”', 'Past the optimum the state rotates away from the target; at about twice the optimum the probability is near zero again.'],
    extension: ['Unknown M', 'If the number of solutions is unknown, picking the iteration count at random from a growing range still finds a solution in O(√(N/M)) expected queries.'],
    checks: [
      { p: 'How many Grover iterations are best for N = 1024 with one marked item?', hint: r`Nearest integer to $\pi/(4\theta)-1/2$, $\sin\theta=1/32$.`, num: 25, tol: 0, why: 'π/(4 × 0.031255) − 0.5 ≈ 24.6, so 25.' },
      { p: 'What is the success probability after those 25 iterations? Four decimals.', hint: r`$\sin^2(51\theta)$.`, num: 0.9995, tol: 0.0001, why: 'sin²(51 × 0.031255) ≈ 0.9995.' },
    ],
    qs: [
      nq('application', 'How many queries might a deterministic classical method need, in the worst case, for Deutsch–Jozsa with n = 10?', 513, 0, r`$2^{n-1}+1=513$.`, 'Deutsch–Jozsa algorithm'),
      nq('application', 'What is the success probability after one Grover iteration for N = 4, M = 1?', 1, 0.0005, r`$\theta=30^\circ$, so $\sin^2 90^\circ=1$.`, 'Grover iteration'),
      nq('application', 'What is the success probability after one Grover iteration for N = 8, M = 1? Three decimals.', 0.781, 0.001, r`$\sin^2(3\arcsin(1/\sqrt8))=0.78125$.`, 'Grover iteration'),
      mc('concept', 'Why does a Grover iteration raise the amplitude of the marked item?', [
        ['The sign flip puts it below the mean, and reflecting about the mean lifts it well above', 'Correct.'],
        ['The oracle copies the marked item', 'Oracles do not copy.'],
        ['It measures the register and keeps good results', 'There is no measurement until the end.'],
        ['It adds energy to the marked state', 'Gates are unitary; nothing is added.'],
      ], 'Two reflections make a rotation by 2θ towards the target.', 'Grover iteration'),
      mc('transfer', 'A database grows from 10⁶ to 10⁸ entries. By what factor does the Grover iteration count grow?', [
        ['10', 'Correct: √100.'],
        ['100', 'That is the classical factor.'],
        ['2', 'The count scales as √N, not log N.'],
        ['It does not change', 'It grows as √N.'],
      ], 'k ∝ √N.', 'Grover iteration'),
      mc('interpretation', 'A Grover run on N = 1024 stops after 50 iterations and finds the item only 0.02 % of the time. Why?', [
        ['It overshot: 50 iterations turns the state about twice the optimal angle', 'Correct.'],
        ['The oracle is broken', 'A working oracle gives this result.'],
        ['N is too large for Grover', 'Grover works for any N.'],
        ['Decoherence', 'An ideal simulation gives the same.'],
      ], 'P₅₀ = sin²(101θ) ≈ 0.0002.', 'Amplitude amplification'),
    ],
  },
  {
    id: 'qin-u4-4-2',
    title: 'The Quantum Fourier Transform and Shor’s Algorithm',
    core: r`**The quantum Fourier transform** on $n$ qubits ($Q=2^n$) maps
$$|x\rangle\mapsto\frac1{\sqrt Q}\sum_{y=0}^{Q-1}e^{2\pi ixy/Q}|y\rangle.$$
It needs only $n$ Hadamards and $n(n-1)/2$ controlled phase rotations, $n(n+1)/2$ gates in all (36 for $n=8$), plus swaps to reverse the order. The classical fast Fourier transform of $2^n$ numbers takes about $n2^n$ steps; but the QFT’s output is a quantum state, readable only by measurement.

**Period finding.** For $f(x)=a^x\bmod N$, the smallest $r$ with $a^r\equiv1$ is the **order** of $a$:
- $7^4=2401=160\times15+1$, so the order of 7 mod 15 is 4;
- the order of 2 mod 21 is 6.
A first register of about $2\log_2N$ qubits (8 for $N=15$) is put in superposition, $f$ is computed into a second register, and the QFT of the first concentrates the amplitude near multiples of $Q/r$. Measuring $y\approx kQ/r$ and expanding $y/Q$ as a **continued fraction** reveals $r$.

**From period to factors.** If $r$ is even and $a^{r/2}\not\equiv-1$, then
$$\gcd(a^{r/2}\pm1,N)$$
are nontrivial factors:
- for $N=15$, $a=7$: $7^2=49$, and $\gcd(48,15)=3$, $\gcd(50,15)=5$;
- for $N=21$, $a=2$: $\gcd(2^3-1,21)=7$.
A random $a$ works with probability at least $1/2$.

**Why it matters.** The best known classical factoring methods take time growing faster than any polynomial in the number of digits; Shor’s algorithm takes polynomial time. RSA and elliptic-curve cryptography would fall to a large fault-tolerant quantum computer, which is why post-quantum cryptography is being standardised now.`,
    terms: [
      ['Quantum Fourier transform', 'The unitary |x⟩ → Q^(−1/2) Σ e^(2πixy/Q)|y⟩, built from n(n+1)/2 gates.'],
      ['Order', 'The smallest r with a^r ≡ 1 (mod N).'],
      ['Period finding', 'Using the QFT to find the period of a function evaluated in superposition.'],
      ['Continued fraction', 'The expansion that recovers r from a measured y/Q.'],
      ['Shor’s algorithm', 'Factoring in polynomial time by finding the order of a random a mod N.'],
    ],
    math: [
      [r`|x\rangle\mapsto\tfrac1{\sqrt Q}\sum_ye^{2\pi ixy/Q}|y\rangle`, 'Quantum Fourier transform.'],
      [r`a^r\equiv1\pmod N`, 'Order of a.'],
      [r`\gcd(a^{r/2}\pm1,N)`, 'Factors from an even order.'],
    ],
    example: {
      title: 'Factoring 15',
      q: r`Use $a=7$ to factor $N=15$.`,
      a: r`$7^1=7$, $7^2=49\equiv4$, $7^3\equiv28\equiv13$, $7^4\equiv91\equiv1$, so $r=4$. Then $\gcd(7^2-1,15)=\gcd(48,15)=3$ and $\gcd(50,15)=5$.`,
    },
    pitfall: ['“The QFT makes the Fourier transform exponentially faster for any data.”', 'Loading 2ⁿ classical numbers takes 2ⁿ steps, and the output cannot be read out; the speed-up only helps when the input is prepared and the output measured cleverly, as in period finding.'],
    extension: ['Discrete logarithms', 'The same period-finding idea solves the discrete logarithm problem, which is why elliptic-curve cryptography is as exposed as RSA.'],
    checks: [
      { p: 'What is the order of 7 modulo 15?', hint: 'Compute powers of 7 mod 15.', num: 4, tol: 0, why: '7, 4, 13, 1.' },
      { p: 'How many gates (Hadamards and controlled phases, without swaps) does the QFT on 8 qubits use?', hint: r`$n(n+1)/2$.`, num: 36, tol: 0, why: '8 × 9/2 = 36.' },
    ],
    qs: [
      nq('application', 'What is the order of 2 modulo 21?', 6, 0, r`$2^6=64=3\times21+1$.`, 'Order'),
      nq('application', 'With r = 6 for a = 2 and N = 21, what is gcd(2³ − 1, 21)?', 7, 0, r`$\gcd(7,21)=7$.`, 'Shor’s algorithm'),
      nq('application', 'How many qubits does the first register need for N = 15, taking 2⌈log₂ N⌉?', 8, 0, r`$\lceil\log_215\rceil=4$, doubled to 8.`, 'Period finding'),
      mc('concept', 'Why does the QFT reveal the period r?', [
        ['Amplitudes add up only near multiples of Q/r, so measurement lands there', 'Correct.'],
        ['It computes r directly in one register', 'r comes from post-processing the measured y.'],
        ['It tries every r in parallel and keeps the right one', 'Parallelism alone gives nothing; interference does.'],
        ['It measures f(x) many times', 'f is computed once, in superposition.'],
      ], 'Constructive interference picks out the frequencies of a periodic state.', 'Quantum Fourier transform'),
      mc('transfer', 'For N = 15 the order of a = 14 is 2, but 14¹ ≡ −1. What happens?', [
        ['The gcds are trivial, so pick another a', 'Correct.'],
        ['The factors are 14 and 1', 'Those are not factors of 15.'],
        ['Shor’s algorithm fails for N = 15', 'Other a work.'],
        ['Use r = 4 instead', 'r is the order; 14 has order 2.'],
      ], 'a^(r/2) ≡ −1 gives gcd(N, N) and gcd(0 + …) trivial results.', 'Shor’s algorithm'),
      mc('interpretation', 'A press release says a quantum computer “factored 21 with Shor’s algorithm”. What should you check first?', [
        ['Whether the circuit used knowledge of the answer to simplify the order-finding step', 'Correct: many small demonstrations are “compiled” using the known period.'],
        ['Whether 21 is prime', 'It is 3 × 7.'],
        ['Whether RSA is now broken', 'Factoring 21 says nothing about 2048-bit numbers.'],
        ['Whether the QFT was used', 'Its use alone does not make it a full demonstration.'],
      ], 'Small demonstrations often shortcut the hard part.', 'Period finding'),
    ],
  },
  {
    id: 'qin-u5-5-1',
    title: 'The Bit-Flip Code and Shor’s Code',
    core: r`**The problem.** Quantum states cannot be copied (topic 6.1), errors are continuous, and measuring destroys superpositions. Error correction works anyway.

**The three-qubit bit-flip code.** Encode
$$\alpha|0\rangle+\beta|1\rangle\ \mapsto\ \alpha|000\rangle+\beta|111\rangle$$
with two CNOTs; this is not a copy of the state, but entangles it across three qubits.
- Measuring the parities $Z_1Z_2$ and $Z_2Z_3$ gives a two-bit **syndrome**: four patterns, one for “no error” and one for each qubit flipped.
- The syndrome says which qubit flipped but nothing about $\alpha$ and $\beta$, so the superposition survives.
- An $X$ on the flagged qubit repairs it.

**How much it helps.** If each qubit flips independently with probability $p$, the code fails only when two or three flip:
$$p_L=3p^2-2p^3,$$
0.028 at $p=0.1$ and $2.98\times10^{-4}$ at $p=0.01$. It helps whenever $p<1/2$; a logical error rate of 1 % needs $p=0.0589$.

**Phase flips.** A $Z$ error is a bit flip in the $|\pm\rangle$ basis, so encoding in $|{+}{+}{+}\rangle$, $|{-}{-}{-}\rangle$ protects against it. The bit-flip code alone cannot see a $Z$ error, and a $Y$ error is repaired only as far as its bit flip.

**Shor’s nine-qubit code** (1995) nests the two: three blocks of the phase-flip code, each made of three qubits of the bit-flip code. It corrects any error on one qubit. Any single-qubit error is a combination of $1$, $X$, $Y$ and $Z$, and the syndrome measurement collapses it onto one of them: **errors are discretised**.`,
    terms: [
      ['Repetition code', 'α|0⟩ + β|1⟩ → α|000⟩ + β|111⟩, protecting against one bit flip.'],
      ['Syndrome', 'The parity measurements that locate an error without revealing the encoded state.'],
      ['Logical error rate', 'The probability that correction fails; 3p² − 2p³ for the three-qubit code.'],
      ['Shor code', 'A nine-qubit code that corrects any single-qubit error.'],
      ['Error discretisation', 'Syndrome measurement projects a continuous error onto a Pauli error.'],
    ],
    math: [
      [r`\alpha|0\rangle+\beta|1\rangle\mapsto\alpha|000\rangle+\beta|111\rangle`, 'Bit-flip encoding.'],
      [r`p_L=3p^2-2p^3`, 'Failure probability of the three-qubit code.'],
      [r`E=e_0\mathbb 1+e_1X+e_2Y+e_3Z`, 'Any single-qubit error in the Pauli basis.'],
    ],
    example: {
      title: 'A 10 % error rate',
      q: r`Each qubit flips with probability 0.1. How often does the three-qubit code fail?`,
      a: r`$3(0.1)^2-2(0.1)^3=0.03-0.002=0.028$, against 0.1 unprotected.`,
    },
    pitfall: ['“Encoding copies the qubit three times.”', 'α|000⟩ + β|111⟩ is not |ψ⟩|ψ⟩|ψ⟩; the no-cloning theorem forbids that, but entangled redundancy is allowed.'],
    extension: ['Measuring parities without measuring qubits', 'Each parity is copied onto an ancilla qubit with two CNOTs, and only the ancilla is measured, so the data qubits are never observed individually.'],
    checks: [
      { p: 'Each qubit flips with probability 0.1. What is the logical error rate of the three-qubit code? Three decimals.', hint: r`$3p^2-2p^3$.`, num: 0.028, tol: 0.0005, why: '0.03 − 0.002 = 0.028.' },
      { p: 'How many distinct syndrome patterns does the three-qubit bit-flip code have?', hint: 'Two parity bits.', num: 4, tol: 0, why: '2² = 4: no error, or qubit 1, 2 or 3 flipped.' },
    ],
    qs: [
      nq('application', 'At p = 0.01, what is the three-qubit code’s logical error rate, in units of 10⁻⁴? Two decimals.', 2.98, 0.01, r`$3\times10^{-4}-2\times10^{-6}=2.98\times10^{-4}$.`, 'Logical error rate'),
      nq('application', 'How many physical qubits does Shor’s code use per logical qubit?', 9, 0, r`Three blocks of three.`, 'Shor code'),
      nq('application', 'Above what flip probability p does the three-qubit code stop helping? One decimal.', 0.5, 0.005, r`$3p^2-2p^3=p$ gives $(2p-1)(p-1)=0$, so $p=1/2$.`, 'Repetition code'),
      mc('concept', 'Why does measuring the syndrome not destroy the encoded superposition?', [
        ['The parities have the same value for |000⟩ and |111⟩, so they reveal nothing about α and β', 'Correct.'],
        ['The measurement is very gentle', 'It is a full projective measurement of the parities.'],
        ['The state is copied first', 'Copying is impossible.'],
        ['The superposition is restored afterwards', 'It is never disturbed.'],
      ], 'Syndromes measure the error, not the data.', 'Syndrome'),
      mc('transfer', 'The bit-flip code suffers a Z error on qubit 2. What happens?', [
        ['The syndrome reads “no error” and the logical state picks up a sign flip', 'Correct.'],
        ['The code corrects it', 'Z commutes with the parity checks, so it is invisible.'],
        ['The code flags qubit 2', 'Z does not change any Z parity.'],
        ['The state becomes |000⟩', 'Z only changes the relative sign.'],
      ], 'Phase errors need a phase-flip code, as in Shor’s construction.', 'Repetition code'),
      mc('interpretation', 'A device shows a logical error rate of 3 % with physical flips at 1 %. What does this suggest?', [
        ['Errors are not independent or the syndrome circuit adds errors', 'Correct: the ideal code would give 0.03 %.'],
        ['The code is working as designed', 'It should give about 3 × 10⁻⁴.'],
        ['Three-qubit codes cannot work', 'They work when errors are rare and independent.'],
        ['The physical error rate must be 3 %', 'It was measured as 1 %.'],
      ], 'Correlated errors and faulty ancillas defeat the simple estimate.', 'Logical error rate'),
    ],
  },
  {
    id: 'qin-u5-5-2',
    title: 'Stabiliser Codes and Fault Tolerance',
    core: r`**Stabilisers.** Many codes are best described by the Pauli operators that leave every codeword unchanged. The bit-flip code is stabilised by $Z_1Z_2$ and $Z_2Z_3$. A code on $n$ qubits encoding $k$ has $n-k$ independent stabiliser generators, and measuring them gives the syndrome.

**Code parameters.** A code is written $[[n,k,d]]$:
- $n$ physical qubits, $k$ logical qubits, and **distance** $d$, the weight of the smallest undetectable error;
- it corrects $t=\lfloor(d-1)/2\rfloor$ arbitrary errors: 3 for $d=7$.

**Examples.**
- The **five-qubit code** $[[5,1,3]]$ is the smallest that corrects any single error. It saturates the quantum Hamming bound: $2^{n-k}=16$ syndromes for $1+3n=16$ possible errors (none, or $X$, $Y$ or $Z$ on one of five qubits).
- **Steane’s code** $[[7,1,3]]$ and **Shor’s code** $[[9,1,3]]$.
- The **surface code** places qubits on a grid and checks only neighbouring groups of four. The rotated layout of distance $d$ uses $d^2$ data qubits and $d^2-1$ measure qubits: 17 for $d=3$, 49 for $d=5$.

**Fault tolerance.** Gates, measurements and the correction itself are faulty. Circuits designed so that one fault causes at most one error per block give the **threshold theorem**: if the physical error rate $p$ is below a threshold $p_{\text{th}}$, logical errors fall exponentially with distance. A common estimate for the surface code is
$$p_L\approx0.1\,(p/p_{\text{th}})^{(d+1)/2},$$
with $p_{\text{th}}\approx1\%$. At $p/p_{\text{th}}=0.1$, $d=5$ gives $10^{-4}$, and reaching $10^{-9}$ needs $d=15$.

**Where things stand.** In 2024 a superconducting surface-code memory showed logical errors falling as $d$ grew from 3 to 7, the first clear operation below threshold. Useful algorithms are still estimated to need millions of physical qubits.`,
    terms: [
      ['Stabiliser', 'A Pauli operator that leaves every codeword unchanged.'],
      ['Code distance', 'The weight d of the smallest undetectable error; t = ⌊(d − 1)/2⌋ errors are corrected.'],
      ['Five-qubit code', 'The [[5,1,3]] code, the smallest that corrects any single-qubit error.'],
      ['Surface code', 'A code with local four-qubit checks on a grid and a threshold near 1 %.'],
      ['Threshold theorem', 'Below a physical error rate p_th, logical errors can be made arbitrarily small.'],
    ],
    math: [
      [r`[[n,k,d]],\quad t=\lfloor(d-1)/2\rfloor`, 'Code parameters.'],
      [r`2^{n-k}\ge1+3n`, 'Quantum Hamming bound for t = 1 (nondegenerate codes).'],
      [r`p_L\approx0.1\,(p/p_{\text{th}})^{(d+1)/2}`, 'Surface-code scaling below threshold.'],
    ],
    example: {
      title: 'How big a code?',
      q: r`With $p/p_{\text{th}}=0.1$, what distance gives $p_L=10^{-9}$?`,
      a: r`$0.1\times0.1^{(d+1)/2}=10^{-9}$ needs $(d+1)/2=8$, so $d=15$: 225 data qubits per logical qubit.`,
    },
    pitfall: ['“A bigger code is always better.”', 'Above threshold, adding qubits adds more errors than the code removes, and p_L grows with d.'],
    extension: ['Magic states', 'Clifford gates (H, S, CNOT) are easy to apply fault-tolerantly on stabiliser codes; T gates are made by distilling noisy “magic states”, which dominates the cost of many algorithms.'],
    checks: [
      { p: 'How many arbitrary errors does a distance-7 code correct?', hint: r`$\lfloor(d-1)/2\rfloor$.`, num: 3, tol: 0, why: '⌊6/2⌋ = 3.' },
      { p: 'How many qubits (data plus measure) does a rotated surface code of distance 5 use?', hint: r`$d^2+(d^2-1)$.`, num: 49, tol: 0, why: '25 + 24 = 49.' },
    ],
    qs: [
      nq('application', 'How many distinct errors (none, or X, Y or Z on one qubit) must a five-qubit code with t = 1 tell apart?', 16, 0, r`$1+3\times5=16$.`, 'Five-qubit code'),
      nq('application', 'How many independent stabiliser generators does the [[5,1,3]] code have?', 4, 0, r`$n-k=4$.`, 'Stabiliser'),
      nq('application', 'With p/p_th = 0.1 and d = 5, what is p_L ≈ 0.1(p/p_th)^((d+1)/2), in units of 10⁻⁴?', 1, 0.005, r`$0.1\times0.1^3=10^{-4}$.`, 'Threshold theorem'),
      mc('concept', 'Why does the threshold theorem need p below p_th?', [
        ['Only then does each added layer of protection remove more errors than it introduces', 'Correct.'],
        ['Above p_th qubits cannot be entangled', 'Entanglement is still possible.'],
        ['Codes stop having stabilisers', 'Stabilisers are a property of the code, not the noise.'],
        ['Measurements become impossible', 'They are just noisy.'],
      ], 'Correction itself is noisy; it pays off only below threshold.', 'Threshold theorem'),
      mc('transfer', 'A code has parameters [[25,1,5]]. How many arbitrary single-qubit errors can it correct at once?', [
        ['2', 'Correct: ⌊(5 − 1)/2⌋.'],
        ['5', 'That is the distance.'],
        ['24', 'That would be n − k.'],
        ['1', 'Distance 5 corrects two.'],
      ], 't = ⌊(d − 1)/2⌋.', 'Code distance'),
      mc('interpretation', 'Logical error rates per cycle are 3.0 × 10⁻³ at d = 3, 1.4 × 10⁻³ at d = 5 and 0.7 × 10⁻³ at d = 7. What do they show?', [
        ['The device is below threshold: each step in d halves the error', 'Correct.'],
        ['The device is above threshold', 'Errors would grow with d.'],
        ['The code distance is irrelevant', 'The errors clearly depend on d.'],
        ['The physical error rate is zero', 'Then logical errors would be zero.'],
      ], 'Falling p_L with d is the signature of sub-threshold operation.', 'Surface code'),
    ],
  },
  {
    id: 'qin-u6-6-1',
    title: 'No-Cloning and BB84',
    core: r`**No-cloning.** No machine can turn $|\psi\rangle|0\rangle$ into $|\psi\rangle|\psi\rangle$ for every $|\psi\rangle$. If it worked for $|\psi\rangle$ and $|\phi\rangle$, unitarity would preserve inner products, so $\langle\psi|\phi\rangle=\langle\psi|\phi\rangle^2$: the states must be identical or orthogonal. Known basis states can be copied (a CNOT copies $|0\rangle$ and $|1\rangle$), but an unknown state cannot.

**BB84** (Bennett and Brassard, 1984).
1. Alice sends single photons, each a random bit encoded in a randomly chosen basis, $Z$ ($|0\rangle,|1\rangle$) or $X$ ($|+\rangle,|-\rangle$).
2. Bob measures each in a random basis.
3. They announce their bases (not the bits) and keep the cases that match: about half, so 1000 photons give about 500 sifted bits.
4. They compare a random sample to estimate the **quantum bit error rate** (QBER) $Q$.
5. They correct errors and shorten the key by **privacy amplification** (topic 6.2).

**Catching Eve.** An eavesdropper who measures each photon in a random basis and resends what she found guesses the wrong basis half the time, and then Bob’s result is random. She causes
$$Q=\tfrac12\times\tfrac12=25\,\%$$
in the sifted key, or $f/4$ if she intercepts a fraction $f$ (10 % for $f=0.4$). Her presence shows up as errors.

**How much key?** For one-way post-processing, the asymptotic secret fraction of the sifted key is
$$r=1-2h(Q),\qquad h(p)=-p\log_2p-(1-p)\log_2(1-p).$$
It is 0.427 at $Q=5\%$, 0.5 at $Q=4.2\%$, and reaches zero at $Q\approx11\%$ (Shor and Preskill, 2000). Above that, Alice and Bob abort.`,
    terms: [
      ['No-cloning theorem', 'No unitary copies every unknown quantum state.'],
      ['BB84', 'Key distribution with single qubits in two random bases.'],
      ['Sifting', 'Keeping only the bits where Alice’s and Bob’s bases matched.'],
      ['Quantum bit error rate', 'The fraction Q of sifted bits on which Alice and Bob disagree.'],
      ['Intercept–resend attack', 'Eve measures each photon in a random basis and resends her result.'],
    ],
    math: [
      [r`\langle\psi|\phi\rangle=\langle\psi|\phi\rangle^2`, 'Why cloning fails for non-orthogonal states.'],
      [r`Q_{\text{Eve}}=f/4`, 'QBER from intercepting a fraction f.'],
      [r`r=1-2h(Q)`, 'Secret fraction of the sifted key.'],
    ],
    example: {
      title: 'A careful Eve',
      q: r`Eve intercepts 40 % of the photons. What QBER does Bob see?`,
      a: r`$0.4/4=0.10$, close to the 11 % at which no key can be distilled.`,
    },
    pitfall: ['“BB84 prevents eavesdropping.”', 'It cannot stop Eve listening; it guarantees she is noticed, and privacy amplification removes what she could know.'],
    extension: ['Real devices', 'Weak laser pulses sometimes carry two photons, which Eve could split off. Decoy-state protocols vary the pulse intensity at random to detect this attack.'],
    checks: [
      { p: 'Alice sends 1000 photons. About how many bits survive sifting?', hint: 'Bases match half the time.', num: 500, tol: 0, why: '1000 × 1/2 = 500.' },
      { p: 'What QBER does a full intercept–resend attack cause in the sifted key? Two decimals.', hint: 'Wrong basis half the time, then a random result.', num: 0.25, tol: 0.005, why: '½ × ½ = 0.25.' },
    ],
    qs: [
      nq('application', 'What is the secret fraction r = 1 − 2h(Q) at Q = 5 %? Four decimals.', 0.4272, 0.0001, r`$h(0.05)=0.2864$, so $1-0.5728=0.4272$.`, 'Quantum bit error rate'),
      nq('application', 'Eve intercepts 40 % of the photons. What QBER results? Two decimals.', 0.1, 0.005, r`$0.4/4=0.10$.`, 'Intercept–resend attack'),
      nq('application', 'At what QBER does 1 − 2h(Q) reach zero? Three decimals.', 0.11, 0.001, r`Solving $h(Q)=1/2$ gives $Q\approx0.110$.`, 'Quantum bit error rate'),
      mc('concept', 'Why can Eve not simply copy each photon and measure her copy later?', [
        ['The no-cloning theorem forbids copying unknown non-orthogonal states', 'Correct.'],
        ['Photons are too fast', 'Speed is not the issue.'],
        ['She does not have a detector', 'Assume she has perfect equipment.'],
        ['Copies would be classical', 'No copy can be made at all.'],
      ], 'The four BB84 states are not all orthogonal.', 'No-cloning theorem'),
      mc('transfer', 'A protocol used only the Z basis. What would go wrong?', [
        ['Eve could measure in Z and resend without causing errors', 'Correct.'],
        ['The key would be too short', 'Length is not the issue.'],
        ['Bob could not measure', 'He measures in Z.'],
        ['No-cloning would stop Alice', 'Orthogonal states can be copied.'],
      ], 'Security needs non-orthogonal states.', 'BB84'),
      mc('interpretation', 'A run measures QBER = 13 %. What should Alice and Bob do?', [
        ['Abort: above about 11 % no secret key can be distilled with one-way processing', 'Correct.'],
        ['Keep the key but shorten it a little', '1 − 2h(0.13) is negative.'],
        ['Ignore it: errors come from noise, not Eve', 'They must assume all errors could be Eve.'],
        ['Send more photons in the X basis', 'That does not fix the error rate.'],
      ], 'All errors are attributed to the eavesdropper.', 'Quantum bit error rate'),
    ],
  },
  {
    id: 'qin-u6-6-2',
    title: 'Entanglement-Based Key Distribution and Privacy Amplification',
    core: r`**E91 and BBM92.** A source sends one half of a Bell pair to Alice and the other to Bob. Measuring in matching bases gives identical random bits, a shared key that existed nowhere before the measurement.
- In **Ekert’s protocol** (1991) some rounds use CHSH settings (topic 2.2). Seeing $|S|$ near $2\sqrt2$ proves the pairs are close to maximally entangled, and hence that Eve holds almost nothing (monogamy).
- With visibility $V$, the CHSH value is $2\sqrt2V$, so a violation needs $V>0.707$. Taken to its limit, this idea gives **device-independent** key distribution, which trusts neither source nor detectors.

**Privacy amplification.** After error correction, Alice and Bob share $n$ identical bits about which Eve may know something. Applying a random hash function that shortens the key removes her information. Asymptotically, BB84-type protocols keep
$$\ell\approx n\,(1-2h(Q))$$
bits: 7171 of 10000 at $Q=2\%$. Finite keys need extra margins.

**Loss.** Optical fibre loses about 0.2 dB per km, so the transmittance is
$$\eta=10^{-0.02L}\quad(L\text{ in km}):$$
0.01 after 100 km and $10^{-5}$ after 250 km. No protocol without repeaters can beat the **PLOB bound**
$$R\le-\log_2(1-\eta)\approx1.44\,\eta$$
secret bits per channel use: 0.0145 at $\eta=0.01$. Key rates therefore fall exponentially with distance.

**Going further.** Quantum repeaters would swap entanglement across short links (topic 3.2) and store it in quantum memories. In 2017 the Micius satellite distributed entangled photons to ground stations 1200 km apart, because loss through the atmosphere grows more slowly than in fibre.`,
    terms: [
      ['E91 protocol', 'Entanglement-based key distribution that checks security with a Bell test.'],
      ['Privacy amplification', 'Hashing a shared key to a shorter one about which Eve knows essentially nothing.'],
      ['Device independence', 'Security proved from a Bell violation alone, without trusting the equipment.'],
      ['Channel loss', 'Transmittance η = 10^(−αL/10) for loss α dB/km.'],
      ['PLOB bound', 'R ≤ −log₂(1 − η), the most secret key per use of a lossy channel without repeaters.'],
    ],
    math: [
      [r`\ell\approx n\,(1-2h(Q))`, 'Key length after privacy amplification.'],
      [r`\eta=10^{-\alpha L/10}`, 'Fibre transmittance (α ≈ 0.2 dB/km).'],
      [r`R\le-\log_2(1-\eta)`, 'Repeaterless bound.'],
    ],
    example: {
      title: '100 km of fibre',
      q: r`What is the most secret key per channel use through 100 km of 0.2 dB/km fibre without repeaters?`,
      a: r`$\eta=10^{-2}$, so $R\le-\log_2(0.99)\approx0.0145$ bits per use.`,
    },
    pitfall: ['“Entanglement-based QKD needs no classical communication.”', 'Bases, error correction and privacy amplification all need an authenticated classical channel.'],
    extension: ['Twin-field QKD', 'Having both parties send light to a middle station makes the key rate scale as √η instead of η, beating the PLOB bound without a full repeater.'],
    checks: [
      { p: 'What is the transmittance of 100 km of fibre at 0.2 dB/km? Two decimals.', hint: r`$10^{-0.02L}$.`, num: 0.01, tol: 0.0005, why: '10⁻² = 0.01.' },
      { p: 'What is the PLOB bound −log₂(1 − η) for η = 0.01, in bits per use? Four decimals.', hint: 'Use the natural log: −ln(0.99)/ln 2.', num: 0.0145, tol: 0.0001, why: '0.01005/0.6931 ≈ 0.0145.' },
    ],
    qs: [
      nq('application', 'How long a fibre (0.2 dB/km) brings the transmittance down to 10⁻⁵, in km?', 250, 0.5, r`$50\ \text{dB}/0.2=250$ km.`, 'Channel loss'),
      nq('application', 'What visibility is needed for a CHSH violation, 1/√2? Three decimals.', 0.707, 0.001, r`$2\sqrt2V>2$.`, 'E91 protocol'),
      nq('application', 'After error correction, 10000 bits at Q = 2 % remain. How many secret bits does n(1 − 2h(Q)) give? Nearest integer.', 7171, 1, r`$h(0.02)=0.1414$, so $10000\times0.7171\approx7171$.`, 'Privacy amplification'),
      mc('concept', 'Why does a strong CHSH violation limit what Eve knows?', [
        ['Near-maximal entanglement between Alice and Bob leaves no room for Eve to be correlated with them', 'Correct: monogamy.'],
        ['It proves the classical channel is secure', 'Authentication is a separate requirement.'],
        ['It proves there is no noise', 'Noise lowers S but need not stop the key.'],
        ['Eve cannot measure entangled photons', 'She can; doing so lowers S.'],
      ], 'Entanglement is monogamous.', 'Device independence'),
      mc('transfer', 'A link is lengthened from 100 km to 200 km of the same fibre. Roughly how does the best key rate change?', [
        ['It falls about 100-fold', 'Correct: η goes from 10⁻² to 10⁻⁴.'],
        ['It halves', 'Loss is exponential in length.'],
        ['It falls about 10-fold', 'That would be 50 km more.'],
        ['It is unchanged', 'Loss grows with length.'],
      ], 'R ≈ 1.44 η and η = 10^(−0.02L).', 'PLOB bound'),
      mc('interpretation', 'A company advertises QKD at 10 Mbit/s over 300 km of standard fibre with one photon source and no repeaters. What do you think?', [
        ['Implausible: η ≈ 10⁻⁶ caps the rate near 1.4 bits per million channel uses', 'Correct.'],
        ['Plausible with better detectors', 'Detectors cannot beat the channel bound.'],
        ['Plausible, since quantum signals are instantaneous', 'They are not.'],
        ['Plausible with privacy amplification', 'Amplification only shortens the key.'],
      ], 'The PLOB bound limits any repeaterless protocol.', 'PLOB bound'),
    ],
  },
];

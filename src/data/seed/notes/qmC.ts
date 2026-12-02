import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Quantum Mechanics Units 4 and 5: states and operators; angular momentum and hydrogen. Rydberg energy 13.6057 eV, a₀ = 0.0529 nm. */
export const qmC: NoteSpec[] = [
  {
    id: 'qm-u4-4-1',
    title: 'Hilbert Space and Dirac Notation',
    core: r`States are vectors in a complex vector space with an inner product, a **Hilbert space**. Dirac’s notation:
- a **ket** $|\psi\rangle$ is a state;
- a **bra** $\langle\phi|$ is the conjugate-transpose, a row vector;
- the **inner product** $\langle\phi|\psi\rangle$ is a complex number, with $\langle\phi|\psi\rangle=\langle\psi|\phi\rangle^*$ and $\langle\psi|\psi\rangle\ge0$.

For wave functions, $\langle\phi|\psi\rangle=\int\phi^*(x)\psi(x)\,dx$. In a finite basis it is $\sum_i\phi_i^*\psi_i$.

**Bases.** With an orthonormal basis $\{|n\rangle\}$, $\langle m|n\rangle=\delta_{mn}$, every state expands as
$$|\psi\rangle=\sum_nc_n|n\rangle,\qquad c_n=\langle n|\psi\rangle,$$
and the **completeness relation** $\sum_n|n\rangle\langle n|=\hat 1$ lets you insert a basis anywhere.

**Meaning.** $|\langle\phi|\psi\rangle|^2$ is the probability that a system in $|\psi\rangle$ is found in $|\phi\rangle$ (both normalised). Orthogonal states are perfectly distinguishable. The **Cauchy–Schwarz inequality** $|\langle\phi|\psi\rangle|^2\le\langle\phi|\phi\rangle\langle\psi|\psi\rangle$ keeps these probabilities at most 1.`,
    terms: [
      ['Ket and bra', r`$|\psi\rangle$ is a state vector; $\langle\psi|$ is its conjugate transpose.`],
      ['Inner product', r`$\langle\phi|\psi\rangle$; its squared modulus is a transition probability.`],
      ['Completeness', r`$\sum_n|n\rangle\langle n|=\hat1$ for an orthonormal basis.`],
    ],
    math: [[r`|\psi\rangle=\sum_n\langle n|\psi\rangle\,|n\rangle`, 'Expansion in a basis.']],
    example: {
      title: 'An overlap',
      q: r`$|\psi\rangle=\frac15\binom{3}{4i}$ and $|\phi\rangle=\frac1{\sqrt2}\binom{1}{i}$. Find $|\langle\phi|\psi\rangle|^2$.`,
      a: r`$\langle\phi|=\frac1{\sqrt2}(1,\,-i)$, so $\langle\phi|\psi\rangle=\frac{3+(-i)(4i)}{5\sqrt2}=\frac{7}{5\sqrt2}$ and the probability is $49/50=0.98$.`,
    },
    pitfall: [r`$\langle\phi|\psi\rangle=\sum\phi_i\psi_i$.`, r`The bra carries complex conjugates: $\sum\phi_i^*\psi_i$. Without them, $\langle\psi|\psi\rangle$ could be negative or complex.`],
    extension: ['Functions as vectors', r`The box states $\phi_n$ are an orthonormal basis for functions on $[0,L]$. Expanding $\psi=\sqrt{30/L^5}\,x(L-x)$ gives $|c_1|^2\approx0.9986$: this parabola is almost exactly the ground state.`],
    checks: [
      { p: r`$\langle\psi|\psi\rangle$ for $|\psi\rangle=\frac1{\sqrt2}\binom{1}{i}$?`, hint: r`$\sum|\psi_i|^2$.`, num: 1, tol: 0, why: r`$\frac12(1+1)$.` },
      { p: r`$\langle\phi|\psi\rangle$ for $\binom{1}{0}$ and $\binom01$?`, hint: 'Orthogonal.', num: 0, tol: 0, why: '0.' },
    ],
    qs: [
      nq('application', r`$|\psi\rangle=\frac15\binom{3}{4i}$, $|\phi\rangle=\frac1{\sqrt2}\binom{1}{i}$. What is $|\langle\phi|\psi\rangle|^2$?`, 0.98, 0.001, r`$\langle\phi|\psi\rangle=7/(5\sqrt2)$, squared $0.98$.`, 'Inner product'),
      nq('application', r`What is the norm $\sqrt{\langle\psi|\psi\rangle}$ of $|\psi\rangle=\binom{2}{1-i}$?`, 2.449, 0.002, r`$|2|^2+|1-i|^2=4+2=6$, norm $\sqrt6$.`, 'Norm'),
      nq('application', r`$\psi=\sqrt{30/L^5}\,x(L-x)$ in the infinite well. Probability of measuring the ground-state energy?`, 0.9986, 0.0005, r`$c_1=\sqrt{60}\int_0^1u(1-u)\sin\pi u\,du=\sqrt{60}\cdot4/\pi^3\approx0.99928$, so $|c_1|^2\approx0.9986$.`, 'Expansion'),
      mc('concept', r`What does $|\langle\phi|\psi\rangle|^2=0$ mean physically?`, [
        ['A system in ψ is never found in φ: the states are perfectly distinguishable', 'Correct.'],
        ['The states are the same', 'Then the overlap would be 1.'],
        ['ψ is not normalised', 'Unrelated.'],
        ['They have the same energy', 'Not implied.'],
      ], 'Orthogonality.', 'Inner product'),
      mc('transfer', 'A qubit is a two-level system. How many real numbers fix a normalised qubit state, up to global phase?', [
        ['Two (for example two angles on the Bloch sphere)', 'Correct: 4 real numbers, minus normalisation, minus phase.'],
        ['One', 'You need relative amplitude and relative phase.'],
        ['Four', 'Normalisation and global phase remove two.'],
        ['Infinitely many', 'It is finite-dimensional.'],
      ], 'Two complex numbers, constrained.', 'State space'),
      mc('interpretation', r`Inserting $\sum_n|n\rangle\langle n|$ into $\langle\phi|\psi\rangle$ gives $\sum_n\langle\phi|n\rangle\langle n|\psi\rangle$. What does this express?`, [
        ['The amplitude is a sum over intermediate basis states', 'Correct: like adding paths in the double slit.'],
        ['Probabilities add over basis states', 'Amplitudes add, not probabilities.'],
        ['The basis must be the energy basis', 'Any orthonormal basis works.'],
        ['A measurement has been made', 'No measurement; this is an identity.'],
      ], 'Completeness.', 'Completeness', 3),
    ],
  },
  {
    id: 'qm-u4-4-2',
    title: 'Hermitian Operators',
    core: r`An operator $\hat Q$ has an **adjoint** $\hat Q^\dagger$ defined by $\langle\phi|\hat Q\psi\rangle=\langle\hat Q^\dagger\phi|\psi\rangle$. For a matrix, $Q^\dagger$ is the conjugate transpose.

$\hat Q$ is **Hermitian** if $\hat Q^\dagger=\hat Q$. Then:
1. its expectation values $\langle\psi|\hat Q|\psi\rangle$ are real;
2. its eigenvalues are real;
3. eigenvectors with different eigenvalues are orthogonal;
4. (in finite dimensions) its eigenvectors form an orthonormal basis.

That is exactly what an observable needs: real results, distinguishable outcomes and a complete set of possibilities. So **every observable is a Hermitian operator**.

Examples: $\hat x$, $\hat p=-i\hbar\,d/dx$ (Hermitian because the boundary terms vanish for normalisable states), $\hat H$, and the Pauli matrices. Note $d/dx$ alone is **anti**-Hermitian; the factor $-i$ fixes it.

Useful rules: $(\hat A\hat B)^\dagger=\hat B^\dagger\hat A^\dagger$; the product of two Hermitian operators is Hermitian only if they commute.`,
    terms: [
      ['Adjoint', r`$\hat Q^\dagger$, satisfying $\langle\phi|\hat Q\psi\rangle=\langle\hat Q^\dagger\phi|\psi\rangle$.`],
      ['Hermitian', r`$\hat Q^\dagger=\hat Q$; real eigenvalues and orthogonal eigenvectors.`],
      ['Observable', 'A measurable quantity, represented by a Hermitian operator.'],
    ],
    math: [[r`\langle\psi|\hat Q|\psi\rangle\in\mathbb R\ \text{ if }\ \hat Q=\hat Q^\dagger`, 'Real expectation values.']],
    example: {
      title: 'Eigenvalues of a 2 × 2 observable',
      q: r`Find the eigenvalues of $Q=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$.`,
      a: r`$Q$ is Hermitian. Trace 5, determinant $6-|1-i|^2=4$, so $\lambda^2-5\lambda+4=0$ and $\lambda=4$ or $1$, both real.`,
    },
    pitfall: ['A Hermitian matrix must be real and symmetric.', r`It must equal its conjugate transpose: off-diagonal entries can be complex, as long as $Q_{ji}=Q_{ij}^*$. Diagonal entries must be real.`],
    extension: ['Why the momentum operator has an i', r`Integrating by parts, $\int\phi^*\psi'dx=-\int\phi'^*\psi\,dx$ for normalisable functions, so $d/dx$ is anti-Hermitian. Multiplying by $-i\hbar$ makes it Hermitian with real eigenvalues $\hbar k$.`],
    checks: [
      { p: 'How many real numbers specify a general 2 × 2 Hermitian matrix?', hint: 'Two real diagonal entries and one complex off-diagonal.', num: 4, tol: 0, why: '2 + 2 = 4.' },
      { p: r`Product of the eigenvalues of $\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$?`, hint: 'Determinant.', num: 4, tol: 0, why: r`$6-2=4$.` },
    ],
    qs: [
      nq('application', r`Larger eigenvalue of $\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$?`, 4, 0.001, r`$\lambda=(5\pm3)/2$.`, 'Eigenvalues'),
      nq('application', r`Same $Q$; state $\frac1{\sqrt2}\binom11$. What is $\langle Q\rangle$?`, 3.5, 0.001, r`$\frac12(2+3+(1-i)+(1+i))=3.5$.`, 'Expectation value'),
      nq('application', r`Smaller eigenvalue of $\begin{pmatrix}1&2\\2&1\end{pmatrix}$?`, -1, 0.001, r`Trace 2, determinant $-3$: $\lambda=3,-1$.`, 'Eigenvalues'),
      mc('concept', 'Why must observables be represented by Hermitian operators?', [
        ['Measured values are real and outcomes must be distinguishable and complete; Hermitian operators guarantee all three', 'Correct.'],
        ['Hermitian operators are easier to compute with', 'The reason is physical.'],
        ['All operators are Hermitian', r`$d/dx$ is not.`],
        ['Only energy needs to be Hermitian', 'Every observable does.'],
      ], 'Real eigenvalues, orthogonal complete eigenvectors.', 'Hermitian operators'),
      mc('transfer', r`$\hat x$ and $\hat p$ are both Hermitian. Is $\hat x\hat p$ Hermitian?`, [
        [r`No: $(\hat x\hat p)^\dagger=\hat p\hat x\neq\hat x\hat p$; the symmetric $\frac12(\hat x\hat p+\hat p\hat x)$ is`, 'Correct.'],
        ['Yes, products of Hermitian operators are Hermitian', 'Only if they commute.'],
        ['Yes, because x and p are real', 'Operator order matters.'],
        ['It is anti-Hermitian', r`It is neither; $\hat x\hat p-\hat p\hat x=i\hbar$.`],
      ], r`$(\hat A\hat B)^\dagger=\hat B^\dagger\hat A^\dagger$.`, 'Adjoint'),
      mc('interpretation', 'A computed expectation value of an observable comes out as 2 + 0.3i. What does this indicate?', [
        ['An error: the operator used was not Hermitian, or the algebra is wrong', 'Correct.'],
        ['The measurement will give a complex number', 'Measurements give real numbers.'],
        ['The state is not normalised', 'That rescales, but cannot make it complex.'],
        ['The imaginary part is the uncertainty', 'No such rule.'],
      ], 'Hermitian ⇒ real expectation values.', 'Checking results', 3),
    ],
  },
  {
    id: 'qm-u4-4-3',
    title: 'Commutators',
    core: r`The **commutator** of two operators is $[\hat A,\hat B]=\hat A\hat B-\hat B\hat A$. The canonical one is
$$[\hat x,\hat p]=i\hbar.$$
(Check: $(xp-px)f=-i\hbar xf'+i\hbar(xf)'=i\hbar f$.)

Rules: $[A,B]=-[B,A]$; $[A,BC]=[A,B]C+B[A,C]$; so $[\hat x^n,\hat p]=i\hbar\,n\hat x^{n-1}$.

**Generalised uncertainty relation.** For any observables,
$$\sigma_A\sigma_B\ \ge\ \tfrac12\big|\langle[\hat A,\hat B]\rangle\big|.$$
With $[\hat x,\hat p]=i\hbar$ this is Heisenberg’s $\sigma_x\sigma_p\ge\hbar/2$. For angular momentum, $\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2|\langle L_z\rangle|$.

**Time evolution.** For an operator with no explicit time dependence,
$$\frac{d\langle\hat Q\rangle}{dt}=\frac i\hbar\langle[\hat H,\hat Q]\rangle.$$
Anything that commutes with $\hat H$ is **conserved**. Compare the classical Poisson bracket: $\{q,p\}=1$ becomes $[\hat x,\hat p]=i\hbar$.`,
    terms: [
      ['Commutator', r`$[\hat A,\hat B]=\hat A\hat B-\hat B\hat A$.`],
      ['Canonical commutation relation', r`$[\hat x,\hat p]=i\hbar$.`],
      ['Conserved quantity', r`An observable that commutes with $\hat H$.`],
    ],
    math: [[r`\sigma_A\sigma_B\ge\tfrac12|\langle[\hat A,\hat B]\rangle|`, 'Robertson’s uncertainty relation.'], [r`\frac{d}{dt}\langle\hat Q\rangle=\frac i\hbar\langle[\hat H,\hat Q]\rangle`, 'Heisenberg’s equation for averages.']],
    example: {
      title: 'Two matrices',
      q: r`Compute $[A,B]$ for $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $B=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.`,
      a: r`$AB=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, $BA=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, so $[A,B]=\begin{pmatrix}0&-2\\2&0\end{pmatrix}$. They do not commute.`,
    },
    pitfall: ['Two Hermitian operators always commute because they are both “real”.', 'Position and momentum are both Hermitian and do not commute. Hermitian operators commute only if they share an eigenbasis.'],
    extension: ['Momentum generates translations', r`Because $[\hat x,\hat p]=i\hbar$, the operator $e^{-ia\hat p/\hbar}$ shifts wave functions: $\psi(x)\to\psi(x-a)$. Symmetries are generated by conserved operators, the quantum version of Noether’s theorem.`],
    checks: [
      { p: r`$[\hat A,\hat A]=?$`, hint: 'AA − AA.', num: 0, tol: 0, why: 'Every operator commutes with itself.' },
      { p: r`$[\hat x,\hat p]/(i\hbar)=?$`, hint: 'Canonical relation.', num: 1, tol: 0, why: '1.' },
    ],
    qs: [
      nq('application', r`$[\hat x^3,\hat p]=c\,i\hbar\,\hat x^2$. What is $c$?`, 3, 0.001, r`$[\hat x^n,\hat p]=i\hbar n\hat x^{n-1}$.`, 'Commutator algebra'),
      nq('application', r`For $A$ and $B$ in the example, what is the lower-left entry of $[A,B]$?`, 2, 0.001, r`$[A,B]=\begin{pmatrix}0&-2\\2&0\end{pmatrix}$.`, 'Matrix commutators'),
      nq('application', r`A state has $\langle L_z\rangle=2\hbar$. Lower bound on $\sigma_{L_x}\sigma_{L_y}$ in units of $\hbar^2$?`, 1, 0.001, r`$\frac12|\langle i\hbar L_z\rangle|=\frac12\cdot2\hbar^2=\hbar^2$.`, 'Generalised uncertainty'),
      mc('concept', r`If $[\hat H,\hat Q]=0$ for an operator with no explicit time dependence, then:`, [
        [r`$\langle\hat Q\rangle$ is constant in time for every state: Q is conserved`, 'Correct.'],
        ['Q is zero', 'It just commutes with H.'],
        ['Q and H have no common eigenstates', 'The opposite: they can share an eigenbasis.'],
        ['Q has only one eigenvalue', 'Not implied.'],
      ], 'Commuting with H means conserved.', 'Conservation laws'),
      mc('transfer', 'In a central potential, the Hamiltonian commutes with every component of L. What does that imply for atoms?', [
        ['Angular momentum is conserved, so states can be labelled by l and m', 'Correct.'],
        ['Energy depends on m', 'Rotational symmetry makes energy independent of m.'],
        ['Lx and Ly commute', 'They do not.'],
        ['Electrons do not move', 'Irrelevant.'],
      ], 'Symmetry gives quantum numbers.', 'Symmetry'),
      mc('interpretation', r`Classical $\{x,p\}=1$ becomes $[\hat x,\hat p]=i\hbar$. What does the size of ħ tell us?`, [
        ['How strongly position and momentum fail to be simultaneously sharp; for everyday scales ħ is negligible', 'Correct.'],
        ['That position and momentum commute in the classical limit exactly', 'They commute only as ħ → 0.'],
        ['That momentum is quantised', 'Free momentum is continuous.'],
        ['Nothing physical', 'It fixes the uncertainty bound.'],
      ], 'ħ sets the scale of quantum effects.', 'Correspondence', 3),
    ],
  },
  {
    id: 'qm-u4-4-4',
    title: 'Eigenvalues and Eigenstates',
    core: r`The measurement rules in operator language:
1. The only possible results of measuring $\hat Q$ are its **eigenvalues** $q_n$, where $\hat Q|n\rangle=q_n|n\rangle$.
2. In state $|\psi\rangle$, the probability of $q_n$ is $|\langle n|\psi\rangle|^2$ (summed over a basis of the eigenspace if $q_n$ is **degenerate**).
3. Afterwards the state is the (normalised) projection onto that eigenspace.

So $\langle Q\rangle=\sum_nq_n|\langle n|\psi\rangle|^2$, and $\sigma_Q=0$ exactly when $|\psi\rangle$ is an eigenstate.

**Finding them.** For a matrix, solve $\det(Q-\lambda I)=0$, then $(Q-\lambda I)\mathbf v=0$. For differential operators, solve the eigen-equation with boundary conditions, as for the box.

**Continuous spectra.** $\hat p$ has eigenfunctions $e^{ipx/\hbar}/\sqrt{2\pi\hbar}$ for every real $p$. They are not normalisable, so sums become integrals and probabilities become densities: $|\tilde\psi(p)|^2dp$.`,
    terms: [
      ['Eigenvalue', r`A number $q$ with $\hat Q|v\rangle=q|v\rangle$; a possible measurement result.`],
      ['Degenerate', 'Several independent eigenstates share one eigenvalue.'],
      ['Spectrum', 'The set of eigenvalues, discrete or continuous.'],
    ],
    math: [[r`P(q_n)=|\langle n|\psi\rangle|^2`, 'Born’s rule in a basis.']],
    example: {
      title: 'Measuring a 2 × 2 observable',
      q: r`$Q=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ and $|\psi\rangle=\binom10$. Possible results and their probabilities?`,
      a: r`Eigenvalues 3 and $-1$ with eigenvectors $\frac1{\sqrt2}\binom11$ and $\frac1{\sqrt2}\binom1{-1}$. Each has overlap $1/\sqrt2$, so 3 and $-1$ each occur with probability 1/2, and $\langle Q\rangle=1$.`,
    },
    pitfall: [r`Applying $\hat Q$ to $|\psi\rangle$ is what measurement does to the state.`, r`$\hat Q|\psi\rangle$ is generally not even normalised. Measurement **projects** onto one eigenstate, at random, with Born probabilities.`],
    extension: ['Spectroscopy reads eigenvalues', r`Every spectral line is a difference of eigenvalues of $\hat H$. Fitting thousands of lines to a model Hamiltonian is how atomic and molecular structure is measured to ten or more significant figures.`],
    checks: [
      { p: r`Larger eigenvalue of $\begin{pmatrix}1&2\\2&1\end{pmatrix}$?`, hint: r`$\lambda=1\pm2$.`, num: 3, tol: 0, why: '3.' },
      { p: r`Probability of 3 when $|\psi\rangle=\binom10$?`, hint: r`$|\langle v_3|\psi\rangle|^2$.`, num: 0.5, tol: 0, why: '1/2.' },
    ],
    qs: [
      nq('application', r`Same $Q$; $|\psi\rangle=\binom{\cos30^\circ}{\sin30^\circ}$. Probability of the result 3?`, 0.933, 0.001, r`$\big((\cos30^\circ+\sin30^\circ)/\sqrt2\big)^2=(1.366)^2/2\approx0.933$.`, 'Born’s rule'),
      nq('application', r`Same state: $\langle Q\rangle$?`, 2.732, 0.002, r`$3(0.933)-1(0.067)\approx2.732$, which also equals $\langle\psi|Q|\psi\rangle=1+2\sin60^\circ$.`, 'Expectation value'),
      nq('application', r`A particle on a ring is in $\frac15(3e^{ikx}+4e^{-ikx})$ (suitably normalised). What is $\langle p\rangle$ in units of $\hbar k$?`, -0.28, 0.001, r`$P(+\hbar k)=0.36$, $P(-\hbar k)=0.64$: $\langle p\rangle=-0.28\hbar k$.`, 'Momentum eigenstates'),
      mc('concept', r`When is $\sigma_Q=0$?`, [
        ['Exactly when the state is an eigenstate of Q', 'Correct.'],
        ['When ⟨Q⟩ = 0', 'A zero average can have a large spread.'],
        ['Never', 'Eigenstates have zero spread.'],
        ['When Q is Hermitian', 'All observables are.'],
      ], 'Definite values are eigenstates.', 'Eigenstates'),
      mc('transfer', 'The energy levels of hydrogen with fixed n are degenerate in l and m. What does a measurement of energy alone tell you about the state afterwards?', [
        ['It lies in the n eigenspace, still possibly a superposition of different l and m', 'Correct: projection onto the eigenspace.'],
        ['It fixes l and m too', 'Not if only energy is measured.'],
        ['It resets the state to 1s', 'Only n is fixed.'],
        ['Nothing', 'It fixes n.'],
      ], 'Degenerate projection.', 'Degeneracy'),
      mc('interpretation', 'A momentum measurement on a free particle reports p in a small bin around 2 × 10⁻²⁴ kg·m/s rather than an exact value. Why?', [
        [r`Momentum has a continuous spectrum: only probability densities $|\tilde\psi(p)|^2$ exist, so results fall in ranges`, 'Correct.'],
        ['The instrument is broken', 'Every real measurement has finite resolution.'],
        ['Momentum is quantised', 'Not for a free particle.'],
        ['The particle has no momentum', 'It has a distribution.'],
      ], 'Continuous spectra give densities.', 'Continuous spectra', 3),
    ],
  },
  {
    id: 'qm-u4-4-5',
    title: 'Compatible Observables',
    core: r`Two observables are **compatible** if they can have definite values together. The key theorem:
$$[\hat A,\hat B]=0\iff\hat A\text{ and }\hat B\text{ have a common eigenbasis.}$$

**Consequences.**
- Measure $A$, then $B$, then $A$ again: if they commute, the second $A$ result always repeats the first. If they don’t, measuring $B$ scrambles $A$.
- Commuting observables can be measured in either order with the same joint probabilities.

**Labelling states.** When one observable is degenerate, add a commuting one to split the degeneracy. A **complete set of commuting observables** (CSCO) is a set whose joint eigenvalues label exactly one state. Examples:
- free particle in 1D: $\hat p$;
- hydrogen (ignoring spin): $\hat H,\hat L^2,\hat L_z$, giving $n,l,m$;
- with spin, add $\hat S_z$.

Incompatible pairs, such as $\hat x$ and $\hat p$, or $\hat L_x$ and $\hat L_z$, obey uncertainty relations instead.`,
    terms: [
      ['Compatible observables', 'Observables that commute and so share eigenstates.'],
      ['CSCO', 'A complete set of commuting observables, whose eigenvalues label states uniquely.'],
      ['Quantum numbers', 'The eigenvalues used as labels, such as n, l, m.'],
    ],
    math: [[r`[\hat A,\hat B]=0\iff\text{common eigenbasis}`, 'Compatibility theorem.']],
    example: {
      title: 'Measure, disturb, measure again',
      q: r`Observable $A$ has eigenstates $|1\rangle,|2\rangle$; $B$ has eigenstates $\frac1{\sqrt2}(|1\rangle\pm|2\rangle)$. You measure $A$ and get $a_1$, then $B$, then $A$. Probability the last result is $a_1$?`,
      a: r`After $B$ the state is $\frac1{\sqrt2}(|1\rangle\pm|2\rangle)$ whichever result occurred, so $P(a_1)=1/2$. Measuring $B$ erased the information.`,
    },
    pitfall: ['If [A, B] = 0, every eigenvector of A is an eigenvector of B.', r`Only a suitable basis is shared. If $A$ is degenerate, some combinations in its eigenspace may not be eigenvectors of $B$; you must choose the right ones.`],
    extension: ['Degeneracy from symmetry', r`In a cubic box, $E\propto n_x^2+n_y^2+n_z^2$, so (1,1,2), (1,2,1) and (2,1,1) share an energy. The cube’s symmetry operations commute with $\hat H$ and permute these states, which is why the degeneracy appears.`],
    checks: [
      { p: r`$[\hat L_z,\hat L^2]=?$`, hint: r`$\hat L^2$ commutes with each component.`, num: 0, tol: 0, why: 'They are compatible.' },
      { p: 'A and B commute; the state is a joint eigenstate. Probability that A, B, A repeats the first A result?', hint: 'Nothing is disturbed.', num: 1, tol: 0, why: 'Certain.' },
    ],
    qs: [
      nq('application', 'In the example (non-commuting A and B), probability the final A measurement repeats a₁?', 0.5, 0.001, r`$|\langle1|\pm\rangle|^2=1/2$.`, 'Incompatible measurements'),
      nq('application', 'How many quantum numbers label a hydrogen state when spin is ignored?', 3, 0.001, r`$n,l,m$ from $\hat H,\hat L^2,\hat L_z$.`, 'CSCO'),
      nq('application', r`A particle in a cubic box has $E\propto n_x^2+n_y^2+n_z^2$. How many states have the value 6?`, 3, 0.001, r`(1,1,2) and its permutations: 3.`, 'Degeneracy'),
      mc('concept', 'What does it mean for two observables to be incompatible?', [
        ['They do not commute, so no state in general has sharp values of both', 'Correct.'],
        ['They can never be measured', 'Each can be measured; not both sharply.'],
        ['They have different units', 'Irrelevant.'],
        ['Their eigenvalues are complex', 'Observables have real eigenvalues.'],
      ], 'Non-commuting means no common eigenbasis.', 'Compatibility'),
      mc('transfer', 'Polarisers at 0°, 45° and 0° are placed in a row. Why does the third pass light, even though 0° and 90° light are distinct?', [
        ['The 45° measurement is incompatible with the 0° one and resets the polarisation, so half passes again', 'Correct.'],
        ['Polarisers amplify light', 'They do not.'],
        ['The 45° filter is transparent', 'It blocks half.'],
        ['Light has no polarisation', 'It does.'],
      ], 'Incompatible measurements disturb.', 'Sequential measurement'),
      mc('interpretation', 'Spectroscopists label a level with n, l, m and m_s. Why are four labels needed for hydrogen with spin?', [
        ['H, L², L_z and S_z form a complete set of commuting observables', 'Correct: four joint eigenvalues fix one state.'],
        ['Hydrogen is four-dimensional', 'Space is three-dimensional; spin adds a label.'],
        ['Convention only', 'They are needed to remove degeneracy.'],
        ['Each electron has four positions', 'Not meaningful.'],
      ], 'A CSCO labels states uniquely.', 'CSCO', 3),
    ],
  },
  {
    id: 'qm-u5-5-1',
    title: 'Orbital Angular Momentum',
    core: r`Angular momentum $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$ has components that do not commute:
$$[\hat L_x,\hat L_y]=i\hbar\hat L_z\quad\text{(and cyclic)},\qquad [\hat L^2,\hat L_i]=0.$$
So we can know $L^2$ and one component, conventionally $L_z$, but not two components at once.

**Eigenvalues from the algebra.** Using the ladder operators $\hat L_\pm=\hat L_x\pm i\hat L_y$, which raise or lower $m$ by one:
$$\hat L^2|l,m\rangle=l(l+1)\hbar^2|l,m\rangle,\qquad \hat L_z|l,m\rangle=m\hbar|l,m\rangle,$$
with $m=-l,\dots,l$ ($2l+1$ values). For orbital angular momentum, $l=0,1,2,\dots$.

**Vector model.** $|\mathbf L|=\sqrt{l(l+1)}\hbar$ is always bigger than the largest $L_z=l\hbar$, so $\mathbf L$ can never point exactly along $z$: the leftover $L_x,L_y$ are uncertain. Picture $\mathbf L$ on a cone at angle $\cos\theta=m/\sqrt{l(l+1)}$.

In a central potential $\hat H$ commutes with $\hat{\mathbf L}$, so angular momentum is conserved and energies do not depend on $m$.`,
    terms: [
      ['Quantum number l', r`Sets $L^2=l(l+1)\hbar^2$; $l=0,1,2,\dots$ (s, p, d, f).`],
      ['Quantum number m', r`Sets $L_z=m\hbar$, with $-l\le m\le l$.`],
      ['Ladder operators', r`$\hat L_\pm=\hat L_x\pm i\hat L_y$ change m by ±1.`],
    ],
    math: [[r`[\hat L_x,\hat L_y]=i\hbar\hat L_z`, 'Angular momentum algebra.'], [r`L^2=l(l+1)\hbar^2,\ L_z=m\hbar`, 'Eigenvalues.']],
    example: {
      title: 'The cone for l = 2',
      q: r`For $l=2$, what is $|\mathbf L|$ and the smallest possible angle between $\mathbf L$ and the $z$-axis?`,
      a: r`$|\mathbf L|=\sqrt6\hbar\approx2.449\hbar$. With $m=2$, $\cos\theta=2/\sqrt6$, so $\theta\approx35.3^\circ$, never zero.`,
    },
    pitfall: [r`For $l=1$, $|\mathbf L|=\hbar$.`, r`$|\mathbf L|=\sqrt{l(l+1)}\hbar=\sqrt2\hbar$. The largest $L_z$ is $\hbar$; the difference reflects the uncertain $L_x$ and $L_y$.`],
    extension: ['Rotational spectra', r`A rigid molecule has $E=\hbar^2l(l+1)/2I$. Lines between neighbouring levels are evenly spaced in frequency, which is how microwave spectroscopy measures bond lengths and spotted molecules in interstellar clouds.`],
    checks: [
      { p: r`$L^2/\hbar^2$ for $l=1$?`, hint: r`$l(l+1)$.`, num: 2, tol: 0, why: '2.' },
      { p: r`How many values of $m$ for $l=1$?`, hint: r`$2l+1$.`, num: 3, tol: 0, why: '−1, 0, 1.' },
    ],
    qs: [
      nq('application', r`$|\mathbf L|/\hbar$ for $l=2$?`, 2.449, 0.002, r`$\sqrt{6}$.`, 'Magnitude'),
      nq('application', r`Smallest angle between $\mathbf L$ and $z$ for $l=2$ (degrees)?`, 35.26, 0.05, r`$\arccos(2/\sqrt6)\approx35.26^\circ$.`, 'Vector model'),
      nq('application', r`How many states $|l,m\rangle$ are there with $l=3$?`, 7, 0.001, r`$2l+1=7$.`, 'Multiplicity'),
      mc('concept', 'Why can L never point exactly along the z-axis?', [
        ['Then Lx and Ly would be sharp too (zero), but they do not commute with Lz', 'Correct: |L| > max Lz.'],
        ['The z-axis is special', 'Any axis behaves the same way.'],
        ['L is always zero', 'Not for l > 0.'],
        ['Because m must be smaller than l', 'm can equal l; |L| is still larger.'],
      ], 'Non-commuting components.', 'Uncertainty'),
      mc('transfer', 'Microwave lines of CO are evenly spaced in frequency. What does the spacing measure?', [
        ['The moment of inertia, hence the bond length', 'Correct: E = ħ²l(l+1)/2I.'],
        ['The vibration frequency', 'That is in the infrared.'],
        ['The electron mass', 'Not directly.'],
        ['The temperature only', 'Temperature sets intensities, not spacings.'],
      ], 'Rotational levels.', 'Molecular rotation'),
      mc('interpretation', r`In a central potential, levels with the same $l$ but different $m$ have equal energy. What symmetry explains this?`, [
        ['Rotational symmetry: H commutes with L, and L± moves between m values without changing energy', 'Correct.'],
        ['Time-reversal symmetry', 'Gives only ±m pairs.'],
        ['Parity', 'Parity relates to l, not m.'],
        ['Coincidence', 'It is exact.'],
      ], 'Symmetry implies degeneracy.', 'Degeneracy', 3),
    ],
  },
  {
    id: 'qm-u5-5-2',
    title: 'Spherical Harmonics',
    core: r`In position space, the joint eigenfunctions of $\hat L^2$ and $\hat L_z$ are the **spherical harmonics** $Y_l^m(\theta,\phi)$:
$$Y_l^m(\theta,\phi)\propto P_l^m(\cos\theta)\,e^{im\phi}.$$
- The $e^{im\phi}$ factor must be single-valued when $\phi\to\phi+2\pi$, which forces $m$ to be an integer, and so $l$ too.
- They are orthonormal on the sphere: $\int Y_{l'}^{m'*}Y_l^m\,d\Omega=\delta_{ll'}\delta_{mm'}$, with $d\Omega=\sin\theta\,d\theta\,d\phi$.
- Under parity $\mathbf r\to-\mathbf r$, $Y_l^m\to(-1)^lY_l^m$.
- $Y_l^m$ has $l$ angular nodes (nodal cones or planes).

The first few:
$$Y_0^0=\frac1{\sqrt{4\pi}},\quad Y_1^0=\sqrt{\frac3{4\pi}}\cos\theta,\quad Y_1^{\pm1}=\mp\sqrt{\frac3{8\pi}}\sin\theta\,e^{\pm i\phi}.$$
Real combinations of $Y_1^{\pm1}$ give the familiar $p_x$ and $p_y$ orbitals; $Y_1^0$ is $p_z$.

For any central potential, $\psi=R(r)Y_l^m(\theta,\phi)$: the angular part is universal, and only the radial equation depends on $V(r)$.`,
    terms: [
      ['Spherical harmonic', r`$Y_l^m(\theta,\phi)$, a joint eigenfunction of $\hat L^2$ and $\hat L_z$.`],
      ['Parity', r`Behaviour under $\mathbf r\to-\mathbf r$; $(-1)^l$ for $Y_l^m$.`],
      ['Angular node', 'A cone or plane through the origin where the angular part vanishes.'],
    ],
    math: [[r`\int|Y_l^m|^2\,d\Omega=1`, 'Normalisation on the sphere.'], [r`\psi(r,\theta,\phi)=R(r)Y_l^m(\theta,\phi)`, 'Separation in a central potential.']],
    example: {
      title: 'Where is a p_z electron?',
      q: r`For $Y_1^0$, what is the probability that $\theta<60^\circ$?`,
      a: r`$\int|Y_1^0|^2d\Omega=\frac{3}{4\pi}\cdot2\pi\int_{1/2}^1u^2du=\frac32\cdot\frac{7}{24}=0.4375$. The same again for the southern cap; only 12.5% lies in the band around the equator.`,
    },
    pitfall: ['The p orbitals p_x, p_y and p_z all have definite L_z.', r`Only $p_z$ (that is $Y_1^0$) does. $p_x$ and $p_y$ are real combinations of $m=+1$ and $m=-1$, so a measurement of $L_z$ on them gives $\pm\hbar$ with probability 1/2 each.`],
    extension: ['Beyond atoms', r`Spherical harmonics expand any function on a sphere: the cosmic microwave background’s temperature map, the Earth’s gravity field and room acoustics are all analysed by their $(l,m)$ content.`],
    checks: [
      { p: r`Parity of $Y_3^m$?`, hint: r`$(-1)^l$.`, num: -1, tol: 0, why: 'Odd.' },
      { p: r`Value of $Y_0^0$ (3 d.p.)?`, hint: r`$1/\sqrt{4\pi}$.`, num: 0.282, tol: 0.001, why: r`$0.2821$.` },
    ],
    qs: [
      nq('application', r`For $Y_1^0$, probability that $\theta<60^\circ$?`, 0.4375, 0.001, r`$\frac32\int_{1/2}^1u^2du=0.4375$.`, 'Angular probabilities'),
      nq('application', r`For $Y_1^1$, probability that $60^\circ<\theta<120^\circ$?`, 0.6875, 0.001, r`$|Y_1^1|^2=\frac{3}{8\pi}\sin^2\theta$: $\frac34\int_{-1/2}^{1/2}(1-u^2)du=\frac34\cdot\frac{11}{12}=0.6875$.`, 'Angular probabilities'),
      nq('application', 'How many angular nodes does a d orbital (l = 2) have?', 2, 0.001, r`$l=2$.`, 'Nodes'),
      mc('concept', 'Why must m be an integer for orbital angular momentum?', [
        ['The wave function must return to itself when φ increases by 2π, so e^{imφ} needs integer m', 'Correct.'],
        ['Because l is an integer', 'The logic runs the other way.'],
        ['Because energy is quantised', 'Not the reason.'],
        ['m can be half-integer for orbitals', 'Only for spin.'],
      ], 'Single-valuedness.', 'Quantisation of m'),
      mc('transfer', 'Why do chemists draw p_x and p_y orbitals rather than Y_1^{±1}?', [
        ['Real combinations are convenient for bonding along axes; both sets span the same l = 1 space', 'Correct.'],
        ['Y_1^{±1} are not solutions', 'They are.'],
        ['p_x has lower energy', 'Same energy in a free atom.'],
        ['p_x has definite L_z', 'It does not.'],
      ], 'A change of basis within a degenerate space.', 'Orbitals'),
      mc('interpretation', 'An electric dipole transition connects states of opposite parity. Which transition is allowed?', [
        ['2p → 1s', 'Correct: l changes by 1, parity flips.'],
        ['2s → 1s', 'Same parity; forbidden for single-photon dipole decay.'],
        ['3d → 1s', 'Δl = 2: same parity.'],
        ['2p → 2p', 'No change.'],
      ], 'Parity (−1)^l.', 'Selection rules', 3),
    ],
  },
  {
    id: 'qm-u5-5-3',
    title: 'The Hydrogen Atom',
    core: r`For $V=-e^2/(4\pi\varepsilon_0r)$, write $\psi=R_{nl}(r)Y_l^m$. Solving the radial equation with normalisable solutions gives
$$E_n=-\frac{13.6\ \text{eV}}{n^2},\qquad n=1,2,3,\dots,\qquad a_0=\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2}\approx0.0529\ \text{nm}.$$
- For each $n$: $l=0,\dots,n-1$ and $m=-l,\dots,l$, so the degeneracy is $n^2$ ($2n^2$ with spin). The extra degeneracy in $l$ is special to the $1/r$ potential.
- Ground state: $\psi_{100}=\dfrac{1}{\sqrt{\pi a_0^3}}e^{-r/a_0}$. The radial probability $4\pi r^2|\psi|^2$ peaks at $r=a_0$, and $\langle r\rangle=\frac32a_0$.
- Photons emitted between levels have $hf=13.6\,\text{eV}\,(1/n_f^2-1/n_i^2)$. Lines ending on $n=2$ are the visible **Balmer** series; Hα (3 → 2) is red, near 656 nm.

These match Bohr’s 1913 energies, but the wave functions explain far more: shapes of orbitals, selection rules, and (with spin and relativity) fine structure.`,
    terms: [
      ['Bohr radius', r`$a_0\approx0.0529$ nm, the length scale of hydrogen.`],
      ['Rydberg energy', r`13.6 eV, the binding energy of the ground state.`],
      ['Principal quantum number', r`$n$; sets the energy, with $l<n$.`],
    ],
    math: [[r`E_n=-\frac{13.6\text{ eV}}{n^2}`, 'Hydrogen energies.'], [r`\psi_{100}=\frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}`, 'Ground state.']],
    example: {
      title: 'The red Balmer line',
      q: 'Find the wavelength of the 3 → 2 transition.',
      a: r`$\Delta E=13.606(\tfrac14-\tfrac19)\approx1.890$ eV, so $\lambda=1239.84/1.890\approx656$ nm. (The measured line is about 656.3 nm in air; the small difference comes from the proton’s finite mass and the refractive index of air.)`,
    },
    pitfall: ['The electron orbits at radius a₀.', r`There is no orbit. $a_0$ is the most probable distance; the electron has probability spread over all $r$, with $\langle r\rangle=1.5a_0$ in the ground state.`],
    extension: ['Fine structure', r`Relativistic corrections and spin–orbit coupling split levels with the same $n$ by about $\alpha^2\approx5\times10^{-5}$ of their energy, where $\alpha\approx1/137$. The famous Lamb shift, from quantum electrodynamics, splits 2s from 2p further.`],
    checks: [
      { p: 'Degeneracy of n = 3, ignoring spin?', hint: r`$n^2$.`, num: 9, tol: 0, why: '1 + 3 + 5.' },
      { p: r`$\langle r\rangle/a_0$ in the ground state?`, hint: r`$\frac32$.`, num: 1.5, tol: 0, why: '1.5.' },
    ],
    qs: [
      nq('application', 'Energy needed to ionise hydrogen from n = 2 (eV)?', 3.401, 0.005, r`$13.606/4\approx3.40$ eV.`, 'Energy levels'),
      nq('application', 'Wavelength of the 3 → 2 Balmer line (nm)?', 656.1, 1.5, r`$1239.84/(13.606\cdot5/36)\approx656$ nm.`, 'Spectra'),
      nq('application', r`Probability that the ground-state electron is within $r<a_0$?`, 0.3233, 0.001, r`$\int_0^{a_0}4r^2e^{-2r/a_0}dr/a_0^3=1-5e^{-2}\approx0.323$.`, 'Radial probability'),
      mc('concept', 'Why does the hydrogen energy depend only on n and not on l?', [
        ['A special hidden symmetry of the 1/r potential (linked to the Runge–Lenz vector)', 'Correct: other central potentials split the l levels.'],
        ['All central potentials have this property', 'Only 1/r (and the 3D oscillator, differently).'],
        ['l does not affect the radial equation', 'It adds a centrifugal term.'],
        ['Spin cancels the l dependence', 'Spin is not involved.'],
      ], 'Accidental degeneracy of the Coulomb problem.', 'Degeneracy'),
      mc('transfer', 'In sodium, the 3s and 3p levels have different energies, unlike hydrogen’s n = 3 levels. Why?', [
        ['Inner electrons screen the nucleus, so the potential is not 1/r and l-degeneracy is lifted', 'Correct: s electrons penetrate more and are bound more tightly.'],
        ['Sodium has more protons, which splits all levels equally', 'A pure 1/r potential would keep the degeneracy.'],
        ['Spin splits them', 'That is a much smaller effect.'],
        ['Sodium is not spherical', 'It is spherically symmetric on average.'],
      ], 'Screening breaks the special symmetry.', 'Multi-electron atoms'),
      mc('interpretation', 'The radial probability density of the 1s state peaks at a₀, though |ψ|² itself is largest at r = 0. How is that consistent?', [
        ['Radial probability includes the shell volume 4πr²dr, which vanishes at r = 0', 'Correct.'],
        ['ψ is zero at the nucleus', 'It is maximal there.'],
        ['One of them is wrong', 'Both are right; they answer different questions.'],
        ['The electron avoids the nucleus', 'It has a finite density there.'],
      ], 'Density per volume versus per radius.', 'Radial distribution', 3),
    ],
  },
];

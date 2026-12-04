import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Quantum Information Units 1–3: qubits and gates, entanglement, and
 * circuits. States in the computational basis |0⟩, |1⟩; logarithms base 2.
 */
export const qinA: NoteSpec[] = [
  {
    id: 'qin-u1-1-1',
    title: 'Qubits and the Bloch Sphere',
    core: r`**A qubit** is a two-level quantum system: a photon’s polarisation, an electron’s spin, two levels of an ion or a superconducting circuit. Its state is a unit vector
$$|\psi\rangle=\alpha|0\rangle+\beta|1\rangle,\qquad|\alpha|^2+|\beta|^2=1.$$

**The Born rule.** Measuring in the computational basis gives 0 with probability $|\alpha|^2$ and 1 with probability $|\beta|^2$, and leaves the qubit in the state found. One measurement yields one bit, however many digits $\alpha$ has.

**The Bloch sphere.** An overall phase cannot be observed, so every pure state can be written
$$|\psi\rangle=\cos\tfrac\theta2|0\rangle+e^{i\varphi}\sin\tfrac\theta2|1\rangle,$$
a point on a sphere with polar angle $\theta$ and azimuth $\varphi$.
- $|0\rangle$ is the north pole and $|1\rangle$ the south pole.
- $|\pm\rangle=(|0\rangle\pm|1\rangle)/\sqrt2$ lie on the equator along $\pm x$, and $|\pm i\rangle=(|0\rangle\pm i|1\rangle)/\sqrt2$ along $\pm y$.
- The vertical coordinate is $z=|\alpha|^2-|\beta|^2$: 0.4 for $\sqrt{0.7}|0\rangle+\sqrt{0.3}|1\rangle$.
- At $\theta=60^\circ$ the chance of reading 1 is $\sin^2 30^\circ=0.25$; a 90 % chance of 0 needs $\theta=36.87^\circ$.

**Orthogonal means opposite.** Two states that can be told apart with certainty sit at opposite ends of a diameter. States that are not orthogonal, such as $|0\rangle$ and $|+\rangle$, cannot be distinguished reliably by any measurement.

**Many qubits.** $n$ qubits need $2^n$ complex amplitudes: 1024 for 10 qubits and more than $10^{15}$ for 50. This exponential state space is the raw material of quantum computing, but a measurement still returns only $n$ bits.`,
    terms: [
      ['Qubit', 'A two-level quantum system, α|0⟩ + β|1⟩ with |α|² + |β|² = 1.'],
      ['Born rule', 'Outcome probabilities are the squared magnitudes of the amplitudes.'],
      ['Bloch sphere', 'The sphere of pure qubit states, cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩.'],
      ['Global phase', 'An overall factor e^(iγ), which no measurement can detect.'],
      ['Computational basis', 'The measurement basis |0⟩, |1⟩.'],
    ],
    math: [
      [r`|\psi\rangle=\cos\tfrac\theta2|0\rangle+e^{i\varphi}\sin\tfrac\theta2|1\rangle`, 'Bloch-sphere form of a pure state.'],
      [r`P(0)=|\alpha|^2,\quad P(1)=|\beta|^2`, 'Born rule in the computational basis.'],
      [r`z=|\alpha|^2-|\beta|^2`, 'Height on the Bloch sphere.'],
    ],
    example: {
      title: 'A tilted qubit',
      q: r`A qubit sits at polar angle $\theta=60^\circ$. What is the chance of reading 1?`,
      a: r`$\sin^2(\theta/2)=\sin^2 30^\circ=0.25$.`,
    },
    pitfall: ['“A qubit stores infinitely many bits because α is a real number.”', 'A measurement returns one bit; Holevo’s bound limits what n qubits can deliver to n bits.'],
    extension: ['Why a sphere?', 'Two complex amplitudes have four real numbers; normalisation and the unobservable global phase remove two, leaving the two angles θ and φ.'],
    checks: [
      { p: 'A qubit has polar angle θ = 60°. What is the probability of measuring 1? Two decimals.', hint: r`$\sin^2(\theta/2)$.`, num: 0.25, tol: 0.005, why: 'sin² 30° = 0.25.' },
      { p: 'What is the Bloch z-coordinate of √0.7|0⟩ + √0.3|1⟩? One decimal.', hint: r`$|\alpha|^2-|\beta|^2$.`, num: 0.4, tol: 0.005, why: '0.7 − 0.3 = 0.4.' },
    ],
    qs: [
      nq('application', 'How many complex amplitudes describe a general state of 10 qubits?', 1024, 0, r`$2^{10}=1024$.`, 'Qubit'),
      nq('application', 'The state |0⟩ is measured in the basis |+⟩, |−⟩. What is the probability of +? One decimal.', 0.5, 0.005, r`$|\langle+|0\rangle|^2=1/2$.`, 'Born rule'),
      nq('application', 'What polar angle θ (degrees) gives a 90 % chance of measuring 0? Two decimals.', 36.87, 0.01, r`$\cos^2(\theta/2)=0.9$, so $\theta=2\arccos\sqrt{0.9}\approx36.87^\circ$.`, 'Bloch sphere'),
      mc('concept', 'Why is the global phase of a qubit state not a point on the Bloch sphere?', [
        ['It changes no measurement probability', 'Correct.'],
        ['It is always zero', 'It can be anything; it just cannot be seen.'],
        ['It is fixed by normalisation', 'Normalisation fixes the length, not the phase.'],
        ['It is stored in θ', 'θ fixes the probabilities of 0 and 1.'],
      ], 'Every probability involves |amplitude|², which ignores an overall phase.', 'Global phase'),
      mc('transfer', 'Which pair of states can be told apart with certainty?', [
        ['The states |+⟩ and |−⟩', 'Correct: they are orthogonal, opposite on the sphere.'],
        ['The states |0⟩ and |+⟩', 'They overlap: |⟨0|+⟩|² = 1/2.'],
        ['The states |+⟩ and |+i⟩', 'They are 90° apart on the sphere, not opposite.'],
        ['The states |0⟩ and e^(iπ/3)|0⟩', 'They are the same physical state.'],
      ], 'Perfect distinction needs orthogonal states.', 'Bloch sphere'),
      mc('interpretation', 'A source prepares the same qubit 1000 times; measuring in the computational basis gives 503 zeros. What can you conclude?', [
        ['The state lies near the equator, but its azimuth is unknown from this test', 'Correct.'],
        ['The state is |+⟩', 'Either |−⟩ or |+i⟩ would give the same counts.'],
        ['The qubit is in a mixture, not a pure state', 'A pure equatorial state gives the same statistics.'],
        ['The source is broken', 'Nothing here suggests a fault.'],
      ], 'One basis fixes only |α|²; finding φ needs measurements in other bases.', 'Born rule'),
    ],
  },
  {
    id: 'qin-u1-1-2',
    title: 'Single-Qubit Gates and Measurement',
    core: r`**Gates are unitaries.** Quantum evolution is a unitary $2\times2$ matrix $U$ ($U^\dagger U=1$), which preserves normalisation and can be undone. On the Bloch sphere every single-qubit gate is a rotation.

**The Pauli gates.**
$$X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$
- $X$ is the quantum NOT, a half-turn about $x$.
- $Z$ flips the relative sign, a half-turn about $z$.
- Each squares to the identity.

**The Hadamard gate** $H=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ maps $|0\rangle\to|+\rangle$ and $|1\rangle\to|-\rangle$, and swaps the roles of $X$ and $Z$: $HZH=X$.

**Phase gates.** $S=\mathrm{diag}(1,i)$ turns the sphere by $90^\circ$ about $z$, and $T=\mathrm{diag}(1,e^{i\pi/4})$ by $45^\circ$. So $T^2=S$, $T^4=Z$ and $T^8=1$.

**Rotations.** $R_n(\alpha)=e^{-i\alpha\,\mathbf n\cdot\boldsymbol\sigma/2}$ turns the Bloch vector by $\alpha$ about the axis $\mathbf n$. Starting from $|0\rangle$:
- $R_y(\pi/3)$ gives $P(0)=\cos^2(\pi/6)=0.75$;
- $R_x(\alpha)$ gives $P(1)=\sin^2(\alpha/2)$.

**Interference.** $HTH$ applied to $|0\rangle$ gives $P(0)=\cos^2(\pi/8)=0.854$: the phase picked up between the two Hadamards becomes a change in probability. This is the basic move of every quantum algorithm.

**Measuring in other bases.** To measure along $x$, apply $H$ and then measure in the computational basis.`,
    terms: [
      ['Unitary gate', 'A reversible operation U with U†U = 1; on one qubit, a rotation of the Bloch sphere.'],
      ['Pauli gates', 'X, Y and Z: half-turns about the three axes.'],
      ['Hadamard gate', 'H, which maps |0⟩ to |+⟩ and |1⟩ to |−⟩.'],
      ['Phase gate', 'S = diag(1, i) and T = diag(1, e^(iπ/4)): turns about z by 90° and 45°.'],
      ['Rotation gate', 'R_n(α) = exp(−iα n·σ/2), a turn by α about n.'],
    ],
    math: [
      [r`H=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}`, 'Hadamard gate.'],
      [r`T=\mathrm{diag}(1,e^{i\pi/4}),\quad T^4=Z`, 'The T gate.'],
      [r`R_n(\alpha)=e^{-i\alpha\,\mathbf n\cdot\boldsymbol\sigma/2}`, 'Rotation by α about n.'],
    ],
    example: {
      title: 'Phase becomes probability',
      q: r`Apply $H$, then $T$, then $H$ to $|0\rangle$. What is the chance of reading 0?`,
      a: r`The amplitude of $|0\rangle$ is $(1+e^{i\pi/4})/2$, of magnitude $\cos(\pi/8)$, so $P(0)=\cos^2(\pi/8)\approx0.854$.`,
    },
    pitfall: ['“Z does nothing to |+⟩ because it leaves |0⟩ alone.”', 'Z turns |+⟩ into |−⟩, an orthogonal state; its effect shows up after a change of basis.'],
    extension: ['Euler angles for qubits', 'Any single-qubit gate equals R_z(β)R_y(γ)R_z(δ) up to a global phase, just as any rotation in space has three Euler angles.'],
    checks: [
      { p: 'Apply H, T, H to |0⟩. What is the probability of measuring 0? Four decimals.', hint: r`$\cos^2(\pi/8)$.`, num: 0.8536, tol: 0.0001, why: 'cos²(22.5°) ≈ 0.8536.' },
      { p: 'How many T gates in a row make a Z gate?', hint: r`$T$ turns by 45°, $Z$ by 180°.`, num: 4, tol: 0, why: '4 × 45° = 180°.' },
    ],
    qs: [
      nq('application', 'Apply R_y(π/3) to |0⟩. What is the probability of measuring 0? Two decimals.', 0.75, 0.005, r`$\cos^2(\pi/6)=0.75$.`, 'Rotation gate'),
      nq('application', 'What is the smallest number of T gates in a row that equals the identity?', 8, 0, r`$8\times45^\circ=360^\circ$.`, 'Phase gate'),
      nq('application', 'By how many degrees does the S gate turn the Bloch sphere about z?', 90, 0, r`$S=\mathrm{diag}(1,i)$ adds a phase $\pi/2$ to $|1\rangle$.`, 'Phase gate'),
      mc('concept', 'Why must a quantum gate be unitary?', [
        ['It must preserve total probability for every input state', 'Correct.'],
        ['It must be its own inverse', 'S and T are unitary but not self-inverse.'],
        ['It must have real entries', 'Y and S have complex entries.'],
        ['It must commute with measurement', 'Gates generally do not.'],
      ], 'Unitary matrices are exactly those that keep every state normalised.', 'Unitary gate'),
      mc('transfer', 'You can only measure in the computational basis. How do you measure a qubit along x?', [
        ['Apply H first, then measure', 'Correct: H maps |±⟩ to |0⟩ and |1⟩.'],
        ['Apply X first, then measure', 'X swaps |0⟩ and |1⟩ but leaves |±⟩ as they are, up to sign.'],
        ['Apply T first, then measure', 'T only adds a phase.'],
        ['It cannot be done', 'A change of basis does it.'],
      ], 'Rotate the axis you want onto z, then measure.', 'Hadamard gate'),
      mc('interpretation', 'A circuit H–Z–H on |0⟩ always reads 1, but H–H always reads 0. What does this show?', [
        ['A relative phase, invisible in one basis, changes the outcome after interference', 'Correct: HZH = X.'],
        ['Z is a bit flip', 'Z flips the phase; with the Hadamards around it the net effect is a bit flip.'],
        ['The Hadamard gate is noisy', 'Both results are certain.'],
        ['Measurements disturb the state', 'There is only one measurement here.'],
      ], 'Phases matter once paths interfere.', 'Pauli gates'),
    ],
  },
  {
    id: 'qin-u2-2-1',
    title: 'Composite Systems and Bell States',
    core: r`**Tensor products.** Two qubits live in a four-dimensional space with basis $|00\rangle,|01\rangle,|10\rangle,|11\rangle$; $n$ qubits need $2^n$ dimensions (32 for five). A **product state** is one that factors, $|\psi\rangle=|a\rangle\otimes|b\rangle$.

**Entanglement.** A state that does not factor is **entangled**. For $a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ there is a quick test:
$$\text{product}\iff ad-bc=0.$$
The **concurrence** $C=2|ad-bc|$ runs from 0 (product) to 1 (maximally entangled):
- $(|00\rangle+|01\rangle+|10\rangle)/\sqrt3$ has $C=2/3$;
- $\sqrt{0.8}|00\rangle+\sqrt{0.2}|11\rangle$ has $C=2\sqrt{0.16}=0.8$.

**The four Bell states** are maximally entangled and orthonormal:
$$|\Phi^\pm\rangle=\frac{|00\rangle\pm|11\rangle}{\sqrt2},\qquad|\Psi^\pm\rangle=\frac{|01\rangle\pm|10\rangle}{\sqrt2}.$$
A Hadamard and a CNOT turn $|00\rangle$ into $|\Phi^+\rangle$ (topic 3.1). Measuring either qubit of $|\Phi^+\rangle$ gives a random bit, but the two bits always agree; $|\Psi^-\rangle$, the **singlet**, gives opposite results along every axis.

**Schmidt decomposition.** Any two-party pure state can be written
$$|\psi\rangle=\sum_i\sqrt{\lambda_i}\,|u_i\rangle|v_i\rangle,$$
with orthonormal $|u_i\rangle$, $|v_i\rangle$ and probabilities $\lambda_i$ found from the singular values of the coefficient matrix. One nonzero $\lambda$ means a product state. For $(|00\rangle+|01\rangle+|10\rangle)/\sqrt3$ the Schmidt probabilities are 0.873 and 0.127.

**No signalling.** Whatever Alice does to her half, Bob’s own statistics do not change. Entanglement gives correlations, not messages.`,
    terms: [
      ['Tensor product', 'The joint state space of several systems; n qubits need 2ⁿ dimensions.'],
      ['Product state', 'A joint state that factors as |a⟩ ⊗ |b⟩.'],
      ['Entangled state', 'A joint pure state that does not factor.'],
      ['Bell state', 'One of the four maximally entangled two-qubit states Φ± and Ψ±.'],
      ['Schmidt decomposition', 'Σ √λᵢ |uᵢ⟩|vᵢ⟩, the canonical form of a two-party pure state.'],
      ['Concurrence', 'C = 2|ad − bc| for a two-qubit pure state; 0 for product states and 1 for Bell states.'],
    ],
    math: [
      [r`|\Phi^\pm\rangle=\tfrac1{\sqrt2}(|00\rangle\pm|11\rangle),\ |\Psi^\pm\rangle=\tfrac1{\sqrt2}(|01\rangle\pm|10\rangle)`, 'Bell states.'],
      [r`C=2|ad-bc|`, 'Concurrence of a two-qubit pure state.'],
      [r`|\psi\rangle=\sum_i\sqrt{\lambda_i}|u_i\rangle|v_i\rangle`, 'Schmidt decomposition.'],
    ],
    example: {
      title: 'Is it entangled?',
      q: r`Is $(|00\rangle+|01\rangle+|10\rangle)/\sqrt3$ a product state?`,
      a: r`$ad-bc=(0-1)/3\ne0$, so it is entangled, with concurrence $2/3$.`,
    },
    pitfall: ['“A superposition of several basis states is always entangled.”', '(|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 = |+⟩|+⟩ is a product state; only the test ad − bc decides.'],
    extension: ['Monogamy', 'A qubit maximally entangled with one partner cannot be entangled with anything else at all: entanglement cannot be shared freely, which underlies its use in cryptography.'],
    checks: [
      { p: 'What is the concurrence of (|00⟩ + |01⟩ + |10⟩)/√3? Three decimals.', hint: r`$2|ad-bc|$ with $a=b=c=1/\sqrt3$, $d=0$.`, num: 0.667, tol: 0.001, why: '2 × 1/3 ≈ 0.667.' },
      { p: 'What is the dimension of the state space of 5 qubits?', hint: r`$2^n$.`, num: 32, tol: 0, why: '2⁵ = 32.' },
    ],
    qs: [
      nq('application', 'What is the larger Schmidt probability λ₁ of (|00⟩ + |01⟩ + |10⟩)/√3? Three decimals.', 0.873, 0.001, r`The coefficient matrix $\tfrac1{\sqrt3}\begin{pmatrix}1&1\\1&0\end{pmatrix}$ has singular values $0.934$ and $0.357$; squared, 0.873 and 0.127.`, 'Schmidt decomposition'),
      nq('application', 'How many orthonormal Bell states are there for two qubits?', 4, 0, r`$\Phi^\pm$ and $\Psi^\pm$.`, 'Bell state'),
      nq('application', 'What is the concurrence of √0.8|00⟩ + √0.2|11⟩? One decimal.', 0.8, 0.005, r`$2\sqrt{0.8\times0.2}=0.8$.`, 'Concurrence'),
      mc('concept', 'What makes a two-qubit pure state entangled?', [
        ['It cannot be written as a product of one-qubit states', 'Correct.'],
        ['It has more than one nonzero amplitude', 'The state |+⟩|+⟩ has four and is a product.'],
        ['Its qubits are far apart', 'Distance is irrelevant.'],
        ['It was made by a measurement', 'Entanglement is made by interactions such as CNOT.'],
      ], 'Entanglement is the failure to factor.', 'Entangled state'),
      mc('transfer', 'Alice measures her half of |Φ⁺⟩ and gets 1. What does Bob find if he measures in the same basis?', [
        ['1, with certainty', 'Correct.'],
        ['0, with certainty', 'That is |Ψ±⟩.'],
        ['0 or 1 with equal chance', 'The results are perfectly correlated.'],
        ['Nothing until Alice tells him', 'His result exists without her message; he just cannot interpret it alone.'],
      ], 'Φ⁺ gives equal results in the computational basis.', 'Bell state'),
      mc('interpretation', 'Bob sees random bits from his half of a Bell pair, whatever Alice measures. What does this show?', [
        ['Entanglement cannot be used to send a message on its own', 'Correct: no signalling.'],
        ['The pair is not really entangled', 'Correlations appear only when the two lists are compared.'],
        ['Alice’s measurement had no effect', 'It fixes the correlations, not Bob’s local statistics.'],
        ['Bob’s detector is faulty', 'Random local results are expected.'],
      ], 'Bob’s reduced state is maximally mixed whatever Alice does.', 'Entangled state'),
    ],
  },
  {
    id: 'qin-u2-2-2',
    title: 'Bell Inequalities and CHSH',
    core: r`**Local hidden variables.** Could the correlations of an entangled pair come from instructions the particles carried from the source? Bell showed in 1964 that this idea makes a testable prediction.

**The CHSH game.** Alice measures along $a$ or $a'$ and Bob along $b$ or $b'$, each recording $\pm1$. With correlations $E(a,b)=\langle A B\rangle$, form
$$S=E(a,b)+E(a,b')+E(a',b)-E(a',b').$$
Any local hidden-variable model obeys
$$|S|\le2,$$
because for fixed outcomes $AB+AB'+A'B-A'B'=A(B+B')+A'(B-B')=\pm2$.

**Quantum mechanics breaks it.** For the singlet, measured along directions at angle $\theta$ to each other,
$$E=-\cos\theta,$$
so the two results agree with probability $(1+E)/2=\sin^2(\theta/2)$: 0.25 at $60^\circ$. With settings spaced by $\delta$ ($a=0$, $b=\delta$, $a'=2\delta$, $b'=-\delta$),
$$|S|=3\cos\delta-\cos3\delta,$$
which peaks at $\delta=45^\circ$ at
$$|S|=2\sqrt2\approx2.828,$$
**Tsirelson’s bound**, the largest value quantum mechanics allows. At $\delta=30^\circ$ it is 2.598, still above 2.

**Experiments.** Aspect’s group (1982) closed the locality loophole with fast switching; experiments in 2015 closed the detection and locality loopholes together. Aspect, Clauser and Zeilinger shared the 2022 Nobel Prize in Physics.

**Noise.** Mixing the singlet with white noise of weight $1-V$ scales $S$ by the **visibility** $V$, so a violation needs $V>1/\sqrt2\approx0.707$.`,
    terms: [
      ['Local hidden variables', 'Pre-set instructions carried by each particle that fix its measurement results.'],
      ['CHSH inequality', 'The bound −2 ≤ S ≤ 2 for S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′) under local realism.'],
      ['Correlation', 'E = ⟨AB⟩, the average product of two ±1 outcomes.'],
      ['Tsirelson’s bound', 'The limit 2√2 on the size of S, the largest CHSH value quantum mechanics allows.'],
      ['Visibility', 'The fraction V of the ideal correlation that survives noise.'],
    ],
    math: [
      [r`S=E(a,b)+E(a,b')+E(a',b)-E(a',b')`, 'CHSH combination.'],
      [r`|S|\le2\ \text{(local)},\qquad|S|\le2\sqrt2\ \text{(quantum)}`, 'The two bounds.'],
      [r`E_{\text{singlet}}=-\cos\theta`, 'Singlet correlation at relative angle θ.'],
    ],
    example: {
      title: 'The best angles',
      q: r`Find $|S|$ for the singlet with $a=0^\circ$, $a'=90^\circ$, $b=45^\circ$, $b'=-45^\circ$.`,
      a: r`Three correlations are $-\cos45^\circ$ and one is $-\cos135^\circ$, so $S=-4\times0.7071=-2.828$ and $|S|=2\sqrt2$.`,
    },
    pitfall: ['“Violating CHSH means signals travel faster than light.”', 'Each side’s outcomes stay random; what fails is the assumption that outcomes were fixed in advance by local instructions.'],
    extension: ['A game you can win more often', 'In the CHSH game Alice and Bob win when their bits’ XOR equals the AND of their inputs. Classical strategies win at most 75 % of the time; shared entanglement wins cos²(π/8) ≈ 85.4 %.'],
    checks: [
      { p: 'What is the singlet correlation E at a relative angle of 60°? One decimal.', hint: r`$E=-\cos\theta$.`, num: -0.5, tol: 0.005, why: '−cos 60° = −0.5.' },
      { p: 'What is Tsirelson’s bound 2√2? Three decimals.', hint: 'The largest quantum CHSH value.', num: 2.828, tol: 0.001, why: '2√2 ≈ 2.828.' },
    ],
    qs: [
      nq('application', 'For the singlet with a = 0°, a′ = 90°, b = 30°, b′ = −30°, what is |S|? Three decimals.', 2.732, 0.001, r`$|S|=\cos30^\circ+\cos30^\circ+\cos60^\circ+\cos60^\circ=2.732$.`, 'CHSH inequality'),
      nq('application', 'What is the largest |S| any local hidden-variable model can reach?', 2, 0, r`$A(B+B')+A'(B-B')=\pm2$ for every set of outcomes.`, 'Local hidden variables'),
      nq('application', 'Two singlet halves are measured along axes 60° apart. What is the probability that the results agree? Two decimals.', 0.25, 0.005, r`$(1+E)/2=(1-0.5)/2=0.25$.`, 'Correlation'),
      mc('concept', 'What does a measured |S| = 2.7 rule out?', [
        ['Any model in which each particle carries pre-set local instructions', 'Correct.'],
        ['Quantum mechanics', 'Quantum mechanics allows up to 2.828.'],
        ['Special relativity', 'No signal is sent.'],
        ['Randomness in each detector', 'Each detector’s results are still random.'],
      ], 'Local realism caps |S| at 2.', 'Local hidden variables'),
      mc('transfer', 'Noise reduces the visibility of an entangled source to 0.65. Can it still violate CHSH?', [
        ['No: the best |S| is 2√2 × 0.65 ≈ 1.84', 'Correct.'],
        ['Yes: any entangled state violates CHSH', 'Noisy entangled states can fail to.'],
        ['Yes, by choosing better angles', '45° spacing is already the best.'],
        ['Only with more detectors', 'Detector count does not change the bound.'],
      ], 'Violation needs V > 1/√2.', 'Visibility'),
      mc('interpretation', 'An experiment finds |S| = 2.42 ± 0.20. What should you conclude?', [
        ['A violation at about two standard errors: suggestive, but more data are needed', 'Correct.'],
        ['A clear violation of local realism', 'Two standard errors is weak evidence.'],
        ['Proof that quantum mechanics is wrong', '2.42 is below Tsirelson’s bound.'],
        ['The source is not entangled', '2.42 is above 2, if anything.'],
      ], 'Compare the gap above 2 with the uncertainty.', 'CHSH inequality'),
    ],
  },
  {
    id: 'qin-u2-2-3',
    title: 'Density Matrices and Entanglement Entropy',
    core: r`**Mixed states.** A source that emits $|\psi_i\rangle$ with probability $p_i$ is described by the **density matrix**
$$\rho=\sum_ip_i|\psi_i\rangle\langle\psi_i|,$$
which is Hermitian, positive and has trace 1. Probabilities follow from $P(m)=\mathrm{tr}(\rho\,\Pi_m)$.
- A **pure** state has $\mathrm{tr}\rho^2=1$.
- The maximally mixed qubit $\rho=\mathbb 1/2$ has purity $1/2$ and sits at the centre of the Bloch ball.
- Different ensembles can give the same $\rho$: an equal mix of $|0\rangle,|1\rangle$ and of $|+\rangle,|-\rangle$ cannot be told apart.

**Reduced states.** The part of an entangled pair held by Bob alone is the **partial trace** $\rho_B=\mathrm{tr}_A\rho_{AB}$. For $\sqrt{\lambda}|00\rangle+\sqrt{1-\lambda}|11\rangle$ it is $\mathrm{diag}(\lambda,1-\lambda)$: Bob holds a mixed state although the pair is pure. With $\lambda=0.8$ its purity is $0.8^2+0.2^2=0.68$.

**Von Neumann entropy.**
$$S(\rho)=-\mathrm{tr}\,\rho\log_2\rho=-\sum_k\mu_k\log_2\mu_k$$
over the eigenvalues $\mu_k$. For a pure two-party state the entropy of either half is the **entanglement entropy**, measured in ebits:
- a Bell pair has exactly 1;
- $\sqrt{0.8}|00\rangle+\sqrt{0.2}|11\rangle$ has 0.722;
- $\mathrm{diag}(0.9,0.1)$ has 0.469.

**Why it matters.** $n$ copies of a state with entanglement entropy $E$ can be converted into about $nE$ Bell pairs by local operations and classical communication, and back. Entropy is the exchange rate of entanglement.`,
    terms: [
      ['Density matrix', 'ρ = Σ pᵢ|ψᵢ⟩⟨ψᵢ|, the state of a possibly mixed source.'],
      ['Purity', 'tr ρ², equal to 1 for pure states and 1/d for the maximally mixed state.'],
      ['Partial trace', 'The operation that gives one party’s reduced state from a joint state.'],
      ['Von Neumann entropy', 'S(ρ) = −tr ρ log₂ ρ.'],
      ['Entanglement entropy', 'The entropy of either half of a pure two-party state, in ebits.'],
    ],
    math: [
      [r`\rho=\sum_ip_i|\psi_i\rangle\langle\psi_i|`, 'Density matrix.'],
      [r`S(\rho)=-\sum_k\mu_k\log_2\mu_k`, 'Von Neumann entropy from the eigenvalues.'],
      [r`\rho_B=\mathrm{tr}_A\,\rho_{AB}`, 'Reduced state.'],
    ],
    example: {
      title: 'Partly entangled',
      q: r`Find the entanglement entropy of $\sqrt{0.8}|00\rangle+\sqrt{0.2}|11\rangle$.`,
      a: r`$\rho_B=\mathrm{diag}(0.8,0.2)$, so $S=-0.8\log_20.8-0.2\log_20.2\approx0.722$ ebits.`,
    },
    pitfall: ['“A mixed state is a superposition.”', '(|0⟩ + |1⟩)/√2 is pure and has a definite x-spin; the equal mixture of |0⟩ and |1⟩ has none and gives random results along every axis.'],
    extension: ['Mixed-state entanglement', 'For mixed states, entropy of a half no longer measures entanglement: classical correlations also make the halves mixed. Measures such as concurrence and negativity are used instead.'],
    checks: [
      { p: 'What is the entanglement entropy of √0.8|00⟩ + √0.2|11⟩, in ebits? Three decimals.', hint: r`$-\sum\lambda\log_2\lambda$ with $\lambda=0.8,0.2$.`, num: 0.722, tol: 0.001, why: '−0.8 log₂ 0.8 − 0.2 log₂ 0.2 ≈ 0.722.' },
      { p: 'What is the purity of Bob’s reduced state for that pair? Two decimals.', hint: r`$\mathrm{tr}\rho_B^2=\lambda^2+(1-\lambda)^2$.`, num: 0.68, tol: 0.005, why: '0.64 + 0.04 = 0.68.' },
    ],
    qs: [
      nq('application', 'What is the entanglement entropy of a Bell pair, in ebits?', 1, 0, r`$\rho_B=\mathbb 1/2$, so $S=1$.`, 'Entanglement entropy'),
      nq('application', 'What is the purity of the maximally mixed qubit 𝟙/2? One decimal.', 0.5, 0.005, r`$\mathrm{tr}(\mathbb 1/4)=1/2$.`, 'Purity'),
      nq('application', 'What is the von Neumann entropy of ρ = diag(0.9, 0.1), in bits? Three decimals.', 0.469, 0.001, r`$-0.9\log_20.9-0.1\log_20.1\approx0.469$.`, 'Von Neumann entropy'),
      mc('concept', 'Why is Bob’s half of a Bell pair in a mixed state although the pair is pure?', [
        ['The information is in the correlations, which his half alone cannot show', 'Correct.'],
        ['Noise in the source', 'An ideal Bell pair has none.'],
        ['Alice has measured her half', 'Bob’s state is mixed whether she measures or not.'],
        ['Pure states cannot be shared', 'The joint state is pure.'],
      ], 'Tracing out an entangled partner leaves a mixed state.', 'Partial trace'),
      mc('transfer', 'Two sources: one gives |0⟩ or |1⟩ at random, the other |+⟩ or |−⟩ at random. Which measurement tells them apart?', [
        ['None: both have ρ = 𝟙/2', 'Correct.'],
        ['Measure along z', 'Both give random results.'],
        ['Measure along x', 'Both give random results.'],
        ['Measure the purity', 'Both have purity 1/2.'],
      ], 'Everything observable follows from ρ.', 'Density matrix'),
      mc('interpretation', 'A lab reports Bob’s reduced state has entropy 0.97 ebits from a pure source. What does this say?', [
        ['The pairs are nearly maximally entangled', 'Correct: 1 is the maximum for qubits.'],
        ['The pairs are nearly product states', 'Product states give 0.'],
        ['The source is very noisy', 'For a pure source, entropy measures entanglement, not noise.'],
        ['The entropy must be wrong, since it is below 1', 'Any value from 0 to 1 is possible.'],
      ], 'For pure states, S(ρ_B) = 1 means a Bell pair.', 'Entanglement entropy'),
    ],
  },
  {
    id: 'qin-u3-3-1',
    title: 'Two-Qubit Gates and Universality',
    core: r`**CNOT.** The controlled-NOT flips the target when the control is 1:
$$|c,t\rangle\mapsto|c,t\oplus c\rangle.$$
On $|+\rangle|0\rangle$ it makes the Bell state $|\Phi^+\rangle$, in which $|11\rangle$ has probability 0.5. CNOT is how circuits create entanglement.

**Relatives.**
- **CZ** adds a sign to $|11\rangle$; it is symmetric in its two qubits, and $\text{CNOT}=(1\otimes H)\,\text{CZ}\,(1\otimes H)$.
- A controlled phase $\text{CP}(\varphi)$ multiplies $|11\rangle$ by $e^{i\varphi}$. Acting on $|+\rangle|+\rangle$ it leaves a state of concurrence $|\sin(\varphi/2)|$: 0.5 at $\varphi=60^\circ$ and 1 at $180^\circ$ (CZ).
- **SWAP** exchanges two qubits and takes three CNOTs.
- The **Toffoli** gate flips a target when both controls are 1; it changes only $|110\rangle$ and $|111\rangle$. It is universal for reversible classical logic.

**Universality.** A general two-qubit unitary has $4^2-1=15$ real parameters (ignoring global phase), and three qubits have 63. No finite gate set produces all of them exactly, but some approximate any one to any accuracy:
- **{H, T, CNOT}** is universal;
- by the **Solovay–Kitaev theorem**, accuracy $\epsilon$ costs only $O(\log^c(1/\epsilon))$ gates.

**Cost.** Most $n$-qubit unitaries need about $4^n$ gates, so useful algorithms are the rare ones that need only polynomially many. Circuits are compared by gate count, by **depth** (layers of parallel gates) and by the number of T gates, the most expensive to make fault-tolerant (topic 5.2).`,
    terms: [
      ['CNOT gate', 'Flips the target qubit when the control is 1.'],
      ['Controlled phase', 'CP(φ) multiplies |11⟩ by e^(iφ); CZ is φ = π.'],
      ['SWAP gate', 'Exchanges two qubits; equal to three CNOTs.'],
      ['Toffoli gate', 'A doubly controlled NOT, universal for reversible classical logic.'],
      ['Universal gate set', 'A finite set of gates whose circuits approximate any unitary, such as {H, T, CNOT}.'],
    ],
    math: [
      [r`\text{CNOT}|c,t\rangle=|c,t\oplus c\rangle`, 'Controlled-NOT.'],
      [r`\text{SWAP}=\text{CNOT}_{12}\,\text{CNOT}_{21}\,\text{CNOT}_{12}`, 'SWAP from three CNOTs.'],
      [r`\dim SU(2^n)=4^n-1`, 'Real parameters of an n-qubit gate.'],
    ],
    example: {
      title: 'Making a Bell pair',
      q: r`Apply $H$ to the first qubit of $|00\rangle$, then CNOT. What is the state?`,
      a: r`$H$ gives $(|00\rangle+|10\rangle)/\sqrt2$; CNOT flips the second qubit in the second term, giving $(|00\rangle+|11\rangle)/\sqrt2=|\Phi^+\rangle$.`,
    },
    pitfall: ['“The control qubit is never changed by a CNOT.”', 'In the |±⟩ basis the roles reverse: a CNOT kicks a phase back onto the control, which is how phase kickback works in algorithms.'],
    extension: ['Native gates', 'Hardware offers its own entangling gates (CZ on many superconducting chips, Mølmer–Sørensen gates on ions); compilers rewrite circuits into whatever the device does natively.'],
    checks: [
      { p: 'How many CNOT gates make a SWAP?', hint: 'Alternate the direction.', num: 3, tol: 0, why: 'CNOT₁₂ CNOT₂₁ CNOT₁₂ = SWAP.' },
      { p: 'How many real parameters does a general two-qubit unitary have, ignoring global phase?', hint: r`$4^n-1$.`, num: 15, tol: 0, why: '4² − 1 = 15.' },
    ],
    qs: [
      nq('application', 'CNOT acts on |+⟩|0⟩. What is the probability of measuring 11? One decimal.', 0.5, 0.005, r`The output is $|\Phi^+\rangle$.`, 'CNOT gate'),
      nq('application', 'How many real parameters does a general three-qubit unitary have, ignoring global phase?', 63, 0, r`$4^3-1=63$.`, 'Universal gate set'),
      nq('application', 'For how many of the 8 three-bit inputs does a Toffoli gate change the output?', 2, 0, r`Only $|110\rangle$ and $|111\rangle$, which swap.`, 'Toffoli gate'),
      mc('concept', 'Why can a finite gate set be universal although the unitaries form a continuum?', [
        ['Its circuits approximate any unitary to any accuracy', 'Correct.'],
        ['It produces every unitary exactly', 'Countably many circuits cannot hit a continuum.'],
        ['Unitaries are really discrete', 'They are not.'],
        ['Only unitaries with rational entries matter', 'No such restriction exists.'],
      ], 'Universality means dense approximation; Solovay–Kitaev makes it efficient.', 'Universal gate set'),
      mc('transfer', 'A chip offers only CZ and single-qubit gates. How do you get a CNOT?', [
        ['Put Hadamards on the target before and after a CZ', 'Correct.'],
        ['Apply CZ twice', 'CZ² = 1.'],
        ['Use a SWAP', 'SWAP needs CNOTs itself.'],
        ['It is impossible', 'The identity CNOT = (1⊗H) CZ (1⊗H) does it.'],
      ], 'H swaps X and Z on the target.', 'Controlled phase'),
      mc('interpretation', 'A compiler reports a circuit with 40 CNOTs, 300 single-qubit gates and 120 T gates. For a fault-tolerant machine, which number matters most?', [
        ['The 120 T gates', 'Correct: T gates are the costly ones in most error-correcting schemes.'],
        ['The 300 single-qubit gates', 'Clifford gates are cheap fault-tolerantly.'],
        ['The 40 CNOTs', 'CNOT is a Clifford gate.'],
        ['The total, 460', 'The gates do not cost the same.'],
      ], 'Magic-state distillation makes T gates expensive.', 'Universal gate set'),
    ],
  },
  {
    id: 'qin-u3-3-2',
    title: 'Teleportation and Superdense Coding',
    core: r`**Teleportation** moves an unknown qubit $|\psi\rangle$ from Alice to Bob using one shared Bell pair (one **ebit**) and two classical bits.
1. Alice and Bob share $|\Phi^+\rangle$.
2. Alice applies CNOT from $|\psi\rangle$ to her half, then $H$ to $|\psi\rangle$’s qubit.
3. She measures both qubits, getting bits $m_1m_2$; each of the four results has probability $1/4$, whatever $|\psi\rangle$ is.
4. She sends $m_1m_2$; Bob applies $X^{m_2}$ then $Z^{m_1}$ and holds $|\psi\rangle$.

**What it does not do.**
- Nothing travels faster than light: until the two bits arrive, Bob’s qubit is maximally mixed.
- The original is destroyed by Alice’s measurement, so no copy is made (topic 6.1).
- Teleporting 5 qubits costs 5 ebits and 10 classical bits.

**Superdense coding** runs the other way: Alice applies $1$, $X$, $Z$ or $XZ$ to her half of a Bell pair and sends it. Bob’s Bell measurement reads two classical bits from one qubit. Eight bits need four qubits and four ebits.

**Benchmarks.** Without entanglement, the best Alice can do is measure and send a description; the average fidelity of such a scheme is at most $2/3$. With a noisy resource whose overlap with the Bell state (the **singlet fraction**) is $F$, teleportation reaches average fidelity
$$\bar f=\frac{2F+1}{3},$$
0.9 at $F=0.85$. A resource beats the classical limit only when $F>1/2$.

**Uses.** Teleportation links quantum processors, swaps entanglement along chains of repeaters (topic 6.2), and can apply gates to states that never meet (gate teleportation).`,
    terms: [
      ['Quantum teleportation', 'Transfer of an unknown qubit using one ebit and two classical bits.'],
      ['Superdense coding', 'Sending two classical bits with one qubit and one ebit.'],
      ['Ebit', 'One Bell pair, the unit of shared entanglement.'],
      ['Bell measurement', 'A joint measurement in the Bell basis, made with a CNOT, an H and two measurements.'],
      ['Singlet fraction', 'The overlap F of a resource state with the ideal Bell state.'],
    ],
    math: [
      [r`\text{1 ebit}+\text{2 bits}\ \Rightarrow\ \text{1 qubit}`, 'Teleportation.'],
      [r`\text{1 ebit}+\text{1 qubit}\ \Rightarrow\ \text{2 bits}`, 'Superdense coding.'],
      [r`\bar f=\frac{2F+1}{3}`, 'Teleportation fidelity with singlet fraction F.'],
    ],
    example: {
      title: 'A noisy link',
      q: r`A Bell-pair source has singlet fraction 0.85. What average fidelity does teleportation reach?`,
      a: r`$(2\times0.85+1)/3=0.9$, above the classical $2/3$.`,
    },
    pitfall: ['“Teleportation sends matter.”', 'Only the quantum state moves; Bob’s qubit was already there.'],
    extension: ['Entanglement swapping', 'Teleporting one half of a Bell pair entangles two particles that never interacted. Chains of such swaps are how quantum repeaters stretch entanglement over long distances.'],
    checks: [
      { p: 'How many classical bits must Alice send to teleport 5 qubits?', hint: 'Two per qubit.', num: 10, tol: 0, why: '5 × 2 = 10.' },
      { p: 'What average fidelity can the best scheme without entanglement reach? Three decimals.', hint: 'Measure and re-prepare.', num: 0.667, tol: 0.001, why: '2/3 ≈ 0.667.' },
    ],
    qs: [
      nq('application', 'How many ebits does superdense coding use to send 8 classical bits?', 4, 0, r`Two bits per ebit.`, 'Superdense coding'),
      nq('application', 'In teleportation, what is the probability of each of Alice’s four measurement results? Two decimals.', 0.25, 0.005, r`They are equally likely for every input state.`, 'Bell measurement'),
      nq('application', 'A resource has singlet fraction F = 0.7. What average teleportation fidelity does it give? Two decimals.', 0.8, 0.005, r`$(2\times0.7+1)/3=0.8$.`, 'Singlet fraction'),
      mc('concept', 'Why does teleportation not allow faster-than-light signalling?', [
        ['Bob needs Alice’s two classical bits before his qubit holds the state', 'Correct.'],
        ['The Bell pair travels at the speed of light', 'The pair was shared beforehand.'],
        ['Alice’s measurement is slow', 'Its speed is irrelevant.'],
        ['Bob’s qubit is destroyed', 'It is Alice’s that is consumed.'],
      ], 'Before the bits arrive, Bob’s qubit is maximally mixed.', 'Quantum teleportation'),
      mc('transfer', 'Alice teleports a qubit, but a fault means Bob applies no corrections. What fidelity does he get on average?', [
        ['1/2: his state is the right one only when the result was 00', 'Correct: averaged over inputs it is 1/2.'],
        ['1, since the state is already there', 'Three results of four need a correction.'],
        ['2/3', 'That is the best classical scheme, which uses the bits.'],
        ['0', 'Without corrections he still has a random Pauli of the state.'],
      ], 'Without the bits Bob holds a maximally mixed state.', 'Quantum teleportation'),
      mc('interpretation', 'A teleportation experiment reports average fidelity 0.78 ± 0.02. What does it show?', [
        ['The quantum channel beat the 2/3 classical limit', 'Correct.'],
        ['Perfect teleportation', 'Perfect would be 1.'],
        ['Nothing beyond what a classical scheme could do', '0.78 is well above 0.667.'],
        ['Signalling faster than light', 'Teleportation never does.'],
      ], 'Compare with 2/3.', 'Singlet fraction'),
    ],
  },
];

import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Quantum Mechanics Units 6–8: spin, approximation methods and quantum measurement. Constants as in qmA–qmC. */
export const qmD: NoteSpec[] = [
  {
    id: 'qm-u6-6-1',
    title: 'Spin-½ and the Pauli Matrices',
    core: r`Electrons, protons and neutrons carry an intrinsic angular momentum, **spin**, with $s=\tfrac12$: measuring any component gives only $\pm\hbar/2$. Spin is not the particle rotating; it obeys the same algebra $[\hat S_x,\hat S_y]=i\hbar\hat S_z$ but allows half-integer values.

A spin state is a two-component **spinor** $\chi=a|{\uparrow}\rangle+b|{\downarrow}\rangle=\binom ab$, with $|a|^2+|b|^2=1$. Spin operators are $\hat{\mathbf S}=\frac\hbar2\boldsymbol\sigma$, using the **Pauli matrices**
$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\ \sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\ \sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$
Each squares to the identity, has eigenvalues $\pm1$, and $\sigma_x\sigma_y=i\sigma_z$ (cyclic).

**Any direction.** Spin up along $\hat{\mathbf n}=(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta)$ is $\binom{\cos(\theta/2)}{e^{i\phi}\sin(\theta/2)}$. So if a spin points along $\hat{\mathbf n}$, a $z$ measurement gives up with probability $\cos^2(\theta/2)$. Every pure spin state points up along some direction: the **Bloch sphere**.

**In a magnetic field**, $\hat H=-\gamma\mathbf B\cdot\hat{\mathbf S}$, and $\langle\hat{\mathbf S}\rangle$ precesses about $\mathbf B$ at the **Larmor frequency** $\omega=\gamma B$. For the electron, $\gamma B/2\pi\approx28$ GHz per tesla.`,
    terms: [
      ['Spin', 'Intrinsic angular momentum; for spin-½, each component is ±ħ/2.'],
      ['Spinor', 'A two-component complex vector describing a spin-½ state.'],
      ['Larmor precession', r`Rotation of $\langle\mathbf S\rangle$ about a magnetic field at $\omega=\gamma B$.`],
    ],
    math: [[r`\hat{\mathbf S}=\tfrac\hbar2\boldsymbol\sigma,\qquad \sigma_i^2=1`, 'Spin-½ operators.'], [r`P(\uparrow_z)=\cos^2(\theta/2)`, 'Spin along n, measured along z.']],
    example: {
      title: 'A tilted spin',
      q: r`A spin points up along a direction $60^\circ$ from $z$. Probability of finding spin up along $z$?`,
      a: r`$\cos^2(30^\circ)=0.75$. Spin down has probability 0.25, and $\langle S_z\rangle=\frac\hbar2(0.75-0.25)=\frac\hbar2\cos60^\circ$, as for a classical vector.`,
    },
    pitfall: ['Spin-½ means the electron spins at half a revolution per unit time.', 'Spin is intrinsic and has no classical rotation: a point-like electron spinning fast enough to give ħ/2 would need its surface to move faster than light.'],
    extension: ['Spin resonance', r`Electron spin resonance at 0.35 T uses microwaves near 9.8 GHz; MRI uses the proton’s far smaller $\gamma$, about 42.6 MHz per tesla, so a 1.5 T scanner works near 64 MHz.`],
    checks: [
      { p: r`Eigenvalues of $\sigma_x^2$?`, hint: r`$\sigma_x^2=1$.`, num: 1, tol: 0, why: 'Both are 1.' },
      { p: r`Larger eigenvalue of $\hat S_z$ in units of $\hbar$?`, hint: r`$\frac\hbar2\sigma_z$.`, num: 0.5, tol: 0, why: '½.' },
    ],
    qs: [
      nq('application', r`A spin points up along a direction $60^\circ$ from $z$. Probability of spin up along $z$?`, 0.75, 0.001, r`$\cos^2 30^\circ=0.75$.`, 'Spin measurement'),
      nq('application', r`$\chi=\frac15\binom34$. What is $\langle S_x\rangle$ in units of $\hbar$?`, 0.48, 0.001, r`$\langle\sigma_x\rangle=2\,\text{Re}(a^*b)=24/25$, so $\langle S_x\rangle=0.48\hbar$.`, 'Expectation values'),
      nq('application', r`An electron spin ($\gamma=1.761\times10^{11}$ rad s⁻¹ T⁻¹) sits in 0.35 T. Larmor frequency (GHz)?`, 9.81, 0.05, r`$f=\gamma B/2\pi\approx9.81$ GHz.`, 'Larmor precession'),
      mc('concept', 'Why are two components enough to describe an electron’s spin?', [
        ['Any spin component has only two possible results, so the space is two-dimensional', 'Correct.'],
        ['Spin has only two directions in space', 'It can point along any direction.'],
        ['The electron is two-dimensional', 'It is not.'],
        ['Three would violate normalisation', 'Spin-1 uses three.'],
      ], 'Two outcomes, two dimensions.', 'Spinors'),
      mc('transfer', 'MRI scanners image water. Which spins are being flipped, and roughly at what frequency in a 1.5 T magnet?', [
        ['Proton spins, near 64 MHz', 'Correct: 42.6 MHz/T × 1.5 T.'],
        ['Electron spins, near 42 GHz', 'Electrons in water are paired; MRI uses protons.'],
        ['Oxygen nuclei, near 1 GHz', 'Oxygen-16 has no spin.'],
        ['Photon spins', 'Not involved.'],
      ], 'Larmor frequency of the proton.', 'Applications'),
      mc('interpretation', r`A spin state gives $\langle\sigma_x\rangle=\langle\sigma_y\rangle=0$ and $\langle\sigma_z\rangle=1$. What is the state?`, [
        ['Spin up along z (up to a phase)', 'Correct: the Bloch vector points along +z.'],
        ['An equal mix of up and down', r`That would give $\langle\sigma_z\rangle=0$.`],
        ['Spin up along x', r`Then $\langle\sigma_x\rangle=1$.`],
        ['It cannot be determined', 'For a pure spin-½ state, the three averages fix the state.'],
      ], 'The Bloch vector determines the state.', 'Bloch sphere', 3),
    ],
  },
  {
    id: 'qm-u6-6-2',
    title: 'The Stern–Gerlach Experiment',
    core: r`In 1922 Stern and Gerlach sent a beam of silver atoms through a magnet with a strongly **non-uniform** field. The force on a magnetic moment is $F_z=\mu_z\,\partial B_z/\partial z$, so a classical spread of orientations should smear the beam into a continuous band. Instead it split into **two** spots. Silver’s single outer electron carries spin ½, and its $z$ component is quantised.

**Sequential experiments** reveal the rules of measurement:
1. Select $+z$, then measure $z$ again: always $+z$.
2. Select $+z$, then measure $x$: $+x$ and $-x$ each half the time.
3. Select $+z$, keep only $+x$, then measure $z$: $+z$ and $-z$ each half the time. The $x$ measurement erased the $z$ information.

In general, a spin prepared up along $\hat{\mathbf n}$ and then measured along $\hat{\mathbf m}$ gives up with probability $\cos^2(\theta/2)$, where $\theta$ is the angle between them.

**A device can be undone.** If the two beams of an $x$ analyser are recombined coherently without any record of the path, the original $+z$ state comes back: measurement is only irreversible once the which-beam information is recorded.`,
    terms: [
      ['Stern–Gerlach analyser', 'A non-uniform magnet that splits a beam by one spin component.'],
      ['Space quantisation', 'Only discrete orientations of angular momentum are observed.'],
      ['Sequential measurement', 'Repeated filtering that shows how measurement changes the state.'],
    ],
    math: [[r`F_z=\mu_z\frac{\partial B_z}{\partial z}`, 'Force on a magnetic moment.'], [r`P=\cos^2(\theta/2)`, 'Passing an analyser at angle θ.']],
    example: {
      title: 'Three analysers',
      q: 'Atoms leave a +z filter, pass a +x filter, then meet a z analyser. What fraction of the +z atoms exit the last analyser as −z?',
      a: r`Half pass the $+x$ filter; of those, half come out $-z$. So $1/4$, even though every atom started as $+z$.`,
    },
    pitfall: ['After the +x filter the atoms are still +z, just also +x.', r`No state is $+z$ and $+x$ at once: $S_x$ and $S_z$ do not commute. After the $x$ filter the state is $|{+x}\rangle$, which is an equal superposition of $\pm z$.`],
    extension: ['Spin 1 makes three beams', r`A beam of spin-1 particles splits into $2s+1=3$ beams. Counting beams measures the spin. Stern and Gerlach’s two beams were later recognised as the first direct evidence of electron spin.`],
    checks: [
      { p: 'Number of beams for a spin-1 particle?', hint: r`$2s+1$.`, num: 3, tol: 0, why: '3.' },
      { p: 'Number of beams for silver atoms (spin ½)?', hint: r`$2s+1$.`, num: 2, tol: 0, why: '2.' },
    ],
    qs: [
      nq('application', 'Atoms selected +z enter an x analyser. Probability of +x?', 0.5, 0.001, r`$\cos^2 45^\circ=0.5$.`, 'Sequential measurement'),
      nq('application', r`+z atoms pass a filter that keeps “up” along a direction $60^\circ$ from $z$, then a z analyser. Fraction of the original atoms that exit as +z?`, 0.5625, 0.001, r`$0.75\times0.75=0.5625$.`, 'Analysers at angles'),
      nq('application', '1000 atoms leave a +z filter, pass a +x filter, then a z analyser. Expected number exiting −z?', 250, 0.5, r`$1000\times\frac12\times\frac12=250$.`, 'Sequential measurement'),
      mc('concept', 'What did the classical picture predict for Stern–Gerlach, and what was seen?', [
        ['A continuous smear from random orientations; seen were two separate spots', 'Correct.'],
        ['One central spot; seen were two', 'Classically the beam smears.'],
        ['Two spots; seen was one', 'Reversed.'],
        ['No deflection; seen was a smear', 'The non-uniform field deflects moments.'],
      ], 'Space quantisation.', 'Stern–Gerlach'),
      mc('transfer', 'Polarised photons pass filters at 0°, then 45°, then 90°. A fraction passes all three, though 0° and 90° block each other. This parallels which spin experiment?', [
        ['+z, then +x, then −z: the middle filter reintroduces the blocked outcome', 'Correct (polariser angles map to doubled spin angles).'],
        ['+z then +z', 'Nothing is reintroduced there.'],
        ['A single analyser', 'Needs a middle filter.'],
        ['None; photons are not quantum', 'Polarisation is a two-level quantum system.'],
      ], 'Incompatible measurements.', 'Analogy'),
      mc('interpretation', 'An x analyser’s two beams are recombined so that no record of the path exists, and a z analyser then finds +z every time. What does this show?', [
        ['The x analyser alone did not collapse the state; the superposition survived until a record exists', 'Correct.'],
        ['The atoms remember their initial z state classically', 'Then a recorded x measurement would not erase it, but it does.'],
        ['The experiment is impossible', 'Spin-echo and interferometer versions have been done.'],
        ['Measurement is always reversible', 'Only without a record.'],
      ], 'Records make measurements irreversible.', 'Measurement', 3),
    ],
  },
  {
    id: 'qm-u6-6-3',
    title: 'Addition of Angular Momenta',
    core: r`Two angular momenta $\hat{\mathbf J}_1,\hat{\mathbf J}_2$ (orbital or spin) combine into $\hat{\mathbf J}=\hat{\mathbf J}_1+\hat{\mathbf J}_2$. The allowed totals are
$$j=|j_1-j_2|,\ |j_1-j_2|+1,\ \dots,\ j_1+j_2,$$
and the count of states matches: $(2j_1+1)(2j_2+1)=\sum_j(2j+1)$.

**Two spin-½ particles** give $\tfrac12\otimes\tfrac12=1\oplus0$:
- **triplet** ($S=1$): $|{\uparrow\uparrow}\rangle$, $\frac1{\sqrt2}(|{\uparrow\downarrow}\rangle+|{\downarrow\uparrow}\rangle)$, $|{\downarrow\downarrow}\rangle$, symmetric under exchange;
- **singlet** ($S=0$): $\frac1{\sqrt2}(|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle)$, antisymmetric.

Since $\hat{\mathbf S}^2=\hat{\mathbf S}_1^2+\hat{\mathbf S}_2^2+2\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$,
$$\langle\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2\rangle=\frac{\hbar^2}2\Big[S(S+1)-\frac32\Big]=\begin{cases}+\frac14\hbar^2&\text{triplet}\\-\frac34\hbar^2&\text{singlet.}\end{cases}$$
This is why interactions of the form $\mathbf S_1\cdot\mathbf S_2$ split singlet from triplet.

**Spin–orbit coupling** combines $l$ with $s=\frac12$ into $j=l\pm\frac12$; the coefficients that build these states are the **Clebsch–Gordan coefficients**.`,
    terms: [
      ['Triplet', 'The three symmetric S = 1 states of two spin-½ particles.'],
      ['Singlet', 'The antisymmetric S = 0 state of two spin-½ particles.'],
      ['Clebsch–Gordan coefficients', 'The amplitudes linking product states to total-j states.'],
    ],
    math: [[r`j\in\{|j_1-j_2|,\dots,j_1+j_2\}`, 'Allowed totals.'], [r`\langle\mathbf S_1\cdot\mathbf S_2\rangle=\tfrac{\hbar^2}2[S(S+1)-\tfrac32]`, 'Spin–spin product.']],
    example: {
      title: 'The 21 cm line',
      q: 'In hydrogen’s ground state, the electron and proton spins form a triplet or a singlet, split by a hyperfine interaction ∝ S₁·S₂. The transition frequency is 1420.4 MHz. Energy and wavelength?',
      a: r`$E=hf=4.1357\times10^{-15}\cdot1.4204\times10^9\approx5.87\times10^{-6}$ eV, and $\lambda=c/f\approx21.1$ cm. Radio telescopes map galactic hydrogen with this line.`,
    },
    pitfall: [r`$\tfrac12\otimes\tfrac12$ gives states with $S=\tfrac12+\tfrac12=1$ only.`, r`$S$ runs from $|s_1-s_2|=0$ to $1$: four product states make one triplet (3 states) and one singlet (1 state).`],
    extension: ['Fine structure', r`In hydrogen’s $n=2$, $l=1$ combines with spin to give $2p_{1/2}$ and $2p_{3/2}$, split by spin–orbit coupling. In sodium the same splitting gives the yellow D-line doublet at 589.0 and 589.6 nm.`],
    checks: [
      { p: 'Number of states with S = 1 for two spin-½ particles?', hint: r`$2S+1$.`, num: 3, tol: 0, why: 'Triplet.' },
      { p: r`Dimension of $l=2$ combined with spin ½?`, hint: r`$(2l+1)\cdot2$.`, num: 10, tol: 0, why: r`$6+4$ for $j=5/2,3/2$.` },
    ],
    qs: [
      nq('application', r`Combine $l=1$ with $s=\frac12$. How many states have $j=\frac32$?`, 4, 0.001, r`$2j+1=4$ (and 2 have $j=\frac12$; total 6).`, 'Counting states'),
      nq('application', r`$\langle\mathbf S_1\cdot\mathbf S_2\rangle/\hbar^2$ in the singlet?`, -0.75, 0.001, r`$\frac12(0-\frac32)=-\frac34$.`, 'Spin products'),
      nq('application', 'Photon energy of the 1420.4 MHz hydrogen line (μeV)?', 5.874, 0.01, r`$hf\approx5.874$ μeV.`, 'Hyperfine'),
      mc('concept', 'Why is the singlet antisymmetric and the triplet symmetric under exchange of the two spins?', [
        ['The total-S states have definite exchange symmetry; S = 1 states are symmetric, S = 0 antisymmetric', 'Correct.'],
        ['By convention only', 'It follows from the algebra.'],
        ['The singlet has more energy', 'Energy depends on the interaction, not this.'],
        ['Because spins are fermions', 'The symmetry holds for any two spin-½ objects.'],
      ], 'Exchange symmetry of total-spin states.', 'Singlet and triplet'),
      mc('transfer', 'Sodium’s yellow light is a close pair of lines. What splits them?', [
        ['Spin–orbit coupling splits 3p into j = 1/2 and j = 3/2', 'Correct.'],
        ['Two isotopes of sodium', 'Sodium has one stable isotope.'],
        ['The Zeeman effect from Earth’s field', 'Far too small.'],
        ['Hyperfine structure', 'Smaller by orders of magnitude.'],
      ], 'Fine structure.', 'Spin–orbit'),
      mc('interpretation', 'In a magnet, a coupling −J S₁·S₂ with J > 0 between neighbouring spins favours which state?', [
        ['The triplet (parallel spins), giving ferromagnetism', r`Correct: $\langle\mathbf S_1\cdot\mathbf S_2\rangle$ is larger for the triplet.`],
        ['The singlet', 'That is favoured when J < 0.'],
        ['Neither', 'The energies differ.'],
        ['Whichever has more states', 'Energy decides.'],
      ], r`Triplet $+\frac14\hbar^2$, singlet $-\frac34\hbar^2$.`, 'Exchange coupling', 3),
    ],
  },
  {
    id: 'qm-u6-6-4',
    title: 'Identical Particles',
    core: r`Two electrons cannot be labelled: swapping them must give the same physical state. So the two-particle wave function is either **symmetric** or **antisymmetric** under exchange:
$$\psi(\mathbf x_2,\mathbf x_1)=\pm\psi(\mathbf x_1,\mathbf x_2),$$
where $\mathbf x$ includes spin.
- **Bosons** (integer spin: photons, ⁴He atoms) are symmetric.
- **Fermions** (half-integer spin: electrons, protons, neutrons) are antisymmetric.

For two fermions in single-particle states $a$ and $b$,
$$\psi=\frac1{\sqrt2}\big[\phi_a(\mathbf x_1)\phi_b(\mathbf x_2)-\phi_b(\mathbf x_1)\phi_a(\mathbf x_2)\big],$$
a **Slater determinant**. If $a=b$ it vanishes: the **Pauli exclusion principle**. Each spatial orbital holds at most two electrons, with opposite spins.

**Consequences.**
- Shells fill in order, which builds the **periodic table**: shell $n$ holds $2n^2$ electrons.
- **Exchange effects**: antisymmetric spatial states keep particles apart; symmetric ones bunch them. In helium, the spin-triplet states (antisymmetric in space) lie lower than the singlets.
- Bosons can pile into one state: lasers and Bose–Einstein condensates.`,
    terms: [
      ['Boson', 'A particle with integer spin; symmetric wave functions.'],
      ['Fermion', 'A particle with half-integer spin; antisymmetric wave functions.'],
      ['Pauli exclusion principle', 'No two identical fermions occupy the same single-particle state.'],
    ],
    math: [[r`\psi(\mathbf x_2,\mathbf x_1)=\pm\psi(\mathbf x_1,\mathbf x_2)`, 'Exchange symmetry.']],
    example: {
      title: 'Electrons in a box',
      q: 'Three non-interacting electrons (with spin) share a 1D infinite well. Ground-state energy in units of E₁?',
      a: r`Two electrons fill $n=1$ (opposite spins), the third goes to $n=2$: $E=2E_1+4E_1=6E_1$.`,
    },
    pitfall: ['Pauli exclusion is a repulsive force between electrons.', 'It is a symmetry requirement, not a force; it acts even between non-interacting fermions. Its effects, such as the stiffness of matter, can look like a repulsion.'],
    extension: ['Degeneracy pressure', r`In a white dwarf, electrons are squeezed into the lowest available states. Pauli exclusion forces them into high-momentum states, and the resulting pressure, not heat, holds the star up against gravity.`],
    checks: [
      { p: 'Five non-interacting bosons in a 1D well: ground-state energy in units of E₁?', hint: 'All can share n = 1.', num: 5, tol: 0, why: r`$5E_1$.` },
      { p: 'Maximum number of electrons in a 2p subshell?', hint: r`$2(2l+1)$.`, num: 6, tol: 0, why: r`$3$ orbitals × 2.` },
    ],
    qs: [
      nq('application', 'Three electrons in a 1D infinite well (with spin): ground energy in units of E₁?', 6, 0.001, r`$2\cdot1+4=6$.`, 'Filling levels'),
      nq('application', 'Two identical spin-polarised (same spin) fermions in a 1D well: lowest energy in units of E₁?', 5, 0.001, r`They need different orbitals: $1+4=5$.`, 'Pauli exclusion'),
      nq('application', 'Maximum number of electrons in the n = 3 shell?', 18, 0.001, r`$2n^2=18$.`, 'Shells'),
      mc('concept', 'What does antisymmetry imply about two identical fermions with the same spin at the same point?', [
        ['The probability is zero: the wave function changes sign under swapping, so it vanishes there', 'Correct.'],
        ['The probability is doubled', 'That is the bosonic tendency.'],
        ['Nothing special', 'Antisymmetry forces a zero.'],
        ['They repel by the Coulomb force only', 'The zero holds even without interactions.'],
      ], r`$\psi(x,x)=-\psi(x,x)=0$.`, 'Exchange symmetry'),
      mc('transfer', 'Why do lithium (Z = 3) and sodium (Z = 11) behave alike chemically?', [
        ['Each has one electron outside filled shells, a consequence of Pauli exclusion', 'Correct.'],
        ['They have the same mass', 'They do not.'],
        ['They have the same nuclear spin', 'Irrelevant to chemistry.'],
        ['Coincidence', 'The periodic table’s columns are systematic.'],
      ], 'Shell structure.', 'Periodic table'),
      mc('interpretation', 'Photons from a laser pile into one mode, but electrons in a metal fill states up to a Fermi energy. What explains the difference?', [
        ['Photons are bosons and may share a state; electrons are fermions and may not', 'Correct.'],
        ['Photons are massless', 'Mass is not the reason.'],
        ['Electrons are charged', 'Charge is not the reason.'],
        ['Metals are hot', 'Electrons fill up even at absolute zero.'],
      ], 'Bose versus Fermi statistics.', 'Statistics', 3),
    ],
  },
  {
    id: 'qm-u7-7-1',
    title: 'Time-Independent Perturbation Theory',
    core: r`Split $\hat H=\hat H_0+\lambda\hat H'$, where $\hat H_0$ is solved exactly ($\hat H_0|n\rangle=E_n^{(0)}|n\rangle$, non-degenerate) and $\lambda\hat H'$ is small. Expand energies and states in powers of $\lambda$.

**First order.** The shift is the average of the perturbation in the unperturbed state:
$$E_n^{(1)}=\langle n|\hat H'|n\rangle.$$

**Second order.**
$$E_n^{(2)}=\sum_{m\neq n}\frac{|\langle m|\hat H'|n\rangle|^2}{E_n^{(0)}-E_m^{(0)}}.$$
- For the ground state every denominator is negative, so the second-order shift is always **downwards**.
- Nearby levels matter most; levels **repel**.
- The expansion is reliable when $|\langle m|\hat H'|n\rangle|\ll|E_n^{(0)}-E_m^{(0)}|$.

The first-order correction to the state is $|n^{(1)}\rangle=\sum_{m\neq n}\frac{\langle m|\hat H'|n\rangle}{E_n^{(0)}-E_m^{(0)}}|m\rangle$.

Example: hydrogen in a weak field has no linear shift in its ground state (by parity), and the **quadratic Stark effect** appears at second order.`,
    terms: [
      ['Perturbation', 'A small addition to a solved Hamiltonian.'],
      ['First-order shift', r`$\langle n|\hat H'|n\rangle$.`],
      ['Level repulsion', 'Second-order coupling pushes levels apart.'],
    ],
    math: [[r`E_n^{(1)}=\langle n|\hat H'|n\rangle`, 'First order.'], [r`E_n^{(2)}=\sum_{m\ne n}\frac{|H'_{mn}|^2}{E_n-E_m}`, 'Second order.']],
    example: {
      title: 'A shelf in the box',
      q: r`An infinite well gets an extra $V_0=0.2$ eV over its left half. First-order shift of the ground state?`,
      a: r`$\langle1|H'|1\rangle=V_0\int_0^{L/2}|\phi_1|^2dx=V_0/2=0.1$ eV, since the ground state is symmetric about the centre.`,
    },
    pitfall: ['First-order perturbation theory needs the perturbed state.', r`First-order energies use only the **unperturbed** state: $E^{(1)}=\langle n^{(0)}|\hat H'|n^{(0)}\rangle$. That is what makes it easy.`],
    extension: ['Check against an exact answer', r`For $H=\begin{pmatrix}0&V\\V&\Delta\end{pmatrix}$ the exact ground energy is $\frac12(\Delta-\sqrt{\Delta^2+4V^2})\approx-V^2/\Delta$. With $\Delta=1$ eV and $V=0.1$ eV: exact $-0.00990$ eV, second order $-0.0100$ eV.`],
    checks: [
      { p: 'A constant perturbation H′ = 0.3 eV everywhere. First-order shift of any level (eV)?', hint: 'Average of a constant.', num: 0.3, tol: 0, why: 'It shifts every level equally.' },
      { p: 'Sign of the (non-zero) second-order shift of the ground state, as +1 or −1?', hint: 'All denominators are negative.', num: -1, tol: 0, why: 'Always downwards.' },
    ],
    qs: [
      nq('application', 'Infinite well with an extra 0.2 eV over the left half. First-order ground-state shift (eV)?', 0.1, 0.001, r`$V_0/2$.`, 'First order'),
      nq('application', r`$H_0=\text{diag}(0,1)$ eV with off-diagonal coupling $0.1$ eV. Second-order ground-state shift (eV)?`, -0.01, 0.0005, r`$-|0.1|^2/1=-0.01$ eV (exact $-0.0099$).`, 'Second order'),
      nq('application', r`Oscillator with $H'=0.1\,\hbar\omega\,(x/x_0)^4$, $x_0=\sqrt{\hbar/m\omega}$. First-order ground-state shift in units of $\hbar\omega$?`, 0.075, 0.001, r`$\langle(x/x_0)^4\rangle=3/4$ in the ground state, so $0.1\cdot0.75=0.075$.`, 'Anharmonic oscillator'),
      mc('concept', 'Why does the ground state always shift down at second order?', [
        ['Every other level lies higher, so each term |H′|²/(E₀ − E_m) is negative', 'Correct.'],
        ['Perturbations always lower energy', 'At first order they can raise it.'],
        ['Second order cancels first order', 'Not in general.'],
        ['The ground state is degenerate', 'The formula assumes it is not.'],
      ], 'Level repulsion.', 'Second order'),
      mc('transfer', 'A hydrogen atom in its ground state in an electric field has no first-order Stark shift. Why?', [
        ['The 1s state has definite parity, and ⟨1s|z|1s⟩ = 0 since z is odd', 'Correct; the shift starts at second order.'],
        ['The field is too weak', 'The first-order term is exactly zero.'],
        ['Hydrogen has no charge', 'It has a proton and an electron.'],
        ['The 1s level is degenerate', 'It is not (ignoring spin).'],
      ], 'Parity selection.', 'Stark effect'),
      mc('interpretation', 'Perturbation theory gives a second-order correction larger than the first-order one, and the third is larger still. What does this suggest?', [
        ['The perturbation is not small compared with level spacings; the series may not converge, so use another method', 'Correct.'],
        ['The answer is extra accurate', 'A growing series is a warning.'],
        ['The system is classical', 'Unrelated.'],
        ['Only first order should be kept', 'That would hide the failure.'],
      ], 'Check the expansion parameter.', 'Validity', 3),
    ],
  },
  {
    id: 'qm-u7-7-2',
    title: 'Degenerate Perturbation Theory',
    core: r`If $\hat H_0$ has several states with the same energy, the second-order formula divides by zero. The fix: inside the degenerate subspace, first find the right basis.

**Procedure.**
1. Take the degenerate states $|1\rangle,\dots,|g\rangle$ of energy $E^{(0)}$.
2. Build the $g\times g$ matrix $W_{ij}=\langle i|\hat H'|j\rangle$.
3. Its **eigenvalues** are the first-order shifts; its **eigenvectors** are the “good” zeroth-order states.

A neat shortcut: if a Hermitian operator $\hat A$ commutes with both $\hat H_0$ and $\hat H'$, and has different eigenvalues on the degenerate states, then those eigenstates are already good and ordinary first-order theory applies.

**Linear Stark effect.** Hydrogen’s $n=2$ level has four states. A field $\mathcal E$ along $z$ connects only $2s$ and $2p_0$, with $\langle2s|e\mathcal Ez|2p_0\rangle=-3ea_0\mathcal E$. Diagonalising gives shifts $\pm3ea_0\mathcal E$ for the combinations $(2s\pm2p_0)/\sqrt2$, while $2p_{\pm1}$ stay put. The shift is **linear** in the field, unlike the ground state’s quadratic shift.`,
    terms: [
      ['Degenerate subspace', 'The set of states sharing one unperturbed energy.'],
      ['Good states', 'Zeroth-order states that diagonalise the perturbation in the subspace.'],
      ['Linear Stark effect', 'A first-order shift proportional to the field, for degenerate levels.'],
    ],
    math: [[r`W_{ij}=\langle i|\hat H'|j\rangle,\quad \det(W-E^{(1)}I)=0`, 'Shifts in a degenerate level.']],
    example: {
      title: 'Hydrogen n = 2 in a field',
      q: r`Size of the linear Stark shift $3ea_0\mathcal E$ for $\mathcal E=10^7$ V/m, in meV?`,
      a: r`$3a_0\mathcal E=3\cdot5.29\times10^{-11}\cdot10^7\approx1.59\times10^{-3}$ V, so $\pm1.59$ meV.`,
    },
    pitfall: ['In a degenerate level you can use any basis for first-order shifts.', 'Only the basis that diagonalises W gives the right answer. In another basis the diagonal elements are not the shifts, and second-order formulas blow up.'],
    extension: ['Symmetry picks the basis', r`For the Stark problem, $\hat L_z$ commutes with both $\hat H_0$ and $z$, so states with different $m$ cannot mix. Only $2s$ and $2p_0$ (both $m=0$) form a $2\times2$ problem.`],
    checks: [
      { p: 'How many n = 2 hydrogen states (no spin) are unshifted by the linear Stark effect?', hint: r`The $m=\pm1$ states.`, num: 2, tol: 0, why: r`$2p_{\pm1}$.` },
      { p: r`Splitting between the shifts for $W=\begin{pmatrix}0&1\\1&0\end{pmatrix}$?`, hint: r`Eigenvalues $\pm1$.`, num: 2, tol: 0, why: '1 − (−1).' },
    ],
    qs: [
      nq('application', r`Linear Stark shift $3ea_0\mathcal E$ for $\mathcal E=10^7$ V/m (meV)?`, 1.588, 0.005, r`$3\cdot5.292\times10^{-11}\cdot10^7\approx1.588\times10^{-3}$ eV.`, 'Linear Stark effect'),
      nq('application', r`$W=\begin{pmatrix}0.2&0.1\\0.1&0.2\end{pmatrix}$ eV. Splitting between the two shifted levels (eV)?`, 0.2, 0.001, r`Eigenvalues $0.3$ and $0.1$.`, 'Diagonalising W'),
      nq('application', r`$W=\begin{pmatrix}1&2\\2&-2\end{pmatrix}$ meV. Lower first-order shift (meV)?`, -3, 0.001, r`Trace $-1$, determinant $-6$: $\lambda=2,-3$.`, 'Diagonalising W'),
      mc('concept', 'Why does ordinary perturbation theory fail for degenerate levels?', [
        ['The second-order denominators E_n − E_m vanish within the degenerate set', 'Correct.'],
        ['Degenerate levels cannot be perturbed', 'They can, and often split.'],
        ['First-order shifts are always zero there', 'Not in general.'],
        ['The states are not normalised', 'Unrelated.'],
      ], 'Division by zero signals the wrong basis.', 'Degeneracy'),
      mc('transfer', 'A magnetic field splits a level with l = 1 into three equally spaced lines. Which basis was “good”?', [
        ['The m basis, since L_z commutes with H₀ and with the field term', 'Correct: the Zeeman shifts are proportional to m.'],
        ['p_x, p_y, p_z', 'p_x and p_y mix m = ±1.'],
        ['Any basis', 'Only the diagonalising one.'],
        ['The s basis', 'Not relevant for l = 1.'],
      ], 'Commuting symmetry selects the basis.', 'Zeeman effect'),
      mc('interpretation', 'Excited hydrogen shows a linear Stark shift, ground-state hydrogen only a quadratic one. Why the difference?', [
        ['n = 2 is degenerate between states of opposite parity, which the field mixes at first order; 1s is not', 'Correct.'],
        ['Excited atoms are bigger', 'Size alone gives larger, not linear, shifts.'],
        ['The ground state has no electron', 'It does.'],
        ['The field is stronger for excited atoms', 'Same field.'],
      ], 'Degeneracy of opposite-parity states.', 'Stark effect', 3),
    ],
  },
  {
    id: 'qm-u7-7-3',
    title: 'The Variational Principle',
    core: r`For any normalised trial state $|\psi\rangle$,
$$E_0\ \le\ \langle\psi|\hat H|\psi\rangle.$$
Proof: expand $|\psi\rangle=\sum c_n|n\rangle$; then $\langle H\rangle=\sum|c_n|^2E_n\ge E_0\sum|c_n|^2=E_0$.

**Method.** Choose a trial function with adjustable parameters, compute $\langle H\rangle$, and minimise. The result is an **upper bound** on the ground-state energy, often very close. Errors in the energy are second order in errors in the wave function, which is why rough guesses do well.

**Examples.**
- Box with trial $x(L-x)$: $\langle H\rangle=10\hbar^2/(2mL^2)$, only 1.3% above $E_1=\pi^2\hbar^2/(2mL^2)$.
- Hydrogen with a Gaussian trial $e^{-br^2}$: best $\langle H\rangle=-\frac{8}{3\pi}\times13.6\text{ eV}\approx-11.5$ eV, above the true $-13.6$ eV.
- **Helium**: trial $\psi\propto e^{-Z_{\text{eff}}(r_1+r_2)/a_0}$ with $Z_{\text{eff}}$ free. Minimising gives $Z_{\text{eff}}=27/16$ (each electron partly screens the nucleus from the other) and $E\approx-77.5$ eV, against the measured $-79.0$ eV.`,
    terms: [
      ['Variational principle', r`$\langle H\rangle\ge E_0$ for any trial state.`],
      ['Trial wave function', 'A guessed state with parameters to optimise.'],
      ['Effective nuclear charge', r`$Z_{\text{eff}}$, the screened charge felt by an electron.`],
    ],
    math: [[r`E_0\le\frac{\langle\psi|\hat H|\psi\rangle}{\langle\psi|\psi\rangle}`, 'Variational bound.']],
    example: {
      title: 'Helium with screening',
      q: r`With $Z_{\text{eff}}=27/16$, the variational helium energy is $E=-2Z_{\text{eff}}^2\times13.606$ eV. Evaluate it.`,
      a: r`$-2(1.6875)^2(13.606)\approx-77.5$ eV, about 2% above the measured $-79.0$ eV.`,
    },
    pitfall: ['A lower variational energy can be below the true ground state if the trial function is clever.', r`Never: $\langle H\rangle\ge E_0$ for every state. If a calculation goes below $E_0$, there is an error (often an unnormalised trial state).`],
    extension: ['Chemistry runs on this', r`Hartree–Fock and many quantum-chemistry methods are variational: they minimise $\langle H\rangle$ over Slater determinants of adjustable orbitals. Modern variational quantum algorithms do the same with parameterised quantum circuits.`],
    checks: [
      { p: r`$Z_{\text{eff}}$ for helium in the simple variational calculation?`, hint: r`$27/16$.`, num: 1.6875, tol: 0, why: r`$2-5/16$.` },
      { p: r`Ratio $\langle H\rangle/E_1$ for the trial $x(L-x)$ in the box (4 s.f.)?`, hint: r`$10/\pi^2$.`, num: 1.013, tol: 0.001, why: r`$10/\pi^2\approx1.0132$.` },
    ],
    qs: [
      nq('application', r`Trial $x(L-x)$ in an infinite well: $\langle H\rangle/E_1$?`, 1.0132, 0.0005, r`$\langle H\rangle=10\hbar^2/(2mL^2)$, so the ratio is $10/\pi^2\approx1.0132$.`, 'Variational estimate'),
      nq('application', r`Variational helium energy with $Z_{\text{eff}}=27/16$ (eV)?`, -77.49, 0.1, r`$-2(27/16)^2\cdot13.606\approx-77.5$ eV.`, 'Helium'),
      nq('application', r`Best Gaussian trial for hydrogen: $-\frac{8}{3\pi}\times13.606$ eV. Evaluate (eV).`, -11.55, 0.03, r`$\frac{8}{3\pi}\approx0.849$, giving $-11.55$ eV.`, 'Hydrogen'),
      mc('concept', 'Why does a mediocre trial function often give a good energy?', [
        ['The energy error is second order in the wave-function error, since ⟨H⟩ is stationary at eigenstates', 'Correct.'],
        ['Any function gives the exact energy', 'Only the exact ground state does.'],
        ['The method averages errors away', 'The reason is stationarity.'],
        ['Because it is a lower bound', 'It is an upper bound.'],
      ], 'Stationarity of ⟨H⟩.', 'Variational principle'),
      mc('transfer', 'Two trial functions give −77.5 eV and −78.6 eV for helium. Which is better, and why can you tell without the exact answer?', [
        ['The −78.6 eV one: both are upper bounds, so the lower is closer', 'Correct.'],
        ['The −77.5 eV one: it is more cautious', 'Lower is better for upper bounds.'],
        ['They cannot be compared', 'The bound makes them comparable.'],
        ['The one with fewer parameters', 'Parameter count is not the test.'],
      ], 'Lower upper bounds are better.', 'Comparing trials'),
      mc('interpretation', 'Minimising over Z_eff gives 27/16 < 2 for helium. What does this say physically?', [
        ['Each electron is partly screened from the nucleus by the other', 'Correct.'],
        ['The nucleus has less charge', 'It has charge +2.'],
        ['The electrons attract each other', 'They repel.'],
        ['Helium has 27 electrons', 'No.'],
      ], 'Screening.', 'Effective charge', 3),
    ],
  },
  {
    id: 'qm-u7-7-4',
    title: 'Time-Dependent Perturbation Theory',
    core: r`Now $\hat H=\hat H_0+\hat V(t)$. Starting in $|i\rangle$, the amplitude to be in $|f\rangle$ at first order is
$$c_f(t)=\frac1{i\hbar}\int_0^t\langle f|\hat V(t')|i\rangle\,e^{i\omega_{fi}t'}dt',\qquad \omega_{fi}=\frac{E_f-E_i}\hbar.$$
Transitions need a perturbation that oscillates near the **Bohr frequency** $\omega_{fi}$.

**Two-level atom in light: Rabi oscillations.** With coupling strength $\Omega$ (the Rabi frequency) and detuning $\Delta$ from resonance,
$$P_{i\to f}(t)=\frac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\Big(\frac{\sqrt{\Omega^2+\Delta^2}\,t}2\Big).$$
On resonance a **π pulse** ($\Omega t=\pi$) flips the state completely; a 2π pulse returns it. Off resonance the transfer is incomplete.

**Fermi’s golden rule.** For a transition into a continuum of final states with density $\rho(E_f)$, the probability grows linearly and the rate is
$$\Gamma=\frac{2\pi}\hbar|\langle f|\hat V|i\rangle|^2\rho(E_f).$$
This gives decay rates, absorption cross-sections and spontaneous-emission lifetimes.

**Selection rules** for electric-dipole transitions: $\Delta l=\pm1$, $\Delta m=0,\pm1$, parity must change.`,
    terms: [
      ['Rabi frequency', 'The rate of coherent population swapping driven by a resonant field.'],
      ['Detuning', r`$\Delta=\omega-\omega_{fi}$, the mismatch between drive and transition.`],
      ['Fermi’s golden rule', 'Transition rate into a continuum.'],
    ],
    math: [[r`P(t)=\frac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\frac{\sqrt{\Omega^2+\Delta^2}\,t}{2}`, 'Rabi formula.'], [r`\Gamma=\frac{2\pi}\hbar|V_{fi}|^2\rho(E_f)`, 'Fermi’s golden rule.']],
    example: {
      title: 'A π pulse',
      q: r`A qubit is driven on resonance with $\Omega=2\pi\times1$ MHz. How long must the pulse last to flip it?`,
      a: r`$\Omega t=\pi$ gives $t=\pi/\Omega=0.5$ μs.`,
    },
    pitfall: ['Driving longer always transfers more population.', r`Coherent driving oscillates: after a π pulse, further driving pumps the population back. Only with decay or a continuum (golden rule) does probability grow steadily.`],
    extension: ['Quantum gates', r`Single-qubit gates in trapped ions and superconducting circuits are timed Rabi pulses; a π/2 pulse makes an equal superposition. Errors in the pulse area show up directly as gate errors.`],
    checks: [
      { p: 'Transfer probability after a resonant π pulse?', hint: r`$\sin^2(\pi/2)$.`, num: 1, tol: 0, why: 'Complete.' },
      { p: 'After a resonant 2π pulse?', hint: r`$\sin^2(\pi)$.`, num: 0, tol: 0, why: 'Back to the start.' },
    ],
    qs: [
      nq('application', r`$\Omega=2\pi\times1$ MHz on resonance. Duration of a π pulse (μs)?`, 0.5, 0.001, r`$\pi/\Omega=0.5$ μs.`, 'Rabi oscillations'),
      nq('application', r`Detuning equal to the Rabi frequency, $\Delta=\Omega$. Maximum transfer probability?`, 0.5, 0.001, r`$\Omega^2/(\Omega^2+\Delta^2)=1/2$.`, 'Detuning'),
      nq('application', r`On resonance with $\Omega=2\pi\times1$ MHz, transfer probability after 0.1 μs?`, 0.0955, 0.001, r`$\sin^2(\Omega t/2)=\sin^2(0.1\pi)\approx0.0955$. (First-order theory, $(\Omega t/2)^2\approx0.0987$, slightly overestimates.)`, 'Rabi formula'),
      mc('concept', 'Why does an oscillating field cause transitions mainly near ω ≈ ω_fi?', [
        ['Away from resonance the phase factor e^{i(ω_fi − ω)t} oscillates and the amplitude averages out', 'Correct.'],
        ['Off-resonant light is not absorbed by any matter', 'Weak off-resonant effects exist.'],
        ['Energy is not conserved off resonance', 'The point is destructive averaging.'],
        ['Because of the selection rules', 'Those concern which states connect, not frequency.'],
      ], 'Resonance from phase matching.', 'Transitions'),
      mc('transfer', 'Why does the 2p → 1s transition in hydrogen happen in about 1.6 ns, while 2s → 1s takes about 0.1 s?', [
        ['2s → 1s is dipole-forbidden (Δl = 0), so it needs a much slower two-photon process', 'Correct.'],
        ['2s has more energy', 'Same n, nearly the same energy.'],
        ['2s is not an excited state', 'It is.'],
        ['The 2p state is larger', 'Not the main reason.'],
      ], 'Selection rules.', 'Selection rules'),
      mc('interpretation', 'Population in a driven two-level atom rises and falls repeatedly instead of growing steadily. What regime is this?', [
        ['Coherent Rabi oscillation between two discrete levels, with negligible decay', 'Correct.'],
        ['The golden-rule regime', 'That gives steady linear growth into a continuum.'],
        ['Thermal equilibrium', 'Equilibrium does not oscillate.'],
        ['Measurement error', 'The oscillation is real.'],
      ], 'Discrete levels give oscillations; continua give rates.', 'Rabi versus golden rule', 3),
    ],
  },
  {
    id: 'qm-u8-8-1',
    title: 'The Measurement Postulate',
    core: r`The full measurement rule (projective measurement):
1. Measuring $\hat A=\sum_aa\,\hat P_a$, where $\hat P_a$ projects onto the eigenspace of $a$, gives result $a$ with probability $p(a)=\langle\psi|\hat P_a|\psi\rangle$.
2. Afterwards the state is
$$|\psi\rangle\to\frac{\hat P_a|\psi\rangle}{\sqrt{p(a)}}.$$
Between measurements, the state evolves smoothly and deterministically by the Schrödinger equation.

**Consequences.**
- Repeating the same measurement at once gives the same result.
- A measurement can tell you *less* than a full basis: measuring “is the result 2 or 3?” projects onto a two-dimensional subspace and keeps the superposition inside it.
- Frequent measurement can freeze evolution: the **quantum Zeno effect**. If a state would rotate by $\pi/2$ over a time $T$ and you check it $N$ times, it survives with probability $\cos^{2N}(\pi/2N)\to1$ as $N\to\infty$.

The postulate is operationally exact. What it means, and whether collapse is a physical process, is the **measurement problem** (topic 8.4).`,
    terms: [
      ['Projector', r`$\hat P$ with $\hat P^2=\hat P$; projects onto a subspace.`],
      ['State update', r`$|\psi\rangle\to\hat P_a|\psi\rangle/\sqrt{p(a)}$ after result $a$.`],
      ['Quantum Zeno effect', 'Frequent measurement suppresses change.'],
    ],
    math: [[r`p(a)=\langle\psi|\hat P_a|\psi\rangle`, 'Born’s rule with projectors.'], [r`|\psi\rangle\mapsto\hat P_a|\psi\rangle/\sqrt{p(a)}`, 'Update rule.']],
    example: {
      title: 'A coarse measurement',
      q: r`$|\psi\rangle=\frac1{\sqrt3}(|1\rangle+|2\rangle+|3\rangle)$ for an observable with eigenvalues 1, 2, 3. You ask only “is the value at least 2?” and get yes. What is the state now?`,
      a: r`$p=\frac23$, and the state becomes $\frac1{\sqrt2}(|2\rangle+|3\rangle)$: the superposition between 2 and 3 survives. A later full measurement gives 2 or 3 with probability 1/2 each.`,
    },
    pitfall: ['After a measurement the system is in the eigenstate it secretly had all along.', 'Interference experiments rule out that the outcome was fixed beforehand in general. The update rule changes the state.'],
    extension: ['The Zeno effect in the lab', r`Itano and co-workers (1990) inhibited a driven transition in trapped beryllium ions by probing them repeatedly with laser pulses, matching the $\cos^{2N}$ prediction.`],
    checks: [
      { p: 'Probability that an immediately repeated measurement gives the same result?', hint: 'Projection is idempotent.', num: 1, tol: 0, why: r`$\hat P_a^2=\hat P_a$.` },
      { p: r`$\frac1{\sqrt2}(|1\rangle+|2\rangle)$: probability of result 1?`, hint: 'Born.', num: 0.5, tol: 0, why: '½.' },
    ],
    qs: [
      nq('application', 'In the coarse-measurement example, probability of “yes” (value at least 2)?', 0.6667, 0.001, r`$\frac13+\frac13$.`, 'Projectors'),
      nq('application', 'After that “yes”, what is ⟨A⟩?', 2.5, 0.001, r`State $\frac1{\sqrt2}(|2\rangle+|3\rangle)$: $\frac12(2+3)$.`, 'State update'),
      nq('application', r`A state would rotate fully away in time $T$ (angle $\pi/2$). It is checked 10 times at equal intervals. Survival probability?`, 0.7805, 0.002, r`$\cos^{20}(\pi/20)\approx0.781$.`, 'Quantum Zeno effect'),
      mc('concept', 'Which describes what quantum mechanics says happens in a measurement?', [
        ['An outcome occurs at random with Born probability, and the state is projected accordingly', 'Correct.'],
        ['The outcome is fixed in advance and merely revealed', 'Ruled out in general.'],
        ['The state is unchanged', 'It is updated.'],
        ['All outcomes are reported', 'One is observed.'],
      ], 'Born rule plus projection.', 'Measurement postulate'),
      mc('transfer', 'Error correction in a quantum computer measures “do qubits 1 and 2 agree?” without measuring either qubit. Why can this preserve the encoded superposition?', [
        ['The measurement projects onto a subspace (agree/disagree) without distinguishing the states inside it', 'Correct: coarse measurement.'],
        ['Measurements never disturb qubits', 'They do in general.'],
        ['The qubits are classical', 'They are not.'],
        ['It measures each qubit and forgets', 'That would destroy the superposition.'],
      ], 'Projecting onto subspaces.', 'Coarse measurement'),
      mc('interpretation', 'With more and more frequent checks, a driven atom stays in its starting state longer. What is the right reading?', [
        ['Each projection resets the evolution, which starts quadratically, so frequent checks suppress the transition', 'Correct: the Zeno effect.'],
        ['The measuring light heats the atom', 'Heating would cause, not suppress, transitions.'],
        ['The atom stops evolving between checks', 'It evolves, briefly.'],
        ['Measurement creates energy', 'No.'],
      ], 'Short-time quadratic decay.', 'Zeno effect', 3),
    ],
  },
  {
    id: 'qm-u8-8-2',
    title: 'Density Matrices',
    core: r`If we only know the system is in $|\psi_i\rangle$ with probability $p_i$ (classical ignorance), describe it by the **density matrix**
$$\hat\rho=\sum_ip_i|\psi_i\rangle\langle\psi_i|.$$
- $\text{Tr}\,\hat\rho=1$, $\hat\rho$ is Hermitian with non-negative eigenvalues.
- Expectation values: $\langle\hat A\rangle=\text{Tr}(\hat\rho\hat A)$.
- **Purity** $\text{Tr}\,\hat\rho^2$: 1 for a pure state, less for a mixture, $1/d$ at the most mixed.
- Evolution: $i\hbar\,d\hat\rho/dt=[\hat H,\hat\rho]$.

**Mixture versus superposition.** $\frac1{\sqrt2}(|0\rangle+|1\rangle)$ and “50% $|0\rangle$, 50% $|1\rangle$” give the same $z$ statistics but different $x$ statistics: $\langle\sigma_x\rangle=1$ against 0. The off-diagonal elements (**coherences**) carry the difference.

**Qubits and the Bloch ball.** Every qubit state is $\hat\rho=\frac12(I+\mathbf r\cdot\boldsymbol\sigma)$ with $|\mathbf r|\le1$; pure states lie on the surface. Purity is $\frac12(1+r^2)$.

**Entropy.** $S=-\text{Tr}\,\hat\rho\log_2\hat\rho=-\sum\lambda_i\log_2\lambda_i$ (bits): 0 for pure states, 1 bit for a maximally mixed qubit.`,
    terms: [
      ['Density matrix', r`$\hat\rho=\sum p_i|\psi_i\rangle\langle\psi_i|$, the general description of a state.`],
      ['Purity', r`$\text{Tr}\,\hat\rho^2$; 1 only for pure states.`],
      ['Coherence', 'An off-diagonal element of ρ, which carries interference.'],
    ],
    math: [[r`\langle\hat A\rangle=\text{Tr}(\hat\rho\hat A)`, 'Expectation values.'], [r`\hat\rho=\tfrac12(I+\mathbf r\cdot\boldsymbol\sigma)`, 'Bloch representation.']],
    example: {
      title: 'A partly mixed qubit',
      q: r`$\hat\rho=\text{diag}(0.8,0.2)$. Find the Bloch vector, purity and entropy.`,
      a: r`$\mathbf r=(0,0,0.6)$, purity $\frac12(1+0.36)=0.68$, entropy $-0.8\log_20.8-0.2\log_20.2\approx0.722$ bits.`,
    },
    pitfall: ['A 50/50 mixture of up and down is the same as the superposition (up + down)/√2.', r`They differ in coherences: the superposition is a pure state with $\langle\sigma_x\rangle=1$; the mixture has $\langle\sigma_x\rangle=0$ and purity 1/2.`],
    extension: ['Different mixtures, same ρ', r`A 50/50 mixture of $|0\rangle,|1\rangle$ and a 50/50 mixture of $|{+}\rangle,|{-}\rangle$ give the same $\hat\rho=I/2$. No measurement can tell them apart: the density matrix contains everything observable.`],
    checks: [
      { p: r`$\text{Tr}\,\hat\rho$ for any density matrix?`, hint: 'Probabilities sum to 1.', num: 1, tol: 0, why: '1.' },
      { p: 'Purity of a pure state?', hint: r`$\hat\rho^2=\hat\rho$.`, num: 1, tol: 0, why: '1.' },
    ],
    qs: [
      nq('application', 'Purity of an equal mixture of |0⟩ and |1⟩?', 0.5, 0.001, r`$\text{Tr}(I/2)^2=1/2$.`, 'Purity'),
      nq('application', 'A qubit has Bloch vector of length 0.6. Purity?', 0.68, 0.001, r`$\frac12(1+0.36)$.`, 'Bloch ball'),
      nq('application', r`von Neumann entropy of $\text{diag}(0.8,0.2)$ (bits)?`, 0.7219, 0.002, r`$-0.8\log_20.8-0.2\log_20.2\approx0.722$.`, 'Entropy'),
      mc('concept', 'Which observable distinguishes (|0⟩ + |1⟩)/√2 from a 50/50 mixture of |0⟩ and |1⟩?', [
        ['σ_x: 1 for the superposition, 0 for the mixture', 'Correct.'],
        ['σ_z: both give 0', 'σ_z cannot tell them apart.'],
        ['None', 'σ_x can.'],
        ['The energy', 'Not in general.'],
      ], 'Coherences show up in other bases.', 'Mixtures'),
      mc('transfer', 'A qubit in a superconducting processor loses its off-diagonal elements in about 100 μs while populations stay. What happened?', [
        ['Dephasing: coherence is lost, the Bloch vector shrinks towards the z-axis', 'Correct.'],
        ['Energy relaxation to |0⟩', 'That changes populations.'],
        ['Nothing physical', 'Coherence loss is physical and measurable.'],
        ['The qubit became entangled with nothing', 'Dephasing typically comes from coupling to the environment.'],
      ], 'Decoherence of off-diagonal terms.', 'Coherence'),
      mc('interpretation', 'Two labs prepare qubits differently (one mixes |0⟩,|1⟩; the other |+⟩,|−⟩), but both get ρ = I/2. Can any measurement tell which lab made a given qubit?', [
        ['No: all statistics depend only on ρ', 'Correct.'],
        ['Yes, by measuring σ_x', 'Both give 0 on average.'],
        ['Yes, by measuring σ_z', 'Both give 0.'],
        ['Only with many copies', 'Copies give the same statistics.'],
      ], 'ρ contains everything observable.', 'Density matrices', 3),
    ],
  },
  {
    id: 'qm-u8-8-3',
    title: 'Entanglement and Bell’s Theorem',
    core: r`A two-particle state is **entangled** if it is not a product $|a\rangle\otimes|b\rangle$. Example: the singlet $\frac1{\sqrt2}(|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle)$.
- Each particle alone is maximally mixed: its reduced density matrix is $I/2$.
- Measuring both along axes at angle $\theta$ gives the correlation $E(\theta)=-\cos\theta$: always opposite when the axes agree.

**EPR (1935)** argued that such perfect correlations mean each particle carried predetermined values, so quantum mechanics is incomplete. **Bell (1964)** showed that any **local hidden-variable** theory obeys limits that quantum mechanics breaks.

**CHSH form.** With settings $a,a'$ for one particle and $b,b'$ for the other,
$$S=E(a,b)-E(a,b')+E(a',b)+E(a',b'),\qquad |S|\le2\ \text{(local)}.$$
Quantum mechanics reaches $|S|=2\sqrt2\approx2.83$ (Tsirelson’s bound) with axes at 0°, 90° and 45°, 135°.

Experiments from the 1970s onwards, notably Aspect, Dalibard and Roger (1982), found violations; in 2015 the first **loophole-free** tests (Hensen et al., and others) closed the detection and locality loopholes together.

Entanglement cannot send signals: each side’s local statistics are unchanged by what the other side does. It is a resource for teleportation, cryptography and quantum computing.`,
    terms: [
      ['Entangled state', 'A multi-part state that is not a product of states of the parts.'],
      ['Local hidden variables', 'Pre-existing values that depend only on local settings.'],
      ['CHSH inequality', r`$|S|\le2$ for local theories; quantum mechanics reaches $2\sqrt2$.`],
    ],
    math: [[r`E(\theta)=-\cos\theta\ \text{(singlet)}`, 'Singlet correlation.'], [r`|S|\le2\ \text{vs}\ 2\sqrt2`, 'CHSH bound and Tsirelson’s bound.']],
    example: {
      title: 'Singlet at 60°',
      q: 'Singlet pairs are measured along axes 60° apart. Probability both give the same result?',
      a: r`$E=-\cos60^\circ=-0.5$, and $P(\text{same})=\frac{1+E}2=0.25$.`,
    },
    pitfall: ['Entanglement lets you send messages faster than light.', 'The outcomes on each side are individually random, whatever the other side measures. The correlations only appear when the records are compared over an ordinary channel.'],
    extension: ['Quantifying entanglement', r`For $\cos\alpha|00\rangle+\sin\alpha|11\rangle$, each qubit’s reduced state has purity $\cos^4\alpha+\sin^4\alpha$: 1 for a product ($\alpha=0$), 1/2 for a maximally entangled state ($\alpha=45^\circ$).`],
    checks: [
      { p: 'Classical (local) bound on |S| in CHSH?', hint: 'The inequality.', num: 2, tol: 0, why: '2.' },
      { p: 'Singlet correlation E when both axes are the same?', hint: r`$-\cos0$.`, num: -1, tol: 0, why: 'Perfectly opposite.' },
    ],
    qs: [
      nq('application', 'Singlet, axes 60° apart: probability the two results agree?', 0.25, 0.001, r`$(1-\cos60^\circ)/2=0.25$.`, 'Correlations'),
      nq('application', 'Maximum CHSH value |S| allowed by quantum mechanics?', 2.828, 0.002, r`$2\sqrt2$.`, 'CHSH'),
      nq('application', r`$\cos30^\circ|00\rangle+\sin30^\circ|11\rangle$: purity of either qubit’s reduced state?`, 0.625, 0.001, r`$0.75^2+0.25^2=0.625$.`, 'Reduced states'),
      mc('concept', 'What does Bell’s theorem rule out?', [
        ['Any local hidden-variable theory reproducing all quantum predictions', 'Correct.'],
        ['All hidden-variable theories', 'Non-local ones (like pilot-wave theory) survive.'],
        ['Quantum mechanics', 'Experiments agree with quantum mechanics.'],
        ['Faster-than-light signalling', 'That is ruled out by other arguments; Bell is about correlations.'],
      ], 'Locality plus predetermined values fails.', 'Bell’s theorem'),
      mc('transfer', 'In entanglement-based quantum key distribution, how do the users detect an eavesdropper?', [
        ['Interference reduces the Bell violation; if S drops towards 2, they abort', 'Correct.'],
        ['They see the eavesdropper’s signal', 'No signal is visible.'],
        ['The key becomes longer', 'Not a test.'],
        ['They cannot', 'Bell tests certify the correlations.'],
      ], 'Monogamy of entanglement.', 'Applications'),
      mc('interpretation', 'Alice changes her measurement axis. What changes in Bob’s local results, viewed on their own?', [
        ['Nothing: Bob’s results stay 50/50 random whatever Alice does', 'Correct: no signalling.'],
        ['They flip', 'Only the correlations depend on both settings.'],
        ['They become biased towards Alice’s axis', 'Bob’s reduced state is I/2.'],
        ['They stop', 'No.'],
      ], 'No-signalling.', 'Locality', 3),
    ],
  },
  {
    id: 'qm-u8-8-4',
    title: 'Interpretations of Quantum Mechanics',
    core: r`The rules (states, Schrödinger evolution, Born probabilities, update on measurement) work perfectly. **What they mean** is still debated. The **measurement problem**: unitary evolution never produces a single outcome, yet we see one.

**Decoherence** is part of every modern answer. A system interacting with its environment becomes entangled with it; the system’s reduced density matrix loses its off-diagonal terms very fast for large objects, so superpositions of macroscopic alternatives cannot be seen to interfere. Decoherence explains why the world looks classical, but by itself it does not pick **which** outcome occurs.

Main positions, stated as their proponents would:
- **Copenhagen-style views**: the wave function is a tool for predicting results of measurements; asking what happens between them is not meaningful.
- **Many worlds (Everett)**: the wave function is all there is and never collapses; every outcome occurs in a branch, and Born weights measure branch weights.
- **Pilot-wave (de Broglie–Bohm)**: particles have definite positions guided by the wave function; it is deterministic and explicitly non-local.
- **Objective collapse (GRW and related)**: the Schrödinger equation is modified so collapses happen spontaneously, rarely for one particle and fast for many. This makes testable predictions that differ slightly from standard quantum mechanics.
- **QBism and other epistemic views**: the wave function encodes an agent’s beliefs about future experiences.

All but objective collapse reproduce the same experimental predictions; choosing among them is, for now, a matter of explanatory taste and philosophical cost.`,
    terms: [
      ['Measurement problem', 'How a single definite outcome arises from linear unitary evolution.'],
      ['Decoherence', 'Loss of interference through entanglement with the environment.'],
      ['Objective collapse', 'Theories where collapse is a real, spontaneous physical process.'],
    ],
    math: [[r`\rho_{01}(t)=\rho_{01}(0)\,e^{-t/\tau_d}`, 'A simple model of decoherence: coherences decay.']],
    example: {
      title: 'Counting branches',
      q: r`In a many-worlds reading, a qubit in $\sqrt{0.9}|0\rangle+\sqrt{0.1}|1\rangle$ is prepared and measured three times. What weight has the branch where all three results are 0?`,
      a: r`$0.9^3=0.729$. There are $2^3=8$ branches, but they are not equally weighted; explaining why weights act as probabilities is a central task for the view.`,
    },
    pitfall: ['Decoherence solves the measurement problem completely.', 'Decoherence explains why interference between outcomes becomes unobservable, but the total state is still a superposition. Which outcome is experienced, and why, is what interpretations disagree on.'],
    extension: ['Testing collapse', r`Objective-collapse models predict tiny extra heating or diffusion of matter. Experiments with cantilevers, levitated nanoparticles and underground detectors have set increasingly tight bounds on their parameters.`],
    checks: [
      { p: 'Number of branches after three measurements of a qubit (two outcomes each)?', hint: r`$2^3$.`, num: 8, tol: 0, why: '8.' },
      { p: r`Coherence remaining after $t=3\tau_d$, as a fraction of its start (3 d.p.)?`, hint: r`$e^{-3}$.`, num: 0.05, tol: 0.001, why: r`$e^{-3}\approx0.0498$.` },
    ],
    qs: [
      nq('application', r`Branch weight with all three outcomes 0 for $\sqrt{0.9}|0\rangle+\sqrt{0.1}|1\rangle$ measured three times?`, 0.729, 0.001, r`$0.9^3$.`, 'Born weights'),
      nq('application', 'Number of distinct outcome sequences for 10 measurements of a qubit?', 1024, 0.5, r`$2^{10}$.`, 'Branching'),
      nq('application', r`A coherence decays as $e^{-t/\tau_d}$ with $\tau_d=1$ μs. Fraction left after 3 μs?`, 0.0498, 0.0005, r`$e^{-3}\approx0.0498$.`, 'Decoherence'),
      mc('concept', 'What does decoherence explain, and what does it leave open?', [
        ['It explains why macroscopic superpositions don’t interfere; it does not by itself select a single outcome', 'Correct.'],
        ['It explains everything about measurement', 'The single-outcome question remains.'],
        ['It explains nothing; it is an interpretation', 'It is standard physics.'],
        ['It shows collapse is physical', 'It does not require collapse.'],
      ], 'Decoherence versus the measurement problem.', 'Decoherence'),
      mc('transfer', 'Which interpretation could, in principle, be ruled out by a precise experiment showing no anomalous heating of isolated matter?', [
        ['Objective-collapse models such as GRW (in parts of their parameter space)', 'Correct: they change the dynamics.'],
        ['Many worlds', 'It makes the standard predictions.'],
        ['Pilot-wave theory', 'It reproduces standard predictions.'],
        ['Copenhagen', 'It reproduces standard predictions.'],
      ], 'Only modified dynamics are testable this way.', 'Testing interpretations'),
      mc('interpretation', 'A student says: “Pilot-wave theory is ruled out by Bell’s theorem.” Is this right?', [
        ['No: it is non-local, and Bell’s theorem only rules out local hidden variables', 'Correct.'],
        ['Yes: it has hidden variables', 'Only local ones are excluded.'],
        ['Yes: it predicts no entanglement', 'It reproduces entanglement correlations.'],
        ['It is irrelevant to Bell', 'It is a direct example of a non-local theory.'],
      ], 'Bell excludes locality plus hidden variables.', 'Interpretations', 3),
    ],
  },
];

import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Physical Chemistry Units 4–6: quantum chemistry, spectroscopy and statistical thermodynamics. */
export const pchemB: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'pchem-u4-4-1',
    title: 'The Particle in a Box and the Postulates',
    core: r`**The Schrödinger equation is an eigenvalue problem, and that is where quantisation comes from.** Writing $\hat{H}\psi = E\psi$, the allowed energies are the **eigenvalues** of the Hamiltonian operator. Nothing is imposed by hand: confine a particle and the boundary conditions admit only a discrete set of solutions. For a particle of mass $m$ in a one-dimensional box of length $L$ with infinite walls,

$$\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L},\qquad E_n = \frac{n^2h^2}{8mL^2},\quad n = 1, 2, 3,\dots$$

An electron in a 1.00 nm box has $E_1 = 0.376$ eV and a first transition of $3E_1 = 1.13$ eV, in the near infrared. Shrink the box tenfold and the energies rise a hundredfold — the $1/L^2$ scaling is why quantum confinement is a property of small things.

**There is no $n = 0$, and that is a physical statement.** $n = 0$ would make $\psi$ zero everywhere, so the particle would not exist. The lowest energy is therefore not zero: a confined particle always has **zero-point energy**, and the uncertainty principle says why. Localising a particle in a box of width $L$ fixes $\Delta x \sim L$, which forces $\Delta p \gtrsim \hbar/2L$ and hence a kinetic energy of order $\hbar^2/8mL^2$. The exact ground-state energy is within a factor of a few of that estimate, which is as much as the principle promises.

**The postulates say what the mathematics means.** The wavefunction specifies the state, and $|\psi|^2$ is a probability density — which is why $\psi$ must be **normalised**, $\int|\psi|^2\,\mathrm{d}x = 1$. Observables correspond to Hermitian operators, and a measurement returns one of their eigenvalues. Expectation values follow: $\langle x\rangle = L/2$ for every state of the box by symmetry, while $\langle p\rangle = 0$ for every state because the particle is equally likely to be moving either way. Two observables can be known simultaneously to arbitrary precision only if their operators commute, and $[\hat{x},\hat{p}] = i\hbar \neq 0$ is the uncertainty principle in one line.

**Nodes count the energy.** The $n$th state has $n-1$ nodes inside the box, so the ground state has none and $n = 3$ has two. More curvature means more kinetic energy, and counting nodes is the quickest way to rank the energies of wavefunctions you are shown rather than given.

**In three dimensions, degeneracy appears from symmetry alone.** A cubic box has $E \propto n_x^2+n_y^2+n_z^2$, so the level with that sum equal to 14 is reached by $(1,2,3)$ in any of six orders: a **degeneracy** of six, with no new physics, only permutations. Lowering the symmetry to a rectangular box splits it, which is the pattern behind every crystal-field and Jahn–Teller argument later.

**The infinite box is a model, and its failures are instructive.** Real wells are finite, so wavefunctions leak into the walls, levels sit below the infinite-box values, and tunnelling becomes possible. The model survives because it gets the scaling right: conjugated dyes absorb at longer wavelengths as the chain lengthens, roughly as the box model predicts, even though no electron in a molecule is in a box.`,
    terms: [
      ['Schrödinger equation', 'The eigenvalue equation whose solutions are the allowed states and energies of a system.'],
      ['Eigenvalue', 'One of the discrete values an observable can return, obtained as a solution of the operator equation.'],
      ['Normalisation', 'The requirement that the integrated probability density of a wavefunction equals one.'],
      ['Zero-point energy', 'The non-zero lowest energy of a confined particle, required because a zero wavefunction describes no particle.'],
      ['Degeneracy', 'The number of distinct states sharing one energy, which symmetry creates and lower symmetry splits.'],
    ],
    math: [
      [r`E_n = \frac{n^2h^2}{8mL^2},\qquad \psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}`, 'Energies and wavefunctions of a particle in a one-dimensional box.'],
      [r`[\hat{x},\hat{p}] = i\hbar \implies \Delta x\,\Delta p \ge \frac{\hbar}{2}`, 'Non-commuting operators and the uncertainty principle.'],
    ],
    example: {
      title: 'Why confinement costs energy',
      q: 'An electron is confined to a 1.00 nm box. What is its ground-state energy, and what happens if the box is 0.100 nm?',
      a: r`$E_1 = h^2/8mL^2 = 6.02\times10^{-20}$ J $= 0.376$ eV. At $L = 0.100$ nm the energy is a hundred times larger, 37.6 eV, because $E \propto 1/L^2$. Confining an electron to atomic dimensions therefore costs tens of electronvolts, which is the scale of chemical bonding.`,
    },
    pitfall: ['“The particle in a box has a state with n = 0 and zero energy, like a classical particle at rest.”', 'n = 0 gives ψ = 0 at every point, so the probability of finding the particle anywhere is zero: it is not a state of the system but the absence of one. The lowest state is n = 1 with E = h²/8mL², and that zero-point energy is measurable — it is why helium does not freeze under its own vapour pressure at any temperature, and why the vibrational ground state of a bond still has motion in it.'],
    extension: ['Why a box model predicts the colours of conjugated dyes at all', 'The free-electron model treats the π electrons of a linear conjugated chain as particles in a box of length L = (N+1)d, where N is the number of π centres and d ≈ 139 pm is the bond length, filled two to a level. The lowest transition is then from level N/2 to N/2 + 1, giving ΔE = (N+1)h²/8mL², which falls as 1/N for long chains. Putting L = (N+1)d into that expression collapses it to ΔE = h²/8md²(N+1), so the predicted wavelength is simply λ ≈ 63.7(N+1) nm: about 446 nm for six π centres, 573 nm for eight and 701 nm for ten. Real cyanine dyes of those lengths absorb in exactly that region and move to the red by a similar amount per added pair of carbons, which is a remarkable amount of chemistry to get out of a model containing none. It works because the only thing that matters for the trend is the length over which the electrons are delocalised, and the model gets that right by construction. It fails where delocalisation is not the whole story: it cannot distinguish isomers, cannot handle branching, and predicts no intensity at all.'],
    checks: [
      { p: 'An electron is confined to a one-dimensional box of length 1.00 nm. What is its ground-state energy, in eV? Use h = 6.62607 × 10⁻³⁴ J s, m = 9.10938 × 10⁻³¹ kg and 1 eV = 1.602177 × 10⁻¹⁹ J.', hint: 'h²/8mL², then convert.', num: 0.3759, tol: 0.0008, why: 'h²/(8mL²) = 6.02 × 10⁻²⁰ J = 0.376 eV. The energy scales as 1/L², so a tenfold smaller box costs a hundred times more.' },
      { p: 'What is the energy of the n = 1 to n = 2 transition in that box, in eV?', hint: 'The levels go as n².', num: 1.1278, tol: 0.002, why: '(4 − 1)E₁ = 3 × 0.376 = 1.13 eV, in the near infrared.' },
    ],
    qs: [
      nq('application', 'For any state of a one-dimensional box of length 1.00 nm, what is the expectation value of position, in nm?', 0.5, 0.001, r`By symmetry $\langle x\rangle = L/2 = 0.500$ nm for every $n$, even though the probability density is very different from state to state.`, 'Normalisation'),
      nq('application', 'How many nodes does the n = 3 wavefunction have strictly inside the box?', 2, 0.05, r`The $n$th state has $n-1$ interior nodes, so $n = 3$ has two. More nodes means more curvature and more kinetic energy.`, 'Eigenvalue'),
      nq('application', 'In a cubic box, what is the degeneracy of the level with nx² + ny² + nz² = 14?', 6, 0.05, r`Only $(1,2,3)$ gives 14, and its three distinct values can be assigned to the three axes in $3! = 6$ ways.`, 'Degeneracy'),
      mc('concept', 'Why must a wavefunction be normalised?', [
        ['Because |ψ|² is a probability density, and the particle must be found somewhere with probability one', 'Correct — normalisation is the probabilistic interpretation made quantitative.'],
        ['Because the Schrödinger equation has no solution otherwise', 'The equation is linear; any multiple of a solution solves it.'],
        ['Because energies would otherwise be negative', 'Normalisation does not affect the eigenvalue at all.'],
        ['Because operators are only Hermitian for normalised functions', 'Hermiticity is a property of the operator, not of the scale of ψ.'],
      ], 'What does |ψ|² mean?', 'Normalisation'),
      mc('transfer', 'A rectangular box has sides in the ratio 1 : 1 : 1.2. What happens to the sixfold level of the cubic box?', [
        ['It splits, because the three axes are no longer equivalent', 'Correct — degeneracy follows symmetry, and lowering the symmetry lifts it.'],
        ['It stays sixfold, since the states are still distinct', 'They remain distinct but no longer share an energy.'],
        ['It becomes a single non-degenerate level', 'Two axes are still equivalent, so some degeneracy survives.'],
        ['It doubles, since the box is larger', 'Size changes the energies, not the count of states at one energy.'],
      ], 'What created the degeneracy in the first place?', 'Degeneracy'),
      mc('interpretation', 'A box model predicts a dye’s absorption at 600 nm and the measurement gives 625 nm. How should the agreement be read?', [
        ['As confirmation that the delocalisation length is what sets the colour, which is the only thing the model contains', 'Correct — the model gets the trend right because it captures the one relevant variable.'],
        ['As a coincidence, since the model contains no chemistry', 'The agreement is systematic across a series, which a coincidence would not be.'],
        ['As evidence that the π electrons really are free particles in a box', 'They are not; the model is useful without being literal.'],
        ['As a 4 % error that disqualifies the model', 'For a model with no adjustable chemistry, 4 % is a strong result.'],
      ], 'What does the model get right, and what can it not touch?', 'Zero-point energy'),
    ],
  },
  {
    id: 'pchem-u4-4-2',
    title: 'The Harmonic Oscillator, Rigid Rotor and Hydrogen Atom',
    core: r`**A vibrating bond is a harmonic oscillator, to first order, and its levels are evenly spaced.** Expanding any bond potential about its minimum gives a quadratic term first, so near the bottom a bond obeys Hooke's law with a **force constant** $k$. The quantum solution is

$$E_v = \left(v+\tfrac12\right)h\nu,\qquad \nu = \frac{1}{2\pi}\sqrt{\frac{k}{\mu}},\qquad \mu = \frac{m_1m_2}{m_1+m_2}$$

The **reduced mass** is what makes isotope substitution visible: changing a mass changes $\nu$ without touching $k$. For HCl with $k = 516$ N m⁻¹ and $\mu = 0.9796$ u, the fundamental comes out at 2990 cm⁻¹, and the zero-point energy $\tfrac12h\nu$ is 17.9 kJ mol⁻¹ — comparable to a hydrogen bond, present in every molecule, and never removable.

**A rotating molecule is a rigid rotor, and its levels spread out.** With $E_J = \hbar^2 J(J+1)/2I$ and $I = \mu r^2$, the spacings grow linearly with $J$. In wavenumbers the **rotational constant** is

$$\tilde{B} = \frac{h}{8\pi^2cI}$$

For HCl with $r = 127.5$ pm, $\tilde{B} = 10.58$ cm⁻¹ and the $J = 0 \to 1$ line sits at $2\tilde{B} = 21.17$ cm⁻¹, in the far infrared. Each level is $(2J+1)$-fold degenerate, which matters as soon as populations are counted.

**The hydrogen atom is the last exactly solvable case, and three quantum numbers fall out of it.** Separating the Schrödinger equation in spherical coordinates gives $n$, $\ell$ and $m_\ell$, with

$$E_n = -\frac{R_H hc}{n^2},\qquad R_H = 109\,677\ \text{cm}^{-1}$$

The $n = 2 \to 1$ emission is at $109\,677 \times (1 - 1/4) = 82\,258$ cm⁻¹, or 121.6 nm — the Lyman $\alpha$ line, measured to many decimal places and predicted by this expression. Energy depends on $n$ alone, giving an $n^2$-fold degeneracy that is special to the Coulomb potential and is lifted the moment a second electron is present.

**Helium cannot be solved exactly, and that is the dividing line.** Two electrons repel through a term in $1/r_{12}$ that does not separate, so every atom beyond hydrogen is approximate. The exactly solvable models do not stop being useful: they become the basis in which approximate answers are expressed.

**The harmonic and rigid approximations fail in predictable directions.** Real bonds are anharmonic, so levels converge and dissociation becomes possible — the next unit measures that convergence. Real molecules stretch as they rotate, so $\tilde{B}$ falls slightly with $J$. Both corrections are small at low quantum numbers and both are measurable, which is what makes spectroscopy quantitative rather than qualitative.`,
    terms: [
      ['Force constant', 'The curvature of the bond potential at its minimum, which with the reduced mass fixes the vibrational frequency.'],
      ['Reduced mass', 'The effective mass of a two-body vibration, m₁m₂/(m₁+m₂), which changes on isotope substitution while the force constant does not.'],
      ['Zero-point energy', 'The lowest vibrational energy, ½hν, which is present in every molecule and cannot be removed.'],
      ['Rotational constant', 'The spectroscopic constant h/8π²cI, from which a moment of inertia and hence a bond length follow.'],
      ['Quantum number', 'An index labelling a solution: v for vibration, J for rotation, and n, ℓ and mℓ for the hydrogen atom.'],
    ],
    math: [
      [r`E_v = \left(v+\tfrac12\right)h\nu,\qquad \nu = \frac{1}{2\pi}\sqrt{\frac{k}{\mu}}`, 'Harmonic oscillator levels and frequency.'],
      [r`E_J = \frac{\hbar^2 J(J+1)}{2I},\qquad \tilde{B} = \frac{h}{8\pi^2cI}`, 'Rigid rotor levels and the rotational constant.'],
    ],
    example: {
      title: 'Zero-point energy you cannot spend',
      q: 'HCl has a fundamental vibration at 2990 cm⁻¹. How much zero-point energy does that represent?',
      a: r`$E_0 = \tfrac12hc\tilde{\nu} \times N_A = 0.5\times1.986\times10^{-23}\times2990\times6.022\times10^{23}/1000 = 17.9$ kJ/mol. Every HCl molecule in a sample at absolute zero still carries this, and a deuterated molecule carries less — which is the origin of equilibrium isotope effects.`,
    },
    pitfall: ['“Deuterium substitution weakens the bond, which is why C–D stretches at lower frequency.”', 'The force constant is essentially unchanged, because it depends on the electronic structure and deuterium has the same charge as hydrogen. What changes is the reduced mass: 0.9297 u for C–H against 1.7246 u for C–D, a ratio of 1.855, whose square root 1.362 is exactly the frequency ratio observed. The bond is not weaker; it is heavier. The distinction matters because the zero-point energy does fall, and that — not a change in bond strength — is what produces equilibrium isotope effects.'],
    extension: ['Why a rotational spectrum measures a bond length to four figures', 'The chain is short and every link is exact. A measured line spacing gives 2B̃ directly; B̃ gives the moment of inertia through B̃ = h/8π²cI; I = μr² gives r, with μ from atomic masses known to nine figures. For HCl a spacing of 21.17 cm⁻¹ yields r = 127.5 pm. Nothing in the chain is fitted, which is why microwave spectroscopy is the reference method for bond lengths in small molecules and why its values are quoted to 0.01 pm. The limits are equally clear: the molecule must have a permanent dipole to show a pure rotational spectrum at all, which is why N₂ and CO₂ are invisible to the method; and the rotor is not quite rigid, so the constant falls slightly with J and the analysis is done by fitting the whole series rather than one spacing.'],
    checks: [
      { p: 'HCl has a force constant of 516 N/m and a reduced mass of 0.9796 u. At what wavenumber does it absorb, in cm⁻¹? Use 1 u = 1.660539 × 10⁻²⁷ kg and c = 2.997925 × 10¹⁰ cm/s.', hint: 'ν̃ = (1/2πc)√(k/μ).', num: 2990.5, tol: 4, why: '√(516/1.6267 × 10⁻²⁷)/(2πc) = 2990 cm⁻¹, within 4 % of the observed fundamental at 2886.' },
      { p: 'What is the zero-point energy of that oscillator, in kJ/mol? Use h = 6.62607 × 10⁻³⁴ J s and NA = 6.02214 × 10²³ mol⁻¹.', hint: 'Half of hcν̃, per mole.', num: 17.887, tol: 0.05, why: '0.5 × 1.9864 × 10⁻²³ × 2990.5 × NA = 17.9 kJ/mol, present even at absolute zero.' },
    ],
    qs: [
      nq('application', 'HCl has a reduced mass of 0.9796 u and a bond length of 127.5 pm. What is its rotational constant, in cm⁻¹?', 10.584, 0.03, r`$I = \mu r^2 = 2.644\times10^{-47}$ kg m², so $\tilde{B} = h/8\pi^2cI = 10.58$ cm⁻¹.`, 'Rotational constant'),
      nq('application', 'At what wavenumber does the J = 0 → 1 line of that molecule appear, in cm⁻¹?', 21.168, 0.06, r`$E_J \propto J(J+1)$, so the first line is at $2\tilde{B} = 21.17$ cm⁻¹.`, 'Rotational constant'),
      nq('application', 'The Rydberg constant for hydrogen is 109 677 cm⁻¹. At what wavelength, in nm, does the n = 2 → 1 emission appear?', 121.57, 0.05, r`$\tilde{\nu} = 109677\times(1-1/4) = 82258$ cm⁻¹, so $\lambda = 10^7/82258 = 121.6$ nm.`, 'Quantum number'),
      mc('concept', 'Why does isotope substitution change a vibrational frequency but not a force constant?', [
        ['Because the force constant comes from the electronic structure, which an extra neutron does not change, while the reduced mass does change', 'Correct — the frequency ratio is the square root of the inverse mass ratio.'],
        ['Because the heavier isotope forms a longer bond', 'Bond lengths are almost identical between isotopologues.'],
        ['Because the heavier isotope has more electrons', 'Isotopes have the same number of electrons.'],
        ['Because the anharmonicity changes with mass', 'Anharmonicity is a small correction and not the cause here.'],
      ], 'What in the formula depends on mass, and what does not?', 'Reduced mass'),
      mc('transfer', 'A diatomic molecule shows no pure rotational spectrum at all. What can you conclude?', [
        ['That it has no permanent dipole moment, so rotation cannot couple to the radiation field', 'Correct — this is why N₂ and O₂ are invisible to microwave spectroscopy.'],
        ['That it is not rotating at room temperature', 'Rotational levels are thermally populated at room temperature.'],
        ['That its moment of inertia is too large to resolve', 'A large moment of inertia gives closely spaced lines, not no lines.'],
        ['That it is monatomic', 'The question states it is diatomic.'],
      ], 'What has to oscillate for radiation to be absorbed?', 'Rotational constant'),
      mc('interpretation', 'The harmonic model predicts HCl at 2990 cm⁻¹ and the observed fundamental is 2886. Is the model failing?', [
        ['It is working as intended; the 3.6 % gap is anharmonicity, which the next level of theory measures rather than hides', 'Correct — the discrepancy is itself a measurable molecular constant.'],
        ['Yes, since a 100 cm⁻¹ error makes the prediction useless', 'A 3.6 % error from a two-parameter model is a strong result.'],
        ['No, because the force constant was fitted to the observed frequency', 'It was not; k comes from independent data here.'],
        ['Yes, because the harmonic approximation has no justification for a real bond', 'Any smooth potential is harmonic near its minimum.'],
      ], 'Which approximation would you relax first?', 'Force constant'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'pchem-u5-5-1',
    title: 'Rotational and Vibrational Spectra',
    core: r`**A selection rule says which transitions appear, and the spacings say what the molecule is.** For a rigid rotor the rule is $\Delta J = \pm1$, so a pure rotational spectrum is a series of lines evenly spaced by $2\tilde{B}$. Measure that spacing and the whole chain runs backwards to a bond length: $\tilde{B} = h/8\pi^2cI$ gives $I$, and $I = \mu r^2$ gives $r$. A spacing of 21.17 cm⁻¹ for HCl gives $\tilde{B} = 10.58$ cm⁻¹ and $r = 127.5$ pm, with nothing fitted anywhere.

**For a harmonic oscillator the rule is $\Delta v = \pm1$, so overtones should not appear at all.** They do, weakly, and their positions measure the **anharmonicity**. Writing the levels as

$$\tilde{G}(v) = \tilde{\nu}_e\left(v+\tfrac12\right) - \tilde{\nu}_ex_e\left(v+\tfrac12\right)^2$$

the fundamental is at $\tilde{\nu}_e(1-2x_e)$ and the first overtone at $2\tilde{\nu}_e(1-3x_e)$. For HCl, measured at 2885.9 and 5668.0 cm⁻¹, twice the first minus the second gives $2\tilde{\nu}_ex_e = 103.8$, so $\tilde{\nu}_ex_e = 51.9$ cm⁻¹ and $\tilde{\nu}_e = 2989.7$ cm⁻¹. Two measured lines, two molecular constants, and the harmonic frequency recovered as the extrapolation the harmonic model could not supply by itself.

**Rotations accompany vibrations, which is why a gas-phase infrared band has structure.** A vibrational transition carries $\Delta J = \pm1$ with it, giving a $P$ branch below the band centre and an $R$ branch above, each a series spaced by about $2\tilde{B}$. The spacings are not quite equal, because the bond is longer in $v = 1$ than in $v = 0$ and $\tilde{B}$ is correspondingly smaller: the $R$ branch converges and the $P$ branch spreads. That asymmetry is not noise; it measures how much the bond stretches on vibrational excitation.

**Which lines are strong is a question about populations, not about selection rules.** The intensity of a rotational line goes as the population of its lower level, $(2J+1)e^{-\tilde{B}hcJ(J+1)/k_BT}$. The degeneracy rises with $J$ while the Boltzmann factor falls, so the envelope peaks at an intermediate $J$ rather than at $J = 0$. For HCl at 298 K, the $J = 1$ level holds 2.71 times the population of $J = 0$ — three times the degeneracy against a Boltzmann factor of 0.903 — which is why the first line is not the strongest.

**Everything here is a diatomic argument, and polyatomics are harder in a specific way.** A nonlinear molecule of $N$ atoms has $3N-6$ normal modes and three distinct moments of inertia, so its spectrum is a superposition of several band systems; which modes are infrared active is then settled by symmetry rather than by inspection.`,
    terms: [
      ['Selection rule', 'The restriction on which transitions have non-zero intensity: ΔJ = ±1 for a rigid rotor and Δv = ±1 for a harmonic oscillator.'],
      ['Anharmonicity', 'The deviation of a real bond potential from a parabola, measured by the constant ν̃e·xe and responsible for overtones and for dissociation.'],
      ['Overtone', 'A transition with Δv greater than one, forbidden for a harmonic oscillator and weakly allowed for a real bond.'],
      ['P and R branches', 'The lines below and above a vibrational band centre, from the rotational transitions that accompany the vibration.'],
      ['Boltzmann population', 'The thermal occupation of a level, which together with its degeneracy sets the intensity of the line that starts from it.'],
    ],
    math: [
      [r`\tilde{G}(v) = \tilde{\nu}_e\left(v+\tfrac12\right) - \tilde{\nu}_ex_e\left(v+\tfrac12\right)^2`, 'Anharmonic vibrational levels.'],
      [r`I_J \propto (2J+1)e^{-\tilde{B}hcJ(J+1)/k_BT}`, 'Rotational line intensity from degeneracy and Boltzmann population.'],
    ],
    example: {
      title: 'Two lines, two constants',
      q: 'HCl absorbs at 2885.9 cm⁻¹ and 5668.0 cm⁻¹. Find ν̃e and the anharmonicity constant.',
      a: r`The fundamental is $\tilde{\nu}_e(1-2x_e)$ and the overtone $2\tilde{\nu}_e(1-3x_e)$. Twice the first minus the second gives $2\tilde{\nu}_ex_e = 2\times2885.9 - 5668.0 = 103.8$, so $\tilde{\nu}_ex_e = 51.9$ cm⁻¹ and $\tilde{\nu}_e = 2885.9 + 2\times51.9 = 2989.7$ cm⁻¹. The overtone is at 1.96 times the fundamental, not twice it, and that shortfall is the whole measurement.`,
    },
    pitfall: ['“The first overtone should be at exactly twice the fundamental.”', 'It is at 1.96 times it for HCl, and the shortfall is the point. A harmonic oscillator has evenly spaced levels and forbids the overtone entirely; a real bond has converging levels and allows it weakly. So the overtone’s existence shows the potential is not parabolic, and its position measures by how much. Assuming a factor of two throws away the only piece of information the measurement contains.'],
    extension: ['Why the strongest rotational line is not the first one', 'Two factors compete. The degeneracy of level J is 2J + 1, so higher levels have more states to occupy; the Boltzmann factor exp(−B̃hcJ(J+1)/k_BT) falls off faster and faster as J grows. Their product rises, peaks and falls, and differentiating gives J_max ≈ √(k_BT/2hcB̃) − 1/2. For HCl at 298 K, with B̃ = 10.58 cm⁻¹, that is J ≈ 2.7, so the band envelope peaks around J = 3 — which is what the spectrum shows. For a heavier molecule with a smaller B̃ the peak moves to much higher J: for CO, with B̃ = 1.93 cm⁻¹, J_max ≈ 6.7. The shape of the envelope is therefore a thermometer, and rotational temperatures of interstellar clouds and of flames are measured exactly this way.'],
    checks: [
      { p: 'Adjacent lines in the pure rotational spectrum of a diatomic are 21.17 cm⁻¹ apart. What is its rotational constant, in cm⁻¹?', hint: 'Lines are spaced by 2B̃.', num: 10.585, tol: 0.02, why: 'The ΔJ = ±1 rule spaces lines by 2B̃, so B̃ = 10.59 cm⁻¹.' },
      { p: 'Taking that rotational constant with a reduced mass of 0.9796 u, what is the bond length, in pm? Use h = 6.62607 × 10⁻³⁴ J s, c = 2.997925 × 10¹⁰ cm/s and 1 u = 1.660539 × 10⁻²⁷ kg.', hint: 'B̃ gives I, and I = μr².', num: 127.49, tol: 0.3, why: 'I = h/8π²cB̃ = 2.644 × 10⁻⁴⁷ kg m², so r = √(I/μ) = 127.5 pm — a bond length from a line spacing.' },
    ],
    qs: [
      nq('application', 'A molecule absorbs at 2885.9 cm⁻¹ and its first overtone at 5668.0 cm⁻¹. What is the anharmonicity constant ν̃e·xe, in cm⁻¹?', 51.9, 0.2, r`$2\tilde{\nu}_ex_e = 2\times2885.9 - 5668.0 = 103.8$, so $\tilde{\nu}_ex_e = 51.9$ cm⁻¹.`, 'Anharmonicity'),
      nq('application', 'What is the harmonic frequency ν̃e of that molecule, in cm⁻¹?', 2989.7, 0.5, r`$\tilde{\nu}_e = 2885.9 + 2\times51.9 = 2989.7$ cm⁻¹ — the frequency the bond would have if its potential were a parabola.`, 'Overtone'),
      nq('application', 'For a molecule with B̃ = 10.585 cm⁻¹ at 298 K, what is the ratio of the population of J = 1 to that of J = 0? Use kB = 1.380649 × 10⁻²³ J/K.', 2.7085, 0.01, r`$3e^{-2\tilde{B}hc/k_BT} = 3\times e^{-0.1022} = 2.71$: three times the degeneracy against a Boltzmann factor of 0.903.`, 'Boltzmann population'),
      mc('concept', 'Why does a gas-phase infrared band have a P and an R branch rather than a single line?', [
        ['Because a vibrational transition is accompanied by a rotational one, with ΔJ = −1 and +1 giving lines below and above the centre', 'Correct — the branches are the rotational structure of the vibrational band.'],
        ['Because the sample contains two isotopologues', 'Isotope splitting is far smaller and does not produce two branches.'],
        ['Because the oscillator is anharmonic', 'Anharmonicity shifts the band centre; it does not create branches.'],
        ['Because the detector resolves both absorption and emission', 'The spectrum is an absorption measurement throughout.'],
      ], 'What else changes when a molecule is vibrationally excited?', 'P and R branches'),
      mc('transfer', 'The lines of an R branch get closer together as you go up while those of the P branch spread out. What does that measure?', [
        ['That the bond is longer in the excited vibrational state, so B̃ is smaller there', 'Correct — the asymmetry measures the change in bond length on vibrational excitation.'],
        ['That the detector response falls off at high wavenumber', 'An instrumental effect would not produce opposite trends in the two branches.'],
        ['That the selection rule breaks down at high J', 'ΔJ = ±1 holds throughout.'],
        ['That the sample is not in thermal equilibrium', 'Populations set intensities, not spacings.'],
      ], 'Which state is the upper level of an R-branch line?', 'Selection rule'),
      mc('interpretation', 'An astronomer fits the envelope of a rotational band and reports a temperature of 30 K. What is being measured?', [
        ['The relative Boltzmann populations of the rotational levels, which the band shape reveals', 'Correct — the position of the envelope’s peak is a thermometer.'],
        ['The kinetic energy of the molecules from their line widths', 'That is Doppler broadening, a different measurement.'],
        ['The temperature of the detector', 'The envelope reflects the source, not the instrument.'],
        ['The rotational constant, which is temperature-dependent', 'B̃ is a molecular constant and essentially temperature-independent.'],
      ], 'What sets the relative intensities within a band?', 'Boltzmann population'),
    ],
  },
  {
    id: 'pchem-u5-5-2',
    title: 'Electronic Spectra and Magnetic Resonance',
    core: r`**An electronic transition carries vibrational and rotational structure with it, which is why an absorption band is broad.** Electronic energies are of order $10^4$ cm⁻¹, vibrational $10^3$ and rotational $10$, so one electronic transition becomes a progression of vibrational bands each with rotational structure. A 400.0 nm absorption corresponds to $hcN_A/\lambda = 299$ kJ mol⁻¹ — comparable to a bond energy, which is why photochemistry happens at all.

**The Franck–Condon principle decides which vibrational band is strongest.** The electrons move far faster than the nuclei, so the transition is vertical: the nuclear coordinates do not change during it. The intensity of each band is therefore set by the overlap between the vibrational wavefunction of the ground state and that of the excited state at the same geometry. If the excited state has the same bond length, the $0 \to 0$ band dominates; if the bond lengthens on excitation, the strongest band is to a higher $v'$, and the progression's shape measures how much the geometry changed. An absorption spectrum therefore reports on the excited state's structure without the excited state ever being isolated.

**Nuclear magnetic resonance is the same Boltzmann arithmetic in a magnetic field.** A spin-$\tfrac12$ nucleus splits into two levels separated by $\gamma\hbar B_0$, and resonance occurs at $\nu = \gamma B_0/2\pi$. For protons, $\gamma/2\pi = 42.577$ MHz T⁻¹, so an 11.74 T magnet gives 499.9 MHz. The splitting is tiny next to $k_BT$: at 500 MHz and 298 K the lower level holds an excess population of only 40 parts per million. NMR's sensitivity problem is that number, and every advance in the technique — higher fields, cryogenic probes, hyperpolarisation — is an attack on it.

**A chemical shift is a shielding, and that is why it is quoted in parts per million.** Electrons circulate in the applied field and generate a small opposing field at the nucleus, so the effective field is $B_0(1-\sigma)$. The **chemical shift** $\delta$ is the fractional difference from a reference, in parts per million, and is therefore independent of the spectrometer. The frequency offset is not: a signal at 7.26 ppm sits 3630 Hz from the reference on a 500.0 MHz instrument and 7260 Hz on a 1000 MHz one.

**Coupling is quoted in hertz for the same reason, inverted.** Spin–spin coupling is a molecular interaction, independent of the applied field, so $J$ in hertz is constant while its size in ppm halves when the field doubles. The $n+1$ rule follows only when $\Delta\nu \gg J$: a proton with two inequivalent neighbours of different $J$ gives four lines, not three, because the two couplings do not coincide. Below about $\Delta\nu/J = 10$ the pattern distorts, intensities stop following Pascal's triangle and extra lines appear.

**None of this is a direct measurement of structure.** A chemical shift is an empirical correlation with environment; a coupling constant constrains a dihedral angle through a fitted relation. The quantities are reproducible to four figures, and their interpretation rests on calibration against known compounds.`,
    terms: [
      ['Franck–Condon principle', 'The rule that an electronic transition occurs at fixed nuclear geometry, so band intensities follow vibrational wavefunction overlap.'],
      ['Vibrational progression', 'The series of vibrational bands within one electronic transition, whose intensity pattern reports the change in geometry.'],
      ['Chemical shift', 'The fractional change in resonance frequency caused by electronic shielding, quoted in parts per million and independent of the field.'],
      ['Spin–spin coupling', 'The field-independent interaction between neighbouring nuclear spins, quoted in hertz, which splits a signal into multiplets.'],
      ['Population difference', 'The small Boltzmann excess in the lower spin state, which sets the intrinsic sensitivity of magnetic resonance.'],
    ],
    math: [
      [r`\nu = \frac{\gamma B_0}{2\pi},\qquad \delta = \frac{\nu - \nu_{\text{ref}}}{\nu_{\text{ref}}}\times10^6`, 'Resonance frequency and the field-independent chemical shift.'],
      [r`\frac{n_\beta}{n_\alpha} = e^{-h\nu/k_BT}`, 'The Boltzmann ratio behind the sensitivity of magnetic resonance.'],
    ],
    example: {
      title: 'Forty parts per million',
      q: 'At 500 MHz and 298 K, what fraction of protons sits in the lower spin state in excess of the upper?',
      a: r`$h\nu/k_BT = (6.626\times10^{-34}\times5\times10^{8})/(1.381\times10^{-23}\times298) = 8.05\times10^{-5}$, so the excess is about half of that: $4.0\times10^{-5}$, or 40 ppm. Everything difficult about NMR follows from this number, and it is why the technique needs milligrams where optical spectroscopy needs micrograms.`,
    },
    pitfall: ['“A coupling constant should be quoted in ppm, like a chemical shift.”', 'It must be in hertz, because it does not scale with the field. A 7 Hz coupling is 0.117 ppm at 60 MHz and 0.0117 ppm at 600 MHz: one physical interaction with two numbers. Reporting J in ppm makes spectra from different instruments incomparable. The converse test is useful: a splitting whose value in hertz changes with field is not a coupling at all but two separate signals.'],
    extension: ['Why the shape of a vibrational progression reports the excited-state geometry', 'The Franck–Condon factor for a band is the squared overlap of the v = 0 ground-state wavefunction with the v′ excited-state one. If the two potential wells sit at the same bond length, the vertical transition lands on the excited state’s own ground vibrational level and the 0 → 0 band dominates with the rest falling away quickly. If the excited state’s minimum is displaced, the vertical transition lands high up the excited well, where the classical turning point is, and the strongest band is to some v′ > 0 — the larger the displacement, the higher that maximum and the longer the progression. Measuring where the progression peaks therefore gives the bond-length change on excitation, typically a few picometres, without ever preparing the excited state in isolation. The same reasoning run in emission explains why fluorescence is red-shifted from absorption by roughly twice the geometric relaxation energy.'],
    checks: [
      { p: 'Protons have γ/2π = 42.577 MHz/T. At what frequency, in MHz, do they resonate in an 11.74 T field?', hint: 'A product.', num: 499.85, tol: 0.5, why: '42.577 × 11.74 = 499.9 MHz — what is sold as a "500 MHz" spectrometer.' },
      { p: 'On a 500.0 MHz spectrometer, how many Hz from the reference does a signal at 7.26 ppm appear?', hint: 'ppm times MHz gives Hz.', num: 3630, tol: 2, why: '7.26 × 500.0 = 3630 Hz. On a 1000 MHz instrument the same shift is 7260 Hz, which is why ppm and not Hz is the reported quantity.' },
    ],
    qs: [
      nq('application', 'A molecule absorbs at 400.0 nm. What is the energy of that transition, in kJ/mol? Use h = 6.62607 × 10⁻³⁴ J s, c = 2.997925 × 10⁸ m/s and NA = 6.02214 × 10²³ mol⁻¹.', 299.07, 0.5, r`$hcN_A/\lambda = 0.119627/400\times10^{-9}/1000 = 299$ kJ/mol — the scale of a chemical bond, which is why visible light can break one.`, 'Vibrational progression'),
      nq('application', 'At 500 MHz and 298 K, what is the excess population in the lower proton spin state, in parts per million?', 40.26, 0.1, r`$h\nu/k_BT = 8.052\times10^{-5}$, and the excess fraction is $(1-e^{-x})/(1+e^{-x}) \approx x/2 = 4.03\times10^{-5}$, or 40 ppm.`, 'Population difference'),
      nq('application', 'A proton has two inequivalent neighbours, coupling to one with J = 7 Hz and to the other with J = 3 Hz. Into how many lines is its signal split, in the first-order limit?', 4, 0.05, r`Each coupling doubles the multiplicity independently, so $2\times2 = 4$ lines — a doublet of doublets, not the triplet the n + 1 rule would give for equivalent neighbours.`, 'Spin–spin coupling'),
      mc('concept', 'Why is the chemical shift quoted in parts per million rather than in hertz?', [
        ['Because shielding is a fraction of the applied field, so the fractional shift is the same on every spectrometer', 'Correct — the Hz offset scales with field and the ppm value does not.'],
        ['Because hertz values are inconveniently large', 'Convenience is not the reason; comparability is.'],
        ['Because the reference compound resonates at a different frequency on each instrument', 'It does, which is exactly why the ratio is taken.'],
        ['Because coupling constants are already quoted in hertz', 'That is a separate convention with its own reason.'],
      ], 'What does the shielding multiply?', 'Chemical shift'),
      mc('transfer', 'An absorption band shows a long vibrational progression peaking at the fourth member rather than the first. What does that say?', [
        ['That the bond length changes substantially on excitation, so the vertical transition lands high in the excited-state well', 'Correct — the position of the maximum measures the geometric displacement.'],
        ['That the excited state has a shorter lifetime', 'Lifetime affects line widths, not the progression’s intensity pattern.'],
        ['That the sample is a mixture of several species', 'A progression from one species has regular spacing, which a mixture would not.'],
        ['That the transition is forbidden and only appears through vibrational coupling', 'A forbidden transition would be weak overall, not shifted in its maximum.'],
      ], 'Where does a vertical transition land if the excited well is displaced?', 'Franck–Condon principle'),
      mc('interpretation', 'A group reports that doubling their spectrometer field improved their signal-to-noise by more than a factor of two. Is that plausible?', [
        ['Yes, because the population difference itself rises with field, in addition to the larger induced signal', 'Correct — the Boltzmann excess is proportional to the field.'],
        ['No, since signal can at best scale with field', 'Several factors scale with field together, so the gain is steeper than linear.'],
        ['Only if they also changed the sample concentration', 'The field dependence alone accounts for it.'],
        ['No, since sensitivity is set by the detector and not by the field', 'The source of the signal is the population difference.'],
      ], 'What in the Boltzmann expression depends on the field?', 'Population difference'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'pchem-u6-6-1',
    title: 'The Boltzmann Factor and Partition Functions',
    core: r`**The Boltzmann factor says how much a state costs in population.** A state of energy $\varepsilon$ above the ground state is occupied in proportion to $e^{-\varepsilon/k_BT}$, and per mole the exponent is $\varepsilon/RT$ with $RT = 2.478$ kJ mol⁻¹ at 298 K. That constant is worth remembering: an energy gap of 1 kJ mol⁻¹ leaves 40 % of the molecules in the upper state, a gap of 10 kJ mol⁻¹ leaves 1.7 %, and a gap of 50 kJ mol⁻¹ leaves two in a billion. Chemistry at room temperature is a competition between energies of a few $RT$.

**The partition function is the normalising sum, and it counts accessible states.** 

$$q = \sum_i g_i e^{-\varepsilon_i/k_BT},\qquad p_i = \frac{g_ie^{-\varepsilon_i/k_BT}}{q}$$

For two nondegenerate levels 1.00 kJ mol⁻¹ apart at 298 K, $q = 1 + e^{-0.4036} = 1.668$, and the upper level holds $0.668/1.668 = 40.0$ % of the molecules. Add a third level at 2.00 kJ mol⁻¹ and $q = 2.114$. The value of $q$ has a meaning: it is roughly how many states are thermally within reach. At absolute zero $q \to g_0$; at high temperature $q$ approaches the total number of states.

**Thermodynamics follows from $q$ by differentiation, not by assumption.** The average energy is

$$\langle E\rangle = -\frac{\partial\ln q}{\partial\beta},\qquad \beta = \frac{1}{k_BT}$$

and the heat capacity is its temperature derivative. For the two-level system above, $\langle E\rangle = 1000 \times 0.400 = 400$ J mol⁻¹. This is the central claim of statistical thermodynamics: given the energy levels, every thermodynamic property is a derivative of one sum.

**A two-level system has a heat capacity that rises and then falls, which classical thermodynamics cannot produce.** At low temperature nothing can be excited and $C$ is near zero; at high temperature the two levels are equally populated and further heating changes nothing, so $C$ falls again. The maximum — a Schottky anomaly — sits where $k_BT$ is comparable to the gap, and its position measures the gap. The same shape appears in the vibrational heat capacity of every solid.

**The factorisation of $q$ is what makes molecules tractable.** If the energy of a molecule separates into translational, rotational, vibrational and electronic parts, then $q = q_{\text{trans}}q_{\text{rot}}q_{\text{vib}}q_{\text{elec}}$, because a sum over all states of a product becomes a product of sums. That separation is an approximation — rotation and vibration do couple — but it is good to a per cent at ordinary temperatures, and without it nothing beyond a diatomic could be computed by hand.

**Temperature here is a parameter of an equilibrium distribution, not a property of a molecule.** A single molecule has no temperature; a population has one. Where the distribution is not thermal — a laser, a shock front, an interstellar cloud — a Boltzmann factor fitted to it returns a number with the units of temperature and none of the meaning.`,
    terms: [
      ['Boltzmann factor', 'The relative population exp(−ε/kBT) of a state at energy ε above the ground state.'],
      ['Partition function', 'The sum of Boltzmann factors over all states, which normalises the distribution and counts the thermally accessible states.'],
      ['Degeneracy', 'The number of distinct states at one energy, which multiplies that energy’s Boltzmann factor in the sum.'],
      ['Average energy', 'The population-weighted mean energy, obtainable as a logarithmic derivative of the partition function.'],
      ['Schottky anomaly', 'The peak in heat capacity of a system with a finite number of levels, whose position measures the energy gap.'],
    ],
    math: [
      [r`q = \sum_i g_i e^{-\varepsilon_i/k_BT},\qquad p_i = \frac{g_ie^{-\varepsilon_i/k_BT}}{q}`, 'The partition function and the populations it normalises.'],
      [r`\langle E\rangle = -\frac{\partial\ln q}{\partial\beta},\qquad \beta = \frac{1}{k_BT}`, 'Average energy as a derivative of the partition function.'],
    ],
    example: {
      title: 'What one kilojoule buys at room temperature',
      q: 'Two nondegenerate levels are 1.00 kJ/mol apart. What fraction of molecules is in the upper one at 298 K?',
      a: r`$\varepsilon/RT = 1000/2477.6 = 0.4036$, so the Boltzmann factor is 0.6678 and $q = 1.6678$. The upper level holds $0.6678/1.6678 = 40.0$ %. A gap of one kilojoule is almost no gap at all on this scale, which is why conformational mixtures are the rule and single conformers the exception.`,
    },
    pitfall: ['“The partition function is just a normalising constant with no physical content.”', 'Its value counts the states within thermal reach, and every thermodynamic property is one of its derivatives. q = 1.67 for a two-level system says the molecule has about one and two thirds of a state available; q_rot = 19.6 for HCl at 298 K says about twenty rotational levels are in play. And ⟨E⟩, C_V, S and even equilibrium constants come from ln q by differentiation. Treating q as bookkeeping discards the one quantity from which the rest follows.'],
    extension: ['Why a finite-level system has a peak in its heat capacity and a gas does not', 'Heat capacity measures how much the energy of a system responds to temperature, and that response needs states to move into. A two-level system at k_BT far below the gap has nowhere to go, so C ≈ 0; at k_BT far above the gap the two levels are already equally populated, so again nothing changes and C → 0. In between the populations shift fastest and C peaks, at k_BT ≈ 0.42ε. An ideal monatomic gas is the opposite case: its translational levels are effectively a continuum with no upper bound, so there is always somewhere to go and C_V stays at 3R/2 at every temperature. The Schottky peak is therefore a signature of a bounded spectrum, and its position in a measured heat capacity is how energy gaps in magnetic salts, in crystal-field-split ions and in two-state protein folding are extracted.'],
    checks: [
      { p: 'Two nondegenerate levels are 1.00 kJ/mol apart. What percentage of molecules occupies the upper level at 298 K? Use R = 8.314 J mol⁻¹ K⁻¹.', hint: 'A Boltzmann factor divided by the partition function.', num: 40.041, tol: 0.05, why: 'e^(−1000/2477.6) = 0.6678, so the fraction is 0.6678/1.6678 = 40.0 %.' },
      { p: 'What is the partition function of that two-level system at 298 K?', hint: 'Add the Boltzmann factors, the ground state counting as one.', num: 1.6678, tol: 0.001, why: '1 + 0.6678 = 1.668: between one and two states thermally accessible.' },
    ],
    qs: [
      nq('application', 'What is the average energy of that two-level system at 298 K, in J/mol, measured from the ground state?', 400.41, 0.5, r`$\langle E\rangle = 1000\times0.4004 = 400$ J mol⁻¹, which is the gap times the upper-level population.`, 'Average energy'),
      nq('application', 'At what temperature, in K, does the upper of those two levels hold exactly 25 % of the molecules?', 109.48, 0.2, r`$0.25/0.75 = e^{-1000/RT}$ gives $RT = 1000/\ln 3$, so $T = 109.5$ K.`, 'Boltzmann factor'),
      nq('application', 'A third nondegenerate level is added at 2.00 kJ/mol above the ground state. What is the partition function at 298 K?', 2.1138, 0.002, r`$1 + 0.6678 + 0.6678^2 = 2.114$: the second excited level is worth only a fifth of a state at this temperature.`, 'Partition function'),
      mc('concept', 'What does the numerical value of a partition function tell you?', [
        ['Roughly how many states are thermally accessible at that temperature', 'Correct — q → g₀ at absolute zero and towards the total state count at high temperature.'],
        ['The total number of states the system possesses', 'Only in the high-temperature limit.'],
        ['The energy of the system in units of kBT', 'That is ⟨E⟩, a derivative of ln q rather than q itself.'],
        ['Nothing physical; it exists only to normalise the populations', 'Every thermodynamic property is a derivative of it.'],
      ], 'What is q at absolute zero, and at infinite temperature?', 'Partition function'),
      mc('transfer', 'A magnetic salt shows a broad peak in its heat capacity at 4 K. What does the position of the peak measure?', [
        ['An energy gap of order kB × 4 K between its lowest levels', 'Correct — the Schottky peak sits where kBT is comparable to the gap.'],
        ['The temperature at which the salt melts', 'A melting transition gives a sharp latent-heat spike, not a broad peak.'],
        ['The total number of magnetic levels', 'The count affects the height, not the position.'],
        ['The strength of the applied field, independent of the levels', 'The field matters only through the gap it creates.'],
      ], 'Where in temperature does population shift fastest?', 'Schottky anomaly'),
      mc('interpretation', 'A spectroscopist fits a Boltzmann distribution to lines from a laser plasma and reports a temperature of 15 000 K. What is the caveat?', [
        ['A plasma driven by a laser need not have a thermal distribution at all, in which case the fitted number has units of temperature and little meaning', 'Correct — temperature is a property of an equilibrium population.'],
        ['The temperature must be wrong, since 15 000 K is physically impossible', 'Such temperatures are routine in plasmas.'],
        ['Boltzmann factors do not apply above 1000 K', 'They apply at any temperature, given equilibrium.'],
        ['The degeneracies were probably omitted', 'Possible, but the structural caveat is the absence of equilibrium.'],
      ], 'What has to be true of a population before its temperature is meaningful?', 'Boltzmann factor'),
    ],
  },
  {
    id: 'pchem-u6-6-2',
    title: 'Partition Functions of Ideal Gases and Thermodynamic Properties',
    core: r`**Characteristic temperatures say at a glance which degrees of freedom are awake.** Define $\theta_{\text{rot}} = hc\tilde{B}/k_B$ and $\theta_{\text{vib}} = hc\tilde{\nu}/k_B$. For HCl, $\tilde{B} = 10.585$ cm⁻¹ gives $\theta_{\text{rot}} = 15.2$ K and $\tilde{\nu} = 2990$ cm⁻¹ gives $\theta_{\text{vib}} = 4302$ K. At 298 K rotation is therefore thoroughly excited and vibration is essentially frozen, and the two numbers settle that without any further calculation.

**In the high-temperature limit the rotational partition function is a ratio of temperatures.**

$$q_{\text{rot}} = \frac{T}{\sigma\theta_{\text{rot}}}$$

with $\sigma$ the **symmetry number** — 1 for HCl, 2 for H₂ or CO₂, 12 for methane — which prevents counting indistinguishable orientations twice. For HCl at 298 K, $q_{\text{rot}} = 298/15.23 = 19.6$: about twenty rotational states in play, consistent with the band envelope of the previous unit. The vibrational partition function in the same limit is $q_{\text{vib}} = (1-e^{-\theta_{\text{vib}}/T})^{-1}$, which for HCl at 298 K is 1.0000005 — a single state, as the characteristic temperature promised.

**Equipartition is the classical limit, and it tells you when it is wrong.** Each fully excited quadratic degree of freedom contributes $\tfrac12R$ to $C_{V,m}$. For a diatomic with translation and rotation active and vibration frozen, $C_{V,m} = \tfrac32R + R = 20.8$ J K⁻¹ mol⁻¹, which is what HCl measures near room temperature. The classical value including vibration would be $\tfrac72R = 29.1$, and it is reached only above about 2000 K. Equipartition is not a law but a high-temperature limit, and the characteristic temperatures say which limit applies.

**Entropy comes from the same sum, and it can be computed from spectroscopic constants alone.** The Boltzmann expression $S = k_B\ln W$ counts microstates; through the partition function it gives the Sackur–Tetrode entropy of a monatomic gas and the full rotational and vibrational contributions for a molecule. Those calculated entropies agree with calorimetric values to a fraction of a per cent, which is among the strongest confirmations in physical chemistry that the microscopic and macroscopic accounts are the same account.

**Residual entropy is the exception that proves the method.** Carbon monoxide freezes with its molecules nearly randomly oriented, because the two ends are so similar that the crystal cannot sort them out as it cools. With two orientations per molecule, $W = 2^{N_A}$ per mole and $S = R\ln 2 = 5.76$ J K⁻¹ mol⁻¹ remains at absolute zero. That is very close to the gap between CO's calorimetric and spectroscopic entropies, and it is one of the cleanest demonstrations anywhere that entropy is a count of arrangements.

**Everything here assumes ideal gases, separable energies and harmonic vibrations.** The symmetry number is an exact combinatorial correction; the separation of rotation from vibration is not, and the harmonic partition function overestimates $q_{\text{vib}}$ once several levels are populated. For light diatomics at room temperature the errors are below a per cent; for a floppy polyatomic at 1000 K they are not.`,
    terms: [
      ['Characteristic temperature', 'The energy gap of a degree of freedom expressed in kelvin, which says whether that motion is excited at a given temperature.'],
      ['Symmetry number', 'The number of indistinguishable orientations of a molecule, which divides the rotational partition function to avoid overcounting.'],
      ['Equipartition principle', 'The classical result that each fully excited quadratic degree of freedom contributes ½R to the molar heat capacity.'],
      ['Boltzmann entropy', 'S = kB ln W, the entropy as a count of microstates, from which the spectroscopic entropy of a gas is computed.'],
      ['Residual entropy', 'Entropy remaining at absolute zero because a crystal froze into a disordered arrangement of nearly equivalent orientations.'],
    ],
    math: [
      [r`\theta_{\text{rot}} = \frac{hc\tilde{B}}{k_B},\qquad q_{\text{rot}} = \frac{T}{\sigma\theta_{\text{rot}}}`, 'Rotational characteristic temperature and the high-temperature partition function.'],
      [r`C_{V,m} = \frac{f}{2}R,\qquad S = k_B\ln W`, 'Equipartition for f excited quadratic degrees of freedom, and the Boltzmann entropy.'],
    ],
    example: {
      title: 'Why a diatomic has the heat capacity it has',
      q: 'HCl has θ_rot = 15.2 K and θ_vib = 4302 K. What is its CV,m at 298 K?',
      a: r`Translation contributes $\tfrac32R$ and rotation, fully excited because $T \gg \theta_{\text{rot}}$, contributes $R$. Vibration is frozen because $T \ll \theta_{\text{vib}}$, so it contributes nothing. $C_{V,m} = \tfrac52R = 20.8$ J K⁻¹ mol⁻¹, which is the measured value. The classical $\tfrac72R$ requires temperatures above about 2000 K.`,
    },
    pitfall: ['“Equipartition is a law of thermodynamics, so every degree of freedom contributes ½R.”', 'It is the high-temperature limit of a quantum result, and at 298 K most vibrations are nowhere near it. HCl measures 20.8 J K⁻¹ mol⁻¹ rather than the classical 29.1, because its vibration has a characteristic temperature of 4302 K and is frozen out. The heat capacity of a solid shows the same thing historically: the Dulong–Petit value of 3R holds at high temperature and fails near absolute zero, which is what Einstein’s and Debye’s treatments were built to explain.'],
    extension: ['Why residual entropy is the best evidence that entropy counts arrangements', 'Two independent routes to the entropy of a gas should agree. The calorimetric route integrates C_p/T from near absolute zero, adds the entropies of each phase transition, and assumes the crystal reaches zero entropy at zero temperature. The spectroscopic route builds the partition function from measured rotational and vibrational constants and needs no calorimetry at all. For most substances the two agree within a few tenths of a per cent. For carbon monoxide they differ by about 5 J K⁻¹ mol⁻¹, and for nitrous oxide by a similar amount — and in both cases the molecule is nearly symmetric end to end, so the crystal freezes with its orientations scrambled. R ln 2 = 5.76 J K⁻¹ mol⁻¹ accounts for most of that gap, which is as close as a count of two orientations per molecule can be expected to come. The disagreement is therefore not a failure of either method but a measurement of the number of frozen-in arrangements, and it is hard to see how a count of microstates could be confirmed more directly.'],
    checks: [
      { p: 'A diatomic has a rotational constant of 10.585 cm⁻¹. What is its rotational characteristic temperature, in K? Use h = 6.62607 × 10⁻³⁴ J s, c = 2.997925 × 10¹⁰ cm/s and kB = 1.380649 × 10⁻²³ J/K.', hint: 'hcB̃ divided by kB.', num: 15.229, tol: 0.03, why: '1.9864 × 10⁻²³ × 10.585/1.3806 × 10⁻²³ = 15.2 K, far below room temperature, so rotation is fully excited.' },
      { p: 'What is its rotational partition function at 298 K, taking the symmetry number as 1?', hint: 'A ratio of temperatures.', num: 19.568, tol: 0.05, why: '298/15.23 = 19.6 — about twenty rotational states thermally in play.' },
    ],
    qs: [
      nq('application', 'A diatomic vibrates at 2990 cm⁻¹. What is its vibrational characteristic temperature, in K?', 4302, 6, r`$hc\tilde{\nu}/k_B = 1.9864\times10^{-23}\times2990/1.3806\times10^{-23} = 4302$ K, so vibration is frozen at room temperature.`, 'Characteristic temperature'),
      nq('application', 'For that molecule at 298 K, with translation and rotation excited and vibration frozen, what is CV,m in J K⁻¹ mol⁻¹?', 20.785, 0.02, r`$\tfrac32R + R = \tfrac52\times8.314 = 20.8$ J K⁻¹ mol⁻¹, against a classical $\tfrac72R = 29.1$.`, 'Equipartition principle'),
      nq('application', 'Carbon monoxide freezes with two nearly equivalent orientations per molecule. What residual entropy does that imply, in J K⁻¹ mol⁻¹?', 5.763, 0.01, r`$S = R\ln 2 = 5.76$ J K⁻¹ mol⁻¹, which is close to the measured gap between CO's calorimetric and spectroscopic entropies.`, 'Residual entropy'),
      mc('concept', 'Why does the rotational partition function carry a symmetry number?', [
        ['Because rotating a symmetric molecule into an indistinguishable orientation does not produce a new state', 'Correct — σ removes the overcounting, and is 2 for H₂ and 12 for methane.'],
        ['Because symmetric molecules rotate more slowly', 'Rotational speeds are thermal and unaffected by symmetry.'],
        ['Because symmetric molecules have no dipole and cannot rotate spectroscopically', 'Spectroscopic activity is a separate matter from the state count.'],
        ['Because the moment of inertia must be averaged over axes', 'That is handled separately for polyatomics.'],
      ], 'What happens when you rotate H₂ by 180°?', 'Symmetry number'),
      mc('transfer', 'A gas measures CV,m = 20.8 J K⁻¹ mol⁻¹ at 298 K and 26 J K⁻¹ mol⁻¹ at 1200 K. What is happening?', [
        ['Its vibration is beginning to be excited as T approaches θ_vib', 'Correct — the vibrational contribution switches on gradually over a wide range.'],
        ['It is dissociating into atoms', 'Dissociation would change the composition and the heat capacity quite differently.'],
        ['Its rotation is becoming excited', 'Rotation is already fully excited at 298 K for any ordinary diatomic.'],
        ['It is deviating from ideal-gas behaviour', 'Non-ideality is small at high temperature and low pressure.'],
      ], 'Which degree of freedom was frozen at room temperature?', 'Characteristic temperature'),
      mc('interpretation', 'Calorimetric and spectroscopic entropies of CO differ by about 5 J K⁻¹ mol⁻¹. What is the right conclusion?', [
        ['That CO’s crystal retains about R ln 2 of orientational disorder at absolute zero, which both methods then account for correctly', 'Correct — the discrepancy is a measurement, not an error.'],
        ['That the spectroscopic constants for CO are wrong', 'They are among the best-determined constants in chemistry.'],
        ['That the third law fails for CO', 'The third law concerns perfect crystals; CO does not form one.'],
        ['That the calorimetric integration missed a phase transition', 'The gap is reproducible and matches R ln 2 too closely for that.'],
      ], 'What assumption does the calorimetric route make at absolute zero?', 'Residual entropy'),
    ],
  },
];

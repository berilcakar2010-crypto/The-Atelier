import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Quantum Field Theory Units 4–5: QED and renormalisation. Natural units;
 * α = 1/137.035999, mₑ = 0.51099895 MeV, m_μ = 105.6583755 MeV,
 * m_τ = 1776.86 MeV, M_Z = 91.1876 GeV, α_s(M_Z) = 0.118,
 * μ_B = 5.7883818 × 10⁻⁵ eV/T, rₑ = 2.8179403 × 10⁻¹⁵ m.
 */
export const qftB: NoteSpec[] = [
  {
    id: 'qft-u4-4-1',
    title: 'The Dirac Equation',
    core: r`**A first-order equation.** Dirac looked for a relativistic wave equation first order in time, like Schrödinger’s:
$$(i\gamma^\mu\partial_\mu-m)\psi=0.$$
Squaring it must give Klein–Gordon, so the $\gamma^\mu$ must obey the **Clifford algebra**
$$\{\gamma^\mu,\gamma^\nu\}=2g^{\mu\nu}.$$
No numbers satisfy this; the smallest matrices that do are $4\times4$. So $\psi$ is a four-component **spinor**.

**Gamma-matrix facts.**
- $\gamma^\mu\gamma_\mu=4$, so its trace is 16.
- $\operatorname{tr}(\gamma^\mu\gamma^\nu)=4g^{\mu\nu}$; the trace of any odd number of gammas is 0.
- $\gamma^5=i\gamma^0\gamma^1\gamma^2\gamma^3$ anticommutes with every $\gamma^\mu$ and separates left- and right-handed parts.
- The 16 matrices $1,\gamma^\mu,\sigma^{\mu\nu},\gamma^\mu\gamma^5,\gamma^5$ span all $4\times4$ matrices; there are 6 independent $\sigma^{\mu\nu}=\tfrac i2[\gamma^\mu,\gamma^\nu]$, the generators of Lorentz transformations on spinors.

**Solutions.** Plane waves $u(p)e^{-ip\cdot x}$ need $p^2=m^2$: $E=\pm\sqrt{\mathbf p^2+m^2}$ again (1.123 MeV for an electron with $p=1$ MeV). The four components hold two spin states for positive energy and two for negative energy. The negative-energy solutions describe **antiparticles**: the positron, found by Anderson in 1932.

**Spin and magnetism.** In a magnetic field the Dirac equation predicts a magnetic moment with **g = 2**, one Bohr magneton $\mu_B=e\hbar/2m=5.79\times10^{-5}$ eV/T for the electron, twice the classical value for its angular momentum. The small excess $g-2$ comes from loops (topic 4.3).

**Zitterbewegung.** Mixing positive and negative energies makes a localised electron jitter at angular frequency $2mc^2/\hbar=1.55\times10^{21}$ s⁻¹, a sign that a one-particle reading of the Dirac equation is incomplete; the field picture (topic 4.2) resolves it.

**The Dirac Lagrangian** is $\mathcal L=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi$, with $\bar\psi=\psi^\dagger\gamma^0$, so $\bar\psi\psi$ is a Lorentz scalar and $\bar\psi\gamma^\mu\psi$ a conserved current.`,
    terms: [
      ['Dirac equation', '(iγ^μ∂_μ − m)ψ = 0, the relativistic equation for spin-½ fields.'],
      ['Gamma matrices', '4 × 4 matrices obeying {γ^μ, γ^ν} = 2g^μν.'],
      ['Spinor', 'A four-component field that changes sign under a 360° rotation.'],
      ['Positron', 'The antiparticle of the electron, predicted by the Dirac equation.'],
      ['g-factor', 'The ratio of magnetic moment to angular momentum in units of e/2m; 2 for a Dirac particle.'],
    ],
    math: [
      [r`(i\gamma^\mu\partial_\mu-m)\psi=0`, 'Dirac equation.'],
      [r`\{\gamma^\mu,\gamma^\nu\}=2g^{\mu\nu}`, 'Clifford algebra.'],
      [r`\operatorname{tr}(\gamma^\mu\gamma^\nu)=4g^{\mu\nu}`, 'Trace identity.'],
    ],
    example: {
      title: 'An electron at 1 MeV/c',
      q: r`Find the energy of an electron with momentum 1 MeV.`,
      a: r`$E=\sqrt{1+0.511^2}\approx1.123$ MeV.`,
    },
    pitfall: ['“The four components of ψ are x, y, z and t.”', 'They are two spin states each of particle and antiparticle solutions, not spacetime directions.'],
    extension: ['Weyl fermions', 'For a massless particle the Dirac equation splits into two two-component Weyl equations, one per handedness; the weak force acts only on left-handed parts.'],
    checks: [
      { p: 'What is the energy of an electron with momentum 1 MeV, in MeV? Three decimals.', hint: r`$\sqrt{p^2+m^2}$.`, num: 1.123, tol: 0.001, why: '√(1 + 0.26112) ≈ 1.1230 MeV.' },
      { p: 'What magnetic moment does the Dirac equation give the electron, in units of 10⁻⁵ eV/T? Three decimals.', hint: r`One Bohr magneton, $e\hbar/2m$.`, num: 5.788, tol: 0.001, why: 'μ_B = 5.7884 × 10⁻⁵ eV/T.' },
    ],
    qs: [
      nq('application', 'What is the electron’s Zitterbewegung angular frequency 2mc²/ħ, in units of 10²¹ s⁻¹? Two decimals.', 1.55, 0.01, r`$1.022/6.582\times10^{-22}\approx1.55\times10^{21}$ s⁻¹.`, 'Dirac equation'),
      nq('application', 'What is the trace of γ^μγ_μ (summed over μ)?', 16, 0, r`$\gamma^\mu\gamma_\mu=4\times\mathbb 1$, trace $4\times4=16$.`, 'Gamma matrices'),
      nq('application', 'How many independent matrices σ^μν = (i/2)[γ^μ, γ^ν] are there?', 6, 0, r`Antisymmetric pairs of 4 indices: $\binom42=6$.`, 'Gamma matrices'),
      mc('concept', 'Why must the gamma matrices be at least 4 × 4?', [
        ['Four mutually anticommuting matrices with squares ±1 cannot be found in smaller dimensions', 'Correct.'],
        ['Because spacetime has four dimensions, every object needs four components', 'Vectors have four, but spinors’ size comes from the algebra.'],
        ['Because the electron has four spin states', 'It has two; the other two are antiparticle states.'],
        ['They can be numbers', 'Numbers commute.'],
      ], 'Pauli matrices give only three anticommuting 2 × 2 matrices.', 'Gamma matrices'),
      mc('transfer', 'A muon obeys the same Dirac equation with a 207 times larger mass. How does its Dirac magnetic moment compare with the electron’s?', [
        ['About 207 times smaller', 'Correct: μ = e/2m with g = 2.'],
        ['207 times larger', 'The mass is in the denominator.'],
        ['The same', 'It depends on m.'],
        ['Zero', 'It is non-zero.'],
      ], 'μ = g(e/2m)S.', 'g-factor'),
      mc('interpretation', 'The Dirac equation has negative-energy solutions. How does QFT interpret them?', [
        ['As positive-energy antiparticles, created by the field’s conjugate operators', 'Correct.'],
        ['As unphysical and to be dropped', 'Dropping them breaks completeness and causality.'],
        ['As particles with negative mass', 'Antiparticle masses are positive.'],
        ['As electrons moving backward in space', 'Not a physical reading.'],
      ], 'The positron confirmed this.', 'Positron'),
    ],
  },
  {
    id: 'qft-u4-4-2',
    title: 'Quantising the Dirac Field',
    core: r`**Try commutators, and fail.** Quantising the Dirac field like the scalar, with commutators, gives a Hamiltonian unbounded below: making more and more antiparticles would lower the energy without limit.

**Anticommutators work.** Imposing
$$\{b_{\mathbf p}^s,b_{\mathbf q}^{r\dagger}\}=(2\pi)^3\delta^{rs}\delta^3(\mathbf p-\mathbf q),$$
and the same for antiparticle operators $c$, makes the energy positive. Each momentum has 4 kinds of quanta: two spins of particle and two of antiparticle.

**Pauli exclusion.** Anticommutation gives $(b^\dagger)^2=0$: the squared norm of $b^\dagger b^\dagger|0\rangle$ is 0. No two identical fermions share a mode, and states are antisymmetric under exchange. $N$ fermions in $M$ modes have
$$\binom MN$$
states: 6 for 2 fermions in 4 modes. Thermal occupation is the Fermi–Dirac
$$\bar n=\frac{1}{e^{(E-\mu)/T}+1},$$
0.269 when $E-\mu=T$.

**Spin–statistics.** The same argument in general shows that, for consistency with causality and positive energy, integer-spin fields must be quantised with commutators (**bosons**) and half-integer-spin fields with anticommutators (**fermions**). Electrons, quarks and neutrinos (spin ½) are fermions; photons, gluons and the Higgs (spin 1, 1, 0) are bosons. Composite objects follow the total: a ⁴He atom (spin 0) is a boson, a ³He atom (spin ½) a fermion.

**Zero-point energy with the other sign.** Each fermionic mode contributes $-\tfrac12\omega$ to the vacuum energy instead of $+\tfrac12\omega$. A Dirac field has 4 such modes per momentum, so 4 real scalar fields of the same mass are needed to cancel it, as happens in supersymmetric theories.

**The Feynman propagator** for the Dirac field is
$$S_F(p)=\frac{i(\gamma^\mu p_\mu+m)}{p^2-m^2+i\epsilon},$$
and time ordering includes a minus sign when two fermion fields swap. This gives the factor $-1$ for each closed fermion loop.`,
    terms: [
      ['Anticommutator', '{A, B} = AB + BA, used to quantise fermion fields.'],
      ['Pauli exclusion', '(b†)² = 0: no two identical fermions share a mode.'],
      ['Spin–statistics theorem', 'Integer spin means bosons, half-integer spin means fermions.'],
      ['Fermi–Dirac occupation', 'n̄ = 1/(e^((E−μ)/T) + 1).'],
      ['Dirac propagator', 'S_F = i(γ·p + m)/(p² − m² + iε).'],
    ],
    math: [
      [r`\{b_{\mathbf p},b_{\mathbf q}^\dagger\}=(2\pi)^3\delta^3(\mathbf p-\mathbf q)`, 'Fermion anticommutator.'],
      [r`\binom MN`, 'States of N identical fermions in M modes.'],
      [r`\bar n=\dfrac{1}{e^{(E-\mu)/T}+1}`, 'Fermi–Dirac occupation.'],
    ],
    example: {
      title: 'Counting fermion states',
      q: r`How many states hold 2 identical fermions in 4 modes?`,
      a: r`Choose which 2 modes are filled: $\binom42=6$.`,
    },
    pitfall: ['“Pauli exclusion is an extra rule added to quantum mechanics.”', 'In QFT it follows from anticommutation, which spin–statistics requires.'],
    extension: ['Neutron stars', 'Gravity in a neutron star is held off by the exclusion of neutrons from occupied momentum states: degeneracy pressure.'],
    checks: [
      { p: 'How many states hold 2 identical fermions in 4 modes?', hint: r`$\binom42$.`, num: 6, tol: 0, why: 'C(4, 2) = 6.' },
      { p: 'What is the Fermi–Dirac occupation at E − μ = T? Three decimals.', hint: r`$1/(e+1)$.`, num: 0.269, tol: 0.001, why: '1/(2.71828 + 1) ≈ 0.269.' },
    ],
    qs: [
      nq('application', 'How many kinds of quanta does a Dirac field have at each momentum (spin states of particle and antiparticle)?', 4, 0, r`2 spins × (particle + antiparticle) = 4.`, 'Spin–statistics theorem'),
      nq('application', 'How many real scalar fields of the same mass cancel the zero-point energy of one Dirac field?', 4, 0, r`The Dirac field contributes $-4\times\tfrac12\omega$ per momentum; each real scalar $+\tfrac12\omega$.`, 'Anticommutator'),
      nq('application', 'What is the squared norm of b†b†|0⟩ for a single fermion mode?', 0, 0, r`$\{b^\dagger,b^\dagger\}=0$ gives $(b^\dagger)^2=0$.`, 'Pauli exclusion'),
      mc('concept', 'Why must the Dirac field be quantised with anticommutators?', [
        ['With commutators its energy would be unbounded below', 'Correct.'],
        ['Because electrons are charged', 'Charged scalars use commutators.'],
        ['Because spinors have four components', 'Component count is not the reason.'],
        ['It is a convention', 'Consistency forces it.'],
      ], 'Spin–statistics links half-integer spin to anticommutators.', 'Spin–statistics theorem'),
      mc('transfer', 'Is a ³He atom (two protons, one neutron, two electrons) a boson or a fermion?', [
        ['A fermion: it has an odd number (5) of spin-½ constituents', 'Correct.'],
        ['A boson, because it is an atom', 'Atoms can be either.'],
        ['A boson, because helium is a noble gas', 'Chemistry does not decide.'],
        ['Neither', 'Every particle is one or the other in 3D.'],
      ], 'This is why liquid ³He becomes superfluid only by pairing, at far lower temperature than ⁴He.', 'Spin–statistics theorem'),
      mc('interpretation', 'A closed loop of fermions in a diagram carries an extra factor −1. Where does it come from?', [
        ['Reordering anticommuting fields to form the loop’s propagators produces an odd permutation', 'Correct.'],
        ['From the charge of the electron', 'The sign does not depend on charge.'],
        ['From the iε prescription', 'That fixes pole contours.'],
        ['It is a mistake in the rules', 'It is required and tested.'],
      ], 'Bosonic loops carry no such sign.', 'Dirac propagator'),
    ],
  },
  {
    id: 'qft-u4-4-3',
    title: 'QED Processes',
    core: r`**QED.** Requiring the Dirac Lagrangian to be invariant under local phase changes $\psi\to e^{i\alpha(x)}\psi$ brings in the photon field $A_\mu$:
$$\mathcal L=\bar\psi(i\gamma^\mu D_\mu-m)\psi-\tfrac14F_{\mu\nu}F^{\mu\nu},\qquad D_\mu=\partial_\mu+ieA_\mu.$$
The vertex is $-ie\gamma^\mu$ and the coupling strength is the **fine-structure constant** $\alpha=e^2/4\pi\approx1/137$.

**e⁺e⁻ → μ⁺μ⁻.** A single s-channel photon (topic 3.2). Summing over spins with the trace identities (topic 4.1) gives, at energies well above the muon mass,
$$\frac{d\sigma}{d\Omega}=\frac{\alpha^2}{4s}(1+\cos^2\theta),\qquad\sigma=\frac{4\pi\alpha^2}{3s}\approx\frac{86.9\ \text{nb}}{s/\text{GeV}^2}.$$
At $\sqrt s=10$ GeV, $\sigma=0.869$ nb; doubling $\sqrt s$ quarters it. The $1+\cos^2\theta$ shape is the signature of spin-½ particles.

**Counting quarks.** Replacing muons with quarks of charge $Q_q$ and 3 colours gives the **R ratio**
$$R=\frac{\sigma(e^+e^-\to\text{hadrons})}{\sigma(e^+e^-\to\mu^+\mu^-)}=3\sum_qQ_q^2.$$
Above the b threshold (u, d, s, c, b) this is $11/3=3.67$, as measured: direct evidence that quarks come in three colours.

**Low energy.** Scattering light off a free electron at low energy gives the **Thomson cross-section**
$$\sigma_T=\frac{8\pi}{3}r_e^2=0.665\ \text{b},$$
with $r_e=\alpha/m_e=2.82$ fm. Compton scattering approaches it as the photon energy falls.

**g − 2.** The one-loop vertex correction gives Schwinger’s
$$a_e=\frac{g-2}{2}=\frac{\alpha}{2\pi}=1.1614\times10^{-3}.$$
Higher orders bring QED’s prediction into agreement with experiment at about the part-per-billion level of $a_e$: one of the most precise tests in physics.

Other tree-level processes: Bhabha ($e^+e^-\to e^+e^-$, s and t channels), Møller ($e^-e^-\to e^-e^-$, t and u), Compton ($\gamma e\to\gamma e$, s and u) and pair annihilation $e^+e^-\to\gamma\gamma$.`,
    terms: [
      ['Fine-structure constant', 'α = e²/4π ≈ 1/137, the strength of QED.'],
      ['Covariant derivative', 'D_μ = ∂_μ + ieA_μ, which makes the Lagrangian locally gauge invariant.'],
      ['R ratio', 'σ(hadrons)/σ(μμ) = 3ΣQ_q², counting quark colours and charges.'],
      ['Thomson cross-section', 'σ_T = (8π/3)rₑ² = 0.665 b, low-energy photon–electron scattering.'],
      ['Anomalous magnetic moment', 'a = (g − 2)/2; α/2π at one loop.'],
    ],
    math: [
      [r`\sigma(e^+e^-\to\mu^+\mu^-)=\dfrac{4\pi\alpha^2}{3s}`, 'Tree-level QED cross-section.'],
      [r`R=3\textstyle\sum_qQ_q^2`, 'Ratio of hadron to muon pair production.'],
      [r`a_e=\dfrac{\alpha}{2\pi}`, 'Schwinger’s one-loop result.'],
    ],
    example: {
      title: 'Muon pairs at 10 GeV',
      q: r`Find $\sigma(e^+e^-\to\mu^+\mu^-)$ at $\sqrt s=10$ GeV.`,
      a: r`$4\pi\alpha^2/3s=4\pi/(137.036^2\times300)\ \text{GeV}^{-2}=2.231\times10^{-6}$ GeV⁻² $\times0.3894$ mb $\approx0.869$ nb.`,
    },
    pitfall: ['“QED cross-sections grow with energy.”', 'Point-like processes fall as 1/s; larger energies probe smaller distances with smaller cross-sections.'],
    extension: ['The muon’s g − 2', 'The muon’s anomaly is sensitive to heavy virtual particles; comparing it with the Standard Model prediction is an active search for new physics.'],
    checks: [
      { p: 'What is σ(e⁺e⁻ → μ⁺μ⁻) at √s = 10 GeV, in nb? Three decimals.', hint: r`$4\pi\alpha^2/3s$, times 0.3894 mb GeV².`, num: 0.869, tol: 0.001, why: '2.231 × 10⁻⁶ GeV⁻² × 0.3894 × 10⁶ nb GeV² ≈ 0.869 nb.' },
      { p: 'What is the Thomson cross-section, in barns? Four decimals.', hint: r`$\tfrac{8\pi}3r_e^2$ with $r_e=2.818$ fm.`, num: 0.6652, tol: 0.0001, why: '8π/3 × (2.8179 × 10⁻¹⁵)² ≈ 6.652 × 10⁻²⁹ m².' },
    ],
    qs: [
      nq('application', 'What is Schwinger’s a = α/2π, in units of 10⁻³? Four decimals.', 1.1614, 0.0001, r`$1/(2\pi\times137.036)\approx1.1614\times10^{-3}$.`, 'Anomalous magnetic moment'),
      nq('application', 'What is R = 3ΣQ² for the u, d, s, c and b quarks? Three decimals.', 3.667, 0.001, r`$3(\tfrac49+\tfrac19+\tfrac19+\tfrac49+\tfrac19)=\tfrac{11}3$.`, 'R ratio'),
      nq('application', 'By what factor is σ(e⁺e⁻ → μ⁺μ⁻) at √s = 10 GeV larger than at 20 GeV?', 4, 0, r`$\sigma\propto1/s$, and $s$ quadruples.`, 'Fine-structure constant'),
      mc('concept', 'Where does the photon come from in QED?', [
        ['Making the electron’s phase symmetry local requires a gauge field in the covariant derivative', 'Correct.'],
        ['It is added by hand for no reason', 'Gauge invariance demands it.'],
        ['From the Dirac equation’s negative energies', 'Those give antiparticles.'],
        ['From the Higgs field', 'The photon stays massless and is not from the Higgs.'],
      ], 'Local U(1) invariance ⇒ A_μ.', 'Covariant derivative'),
      mc('transfer', 'Above the top-quark threshold, what would R become if the top (charge 2/3) were included?', [
        ['5', 'Correct: 11/3 + 3 × 4/9 = 5.'],
        ['3.67', 'That excludes the top.'],
        ['4', 'Each quark adds 3Q².'],
        ['6', 'Charges enter squared.'],
      ], 'R jumps at each quark threshold.', 'R ratio'),
      mc('interpretation', 'Measured R between 10 and 30 GeV is about 3.8, not 11/9 ≈ 1.2. What does this tell you?', [
        ['Quarks come in three colours, with small QCD corrections on top', 'Correct.'],
        ['Quarks have charge 1', 'Then R would be much larger.'],
        ['Muons are composite', 'The denominator is fine.'],
        ['There are no quarks', 'Then R would vanish.'],
      ], 'The factor 3 is colour; the extra few per cent is α_s/π.', 'R ratio'),
    ],
  },
  {
    id: 'qft-u5-5-1',
    title: 'Loops, Divergences and Regularisation',
    core: r`**Loops.** Beyond tree level, diagrams contain closed **loops**, whose momentum $k$ is not fixed by conservation and must be integrated over. Often the integral diverges at large $k$: in $\phi^4$ theory the one-loop correction to the four-point function behaves like $\int d^4k/k^4$, a logarithmic divergence.

**Power counting.** A diagram’s **superficial degree of divergence** $D$ is the power of $k$ in its loop integral. In $\phi^4$ theory in four dimensions,
$$D=4-E,$$
with $E$ the number of external lines: 2 (quadratic) for the propagator correction, 0 (logarithmic) for the four-point function, and convergent beyond. In QED, $D=4-\tfrac32F-B$ for $F$ external fermions and $B$ photons: the electron self-energy has $D=1$, the photon self-energy 2, the vertex 0.

**Mass dimensions.** In $d$ spacetime dimensions $[\phi]=(d-2)/2$ and $[\psi]=(d-1)/2$, so the coupling of $\phi^n$ has dimension $d-n(d-2)/2$:
- $\phi^4$: $4-d$, so 0 in four dimensions and 1 in three;
- $\phi^6$: $-2$ in four dimensions;
- the four-fermion Fermi constant $G_F$: $-2$.

Couplings of dimension $\ge0$ are **renormalisable**: only finitely many kinds of divergence appear, and each can be absorbed into a parameter of the Lagrangian. Negative dimension means new divergences at every order: the theory is an **effective theory**, valid below a scale like $1/\sqrt{G_F}\approx300$ GeV.

**Regularisation** makes integrals finite for a while:
- a **cutoff** $\Lambda$ on $|k|$, as in the Casimir sum (topic 2.1);
- **dimensional regularisation**: compute in $d=4-\epsilon$ dimensions, where divergences show up as poles $1/\epsilon$. It keeps gauge invariance.

**Renormalisation.** The bare mass and coupling in $\mathcal L$ are not what experiments measure. Writing them as measured values plus **counterterms**, chosen to cancel the divergences, makes every prediction finite and independent of the regulator. What remains depends on the scale at which the parameters are defined: topic 5.2.`,
    terms: [
      ['Loop diagram', 'A diagram with an undetermined internal momentum to integrate over.'],
      ['Superficial degree of divergence', 'D, the power of k in a loop integral; D ≥ 0 signals a divergence.'],
      ['Regularisation', 'A temporary modification, such as a cutoff or d = 4 − ε, that makes loop integrals finite.'],
      ['Renormalisable', 'A theory whose couplings have mass dimension ≥ 0, needing finitely many counterterms.'],
      ['Counterterm', 'A term added to the Lagrangian to cancel a divergence, fixed by a measurement.'],
    ],
    math: [
      [r`D=4-E\quad(\phi^4,\ d=4)`, 'Superficial degree of divergence.'],
      [r`D=4-\tfrac32F-B\quad(\text{QED})`, 'Power counting in QED.'],
      [r`[g_n]=d-\dfrac{n(d-2)}{2}`, 'Mass dimension of the φⁿ coupling.'],
    ],
    example: {
      title: 'Counting in QED',
      q: r`What is the superficial degree of divergence of the electron self-energy?`,
      a: r`$F=2$, $B=0$: $D=4-3-0=1$. Lorentz symmetry reduces the actual divergence to logarithmic.`,
    },
    pitfall: ['“Renormalisation hides infinities by subtracting them arbitrarily.”', 'The counterterms are fixed by measurements, and all other predictions follow; QED’s g − 2 shows how well this works.'],
    extension: ['Wilson’s view', 'Wilson read the cutoff as physical: integrating out short-distance modes changes the couplings smoothly, and renormalisable couplings are those that survive at long distances.'],
    checks: [
      { p: 'What is the superficial degree of divergence of the four-point function in φ⁴ theory in four dimensions?', hint: r`$D=4-E$.`, num: 0, tol: 0, why: '4 − 4 = 0: logarithmic.' },
      { p: 'What is the mass dimension of λ in φ⁴ theory in three dimensions?', hint: r`$4-d$.`, num: 1, tol: 0, why: 'd − 4(d − 2)/2 = 4 − d = 1.' },
    ],
    qs: [
      nq('application', 'What is the superficial degree of divergence of the propagator correction in φ⁴ theory in four dimensions?', 2, 0, r`$4-2=2$: quadratic.`, 'Superficial degree of divergence'),
      nq('application', 'What is the mass dimension of the φ⁶ coupling in four dimensions?', -2, 0, r`$4-6\times1=-2$.`, 'Renormalisable'),
      nq('application', 'What is D for the electron self-energy in QED?', 1, 0, r`$4-\tfrac32\times2-0=1$.`, 'Superficial degree of divergence'),
      mc('concept', 'What does regularisation do?', [
        ['It temporarily modifies the theory so loop integrals are finite, before renormalisation removes the dependence on that choice', 'Correct.'],
        ['It removes all loops', 'Loops remain.'],
        ['It sets the coupling to zero', 'The coupling is kept.'],
        ['It is the same as renormalisation', 'Regularisation comes first.'],
      ], 'Cutoffs and dimensional regularisation are the common choices.', 'Regularisation'),
      mc('transfer', 'The Fermi constant G_F has mass dimension −2. What does this imply?', [
        ['Fermi’s theory is non-renormalisable and must fail near 1/√G_F ≈ 300 GeV, where W exchange takes over', 'Correct.'],
        ['The weak force is renormalisable as written', 'Negative dimension means not.'],
        ['G_F must be zero', 'It is measured.'],
        ['The weak force is long-ranged', 'It is short-ranged.'],
      ], 'Non-renormalisable theories point to new physics at their scale.', 'Renormalisable'),
      mc('interpretation', 'A computed loop correction comes out proportional to ln(Λ/m), with Λ a cutoff. What should be done before comparing with experiment?', [
        ['Absorb the Λ-dependence into a renormalised coupling fixed by one measurement', 'Correct.'],
        ['Set Λ = m', 'That changes the physics.'],
        ['Discard the loop', 'Its finite part is measurable.'],
        ['Let Λ → ∞ and accept an infinite prediction', 'Renormalisation avoids that.'],
      ], 'Physical predictions are cutoff-independent once expressed in measured parameters.', 'Counterterm'),
    ],
  },
  {
    id: 'qft-u5-5-2',
    title: 'Running Couplings and the Renormalisation Group',
    core: r`**Scale dependence.** After renormalisation, a coupling must be defined at some momentum scale $Q$. Physics cannot depend on that choice, so the coupling changes with $Q$ in a definite way: the **renormalisation group equation**
$$Q\frac{d\alpha}{dQ}=\beta(\alpha).$$

**QED: screening.** Virtual electron–positron pairs screen a charge, so the effective charge grows at short distances. At one loop,
$$\frac{1}{\alpha(Q)}=\frac{1}{\alpha(0)}-\frac{2}{3\pi}\sum_f N_cQ_f^2\ln\frac{Q}{m_f}.$$
With only the three charged leptons, $1/\alpha$ falls from 137.04 to 132.2 at the Z mass; adding quarks brings it to the measured 128.9. The coupling grows without limit only at an absurdly high **Landau pole**, far beyond the Planck scale.

**QCD: asymptotic freedom.** Gluons carry colour themselves, and their loops anti-screen. At one loop
$$\frac{1}{\alpha_s(Q)}=\frac{1}{\alpha_s(M_Z)}+b_0\ln\frac{Q^2}{M_Z^2},\qquad b_0=\frac{33-2n_f}{12\pi}.$$
With $\alpha_s(M_Z)=0.118$ and $n_f=5$ ($b_0=0.610$):
- $\alpha_s$ falls to 0.100 at 318 GeV and 0.088 at 1 TeV;
- it grows to about 0.26 at 2 GeV, and one loop breaks down below about 1 GeV.

Quarks are almost free inside high-energy collisions (**asymptotic freedom**, Gross, Wilczek and Politzer, Nobel 2004) but bound into hadrons at low energy. The sign of $b_0$ stays positive only while $n_f\le16$; with six flavours, $b_0=0.557$.

**The renormalisation group in general.** Wilson’s picture (shared with statistical mechanics): look at a system at coarser and coarser scales and follow how its couplings flow. Couplings that grow are **relevant**, those that shrink **irrelevant**; fixed points of the flow describe critical phenomena and scale-invariant theories. The same mathematics explains universal critical exponents in magnets and fluids and the running of α_s.

**Grand unification.** Run the three Standard Model couplings up, and they approach each other near $10^{15}$–$10^{16}$ GeV, a hint that they may be facets of one force.`,
    terms: [
      ['Running coupling', 'A coupling whose effective value depends on the momentum scale Q.'],
      ['Beta function', 'β(α) = Q dα/dQ, which drives the running.'],
      ['Asymptotic freedom', 'A coupling that shrinks at high energy, as in QCD.'],
      ['Landau pole', 'The scale where a growing one-loop coupling would diverge.'],
      ['Renormalisation group', 'The flow of couplings as the scale of observation changes.'],
    ],
    math: [
      [r`\dfrac{1}{\alpha(Q)}=\dfrac{1}{\alpha(0)}-\dfrac{2}{3\pi}\sum_fN_cQ_f^2\ln\dfrac{Q}{m_f}`, 'One-loop QED running.'],
      [r`\dfrac{1}{\alpha_s(Q)}=\dfrac{1}{\alpha_s(M_Z)}+\dfrac{33-2n_f}{12\pi}\ln\dfrac{Q^2}{M_Z^2}`, 'One-loop QCD running.'],
      [r`Q\dfrac{d\alpha}{dQ}=\beta(\alpha)`, 'Renormalisation group equation.'],
    ],
    example: {
      title: 'α_s at 1 TeV',
      q: r`Run $\alpha_s=0.118$ from 91.19 GeV to 1 TeV at one loop with five flavours.`,
      a: r`$1/\alpha_s=8.475+0.610\times\ln(10^6/8315)=8.475+2.923=11.40$, so $\alpha_s\approx0.088$.`,
    },
    pitfall: ['“The fine-structure constant is exactly 1/137 at all energies.”', 'That is its long-distance value; at the Z mass it is about 1/129.'],
    extension: ['Lattice QCD', 'Where α_s is large, perturbation theory fails, and QCD is solved numerically on a spacetime lattice; it reproduces the proton mass to a few per cent.'],
    checks: [
      { p: 'Running α_s = 0.118 at M_Z = 91.19 GeV with n_f = 5 at one loop, what is α_s(1 TeV)? Four decimals.', hint: r`$1/\alpha_s=1/0.118+\tfrac{23}{12\pi}\ln(Q^2/M_Z^2)$.`, num: 0.0877, tol: 0.0001, why: '1/(8.4746 + 0.6101 × 4.7896) ≈ 0.0877.' },
      { p: 'Running 1/α from 137.036 to M_Z with only e, μ and τ loops at one loop, what is 1/α(M_Z)? One decimal.', hint: r`Subtract $\tfrac2{3\pi}\sum\ln(M_Z/m_\ell)$.`, num: 132.2, tol: 0.1, why: '137.036 − 0.2122 × (12.09 + 6.76 + 3.94) ≈ 132.2.' },
    ],
    qs: [
      nq('application', 'At what scale does one-loop α_s (0.118 at 91.19 GeV, n_f = 5) fall to 0.100, in GeV? Nearest GeV.', 318, 1, r`$\ln(Q^2/M_Z^2)=(10-8.4746)/0.6101=2.500$, so $Q=91.19e^{1.250}\approx318$ GeV.`, 'Running coupling'),
      nq('application', 'What is b₀ = (33 − 2n_f)/(12π) for six flavours? Three decimals.', 0.557, 0.001, r`$21/(12\pi)\approx0.557$.`, 'Beta function'),
      nq('application', 'What is the largest number of quark flavours for which QCD stays asymptotically free at one loop?', 16, 0, r`$33-2n_f>0$ needs $n_f\le16$.`, 'Asymptotic freedom'),
      mc('concept', 'Why does the QED coupling grow at short distances?', [
        ['Virtual pairs screen the bare charge, and probing closer sees less of the screening cloud', 'Correct.'],
        ['The electron’s charge physically changes', 'The bare charge is fixed; the effective one runs.'],
        ['Photons carry charge', 'They do not; that is why QED is not asymptotically free.'],
        ['Because of gravity', 'Gravity is irrelevant here.'],
      ], 'Screening makes 1/α decrease logarithmically with Q.', 'Running coupling'),
      mc('transfer', 'If QCD had 17 light quark flavours, how would α_s behave?', [
        ['It would grow at high energy, losing asymptotic freedom', 'Correct: b₀ < 0.'],
        ['Unchanged', 'The flavour count enters b₀.'],
        ['It would vanish', 'It runs, but does not vanish.'],
        ['It would stop running', 'Only for b₀ = 0.'],
      ], 'Quark loops screen; gluon loops anti-screen.', 'Asymptotic freedom'),
      mc('interpretation', 'Jets at the LHC look like nearly free quarks and gluons, yet no free quark has ever been seen. How do running couplings explain both?', [
        ['α_s is small at the high momentum transfers of the collision but large at the low scales of hadron formation', 'Correct.'],
        ['Quarks are free at all energies', 'Then free quarks would be seen.'],
        ['Jets are made of leptons', 'They are hadrons.'],
        ['α_s is constant', 'It runs strongly.'],
      ], 'Asymptotic freedom at high Q, confinement at low Q.', 'Asymptotic freedom'),
    ],
  },
];

import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Quantum Field Theory Units 1–3: classical fields, canonical
 * quantisation and Feynman diagrams. Natural units ħ = c = 1 with metric
 * (+, −, −, −). Conversions: ħc = 197.3269804 MeV fm, ħ = 6.582119569 ×
 * 10⁻²² MeV s, (ħc)² = 0.3893793721 GeV² mb. Masses (MeV): π± 139.57039,
 * μ 105.6583755, p 938.27209, e 0.51099895, W 80 369.2.
 */
export const qftA: NoteSpec[] = [
  {
    id: 'qft-u1-1-1',
    title: 'Lagrangian Field Theory and the Klein–Gordon Equation',
    core: r`**Why fields?** A relativistic quantum theory cannot keep a fixed number of particles: with enough energy, $E=mc^2$ lets new ones appear. Quantum field theory starts instead from **fields** $\phi(x)$ defined at every point of spacetime, whose quantised ripples are the particles.

**Natural units.** Set $\hbar=c=1$. Then mass, energy and momentum share one unit (usually MeV or GeV), and length and time are inverse energy. The bridge back is
$$\hbar c=197.327\ \text{MeV fm},$$
so $1\ \text{GeV}^{-1}=0.1973$ fm.

**The action.** A field theory is fixed by a Lagrangian density $\mathcal L(\phi,\partial_\mu\phi)$, with action $S=\int d^4x\,\mathcal L$. Requiring $\delta S=0$ gives the **Euler–Lagrange equation**
$$\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}-\frac{\partial\mathcal L}{\partial\phi}=0.$$

**The Klein–Gordon field.** The simplest Lorentz-invariant choice for a real scalar is
$$\mathcal L=\tfrac12\partial_\mu\phi\,\partial^\mu\phi-\tfrac12m^2\phi^2,$$
which gives the **Klein–Gordon equation** $(\partial_\mu\partial^\mu+m^2)\phi=0$. Plane waves $e^{-i(\omega t-\mathbf k\cdot\mathbf x)}$ solve it when
$$\omega^2=\mathbf k^2+m^2,$$
the relativistic energy–momentum relation. A proton with 1 GeV of momentum has $E=1.371$ GeV.

**Waves and particles.**
- The phase velocity $\omega/k$ exceeds 1, but the group velocity $d\omega/dk=k/\omega$ is always below 1. At $k=m$ it is $1/\sqrt2=0.707$.
- The mass sets a length, the **Compton wavelength** $1/m$: 1.414 fm for the charged pion and 386 fm for the electron. Fields of mass $m$ cannot carry influence much further than this (topic 2.3).

**Locality and Lorentz invariance.** Building $\mathcal L$ only from fields and first derivatives at one point, contracted into scalars, guarantees that the theory respects causality and relativity. Mass dimensions follow: in four dimensions $[\mathcal L]=4$, so $[\phi]=1$.`,
    terms: [
      ['Lagrangian density', 'ℒ(φ, ∂φ), whose spacetime integral is the action.'],
      ['Klein–Gordon equation', '(∂² + m²)φ = 0, the free equation of a relativistic scalar field.'],
      ['Natural units', 'ħ = c = 1, so energies and inverse lengths share units; ħc = 197.327 MeV fm.'],
      ['Compton wavelength', '1/m (ħ/mc), the length scale set by a particle’s mass.'],
      ['Dispersion relation', 'ω² = k² + m² for Klein–Gordon waves.'],
    ],
    math: [
      [r`\mathcal L=\tfrac12\partial_\mu\phi\,\partial^\mu\phi-\tfrac12m^2\phi^2`, 'Free real scalar field.'],
      [r`(\partial_\mu\partial^\mu+m^2)\phi=0`, 'Klein–Gordon equation.'],
      [r`\hbar c=197.327\ \text{MeV fm}`, 'Conversion between natural and ordinary units.'],
    ],
    example: {
      title: 'The pion’s reach',
      q: r`Find the Compton wavelength of the charged pion, $m=139.57$ MeV.`,
      a: r`$\hbar c/mc^2=197.327/139.57\approx1.414$ fm, about the range of the nuclear force.`,
    },
    pitfall: ['“The Klein–Gordon equation is a wave equation for a probability.”', 'Its conserved density is not positive-definite; it is a field equation whose quanta are particles and antiparticles.'],
    extension: ['Why not a one-particle theory?', 'Localising a particle to less than its Compton wavelength takes enough energy to create pairs, so a relativistic theory of a fixed number of particles breaks down at that scale.'],
    checks: [
      { p: 'What is the Compton wavelength of the charged pion (139.57 MeV), in fm? Three decimals.', hint: r`$\hbar c/m$.`, num: 1.414, tol: 0.001, why: '197.327/139.570 ≈ 1.414 fm.' },
      { p: 'What is the energy of a proton (938.27 MeV) with momentum 1 GeV, in GeV? Three decimals.', hint: r`$E=\sqrt{p^2+m^2}$.`, num: 1.371, tol: 0.001, why: '√(1 + 0.93827²) ≈ 1.371 GeV.' },
    ],
    qs: [
      nq('application', 'What is 1 GeV⁻¹ in fm? Four decimals.', 0.1973, 0.0001, r`$\hbar c=0.197327$ GeV fm.`, 'Natural units'),
      nq('application', 'What is the group velocity of a Klein–Gordon wave with k = m (in units of c)? Three decimals.', 0.707, 0.001, r`$k/\sqrt{k^2+m^2}=1/\sqrt2\approx0.707$.`, 'Dispersion relation'),
      nq('application', 'What is the electron’s Compton wavelength ħ/mc, in fm? Two decimals.', 386.16, 0.01, r`$197.327/0.511\approx386.16$ fm.`, 'Compton wavelength'),
      mc('concept', 'Why does relativistic quantum theory need fields rather than a fixed number of particles?', [
        ['Energy can turn into new particles, so particle number is not conserved', 'Correct.'],
        ['Fields are easier to measure', 'Measurement is not the reason.'],
        ['Particles cannot move faster than light', 'True, but that alone does not require fields.'],
        ['Fields have no mass', 'Fields can be massive.'],
      ], 'E = mc² lets particles appear and disappear, which a field theory describes naturally.', 'Lagrangian density'),
      mc('transfer', 'A scalar field’s mass is doubled. What happens to its Compton wavelength?', [
        ['It halves', 'Correct: 1/m.'],
        ['It doubles', 'Heavier means shorter.'],
        ['It quarters', 'The dependence is 1/m.'],
        ['It is unchanged', 'It depends on m.'],
      ], 'λ_C = ħ/mc.', 'Compton wavelength'),
      mc('interpretation', 'A Klein–Gordon wave has phase velocity 1.4c. Does this break relativity?', [
        ['No: signals and energy move at the group velocity k/ω, which is below c', 'Correct.'],
        ['Yes: nothing may exceed c', 'Phase velocity carries no information.'],
        ['Only if m = 0', 'For m = 0 both velocities equal c.'],
        ['Yes, so the equation must be wrong', 'The equation is consistent with relativity.'],
      ], 'v_φ v_g = 1 for Klein–Gordon waves.', 'Dispersion relation'),
    ],
  },
  {
    id: 'qft-u1-1-2',
    title: 'Symmetries and Noether’s Theorem',
    core: r`**Noether’s theorem.** Every continuous symmetry of the action gives a conserved current $j^\mu$ with $\partial_\mu j^\mu=0$, and hence a conserved charge $Q=\int d^3x\,j^0$.

**Spacetime translations** give the **energy–momentum tensor**
$$T^{\mu\nu}=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial^\nu\phi-g^{\mu\nu}\mathcal L.$$
For the Klein–Gordon field the energy density is
$$T^{00}=\tfrac12\dot\phi^2+\tfrac12(\nabla\phi)^2+\tfrac12m^2\phi^2,$$
and the momentum density is $T^{0i}=\dot\phi\,\partial^i\phi$ (up to sign conventions).

*Example.* For a wave $\phi=A\cos(\omega t-kx)$ the three terms average to $\tfrac14A^2(\omega^2+k^2+m^2)=\tfrac12A^2\omega^2$: 0.5 for $A=0.5$, $\omega=2$. The momentum density averages to $\tfrac12A^2\omega k$, so momentum over energy is $k/\omega$, the group velocity (0.8 for $k=1.6$, $m=1.2$).

**The Poincaré group** has 10 generators: 4 translations (energy and momentum), 3 rotations (angular momentum) and 3 boosts (motion of the centre of energy). So every relativistic field theory has 10 conserved quantities.

**Internal symmetries.** A complex scalar with $\mathcal L=\partial_\mu\phi^*\partial^\mu\phi-m^2|\phi|^2$ is unchanged by $\phi\to e^{i\alpha}\phi$. Its Noether current is
$$j^\mu=i(\phi^*\partial^\mu\phi-\phi\,\partial^\mu\phi^*).$$
For $\phi=Ae^{-i\omega t}$ the charge density is $2\omega|A|^2$. After quantisation this charge counts particles minus antiparticles: electric charge is the classic example.

**Larger groups.** $N$ complex fields rotated into each other by $U(N)$ have $N^2$ conserved currents, one per generator. Symmetries organise particles into families; for example, isospin groups protons and neutrons.

**When symmetry is hidden.** If the lowest-energy state is not symmetric, the symmetry is **spontaneously broken** and massless Goldstone bosons appear; pions are approximate examples.`,
    terms: [
      ['Noether current', 'The conserved current j^μ of a continuous symmetry, with ∂_μ j^μ = 0.'],
      ['Energy–momentum tensor', 'T^μν, the Noether current of spacetime translations.'],
      ['Poincaré group', 'Translations, rotations and boosts: 10 generators and 10 conserved quantities.'],
      ['U(1) symmetry', 'φ → e^(iα)φ, whose charge counts particles minus antiparticles.'],
      ['Spontaneous symmetry breaking', 'A symmetric theory with an asymmetric ground state.'],
    ],
    math: [
      [r`\partial_\mu j^\mu=0,\quad Q=\int d^3x\,j^0`, 'Conserved current and charge.'],
      [r`T^{00}=\tfrac12\dot\phi^2+\tfrac12(\nabla\phi)^2+\tfrac12m^2\phi^2`, 'Klein–Gordon energy density.'],
      [r`j^\mu=i(\phi^*\partial^\mu\phi-\phi\,\partial^\mu\phi^*)`, 'U(1) current of a complex scalar.'],
    ],
    example: {
      title: 'Energy in a wave',
      q: r`Find the average energy density of $\phi=0.5\cos(2t-1.6x)$ with $m=1.2$.`,
      a: r`$\omega^2=k^2+m^2=4$, so $\langle T^{00}\rangle=\tfrac14A^2(\omega^2+k^2+m^2)=\tfrac14\times0.25\times8=0.5$.`,
    },
    pitfall: ['“Every symmetry gives a conservation law.”', 'Noether’s theorem needs a continuous symmetry; discrete ones such as parity give selection rules instead.'],
    extension: ['Gauge symmetry', 'Making the U(1) phase depend on position forces a vector field to appear: the photon. All forces of the Standard Model arise this way.'],
    checks: [
      { p: 'What is the average energy density of φ = 0.5 cos(2t − 1.6x) with m = 1.2? Three decimals.', hint: r`$\tfrac12A^2\omega^2$.`, num: 0.5, tol: 0.001, why: '½ × 0.25 × 4 = 0.5.' },
      { p: 'For that wave, what is the ratio of average momentum density to average energy density? Two decimals.', hint: r`$k/\omega$.`, num: 0.8, tol: 0.01, why: '1.6/2 = 0.8, the group velocity.' },
    ],
    qs: [
      nq('application', 'What is the U(1) charge of φ = Ae^(−iωt) with ω = 3 and |A|² = 0.5 in a volume of 2?', 6, 0.01, r`$Q=2\omega|A|^2V=2\times3\times0.5\times2=6$.`, 'U(1) symmetry'),
      nq('application', 'How many conserved quantities does Poincaré symmetry give?', 10, 0, r`4 translations + 3 rotations + 3 boosts.`, 'Poincaré group'),
      nq('application', 'How many Noether currents do 3 complex scalars with U(3) symmetry have?', 9, 0, r`One per generator: $N^2=9$.`, 'Noether current'),
      mc('concept', 'Which symmetry gives conservation of energy?', [
        ['Invariance under translations in time', 'Correct.'],
        ['Invariance under rotations', 'That gives angular momentum.'],
        ['Invariance under phase changes', 'That gives a charge.'],
        ['Invariance under parity', 'Parity is discrete.'],
      ], 'The time component of T^μν is the energy density.', 'Energy–momentum tensor'),
      mc('transfer', 'A real scalar field is used instead of a complex one. What happens to the U(1) charge?', [
        ['There is none: a real field has no phase to rotate, so its particles are their own antiparticles', 'Correct.'],
        ['It doubles', 'There is no symmetry to give a charge.'],
        ['It becomes negative', 'It does not exist.'],
        ['It becomes the energy', 'Energy comes from time translation.'],
      ], 'Charged particles need complex fields.', 'U(1) symmetry'),
      mc('interpretation', 'An experiment finds a quantity that is conserved in every reaction. What does Noether’s theorem suggest?', [
        ['There is a continuous symmetry of the underlying action', 'Correct.'],
        ['The quantity must be energy', 'Many quantities are conserved.'],
        ['The theory has no symmetries', 'Conservation signals symmetry.'],
        ['The quantity must be discrete', 'Charges are often quantised, but that is separate.'],
      ], 'Conservation laws and continuous symmetries come in pairs.', 'Noether current'),
    ],
  },
  {
    id: 'qft-u2-2-1',
    title: 'The Free Scalar Field as Oscillators',
    core: r`**Modes.** Fourier-transform a free field in a box: each momentum $\mathbf p$ evolves independently as a harmonic oscillator of frequency $\omega_p=\sqrt{\mathbf p^2+m^2}$. A box of side $L$ allows $\mathbf p=2\pi\mathbf n/L$, so the number of modes with $|\mathbf p|<K$ is about $VK^3/6\pi^2$: 16.9 for a 10 fm cube and $K=1$ fm⁻¹.

**Quantisation.** Impose $[\phi(\mathbf x),\pi(\mathbf y)]=i\delta^3(\mathbf x-\mathbf y)$, with $\pi=\dot\phi$. Then
$$\phi(\mathbf x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2\omega_p}}\left(a_{\mathbf p}e^{i\mathbf p\cdot\mathbf x}+a_{\mathbf p}^\dagger e^{-i\mathbf p\cdot\mathbf x}\right),$$
with $[a_{\mathbf p},a_{\mathbf q}^\dagger]=(2\pi)^3\delta^3(\mathbf p-\mathbf q)$: one ladder pair per mode, exactly as in quantum mechanics. The norm of $(a^\dagger)^3|0\rangle$ squared is $3!=6$.

**The Hamiltonian.**
$$H=\int\frac{d^3p}{(2\pi)^3}\,\omega_p\left(a_{\mathbf p}^\dagger a_{\mathbf p}+\tfrac12[a_{\mathbf p},a_{\mathbf p}^\dagger]\right).$$
The second term is a **zero-point energy** $\tfrac12\omega_p$ for every mode, which sums to infinity. Only energy differences are measured, so we drop it by **normal ordering**: $H=\int\omega_pa^\dagger a$.

**But it can be seen.** Put two conducting plates a distance $a$ apart. The allowed modes between them change, and the zero-point energy changes with $a$. Subtracting the infinite part that does not depend on $a$ leaves a finite, attractive **Casimir energy**. For the electromagnetic field:
$$\frac{E}{A}=-\frac{\pi^2\hbar c}{720a^3},\qquad P=-\frac{\pi^2\hbar c}{240a^4}.$$
At $a=1$ μm the pressure is 1.30 mPa and the energy 0.433 nJ/m². The attraction was measured to a few per cent by Lamoreaux in 1997.

**A one-dimensional toy.** A massless scalar between two points a distance $a$ apart has modes $\omega_n=n\pi/a$. Cutting off high frequencies with $e^{-\omega/\Lambda}$ gives
$$E=\frac{a\Lambda^2}{2\pi}-\frac{\pi}{24a}+O(\Lambda^{-2}).$$
The divergent piece grows with $a$ like an energy density and is absorbed into the vacuum’s energy; the finite piece $-\pi/24a$ (−0.1309 for $a=1$) does not depend on the cutoff. The Casimir practical computes this sum.`,
    terms: [
      ['Creation operator', 'a†_p, which adds one quantum of momentum p; [a, a†] = 1 per mode.'],
      ['Zero-point energy', 'The ½ω of each mode in its ground state.'],
      ['Normal ordering', 'Writing all a† to the left of all a, which removes the zero-point constant.'],
      ['Casimir effect', 'The force between plates from the change of zero-point energy with their separation.'],
      ['Mode counting', 'About VK³/6π² momentum modes below |p| = K in volume V.'],
    ],
    math: [
      [r`\phi(\mathbf x)=\int\frac{d^3p}{(2\pi)^3}\frac{a_{\mathbf p}e^{i\mathbf p\cdot\mathbf x}+a_{\mathbf p}^\dagger e^{-i\mathbf p\cdot\mathbf x}}{\sqrt{2\omega_p}}`, 'Mode expansion.'],
      [r`P=-\dfrac{\pi^2\hbar c}{240a^4}`, 'Casimir pressure between perfect plates.'],
      [r`E_{1D}=\dfrac{a\Lambda^2}{2\pi}-\dfrac{\pi}{24a}`, 'Regulated zero-point energy of a 1D cavity.'],
    ],
    example: {
      title: 'The Casimir pressure',
      q: r`Find the Casimir pressure between plates 1 μm apart.`,
      a: r`$\pi^2\times3.1615\times10^{-26}\ \text{J m}/(240\times10^{-24}\ \text{m}^4)\approx1.30\times10^{-3}$ Pa.`,
    },
    pitfall: ['“Normal ordering proves the vacuum energy is zero.”', 'It only removes a constant we cannot measure directly; changes in it, as in the Casimir effect, are real.'],
    extension: ['The cosmological constant', 'Gravity does respond to absolute energy. A naive cutoff sum of zero-point energies overshoots the measured dark energy by a huge factor, a famous unsolved problem.'],
    checks: [
      { p: 'About how many momentum modes with |p| < 1 fm⁻¹ fit in a cube of side 10 fm? Two decimals.', hint: r`$VK^3/6\pi^2$.`, num: 16.89, tol: 0.01, why: '1000/(6π²) ≈ 16.89.' },
      { p: 'What is the Casimir pressure between plates 1 μm apart, in mPa? Two decimals.', hint: r`$\pi^2\hbar c/240a^4$.`, num: 1.3, tol: 0.01, why: 'π² × 3.1615 × 10⁻²⁶/240 ≈ 1.30 × 10⁻²⁷ Pa m⁴.' },
    ],
    qs: [
      nq('application', 'What is the magnitude of the Casimir energy per area at a = 1 μm, in nJ/m²? Three decimals.', 0.433, 0.001, r`$\pi^2\hbar c/720a^3\approx4.33\times10^{-10}$ J/m².`, 'Casimir effect'),
      nq('application', 'What is the finite Casimir energy −π/24a of the 1D cavity with a = 1 (natural units)? Four decimals.', -0.1309, 0.0001, r`$-\pi/24\approx-0.1309$.`, 'Zero-point energy'),
      nq('application', 'What is the squared norm of (a†)³|0⟩?', 6, 0, r`$a^\dagger|n\rangle=\sqrt{n+1}|n+1\rangle$, so $1\times2\times3=6$.`, 'Creation operator'),
      mc('concept', 'Why does each momentum mode of a free field behave as a harmonic oscillator?', [
        ['The Klein–Gordon equation is linear, so Fourier modes decouple and each obeys φ̈ = −ω²φ', 'Correct.'],
        ['Fields are made of springs', 'That is an analogy.'],
        ['Because of the uncertainty principle', 'That does not decouple the modes.'],
        ['Only massless fields behave so', 'Massive fields do too.'],
      ], 'Free means quadratic, and quadratic means oscillators.', 'Creation operator'),
      mc('transfer', 'Plates 1 μm apart are moved to 2 μm. What happens to the Casimir pressure?', [
        ['It falls 16-fold', 'Correct: P ∝ a⁻⁴.'],
        ['It halves', 'The power is 4.'],
        ['It falls 8-fold', 'That is the energy per area.'],
        ['It doubles', 'It weakens with distance.'],
      ], 'P = −π²ħc/240a⁴.', 'Casimir effect'),
      mc('interpretation', 'In the regulated 1D sum, the cutoff-dependent piece is proportional to a. Why may it be discarded?', [
        ['It is an energy density times length, the same per unit length inside and outside, so it exerts no force on the walls', 'Correct.'],
        ['It is small', 'It grows without limit with Λ.'],
        ['It is negative', 'It is positive.'],
        ['Cutoffs are always wrong', 'The finite part does not depend on the cutoff.'],
      ], 'Only the a-dependence not shared with the outside gives a force.', 'Zero-point energy'),
    ],
  },
  {
    id: 'qft-u2-2-2',
    title: 'Particles and Fock Space',
    core: r`**One particle.** The state $a_{\mathbf p}^\dagger|0\rangle$ has energy $\omega_p$ and momentum $\mathbf p$: it is a **particle**. Its energy obeys $E^2=\mathbf p^2+m^2$, so the field’s mass parameter is the particle’s mass.

**Many particles.** Applying several creation operators gives states of many particles, $a_{\mathbf p}^\dagger a_{\mathbf q}^\dagger|0\rangle$, with energy $\omega_p+\omega_q$: 2.25 for $p=0.75$ and $q=0$ with $m=1$. The space spanned by all such states, with any number of particles, is **Fock space**.

**Bosons.** The operators commute, so $a_{\mathbf p}^\dagger a_{\mathbf q}^\dagger|0\rangle=a_{\mathbf q}^\dagger a_{\mathbf p}^\dagger|0\rangle$: the state is symmetric under exchange, and any number of particles can share one mode. These are **bosons**. Placing $N$ identical bosons in $M$ modes can be done in
$$\binom{N+M-1}{N}$$
ways: 20 ways for 3 bosons in 4 modes. Distinguishable particles would have $4^3=64$.

**Occupation numbers.** A Fock state is fully described by how many quanta $n_{\mathbf p}$ sit in each mode. The number operator $N=\int a^\dagger a$ counts them, and commutes with the free Hamiltonian: free particles are never created or destroyed.

**Thermal fields.** In equilibrium at temperature $T$ each mode has mean occupation
$$\bar n=\frac{1}{e^{\omega/T}-1},$$
0.582 when $\omega=T$. The cosmic microwave background ($T=2.7255$ K) has $\bar n=0.064$ at 160 GHz. Summing $\omega\bar n$ over modes gives Planck’s law: blackbody radiation is a thermal state of the photon field.

**Antiparticles.** A complex scalar needs two sets of operators, $a$ and $b$: its particles and **antiparticles**, with opposite U(1) charge (topic 1.2) and the same mass.`,
    terms: [
      ['Fock space', 'The space of states with any number of particles, built by creation operators on |0⟩.'],
      ['Occupation number', 'n_p, the number of quanta in mode p.'],
      ['Boson', 'A particle whose states are symmetric under exchange; any number can share a mode.'],
      ['Bose–Einstein occupation', 'n̄ = 1/(e^(ω/T) − 1), the thermal mean occupation of a mode.'],
      ['Antiparticle', 'The quantum of the conjugate field, with opposite charge and equal mass.'],
    ],
    math: [
      [r`a_{\mathbf p}^\dagger a_{\mathbf q}^\dagger|0\rangle,\quad E=\omega_p+\omega_q`, 'Two-particle state.'],
      [r`\binom{N+M-1}{N}`, 'Ways to place N identical bosons in M modes.'],
      [r`\bar n=\dfrac{1}{e^{\omega/T}-1}`, 'Thermal occupation of a bosonic mode.'],
    ],
    example: {
      title: 'Counting boson states',
      q: r`How many states hold 3 identical bosons in 4 modes?`,
      a: r`$\binom{6}{3}=20$; distinguishable particles would give $4^3=64$.`,
    },
    pitfall: ['“A two-particle state lists which particle is in which mode.”', 'Identical quanta have no labels; a Fock state only says how many sit in each mode.'],
    extension: ['Lasers', 'Stimulated emission into an already-occupied mode is enhanced by n + 1, a direct consequence of bosonic creation operators; a laser builds a huge occupation in one mode.'],
    checks: [
      { p: 'What is the thermal occupation of a mode with ω = T? Three decimals.', hint: r`$1/(e-1)$.`, num: 0.582, tol: 0.001, why: '1/(2.71828 − 1) ≈ 0.582.' },
      { p: 'How many states hold 3 identical bosons in 4 modes?', hint: r`$\binom{N+M-1}{N}$.`, num: 20, tol: 0, why: 'C(6, 3) = 20.' },
    ],
    qs: [
      nq('application', 'How many states hold 3 identical fermions in 4 modes (at most one per mode)?', 4, 0, r`$\binom43=4$.`, 'Occupation number'),
      nq('application', 'What is the photon occupation of the cosmic microwave background (T = 2.7255 K) at 160 GHz? Four decimals.', 0.0636, 0.0001, r`$x=h\nu/k_BT=2.817$, $1/(e^x-1)\approx0.0636$.`, 'Bose–Einstein occupation'),
      nq('application', 'In units where m = 1, what is the energy of the state a†_p a†_q|0⟩ with |p| = 0.75 and q = 0? Two decimals.', 2.25, 0.01, r`$\sqrt{0.5625+1}+1=1.25+1=2.25$.`, 'Fock space'),
      mc('concept', 'Why can any number of bosons occupy the same mode?', [
        ['Their creation operators commute, so applying a† repeatedly to one mode gives non-zero states', 'Correct.'],
        ['Bosons have no mass', 'Many bosons are massive.'],
        ['Bosons are always virtual', 'They are real particles.'],
        ['Because they are fermions', 'Fermions cannot share a mode.'],
      ], '[a, a†] = 1 allows (a†)ⁿ|0⟩ ≠ 0.', 'Boson'),
      mc('transfer', 'A mode’s frequency is much smaller than the temperature. What is its thermal occupation roughly?', [
        ['About T/ω, much greater than 1', 'Correct: the classical, equipartition limit.'],
        ['Nearly 0', 'That holds when ω ≫ T.'],
        ['Exactly 1', 'Occupation is not capped for bosons.'],
        ['½', 'That is the zero-point term, not the occupation.'],
      ], '1/(e^x − 1) ≈ 1/x for small x.', 'Bose–Einstein occupation'),
      mc('interpretation', 'The free number operator commutes with the free Hamiltonian. What does this say about free fields?', [
        ['Free particles are never created or destroyed; changing particle number needs interactions', 'Correct.'],
        ['There are no particles', 'There are, with definite numbers.'],
        ['All particles are at rest', 'They can have any momentum.'],
        ['Particle number is infinite', 'It is a conserved finite number for each state.'],
      ], 'Scattering and decay come from interaction terms (unit 3).', 'Occupation number'),
    ],
  },
  {
    id: 'qft-u2-2-3',
    title: 'Causality and the Propagator',
    core: r`**Causality.** Measurements at spacelike-separated points must not influence each other. For the free scalar field the commutator $[\phi(x),\phi(y)]$ vanishes whenever $(x-y)^2<0$, although the amplitude $\langle0|\phi(x)\phi(y)|0\rangle$ for a particle to travel there does not: outside the light cone it falls off as $e^{-mr}$ (to 0.050 at $r=3/m$). The commutator vanishes because a particle going from $x$ to $y$ cancels an antiparticle going from $y$ to $x$. This is why relativistic quantum theory needs antiparticles.

**The Feynman propagator.**
$$\Delta_F(x-y)=\langle0|T\phi(x)\phi(y)|0\rangle=\int\frac{d^4p}{(2\pi)^4}\frac{i\,e^{-ip\cdot(x-y)}}{p^2-m^2+i\epsilon}.$$
The time ordering $T$ puts the later field on the left. The $i\epsilon$ tells us how to go round the poles at $p^0=\pm\omega_p$: positive energy propagates forward in time, negative energy backward, as antiparticles. In momentum space a **virtual particle** of four-momentum $p$ contributes $i/(p^2-m^2)$, largest near the **mass shell** $p^2=m^2$.

**Forces from exchange.** Exchanging a virtual particle of mass $m$ between two static sources gives the **Yukawa potential**
$$V(r)=-\frac{g^2}{4\pi}\frac{e^{-mr}}{r}.$$
Its range is the Compton wavelength $1/m$:
- pion exchange (1.414 fm) binds nucleons; at 2 fm the potential is 0.243 of a Coulomb-like $1/r$, and at 6.51 fm only 1 %;
- W exchange ($2.46\times10^{-3}$ fm) makes the weak force short-ranged;
- the massless photon gives the infinite-range Coulomb law.

In the static limit the propagator $1/(\mathbf q^2+m^2)$ is the Fourier transform of $e^{-mr}/4\pi r$: at $\mathbf q=0$ it is twice its value at $|\mathbf q|=m$.

**Green’s functions.** $\Delta_F$ is a Green’s function of the Klein–Gordon operator: $(\partial^2+m^2)\Delta_F=-i\delta^4(x-y)$. Propagators are the lines of Feynman diagrams (unit 3).`,
    terms: [
      ['Microcausality', '[φ(x), φ(y)] = 0 for spacelike separation.'],
      ['Feynman propagator', 'Δ_F = ⟨0|Tφ(x)φ(y)|0⟩, with momentum-space form i/(p² − m² + iε).'],
      ['Virtual particle', 'An internal line of four-momentum p with p² ≠ m².'],
      ['Yukawa potential', 'V = −(g²/4π)e^(−mr)/r, the force from exchanging a mass-m particle.'],
      ['Mass shell', 'p² = m², where the propagator has its pole.'],
    ],
    math: [
      [r`\Delta_F(p)=\dfrac{i}{p^2-m^2+i\epsilon}`, 'Feynman propagator in momentum space.'],
      [r`V(r)=-\dfrac{g^2}{4\pi}\dfrac{e^{-mr}}{r}`, 'Yukawa potential.'],
      [r`(\partial^2+m^2)\Delta_F=-i\delta^4(x-y)`, 'Propagator as Green’s function.'],
    ],
    example: {
      title: 'The reach of pion exchange',
      q: r`How strong is the pion-exchange potential at 2 fm compared with a pure $1/r$ potential of the same coupling?`,
      a: r`$e^{-mr}=e^{-2/1.414}\approx0.243$.`,
    },
    pitfall: ['“The particle amplitude vanishing outside the light cone is what keeps QFT causal.”', 'That amplitude is non-zero; it is the commutator that vanishes, thanks to antiparticles.'],
    extension: ['Yukawa’s prediction', 'In 1935 Yukawa predicted a particle of about 100–200 MeV from the 1–2 fm range of the nuclear force; the pion was found in 1947.'],
    checks: [
      { p: 'What fraction of a Coulomb-like 1/r potential is the pion-exchange potential at r = 2 fm? Four decimals.', hint: r`$e^{-r/\lambda_C}$ with $\lambda_C=1.4138$ fm.`, num: 0.243, tol: 0.0001, why: 'e^(−1.4146) ≈ 0.2430.' },
      { p: 'By what factor e^(−mr) has the vacuum amplitude fallen at r = 3/m outside the light cone? Four decimals.', hint: r`$e^{-3}$.`, num: 0.0498, tol: 0.0001, why: 'e^(−3) ≈ 0.0498.' },
    ],
    qs: [
      nq('application', 'What is the range of W exchange (m_W = 80.37 GeV), in units of 10⁻³ fm? Two decimals.', 2.46, 0.01, r`$197.327/80\,369\approx2.455\times10^{-3}$ fm.`, 'Yukawa potential'),
      nq('application', 'What is the ratio of the static propagator 1/(q² + m²) at q = 0 to its value at |q| = m? Two decimals.', 2, 0.01, r`$(m^2+m^2)/m^2=2$.`, 'Feynman propagator'),
      nq('application', 'At what distance is the pion-exchange potential 1 % of a 1/r potential, in fm? Two decimals.', 6.51, 0.01, r`$r=\lambda_C\ln100=1.4138\times4.605\approx6.51$ fm.`, 'Yukawa potential'),
      mc('concept', 'Why does relativistic causality require antiparticles?', [
        ['The commutator vanishes outside the light cone only because particle and antiparticle amplitudes cancel', 'Correct.'],
        ['Antiparticles travel faster than light', 'Nothing does.'],
        ['Antiparticles have negative mass', 'Their mass is positive.'],
        ['Causality does not need them', 'In QFT it does.'],
      ], 'Particle from x to y cancels antiparticle from y to x.', 'Microcausality'),
      mc('transfer', 'The exchanged particle’s mass is doubled. What happens to the range of the force?', [
        ['It halves', 'Correct: range = 1/m.'],
        ['It doubles', 'Heavier mediators reach less far.'],
        ['It quarters', 'Range goes as 1/m.'],
        ['It is unchanged', 'Range depends on m.'],
      ], 'V ∝ e^(−mr)/r.', 'Yukawa potential'),
      mc('interpretation', 'The weak force looks feeble at low energy although its coupling is similar to electromagnetism’s. Why?', [
        ['Its heavy W and Z propagators 1/(q² − M²) are tiny when q² ≪ M²', 'Correct.'],
        ['Its coupling is zero', 'It is comparable to e.'],
        ['It only acts on neutrinos', 'It acts on all fermions.'],
        ['The W is massless', 'It is very heavy.'],
      ], 'At low q², the propagator gives ≈ 1/M², suppressing the amplitude.', 'Virtual particle'),
    ],
  },
  {
    id: 'qft-u3-3-1',
    title: 'The Interaction Picture and the S-Matrix',
    core: r`**Interactions.** Add a term to the free Lagrangian, such as $\mathcal L_{\text{int}}=-\frac{\lambda}{4!}\phi^4$. Now particles scatter, and the field equation is nonlinear. We expand in powers of the small coupling.

**The interaction picture.** Split $H=H_0+H_I$. Operators evolve with $H_0$, so they are still free fields; states evolve with $H_I$.

**The S-matrix.** The amplitude to go from an initial state long before to a final state long after is $\langle f|S|i\rangle$, with **Dyson’s formula**
$$S=T\exp\left(-i\int d^4x\,\mathcal H_I(x)\right)=1-i\int d^4x\,\mathcal H_I+\frac{(-i)^2}{2!}\int\!\!\int T\mathcal H_I\mathcal H_I+\cdots$$
The $n$-th term carries $\lambda^n$, so when $\lambda$ is small, a few terms suffice.

**Wick’s theorem.** Every term reduces to vacuum expectation values of time-ordered products of free fields. Wick’s theorem says each one equals the sum over all ways of pairing the fields, each pair giving a propagator. The number of complete pairings of $2n$ fields is
$$(2n-1)!!=1\times3\times5\times\cdots\times(2n-1):$$
- 3 for 4 fields;
- 15 for 6 fields;
- 105 for 8 fields;
- 945 for 10 fields.

**Counting contractions.** In $\langle0|T\phi(x)^4\phi(y)^4|0\rangle$, the 105 pairings include $4!=24$ that join each $\phi(x)$ to a $\phi(y)$. In $\langle0|T\phi(x_1)\phi(x_2)\phi(y)^4|0\rangle$, the external fields attach to the vertex in $4\times3=12$ ways, with the remaining two $\phi(y)$ joined to each other: a connected diagram. The other 3 pairings leave a disconnected vacuum bubble.

**The LSZ connection.** Scattering amplitudes come from these correlation functions with the external propagators removed and the particles put on shell. Each pairing pattern is drawn as a diagram: the subject of topic 3.2.

**Asymptotic series.** The number of diagrams grows like $n!$, so perturbation series in QFT usually diverge, even when each term is small. They are asymptotic: adding terms helps up to an optimal order and then hurts. The zero-dimensional practical shows this exactly.`,
    terms: [
      ['Interaction picture', 'States evolve with H_I and operators with H₀, so fields stay free.'],
      ['S-matrix', 'The operator taking states in the far past to states in the far future.'],
      ['Dyson’s formula', 'S = T exp(−i∫ℋ_I d⁴x), expanded in powers of the coupling.'],
      ['Wick’s theorem', 'A time-ordered product of free fields equals the sum of all pairings into propagators.'],
      ['Asymptotic series', 'A series that approximates well when truncated early but diverges if continued.'],
    ],
    math: [
      [r`S=T\exp\!\left(-i\int d^4x\,\mathcal H_I\right)`, 'Dyson’s formula.'],
      [r`(2n-1)!!`, 'Number of complete pairings of 2n fields.'],
      [r`\langle0|T\phi_1\phi_2\phi_3\phi_4|0\rangle=\Delta_{12}\Delta_{34}+\Delta_{13}\Delta_{24}+\Delta_{14}\Delta_{23}`, 'Wick’s theorem for four fields.'],
    ],
    example: {
      title: 'Six fields',
      q: r`How many terms does Wick’s theorem give for $\langle0|T\phi_1\cdots\phi_6|0\rangle$?`,
      a: r`$\phi_1$ can pair with 5 others, then 3 choices remain, then 1: $5\times3\times1=15$.`,
    },
    pitfall: ['“A small coupling makes the perturbation series converge.”', 'The number of diagrams grows factorially, so the series is usually only asymptotic.'],
    extension: ['Dyson’s argument', 'Dyson noted that QED with negative α would be unstable, so the series in α cannot converge around α = 0.'],
    checks: [
      { p: 'How many complete Wick pairings do 6 fields have?', hint: r`$5\times3\times1$.`, num: 15, tol: 0, why: '5!! = 15.' },
      { p: 'How many complete Wick pairings do 8 fields have?', hint: r`$7!!$.`, num: 105, tol: 0, why: '7 × 5 × 3 × 1 = 105.' },
    ],
    qs: [
      nq('application', 'How many complete Wick pairings do 10 fields have?', 945, 0, r`$9!!=945$.`, 'Wick’s theorem'),
      nq('application', 'In ⟨0|Tφ(x)⁴φ(y)⁴|0⟩, how many pairings join every φ(x) to a φ(y)?', 24, 0, r`$4!=24$.`, 'Wick’s theorem'),
      nq('application', 'In ⟨0|Tφ(x₁)φ(x₂)φ(y)⁴|0⟩, how many pairings join both external fields to the vertex?', 12, 0, r`$4\times3=12$, the remaining two $\phi(y)$ pair with each other.`, 'Wick’s theorem'),
      mc('concept', 'Why do fields in the interaction picture remain free fields?', [
        ['Operators evolve with the free Hamiltonian H₀; the interaction acts on the states', 'Correct.'],
        ['The interaction is zero', 'It is not.'],
        ['Because of normal ordering', 'Normal ordering concerns constants.'],
        ['Only at t = 0', 'They are free at all times in this picture.'],
      ], 'This lets every term be computed from free propagators.', 'Interaction picture'),
      mc('transfer', 'A term of order λ³ in Dyson’s series is computed. How many vertices do its diagrams have?', [
        ['Three', 'Correct: one per power of the coupling.'],
        ['Six', 'The order counts vertices.'],
        ['One', 'That is first order.'],
        ['It depends on the external particles only', 'The order fixes the vertex count.'],
      ], 'Each ℋ_I factor is a vertex.', 'Dyson’s formula'),
      mc('interpretation', 'Adding more terms of a perturbation series first improves and then worsens agreement with an exact answer. What does this show?', [
        ['The series is asymptotic: it should be truncated near its smallest term', 'Correct.'],
        ['The exact answer is wrong', 'Exact answers are not affected.'],
        ['The coupling is zero', 'Then there would be no corrections.'],
        ['The computer made rounding errors', 'The behaviour is mathematical.'],
      ], 'Factorial growth of diagram numbers eventually beats λⁿ.', 'Asymptotic series'),
    ],
  },
  {
    id: 'qft-u3-3-2',
    title: 'Feynman Rules',
    core: r`**From pairings to pictures.** Each term of Wick’s expansion is a **Feynman diagram**: vertices for interaction terms, lines for propagators. The **Feynman rules** turn a diagram into an amplitude $i\mathcal M$ directly. For $\phi^4$ theory in momentum space:
1. each vertex gives $-i\lambda$;
2. each internal line of momentum $p$ gives $\dfrac{i}{p^2-m^2+i\epsilon}$;
3. four-momentum is conserved at each vertex, and each undetermined loop momentum is integrated with $\int d^4k/(2\pi)^4$;
4. divide by the diagram’s **symmetry factor**.

At lowest order, two-particle scattering in $\phi^4$ is a single vertex: $i\mathcal M=-i\lambda$.

**Symmetry factors.** The $1/4!$ in $\lambda\phi^4/4!$ cancels the ways of attaching lines to a vertex, unless the diagram itself has symmetries:
- the one-loop correction to the propagator (a tadpole loop) has factor 2: 12 of the $4!=24$ attachments give it;
- the figure-eight vacuum bubble has factor 8: 3 pairings of the 4 fields at one vertex, and $24/3=8$.

**Mandelstam variables.** For $1+2\to3+4$,
$$s=(p_1+p_2)^2,\quad t=(p_1-p_3)^2,\quad u=(p_1-p_4)^2,\qquad s+t+u=\textstyle\sum m_i^2.$$
- $\sqrt s$ is the total centre-of-mass energy: two 45.6 GeV beams give $s=8317$ GeV², right at the Z mass.
- For elastic scattering of equal masses with momentum $p$, $t=-2p^2(1-\cos\theta)$: $-1$ GeV² at $p=1$ GeV and 60°.
- For elastic $\pi\pi$ scattering, $s+t+u=4m_\pi^2=0.0779$ GeV².

**Channels.** Exchange diagrams are named by the variable flowing through the propagator. In $e^+e^-\to\mu^+\mu^-$ the photon carries $s$ (an **s-channel** annihilation); in $e^-\mu^-\to e^-\mu^-$ it carries $t$. A propagator $1/(s-M^2)$ makes a **resonance** peak when $\sqrt s\approx M$.

**Fermions and photons** bring their own rules (unit 4): spinors on external fermion lines, $-ie\gamma^\mu$ at each vertex, $-ig_{\mu\nu}/q^2$ for photon lines and a minus sign for each closed fermion loop.`,
    terms: [
      ['Feynman diagram', 'A picture of one term in the perturbative expansion, with vertices and propagator lines.'],
      ['Feynman rules', 'The factors each vertex, line and loop contributes to iℳ.'],
      ['Symmetry factor', 'The number of symmetries of a diagram, dividing its amplitude.'],
      ['Mandelstam variables', 's, t and u, the Lorentz invariants of 2 → 2 scattering.'],
      ['s-channel', 'An exchange in which the propagator carries the total four-momentum √s.'],
    ],
    math: [
      [r`i\mathcal M=-i\lambda`, 'Tree-level 2 → 2 amplitude in φ⁴ theory.'],
      [r`s+t+u=\textstyle\sum_i m_i^2`, 'Mandelstam identity.'],
      [r`t=-2p^2(1-\cos\theta)`, 'Momentum transfer in equal-mass elastic scattering.'],
    ],
    example: {
      title: 'A symmetry factor by counting',
      q: r`Find the symmetry factor of the figure-eight vacuum diagram in $\phi^4$ theory.`,
      a: r`The four fields at one vertex pair up in 3 ways, all giving the figure eight. With the $1/4!$: $3/24=1/8$, so the symmetry factor is 8.`,
    },
    pitfall: ['“t is a time.”', 't is the squared four-momentum transfer, usually negative in scattering.'],
    extension: ['Crossing', 'The same function ℳ(s, t, u) describes e⁻μ⁻ → e⁻μ⁻ and e⁺e⁻ → μ⁺μ⁻, with the roles of s and t swapped.'],
    checks: [
      { p: 'Two equal-mass particles scatter elastically with p = 1 GeV in the centre-of-mass frame at 60°. What is t, in GeV²?', hint: r`$-2p^2(1-\cos\theta)$.`, num: -1, tol: 0.001, why: '−2 × 1 × (1 − 0.5) = −1 GeV².' },
      { p: 'What is s for head-on beams of 45.6 GeV each, in GeV²? Nearest integer.', hint: r`$s=(2E)^2$ for massless beams.`, num: 8317, tol: 1, why: '91.2² ≈ 8317 GeV².' },
    ],
    qs: [
      nq('application', 'What is s + t + u for elastic π⁺π⁺ scattering (m = 0.13957 GeV), in GeV²? Four decimals.', 0.0779, 0.0001, r`$4m^2=4\times0.019480\approx0.0779$.`, 'Mandelstam variables'),
      nq('application', 'What is the symmetry factor of the figure-eight vacuum diagram in φ⁴ theory?', 8, 0, r`$4!/3=8$.`, 'Symmetry factor'),
      nq('application', 'What is the symmetry factor of the one-loop tadpole correction to the propagator in φ⁴ theory?', 2, 0, r`$4!/12=2$.`, 'Symmetry factor'),
      mc('concept', 'Why does the 1/4! in λφ⁴/4! usually cancel in Feynman rules?', [
        ['There are 4! ways to attach four distinct lines to a vertex', 'Correct.'],
        ['Because λ is small', 'Size is unrelated.'],
        ['Because momentum is conserved', 'That is a separate rule.'],
        ['It never cancels', 'It does, except for symmetric diagrams.'],
      ], 'Leftover factors appear as symmetry factors.', 'Symmetry factor'),
      mc('transfer', 'An s-channel propagator 1/(s − M²) is probed at √s slightly above and below M. What is seen?', [
        ['A resonance peak at √s ≈ M, smoothed by the particle’s width', 'Correct.'],
        ['Nothing changes', 'The propagator varies strongly near M.'],
        ['A dip to zero', 'It is a peak.'],
        ['A peak at √s = 2M', 'The pole is at s = M².'],
      ], 'This is how the Z was measured at LEP.', 's-channel'),
      mc('interpretation', 'A scattering process measures large negative t. What does that mean physically?', [
        ['Large momentum transfer: the probe resolves short distances', 'Correct.'],
        ['The collision energy is negative', 'Energy is positive; t is a transfer.'],
        ['The particles moved backwards in time', 't is not a time.'],
        ['The process is forbidden', 't < 0 is normal.'],
      ], 'Resolution ≈ 1/√(−t).', 'Mandelstam variables'),
    ],
  },
  {
    id: 'qft-u3-3-3',
    title: 'Cross-Sections and Decay Rates',
    core: r`**From amplitudes to rates.** The squared amplitude $|\mathcal M|^2$, integrated over the allowed final momenta (**phase space**) and divided by the incoming flux, gives a cross-section or a decay rate.

**Decays.** For a particle of mass $M$ decaying to two particles,
$$\Gamma=\frac{|\mathbf p|}{8\pi M^2}\overline{|\mathcal M|^2},\qquad|\mathbf p|=\frac{\sqrt{[M^2-(m_1+m_2)^2][M^2-(m_1-m_2)^2]}}{2M}.$$
For $\pi^+\to\mu^+\nu_\mu$ the muon momentum is 29.79 MeV. The **width** $\Gamma$ is the total decay rate; the **lifetime** is $\tau=\hbar/\Gamma$ with $\hbar=6.582\times10^{-22}$ MeV s:
- the Z ($\Gamma=2.4955$ GeV) lives $2.64\times10^{-25}$ s;
- the ρ meson ($\Gamma\approx149$ MeV) lives $4.4\times10^{-24}$ s.

These are far too short to see a track; widths are measured from the shapes of resonance peaks.

**Cross-sections.** For $2\to2$ scattering in the centre-of-mass frame with massless particles,
$$\frac{d\sigma}{d\Omega}=\frac{\overline{|\mathcal M|^2}}{64\pi^2s}.$$
In $\phi^4$ theory $|\mathcal M|^2=\lambda^2$, and with a factor ½ for identical final particles
$$\sigma=\frac{\lambda^2}{32\pi s}.$$
For $\lambda=1$ and $s=1$ GeV², this is $0.00995$ GeV⁻².

**Units.** Natural units give cross-sections in GeV⁻². Convert with $(\hbar c)^2=0.3894$ GeV² mb, so the example above is 3.87 μb. A barn is $10^{-28}$ m², about the size of a heavy nucleus.

**Measured rates.** Event rate = luminosity × cross-section. The LHC’s luminosity of about $2\times10^{34}$ cm⁻² s⁻¹ produces a 50 pb process about once a second.`,
    terms: [
      ['Phase space', 'The set of final momenta allowed by energy–momentum conservation.'],
      ['Decay width', 'Γ, the total decay rate; the lifetime is ħ/Γ.'],
      ['Cross-section', 'σ, the effective target area: rate = luminosity × σ.'],
      ['Barn', '10⁻²⁸ m²; 1 GeV⁻² = 0.3894 mb.'],
      ['Two-body decay', 'A decay to two particles with fixed momentum |p| in the parent’s frame.'],
    ],
    math: [
      [r`\Gamma=\dfrac{|\mathbf p|}{8\pi M^2}\overline{|\mathcal M|^2}`, 'Two-body decay rate.'],
      [r`\dfrac{d\sigma}{d\Omega}=\dfrac{\overline{|\mathcal M|^2}}{64\pi^2s}`, 'Massless 2 → 2 cross-section in the CM frame.'],
      [r`\tau=\hbar/\Gamma`, 'Lifetime from width.'],
    ],
    example: {
      title: 'The pion’s decay',
      q: r`Find the muon momentum in $\pi^+\to\mu^+\nu$ at rest.`,
      a: r`$|\mathbf p|=(m_\pi^2-m_\mu^2)/2m_\pi=(139.57^2-105.66^2)/279.14\approx29.79$ MeV.`,
    },
    pitfall: ['“A wide resonance is a long-lived particle.”', 'Width and lifetime are inversely related: wide means short-lived.'],
    extension: ['Counting neutrinos', 'The Z’s total width, measured at LEP, matches exactly three light neutrino species; each extra species would add about 0.17 GeV.'],
    checks: [
      { p: 'What is the Z boson’s lifetime (Γ = 2.4955 GeV), in units of 10⁻²⁵ s? Three decimals.', hint: r`$\hbar/\Gamma$ with $\hbar=6.582\times10^{-25}$ GeV s.`, num: 2.638, tol: 0.001, why: '6.5821 × 10⁻²⁵/2.4955 ≈ 2.638 × 10⁻²⁵ s.' },
      { p: 'What is 1 GeV⁻² in mb? Four decimals.', hint: r`$(\hbar c)^2$.`, num: 0.3894, tol: 0.0001, why: '(0.197327 GeV fm)² = 0.038938 GeV² fm² = 0.3894 GeV² mb.' },
    ],
    qs: [
      nq('application', 'What is the muon momentum in π⁺ → μ⁺ν at rest, in MeV? Two decimals.', 29.79, 0.01, r`$(139.570^2-105.658^2)/(2\times139.570)\approx29.79$ MeV.`, 'Two-body decay'),
      nq('application', 'What is the φ⁴ cross-section λ²/(32πs) for λ = 1 and s = 1 GeV², in μb? Two decimals.', 3.87, 0.01, r`$0.009947$ GeV⁻² × 0.3894 mb ≈ 3.87 μb.`, 'Cross-section'),
      nq('application', 'What is the ρ meson’s lifetime for Γ = 149 MeV, in units of 10⁻²⁴ s? Two decimals.', 4.42, 0.01, r`$6.582\times10^{-22}/149\approx4.42\times10^{-24}$ s.`, 'Decay width'),
      mc('concept', 'Why do two-body decays give a single momentum while three-body decays give a spread?', [
        ['With two products, energy and momentum conservation fix |p|; with three, there is freedom to share energy', 'Correct.'],
        ['Three-body decays violate energy conservation', 'They conserve it.'],
        ['Two-body decays are faster', 'Speed is irrelevant.'],
        ['Because of the spin of the products', 'Kinematics alone decides.'],
      ], 'This is how Pauli inferred the neutrino from the continuous beta spectrum.', 'Phase space'),
      mc('transfer', 'A process’s cross-section scales as 1/s. By what factor does it change when the collision energy √s doubles?', [
        ['It falls to a quarter', 'Correct: s quadruples.'],
        ['It halves', 's ∝ (√s)².'],
        ['It doubles', 'It falls.'],
        ['It is unchanged', 'It depends on s.'],
      ], 'Point-like cross-sections fall as 1/s.', 'Cross-section'),
      mc('interpretation', 'A resonance peak has a full width of 150 MeV. What can be said about the particle?', [
        ['It lives only about 4 × 10⁻²⁴ s and decays through the strong interaction', 'Correct.'],
        ['It is stable', 'Stable particles have zero width.'],
        ['It lives about a second', 'That would need a tiny width.'],
        ['It has a mass of 150 MeV', 'The width is not the mass.'],
      ], 'τ = ħ/Γ.', 'Decay width'),
    ],
  },
];

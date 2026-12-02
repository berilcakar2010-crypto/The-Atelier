import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Quantum Mechanics Unit 3: the Schrödinger equation and its exactly solvable
 * one-dimensional problems. Constants as in qmA; h = 4.1357 × 10⁻¹⁵ eV·s.
 */
export const qmB: NoteSpec[] = [
  {
    id: 'qm-u3-3-1',
    title: 'The Time-Dependent and Time-Independent Equations',
    core: r`The wave function evolves by the **Schrödinger equation**
$$i\hbar\frac{\partial\psi}{\partial t}=\hat H\psi,\qquad \hat H=-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}+V(x).$$
It is first order in time: knowing $\psi$ now fixes it at all later times.

**Separation of variables.** Try $\psi(x,t)=\phi(x)\,e^{-iEt/\hbar}$. Then $\phi$ must solve the **time-independent Schrödinger equation**
$$-\frac{\hbar^2}{2m}\phi''+V\phi=E\phi,$$
an eigenvalue problem for $\hat H$. Its solutions are **stationary states**: $|\psi|^2$ does not change in time, and neither does any expectation value.

**General solution.** Because the equation is linear, any state can be written as
$$\psi(x,t)=\sum_nc_n\,\phi_n(x)\,e^{-iE_nt/\hbar},$$
with $c_n$ fixed by the starting state. The probabilities $|c_n|^2$ never change, but the relative phases do, so a superposition of two energies has a density that sloshes back and forth at the **Bohr frequency** $(E_2-E_1)/h$.

Physical solutions must be normalisable, and $\phi$ must be continuous (with $\phi'$ continuous wherever $V$ is finite).`,
    terms: [
      ['Hamiltonian', r`$\hat H=\hat p^2/2m+V$, the energy operator.`],
      ['Stationary state', r`A solution $\phi(x)e^{-iEt/\hbar}$ whose probability density is constant in time.`],
      ['Bohr frequency', r`$(E_m-E_n)/h$, the rate at which a two-level superposition oscillates.`],
    ],
    math: [[r`i\hbar\,\partial_t\psi=\hat H\psi`, 'Time-dependent Schrödinger equation.'], [r`\hat H\phi=E\phi`, 'Time-independent equation.']],
    example: {
      title: 'A sloshing superposition',
      q: r`A particle is in $(\phi_1+\phi_2)/\sqrt2$ with $E_1=1$ eV and $E_2=4$ eV. How long does the density take to return to its starting shape?`,
      a: r`The relative phase is $e^{-i(E_2-E_1)t/\hbar}$, which repeats after $T=h/(E_2-E_1)=4.1357\times10^{-15}/3\approx1.38$ fs.`,
    },
    pitfall: ['In a stationary state the particle is at rest.', r`“Stationary” means $|\psi|^2$ and every expectation value are constant. The particle can have kinetic energy and a momentum spread; only the probabilities do not change.`],
    extension: ['Light from a sloshing atom', r`A charge distribution oscillating at $(E_2-E_1)/h$ radiates light of exactly that frequency. This is why spectral lines sit at energy differences: emitted photons carry $E_2-E_1$.`],
    checks: [
      { p: 'By what factor does |ψ|² of a stationary state change after any time t?', hint: r`$|e^{-iEt/\hbar}|=1$.`, num: 1, tol: 0, why: 'It is constant.' },
      { p: r`An equal superposition of energies 1 eV and 9 eV: $\langle E\rangle$ (eV)?`, hint: 'Weighted average.', num: 5, tol: 0, why: r`$\frac12(1+9)$.` },
    ],
    qs: [
      nq('application', 'Energies 1 eV and 4 eV, equal superposition. Period of the sloshing density (fs)?', 1.379, 0.005, r`$h/\Delta E=4.1357\times10^{-15}/3\approx1.379\times10^{-15}$ s.`, 'Bohr frequency'),
      nq('application', r`A stationary state has $E=2$ eV. After how long does its phase factor $e^{-iEt/\hbar}$ first return to 1 (fs)?`, 2.068, 0.005, r`$t=h/E=4.1357\times10^{-15}/2\approx2.07$ fs.`, 'Phase evolution'),
      nq('application', 'An electron drops from the 4 eV level to the 1 eV level. Wavelength of the emitted photon (nm)?', 413.3, 0.5, r`$\lambda=1239.84/3\approx413$ nm.`, 'Transitions'),
      mc('concept', 'Why do expectation values not change in a stationary state?', [
        ['The time dependence is an overall phase, which cancels in |ψ|² and in ψ*Qψ', 'Correct.'],
        ['The particle is not moving', 'It may have kinetic energy.'],
        ['H has no time derivative', 'The reason is the single overall phase.'],
        ['Only for the ground state', 'True for every energy eigenstate.'],
      ], 'Global phases are unobservable.', 'Stationary states'),
      mc('transfer', 'Sodium lamps glow at a sharp yellow wavelength. What sets it?', [
        ['The energy difference between two atomic levels, through E₂ − E₁ = hf', 'Correct.'],
        ['The temperature of the lamp', 'That would give a broad blackbody spectrum.'],
        ['The voltage across the lamp', 'The voltage excites atoms but does not fix the line.'],
        ['The size of the bulb', 'Irrelevant.'],
      ], 'Spectral lines are energy differences.', 'Spectra'),
      mc('interpretation', r`A state is $\psi=\frac35\phi_1e^{-iE_1t/\hbar}+\frac45\phi_2e^{-iE_2t/\hbar}$. What happens to the probabilities of measuring $E_1$ and $E_2$ as time passes?`, [
        ['They stay 0.36 and 0.64 forever', 'Correct: only phases change.'],
        ['They oscillate at the Bohr frequency', 'The position density oscillates; energy probabilities do not.'],
        ['The state decays to E₁', 'Not without coupling to light (unit 7).'],
        ['They both tend to 0.5', 'No mechanism mixes them.'],
      ], r`$|c_ne^{-iE_nt/\hbar}|^2=|c_n|^2$.`, 'Energy conservation', 3),
    ],
  },
  {
    id: 'qm-u3-3-2',
    title: 'The Infinite Square Well',
    core: r`A particle is free inside $0<x<L$ and cannot leave: $V=\infty$ outside. Inside, $\phi''=-k^2\phi$ with $k=\sqrt{2mE}/\hbar$. The wave function must vanish at both walls, so
$$\phi_n(x)=\sqrt{\frac2L}\sin\frac{n\pi x}{L},\qquad E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}=\frac{n^2h^2}{8mL^2},\quad n=1,2,3,\dots$$

What this teaches:
- **Quantisation** comes from boundary conditions: only whole numbers of half-wavelengths fit.
- The lowest energy is **not zero**: $E_1>0$ (zero-point energy).
- Levels spread as $n^2$, and they crowd together for big boxes or heavy particles, which is the classical limit.
- $\phi_n$ has $n-1$ nodes inside the box. States alternate between even and odd about the centre.
- The $\phi_n$ are **orthonormal**, $\int\phi_m\phi_n\,dx=\delta_{mn}$, and **complete**: any reasonable starting shape is a sum of them (a Fourier sine series).

For an electron in a 1 nm box, $E_1\approx0.376$ eV.`,
    terms: [
      ['Quantisation', 'Only discrete energies are allowed, here because of the boundary conditions.'],
      ['Node', 'A point where the wave function is zero.'],
      ['Orthonormal', r`$\int\phi_m^*\phi_n=\delta_{mn}$.`],
    ],
    math: [[r`E_n=\frac{n^2h^2}{8mL^2}`, 'Infinite-well energies.']],
    example: {
      title: 'An electron in a nanometre box',
      q: 'Find E₁ for an electron in a 1.0 nm well, and the photon wavelength for the 2 → 1 transition.',
      a: r`$E_1=h^2/(8m_eL^2)=(6.626\times10^{-34})^2/(8\cdot9.109\times10^{-31}\cdot10^{-18})\approx6.02\times10^{-20}$ J $\approx0.376$ eV. $E_2-E_1=3E_1\approx1.128$ eV, so $\lambda\approx1099$ nm.`,
    },
    pitfall: ['A particle in the ground state is most likely to be found near the walls, where a classical particle slows.', r`In the infinite well the classical particle has constant speed, and $|\phi_1|^2$ peaks in the **middle** and vanishes at the walls.`],
    extension: ['Quantum dots', r`Semiconductor nanocrystals confine electrons in a few nanometres. Since $E\propto1/L^2$, smaller dots emit bluer light; this is how quantum-dot displays tune their colours.`],
    checks: [
      { p: r`What is $E_3/E_1$?`, hint: r`$E_n\propto n^2$.`, num: 9, tol: 0, why: '9.' },
      { p: r`How many nodes does $\phi_4$ have strictly inside the well?`, hint: r`$n-1$.`, num: 3, tol: 0, why: 'Three.' },
    ],
    qs: [
      nq('application', 'Ground-state energy of an electron in a 1.0 nm infinite well (eV)?', 0.376, 0.002, r`$h^2/(8m_eL^2)\approx6.02\times10^{-20}$ J $\approx0.376$ eV.`, 'Energy levels'),
      nq('application', 'Same well: wavelength of the photon emitted in the 2 → 1 transition (nm)?', 1099, 3, r`$\Delta E=3E_1\approx1.128$ eV; $\lambda=1239.84/1.128\approx1099$ nm.`, 'Transitions'),
      nq('application', r`In the ground state, probability of finding the particle in the left quarter, $0<x<L/4$?`, 0.0908, 0.001, r`$\frac2L\int_0^{L/4}\sin^2\frac{\pi x}{L}dx=\frac14-\frac1{2\pi}\approx0.0908$.`, 'Probabilities'),
      mc('concept', 'Why are the energies of a particle in a box discrete?', [
        ['The wave function must vanish at both walls, so only whole numbers of half-wavelengths fit', 'Correct.'],
        ['The particle loses energy in steps when it hits a wall', 'Collisions are not the mechanism.'],
        ['Energy is always discrete in quantum mechanics', 'Free particles have continuous energies.'],
        ['The walls absorb certain wavelengths', 'The walls are perfectly reflecting.'],
      ], 'Boundary conditions quantise.', 'Quantisation'),
      mc('transfer', 'A conjugated dye molecule is modelled as an electron in a 1D box. A longer molecule absorbs light that is:', [
        ['Redder (longer wavelength), since the level spacing falls like 1/L²', 'Correct.'],
        ['Bluer', 'Spacing decreases with length.'],
        ['The same colour', 'The spacing depends on L.'],
        ['Not visible', 'Typical dyes absorb in the visible.'],
      ], r`$\Delta E\propto1/L^2$.`, 'Applications'),
      mc('interpretation', r`At high $n$ the probability density $|\phi_n|^2$ oscillates so fast that its local average is $1/L$. What does this show?`, [
        ['The classical limit: a bouncing classical particle is equally likely to be anywhere', 'Correct: the correspondence principle.'],
        ['Quantum mechanics fails at high n', 'It agrees with classical physics there.'],
        ['The particle is at the centre', 'It is spread evenly.'],
        ['The state is not normalised', 'Each φₙ is normalised.'],
      ], 'Correspondence principle.', 'Classical limit', 3),
    ],
  },
  {
    id: 'qm-u3-3-3',
    title: 'The Harmonic Oscillator',
    core: r`Near any minimum a potential looks like $V=\frac12m\omega^2x^2$, which is why the oscillator is everywhere: molecular vibrations, phonons, light modes.

**Ladder operators.** Define
$$\hat a=\sqrt{\frac{m\omega}{2\hbar}}\Big(\hat x+\frac{i\hat p}{m\omega}\Big),\qquad \hat a^\dagger=\sqrt{\frac{m\omega}{2\hbar}}\Big(\hat x-\frac{i\hat p}{m\omega}\Big).$$
Then $[\hat a,\hat a^\dagger]=1$ and $\hat H=\hbar\omega(\hat a^\dagger\hat a+\tfrac12)$. Raising and lowering:
$$\hat a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle,\qquad \hat a|n\rangle=\sqrt n\,|n-1\rangle.$$
The ladder must stop at a bottom rung with $\hat a|0\rangle=0$, which gives
$$E_n=\Big(n+\frac12\Big)\hbar\omega.$$
- Levels are **equally spaced** by $\hbar\omega$.
- The ground state is a Gaussian, $\phi_0\propto e^{-m\omega x^2/2\hbar}$, with $\sigma_x=\sqrt{\hbar/2m\omega}$ and zero-point energy $\frac12\hbar\omega$. It saturates the uncertainty bound.
- In the ground state the particle is found beyond the classical turning points with probability about 0.157.`,
    terms: [
      ['Ladder operators', r`$\hat a^\dagger$ and $\hat a$ raise and lower the energy by $\hbar\omega$.`],
      ['Number operator', r`$\hat N=\hat a^\dagger\hat a$, with $\hat N|n\rangle=n|n\rangle$.`],
      ['Zero-point energy', r`$\frac12\hbar\omega$, the oscillator’s lowest energy.`],
    ],
    math: [[r`E_n=(n+\tfrac12)\hbar\omega`, 'Oscillator energies.'], [r`[\hat a,\hat a^\dagger]=1`, 'Ladder algebra.']],
    example: {
      title: 'A vibrating molecule',
      q: 'A molecular vibration has ħω = 0.36 eV. What wavelength does the 1 → 0 transition absorb?',
      a: r`$\Delta E=\hbar\omega=0.36$ eV, so $\lambda=1239.84/0.36\approx3.44$ μm, in the infrared, which is where molecular vibrations show up.`,
    },
    pitfall: ['The oscillator ground state has zero energy, since the particle sits at the bottom.', r`It has $\frac12\hbar\omega$. A particle at rest at $x=0$ would have $\sigma_x=\sigma_p=0$, which the uncertainty principle forbids.`],
    extension: ['Light as oscillators', r`Each mode of the electromagnetic field is a harmonic oscillator. Its $n$th level holds $n$ photons, and $\hat a^\dagger$ creates one. The zero-point energy of the modes produces measurable effects such as the Casimir force between plates.`],
    checks: [
      { p: r`Probability of finding the ground-state oscillator beyond its classical turning points (3 d.p.)?`, hint: r`$\text{erfc}(1)$.`, num: 0.157, tol: 0.001, why: r`$\text{erfc}(1)\approx0.157$.` },
      { p: r`$\hat a^\dagger|2\rangle=c\,|3\rangle$. What is $c$?`, hint: r`$\sqrt{n+1}$.`, num: 1.732, tol: 0.002, why: r`$\sqrt3$.` },
    ],
    qs: [
      nq('application', 'Oscillator with ħω = 0.36 eV: wavelength of the 1 → 0 photon (μm)?', 3.444, 0.005, r`$1239.84/0.36\approx3444$ nm.`, 'Spectra'),
      nq('application', r`What is $E_3/E_0$ for a harmonic oscillator?`, 7, 0.001, r`$(3.5)/(0.5)=7$.`, 'Energy levels'),
      nq('application', 'An electron in a harmonic trap with ħω = 1.0 eV. Ground-state σ_x (nm)?', 0.195, 0.002, r`$\omega=1.519\times10^{15}$ s⁻¹; $\sigma_x=\sqrt{\hbar/2m_e\omega}\approx1.95\times10^{-10}$ m.`, 'Ground state'),
      mc('concept', 'Why must the ladder of states stop at a lowest rung?', [
        ['H is a sum of squares, so energies cannot be negative; lowering forever would make them so', 'Correct: so a|0⟩ = 0.'],
        ['Because n must be positive by definition', 'That is the conclusion, not the reason.'],
        ['The potential has a wall at x = 0', 'It does not.'],
        ['a† cannot act on the ground state', 'It can; a cannot lower it further.'],
      ], 'Positivity of the Hamiltonian.', 'Ladder operators'),
      mc('transfer', 'Infrared spectra of diatomic molecules show one strong line, near ħω, rather than many. What explains it best?', [
        ['Levels are equally spaced, so every one-step transition gives the same photon energy', 'Correct (with the selection rule Δn = ±1).'],
        ['Only the ground state exists', 'Higher states exist.'],
        ['Molecules cannot vibrate at room temperature', 'Their zero-point motion is always there.'],
        ['The levels are spaced as n²', 'That is the box.'],
      ], 'Equal spacing.', 'Molecular vibrations'),
      mc('interpretation', 'In the oscillator ground state there is a 16% chance of finding the particle where V > E. How should this be read?', [
        ['The wave function leaks into classically forbidden regions; a position measurement can find it there', 'Correct.'],
        ['The particle has negative kinetic energy there', 'Kinetic energy is not defined pointwise; the measurement itself changes the state.'],
        ['The calculation is wrong', 'It is exact: erfc(1).'],
        ['Energy is not conserved', 'The state still has definite energy ½ħω.'],
      ], 'Quantum penetration of forbidden regions.', 'Tunnelling', 3),
    ],
  },
  {
    id: 'qm-u3-3-4',
    title: 'Free Particles and Wave Packets',
    core: r`For $V=0$ the stationary states are plane waves $e^{i(kx-\omega t)}$ with
$$\omega=\frac{\hbar k^2}{2m}\quad(\text{dispersion relation}).$$
They cannot be normalised, so real particles are **wave packets**: superpositions of plane waves with a spread of $k$,
$$\psi(x,t)=\frac1{\sqrt{2\pi}}\int\tilde\phi(k)\,e^{i(kx-\omega(k)t)}\,dk.$$
$\tilde\phi(k)$ is the Fourier transform of $\psi(x,0)$ and gives the momentum amplitudes ($p=\hbar k$).

**Two speeds.**
- The crests move at the **phase velocity** $\omega/k=\hbar k/2m$.
- The packet moves at the **group velocity** $d\omega/dk=\hbar k/m=p/m$, the classical speed.

**Spreading.** Different $k$ components travel at different speeds, so the packet spreads. For a Gaussian of initial width $\sigma_0$,
$$\sigma(t)=\sigma_0\sqrt{1+\Big(\frac{t}{\tau}\Big)^2},\qquad \tau=\frac{2m\sigma_0^2}{\hbar}.$$
Narrow packets spread fast: an electron localised to 0.1 nm doubles its width in under a femtosecond.`,
    terms: [
      ['Wave packet', 'A normalisable superposition of plane waves.'],
      ['Group velocity', r`$d\omega/dk$, the speed of the packet’s envelope.`],
      ['Dispersion', 'Different wavelengths travel at different speeds, so packets spread.'],
    ],
    math: [[r`v_g=\frac{d\omega}{dk}=\frac{\hbar k}{m}`, 'Group velocity of a free particle.'], [r`\sigma(t)=\sigma_0\sqrt{1+(t/\tau)^2},\ \tau=2m\sigma_0^2/\hbar`, 'Gaussian spreading.']],
    example: {
      title: 'How fast does an electron spread?',
      q: 'An electron packet starts with σ₀ = 0.1 nm. After what time has its width grown by a factor √2?',
      a: r`At $t=\tau=2m_e\sigma_0^2/\hbar=2\cdot9.109\times10^{-31}\cdot10^{-20}/1.0546\times10^{-34}\approx1.73\times10^{-16}$ s, about 0.17 fs.`,
    },
    pitfall: ['A free electron moves at the phase velocity ħk/2m.', r`That is the crest speed, half the classical speed. The packet, and so the probability, moves at the group velocity $\hbar k/m=p/m$.`],
    extension: ['Why a baseball doesn’t spread', r`$\tau=2m\sigma_0^2/\hbar$ grows with mass. For a 0.1 kg ball localised to 1 μm, $\tau\sim10^{21}$ s, far longer than the age of the universe.`],
    checks: [
      { p: r`For a free non-relativistic particle, what is $v_g/v_p$?`, hint: r`$\hbar k/m$ against $\hbar k/2m$.`, num: 2, tol: 0, why: '2.' },
      { p: r`The initial width doubles. By what factor does the spreading time $\tau$ grow?`, hint: r`$\tau\propto\sigma_0^2$.`, num: 4, tol: 0, why: '4.' },
    ],
    qs: [
      nq('application', 'Electron packet with σ₀ = 0.1 nm: spreading time τ (fs)?', 0.1727, 0.001, r`$\tau=2m_e\sigma_0^2/\hbar\approx1.73\times10^{-16}$ s.`, 'Spreading'),
      nq('application', 'An electron packet starts with σ₀ = 1.0 μm. What is its width after 100 ns (μm)?', 5.875, 0.02, r`$\tau=2m_e\sigma_0^2/\hbar\approx17.3$ ns; $\sigma=\sqrt{1+(100/17.27)^2}\approx5.87$ μm.`, 'Spreading'),
      nq('application', r`An electron packet is centred on $k_0=10^{10}$ m⁻¹. Its group velocity (km/s)?`, 1158, 3, r`$v_g=\hbar k_0/m_e=1.0546\times10^{-24}/9.109\times10^{-31}\approx1.158\times10^6$ m/s.`, 'Group velocity'),
      mc('concept', 'Why does a free wave packet spread?', [
        ['Its plane-wave components travel at different speeds, since ω ∝ k²', 'Correct: dispersion.'],
        ['Friction with the vacuum', 'There is none.'],
        ['Measurement disturbs it', 'It spreads without any measurement.'],
        ['Probability leaks away', 'The norm is conserved.'],
      ], 'Dispersion.', 'Wave packets'),
      mc('transfer', 'Ultracold atoms released from a trap are imaged after a time of flight. Wide clouds mean:', [
        ['A broad momentum distribution in the trap, since after long times width ≈ σ_p t/m', 'Correct: time of flight maps momentum to position.'],
        ['The trap was large', 'At long times the initial size matters little.'],
        ['The atoms were hot only if the trap was small', 'Width tracks momentum spread.'],
        ['Nothing; clouds always look the same', 'They differ with temperature.'],
      ], 'At long times, position reflects momentum.', 'Time of flight'),
      mc('interpretation', 'The phase velocity of an electron wave is half the electron’s classical speed. Is this a contradiction?', [
        ['No: only the group velocity carries probability and energy, and it equals p/m', 'Correct.'],
        ['Yes, quantum mechanics is inconsistent here', 'There is no contradiction.'],
        ['The electron moves at the phase velocity', 'The packet moves at the group velocity.'],
        ['Phase velocity must exceed group velocity', 'Not for this dispersion.'],
      ], 'Envelope versus crests.', 'Group velocity', 3),
    ],
  },
  {
    id: 'qm-u3-3-5',
    title: 'Tunnelling',
    core: r`**Step potential.** A particle with $E>V_0$ meets a step up to $V_0$. Classically it always passes; quantum mechanically part of the wave reflects:
$$R=\Big(\frac{k_1-k_2}{k_1+k_2}\Big)^2,\qquad T=1-R,$$
with $k=\sqrt{2m(E-V)}/\hbar$ on each side.

**Barrier.** Now $V=V_0$ for $0<x<a$ and $E<V_0$. Inside, $\phi\propto e^{\pm\kappa x}$ with $\kappa=\sqrt{2m(V_0-E)}/\hbar$. Matching $\phi$ and $\phi'$ at both edges gives the exact result
$$T=\Big[1+\frac{V_0^2\sinh^2(\kappa a)}{4E(V_0-E)}\Big]^{-1}\ \approx\ \frac{16E(V_0-E)}{V_0^2}\,e^{-2\kappa a}\quad(\kappa a\gg1).$$
The transmission falls **exponentially** with width and with $\sqrt{V_0-E}$.

For an electron, $V_0-E=1$ eV gives $\kappa\approx5.12$ nm⁻¹, so each extra 0.1 nm of barrier cuts $T$ by a factor of about 2.8.

**Where it matters**: alpha decay (Gamow), the scanning tunnelling microscope, flash memory, nuclear fusion in the Sun, and tunnel diodes.`,
    terms: [
      ['Tunnelling', 'Passing through a region where E < V, impossible classically.'],
      ['Decay constant', r`$\kappa=\sqrt{2m(V_0-E)}/\hbar$, how fast the wave dies inside a barrier.`],
      ['Transmission coefficient', 'The fraction of the incident probability current that passes.'],
    ],
    math: [[r`T\approx\frac{16E(V_0-E)}{V_0^2}e^{-2\kappa a}`, 'Thick-barrier tunnelling.']],
    example: {
      title: 'An electron and a thin barrier',
      q: 'An electron with E = 1 eV meets a barrier of height 2 eV and width 0.5 nm. Find T.',
      a: r`$\kappa=5.123$ nm⁻¹, so $\kappa a=2.561$ and $\sinh^2(\kappa a)\approx41.4$. With $V_0^2/4E(V_0-E)=1$, $T=1/(1+41.4)\approx0.0236$. The thick-barrier formula gives $4e^{-5.12}\approx0.024$.`,
    },
    pitfall: ['In tunnelling the particle borrows energy and returns it.', 'Energy is conserved throughout: the transmitted particle has the same energy E. The wave function simply does not vanish inside the forbidden region.'],
    extension: ['The scanning tunnelling microscope', r`A sharp tip held about a nanometre above a surface draws a tunnelling current $\propto e^{-2\kappa d}$. With a work function of a few eV, $\kappa\approx10$ nm⁻¹, so a 0.1 nm change in height changes the current by a factor of about 8: enough to see single atoms.`],
    checks: [
      { p: r`STM with $\kappa=10.25$ nm⁻¹: the gap grows by 0.1 nm. Current falls to what fraction?`, hint: r`$e^{-2\kappa\Delta d}$.`, num: 0.129, tol: 0.002, why: r`$e^{-2.05}\approx0.129$.` },
      { p: 'Classically, what fraction of particles with E < V₀ cross a barrier?', hint: 'Classical mechanics.', num: 0, tol: 0, why: 'None.' },
    ],
    qs: [
      nq('application', 'Electron, E = 1 eV, barrier 2 eV high and 0.5 nm wide. Exact T?', 0.0236, 0.0005, r`$T=[1+\sinh^2(2.561)]^{-1}\approx0.0236$.`, 'Barrier transmission'),
      nq('application', r`Decay constant $\kappa$ for an electron with $V_0-E=1$ eV (nm⁻¹)?`, 5.123, 0.01, r`$\kappa=\sqrt{2m_e\cdot1.602\times10^{-19}}/\hbar\approx5.12\times10^9$ m⁻¹.`, 'Decay constant'),
      nq('application', r`A particle with $E=2V_0$ meets a step up to $V_0$. Reflection probability $R$?`, 0.0294, 0.0005, r`$k_2/k_1=\sqrt{1/2}$; $R=\big(\frac{1-0.7071}{1+0.7071}\big)^2\approx0.0294$.`, 'Step potential'),
      mc('concept', 'How does tunnelling probability depend on barrier width a for a thick barrier?', [
        ['It falls exponentially, like e^{−2κa}', 'Correct.'],
        ['It falls like 1/a', 'Much slower than the real dependence.'],
        ['It does not depend on width', 'It is very sensitive to it.'],
        ['It rises with width', 'Thicker barriers block more.'],
      ], 'Exponential decay inside the barrier.', 'Tunnelling'),
      mc('transfer', 'Uranium-238 and polonium-212 both emit alpha particles, with half-lives differing by about 10²⁴. What explains such a huge range?', [
        ['Tunnelling probability depends exponentially on the alpha’s energy, which differs by a few MeV', 'Correct: Gamow’s theory.'],
        ['Different nuclear masses', 'Mass alone cannot give 24 orders of magnitude.'],
        ['Chemical environment', 'Nuclear decay is nearly unaffected by chemistry.'],
        ['Random chance', 'Half-lives are reproducible.'],
      ], 'Exponential sensitivity.', 'Alpha decay'),
      mc('interpretation', 'Flash memory cells lose charge faster if their oxide layer is made thinner. Why?', [
        ['Electrons tunnel through the oxide, and T rises exponentially as it thins', 'Correct.'],
        ['Thin oxide conducts classically', 'It is still an insulator.'],
        ['Heat breaks the oxide', 'Not the main effect.'],
        ['Thinner oxide stores more charge', 'Storage is not the issue.'],
      ], 'Tunnelling sets a limit on miniaturisation.', 'Applications', 3),
    ],
  },
];

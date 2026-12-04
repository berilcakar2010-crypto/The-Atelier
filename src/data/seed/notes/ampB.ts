import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Atomic & Molecular Physics Units 4–6: molecular bonding, rotational and
 * vibrational spectra, light–matter interaction. Constants: e²/(4πε₀) =
 * 1.440 eV nm, ħc = 1973.27 eV Å, 1 u = 931.494 MeV/c² = 1.66054 × 10⁻²⁷ kg,
 * h = 6.626 × 10⁻³⁴ J s, c = 2.998 × 10¹⁰ cm/s, k_B = 8.617 × 10⁻⁵ eV/K,
 * 1 cm⁻¹ = 1.23984 × 10⁻⁴ eV, 1 eV per molecule = 96.485 kJ/mol.
 */
export const ampB: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'amp-u4-4-1',
    title: 'Types of Molecular Bonds',
    core: r`Atoms bind when sharing or transferring electrons lowers the total energy.

**Ionic bonds.** Sodium gives up its 3s electron easily (ionisation energy 5.14 eV) and chlorine gains one readily (electron affinity 3.61 eV). Making the separated ions costs only $5.14-3.61=1.53$ eV, and the Coulomb attraction
$$U(r)=-\frac{e^2}{4\pi\varepsilon_0r}=-\frac{1.440\ \text{eV nm}}{r}$$
repays it once the ions are closer than $1.440/1.53\approx0.941$ nm. At the NaCl bond length of 0.236 nm the attraction is about 6.10 eV; short-range repulsion between the closed shells stops the ions from coming closer. The molecule has a large dipole moment: two full charges 0.236 nm apart would give $3.78\times10^{-29}$ C m, about 11.3 D (the measured value is smaller, because the charge transfer is incomplete).

**Covalent bonds.** In H₂ the two electrons share a bonding orbital concentrated between the protons; they must have opposite spins (a singlet), as the exclusion principle demands. Covalent bonds are directional and typically a few eV strong.

**Weaker bonds.** **Hydrogen bonds** (about 0.1–0.3 eV) link a hydrogen on one electronegative atom to another electronegative atom, as between water molecules. **Van der Waals bonds** (about 0.01 eV) come from fluctuating dipoles and hold noble-gas dimers such as Ar₂ and molecular crystals together.

**Bond energies in chemistry units.** One eV per molecule is 96.485 kJ/mol.`,
    terms: [
      ['Ionic bond', 'Binding by Coulomb attraction after an electron passes from one atom to another.'],
      ['Covalent bond', 'Binding by a shared pair of electrons in a bonding orbital.'],
      ['Electron affinity', 'Energy released when a neutral atom gains an electron.'],
      ['Hydrogen bond', 'A weak bond between a hydrogen attached to an electronegative atom and another electronegative atom.'],
      ['Van der Waals bond', 'The weakest bond, from induced fluctuating dipoles.'],
    ],
    math: [
      [r`U(r)=-1.440\ \text{eV nm}/r`, 'Coulomb energy of two unit charges.'],
      [r`E_{\text{transfer}}=E_{\text{ion}}-E_{\text{affinity}}`, 'Net cost of forming the separated ions.'],
    ],
    example: {
      title: 'When does NaCl become worth it?',
      q: r`Making Na⁺ and Cl⁻ from atoms costs 1.53 eV. Below what separation does the Coulomb attraction repay this?`,
      a: r`$1.440/r=1.53$ gives $r\approx0.941$ nm.`,
    },
    pitfall: ['“In NaCl sodium gives its electron away because that lowers sodium’s energy.”', 'Ionising sodium costs 5.14 eV; it pays only because chlorine’s affinity and, mostly, the Coulomb attraction return more.'],
    extension: ['Lattice energy', 'In a crystal each ion feels many neighbours; the Madelung constant (1.748 for rock salt) multiplies the pair attraction.'],
    checks: [
      { p: 'Na has ionisation energy 5.14 eV and Cl electron affinity 3.61 eV. What is the net cost, in eV, of making Na⁺ and Cl⁻ far apart? Two decimals.', hint: r`$5.14-3.61$.`, num: 1.53, tol: 0.01, why: '5.14 − 3.61 = 1.53 eV.' },
      { p: 'What is the Coulomb energy of Na⁺ and Cl⁻ at 0.236 nm, in eV (magnitude)? Two decimals.', hint: r`$1.440/0.236$.`, num: 6.1, tol: 0.01, why: '1.440/0.236 ≈ 6.10 eV.' },
    ],
    qs: [
      nq('application', 'Below what separation, in nm, does the Coulomb attraction of Na⁺ and Cl⁻ exceed the 1.53 eV cost of making them? Three decimals.', 0.941, 0.001, r`$1.440/1.53\approx0.941$ nm.`, 'Ionic bond'),
      nq('application', 'What dipole moment, in debye (3.336 × 10⁻³⁰ C m), would charges ±e at 0.236 nm have? Two decimals.', 11.33, 0.01, r`$1.602\times10^{-19}\times0.236\times10^{-9}/3.336\times10^{-30}\approx11.33$ D.`, 'Ionic bond'),
      nq('application', 'K has ionisation energy 4.34 eV and Cl electron affinity 3.61 eV. What is the net cost of K⁺ + Cl⁻, in eV? Two decimals.', 0.73, 0.01, r`$4.34-3.61=0.73$ eV.`, 'Electron affinity'),
      mc('concept', 'What stops Na⁺ and Cl⁻ from collapsing onto each other?', [
        ['Repulsion between their closed electron shells at short range', 'Correct.'],
        ['The Coulomb force turns repulsive', 'Opposite charges always attract.'],
        ['Gravity', 'Far too weak.'],
        ['Magnetic forces between spins', 'Closed shells have no net spin.'],
      ], 'Overlapping closed shells repel, partly from the exclusion principle.', 'Ionic bond'),
      mc('transfer', 'Argon atoms form a very weakly bound dimer, Ar₂, that falls apart near room temperature. Which kind of bond holds it?', [
        ['Van der Waals', 'Correct.'],
        ['Ionic', 'Argon neither gives nor takes electrons readily.'],
        ['Covalent', 'Its closed shell has no electrons to share.'],
        ['Hydrogen bond', 'There is no hydrogen.'],
      ], 'Fluctuating dipoles give about 0.01 eV of binding.', 'Van der Waals bond'),
      mc('interpretation', 'The measured dipole moment of gaseous NaCl is about 9 D, less than the 11.3 D of point charges ±e at 0.236 nm. What does this suggest?', [
        ['The electron transfer is incomplete and the ions are polarised', 'Correct.'],
        ['The bond length is wrong', 'It is measured precisely.'],
        ['NaCl is covalent', 'It is mostly ionic.'],
        ['The molecule is not neutral', 'It is neutral.'],
      ], 'Real ionic bonds are not perfect point-charge pairs.', 'Ionic bond'),
    ],
  },
  {
    id: 'amp-u4-4-2',
    title: 'Covalent Bonds and the Morse Potential',
    core: r`The energy of a diatomic molecule as a function of its bond length is well described by the **Morse potential**
$$V(r)=D_e\left(1-e^{-a(r-r_e)}\right)^2 ,$$
with well depth $D_e$, equilibrium length $r_e$ and width parameter $a$. Near the bottom it is a parabola with force constant $k=2D_ea^2$; far out it flattens at $D_e$.

**Vibrational levels.** Quantising the motion of the reduced mass $\mu$ gives
$$E_v=\hbar\omega\left(v+\tfrac12\right)-\frac{(\hbar\omega)^2}{4D_e}\left(v+\tfrac12\right)^2,\qquad \omega=a\sqrt{2D_e/\mu}.$$
The levels crowd together as $v$ rises and only a finite number are bound.

**H₂.** With $D_e=4.75$ eV, $a=1.94$ Å⁻¹ and $\mu=0.504$ u:
- $\hbar\omega=\hbar c\,a\sqrt{2D_e/\mu c^2}=1973.27\times1.94\times\sqrt{9.5/(0.504\times931.494\times10^6)}\approx0.545$ eV;
- the bond can be broken from its ground state with $D_0=D_e-E_0\approx4.48$ eV ($E_0$ includes the small anharmonic term), which is 432 kJ/mol;
- the force constant is $2D_ea^2\approx35.8$ eV/Å², about 573 N/m;
- the model holds 17 bound levels ($v=0$ to 16).

**Dissociation energy, two ways.** $D_e$ is measured from the bottom of the well; $D_0$, the energy actually needed, is smaller by the zero-point energy. Heavier isotopes have smaller zero-point energies, so D₂ is harder to break than H₂.`,
    terms: [
      ['Morse potential', 'V(r) = D_e(1 − e^{−a(r − r_e)})², a model of a chemical bond.'],
      ['Well depth D_e', 'Energy from the bottom of the potential to dissociation.'],
      ['Dissociation energy D₀', 'Energy needed to break the bond from the ground vibrational level.'],
      ['Reduced mass', 'μ = m₁m₂/(m₁ + m₂), the mass that vibrates.'],
      ['Anharmonicity', 'Departure from equal level spacing as the bond stretches.'],
    ],
    math: [
      [r`E_v=\hbar\omega(v+\tfrac12)-\frac{(\hbar\omega)^2}{4D_e}(v+\tfrac12)^2`, 'Morse vibrational levels.'],
      [r`\omega=a\sqrt{2D_e/\mu},\quad k=2D_ea^2`, 'Frequency and force constant.'],
    ],
    example: {
      title: 'The zero-point energy of H₂',
      q: r`With $\hbar\omega=0.5446$ eV and $D_e=4.75$ eV, what is $D_0$?`,
      a: r`$E_0=0.5446/2-0.5446^2/(16\times4.75)\approx0.2684$ eV, so $D_0\approx4.48$ eV.`,
    },
    pitfall: ['“The bond energy is the depth of the potential well.”', 'Molecules always keep their zero-point energy, so breaking the bond takes D₀, not D_e.'],
    extension: ['Molecular orbitals', 'Combining atomic orbitals into bonding and antibonding molecular orbitals explains why He₂ is unbound and O₂ is paramagnetic.'],
    checks: [
      { p: 'For H₂ (D_e = 4.75 eV, a = 1.94 Å⁻¹, μ = 0.504 u), what is ħω in eV? Three decimals.', hint: r`$\hbar\omega=\hbar c\,a\sqrt{2D_e/\mu c^2}$ with $\hbar c=1973.27$ eV Å.`, num: 0.545, tol: 0.001, why: '1973.27 × 1.94 × 1.4225 × 10⁻⁴ ≈ 0.545 eV.' },
      { p: 'With ħω = 0.5446 eV and D_e = 4.75 eV, what is D₀ in eV? Two decimals.', hint: r`$D_0=D_e-\hbar\omega/2+(\hbar\omega)^2/(16D_e)$.`, num: 4.48, tol: 0.01, why: '4.75 − 0.2723 + 0.0039 ≈ 4.48 eV.' },
    ],
    qs: [
      nq('application', 'How many bound vibrational levels does this Morse model of H₂ have (D_e = 4.75 eV, ħω = 0.5446 eV)?', 17, 0, r`Bound while $v+\tfrac12<2D_e/\hbar\omega=17.4$, so $v=0,\dots,16$.`, 'Morse potential'),
      nq('application', 'What is the force constant 2D_ea² of the H₂ Morse model, in N/m? Nearest whole number.', 573, 1, r`$2\times4.75\times1.94^2=35.75$ eV/Å² $=35.75\times1.602\times10^{-19}/10^{-20}\approx573$ N/m.`, 'Morse potential'),
      nq('application', 'Convert D₀ = 4.48 eV per molecule to kJ/mol. One decimal.', 432.3, 0.1, r`$4.48\times96.485\approx432.3$ kJ/mol.`, 'Dissociation energy D₀'),
      mc('concept', 'Why do the vibrational levels of a real bond get closer together as v increases?', [
        ['The potential widens and flattens toward dissociation, unlike a parabola', 'Correct.'],
        ['The reduced mass increases', 'μ is fixed.'],
        ['Higher levels are rotational', 'They are vibrational.'],
        ['They do not; they are equally spaced', 'That holds only for a harmonic potential.'],
      ], 'Anharmonicity reduces the spacing.', 'Anharmonicity'),
      mc('transfer', 'D₂ has the same potential curve as H₂ but twice the reduced mass. How do its D₀ and ħω compare?', [
        ['ħω is smaller by √2 and D₀ is larger', 'Correct.'],
        ['Both are the same', 'The mass changes the vibration.'],
        ['ħω is larger and D₀ smaller', 'Heavier means lower frequency.'],
        ['D₀ is twice as large', 'Only the zero-point energy changes.'],
      ], 'ω ∝ 1/√μ, so less zero-point energy is lost.', 'Dissociation energy D₀'),
      mc('interpretation', 'Spectroscopy shows the gaps between successive vibrational levels shrinking steadily toward zero. What can you estimate from this?', [
        ['The dissociation energy, by adding up the gaps until they vanish', 'Correct.'],
        ['The bond length directly', 'That needs rotational data.'],
        ['The electron affinity', 'Unrelated.'],
        ['The nuclear spin', 'Unrelated.'],
      ], 'This is the Birge–Sponer extrapolation.', 'Anharmonicity'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'amp-u5-5-1',
    title: 'Rotational Spectra',
    core: r`A diatomic molecule rotating as a rigid body has moment of inertia $I=\mu r^2$ and levels
$$E_J=\frac{\hbar^2}{2I}J(J+1)=hc\,\tilde B\,J(J+1),\qquad \tilde B=\frac{h}{8\pi^2cI},$$
with $\tilde B$ in cm⁻¹. Each level has $2J+1$ states.

**The spectrum.** A molecule with a permanent dipole absorbs microwaves with $\Delta J=+1$, at wavenumbers
$$\tilde\nu=2\tilde B(J+1):\quad 2\tilde B,\ 4\tilde B,\ 6\tilde B,\dots$$
equally spaced by $2\tilde B$. Homonuclear molecules (H₂, N₂) have no dipole and no pure rotational spectrum.

**CO.** With $\mu=6.856$ u and $r=0.1128$ nm, $I=1.449\times10^{-46}$ kg m² and $\tilde B\approx1.932$ cm⁻¹. The $J=0\to1$ line lies at $2\tilde Bc\approx115.9$ GHz (measured 115.27 GHz; real molecules stretch slightly as they spin, and $r_e$ differs slightly from the average length). Radio astronomers use this line to map cold molecular gas.

**Reading bond lengths.** Inverting $\tilde B$ gives $r$. For H³⁵Cl, $\tilde B=10.59$ cm⁻¹ and $\mu=0.9796$ u give $r\approx0.1275$ nm.

**Thermal populations.** At temperature $T$ the population of level $J$ is proportional to $(2J+1)e^{-hc\tilde BJ(J+1)/kT}$. It peaks near $J\approx\sqrt{kT/(2hc\tilde B)}-\tfrac12$: about $J=7$ for CO at 300 K, where $kT/hc=208.5$ cm⁻¹.`,
    terms: [
      ['Rigid rotor', 'A model of a molecule as two masses at fixed separation.'],
      ['Rotational constant', 'B̃ = h/(8π²cI), in cm⁻¹.'],
      ['Moment of inertia', 'I = μr² for a diatomic molecule.'],
      ['Selection rule ΔJ = ±1', 'Rotational transitions change J by one and need a permanent dipole.'],
      ['Wavenumber', 'ν̃ = 1/λ, usually in cm⁻¹.'],
    ],
    math: [
      [r`E_J=hc\tilde BJ(J+1),\quad\tilde B=h/(8\pi^2cI)`, 'Rigid-rotor levels.'],
      [r`\tilde\nu_{J\to J+1}=2\tilde B(J+1)`, 'Rotational line positions.'],
    ],
    example: {
      title: 'The CO rotational constant',
      q: r`Find $\tilde B$ for CO with $\mu=6.856$ u and $r=0.1128$ nm.`,
      a: r`$I=6.856\times1.66054\times10^{-27}\times(1.128\times10^{-10})^2\approx1.449\times10^{-46}$ kg m², so $\tilde B=6.626\times10^{-34}/(8\pi^2\times2.998\times10^{10}\times1.449\times10^{-46})\approx1.932$ cm⁻¹.`,
    },
    pitfall: ['“The most populated level is J = 0, because it has the lowest energy.”', 'Each J has 2J + 1 states, so at room temperature the population peaks at higher J.'],
    extension: ['Centrifugal distortion', 'Fast rotation stretches the bond, lowering high-J levels by about D̃J²(J + 1)².'],
    checks: [
      { p: 'What is B̃ for CO (μ = 6.856 u, r = 0.1128 nm), in cm⁻¹? Three decimals.', hint: r`$\tilde B=h/(8\pi^2cI)$ with $I=\mu r^2$.`, num: 1.932, tol: 0.001, why: 'I ≈ 1.449 × 10⁻⁴⁶ kg m² gives B̃ ≈ 1.932 cm⁻¹.' },
      { p: 'At what frequency, in GHz, does this rigid-rotor CO absorb for J = 0 → 1? One decimal.', hint: r`$\nu=2\tilde Bc$ with $c=2.998\times10^{10}$ cm/s.`, num: 115.9, tol: 0.1, why: '2 × 1.9324 × 29.98 ≈ 115.9 GHz.' },
    ],
    qs: [
      nq('application', 'Which rotational level of CO (B̃ = 1.932 cm⁻¹) is most populated at 300 K (kT/hc = 208.5 cm⁻¹)?', 7, 0, r`$\sqrt{208.5/3.865}-\tfrac12\approx6.85$; the integer maximum is $J=7$.`, 'Rigid rotor'),
      nq('application', 'What is the spacing, in cm⁻¹, between adjacent lines in CO’s rotational spectrum (B̃ = 1.9324 cm⁻¹)? Three decimals.', 3.865, 0.001, r`$2\tilde B\approx3.865$ cm⁻¹.`, 'Rotational constant'),
      nq('application', 'H³⁵Cl has B̃ = 10.59 cm⁻¹ and μ = 0.9796 u. What is its bond length in nm? Four decimals.', 0.1275, 0.0001, r`$r=\sqrt{h/(8\pi^2c\mu\tilde B)}\approx0.1275$ nm.`, 'Moment of inertia'),
      mc('concept', 'Why are the lines of a pure rotational spectrum equally spaced (for a rigid rotor)?', [
        ['Successive level gaps grow by 2B̃ each time, and ΔJ = +1', 'Correct.'],
        ['The levels themselves are equally spaced', 'E_J ∝ J(J + 1) is not.'],
        ['Because the molecule vibrates', 'Vibration gives a different spectrum.'],
        ['Because of the 2J + 1 degeneracy', 'Degeneracy affects intensity, not position.'],
      ], 'E_{J+1} − E_J = 2B̃(J + 1).', 'Selection rule ΔJ = ±1'),
      mc('transfer', 'Why does N₂, the main gas in air, show no microwave rotational spectrum?', [
        ['It has no permanent electric dipole moment', 'Correct.'],
        ['It does not rotate', 'It rotates.'],
        ['Its B̃ is zero', 'B̃ is about 2 cm⁻¹.'],
        ['Its lines are blocked by oxygen', 'There are no lines to block.'],
      ], 'Rotational absorption needs a permanent dipole.', 'Selection rule ΔJ = ±1'),
      mc('interpretation', 'Replacing ¹²C by ¹³C in carbon monoxide moves every rotational line to slightly lower frequency. Why?', [
        ['The reduced mass, and so I, increases, lowering B̃', 'Correct.'],
        ['The bond becomes longer', 'Isotopes have the same potential curve.'],
        ['The dipole moment changes sign', 'That would not shift lines.'],
        ['Nuclear spin adds energy', 'Not at this scale.'],
      ], 'B̃ ∝ 1/μ, so lines scale down.', 'Moment of inertia'),
    ],
  },
  {
    id: 'amp-u5-5-2',
    title: 'Vibrational and Rovibrational Spectra',
    core: r`Vibrational levels are written in wavenumbers as
$$G(v)=\tilde\omega_e\left(v+\tfrac12\right)-\tilde\omega_ex_e\left(v+\tfrac12\right)^2 .$$
For H³⁵Cl, $\tilde\omega_e=2990.9$ cm⁻¹ and $\tilde\omega_ex_e=52.8$ cm⁻¹.

**Lines.** The selection rule for a harmonic oscillator is $\Delta v=\pm1$; anharmonicity also allows weak **overtones** ($\Delta v=2,3$). For HCl:
- **fundamental** $G(1)-G(0)=\tilde\omega_e-2\tilde\omega_ex_e=2885.3$ cm⁻¹;
- **first overtone** $G(2)-G(0)=2\tilde\omega_e-6\tilde\omega_ex_e=5665.0$ cm⁻¹, a little less than twice the fundamental;
- **zero-point energy** $G(0)=1482.25$ cm⁻¹.

**Force constant.** In the harmonic picture $\tilde\omega_e=\frac1{2\pi c}\sqrt{k/\mu}$, so $k=\mu(2\pi c\tilde\omega_e)^2\approx516$ N/m for HCl: a stiff spring.

**Birge–Sponer estimate.** The gaps shrink to zero at $v\approx\tilde\omega_e/(2\tilde\omega_ex_e)$, and adding them gives $D_e\approx\tilde\omega_e^2/(4\tilde\omega_ex_e)\approx42\,360$ cm⁻¹, about 5.25 eV (the true value is lower; the estimate assumes the Morse form all the way up).

**Rotational structure.** Each vibrational transition comes with $\Delta J=\pm1$, giving an **R branch** ($\Delta J=+1$) above and a **P branch** ($\Delta J=-1$) below the band centre, with a gap where $\Delta J=0$ would be. Lines are about $2\tilde B$ apart.

**Infrared activity.** A vibration absorbs infrared light only if it changes the dipole moment. HCl and CO absorb; N₂ and O₂ do not; CO₂’s symmetric stretch does not, but its bend and asymmetric stretch do, which makes it a greenhouse gas.`,
    terms: [
      ['Fundamental', 'The v = 0 → 1 vibrational transition.'],
      ['Overtone', 'A weak Δv = 2, 3, … transition allowed by anharmonicity.'],
      ['R and P branches', 'Rotational lines with ΔJ = +1 and −1 accompanying a vibrational transition.'],
      ['Birge–Sponer extrapolation', 'Estimating D_e by summing vibrational gaps until they vanish.'],
      ['Infrared active', 'A vibration that changes the dipole moment and so absorbs infrared light.'],
    ],
    math: [
      [r`G(v)=\tilde\omega_e(v+\tfrac12)-\tilde\omega_ex_e(v+\tfrac12)^2`, 'Anharmonic vibrational levels.'],
      [r`k=\mu(2\pi c\tilde\omega_e)^2`, 'Force constant from the vibrational wavenumber.'],
    ],
    example: {
      title: 'The HCl fundamental',
      q: r`With $\tilde\omega_e=2990.9$ cm⁻¹ and $\tilde\omega_ex_e=52.8$ cm⁻¹, where is the fundamental?`,
      a: r`$G(1)-G(0)=2990.9-2\times52.8=2885.3$ cm⁻¹.`,
    },
    pitfall: ['“The fundamental is at ω̃_e.”', 'Anharmonicity lowers it to ω̃_e − 2ω̃_ex_e.'],
    extension: ['Raman spectroscopy', 'Vibrations that change the polarisability, including N₂ and O₂ stretches, appear in Raman scattering even when infrared inactive.'],
    checks: [
      { p: 'Where is the fundamental of H³⁵Cl (ω̃_e = 2990.9, ω̃_ex_e = 52.8 cm⁻¹), in cm⁻¹? One decimal.', hint: r`$\tilde\omega_e-2\tilde\omega_ex_e$.`, num: 2885.3, tol: 0.1, why: '2990.9 − 105.6 = 2885.3 cm⁻¹.' },
      { p: 'What is the harmonic force constant of H³⁵Cl (μ = 0.9796 u, ω̃_e = 2990.9 cm⁻¹), in N/m? Nearest whole number.', hint: r`$k=\mu(2\pi c\tilde\omega_e)^2$ with $c=2.998\times10^{10}$ cm/s.`, num: 516, tol: 1, why: '0.9796 × 1.66054 × 10⁻²⁷ × (2π × 2.998 × 10¹⁰ × 2990.9)² ≈ 516 N/m.' },
    ],
    qs: [
      nq('application', 'Where is the first overtone (v = 0 → 2) of H³⁵Cl, in cm⁻¹? One decimal.', 5665.0, 0.1, r`$2\times2990.9-6\times52.8=5665.0$ cm⁻¹.`, 'Overtone'),
      nq('application', 'Estimate D_e of HCl by Birge–Sponer, ω̃_e²/(4ω̃_ex_e), in eV (1 cm⁻¹ = 1.23984 × 10⁻⁴ eV). Two decimals.', 5.25, 0.01, r`$2990.9^2/211.2\approx42\,356$ cm⁻¹ $\approx5.25$ eV.`, 'Birge–Sponer extrapolation'),
      nq('application', 'What is the zero-point energy G(0) of H³⁵Cl, in cm⁻¹? Two decimals.', 1482.25, 0.01, r`$2990.9/2-52.8/4=1482.25$ cm⁻¹.`, 'Fundamental'),
      mc('concept', 'Why does a rovibrational band show a gap at its centre?', [
        ['The transition with ΔJ = 0 is forbidden for a diatomic in its ground electronic state', 'Correct.'],
        ['The molecule stops rotating at the band centre', 'Rotation continues.'],
        ['The band centre falls outside the spectrometer range', 'The gap is real.'],
        ['The P and R branches cancel there', 'They do not overlap.'],
      ], 'Only ΔJ = ±1 is allowed, so no line sits at the vibrational frequency itself.', 'R and P branches'),
      mc('transfer', 'Which vibration of CO₂ does not absorb infrared light?', [
        ['The symmetric stretch', 'Correct.'],
        ['The bend', 'It creates a dipole.'],
        ['The asymmetric stretch', 'It creates a dipole.'],
        ['All of them absorb', 'The symmetric stretch keeps the dipole zero.'],
      ], 'Absorption needs a changing dipole moment.', 'Infrared active'),
      mc('interpretation', 'DCl’s fundamental lies near 2091 cm⁻¹, against 2886 cm⁻¹ for HCl. What explains the ratio of about 0.72?', [
        ['The same force constant with a larger reduced mass: ω ∝ 1/√μ', 'Correct.'],
        ['Deuterium makes a weaker bond', 'The potential is essentially the same.'],
        ['DCl has a different electronic state', 'It has the same ground state.'],
        ['The spectrometer was miscalibrated', 'The ratio matches √(μ_H/μ_D).'],
      ], '√(0.9796/1.9044) ≈ 0.717.', 'Fundamental'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'amp-u6-6-1',
    title: 'Absorption, Emission and Einstein Coefficients',
    core: r`Einstein (1917) described how atoms with two levels, $E_1<E_2$, exchange energy with radiation of spectral energy density $\rho(\nu)$ at $h\nu=E_2-E_1$:
- **absorption**, at rate $B_{12}\rho$ per atom in level 1;
- **stimulated emission**, at rate $B_{21}\rho$ per atom in level 2, emitting a photon identical to the one that triggered it;
- **spontaneous emission**, at rate $A_{21}$ per atom in level 2, independent of the radiation.

**Einstein’s relations.** Requiring thermal equilibrium with blackbody radiation and Boltzmann populations forces
$$g_1B_{12}=g_2B_{21},\qquad \frac{A_{21}}{B_{21}}=\frac{8\pi h\nu^3}{c^3}.$$
In thermal radiation the ratio of stimulated to spontaneous emission is
$$\frac{B_{21}\rho}{A_{21}}=\frac1{e^{h\nu/kT}-1}.$$
For green light (500 nm) from a 3000 K source this is only $6.8\times10^{-5}$: ordinary lamps emit spontaneously. The two become equal when $h\nu=kT\ln2$, at 69.2 μm for 300 K. Lasers beat this by building up a huge photon density in a cavity and inverting the population.

**Lifetimes and linewidths.** An excited level decays as $e^{-At}$ with lifetime $\tau=1/A$. Hydrogen’s 2p level has $A=6.27\times10^8$ s⁻¹, so $\tau\approx1.59$ ns, and the energy-time uncertainty gives a **natural linewidth** $\Delta\nu=A/2\pi\approx99.8$ MHz.

**Thermal populations.** In equilibrium $N_2/N_1=(g_2/g_1)e^{-(E_2-E_1)/kT}$. For hydrogen’s $n=2$ and $n=1$ ($g=8$ and $2$, 10.2 eV apart) at 10 000 K the ratio is about $2.9\times10^{-5}$.`,
    terms: [
      ['Spontaneous emission', 'Emission without an incoming photon, at rate A₂₁.'],
      ['Stimulated emission', 'Emission triggered by a photon, producing an identical photon, at rate B₂₁ρ.'],
      ['Einstein coefficients', 'A₂₁, B₂₁ and B₁₂, linked by thermal equilibrium.'],
      ['Natural linewidth', 'Δν = A/2π from the finite lifetime of the upper level.'],
      ['Statistical weight', 'g, the number of states in a level.'],
    ],
    math: [
      [r`\frac{A_{21}}{B_{21}}=\frac{8\pi h\nu^3}{c^3},\quad g_1B_{12}=g_2B_{21}`, 'Einstein relations.'],
      [r`\frac{B_{21}\rho}{A_{21}}=\frac1{e^{h\nu/kT}-1}`, 'Stimulated over spontaneous in thermal light.'],
    ],
    example: {
      title: 'Why lamps are not lasers',
      q: r`For 500 nm light in a 3000 K cavity, what is the ratio of stimulated to spontaneous emission?`,
      a: r`$h\nu/kT=2.480/0.2585\approx9.59$, so the ratio is $1/(e^{9.59}-1)\approx6.8\times10^{-5}$.`,
    },
    pitfall: ['“Stimulated emission is a rare effect only lasers use.”', 'It is always present; at long wavelengths or high temperatures it dominates spontaneous emission.'],
    extension: ['The A ∝ ν³ law', 'Spontaneous rates grow as ν³, which is why X-ray lasers are so hard and microwave masers came first.'],
    checks: [
      { p: 'For 500 nm light at 3000 K, what is the ratio of stimulated to spontaneous emission, in units of 10⁻⁵? Two decimals.', hint: r`$1/(e^{h\nu/kT}-1)$ with $h\nu=1239.84/500$ eV.`, num: 6.83, tol: 0.01, why: 'hν/kT ≈ 9.592 gives 6.83 × 10⁻⁵.' },
      { p: 'Hydrogen’s 2p level has A = 6.27 × 10⁸ s⁻¹. What is its lifetime, in ns? Three decimals.', hint: r`$\tau=1/A$.`, num: 1.595, tol: 0.001, why: '1/6.27 × 10⁸ ≈ 1.595 ns.' },
    ],
    qs: [
      nq('application', 'At 300 K, at what wavelength, in μm, do stimulated and spontaneous emission in thermal light become equal? One decimal.', 69.2, 0.1, r`$h\nu=kT\ln2$: $\lambda=1239.84/(0.025851\times0.6931)$ nm $\approx69.2$ μm.`, 'Stimulated emission'),
      nq('application', 'At 10 000 K, what is N₂/N₁ for hydrogen’s n = 2 (g = 8) and n = 1 (g = 2) levels, 10.2 eV apart, in units of 10⁻⁶? One decimal.', 28.9, 0.1, r`$4e^{-10.2/0.8617}\approx2.89\times10^{-5}$.`, 'Statistical weight'),
      nq('application', 'What natural linewidth, in MHz, follows from A = 6.27 × 10⁸ s⁻¹? One decimal.', 99.8, 0.1, r`$A/2\pi\approx99.8$ MHz.`, 'Natural linewidth'),
      mc('concept', 'Einstein’s relations were derived for thermal equilibrium. Why do they hold for a laser far from equilibrium?', [
        ['They relate atomic properties, which do not depend on how the atoms are prepared', 'Correct.'],
        ['Lasers are in thermal equilibrium', 'They are deliberately not.'],
        ['They do not hold for lasers', 'They do.'],
        ['Because lasers use blackbody radiation', 'Laser light is not thermal.'],
      ], 'The coefficients are properties of the atom.', 'Einstein coefficients'),
      mc('transfer', 'Why did the first maser (1954) work at microwave frequencies years before the first laser?', [
        ['Spontaneous emission, ∝ ν³, competes far less at low frequencies', 'Correct.'],
        ['Microwaves carry more energy per photon', 'They carry less.'],
        ['Optical atoms have no stimulated emission', 'All transitions do.'],
        ['Mirrors did not exist', 'They did.'],
      ], 'A/B ∝ ν³ makes inversion easier to exploit at low ν.', 'Einstein coefficients'),
      mc('interpretation', 'A level’s measured emission line has a Lorentzian width of 10 MHz with no other broadening. What is the level’s lifetime?', [
        ['About 16 ns', 'Correct.'],
        ['About 0.1 μs', 'τ = 1/(2πΔν), not 1/Δν.'],
        ['About 10 ns exactly', 'Include the factor 2π.'],
        ['It cannot be found', 'The natural width fixes τ.'],
      ], 'τ = 1/(2π × 10⁷ s⁻¹) ≈ 15.9 ns.', 'Natural linewidth'),
    ],
  },
  {
    id: 'amp-u6-6-2',
    title: 'Selection Rules and Line Shapes',
    core: r`**Electric-dipole selection rules.** The strongest transitions are driven by the electric dipole $-e\vec r$. Their rate is proportional to $|\langle f|\vec r|i\rangle|^2$, which vanishes unless (for one electron)
$$\Delta l=\pm1,\qquad \Delta m_l=0,\pm1,$$
and $\Delta S=0$ in LS coupling. Parity must change. So in hydrogen $2p\to1s$ (Lyman-α) and $3d\to2p$ are allowed, while $2s\to1s$ and $3d\to1s$ are forbidden. Between a d and a p level, 9 of the 15 $(m_l,m_l')$ pairs are allowed.

**Metastable states.** Hydrogen’s 2s has no allowed way down and lives about 0.12 s (it decays by emitting two photons), against 1.6 ns for 2p.

**Line shapes.** A spectral line is never infinitely sharp.
- **Natural broadening** gives a Lorentzian of width $A/2\pi$.
- **Doppler broadening** from thermal motion gives a Gaussian with full width at half maximum
$$\frac{\Delta\nu}{\nu}=\sqrt{\frac{8kT\ln2}{mc^2}} .$$
For H-α at 10 000 K this is $7.13\times10^{-5}$, about 46.8 pm; for the sodium D line from a 500 K vapour about 1.70 GHz; for hydrogen’s 21 cm line in a 100 K cloud about 10.1 kHz.
- **Pressure (collisional) broadening** shortens the time between phase interruptions and adds a Lorentzian width that grows with density.

**Comparing them.** For Lyman-α at 300 K the Doppler width (about 30.5 GHz) is some 300 times the natural width (99.8 MHz). Doppler-free techniques such as saturated absorption with counter-propagating beams recover the narrow natural line.

**The Franck–Condon principle.** In molecules, electronic transitions are so fast that the nuclei do not move during them; the strength of each vibrational band depends on the overlap of the vibrational wavefunctions.`,
    terms: [
      ['Selection rules', 'Conditions on quantum numbers for a transition to be allowed, here Δl = ±1, Δm_l = 0, ±1.'],
      ['Metastable state', 'An excited state with no allowed decay route, so it lives long.'],
      ['Doppler broadening', 'Gaussian broadening from the thermal motion of emitters.'],
      ['Pressure broadening', 'Lorentzian broadening from collisions.'],
      ['Franck–Condon principle', 'Electronic transitions happen at fixed nuclear positions.'],
    ],
    math: [
      [r`\Delta l=\pm1,\quad\Delta m_l=0,\pm1`, 'Electric-dipole selection rules for one electron.'],
      [r`\Delta\nu_D/\nu=\sqrt{8kT\ln2/mc^2}`, 'Doppler full width at half maximum.'],
    ],
    example: {
      title: 'How wide is H-α in a hot star?',
      q: r`Estimate the Doppler width of the 656.3 nm line from hydrogen at 10 000 K.`,
      a: r`$\sqrt{8\times0.8617\times0.6931/(1.008\times931.494\times10^6)}\approx7.13\times10^{-5}$, so $\Delta\lambda\approx656.3\times7.13\times10^{-5}\approx0.0468$ nm $=46.8$ pm.`,
    },
    pitfall: ['“A forbidden transition never happens.”', 'It is suppressed for electric dipoles but can proceed by weaker routes (magnetic dipole, electric quadrupole, two photons), giving long lifetimes.'],
    extension: ['Forbidden lines in nebulae', 'Lines such as [O III] at 500.7 nm are bright in nebulae because the gas is so thin that collisions cannot de-excite the metastable levels first.'],
    checks: [
      { p: 'What is the Doppler FWHM of H-α (656.3 nm, m = 1.008 u) at 10 000 K, in pm? One decimal.', hint: r`$\Delta\lambda=\lambda\sqrt{8kT\ln2/mc^2}$.`, num: 46.8, tol: 0.1, why: '656.3 nm × 7.134 × 10⁻⁵ ≈ 46.8 pm.' },
      { p: 'What is the Doppler FWHM of the sodium D line (589 nm, m = 22.99 u) at 500 K, in GHz? Two decimals.', hint: r`$\Delta\nu=(c/\lambda)\sqrt{8kT\ln2/mc^2}$.`, num: 1.7, tol: 0.01, why: '5.090 × 10¹⁴ Hz × 3.340 × 10⁻⁶ ≈ 1.70 GHz.' },
    ],
    qs: [
      nq('application', 'Counting (m_l of d, m_l of p) pairs, how many d → p components obey Δm_l = 0, ±1?', 9, 0, r`Each $m_p=-1,0,1$ pairs with three $m_d$: 9.`, 'Selection rules'),
      nq('application', 'What is the Doppler FWHM of hydrogen’s 21 cm line (1420.406 MHz) in a 100 K cloud, in kHz? One decimal.', 10.1, 0.1, r`$1.420406\times10^9\times7.133\times10^{-6}\approx10.1$ kHz.`, 'Doppler broadening'),
      nq('application', 'What is the Doppler FWHM of Lyman-α (121.57 nm) at 300 K, in GHz? One decimal.', 30.5, 0.1, r`$(c/\lambda)\sqrt{8kT\ln2/mc^2}\approx30.5$ GHz.`, 'Doppler broadening'),
      mc('concept', 'Why must Δl = ±1 in an electric-dipole transition?', [
        ['The photon carries one unit of angular momentum and the dipole operator flips parity', 'Correct.'],
        ['Because energy must be conserved', 'Energy conservation does not restrict l.'],
        ['Because spin must flip', 'Spin is unchanged in E1 transitions.'],
        ['It is an empirical rule with no explanation', 'It follows from the angular integrals.'],
      ], '⟨f|r|i⟩ vanishes unless l changes by one.', 'Selection rules'),
      mc('transfer', 'Hydrogen atoms are prepared in 2s in a vacuum. Why do they survive for a long time?', [
        ['2s → 1s is dipole-forbidden (Δl = 0), so 2s is metastable', 'Correct.'],
        ['2s lies below 1s', 'It lies 10.2 eV above.'],
        ['Vacuum stops all emission', 'Spontaneous emission happens in vacuum.'],
        ['2s decays only to 2p', 'They are nearly degenerate, so that rate is tiny.'],
      ], 'It decays slowly by two-photon emission.', 'Metastable state'),
      mc('interpretation', 'Cooling a gas sample from 400 K to 100 K narrows a spectral line by half. What dominated the width?', [
        ['Doppler broadening, which scales as √T', 'Correct.'],
        ['Natural broadening', 'It does not depend on temperature.'],
        ['Pressure broadening alone', 'That would not follow √T at fixed density.'],
        ['The spectrometer resolution', 'That would not change with temperature.'],
      ], '√(100/400) = 1/2.', 'Doppler broadening'),
    ],
  },
];

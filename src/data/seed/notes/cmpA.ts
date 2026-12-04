import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Condensed Matter Physics Units 1–4: crystal structure, lattice
 * vibrations, the free-electron model and band theory. Constants used
 * throughout: ħ = 1.054571817 × 10⁻³⁴ J s, mₑ = 9.1093837 × 10⁻³¹ kg,
 * e = 1.602176634 × 10⁻¹⁹ C, k_B = 1.380649 × 10⁻²³ J/K,
 * N_A = 6.02214076 × 10²³ mol⁻¹, R = 8.314 J/(mol K). Copper: n = 8.47 ×
 * 10²⁸ m⁻³ conduction electrons, ρ = 1.68 × 10⁻⁸ Ω m at room temperature.
 */
export const cmpA: NoteSpec[] = [
  {
    id: 'cmp-u1-1-1',
    title: 'Lattices and Unit Cells',
    core: r`A crystal is a pattern that repeats in space. The repeat is described by a **Bravais lattice**, the set of points $\mathbf R=n_1\mathbf a_1+n_2\mathbf a_2+n_3\mathbf a_3$ with integer $n_i$, and a **basis**, the group of atoms placed at every lattice point. Crystal = lattice + basis.

**Unit cells.** A *primitive* cell holds exactly one lattice point. The *conventional* cubic cell of side $a$ is often easier to draw:
- **simple cubic (sc):** corners only, 1 point per cell, 6 nearest neighbours;
- **body-centred cubic (bcc):** corners plus the centre, 2 per cell, 8 neighbours at $\sqrt3a/2$ (iron, sodium, tungsten);
- **face-centred cubic (fcc):** corners plus face centres, 4 per cell, 12 neighbours at $a/\sqrt2$ (copper, aluminium, gold).

**Packing fraction.** If touching atoms are hard spheres, the fraction of space they fill is $\pi/6=0.524$ for sc, $\sqrt3\pi/8=0.680$ for bcc and $\pi/(3\sqrt2)=0.740$ for fcc. Fcc and hexagonal close packing (hcp) both stack close-packed planes, ABCABC and ABAB, and share the maximum, 0.740. Diamond (fcc with a two-atom basis, as in silicon) has only 4 neighbours and fills 0.340.

**Density.** A cell with $n$ atoms of molar mass $M$ has density
$$\rho=\frac{nM}{N_Aa^3}.$$
For copper ($a=3.615$ Å, $M=63.546$ g/mol) this gives 8.93 g/cm³, against 8.96 g/cm³ measured. The same formula run backwards gives the lattice constant from the density.

**Ionic crystals.** Rock salt (NaCl) is an fcc lattice with a two-ion basis, Na⁺ at the origin and Cl⁻ at $(a/2,0,0)$: 4 formula units per conventional cell, each ion with 6 neighbours of the other kind.`,
    terms: [
      ['Bravais lattice', 'The points n₁a₁ + n₂a₂ + n₃a₃ at which a crystal’s pattern repeats.'],
      ['Unit cell', 'A cell that fills space when repeated; a primitive cell holds one lattice point.'],
      ['Coordination number', 'The number of nearest neighbours: 6, 8 and 12 in sc, bcc and fcc.'],
      ['Packing fraction', 'The fraction of space filled by touching hard spheres.'],
      ['Close packing', 'Stacking of close-packed planes, as in fcc and hcp, filling 0.740 of space.'],
    ],
    math: [
      [r`\rho=\dfrac{nM}{N_Aa^3}`, 'Density of a cubic crystal with n atoms per conventional cell.'],
      [r`f_{\text{fcc}}=\dfrac{\pi}{3\sqrt2}\approx0.740`, 'Packing fraction of fcc and hcp.'],
    ],
    example: {
      title: 'The density of copper',
      q: r`Copper is fcc with $a=3.615$ Å. Find its density.`,
      a: r`$\rho=4\times63.546/(6.022\times10^{23}\times(3.615\times10^{-8}\ \text{cm})^3)\approx8.93$ g/cm³.`,
    },
    pitfall: ['“A conventional cubic cell always holds one atom.”', 'Corner atoms are shared by 8 cells and face atoms by 2, so bcc holds 2 and fcc holds 4.'],
    extension: ['Quasicrystals', 'Some alloys give sharp diffraction with fivefold symmetry, which no lattice allows; they are ordered but never repeat, and earned Shechtman the 2011 Nobel Prize in Chemistry.'],
    checks: [
      { p: 'What fraction of space do touching spheres fill in an fcc crystal? Three decimals.', hint: r`Four spheres of radius $a/(2\sqrt2)$ in a cube of side $a$.`, num: 0.74, tol: 0.001, why: '4 × (4/3)π(a/2√2)³/a³ = π/(3√2) ≈ 0.740.' },
      { p: 'What density, in g/cm³, does fcc copper with a = 3.615 Å and M = 63.546 g/mol have? Two decimals.', hint: r`$\rho=4M/(N_Aa^3)$.`, num: 8.93, tol: 0.01, why: '254.18 g/(6.022 × 10²³ × 4.724 × 10⁻²³ cm³) ≈ 8.93 g/cm³.' },
    ],
    qs: [
      nq('application', 'How many atoms does the conventional cubic cell of a bcc crystal hold?', 2, 0, r`$8\times\tfrac18+1=2$.`, 'Unit cell'),
      nq('application', 'Aluminium is fcc with a = 4.05 Å. What is the nearest-neighbour distance, in Å? Two decimals.', 2.86, 0.01, r`$a/\sqrt2=4.05/1.414\approx2.86$ Å.`, 'Coordination number'),
      nq('application', 'Iron is bcc with density 7.874 g/cm³ and M = 55.845 g/mol. What is its lattice constant, in Å? Three decimals.', 2.867, 0.001, r`$a=(2M/(N_A\rho))^{1/3}\approx2.867$ Å.`, 'Bravais lattice'),
      mc('concept', 'Why do fcc and hcp crystals have the same packing fraction?', [
        ['Both stack identical close-packed planes; only the stacking order differs', 'Correct.'],
        ['Both have 8 nearest neighbours', 'Both have 12.'],
        ['Both are cubic', 'hcp is hexagonal.'],
        ['Their atoms are smaller', 'The fraction does not depend on atom size.'],
      ], 'ABCABC and ABAB stackings of the same planes both fill 0.740 of space.', 'Close packing'),
      mc('transfer', 'How many NaCl formula units are there in the conventional cubic cell of rock salt?', [
        ['4', 'Correct: an fcc lattice with a two-ion basis.'],
        ['1', 'That is the primitive cell.'],
        ['8', 'That counts the ions, not the formula units.'],
        ['2', 'That would be a bcc lattice.'],
      ], 'Four lattice points, each with one Na⁺ and one Cl⁻.', 'Bravais lattice'),
      mc('interpretation', 'A crystal’s measured density is 1 % below the value from its lattice constant and composition. What is the most likely explanation?', [
        ['About 1 % of the atomic sites are empty (vacancies)', 'Correct.'],
        ['The crystal is denser than ideal', 'It is less dense.'],
        ['The packing fraction is wrong', 'The packing fraction does not enter the density formula.'],
        ['Avogadro’s number is wrong by 1 %', 'It is known far better than that.'],
      ], 'Missing atoms lower the mass in each cell while a stays the same.', 'Unit cell'),
    ],
  },
  {
    id: 'cmp-u1-1-2',
    title: 'Reciprocal Lattice and Diffraction',
    core: r`X-rays, electrons and neutrons with wavelengths near 1 Å diffract from crystals, and the pattern of spots reveals the lattice.

**Bragg’s law.** Waves reflected from parallel planes a distance $d$ apart add in phase when
$$2d\sin\theta=n\lambda.$$
In a cubic crystal the planes with Miller indices $(hkl)$ are spaced $d_{hkl}=a/\sqrt{h^2+k^2+l^2}$. For silicon ($a=5.431$ Å) the (111) planes are 3.136 Å apart, so copper Kα X-rays (1.5406 Å) reflect at $\theta=14.22°$.

**The reciprocal lattice.** Vectors $\mathbf b_i$ with $\mathbf a_i\cdot\mathbf b_j=2\pi\delta_{ij}$ build a second lattice of vectors $\mathbf G=h\mathbf b_1+k\mathbf b_2+l\mathbf b_3$. Each $\mathbf G$ is normal to the $(hkl)$ planes with $|\mathbf G|=2\pi/d_{hkl}$. For simple cubic $\mathbf b_i=(2\pi/a)\hat{\mathbf x}_i$. The **Laue condition** says a wave scatters strongly when the change of wavevector is a reciprocal-lattice vector, $\mathbf k'-\mathbf k=\mathbf G$, which is Bragg’s law in another form.

**The structure factor.** With several atoms per cubic cell, the waves from them add with phases:
$$S_{hkl}=\sum_jf_je^{2\pi i(hx_j+ky_j+lz_j)}.$$
- **bcc** (atoms at 0 and $(\frac12,\frac12,\frac12)$): $S=f[1+(-1)^{h+k+l}]$, so peaks need $h+k+l$ even: (110), (200), (211), …
- **fcc**: $S\neq0$ only if $h,k,l$ are all even or all odd: (111), (200), (220), (311), (222), …

So the first peak of bcc iron is (110), at $2\theta=44.67°$ for Cu Kα, which gives $a=2.867$ Å.`,
    terms: [
      ['Bragg’s law', '2d sin θ = nλ for reflection from planes spaced d.'],
      ['Miller indices', 'The integers (hkl) that label a family of lattice planes.'],
      ['Reciprocal lattice', 'The lattice of vectors G with e^(iG·R) = 1 for every lattice vector R.'],
      ['Laue condition', 'Strong scattering when k′ − k equals a reciprocal-lattice vector.'],
      ['Structure factor', 'The sum of the waves from the atoms of the basis, which can cancel a peak.'],
    ],
    math: [
      [r`2d\sin\theta=n\lambda`, 'Bragg’s law.'],
      [r`d_{hkl}=\dfrac{a}{\sqrt{h^2+k^2+l^2}}`, 'Spacing of cubic (hkl) planes.'],
      [r`|\mathbf G_{hkl}|=2\pi/d_{hkl}`, 'Length of a reciprocal-lattice vector.'],
    ],
    example: {
      title: 'Silicon’s first peak',
      q: r`At what Bragg angle do Cu Kα X-rays (1.5406 Å) reflect from the (111) planes of silicon ($a=5.431$ Å)?`,
      a: r`$d=5.431/\sqrt3=3.136$ Å, so $\sin\theta=1.5406/6.271=0.2457$ and $\theta\approx14.22°$.`,
    },
    pitfall: ['“Every set of Miller indices gives a diffraction peak.”', 'The structure factor removes some: bcc has no (100) peak, because the body-centre atoms scatter exactly out of phase.'],
    extension: ['Neutrons see magnets', 'Neutrons carry a magnetic moment, so neutron diffraction also shows how spins are ordered; antiferromagnets show extra peaks at half-integer indices.'],
    checks: [
      { p: 'What is the spacing of the (111) planes of silicon (a = 5.431 Å), in Å? Three decimals.', hint: r`$d=a/\sqrt3$.`, num: 3.136, tol: 0.001, why: '5.431/1.7321 ≈ 3.136 Å.' },
      { p: 'At what Bragg angle θ, in degrees, do 1.5406 Å X-rays reflect from those planes (n = 1)? Two decimals.', hint: r`$\sin\theta=\lambda/2d$.`, num: 14.22, tol: 0.01, why: 'arcsin(1.5406/6.2712) ≈ 14.22°.' },
    ],
    qs: [
      nq('application', 'What is the smallest value of h² + k² + l² that gives a diffraction peak for an fcc crystal?', 3, 0, r`The (111) reflection, with all indices odd.`, 'Structure factor'),
      nq('application', 'What is |G| for the (100) planes of a simple cubic crystal with a = 3.00 Å, in Å⁻¹? Three decimals.', 2.094, 0.001, r`$2\pi/3.00\approx2.094$ Å⁻¹.`, 'Reciprocal lattice'),
      nq('application', 'Bcc iron’s (110) peak appears at 2θ = 44.67° with 1.5406 Å X-rays. What is a, in Å? Three decimals.', 2.867, 0.001, r`$d=1.5406/(2\sin22.335°)=2.027$ Å, $a=\sqrt2d\approx2.867$ Å.`, 'Bragg’s law'),
      mc('concept', 'Why does a bcc crystal give no (100) peak?', [
        ['Waves from the corner and body-centre atoms arrive exactly out of phase and cancel', 'Correct.'],
        ['The (100) planes do not exist in bcc', 'They exist; their reflection cancels.'],
        ['The X-rays are too long to see those planes', 'Those planes are the most widely spaced.'],
        ['The body-centre atoms do not scatter X-rays', 'They scatter as strongly as the corner atoms.'],
      ], 'S = f[1 + (−1)^(h+k+l)] = 0 when h + k + l is odd.', 'Structure factor'),
      mc('transfer', 'Which list gives the first four peaks of an fcc crystal, in order?', [
        ['(111), (200), (220), (311)', 'Correct.'],
        ['(100), (110), (111), (200)', 'That is simple cubic.'],
        ['(110), (200), (211), (220)', 'That is bcc.'],
        ['(111), (220), (311), (400)', 'That is diamond, which also loses (200).'],
      ], 'All indices even or all odd, in order of h² + k² + l² = 3, 4, 8, 11.', 'Miller indices'),
      mc('interpretation', 'When a sample is heated, all its diffraction peaks move to slightly smaller angles. What does this show?', [
        ['The lattice has expanded, so every plane spacing d is larger', 'Correct.'],
        ['The X-ray wavelength has shrunk', 'The source did not change.'],
        ['The crystal structure has changed from fcc to bcc', 'That would add and remove peaks.'],
        ['The atoms vibrate less', 'Heating makes them vibrate more; that weakens peaks without moving them.'],
      ], 'Bragg’s law: larger d gives smaller θ.', 'Bragg’s law'),
    ],
  },
  {
    id: 'cmp-u2-2-1',
    title: 'Vibrations of a Chain',
    core: r`Atoms in a crystal sit at the bottoms of potential wells and can vibrate. Because they are coupled, they move together in waves.

**A monatomic chain.** Atoms of mass $m$ spaced $a$ apart and joined by springs $K$ obey $m\ddot u_n=K(u_{n+1}-2u_n+u_{n-1})$. Trying $u_n=e^{i(kna-\omega t)}$ gives the **dispersion relation**
$$\omega(k)=2\sqrt{K/m}\,\bigl|\sin(ka/2)\bigr|.$$
- At small $k$ the wave is ordinary sound, $\omega\approx v_sk$ with $v_s=a\sqrt{K/m}$.
- Wavevectors $k$ and $k+2\pi/a$ describe the same motion, so all modes lie in the **first Brillouin zone** $-\pi/a<k\le\pi/a$.
- At the zone edge the frequency reaches $2\sqrt{K/m}$ and the group velocity $d\omega/dk$ is zero: a standing wave.

With $K=10$ N/m and $m=10^{-25}$ kg, $\omega_{\max}=2.0\times10^{13}$ rad/s and $v_s=3000$ m/s for $a=3$ Å.

**A diatomic chain.** With alternating masses $m<M$ there are two branches.
- The **acoustic** branch starts at $\omega=0$ (neighbours move together).
- The **optical** branch starts at $\sqrt{2K(1/m+1/M)}$ (neighbours move against each other; in an ionic crystal this motion couples to light).
- At the zone edge the branches end at $\sqrt{2K/M}$ and $\sqrt{2K/m}$, leaving a gap with no modes.

**Counting modes.** $N$ primitive cells with $p$ atoms each in three dimensions give $3pN$ modes: 3 acoustic branches and $3p-3$ optical ones.

**Phonons.** Each mode is a quantum oscillator with energies $(n+\frac12)\hbar\omega$. Its quanta are **phonons**: $\hbar\omega$ at $2\times10^{13}$ rad/s is 13.2 meV.`,
    terms: [
      ['Dispersion relation', 'ω(k), the frequency of a lattice wave as a function of its wavevector.'],
      ['Brillouin zone', 'The range −π/a < k ≤ π/a holding every distinct mode.'],
      ['Acoustic branch', 'Modes with ω → 0 as k → 0, in which neighbours move together.'],
      ['Optical branch', 'Modes in which neighbouring atoms of the basis move against each other.'],
      ['Phonon', 'A quantum of a lattice vibration, with energy ħω.'],
    ],
    math: [
      [r`\omega=2\sqrt{K/m}\,|\sin(ka/2)|`, 'Monatomic chain.'],
      [r`v_s=a\sqrt{K/m}`, 'Speed of sound.'],
      [r`\omega_{\text{edge}}=\sqrt{2K/M},\ \sqrt{2K/m}`, 'Diatomic chain at the zone edge.'],
    ],
    example: {
      title: 'The top of the band',
      q: r`Atoms of mass $10^{-25}$ kg are joined by springs of 10 N/m. What is the highest vibration frequency?`,
      a: r`$\omega_{\max}=2\sqrt{10/10^{-25}}=2\times10^{13}$ rad/s.`,
    },
    pitfall: ['“A wave with a shorter wavelength than 2a is a new, faster mode.”', 'Atoms exist only at lattice sites, so any k outside the first zone repeats a mode inside it.'],
    extension: ['Seeing phonons', 'Inelastic neutron scattering measures ω(k) directly: a neutron that creates a phonon loses energy ħω and momentum ħk.'],
    checks: [
      { p: 'What is the highest frequency of a monatomic chain with K = 10 N/m and m = 1.0 × 10⁻²⁵ kg, in units of 10¹³ rad/s? Two decimals.', hint: r`$2\sqrt{K/m}$.`, num: 2, tol: 0.01, why: '2√(10²⁶) = 2.00 × 10¹³ rad/s.' },
      { p: 'What is the speed of sound in that chain, with a = 3.0 Å, in m/s?', hint: r`$v_s=a\sqrt{K/m}$.`, num: 3000, tol: 1, why: '3 × 10⁻¹⁰ m × 10¹³ s⁻¹ = 3000 m/s.' },
    ],
    qs: [
      nq('application', 'How many optical branches does a three-dimensional crystal with two atoms per primitive cell have?', 3, 0, r`$3p-3=3$.`, 'Optical branch'),
      nq('application', 'A diatomic chain has K = 10 N/m, m = 2.0 × 10⁻²⁶ kg and M = 6.0 × 10⁻²⁶ kg. What is the optical frequency at the zone edge, in units of 10¹³ rad/s? Two decimals.', 3.16, 0.01, r`$\sqrt{2K/m}=\sqrt{10^{27}}\approx3.16\times10^{13}$ rad/s.`, 'Optical branch'),
      nq('application', 'For the same chain, what is the optical frequency at k = 0, in units of 10¹³ rad/s? Two decimals.', 3.65, 0.01, r`$\sqrt{2K(1/m+1/M)}=\sqrt{1.333\times10^{27}}\approx3.65\times10^{13}$ rad/s.`, 'Dispersion relation'),
      mc('concept', 'Why is the group velocity zero at the edge of the Brillouin zone?', [
        ['Waves there are Bragg-reflected by the lattice and form standing waves', 'Correct.'],
        ['The springs stop working at short wavelength', 'The springs act the same at every k.'],
        ['The frequency is zero there', 'It is at its maximum.'],
        ['The atoms are too heavy to move', 'They move; the pattern just does not travel.'],
      ], 'At k = π/a neighbours move exactly out of phase and the wave stands still.', 'Brillouin zone'),
      mc('transfer', 'Every atom in a crystal is replaced by a heavier isotope with the same springs. What happens to the phonon frequencies?', [
        ['They all fall by √(m/m′)', 'Correct.'],
        ['They are unchanged', 'ω depends on mass.'],
        ['They fall by m/m′', 'ω ∝ m^(−1/2).'],
        ['They rise', 'Heavier atoms vibrate more slowly.'],
      ], 'Every ω scales as 1/√m when K is fixed.', 'Phonon'),
      mc('interpretation', 'Neutron scattering finds a range of frequencies with no vibration modes at all. What does this suggest?', [
        ['The crystal has more than one atom (of different masses) per primitive cell', 'Correct: the gap separates acoustic and optical branches.'],
        ['The crystal is amorphous', 'A glass has no Brillouin zone and no clean gap.'],
        ['The springs are very stiff', 'Stiffness raises frequencies but does not open a gap.'],
        ['The neutrons were too slow', 'The gap is a property of the crystal.'],
      ], 'A monatomic lattice has one continuous branch; a basis opens a gap.', 'Optical branch'),
    ],
  },
  {
    id: 'cmp-u2-2-2',
    title: 'Heat Capacity of Solids',
    core: r`**Dulong and Petit.** Classically each atom is a three-dimensional oscillator with average energy $3k_BT$, so a mole of atoms has heat capacity
$$C=3R\approx24.94\ \text{J/(mol K)}.$$
Most elements are close to this at room temperature, but every solid falls below it on cooling, towards zero.

**Einstein (1907).** Treat every atom as a quantum oscillator of one frequency $\omega_E$. With $x=\Theta_E/T$ and $\Theta_E=\hbar\omega_E/k_B$,
$$C=3R\,\frac{x^2e^x}{(e^x-1)^2}.$$
At $T=\Theta_E$ this is $0.921\times3R$. For $T\ll\Theta_E$ it falls as $e^{-\Theta_E/T}$: the modes freeze out because $k_BT\ll\hbar\omega_E$. This explained the fall, but it falls too fast.

**Debye (1912).** Use sound waves, $\omega=v_sk$, up to a cut-off $\omega_D$ chosen so that there are $3N$ modes; $\Theta_D=\hbar\omega_D/k_B$. Low-frequency sound waves can always be excited, so at low temperature
$$C=\frac{12\pi^4}{5}R\left(\frac{T}{\Theta_D}\right)^3,$$
the **Debye $T^3$ law**, which matches experiment. For copper ($\Theta_D=343$ K, $\nu_D=k_B\Theta_D/h=7.15$ THz), $C=0.048$ J/(mol K) at 10 K.

**Metals** add a small electronic term, linear in $T$ (topic 3.2), which wins below a few kelvin.

| Solid | $\Theta_D$ (K) |
|---|---|
| Lead | 105 |
| Sodium | 158 |
| Copper | 343 |
| Iron | 470 |
| Diamond | 2230 |

Diamond, with stiff bonds and light atoms, is still far below $3R$ at room temperature.`,
    terms: [
      ['Dulong–Petit law', 'C = 3R per mole of atoms, the classical high-temperature limit.'],
      ['Einstein model', 'All atoms vibrate at one frequency ω_E.'],
      ['Debye model', 'Sound waves up to a cut-off ω_D, giving 3N modes.'],
      ['Debye temperature', 'Θ_D = ħω_D/k_B, the temperature above which all modes are excited.'],
      ['T³ law', 'The Debye heat capacity at T ≪ Θ_D.'],
    ],
    math: [
      [r`C_E=3R\,\dfrac{x^2e^x}{(e^x-1)^2},\ x=\Theta_E/T`, 'Einstein heat capacity.'],
      [r`C=\dfrac{12\pi^4}{5}R\left(\dfrac{T}{\Theta_D}\right)^3`, 'Debye law at low temperature.'],
    ],
    example: {
      title: 'Copper at 10 K',
      q: r`Use the Debye law to find copper’s heat capacity at 10 K ($\Theta_D=343$ K).`,
      a: r`$C=\tfrac{12\pi^4}{5}\times8.314\times(10/343)^3=1943.8\times2.478\times10^{-5}\approx0.048$ J/(mol K), 0.2 % of $3R$.`,
    },
    pitfall: ['“The Einstein model fails because it ignores quantum mechanics.”', 'It is quantum; it fails at low T because one frequency leaves out the low-frequency sound waves that dominate there.'],
    extension: ['Glasses', 'Amorphous solids show an extra heat capacity linear in T below 1 K, thought to come from atoms tunnelling between two nearby positions.'],
    checks: [
      { p: 'What is the Dulong–Petit heat capacity 3R, in J/(mol K)? Two decimals.', hint: r`$R=8.314$ J/(mol K).`, num: 24.94, tol: 0.01, why: '3 × 8.3145 ≈ 24.94 J/(mol K).' },
      { p: 'What does the Debye law give for copper (Θ_D = 343 K) at 10 K, in J/(mol K)? Four decimals.', hint: r`$\tfrac{12\pi^4}{5}R(T/\Theta_D)^3$.`, num: 0.0482, tol: 0.0001, why: '1943.8 × (10/343)³ ≈ 0.0482 J/(mol K).' },
    ],
    qs: [
      nq('application', 'In the Einstein model, what fraction of 3R is the heat capacity at T = Θ_E? Three decimals.', 0.921, 0.001, r`$x=1$: $e/(e-1)^2\approx0.921$.`, 'Einstein model'),
      nq('application', 'What is the Debye frequency ν_D = k_BΘ_D/h of copper (Θ_D = 343 K), in THz? Two decimals.', 7.15, 0.01, r`$1.380649\times10^{-23}\times343/6.626\times10^{-34}\approx7.15\times10^{12}$ Hz.`, 'Debye temperature'),
      nq('application', 'At what temperature, in K, does the Debye law give copper 1 % of 3R? One decimal.', 17.3, 0.1, r`$(4\pi^4/5)(T/343)^3=0.01$ gives $T/343=0.0504$, so $T\approx17.3$ K.`, 'T³ law'),
      mc('concept', 'Why does the heat capacity of every solid fall towards zero at low temperature?', [
        ['Vibration modes with ħω ≫ k_BT cannot be excited and stop storing energy', 'Correct.'],
        ['The atoms stop moving entirely', 'Zero-point motion remains.'],
        ['The solid contracts', 'Contraction is far too small to matter.'],
        ['Electrons absorb all the heat', 'Electrons contribute even less except at the lowest T.'],
      ], 'Quantised modes freeze out when k_BT is below their spacing.', 'Einstein model'),
      mc('transfer', 'Diamond has Θ_D ≈ 2230 K. How does its heat capacity at 300 K compare with 3R?', [
        ['Far below it, because 300 K is much less than Θ_D', 'Correct.'],
        ['Equal to it, as Dulong and Petit predicted', 'That needs T ≳ Θ_D.'],
        ['Above it', 'The vibrational heat capacity never exceeds 3R.'],
        ['Exactly 0.921 × 3R', 'That is the Einstein value at T = Θ_E.'],
      ], 'Most of diamond’s stiff, light-atom modes are frozen at room temperature.', 'Debye temperature'),
      mc('interpretation', 'Below 20 K, data for an insulator fall as T³, while the Einstein curve falls much faster. What does this tell us?', [
        ['Low-frequency acoustic modes exist, which one Einstein frequency leaves out', 'Correct.'],
        ['The insulator has free electrons', 'Free electrons give a term linear in T.'],
        ['The measurement is wrong', 'The T³ law is well established.'],
        ['Θ_E is too low', 'Changing Θ_E keeps the exponential fall.'],
      ], 'Sound waves of any low frequency can be excited, giving T³.', 'T³ law'),
    ],
  },
  {
    id: 'cmp-u3-3-1',
    title: 'The Drude Model',
    core: r`Drude (1900) treated the conduction electrons of a metal as a classical gas of charges that are scattered at random, on average once every **relaxation time** $\tau$.

**Conductivity.** Between collisions a field $E$ accelerates each electron; a collision resets its velocity at random. The mean velocity is the **drift velocity**
$$v_d=\frac{e\tau E}{m},\qquad J=nev_d=\sigma E,\qquad\sigma=\frac{ne^2\tau}{m}.$$
Copper has $n=8.47\times10^{28}$ m⁻³ and $\rho=1/\sigma=1.68\times10^{-8}$ Ω m, so $\tau=m/(\rho ne^2)\approx2.5\times10^{-14}$ s. A current of 1 A in a 1 mm² copper wire drifts at only $7.4\times10^{-5}$ m/s. The **mobility** $\mu=e\tau/m=v_d/E$ is about 44 cm²/(V s).

**Matthiessen’s rule.** Independent scattering rates add, $1/\tau=1/\tau_{\text{phonon}}+1/\tau_{\text{impurity}}$, so resistivities add. Cooling removes phonon scattering and leaves a *residual resistivity* from impurities.

**The Hall effect.** In a magnetic field $B$ the carriers are pushed sideways until a transverse field balances them. The Hall coefficient
$$R_H=\frac{E_y}{J_xB}=\frac{1}{nq}$$
is $-1/(ne)=-7.37\times10^{-11}$ m³/C for copper, and gives the density *and sign* of the carriers. Some metals (aluminium, zinc) have a positive $R_H$, which Drude’s model cannot explain; band theory does (holes, topic 4.2).

**Wiedemann–Franz.** Thermal and electrical conductivities of metals have a nearly universal ratio $\kappa/\sigma T=L$. With the quantum (Sommerfeld) treatment, $L=\frac{\pi^2}{3}(k_B/e)^2=2.44\times10^{-8}$ W Ω/K². Drude’s classical estimate came close only by a lucky cancellation of two large errors.`,
    terms: [
      ['Relaxation time', 'τ, the mean time between collisions of a conduction electron.'],
      ['Drift velocity', 'The mean velocity eτE/m of the electrons in a field.'],
      ['Mobility', 'μ = eτ/m, the drift velocity per unit field.'],
      ['Hall coefficient', 'R_H = 1/(nq), from the transverse field in a magnetic field.'],
      ['Matthiessen’s rule', 'Scattering rates, and so resistivities, from independent causes add.'],
    ],
    math: [
      [r`\sigma=\dfrac{ne^2\tau}{m}`, 'Drude conductivity.'],
      [r`R_H=\dfrac{1}{nq}`, 'Hall coefficient.'],
      [r`L=\dfrac{\pi^2}{3}\left(\dfrac{k_B}{e}\right)^2`, 'Lorenz number.'],
    ],
    example: {
      title: 'How slowly electrons drift',
      q: r`A copper wire of cross-section 1 mm² carries 1 A. Find the drift velocity.`,
      a: r`$v_d=I/(neA)=1/(8.47\times10^{28}\times1.602\times10^{-19}\times10^{-6})\approx7.4\times10^{-5}$ m/s, about a quarter of a metre per hour.`,
    },
    pitfall: ['“Electrons in a wire move at nearly light speed, which is why the lamp lights at once.”', 'They drift at under a millimetre per second; the signal travels as an electromagnetic wave along the wire.'],
    extension: ['Electrons as a fluid', 'In very clean graphene, electrons collide with each other more often than with defects and flow like a viscous fluid, with whirlpools and Poiseuille profiles.'],
    checks: [
      { p: 'From ρ = 1.68 × 10⁻⁸ Ω m and n = 8.47 × 10²⁸ m⁻³, what is copper’s relaxation time, in units of 10⁻¹⁴ s? Two decimals.', hint: r`$\tau=m/(\rho ne^2)$.`, num: 2.49, tol: 0.01, why: '9.109 × 10⁻³¹/(1.68 × 10⁻⁸ × 8.47 × 10²⁸ × 2.567 × 10⁻³⁸) ≈ 2.49 × 10⁻¹⁴ s.' },
      { p: 'What is the drift velocity for 1 A in a 1 mm² copper wire, in units of 10⁻⁵ m/s? Two decimals.', hint: r`$v_d=I/(neA)$.`, num: 7.37, tol: 0.01, why: '1/(8.47 × 10²⁸ × 1.602 × 10⁻¹⁹ × 10⁻⁶) ≈ 7.37 × 10⁻⁵ m/s.' },
    ],
    qs: [
      nq('application', 'What is copper’s Hall coefficient, in units of 10⁻¹¹ m³/C? Two decimals.', -7.37, 0.01, r`$-1/(ne)=-1/(8.47\times10^{28}\times1.602\times10^{-19})\approx-7.37\times10^{-11}$ m³/C.`, 'Hall coefficient'),
      nq('application', 'What is copper’s electron mobility, in cm²/(V s)? One decimal.', 43.9, 0.1, r`$\mu=1/(\rho ne)\approx4.39\times10^{-3}$ m²/(V s) = 43.9 cm²/(V s).`, 'Mobility'),
      nq('application', 'What is the Lorenz number π²/3 (k_B/e)², in units of 10⁻⁸ W Ω/K²? Two decimals.', 2.44, 0.01, r`$3.290\times(8.617\times10^{-5})^2\approx2.44\times10^{-8}$.`, 'Relaxation time'),
      mc('concept', 'Why do some metals have a positive Hall coefficient?', [
        ['Their current is carried mainly by holes near the top of a band, which act as positive charges', 'Correct.'],
        ['Their electrons have positive charge', 'Electrons are always negative.'],
        ['The magnetic field is reversed', 'R_H is defined independently of the field’s sign.'],
        ['Their ions move instead of the electrons', 'Ions are fixed in the lattice.'],
      ], 'Band theory, not Drude’s gas, explains hole-like carriers.', 'Hall coefficient'),
      mc('transfer', 'Adding impurities to copper doubles its total scattering rate at room temperature. What happens to the resistivity?', [
        ['It doubles', 'Correct: ρ ∝ 1/τ.'],
        ['It halves', 'More scattering means more resistance.'],
        ['It is unchanged, because n is unchanged', 'τ enters σ directly.'],
        ['It rises fourfold', 'ρ is linear in the scattering rate.'],
      ], 'ρ = m/(ne²τ), and 1/τ doubled.', 'Matthiessen’s rule'),
      mc('interpretation', 'On cooling, a copper wire’s resistivity falls and then levels off at a small constant value below about 20 K. What explains the plateau?', [
        ['Phonon scattering has frozen out, leaving scattering by impurities and defects', 'Correct.'],
        ['Copper becomes a superconductor', 'Copper does not superconduct.'],
        ['The electron density falls to a constant', 'n hardly changes in a metal.'],
        ['The thermometer is wrong', 'The residual resistivity is real and depends on purity.'],
      ], 'Matthiessen’s rule: the impurity term remains when the phonon term vanishes.', 'Matthiessen’s rule'),
    ],
  },
  {
    id: 'cmp-u3-3-2',
    title: 'The Fermi Gas',
    core: r`Electrons are fermions, so no two can share a state. Sommerfeld (1928) kept Drude’s free electrons but filled their states with the Pauli principle.

**Filling the states.** In a box of volume $V$ the allowed wavevectors form a grid with one point per $(2\pi)^3/V$, and each holds two spins. At $T=0$ the $N$ electrons fill a sphere of radius $k_F$:
$$2\cdot\frac{\tfrac43\pi k_F^3}{(2\pi)^3/V}=N\quad\Rightarrow\quad k_F=(3\pi^2n)^{1/3},\qquad E_F=\frac{\hbar^2k_F^2}{2m}.$$
For copper ($n=8.47\times10^{28}$ m⁻³): $k_F=1.36\times10^{10}$ m⁻¹, $E_F=7.03$ eV, Fermi velocity $v_F=\hbar k_F/m=1.57\times10^6$ m/s and **Fermi temperature** $T_F=E_F/k_B=8.16\times10^4$ K. Room temperature is tiny by comparison, so the electron gas is *degenerate*.

**Density of states.** The number of states per unit energy grows as $g(E)\propto\sqrt E$, with $g(E_F)=3N/2E_F$.

**Heat capacity.** Only electrons within about $k_BT$ of $E_F$ can be excited, so instead of the classical $\frac32nk_B$,
$$C_{\text{el}}=\frac{\pi^2}{2}nk_B\frac{T}{T_F}.$$
At 300 K in copper this is only 1.2 % of the classical value, which is why electrons add almost nothing to a metal’s heat capacity at room temperature. Below a few kelvin, though, this linear term beats the phonons’ $T^3$.

**Fixing Drude.** Electrons now move at $v_F$, not at a thermal speed, so the mean free path is $\ell=v_F\tau\approx40$ nm in copper, about 150 atomic spacings.`,
    terms: [
      ['Fermi energy', 'The energy of the highest filled state at T = 0.'],
      ['Fermi wavevector', 'k_F = (3π²n)^(1/3), the radius of the filled sphere.'],
      ['Fermi velocity', 'v_F = ħk_F/m, the speed of electrons at the Fermi surface.'],
      ['Density of states', 'The number of states per unit energy, ∝ √E for free electrons.'],
      ['Fermi temperature', 'T_F = E_F/k_B, tens of thousands of kelvin in metals.'],
    ],
    math: [
      [r`k_F=(3\pi^2n)^{1/3}`, 'Fermi wavevector.'],
      [r`E_F=\dfrac{\hbar^2k_F^2}{2m}`, 'Fermi energy.'],
      [r`C_{\text{el}}=\dfrac{\pi^2}{2}nk_B\dfrac{T}{T_F}`, 'Electronic heat capacity per unit volume.'],
    ],
    example: {
      title: 'The Fermi energy of copper',
      q: r`Find $E_F$ for $n=8.47\times10^{28}$ m⁻³.`,
      a: r`$k_F=(3\pi^2\times8.47\times10^{28})^{1/3}=1.359\times10^{10}$ m⁻¹, so $E_F=\hbar^2k_F^2/2m=1.127\times10^{-18}$ J $\approx7.03$ eV.`,
    },
    pitfall: ['“At absolute zero all electrons sit at zero energy.”', 'The Pauli principle forces them to fill states up to E_F, several eV.'],
    extension: ['White dwarfs', 'The same degeneracy pressure of electrons holds up white dwarf stars, up to the Chandrasekhar limit of about 1.4 solar masses.'],
    checks: [
      { p: 'What is the Fermi energy of copper (n = 8.47 × 10²⁸ m⁻³), in eV? Two decimals.', hint: r`$E_F=\hbar^2(3\pi^2n)^{2/3}/2m$.`, num: 7.03, tol: 0.01, why: 'k_F = 1.359 × 10¹⁰ m⁻¹ gives 7.03 eV.' },
      { p: 'What is copper’s Fermi velocity, in units of 10⁶ m/s? Two decimals.', hint: r`$v_F=\hbar k_F/m$.`, num: 1.57, tol: 0.01, why: '1.0546 × 10⁻³⁴ × 1.359 × 10¹⁰/9.109 × 10⁻³¹ ≈ 1.57 × 10⁶ m/s.' },
    ],
    qs: [
      nq('application', 'What is copper’s Fermi temperature, in units of 10⁴ K? Two decimals.', 8.16, 0.01, r`$7.03\ \text{eV}/k_B\approx8.16\times10^4$ K.`, 'Fermi temperature'),
      nq('application', 'Sodium has n = 2.65 × 10²⁸ m⁻³. What is its Fermi energy, in eV? Two decimals.', 3.24, 0.01, r`$k_F=0.922\times10^{10}$ m⁻¹ gives $E_F\approx3.24$ eV.`, 'Fermi energy'),
      nq('application', 'At 300 K, what is copper’s electronic heat capacity as a fraction of the classical (3/2)nk_B? Four decimals.', 0.0121, 0.0001, r`$(\pi^2/3)(T/T_F)=3.290\times300/81\,612\approx0.0121$.`, 'Density of states'),
      mc('concept', 'Why can only electrons near the Fermi energy absorb heat?', [
        ['Deeper electrons have no empty states within k_BT above them', 'Correct: the Pauli principle blocks them.'],
        ['Deeper electrons are bound to atoms', 'They are free; their target states are full.'],
        ['Only fast electrons collide with phonons', 'This is about available states, not collisions.'],
        ['Deeper electrons have zero spin', 'All electrons have spin ½.'],
      ], 'Thermal excitation needs an empty final state about k_BT higher.', 'Fermi energy'),
      mc('transfer', 'A metal’s electron density is doubled. By what factor does E_F change?', [
        ['2^(2/3) ≈ 1.59', 'Correct: E_F ∝ n^(2/3).'],
        ['2', 'E_F is not linear in n.'],
        ['2^(1/3) ≈ 1.26', 'That is k_F.'],
        ['It is unchanged', 'More electrons must fill higher states.'],
      ], 'E_F ∝ k_F² ∝ n^(2/3).', 'Fermi wavevector'),
      mc('interpretation', 'A metal’s measured low-temperature heat capacity C = γT has γ ten times the free-electron value. What does this suggest?', [
        ['The electrons behave as if about ten times heavier, raising the density of states at E_F', 'Correct: a heavy-fermion metal.'],
        ['The metal has ten times fewer electrons', 'Fewer electrons would lower γ.'],
        ['Phonons give the linear term', 'Phonons give T³.'],
        ['The Pauli principle fails', 'γ ∝ g(E_F) ∝ m*.'],
      ], 'γ is proportional to the density of states at the Fermi energy, which grows with effective mass.', 'Density of states'),
    ],
  },
  {
    id: 'cmp-u4-4-1',
    title: 'Bloch’s Theorem and Band Gaps',
    core: r`In a crystal the electrons feel a periodic potential, $U(x+a)=U(x)$.

**Bloch’s theorem.** The energy eigenstates can be chosen as plane waves modulated by a function with the lattice’s period:
$$\psi_k(x)=e^{ikx}u_k(x),\qquad u_k(x+a)=u_k(x),$$
so that $\psi_k(x+a)=e^{ika}\psi_k(x)$. As for phonons, $k$ can be kept in the first Brillouin zone, and each $k$ now has a series of energies $E_n(k)$, the **bands**.

**Nearly free electrons.** Start from free electrons, $E=\hbar^2k^2/2m$, and switch on a weak potential with Fourier component $U_G$ at $G=2\pi/a$. At the zone edge $k=\pi/a$ the waves $e^{\pm i\pi x/a}$ have the same energy $E_0=\hbar^2\pi^2/2ma^2$ and are Bragg-reflected into each other. The potential mixes them into two standing waves:
- one piles electron density on the ions, at energy $E_0-|U_G|$;
- the other piles it between them, at $E_0+|U_G|$.

A **band gap** $E_g=2|U_G|$ opens. For $a=3$ Å, $E_0=4.18$ eV.

**Counting states.** A chain of $N$ cells has $N$ allowed $k$ in the zone, and with spin each band holds $2N$ electrons. So:
- one valence electron per cell half-fills a band: a **metal** (sodium, copper);
- two per cell can fill a band exactly: an **insulator** or **semiconductor**, unless bands overlap in three dimensions, as they do in magnesium and calcium.

In a half-filled one-dimensional band, $k_F=\pi/2a$.

**Gaps and light.** A photon with $h\nu<E_g$ cannot lift an electron across the gap. Silicon ($E_g=1.12$ eV) absorbs light with $\lambda$ shorter than about 1100 nm; materials with $E_g>3.1$ eV are transparent to all visible light.`,
    terms: [
      ['Bloch’s theorem', 'ψ_k(x) = e^(ikx)u_k(x) with u_k periodic.'],
      ['Band', 'A continuous range of allowed energies E_n(k) across the Brillouin zone.'],
      ['Band gap', 'An energy range with no states, 2|U_G| in the nearly-free model.'],
      ['Nearly free electrons', 'Free electrons perturbed by a weak periodic potential.'],
      ['Metal and insulator', 'Partly filled top band versus full bands separated by a gap.'],
    ],
    math: [
      [r`\psi_k(x+a)=e^{ika}\psi_k(x)`, 'Bloch’s theorem.'],
      [r`E_\pm=\dfrac{\hbar^2\pi^2}{2ma^2}\pm|U_G|`, 'Energies at the zone edge.'],
      [r`2N`, 'Electrons per band in N cells.'],
    ],
    example: {
      title: 'The gap edge',
      q: r`For $a=3.0$ Å and $|U_G|=0.60$ eV, where is the top of the lowest band?`,
      a: r`$E_0=\hbar^2\pi^2/2ma^2=4.18$ eV, so the band ends at $4.18-0.60=3.58$ eV and the next begins at 4.78 eV.`,
    },
    pitfall: ['“Insulators have no electrons free to move because they are all tied to atoms.”', 'Electrons in a full band are delocalised too; a full band simply carries no net current.'],
    extension: ['Photonic crystals', 'Light in a material with periodic refractive index also obeys Bloch’s theorem and can have photonic band gaps, which is how some butterfly wings get their colour.'],
    checks: [
      { p: 'What is the free-electron energy ħ²π²/2ma² at the zone edge for a = 3.0 Å, in eV? Two decimals.', hint: r`$\hbar^2(\pi/a)^2/2m_e$.`, num: 4.18, tol: 0.01, why: '(1.0546 × 10⁻³⁴)² × 1.0966 × 10²⁰/(2 × 9.109 × 10⁻³¹) = 6.69 × 10⁻¹⁹ J ≈ 4.18 eV.' },
      { p: 'With |U_G| = 0.60 eV, at what energy does the lowest band end, in eV? Two decimals.', hint: r`$E_0-|U_G|$.`, num: 3.58, tol: 0.01, why: '4.18 − 0.60 = 3.58 eV.' },
    ],
    qs: [
      nq('application', 'How many electrons, counting spin, can one band hold in a chain of 1000 cells?', 2000, 0, r`$2N=2000$.`, 'Band'),
      nq('application', 'A one-dimensional chain with a = 3.0 Å has one electron per cell. What is k_F, in nm⁻¹? Two decimals.', 5.24, 0.01, r`$k_F=\pi/2a=\pi/0.6\ \text{nm}\approx5.24$ nm⁻¹.`, 'Metal and insulator'),
      nq('application', 'A semiconductor starts to absorb light at 1100 nm. What is its band gap, in eV? Two decimals.', 1.13, 0.01, r`$hc/\lambda=1239.84/1100\approx1.13$ eV.`, 'Band gap'),
      mc('concept', 'Why does a gap open exactly at the zone edge k = π/a?', [
        ['There the waves e^(±iπx/a) are Bragg-reflected into each other and form two standing waves of different energy', 'Correct.'],
        ['The electrons stop moving there', 'The standing waves are the reason, not a halt.'],
        ['The potential is strongest there', 'U(x) does not depend on k.'],
        ['The density of states is zero there', 'The gap causes that, not the other way round.'],
      ], 'Degenerate waves mixed by U_G split by 2|U_G|.', 'Band gap'),
      mc('transfer', 'Magnesium has two valence electrons per atom, enough to fill a band, yet it is a metal. Why?', [
        ['In three dimensions its bands overlap in energy, so both are partly filled', 'Correct.'],
        ['One electron is always bound to the atom', 'Both are valence electrons.'],
        ['Its band gap is negative by definition', 'Overlap is the physical point.'],
        ['Metals can hold more than 2N electrons per band', 'A band always holds 2N.'],
      ], 'Counting only works if the bands do not overlap.', 'Metal and insulator'),
      mc('interpretation', 'A crystal is completely transparent to visible light (400–700 nm). What can you say about its band gap?', [
        ['It is larger than about 3.1 eV', 'Correct: 400 nm photons carry 3.1 eV.'],
        ['It is zero', 'A metal reflects visible light.'],
        ['It is about 1 eV', 'Then visible light would be absorbed.'],
        ['Nothing at all', 'Transparency bounds the gap from below.'],
      ], 'No visible photon can cross a gap above 3.1 eV.', 'Band gap'),
    ],
  },
  {
    id: 'cmp-u4-4-2',
    title: 'Tight Binding and Effective Mass',
    core: r`The opposite limit to nearly free electrons: start from atoms, each with one orbital of energy $\varepsilon_0$, and let an electron **hop** to a neighbour with amplitude $t$.

**The tight-binding band.** On a chain the Bloch states $\sum_ne^{ikna}|n\rangle$ have energy
$$E(k)=\varepsilon_0-2t\cos ka.$$
- The **bandwidth** is $4t$: strong overlap gives a wide band, weak overlap a narrow one.
- Each atomic level becomes one band of $N$ states, so the band picture connects smoothly to separate atoms.

**Group velocity.** A wave packet moves at
$$v=\frac1\hbar\frac{dE}{dk}=\frac{2ta}{\hbar}\sin ka.$$
It is zero at the bottom and top of the band and largest, $2ta/\hbar$, at the middle; for $t=1$ eV and $a=3$ Å that is $9.1\times10^5$ m/s.

**Effective mass.** Near the band bottom $E\approx\varepsilon_0-2t+ta^2k^2$, which looks like a free particle with
$$m^*=\frac{\hbar^2}{d^2E/dk^2}=\frac{\hbar^2}{2ta^2},$$
$0.42\,m_e$ for $t=1$ eV, $a=3$ Å. Near the top of the band the curvature is negative, so $m^*<0$.

**Holes.** A nearly full band is best described by its few empty states. They respond to fields like particles with charge $+e$ and positive mass, called **holes**. Holes explain positive Hall coefficients.

**Bloch oscillations.** A steady force $F=-eE$ changes $k$ at a constant rate, $\hbar\dot k=F$. With no scattering, $k$ crosses the zone and the electron oscillates instead of accelerating forever, with period $T_B=2\pi\hbar/(eEa)$. In metals $T_B$ (14 ps at $10^6$ V/m) is far longer than $\tau\sim10^{-14}$ s, so the oscillations are seen only in clean artificial lattices.`,
    terms: [
      ['Tight binding', 'Bands built from atomic orbitals coupled by a hopping amplitude t.'],
      ['Bandwidth', 'The energy range of a band, 4t on a chain.'],
      ['Group velocity', 'v = (1/ħ)dE/dk, the speed of a wave packet.'],
      ['Effective mass', 'm* = ħ²/(d²E/dk²), the mass that makes a band electron respond like a free one.'],
      ['Hole', 'An empty state in a nearly full band, behaving as a positive carrier.'],
    ],
    math: [
      [r`E(k)=\varepsilon_0-2t\cos ka`, 'Tight-binding chain.'],
      [r`m^*=\dfrac{\hbar^2}{2ta^2}`, 'Effective mass at the band bottom.'],
      [r`T_B=\dfrac{2\pi\hbar}{eEa}`, 'Bloch oscillation period.'],
    ],
    example: {
      title: 'A light band',
      q: r`Find $m^*/m_e$ at the bottom of a chain band with $t=1.0$ eV and $a=3.0$ Å.`,
      a: r`$m^*=\hbar^2/(2ta^2)=1.112\times10^{-68}/(2\times1.602\times10^{-19}\times9\times10^{-20})=3.86\times10^{-31}$ kg $=0.423\,m_e$.`,
    },
    pitfall: ['“A hole is a positron in the crystal.”', 'A hole is the collective response of a nearly full band with one electron missing; nothing positive has been added.'],
    extension: ['Heavy fermions', 'In some cerium and uranium compounds, f-electron bands are so narrow that m* reaches hundreds of electron masses.'],
    checks: [
      { p: 'What is m*/mₑ at the band bottom for t = 1.0 eV and a = 3.0 Å? Three decimals.', hint: r`$m^*=\hbar^2/(2ta^2)$.`, num: 0.423, tol: 0.001, why: '3.856 × 10⁻³¹/9.109 × 10⁻³¹ ≈ 0.423.' },
      { p: 'What is the largest group velocity in that band, in units of 10⁵ m/s? Two decimals.', hint: r`$2ta/\hbar$.`, num: 9.12, tol: 0.01, why: '2 × 1.602 × 10⁻¹⁹ × 3 × 10⁻¹⁰/1.0546 × 10⁻³⁴ ≈ 9.12 × 10⁵ m/s.' },
    ],
    qs: [
      nq('application', 'What is the bandwidth of a tight-binding chain with t = 0.25 eV, in eV? Two decimals.', 1, 0.01, r`$4t=1.00$ eV.`, 'Bandwidth'),
      nq('application', 'What is the Bloch oscillation period for E = 1.0 × 10⁶ V/m and a = 3.0 Å, in ps? One decimal.', 13.8, 0.1, r`$2\pi\hbar/(eEa)=6.626\times10^{-34}/(4.807\times10^{-23})\approx13.8$ ps.`, 'Group velocity'),
      nq('application', 'What is m*/mₑ at the band bottom for t = 0.5 eV and a = 3.0 Å? Three decimals.', 0.847, 0.001, r`Half the hopping doubles the mass: $2\times0.4233\approx0.847$.`, 'Effective mass'),
      mc('concept', 'What does a negative effective mass near the top of a band mean?', [
        ['A force accelerates the electron the opposite way, because the band curves downward', 'Correct: this is why holes are used.'],
        ['The electron has negative inertia in free space', 'm* describes the band, not the bare electron.'],
        ['The electron cannot move', 'It moves; v = (1/ħ)dE/dk.'],
        ['The band has no states there', 'The states exist; their curvature is negative.'],
      ], 'm* = ħ²/(d²E/dk²) < 0 where E(k) has a maximum.', 'Effective mass'),
      mc('transfer', 'The atoms of a crystal are pulled further apart, so the orbitals overlap less. What happens?', [
        ['t falls, the band narrows and the effective mass grows', 'Correct.'],
        ['t rises and the band widens', 'Less overlap means smaller t.'],
        ['The band gap disappears', 'Narrowing bands tend to widen gaps.'],
        ['m* is unchanged', 'm* ∝ 1/t.'],
      ], 'Bandwidth 4t, m* = ħ²/(2ta²).', 'Tight binding'),
      mc('interpretation', 'Why are Bloch oscillations not seen in ordinary copper wire?', [
        ['Electrons scatter after about 10⁻¹⁴ s, long before completing one period of about 10⁻¹¹ s', 'Correct.'],
        ['Copper has no band structure', 'It has one.'],
        ['The field in a wire is always zero', 'A current needs a field.'],
        ['Bloch oscillations need holes', 'They concern any band electron.'],
      ], 'τ ≪ T_B, so scattering resets k before it crosses the zone.', 'Group velocity'),
    ],
  },
];

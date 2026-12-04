import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Atomic & Molecular Physics Units 1–3: the hydrogen atom and fine
 * structure, multi-electron atoms, atoms in fields. Constants used
 * throughout: Rydberg energy 13.606 eV (infinite nuclear mass), hc =
 * 1239.84 eV nm, h = 4.1357 × 10⁻¹⁵ eV s, α = 1/137.036, μ_B = 5.788 ×
 * 10⁻⁵ eV/T, a₀ = 0.052918 nm.
 */
export const ampA: NoteSpec[] = [
  {
    id: 'amp-u1-1-1',
    title: 'The Hydrogen Spectrum',
    core: r`Solving the Schrödinger equation for an electron bound to a proton gives energy levels that depend only on the **principal quantum number** $n$:
$$E_n=-\frac{13.606\ \text{eV}}{n^2},\qquad n=1,2,3,\dots$$
Each $n$ holds orbitals with $l=0,\dots,n-1$ and $m_l=-l,\dots,l$, so $n^2$ states before spin.

**Spectral lines.** A jump from $n_u$ down to $n_l$ emits a photon with
$$\frac{hc}{\lambda}=13.606\ \text{eV}\left(\frac1{n_l^2}-\frac1{n_u^2}\right).$$
With $hc=1239.84$ eV nm:
- **Lyman series** ($n_l=1$, ultraviolet): Lyman-α at 121.5 nm.
- **Balmer series** ($n_l=2$, visible): H-α ($3\to2$) at 656.1 nm, and the series limit at 364.5 nm.
- **Paschen series** ($n_l=3$, infrared).

(Measured wavelengths are slightly longer, 656.3 nm for H-α in air, because the proton’s finite mass and the air change the numbers a little. The course uses the infinite-mass Rydberg energy throughout.)

**Sizes.** The most probable radius in the ground state is the Bohr radius $a_0=0.0529$ nm, and orbits scale as $n^2a_0$: about 0.476 nm for $n=3$.

**Ionisation.** Removing the electron from level $n$ takes $13.606/n^2$ eV: 13.6 eV from the ground state, 3.40 eV from $n=2$.`,
    terms: [
      ['Principal quantum number', 'n = 1, 2, 3, …, fixing the energy of a hydrogen level.'],
      ['Rydberg energy', '13.606 eV, the binding energy of hydrogen’s ground state (infinite nuclear mass).'],
      ['Balmer series', 'Lines ending on n = 2, in the visible.'],
      ['Series limit', 'The shortest wavelength of a series, from n = ∞.'],
      ['Bohr radius', 'a₀ = 0.0529 nm, the length scale of the hydrogen atom.'],
    ],
    math: [
      [r`E_n=-13.606\ \text{eV}/n^2`, 'Hydrogen energy levels.'],
      [r`hc/\lambda=13.606\ \text{eV}\,(1/n_l^2-1/n_u^2)`, 'Wavelength of a transition.'],
    ],
    example: {
      title: 'The red Balmer line',
      q: r`What wavelength does hydrogen emit in the $3\to2$ transition?`,
      a: r`$\Delta E=13.606(1/4-1/9)=1.890$ eV, so $\lambda=1239.84/1.890\approx656.1$ nm, the red H-α line.`,
    },
    pitfall: ['“The electron moves in a circular orbit of radius n²a₀.”', 'It has a probability cloud; n²a₀ sets the size scale, not a fixed path.'],
    extension: ['Hydrogen-like ions', 'For a nucleus of charge Z with one electron, energies scale as Z²: He⁺ has a ground state of −54.4 eV.'],
    checks: [
      { p: 'What wavelength, in nm, does hydrogen emit in the 3 → 2 transition? One decimal.', hint: r`$\lambda=1239.84/(13.606(1/4-1/9))$.`, num: 656.1, tol: 0.1, why: '1239.84/1.8897 ≈ 656.1 nm.' },
      { p: 'How much energy, in eV, ionises hydrogen from n = 2? Three decimals.', hint: r`$13.606/n^2$.`, num: 3.402, tol: 0.001, why: '13.606/4 = 3.4015 ≈ 3.402 eV.' },
    ],
    qs: [
      nq('application', 'What is the wavelength of Lyman-α (2 → 1), in nm? One decimal.', 121.5, 0.1, r`$1239.84/(13.606\times0.75)\approx121.5$ nm.`, 'Rydberg energy'),
      nq('application', 'What is n²a₀ for n = 3, in nm? Three decimals.', 0.476, 0.001, r`$9\times0.052918\approx0.476$ nm.`, 'Bohr radius'),
      nq('application', 'What is the series limit of the Balmer series, in nm? One decimal.', 364.5, 0.1, r`$1239.84/(13.606/4)\approx364.5$ nm.`, 'Series limit'),
      mc('concept', 'Why does hydrogen emit only certain wavelengths?', [
        ['Its energy levels are discrete, and a photon carries the difference between two of them', 'Correct.'],
        ['The proton absorbs the other wavelengths', 'Emission lines come from level differences.'],
        ['Only visible light can escape the atom', 'Lines appear from the ultraviolet to the radio.'],
        ['The electron’s orbit has a fixed circumference', 'The levels come from the Schrödinger equation.'],
      ], 'hc/λ = E_u − E_l with discrete E_n.', 'Principal quantum number'),
      mc('transfer', 'He⁺ has one electron around a nucleus of charge 2. How do its line wavelengths compare with hydrogen’s for the same n values?', [
        ['A quarter as long, since energies scale as Z²', 'Correct.'],
        ['Half as long', 'Energies scale as Z², not Z.'],
        ['The same', 'The nuclear charge changes the levels.'],
        ['Four times as long', 'Higher energies mean shorter wavelengths.'],
      ], 'E_n ∝ Z², so λ ∝ 1/Z².', 'Rydberg energy'),
      mc('interpretation', 'A hydrogen lamp shows lines crowding together near 365 nm. What does this indicate?', [
        ['The Balmer lines converge on their series limit as n_u grows', 'Correct.'],
        ['The lamp is overheating', 'The pattern is set by the level structure.'],
        ['A second element is present', 'The crowding is part of hydrogen’s own spectrum.'],
        ['Lines from n_l = 1', 'Those are in the far ultraviolet.'],
      ], 'Levels bunch toward E = 0, so lines bunch toward the limit.', 'Series limit'),
    ],
  },
  {
    id: 'amp-u1-1-2',
    title: 'Fine and Hyperfine Structure',
    core: r`Looked at closely, hydrogen’s levels split.

**Fine structure.** Three small effects of size $\alpha^2$ times the Rydberg energy, with $\alpha=1/137.036$ the **fine-structure constant**, shift the levels: the relativistic correction to kinetic energy, **spin–orbit coupling** between the electron’s spin and its orbital motion, and the Darwin term. Together they give
$$E_{nj}=-\frac{13.606\ \text{eV}}{n^2}\left[1+\frac{\alpha^2}{n^2}\left(\frac{n}{j+\frac12}-\frac34\right)\right],$$
which depends on the total angular momentum $j=l\pm\frac12$ but not on $l$ separately. For $n=2$ the $2P_{3/2}$ level lies above $2S_{1/2}$ and $2P_{1/2}$ by
$$13.606\ \text{eV}\times\frac{\alpha^2}{8}\left(1-\frac12\right)\approx45.3\ \mu\text{eV},$$
a frequency of about 10.9 GHz.

**The Lamb shift.** Dirac’s theory keeps $2S_{1/2}$ and $2P_{1/2}$ together; in fact $2S_{1/2}$ sits about 1 GHz higher. Explaining this shift was a founding result of quantum electrodynamics.

**Hyperfine structure.** The proton has a magnetic moment too. In the ground state the electron and proton spins can be parallel ($F=1$) or antiparallel ($F=0$), split by 5.87 μeV. The transition emits at 1420.4 MHz, the **21 cm line**, which radio astronomers use to map hydrogen across the Galaxy.`,
    terms: [
      ['Fine-structure constant', 'α = e²/(4πε₀ħc) ≈ 1/137.036, which sets the size of fine structure.'],
      ['Spin–orbit coupling', 'Interaction between the electron’s spin and the magnetic field from its orbital motion.'],
      ['Total angular momentum j', 'j = l ± ½ for one electron; fine-structure energies depend on n and j.'],
      ['Lamb shift', 'The small splitting of 2S₁/₂ and 2P₁/₂ explained by quantum electrodynamics.'],
      ['Hyperfine structure', 'Splitting from the interaction of electron and nuclear magnetic moments.'],
    ],
    math: [
      [r`E_{nj}=-\frac{13.606\ \text{eV}}{n^2}\Big[1+\frac{\alpha^2}{n^2}\Big(\frac{n}{j+\frac12}-\frac34\Big)\Big]`, 'Fine structure of hydrogen.'],
      [r`\lambda=c/f=2.998\times10^{8}/1.4204\times10^{9}\ \text{m}`, 'The 21 cm line.'],
    ],
    example: {
      title: 'Splitting n = 2',
      q: r`How far apart are $2P_{3/2}$ and $2P_{1/2}$ in energy and frequency?`,
      a: r`$\Delta E=13.606\,\alpha^2/n^3\,(1/1-1/2)=13.606\times5.325\times10^{-5}/16\approx45.3$ μeV, so $f=\Delta E/h\approx10.9$ GHz.`,
    },
    pitfall: ['“Fine structure depends on l, so 2S and 2P₁/₂ are split by it.”', 'The formula depends only on n and j; the 2S₁/₂–2P₁/₂ splitting is the Lamb shift, beyond Dirac’s theory.'],
    extension: ['Hydrogen masers', 'The 21 cm hyperfine transition drives hydrogen masers, which keep time in radio telescopes and space tracking stations.'],
    checks: [
      { p: 'How large is the n = 2 fine-structure splitting between j = 3/2 and j = 1/2, in μeV? One decimal.', hint: r`$13.606\ \text{eV}\times\alpha^2/n^3\times(1-\tfrac12)$.`, num: 45.3, tol: 0.1, why: '13.606 × (1/137.036)² / 8 × 0.5 ≈ 45.3 μeV.' },
      { p: 'What is the wavelength, in cm, of hydrogen’s 1420.406 MHz hyperfine line? Two decimals.', hint: r`$\lambda=c/f$.`, num: 21.11, tol: 0.01, why: '2.998 × 10¹⁰ cm/s / 1.420406 × 10⁹ Hz ≈ 21.11 cm.' },
    ],
    qs: [
      nq('application', 'What is the fine-structure constant α = 1/137.036, in units of 10⁻³? Three decimals.', 7.297, 0.001, r`$1/137.036\approx7.297\times10^{-3}$.`, 'Fine-structure constant'),
      nq('application', 'What frequency, in GHz, corresponds to the n = 2 fine-structure splitting of 45.28 μeV? Two decimals.', 10.95, 0.01, r`$f=\Delta E/h=45.28\times10^{-6}/4.1357\times10^{-15}\approx10.95$ GHz.`, 'Spin–orbit coupling'),
      nq('application', 'What is the energy of a 1420.406 MHz photon, in μeV? Three decimals.', 5.874, 0.001, r`$hf=4.1357\times10^{-15}\times1.420406\times10^9\approx5.874$ μeV.`, 'Hyperfine structure'),
      mc('concept', 'Which quantum numbers fix a hydrogen level’s energy once fine structure is included (ignoring the Lamb shift)?', [
        ['n and j', 'Correct.'],
        ['n only', 'Fine structure adds a dependence on j.'],
        ['n and l', 'The formula depends on j, not on l separately.'],
        ['n, l and m_l', 'Without external fields m does not matter.'],
      ], 'E_{nj} depends on n and j alone.', 'Total angular momentum j'),
      mc('transfer', 'A radio telescope sees the 21 cm line at 1419.9 MHz instead of 1420.4 MHz. What is the likeliest cause?', [
        ['The gas cloud is moving away, Doppler-shifting the line', 'Correct.'],
        ['The hyperfine constant changed', 'Atomic constants are the same everywhere.'],
        ['The line is from helium', 'Helium has no 21 cm line.'],
        ['Fine structure has split the line', 'Fine structure is in a different level, far higher in energy.'],
      ], 'Shifts of the 21 cm line map gas velocities.', 'Hyperfine structure'),
      mc('interpretation', 'Precise measurement shows 2S₁/₂ about 1 GHz above 2P₁/₂, which the Dirac fine-structure formula predicts to coincide. What does this tell us?', [
        ['There is physics beyond Dirac’s theory: quantum electrodynamics', 'Correct.'],
        ['The measurement is wrong', 'The Lamb shift is well established.'],
        ['Spin–orbit coupling is absent in hydrogen', 'It is present and gives fine structure.'],
        ['The proton is not a point charge, and that explains everything', 'The finite proton size contributes only a tiny part.'],
      ], 'The Lamb shift is a QED effect.', 'Lamb shift'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'amp-u2-2-1',
    title: 'Spin and the Exclusion Principle',
    core: r`**Spin.** Every electron carries an intrinsic angular momentum with $s=\tfrac12$: magnitude $\sqrt{s(s+1)}\,\hbar\approx0.866\hbar$ and $z$-component $m_s\hbar=\pm\tfrac12\hbar$. The spin vector therefore never points along $z$: it makes an angle $\arccos(0.5/0.866)\approx54.7°$ with the axis. The Stern–Gerlach experiment, which split a beam of silver atoms in two, revealed this two-valuedness.

**The Pauli exclusion principle.** No two electrons in an atom share all four quantum numbers $(n,l,m_l,m_s)$. A subshell $l$ therefore holds $2(2l+1)$ electrons (2, 6, 10 and 14 for s, p, d, f), and a shell $n$ holds $2n^2$: 2, 8, 18, 32.

**Filling order.** In many-electron atoms the inner electrons screen the nucleus, and penetrating orbitals (low $l$) are bound more tightly. Subshells fill roughly in order of $n+l$, and for equal $n+l$ in order of $n$ (the Madelung rule):
$$1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ 4d,\dots$$

**The periodic table.** Each row begins by filling a new $s$ subshell. The fourth row holds $4s+3d+4p=2+10+6=18$ elements, from potassium to krypton. Elements in a column share their outer configuration, which is why they share chemistry. Closed shells and subshells (helium, neon, argon) are especially stable.`,
    terms: [
      ['Spin', 'Intrinsic angular momentum of the electron, with s = ½ and m_s = ±½.'],
      ['Pauli exclusion principle', 'No two electrons in an atom have the same set of quantum numbers.'],
      ['Subshell', 'The states with given n and l, holding 2(2l + 1) electrons.'],
      ['Madelung rule', 'Subshells fill in order of n + l, then n.'],
      ['Stern–Gerlach experiment', 'Deflection of atoms by a non-uniform magnetic field, splitting a silver beam in two.'],
    ],
    math: [
      [r`|\vec S|=\sqrt{s(s+1)}\,\hbar,\quad S_z=m_s\hbar`, 'Spin magnitude and projection.'],
      [r`N_{\text{shell}}=2n^2,\quad N_{\text{subshell}}=2(2l+1)`, 'Capacities from the exclusion principle.'],
    ],
    example: {
      title: 'How many in the third shell?',
      q: r`How many electrons can the $n=3$ shell hold?`,
      a: r`$l=0,1,2$ hold $2+6+10=18$, which is $2n^2=18$.`,
    },
    pitfall: ['“The 3d subshell fills before 4s because 3 < 4.”', 'In neutral atoms 4s fills first (n + l = 4 against 5), though once filled the order of energies can change.'],
    extension: ['Fermions', 'The exclusion principle holds for all particles of half-integer spin, and keeps white dwarfs and neutron stars from collapsing.'],
    checks: [
      { p: 'How many electrons can the n = 3 shell hold?', hint: r`$2n^2$.`, num: 18, tol: 0, why: '2 × 9 = 18.' },
      { p: 'How many electrons fit in an f subshell (l = 3)?', hint: r`$2(2l+1)$.`, num: 14, tol: 0, why: '2 × 7 = 14.' },
    ],
    qs: [
      nq('application', 'How many elements are in the fourth row of the periodic table (filling 4s, 3d and 4p)?', 18, 0, r`$2+10+6=18$.`, 'Madelung rule'),
      nq('application', 'What is the magnitude of an electron’s spin, in units of ħ? Three decimals.', 0.866, 0.001, r`$\sqrt{\tfrac12\cdot\tfrac32}\approx0.866$.`, 'Spin'),
      nq('application', 'What angle, in degrees, does the spin vector make with the z axis when m_s = +½? Two decimals.', 54.74, 0.01, r`$\arccos(0.5/0.866)\approx54.74°$.`, 'Spin'),
      mc('concept', 'Why does a p subshell hold six electrons?', [
        ['Three m_l values times two spin states, each used once', 'Correct.'],
        ['Because p stands for six', 'The letter is historical.'],
        ['Because it is the second subshell', 'Capacity comes from 2(2l + 1).'],
        ['Because six electrons fill a shell', 'Shells hold 2n² electrons.'],
      ], 'l = 1 gives m_l = −1, 0, 1, each with m_s = ±½.', 'Pauli exclusion principle'),
      mc('transfer', 'Sodium and potassium react violently with water, as lithium does. What do their configurations have in common?', [
        ['One s electron outside closed shells', 'Correct.'],
        ['Full p subshells', 'That describes noble gases.'],
        ['The same number of electrons', 'They have 3, 11 and 19.'],
        ['Half-filled d subshells', 'They have no d electrons.'],
      ], 'Columns share outer configurations: ns¹ here.', 'Subshell'),
      mc('interpretation', 'A beam of silver atoms passes through a non-uniform magnetic field and lands in two spots. What does this show?', [
        ['The outer electron’s magnetic moment has only two orientations, from s = ½', 'Correct.'],
        ['Silver atoms come in two isotopes', 'Isotopes would not be split by a magnetic field.'],
        ['The beam was not collimated', 'A wide beam gives a smear, not two spots.'],
        ['Angular momentum is continuous', 'Two spots show quantisation.'],
      ], 'A classical moment would give a continuous smear.', 'Stern–Gerlach experiment'),
    ],
  },
  {
    id: 'amp-u2-2-2',
    title: 'Term Symbols and Hund’s Rules',
    core: r`In a light atom the orbital angular momenta of the outer electrons add to a total $L$, the spins to a total $S$, and these combine to $J$ (**LS** or **Russell–Saunders coupling**). A level is labelled by a **term symbol**
$$^{2S+1}L_J,$$
with $L=0,1,2,3$ written S, P, D, F. A term $^{2S+1}L$ contains $(2S+1)(2L+1)$ states, shared among $J=|L-S|,\dots,L+S$, each with $2J+1$ states. A $^3P$ term has 9 states: $J=0,1,2$ with 1, 3 and 5.

**Counting states.** Two electrons in a p subshell can occupy the 6 spin-orbitals in $\binom62=15$ ways; three in $\binom63=20$ ways. For $p^2$ the 15 states form the terms $^3P$ (9), $^1D$ (5) and $^1S$ (1).

**Hund’s rules** give the ground term of a partly filled subshell:
1. Maximise $S$ (electrons spread out with parallel spins, lowering their repulsion).
2. For that $S$, maximise $L$.
3. If the subshell is less than half full, the lowest $J$ lies lowest; if more than half full, the highest $J$.

So carbon ($2p^2$) has ground state $^3P_0$, nitrogen ($2p^3$) $^4S_{3/2}$, oxygen ($2p^4$) $^3P_2$, and fluorine ($2p^5$) $^2P_{3/2}$.

**The Landé interval rule.** Spin–orbit coupling $A\,\vec L\cdot\vec S$ gives $E(J)-E(J-1)=AJ$. In a $^3P$ term the $J=2$–$1$ gap is twice the $J=1$–$0$ gap.`,
    terms: [
      ['LS coupling', 'Adding orbital momenta to L and spins to S before combining them into J.'],
      ['Term symbol', '²ˢ⁺¹L_J, labelling a level by S, L and J.'],
      ['Multiplicity', '2S + 1, the number of spin orientations of a term.'],
      ['Hund’s rules', 'Rules giving the lowest term: maximum S, then maximum L, then J by filling.'],
      ['Landé interval rule', 'E(J) − E(J − 1) = AJ within a term.'],
    ],
    math: [
      [r`{}^{2S+1}L_J,\quad J=|L-S|,\dots,L+S`, 'Term symbol and allowed J.'],
      [r`E(J)-E(J-1)=AJ`, 'Landé interval rule.'],
    ],
    example: {
      title: 'Carbon’s ground state',
      q: r`Find the ground term of carbon, $1s^22s^22p^2$.`,
      a: r`Parallel spins give $S=1$; with $m_l=1$ and $0$ the largest $L$ is 1 (P). The subshell is less than half full, so $J=|L-S|=0$: $^3P_0$.`,
    },
    pitfall: ['“Closed shells must be included when finding L and S.”', 'Filled subshells have L = S = 0 and can be ignored.'],
    extension: ['jj coupling', 'In heavy atoms spin–orbit coupling dominates, each electron’s j forms first, and LS term symbols become approximate.'],
    checks: [
      { p: 'In how many ways can two electrons occupy a p subshell (six spin-orbitals)?', hint: r`$\binom62$.`, num: 15, tol: 0, why: '6 × 5/2 = 15.' },
      { p: 'How many states does a ³P term contain?', hint: r`$(2S+1)(2L+1)$.`, num: 9, tol: 0, why: '3 × 3 = 9.' },
    ],
    qs: [
      nq('application', 'How many states does a ³D term contain, summed over its J levels?', 15, 0, r`$3\times5=15$ (J = 1, 2, 3 give 3 + 5 + 7).`, 'Term symbol'),
      nq('application', 'In how many ways can three electrons occupy a p subshell?', 20, 0, r`$\binom63=20$.`, 'Hund’s rules'),
      nq('application', 'By the Landé interval rule, what is the ratio [E(J = 2) − E(J = 1)] / [E(J = 1) − E(J = 0)] in a ³P term?', 2, 0, r`$2A/1A=2$.`, 'Landé interval rule'),
      mc('concept', 'Why does Hund’s first rule favour parallel spins?', [
        ['Electrons with parallel spins must occupy different orbitals, which keeps them apart and lowers their repulsion', 'Correct.'],
        ['Parallel spins attract magnetically', 'The magnetic interaction is far too weak.'],
        ['The nucleus prefers parallel spins', 'The nucleus does not act on spin here.'],
        ['It has no physical reason', 'Exchange and repulsion explain it.'],
      ], 'Antisymmetry keeps same-spin electrons apart.', 'Hund’s rules'),
      mc('transfer', 'Oxygen is 2p⁴. Using Hund’s rules, what is its ground term?', [
        ['³P₂', 'Correct.'],
        ['³P₀', 'More than half full, so the highest J lies lowest.'],
        ['¹D₂', 'Maximum S comes first.'],
        ['⁴S₃/₂', 'That is nitrogen.'],
      ], 'p⁴ behaves as two holes: ³P, and J = L + S = 2.', 'Hund’s rules'),
      mc('interpretation', 'The fine-structure levels of a ³P term are measured at 0, 2.0 and 6.0 meV for J = 0, 1, 2. What does this show?', [
        ['The gaps 2 and 4 meV follow the Landé interval rule with A = 2 meV', 'Correct.'],
        ['The term is not ³P', 'Three levels with these J values fit ³P.'],
        ['LS coupling has broken down', 'The 1 : 2 ratio is just what LS coupling predicts.'],
        ['The levels are hyperfine levels', 'These are J levels.'],
      ], 'E(J) − E(J − 1) = AJ gives 2 and 4 meV.', 'Landé interval rule'),
    ],
  },
  {
    id: 'amp-u2-2-3',
    title: 'X-ray Spectra',
    core: r`When an electron is knocked out of an atom’s innermost (K) shell, an electron from the L shell drops in and emits a **characteristic X-ray**, the **Kα line**. The remaining K electron screens one unit of nuclear charge, so the L electron sees about $Z-1$:
$$E_{K\alpha}\approx13.606\ \text{eV}\times(Z-1)^2\left(1-\frac14\right)=10.20\ \text{eV}\,(Z-1)^2 .$$
This is **Moseley’s law** (1913). Plotting $\sqrt{E}$ against $Z$ gave a straight line, showing that the atomic number, not the atomic mass, orders the elements, and revealed gaps for undiscovered elements.

**Examples.** Copper ($Z=29$): $10.20\times28^2\approx8.00$ keV, a wavelength of 0.155 nm (measured 8.05 keV). Molybdenum ($Z=42$): about 17.2 keV. An unknown line at 6.4 keV gives $Z-1\approx25$, so $Z=26$, iron.

**The continuous spectrum.** Electrons hitting a target also radiate as they decelerate (**bremsstrahlung**). An electron accelerated through $V$ volts can give at most its whole energy $eV$ to one photon, so the spectrum stops at the **Duane–Hunt limit**
$$\lambda_{\min}=\frac{hc}{eV},$$
41.3 pm for a 30 kV tube. A tube spectrum is this continuum with the target’s characteristic lines on top.`,
    terms: [
      ['Characteristic X-ray', 'A photon emitted when an outer electron fills an inner-shell vacancy.'],
      ['Kα line', 'The X-ray from an L-shell electron filling a K-shell hole.'],
      ['Moseley’s law', 'E_Kα ≈ 10.2 eV (Z − 1)², ordering elements by atomic number.'],
      ['Bremsstrahlung', 'Continuous radiation from decelerated electrons.'],
      ['Duane–Hunt limit', 'The shortest wavelength from a tube at voltage V, hc/(eV).'],
    ],
    math: [
      [r`E_{K\alpha}\approx10.20\ \text{eV}\,(Z-1)^2`, 'Moseley’s law.'],
      [r`\lambda_{\min}=hc/(eV)`, 'Duane–Hunt limit.'],
    ],
    example: {
      title: 'Identify the target',
      q: r`A Kα line is measured at 6.40 keV. Which element emitted it?`,
      a: r`$(Z-1)^2=6400/10.20\approx627$, so $Z-1\approx25.0$ and $Z=26$: iron.`,
    },
    pitfall: ['“Kα photons carry the full 13.6 Z² eV of a hydrogen-like ground state.”', 'The line is the difference between the K and L levels, and the L electron sees a screened charge of about Z − 1.'],
    extension: ['Auger electrons', 'Instead of emitting an X-ray, the atom can give the energy to another electron, which is ejected; this dominates for light elements.'],
    checks: [
      { p: 'Estimate the Kα energy of copper (Z = 29) with Moseley’s law, in keV. Two decimals.', hint: r`$10.2045\ \text{eV}\times28^2$.`, num: 8.0, tol: 0.01, why: '10.2045 × 784 ≈ 8.00 keV.' },
      { p: 'What wavelength, in nm, has an 8.00 keV photon? Three decimals.', hint: r`$\lambda=1239.84/8000$ nm.`, num: 0.155, tol: 0.001, why: '1239.84/8000 ≈ 0.155 nm.' },
    ],
    qs: [
      nq('application', 'Estimate the Kα energy of molybdenum (Z = 42), in keV. Two decimals.', 17.15, 0.01, r`$10.2045\times41^2\approx17.15$ keV.`, 'Moseley’s law'),
      nq('application', 'A Kα line is at 6.40 keV. What is the atomic number of the emitter?', 26, 0, r`$Z-1=\sqrt{6400/10.2045}\approx25.0$.`, 'Moseley’s law'),
      nq('application', 'What is the shortest wavelength, in pm, from an X-ray tube at 30 kV? Two decimals.', 41.33, 0.01, r`$1239.84/30000$ nm ≈ 41.33 pm.`, 'Duane–Hunt limit'),
      mc('concept', 'Why does Moseley’s law use Z − 1 rather than Z?', [
        ['The remaining K electron screens about one unit of nuclear charge', 'Correct.'],
        ['One proton is neutral', 'All protons carry charge.'],
        ['Because the K shell is numbered from zero', 'Numbering is not the reason.'],
        ['It is an empirical accident', 'Screening explains it.'],
      ], 'The L electron sees roughly Z − 1.', 'Moseley’s law'),
      mc('transfer', 'Raising an X-ray tube’s voltage from 30 to 40 kV changes which features of the spectrum?', [
        ['The continuum’s cutoff moves to shorter wavelength; the characteristic lines stay put', 'Correct.'],
        ['The characteristic lines move to shorter wavelength', 'They are set by the target’s levels.'],
        ['Nothing changes', 'The Duane–Hunt limit moves.'],
        ['The lines disappear', 'They grow stronger.'],
      ], 'λ_min = hc/(eV) depends on V; Kα depends on Z.', 'Duane–Hunt limit'),
      mc('interpretation', 'Moseley found √E of Kα rising in equal steps across the elements, with a missing step between molybdenum and ruthenium. What did this mean?', [
        ['An element of atomic number 43 was still undiscovered', 'Correct.'],
        ['Molybdenum’s mass is wrong', 'The plot is in Z, not mass.'],
        ['The law fails for heavy elements', 'The line stays straight.'],
        ['Two elements share one atomic number', 'Each Z is one element.'],
      ], 'Technetium (Z = 43) was later made artificially.', 'Moseley’s law'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'amp-u3-3-1',
    title: 'Magnetic Moments and the Zeeman Effect',
    core: r`An electron’s orbital motion makes a magnetic moment $\vec\mu_L=-(e/2m_e)\vec L$, and its spin one twice as strong per unit of angular momentum, $\vec\mu_S=-g_s(e/2m_e)\vec S$ with $g_s\approx2$. The natural unit is the **Bohr magneton**
$$\mu_B=\frac{e\hbar}{2m_e}=5.788\times10^{-5}\ \text{eV/T}.$$

**Normal Zeeman effect.** For a level with $S=0$, a field $B$ shifts each $m_l$ by $m_l\mu_BB$. Transitions with $\Delta m_l=0,\pm1$ give three lines split by $\mu_BB$: 57.9 μeV at 1 T, a frequency of about 14.0 GHz per tesla. For the 656.3 nm line this is a wavelength shift of $\lambda^2\Delta E/(hc)\approx20.1$ pm at 1 T.

**Anomalous Zeeman effect.** When spin is present the shift is $g_Jm_J\mu_BB$, with the **Landé g-factor**
$$g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)} .$$
For $^2S_{1/2}$, $g=2$; for $^2P_{1/2}$, $g=2/3$; for $^2P_{3/2}$, $g=4/3$. The different $g$ values of upper and lower levels break each line into more than three components: the sodium D₁ line splits into 4 and D₂ into 6.

**Strong fields.** When $\mu_BB$ exceeds the fine-structure splitting, $L$ and $S$ uncouple and the pattern returns to three lines (the **Paschen–Back effect**).`,
    terms: [
      ['Bohr magneton', 'μ_B = eħ/2m_e = 5.788 × 10⁻⁵ eV/T.'],
      ['Normal Zeeman effect', 'Splitting into three equally spaced lines when S = 0.'],
      ['Anomalous Zeeman effect', 'More complex splitting when spin contributes, with shifts g_J m_J μ_B B.'],
      ['Landé g-factor', 'g_J = 1 + [J(J + 1) + S(S + 1) − L(L + 1)]/[2J(J + 1)].'],
      ['Paschen–Back effect', 'Strong-field regime where L and S precess separately about B.'],
    ],
    math: [
      [r`\Delta E=g_Jm_J\mu_BB`, 'Weak-field Zeeman shift.'],
      [r`g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}`, 'Landé g-factor.'],
    ],
    example: {
      title: 'g for a p electron',
      q: r`Find $g_J$ for $^2P_{3/2}$.`,
      a: r`$g=1+[\tfrac{15}4+\tfrac34-2]/(2\cdot\tfrac{15}4)=1+2.5/7.5=4/3$.`,
    },
    pitfall: ['“Every line splits into exactly three in a magnetic field.”', 'Only when S = 0 or in very strong fields; spin makes upper and lower g-factors differ.'],
    extension: ['Solar magnetograms', 'Zeeman splitting of spectral lines measures magnetic fields in sunspots, which reach a few tenths of a tesla.'],
    checks: [
      { p: 'What is the normal Zeeman splitting μ_B B at B = 0.5 T, in μeV? Two decimals.', hint: r`$5.788\times10^{-5}\times0.5$ eV.`, num: 28.94, tol: 0.01, why: '2.894 × 10⁻⁵ eV = 28.94 μeV.' },
      { p: 'What is the Landé g-factor of ²P₃/₂? Three decimals.', hint: r`$J=\tfrac32$, $S=\tfrac12$, $L=1$.`, num: 1.333, tol: 0.001, why: '1 + 2.5/7.5 = 4/3 ≈ 1.333.' },
    ],
    qs: [
      nq('application', 'What is the Landé g-factor of ²P₁/₂? Three decimals.', 0.667, 0.001, r`$1+[\tfrac34+\tfrac34-2]/(2\cdot\tfrac34)=2/3$.`, 'Landé g-factor'),
      nq('application', 'What frequency, in GHz, corresponds to μ_B B at 1 T? Two decimals.', 14.0, 0.01, r`$5.788\times10^{-5}/4.1357\times10^{-15}\approx14.00$ GHz.`, 'Bohr magneton'),
      nq('application', 'For the 656.3 nm line, what wavelength shift, in pm, corresponds to μ_B B at 1 T? Two decimals.', 20.11, 0.01, r`$\Delta\lambda=\lambda^2\Delta E/(hc)=656.3^2\times5.788\times10^{-5}/1239.84$ nm.`, 'Normal Zeeman effect'),
      mc('concept', 'Why is the spin magnetic moment about twice as large per unit of angular momentum as the orbital one?', [
        ['Its g-factor is about 2, a result of the Dirac equation', 'Correct.'],
        ['Spin angular momentum is twice as large', 'Spin is ħ/2, smaller than orbital momenta.'],
        ['The electron spins twice per orbit', 'Spin is not a classical rotation.'],
        ['It is not: they are equal', 'g_s ≈ 2 against g_l = 1.'],
      ], 'g_s ≈ 2 (2.0023 with QED).', 'Anomalous Zeeman effect'),
      mc('transfer', 'A line between two ¹P₁ and ¹D₂ levels (S = 0) is viewed in a 1 T field. How many components appear?', [
        ['Three, equally spaced by μ_B B', 'Correct.'],
        ['Fifteen', 'Many transitions share the same energy.'],
        ['Two', 'Δm = 0, ±1 give three.'],
        ['One', 'The field splits it.'],
      ], 'With S = 0, g = 1 for both levels: the normal Zeeman effect.', 'Normal Zeeman effect'),
      mc('interpretation', 'As B rises far above a few tesla, the sodium D lines’ ten Zeeman components merge back into a three-line pattern. Why?', [
        ['The field overwhelms spin–orbit coupling, so L and S couple to B separately', 'Correct.'],
        ['The atom is ionised', 'Ionisation would remove the lines.'],
        ['The g-factors all become zero', 'They do not.'],
        ['The spectrometer saturates', 'This is a real effect, the Paschen–Back effect.'],
      ], 'Paschen–Back regime: shifts (m_l + 2m_s)μ_B B.', 'Paschen–Back effect'),
    ],
  },
  {
    id: 'amp-u3-3-2',
    title: 'The Stark Effect',
    core: r`An electric field $\mathcal E$ along $z$ adds the energy $e\mathcal Ez$ to the electron.

**Quadratic Stark effect.** A non-degenerate level, like hydrogen’s ground state, has no permanent dipole, so the first-order shift vanishes. The field induces a dipole $\alpha\mathcal E$, and the energy falls by
$$\Delta E=-\tfrac12\alpha\mathcal E^2 .$$
For hydrogen, second-order perturbation theory gives $\alpha=\tfrac92\,(4\pi\varepsilon_0)a_0^3$, a **polarisability volume** of $4.5a_0^3\approx0.667$ Å³. Even at $10^8$ V/m the ground state moves by only about 2.3 μeV.

**Linear Stark effect.** Hydrogen’s $n=2$ level is degenerate: $2s$ and $2p$ have the same energy but opposite parity. The field mixes $2s$ with $2p_0$ through $\langle2s|z|2p_0\rangle=-3a_0$, and the combinations shift by
$$\Delta E=\pm3ea_0\mathcal E ,$$
while $2p_{\pm1}$ stay put. At $10^7$ V/m the shift is $3\times0.0529\ \text{nm}\times10^7\ \text{V/m}\approx1.59$ meV; a 1 meV shift needs about 6.3 MV/m.

**Why hydrogen is special.** Linear shifts need degenerate states of opposite parity. In other atoms the $l$-degeneracy is lifted by screening, so ordinary atoms show only the quadratic effect, except for highly excited (Rydberg) levels where states become nearly degenerate.`,
    terms: [
      ['Stark effect', 'Shift and splitting of atomic levels in an electric field.'],
      ['Quadratic Stark effect', 'ΔE = −½αℰ², for levels with no permanent dipole.'],
      ['Linear Stark effect', 'Shift proportional to ℰ, from mixing degenerate opposite-parity states.'],
      ['Polarisability', 'α in p = αℰ; for hydrogen’s ground state 4.5 a₀³ in volume units.'],
      ['Parity', 'Behaviour of a state under r → −r; z connects only states of opposite parity.'],
    ],
    math: [
      [r`\Delta E=-\tfrac12\alpha\mathcal E^2,\quad \alpha_{\text{H}}=\tfrac92(4\pi\varepsilon_0)a_0^3`, 'Quadratic Stark shift of hydrogen’s ground state.'],
      [r`\Delta E=\pm3ea_0\mathcal E`, 'Linear Stark splitting of hydrogen n = 2.'],
    ],
    example: {
      title: 'Splitting n = 2',
      q: r`How far does hydrogen’s $n=2$ level shift in a field of $10^7$ V/m?`,
      a: r`$3ea_0\mathcal E=3\times0.052918\times10^{-9}\ \text{m}\times10^7\ \text{V/m}\times e\approx1.59$ meV, up for one combination and down for the other.`,
    },
    pitfall: ['“The ground state of hydrogen shifts linearly with the field.”', 'It has no permanent dipole; its shift is quadratic and tiny.'],
    extension: ['Field ionisation', 'Strong fields tilt the Coulomb well until highly excited electrons tunnel or spill out, which is how Rydberg atoms are detected.'],
    checks: [
      { p: 'What is the linear Stark shift 3ea₀ℰ of hydrogen n = 2 at ℰ = 10⁷ V/m, in meV? Three decimals.', hint: r`$3\times5.2918\times10^{-11}\ \text{m}\times10^7$ V/m.`, num: 1.588, tol: 0.001, why: '1.5875 × 10⁻³ eV ≈ 1.588 meV.' },
      { p: 'What is the quadratic Stark shift of hydrogen’s ground state at 10⁸ V/m, in μeV (magnitude)? Two decimals.', hint: r`$\tfrac12\alpha\mathcal E^2$ with $\alpha=4.5\times4\pi\varepsilon_0a_0^3$.`, num: 2.32, tol: 0.01, why: '(9/4)(1.11265 × 10⁻¹⁰)(5.2918 × 10⁻¹¹)³(10¹⁶)/e ≈ 2.32 μeV.' },
    ],
    qs: [
      nq('application', 'What is hydrogen’s ground-state polarisability volume 4.5 a₀³, in Å³? Three decimals.', 0.667, 0.001, r`$4.5\times0.52918^3\approx0.667$ Å³.`, 'Polarisability'),
      nq('application', 'What field, in MV/m, gives a linear Stark shift of 1.000 meV in hydrogen n = 2? Two decimals.', 6.3, 0.01, r`$\mathcal E=10^{-3}/(3\times5.2918\times10^{-11})\approx6.30\times10^6$ V/m.`, 'Linear Stark effect'),
      nq('application', 'The matrix element ⟨2s|z|2p₀⟩ has magnitude 3a₀. What is that in nm? Four decimals.', 0.1588, 0.0001, r`$3\times0.052918\approx0.1588$ nm.`, 'Linear Stark effect'),
      mc('concept', 'Why does hydrogen’s n = 2 level show a linear Stark effect while sodium’s 3s does not?', [
        ['Hydrogen’s 2s and 2p are degenerate with opposite parity; sodium’s 3s has no degenerate partner', 'Correct.'],
        ['Sodium is heavier', 'Mass is not the reason.'],
        ['Sodium has no electric dipole moment operator', 'The operator is the same.'],
        ['Hydrogen’s nucleus is more polarisable', 'The effect is from the electron states.'],
      ], 'First-order shifts need degenerate states of opposite parity.', 'Parity'),
      mc('transfer', 'A field of 10⁶ V/m shifts a level by 1 μeV, and 2 × 10⁶ V/m by 4 μeV. What kind of Stark effect is this?', [
        ['Quadratic', 'Correct.'],
        ['Linear', 'A linear effect would double, not quadruple.'],
        ['Zeeman', 'The field is electric.'],
        ['None: the shifts are noise', 'The scaling is systematic.'],
      ], 'ΔE ∝ ℰ².', 'Quadratic Stark effect'),
      mc('interpretation', 'A spectrum of hydrogen in a discharge shows Balmer lines broadened far more than its neighbours’ lines of helium. What is a plausible reason?', [
        ['Electric fields from nearby ions give hydrogen a linear Stark broadening', 'Correct.'],
        ['Hydrogen atoms are colder', 'Cold atoms give narrower lines.'],
        ['Hydrogen has no fine structure', 'It does.'],
        ['The spectrometer treats hydrogen lines differently', 'Instruments do not single out elements.'],
      ], 'Linear Stark broadening by plasma microfields is used to measure plasma densities.', 'Linear Stark effect'),
    ],
  },
];

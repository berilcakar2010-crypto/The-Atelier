import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Inorganic Chemistry Unit 6: the crystalline solid state. */
export const inorD: NoteSpec[] = [
  {
    id: 'inor-u6-6-1',
    title: 'Close Packing, Lattices and Lattice Energy',
    core: r`**A solid made of hard spheres of one size has exactly two best ways to stack, and both fill the same fraction of space.** Cubic and hexagonal close packing differ only in the stacking sequence — ABC against AB — and both reach a packing fraction of

$$\frac{\pi}{3\sqrt2} = 0.74048$$

Body-centred cubic reaches 0.6802 and simple cubic only 0.5236. **The holes left over are where the smaller ions go**: a close-packed array of $N$ spheres has $N$ octahedral holes and $2N$ tetrahedral ones, which is why rock salt has a 1:1 formula (all octahedral holes filled), zinc blende 1:1 (half the tetrahedral holes), and fluorite 1:2 (all the tetrahedral holes).

**The radius ratio says which hole fits, and it is pure geometry.** An octahedral hole in a close-packed array accommodates a sphere of radius ratio up to $\sqrt2 - 1 = 0.414$; a tetrahedral hole up to $\sqrt{3/2} - 1 = 0.225$. Above 0.732 the smaller ion is big enough for eight-coordination, as in caesium chloride. Sodium chloride's ratio is $102/181 = 0.564$, comfortably in the octahedral range, and it is rock salt. **The rule predicts the right structure about two thirds of the time**, which is a useful hit rate and a reminder that ions are not hard spheres.

**Lattice energy can be computed from the structure, and the sum does not converge naively.** Summing $\pm1/r$ over a cube of lattice points around one ion gives 2.13, 1.52, 1.91 and 1.85 for cubes of half-width 1, 2, 3 and 5 — oscillating around the right answer and settling far too slowly to be useful. **Evjen's method**, which gives fractional charges to ions on the cube's surface, gives 1.456, 1.752, 1.747 and 1.74750 for the same cubes, converging on

$$M_{\mathrm{NaCl}} = 1.747565$$

**The slow convergence is physical, not numerical**: the terms fall off as $1/r$ while the number of ions in a shell grows as $r^2$, so the sum is only conditionally convergent and the answer depends on the order of summation unless each shell is made electrically neutral.

**The Born–Landé equation turns the Madelung constant into an energy.**

$$U = -\frac{N_AMz_+z_-e^2}{4\pi\varepsilon_0 r_0}\left(1-\frac1n\right)$$

For NaCl with $r_0 = 282$ pm and a Born exponent $n = 8$, this gives $-753$ kJ/mol. The experimental value from a **Born–Haber cycle** — $\Delta H_f = -411$, sublimation $+108$, ionisation $+496$, half the Cl–Cl bond $+121$, electron affinity $-349$ — is $-787$ kJ/mol. **The 4 % gap is the ionic model's error**, and it is in the expected direction: the real crystal has some covalency, which the purely ionic sum omits. For silver halides the same comparison is out by 10 % or more, which is how the ionic model's limits were established.`,
    terms: [
      ['Close packing', 'The two densest ways of stacking equal spheres, cubic and hexagonal, each filling 74.05 % of space and leaving N octahedral and 2N tetrahedral holes.'],
      ['Radius ratio', 'The ratio of cation to anion radius, whose value predicts which holes in a close-packed anion array the cation can occupy.'],
      ['Madelung constant', 'The dimensionless sum of ±1/r over a lattice, which converts a nearest-neighbour Coulomb energy into the energy of the whole crystal.'],
      ['Born–Landé equation', 'An expression for lattice energy combining the Madelung sum with a short-range repulsion through the Born exponent n.'],
      ['Born–Haber cycle', 'A thermochemical cycle that extracts a lattice energy from measurable enthalpies, giving the experimental value the ionic model is tested against.'],
    ],
    math: [
      [r`U = -\frac{N_AMz_+z_-e^2}{4\pi\varepsilon_0 r_0}\left(1-\frac1n\right)`, 'The Born–Landé lattice energy.'],
      [r`\text{octahedral hole}:\ \sqrt2-1 = 0.414,\qquad \text{tetrahedral}:\ \sqrt{3/2}-1 = 0.225`, 'The radius-ratio limits, from geometry alone.'],
    ],
    example: {
      title: 'Two routes to a lattice energy that disagree by 4 %',
      q: 'Born–Landé gives −753 kJ/mol for sodium chloride and the Born–Haber cycle gives −787. Which is wrong?',
      a: r`Neither is wrong; the gap *is* the measurement. The Born–Haber value is experimental, assembled from five measured enthalpies, and carries an uncertainty of a few kJ/mol. The Born–Landé value is what a purely ionic model of point charges with a short-range repulsion predicts. The 34 kJ/mol difference, about 4 %, is therefore an estimate of the non-ionic contribution to the bonding — partial covalency, and the van der Waals attraction between the ion cores, which the model omits. Running the same comparison across the halides shows the gap growing with polarisability: it is 4 % for NaCl and over 10 % for AgI. **That trend is the evidence for covalency in nominally ionic solids**, and it could not have been obtained without a model that was wrong in a known direction.`,
    },
    pitfall: ['“The Madelung sum converges, so just sum over a large enough sphere.”', 'It does not converge absolutely, and summing over spheres gives a sequence that wanders: cubes of half-width 1, 2, 3 and 5 give 2.13, 1.52, 1.91 and 1.85, still 6 % out at over a thousand ions. The problem is that the terms fall as 1/r while the ions in a shell grow as r², so the series is only conditionally convergent and its value depends on how it is ordered. Evjen’s fix is to make each partial sum electrically neutral by giving surface ions fractional charges, which reaches four-figure accuracy from 124 ions. Ewald’s method splits the sum into a rapidly convergent real-space part and a reciprocal-space part and is what every modern simulation uses. The lesson generalises: a lattice sum of any long-range potential has to be made neutral shell by shell, which is why the Coulomb term is the hardest part of a molecular dynamics calculation.'],
    extension: ['What the Born exponent is doing, and why lattice energies are so insensitive to it', 'The Coulomb term alone would collapse the crystal, so a short-range repulsion is needed, and Born wrote it as B/r^n with n fitted to compressibility measurements: 5 for ions with a helium core, 7 for neon, 9 for argon, 10 for krypton and 12 for xenon, averaged for a compound. Minimising the total energy with respect to r eliminates B and leaves the (1 − 1/n) factor, which is the only place n appears. That factor is 0.800 for n = 5 and 0.917 for n = 12 — a range of 15 % across every ion in the periodic table, and for the common case n = 8 to 10 a range of under 3 %. So the lattice energy is almost independent of a parameter that describes the repulsion, which is the real reason the Born–Landé equation works as well as it does: the energy is dominated by the Madelung sum, which is exact geometry, and the repulsion only trims it. The Born–Mayer form replaces B/r^n with an exponential Be^(−r/ρ), which is better physics and gives answers within 1 % of Born–Landé, confirming that the choice of repulsive form barely matters either.'],
    checks: [
      { p: 'What fraction of space do identical hard spheres fill in cubic close packing?', hint: 'Four spheres per face-centred cubic cell, with the face diagonal equal to four radii.', num: 0.74048, tol: 0.0005, why: 'π/(3√2) = 0.74048, the same for hexagonal close packing, and the densest possible for equal spheres.' },
      { p: 'What is the largest radius ratio that fits in an octahedral hole of a close-packed array?', hint: 'The hole sits at the centre of six touching spheres.', num: 0.41421, tol: 0.0005, why: '√2 − 1 = 0.4142: above that the array has to expand, which is the geometric content of the radius-ratio rule.' },
    ],
    qs: [
      nq('application', 'Sodium and chloride ionic radii are 102 and 181 pm. What is the radius ratio?', 0.56354, 0.002, r`$102/181 = 0.564$, between the octahedral limit of 0.414 and the eight-coordinate limit of 0.732, so six-coordination is predicted — as observed.`, 'Radius ratio'),
      nq('application', 'Compute the Born–Landé lattice energy of sodium chloride, in kJ/mol, with M = 1.747565, r₀ = 282 pm and n = 8. Give the magnitude.', 753.36, 3, r`$U = -N_AMe^2(1-1/8)/(4\pi\varepsilon_0 r_0) = -753$ kJ/mol.`, 'Born–Landé equation'),
      nq('application', 'From ΔHf = −411, sublimation +108, ionisation +496, half the Cl–Cl bond +121 and electron affinity −349 kJ/mol, what is the magnitude of the Born–Haber lattice energy, in kJ/mol?', 787, 2, r`$U = \Delta H_f - (108+496+121-349) = -411-376 = -787$ kJ/mol.`, 'Born–Haber cycle'),
      mc('concept', 'Why does a close-packed array of N spheres have 2N tetrahedral holes but only N octahedral ones?', [
        ['Because each sphere caps a tetrahedral hole above and below it, while an octahedral hole requires three spheres from each of two layers', 'Correct — the counting follows directly from how many spheres define each kind of hole.'],
        ['Because tetrahedral holes are smaller, so more of them fit', 'Size does not determine the count; the geometry of the stacking does.'],
        ['Because octahedral holes only occur at the surface', 'They occur throughout the structure.'],
        ['Because half the octahedral holes are blocked by the stacking sequence', 'None is blocked; the count is N by construction.'],
      ], 'How many spheres define each kind of hole, and how many holes does each sphere take part in?', 'Close packing'),
      mc('transfer', 'A naive Madelung sum over cubes of half-width 1, 2, 3 and 5 gives 2.13, 1.52, 1.91 and 1.85 against a true value of 1.7476. What is going wrong?', [
        ['The series is only conditionally convergent, because the terms fall as 1/r while the ions per shell grow as r², so the value depends on the order of summation unless each partial sum is made neutral', 'Correct — and that is exactly what Evjen’s fractional surface charges achieve.'],
        ['The arithmetic is accumulating rounding error', 'Double precision is far more than adequate; the problem is mathematical.'],
        ['The cubes are too small, and the sum would converge for half-width 50', 'It converges extremely slowly and still oscillates; neutralising the shells is what fixes it.'],
        ['The Madelung constant depends on the crystal size', 'It is a property of the infinite lattice.'],
      ], 'Compare how fast the terms shrink with how fast their number grows.', 'Madelung constant'),
      mc('interpretation', 'Across the silver halides the Born–Haber lattice energy exceeds the Born–Landé value by 10 % or more, while for the sodium halides the gap is about 4 %. What does that establish?', [
        ['That the ionic model omits a contribution that grows with polarisability — partial covalency — and that the gap can be used to estimate it', 'Correct — this is how the limits of the ionic model were mapped, by using a model wrong in a known direction.'],
        ['That the Born exponent for silver has been chosen wrongly', 'The (1 − 1/n) factor varies by only a few per cent over any plausible n.'],
        ['That the Born–Haber measurements for silver are unreliable', 'They are consistent across several routes.'],
        ['That silver halides are not crystalline', 'They are, and their structures are well determined.'],
      ], 'What does the ionic model leave out, and which ions would show it most?', 'Born–Haber cycle'),
    ],
  },
  {
    id: 'inor-u6-6-2',
    title: 'Band Structure, Semiconductors and Defects',
    core: r`**A solid's electronic structure is a molecular orbital diagram taken to the limit.** Two atoms give two orbitals, $N$ atoms give $N$ orbitals, and for $N \sim 10^{23}$ the spacing becomes unresolvable: a **band**. Its width is set by overlap — strong overlap gives a wide band — and its filling by electron count. **A partly filled band is a metal**, because an electron can be promoted within it at no energy cost and so can carry current. A filled band separated from the next by a gap is an insulator or a semiconductor, and the only difference between those two is the size of the gap.

**The band gap is a measurable energy and it sets the optical threshold.** Silicon absorbs out to 1100 nm, so

$$E_g = \frac{hc}{\lambda} = 1.127\ \text{eV}$$

Gallium arsenide at 1.42 eV absorbs only below 873 nm, which is why it is the material for near-infrared lasers and silicon is not. **The intrinsic carrier concentration depends exponentially on the gap**, as $e^{-E_g/2k_BT}$: for silicon at 300 K that factor is $4.75\times10^{-10}$, and raising the temperature to 400 K multiplies it by 214. **A pure semiconductor's conductivity rises steeply with temperature while a metal's falls** — the cleanest experimental distinction between the two, and the reason a thermistor works.

**Doping replaces thermal promotion with chemistry.** Add phosphorus to silicon and each phosphorus brings one electron more than the silicon it replaces, sitting in a donor level just below the conduction band: **n-type**. Add boron and each leaves a hole in an acceptor level just above the valence band: **p-type**. Parts per million of dopant raise the carrier concentration by many orders of magnitude, which is why semiconductor purity is specified in parts per billion — **the dopant must dominate the intrinsic carriers, and the intrinsic concentration is tiny**. Putting an n-type and a p-type region in contact gives a junction that passes current one way, which is the diode and the transistor and therefore everything.

**Defects are not failures; they are thermodynamically required.** A **Schottky defect** is a matched pair of cation and anion vacancies, a **Frenkel defect** an ion displaced to an interstitial site. Both cost enthalpy and gain configurational entropy, so the equilibrium concentration is

$$\frac{n}{N} = e^{-\Delta H_s/2k_BT}$$

which for $\Delta H_s = 200$ kJ/mol at 1000 K is $6.0\times10^{-6}$ — six vacancies per million sites, in a perfect crystal at equilibrium. **A crystal with no defects would violate the second law**, and the defects are what make ionic conduction, diffusion and sintering possible: zirconia's oxide-ion conductivity, on which the oxygen sensor in a car depends, comes from vacancies deliberately introduced by doping with yttrium.

**Superconductivity is where the band picture runs out.** Below a critical temperature the resistance of a superconductor is not small but zero, and the mechanism — electrons paired through a lattice distortion — is not a one-electron band effect at all. The cuprates, discovered in 1986, superconduct above the boiling point of nitrogen and are not described by that mechanism either; they are still not fully explained, which is worth saying plainly in a course that has otherwise been able to compute everything it described.`,
    terms: [
      ['Band', 'A near-continuum of molecular orbitals formed when N atomic orbitals interact in a solid, whose width is set by overlap and whose filling by electron count.'],
      ['Band gap', 'The energy separating a filled band from the next empty one, which sets the optical absorption threshold and the intrinsic carrier concentration.'],
      ['Doping', 'Deliberate substitution of a few parts per million of an element with one more or one fewer valence electron, which creates donor or acceptor levels inside the gap.'],
      ['Schottky defect', 'A matched pair of cation and anion vacancies, present at equilibrium because the configurational entropy it gains outweighs its enthalpy cost.'],
      ['Superconductivity', 'The complete loss of electrical resistance below a critical temperature, caused by electron pairing and not described by the one-electron band picture.'],
    ],
    math: [
      [r`E_g = \frac{hc}{\lambda},\qquad \frac{n_i}{N} \propto e^{-E_g/2k_BT}`, 'The band gap from the optical threshold, and the intrinsic carrier concentration from the gap.'],
      [r`\frac{n}{N} = e^{-\Delta H_s/2k_BT}`, 'The equilibrium concentration of Schottky defects.'],
    ],
    example: {
      title: 'Why semiconductor silicon is purified to parts per billion',
      q: 'Doping works at parts per million. Why does the starting silicon have to be pure to parts per billion?',
      a: r`Because the dopant has to dominate the intrinsic carriers *and* any accidental impurity, and the intrinsic concentration is extraordinarily small. At 300 K the factor $e^{-E_g/2k_BT}$ for silicon's 1.11 eV gap is $4.75\times10^{-10}$, and the prefactor that factor multiplies is not the atom density but the effective density of states, about $2.5\times10^{19}$ cm$^{-3}$, so an intrinsic crystal has about $1.2\times10^{10}$ carriers per cubic centimetre against $5\times10^{22}$ atoms — multiplying the exponential by the atom density instead would overstate the carriers by three orders of magnitude. A deliberate doping of one part per million supplies $5\times10^{16}$ carriers, which swamps that comfortably — but an uncontrolled impurity at one part per million would swamp it equally, and with the wrong sign if it is from the wrong group. The specification is therefore set not by the intrinsic carriers but by the need for the *intended* dopant to be the only one that matters, which means every unintended electrically active element must sit at least three orders of magnitude below it.`,
    },
    pitfall: ['“A semiconductor is a poor metal, so the same reasoning applies to both.”', 'Their conductivities move in opposite directions with temperature, which means the mechanisms are different. A metal has a partly filled band and a fixed number of carriers, so heating it only increases the scattering of those carriers by lattice vibrations and the conductivity falls. A semiconductor has no carriers at absolute zero and gains them exponentially on heating, so the conductivity rises steeply and then eventually falls once the carrier concentration saturates and scattering takes over. Measuring conductivity at a single temperature tells you almost nothing; measuring its sign of slope tells you which material you have. The same measurement distinguishes a doped semiconductor, whose carriers are fixed by chemistry over a wide range, from an intrinsic one.'],
    extension: ['Why zirconia conducts oxide ions, and what a car’s oxygen sensor is actually doing', 'Pure zirconia is a poor ionic conductor, but doping it with 8 to 10 mol % yttria substitutes Y³⁺ for Zr⁴⁺ and, to keep the charge balanced, creates one oxide vacancy for every two yttriums. Those vacancies are far more numerous than any thermal Schottky population — percent-level rather than parts per million — and above about 600 °C an oxide ion can hop into a neighbouring vacancy often enough to give a conductivity of order 0.1 S/cm. That is enough to make the ceramic a solid electrolyte. In a lambda sensor a thin tube of it separates the exhaust gas from outside air, and the difference in oxygen partial pressure across it generates a Nernst potential, E = (RT/4F) ln(p_out/p_in), which the engine management computer reads to hold the air–fuel ratio at stoichiometric. The 4 in the denominator is the four electrons per O2, and the logarithm is why the sensor is so sharp near stoichiometry and so insensitive away from it: the potential swings by hundreds of millivolts for a fractional change in oxygen at the crossover point. Deliberately created defects, a Nernst equation and a logarithm — the sensor is this unit and the electrochemistry of the previous one in a single component.'],
    checks: [
      { p: 'Silicon absorbs light out to about 1100 nm. What band gap, in eV, does that correspond to?', hint: 'Eg = hc/λ, with the result in electronvolts.', num: 1.1271, tol: 0.005, why: 'hc/1100 nm = 1.127 eV, which is why silicon is transparent in the near infrared beyond that wavelength.' },
      { p: 'For a gap of 1.11 eV at 300 K, what is exp(−Eg/2kBT), as a multiple of 10⁻¹⁰?', hint: 'The factor of two is because the Fermi level sits mid-gap.', num: 4.7469, tol: 0.03, why: 'exp(−1.11 × 1.602 × 10⁻¹⁹/(2 × 1.381 × 10⁻²³ × 300)) = 4.75 × 10⁻¹⁰, which is why an intrinsic crystal has about 10¹⁰ carriers per cm³.' },
    ],
    qs: [
      nq('application', 'Gallium arsenide has a band gap of 1.42 eV. What is the longest wavelength it absorbs, in nm?', 873.13, 2, r`$\lambda = hc/E_g = 1240/1.42 = 873$ nm, in the near infrared.`, 'Band gap'),
      nq('application', 'By what factor does exp(−Eg/2kBT) rise for a 1.11 eV gap when the temperature goes from 300 to 400 K?', 214.24, 1.5, r`$\exp\left[-\tfrac{E_g}{2k_B}\left(\tfrac1{400}-\tfrac1{300}\right)\right] = 214$ — a two-hundredfold rise in intrinsic carriers for a hundred degrees.`, 'Band gap'),
      nq('application', 'A crystal has a Schottky defect formation enthalpy of 200 kJ/mol. What is the equilibrium defect fraction at 1000 K, as a multiple of 10⁻⁶?', 5.9751, 0.04, r`$\exp(-200\,000/(2\times8.314\times1000)) = \exp(-12.03) = 5.98\times10^{-6}$ — six vacancies per million sites.`, 'Schottky defect'),
      mc('concept', 'Why is a partly filled band a metal while a filled one is not?', [
        ['Because an electron in a partly filled band can be promoted to a nearby empty level at essentially no energy cost, so an applied field can accelerate it', 'Correct — conduction requires empty states immediately above the occupied ones.'],
        ['Because a partly filled band has more electrons available to carry current', 'A filled band has more electrons and still carries none.'],
        ['Because filled bands are always lower in energy', 'Energy position is irrelevant; availability of empty states is what matters.'],
        ['Because partly filled bands are wider', 'Width and filling are independent properties.'],
      ], 'What does an electron need in order to change its momentum under a field?', 'Band'),
      mc('transfer', 'The conductivity of a sample rises steeply with temperature over 200 to 400 K. What does that establish, and what further measurement would settle the rest?', [
        ['That it is a semiconductor rather than a metal, and the slope of ln σ against 1/T would give the band gap', 'Correct — the sign distinguishes the material and the slope quantifies it.'],
        ['That it is a metal with unusually strong electron–phonon coupling', 'Stronger coupling makes a metal’s conductivity fall faster, not rise.'],
        ['That it is a superconductor above its critical temperature', 'A superconductor above Tc behaves as an ordinary metal, with conductivity falling as it warms.'],
        ['Nothing, because conductivity depends on sample geometry', 'Geometry affects the magnitude, not the temperature dependence.'],
      ], 'Which way does a metal’s conductivity move when it is heated?', 'Band gap'),
      mc('interpretation', 'A perfect crystal is cooled slowly and still shows vacancies at equilibrium. What does that tell you?', [
        ['That vacancies are thermodynamically required: they cost enthalpy but gain configurational entropy, so the free energy minimum is at a non-zero concentration', 'Correct — a defect-free crystal above absolute zero would have a higher free energy.'],
        ['That the cooling was too fast and the vacancies are frozen in', 'They are present at equilibrium, which slow cooling preserves rather than removes.'],
        ['That the crystal is contaminated', 'Schottky and Frenkel defects are intrinsic and need no impurity.'],
        ['That the crystal is not really at equilibrium', 'The equilibrium concentration is exactly what is observed.'],
      ], 'What does configurational entropy do to the free energy of a crystal with a few vacancies?', 'Schottky defect'),
    ],
  },
];

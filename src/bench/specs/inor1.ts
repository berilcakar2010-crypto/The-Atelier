import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Resultant dipole, in debye, of two 1.50 D bond dipoles separated by a bond angle a in degrees. */
export const bentDipole = (a: number) => 2 * 1.5 * Math.cos((Math.PI * a) / 360);
/** Vibrational degrees of freedom of a nonlinear molecule of n atoms. */
export const modeCount = (n: number) => 3 * n - 6;
/** Stabilisation, in eV, of the lower molecular orbital when two atomic orbitals differing by d eV interact through H_AB = -3.0 eV. */
export const mixStabilisation = (d: number) => (Math.sqrt(d * d + 36) - d) / 2;
/** Delocalisation energy, in eV, of the allyl cation for a resonance integral of magnitude b eV. */
export const allylDeloc = (b: number) => 2 * (Math.SQRT2 - 1) * b;
/** Magnitude of the formation free energy, in kJ/mol, at 298.15 K for a complex of log Kf = k. */
export const chelateFreeEnergy = (k: number) => (8.314462618 * 298.15 * Math.LN10 * k) / 1000;
/** How far below the high-spin state the low-spin d6 state lies, in 10^3 cm^-1, for an octahedral splitting of do cm^-1 with a pairing energy of 18 000 cm^-1. */
export const spinGap = (doc: number) => (2 * doc - 36000) / 1000;

export const INOR_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'inor-u1-1-1',
    title: 'How Symmetry Cancels a Dipole',
    intro: 'Two strongly polar bonds can add to a large dipole, a small one or nothing at all, and the angle between them decides which.',
    rounds: [
      dial({
        prompt: r`A molecule $\mathrm{MX_2}$ has two equal bond dipoles of $1.50$ D. Slide the X–M–X angle until the resultant dipole reaches **1.837 D**, the value measured for water.`,
        label: 'bond angle (°)', range: [60, 180], step: 0.1, start: 150,
        value: bentDipole, target: 1.83665184, tol: 0.02,
        readout: (x) => `resultant = ${bentDipole(x).toFixed(4)} D at ${x.toFixed(1)}°`,
        reveal: (x) => `You chose ${x.toFixed(1)}°. The answer is 104.5°, water's bond angle.`,
        why: 'The resultant is the vector sum, 2μ cos(α/2), so it falls steadily as the molecule opens out and vanishes exactly at 180°. That zero is not an accident of the numbers: in a linear MX2 the C2 axis and the inversion centre map any candidate dipole onto its own negative, so the group forbids a dipole however polar the individual bonds are. Carbon dioxide has two of the most polar bonds in chemistry and no dipole moment at all, while water, with weaker bonds held at 104.5°, has 1.85 D.',
      }),
      sort('Sort these molecules by whether their point group permits a permanent dipole moment.', ['Dipole permitted', 'Dipole forbidden by symmetry'], [
        ['Water, C2v', 0],
        ['Ammonia, C3v', 0],
        ['cis-1,2-dichloroethene, C2v', 0],
        ['Carbon dioxide, D∞h', 1],
        ['trans-1,2-dichloroethene, C2h', 1],
        ['Methane, Td', 1],
        ['Square-planar trans-[MA2B2], D4h', 1],
      ], 'A dipole is a vector that every operation of the group must leave unchanged, so it has to lie along every symmetry element at once. In a C group with only an axis and vertical mirrors there is such a direction, namely the axis itself. In a D group the perpendicular C2 axes reverse the axial direction, in a group with an inversion centre every vector is reversed, and in Td, Oh and Ih the high-order axes point in incompatible directions. So the measurement of a dipole moment is a symmetry measurement: a non-zero value rules out every centrosymmetric and every dihedral group at a stroke.'),
    ],
  },
  {
    id: 'inor-u1-1-2',
    title: 'Counting Modes before Counting Bands',
    intro: 'The number of vibrations a molecule has is fixed by its atom count; which of them you can see is fixed by its group.',
    rounds: [
      dial({
        prompt: r`A nonlinear molecule has $3N-6$ vibrational modes. Slide the atom count until the molecule has **30** of them.`,
        label: 'atoms in the molecule', range: [3, 40], step: 1, start: 5,
        value: modeCount, target: 30, tol: 0.5,
        readout: (x) => `${x.toFixed(0)} atoms give ${modeCount(x).toFixed(0)} vibrational modes`,
        reveal: (x) => `You chose ${x.toFixed(0)} atoms. The answer is 12 — benzene, whose thirty modes are the textbook case.`,
        why: 'Three coordinates per atom give 3N degrees of freedom; three are translation and three are rotation, leaving 3N − 6 vibrations for a nonlinear molecule and 3N − 5 for a linear one, which has only two rotations. Benzene therefore has thirty modes and methane nine. The count is arithmetic and never in doubt; what symmetry decides is how many of those modes are separately observable, and benzene shows only about twenty bands in its infrared and Raman spectra together because the degeneracies of D6h collapse the thirty into twenty irreducible sets, several of which are silent in both.',
      }),
      match('Match each point group feature to what it does to a vibrational spectrum.', [
        ['An inversion centre', 'No band appears in both the infrared and the Raman spectrum'],
        ['A doubly degenerate E representation', 'Two modes of identical energy give one band'],
        ['A representation carrying x, y or z', 'The mode is infrared active'],
        ['A representation carrying a quadratic function such as x² or xy', 'The mode is Raman active'],
        ['A totally symmetric A1 mode in a centrosymmetric molecule', 'Strong in the Raman spectrum and absent from the infrared'],
      ], 'Each entry in a character table is a selection rule. A mode is infrared active when its representation transforms like a translation, because the transition moment is the dipole operator, and Raman active when it transforms like a product of two coordinates, because the Raman operator is the polarisability. In a centrosymmetric group the translations are odd and the quadratic functions are even, so no representation can carry both: that is the mutual exclusion rule, and it is why comparing the two spectra of an MA4 complex distinguishes square planar from tetrahedral without any structure determination at all.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'inor-u2-2-1',
    title: 'The Energy-Match Rule on a Slider',
    intro: 'Two orbitals mix well only when they are close in energy, and the collapse is faster than intuition suggests.',
    rounds: [
      dial({
        prompt: r`Two atomic orbitals interact through $H_{AB} = -3.0$ eV. Slide their energy mismatch until the lower molecular orbital is stabilised by only **1.606 eV**.`,
        label: 'energy mismatch (eV)', range: [0, 20], step: 0.01, start: 0.5,
        value: mixStabilisation, target: 1.6055512754639891, tol: 0.03,
        readout: (x) => `stabilisation = ${mixStabilisation(x).toFixed(4)} eV for a mismatch of ${x.toFixed(2)} eV`,
        reveal: (x) => `You chose ${x.toFixed(2)} eV. The answer is 4.00 eV, a little over one interaction integral.`,
        why: 'Solving the two-orbital problem gives a stabilisation of ½(√(Δ² + 4H²) − Δ). At perfect match it is |H| itself, 3.0 eV. At a mismatch of one interaction integral it has already fallen to 1.85 eV, at 4 eV to 1.61 eV, and at 20 eV to 0.44 eV, where the molecular orbital is for practical purposes an atomic orbital again. This single curve is why core orbitals do not bond, why the 2s–2p gap controls the second-period diagrams, and why carbon monoxide binds metals through carbon: the carbon lone pair lies higher and so is the better energy match to the metal d orbitals.',
      }),
      order('Put these second-period diatomics in order of increasing bond order.', [
        'Difluorine, bond order 1',
        'Dioxygen, bond order 2',
        'Nitric oxide, bond order 2.5',
        'Dinitrogen, bond order 3',
      ], 'Filling the same molecular orbital diagram one electron at a time runs the bond order down from three to one across the end of the second period, and the measured bond lengths and stretching frequencies follow it exactly: 110 pm and 2359 cm⁻¹ for dinitrogen, 115 pm and 1876 cm⁻¹ for nitric oxide, 121 pm and 1556 cm⁻¹ for dioxygen, 142 pm and 917 cm⁻¹ for difluorine. Nitric oxide sits between because it has one electron in an antibonding π* orbital; removing it gives NO⁺, isoelectronic with dinitrogen, whose stretch jumps to 2377 cm⁻¹.'),
    ],
  },
  {
    id: 'inor-u2-2-2',
    title: 'What Delocalisation Is Worth',
    intro: 'A symmetry-adapted combination spreads an electron pair over three centres, and the energy that buys can be computed.',
    rounds: [
      dial({
        prompt: r`Three $p$ orbitals in a row give Hückel levels $\varepsilon+\sqrt2\beta$, $\varepsilon$ and $\varepsilon-\sqrt2\beta$. Slide the magnitude of $\beta$ until the allyl cation's delocalisation energy reaches **2.237 eV**.`,
        label: '|β| (eV)', range: [0.5, 5], step: 0.001, start: 1.0,
        value: allylDeloc, target: 2.236753236814714, tol: 0.03,
        readout: (x) => `delocalisation energy = ${allylDeloc(x).toFixed(4)} eV for |β| = ${x.toFixed(3)} eV`,
        reveal: (x) => `You chose ${x.toFixed(3)} eV. The answer is 2.700 eV, the usual empirical value of β.`,
        why: 'The allyl cation has two π electrons. Delocalised they sit in ε + √2β, giving 2ε + 2√2β; localised in one two-centre bond they would give 2ε + 2β. The difference, 2(√2 − 1)|β| = 0.828|β|, is the delocalisation energy, and with β ≈ 2.7 eV it is about 2.24 eV or 216 kJ/mol — a large fraction of a single bond, bought purely by letting the symmetry-adapted combination span three centres. The same arithmetic with six orbitals gives benzene its aromatic stabilisation, and the same reasoning applied to ligand orbitals around a metal is what makes a SALC treatment worth the trouble.',
      }),
      sort('Sort these statements about symmetry-adapted linear combinations into true and false.', ['True', 'False'], [
        ['The number of SALCs always equals the number of basis orbitals you started from', 0],
        ['A SALC can only mix with a metal orbital of the same irreducible representation', 0],
        ['The E set of a C3v molecule contains two SALCs of identical energy', 0],
        ['A SALC is itself a molecular orbital of the finished molecule', 1],
        ['SALCs of different irreducible representations can mix if they are close in energy', 1],
        ['Taking SALCs changes the total number of orbitals available', 1],
      ], 'Forming SALCs is a change of basis, not a change of content: n orbitals in give n orbitals out, with the same total capacity, now sorted by symmetry. Their value is that the secular determinant becomes block diagonal, because orbitals of different irreducible representations have exactly zero overlap and zero interaction integral — not small, zero, as a theorem rather than an approximation. So the hard problem of water or of an octahedral complex falls apart into several two-orbital problems of the kind the previous bench put on a slider.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'inor-u3-3-1',
    title: 'The Chelate Effect as a Free Energy',
    intro: 'A formation constant is a number in a table until you turn it into kilojoules, and then it explains why chelates are used at all.',
    rounds: [
      dial({
        prompt: r`At 298.15 K a formation constant becomes a free energy through $\Delta G^\circ = -RT\ln K_f$. Slide $\log K_f$ until the magnitude of that free energy reaches **107.3 kJ/mol**.`,
        label: 'log Kf', range: [2, 30], step: 0.01, start: 6,
        value: chelateFreeEnergy, target: 107.3105786456851, tol: 0.3,
        readout: (x) => `|ΔG°| = ${chelateFreeEnergy(x).toFixed(2)} kJ/mol for log Kf = ${x.toFixed(2)}`,
        reveal: (x) => `You chose log Kf = ${x.toFixed(2)}. The answer is 18.80, the copper(II)–EDTA complex.`,
        why: 'Each unit of log Kf is worth RT ln 10 = 5.71 kJ/mol, so the enormous formation constants of chelates correspond to quite ordinary-looking free energies: log Kf = 18.8 for copper–EDTA is 107 kJ/mol, and log Kf = 10.7 for calcium–EDTA is 61 kJ/mol. The 46 kJ/mol between them is what makes EDTA a selective titrant rather than a universal one. Most of the chelate effect itself is entropic: one hexadentate ligand displaces six water molecules, so one particle becomes seven and the entropy gain shows up as several units of log Kf that no monodentate ligand can match.',
      }),
      match('Match each coordination compound to the oxidation state of its metal.', [
        ['[Co(NH₃)₆]Cl₃', 'Cobalt(III)'],
        ['K₄[Fe(CN)₆]', 'Iron(II)'],
        ['[Pt(NH₃)₂Cl₂]', 'Platinum(II)'],
        ['Na[Au(CN)₂]', 'Gold(I)'],
        ['[Cr(H₂O)₄Cl₂]Cl', 'Chromium(III)'],
      ], 'The oxidation state is bookkeeping on charge: add the ligand charges and the counter-ion charges, and whatever is left belongs to the metal. Ammonia and water are neutral, halides and cyanide are 1−, so [Co(NH₃)₆]³⁺ needs cobalt(III) and [Fe(CN)₆]⁴⁻ needs iron(II). Getting this wrong propagates: the d electron count follows from the oxidation state, and the d count decides the spin state, the spectrum, the magnetic moment and the substitution rate. Reading the formula correctly is the first step of every later topic in the unit.'),
    ],
  },
  {
    id: 'inor-u3-3-2',
    title: 'Where the Spin Crossover Sits',
    intro: 'High spin and low spin are two arrangements of the same electrons, and a single comparison of energies decides between them.',
    rounds: [
      dial({
        prompt: r`For a $d^6$ octahedral ion with a pairing energy of $18\,000$ cm$^{-1}$, slide the ligand field splitting until the low-spin state lies **5.00** $\times 10^3$ cm$^{-1}$ below the high-spin state.`,
        label: 'Δo (cm⁻¹)', range: [5000, 30000], step: 10, start: 12000,
        value: spinGap, target: 5, tol: 0.1,
        readout: (x) => `low spin lies ${spinGap(x).toFixed(2)} × 10³ cm⁻¹ below high spin at Δo = ${x.toFixed(0)} cm⁻¹`,
        reveal: (x) => `You chose ${x.toFixed(0)} cm⁻¹. The answer is 20 500 cm⁻¹, close to [Fe(CN)₆]⁴⁻.`,
        why: 'High-spin d⁶ has LFSE −0.4Δo with one extra pair; low-spin d⁶ has −2.4Δo with three. The difference is 2Δo − 2P, so the crossover sits exactly at Δo = P and every 1000 cm⁻¹ of extra splitting buys 2000 cm⁻¹ of preference. With P ≈ 18 000 cm⁻¹ for iron(II), the hexaaqua ion at Δo ≈ 10 400 cm⁻¹ is firmly high spin with four unpaired electrons, and the hexacyanide at Δo ≈ 33 000 cm⁻¹ is firmly low spin and diamagnetic. The handful of complexes whose splitting lands within a few hundred wavenumbers of P are the spin-crossover compounds, which switch state with temperature, pressure or light.',
      }),
      sort('Sort these d-electron counts by whether an octahedral complex of them can have two different spin states.', ['Two spin states possible', 'Only one arrangement possible'], [
        ['d⁴', 0],
        ['d⁵', 0],
        ['d⁶', 0],
        ['d⁷', 0],
        ['d¹', 1],
        ['d³', 1],
        ['d⁸', 1],
        ['d¹⁰', 1],
      ], 'A choice between spin states exists only when the t2g set is more than half filled on the high-spin route, which is d⁴ through d⁷. Below d⁴ the electrons go into separate t2g orbitals whatever the splitting, and above d⁷ the eg set must be occupied anyway, so there is nothing to choose. That is why the spin-crossover literature is almost entirely iron(II) d⁶, iron(III) d⁵ and cobalt(II) d⁷, and why a magnetic measurement on a d³ or d⁸ complex tells you about the geometry rather than about the field strength.'),
    ],
  },
];

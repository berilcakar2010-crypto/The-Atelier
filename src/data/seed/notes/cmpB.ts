import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Condensed Matter Physics Units 5–7: semiconductors, magnetism and
 * superconductivity. Constants used throughout: e = 1.602176634 × 10⁻¹⁹ C,
 * h = 6.62607015 × 10⁻³⁴ J s, k_B = 1.380649 × 10⁻²³ J/K (k_BT = 0.025852
 * eV at 300 K), μ_B = 9.2740100783 × 10⁻²⁴ J/T, μ₀ = 4π × 10⁻⁷ T m/A,
 * ε₀ = 8.8541878128 × 10⁻¹² F/m. Silicon: E_g = 1.12 eV, N_c = 2.8 × 10¹⁹
 * cm⁻³, N_v = 1.04 × 10¹⁹ cm⁻³, ε_r = 11.7, μ_n = 1400 and μ_p = 450
 * cm²/(V s).
 */
export const cmpB: NoteSpec[] = [
  {
    id: 'cmp-u5-5-1',
    title: 'Carriers and Doping',
    core: r`A **semiconductor** is an insulator with a small gap, about 1 eV, so that at room temperature a few electrons are thermally lifted from the full **valence band** into the empty **conduction band**. Each leaves a hole behind, and both carry current.

**Intrinsic carriers.** Near the band edges the occupied states follow Boltzmann tails, giving
$$n_i=\sqrt{N_cN_v}\,e^{-E_g/2k_BT},$$
where $N_c$ and $N_v$ are effective densities of states (they grow as $T^{3/2}$). For silicon at 300 K, $E_g/2k_BT=21.7$ and the formula gives $6.7\times10^9$ cm⁻³. The measured value is about $1.0\times10^{10}$ cm⁻³, because the gap and the effective masses vary with temperature. Either way that is one carrier per $10^{12}$ atoms, so pure silicon is a poor conductor, with resistivity $3.4\times10^5$ Ω cm.

**The mass-action law.** In equilibrium, with or without doping,
$$np=n_i^2.$$

**Doping.**
- A **donor**, such as phosphorus with five valence electrons in four-bonded silicon, gives up its extra electron easily: n-type.
- An **acceptor**, such as boron with three, takes an electron from the valence band and leaves a hole: p-type.

The extra electron of a donor is bound like hydrogen’s, but in a medium of permittivity $\varepsilon_r$ and with effective mass $m^*$, so its binding energy is
$$E_d=13.6\ \text{eV}\times\frac{m^*/m_e}{\varepsilon_r^2}\approx26\ \text{meV}$$
for silicon ($m^*=0.26m_e$). That is about $k_BT$, so nearly all donors are ionised at room temperature.

With $N_D=10^{16}$ cm⁻³:
- $n\approx10^{16}$ and $p=n_i^2/n=10^4$ cm⁻³;
- the resistivity is $1/(ne\mu_n)=0.45$ Ω cm, almost a million times lower than intrinsic silicon;
- over a wide range of temperature $n$ stays pinned at $N_D$: the *extrinsic* regime.

**Conductivity.** $\sigma=e(n\mu_n+p\mu_p)$, with mobilities in silicon of about 1400 cm²/(V s) for electrons and 450 for holes.`,
    terms: [
      ['Intrinsic carrier density', 'n_i = √(N_cN_v) e^(−E_g/2k_BT), the carrier density of a pure semiconductor.'],
      ['Mass-action law', 'np = n_i² in equilibrium.'],
      ['Donor', 'An impurity that gives an electron to the conduction band.'],
      ['Acceptor', 'An impurity that takes an electron from the valence band, leaving a hole.'],
      ['Extrinsic regime', 'The temperature range in which carriers come mainly from dopants.'],
    ],
    math: [
      [r`n_i=\sqrt{N_cN_v}\,e^{-E_g/2k_BT}`, 'Intrinsic carrier density.'],
      [r`np=n_i^2`, 'Mass-action law.'],
      [r`E_d=13.6\ \text{eV}\,\dfrac{m^*/m_e}{\varepsilon_r^2}`, 'Hydrogen-like donor binding energy.'],
    ],
    example: {
      title: 'Doped silicon',
      q: r`Silicon is doped with $10^{16}$ phosphorus atoms per cm³. Find $n$, $p$ and the resistivity ($n_i=1.0\times10^{10}$ cm⁻³).`,
      a: r`$n=10^{16}$ cm⁻³, $p=10^{20}/10^{16}=10^4$ cm⁻³, $\rho=1/(1.602\times10^{-19}\times10^{16}\times1400)\approx0.45$ Ω cm.`,
    },
    pitfall: ['“Doping with donors makes the semiconductor negatively charged.”', 'Each donor that gives up an electron becomes a positive ion; the crystal stays neutral.'],
    extension: ['Degenerate doping', 'Above about 10¹⁹ cm⁻³ the donor orbits overlap and form a band, and the semiconductor conducts like a poor metal even near absolute zero.'],
    checks: [
      { p: 'What intrinsic carrier density does the formula give for silicon at 300 K, in units of 10⁹ cm⁻³? Two decimals.', hint: r`$\sqrt{2.8\times10^{19}\times1.04\times10^{19}}\,e^{-1.12/(2\times0.025852)}$.`, num: 6.68, tol: 0.01, why: '1.706 × 10¹⁹ × e^(−21.66) ≈ 6.68 × 10⁹ cm⁻³.' },
      { p: 'Silicon with n_i = 1.0 × 10¹⁰ cm⁻³ is doped with 10¹⁶ donors per cm³. What is the hole density, in cm⁻³?', hint: r`$p=n_i^2/n$.`, num: 10000, tol: 0, why: '10²⁰/10¹⁶ = 10⁴ cm⁻³.' },
    ],
    qs: [
      nq('application', 'What is the resistivity of pure silicon with n_i = 1.0 × 10¹⁰ cm⁻³, in units of 10⁵ Ω cm? Two decimals.', 3.37, 0.01, r`$\rho=1/(en_i(\mu_n+\mu_p))=1/(1.602\times10^{-19}\times10^{10}\times1850)\approx3.37\times10^5$ Ω cm.`, 'Intrinsic carrier density'),
      nq('application', 'What is the resistivity of silicon with 10¹⁶ donors per cm³, in Ω cm? Three decimals.', 0.446, 0.001, r`$1/(1.602\times10^{-19}\times10^{16}\times1400)\approx0.446$ Ω cm.`, 'Donor'),
      nq('application', 'What is the hydrogen-like donor binding energy in silicon (m* = 0.26mₑ, ε_r = 11.7), in meV? One decimal.', 25.8, 0.1, r`$13.606\times0.26/136.89\approx0.0258$ eV.`, 'Donor'),
      mc('concept', 'Why does the intrinsic carrier density rise so steeply with temperature?', [
        ['It depends on e^(−E_g/2k_BT), and E_g is many times k_BT', 'Correct.'],
        ['The gap closes completely when warm', 'It shrinks only slightly.'],
        ['The atoms ionise', 'Carriers come from across the gap, not from ionising atoms.'],
        ['Mobility rises with temperature', 'Mobility usually falls with temperature.'],
      ], 'An exponential with E_g/2k_BT ≈ 22 is extremely sensitive to T.', 'Intrinsic carrier density'),
      mc('transfer', 'Silicon is doped with gallium (three valence electrons). What kind of semiconductor results?', [
        ['p-type: gallium is an acceptor', 'Correct.'],
        ['n-type: gallium is a donor', 'It has one electron fewer than silicon.'],
        ['Intrinsic: gallium is inactive', 'It takes an electron from the valence band.'],
        ['A metal', 'Light doping keeps it a semiconductor.'],
      ], 'Group-III atoms in silicon accept electrons and create holes.', 'Acceptor'),
      mc('interpretation', 'A doped silicon sample’s carrier density barely changes between 200 K and 400 K, then rises steeply above 500 K. What is happening?', [
        ['Below about 400 K all donors are ionised (extrinsic); above 500 K intrinsic carriers take over', 'Correct.'],
        ['The donors freeze out above 500 K', 'Freeze-out happens at low temperature.'],
        ['The band gap opens on heating', 'It narrows slightly.'],
        ['The sample melts', 'Silicon melts at 1687 K.'],
      ], 'The plateau is set by N_D; the rise is n_i overtaking it.', 'Extrinsic regime'),
    ],
  },
  {
    id: 'cmp-u5-5-2',
    title: 'The p–n Junction',
    core: r`Join p-type and n-type silicon. Electrons diffuse from the n side into the p side and holes the other way, and they annihilate near the boundary. They leave behind a **depletion region** of fixed ions, positive donors on the n side and negative acceptors on the p side, whose field stops further diffusion.

**Built-in voltage.** In equilibrium the potential step across the junction is
$$V_{bi}=\frac{k_BT}{e}\ln\frac{N_AN_D}{n_i^2}.$$
For $N_A=N_D=10^{16}$ cm⁻³ and $n_i=10^{10}$ cm⁻³: $V_{bi}=0.025852\times\ln10^{12}=0.714$ V.

**Depletion width.** Solving Poisson’s equation for the two slabs of charge gives
$$W=\sqrt{\frac{2\varepsilon_r\varepsilon_0V_{bi}}{e}\left(\frac1{N_A}+\frac1{N_D}\right)},$$
0.43 μm for this junction. A reverse bias $V_R$ replaces $V_{bi}$ by $V_{bi}+V_R$ and widens it.

**The diode equation.** A forward bias $V$ lowers the barrier, and the number of carriers able to cross grows as $e^{eV/k_BT}$:
$$I=I_s\left(e^{eV/k_BT}-1\right).$$
- **Forward:** the current rises tenfold for every $k_BT\ln10/e=59.5$ mV at 300 K, and 0.1 V more gives 48 times the current.
- **Reverse:** only the tiny saturation current $I_s$ flows.

A diode therefore conducts one way only.

**Light.**
- In a **light-emitting diode** the electrons and holes injected by a forward bias recombine and emit photons of energy close to $E_g$. Gallium arsenide ($E_g=1.42$ eV) emits in the infrared at 873 nm, and gallium nitride (3.4 eV) in the near ultraviolet, which phosphors turn into white light.
- In a **solar cell** the reverse happens: a photon with $h\nu>E_g$ makes an electron–hole pair, and the built-in field separates them to drive a current.`,
    terms: [
      ['Depletion region', 'The zone around the junction emptied of mobile carriers, holding fixed ions.'],
      ['Built-in voltage', 'V_bi = (k_BT/e) ln(N_AN_D/n_i²), the equilibrium potential step.'],
      ['Diode equation', 'I = I_s(e^(eV/k_BT) − 1).'],
      ['Forward bias', 'p side positive, lowering the barrier.'],
      ['Light-emitting diode', 'A forward-biased junction whose recombining carriers emit photons near E_g.'],
    ],
    math: [
      [r`V_{bi}=\dfrac{k_BT}{e}\ln\dfrac{N_AN_D}{n_i^2}`, 'Built-in voltage.'],
      [r`W=\sqrt{\dfrac{2\varepsilon_r\varepsilon_0V_{bi}}{e}\Bigl(\dfrac1{N_A}+\dfrac1{N_D}\Bigr)}`, 'Depletion width.'],
      [r`I=I_s\bigl(e^{eV/k_BT}-1\bigr)`, 'Ideal diode.'],
    ],
    example: {
      title: 'A symmetric junction',
      q: r`Find $V_{bi}$ and $W$ for $N_A=N_D=10^{16}$ cm⁻³ in silicon at 300 K.`,
      a: r`$V_{bi}=0.025852\times27.63=0.714$ V. With $1/N_A+1/N_D=2\times10^{-22}$ m³, $W=\sqrt{2\times11.7\times8.854\times10^{-12}\times0.714\times2\times10^{-22}/1.602\times10^{-19}}\approx0.43$ μm.`,
    },
    pitfall: ['“The built-in voltage can power a circuit if you connect a wire across the diode.”', 'In equilibrium the contact potentials at the metal leads cancel it exactly; no current flows without light or bias.'],
    extension: ['Transistors', 'Two junctions back to back (n-p-n), or a gate field controlling a channel (MOSFET), let a small signal control a large current; billions of them make a processor.'],
    checks: [
      { p: 'What is the built-in voltage for N_A = N_D = 10¹⁶ cm⁻³ and n_i = 10¹⁰ cm⁻³ at 300 K, in V? Three decimals.', hint: r`$0.025852\ln(10^{32}/10^{20})$.`, num: 0.714, tol: 0.001, why: '0.025852 × 27.631 ≈ 0.714 V.' },
      { p: 'What is the depletion width of that junction (ε_r = 11.7), in μm? Three decimals.', hint: r`$W=\sqrt{2\varepsilon_r\varepsilon_0V_{bi}(1/N_A+1/N_D)/e}$, with densities in m⁻³.`, num: 0.43, tol: 0.001, why: '√(1.847 × 10⁻¹³ m²) ≈ 0.430 μm.' },
    ],
    qs: [
      nq('application', 'By what factor does a diode’s forward current grow when the bias rises from 0.5 V to 0.6 V at 300 K? One decimal.', 47.9, 0.1, r`$e^{0.1/0.025852}\approx47.9$.`, 'Diode equation'),
      nq('application', 'How much extra forward voltage, in mV, raises the current tenfold at 300 K? One decimal.', 59.5, 0.1, r`$0.025852\ln10\approx59.5$ mV.`, 'Forward bias'),
      nq('application', 'At what wavelength, in nm, does a GaAs LED (E_g = 1.42 eV) emit? Nearest nm.', 873, 1, r`$1239.84/1.42\approx873$ nm.`, 'Light-emitting diode'),
      mc('concept', 'Why does a depletion region form at a p–n junction?', [
        ['Carriers diffuse across and recombine, leaving fixed ions whose field stops further diffusion', 'Correct.'],
        ['The dopants move away from the boundary', 'Dopant atoms are fixed in the lattice.'],
        ['The band gap is larger at the junction', 'The gap is the same; the bands bend.'],
        ['An external battery removes the carriers', 'It forms with no battery at all.'],
      ], 'Diffusion is balanced by the field of the uncovered ions.', 'Depletion region'),
      mc('transfer', 'What happens to the depletion width under reverse bias?', [
        ['It grows, roughly as √(V_bi + V_R)', 'Correct.'],
        ['It shrinks to zero', 'That is the forward direction.'],
        ['It is unchanged', 'More voltage needs more uncovered charge.'],
        ['It grows linearly with V_R', 'W ∝ √(V_bi + V_R).'],
      ], 'Replace V_bi by V_bi + V_R in the formula for W.', 'Depletion region'),
      mc('interpretation', 'Plotted on a log scale, a diode’s forward current rises one decade every 60 mV at room temperature. What does this show?', [
        ['The diode follows the ideal exponential e^(eV/k_BT)', 'Correct: k_BT ln10/e ≈ 59.5 mV.'],
        ['The diode is damaged', 'This is ideal behaviour.'],
        ['The current is limited by the wires', 'Series resistance would bend the line over.'],
        ['The temperature is 60 K', 'The slope gives T ≈ 300 K.'],
      ], 'An ideal diode gives k_BT ln10/e per decade.', 'Diode equation'),
    ],
  },
  {
    id: 'cmp-u6-6-1',
    title: 'Diamagnetism and Paramagnetism',
    core: r`A material in a field $\mathbf H$ acquires a magnetisation $\mathbf M=\chi\mathbf H$, where $\chi$ is the dimensionless (SI) **magnetic susceptibility**.

**Diamagnetism** ($\chi<0$, about $-10^{-5}$) is present in every material: a field changes the orbital motion of the electrons so as to oppose itself, as Lenz’s law suggests. It is the whole story for atoms and ions with filled shells (He, Na⁺, Cu⁺, Zn²⁺). A classical theory alone gives no magnetism at all (the Bohr–van Leeuwen theorem); diamagnetism is a quantum effect.

**Paramagnetism** ($\chi>0$) comes from permanent moments, usually unpaired electron spins, that the field partly lines up against thermal disorder.
- **Spin ½.** A moment $\mu_B$ has energies $\mp\mu_BB$ and
$$M=n\mu_B\tanh\frac{\mu_BB}{k_BT}.$$
- **Curie’s law.** When $\mu_BB\ll k_BT$ (at 1 T and 300 K the ratio is $2.24\times10^{-3}$), this becomes
$$\chi=\frac{\mu_0n\mu_B^2}{k_BT}\propto\frac1T.$$
For $10^{28}$ spins per m³ at 300 K, $\chi=2.6\times10^{-4}$.
- **Saturation.** At low $T$ and high $B$ the spins saturate: at 2 K and 5 T, $M$ is 93 % of its maximum.

**Ions with more than one electron.** Hund’s rules give $S$, $L$ and $J$, and the Curie constant uses the **effective moment** $\mu_{\text{eff}}=g\sqrt{J(J+1)}\,\mu_B$. For half-filled shells ($L=0$, $g=2$) this is $2\sqrt{S(S+1)}\,\mu_B$: 5.92 for Fe³⁺ and Mn²⁺ ($S=5/2$), 7.94 for Gd³⁺ ($S=7/2$).

**Pauli paramagnetism.** Conduction electrons are paramagnetic too, but only those within $\mu_BB$ of $E_F$ can flip, so their $\chi$ is small and almost independent of temperature.

**Curie–Weiss.** If the moments also interact, $\chi=C/(T-\theta)$: a positive $\theta$ signals ferromagnetic interactions (topic 6.2), a negative one antiferromagnetic.`,
    terms: [
      ['Magnetic susceptibility', 'χ = M/H, negative for diamagnets and positive for paramagnets.'],
      ['Diamagnetism', 'A weak magnetisation opposing the field, present in all matter.'],
      ['Curie law', 'χ = C/T for independent permanent moments.'],
      ['Effective moment', 'μ_eff = g√(J(J+1)) μ_B, which sets the Curie constant.'],
      ['Pauli paramagnetism', 'The small, temperature-independent paramagnetism of conduction electrons.'],
    ],
    math: [
      [r`M=n\mu_B\tanh\dfrac{\mu_BB}{k_BT}`, 'Spin-½ paramagnet.'],
      [r`\chi=\dfrac{\mu_0n\mu_B^2}{k_BT}`, 'Curie law for spin ½.'],
      [r`\mu_{\text{eff}}=g\sqrt{J(J+1)}\,\mu_B`, 'Effective moment.'],
    ],
    example: {
      title: 'Saturating a paramagnet',
      q: r`What fraction of the full magnetisation do spin-½ moments reach at 2 K in 5 T?`,
      a: r`$\mu_BB/k_BT=9.274\times10^{-24}\times5/(1.381\times10^{-23}\times2)=1.679$, and $\tanh1.679\approx0.933$.`,
    },
    pitfall: ['“A paramagnet’s magnetisation is proportional to the field at any field.”', 'That holds only while μ_BB ≪ k_BT; at low temperature and high field the moments saturate.'],
    extension: ['Magnetic cooling', 'Lining up a paramagnet’s spins in a field and then removing the field adiabatically cools it; this reaches millikelvin temperatures.'],
    checks: [
      { p: 'What is μ_BB/k_BT for B = 1 T at 300 K, in units of 10⁻³? Two decimals.', hint: r`$9.274\times10^{-24}/(1.380649\times10^{-23}\times300)$.`, num: 2.24, tol: 0.01, why: '9.274 × 10⁻²⁴/4.142 × 10⁻²¹ ≈ 2.24 × 10⁻³.' },
      { p: 'What fraction of saturation does a spin-½ paramagnet reach at 2 K and 5 T? Three decimals.', hint: r`$\tanh(\mu_BB/k_BT)$.`, num: 0.933, tol: 0.001, why: 'tanh 1.679 ≈ 0.933.' },
    ],
    qs: [
      nq('application', 'What is μ_eff for Gd³⁺ (S = 7/2, L = 0), in Bohr magnetons? Two decimals.', 7.94, 0.01, r`$2\sqrt{\tfrac72\cdot\tfrac92}=2\sqrt{15.75}\approx7.94$.`, 'Effective moment'),
      nq('application', 'What is the Curie susceptibility of 10²⁸ spin-½ moments per m³ at 300 K, in units of 10⁻⁴? Two decimals.', 2.61, 0.01, r`$\mu_0n\mu_B^2/k_BT=4\pi\times10^{-7}\times10^{28}\times8.601\times10^{-47}/4.142\times10^{-21}\approx2.61\times10^{-4}$.`, 'Curie law'),
      nq('application', 'What is μ_eff for Fe³⁺ (S = 5/2, L = 0), in Bohr magnetons? Two decimals.', 5.92, 0.01, r`$2\sqrt{\tfrac52\cdot\tfrac72}=2\sqrt{8.75}\approx5.92$.`, 'Effective moment'),
      mc('concept', 'Why does a paramagnet’s susceptibility fall as 1/T?', [
        ['Thermal agitation, growing with T, fights the field’s tendency to align the moments', 'Correct.'],
        ['The moments shrink as T rises', 'μ is fixed by the electrons.'],
        ['The material expands', 'Thermal expansion is a tiny effect.'],
        ['Diamagnetism grows with T', 'Diamagnetism is nearly temperature-independent.'],
      ], 'Alignment ∝ μB/k_BT in the weak-field limit.', 'Curie law'),
      mc('transfer', 'A superconductor expels magnetic field from its interior. What is its susceptibility?', [
        ['χ = −1, perfect diamagnetism', 'Correct: M = −H so B = 0 inside.'],
        ['χ = 0', 'Then the field would pass through.'],
        ['χ = +1', 'That would double the field inside.'],
        ['About −10⁻⁵', 'That is ordinary diamagnetism.'],
      ], 'B = μ₀(H + M) = 0 needs χ = −1.', 'Diamagnetism'),
      mc('interpretation', 'A plot of 1/χ against T is a straight line that crosses zero at T = +40 K. What does this suggest?', [
        ['The moments interact ferromagnetically (Curie–Weiss with θ = +40 K)', 'Correct.'],
        ['The moments do not interact', 'Then the line would pass through the origin.'],
        ['The material is diamagnetic', 'A diamagnet has negative, nearly constant χ.'],
        ['The interactions are antiferromagnetic', 'That gives a negative intercept.'],
      ], 'χ = C/(T − θ) with θ > 0 for ferromagnetic coupling.', 'Curie law'),
    ],
  },
  {
    id: 'cmp-u6-6-2',
    title: 'Ferromagnetism',
    core: r`In iron, cobalt and nickel the spins line up on their own below the **Curie temperature** $T_c$, giving a spontaneous magnetisation. The magnetic dipole force between spins is far too weak for this: between neighbouring iron atoms it is worth only about 0.2 K, against $T_c=1043$ K. The cause is the **exchange interaction**: the Pauli principle and Coulomb repulsion make the energy of two electrons depend on whether their spins are parallel.

**The Ising model.** Spins $s_i=\pm1$ on a lattice with energy
$$E=-J\sum_{\langle ij\rangle}s_is_j-\mu B\sum_is_i,$$
with $J>0$ favouring alignment.

**Mean-field theory (Weiss).** Replace each spin’s $z$ neighbours by their average $m$. Each spin then sees an effective field, and self-consistency requires
$$m=\tanh\frac{T_cm}{T},\qquad k_BT_c=zJ.$$
- Above $T_c$ the only solution is $m=0$.
- Below $T_c$ a non-zero solution appears and grows to 1 as $T\to0$: $m=0.958$ at $T=0.5T_c$ and 0.525 at $0.9T_c$.
- Just below $T_c$, $m\propto(T_c-T)^{1/2}$.
- Above $T_c$, the susceptibility follows the Curie–Weiss law $\chi=C/(T-T_c)$.

**How good is mean field?** For the two-dimensional square lattice ($z=4$) it predicts $k_BT_c=4J$. Onsager’s exact solution (1944) gives $k_BT_c=2J/\ln(1+\sqrt2)=2.269J$. Mean field overestimates $T_c$ because it ignores fluctuations, which matter most in low dimensions. In one dimension there is no order at all at $T>0$.

**Iron.** $T_c=1043$ K. With $z=8$, mean field gives $J\approx k_BT_c/z=11$ meV. Its saturation magnetisation is $2.22\,\mu_B$ per atom, $M_s=1.75\times10^6$ A/m.

**Domains and hysteresis.** A large ferromagnet splits into **domains** magnetised in different directions, which lowers the energy of the field outside. A field grows favourable domains by moving their walls, and pinned walls make the magnetisation lag, tracing a **hysteresis loop**. The loop’s area is the energy lost per cycle.

**Antiferromagnets** ($J<0$, such as MnO) order with alternating spins below the **Néel temperature** and have no net magnetisation.`,
    terms: [
      ['Exchange interaction', 'The spin-dependent energy that comes from the Pauli principle and Coulomb repulsion.'],
      ['Curie temperature', 'T_c, above which spontaneous magnetisation vanishes.'],
      ['Mean-field theory', 'Each spin sees the average of its neighbours: m = tanh(T_c m/T).'],
      ['Magnetic domain', 'A region magnetised in one direction.'],
      ['Hysteresis', 'The lag of magnetisation behind the field, whose loop area is the energy lost per cycle.'],
    ],
    math: [
      [r`m=\tanh\dfrac{T_cm}{T},\quad k_BT_c=zJ`, 'Mean-field Ising model.'],
      [r`k_BT_c=\dfrac{2J}{\ln(1+\sqrt2)}\approx2.269J`, 'Onsager’s square-lattice result.'],
      [r`\chi=\dfrac{C}{T-T_c}`, 'Curie–Weiss law.'],
    ],
    example: {
      title: 'Half the Curie temperature',
      q: r`Solve $m=\tanh(2m)$ for the mean-field magnetisation at $T=T_c/2$.`,
      a: r`Iterating from $m=1$: $\tanh2=0.964$, $\tanh1.928=0.9584$, … converging to $m\approx0.958$.`,
    },
    pitfall: ['“Ferromagnets are magnetic because each atom is a tiny bar magnet attracting its neighbours.”', 'The dipole forces are thousands of times too weak; alignment comes from quantum exchange.'],
    extension: ['Spintronics', 'The resistance of a stack of thin magnetic layers depends on whether their magnetisations are parallel (giant magnetoresistance), which is how hard-disk read heads work.'],
    checks: [
      { p: 'Solve the mean-field equation m = tanh(T_c m/T) at T = 0.5T_c. Three decimals.', hint: r`Iterate $m\leftarrow\tanh(2m)$ from $m=1$.`, num: 0.958, tol: 0.001, why: 'The fixed point is m ≈ 0.958.' },
      { p: 'What is Onsager’s exact k_BT_c/J for the square-lattice Ising model? Three decimals.', hint: r`$2/\ln(1+\sqrt2)$.`, num: 2.269, tol: 0.001, why: '2/0.8814 ≈ 2.269.' },
    ],
    qs: [
      nq('application', 'Iron has T_c = 1043 K and z = 8 nearest neighbours. What exchange J does mean field give, in meV? One decimal.', 11.2, 0.1, r`$J=k_BT_c/z=0.08988\ \text{eV}/8\approx11.2$ meV.`, 'Exchange interaction'),
      nq('application', 'What is the mean-field magnetisation m at T = 0.9T_c? Three decimals.', 0.525, 0.001, r`Solve $m=\tanh(m/0.9)$: $m\approx0.525$.`, 'Mean-field theory'),
      nq('application', 'Iron has 8.49 × 10²⁸ atoms per m³, each with 2.22 μ_B. What is its saturation magnetisation, in units of 10⁶ A/m? Two decimals.', 1.75, 0.01, r`$8.49\times10^{28}\times2.22\times9.274\times10^{-24}\approx1.75\times10^6$ A/m.`, 'Curie temperature'),
      mc('concept', 'Why does a large ferromagnet break into domains?', [
        ['Domains reduce the energy stored in the magnetic field outside the sample', 'Correct.'],
        ['Exchange favours opposite neighbours', 'In a ferromagnet it favours parallel ones.'],
        ['Domains form only above T_c', 'Above T_c there is no order at all.'],
        ['Impurities force each grain to point randomly', 'Domains form even in perfect crystals.'],
      ], 'Wall energy is paid to save the much larger stray-field energy.', 'Magnetic domain'),
      mc('transfer', 'A ferromagnet is heated above its Curie temperature. How does its susceptibility behave?', [
        ['It follows χ = C/(T − T_c), falling as T rises', 'Correct.'],
        ['It is zero', 'It is paramagnetic, not non-magnetic.'],
        ['It becomes negative', 'It remains positive.'],
        ['It stays at its low-temperature value', 'The spontaneous order is gone.'],
      ], 'Above T_c the spins are disordered but still interact: Curie–Weiss.', 'Curie temperature'),
      mc('interpretation', 'The hysteresis loop of a transformer core material is made narrower. What is gained?', [
        ['Less energy lost as heat in each cycle of the alternating current', 'Correct: the loop area is the loss.'],
        ['A stronger permanent magnet', 'Permanent magnets want wide loops.'],
        ['A higher Curie temperature', 'Loop width does not set T_c.'],
        ['More domains', 'The loop shape reflects how easily walls move.'],
      ], 'Soft magnetic materials with small loops waste little energy per cycle.', 'Hysteresis'),
    ],
  },
  {
    id: 'cmp-u7-7-1',
    title: 'Zero Resistance and the Meissner Effect',
    core: r`In 1911 Kamerlingh Onnes found that the resistance of mercury vanishes below 4.2 K. Many metals and compounds are **superconductors** below a critical temperature $T_c$:

| Material | $T_c$ (K) |
|---|---|
| Aluminium | 1.18 |
| Mercury | 4.15 |
| Lead | 7.19 |
| Niobium | 9.25 |
| MgB₂ | 39 |
| YBa₂Cu₃O₇ | 92 |

Currents set up in superconducting rings have flowed for years without measurable decay.

**The Meissner effect.** A superconductor is more than a perfect conductor. Cooled through $T_c$ in a field, it *expels* the field from its interior (Meissner and Ochsenfeld, 1933): $B=0$ inside, a perfect diamagnet with $\chi=-1$. This is why a magnet can levitate above a superconductor.

**Critical field.** A strong enough field destroys superconductivity. Roughly
$$B_c(T)=B_c(0)\left[1-\left(\frac{T}{T_c}\right)^2\right].$$
For lead ($B_c(0)=80.3$ mT) this gives 52.9 mT at 4.2 K. Expelling the field costs energy $B_c^2/2\mu_0$ per unit volume, so this is also the energy the superconducting state saves, the **condensation energy** (2.6 kJ/m³ for lead).

**London penetration depth.** The field does not stop abruptly but decays into the surface as $B(x)=B_0e^{-x/\lambda_L}$, with
$$\lambda_L=\sqrt{\frac{m}{\mu_0n_se^2}},$$
53 nm for a superfluid density $n_s=10^{28}$ m⁻³.

**Flux quantisation.** The flux through a superconducting ring is quantised in units of
$$\Phi_0=\frac{h}{2e}=2.068\times10^{-15}\ \text{Wb}.$$
The charge $2e$ was the first sign that the carriers are *pairs* of electrons (topic 7.2).

**Type I and type II.** In type I superconductors (lead, mercury, aluminium) the field is expelled until $B_c$, then enters all at once. In type II (niobium, Nb–Ti, the cuprates) it enters above a lower critical field as **vortices**, each carrying one flux quantum, and superconductivity survives up to a much higher upper critical field. Type II wire makes the magnets of MRI scanners and particle accelerators.`,
    terms: [
      ['Critical temperature', 'T_c, below which a material superconducts.'],
      ['Meissner effect', 'The expulsion of magnetic field from a superconductor’s interior.'],
      ['Critical field', 'The field B_c(T) above which superconductivity is destroyed.'],
      ['London penetration depth', 'λ_L, the depth over which a field decays into a superconductor.'],
      ['Flux quantum', 'Φ₀ = h/2e, the unit of flux in a superconducting ring or vortex.'],
    ],
    math: [
      [r`B_c(T)=B_c(0)\bigl[1-(T/T_c)^2\bigr]`, 'Critical field.'],
      [r`\lambda_L=\sqrt{m/(\mu_0n_se^2)}`, 'London penetration depth.'],
      [r`\Phi_0=h/2e`, 'Flux quantum.'],
    ],
    example: {
      title: 'Lead in liquid helium',
      q: r`What is lead’s critical field at 4.2 K ($T_c=7.19$ K, $B_c(0)=80.3$ mT)?`,
      a: r`$B_c=80.3[1-(4.2/7.19)^2]=80.3\times0.659\approx52.9$ mT.`,
    },
    pitfall: ['“A superconductor is just a metal with zero resistance.”', 'A perfect conductor would trap whatever field it had when cooled; a superconductor expels it, so it is a distinct state of matter.'],
    extension: ['High-temperature superconductors', 'Copper-oxide superconductors work above the boiling point of liquid nitrogen (77 K); after nearly forty years their mechanism is still debated.'],
    checks: [
      { p: 'What is lead’s critical field at 4.2 K (T_c = 7.19 K, B_c(0) = 80.3 mT), in mT? One decimal.', hint: r`$B_c(0)[1-(T/T_c)^2]$.`, num: 52.9, tol: 0.1, why: '80.3 × (1 − 0.3412) ≈ 52.9 mT.' },
      { p: 'What is the London penetration depth for n_s = 1.0 × 10²⁸ m⁻³, in nm? One decimal.', hint: r`$\sqrt{m_e/(\mu_0n_se^2)}$.`, num: 53.1, tol: 0.1, why: '√(9.109 × 10⁻³¹/3.225 × 10⁻¹⁶) ≈ 5.31 × 10⁻⁸ m.' },
    ],
    qs: [
      nq('application', 'What is the flux quantum h/2e, in units of 10⁻¹⁵ Wb? Three decimals.', 2.068, 0.001, r`$6.62607\times10^{-34}/(3.20435\times10^{-19})\approx2.068\times10^{-15}$ Wb.`, 'Flux quantum'),
      nq('application', 'A 10 mT field is applied to a superconductor with λ_L = 50 nm. What is the field 100 nm inside, in mT? Two decimals.', 1.35, 0.01, r`$10e^{-2}\approx1.35$ mT.`, 'London penetration depth'),
      nq('application', 'What is lead’s condensation energy B_c(0)²/2μ₀ for B_c(0) = 80.3 mT, in J/m³? Nearest whole number.', 2566, 1, r`$0.0803^2/(2\times4\pi\times10^{-7})\approx2566$ J/m³.`, 'Critical field'),
      mc('concept', 'What distinguishes a superconductor from a hypothetical perfect conductor?', [
        ['Cooled in a field, a superconductor expels it; a perfect conductor would keep it trapped', 'Correct.'],
        ['A superconductor has a small but non-zero resistance', 'Its DC resistance is zero.'],
        ['A perfect conductor expels fields too', 'It only resists changes in field.'],
        ['There is no difference', 'The Meissner effect is the difference.'],
      ], 'Zero resistance forbids changes of B; the Meissner state requires B = 0.', 'Meissner effect'),
      mc('transfer', 'How much magnetic flux does one vortex in a type II superconductor carry?', [
        ['One flux quantum, h/2e', 'Correct.'],
        ['h/e', 'The carriers are pairs, so the unit is h/2e.'],
        ['Any amount, depending on the field', 'More field means more vortices, each of one quantum.'],
        ['None; vortices carry current, not flux', 'Each vortex threads flux Φ₀.'],
      ], 'Flux quantisation fixes each vortex at Φ₀.', 'Flux quantum'),
      mc('interpretation', 'Mercury made of heavier isotopes has a slightly lower T_c, with T_c ∝ M^(−1/2). What does this isotope effect suggest?', [
        ['Lattice vibrations (phonons) take part in superconductivity', 'Correct: phonon frequencies scale as M^(−1/2).'],
        ['Superconductivity is a nuclear effect', 'Nuclei are spectators.'],
        ['Heavier atoms have more electrons', 'Isotopes have the same electrons.'],
        ['T_c depends on the density only', 'The scaling matches phonons, not density.'],
      ], 'The isotope effect pointed Bardeen, Cooper and Schrieffer to an electron–phonon mechanism.', 'Critical temperature'),
    ],
  },
  {
    id: 'cmp-u7-7-2',
    title: 'BCS Theory and Josephson Effects',
    core: r`**Cooper pairs.** An electron moving through the lattice attracts the positive ions slightly, and the distortion it leaves can attract a second electron. Cooper (1956) showed that *any* weak attraction binds two electrons just above a filled Fermi sea into a pair with opposite momenta and spins. Pairs have charge $2e$ and integer spin, and below $T_c$ they all condense into one coherent quantum state.

**BCS theory** (Bardeen, Cooper and Schrieffer, 1957) gives:
- **An energy gap.** It costs $2\Delta$ to break a pair, with $\Delta(0)=1.764\,k_BT_c$ in weak coupling: 1.41 meV for niobium. Photons with $h\nu<2\Delta$ cannot be absorbed, and the electronic heat capacity falls as $e^{-\Delta/k_BT}$ below $T_c$.
- **The critical temperature.** $k_BT_c=1.13\hbar\omega_De^{-1/N(0)V}$, where $N(0)V$ measures the attraction. Since $\omega_D\propto M^{-1/2}$, so is $T_c$: the isotope effect.
- **A coherence length** $\xi_0=\hbar v_F/\pi\Delta$, the size of a pair: more than a micrometre in aluminium, so each pair overlaps millions of others.

**The Josephson effects (1962).** Two superconductors separated by a barrier a few nanometres thick form a **Josephson junction**. Pairs tunnel through, and the current depends on the difference $\varphi$ between the phases of the two condensates.
- **DC effect:** with no voltage a supercurrent $I=I_c\sin\varphi$ flows, up to a critical current $I_c$.
- **AC effect:** a voltage $V$ makes the phase wind at $d\varphi/dt=2eV/\hbar$, so the current oscillates at
$$f=\frac{2eV}{h}=483.6\ \text{MHz per μV}.$$
Because this links frequency to voltage through constants alone, Josephson junctions define the volt.

**SQUIDs.** A superconducting ring with two junctions has a critical current that oscillates with the flux through it, one period per $\Phi_0$. A loop of 1 mm² completes a period when the field changes by 2.07 nT, and finer interpolation lets SQUIDs measure fields far smaller still.`,
    terms: [
      ['Cooper pair', 'Two electrons of opposite momentum and spin bound by a lattice-mediated attraction.'],
      ['Superconducting gap', '2Δ, the energy needed to break a pair; Δ(0) = 1.764k_BT_c in BCS theory.'],
      ['Coherence length', 'ξ₀ = ħv_F/πΔ, the size of a Cooper pair.'],
      ['Josephson effect', 'Supercurrent through a thin barrier set by the phase difference; AC at f = 2eV/h.'],
      ['SQUID', 'A superconducting loop with junctions whose response repeats with every flux quantum.'],
    ],
    math: [
      [r`\Delta(0)=1.764\,k_BT_c`, 'BCS gap.'],
      [r`I=I_c\sin\varphi`, 'DC Josephson effect.'],
      [r`f=\dfrac{2eV}{h}`, 'AC Josephson effect.'],
    ],
    example: {
      title: 'The gap of niobium',
      q: r`Estimate the BCS gap $\Delta(0)$ of niobium ($T_c=9.25$ K).`,
      a: r`$\Delta=1.764\times8.617\times10^{-5}\ \text{eV/K}\times9.25\ \text{K}\approx1.41$ meV.`,
    },
    pitfall: ['“Cooper pairs are tightly bound molecules of two electrons.”', 'In ordinary superconductors the pairs are tens of nanometres to micrometres across and overlap heavily; the pairing is a correlation in momentum, not a small molecule.'],
    extension: ['Superconducting qubits', 'Circuits of Josephson junctions behave as artificial atoms with tunable levels, and are among the leading designs for quantum computers.'],
    checks: [
      { p: 'What is the BCS gap Δ(0) of niobium (T_c = 9.25 K), in meV? Two decimals.', hint: r`$1.764k_BT_c$.`, num: 1.41, tol: 0.01, why: '1.764 × 7.971 × 10⁻⁴ eV ≈ 1.41 meV.' },
      { p: 'At what frequency does a Josephson junction oscillate with 10 μV across it, in GHz? Three decimals.', hint: r`$f=2eV/h$.`, num: 4.836, tol: 0.001, why: '3.204 × 10⁻²⁴/6.626 × 10⁻³⁴ ≈ 4.836 × 10⁹ Hz.' },
    ],
    qs: [
      nq('application', 'Aluminium has T_c = 1.18 K. What photon frequency, in GHz, matches its full gap 2Δ(0) in BCS theory? One decimal.', 86.7, 0.1, r`$2\times1.764k_BT_c/h=3.528\times1.380649\times10^{-23}\times1.18/6.626\times10^{-34}\approx86.7$ GHz.`, 'Superconducting gap'),
      nq('application', 'Mercury-198 has T_c = 4.18 K. Using T_c ∝ M^(−1/2), what is T_c of mercury-202, in K? Two decimals.', 4.14, 0.01, r`$4.18\sqrt{198/202}\approx4.14$ K.`, 'Cooper pair'),
      nq('application', 'A SQUID loop has area 1.0 mm². What change in field, in nT, moves the flux by one quantum? Two decimals.', 2.07, 0.01, r`$\Phi_0/A=2.068\times10^{-15}/10^{-6}\approx2.07\times10^{-9}$ T.`, 'SQUID'),
      mc('concept', 'Why does the flux quantum in a superconductor equal h/2e rather than h/e?', [
        ['The condensate is made of pairs of charge 2e', 'Correct.'],
        ['Electrons have spin ½', 'Spin does not set the charge in the phase.'],
        ['Two junctions are always present', 'It holds for a plain ring too.'],
        ['Flux is always quantised in h/2e', 'Normal metals show no flux quantisation of this kind.'],
      ], 'The phase winds by 2π for each h/q with q = 2e.', 'Cooper pair'),
      mc('transfer', 'Below T_c, how does the electronic heat capacity of a BCS superconductor fall as T → 0?', [
        ['Exponentially, as e^(−Δ/k_BT), because of the gap', 'Correct.'],
        ['Linearly in T, as in a normal metal', 'The gap removes the low-energy excitations.'],
        ['As T³', 'That is the phonon term.'],
        ['It rises', 'Fewer excitations are possible as T falls.'],
      ], 'Excitations must cross the gap Δ.', 'Superconducting gap'),
      mc('interpretation', 'In a tunnel junction between two identical superconductors, almost no current flows until the voltage reaches about 2Δ/e, then it rises steeply. What does this show?', [
        ['The voltage must supply enough energy to break pairs across the gap', 'Correct.'],
        ['The barrier is too thick', 'A thick barrier lowers the current at all voltages.'],
        ['The junction is in the normal state', 'A normal junction would be ohmic.'],
        ['The AC Josephson effect has stopped', 'This is quasiparticle tunnelling, not the Josephson current.'],
      ], 'The onset at 2Δ/e measures the gap directly.', 'Superconducting gap'),
    ],
  },
];

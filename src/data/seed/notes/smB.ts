import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Statistical Mechanics Units 3–5: ensembles, quantum statistics and phase
 * transitions. Constants used throughout: k = 1.381 × 10⁻²³ J/K =
 * 8.617 × 10⁻⁵ eV/K, h = 6.626 × 10⁻³⁴ J·s, m_e = 9.11 × 10⁻³¹ kg,
 * 1 eV = 1.602 × 10⁻¹⁹ J, u = 1.6605 × 10⁻²⁷ kg, σ = 5.67 × 10⁻⁸ W/(m²·K⁴),
 * Wien’s constant b = 2.898 × 10⁻³ m·K.
 */
export const smB: NoteSpec[] = [
  {
    id: 'sm-u3-3-1',
    title: 'Microcanonical Ensemble',
    core: r`The **microcanonical ensemble** describes an isolated system with fixed energy $E$, volume $V$ and particle number $N$. Its single postulate: every accessible microstate is equally likely. Then $S=k\ln\Omega(E,V,N)$ and
$$\frac1T=\frac{\partial S}{\partial E},\qquad\frac PT=\frac{\partial S}{\partial V},\qquad-\frac\mu T=\frac{\partial S}{\partial N}.$$

**Two solids in contact.** Two Einstein solids of 3 oscillators each share 6 quanta. The total number of microstates is $\binom{11}6=462$. Splitting the quanta 3 and 3 gives $\binom53^2=100$ of them, the most probable division, with probability $100/462\approx0.216$. For large solids the peak becomes so narrow that only the most probable division is ever seen.

**Ideal gas.** For $N$ atoms $\Omega\propto V^NE^{3N/2}$, so $1/T=\tfrac32Nk/E$, which is $E=\tfrac32NkT$, and $P/T=Nk/V$, which is the ideal-gas law. Doubling $E$ at fixed $V$ multiplies $\Omega$ by $2^{3N/2}$.

**Why it is awkward.** Fixing the energy exactly makes calculations hard; the canonical ensemble, which fixes the temperature instead, gives the same thermodynamics for large systems and is much easier to use.`,
    terms: [
      ['Microcanonical ensemble', 'All microstates of fixed E, V and N, each equally likely.'],
      ['Equal a priori probabilities', 'The postulate that accessible microstates of an isolated system are equally likely.'],
      ['Accessible state', 'A microstate consistent with the fixed constraints.'],
      ['Sackur–Tetrode equation', 'The absolute entropy of a monatomic ideal gas from counting states.'],
      ['Thermodynamic limit', 'N → ∞ at fixed density, where the ensembles agree.'],
    ],
    math: [
      [r`\frac1T=\frac{\partial S}{\partial E},\quad\frac PT=\frac{\partial S}{\partial V}`, 'Temperature and pressure from S(E, V, N).'],
      [r`\Omega\propto V^NE^{3N/2}`, 'Ideal-gas multiplicity, leading order.'],
    ],
    example: {
      title: 'Temperature of a gas from its energy',
      q: r`$10^{22}$ monatomic atoms hold 62.1 J of kinetic energy. What is their temperature?`,
      a: r`$T=2E/(3Nk)=124.2/(3\times10^{22}\times1.381\times10^{-23})\approx299.8$ K.`,
    },
    pitfall: ['“The microcanonical ensemble says the system is in every state at once.”', 'The system is in one microstate at a time; the ensemble is an imagined collection used to compute probabilities.'],
    extension: ['Ergodicity', 'Using ensemble averages assumes time averages equal them, the ergodic hypothesis. It holds for most large systems but can fail, for example in glasses.'],
    checks: [
      { p: 'Two 3-oscillator Einstein solids share 6 quanta. How many microstates are there in total?', hint: r`$\binom{q+N-1}{q}$ with $N=6$, $q=6$.`, num: 462, tol: 0, why: 'C(11, 6) = 462.' },
      { p: 'In the most probable division, how many quanta does solid A hold?', hint: 'Compare Ω_AΩ_B for each split.', num: 3, tol: 0, why: 'C(5,3)² = 100 is the largest product.' },
    ],
    qs: [
      nq('application', 'For the two solids above, what is the probability that A holds exactly 3 quanta? Four decimals.', 0.2165, 0.0001, r`$100/462\approx0.2165$.`, 'Most probable division'),
      nq('application', '10²² monatomic ideal-gas atoms hold 62.1 J. What is their temperature in kelvin? One decimal.', 299.8, 0.1, r`$T=2E/(3Nk)\approx299.8$ K.`, 'Temperature from energy'),
      nq('application', 'By how much does ln Ω grow when the energy of 1000 ideal-gas atoms doubles at fixed volume? One decimal.', 1039.7, 0.1, r`$\tfrac32N\ln2\approx1039.7$.`, 'Multiplicity of a gas'),
      mc('concept', 'What single assumption underlies the microcanonical ensemble?', [
        ['All accessible microstates of an isolated system are equally likely', 'Correct.'],
        ['All macrostates are equally likely', 'Macrostates differ hugely in multiplicity.'],
        ['The system is at fixed temperature', 'That is the canonical ensemble.'],
        ['Energy is not conserved', 'Energy is fixed.'],
      ], 'Equal a priori probabilities.', 'Postulate'),
      mc('transfer', 'Two solids of 300 and 100 oscillators share 800 quanta. Roughly how many will the larger hold at equilibrium?', [
        ['About 600, in proportion to the number of oscillators', 'Correct.'],
        ['About 400, half each', 'Equal temperature, not equal energy.'],
        ['All 800', 'That has tiny multiplicity.'],
        ['About 200', 'The larger solid gets more.'],
      ], 'Equal temperatures mean equal energy per oscillator for identical oscillators.', 'Equilibrium division'),
      mc('interpretation', 'For two solids of 10²² oscillators each, the probability of a split more than 10⁻⁹ away from equal is effectively zero. What does that justify?', [
        ['Treating thermodynamic quantities as sharp values rather than fluctuating ones', 'Correct.'],
        ['Ignoring the second law', 'It is what makes the second law reliable.'],
        ['Assuming all splits are equally likely', 'They are far from equal.'],
        ['Abandoning probability', 'The sharpness is a probabilistic result.'],
      ], 'Relative fluctuations fall as 1/√N.', 'Sharpness'),
    ],
  },
  {
    id: 'sm-u3-3-2',
    title: 'Canonical Ensemble',
    core: r`The **canonical ensemble** describes a system at fixed $N$, $V$ and temperature $T$, exchanging energy with a reservoir. Each microstate has probability $e^{-\beta E_n}/Z$, and
$$F=-kT\ln Z,\qquad S=-\frac{\partial F}{\partial T},\qquad P=-\frac{\partial F}{\partial V}.$$

**Energy fluctuations.** The energy is no longer fixed. Its variance is
$$\sigma_E^2=\langle E^2\rangle-\langle E\rangle^2=\frac{\partial^2\ln Z}{\partial\beta^2}=kT^2C_V .$$
For an ideal monatomic gas $\sigma_E/\langle E\rangle=\sqrt{2/(3N)}$: about 0.082 for 100 atoms, but $8.2\times10^{-11}$ for $10^{20}$. That is why the canonical and microcanonical descriptions agree for large systems.

**Two-level system at $kT=\varepsilon$.** $\langle E\rangle=\varepsilon/(e+1)\approx0.269\varepsilon$, $C/k=e/(1+e)^2\approx0.197$ and $S/k=\ln(1+e^{-1})+0.269\approx0.582$.

**Why use it.** Sums over states are unrestricted, and for independent parts $Z$ factorises. Most calculations in practice are canonical.`,
    terms: [
      ['Canonical ensemble', 'States of fixed N and V weighted by e^(−βE) at temperature T.'],
      ['Heat bath', 'A reservoir that fixes the temperature.'],
      ['Energy fluctuation', 'The spread σ_E of the energy, with σ_E² = kT²C_V.'],
      ['Fluctuation–response relation', 'A link between a fluctuation and a response function, such as σ_E² and C_V.'],
      ['Equivalence of ensembles', 'Agreement of ensemble predictions in the thermodynamic limit.'],
    ],
    math: [
      [r`\sigma_E^2=kT^2C_V`, 'Energy fluctuations and heat capacity.'],
      [r`\frac{\sigma_E}{\langle E\rangle}=\sqrt{\frac2{3N}}`, 'Ideal monatomic gas.'],
    ],
    example: {
      title: 'Fluctuations of a small gas',
      q: r`What is the relative energy fluctuation of 100 monatomic atoms in a heat bath?`,
      a: r`$\sqrt{2/300}\approx0.082$: about 8 %.`,
    },
    pitfall: ['“In the canonical ensemble the energy is fixed at kT.”', 'The temperature is fixed; the energy fluctuates around ⟨E⟩.'],
    extension: ['Heat capacity must be positive', 'Since σ_E² ≥ 0, C_V = σ_E²/kT² ≥ 0 for any system in equilibrium with a bath.'],
    checks: [
      { p: 'What is σ_E/⟨E⟩ for 100 monatomic atoms in a bath? Four decimals.', hint: r`$\sqrt{2/(3N)}$.`, num: 0.0816, tol: 0.0001, why: '√(2/300) ≈ 0.0816.' },
      { p: 'A two-level system (0, ε) at kT = ε: what is ⟨E⟩/ε? Four decimals.', hint: r`$1/(e+1)$.`, num: 0.2689, tol: 0.0001, why: '1/(e + 1) ≈ 0.2689.' },
    ],
    qs: [
      nq('application', 'A two-level system (0, ε) at kT = ε: what is C/k? Four decimals.', 0.1966, 0.0001, r`$e/(1+e)^2\approx0.1966$.`, 'Two-level heat capacity'),
      nq('application', 'What is σ_E/⟨E⟩ × 10¹¹ for 10²⁰ monatomic atoms? Three decimals.', 8.165, 0.001, r`$\sqrt{2/(3\times10^{20})}\approx8.165\times10^{-11}$.`, 'Energy fluctuations'),
      nq('application', 'A two-level system (0, ε) at kT = ε: what is S/k? Four decimals.', 0.5822, 0.0001, r`$\ln(1+e^{-1})+1/(e+1)\approx0.5822$.`, 'Canonical entropy'),
      mc('concept', 'Why is σ_E² = kT²C_V?', [
        ['Both are the second derivative of ln Z with respect to β, up to factors of k and T', 'Correct.'],
        ['It is an empirical rule', 'It is exact.'],
        ['Because energy is conserved', 'In the bath energy is not fixed.'],
        ['Only for ideal gases', 'It holds for any canonical system.'],
      ], '∂²ln Z/∂β² = σ_E² and ∂⟨E⟩/∂T = C_V.', 'Fluctuation–response'),
      mc('transfer', 'A nanoparticle of 1000 atoms sits in a bath. Can you treat its energy as sharp?', [
        ['Only roughly: relative fluctuations are a few per cent', 'Correct.'],
        ['Yes, exactly as for a mole', 'It is far smaller.'],
        ['No, it has no temperature', 'The bath sets its temperature.'],
        ['Yes, because solids do not fluctuate', 'They do.'],
      ], 'σ_E/E ~ 1/√N ≈ 3 %.', 'Small systems'),
      mc('interpretation', 'A simulation at fixed T shows energy fluctuations that grow sharply at one temperature. What does that signal?', [
        ['A peak in heat capacity, often a phase transition', 'Correct.'],
        ['A bug, since energy should not fluctuate', 'It fluctuates in the canonical ensemble.'],
        ['The temperature is negative there', 'Nothing suggests that.'],
        ['Equipartition is exact there', 'Unrelated.'],
      ], 'σ_E² = kT²C_V.', 'Reading fluctuations'),
    ],
  },
  {
    id: 'sm-u3-3-3',
    title: 'Grand Canonical Ensemble',
    core: r`When a system exchanges particles as well as energy with a reservoir at temperature $T$ and chemical potential $\mu$, a state with energy $E$ and $N$ particles has probability proportional to the **Gibbs factor** $e^{-\beta(E-\mu N)}$. The normalisation is the **grand partition function**
$$\mathcal Z=\sum_{\text{states}}e^{-\beta(E-\mu N)},\qquad\langle N\rangle=kT\frac{\partial\ln\mathcal Z}{\partial\mu}.$$

**An adsorption site.** A site that is empty (energy 0) or holds one molecule (energy $\varepsilon$) has $\mathcal Z=1+e^{-\beta(\varepsilon-\mu)}$ and occupancy
$$f=\frac1{e^{\beta(\varepsilon-\mu)}+1}.$$
With $\varepsilon-\mu=kT$ the site is filled 27 % of the time; to fill it 90 % of the time needs $\varepsilon-\mu=-kT\ln9$, about $-0.057$ eV at 300 K. This is the Langmuir isotherm.

**Ideal gas.** For a classical ideal gas $\mu=kT\ln(n\lambda^3)$, with the thermal wavelength $\lambda=h/\sqrt{2\pi mkT}$. Helium at 300 K has $\lambda\approx50$ pm, and at 1 atm $n\lambda^3\approx3\times10^{-6}$, so $\mu\approx-0.33$ eV: the gas is far from quantum degeneracy.

**Number fluctuations.** For an ideal gas $\sigma_N=\sqrt{\langle N\rangle}$, so a region with $10^6$ molecules fluctuates by 0.1 %.`,
    terms: [
      ['Grand canonical ensemble', 'States weighted by e^(−β(E − μN)) at fixed T, V and μ.'],
      ['Gibbs factor', 'e^(−β(E − μN)), the weight of a state that can exchange particles.'],
      ['Grand partition function', 'The sum of Gibbs factors over all states and particle numbers.'],
      ['Thermal wavelength', 'λ = h/√(2πmkT), the quantum size of a particle at temperature T.'],
      ['Langmuir isotherm', 'The occupancy of independent adsorption sites against pressure.'],
    ],
    math: [
      [r`\mathcal Z=\sum e^{-\beta(E-\mu N)}`, 'Grand partition function.'],
      [r`\mu=kT\ln(n\lambda^3),\quad\lambda=\frac h{\sqrt{2\pi mkT}}`, 'Classical ideal-gas chemical potential.'],
    ],
    example: {
      title: 'Filling a site',
      q: r`At 300 K, what $\varepsilon-\mu$ fills an adsorption site 90 % of the time?`,
      a: r`$1/(e^{x}+1)=0.9$ gives $x=-\ln9$, so $\varepsilon-\mu=-kT\ln9\approx-0.0568$ eV.`,
    },
    pitfall: ['“The chemical potential is a kind of energy the particles have.”', 'μ is the free-energy cost of adding one particle; for a classical gas it is negative, though every particle has positive energy.'],
    extension: ['Haemoglobin', 'Oxygen binding to haemoglobin is cooperative, so its curve is sigmoid rather than the Langmuir shape of independent sites; grand canonical models with interacting sites reproduce it.'],
    checks: [
      { p: 'What is the occupancy of a single site with ε − μ = kT? Four decimals.', hint: r`$1/(e+1)$.`, num: 0.2689, tol: 0.0001, why: '1/(e + 1) ≈ 0.2689.' },
      { p: 'What is σ_N/⟨N⟩ for an ideal-gas region with ⟨N⟩ = 10⁶?', hint: r`$1/\sqrt{\langle N\rangle}$.`, num: 0.001, tol: 0.00001, why: '1/1000.' },
    ],
    qs: [
      nq('application', 'What is the thermal wavelength of helium (4.0026 u) at 300 K in picometres? One decimal.', 50.4, 0.1, r`$h/\sqrt{2\pi mkT}\approx50.4$ pm.`, 'Thermal wavelength'),
      nq('application', 'What is μ in eV for helium at 300 K and 101 325 Pa? Three decimals.', -0.328, 0.001, r`$n=P/kT$, $\mu=kT\ln(n\lambda^3)\approx-0.328$ eV.`, 'Chemical potential of a gas'),
      nq('application', 'At 300 K, what ε − μ in eV fills a site 90 % of the time? Four decimals.', -0.0568, 0.0001, r`$-kT\ln9\approx-0.0568$ eV.`, 'Langmuir occupancy'),
      mc('concept', 'Why does the Gibbs factor contain −μN?', [
        ['Taking N particles from the reservoir changes its entropy by −μN/T as well as −E/T', 'Correct.'],
        ['μ is a potential energy of each particle', 'It is a free-energy derivative.'],
        ['It is a normalisation constant', 'It depends on N.'],
        ['Only for charged particles', 'It applies to any exchanged particle.'],
      ], '∂S/∂N = −μ/T for the reservoir.', 'Origin of the Gibbs factor'),
      mc('transfer', 'Raising the gas pressure above a surface raises μ. What happens to site occupancy?', [
        ['It rises towards 1, as the Langmuir isotherm saturates', 'Correct.'],
        ['It falls', 'Higher μ favours filling.'],
        ['It stays at one half', 'It depends on ε − μ.'],
        ['It exceeds 1', 'One molecule per site at most.'],
      ], 'f = 1/(e^(β(ε−μ)) + 1) grows with μ.', 'Adsorption'),
      mc('interpretation', 'For helium at room conditions nλ³ ≈ 3 × 10⁻⁶. What does that tell you?', [
        ['Wave packets rarely overlap, so classical statistics are accurate', 'Correct.'],
        ['Helium is a Bose condensate at room temperature', 'Condensation needs nλ³ ≈ 2.6.'],
        ['The ideal-gas law fails badly', 'It is excellent here.'],
        ['μ is positive', 'ln of a small number is negative.'],
      ], 'Quantum effects need nλ³ near 1.', 'Degeneracy parameter'),
    ],
  },
  {
    id: 'sm-u4-4-1',
    title: 'Fermi–Dirac and Bose–Einstein Distributions',
    core: r`Identical quantum particles are counted differently. **Fermions** (half-integer spin: electrons, protons, neutrons, ³He) obey the Pauli principle, so a single-particle state holds 0 or 1. **Bosons** (integer spin: photons, ⁴He atoms) can pile into one state without limit.

Treating each single-particle state of energy $\varepsilon$ as a grand canonical system gives the mean occupation
$$f_\text{FD}=\frac1{e^{(\varepsilon-\mu)/kT}+1},\qquad f_\text{BE}=\frac1{e^{(\varepsilon-\mu)/kT}-1}.$$

**Comparisons.** At $\varepsilon-\mu=2kT$: Fermi–Dirac 0.119, Maxwell–Boltzmann $e^{-2}=0.135$, Bose–Einstein 0.157. All three agree when $\varepsilon-\mu\gg kT$; Fermi–Dirac is within 1 % of $e^{-x}$ once $x>\ln99\approx4.6$.

**The Fermi edge.** At low temperature $f_\text{FD}$ is a step from 1 to 0 at $\varepsilon=\mu$. The step has width of a few $kT$: $f$ falls from 0.9 to 0.1 over $2kT\ln9$, about 0.114 eV at 300 K.

**Composite particles.** An atom is a fermion if it contains an odd number of fermions (protons, neutrons and electrons) and a boson if the number is even. This is why ³He and ⁴He behave so differently at low temperature.`,
    terms: [
      ['Fermion', 'A particle of half-integer spin; at most one per state.'],
      ['Boson', 'A particle of integer spin; any number per state.'],
      ['Fermi–Dirac distribution', 'Mean occupation 1/(e^((ε−μ)/kT) + 1).'],
      ['Bose–Einstein distribution', 'Mean occupation 1/(e^((ε−μ)/kT) − 1).'],
      ['Classical limit', 'ε − μ ≫ kT, where both reduce to e^(−(ε−μ)/kT).'],
    ],
    math: [
      [r`f_\text{FD}=\frac1{e^{(\varepsilon-\mu)/kT}+1}`, 'Fermi–Dirac occupation.'],
      [r`f_\text{BE}=\frac1{e^{(\varepsilon-\mu)/kT}-1}`, 'Bose–Einstein occupation.'],
    ],
    example: {
      title: 'Above the Fermi level',
      q: r`At 300 K, what is the occupation of an electron state 0.1 eV above $\mu$?`,
      a: r`$x=0.1/0.02585\approx3.87$, so $f=1/(e^{3.87}+1)\approx0.0205$.`,
    },
    pitfall: ['“Bosons all sit in the ground state.”', 'Only below a condensation temperature does a macroscopic fraction occupy the ground state; at high temperature bosons spread out like classical particles.'],
    extension: ['Why ±1', 'Summing a geometric series over occupations 0, 1, 2, … gives the −1; stopping at 0 and 1 gives the +1.'],
    checks: [
      { p: 'At 300 K, what is the occupation of a fermion state 0.1 eV above μ? Four decimals.', hint: r`$1/(e^{0.1/kT}+1)$.`, num: 0.0205, tol: 0.0001, why: '≈ 0.0205.' },
      { p: 'What is the Bose–Einstein occupation at ε − μ = kT? Three decimals.', hint: r`$1/(e-1)$.`, num: 0.582, tol: 0.001, why: '1/(e − 1) ≈ 0.582.' },
    ],
    qs: [
      nq('application', 'What is the Fermi–Dirac occupation at ε − μ = −kT? Four decimals.', 0.7311, 0.0001, r`$1/(e^{-1}+1)\approx0.7311$.`, 'Fermi–Dirac occupation'),
      nq('application', 'Above what (ε − μ)/kT is the Fermi–Dirac occupation within 1 % of the Boltzmann value? Three decimals.', 4.595, 0.001, r`$e^x/(e^x+1)=0.99$ gives $x=\ln99\approx4.595$.`, 'Classical limit'),
      nq('application', 'Over what energy range in eV does f_FD fall from 0.9 to 0.1 at 300 K? Four decimals.', 0.1136, 0.0001, r`$2kT\ln9\approx0.1136$ eV.`, 'Width of the Fermi edge'),
      mc('concept', 'Why does the Fermi–Dirac occupation never exceed 1?', [
        ['The Pauli principle allows at most one fermion per state', 'Correct.'],
        ['Fermions are heavy', 'Mass is irrelevant.'],
        ['Because μ is negative', 'μ can be positive (metals).'],
        ['It can exceed 1 at high T', 'Never.'],
      ], 'The +1 in the denominator caps f at 1.', 'Pauli principle'),
      mc('transfer', 'Is a ⁶Li atom (3 protons, 3 neutrons, 3 electrons) a fermion or a boson?', [
        ['Fermion, since it has 9 fermions in all, an odd number', 'Correct.'],
        ['Boson, since its mass number is even', 'Count electrons too.'],
        ['Boson, since lithium is a metal', 'Irrelevant.'],
        ['Neither', 'Every particle is one or the other.'],
      ], 'Odd total of constituent fermions gives a fermion.', 'Composite particles'),
      mc('interpretation', 'At a given ε − μ the three distributions order as FD < MB < BE. What does this say about the particles?', [
        ['Fermions effectively avoid each other and bosons bunch, relative to classical particles', 'Correct.'],
        ['Bosons are always more numerous', 'Only per state at equal ε − μ.'],
        ['The distributions measure mass', 'They measure occupation.'],
        ['Classical particles are the most common', 'The ordering is about statistics.'],
      ], 'Exchange symmetry acts like an effective repulsion or attraction.', 'Quantum statistics'),
    ],
  },
  {
    id: 'sm-u4-4-2',
    title: 'Blackbody Radiation',
    core: r`Light in a cavity is a gas of photons: bosons with $\mu=0$, because their number is not conserved. Each mode of frequency $\nu$ holds $\langle n\rangle=1/(e^{h\nu/kT}-1)$ photons, and counting modes gives **Planck’s law** for the energy density per unit frequency
$$u(\nu)=\frac{8\pi h\nu^3}{c^3}\frac1{e^{h\nu/kT}-1}.$$

**Wien’s law.** Written per unit wavelength, the spectrum peaks where $x=hc/\lambda kT$ solves $5(1-e^{-x})=x$, at $x\approx4.965$:
$$\lambda_\text{max}T=b=2.898\times10^{-3}\ \text{m K}.$$
The Sun ($T\approx5772$ K) peaks near 502 nm; Earth (288 K) near 10.1 μm in the infrared.

**Stefan–Boltzmann law.** Integrating over frequency gives an emitted flux $\sigma T^4$ with $\sigma=5.67\times10^{-8}$ W/(m² K⁴): about 63 MW per square metre of the Sun’s surface. Doubling $T$ multiplies the power by 16.

**The ultraviolet catastrophe.** Classical equipartition would give every mode $kT$, and $u(\nu)\propto\nu^2$ without limit. Quantisation suppresses modes with $h\nu\gg kT$, which is what Planck’s factor does.`,
    terms: [
      ['Blackbody', 'A body that absorbs all incident radiation; its emission depends only on T.'],
      ['Planck’s law', 'The spectrum of thermal radiation from photon Bose–Einstein statistics.'],
      ['Wien’s displacement law', 'λ_max T = 2.898 × 10⁻³ m K.'],
      ['Stefan–Boltzmann law', 'Emitted flux σT⁴.'],
      ['Photon gas', 'Thermal radiation treated as bosons with zero chemical potential.'],
    ],
    math: [
      [r`u(\nu)=\frac{8\pi h\nu^3}{c^3}\frac1{e^{h\nu/kT}-1}`, 'Planck spectrum.'],
      [r`\lambda_\text{max}T=b,\qquad j=\sigma T^4`, 'Wien and Stefan–Boltzmann laws.'],
    ],
    example: {
      title: 'The Sun’s colour',
      q: r`Where does a 5772 K blackbody’s spectrum per unit wavelength peak?`,
      a: r`$\lambda_\text{max}=2.898\times10^{-3}/5772\approx502$ nm, in the green.`,
    },
    pitfall: ['“The Sun is green because its spectrum peaks at 502 nm.”', 'The eye sees the whole spectrum, which is broad; the mixture looks white.'],
    extension: ['Cosmic microwave background', 'The universe is filled with blackbody radiation at 2.725 K, peaking near 1 mm; its near-perfect Planck shape is evidence for a hot early universe.'],
    checks: [
      { p: 'Where in nm does a 5772 K blackbody peak per unit wavelength? Nearest whole number.', hint: r`$b/T$.`, num: 502, tol: 1, why: '2.898 × 10⁻³/5772 ≈ 502 nm.' },
      { p: 'By what factor does the radiated power grow when T doubles?', hint: r`$T^4$.`, num: 16, tol: 0, why: '2⁴ = 16.' },
    ],
    qs: [
      nq('application', 'Where in μm does a 288 K blackbody peak per unit wavelength? Two decimals.', 10.06, 0.01, r`$2.898\times10^{-3}/288\approx10.06$ μm.`, 'Wien’s law'),
      nq('application', 'What flux in MW/m² does a 5772 K blackbody emit? One decimal.', 62.9, 0.1, r`$\sigma T^4\approx62.9$ MW/m².`, 'Stefan–Boltzmann law'),
      nq('application', 'Solve 5(1 − e⁻ˣ) = x for the positive root, to three decimals.', 4.965, 0.001, r`Iteration gives $x\approx4.965$, Wien’s constant $hc/(xk)$.`, 'Deriving Wien’s law'),
      mc('concept', 'Why is μ = 0 for photons in a cavity?', [
        ['Photon number is not conserved, so the free energy is minimised with respect to N', 'Correct.'],
        ['Photons have no energy', 'They do.'],
        ['Because photons are fermions', 'They are bosons.'],
        ['Only in a vacuum', 'In any cavity at equilibrium.'],
      ], '∂F/∂N = μ = 0 at equilibrium when N is free.', 'Photon gas'),
      mc('transfer', 'A star’s spectrum peaks at 290 nm. Roughly how hot is its surface?', [
        ['About 10 000 K', 'Correct.'],
        ['About 1000 K', 'That peaks at 2.9 μm.'],
        ['About 5800 K', 'That peaks near 500 nm.'],
        ['About 100 000 K', 'That peaks near 29 nm.'],
      ], 'T = b/λ_max.', 'Using Wien’s law'),
      mc('interpretation', 'Classical physics predicted infinite energy in a cavity. What resolved it?', [
        ['Quantising each mode’s energy in steps hν, which freezes out high-frequency modes', 'Correct.'],
        ['Better measurements of the cavity', 'The problem was theoretical.'],
        ['Assuming photons have mass', 'They do not.'],
        ['Removing the walls', 'The walls set the modes.'],
      ], 'Planck’s quantum, 1900.', 'Ultraviolet catastrophe'),
    ],
  },
  {
    id: 'sm-u4-4-3',
    title: 'Degenerate Gases',
    core: r`When $n\lambda^3$ approaches 1, quantum statistics dominate and the gas is **degenerate**.

**Fermi gas.** At $T=0$ fermions fill every state up to the **Fermi energy**
$$E_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}.$$
For copper’s conduction electrons ($n=8.47\times10^{28}$ m⁻³) this gives $E_F\approx7.03$ eV, a Fermi temperature $T_F=E_F/k\approx81\,600$ K and a Fermi speed of about $1.57\times10^6$ m/s. The mean energy is $\tfrac35E_F\approx4.22$ eV. At room temperature $T\ll T_F$: only electrons within a few $kT$ of $E_F$ can be excited, which is why electrons add so little to a metal’s heat capacity. The same **degeneracy pressure** holds up white dwarfs.

**Bose gas.** Below a critical temperature
$$T_c=\frac{2\pi\hbar^2}{mk}\Big(\frac n{2.612}\Big)^{2/3}$$
a macroscopic fraction of bosons occupies the lowest state: **Bose–Einstein condensation**. For rubidium-87 at $n=10^{20}$ m⁻³, $T_c\approx400$ nK, which is why condensates were first made in laser-cooled gases in 1995.`,
    terms: [
      ['Degenerate gas', 'A gas with nλ³ ≳ 1, where quantum statistics dominate.'],
      ['Fermi energy', 'The highest occupied energy of a Fermi gas at T = 0.'],
      ['Fermi temperature', 'T_F = E_F/k.'],
      ['Degeneracy pressure', 'Pressure of a Fermi gas at T = 0 from the Pauli principle.'],
      ['Bose–Einstein condensate', 'A phase where a macroscopic number of bosons share the lowest state.'],
    ],
    math: [
      [r`E_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}`, 'Fermi energy of spin-½ particles.'],
      [r`T_c=\frac{2\pi\hbar^2}{mk}\Big(\frac n{\zeta(3/2)}\Big)^{2/3},\ \zeta(3/2)\approx2.612`, 'Bose condensation temperature.'],
    ],
    example: {
      title: 'Copper’s Fermi energy',
      q: r`What is the Fermi energy of copper’s conduction electrons ($n=8.47\times10^{28}$ m⁻³)?`,
      a: r`$E_F=\hbar^2(3\pi^2n)^{2/3}/2m\approx7.03$ eV.`,
    },
    pitfall: ['“At absolute zero all electrons in a metal are at rest.”', 'The Pauli principle forces them up to E_F; at 0 K many move at over 10⁶ m/s.'],
    extension: ['Superfluid helium', 'Liquid ⁴He becomes superfluid at 2.17 K, close to the ideal-Bose T_c of about 3.1 K for its density; interactions shift the value.'],
    checks: [
      { p: 'What is copper’s Fermi energy in eV (n = 8.47 × 10²⁸ m⁻³)? Two decimals.', hint: r`$\hbar^2(3\pi^2n)^{2/3}/2m_e$.`, num: 7.03, tol: 0.01, why: '≈ 7.03 eV.' },
      { p: 'What is its Fermi temperature in kelvin? Nearest hundred.', hint: r`$E_F/k$.`, num: 81600, tol: 100, why: '7.03/8.617 × 10⁻⁵ ≈ 81 600 K.' },
    ],
    qs: [
      nq('application', 'What is the mean energy in eV of copper’s conduction electrons at T = 0? Two decimals.', 4.22, 0.01, r`$\tfrac35E_F\approx4.22$ eV.`, 'Mean energy of a Fermi gas'),
      nq('application', 'What is copper’s Fermi speed in units of 10⁶ m/s? Two decimals.', 1.57, 0.01, r`$\sqrt{2E_F/m_e}\approx1.57\times10^6$ m/s.`, 'Fermi speed'),
      nq('application', 'What is the ideal Bose condensation temperature in nK for rubidium-87 (86.909 u) at n = 10²⁰ m⁻³? Nearest whole number.', 398, 1, r`$T_c=(2\pi\hbar^2/mk)(n/2.612)^{2/3}\approx398$ nK.`, 'Bose–Einstein condensation'),
      mc('concept', 'Why do conduction electrons add little to a metal’s heat capacity at room temperature?', [
        ['Only electrons within about kT of E_F can be excited, a fraction near T/T_F', 'Correct.'],
        ['Electrons are too light to store energy', 'Mass is not the reason.'],
        ['Electrons are bound to atoms', 'Conduction electrons are free.'],
        ['Equipartition gives them 3/2 k each', 'That classical result fails here.'],
      ], 'C_el ∝ T/T_F.', 'Degenerate electrons'),
      mc('transfer', 'A white dwarf is compressed further. What happens to its electrons’ Fermi energy?', [
        ['It rises, as n^(2/3)', 'Correct.'],
        ['It falls', 'Higher density raises it.'],
        ['It stays fixed', 'It depends on density.'],
        ['It vanishes', 'Electrons remain degenerate.'],
      ], 'E_F ∝ n^(2/3).', 'Degeneracy pressure'),
      mc('interpretation', 'Bose condensation of atoms needed nanokelvin temperatures. Why so cold?', [
        ['At ordinary gas densities nλ³ reaches 2.6 only when λ is very long, which needs tiny T', 'Correct.'],
        ['Atoms are fermions at higher T', 'Statistics do not change with T.'],
        ['Condensation needs solid samples', 'It happens in dilute gases.'],
        ['The equipment was the limit', 'Physics sets T_c.'],
      ], 'λ ∝ T^(−1/2).', 'Condensation temperature'),
    ],
  },
  {
    id: 'sm-u5-5-1',
    title: 'Ising Model',
    core: r`The **Ising model** places spins $s_i=\pm1$ on a lattice with energy
$$H=-J\sum_{\langle ij\rangle}s_is_j-h\sum_is_i,$$
where the first sum runs over nearest neighbours. With $J>0$ neighbours prefer to align. It is the simplest model of a magnet, and of alloys, lattice gases and more.

**Two spins.** At $h=0$, $Z=2e^{\beta J}+2e^{-\beta J}$; at $\beta J=1$, $Z\approx6.17$ and the spins are aligned with probability $e/(e+e^{-1})\approx0.881$.

**One dimension (exact).** The chain has no phase transition at any $T>0$: one broken bond costs only $2J$ but can sit anywhere, so entropy always wins. Correlations decay as
$$\langle s_0s_r\rangle=(\tanh\beta J)^r,$$
with correlation length $\xi=-1/\ln\tanh\beta J$, about 3.67 sites at $\beta J=1$.

**Two dimensions (exact).** Onsager showed in 1944 that the square lattice orders below
$$\frac{kT_c}J=\frac2{\ln(1+\sqrt2)}\approx2.269 ,$$
with spontaneous magnetisation $(1-\sinh^{-4}(2J/kT))^{1/8}$. In three dimensions no exact solution is known; simulations give $kT_c/J\approx4.51$ for the simple cubic lattice.`,
    terms: [
      ['Ising model', 'Spins ±1 on a lattice with nearest-neighbour coupling J.'],
      ['Order parameter', 'The magnetisation m, zero above T_c and nonzero below.'],
      ['Spontaneous magnetisation', 'Nonzero m at h = 0 below T_c.'],
      ['Correlation function', '⟨s₀s_r⟩, how strongly distant spins agree.'],
      ['Correlation length', 'ξ, the distance over which correlations decay.'],
    ],
    math: [
      [r`H=-J\sum_{\langle ij\rangle}s_is_j-h\sum_is_i`, 'Ising energy.'],
      [r`\langle s_0s_r\rangle_\text{1D}=(\tanh\beta J)^r`, 'One-dimensional correlations.'],
    ],
    example: {
      title: 'Correlations in a chain',
      q: r`In a 1D Ising chain at $\beta J=1$, what is $\langle s_0s_3\rangle$?`,
      a: r`$\tanh^3(1)\approx0.442$.`,
    },
    pitfall: ['“Strong coupling makes the 1D chain magnetic.”', 'At any T > 0 domain walls appear somewhere in a long chain, so long-range order is destroyed; only ξ grows.'],
    extension: ['Peierls’ argument', 'In two dimensions a domain wall of length L costs energy 2JL but has only about 3^L shapes, so at low T walls are rare and order survives.'],
    checks: [
      { p: 'What is Onsager’s kT_c/J for the square lattice? Three decimals.', hint: r`$2/\ln(1+\sqrt2)$.`, num: 2.269, tol: 0.001, why: '≈ 2.269.' },
      { p: 'In a 1D chain at βJ = 1, what is ⟨s₀s₃⟩? Four decimals.', hint: r`$\tanh^3(1)$.`, num: 0.4417, tol: 0.0001, why: '0.7616³ ≈ 0.4417.' },
    ],
    qs: [
      nq('application', 'What is the 1D correlation length in sites at βJ = 1? Three decimals.', 3.672, 0.001, r`$-1/\ln\tanh1\approx3.672$.`, 'Correlation length'),
      nq('application', 'Two coupled Ising spins at βJ = 1, h = 0: what is Z? Three decimals.', 6.172, 0.001, r`$2e+2e^{-1}\approx6.172$.`, 'Two-spin partition function'),
      nq('application', 'Two coupled spins at βJ = 1: what is the probability they are aligned? Four decimals.', 0.8808, 0.0001, r`$e/(e+e^{-1})\approx0.8808$.`, 'Pair alignment'),
      mc('concept', 'Why has the 1D Ising chain no transition at T > 0?', [
        ['A domain wall costs fixed energy 2J but can be placed in N ways, so its free energy is negative for long chains', 'Correct.'],
        ['The coupling is too weak', 'Any J fails.'],
        ['Spins cannot flip in 1D', 'They can.'],
        ['There is a transition at kT = J', 'There is none.'],
      ], 'ΔF = 2J − kT ln N < 0 for large N.', 'Domain walls'),
      mc('transfer', 'A lattice gas puts a particle (n = 1) or nothing (n = 0) on each site, with attraction between neighbours. How does it map to the Ising model?', [
        ['Set s = 2n − 1: filled sites are up spins and the attraction becomes J', 'Correct.'],
        ['It cannot be mapped', 'The mapping is exact.'],
        ['Particles become the bonds', 'Sites map to spins.'],
        ['Only in one dimension', 'In any dimension.'],
      ], 'Liquid–gas transitions share the Ising universality class.', 'Lattice gas'),
      mc('interpretation', 'A simulation of a 2D Ising model shows large ordered domains just below kT/J = 2.27 and none above. What is it showing?', [
        ['Onsager’s transition to spontaneous order at kT_c/J ≈ 2.269', 'Correct.'],
        ['A numerical artefact, since 2D models cannot order', 'Unlike 1D, they can.'],
        ['The mean-field transition at 4', 'Mean field overestimates T_c.'],
        ['Bose condensation', 'Different physics.'],
      ], 'The exact 2D critical point.', 'Onsager’s result'),
    ],
  },
  {
    id: 'sm-u5-5-2',
    title: 'Mean-Field Theory',
    core: r`**Mean-field theory** replaces each spin’s neighbours by their average. A spin with $z$ neighbours then feels an effective field $zJm+h$, and self-consistency requires
$$m=\tanh\big(\beta(zJm+h)\big).$$

**The transition.** At $h=0$, $m=0$ is always a solution. A nonzero solution appears when the slope of $\tanh(\beta zJm)$ at $m=0$ exceeds 1, that is below
$$kT_c=zJ .$$
In terms of $t=T/T_c$: $m=\tanh(m/t)$. At $t=0.5$, $m\approx0.958$; at $t=0.9$, $m\approx0.525$; just below $T_c$, $m\approx\sqrt{3(1-t)}$.

**How good is it?** For the square lattice ($z=4$) mean-field theory predicts $kT_c/J=4$, against Onsager’s exact 2.269, an overestimate by a factor of 1.76: neglecting fluctuations makes order look too robust. It improves with more neighbours and is exact in high dimensions.

**Susceptibility.** Above $T_c$, a small field gives $m\approx h/(k(T-T_c))$, the **Curie–Weiss law** $\chi\propto1/(T-T_c)$, which diverges at the transition.`,
    terms: [
      ['Mean-field theory', 'An approximation replacing neighbours by their average value.'],
      ['Self-consistency', 'Requiring the assumed average to equal the computed one.'],
      ['Coordination number', 'z, the number of nearest neighbours.'],
      ['Curie–Weiss law', 'χ ∝ 1/(T − T_c) above the transition.'],
      ['Spontaneous symmetry breaking', 'The choice of +m or −m below T_c at h = 0.'],
    ],
    math: [
      [r`m=\tanh\big(\beta(zJm+h)\big)`, 'Mean-field equation.'],
      [r`kT_c=zJ`, 'Mean-field critical temperature.'],
    ],
    example: {
      title: 'Solving the self-consistency',
      q: r`What is the mean-field magnetisation at $T=0.5T_c$?`,
      a: r`Iterate $m\leftarrow\tanh(2m)$ from $m=1$: it settles at $m\approx0.9575$.`,
    },
    pitfall: ['“Mean-field theory is exact if J is large.”', 'Its error comes from ignoring fluctuations of neighbours, which matter near T_c whatever J is; it becomes exact only as the number of neighbours grows.'],
    extension: ['Landau theory', 'Expanding the free energy as a + bm² + cm⁴ near T_c reproduces mean-field results for any system with the same symmetry.'],
    checks: [
      { p: 'What is the mean-field magnetisation at T = 0.5 T_c? Four decimals.', hint: r`Solve $m=\tanh(2m)$.`, num: 0.9575, tol: 0.0005, why: '≈ 0.9575.' },
      { p: 'What is the mean-field kT_c/J for a simple cubic lattice (z = 6)?', hint: r`$kT_c=zJ$.`, num: 6, tol: 0, why: 'z = 6.' },
    ],
    qs: [
      nq('application', 'What is the mean-field magnetisation at T = 0.9 T_c? Four decimals.', 0.5254, 0.0005, r`Solve $m=\tanh(m/0.9)$: $m\approx0.5254$.`, 'Mean-field magnetisation'),
      nq('application', 'By what factor does mean-field theory overestimate T_c for the square lattice? Three decimals.', 1.763, 0.001, r`$4/2.269\approx1.763$.`, 'Accuracy of mean field'),
      nq('application', 'By the mean-field Curie–Weiss law, what is χ(1.1 T_c)/χ(1.2 T_c)?', 2, 0.001, r`Linearising, $m=h/(k(T-T_c))$, so $\chi\propto1/(T-T_c)$ and the ratio is $0.2/0.1=2$.`, 'Curie–Weiss law'),
      mc('concept', 'Why does a nonzero solution appear only below kT_c = zJ?', [
        ['Only then is the slope of tanh(βzJm) at m = 0 larger than 1, so the curves cross away from zero', 'Correct.'],
        ['Because tanh is bounded', 'Boundedness alone is not enough.'],
        ['Because J changes sign', 'J is fixed.'],
        ['Because h is zero', 'h = 0 throughout.'],
      ], 'Graphical solution of m = tanh(βzJm).', 'Self-consistency'),
      mc('transfer', 'Mean-field theory predicts a transition in a 1D chain at kT = 2J. What is wrong?', [
        ['It ignores fluctuations, which in 1D destroy order at any T > 0', 'Correct.'],
        ['Nothing; 1D chains order at 2J', 'The exact answer is no transition.'],
        ['It uses the wrong z', 'z = 2 is right.'],
        ['It needs h ≠ 0', 'The flaw is the fluctuations.'],
      ], 'Mean field is worst in low dimensions.', 'Limits of mean field'),
      mc('interpretation', 'Mean-field T_c is 1.76 times too high on a square lattice but only about 1.33 times on a cubic lattice. What trend does this show?', [
        ['Mean field improves as each spin has more neighbours', 'Correct.'],
        ['Mean field gets worse in three dimensions', 'It improves.'],
        ['The cubic lattice is ordered at all T', 'It has a finite T_c.'],
        ['Exact solutions are always lower by 1.76', 'The ratio depends on the lattice.'],
      ], 'More neighbours average out fluctuations.', 'Dimensional trend'),
    ],
  },
  {
    id: 'sm-u5-5-3',
    title: 'Critical Phenomena',
    core: r`Near a continuous transition, quantities follow power laws in the reduced temperature $t=|T-T_c|/T_c$:
$$m\propto t^{\beta},\quad\chi\propto t^{-\gamma},\quad\xi\propto t^{-\nu},\quad C\propto t^{-\alpha},\quad m\propto h^{1/\delta}\ \text{at }T_c .$$

| Exponent | Mean field | 2D Ising (exact) | 3D Ising (numerical) |
|---|---|---|---|
| β | 1/2 | 1/8 | ≈ 0.326 |
| γ | 1 | 7/4 | ≈ 1.237 |
| ν | 1/2 | 1 | ≈ 0.630 |
| δ | 3 | 15 | ≈ 4.79 |

**Universality.** The exponents depend only on dimension and symmetry, not on microscopic details: the liquid–gas critical point of CO₂ has the same exponents as the 3D Ising magnet.

**Scaling relations.** The exponents are linked, for example
$$\alpha+2\beta+\gamma=2\ \text{(Rushbrooke)},\qquad\gamma=\beta(\delta-1)\ \text{(Widom)}.$$
In 2D, $\beta=1/8$ and $\gamma=7/4$ give $\delta=15$ and $\alpha=0$ (a logarithmic divergence).

**Power laws in practice.** With $\beta=1/8$, cutting $t$ tenfold lowers $m$ only by $10^{-1/8}\approx0.75$: the magnetisation rises very steeply just below $T_c$. With $\nu\approx0.63$ in 3D, the correlation length grows $10^{0.63}\approx4.27$ times. Near $T_c$ fluctuations of every size appear, which makes fluids scatter light strongly (critical opalescence).`,
    terms: [
      ['Critical exponent', 'The power in a law such as m ∝ t^β near T_c.'],
      ['Reduced temperature', 't = |T − T_c|/T_c.'],
      ['Universality', 'Shared exponents across systems with the same dimension and symmetry.'],
      ['Scaling relation', 'An identity linking exponents, such as α + 2β + γ = 2.'],
      ['Critical opalescence', 'Strong light scattering by fluctuations near a critical point.'],
    ],
    math: [
      [r`m\propto t^\beta,\ \chi\propto t^{-\gamma},\ \xi\propto t^{-\nu}`, 'Power laws near T_c.'],
      [r`\alpha+2\beta+\gamma=2,\qquad\gamma=\beta(\delta-1)`, 'Rushbrooke and Widom relations.'],
    ],
    example: {
      title: 'The 2D Ising δ',
      q: r`Use Widom’s relation with $\beta=1/8$ and $\gamma=7/4$ to find $\delta$.`,
      a: r`$7/4=(1/8)(\delta-1)$ gives $\delta=15$.`,
    },
    pitfall: ['“Exponents depend on the material.”', 'Only on dimension and symmetry of the order parameter; T_c depends on the material, the exponents do not.'],
    extension: ['Renormalisation', 'Wilson explained universality by repeatedly coarse-graining a system; the exponents are properties of the fixed point the flow approaches.'],
    checks: [
      { p: 'Use Widom’s relation γ = β(δ − 1) with β = 1/8 and γ = 7/4. What is δ?', hint: 'Solve for δ.', num: 15, tol: 0, why: '7/4 ÷ 1/8 + 1 = 15.' },
      { p: 'Use Rushbrooke’s relation with β = 1/8 and γ = 7/4. What is α?', hint: r`$\alpha=2-2\beta-\gamma$.`, num: 0, tol: 0, why: '2 − 1/4 − 7/4 = 0.' },
    ],
    qs: [
      nq('application', 'Mean field has β = 1/2 and γ = 1. What δ does Widom’s relation give?', 3, 0, r`$1=\tfrac12(\delta-1)$, so $\delta=3$.`, 'Scaling relations'),
      nq('application', 'With β = 1/8, by what factor does m change when t is cut tenfold? Four decimals.', 0.7499, 0.0001, r`$10^{-1/8}\approx0.7499$.`, 'Power laws'),
      nq('application', 'With ν = 0.63, by what factor does ξ grow when t is cut tenfold? Three decimals.', 4.266, 0.001, r`$10^{0.63}\approx4.266$.`, 'Correlation length'),
      mc('concept', 'What does universality say?', [
        ['Critical exponents depend only on dimension and order-parameter symmetry', 'Correct.'],
        ['All transitions happen at the same T_c', 'T_c is material-specific.'],
        ['All systems are magnets', 'They share exponents, not mechanisms.'],
        ['Exponents are always mean-field values', 'Mean field fails below four dimensions.'],
      ], 'Microscopic details wash out at long length scales.', 'Universality'),
      mc('transfer', 'The liquid–gas critical point of xenon is measured. Which β do you expect?', [
        ['About 0.326, the 3D Ising value', 'Correct.'],
        ['1/2, the mean-field value', 'Measurements disagree with mean field.'],
        ['1/8', 'That is 2D.'],
        ['It depends on xenon’s atomic mass', 'Universality says no.'],
      ], 'Fluids share the 3D Ising class.', 'Applying universality'),
      mc('interpretation', 'Near its critical point a clear fluid turns milky. Why?', [
        ['Density fluctuations grow to the size of light’s wavelength and scatter it', 'Correct.'],
        ['The fluid boils violently', 'There is no boiling at the critical point.'],
        ['Impurities precipitate', 'It happens in pure fluids.'],
        ['The fluid freezes', 'It is far above the triple point.'],
      ], 'ξ diverges at T_c: critical opalescence.', 'Critical opalescence'),
    ],
  },
];

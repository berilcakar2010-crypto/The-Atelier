import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Statistical Mechanics Units 1–2: microstates and Boltzmann statistics.
 * Constants used throughout: k = 1.381 × 10⁻²³ J/K = 8.617 × 10⁻⁵ eV/K,
 * R = 8.314 J/(mol·K), μ_B = 9.274 × 10⁻²⁴ J/T, u = 1.6605 × 10⁻²⁷ kg.
 */
export const smA: NoteSpec[] = [
  {
    id: 'sm-u1-1-1',
    title: 'Counting States',
    core: r`A **microstate** is a complete specification of a system: which coin shows heads, which spin points up, how many quanta each oscillator holds. A **macrostate** records only what we measure, such as the total number of heads or the total energy. The **multiplicity** $\Omega$ is the number of microstates in a macrostate.

**Coins and spins.** With $N$ two-way objects and $n$ of them up,
$$\Omega(N,n)=\binom Nn=\frac{N!}{n!\,(N-n)!}.$$
Four coins with two heads: $\Omega=6$ of the 16 microstates. Ten coins with five heads: 252.

**Einstein solid.** $N$ oscillators sharing $q$ indistinguishable energy quanta can do so in
$$\Omega(N,q)=\binom{q+N-1}{q}$$
ways (arrange $q$ dots and $N-1$ dividers). Three oscillators with four quanta: 15.

**Large numbers.** For large $N$ use Stirling’s approximation $\ln N!\approx N\ln N-N$. For $N=100$ it gives 360.5 against the exact $\ln100!\approx363.7$; the relative error shrinks as $N$ grows.

**Sharp peaks.** With 100 coins the single most likely macrostate, 50 heads, has probability only about 0.080, yet almost all microstates lie within a few heads of it. For $10^{23}$ particles the peak is so sharp that the most probable macrostate is all we ever observe.`,
    terms: [
      ['Microstate', 'A complete microscopic specification of a system.'],
      ['Macrostate', 'A description by a few measured quantities, such as total energy.'],
      ['Multiplicity', 'Ω, the number of microstates in a macrostate.'],
      ['Einstein solid', 'N independent oscillators sharing q quanta of energy.'],
      ['Stirling’s approximation', 'ln N! ≈ N ln N − N for large N.'],
    ],
    math: [
      [r`\Omega(N,n)=\binom Nn`, 'Two-state multiplicity.'],
      [r`\Omega(N,q)=\binom{q+N-1}{q}`, 'Einstein solid multiplicity.'],
    ],
    example: {
      title: 'Four oscillators, three quanta',
      q: r`In how many ways can three quanta be shared among four oscillators?`,
      a: r`$\Omega=\binom{3+4-1}{3}=\binom63=20$.`,
    },
    pitfall: ['“Every macrostate is equally likely.”', 'Every microstate is equally likely. Macrostates with more microstates are more likely, which is why 50 heads beats 100 heads.'],
    extension: ['Why the peak sharpens', 'The width of the binomial peak grows like √N while its range grows like N, so the relative width falls as 1/√N.'],
    checks: [
      { p: 'How many microstates of 10 coins have exactly 5 heads?', hint: r`$\binom{10}5$.`, num: 252, tol: 0, why: '10!/(5!5!) = 252.' },
      { p: 'In how many ways can 4 quanta be shared among 3 oscillators?', hint: r`$\binom{q+N-1}{q}$.`, num: 15, tol: 0, why: 'C(6, 4) = 15.' },
    ],
    qs: [
      nq('application', 'What is the probability that 100 fair coins show exactly 50 heads? Four decimals.', 0.0796, 0.0001, r`$\binom{100}{50}/2^{100}\approx0.0796$.`, 'Binomial multiplicity'),
      nq('application', 'What is ln(100!) to one decimal?', 363.7, 0.1, r`Summing $\ln k$ for $k\le100$ gives 363.74; Stirling gives 360.5.`, 'Stirling’s approximation'),
      nq('application', 'In how many ways can 3 quanta be shared among 4 oscillators?', 20, 0, r`$\binom63=20$.`, 'Einstein solid'),
      mc('concept', 'Why is the macrostate with 50 heads in 100 tosses the most likely?', [
        ['It contains more microstates than any other macrostate', 'Correct.'],
        ['Coins prefer to balance', 'Each toss is independent.'],
        ['It is the only macrostate with nonzero probability', 'All 101 have some probability.'],
        ['Its microstates are each more likely', 'Every microstate has probability 2⁻¹⁰⁰.'],
      ], 'Probability of a macrostate is Ω times the probability of one microstate.', 'Multiplicity'),
      mc('transfer', 'Two Einstein solids share a fixed total of quanta. Which division of energy will you almost always observe for very large solids?', [
        ['The one that maximises the product Ω_A Ω_B', 'Correct.'],
        ['All quanta in one solid', 'That has tiny multiplicity.'],
        ['Equal numbers of quanta regardless of size', 'The share is proportional to size.'],
        ['A random division with no preference', 'The multiplicity peak is overwhelmingly sharp.'],
      ], 'Thermal equilibrium is the most probable division.', 'Sharing energy'),
      mc('interpretation', 'Stirling’s approximation is 1 % off for ln(100!). What does this mean for 10²³ particles?', [
        ['The relative error is utterly negligible, so Stirling is effectively exact', 'Correct.'],
        ['The error grows and makes thermodynamics unreliable', 'It shrinks relative to ln N!.'],
        ['Statistical mechanics needs exact factorials', 'Only the logarithm to leading order matters.'],
        ['Stirling fails for even N', 'Parity is irrelevant.'],
      ], 'The relative error of N ln N − N falls like ln N/N.', 'Large-N limit'),
    ],
  },
  {
    id: 'sm-u1-1-2',
    title: 'Statistical Definition of Entropy',
    core: r`Boltzmann defined entropy as
$$S=k\ln\Omega,\qquad k=1.381\times10^{-23}\ \text{J/K}.$$
Because $\Omega$ multiplies for independent systems, $S$ adds. A system with one microstate has $S=0$.

**The second law as statistics.** An isolated system wanders among its microstates; it is overwhelmingly likely to be found in the macrostate with the largest $\Omega$, so its entropy rises to the maximum and stays there.

**Temperature.** When two systems exchange energy, the most probable division maximises $\ln\Omega_A+\ln\Omega_B$, which happens when $\partial S_A/\partial U_A=\partial S_B/\partial U_B$. That common slope defines temperature:
$$\frac1T=\frac{\partial S}{\partial U}.$$
If adding $10^{-21}$ J raises $\ln\Omega$ by 0.2415, then $T\approx10^{-21}/(1.381\times10^{-23}\times0.2415)\approx300$ K.

**Examples.**
- One mole of randomly oriented two-state units: $\Omega=2^{N_A}$, $S=R\ln2\approx5.76$ J/K.
- Doubling the volume of $N$ ideal-gas particles multiplies $\Omega$ by $2^N$, adding $Nk\ln2$, the same answer as thermodynamics.`,
    terms: [
      ['Boltzmann entropy', 'S = k ln Ω.'],
      ['Boltzmann constant', 'k = 1.381 × 10⁻²³ J/K, R divided by Avogadro’s number.'],
      ['Additivity', 'Entropies of independent systems add because multiplicities multiply.'],
      ['Statistical temperature', '1/T = ∂S/∂U.'],
      ['Equilibrium', 'The macrostate of maximum total multiplicity.'],
    ],
    math: [
      [r`S=k\ln\Omega`, 'Boltzmann’s entropy.'],
      [r`\frac1T=\Big(\frac{\partial S}{\partial U}\Big)_{V,N}`, 'Temperature from entropy.'],
    ],
    example: {
      title: 'Entropy of a random spin array',
      q: r`What is $S/k$ for 100 spins, each free to point up or down?`,
      a: r`$\Omega=2^{100}$, so $S/k=100\ln2\approx69.3$.`,
    },
    pitfall: ['“Entropy is disorder.”', 'Entropy counts microstates. Ordered-looking states can have high entropy (for example crystals forming as a liquid releases heat), so “disorder” is only a loose picture.'],
    extension: ['Gibbs entropy', 'For unequal probabilities p_i the entropy is S = −k Σ p_i ln p_i, which reduces to k ln Ω when all Ω states are equally likely.'],
    checks: [
      { p: 'What is S/k for a macrostate with Ω = 10⁶? Two decimals.', hint: r`$\ln10^6$.`, num: 13.82, tol: 0.01, why: '6 ln 10 ≈ 13.82.' },
      { p: 'What is S in J/K for one mole of independent two-state units, each equally likely up or down? Three decimals.', hint: r`$N_Ak\ln2=R\ln2$.`, num: 5.763, tol: 0.001, why: '8.314 × ln 2 ≈ 5.763 J/K.' },
    ],
    qs: [
      nq('application', 'What is S/k for 100 two-state spins with all orientations allowed? Two decimals.', 69.31, 0.01, r`$100\ln2\approx69.31$.`, 'Boltzmann entropy'),
      nq('application', 'By how much does S/k grow when 1000 ideal-gas particles double their volume? One decimal.', 693.1, 0.1, r`$\Omega$ grows by $2^{1000}$, so $\Delta S/k=1000\ln2\approx693.1$.`, 'Entropy of expansion'),
      nq('application', 'Adding 10⁻²¹ J to a system raises ln Ω by 0.2415. What is its temperature in kelvin? One decimal.', 299.8, 0.1, r`$T=\Delta U/(k\,\Delta\ln\Omega)\approx299.8$ K.`, 'Temperature from entropy'),
      mc('concept', 'Why does S = k ln Ω make entropies of independent systems add?', [
        ['Their multiplicities multiply, and the logarithm turns products into sums', 'Correct.'],
        ['Because k is additive', 'k is a constant.'],
        ['Because Ω adds for independent systems', 'Ω multiplies.'],
        ['It does not; entropies multiply', 'Thermodynamic entropy is extensive.'],
      ], 'ln(Ω_AΩ_B) = ln Ω_A + ln Ω_B.', 'Additivity'),
      mc('transfer', 'Two systems in contact have ∂S_A/∂U_A > ∂S_B/∂U_B. Which way does energy flow?', [
        ['From B to A, because moving energy to A raises the total entropy', 'Correct.'],
        ['From A to B', 'That lowers the total entropy.'],
        ['No flow, since they are in contact', 'Contact allows flow until the slopes match.'],
        ['Back and forth equally', 'There is a net flow until equilibrium.'],
      ], 'A larger ∂S/∂U means a lower temperature.', 'Direction of heat flow'),
      mc('interpretation', 'A gas spontaneously gathering into one half of a box has probability 2⁻ᴺ. What does this say about the second law?', [
        ['Entropy decreases are possible but, for macroscopic N, too improbable ever to be seen', 'Correct.'],
        ['The second law is exact and probability is irrelevant', 'Statistically it is overwhelmingly likely, not certain.'],
        ['Such events happen every few seconds', '2^(−10²³) is unimaginably small.'],
        ['It shows entropy is not a state function', 'It still is.'],
      ], 'The second law is statistical.', 'Statistical second law'),
    ],
  },
  {
    id: 'sm-u1-1-3',
    title: 'Two-State Systems',
    core: r`The simplest statistical system has two levels. In a **paramagnet**, each magnetic moment $\mu$ in a field $B$ points along it (energy $-\mu B$) or against it ($+\mu B$).

**Populations.** The Boltzmann factor (Unit 2) gives the fractions $e^{\pm x}/(2\cosh x)$ with $x=\mu B/kT$, so
$$\langle\mu_z\rangle=\mu\tanh x,\qquad \text{fraction aligned}=\frac{1+\tanh x}2 .$$
For an electron ($\mu=\mu_B=9.274\times10^{-24}$ J/T) at 1 T and 1 K, $x\approx0.672$ and about 79 % of moments align. At 300 K the same field gives $x\approx0.0022$: almost random.

**Curie’s law.** For $x\ll1$, $\tanh x\approx x$, so the magnetisation is proportional to $B/T$.

**Schottky anomaly.** A two-level system with gap $\Delta$ has heat capacity
$$\frac CNk=\frac{x^2e^x}{(1+e^x)^2},\qquad x=\frac\Delta{kT},$$
which peaks at $x\approx2.40$ ($kT\approx0.417\Delta$) and falls to zero at both low and high temperature, because the upper level can hold at most half the population.

**Negative temperature.** If more units sit in the upper level than the lower, $\partial S/\partial U<0$ and the formal temperature is negative: hotter than any positive temperature.`,
    terms: [
      ['Paramagnet', 'A material whose independent moments align with an applied field.'],
      ['Bohr magneton', 'μ_B = 9.274 × 10⁻²⁴ J/T, the electron’s magnetic moment.'],
      ['Curie’s law', 'Magnetisation proportional to B/T at high temperature.'],
      ['Schottky anomaly', 'The heat-capacity peak of a system with a few low-lying levels.'],
      ['Negative temperature', 'A state with more units in the upper level, where ∂S/∂U < 0.'],
    ],
    math: [
      [r`\langle\mu_z\rangle=\mu\tanh\frac{\mu B}{kT}`, 'Mean moment of a two-state paramagnet.'],
      [r`\frac{C}{Nk}=\frac{x^2e^x}{(1+e^x)^2}`, 'Two-level heat capacity, x = Δ/kT.'],
    ],
    example: {
      title: 'Where is the Schottky peak?',
      q: r`A two-level system has gap $\Delta=10^{-22}$ J. At what temperature is its heat capacity largest?`,
      a: r`The peak is at $x\approx2.40$, so $T=\Delta/(2.40k)\approx3.02$ K.`,
    },
    pitfall: ['“At very high temperature all moments point against the field.”', 'At high temperature the two levels become equally populated, never inverted; inversion needs a non-equilibrium preparation.'],
    extension: ['Nuclear spins', 'Nuclear moments are about 2000 times smaller than μ_B, so they need millikelvin temperatures and strong fields to polarise; this is what MRI works against.'],
    checks: [
      { p: 'What is x = μ_B B/kT for B = 1 T and T = 1 K? Three decimals.', hint: r`$9.274\times10^{-24}/1.381\times10^{-23}$.`, num: 0.672, tol: 0.001, why: '≈ 0.672.' },
      { p: 'What fraction of electron moments align at 1 T and 1 K? Three decimals.', hint: r`$(1+\tanh x)/2$.`, num: 0.793, tol: 0.001, why: '(1 + tanh 0.672)/2 ≈ 0.793.' },
    ],
    qs: [
      nq('application', 'What is tanh(μ_B B/kT) × 10³ for B = 2 T at 300 K? Two decimals.', 4.48, 0.01, r`$x\approx4.477\times10^{-3}$ and $\tanh x\approx x$.`, 'Curie regime'),
      nq('application', 'At what temperature in kelvin is the heat capacity of a two-level system with gap 10⁻²² J largest? Two decimals.', 3.02, 0.01, r`The peak solves $x\tanh(x/2)=2$, $x\approx2.399$, so $T\approx3.02$ K.`, 'Schottky anomaly'),
      nq('application', 'A two-level system has gap Δ = 2kT. What is the ratio of upper to lower populations? Four decimals.', 0.1353, 0.0001, r`$e^{-2}\approx0.1353$.`, 'Population ratio'),
      mc('concept', 'Why does a two-level heat capacity fall at high temperature, unlike an ideal gas’s?', [
        ['The upper level can never hold more than half the units, so the energy saturates', 'Correct.'],
        ['The levels merge at high temperature', 'The gap is fixed.'],
        ['Because of quantum tunnelling', 'Tunnelling is not involved.'],
        ['It does not fall', 'It falls as 1/T².'],
      ], 'With bounded energy, C → 0 at high T.', 'Saturation'),
      mc('transfer', 'A paramagnet is magnetised at low temperature, then the field is lowered with no heat exchange. What happens to its temperature?', [
        ['It falls, since S depends only on B/T and must stay constant', 'Correct.'],
        ['It rises', 'Constant entropy at lower B needs lower T.'],
        ['It stays the same', 'B/T is what is fixed.'],
        ['The magnet loses all its moments', 'The moments remain.'],
      ], 'This is adiabatic demagnetisation.', 'Adiabatic demagnetisation'),
      mc('interpretation', 'A spin system is prepared with 80 % of moments against the field. In what sense is it “hotter than infinite temperature”?', [
        ['Its formal temperature is negative, and in contact with any positive-temperature body it gives energy away', 'Correct.'],
        ['Its temperature is above 10⁶ K', 'Negative temperatures are not large positive ones.'],
        ['It has no temperature at all', 'It has a well-defined, negative one.'],
        ['It will absorb energy from everything', 'It releases energy.'],
      ], 'Negative T lies beyond +∞ in the direction of heat flow.', 'Negative temperature'),
    ],
  },
  {
    id: 'sm-u2-2-1',
    title: 'Boltzmann Factor',
    core: r`A small system in contact with a large reservoir at temperature $T$ is found in a particular state $n$ of energy $E_n$ with probability
$$P_n=\frac{e^{-E_n/kT}}{Z}.$$
The exponential is the **Boltzmann factor**. It comes from the reservoir: taking energy $E_n$ from it lowers its multiplicity by the factor $e^{-E_n/kT}$.

**Ratios.** Two states differ in probability by $e^{-\Delta E/kT}$; levels with degeneracy $g$ carry a factor $g$. At 300 K, $kT\approx0.0259$ eV, so a level 0.1 eV up holds about 2.1 % as many particles as the ground state.

**The barometric formula.** A molecule at height $h$ has extra energy $mgh$, so the density falls as $e^{-mgh/kT}$ with scale height $kT/mg$: about 8.8 km for nitrogen at 290 K.

**Hydrogen in a star.** At 10 000 K, the $n=2$ level of hydrogen (10.2 eV up, degeneracy 8 against 2) holds only about $3\times10^{-5}$ of the atoms in $n=1$. The Balmer lines nevertheless dominate the spectra of such stars, because cooler stars have even fewer excited atoms and hotter ones ionise them.`,
    terms: [
      ['Boltzmann factor', 'e^(−E/kT), the relative probability of a state of energy E.'],
      ['Reservoir', 'A body so large that its temperature does not change.'],
      ['Degeneracy', 'The number g of distinct states sharing one energy.'],
      ['Scale height', 'kT/mg, the height over which the density falls by e.'],
      ['Thermal energy', 'kT, the energy scale that decides which states are populated.'],
    ],
    math: [
      [r`P_n=\frac{e^{-E_n/kT}}{Z}`, 'Boltzmann distribution.'],
      [r`\frac{N_2}{N_1}=\frac{g_2}{g_1}e^{-(E_2-E_1)/kT}`, 'Population ratio of two levels.'],
    ],
    example: {
      title: 'Half the population',
      q: r`At what temperature does a level 0.05 eV up hold half as many particles as the ground state (equal degeneracy)?`,
      a: r`$e^{-0.05/kT}=1/2$, so $T=0.05/(k\ln2)\approx837$ K.`,
    },
    pitfall: ['“The most likely energy is the ground state, so most particles are in it.”', 'Each single state is most likely at the lowest energy, but a high-energy level with huge degeneracy can hold more particles in total.'],
    extension: ['Why e?', 'The reservoir’s ln Ω drops by E/kT when it gives up energy E, by the definition of temperature; exponentiating gives the factor.'],
    checks: [
      { p: 'What is kT at 300 K in eV? Four decimals.', hint: r`$8.617\times10^{-5}\times300$.`, num: 0.0259, tol: 0.0001, why: '≈ 0.02585 eV.' },
      { p: 'At 300 K, what is the population of a level 0.1 eV up relative to the ground state (equal degeneracy)? Four decimals.', hint: r`$e^{-0.1/kT}$.`, num: 0.0209, tol: 0.0001, why: 'e^(−3.868) ≈ 0.0209.' },
    ],
    qs: [
      nq('application', 'What is the scale height in km of nitrogen (28 u) at 290 K with g = 9.8 m/s²? Two decimals.', 8.79, 0.01, r`$kT/mg\approx8.79$ km.`, 'Barometric formula'),
      nq('application', 'At 10 000 K, what is N(n=2)/N(n=1) for hydrogen × 10⁵ (ΔE = 10.2 eV, degeneracies 8 and 2)? Two decimals.', 2.89, 0.01, r`$4e^{-10.2/0.8617}\approx2.89\times10^{-5}$.`, 'Excited populations'),
      nq('application', 'At what temperature in kelvin does a level 0.05 eV up hold half the ground-state population? Nearest kelvin.', 837, 1, r`$T=0.05/(k\ln2)\approx837$ K.`, 'Boltzmann factor'),
      mc('concept', 'Where does the Boltzmann factor come from?', [
        ['From the reservoir’s multiplicity, which falls by e^(−E/kT) when it gives up energy E', 'Correct.'],
        ['From the system’s own multiplicity', 'The system is in one definite state.'],
        ['From quantum mechanics alone', 'It is classical as well.'],
        ['From the ideal-gas law', 'It is more general.'],
      ], 'S_res = k ln Ω_res and 1/T = ∂S/∂U.', 'Origin of the factor'),
      mc('transfer', 'Why is helium rare in Earth’s atmosphere though it is common in the universe?', [
        ['Its scale height is large and its fast tail exceeds escape speed, so it leaks away', 'Correct.'],
        ['It is too heavy to rise', 'It is very light.'],
        ['It reacts with oxygen', 'It is inert.'],
        ['The Boltzmann factor does not apply to it', 'It applies to every gas.'],
      ], 'Light molecules populate high altitudes and high speeds.', 'Atmospheric escape'),
      mc('interpretation', 'A spectrum shows strong Balmer lines from n = 2. Why are they strongest near 10 000 K, not at the hottest stars?', [
        ['Cooler stars excite too few atoms to n = 2, hotter ones ionise most hydrogen', 'Correct.'],
        ['Balmer lines need cold gas', 'They need excited atoms.'],
        ['Hydrogen is absent in hot stars', 'It is ionised, not absent.'],
        ['The Boltzmann factor favours high levels at low T', 'It does the opposite.'],
      ], 'Excitation and ionisation compete.', 'Stellar spectra'),
    ],
  },
  {
    id: 'sm-u2-2-2',
    title: 'Partition Function',
    core: r`The normalising sum of Boltzmann factors is the **partition function**
$$Z=\sum_n g_ne^{-\beta E_n},\qquad \beta=\frac1{kT}.$$
Everything thermodynamic follows from it:
$$\langle E\rangle=-\frac{\partial\ln Z}{\partial\beta},\quad F=-kT\ln Z,\quad S=k(\ln Z+\beta\langle E\rangle),\quad C=k\beta^2\frac{\partial^2\ln Z}{\partial\beta^2}.$$

**Three levels.** Energies $0,\varepsilon,2\varepsilon$ at $kT=\varepsilon$: $Z=1+e^{-1}+e^{-2}\approx1.503$, the ground state has probability $1/Z\approx0.665$, and $\langle E\rangle\approx0.425\varepsilon$.

**Harmonic oscillator.** Levels $n\hbar\omega$ give a geometric series, $Z=1/(1-e^{-\beta\hbar\omega})$, and mean occupation
$$\langle n\rangle=\frac1{e^{\beta\hbar\omega}-1},$$
which is $1/(e-1)\approx0.582$ when $\hbar\omega=kT$.

**Independent parts.** For independent subsystems $Z$ multiplies, so $\ln Z$, $F$ and $\langle E\rangle$ add. For $N$ indistinguishable gas particles $Z_N=Z_1^N/N!$.`,
    terms: [
      ['Partition function', 'Z = Σ g e^(−βE), the sum of Boltzmann factors.'],
      ['β', 'The inverse temperature 1/kT.'],
      ['Helmholtz free energy', 'F = −kT ln Z.'],
      ['Mean occupation', 'The average number of quanta in an oscillator, 1/(e^(βħω) − 1).'],
      ['Factorisation', 'Z of independent parts is the product of their Z’s.'],
    ],
    math: [
      [r`\langle E\rangle=-\frac{\partial\ln Z}{\partial\beta}`, 'Mean energy from Z.'],
      [r`F=-kT\ln Z`, 'Free energy from Z.'],
    ],
    example: {
      title: 'A two-level free energy',
      q: r`A two-level system has levels 0 and $\varepsilon$. What is $F/\varepsilon$ at $kT=\varepsilon$?`,
      a: r`$Z=1+e^{-1}$, so $F/\varepsilon=-\ln(1+e^{-1})\approx-0.313$.`,
    },
    pitfall: ['“Z is a probability.”', 'Z is a sum of weights and can be any positive number; probabilities are the individual weights divided by Z.'],
    extension: ['Why “sum over states”', 'The German name Zustandssumme means sum over states; it is the generating function of the energy distribution.'],
    checks: [
      { p: 'Levels 0, ε, 2ε at kT = ε: what is Z? Three decimals.', hint: r`$1+e^{-1}+e^{-2}$.`, num: 1.503, tol: 0.001, why: '1 + 0.368 + 0.135 ≈ 1.503.' },
      { p: 'For the same system, what is ⟨E⟩/ε? Three decimals.', hint: r`$(e^{-1}+2e^{-2})/Z$.`, num: 0.425, tol: 0.001, why: '0.639/1.503 ≈ 0.425.' },
    ],
    qs: [
      nq('application', 'What is the mean occupation of an oscillator with ħω = kT? Three decimals.', 0.582, 0.001, r`$1/(e-1)\approx0.582$.`, 'Oscillator occupation'),
      nq('application', 'A two-level system (0 and ε) at kT = ε: what is F/ε? Four decimals.', -0.3133, 0.0001, r`$-\ln(1+e^{-1})\approx-0.3133$.`, 'Free energy'),
      nq('application', 'Levels 0, ε, 2ε at kT = ε: what is the probability of the ground state? Four decimals.', 0.6652, 0.0001, r`$1/Z\approx0.6652$.`, 'Probabilities from Z'),
      mc('concept', 'Why does ⟨E⟩ = −∂ ln Z/∂β?', [
        ['Differentiating Σe^(−βE_n) brings down −E_n, and dividing by Z averages it', 'Correct.'],
        ['It is a definition with no derivation', 'It follows in one line.'],
        ['Because Z is the energy', 'Z is dimensionless.'],
        ['Only for harmonic oscillators', 'It holds for any spectrum.'],
      ], 'Z generates moments of E.', 'Generating function'),
      mc('transfer', 'A molecule’s energy is the sum of translational, rotational and vibrational parts. How do you find its Z?', [
        ['Multiply the separate partition functions', 'Correct.'],
        ['Add them', 'Independent parts multiply.'],
        ['Use only the largest', 'All contribute.'],
        ['Average them', 'That has no meaning.'],
      ], 'e^(−β(E₁+E₂)) = e^(−βE₁)e^(−βE₂).', 'Factorisation'),
      mc('interpretation', 'As T → 0, Z → g₀, the ground-state degeneracy. What does this say about the entropy?', [
        ['S → k ln g₀, which is zero for a unique ground state, as the third law says', 'Correct.'],
        ['S → ∞', 'It tends to a constant.'],
        ['S becomes negative', 'S = k ln g₀ ≥ 0.'],
        ['Z says nothing about S', 'S = k(ln Z + β⟨E⟩).'],
      ], 'The statistical origin of the third law.', 'Low-temperature limit'),
    ],
  },
  {
    id: 'sm-u2-2-3',
    title: 'Equipartition',
    core: r`For a classical system, every term in the energy that is **quadratic** in a coordinate or momentum carries an average of $\tfrac12kT$:
$$\Big\langle\tfrac12m v_x^2\Big\rangle=\tfrac12kT,\qquad\Big\langle\tfrac12\kappa x^2\Big\rangle=\tfrac12kT .$$
The proof is one Gaussian integral: the Boltzmann weight $e^{-\beta ax^2}$ gives $\langle ax^2\rangle=1/(2\beta)$.

**Consequences.**
- *Monatomic gas:* three translational terms, $U=\tfrac32NkT$ and $C_V=\tfrac32R$ per mole.
- *Diatomic gas at room temperature:* plus two rotations, $C_V=\tfrac52R$; one mole at 300 K stores about 6236 J.
- *Solids:* three kinetic and three potential terms per atom, $C=3R\approx24.9$ J/(mol K), the **Dulong–Petit law**.
- *Molecular speeds:* $v_\text{rms}=\sqrt{3kT/m}$, about 517 m/s for nitrogen at 300 K, and the mean kinetic energy is $\tfrac32kT\approx0.039$ eV.

**Freeze-out.** Equipartition holds only when $kT$ is much larger than the quantum level spacing. Vibrations of N₂ ($\hbar\omega\approx0.29$ eV) are frozen at room temperature, which is why $C_V$ is $\tfrac52R$, not $\tfrac72R$; and solids fall below Dulong–Petit when cold. Explaining this failure launched quantum theory.`,
    terms: [
      ['Equipartition theorem', 'Each quadratic energy term averages kT/2 in classical equilibrium.'],
      ['Degree of freedom', 'An independent quadratic term in the energy.'],
      ['Dulong–Petit law', 'Molar heat capacity 3R for solids at high temperature.'],
      ['rms speed', '√⟨v²⟩ = √(3kT/m).'],
      ['Freeze-out', 'Loss of a degree of freedom’s share when kT is below its level spacing.'],
    ],
    math: [
      [r`\langle ax^2\rangle=\frac{\int ax^2e^{-\beta ax^2}dx}{\int e^{-\beta ax^2}dx}=\frac{kT}2`, 'One quadratic term.'],
      [r`v_\text{rms}=\sqrt{3kT/m}`, 'Root-mean-square speed.'],
    ],
    example: {
      title: 'Helium speed',
      q: r`What is the rms speed of helium (4.0026 u) at 300 K?`,
      a: r`$v_\text{rms}=\sqrt{3kT/m}\approx1368$ m/s, about 2.6 times nitrogen’s.`,
    },
    pitfall: ['“Equipartition gives each molecule kT/2.”', 'It gives each quadratic term kT/2; a molecule has several such terms.'],
    extension: ['The ultraviolet catastrophe', 'Equipartition applied to every electromagnetic mode in a cavity gives infinite energy; Planck’s quantisation cures it (see Blackbody Radiation).'],
    checks: [
      { p: 'What is the Dulong–Petit molar heat capacity in J/(mol K)? Two decimals.', hint: '3R.', num: 24.94, tol: 0.01, why: '3 × 8.314 = 24.94.' },
      { p: 'What is the rms speed of nitrogen (28 u) at 300 K in m/s? Nearest whole number.', hint: r`$\sqrt{3kT/m}$.`, num: 517, tol: 1, why: '≈ 517 m/s.' },
    ],
    qs: [
      nq('application', 'What is the internal energy in joules of 1 mol of diatomic ideal gas at 300 K (rotations active, vibrations frozen)? Nearest whole number.', 6236, 1, r`$\tfrac52RT\approx6236$ J.`, 'Equipartition in gases'),
      nq('application', 'What is the mean translational kinetic energy of a molecule at 300 K in eV? Four decimals.', 0.0388, 0.0001, r`$\tfrac32kT\approx0.0388$ eV.`, 'Mean kinetic energy'),
      nq('application', 'What is the rms speed of helium (4.0026 u) at 300 K in m/s? Nearest whole number.', 1368, 1, r`$\sqrt{3kT/m}\approx1368$ m/s.`, 'Molecular speeds'),
      mc('concept', 'Why does each quadratic term get kT/2 regardless of its coefficient?', [
        ['The Gaussian integral’s result ⟨ax²⟩ = 1/(2β) does not depend on a', 'Correct.'],
        ['Because all coefficients are equal', 'They differ.'],
        ['Because of quantum mechanics', 'It is a classical result.'],
        ['It depends on the coefficient', 'It does not.'],
      ], 'A stiffer spring narrows the distribution but keeps the mean energy.', 'Gaussian averages'),
      mc('transfer', 'Hydrogen gas has C_V ≈ 3/2 R at 50 K and 5/2 R at 300 K. Why?', [
        ['Rotations freeze out at low temperature because kT falls below the rotational level spacing', 'Correct.'],
        ['Hydrogen becomes monatomic when cold', 'The molecules stay bound.'],
        ['Equipartition fails for light gases', 'It fails when kT is below the spacing.'],
        ['Vibrations switch on at 50 K', 'They switch on far above 300 K.'],
      ], 'Degrees of freedom count only when kT exceeds their spacing.', 'Freeze-out'),
      mc('interpretation', 'Diamond’s heat capacity at room temperature is well below 3R. What does this show?', [
        ['Its stiff bonds have vibrational spacings above kT, so vibrations are partly frozen', 'Correct.'],
        ['Diamond has fewer atoms per mole', 'A mole is a mole.'],
        ['Dulong–Petit applies only to metals', 'It applies to all solids at high enough T.'],
        ['Diamond is not a solid', 'It is.'],
      ], 'High Debye temperature, about 2000 K for diamond.', 'Quantum solids'),
    ],
  },
];

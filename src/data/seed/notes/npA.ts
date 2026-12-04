import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Nuclear & Particle Physics Units 1–3: nuclear structure, radioactive
 * decay, fission and fusion. Constants used throughout: u = 931.494
 * MeV/c², e²/4πε₀ = 1.440 MeV fm, R = 1.2A^(1/3) fm; atomic masses
 * (in u): ¹H 1.007825, n 1.008665, ²H 2.014102, ³H 3.016049, ⁴He
 * 4.002603, ⁶Li 6.015123, ¹⁴C 14.003242, ¹⁴N 14.003074, ¹⁷O 16.999132,
 * ⁵⁶Fe 55.934936, ²²²Rn 222.017578, ²²⁶Ra 226.025410, ²³⁴Th 234.043601,
 * ²³⁵U 235.043930, ²³⁸U 238.050788.
 */
export const npA: NoteSpec[] = [
  {
    id: 'np-u1-1-1',
    title: 'Properties of Nuclei',
    core: r`A nucleus holds $Z$ protons and $N$ neutrons, together $A=Z+N$ **nucleons**; we write it $^A_Z\text{X}$, for example $^{56}_{26}\text{Fe}$ with 30 neutrons. Nuclei with the same $Z$ and different $N$ are **isotopes**.

**Size.** Electron and alpha scattering show that nuclei have a nearly constant interior density, so the volume grows with $A$ and the radius as
$$R=R_0A^{1/3},\qquad R_0\approx1.2\ \text{fm}.$$
Iron-56 has $R\approx4.59$ fm; uranium-238 is only about 3.9 times wider than helium-4, although it holds 60 times as many nucleons.

**Density.** One nucleon per $\tfrac43\pi R_0^3$ gives $0.138$ nucleons per fm³, a mass density of about $2.3\times10^{17}$ kg/m³, the same for every nucleus and some $10^{14}$ times that of water.

**Rutherford’s limit.** An alpha particle of kinetic energy $K$ aimed head-on at a nucleus of charge $Ze$ stops where
$$K=\frac{2Ze^2}{4\pi\varepsilon_0d},\qquad d=\frac{2Z\times1.440\ \text{MeV fm}}{K}.$$
For 5 MeV alphas on gold ($Z=79$), $d\approx45.5$ fm, far outside gold’s 7 fm radius, so Rutherford saw only the Coulomb force. Faster alphas that reach the nuclear surface depart from his formula, which is how sizes were first measured.

**Spin and moments.** Nuclei also have a total angular momentum (the nuclear spin) and magnetic moments measured in nuclear magnetons, $\mu_N=e\hbar/2m_p$, about 1836 times smaller than the Bohr magneton.`,
    terms: [
      ['Mass number', 'A = Z + N, the number of nucleons.'],
      ['Isotope', 'Nuclei with the same Z and different N.'],
      ['Nuclear radius', 'R = R₀A^(1/3) with R₀ ≈ 1.2 fm.'],
      ['Nuclear density', 'About 0.138 nucleons per fm³, the same in all nuclei.'],
      ['Distance of closest approach', 'Where a projectile’s kinetic energy equals the Coulomb energy.'],
    ],
    math: [
      [r`R=1.2\ \text{fm}\;A^{1/3}`, 'Nuclear radius.'],
      [r`d=2Z\,(1.440\ \text{MeV fm})/K`, 'Closest approach of an alpha particle in a head-on collision.'],
    ],
    example: {
      title: 'How big is iron?',
      q: r`Estimate the radius of $^{56}\text{Fe}$.`,
      a: r`$R=1.2\times56^{1/3}=1.2\times3.826\approx4.59$ fm.`,
    },
    pitfall: ['“A nucleus with ten times the nucleons is ten times wider.”', 'Volume grows with A, so the radius grows only as A^(1/3): about 2.15 times wider.'],
    extension: ['Neutron stars', 'A neutron star is matter at roughly nuclear density on the scale of a city: about 1.4 solar masses in a sphere some 24 km across.'],
    checks: [
      { p: 'What is the radius of ⁵⁶Fe, in fm? Two decimals.', hint: r`$R=1.2A^{1/3}$.`, num: 4.59, tol: 0.01, why: '1.2 × 56^(1/3) ≈ 4.59 fm.' },
      { p: 'What is the mass density of nuclear matter, in units of 10¹⁷ kg/m³ (one nucleon of 1 u per (4/3)π(1.2 fm)³)? Two decimals.', hint: r`$1.66054\times10^{-27}\ \text{kg}/(\tfrac43\pi(1.2\times10^{-15})^3)$.`, num: 2.29, tol: 0.01, why: '0.1382 fm⁻³ × 1.66054 × 10⁻²⁷ kg × 10⁴⁵ ≈ 2.29 × 10¹⁷ kg/m³.' },
    ],
    qs: [
      nq('application', 'How many times wider is ²³⁸U than ⁴He? Three decimals.', 3.904, 0.001, r`$(238/4)^{1/3}\approx3.904$.`, 'Nuclear radius'),
      nq('application', 'How many neutrons does ²³⁸₉₂U contain?', 146, 0, r`$N=A-Z=238-92=146$.`, 'Mass number'),
      nq('application', 'How close, in fm, does a 5.0 MeV alpha particle get to a gold nucleus (Z = 79) in a head-on collision? One decimal.', 45.5, 0.1, r`$d=2\times79\times1.440/5.0\approx45.5$ fm.`, 'Distance of closest approach'),
      mc('concept', 'Why does the nuclear radius grow as A^(1/3)?', [
        ['Nuclear matter has a nearly constant density, so volume is proportional to A', 'Correct.'],
        ['The strong force weakens with distance as 1/r³', 'The A^(1/3) law comes from constant density.'],
        ['Protons repel and push the surface out in proportion to Z', 'Repulsion matters for stability, not for this scaling.'],
        ['Each nucleon orbits at a fixed distance from the centre', 'Nucleons fill the volume like molecules in a drop.'],
      ], 'Constant density means V ∝ A and R ∝ A^(1/3).', 'Nuclear density'),
      mc('transfer', 'A nucleus has radius 6.0 fm. Roughly what is its mass number?', [
        ['About 125', 'Correct: (6.0/1.2)³ = 125.'],
        ['About 5', 'Cube the ratio R/R₀.'],
        ['About 25', 'That squares instead of cubing.'],
        ['About 216', 'That cubes R, not R/R₀.'],
      ], 'A = (R/R₀)³ = 5³ = 125.', 'Nuclear radius'),
      mc('interpretation', 'High-energy alpha particles on a target stop following Rutherford’s formula above a certain energy. What does that energy reveal?', [
        ['The distance at which the alphas start to touch the nucleus, and so its size', 'Correct.'],
        ['The mass of the target electrons', 'Electrons barely deflect alpha particles.'],
        ['That the Coulomb law fails at all distances', 'It still holds outside the nucleus.'],
        ['The alpha particle’s spin', 'The departure comes from the nuclear force at contact.'],
      ], 'The closest-approach distance at that energy is about the sum of the radii.', 'Distance of closest approach'),
    ],
  },
  {
    id: 'np-u1-1-2',
    title: 'Binding Energy and the Mass Formula',
    core: r`A nucleus weighs less than its parts. The difference, times $c^2$, is the **binding energy**: the energy needed to pull it apart. With atomic masses (which include the electrons, so hydrogen atoms stand in for protons),
$$B=\left[Zm(^1\text{H})+Nm_n-m(^A\text{X})\right]c^2,\qquad 1\ \text{u}\,c^2=931.494\ \text{MeV}.$$

**Examples.**
- The deuteron is barely bound: $B=2.224$ MeV.
- Helium-4 is very tightly bound: $B=28.30$ MeV, 7.07 MeV per nucleon.
- Iron-56 sits near the top of the curve at $B/A=8.79$ MeV.
- Uranium-238 has fallen back to 7.57 MeV per nucleon.

The **binding-energy curve** $B/A$ rises steeply for light nuclei, peaks near iron and nickel, and falls slowly for heavy ones. Joining light nuclei (fusion) and splitting heavy ones (fission) both move toward the peak and release energy.

**The semi-empirical mass formula.** Treating the nucleus as a charged liquid drop, with quantum corrections, gives
$$B=a_VA-a_SA^{2/3}-a_C\frac{Z(Z-1)}{A^{1/3}}-a_A\frac{(A-2Z)^2}{A}+\delta,$$
with $a_V=15.8$, $a_S=18.3$, $a_C=0.714$, $a_A=23.2$ MeV and $\delta=+12/\sqrt A$ MeV for even $Z$ and $N$, $-12/\sqrt A$ for odd $Z$ and $N$, and 0 otherwise.
- **Volume:** each nucleon binds to its neighbours only, so $B\propto A$.
- **Surface:** surface nucleons have fewer neighbours.
- **Coulomb:** every proton repels every other.
- **Asymmetry:** the exclusion principle favours $N\approx Z$.
- **Pairing:** like nucleons pair up.

For iron-56 it gives 490.6 MeV, within 0.4 % of the measured 492.3 MeV.`,
    terms: [
      ['Binding energy', 'The energy needed to separate a nucleus into free nucleons.'],
      ['Mass defect', 'The mass of the free nucleons minus the mass of the nucleus.'],
      ['Binding-energy curve', 'B/A against A, peaking near iron at about 8.8 MeV.'],
      ['Semi-empirical mass formula', 'The liquid-drop formula with volume, surface, Coulomb, asymmetry and pairing terms.'],
      ['Pairing term', 'Extra binding for even numbers of protons and of neutrons.'],
    ],
    math: [
      [r`B=[Zm(^1\text{H})+Nm_n-m(^A\text{X})]\,c^2`, 'Binding energy from atomic masses.'],
      [r`B=a_VA-a_SA^{2/3}-a_C\frac{Z(Z-1)}{A^{1/3}}-a_A\frac{(A-2Z)^2}{A}+\delta`, 'The semi-empirical mass formula.'],
    ],
    example: {
      title: 'Helium-4',
      q: r`Find the binding energy of $^4\text{He}$ (4.002603 u).`,
      a: r`$\Delta m=2(1.007825)+2(1.008665)-4.002603=0.030377$ u, so $B=0.030377\times931.494\approx28.30$ MeV.`,
    },
    pitfall: ['“Heavier nuclei are always more tightly bound.”', 'B grows with A, but B/A peaks near iron and falls for heavier nuclei because of Coulomb repulsion.'],
    extension: ['Where gold comes from', 'Elements beyond iron cannot be made by fusion that releases energy; most were built by neutron capture in stellar explosions and neutron-star mergers.'],
    checks: [
      { p: 'What is the binding energy of ⁴He, in MeV? Two decimals.', hint: r`$[2(1.007825)+2(1.008665)-4.002603]\times931.494$.`, num: 28.3, tol: 0.01, why: '0.030377 u × 931.494 ≈ 28.30 MeV.' },
      { p: 'What is the binding energy per nucleon of ⁵⁶Fe (55.934936 u), in MeV? Three decimals.', hint: r`$[26(1.007825)+30(1.008665)-55.934936]\times931.494/56$.`, num: 8.79, tol: 0.001, why: '0.528462 u × 931.494/56 ≈ 8.790 MeV.' },
    ],
    qs: [
      nq('application', 'What is the binding energy of the deuteron (²H, 2.014102 u), in MeV? Three decimals.', 2.224, 0.001, r`$(1.007825+1.008665-2.014102)\times931.494\approx2.224$ MeV.`, 'Binding energy'),
      nq('application', 'What binding energy, in MeV, does the semi-empirical mass formula give for ⁵⁶Fe? One decimal.', 490.6, 0.1, r`$884.8-267.9-121.3-6.6+1.6\approx490.6$ MeV.`, 'Semi-empirical mass formula'),
      nq('application', 'What is the binding energy per nucleon of ²³⁸U (238.050788 u), in MeV? Two decimals.', 7.57, 0.01, r`$[92(1.007825)+146(1.008665)-238.050788]\times931.494/238\approx7.57$ MeV.`, 'Binding-energy curve'),
      mc('concept', 'Why does B/A fall for the heaviest nuclei?', [
        ['Coulomb repulsion grows as Z², faster than the short-range attraction', 'Correct.'],
        ['The strong force weakens for neutrons', 'The strong force is nearly charge-independent.'],
        ['Heavy nuclei have too few neutrons', 'They have more neutrons than protons.'],
        ['The surface term grows faster than the volume term', 'The surface fraction shrinks as A grows.'],
      ], 'The Coulomb term rises as Z(Z − 1)/A^(1/3).', 'Semi-empirical mass formula'),
      mc('transfer', 'Which change releases energy?', [
        ['Splitting ²³⁵U into two nuclei near A = 120', 'Correct: both fragments are more tightly bound per nucleon.'],
        ['Splitting ⁵⁶Fe into two nuclei near A = 28', 'That moves away from the peak and costs energy.'],
        ['Fusing two ⁵⁶Fe nuclei', 'That moves past the peak.'],
        ['Removing a neutron from ⁴He', 'That costs about 20 MeV.'],
      ], 'Energy is released moving toward the iron peak.', 'Binding-energy curve'),
      mc('interpretation', 'Even–even nuclei are far more common among stable isotopes than odd–odd ones. Which term of the mass formula explains this?', [
        ['The pairing term δ', 'Correct.'],
        ['The volume term', 'That is the same for all nuclei of the same A.'],
        ['The Coulomb term', 'It depends on Z, not on whether Z is even.'],
        ['The surface term', 'It depends only on A.'],
      ], 'δ adds binding for even–even nuclei and removes it for odd–odd ones.', 'Pairing term'),
    ],
  },
  {
    id: 'np-u1-1-3',
    title: 'The Shell Model',
    core: r`Nuclei with 2, 8, 20, 28, 50, 82 or 126 protons or neutrons are unusually stable. They have more stable isotopes, higher separation energies and nearly spherical shapes. These **magic numbers** suggest that nucleons fill shells, as electrons do in atoms.

**Shells in a well.** Each nucleon moves in the average potential of the others. In a three-dimensional harmonic oscillator, level $N$ holds $(N+1)(N+2)$ nucleons of one kind (counting spin), so shells close at 2, 8, 20, 40, 70, … The first three match the magic numbers; the rest do not. The level spacing is roughly $\hbar\omega\approx41A^{-1/3}$ MeV, about 6.9 MeV for lead-208.

**Spin–orbit coupling.** Mayer and Jensen (1949) added a strong spin–orbit term, which splits each level of orbital angular momentum $l$ into $j=l\pm\frac12$, with $j=l+\frac12$ lower. A level of given $j$ holds $2j+1$ nucleons. The large $1f_{7/2}$ level (8 nucleons) drops down to make 28, and in the same way $1g_{9/2}$ (10) makes 50, $1h_{11/2}$ makes 82 and $1i_{13/2}$ makes 126.

**Predictions.**
- **Ground-state spin.** Paired nucleons couple to zero, so an odd-$A$ nucleus takes the $j$ of its last, unpaired nucleon. Oxygen-17 has one neutron outside the closed $^{16}$O core in $1d_{5/2}$, so its spin is $5/2$.
- **Parity.** The parity is $(-1)^l$ of that orbit: positive for $d_{5/2}$.
- **Even–even nuclei** have spin 0 and positive parity.`,
    terms: [
      ['Magic numbers', '2, 8, 20, 28, 50, 82, 126: nucleon numbers of extra stability.'],
      ['Shell model', 'Nucleons moving independently in an average potential, filling levels.'],
      ['Spin–orbit splitting', 'The splitting of a level of orbital angular momentum l into j = l ± ½.'],
      ['Doubly magic', 'Magic in both Z and N, like ⁴He, ¹⁶O, ⁴⁰Ca and ²⁰⁸Pb.'],
      ['Nuclear spin', 'The total angular momentum of a nucleus.'],
    ],
    math: [
      [r`n_N=(N+1)(N+2)`, 'Nucleons of one kind in oscillator level N.'],
      [r`2j+1`, 'Capacity of a level of total angular momentum j.'],
      [r`\hbar\omega\approx41A^{-1/3}\ \text{MeV}`, 'Oscillator spacing.'],
    ],
    example: {
      title: 'The spin of oxygen-17',
      q: r`Predict the ground-state spin and parity of $^{17}\text{O}$ (8 protons, 9 neutrons).`,
      a: r`The 8 protons and first 8 neutrons fill closed shells. The ninth neutron enters $1d_{5/2}$ ($l=2$), so $J^\pi=5/2^+$, as measured.`,
    },
    pitfall: ['“The shell model says nucleons orbit a central nucleus like planets.”', 'There is no centre body; each nucleon moves in the average field made by all the others.'],
    extension: ['Islands of stability', 'Calculations suggest a further closed shell for superheavy nuclei near Z = 114–126 and N = 184, which could make some of them longer-lived.'],
    checks: [
      { p: 'How many protons fill harmonic-oscillator levels N = 0, 1 and 2?', hint: r`Sum $(N+1)(N+2)$.`, num: 20, tol: 0, why: '2 + 6 + 12 = 20.' },
      { p: 'How many nucleons of one kind fit in the 1f₇/₂ level?', hint: r`$2j+1$.`, num: 8, tol: 0, why: '2 × 7/2 + 1 = 8, taking 20 to 28.' },
    ],
    qs: [
      nq('application', 'What ground-state spin does the shell model give ¹⁷O (one neutron in 1d₅/₂)? One decimal.', 2.5, 0, r`$j=5/2$.`, 'Nuclear spin'),
      nq('application', 'How many nucleons of one kind fit in the 1g₉/₂ level?', 10, 0, r`$2\times\tfrac92+1=10$.`, 'Spin–orbit splitting'),
      nq('application', 'Estimate the oscillator spacing ħω for ²⁰⁸Pb, in MeV. Two decimals.', 6.92, 0.01, r`$41/208^{1/3}=41/5.925\approx6.92$ MeV.`, 'Shell model'),
      mc('concept', 'Why could a plain harmonic-oscillator well not explain the magic number 28?', [
        ['Its shells close at 20 and 40; a strong spin–orbit force is needed to pull 1f₇/₂ down', 'Correct.'],
        ['Protons and neutrons fill different wells', 'They fill similar wells; the issue is the level order.'],
        ['The oscillator has no closed shells at all', 'It closes at 2, 8, 20, 40, …'],
        ['28 is not really magic', 'Nuclei with 28 nucleons show extra stability.'],
      ], 'Spin–orbit splitting lowers j = l + ½ levels into the shell below.', 'Spin–orbit splitting'),
      mc('transfer', 'What spin and parity does the shell model predict for the ground state of ⁴⁰Ca (20 protons, 20 neutrons)?', [
        ['0⁺, as for every even–even nucleus', 'Correct.'],
        ['7/2⁻', 'That would be one nucleon in 1f₇/₂.'],
        ['1⁺', 'Paired nucleons couple to zero.'],
        ['3/2⁺', 'There is no unpaired nucleon.'],
      ], 'All nucleons are paired, so J = 0 with positive parity.', 'Doubly magic'),
      mc('interpretation', 'The energy needed to remove one neutron drops sharply just after N = 126. What does this show?', [
        ['A shell closes at 126, and the next neutron sits in a higher, less bound level', 'Correct.'],
        ['The nucleus becomes unstable to fission', 'Separation energies probe single-particle levels.'],
        ['Pairing stops at N = 126', 'Pairing continues; the drop marks a shell gap.'],
        ['The Coulomb barrier rises', 'Neutrons feel no Coulomb barrier.'],
      ], 'A shell gap shows up as a sudden drop in separation energy.', 'Magic numbers'),
    ],
  },
  {
    id: 'np-u2-2-1',
    title: 'The Decay Law and Activity',
    core: r`Each unstable nucleus has a fixed probability $\lambda$ per unit time of decaying, the **decay constant**, independent of its age or surroundings. For a large sample this gives exponential decay:
$$N(t)=N_0e^{-\lambda t},\qquad t_{1/2}=\frac{\ln2}{\lambda},\qquad \tau=\frac1\lambda=\frac{t_{1/2}}{\ln2}.$$
After each half-life half the remaining nuclei are left: 12.5 % after three. The **mean lifetime** $\tau$ is 1.443 half-lives.

**Activity** is the decay rate $A=\lambda N$, in becquerels (one decay per second). It also falls with half-life $t_{1/2}$.
- One gram of radium-226 ($t_{1/2}=1600$ y) holds $2.66\times10^{21}$ atoms and has an activity of $3.66\times10^{10}$ Bq. This is close to the historical unit, the curie ($3.7\times10^{10}$ Bq).

**Radiocarbon dating.** Cosmic rays keep carbon-14 ($t_{1/2}=5730$ y, $\lambda=1.210\times10^{-4}$ per year) at a steady fraction in living things. After death it decays, so
$$t=\frac1\lambda\ln\frac{A_0}{A}.$$
A sample with a quarter of the living activity is two half-lives old: 11 460 years.

**Decay chains.** When a parent ($\lambda_1$) decays to an unstable daughter ($\lambda_2$), the daughter grows, peaks at
$$t_{\max}=\frac{\ln(\lambda_1/\lambda_2)}{\lambda_1-\lambda_2},$$
and then decays. If the parent lives much longer, the two reach **secular equilibrium** with equal activities.

**Counting statistics.** Decays are random, so a count of $n$ has a standard deviation of about $\sqrt n$.`,
    terms: [
      ['Decay constant', 'λ, the probability per unit time that a nucleus decays.'],
      ['Half-life', 't½ = ln 2/λ, the time for half a sample to decay.'],
      ['Mean lifetime', 'τ = 1/λ, the average time before decay.'],
      ['Activity', 'A = λN, decays per second, in becquerels.'],
      ['Secular equilibrium', 'Equal parent and daughter activities when the parent lives much longer.'],
    ],
    math: [
      [r`N=N_0e^{-\lambda t},\quad t_{1/2}=\ln2/\lambda`, 'The decay law.'],
      [r`A=\lambda N`, 'Activity.'],
      [r`t_{\max}=\frac{\ln(\lambda_1/\lambda_2)}{\lambda_1-\lambda_2}`, 'Time of the daughter’s peak.'],
    ],
    example: {
      title: 'A gram of radium',
      q: r`Find the activity of 1.000 g of $^{226}$Ra (226.025 u, $t_{1/2}=1600$ y).`,
      a: r`$N=6.022\times10^{23}/226.025=2.664\times10^{21}$; $\lambda=0.6931/(1600\times3.156\times10^7\ \text{s})=1.373\times10^{-11}$ s⁻¹; $A=\lambda N\approx3.66\times10^{10}$ Bq.`,
    },
    pitfall: ['“After two half-lives a sample has completely decayed.”', 'Each half-life halves what is left: a quarter remains after two, an eighth after three.'],
    extension: ['Testing the decay law', 'Decay constants have been checked under extreme pressures, temperatures and fields; only electron-capture rates change slightly, because they depend on the electrons near the nucleus.'],
    checks: [
      { p: 'What percentage of a sample remains after three half-lives? One decimal.', hint: r`$(1/2)^3$.`, num: 12.5, tol: 0.1, why: '1/8 = 12.5 %.' },
      { p: 'What is the decay constant of ¹⁴C (t½ = 5730 y), in units of 10⁻⁴ per year? Three decimals.', hint: r`$\lambda=\ln2/t_{1/2}$.`, num: 1.21, tol: 0.001, why: '0.69315/5730 ≈ 1.210 × 10⁻⁴ per year.' },
    ],
    qs: [
      nq('application', 'What is the activity of 1.000 g of ²²⁶Ra (226.025 u, t½ = 1600 y, 1 y = 3.156 × 10⁷ s), in units of 10¹⁰ Bq? Two decimals.', 3.66, 0.01, r`$\lambda N=1.373\times10^{-11}\times2.664\times10^{21}\approx3.66\times10^{10}$ Bq.`, 'Activity'),
      nq('application', 'A wood sample has 25 % of the ¹⁴C activity of living wood. How old is it, in years?', 11460, 1, r`Two half-lives: $2\times5730=11\,460$ y.`, 'Half-life'),
      nq('application', 'What is the mean lifetime, in minutes, of a nucleus with t½ = 10 min? Two decimals.', 14.43, 0.01, r`$\tau=10/\ln2\approx14.43$ min.`, 'Mean lifetime'),
      mc('concept', 'Why does a sample decay exponentially?', [
        ['Each nucleus has the same fixed chance per second of decaying, so the rate is proportional to the number left', 'Correct.'],
        ['Nuclei trigger each other’s decays', 'Spontaneous decays are independent.'],
        ['Older nuclei are more likely to decay', 'The probability does not depend on age.'],
        ['The sample cools as it decays', 'Temperature does not set nuclear decay rates.'],
      ], 'dN/dt = −λN integrates to an exponential.', 'Decay constant'),
      mc('transfer', 'A parent with t½ = 30 years decays to a daughter with t½ = 2.6 minutes. After a few hours, how do their activities compare?', [
        ['They are equal: secular equilibrium', 'Correct.'],
        ['The daughter’s is much larger', 'It cannot exceed the rate at which it is made for long.'],
        ['The daughter’s is zero', 'The daughter is being made continuously.'],
        ['The parent’s has halved', 'Hours are tiny compared with 30 years.'],
      ], 'The daughter decays as fast as it is produced.', 'Secular equilibrium'),
      mc('interpretation', 'A detector counts 400 decays in a minute from a sample. Roughly what is the uncertainty of that count?', [
        ['About 20 counts (5 %)', 'Correct: √400 = 20.'],
        ['About 400 counts', 'The spread is √n, not n.'],
        ['About 2 counts', 'That is √n divided by 10.'],
        ['Zero, since decay rates are fixed', 'The rate is fixed; individual decays are random.'],
      ], 'Poisson counts have standard deviation √n.', 'Activity'),
    ],
  },
  {
    id: 'np-u2-2-2',
    title: 'Alpha, Beta and Gamma Decay',
    core: r`A decay happens only if it releases energy, the **Q-value**: the mass of the parent minus the masses of the products, times $c^2$. With atomic masses, electron masses largely cancel.

**Alpha decay** ($^A_Z\text{X}\to{}^{A-4}_{Z-2}\text{Y}+{}^4\text{He}$):
$$Q=[m(\text{X})-m(\text{Y})-m(^4\text{He})]c^2.$$
- For $^{238}$U → $^{234}$Th, $Q=4.270$ MeV.
- Momentum is shared equally, so the light alpha takes most of the energy: $K_\alpha=Q(A-4)/A=4.198$ MeV. The thorium recoils with 72 keV.
- For $^{226}$Ra → $^{222}$Rn, $Q=4.871$ MeV.

**Why alphas wait.** The alpha must tunnel through the Coulomb barrier, which is about 28 MeV high for uranium. The tunnelling probability $e^{-2G}$ is extremely sensitive to $Q$. This gives the **Geiger–Nuttall law**: $\log t_{1/2}$ is roughly linear in $Z/\sqrt Q$. Half-lives range from microseconds to billions of years for $Q$ between 9 and 4 MeV.

**Beta decay** turns a neutron into a proton or the reverse, through the weak interaction:
- $\beta^-$: $n\to p+e^-+\bar\nu_e$, with $Q=[m(\text{X})-m(\text{Y})]c^2$ in atomic masses. For $^{14}$C → $^{14}$N, $Q=0.156$ MeV.
- $\beta^+$ and **electron capture** convert a proton into a neutron.

The electron shares $Q$ with an antineutrino, so its energy spectrum is continuous, from zero up to $Q$. Pauli proposed the neutrino in 1930 to rescue energy conservation.

**Gamma decay.** An excited nucleus drops to a lower state by emitting a photon of fixed energy, keV to MeV. The photon energies map the nuclear levels as atomic spectra map electron levels.`,
    terms: [
      ['Q-value', 'Energy released in a decay or reaction: the mass lost times c².'],
      ['Alpha decay', 'Emission of a ⁴He nucleus, lowering Z by 2 and A by 4.'],
      ['Beta decay', 'A weak-interaction change of a neutron into a proton or the reverse, with an electron or positron and a neutrino.'],
      ['Geiger–Nuttall law', 'The logarithm of the alpha half-life is roughly linear in Z/√Q.'],
      ['Gamma decay', 'Emission of a photon as a nucleus drops between its own levels.'],
    ],
    math: [
      [r`Q_\alpha=[m(\text{X})-m(\text{Y})-m(^4\text{He})]c^2,\quad K_\alpha=Q\frac{A-4}{A}`, 'Alpha decay.'],
      [r`Q_{\beta^-}=[m(\text{X})-m(\text{Y})]c^2`, 'Beta-minus decay, atomic masses.'],
    ],
    example: {
      title: 'Uranium’s alpha',
      q: r`Find $Q$ for $^{238}$U (238.050788 u) → $^{234}$Th (234.043601 u) + $^4$He.`,
      a: r`$\Delta m=238.050788-234.043601-4.002603=0.004584$ u, so $Q=0.004584\times931.494\approx4.270$ MeV.`,
    },
    pitfall: ['“In alpha decay the alpha particle carries all of Q.”', 'The daughter recoils with momentum equal and opposite; it takes Q·4/A, about 72 keV for uranium.'],
    extension: ['Neutrino mass', 'The shape of the beta spectrum near its endpoint is sensitive to the neutrino mass; tritium experiments limit it to below about 1 eV.'],
    checks: [
      { p: 'What is Q for the alpha decay of ²³⁸U, in MeV? Three decimals.', hint: r`$[238.050788-234.043601-4.002603]\times931.494$.`, num: 4.27, tol: 0.001, why: '0.004584 u × 931.494 ≈ 4.270 MeV.' },
      { p: 'What kinetic energy does the alpha particle from ²³⁸U carry, in MeV? Three decimals.', hint: r`$K_\alpha=Q(A-4)/A$.`, num: 4.198, tol: 0.001, why: '4.270 × 234/238 ≈ 4.198 MeV.' },
    ],
    qs: [
      nq('application', 'What is Q for the β⁻ decay of ¹⁴C (14.003242 u) to ¹⁴N (14.003074 u), in MeV? Three decimals.', 0.156, 0.001, r`$0.000168\times931.494\approx0.156$ MeV.`, 'Beta decay'),
      nq('application', 'What is Q for the alpha decay of ²²⁶Ra (226.025410 u) to ²²²Rn (222.017578 u), in MeV? Three decimals.', 4.871, 0.001, r`$0.004805\times931.494\approx4.871$ MeV.`, 'Q-value'),
      nq('application', 'What recoil energy, in keV, does ²³⁴Th carry after ²³⁸U alpha decay? One decimal.', 71.8, 0.1, r`$Q\times4/238=4.270\times4/238\approx0.0718$ MeV.`, 'Alpha decay'),
      mc('concept', 'Why do beta electrons have a continuous spread of energies while alphas from one decay have a single energy?', [
        ['Beta decay has three products sharing Q; alpha decay has two, fixed by momentum conservation', 'Correct.'],
        ['Electrons lose energy in the atom’s electron cloud', 'The spectrum is continuous at emission.'],
        ['Beta decay does not conserve energy', 'Energy is conserved once the neutrino is included.'],
        ['Alpha particles are too heavy to vary', 'Two-body kinematics fixes the energy.'],
      ], 'Three-body final states share energy in many ways.', 'Beta decay'),
      mc('transfer', 'Two alpha emitters have the same Z. One has Q = 5 MeV and the other Q = 8 MeV. Which lives longer?', [
        ['The 5 MeV emitter, by many orders of magnitude', 'Correct.'],
        ['The 8 MeV emitter', 'Higher Q means a thinner barrier and faster tunnelling.'],
        ['They live equally long', 'The Gamow factor depends strongly on Q.'],
        ['It depends only on the mass number', 'Q matters most.'],
      ], 'The tunnelling probability rises steeply with Q (Geiger–Nuttall).', 'Geiger–Nuttall law'),
      mc('interpretation', 'A spectrum of a source shows sharp gamma lines at several energies. What do they reveal?', [
        ['The energy differences between excited states of the daughter nucleus', 'Correct.'],
        ['The temperature of the source', 'Nuclear levels do not depend on temperature.'],
        ['The neutrino energies', 'Neutrinos are not seen in a gamma detector.'],
        ['The electron binding energies of the atom', 'Those give X-rays of keV, not nuclear gammas.'],
      ], 'Gamma lines map nuclear levels.', 'Gamma decay'),
    ],
  },
  {
    id: 'np-u3-3-1',
    title: 'Nuclear Reactions and Fission',
    core: r`In a reaction $a+X\to Y+b$, written $X(a,b)Y$, the **Q-value** is
$$Q=[m_a+m_X-m_Y-m_b]c^2.$$
- **Exothermic** reactions ($Q>0$) release energy. Neutron capture on lithium-6, $^6\text{Li}(n,\alpha)^3\text{H}$, has $Q=4.784$ MeV.
- **Endothermic** reactions ($Q<0$) need a minimum projectile energy. Momentum must be conserved, so part of the energy goes into motion of the centre of mass, and the **threshold** on a target at rest is
$$K_{\text{th}}\approx-Q\left(1+\frac{m_a}{m_X}\right).$$
Rutherford’s first artificial transmutation, $^{14}\text{N}(\alpha,p)^{17}\text{O}$, has $Q=-1.192$ MeV and a threshold of 1.53 MeV.

**Fission.** A slow neutron absorbed by $^{235}$U makes $^{236}$U in an excited state that splits into two fragments of unequal size, plus 2 or 3 neutrons.
- **Energy.** The fragments sit near $A\approx95$ and 140, where $B/A$ is about 0.8 MeV higher than in uranium. So about $235\times0.8\approx190$ MeV is released, about 200 MeV once later decays of the fragments are included. Most of it is kinetic energy of the fragments.
- **Per kilogram.** One kilogram of $^{235}$U fissioning completely gives about $8.2\times10^{13}$ J, nearly three million times more than burning a kilogram of coal.

**Chain reactions.** Each fission frees neutrons that can cause more fissions. The **multiplication factor** $k$ is the average number of next-generation fissions per fission.
- A reactor runs at $k=1$.
- Even $k=1.001$ multiplies the rate by $1.001^{1000}\approx2.72$ over 1000 generations. Control relies on the small fraction of neutrons emitted with a delay of seconds, which slows the response enough for control rods to act.`,
    terms: [
      ['Reaction Q-value', 'The energy released in a reaction: initial minus final mass, times c².'],
      ['Threshold energy', 'The least projectile kinetic energy that makes an endothermic reaction possible.'],
      ['Fission', 'The splitting of a heavy nucleus into two medium-mass fragments.'],
      ['Multiplication factor', 'k, the average number of fissions in one generation caused by one fission in the last.'],
      ['Delayed neutrons', 'Neutrons emitted seconds after fission by decaying fragments, which make reactor control possible.'],
    ],
    math: [
      [r`Q=[m_a+m_X-m_Y-m_b]c^2`, 'Reaction Q-value.'],
      [r`K_{\text{th}}\approx-Q(1+m_a/m_X)`, 'Threshold for a target at rest.'],
    ],
    example: {
      title: 'Rutherford’s transmutation',
      q: r`Find $Q$ and the threshold of $^{14}\text{N}(\alpha,p)^{17}\text{O}$.`,
      a: r`$Q=(14.003074+4.002603-1.007825-16.999132)\times931.494=-1.192$ MeV; $K_{\text{th}}=1.192\times(1+4.0026/14.0031)\approx1.53$ MeV.`,
    },
    pitfall: ['“An endothermic reaction starts once the projectile brings |Q|.”', 'Some energy must go into the motion of the centre of mass, so the threshold is |Q|(1 + m_a/m_X).'],
    extension: ['Natural reactors', 'At Oklo in Gabon, uranium deposits ran as natural fission reactors about two billion years ago, when ²³⁵U was more abundant.'],
    checks: [
      { p: 'What is Q for ⁶Li(n,α)³H, in MeV? Three decimals.', hint: r`$[1.008665+6.015123-3.016049-4.002603]\times931.494$.`, num: 4.784, tol: 0.001, why: '0.005136 u × 931.494 ≈ 4.784 MeV.' },
      { p: 'What is the threshold kinetic energy of ¹⁴N(α,p)¹⁷O on nitrogen at rest, in MeV? Two decimals.', hint: r`$K_{\text{th}}=-Q(1+m_\alpha/m_N)$, $Q=-1.192$ MeV.`, num: 1.53, tol: 0.01, why: '1.192 × 1.2858 ≈ 1.53 MeV.' },
    ],
    qs: [
      nq('application', 'Estimate the energy released per fission of ²³⁵U, in MeV, from a gain of 0.8 MeV per nucleon. Nearest whole number.', 188, 1, r`$235\times0.8=188$ MeV.`, 'Fission'),
      nq('application', 'How much energy, in units of 10¹³ J, does complete fission of 1.000 kg of ²³⁵U (235.04 u) release at 200 MeV per fission? Two decimals.', 8.21, 0.01, r`$(1000/235.04)\times6.022\times10^{23}\times200\times1.602\times10^{-13}\approx8.21\times10^{13}$ J.`, 'Fission'),
      nq('application', 'By what factor does the fission rate grow over 1000 generations at k = 1.001? Two decimals.', 2.72, 0.01, r`$1.001^{1000}\approx2.72$.`, 'Multiplication factor'),
      mc('concept', 'Why does fission of a heavy nucleus release energy?', [
        ['The fragments have a higher binding energy per nucleon than the heavy nucleus', 'Correct.'],
        ['The neutron brings in the energy', 'A slow neutron brings almost no kinetic energy.'],
        ['Mass is not conserved but energy is created', 'The released energy equals the lost mass times c².'],
        ['The fragments repel and gain energy from nothing', 'Their Coulomb energy comes from the binding difference.'],
      ], 'Moving toward the iron peak releases binding energy.', 'Fission'),
      mc('transfer', 'An endothermic reaction has Q = −2.0 MeV with a projectile of mass 1 u on a target of 20 u. What is the threshold?', [
        ['2.1 MeV', 'Correct: 2.0 × (1 + 1/20).'],
        ['2.0 MeV', 'Some energy goes into centre-of-mass motion.'],
        ['4.0 MeV', 'The correction is m_a/m_X, not 1.'],
        ['1.9 MeV', 'The threshold is above |Q|.'],
      ], 'K_th = |Q|(1 + m_a/m_X).', 'Threshold energy'),
      mc('interpretation', 'A reactor’s power rises slowly enough to control even when k slightly exceeds 1. Why?', [
        ['A small fraction of neutrons are delayed by seconds, which sets the time scale', 'Correct.'],
        ['Prompt neutrons take hours to slow down', 'Prompt neutron generations last about a millisecond or less.'],
        ['k above 1 makes the power fall', 'k above 1 makes it rise.'],
        ['Fission fragments absorb all extra neutrons', 'Some absorb neutrons, but delayed neutrons set the pace.'],
      ], 'Delayed neutrons lengthen the effective generation time.', 'Delayed neutrons'),
    ],
  },
  {
    id: 'np-u3-3-2',
    title: 'Fusion',
    core: r`Joining light nuclei climbs the steep side of the binding-energy curve and releases even more energy per nucleon than fission.

**Deuterium–tritium.** The easiest reaction is
$$^2\text{H}+{}^3\text{H}\to{}^4\text{He}+n,\qquad Q=17.59\ \text{MeV}.$$
Momentum is shared, so the light neutron carries $Q\,m_\alpha/(m_\alpha+m_n)\approx14.05$ MeV and the alpha 3.54 MeV.

**The Coulomb barrier.** The nuclei must come within the range of the strong force, about the sum of their radii. For deuterium and tritium that is $1.2(2^{1/3}+3^{1/3})=3.24$ fm, where the Coulomb energy is
$$\frac{1.440\ \text{MeV fm}}{3.24\ \text{fm}}\approx444\ \text{keV}.$$
Even at the Sun’s core temperature of 15 million K, $kT$ is only 1.29 keV.

**How fusion still happens.**
- A few nuclei sit in the fast tail of the Maxwell distribution.
- Those can tunnel through the barrier.

The product of the falling tail and the rising tunnelling probability peaks in a narrow **Gamow window**, several times $kT$.

**The Sun.** The proton–proton chain turns four protons into a helium-4 nucleus, two positrons and two neutrinos. Counted with atomic masses, it releases
$$[4m(^1\text{H})-m(^4\text{He})]c^2=26.73\ \text{MeV},$$
of which the neutrinos carry away about 2 %. Its first step needs a weak interaction, which makes it so slow that the Sun burns steadily for ten billion years.

**On Earth.** Confinement must keep a plasma at about $10^8$ K dense enough for long enough. The **Lawson criterion** sets the condition: for D–T, $n\tau_E$ of order $10^{20}$ s m⁻³.`,
    terms: [
      ['Fusion', 'The joining of light nuclei into a heavier one, releasing energy.'],
      ['Coulomb barrier', 'The electrostatic energy two nuclei must overcome to touch.'],
      ['Gamow window', 'The narrow energy range where fusion actually happens in a hot gas.'],
      ['Proton–proton chain', 'The Sun’s main sequence of reactions turning four protons into helium-4.'],
      ['Lawson criterion', 'The density and confinement time a fusion plasma needs to produce net energy.'],
    ],
    math: [
      [r`^2\text{H}+{}^3\text{H}\to{}^4\text{He}+n+17.59\ \text{MeV}`, 'The D–T reaction.'],
      [r`V_C=\frac{Z_1Z_2\,(1.440\ \text{MeV fm})}{R_1+R_2}`, 'Coulomb barrier height.'],
    ],
    example: {
      title: 'The D–T neutron',
      q: r`How much of the 17.59 MeV does the neutron carry?`,
      a: r`Equal and opposite momenta give $K_n/K_\alpha=m_\alpha/m_n$, so $K_n=17.59\times4.0026/5.0113\approx14.05$ MeV.`,
    },
    pitfall: ['“Fusion in the Sun happens because protons are hotter than the Coulomb barrier.”', 'The mean thermal energy is hundreds of times too small; only quantum tunnelling by the fastest nuclei makes fusion possible.'],
    extension: ['Solar neutrinos', 'Neutrinos from the pp chain reach Earth in eight minutes; detecting fewer than predicted led to the discovery of neutrino oscillations.'],
    checks: [
      { p: 'What is Q for D + T → ⁴He + n, in MeV? Two decimals.', hint: r`$[2.014102+3.016049-4.002603-1.008665]\times931.494$.`, num: 17.59, tol: 0.01, why: '0.018883 u × 931.494 ≈ 17.59 MeV.' },
      { p: 'How much kinetic energy does the D–T neutron carry, in MeV? Two decimals.', hint: r`$K_n=Q\,m_\alpha/(m_\alpha+m_n)$.`, num: 14.05, tol: 0.01, why: '17.59 × 4.002603/5.011268 ≈ 14.05 MeV.' },
    ],
    qs: [
      nq('application', 'What is the Coulomb barrier for deuterium and tritium in contact (R = 1.2A^(1/3) fm each), in keV? Nearest whole number.', 444, 1, r`$1.440/(1.2(1.260+1.442))\approx0.444$ MeV.`, 'Coulomb barrier'),
      nq('application', 'What is kT at the Sun’s core temperature of 1.5 × 10⁷ K, in keV? Two decimals.', 1.29, 0.01, r`$8.617\times10^{-5}\times1.5\times10^7\approx1293$ eV.`, 'Gamow window'),
      nq('application', 'How much energy, in MeV, does turning four ¹H atoms into one ⁴He atom release? Two decimals.', 26.73, 0.01, r`$(4\times1.007825-4.002603)\times931.494\approx26.73$ MeV.`, 'Proton–proton chain'),
      mc('concept', 'Why does fusion of light nuclei release energy?', [
        ['The product is more tightly bound per nucleon, on the steep rising side of the curve', 'Correct.'],
        ['Light nuclei have negative binding energy', 'All bound nuclei have positive binding energy.'],
        ['The Coulomb repulsion releases energy as they approach', 'Approaching costs Coulomb energy.'],
        ['Neutrons are created from nothing', 'Nucleon number is conserved.'],
      ], 'B/A rises steeply from hydrogen to helium.', 'Fusion'),
      mc('transfer', 'Why is D–T easier to ignite than D–D or p–p fusion?', [
        ['It has a large reaction probability at low energy and a large Q, with charges of only 1 each', 'Correct.'],
        ['Tritium has no electric charge', 'Tritium has one proton.'],
        ['It needs no tunnelling', 'It still tunnels through its barrier.'],
        ['It releases no neutrons', 'It releases a 14 MeV neutron.'],
      ], 'D–T has the largest fusion probability at accessible temperatures.', 'Coulomb barrier'),
      mc('interpretation', 'The Sun’s core has kT of about 1.3 keV, yet fusion happens at a rate of about 10³⁸ reactions per second. What resolves this?', [
        ['Quantum tunnelling by the fastest nuclei in the Maxwell tail, in the Gamow window', 'Correct.'],
        ['Magnetic fields push protons together', 'Tunnelling, not magnetism, overcomes the barrier.'],
        ['The core is much hotter than measured', 'Solar models and neutrinos agree on about 15 million K.'],
        ['Gravity lowers the Coulomb barrier', 'Gravity sets density and temperature, not the barrier.'],
      ], 'The Gamow window combines tunnelling and the thermal tail.', 'Gamow window'),
    ],
  },
];

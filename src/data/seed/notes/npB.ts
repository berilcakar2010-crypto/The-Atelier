import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Nuclear & Particle Physics Units 4–6: particles and interactions,
 * symmetries and conservation laws, the Standard Model. Constants used
 * throughout: ħc = 197.327 MeV fm, ħ = 6.582 × 10⁻²² MeV s, c = 2.998 ×
 * 10⁸ m/s; masses (MeV/c²): e 0.511, μ 105.658, τ 1776.86, π± 139.570,
 * π⁰ 134.977, p 938.272, n 939.565, Λ 1115.683, Σ⁰ 1192.642; W 80.379
 * and Z 91.188 GeV/c²; G_F = 1.1664 × 10⁻⁵ GeV⁻²; α_s(M_Z) = 0.118.
 */
export const npB: NoteSpec[] = [
  {
    id: 'np-u4-4-1',
    title: 'The Particle Zoo',
    core: r`By the 1960s, cosmic rays and accelerators had revealed hundreds of particles. They sort into a few families.

**Leptons** feel no strong force:
- the electron, muon and tau (charge −1), with masses 0.511, 105.66 and 1776.9 MeV/c²;
- one neutrino for each, nearly massless and neutral.

The muon is a heavier copy of the electron, 206.8 times as massive. It decays in 2.2 μs.

**Hadrons** feel the strong force:
- **baryons** (proton, neutron, Λ, Σ, Ξ, Ω, …), half-integer spin;
- **mesons** (π, K, η, ρ, …), integer spin.

Every particle has an **antiparticle** with the same mass and opposite charges.

**Yukawa’s pion.** Yukawa (1935) argued that a force of range $R$ is carried by a particle of mass $m\approx\hbar/(Rc)$, because the uncertainty principle lets a virtual particle of energy $mc^2$ exist for about $\hbar/mc^2$. For the pion,
$$R\approx\frac{\hbar c}{m_\pi c^2}=\frac{197.3\ \text{MeV fm}}{139.6\ \text{MeV}}\approx1.41\ \text{fm},$$
the size of the nuclear force.

**Lifetimes and decay lengths.** A charged pion lives $\tau=26.03$ ns, so $c\tau=7.80$ m. In the lab a moving particle travels on average $\gamma\beta c\tau$, so pions with $\gamma=10$ fly about 78 m. This is why beams of pions, muons and kaons can be built.

**Free neutron decay.** $n\to p+e^-+\bar\nu_e$ releases $939.565-938.272-0.511=0.782$ MeV. A free neutron lives about 15 minutes.`,
    terms: [
      ['Lepton', 'A fermion that does not feel the strong force: e, μ, τ and their neutrinos.'],
      ['Hadron', 'A particle that feels the strong force: baryons and mesons.'],
      ['Baryon', 'A hadron with half-integer spin, made of three quarks.'],
      ['Meson', 'A hadron with integer spin, made of a quark and an antiquark.'],
      ['Decay length', 'The mean distance travelled before decay, γβcτ.'],
    ],
    math: [
      [r`R\approx\hbar c/(mc^2)`, 'Range of a force carried by a particle of mass m.'],
      [r`L=\gamma\beta c\tau`, 'Mean decay length in the lab.'],
    ],
    example: {
      title: 'The range of the nuclear force',
      q: r`What range does pion exchange give the nuclear force?`,
      a: r`$R=\hbar c/m_\pi c^2=197.327/139.570\approx1.41$ fm.`,
    },
    pitfall: ['“The muon is a kind of meson.”', 'It was once called the mu-meson, but it feels no strong force: it is a lepton, a heavy electron.'],
    extension: ['Strange particles', 'Kaons and Λ baryons are made quickly by the strong force but decay slowly by the weak force; this pattern led to the idea of strangeness.'],
    checks: [
      { p: 'What range, in fm, does a force carried by the charged pion (139.570 MeV) have? Three decimals.', hint: r`$\hbar c/m_\pi c^2$.`, num: 1.414, tol: 0.001, why: '197.327/139.570 ≈ 1.414 fm.' },
      { p: 'What is cτ for the charged pion (τ = 26.033 ns), in m? Two decimals.', hint: r`$2.998\times10^8\times26.033\times10^{-9}$.`, num: 7.8, tol: 0.01, why: '≈ 7.80 m.' },
    ],
    qs: [
      nq('application', 'What mean distance, in m, do charged pions with γ = 10 travel before decaying? One decimal.', 77.7, 0.1, r`$\gamma\beta=\sqrt{\gamma^2-1}=9.950$; $9.950\times7.804\approx77.7$ m.`, 'Decay length'),
      nq('application', 'What is the muon-to-electron mass ratio? One decimal.', 206.8, 0.1, r`$105.658/0.511\approx206.8$.`, 'Lepton'),
      nq('application', 'What is Q for free neutron decay, in MeV? Three decimals.', 0.782, 0.001, r`$939.565-938.272-0.511=0.782$ MeV.`, 'Baryon'),
      mc('concept', 'Why did Yukawa predict a particle of about 100 MeV?', [
        ['A force of range about 1.4 fm needs a carrier with mc² ≈ ħc/R', 'Correct.'],
        ['The proton mass divided by ten', 'The estimate came from the force range.'],
        ['He measured it in cosmic rays', 'The prediction came before the discovery.'],
        ['The electron mass times 200', 'That is a coincidence with the muon.'],
      ], 'Range and carrier mass are linked through the uncertainty principle.', 'Hadron'),
      mc('transfer', 'A hypothetical force has a range of 0.002 fm. Roughly what mass would its carrier have?', [
        ['About 100 GeV/c²', 'Correct: 197 MeV fm / 0.002 fm ≈ 99 GeV.'],
        ['About 100 MeV/c²', 'That is the pion’s range of about 1.4 fm.'],
        ['About 1 MeV/c²', 'Shorter range needs heavier carriers.'],
        ['Zero', 'A massless carrier gives an infinite range.'],
      ], 'm c² ≈ ħc/R, as for the W and Z.', 'Hadron'),
      mc('interpretation', 'Muons made 15 km up in the atmosphere reach the ground although cτ is only 659 m. What does this show?', [
        ['Their decay length is γβcτ, which is many kilometres for γ of order 20 or more', 'Correct.'],
        ['Muons are stable', 'They decay with τ = 2.2 μs at rest.'],
        ['They are made near the ground', 'They are made high in the atmosphere.'],
        ['They travel faster than light', 'Time dilation explains the range.'],
      ], 'Fast particles live longer in the lab frame.', 'Decay length'),
    ],
  },
  {
    id: 'np-u4-4-2',
    title: 'Forces and Feynman Diagrams',
    core: r`The Standard Model has three forces carried by spin-1 bosons. Gravity is far weaker and not part of it.

| Force | Carrier | Mass | Strength | Range |
|---|---|---|---|---|
| Electromagnetic | photon | 0 | $\alpha=1/137$ | infinite |
| Weak | W±, Z⁰ | 80.4, 91.2 GeV | small at low energy | about 0.0025 fm |
| Strong | 8 gluons | 0 | $\alpha_s\approx0.118$ at 91 GeV | confined, about 1 fm |

The weak force is short-ranged because its carriers are heavy: $\hbar c/M_Wc^2=197.3/80\,379\approx2.45\times10^{-3}$ fm. A virtual Z can exist for about $\hbar/M_Zc^2\approx7.2\times10^{-27}$ s.

**Feynman diagrams** draw each process as particle lines meeting at **vertices**.
- Each vertex contributes a factor of the coupling, $\sqrt\alpha$ for electromagnetism. A diagram with $n$ vertices therefore gives a probability of order $\alpha^n$ (amplitude $\alpha^{n/2}$).
- Lowest-order Compton scattering ($\gamma e\to\gamma e$) needs 2 vertices.
- Each extra photon costs a factor of about 1/137. This is why perturbation theory works so well for QED.

**Conservation at vertices.** Charge, energy and momentum are conserved at every vertex. Internal lines are virtual and need not have their real mass.

**Comparing strengths.** Between two protons the Coulomb repulsion beats gravity by a factor of $1.24\times10^{36}$, so gravity plays no role in particle physics at accessible energies. The strong coupling $\alpha_s=0.118$ is about 16 times the electromagnetic $\alpha$.`,
    terms: [
      ['Exchange particle', 'A boson whose exchange carries a force: photon, W, Z or gluon.'],
      ['Feynman diagram', 'A picture of a process as lines and vertices, each standing for a factor in the amplitude.'],
      ['Vertex', 'A point where lines meet in a Feynman diagram, contributing one power of the coupling.'],
      ['Virtual particle', 'An internal line in a diagram, not on its mass shell.'],
      ['Coupling constant', 'A dimensionless measure of a force’s strength, such as α = 1/137.'],
    ],
    math: [
      [r`R\approx\hbar c/Mc^2,\quad \Delta t\approx\hbar/Mc^2`, 'Range and lifetime of a virtual carrier.'],
      [r`\text{rate}\propto\alpha^{n}\ \text{for}\ n\ \text{vertices}`, 'Counting powers of the coupling.'],
    ],
    example: {
      title: 'How short is the weak force?',
      q: r`Estimate the range of W exchange ($M_W=80.379$ GeV/c²).`,
      a: r`$R=\hbar c/M_Wc^2=197.327\ \text{MeV fm}/80\,379\ \text{MeV}\approx2.45\times10^{-3}$ fm.`,
    },
    pitfall: ['“The weak force is weak because its coupling is tiny.”', 'Its coupling is comparable to electromagnetism’s; the heavy W and Z make it feeble at low energy.'],
    extension: ['Unification', 'At energies near 100 GeV the weak and electromagnetic forces are of similar strength, the basis of electroweak unification.'],
    checks: [
      { p: 'What is the range of the weak force, ħc/M_Wc², in units of 10⁻³ fm? Two decimals.', hint: r`$197.327/80\,379$ fm.`, num: 2.45, tol: 0.01, why: '≈ 2.455 × 10⁻³ fm.' },
      { p: 'How many times larger is α_s = 0.118 than α = 1/137.036? One decimal.', hint: r`$0.118\times137.036$.`, num: 16.2, tol: 0.1, why: '0.118 × 137.036 ≈ 16.2.' },
    ],
    qs: [
      nq('application', 'For how long, in units of 10⁻²⁷ s, can a virtual Z (91.188 GeV) exist, ħ/M_Zc²? Two decimals.', 7.22, 0.01, r`$6.582\times10^{-22}\ \text{MeV s}/91\,188\ \text{MeV}\approx7.22\times10^{-27}$ s.`, 'Virtual particle'),
      nq('application', 'How many vertices does the lowest-order Feynman diagram for Compton scattering γe → γe have?', 2, 0, 'The electron absorbs one photon and emits another: two vertices.', 'Vertex'),
      nq('application', 'What is log₁₀ of the ratio of Coulomb repulsion to gravitational attraction between two protons? Two decimals.', 36.09, 0.01, r`$ke^2/(Gm_p^2)\approx1.24\times10^{36}$.`, 'Coupling constant'),
      mc('concept', 'Why is the electromagnetic force long-ranged but the weak force short-ranged?', [
        ['The photon is massless while the W and Z are heavy', 'Correct.'],
        ['The weak coupling is much smaller', 'The couplings are comparable; mass sets the range.'],
        ['Weak charges cancel out at long distance', 'The range comes from the carrier mass.'],
        ['Photons travel faster than W bosons', 'Range follows from ħ/Mc, not speed.'],
      ], 'R ≈ ħc/Mc².', 'Exchange particle'),
      mc('transfer', 'Process A needs two QED vertices and process B four. Roughly how do their rates compare?', [
        ['B is about α² ≈ 5 × 10⁻⁵ times A', 'Correct.'],
        ['B is about α times A', 'Two extra vertices give α², not α.'],
        ['They are equal', 'Each vertex adds a power of √α to the amplitude.'],
        ['B is larger', 'Extra vertices suppress the rate.'],
      ], 'The rate scales as α per pair of vertices.', 'Feynman diagram'),
      mc('interpretation', 'Gravity is ignored in calculations of particle collisions. Why is this justified?', [
        ['It is about 10³⁶ times weaker than electromagnetism between protons', 'Correct.'],
        ['Particles have no mass', 'Most particles have mass; gravity is just tiny.'],
        ['Gravity is repulsive at short distances', 'It is always attractive.'],
        ['Gravity has no carrier', 'The reason is its weakness.'],
      ], 'The ratio is about 1.24 × 10³⁶.', 'Coupling constant'),
    ],
  },
  {
    id: 'np-u4-4-3',
    title: 'Accelerators and Detectors',
    core: r`**Accelerators.**
- A **cyclotron** spins charged particles in a magnetic field at the frequency $f=qB/2\pi m$, independent of speed while they are non-relativistic. Protons in 1.5 T circle at 22.9 MHz.
- At high energies the mass grows, so **synchrotrons** raise the field and frequency together to keep particles on a fixed ring.
- The ring’s field sets the momentum it can hold:
$$p\ [\text{GeV}/c]=0.2998\,B\ [\text{T}]\,\rho\ [\text{m}].$$
A 2 T magnet bending a track of radius 5 m holds 3.00 GeV/c.

**Why colliders.** New particles are made from the energy available in the centre-of-mass frame, $\sqrt s$, the invariant mass of the colliding pair.
- **Fixed target.** A beam of energy $E$ on a proton at rest gives
$$\sqrt s=\sqrt{2m_pc^2E+2(m_pc^2)^2}.$$
A 450 GeV beam gives only 29.1 GeV.
- **Head-on collisions** of equal beams give $\sqrt s=2E$: 13.6 TeV for 6.8 TeV protons at the LHC.

Matching 200 GeV on a fixed target would need a 21.3 TeV beam.

**Detectors** measure what comes out:
- **Tracking chambers** in a magnetic field measure momenta from curvature. The momentum resolution worsens as $p$ grows, because straighter tracks have smaller sagitta.
- **Calorimeters** absorb particles and measure energy.
- **Muon chambers** outside catch muons, the only charged particles that pass through.
- **Cherenkov and time-of-flight detectors** tell particle types apart by speed.

Neutrinos escape and show up as missing momentum.`,
    terms: [
      ['Cyclotron frequency', 'f = qB/2πm, the orbital frequency of a slow charge in a field.'],
      ['Synchrotron', 'A ring accelerator whose field and frequency rise with the particles’ energy.'],
      ['Centre-of-mass energy', '√s, the energy available to make new particles.'],
      ['Collider', 'An accelerator that collides two beams head-on.'],
      ['Calorimeter', 'A detector that absorbs particles and measures their energy.'],
    ],
    math: [
      [r`p=0.2998\,B\rho\ \ (\text{GeV}/c,\ \text{T},\ \text{m})`, 'Momentum from track curvature.'],
      [r`\sqrt s=\sqrt{2mc^2E+2(mc^2)^2}\ \text{(fixed target)},\quad \sqrt s=2E\ \text{(collider)}`, 'Centre-of-mass energy.'],
    ],
    example: {
      title: 'Fixed target or collider?',
      q: r`What $\sqrt s$ does a 450 GeV proton beam give on protons at rest?`,
      a: r`$\sqrt s=\sqrt{2\times0.938\times450+2\times0.938^2}\approx29.1$ GeV, against 900 GeV if two 450 GeV beams collide.`,
    },
    pitfall: ['“A 7 TeV beam on a fixed target gives 7 TeV for new particles.”', 'Most of the energy goes into motion of the centre of mass; √s grows only as the square root of the beam energy.'],
    extension: ['Synchrotron light', 'Electrons in rings radiate X-rays as they bend; dedicated synchrotron light sources use this radiation to study materials and molecules.'],
    checks: [
      { p: 'What momentum, in GeV/c, has a track of radius 5.0 m in a 2.0 T field? Two decimals.', hint: r`$p=0.2998B\rho$.`, num: 3, tol: 0.01, why: '0.2998 × 2 × 5 ≈ 3.00 GeV/c.' },
      { p: 'What is the cyclotron frequency of protons in 1.5 T, in MHz? Two decimals.', hint: r`$f=eB/2\pi m_p$, $m_p=1.6726\times10^{-27}$ kg.`, num: 22.87, tol: 0.01, why: '1.602 × 10⁻¹⁹ × 1.5/(2π × 1.6726 × 10⁻²⁷) ≈ 22.87 MHz.' },
    ],
    qs: [
      nq('application', 'What √s, in GeV, does a 450 GeV proton beam give on protons at rest (m_p = 0.938272 GeV)? One decimal.', 29.1, 0.1, r`$\sqrt{2\times0.938272\times450+2\times0.938272^2}\approx29.1$ GeV.`, 'Centre-of-mass energy'),
      nq('application', 'What √s, in TeV, do two 6.8 TeV proton beams give head-on? One decimal.', 13.6, 0.1, r`$\sqrt s=2E=13.6$ TeV.`, 'Collider'),
      nq('application', 'What beam energy, in TeV, would a fixed-target proton experiment need for √s = 200 GeV? One decimal.', 21.3, 0.1, r`$E=(s-2m^2)/2m=(40\,000-1.76)/1.8765\approx21\,315$ GeV.`, 'Centre-of-mass energy'),
      mc('concept', 'Why do modern experiments collide beams head-on?', [
        ['All the beam energy is available in the centre-of-mass frame, √s = 2E', 'Correct.'],
        ['Fixed targets are radioactive', 'The reason is kinematics.'],
        ['Beams cannot hit stationary matter', 'Fixed-target experiments are common.'],
        ['Head-on collisions conserve less momentum', 'Momentum is conserved either way.'],
      ], 'On a fixed target √s grows only as √E.', 'Collider'),
      mc('transfer', 'A tracking detector measures 1 GeV/c tracks well but 1 TeV/c tracks poorly. Why?', [
        ['Faster tracks bend less, so the small sagitta is hard to measure', 'Correct.'],
        ['High-momentum particles do not ionise', 'They ionise; the problem is their straightness.'],
        ['The field is weaker for fast particles', 'The field is the same.'],
        ['They decay before reaching the tracker', 'High-momentum particles live longer in the lab.'],
      ], 'Radius grows with p, and sagitta falls as 1/p.', 'Synchrotron'),
      mc('interpretation', 'An event shows large momentum imbalance in the plane transverse to the beams. What does this suggest?', [
        ['Something invisible, such as a neutrino, carried momentum away', 'Correct.'],
        ['The beams were misaligned', 'Transverse momentum is zero initially in every event.'],
        ['A magnet failed', 'A single event’s imbalance points to unseen particles.'],
        ['Energy was not conserved', 'Conservation plus imbalance implies invisible particles.'],
      ], 'Missing transverse momentum flags neutrinos or new neutral particles.', 'Calorimeter'),
    ],
  },
  {
    id: 'np-u5-5-1',
    title: 'Conservation Laws',
    core: r`Beyond energy, momentum, angular momentum and charge, reactions obey **additive quantum numbers**:
- **Baryon number** $B$: +1 for baryons, −1 for antibaryons, 0 otherwise. It is never seen to change: the proton has lived more than $10^{34}$ years.
- **Lepton numbers** $L_e$, $L_\mu$, $L_\tau$: +1 for each lepton of that flavour and its neutrino, −1 for the antiparticles. Each is conserved in all reactions except neutrino oscillations.
- **Strangeness** $S$: −1 for each strange quark. The strong and electromagnetic forces conserve it; the weak force changes it by 0 or ±1.

**Using them.** A reaction happens only if every conserved quantity balances.
- $\Lambda\to p+\pi^-$ conserves $B$ and charge but changes $S$ by 1. It must be weak, which is why the Λ lives $2.6\times10^{-10}$ s rather than $10^{-23}$ s. It releases $Q=1115.68-938.27-139.57=37.84$ MeV.
- $\Sigma^0\to\Lambda+\gamma$ conserves $S$ and goes electromagnetically in about $10^{-19}$ s. Its photon carries $(M^2-m^2)/2M=74.48$ MeV, a little less than the 76.96 MeV mass difference, because the Λ recoils.
- $p\to e^++\pi^0$ would conserve charge and energy but violate $B$ and $L_e$. It has never been seen.

**Thresholds.** To make new particles, $\sqrt s$ must reach the sum of the final masses. For $p+p\to p+p+\pi^0$ on a fixed target the beam needs a kinetic energy of
$$K_{\text{th}}=\frac{(2m_p+m_{\pi^0})^2-(2m_p)^2}{2m_p}c^2\approx279.7\ \text{MeV}.$$`,
    terms: [
      ['Baryon number', 'B = +1 for baryons, −1 for antibaryons; conserved in every reaction seen.'],
      ['Lepton number', 'L_e, L_μ, L_τ, conserved separately except in neutrino oscillations.'],
      ['Strangeness', 'S = −1 per strange quark; conserved by strong and electromagnetic forces.'],
      ['Threshold energy', 'The least beam kinetic energy that gives √s equal to the total final mass.'],
      ['Weak decay', 'A decay through the weak force, slow and able to change flavour.'],
    ],
    math: [
      [r`K_{\text{th}}=\frac{(\sum m_f)^2-(m_a+m_b)^2}{2m_b}c^2`, 'Threshold on a target at rest.'],
      [r`E_\gamma=\frac{M^2-m^2}{2M}c^2`, 'Photon energy in a two-body decay M → m + γ.'],
    ],
    example: {
      title: 'Why the Λ lives long',
      q: r`Classify $\Lambda\to p\pi^-$ and find its $Q$.`,
      a: r`$B$: 1 → 1; charge: 0 → 0; $S$: −1 → 0. Strangeness changes, so it is weak. $Q=1115.683-938.272-139.570=37.84$ MeV.`,
    },
    pitfall: ['“If charge and energy are conserved, a reaction can happen.”', 'Baryon and lepton numbers, and strangeness for strong processes, must balance too.'],
    extension: ['Proton decay', 'Grand unified theories predict that baryon number is violated very slowly; huge water detectors have watched for proton decay for decades without seeing one.'],
    checks: [
      { p: 'What is Q for Λ → p + π⁻, in MeV? Two decimals.', hint: r`$1115.683-938.272-139.570$.`, num: 37.84, tol: 0.01, why: '= 37.84 MeV.' },
      { p: 'By how much does strangeness change in Λ → p + π⁻ (magnitude)?', hint: 'Λ has one strange quark; p and π⁻ have none.', num: 1, tol: 0, why: 'S goes from −1 to 0.' },
    ],
    qs: [
      nq('application', 'What is the threshold kinetic energy, in MeV, for p + p → p + p + π⁰ on protons at rest? One decimal.', 279.7, 0.1, r`$[(2011.521)^2-(1876.544)^2]/(2\times938.272)\approx279.7$ MeV.`, 'Threshold energy'),
      nq('application', 'What is the total electron lepton number of the products of n → p + e⁻ + ν̄_e?', 0, 0, r`$e^-$ has +1 and $\bar\nu_e$ has −1.`, 'Lepton number'),
      nq('application', 'What energy, in MeV, does the photon carry in Σ⁰ → Λ + γ with Σ⁰ at rest? Two decimals.', 74.48, 0.01, r`$(1192.642^2-1115.683^2)/(2\times1192.642)\approx74.48$ MeV.`, 'Strangeness'),
      mc('concept', 'Why is the proton stable while the neutron decays?', [
        ['The proton is the lightest baryon, and baryon number is conserved', 'Correct.'],
        ['The proton has charge', 'Charge alone would allow p → e⁺ + π⁰.'],
        ['The proton has no quarks', 'It has three.'],
        ['The weak force does not act on protons', 'It does, inside nuclei.'],
      ], 'A baryon can only decay to a lighter baryon.', 'Baryon number'),
      mc('transfer', 'Which reaction is allowed?', [
        ['π⁻ + p → K⁰ + Λ', 'Correct: strangeness 0 → (+1) + (−1).'],
        ['π⁻ + p → K⁻ + p', 'Charge and strangeness fail.'],
        ['p → n + e⁺ + ν_e for a free proton', 'The neutron is heavier.'],
        ['μ⁻ → e⁻ + γ', 'Muon and electron lepton numbers are not conserved.'],
      ], 'Associated production keeps strangeness balanced.', 'Strangeness'),
      mc('interpretation', 'A particle decays in about 10⁻¹⁰ s although strong decays take about 10⁻²³ s. What does this suggest?', [
        ['It decays by the weak force, probably changing strangeness or another flavour', 'Correct.'],
        ['It decays electromagnetically', 'Electromagnetic decays take about 10⁻¹⁹ to 10⁻¹⁶ s.'],
        ['It is stable', 'It decays.'],
        ['It has baryon number 2', 'Lifetime reflects the force, not B.'],
      ], 'Long lifetimes point to weak decays.', 'Weak decay'),
    ],
  },
  {
    id: 'np-u5-5-2',
    title: 'Quarks and Isospin',
    core: r`**Isospin.** The proton and neutron have nearly equal masses and the strong force treats them alike. Heisenberg treated them as two states of one nucleon, an **isospin** doublet with $I=\tfrac12$. A multiplet of isospin $I$ has $2I+1$ members:
- the pions form a triplet ($I=1$);
- the Δ resonances a quartet ($I=\tfrac32$).

**The quark model.** Gell-Mann and Zweig (1964) explained the patterns with three quarks: **up** ($+\tfrac23$), **down** ($-\tfrac13$) and **strange** ($-\tfrac13$, $S=-1$). Each has baryon number $\tfrac13$.
- **Baryons** are $qqq$: the proton is $uud$, the neutron $udd$, the Λ $uds$, and the $\Delta^{++}$ is $uuu$ with charge +2.
- **Mesons** are $q\bar q$: the $\pi^+$ is $u\bar d$ and the $K^+$ is $u\bar s$.

**Multiplets.** With three flavours, symmetric three-quark combinations number 10, the spin-3/2 **baryon decuplet**. Its masses rise by roughly equal steps with each strange quark: Δ 1232, Σ* 1385, Ξ* 1533 MeV. Gell-Mann predicted the missing $sss$ member near $1533+148\approx1681$ MeV. The Ω⁻ was found in 1964 at 1672 MeV.

**Magnetic moments.** Simple quark wavefunctions give
$$\frac{\mu_n}{\mu_p}=-\frac23,$$
against −0.685 measured, strong evidence that nucleons are made of quarks.

**More quarks.** Charm (1974), bottom (1977) and top (1995) complete three generations. Quarks are never seen alone; they are confined in hadrons.`,
    terms: [
      ['Isospin', 'A symmetry treating hadrons of nearly equal mass and different charge as one multiplet.'],
      ['Quark model', 'Hadrons built from quarks: baryons qqq, mesons qq̄.'],
      ['Baryon decuplet', 'The ten spin-3/2 baryons made of u, d and s quarks.'],
      ['Flavour', 'The type of quark: up, down, strange, charm, bottom, top.'],
      ['Confinement', 'Quarks are never observed alone, only inside hadrons.'],
    ],
    math: [
      [r`Q=\sum_q Q_q,\quad B=\tfrac13(n_q-n_{\bar q})`, 'Charge and baryon number from quarks.'],
      [r`\mu_n/\mu_p=-\tfrac23`, 'Quark-model ratio of nucleon magnetic moments.'],
    ],
    example: {
      title: 'Building the Δ⁺⁺',
      q: r`What is the charge of $uuu$, and why was it a puzzle?`,
      a: r`$3\times\tfrac23=+2$. Three identical quarks in the same spin and space state break the exclusion principle unless the quarks carry a new label: colour.`,
    },
    pitfall: ['“Quarks have never been detected, so they are only bookkeeping.”', 'High-energy scattering shows point-like charged constituents inside protons, and jets show quarks turning into hadrons.'],
    extension: ['Exotic hadrons', 'Experiments since 2003 have found tetraquark and pentaquark states, which the quark model allows but simple multiplets do not include.'],
    checks: [
      { p: 'What is the charge of the Δ⁺⁺ (uuu), in units of e?', hint: 'Each u has +2/3.', num: 2, tol: 0, why: '3 × 2/3 = 2.' },
      { p: 'What ratio μ_n/μ_p does the simple quark model predict? Three decimals.', hint: '−2/3.', num: -0.667, tol: 0.001, why: '−2/3 ≈ −0.667.' },
    ],
    qs: [
      nq('application', 'How many distinct symmetric combinations of three quarks can be made from u, d and s?', 10, 0, r`Multisets of size 3 from 3 flavours: $\binom{5}{3}=10$.`, 'Baryon decuplet'),
      nq('application', 'How many members does an isospin multiplet with I = 3/2 have?', 4, 0, r`$2I+1=4$: Δ⁺⁺, Δ⁺, Δ⁰, Δ⁻.`, 'Isospin'),
      nq('application', 'Using equal spacing, Ξ* + (Ξ* − Σ*) with Σ* = 1385 and Ξ* = 1533 MeV, what mass does the Ω⁻ get, in MeV?', 1681, 1, r`$1533+148=1681$ MeV.`, 'Baryon decuplet'),
      mc('concept', 'Why are the proton and neutron called an isospin doublet?', [
        ['The strong force treats them almost identically, as two states of one particle', 'Correct.'],
        ['They have opposite spins', 'Both have spin 1/2.'],
        ['They have the same charge', 'Their charges differ.'],
        ['They are antiparticles of each other', 'The antiproton is the proton’s antiparticle.'],
      ], 'Isospin symmetry reflects the near-equality of u and d quarks.', 'Isospin'),
      mc('transfer', 'What is the quark content of the K⁻ meson (charge −1, strangeness −1)?', [
        ['s ū', 'Correct: −1/3 − 2/3 = −1, S = −1.'],
        ['u s̄', 'That is the K⁺.'],
        ['d s̄', 'That is the K⁰, with S = +1.'],
        ['s s̄', 'That is neutral.'],
      ], 'Charge and strangeness fix the quarks.', 'Quark model'),
      mc('interpretation', 'The Ω⁻ was found at 1672 MeV with strangeness −3, close to Gell-Mann’s prediction. Why was this important?', [
        ['A model predicted a new particle’s mass and properties before it was seen', 'Correct.'],
        ['It proved quarks can be isolated', 'Quarks remain confined.'],
        ['It showed strangeness is not conserved', 'The Ω⁻ decays weakly, as expected.'],
        ['It was the first baryon ever found', 'Many were known.'],
      ], 'The prediction confirmed the SU(3) flavour pattern.', 'Baryon decuplet'),
    ],
  },
  {
    id: 'np-u6-6-1',
    title: 'Colour and QCD',
    core: r`**Colour.** The Δ⁺⁺ ($uuu$, spin 3/2) needs three identical quarks in the same state. This is allowed only if each quark carries a three-valued **colour** charge (red, green, blue) and hadrons are colour-neutral combinations.

**Counting colours.** The ratio
$$R=\frac{\sigma(e^+e^-\to\text{hadrons})}{\sigma(e^+e^-\to\mu^+\mu^-)}=N_c\sum_qQ_q^2$$
counts the quark charges reachable at a given energy. Below the charm threshold, $u,d,s$ give $R=3(\tfrac49+\tfrac19+\tfrac19)=2$; above the bottom threshold, $11/3\approx3.67$. Measurements agree only with $N_c=3$.

**Quantum chromodynamics** (QCD) is the theory of colour.
- Quarks exchange **gluons**, of which there are $3^2-1=8$.
- Gluons themselves carry colour and interact with each other.

This makes the strong coupling **run** the opposite way from QED:
$$\alpha_s(Q)=\frac{\alpha_s(M_Z)}{1+\dfrac{\alpha_s(M_Z)\,b_0}{4\pi}\ln\dfrac{Q^2}{M_Z^2}},\qquad b_0=11-\tfrac23n_f.$$
With five light flavours ($b_0=23/3$) and $\alpha_s(M_Z)=0.118$, the coupling grows to 0.173 at 10 GeV.

**Two regimes.**
- **Asymptotic freedom.** At high energies the coupling is weak, so quarks inside protons behave as nearly free particles in hard collisions.
- **Confinement.** At low energies (about 1 fm) it is strong. The field between separating quarks forms a tube of roughly constant energy per length, a **string tension** of about 0.9 GeV/fm. Pulling quarks 2 fm apart stores about 1.8 GeV, enough to create new quark–antiquark pairs. The string breaks into hadrons, not free quarks, and high-energy quarks appear as **jets**.`,
    terms: [
      ['Colour', 'The three-valued charge of the strong force.'],
      ['Gluon', 'One of the 8 coloured carriers of the strong force.'],
      ['Asymptotic freedom', 'The weakening of the strong coupling at high energies.'],
      ['Confinement', 'The binding of coloured quarks into colour-neutral hadrons.'],
      ['Jet', 'A spray of hadrons from a high-energy quark or gluon.'],
    ],
    math: [
      [r`R=N_c\sum_qQ_q^2`, 'Hadron-to-muon ratio in e⁺e⁻ annihilation.'],
      [r`\alpha_s(Q)=\frac{\alpha_s(M_Z)}{1+\alpha_s(M_Z)b_0\ln(Q^2/M_Z^2)/4\pi}`, 'One-loop running of the strong coupling.'],
    ],
    example: {
      title: 'Counting colours with R',
      q: r`What is $R$ just below the charm threshold?`,
      a: r`$u,d,s$: $3\times(4/9+1/9+1/9)=2$. Without colour it would be 2/3, three times below the measurements.`,
    },
    pitfall: ['“Colour means quarks are literally red, green and blue.”', 'Colour is just a name for a three-valued charge, as electric charge is a name for a two-signed one.'],
    extension: ['Quark–gluon plasma', 'Heavy-ion collisions at RHIC and the LHC briefly melt protons and neutrons into a nearly perfect liquid of quarks and gluons.'],
    checks: [
      { p: 'What is R = σ(hadrons)/σ(μμ) for u, d and s quarks with three colours? Two decimals.', hint: r`$3\sum Q_q^2$.`, num: 2, tol: 0.01, why: '3 × 6/9 = 2.00.' },
      { p: 'What is R with u, d, s, c and b quarks? Three decimals.', hint: r`$3(2\times\tfrac49+3\times\tfrac19)$.`, num: 3.667, tol: 0.001, why: '3 × 11/9 = 11/3 ≈ 3.667.' },
    ],
    qs: [
      nq('application', 'Using one-loop running with α_s(M_Z) = 0.118, M_Z = 91.188 GeV and b₀ = 23/3, what is α_s at 10 GeV? Three decimals.', 0.173, 0.001, r`$\ln(100/8315.3)=-4.421$; $0.118/(1-0.3183)\approx0.173$.`, 'Asymptotic freedom'),
      nq('application', 'How many gluons are there for three colours?', 8, 0, r`$3^2-1=8$.`, 'Gluon'),
      nq('application', 'With a string tension of 0.9 GeV/fm, how much energy, in GeV, is stored between quarks 2.0 fm apart? One decimal.', 1.8, 0.1, r`$0.9\times2.0=1.8$ GeV.`, 'Confinement'),
      mc('concept', 'Why does the strong coupling weaken at high energy while the electromagnetic one strengthens?', [
        ['Gluons carry colour and self-interact, which anti-screens the colour charge', 'Correct.'],
        ['Quarks are heavier than electrons', 'Running depends on the field theory, not the mass.'],
        ['Photons carry charge', 'Photons are neutral.'],
        ['There are more quarks than leptons', 'The sign comes from gluon self-interaction.'],
      ], 'b₀ = 11 − 2n_f/3 is positive for up to 16 flavours.', 'Asymptotic freedom'),
      mc('transfer', 'Just above the charm threshold, by how much should R rise?', [
        ['By 3 × (2/3)² = 4/3', 'Correct.'],
        ['By 1', 'Multiply the charge squared by three colours.'],
        ['By 4/9', 'Include the three colours.'],
        ['It should not change', 'A new quark adds to R.'],
      ], 'Each new flavour adds N_c Q².', 'Colour'),
      mc('interpretation', 'High-energy collisions produce narrow sprays of hadrons instead of free quarks. What does this show?', [
        ['Quarks are confined; their energy turns into new quark pairs that form jets', 'Correct.'],
        ['Quarks do not exist', 'Jets point back to quarks and gluons.'],
        ['The strong force is weak at long distance', 'It grows with distance.'],
        ['Jets are made by photons', 'They come from quarks and gluons.'],
      ], 'Confinement turns coloured partons into jets.', 'Jet'),
    ],
  },
  {
    id: 'np-u6-6-2',
    title: 'Electroweak Theory',
    core: r`**Fermi’s theory.** Low-energy weak decays look like a contact interaction of strength $G_F=1.1664\times10^{-5}$ GeV⁻². For the muon it predicts
$$\Gamma=\frac{G_F^2m_\mu^5}{192\pi^3},\qquad \tau_\mu=\frac{\hbar}{\Gamma}\approx2.19\ \mu\text{s},$$
matching the measured 2.197 μs. The $m^5$ law also predicts the tau lifetime: with its 17.8 % branching to $e\nu\bar\nu$,
$$\tau_\tau\approx\tau_\mu\left(\frac{m_\mu}{m_\tau}\right)^5\times0.178\approx291\ \text{fs},$$
close to the measured 290 fs.

**The W and Z.** Glashow, Weinberg and Salam (1960s) unified the weak and electromagnetic forces.
- Fermi’s constant is the low-energy shadow of W exchange: $G_F/\sqrt2=g^2/8M_W^2$, so the weak coupling is $g\approx0.65$, larger than the electric charge $e\approx0.30$.
- The theory has a **weak mixing angle** $\theta_W$ with $\sin^2\theta_W=1-M_W^2/M_Z^2=0.223$.
- The W (80.4 GeV) and Z (91.2 GeV) were found at CERN in 1983.

**Counting neutrinos.** The Z decays to every fermion pair lighter than itself. Its invisible width, 499.0 MeV measured at LEP, divided by the width per neutrino flavour, 167.2 MeV, gives $2.98\approx3$ light neutrino types.

**The Higgs mechanism.** Gauge symmetry forbids mass terms for the W and Z. A scalar field with a non-zero vacuum value gives them mass and leaves the photon massless. The same field gives fermions their masses. Its particle, the **Higgs boson**, was found in 2012 at 125 GeV.

**Parity violation.** The weak force acts only on left-handed fermions and right-handed antifermions, as Wu’s cobalt-60 experiment showed in 1957.`,
    terms: [
      ['Fermi constant', 'G_F = 1.1664 × 10⁻⁵ GeV⁻², the strength of low-energy weak interactions.'],
      ['W and Z bosons', 'The massive carriers of the weak force, 80.4 and 91.2 GeV.'],
      ['Weak mixing angle', 'θ_W, with sin²θ_W = 1 − M_W²/M_Z² ≈ 0.223.'],
      ['Higgs boson', 'The 125 GeV particle of the field that gives the W, Z and fermions mass.'],
      ['Parity violation', 'The weak force’s preference for left-handed particles.'],
    ],
    math: [
      [r`\Gamma_\mu=\frac{G_F^2m_\mu^5}{192\pi^3}`, 'Muon decay rate (natural units).'],
      [r`\sin^2\theta_W=1-\frac{M_W^2}{M_Z^2},\quad \frac{G_F}{\sqrt2}=\frac{g^2}{8M_W^2}`, 'Electroweak relations.'],
    ],
    example: {
      title: 'The muon’s lifetime from scratch',
      q: r`Compute $\tau_\mu$ from $G_F$ and $m_\mu=0.10566$ GeV.`,
      a: r`$\Gamma=(1.1664\times10^{-5})^2(0.10566)^5/(192\pi^3)\approx3.01\times10^{-19}$ GeV, so $\tau=6.582\times10^{-25}\ \text{GeV s}/\Gamma\approx2.19$ μs.`,
    },
    pitfall: ['“The Higgs boson gives all mass to matter.”', 'It gives quarks and leptons their masses, but most of a proton’s mass comes from the energy of confined quarks and gluons.'],
    extension: ['Neutrino oscillations', 'Neutrinos change flavour as they travel, so they have small masses; the original Standard Model set them to zero.'],
    checks: [
      { p: 'What is sin²θ_W = 1 − (M_W/M_Z)² with M_W = 80.379 and M_Z = 91.188 GeV? Three decimals.', hint: r`$1-(80.379/91.188)^2$.`, num: 0.223, tol: 0.001, why: '1 − 0.7770 ≈ 0.223.' },
      { p: 'What muon lifetime, in μs, does Fermi theory give with G_F = 1.1664 × 10⁻⁵ GeV⁻² and m_μ = 0.10566 GeV? Two decimals.', hint: r`$\tau=\hbar\,192\pi^3/(G_F^2m_\mu^5)$, $\hbar=6.582\times10^{-25}$ GeV s.`, num: 2.19, tol: 0.01, why: '≈ 2.187 μs.' },
    ],
    qs: [
      nq('application', 'Estimate the tau lifetime, in fs, as τ_μ (m_μ/m_τ)⁵ × 0.1782 with τ_μ = 2.197 μs, m_μ = 105.658 and m_τ = 1776.86 MeV. Nearest whole number.', 291, 1, r`$2.197\times10^{-6}\times(0.05946)^5\times0.1782\approx2.91\times10^{-13}$ s.`, 'Fermi constant'),
      nq('application', 'The Z’s invisible width is 499.0 MeV and the width per neutrino flavour 167.2 MeV. How many neutrino flavours does that imply? Two decimals.', 2.98, 0.01, r`$499.0/167.2\approx2.98$.`, 'W and Z bosons'),
      nq('application', 'What weak coupling g follows from G_F/√2 = g²/8M_W² with M_W = 80.379 GeV? Three decimals.', 0.653, 0.001, r`$g=\sqrt{8M_W^2G_F/\sqrt2}\approx0.653$.`, 'Weak mixing angle'),
      mc('concept', 'Why is the weak interaction feeble at low energies though g is larger than e?', [
        ['The heavy W suppresses exchange at low momentum transfer, giving G_F ∝ g²/M_W²', 'Correct.'],
        ['g is much smaller than e', 'g ≈ 0.65 and e ≈ 0.30.'],
        ['The W is massless', 'It has 80.4 GeV.'],
        ['Weak charges are rare', 'All fermions carry weak charge.'],
      ], 'At low energy the propagator gives 1/M_W².', 'W and Z bosons'),
      mc('transfer', 'A particle five times heavier than the muon decays weakly in the same way. How does its lifetime compare?', [
        ['About 5⁵ = 3125 times shorter', 'Correct.'],
        ['5 times shorter', 'The rate grows as m⁵.'],
        ['25 times shorter', 'The power is 5, not 2.'],
        ['The same', 'Heavier particles decay faster.'],
      ], 'Γ ∝ G_F² m⁵.', 'Fermi constant'),
      mc('interpretation', 'LEP measured the Z width and found room for 2.98 light neutrinos. What did that conclude?', [
        ['There are exactly three generations of light neutrinos', 'Correct.'],
        ['There are about two neutrino types', 'The value is close to 3.'],
        ['Neutrinos are massless', 'The width counts flavours, not masses.'],
        ['The Z decays mostly to neutrinos', 'Hadrons dominate its decays.'],
      ], 'Each light neutrino adds 167 MeV to the invisible width.', 'W and Z bosons'),
    ],
  },
];

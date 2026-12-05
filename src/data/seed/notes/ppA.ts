import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Particle Physics Units 1–3: relativistic kinematics, quarks and hadrons,
 * and electroweak theory. Natural units (c = 1) unless stated; masses
 * from the Particle Data Group 2024 tables, rounded as quoted.
 */
export const ppA: NoteSpec[] = [
  {
    id: 'pp-u1-1-1',
    title: 'Four-Vectors and Invariant Mass',
    core: r`**Four-momentum.** A particle of energy $E$ and momentum $\mathbf p$ carries $p^\mu=(E,\mathbf p)$. Its square is the same in every frame:
$$p^2=E^2-|\mathbf p|^2=m^2.$$
In natural units ($c=1$) energies, momenta and masses are all measured in GeV.

**Lorentz factors.** For a particle of mass $m$:
- $\gamma=E/m$ and $\beta=|\mathbf p|/E$, so $\beta\gamma=|\mathbf p|/m$.
- A 1 TeV proton ($m=0.938$ GeV) has $\gamma\approx1066$.
- A pion with $p=1$ GeV ($m=0.1396$ GeV) has $\beta\approx0.990$.

**Decay length.** A particle with proper lifetime $\tau$ travels on average
$$L=\beta\gamma\,c\tau$$
before decaying. A muon has $c\tau=658.6$ m; at 10 GeV, $\beta\gamma\approx94.6$, so it flies about 62 km. This is why cosmic-ray muons reach the ground.

**Invariant mass.** For a set of particles, $M^2=(\sum E)^2-|\sum\mathbf p|^2$ is the mass of whatever decayed into them. For two massless particles with energies $E_1,E_2$ and opening angle $\theta$,
$$M^2=2E_1E_2(1-\cos\theta).$$
- Two 1 GeV photons at $90^\circ$ have $M=\sqrt2\approx1.414$ GeV.
- Two 100 GeV photons need about $77.4^\circ$ between them to make 125 GeV, the Higgs mass.

**Why it matters.** A peak in the invariant-mass distribution is how every short-lived particle, from the $\rho$ to the Higgs, is found.`,
    terms: [
      ['Four-momentum', 'The vector (E, p) of a particle; its square is m² in every frame.'],
      ['Invariant mass', 'M² = (ΣE)² − |Σp|², the same in every frame; for decay products, the parent’s mass.'],
      ['Lorentz factor', 'γ = E/m, the time-dilation factor of a moving particle.'],
      ['Decay length', 'The mean distance βγcτ a particle travels before decaying.'],
      ['Natural units', 'Units with c = 1, so energy, momentum and mass share the unit GeV.'],
    ],
    math: [
      [r`p^\mu p_\mu=E^2-|\mathbf p|^2=m^2`, 'Mass-shell condition.'],
      [r`\gamma=E/m,\quad\beta\gamma=|\mathbf p|/m`, 'Lorentz factors from energy and momentum.'],
      [r`M^2=2E_1E_2(1-\cos\theta)`, 'Invariant mass of two massless particles.'],
    ],
    example: {
      title: 'A muon’s flight',
      q: r`A muon of energy 10 GeV is made high in the atmosphere. How far does it travel on average before decaying? ($m_\mu=0.10566$ GeV, $c\tau=658.6$ m.)`,
      a: r`$\beta\gamma=\sqrt{E^2-m^2}/m\approx94.64$, so $L=94.64\times658.6\ \mathrm m\approx62.3$ km.`,
    },
    pitfall: ['“The invariant mass of two photons is zero, because each photon is massless.”', 'Mass is not additive: two massless particles moving apart have M² = 2E₁E₂(1 − cos θ), which is zero only when they move together.'],
    extension: ['Rapidity', 'Along the beam, y = ½ ln((E + p_z)/(E − p_z)) simply adds under boosts, which is why collider physicists use it instead of velocity.'],
    checks: [
      { p: 'What is the Lorentz factor γ of a 1 TeV proton (m = 0.938272 GeV)? One decimal.', hint: r`$\gamma=E/m$.`, num: 1065.8, tol: 0.1, why: '1000/0.938272 ≈ 1065.8.' },
      { p: 'Two 1 GeV photons fly apart at 90°. What is their invariant mass in GeV? Three decimals.', hint: r`$M^2=2E_1E_2(1-\cos\theta)$.`, num: 1.414, tol: 0.001, why: 'M² = 2 × 1 × 1 × 1 = 2.' },
    ],
    qs: [
      nq('application', 'A charged pion (m = 0.13957 GeV) has momentum 1 GeV. What is its speed β? Four decimals.', 0.9904, 0.0001, r`$\beta=p/E=1/\sqrt{1+0.13957^2}\approx0.9904$.`, 'Four-momentum'),
      nq('application', 'A muon of energy 10 GeV (m = 0.10566 GeV, cτ = 658.6 m): what is its mean decay length in km? Two decimals.', 62.34, 0.05, r`$\beta\gamma=\sqrt{100-0.10566^2}/0.10566\approx94.64$; $L=94.64\times0.6586$ km.`, 'Decay length'),
      nq('application', 'Two 1 GeV photons fly apart at 60°. What is their invariant mass in GeV? One decimal.', 1, 0.005, r`$M^2=2(1-\cos60^\circ)=1$.`, 'Invariant mass'),
      mc('concept', 'Why do experiments reconstruct the invariant mass of decay products rather than their total energy?', [
        ['It is the same in every frame and equals the parent’s mass', 'Correct.'],
        ['It is always larger than the total energy', 'M ≤ ΣE always.'],
        ['Total energy cannot be measured', 'Calorimeters measure it; it just depends on the frame.'],
        ['It ignores the momenta', 'It uses them: M² = (ΣE)² − |Σp|².'],
      ], 'A parent of any momentum gives the same M, so a peak builds up at its mass.', 'Invariant mass'),
      mc('transfer', 'A particle with cτ = 0.5 mm is made with βγ = 20. Where does it decay?', [
        ['About 1 cm from the collision point, so a displaced vertex can be seen', 'Correct: 20 × 0.5 mm = 10 mm.'],
        ['At the collision point, since 0.5 mm is tiny', 'Time dilation stretches it twentyfold.'],
        ['Outside the detector', '1 cm is well inside.'],
        ['Its decay length cannot be estimated', 'L = βγcτ.'],
      ], 'Decay length scales with βγ; B mesons are tagged this way.', 'Decay length'),
      mc('interpretation', 'A diphoton mass histogram shows a narrow bump at 125 GeV on a smooth falling background. What does it suggest?', [
        ['A particle of mass about 125 GeV decaying to two photons', 'Correct: this is how the Higgs was seen.'],
        ['Photons of 125 GeV each', 'The bump is in the pair mass, not each energy.'],
        ['A detector fault at 125 GeV', 'A fault would not single out one pair mass.'],
        ['That photons have mass', 'Massless photons can still have a pair mass.'],
      ], 'Background is spread out; a resonance piles up at one mass.', 'Invariant mass'),
    ],
  },
  {
    id: 'pp-u1-1-2',
    title: 'Decays, Thresholds and Collisions',
    core: r`**Two-body decays.** When a particle of mass $M$ decays at rest into masses $m_1$ and $m_2$, both daughters have the same momentum
$$p^*=\frac{\sqrt{[M^2-(m_1+m_2)^2][M^2-(m_1-m_2)^2]}}{2M}.$$
- $K^+\to\mu^+\nu_\mu$: with a massless neutrino, $p^*=(M^2-m^2)/2M\approx235.5$ MeV.
- $\Lambda\to p\pi^-$ releases only 38 MeV of kinetic energy, so $p^*\approx100.6$ MeV.
- A decay is allowed by energy only if $M>m_1+m_2+\dots$.

**The centre-of-mass energy** $\sqrt s$ is the invariant mass of the colliding pair and caps what can be made.
- Two equal beams of energy $E$: $\sqrt s=2E$.
- A beam of energy $E$ on a proton at rest: $s=2m_p^2+2m_pE$, so $\sqrt s$ grows only like $\sqrt E$. A 400 GeV beam gives $\sqrt s\approx27.4$ GeV, and $\sqrt s=10$ GeV needs about 52 GeV.

**Thresholds.** The smallest $\sqrt s$ that makes a final state of total mass $\sum m$ is $\sum m$. For $pp\to ppp\bar p$ on a fixed target, $(4m_p)^2=2m_p^2+2m_pE$ gives a beam energy $E=7m_p\approx6.57$ GeV. This is why the antiproton was first made at the 6 GeV Bevatron.

**Why colliders.** Colliding beams spend all their energy on $\sqrt s$; a fixed target wastes most of it on moving the centre of mass.`,
    terms: [
      ['Two-body decay', 'A decay into two particles, whose momentum in the parent frame is fixed by the three masses.'],
      ['Centre-of-mass energy', '√s, the invariant mass of the colliding system.'],
      ['Threshold energy', 'The smallest beam energy that can make a given final state.'],
      ['Fixed-target experiment', 'A beam striking stationary nuclei; √s grows like the square root of the beam energy.'],
      ['Q value', 'The kinetic energy released in a decay: the parent mass minus the daughter masses.'],
    ],
    math: [
      [r`p^*=\frac{\sqrt{[M^2-(m_1+m_2)^2][M^2-(m_1-m_2)^2]}}{2M}`, 'Two-body decay momentum.'],
      [r`s=m_1^2+m_2^2+2m_2E_1`, 'Beam of energy E₁ on a target of mass m₂ at rest.'],
      [r`\sqrt{s}\ \ge\ \textstyle\sum m_f`, 'Threshold for a final state.'],
    ],
    example: {
      title: 'Making antiprotons',
      q: r`What total beam energy makes $pp\to ppp\bar p$ on a proton at rest?`,
      a: r`At threshold $s=(4m_p)^2=2m_p^2+2m_pE$, so $E=7m_p\approx6.57$ GeV, a kinetic energy of $6m_p\approx5.63$ GeV.`,
    },
    pitfall: ['“A 400 GeV proton beam on a fixed target has 400 GeV available to make new particles.”', 'Only √s ≈ 27 GeV is available; the rest moves the centre of mass.'],
    extension: ['Dalitz plots', 'A three-body decay has two independent invariant masses; plotting one squared against the other shows resonances as bands.'],
    checks: [
      { p: 'What momentum (MeV) does the muon carry in K⁺ → μ⁺ν at rest? m_K = 493.677 MeV, m_μ = 105.658 MeV. One decimal.', hint: r`$p^*=(M^2-m^2)/2M$.`, num: 235.5, tol: 0.1, why: '(493.677² − 105.658²)/(2 × 493.677) ≈ 235.5 MeV.' },
      { p: 'What is √s (GeV) for a 400 GeV proton beam on a proton at rest (m_p = 0.938272 GeV)? Two decimals.', hint: r`$s=2m_p^2+2m_pE$.`, num: 27.43, tol: 0.01, why: '√(2 × 0.8804 + 750.6) ≈ 27.43 GeV.' },
    ],
    qs: [
      nq('application', 'What total beam energy (GeV) produces pp → ppp p̄ on a proton at rest (m_p = 0.938272 GeV)? Three decimals.', 6.568, 0.001, r`$E=7m_p\approx6.568$ GeV.`, 'Threshold energy'),
      nq('application', 'In Λ → pπ⁻ at rest (m_Λ = 1115.683, m_p = 938.272, m_π = 139.570 MeV), what is the proton momentum in MeV? Two decimals.', 100.58, 0.02, r`$p^*=\sqrt{[M^2-(m_1+m_2)^2][M^2-(m_1-m_2)^2]}/2M\approx100.58$ MeV.`, 'Two-body decay'),
      nq('application', 'What beam energy (GeV) on a proton at rest gives √s = 10 GeV? Two decimals.', 52.35, 0.01, r`$E=(s-2m_p^2)/2m_p=(100-1.7607)/1.8765$.`, 'Fixed-target experiment'),
      mc('concept', 'Why are the daughters of a two-body decay at rest monoenergetic, while those of a three-body decay are not?', [
        ['Two-body momentum is fixed by conservation; three bodies can share it in many ways', 'Correct.'],
        ['Three-body decays violate energy conservation', 'They conserve it; the sharing is not unique.'],
        ['Only two-body decays conserve momentum', 'All decays do.'],
        ['Neutrinos are always present in three-body decays', 'Not always, and irrelevant to the counting.'],
      ], 'This is how Pauli inferred the neutrino from the continuous beta spectrum.', 'Two-body decay'),
      mc('transfer', 'A new heavy particle of mass 2 TeV must be pair-produced. Which machine can make it?', [
        ['A 13.6 TeV proton collider, with √s well above 4 TeV', 'Correct, if the partons carry enough of it.'],
        ['A 4 TeV proton beam on a fixed target', '√s would be only about 87 GeV.'],
        ['A 250 GeV electron–positron collider', '√s = 250 GeV is far below 4 TeV.'],
        ['Any machine, given enough luminosity', 'Below threshold the rate is zero.'],
      ], 'Pair production needs √s ≥ 2M.', 'Centre-of-mass energy'),
      mc('interpretation', 'A search sees no events of a hypothetical decay X → Y Z with m_X < m_Y + m_Z. What should you conclude?', [
        ['Nothing about the dynamics: the decay is forbidden by energy', 'Correct.'],
        ['The coupling of X to Y Z must be tiny', 'Kinematics forbids it whatever the coupling.'],
        ['X is stable', 'It may decay in other channels.'],
        ['The detector missed the events', 'There are no events to miss.'],
      ], 'Check kinematics before reading a null result as physics.', 'Q value'),
    ],
  },
  {
    id: 'pp-u2-2-1',
    title: 'The Quark Model and Hadron Multiplets',
    core: r`**Quarks.** Hadrons are built from quarks with fractional charge:
- up, charm and top carry $+\tfrac23e$;
- down, strange and bottom carry $-\tfrac13e$;
- antiquarks carry the opposite charges.

**Two families of hadrons.**
- Mesons are quark–antiquark pairs: $\pi^+=u\bar d$, $K^+=u\bar s$, $K^-=s\bar u$.
- Baryons are three quarks: $p=uud$, $n=udd$, $\Lambda=uds$, $\Omega^-=sss$.
- Each strange quark carries strangeness $S=-1$, so $\Xi^-=dss$ has $S=-2$.

**Multiplets.** With $u$, $d$ and $s$ the three-quark flavour states number $3^3=27$, which split into
$$3\otimes3\otimes3=10\oplus8\oplus8\oplus1.$$
The spin-$\tfrac32$ decuplet holds the $\Delta$, $\Sigma^*$, $\Xi^*$ and $\Omega^-$.

**The Ω⁻ prediction.** Masses in the decuplet rise by roughly equal steps as $u$ or $d$ is replaced by $s$: $\Delta$ 1232, $\Sigma^*$ 1385 and $\Xi^*$ 1533 MeV. The average step of 150.5 MeV predicted a fourth member near 1683 MeV with $S=-3$. The $\Omega^-$ was found in 1964 at 1672 MeV.

**Magnetic moments.** With spin–flavour wave functions, the quark model gives $\mu_p/\mu_n=-3/2$. The measured ratio is $-1.46$.

**Colour.** The $\Delta^{++}=uuu$ with spins aligned would break the Pauli principle unless quarks carry a further charge with three values. That charge is colour (Unit 4).`,
    terms: [
      ['Quark model', 'Mesons are quark–antiquark pairs and baryons are three quarks.'],
      ['Meson', 'A hadron made of a quark and an antiquark, with integer spin.'],
      ['Baryon', 'A hadron made of three quarks, with half-integer spin.'],
      ['Strangeness', 'S = −(number of s quarks − number of s̄ antiquarks).'],
      ['Baryon decuplet', 'The ten spin-3/2 baryons made of u, d and s quarks.'],
    ],
    math: [
      [r`Q=\textstyle\sum_q Q_q,\quad Q_u=+\tfrac23,\ Q_d=Q_s=-\tfrac13`, 'Charge from quark content.'],
      [r`3\otimes3\otimes3=10\oplus8\oplus8\oplus1`, 'Three-quark flavour multiplets.'],
      [r`\mu_p/\mu_n=-3/2`, 'Quark-model magnetic-moment ratio.'],
    ],
    example: {
      title: 'Predicting the Ω⁻',
      q: r`Using $\Delta$ 1232, $\Sigma^*$ 1385 and $\Xi^*$ 1533 MeV, predict the mass of the next decuplet member.`,
      a: r`The steps are 153 and 148 MeV, averaging 150.5, so $m\approx1533+150.5=1683.5$ MeV; the $\Omega^-$ is at 1672 MeV.`,
    },
    pitfall: ['“The proton’s mass is the sum of its three quark masses.”', 'The u and d masses are a few MeV; almost all of the 938 MeV is the energy of gluons and quark motion.'],
    extension: ['Heavy quarks', 'Adding charm turns the flavour symmetry into SU(4), badly broken because the c quark is heavy; mesons such as the J/ψ = cc̄ are better described as bound states in a potential.'],
    checks: [
      { p: 'How many baryons are in the spin-3/2 decuplet?', hint: r`It is the 10 of $3\otimes3\otimes3$.`, num: 10, tol: 0, why: 'Δ (4), Σ* (3), Ξ* (2) and Ω⁻ (1).' },
      { p: 'Using Δ 1232, Σ* 1385 and Ξ* 1533 MeV and the average step, predict the Ω⁻ mass in MeV. One decimal.', hint: 'Average the two steps and add it to 1533.', num: 1683.5, tol: 0.1, why: '1533 + (153 + 148)/2 = 1683.5.' },
    ],
    qs: [
      nq('application', 'How many flavour states do three quarks drawn from u, d and s have?', 27, 0, r`$3^3=27=10+8+8+1$.`, 'Quark model'),
      nq('application', 'What ratio μ_p/μ_n does the quark model predict? One decimal.', -1.5, 0.005, r`$\mu_p=\tfrac43\mu_u-\tfrac13\mu_d$ and $\mu_n=\tfrac43\mu_d-\tfrac13\mu_u$ with $\mu_u=-2\mu_d$ give $-3/2$.`, 'Baryon'),
      nq('application', 'What is the strangeness of the Ξ⁻ = dss baryon?', -2, 0, r`Each $s$ quark contributes $-1$.`, 'Strangeness'),
      mc('concept', 'Why did the Ω⁻ discovery matter so much for the quark model?', [
        ['Its mass and strangeness were predicted before it was found', 'Correct.'],
        ['It was the first hadron with charge −1', 'The π⁻ was known long before.'],
        ['It showed that quarks can be isolated', 'No free quark has ever been seen.'],
        ['It has no strange quarks', 'It has three.'],
      ], 'A filled-in pattern with a predicted mass made the SU(3) scheme convincing.', 'Baryon decuplet'),
      mc('transfer', 'A baryon is made of c, c and d quarks. What is its charge?', [
        ['The charge is +1', 'Correct: 2/3 + 2/3 − 1/3 = 1.'],
        ['The charge is +2', 'That needs ccu.'],
        ['The charge is 0', 'That would be cdd.'],
        ['The charge is −1', 'No combination with two c quarks gives −1.'],
      ], 'Add the quark charges.', 'Quark model'),
      mc('interpretation', 'The quark model predicts μ_p/μ_n = −1.5 and experiment gives −1.46. What does this tell you?', [
        ['Constituent quarks capture most of the physics, with small corrections', 'Correct.'],
        ['The quark model is wrong', 'A 3 % agreement from a simple model is a success.'],
        ['Neutrons have no magnetic moment', 'They do, about −1.91 nuclear magnetons.'],
        ['The proton has four quarks', 'Nothing here suggests that.'],
      ], 'Simple models earn trust by getting ratios like this nearly right.', 'Baryon'),
    ],
  },
  {
    id: 'pp-u2-2-2',
    title: 'Conservation Laws and Selection Rules',
    core: r`**Absolutely conserved.** Every reaction ever seen conserves:
- energy, momentum and angular momentum;
- electric charge;
- baryon number $B$ (quarks $+\tfrac13$, antiquarks $-\tfrac13$);
- lepton number, separately for each family $L_e$, $L_\mu$, $L_\tau$ in charged-lepton processes. Neutrino oscillations are the only known exception (Unit 6).

**Conserved by some forces only.**
- Strong and electromagnetic interactions conserve strangeness, charm and bottomness; weak interactions can change them by one unit.
- Strong interactions also conserve isospin; electromagnetism does not.

**Reading a reaction.**
- $K^-p\to\Omega^-K^+X$: strangeness $-1=-3+1+S_X$ gives $S_X=+1$, and charge gives $Q_X=0$, so $X=K^0$.
- $\mu^-\to e^-\gamma$ conserves charge and energy but breaks $L_\mu$ and $L_e$; it has never been seen, with a branching ratio below about $10^{-12}$.
- $p\to e^+\pi^0$ breaks baryon number.

**Testing baryon number.** Grand unified theories predict proton decay. A 50 kt water detector holds about $1.67\times10^{34}$ protons (ten per molecule), so a lifetime of $10^{34}$ years would give about 1.7 decays per year. Super-Kamiokande sees none, so the $e^+\pi^0$ lifetime exceeds $2.4\times10^{34}$ years.

**Selection rules** also predict rates. A process allowed only by a weaker force is slower: strong decays last about $10^{-23}$ s, electromagnetic ones about $10^{-19}$ s and weak ones $10^{-13}$ s or more.`,
    terms: [
      ['Baryon number', 'B = (quarks − antiquarks)/3; conserved in every observed reaction.'],
      ['Lepton number', 'Electron, muon and tau numbers, each conserved in every observed charged-lepton process.'],
      ['Selection rule', 'A rule, from a conservation law, that forbids or suppresses a process.'],
      ['Isospin', 'A symmetry between u and d quarks, respected by the strong force.'],
      ['Proton decay', 'A hypothetical baryon-number-violating decay, such as p → e⁺π⁰.'],
    ],
    math: [
      [r`\Delta Q=\Delta B=\Delta L_e=\Delta L_\mu=\Delta L_\tau=0`, 'Conserved in all observed reactions (oscillations aside).'],
      [r`|\Delta S|\le1\ \text{(weak)},\quad\Delta S=0\ \text{(strong, EM)}`, 'Strangeness rules.'],
      [r`R=N_p/\tau`, 'Expected decays per year for N_p protons.'],
    ],
    example: {
      title: 'Finding the missing particle',
      q: r`In $K^-p\to\Omega^-K^+X$, what are the charge and strangeness of $X$?`,
      a: r`Charge: $-1+1=-1+1+Q_X$ gives $Q_X=0$. Strangeness: $-1=-3+1+S_X$ gives $S_X=+1$. So $X$ is the $K^0=d\bar s$.`,
    },
    pitfall: ['“A reaction that conserves charge and energy will happen.”', 'It must conserve baryon and lepton numbers too, and strangeness if no weak interaction is involved.'],
    extension: ['Why baryon number may not be exact', 'The universe has far more matter than antimatter, which needs baryon number violation at some time (one of Sakharov’s conditions).'],
    checks: [
      { p: 'How many protons are in 50 kt of water? Give the answer in units of 10³⁴, three decimals.', hint: 'Water is 18.015 g/mol, with ten protons per molecule.', num: 1.671, tol: 0.002, why: '5 × 10¹⁰ g / 18.015 × 6.022 × 10²³ × 10 ≈ 1.671 × 10³⁴.' },
      { p: 'In K⁻p → Ω⁻K⁺X, what is the strangeness of X?', hint: 'Total strangeness is conserved in a strong reaction.', num: 1, tol: 0, why: '−1 = −3 + 1 + S_X.' },
    ],
    qs: [
      nq('application', 'What mass of water (kt) contains 10³⁵ protons? One decimal.', 299.1, 0.2, r`$10^{35}/(10\times6.022\times10^{23})\times18.015$ g $\approx2.991\times10^{11}$ g.`, 'Proton decay'),
      nq('application', 'If the proton lifetime were 2.4 × 10³⁴ years, how many decays per year would 50 kt of water show? Two decimals.', 0.7, 0.01, r`$1.671\times10^{34}/2.4\times10^{34}\approx0.70$.`, 'Proton decay'),
      nq('application', 'What is the baryon number of an anti-deuteron (p̄n̄)?', -2, 0, r`Each antinucleon has $B=-1$.`, 'Baryon number'),
      mc('concept', 'Why is μ⁻ → e⁻γ forbidden in the Standard Model with massless neutrinos?', [
        ['It breaks electron and muon number separately', 'Correct.'],
        ['It breaks charge conservation', 'Charge is −1 on both sides.'],
        ['It breaks energy conservation', 'The muon is heavier than the electron.'],
        ['It breaks baryon number', 'No baryons are involved.'],
      ], 'Lepton family numbers forbid it; neutrino masses allow it only at about 10⁻⁵⁴.', 'Lepton number'),
      mc('transfer', 'The Σ⁰ decays to Λγ in about 10⁻¹⁹ s, while the Σ⁺ decays to pπ⁰ in about 10⁻¹⁰ s. Why?', [
        ['Σ⁰ → Λγ conserves strangeness and is electromagnetic; Σ⁺ must change strangeness weakly', 'Correct.'],
        ['The Σ⁰ is much heavier', 'They differ by only 3 MeV.'],
        ['Photons are emitted faster than pions', 'The force involved sets the time, not the particle.'],
        ['The Σ⁺ is stable', 'It decays, but weakly.'],
      ], 'Strangeness change forces the weak interaction and a long lifetime.', 'Selection rule'),
      mc('interpretation', 'A large detector runs for years and sees no proton decay. What is the right conclusion?', [
        ['A lower limit on the proton lifetime in the channels searched', 'Correct.'],
        ['Protons are proven to be absolutely stable', 'A null result only sets a limit.'],
        ['Grand unification is ruled out', 'Only models predicting shorter lifetimes are.'],
        ['The detector is too small to say anything', 'With 10³⁴ protons the limit is very strong.'],
      ], 'No events constrain τ/B from below, given the exposure and efficiency.', 'Proton decay'),
    ],
  },
  {
    id: 'pp-u3-3-1',
    title: 'Weak Interactions and Parity Violation',
    core: r`**A weak, short-range force.** At low energy the weak interaction acts at a point with strength set by the Fermi constant
$$G_F=1.1664\times10^{-5}\ \mathrm{GeV^{-2}}.$$
It is weak because it is carried by the heavy $W$: $G_F/\sqrt2=g^2/8M_W^2$, so $g=0.652$ and $M_W=80.37$ GeV give $G_F\approx1.163\times10^{-5}$ GeV⁻².

**Muon decay** $\mu^-\to e^-\bar\nu_e\nu_\mu$ is the cleanest weak process:
$$\Gamma_\mu=\frac{G_F^2m_\mu^5}{192\pi^3}.$$
This gives a lifetime of 2.187 μs, against 2.197 μs measured.

**Sargent’s rule.** Because the rate grows like $m^5$, doubling the mass multiplies the rate by 32. The tau ($m=1.777$ GeV) decays to $e\nu\bar\nu$ 17.8 % of the time, so its lifetime is about $0.178\,\tau_\mu(m_\mu/m_\tau)^5\approx2.9\times10^{-13}$ s.

**Parity violation.** In 1957 Wu and colleagues found that electrons from polarised $^{60}$Co nuclei prefer to leave against the nuclear spin. The weak force couples only to left-handed fermions and right-handed antifermions: the V − A structure.

**Helicity suppression.** In $\pi^+\to\ell^+\nu$ the spin-0 pion forces the antilepton into the wrong helicity, with an amplitude proportional to $m_\ell$. So
$$\frac{\Gamma(\pi\to e\nu)}{\Gamma(\pi\to\mu\nu)}=\frac{m_e^2}{m_\mu^2}\left(\frac{m_\pi^2-m_e^2}{m_\pi^2-m_\mu^2}\right)^2\approx1.28\times10^{-4},$$
even though the electron channel has more phase space.`,
    terms: [
      ['Fermi constant', 'G_F = 1.1664 × 10⁻⁵ GeV⁻², the strength of low-energy weak interactions.'],
      ['Parity violation', 'The weak force treats left- and right-handed particles differently.'],
      ['Helicity', 'The spin component along the direction of motion.'],
      ['V − A structure', 'The weak current couples only to left-handed fermions.'],
      ['Sargent’s rule', 'Weak decay rates grow like the fifth power of the energy released.'],
    ],
    math: [
      [r`\Gamma_\mu=\frac{G_F^2m_\mu^5}{192\pi^3}`, 'Muon decay rate.'],
      [r`\frac{G_F}{\sqrt2}=\frac{g^2}{8M_W^2}`, 'Fermi constant from the W.'],
      [r`R_{e/\mu}=\frac{m_e^2}{m_\mu^2}\left(\frac{m_\pi^2-m_e^2}{m_\pi^2-m_\mu^2}\right)^2`, 'Helicity-suppressed pion decay ratio.'],
    ],
    example: {
      title: 'The muon lifetime',
      q: r`Use $G_F=1.1664\times10^{-5}$ GeV⁻², $m_\mu=0.10566$ GeV and $\hbar=6.582\times10^{-25}$ GeV s to find $\tau_\mu$.`,
      a: r`$\Gamma=G_F^2m_\mu^5/192\pi^3\approx3.01\times10^{-19}$ GeV, so $\tau=\hbar/\Gamma\approx2.187$ μs.`,
    },
    pitfall: ['“π⁺ → e⁺ν should dominate because it releases more energy.”', 'Helicity suppression by m_e² beats the larger phase space; the electron channel is 1.28 × 10⁻⁴ of the muon channel.'],
    extension: ['Universality', 'The same G_F describes muon decay, nuclear β decay (times |V_ud|²) and tau decays, a sign that one W couples to all doublets equally.'],
    checks: [
      { p: 'From Γ = G_F² m_μ⁵/192π³ with G_F = 1.1664 × 10⁻⁵ GeV⁻², m_μ = 0.105658 GeV and ħ = 6.5821 × 10⁻²⁵ GeV s, what is τ_μ in μs? Three decimals.', hint: r`$\tau=\hbar/\Gamma$.`, num: 2.187, tol: 0.001, why: 'Γ ≈ 3.010 × 10⁻¹⁹ GeV gives τ ≈ 2.187 μs.' },
      { p: 'By Sargent’s rule, by what factor does a weak decay rate grow when the energy released doubles?', hint: r`$\Gamma\propto E^5$.`, num: 32, tol: 0, why: '2⁵ = 32.' },
    ],
    qs: [
      nq('application', 'What is Γ(π → eν)/Γ(π → μν) in units of 10⁻⁴? m_e = 0.511, m_μ = 105.658, m_π = 139.570 MeV. Three decimals.', 1.283, 0.002, r`$(m_e/m_\mu)^2[(m_\pi^2-m_e^2)/(m_\pi^2-m_\mu^2)]^2\approx1.283\times10^{-4}$.`, 'Helicity'),
      nq('application', 'Estimate the tau lifetime in units of 10⁻¹³ s from τ_μ = 2.197 μs, m_μ = 0.10566, m_τ = 1.777 GeV and BR(τ → eνν̄) = 0.178. Two decimals.', 2.91, 0.02, r`$\tau_\tau=0.178\times2.197\times10^{-6}\times(0.10566/1.777)^5\approx2.91\times10^{-13}$ s.`, 'Sargent’s rule'),
      nq('application', 'What G_F (units of 10⁻⁵ GeV⁻²) follows from g = 0.652 and M_W = 80.37 GeV? Three decimals.', 1.163, 0.002, r`$G_F=\sqrt2g^2/8M_W^2\approx1.163\times10^{-5}$.`, 'Fermi constant'),
      mc('concept', 'What did the cobalt-60 experiment show?', [
        ['Weak decays distinguish left from right, so parity is not conserved', 'Correct.'],
        ['Cobalt-60 decays by the strong force', 'It is a β decay.'],
        ['Electrons have no spin', 'Their correlation with nuclear spin is the effect.'],
        ['Charge is not conserved in β decay', 'It is.'],
      ], 'A mirror image of the experiment would show electrons going the other way, which nature does not.', 'Parity violation'),
      mc('transfer', 'A new heavy lepton decays only weakly, like the muon, and is 10 times heavier. Roughly how much shorter is its lifetime (same branching)?', [
        ['About 10⁵ times shorter', 'Correct: Γ ∝ m⁵.'],
        ['About 10 times shorter', 'The rate grows faster than linearly.'],
        ['About 100 times shorter', 'That would be m², not m⁵.'],
        ['The same lifetime', 'More energy released means faster decay.'],
      ], 'Sargent’s rule: lifetime ∝ m⁻⁵.', 'Sargent’s rule'),
      mc('interpretation', 'The measured ratio Γ(π → eν)/Γ(π → μν) agrees with 1.28 × 10⁻⁴ to better than 0.3 %. What does it support?', [
        ['The V − A coupling and lepton universality', 'Correct.'],
        ['That electrons are heavier than muons', 'The suppression goes like m_e².'],
        ['That pions are made of leptons', 'They are quark–antiquark pairs.'],
        ['That parity is conserved', 'The suppression comes from parity violation.'],
      ], 'The tiny ratio comes straight from left-handed couplings with equal strength for e and μ.', 'V − A structure'),
    ],
  },
  {
    id: 'pp-u3-3-2',
    title: 'W, Z and the Higgs Mechanism',
    core: r`**Electroweak unification.** The $SU(2)\times U(1)$ theory has couplings $g$ and $g'$ related by the weak mixing angle $\tan\theta_W=g'/g$. Its neutral bosons mix into the photon and the $Z$, with
$$M_W=M_Z\cos\theta_W,\qquad e=g\sin\theta_W.$$
With $M_W=80.37$ GeV and $M_Z=91.19$ GeV, $\sin^2\theta_W=1-(M_W/M_Z)^2\approx0.223$.

**The Higgs mechanism.** A complex scalar doublet with a potential shaped like a wine bottle settles at a nonzero vacuum value
$$v=(\sqrt2G_F)^{-1/2}\approx246\ \mathrm{GeV}.$$
- The $W$ and $Z$ absorb three of its four components and become massive: $M_W=gv/2$.
- The fourth is the Higgs boson, found in 2012 at 125 GeV.
- Fermions get masses $m_f=y_fv/\sqrt2$ from Yukawa couplings $y_f$. The top quark (172.6 GeV) has $y_t\approx0.99$, the electron only $3\times10^{-6}$.

**Counting neutrinos.** The $Z$ width is the sum of its partial widths. Each light neutrino adds
$$\Gamma_{\nu\bar\nu}=\frac{G_FM_Z^3}{12\sqrt2\,\pi}\approx166\ \mathrm{MeV}.$$
LEP measured an invisible width of 499 MeV. With the measured 167.2 MeV per neutrino this gives $N_\nu=2.98$: three light neutrinos.

**Higgs couplings.** The Higgs couples to each particle in proportion to its mass. That is why it decays mostly to $b\bar b$, and why it is made at the LHC mainly through a top-quark loop.`,
    terms: [
      ['Weak mixing angle', 'θ_W, with tan θ_W = g′/g and M_W = M_Z cos θ_W.'],
      ['Higgs mechanism', 'Gauge bosons gain mass by absorbing components of a scalar field with a nonzero vacuum value.'],
      ['Vacuum expectation value', 'v ≈ 246 GeV, the value the Higgs field takes everywhere.'],
      ['Yukawa coupling', 'The coupling y_f of a fermion to the Higgs field, with m_f = y_f v/√2.'],
      ['Invisible width', 'The part of the Z width that goes to neutrinos.'],
    ],
    math: [
      [r`M_W=M_Z\cos\theta_W`, 'Tree-level mass relation.'],
      [r`v=(\sqrt2G_F)^{-1/2}`, 'Vacuum value from the Fermi constant.'],
      [r`\Gamma_{\nu\bar\nu}=\frac{G_FM_Z^3}{12\sqrt2\,\pi}`, 'Width of Z to one neutrino flavour.'],
    ],
    example: {
      title: 'How many neutrinos?',
      q: r`The $Z$’s invisible width is 499.0 MeV, and one neutrino flavour gives 167.2 MeV. How many light neutrino flavours are there?`,
      a: r`$N_\nu=499.0/167.2\approx2.98$, so three.`,
    },
    pitfall: ['“The Higgs field gives all mass to everything, including the proton.”', 'It gives the W, Z and fundamental fermions their masses; most of the proton’s mass comes from QCD binding energy.'],
    extension: ['Why 125 GeV matters', 'Without the Higgs, WW scattering amplitudes would grow with energy and break unitarity near 1 TeV; a light Higgs tames them.'],
    checks: [
      { p: 'From M_W = 80.37 GeV and M_Z = 91.1876 GeV, what is sin²θ_W (on-shell)? Four decimals.', hint: r`$1-(M_W/M_Z)^2$.`, num: 0.2232, tol: 0.0001, why: '1 − 0.77681 ≈ 0.2232.' },
      { p: 'What is v = (√2 G_F)^(−1/2) in GeV for G_F = 1.1664 × 10⁻⁵ GeV⁻²? Two decimals.', hint: 'Take √2 × G_F, then the inverse square root.', num: 246.22, tol: 0.02, why: '(1.6496 × 10⁻⁵)^(−1/2) ≈ 246.22 GeV.' },
    ],
    qs: [
      nq('application', 'From an invisible width of 499.0 MeV and 167.2 MeV per neutrino, how many light neutrino flavours are there? Three decimals.', 2.984, 0.002, r`$499.0/167.2\approx2.984$.`, 'Invisible width'),
      nq('application', 'What is the top Yukawa coupling for m_t = 172.6 GeV and v = 246.22 GeV? Three decimals.', 0.991, 0.002, r`$y_t=\sqrt2m_t/v\approx0.991$.`, 'Yukawa coupling'),
      nq('application', 'What is Γ(Z → νν̄) in MeV for G_F = 1.1664 × 10⁻⁵ GeV⁻² and M_Z = 91.1876 GeV? One decimal.', 165.9, 0.2, r`$G_FM_Z^3/(12\sqrt2\pi)\approx0.1659$ GeV at tree level.`, 'Invisible width'),
      mc('concept', 'Why are the W and Z massive while the photon is massless?', [
        ['The Higgs vacuum breaks SU(2) × U(1) down to electromagnetism, which stays unbroken', 'Correct.'],
        ['The W and Z are made of quarks', 'They are elementary gauge bosons.'],
        ['The photon has no charge to couple to the Higgs', 'The point is which symmetry survives the vacuum.'],
        ['Gauge bosons are always massive', 'The photon and gluons are not.'],
      ], 'The combination of generators that leaves v unchanged stays massless: the photon.', 'Higgs mechanism'),
      mc('transfer', 'A hypothetical fourth-generation heavy lepton would couple to the Higgs with y = 0.5. What mass would it have?', [
        ['About 87 GeV', 'Correct: 0.5 × 246/√2 ≈ 87 GeV.'],
        ['About 123 GeV', 'That is y v, without the √2.'],
        ['About 0.5 GeV', 'Mass is y v/√2, not y in GeV.'],
        ['About 246 GeV', 'That is v itself.'],
      ], 'm = y v/√2.', 'Yukawa coupling'),
      mc('interpretation', 'LEP found N_ν = 2.98 ± 0.01 from the Z width. What does it rule out?', [
        ['A fourth neutrino lighter than half the Z mass with standard couplings', 'Correct.'],
        ['Any fourth generation at all', 'A neutrino heavier than 45.6 GeV would not appear in Z decays.'],
        ['Neutrino masses', 'Light masses do not change the count.'],
        ['Sterile neutrinos of any kind', 'Particles that do not couple to the Z are not counted.'],
      ], 'Only neutrinos the Z can decay to are counted.', 'Invisible width'),
    ],
  },
  {
    id: 'pp-u3-3-3',
    title: 'Quark Mixing and CP Violation',
    core: r`**The CKM matrix.** The $W$ couples an up-type quark to a mixture of down-type quarks. The mixtures are rows of the unitary Cabibbo–Kobayashi–Maskawa matrix:
$$\begin{pmatrix}d'\\s'\\b'\end{pmatrix}=\begin{pmatrix}V_{ud}&V_{us}&V_{ub}\\V_{cd}&V_{cs}&V_{cb}\\V_{td}&V_{ts}&V_{tb}\end{pmatrix}\begin{pmatrix}d\\s\\b\end{pmatrix}.$$
Measured magnitudes are about:
- 0.974, 0.225 and 0.0037 along the first row;
- about 0.97 for $V_{cs}$ and 0.041 for $V_{cb}$;
- about 0.999 for $V_{tb}$.

Transitions within a generation are Cabibbo-favoured; others are suppressed by $|V|^2$. For example, $|V_{us}/V_{ud}|^2\approx0.053$ sets the suppression of strangeness-changing decays relative to strangeness-conserving ones.

**Unitarity.** Each row has unit length: $|V_{ud}|=\sqrt{1-|V_{us}|^2-|V_{ub}|^2}\approx0.97435$ for $|V_{us}|=0.2250$ and $|V_{ub}|=0.00369$. Testing this to $10^{-4}$ is a probe of new physics.

**Counting parameters.** An $N\times N$ unitary mixing matrix, after absorbing phases into the quark fields, has
- $N(N-1)/2$ mixing angles;
- $(N-1)(N-2)/2$ complex phases.

So two generations have no phase. Three have one, which is why Kobayashi and Maskawa predicted a third generation to explain CP violation.

**Neutral meson mixing.** $B^0$ and $\bar B^0$ turn into each other through box diagrams with mass difference $\Delta m$. The time-integrated chance to decay as the other flavour is
$$\chi=\frac{x^2}{2(1+x^2)},\qquad x=\Delta m\,\tau.$$
For $B_d$, $\Delta m=0.5065$ ps⁻¹ and $\tau=1.517$ ps give $\chi\approx0.186$.

**CP violation** appears as rate differences between a decay and its CP mirror, first in kaons (1964) and then strongly in $B$ mesons.`,
    terms: [
      ['CKM matrix', 'The unitary 3 × 3 matrix of quark mixing in charged weak currents.'],
      ['Cabibbo angle', 'θ_C ≈ 13°, with sin θ_C ≈ |V_us| ≈ 0.225.'],
      ['CP violation', 'A difference between a process and its mirror image with particles swapped for antiparticles.'],
      ['Meson mixing', 'Oscillation of a neutral meson into its antiparticle through weak box diagrams.'],
      ['Unitarity triangle', 'A triangle in the complex plane from orthogonality of two CKM columns, whose area measures CP violation.'],
    ],
    math: [
      [r`\textstyle\sum_j|V_{ij}|^2=1`, 'Row unitarity.'],
      [r`N_\text{angles}=\tfrac{N(N-1)}2,\quad N_\text{phases}=\tfrac{(N-1)(N-2)}2`, 'Parameters of N-generation mixing.'],
      [r`\chi=\frac{x^2}{2(1+x^2)},\quad x=\Delta m\,\tau`, 'Time-integrated mixing probability.'],
    ],
    example: {
      title: 'Why three generations',
      q: r`How many CP-violating phases does quark mixing have with two, three and four generations?`,
      a: r`$(N-1)(N-2)/2$ gives 0, 1 and 3. Two generations cannot violate CP through mixing; three can.`,
    },
    pitfall: ['“CP violation in the quarks explains the matter–antimatter asymmetry of the universe.”', 'The CKM phase is many orders of magnitude too small; another source is needed.'],
    extension: ['The B factories', 'BaBar and Belle measured sin 2β ≈ 0.70 from B⁰ → J/ψ K_S, the first large CP violation outside kaons.'],
    checks: [
      { p: 'From unitarity with |V_us| = 0.2250 and |V_ub| = 0.00369, what is |V_ud|? Five decimals.', hint: r`$\sqrt{1-|V_{us}|^2-|V_{ub}|^2}$.`, num: 0.97435, tol: 0.00002, why: '√(1 − 0.050625 − 0.0000136) ≈ 0.97435.' },
      { p: 'How many CP-violating phases would a four-generation mixing matrix have?', hint: r`$(N-1)(N-2)/2$.`, num: 3, tol: 0, why: '3 × 2/2 = 3.' },
    ],
    qs: [
      nq('application', 'For B_d with Δm = 0.5065 ps⁻¹ and τ = 1.517 ps, what is the time-integrated mixing probability χ? Four decimals.', 0.1856, 0.0005, r`$x=0.7684$, $\chi=x^2/2(1+x^2)\approx0.1856$.`, 'Meson mixing'),
      nq('application', 'What is |V_us/V_ud|² for |V_us| = 0.2250 and |V_ud| = 0.97435? Four decimals.', 0.0533, 0.0002, r`$(0.2250/0.97435)^2\approx0.0533$.`, 'Cabibbo angle'),
      nq('application', 'How many mixing angles would a four-generation mixing matrix have?', 6, 0, r`$N(N-1)/2=6$.`, 'CKM matrix'),
      mc('concept', 'Why does a 2 × 2 quark mixing matrix allow no CP violation?', [
        ['All of its phases can be absorbed into the quark fields', 'Correct.'],
        ['It is not unitary', 'It is.'],
        ['It has no mixing angle', 'It has one, the Cabibbo angle.'],
        ['Only leptons violate CP', 'CP violation was found in kaons.'],
      ], '(N − 1)(N − 2)/2 = 0 for N = 2.', 'CP violation'),
      mc('transfer', 'Which charm decay is Cabibbo-favoured?', [
        ['D⁰ → K⁻π⁺, with c → s', 'Correct: |V_cs| ≈ 0.97.'],
        ['D⁰ → π⁻π⁺, with c → d', 'This is suppressed by |V_cd|².'],
        ['D⁰ → K⁺π⁻', 'Needs both c → d and u → s: doubly suppressed.'],
        ['D⁰ → μ⁺μ⁻', 'A flavour-changing neutral current, very rare.'],
      ], 'Within-generation transitions have |V| near 1.', 'Cabibbo angle'),
      mc('interpretation', 'A precise measurement finds |V_ud|² + |V_us|² + |V_ub|² = 0.9985 ± 0.0007. What might it mean?', [
        ['A possible tension with unitarity, hinting at new physics or underestimated errors', 'Correct.'],
        ['The CKM matrix is proven non-unitary', 'A 2σ deviation is not proof.'],
        ['The measurements must be wrong', 'They may be right, or not; that is what is tested.'],
        ['There is no third generation', 'The third generation is directly observed.'],
      ], 'Unitarity tests are sensitive to new particles in loops or extra quarks.', 'CKM matrix'),
    ],
  },
];

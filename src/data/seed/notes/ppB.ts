import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Particle Physics Units 4–6: quantum chromodynamics, detectors and
 * experiments, and physics beyond the Standard Model. Natural units
 * (c = 1) unless stated; ħc = 0.1973 GeV fm.
 */
export const ppB: NoteSpec[] = [
  {
    id: 'pp-u4-4-1',
    title: 'Colour and Asymptotic Freedom',
    core: r`**Colour.** Each quark comes in three colours, and hadrons are colour singlets: a baryon has one quark of each colour, a meson a colour–anticolour pair. Gluons carry colour themselves, eight combinations in all, so they interact with each other. Photons do not.

**Counting colours.**
- *The R ratio.* Above a quark’s threshold, $e^+e^-\to$ hadrons goes through $q\bar q$ pairs, so
$$R=\frac{\sigma(e^+e^-\to\text{hadrons})}{\sigma(e^+e^-\to\mu^+\mu^-)}=N_c\sum_qQ_q^2.$$
  With $u$, $d$, $s$ this is $3\times\tfrac69=2$; adding $c$ gives $\tfrac{10}3$, and adding $b$ gives $\tfrac{11}3$. Without colour these would be a third as large, which data rule out.
- *The π⁰ width.* The anomaly gives $\Gamma(\pi^0\to\gamma\gamma)=\dfrac{\alpha^2m_\pi^3}{64\pi^3f_\pi^2}\left(\dfrac{N_c}{3}\right)^2\approx7.76$ eV for $f_\pi=92.2$ MeV, against 7.8 eV measured. With $N_c=1$ it would be nine times smaller.

**Asymptotic freedom.** Gluon self-interactions make the strong coupling shrink at short distance:
$$\alpha_s(Q)=\frac{\alpha_s(M_Z)}{1+b_0\,\alpha_s(M_Z)\ln(Q^2/M_Z^2)},\qquad b_0=\frac{33-2n_f}{12\pi}.$$
With $\alpha_s(M_Z)=0.118$ and five flavours, $\alpha_s$ falls to 0.100 near 318 GeV. Running down, it grows to about 0.26 at 2 GeV in this five-flavour formula; with fewer active flavours and higher orders the measured value there is near 0.30.

**Confinement.** At large distance the potential between a quark and an antiquark grows linearly. A simple model is the Cornell potential
$$V(r)=-\frac43\frac{\alpha_s\hbar c}{r}+kr,\qquad k\approx0.9\ \mathrm{GeV/fm}.$$
With $\alpha_s=0.3$ it is 0.29 GeV at 0.5 fm and crosses zero at 0.30 fm. Pulling quarks apart stores energy in a flux tube until a new $q\bar q$ pair forms, so free quarks are never seen.`,
    terms: [
      ['Colour charge', 'The three-valued charge of QCD carried by quarks and gluons.'],
      ['R ratio', 'σ(e⁺e⁻ → hadrons)/σ(e⁺e⁻ → μ⁺μ⁻) = N_c Σ Q_q².'],
      ['Asymptotic freedom', 'The strong coupling decreases at high momentum transfer.'],
      ['Confinement', 'Colour-charged particles are never found in isolation.'],
      ['Gluon', 'The colour-carrying gauge boson of QCD; there are eight.'],
    ],
    math: [
      [r`R=N_c\sum_qQ_q^2`, 'Hadronic ratio at leading order.'],
      [r`\alpha_s(Q)=\frac{\alpha_s(M_Z)}{1+b_0\alpha_s(M_Z)\ln(Q^2/M_Z^2)}`, 'One-loop running coupling.'],
      [r`V(r)=-\tfrac43\alpha_s\hbar c/r+kr`, 'Cornell potential.'],
    ],
    example: {
      title: 'Counting colours with R',
      q: r`What is $R$ just above the charm threshold, with and without colour?`,
      a: r`With colour, $3(\tfrac49+\tfrac19+\tfrac19+\tfrac49)=\tfrac{10}3\approx3.33$. Without, $\tfrac{10}9\approx1.11$. Data near 4–5 GeV sit close to 3.3 (plus small QCD corrections).`,
    },
    pitfall: ['“The strong force gets stronger the closer quarks are.”', 'The opposite: at short distance α_s is small, which is why perturbative QCD works at colliders.'],
    extension: ['The 2004 Nobel Prize', 'Gross, Wilczek and Politzer showed in 1973 that non-abelian gauge theories, with few enough quark flavours, are asymptotically free.'],
    checks: [
      { p: 'What is R just above the charm threshold, counting u, d, s, c with three colours? Three decimals.', hint: r`$3\sum Q_q^2$.`, num: 3.333, tol: 0.001, why: '3 × 10/9 = 10/3.' },
      { p: 'What is the Cornell potential (GeV) at r = 0.5 fm for α_s = 0.3, k = 0.9 GeV/fm and ħc = 0.1973 GeV fm? Three decimals.', hint: r`$-\tfrac43\alpha_s\hbar c/r+kr$.`, num: 0.292, tol: 0.001, why: '−0.1579 + 0.45 ≈ 0.292 GeV.' },
    ],
    qs: [
      nq('application', 'Predict Γ(π⁰ → γγ) in eV for α = 1/137.036, m_π = 134.977 MeV, f_π = 92.2 MeV and N_c = 3. Two decimals.', 7.76, 0.02, r`$\alpha^2m^3/(64\pi^3f^2)\approx7.76\times10^{-6}$ MeV.`, 'Colour charge'),
      nq('application', 'What is R above the bottom threshold (u, d, s, c, b with colour)? Three decimals.', 3.667, 0.001, r`$3\times\tfrac{11}9=\tfrac{11}3$.`, 'R ratio'),
      nq('application', 'At what r (fm) does the Cornell potential cross zero for α_s = 0.3 and k = 0.9 GeV/fm? Four decimals.', 0.2961, 0.0002, r`$kr^2=\tfrac43\alpha_s\hbar c$ gives $r=\sqrt{0.0789/0.9}$.`, 'Confinement'),
      mc('concept', 'Why does the QCD coupling decrease at short distances while the QED coupling increases?', [
        ['Gluons carry colour and antiscreen it; photons carry no charge', 'Correct.'],
        ['Quarks are heavier than electrons', 'Masses do not set the sign of the running.'],
        ['There are more quarks than leptons', 'Quark loops screen, as in QED; gluon loops win.'],
        ['QCD has no virtual particles', 'It has plenty.'],
      ], 'The 33 in b₀ comes from gluon loops and beats 2n_f.', 'Asymptotic freedom'),
      mc('transfer', 'If there were 17 quark flavours, what would happen to asymptotic freedom?', [
        ['It would be lost, since 33 − 2 × 17 < 0', 'Correct.'],
        ['It would be stronger', 'More flavours screen more.'],
        ['Nothing, flavours do not matter', 'They enter b₀.'],
        ['Quarks would become free at low energy', 'That is not what b₀ < 0 means.'],
      ], 'Asymptotic freedom needs n_f ≤ 16.', 'Asymptotic freedom'),
      mc('interpretation', 'R measured near 10 GeV is about 3.9, not exactly 11/3. What explains the difference?', [
        ['QCD corrections, about a factor 1 + α_s/π', 'Correct.'],
        ['A fourth colour', 'That would give much more.'],
        ['Top quarks', 'Top is far above threshold here.'],
        ['Measurement error only', 'The correction is real and used to measure α_s.'],
      ], 'Gluon radiation raises R slightly.', 'R ratio'),
    ],
  },
  {
    id: 'pp-u4-4-2',
    title: 'Jets, Hadronisation and Parton Distributions',
    core: r`**Jets.** A quark or gluon knocked out at high energy cannot escape alone. It radiates gluons, which split into more partons, and these hadronise into a narrow spray of hadrons along the original direction: a jet. Three-jet events at PETRA in 1979 were the first direct sign of the gluon.

**Pseudorapidity.** At hadron colliders angles are given by
$$\eta=-\ln\tan\frac\theta2.$$
- $\eta=0$ is at right angles to the beam.
- $\theta=30^\circ$ gives $\eta\approx1.32$.
- $\eta=2.5$, the edge of a typical tracker, is $\theta\approx9.4^\circ$.

Differences in $\eta$ are unchanged by boosts along the beam (for massless particles), which is why particle densities are plotted per unit $\eta$.

**Parton distributions.** A proton at high energy is a beam of partons: quarks, antiquarks and gluons carrying fractions $x$ of its momentum. The parton distribution functions $f(x,Q^2)$ give the chance of finding each.
- Valence quarks peak near $x\approx0.2$; gluons dominate at small $x$.
- To make a mass $M$ at rest with two partons in a collider of energy $\sqrt s$, each needs $x=M/\sqrt s$. At 13.6 TeV, a Higgs boson needs $x\approx0.0092$ and a 1 TeV state $x\approx0.074$.

**Deep inelastic scattering.** Electron–proton collisions measure $Q^2=sxy$, where $y$ is the fraction of the electron’s energy lost. At HERA ($\sqrt s=318$ GeV), $x=0.01$ and $y=0.5$ give $Q^2\approx506$ GeV². Bjorken scaling, and its slow violation as $Q^2$ grows, showed point-like quarks inside the proton.`,
    terms: [
      ['Jet', 'A collimated spray of hadrons from a high-energy quark or gluon.'],
      ['Hadronisation', 'The process that turns coloured partons into colourless hadrons.'],
      ['Pseudorapidity', 'η = −ln tan(θ/2), the angle variable used at hadron colliders.'],
      ['Parton distribution function', 'f(x, Q²), the density of a parton carrying momentum fraction x.'],
      ['Bjorken x', 'The fraction of the proton’s momentum carried by the struck parton.'],
    ],
    math: [
      [r`\eta=-\ln\tan(\theta/2)`, 'Pseudorapidity.'],
      [r`\hat s=x_1x_2s`, 'Parton-level centre-of-mass energy squared.'],
      [r`Q^2=s\,x\,y`, 'Momentum transfer in deep inelastic scattering.'],
    ],
    example: {
      title: 'Partons for a Higgs',
      q: r`At $\sqrt s=13.6$ TeV, what momentum fraction does each of two equal partons need to make a 125 GeV Higgs at rest?`,
      a: r`$x=M/\sqrt s=125/13600\approx0.0092$, where the gluon density is large; that is why gluon fusion dominates.`,
    },
    pitfall: ['“A jet is one particle.”', 'A jet is dozens of hadrons; its energy and direction track the parton, not any single hadron.'],
    extension: ['Jet algorithms', 'The anti-k_t algorithm groups particles within a radius R ≈ 0.4 in (η, φ) and is safe against soft and collinear emissions, so theory and data can be compared.'],
    checks: [
      { p: 'What is the pseudorapidity of a particle at θ = 30°? Three decimals.', hint: r`$-\ln\tan15^\circ$.`, num: 1.317, tol: 0.001, why: '−ln 0.2679 ≈ 1.317.' },
      { p: 'At √s = 13.6 TeV, what x does each of two equal partons need to make 125 GeV? Five decimals.', hint: r`$x=M/\sqrt s$.`, num: 0.00919, tol: 0.00001, why: '125/13600 ≈ 0.00919.' },
    ],
    qs: [
      nq('application', 'What polar angle (degrees) has η = 1? Three decimals.', 40.395, 0.005, r`$\theta=2\arctan e^{-1}\approx40.395^\circ$.`, 'Pseudorapidity'),
      nq('application', 'At √s = 13.6 TeV, what x does each of two equal partons need to make a 1 TeV state? Four decimals.', 0.0735, 0.0001, r`$1000/13600\approx0.0735$.`, 'Bjorken x'),
      nq('application', 'At HERA (√s = 318 GeV), what is Q² (GeV²) for x = 0.01 and y = 0.5? Nearest whole number.', 506, 1, r`$Q^2=sxy=101124\times0.005\approx506$.`, 'Parton distribution function'),
      mc('concept', 'Why do quarks show up as jets rather than as single tracks?', [
        ['Confinement turns the outgoing colour charge into many hadrons along its direction', 'Correct.'],
        ['Quarks decay into jets', 'Hadronisation is not a decay.'],
        ['Detectors split each track into many', 'The hadrons are real.'],
        ['Jets are made by the beam remnants', 'Remnants go along the beam, not at large angles.'],
      ], 'The colour field breaks into qq̄ pairs, which form hadrons travelling roughly together.', 'Hadronisation'),
      mc('transfer', 'A detector covers |η| < 2.5. Which particle escapes its tracker?', [
        ['A particle at θ = 5° from the beam', 'Correct: η ≈ 3.1.'],
        ['A particle at θ = 90°', 'η = 0.'],
        ['A particle at θ = 20°', 'η ≈ 1.7.'],
        ['A particle at θ = 150°', 'η ≈ −1.3.'],
      ], 'Small angles to the beam mean large |η|.', 'Pseudorapidity'),
      mc('interpretation', 'Heavy new particles are made far less often at a collider as their mass grows, even well below √s. Why?', [
        ['They need partons with large x, where densities fall steeply', 'Correct.'],
        ['The beam energy drops', 'It does not.'],
        ['Heavy particles are harder to detect', 'Production is what falls.'],
        ['Conservation laws forbid them', 'Kinematics allows them.'],
      ], 'Parton luminosity falls rapidly as √(x₁x₂s) approaches √s.', 'Parton distribution function'),
    ],
  },
  {
    id: 'pp-u5-5-1',
    title: 'Particles Passing Through Matter',
    core: r`**Ionisation.** A heavy charged particle loses energy by ionising atoms, at a rate given by the Bethe formula. The loss falls like $1/\beta^2$, has a broad minimum near $\beta\gamma\approx3$–4 (about 2 MeV cm²/g in most materials) and then rises slowly. A particle near the minimum is called minimum-ionising; most cosmic-ray muons are.

**Radiation length.** Electrons and photons lose energy mainly by bremsstrahlung and pair production. Over one radiation length $X_0$ an electron keeps a fraction $1/e$ of its energy. $X_0$ is 0.56 cm in lead and 36 cm in water, so 20 $X_0$ of lead is only 11.2 cm.

**Electromagnetic showers.** An electron or photon makes a cascade that doubles in number each radiation length until the energy per particle drops to the critical energy $E_c$. The shower peaks at
$$t_\text{max}\approx\ln(E/E_c)-0.5$$
radiation lengths for an electron. In lead ($E_c=7.43$ MeV) a 10 GeV shower peaks near 6.7 $X_0$.

**Multiple scattering.** Small-angle Coulomb scatters spread a track by
$$\theta_0=\frac{13.6\ \mathrm{MeV}}{\beta cp}\sqrt{\frac{x}{X_0}}\left(1+0.038\ln\frac{x}{X_0}\right),$$
about 1.1 mrad for a 1 GeV particle through 1 % of a radiation length.

**Cherenkov radiation.** A particle faster than light in the medium, $\beta>1/n$, emits light on a cone with $\cos\theta_c=1/(n\beta)$. In water ($n=1.33$) the angle is about $41^\circ$ and a muon must have more than 120.5 MeV of momentum. Because the threshold depends on mass, Cherenkov detectors identify particles.`,
    terms: [
      ['Minimum-ionising particle', 'A charged particle near the minimum of the Bethe energy loss, βγ ≈ 3–4.'],
      ['Radiation length', 'X₀, the distance over which an electron keeps 1/e of its energy.'],
      ['Electromagnetic shower', 'A cascade of electrons, positrons and photons from one high-energy electron or photon.'],
      ['Multiple scattering', 'The accumulated deflection from many small Coulomb scatters.'],
      ['Cherenkov radiation', 'Light emitted on a cone when a charged particle moves faster than light in the medium.'],
    ],
    math: [
      [r`t_\text{max}\approx\ln(E/E_c)-0.5`, 'Depth of shower maximum for an electron, in radiation lengths.'],
      [r`\theta_0=\frac{13.6\ \mathrm{MeV}}{\beta cp}\sqrt{\frac{x}{X_0}}\left(1+0.038\ln\frac{x}{X_0}\right)`, 'Multiple-scattering width (Highland).'],
      [r`\cos\theta_c=\frac1{n\beta},\quad p_\text{th}=\frac{m}{\sqrt{n^2-1}}`, 'Cherenkov angle and threshold momentum.'],
    ],
    example: {
      title: 'Cherenkov threshold',
      q: r`What momentum must a muon ($m=105.66$ MeV) have to emit Cherenkov light in water ($n=1.33$)?`,
      a: r`$\beta>1/n$ means $\beta\gamma>1/\sqrt{n^2-1}=1.140$, so $p>105.66\times1.140\approx120.5$ MeV.`,
    },
    pitfall: ['“Faster particles always lose more energy by ionisation.”', 'Ionisation loss falls with speed up to βγ ≈ 3–4 and only then rises slowly.'],
    extension: ['Hadronic showers', 'Hadrons shower through nuclear interactions over a much longer interaction length (17 cm in lead, 17 cm in iron), so hadron calorimeters are thicker.'],
    checks: [
      { p: 'What is the Cherenkov angle (degrees) of a β = 1 particle in water, n = 1.33? Two decimals.', hint: r`$\arccos(1/n)$.`, num: 41.25, tol: 0.01, why: 'arccos(0.7519) ≈ 41.25°.' },
      { p: 'How thick (cm) is 20 radiation lengths of lead, X₀ = 0.5612 cm? Two decimals.', hint: 'Multiply.', num: 11.22, tol: 0.01, why: '20 × 0.5612 = 11.22 cm.' },
    ],
    qs: [
      nq('application', 'What is the Cherenkov threshold momentum (MeV) of a muon (105.658 MeV) in water, n = 1.33? One decimal.', 120.5, 0.1, r`$p=m/\sqrt{n^2-1}=105.658/0.8769$.`, 'Cherenkov radiation'),
      nq('application', 'At what depth (in X₀) does a 10 GeV electron shower in lead peak, with E_c = 7.43 MeV? Two decimals.', 6.7, 0.01, r`$\ln(10000/7.43)-0.5\approx6.70$.`, 'Electromagnetic shower'),
      nq('application', 'What is θ₀ (mrad) for a 1 GeV, β = 1 particle crossing x/X₀ = 0.01? Three decimals.', 1.122, 0.002, r`$0.0136\times0.1\times(1-0.175)\approx1.122$ mrad.`, 'Multiple scattering'),
      mc('concept', 'Why do calorimeters for electrons use dense, high-Z materials like lead?', [
        ['Their radiation length is short, so showers are contained in a small depth', 'Correct.'],
        ['They stop neutrinos', 'Nothing practical stops neutrinos.'],
        ['They make more Cherenkov light', 'Lead is not transparent.'],
        ['They reduce ionisation', 'High Z increases all losses.'],
      ], 'X₀ falls roughly as 1/Z², so a few cm of lead hold a whole shower.', 'Radiation length'),
      mc('transfer', 'A Cherenkov counter with n = 1.0014 sees light from pions but not kaons of 5 GeV. Why?', [
        ['The kaon threshold, about 9.3 GeV, is above 5 GeV; the pion threshold, about 2.6 GeV, is below', 'Correct.'],
        ['Kaons are neutral', 'K⁺ and K⁻ are charged.'],
        ['Kaons are slower to ionise', 'Cherenkov light depends on β, not ionisation.'],
        ['The counter is broken for kaons', 'It works as designed.'],
      ], 'p_th = m/√(n² − 1) ≈ 18.9 m for this gas.', 'Cherenkov radiation'),
      mc('interpretation', 'A track leaves the same small energy in every layer of a thick iron absorber and passes through. What is it most likely to be?', [
        ['A muon, losing energy only by ionisation', 'Correct.'],
        ['An electron', 'It would shower in a few cm.'],
        ['A pion', 'It would most likely interact strongly and shower.'],
        ['A photon', 'Photons leave no track and shower.'],
      ], 'Muons are minimum-ionising and penetrating; that is how muon chambers work.', 'Minimum-ionising particle'),
    ],
  },
  {
    id: 'pp-u5-5-2',
    title: 'Detectors, Triggers and Discoveries',
    core: r`**Tracking.** A charged particle in a magnetic field $B$ curves with radius $R$:
$$p_T\ [\mathrm{GeV}]=0.3\,B\ [\mathrm T]\,R\ [\mathrm m].$$
- A 6 GeV track in 2 T bends with a 10 m radius.
- Over a lever arm $L$ the track deviates from a straight line by the sagitta $s\approx0.3BL^2/(8p_T)$: only 0.75 mm for 100 GeV in 2 T over 1 m. High-momentum resolution needs strong fields, long arms and precise hits.

**A layered detector.** From the beam outward:
- silicon trackers;
- an electromagnetic calorimeter for electrons and photons;
- a hadronic calorimeter for jets;
- muon chambers outside everything.

Neutrinos escape; their presence shows up as missing transverse momentum.

**Rates and luminosity.** The event count is $N=\sigma\int L\,dt$. Higgs production at 13 TeV is about 55 pb, and 140 fb⁻¹ is $1.4\times10^5$ pb⁻¹, so the LHC made about 7.7 million Higgs bosons in Run 2. Bunches cross 40 million times a second; the trigger keeps about 1000 a second, a rejection of 40 000.

**Discovery statistics.**
- A discovery claim needs a local significance of 5σ: a background-only fluctuation this large has one-sided probability $2.87\times10^{-7}$. Evidence is 3σ.
- For $s$ signal events on a known background $b$, the significance is about $s/\sqrt b$ when $s\ll b$. More precisely,
$$Z=\sqrt{2\left[(s+b)\ln(1+s/b)-s\right]}.$$
  With $b=100$, five sigma needs about 54 signal events, not 50.
- The look-elsewhere effect lowers a local significance when many masses were searched.`,
    terms: [
      ['Tracking detector', 'Layers that record a charged particle’s path, measuring momentum from its curvature.'],
      ['Calorimeter', 'A detector that absorbs particles and measures their energy.'],
      ['Luminosity', 'The rate factor L with event rate = σL; integrated over time it gives the event count.'],
      ['Trigger', 'Fast electronics and software that decide which collisions to record.'],
      ['Significance', 'The size of an excess in standard deviations of a background-only fluctuation.'],
    ],
    math: [
      [r`p_T=0.3\,BR`, 'Transverse momentum (GeV) from field (T) and radius (m).'],
      [r`N=\sigma\textstyle\int L\,dt`, 'Expected events.'],
      [r`Z=\sqrt{2[(s+b)\ln(1+s/b)-s]}`, 'Asimov significance for s over b.'],
    ],
    example: {
      title: 'Counting Higgs bosons',
      q: r`How many Higgs bosons are made with $\sigma=55$ pb and 140 fb⁻¹?`,
      a: r`$140\ \mathrm{fb^{-1}}=1.4\times10^5\ \mathrm{pb^{-1}}$, so $N=55\times1.4\times10^5=7.7\times10^6$.`,
    },
    pitfall: ['“A 5σ result means a 99.99997 % chance that the new particle is real.”', 'It means a background-only fluctuation this large has probability 2.9 × 10⁻⁷; it is not the probability that the hypothesis is true.'],
    extension: ['Blind analyses', 'Teams often hide the signal region until the selection is fixed, so the choices cannot be tuned, even unconsciously, towards a bump.'],
    checks: [
      { p: 'A track curves with R = 10 m in a 2 T field. What is p_T in GeV? One decimal.', hint: r`$0.3BR$.`, num: 6, tol: 0.05, why: '0.3 × 2 × 10 = 6.0 GeV.' },
      { p: 'How many million Higgs bosons are made with σ = 55 pb and 140 fb⁻¹? One decimal.', hint: '1 fb⁻¹ = 1000 pb⁻¹.', num: 7.7, tol: 0.05, why: '55 × 140 000 = 7.7 × 10⁶.' },
    ],
    qs: [
      nq('application', 'What is the sagitta (mm) of a p_T = 100 GeV track over L = 1 m in B = 2 T? Two decimals.', 0.75, 0.005, r`$s=0.3BL^2/8p_T=0.6/800$ m.`, 'Tracking detector'),
      nq('application', 'What is the one-sided p-value of a 5σ fluctuation, in units of 10⁻⁷? Three decimals.', 2.867, 0.005, r`$\tfrac12\,\mathrm{erfc}(5/\sqrt2)\approx2.867\times10^{-7}$.`, 'Significance'),
      nq('application', 'What field (T) curves a 4.5 GeV track with a 5 m radius? One decimal.', 3, 0.05, r`$B=p_T/0.3R=4.5/1.5$.`, 'Tracking detector'),
      mc('concept', 'Why is missing transverse momentum, not missing total momentum, used to infer neutrinos at a hadron collider?', [
        ['The colliding partons’ momenta along the beam are unknown, but their transverse momentum is nearly zero', 'Correct.'],
        ['Neutrinos only move sideways', 'They go in every direction.'],
        ['Longitudinal momentum is not conserved', 'It is, but the initial value is unknown.'],
        ['Detectors cannot measure along the beam', 'Coverage is limited, but the main reason is the unknown initial state.'],
      ], 'Only the transverse sum is known to start at zero.', 'Calorimeter'),
      mc('transfer', 'A search at b = 400 background events expects s = 60 signal events. Roughly what significance does it reach?', [
        ['About 3σ, evidence but not discovery', 'Correct: 60/√400 = 3.'],
        ['About 5σ', 'That would need about 100 events.'],
        ['About 15σ', 'That is s/√s, the wrong formula.'],
        ['About 0.15σ', 'That is s/b.'],
      ], 'Z ≈ s/√b when s ≪ b.', 'Significance'),
      mc('interpretation', 'A search over 100 mass points finds a 3.5σ local excess. What should be said?', [
        ['The global significance is lower once the look-elsewhere effect is included; it is a hint, not a discovery', 'Correct.'],
        ['A new particle has been discovered', 'That needs 5σ, and globally this is less.'],
        ['The excess must be a detector fault', 'It may be a fluctuation; nothing shows a fault.'],
        ['The local significance is the final answer', 'Many tries make large local excesses likelier.'],
      ], 'Searching many places raises the chance that one fluctuates up.', 'Significance'),
    ],
  },
  {
    id: 'pp-u6-6-1',
    title: 'Neutrino Oscillations',
    core: r`**Flavour is not mass.** Neutrinos are produced and detected as flavours $\nu_e,\nu_\mu,\nu_\tau$, but they travel as mass states $\nu_1,\nu_2,\nu_3$, mixed by the unitary PMNS matrix. If the masses differ, the mass components drift out of phase and the flavour changes along the way.

**Two flavours.** With mixing angle $\theta$ and splitting $\Delta m^2=m_2^2-m_1^2$, the survival probability is
$$P(\nu_\mu\to\nu_\mu)=1-\sin^22\theta\,\sin^2\!\left(1.267\,\frac{\Delta m^2[\mathrm{eV^2}]\,L[\mathrm{km}]}{E[\mathrm{GeV}]}\right).$$

**Choosing a baseline.** For atmospheric splitting $\Delta m^2\approx2.5\times10^{-3}$ eV² and near-maximal mixing:
- the first oscillation maximum is where $1.267\,\Delta m^2L/E=\pi/2$;
- at 295 km (T2K) that is at $E\approx0.59$ GeV, the energy T2K’s off-axis beam peaks at;
- at 1 GeV it is near 496 km;
- half the muon neutrinos survive at 248 km.

**What oscillations tell us.**
- At least two neutrinos are massive. The heaviest must weigh at least $\sqrt{2.5\times10^{-3}}=0.05$ eV.
- In the normal ordering with $m_1=0$ and solar splitting $7.4\times10^{-5}$ eV², the masses sum to at least 0.059 eV.
- Oscillations measure only differences of squares; absolute masses need beta-decay endpoints or cosmology.
- Individual lepton numbers $L_e,L_\mu,L_\tau$ are not conserved.

**Discoveries.** Super-Kamiokande saw upward atmospheric $\nu_\mu$ deficits in 1998, and SNO showed in 2001 that solar $\nu_e$ turn into other flavours. Together they earned the 2015 Nobel Prize.`,
    terms: [
      ['Neutrino oscillation', 'The periodic change of a neutrino’s flavour as it travels, caused by mass differences.'],
      ['Mass splitting', 'Δm² = m₂² − m₁², which sets the oscillation length.'],
      ['PMNS matrix', 'The unitary matrix relating neutrino flavour and mass states.'],
      ['Oscillation maximum', 'The L/E where 1.267 Δm² L/E = π/2 and the disappearance is largest.'],
      ['Mass ordering', 'Whether ν₃ is the heaviest (normal) or the lightest (inverted) mass state.'],
    ],
    math: [
      [r`P_{\mu\mu}=1-\sin^22\theta\sin^2(1.267\,\Delta m^2L/E)`, 'Two-flavour survival probability.'],
      [r`(L/E)_\text{max}=\frac{\pi}{2\times1.267\,\Delta m^2}`, 'First oscillation maximum (km/GeV).'],
      [r`m_3\ \ge\ \sqrt{|\Delta m^2_{31}|}`, 'Lower bound on the heaviest mass.'],
    ],
    example: {
      title: 'Tuning T2K',
      q: r`At what energy is the first oscillation maximum for $L=295$ km and $\Delta m^2=2.5\times10^{-3}$ eV²?`,
      a: r`$E=1.267\times2.5\times10^{-3}\times295/(\pi/2)\approx0.595$ GeV.`,
    },
    pitfall: ['“Neutrino oscillations show that neutrinos change mass as they travel.”', 'The mass states stay the same; the flavour, a superposition of them, changes.'],
    extension: ['Matter effects', 'Electron neutrinos scatter forward on electrons through W exchange, which changes oscillations in the Sun (the MSW effect) and over long baselines in the Earth, revealing the mass ordering.'],
    checks: [
      { p: 'At what energy (GeV) is the first oscillation maximum for L = 295 km and Δm² = 2.5 × 10⁻³ eV²? Four decimals.', hint: r`$1.267\Delta m^2L/E=\pi/2$.`, num: 0.5949, tol: 0.0002, why: '0.9344/1.5708 ≈ 0.5949 GeV.' },
      { p: 'At what baseline (km) is the first oscillation maximum for E = 1 GeV and Δm² = 2.5 × 10⁻³ eV²? One decimal.', hint: r`$L=(\pi/2)/(1.267\Delta m^2)$.`, num: 495.9, tol: 0.1, why: '1.5708/0.0031675 ≈ 495.9 km.' },
    ],
    qs: [
      nq('application', 'For L = 810 km, E = 2 GeV, Δm² = 2.5 × 10⁻³ eV² and maximal mixing, what is the muon-neutrino survival probability? Three decimals.', 0.081, 0.002, r`$\sin^2(1.2828)\approx0.919$, so $P\approx0.081$.`, 'Neutrino oscillation'),
      nq('application', 'In the normal ordering with m₁ = 0, Δm²₂₁ = 7.4 × 10⁻⁵ and Δm²₃₁ = 2.5 × 10⁻³ eV², what is the minimum sum of masses (eV)? Four decimals.', 0.0586, 0.0002, r`$0+0.0086+0.0500\approx0.0586$ eV.`, 'Mass ordering'),
      nq('application', 'What is sin²(1.267 Δm² L/E) at T2K (L = 295 km, E = 0.6 GeV, Δm² = 2.5 × 10⁻³ eV²)? Four decimals.', 0.9998, 0.0002, r`The argument is 1.557, close to $\pi/2$.`, 'Oscillation maximum'),
      mc('concept', 'Why do oscillations prove that neutrinos have mass?', [
        ['Flavour changes need mass states with different masses, so at least one is nonzero', 'Correct.'],
        ['Massless particles cannot interact', 'Photons are massless and interact.'],
        ['Oscillations measure the absolute mass', 'They measure only differences of squares.'],
        ['Neutrinos are slower than light', 'True if massive, but not what oscillations measure.'],
      ], 'Equal masses would keep the mass states in phase and the flavour fixed.', 'Mass splitting'),
      mc('transfer', 'A reactor experiment sees electron antineutrinos of 4 MeV. Roughly what baseline probes Δm² = 2.5 × 10⁻³ eV² at the first maximum?', [
        ['About 2 km', 'Correct: 496 km/GeV × 0.004 GeV ≈ 2 km.'],
        ['About 500 km', 'That is for 1 GeV.'],
        ['About 200 m', 'Too short by a factor 10.'],
        ['About 12 000 km', 'That is the Earth’s diameter.'],
      ], 'L scales with E at fixed L/E; Daya Bay and RENO used about 1.6 km.', 'Oscillation maximum'),
      mc('interpretation', 'Super-Kamiokande sees about half as many upward muon neutrinos as downward ones, but no deficit of electron neutrinos. What does it indicate?', [
        ['Muon neutrinos oscillate over Earth-crossing distances, mostly to tau neutrinos', 'Correct.'],
        ['The Earth absorbs muon neutrinos', 'Neutrino absorption by the Earth is negligible at these energies.'],
        ['Electron neutrinos are massless', 'They mix; this test just is not sensitive.'],
        ['The detector is less efficient for upward events', 'Its response is nearly symmetric, and electron events show no asymmetry.'],
      ], 'The up–down asymmetry depends on L, which is the oscillation signature.', 'Neutrino oscillation'),
    ],
  },
  {
    id: 'pp-u6-6-2',
    title: 'Dark Matter and Open Questions',
    core: r`**Rotation curves.** A star on a circular orbit of radius $r$ at speed $v$ encloses a mass
$$M(<r)=\frac{v^2r}{G}.$$
The Sun moves at about 220 km/s at 8.2 kpc, enclosing about $9\times10^{10}$ solar masses. If that were all, speeds at four times the radius would fall to 110 km/s; instead they stay flat. The enclosed mass keeps growing where the light runs out.

**More evidence.**
- Gravitational lensing by galaxy clusters, including the Bullet Cluster, where the mass and the hot gas have separated.
- The cosmic microwave background, which fixes $\Omega_\text{DM}h^2\approx0.120$ against $\Omega_bh^2\approx0.0224$. Dark matter outweighs ordinary matter about 5.4 to 1.
- The growth of structure, which needs matter that does not feel radiation pressure.

**What it is not.** Dark matter is not ordinary baryons (the CMB and light-element abundances fix those), and not Standard Model neutrinos (too light and too fast to seed galaxies).

**WIMPs and direct detection.** The local density is about 0.3 GeV/cm³. A 100 GeV particle would number about $3\times10^{-3}$ per cm³, three per litre, with a flux of about $6.6\times10^4$ cm⁻² s⁻¹ at 220 km/s. Underground xenon detectors look for the rare nuclear recoils such particles would cause. They have reached cross sections near $10^{-47}$ cm² without a signal. Axions and other light candidates are searched for with different methods.

**Other open questions.** The Standard Model also leaves unexplained the matter–antimatter asymmetry, the origin of neutrino masses, the smallness of the Higgs mass compared with the Planck scale, and why there are three generations.`,
    terms: [
      ['Dark matter', 'Matter that gravitates but neither emits nor absorbs light, about 85 % of all matter.'],
      ['Rotation curve', 'Orbital speed against radius in a galaxy; flat curves show unseen mass.'],
      ['WIMP', 'A weakly interacting massive particle, a candidate for dark matter.'],
      ['Direct detection', 'Searching for nuclear recoils from dark matter particles in underground detectors.'],
      ['Gravitational lensing', 'The bending of light by mass, used to map dark matter.'],
    ],
    math: [
      [r`M(<r)=v^2r/G`, 'Mass enclosed by a circular orbit.'],
      [r`n=\rho/m_\chi,\quad\Phi=nv`, 'Number density and flux of dark matter particles.'],
      [r`\Omega_\text{DM}/\Omega_b\approx0.120/0.0224`, 'Dark-to-ordinary matter ratio.'],
    ],
    example: {
      title: 'WIMPs in a bottle',
      q: r`With a local density of 0.3 GeV/cm³, how many 100 GeV dark matter particles are in a litre?`,
      a: r`$n=0.3/100=0.003$ per cm³, so 3 per litre.`,
    },
    pitfall: ['“Dark matter is just gas and dust we cannot see.”', 'Gas and dust absorb or emit light; the CMB and nucleosynthesis fix the baryons at about a sixth of all matter.'],
    extension: ['Modified gravity', 'Changing the force law (MOND) fits many rotation curves, but struggles with clusters, the Bullet Cluster and the CMB peaks, which particle dark matter explains together.'],
    checks: [
      { p: 'How many 100 GeV dark matter particles are in one litre at 0.3 GeV/cm³?', hint: r`$n=\rho/m$.`, num: 3, tol: 0, why: '0.003 per cm³ × 1000 cm³.' },
      { p: 'What is the flux (units of 10⁴ cm⁻² s⁻¹) of 100 GeV dark matter at 0.3 GeV/cm³ moving at 220 km/s? One decimal.', hint: '220 km/s = 2.2 × 10⁷ cm/s.', num: 6.6, tol: 0.05, why: '0.003 × 2.2 × 10⁷ = 6.6 × 10⁴.' },
    ],
    qs: [
      nq('application', 'What mass (units of 10¹¹ solar masses) is enclosed by an orbit of 220 km/s at 8.2 kpc? G = 4.301 × 10⁻⁶ kpc (km/s)²/M_⊙. Three decimals.', 0.923, 0.002, r`$220^2\times8.2/4.301\times10^{-6}\approx9.23\times10^{10}$.`, 'Rotation curve'),
      nq('application', 'If all the mass sat inside 8.2 kpc, what would the orbital speed (km/s) be at 32.8 kpc, starting from 220 km/s?', 110, 0.5, r`Keplerian: $v\propto r^{-1/2}$, so $220/\sqrt4$.`, 'Rotation curve'),
      nq('application', 'What is Ω_DM/Ω_b for Ω_DM h² = 0.120 and Ω_b h² = 0.0224? Three decimals.', 5.357, 0.002, r`$0.120/0.0224\approx5.357$.`, 'Dark matter'),
      mc('concept', 'Why can Standard Model neutrinos not be most of the dark matter?', [
        ['They are too light and fast; they would wash out small-scale structure', 'Correct.'],
        ['They do not gravitate', 'Everything with energy gravitates.'],
        ['There are too few of them', 'There are about 336 per cm³.'],
        ['They decay quickly', 'The light neutrinos are stable.'],
      ], 'Hot dark matter cannot form galaxies in the observed order.', 'Dark matter'),
      mc('transfer', 'A direct-detection experiment doubles its xenon mass and runs as long. What happens to its sensitivity to a rare signal with no background?', [
        ['The expected signal doubles, so the cross-section limit improves about twofold', 'Correct.'],
        ['Nothing changes', 'The exposure doubles.'],
        ['It improves fourfold', 'Signal scales with mass × time, not its square.'],
        ['It worsens, since more xenon means more background', 'With negligible background, exposure wins.'],
      ], 'Without background, limits scale with exposure.', 'Direct detection'),
      mc('interpretation', 'In the Bullet Cluster most of the lensing mass sits apart from the hot gas, which holds most of the ordinary matter. What does it suggest?', [
        ['Most of the mass is collisionless matter that passed through while the gas was slowed', 'Correct.'],
        ['Gravity is stronger in gas', 'The mass is where the gas is not.'],
        ['The lensing map is wrong', 'Several analyses agree.'],
        ['The galaxies are mostly gas', 'The gas is between them.'],
      ], 'Collisionless dark matter separates from colliding gas.', 'Gravitational lensing'),
    ],
  },
];

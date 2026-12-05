import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Cosmology Units 3–5: the cosmic microwave background, dark matter and
 * dark energy, and structure formation. Same constants as cosA; also
 * Wien’s constant b = 2.8978 × 10⁻³ m K, a = 7.5657 × 10⁻¹⁶ J m⁻³ K⁻⁴,
 * M☉ = 1.989 × 10³⁰ kg, 1 kpc = 3.086 × 10¹⁹ m.
 */
export const cosB: NoteSpec[] = [
  {
    id: 'cos-u3-3-1',
    title: 'Discovery and Spectrum',
    core: r`**An accidental discovery.** In 1965 Arno Penzias and Robert Wilson found a faint microwave hiss that came equally from every direction. It was the afterglow of the hot early universe, predicted in the 1940s by Gamow, Alpher and Herman: the cosmic microwave background (CMB).

**A perfect blackbody.** The COBE satellite (1990) measured its spectrum and found the best blackbody ever seen in nature, at
$$T_0=2.7255\ \text{K}.$$
Wien’s law puts the peak at $\lambda_{max}=b/T_0\approx1.06$ mm, or, per unit frequency, at $\nu_{max}\approx58.8\ \text{GHz/K}\times T_0\approx160$ GHz. (The two peaks are different points of the spectrum because the per-wavelength and per-frequency curves are different functions.)

**Why a blackbody.** Before recombination (topic 2.2) matter and light were in close thermal contact, which produces a blackbody. Expansion then stretches every wavelength by $(1+z)$, which keeps the shape a blackbody but lowers the temperature:
$$T(z)=T_0(1+z).$$
The radiation energy density $u=aT^4$ therefore grows as $(1+z)^4$ into the past: one factor of $(1+z)^3$ from the number of photons per volume and one from each photon’s energy. Today $u\approx4.2\times10^{-14}$ J/m³, about 410 photons per cubic centimetre.

**Evidence for the Big Bang.** A steady-state universe has no natural way to make a uniform blackbody background. The CMB’s spectrum and temperature at earlier times (measured from gas in distant quasar spectra) fit the hot Big Bang directly.`,
    terms: [
      ['Cosmic microwave background', 'The 2.7255 K blackbody radiation left from the hot early universe, seen in every direction.'],
      ['Blackbody spectrum', 'The spectrum of radiation in thermal equilibrium, set by temperature alone.'],
      ['CMB temperature', 'T₀ = 2.7255 K today; T(z) = T₀(1 + z) in the past.'],
      ['Radiation energy density', 'u = aT⁴, growing as (1 + z)⁴ into the past.'],
      ['Wien’s law', 'λmax = b/T with b = 2.8978 × 10⁻³ m K.'],
    ],
    math: [
      [r`\lambda_{max}=b/T`, 'Peak wavelength (per unit wavelength).'],
      [r`T(z)=T_0(1+z)`, 'CMB temperature at redshift z.'],
      [r`u=aT^4\propto(1+z)^4`, 'Radiation energy density.'],
    ],
    example: {
      title: 'Where does the CMB peak?',
      q: r`At what wavelength does a 2.7255 K blackbody peak?`,
      a: r`$\lambda_{max}=2.8978\times10^{-3}/2.7255\approx1.063\times10^{-3}$ m, about 1.06 mm: microwaves.`,
    },
    pitfall: ['“The CMB comes from a particular place where the Big Bang happened.”', 'It fills all space; we see the part that left a shell around us 13.8 billion years ago, and observers anywhere see their own shell.'],
    extension: ['Spectral distortions', 'Energy released after the first months (for example by decaying particles) would leave small departures from a blackbody; COBE/FIRAS limited them to about 1 part in 10⁴.'],
    checks: [
      { p: 'At what wavelength does the 2.7255 K CMB peak, in mm? Three decimals.', hint: 'λ = b/T with b = 2.8978 × 10⁻³ m K.', num: 1.063, tol: 0.001, why: '2.8978 × 10⁻³/2.7255 = 1.063 × 10⁻³ m.' },
      { p: 'Per unit frequency, the peak is at 58.79 GHz per kelvin. Where is the CMB’s frequency peak, in GHz? One decimal.', hint: 'Multiply by T₀.', num: 160.2, tol: 0.1, why: '58.79 × 2.7255 ≈ 160.2 GHz.' },
    ],
    qs: [
      nq('application', 'What is the CMB energy density aT⁴ today, in units of 10⁻¹⁴ J/m³? Three decimals.', 4.175, 0.005, r`$7.5657\times10^{-16}\times2.7255^4\approx4.175\times10^{-14}$.`, 'Radiation energy density'),
      nq('application', 'What was the CMB temperature at z = 2, in K? Two decimals.', 8.18, 0.01, r`$2.7255\times3\approx8.18$ K.`, 'CMB temperature'),
      nq('application', 'By what factor was the radiation energy density larger at z = 1 than today?', 16, 0.01, r`$(1+1)^4=16$.`, 'Radiation energy density'),
      mc('concept', 'Why does the CMB still have a blackbody shape after so much expansion?', [
        ['Stretching all wavelengths by the same factor maps a blackbody onto a cooler blackbody', 'Correct.'],
        ['Because the photons are still in contact with matter', 'They decoupled at recombination.'],
        ['Because the expansion has stopped', 'It has not.'],
        ['Because dust re-emits it every year', 'Dust emission would not be so uniform or so perfect.'],
      ], 'A blackbody at T, redshifted, is a blackbody at T/(1 + z).', 'Blackbody spectrum'),
      mc('transfer', 'Gas in a galaxy at z = 2.3 is seen to be excited by radiation. What CMB temperature should it sense?', [
        ['About 9.0 K', 'Correct: 2.7255 × 3.3.'],
        ['2.7 K, the same as here', 'The CMB was hotter in the past.'],
        ['About 0.8 K', 'That divides instead of multiplying.'],
        ['About 30 K', 'That uses (1 + z)² by mistake.'],
      ], 'T(z) = T₀(1 + z) has been confirmed this way.', 'CMB temperature'),
      mc('interpretation', 'COBE found the spectrum to match a blackbody to better than 1 part in 10⁴. What does this rule out?', [
        ['Models where the background is starlight scattered by dust or other late sources', 'Correct.'],
        ['The Big Bang', 'A blackbody is exactly what it predicts.'],
        ['Expansion', 'Expansion keeps the shape.'],
        ['Any dark matter', 'The spectrum says nothing direct about that.'],
      ], 'Late, patchy sources would not give a perfect thermal spectrum.', 'Cosmic microwave background'),
    ],
  },
  {
    id: 'cos-u3-3-2',
    title: 'Anisotropies',
    core: r`**The dipole.** The CMB is slightly hotter in one direction and cooler in the opposite one, by about 3.4 mK. This is our own motion: the Sun moves at about 370 km/s relative to the CMB, and the Doppler shift gives
$$\frac{\Delta T}{T}\approx\frac vc.$$

**The primordial ripples.** With the dipole removed, the CMB varies by about one part in $10^5$: some $27\ \mu$K. These ripples, first seen by COBE in 1992 and mapped by WMAP and Planck, are the seeds of all later structure (unit 5).

**The power spectrum.** The map is split into spherical harmonics. Multipole $\ell$ corresponds to an angle of about
$$\theta\approx\frac{180^\circ}{\ell}.$$
The spectrum shows a series of acoustic peaks. Before recombination the photon–baryon fluid oscillated like sound, with speed close to $c/\sqrt3$. The largest wave that had just time to compress once fixes the first peak at $\ell\approx220$, about one degree on the sky.

**What the peaks measure.** The angle of the first peak is the sound horizon (about 147 Mpc today) divided by the distance to the last-scattering surface (about 13 900 Mpc): $147/13900$ rad $\approx0.6°$. That angle depends on the geometry of space, and it says the universe is flat. The relative heights of the peaks measure the baryon and dark-matter densities, which is why the CMB pins down the six ΛCDM parameters so well (topic 4.3).`,
    terms: [
      ['CMB dipole', 'The ±3.4 mK pattern caused by our 370 km/s motion relative to the CMB.'],
      ['Anisotropies', 'The one-in-10⁵ temperature ripples of the CMB, the seeds of structure.'],
      ['Multipole', 'ℓ labels angular scale, with θ ≈ 180°/ℓ.'],
      ['Acoustic peaks', 'Peaks in the angular power spectrum from sound waves in the early photon–baryon fluid.'],
      ['Sound horizon', 'The distance sound could travel before recombination, about 147 Mpc today.'],
    ],
    math: [
      [r`\Delta T/T\approx v/c`, 'Dipole from our motion.'],
      [r`\theta\approx180^\circ/\ell`, 'Angle and multipole.'],
      [r`c_s\approx c/\sqrt3`, 'Sound speed in a photon-dominated fluid.'],
    ],
    example: {
      title: 'Our motion through the CMB',
      q: r`How large is the dipole for $v=370$ km/s?`,
      a: r`$\Delta T=T_0v/c=2.7255\times370/299\,792\approx3.36\times10^{-3}$ K.`,
    },
    pitfall: ['“The hot spots are where galaxies are today.”', 'The spots are the density pattern 13.8 billion years ago on a shell now very far away; they are seeds, not maps of present galaxies near us.'],
    extension: ['Polarisation', 'Scattering at recombination polarised the CMB slightly; the pattern (E-modes) confirms the acoustic picture, and B-modes are searched for as a sign of primordial gravitational waves.'],
    checks: [
      { p: 'How large is the CMB dipole for v = 370 km/s, in mK? Three decimals.', hint: 'ΔT = T₀v/c.', num: 3.364, tol: 0.002, why: '2.7255 × 370/299 792 ≈ 3.364 × 10⁻³ K.' },
      { p: 'Ripples of one part in 10⁵: how many μK is that for T₀ = 2.7255 K? One decimal.', hint: '10⁻⁵ × T₀.', num: 27.3, tol: 0.1, why: '2.7255 × 10⁻⁵ K ≈ 27.3 μK.' },
    ],
    qs: [
      nq('application', 'Which multipole corresponds to an angle of 1°?', 180, 0.5, r`$\ell\approx180/1=180$.`, 'Multipole'),
      nq('application', 'A 147 Mpc sound horizon is seen at a distance of 13 900 Mpc. What angle does it subtend, in degrees? Three decimals.', 0.606, 0.002, r`$147/13900=0.01058$ rad $=0.606°$.`, 'Sound horizon'),
      nq('application', 'What is the sound speed of a pure photon fluid as a fraction of c? Four decimals.', 0.5774, 0.0001, r`$1/\sqrt3\approx0.5774$.`, 'Acoustic peaks'),
      mc('concept', 'Why does the angle of the first acoustic peak measure the curvature of space?', [
        ['A known physical length looks larger or smaller depending on how geometry bends light paths', 'Correct.'],
        ['Because curvature changes the CMB temperature', 'It changes angles, not the mean temperature.'],
        ['Because the peak is caused by curvature', 'It is caused by sound waves.'],
        ['Because curvature moves the dipole', 'The dipole is our own motion.'],
      ], 'A standard ruler at a known distance tests geometry.', 'Acoustic peaks'),
      mc('transfer', 'An observer in a galaxy moving at 600 km/s relative to the CMB measures the dipole. What do they see?', [
        ['About 5.5 mK', 'Correct: 2.7255 × 600/299 792.'],
        ['3.4 mK, the same as us', 'The dipole depends on the observer’s own speed.'],
        ['No dipole at all', 'Any motion relative to the CMB produces one.'],
        ['About 27 μK', 'That is the primordial ripple size.'],
      ], 'The dipole is local; the ripples are cosmic.', 'CMB dipole'),
      mc('interpretation', 'If the universe were open (negatively curved), where would the first peak appear?', [
        ['At smaller angles, so at larger ℓ', 'Correct.'],
        ['At larger angles, smaller ℓ', 'That is the closed case.'],
        ['Exactly at ℓ = 220', 'That is the flat result.'],
        ['There would be no peaks', 'The sound waves still exist.'],
      ], 'Negative curvature makes distant rulers look smaller.', 'Multipole'),
    ],
  },
  {
    id: 'cos-u4-4-1',
    title: 'Evidence for Dark Matter',
    core: r`**Clusters.** In the 1930s Fritz Zwicky measured galaxy speeds in the Coma cluster. A bound cluster obeys the virial theorem, and with line-of-sight dispersion $\sigma$ and radius $R$ its mass is roughly
$$M\approx\frac{3\sigma^2R}{G}.$$
For $\sigma=1000$ km/s and $R=1$ Mpc this is about $7\times10^{14}$ M☉, far more than the stars and gas show.

**Rotation curves.** In the 1970s Vera Rubin and others found that spiral galaxies rotate at nearly constant speeds far beyond their visible discs. A circular speed $v$ at radius $R$ needs an enclosed mass
$$M(<R)=\frac{v^2R}{G},$$
which keeps growing with $R$: the galaxy sits in a large halo of unseen matter.

**Gravitational lensing.** Mass bends light by an angle $4GM/(c^2b)$ at impact parameter $b$. Clusters distort the images of background galaxies, measuring their total mass directly; the Bullet Cluster shows the lensing mass separated from the hot gas that holds most of the ordinary matter.

**The CMB and nucleosynthesis.** Big Bang nucleosynthesis and the CMB peaks give the ordinary (baryonic) density $\Omega_bh^2\approx0.0224$, while the CMB gives the cold dark matter density $\Omega_ch^2\approx0.120$: about 5.4 times more. So about 84 % of all matter is not made of atoms. Candidates include new particles that rarely interact (such as WIMPs or axions); dim ordinary objects cannot supply this much without spoiling nucleosynthesis.`,
    terms: [
      ['Dark matter', 'Matter that has gravity but emits no light; about 84 % of all matter.'],
      ['Virial theorem', 'For a bound system, M ≈ 3σ²R/G from the velocity dispersion and size.'],
      ['Rotation curve', 'Circular speed against radius; flat curves imply growing enclosed mass.'],
      ['Gravitational lensing', 'Bending of light by mass, through 4GM/(c²b).'],
      ['Baryonic matter', 'Ordinary matter made of atoms; Ωbh² ≈ 0.0224.'],
    ],
    math: [
      [r`M\approx3\sigma^2R/G`, 'Virial cluster mass.'],
      [r`M(<R)=v^2R/G`, 'Mass inside a circular orbit.'],
      [r`\alpha=\frac{4GM}{c^2b}`, 'Light bending angle.'],
    ],
    example: {
      title: 'Weighing a cluster',
      q: r`A cluster has $\sigma=1000$ km/s and $R=1$ Mpc. Estimate its mass.`,
      a: r`$3\times(10^6)^2\times3.086\times10^{22}/6.674\times10^{-11}\approx1.39\times10^{45}$ kg $\approx7.0\times10^{14}$ M☉.`,
    },
    pitfall: ['“Dark matter is just dark gas and dust.”', 'Gas and dust are baryons; nucleosynthesis and the CMB fix the baryon density at about a sixth of the matter, and hot gas in clusters is in fact seen in X-rays.'],
    extension: ['Modified gravity', 'Theories such as MOND change gravity at low accelerations to explain rotation curves without dark matter, but struggle with clusters, lensing and the CMB peaks.'],
    checks: [
      { p: 'A cluster has σ = 1000 km/s and R = 1 Mpc. What is 3σ²R/G, in units of 10¹⁴ M☉? Two decimals.', hint: 'Use SI units, then divide by 1.989 × 10³⁰ kg.', num: 6.97, tol: 0.03, why: '≈ 1.387 × 10⁴⁵ kg ≈ 6.97 × 10¹⁴ M☉.' },
      { p: 'How many times larger is Ωch² = 0.120 than Ωbh² = 0.0224? Two decimals.', hint: 'Divide.', num: 5.36, tol: 0.01, why: '0.120/0.0224 ≈ 5.36.' },
    ],
    qs: [
      nq('application', 'A galaxy rotates at 200 km/s at 30 kpc. What mass lies inside, in units of 10¹¹ M☉? Two decimals.', 2.79, 0.02, r`$(2\times10^5)^2\times9.258\times10^{20}/G\approx5.55\times10^{41}$ kg $\approx2.79\times10^{11}$ M☉.`, 'Rotation curve'),
      nq('application', 'A mass of 10¹⁴ M☉ deflects light passing 100 kpc away. What is 4GM/(c²b), in arcseconds? One decimal.', 39.5, 0.3, r`$1.914\times10^{-4}$ rad $\approx39.5''$.`, 'Gravitational lensing'),
      nq('application', 'With Ωch² = 0.120 and Ωbh² = 0.0224, what fraction of all matter is dark? Three decimals.', 0.843, 0.001, r`$0.120/0.1424\approx0.843$.`, 'Dark matter'),
      mc('concept', 'Why does a flat rotation curve imply unseen mass?', [
        ['M(<R) = v²R/G grows with R, although the visible light has run out', 'Correct.'],
        ['Because stars far out are moving too slowly', 'They move too fast for the visible mass.'],
        ['Because galaxies are expanding', 'Galaxies are bound and do not expand.'],
        ['Because the disc is tilted', 'Tilt is corrected for in the measurement.'],
      ], 'Keplerian falloff v ∝ R^(−1/2) would be expected if the light traced the mass.', 'Rotation curve'),
      mc('transfer', 'A dwarf galaxy has stars moving with σ = 10 km/s within 300 pc. What does the virial estimate suggest?', [
        ['About 2 × 10⁷ M☉, far above its stellar mass of about 10⁶ M☉: dark-matter dominated', 'Correct.'],
        ['About 10⁶ M☉, so no dark matter', 'Compute 3σ²R/G.'],
        ['About 10¹² M☉', 'That is a large galaxy’s mass.'],
        ['The virial theorem cannot be used for dwarfs', 'It applies to any bound system.'],
      ], 'Dwarf galaxies are among the most dark-matter dominated objects known.', 'Virial theorem'),
      mc('interpretation', 'In the Bullet Cluster, lensing mass lies with the galaxies, apart from the X-ray gas. Why is this telling?', [
        ['Most of the ordinary mass is in the gas, so the lensing mass must be something else', 'Correct.'],
        ['It shows the gas has no mass', 'The gas is the main ordinary mass.'],
        ['It proves gravity is modified', 'It is hard to explain with modified gravity alone.'],
        ['It shows lensing is unreliable', 'Lensing maps agree across methods.'],
      ], 'Collisionless dark matter passed through; the gas was slowed by the collision.', 'Gravitational lensing'),
    ],
  },
  {
    id: 'cos-u4-4-2',
    title: 'Accelerating Expansion',
    core: r`**Supernovae as standard candles.** Type Ia supernovae peak at nearly the same luminosity. In 1998 two teams (led by Saul Perlmutter, and by Brian Schmidt and Adam Riess) found that distant ones are about 0.25 mag fainter than a decelerating universe predicts. A magnitude difference $\Delta m$ means a distance larger by $10^{\Delta m/5}$, here 12 %. The expansion is accelerating; the 2011 Nobel Prize followed.

**Luminosity distance.** In a flat universe the comoving distance is
$$D_C=\frac{c}{H_0}\int_0^z\frac{dz'}{E(z')},\qquad E(z)=\sqrt{\Omega_m(1+z)^3+\Omega_\Lambda},$$
and the luminosity distance is $D_L=(1+z)D_C$. For 0.3 and 0.7, $D_L(0.5)\approx2833$ Mpc.

**Dark energy.** The simplest explanation is a cosmological constant: a vacuum energy with constant density, $\rho_\Lambda=\Omega_\Lambda\rho_c\approx6.4\times10^{-27}$ kg/m³, and negative pressure $p=-\rho c^2$ ($w=-1$). Its density stays fixed while matter dilutes as $(1+z)^3$.

**When it took over.** Matter and Λ had equal densities at
$$1+z=(\Omega_\Lambda/\Omega_m)^{1/3},$$
$z\approx0.33$. Acceleration began earlier, when $\Omega_m(1+z)^3=2\Omega_\Lambda$, at $z\approx0.67$, about 6 billion years ago. Later evidence (the CMB, baryon acoustic oscillations) agrees independently.`,
    terms: [
      ['Type Ia supernova', 'A white-dwarf explosion of nearly standard peak luminosity, used as a standard candle.'],
      ['Luminosity distance', 'D_L = (1 + z)D_C, the distance from flux and luminosity.'],
      ['Dark energy', 'The component driving acceleration; ΩΛ ≈ 0.7.'],
      ['Cosmological constant', 'Λ: vacuum energy of constant density with w = −1.'],
      ['Equation of state', 'w = p/(ρc²); w < −1/3 accelerates the expansion.'],
    ],
    math: [
      [r`D_L=(1+z)\frac c{H_0}\int_0^z\frac{dz'}{E(z')}`, 'Luminosity distance in a flat universe.'],
      [r`1+z_{acc}=(2\Omega_\Lambda/\Omega_m)^{1/3}`, 'Onset of acceleration.'],
      [r`d_2/d_1=10^{\Delta m/5}`, 'Distance ratio from a magnitude difference.'],
    ],
    example: {
      title: 'How much fainter?',
      q: r`Supernovae appear 0.25 mag fainter than expected. How much farther are they?`,
      a: r`$10^{0.25/5}=10^{0.05}\approx1.122$: about 12 % farther.`,
    },
    pitfall: ['“Dark energy is a kind of dark matter.”', 'Dark matter clumps and has gravity that pulls; dark energy is smooth and drives acceleration. They are separate components.'],
    extension: ['Is w exactly −1?', 'Surveys measure w to a few per cent; recent baryon acoustic oscillation data hint that dark energy might evolve, which would rule out a pure cosmological constant.'],
    checks: [
      { p: 'Supernovae appear 0.25 mag fainter than expected. By what factor are they farther? Three decimals.', hint: '10^(Δm/5).', num: 1.122, tol: 0.001, why: '10^0.05 ≈ 1.122.' },
      { p: 'For Ωm = 0.3 and ΩΛ = 0.7, at what redshift did acceleration begin? Three decimals.', hint: 'Ωm(1 + z)³ = 2ΩΛ.', num: 0.671, tol: 0.002, why: '(1.4/0.3)^(1/3) − 1 ≈ 0.671.' },
    ],
    qs: [
      nq('application', 'At what redshift were matter and Λ equally dense, for Ωm = 0.3 and ΩΛ = 0.7? Three decimals.', 0.326, 0.002, r`$(0.7/0.3)^{1/3}-1\approx0.326$.`, 'Cosmological constant'),
      nq('application', 'What is ρΛ for ΩΛ = 0.7 and H₀ = 70, in units of 10⁻²⁷ kg/m³? Two decimals.', 6.44, 0.01, r`$0.7\times9.20\times10^{-27}$.`, 'Dark energy'),
      nq('application', 'What is the luminosity distance to z = 0.5 for H₀ = 70, Ωm = 0.3, ΩΛ = 0.7, in Mpc?', 2833, 3, r`$D_C\approx1888.6$ Mpc, so $D_L=1.5\,D_C\approx2833$ Mpc.`, 'Luminosity distance'),
      mc('concept', 'Why does a cosmological constant come to dominate over matter?', [
        ['Its density stays fixed while matter dilutes as the volume grows', 'Correct.'],
        ['It is created by galaxies', 'It is a property of space.'],
        ['Matter turns into dark energy', 'No such conversion occurs.'],
        ['Because Λ grows as (1 + z)³', 'It is constant.'],
      ], 'Constant against a falling density means it must win eventually.', 'Cosmological constant'),
      mc('transfer', 'A component has w = 0 (pressureless). Can it cause acceleration?', [
        ['No: acceleration needs w < −1/3', 'Correct.'],
        ['Yes, if it is dense enough', 'More density means more deceleration.'],
        ['Yes, always', 'Ordinary matter decelerates the expansion.'],
        ['Only in a closed universe', 'Geometry does not change the sign.'],
      ], 'w = 0 is just matter.', 'Equation of state'),
      mc('interpretation', 'High-redshift supernovae (z > 1) appear brighter relative to a constant-acceleration model. What does this show?', [
        ['The universe decelerated at early times before accelerating', 'Correct.'],
        ['Supernovae are not standard candles', 'The trend matches ΛCDM well.'],
        ['There is no dark energy', 'The low-z data still require it.'],
        ['Dust makes distant supernovae brighter', 'Dust makes them fainter.'],
      ], 'Matter dominated before z ≈ 0.67.', 'Type Ia supernova'),
    ],
  },
  {
    id: 'cos-u4-4-3',
    title: 'ΛCDM Model',
    core: r`**The standard model of cosmology.** ΛCDM combines a cosmological constant (Λ) with cold dark matter (CDM), ordinary matter and radiation, in a flat universe whose structure grew from tiny, nearly scale-invariant fluctuations.

**Six numbers.** The base model has six free parameters, measured best by the Planck satellite (2018):
- the baryon density $\Omega_bh^2\approx0.0224$;
- the cold dark matter density $\Omega_ch^2\approx0.120$;
- the angular size of the sound horizon (which fixes $H_0\approx67.4$);
- the optical depth to reionisation $\tau\approx0.054$;
- the amplitude $A_s\approx2.1\times10^{-9}$ and tilt $n_s\approx0.965$ of the initial fluctuations.

Everything else follows: $\Omega_m\approx0.315$, $\Omega_\Lambda\approx0.685$, an age of 13.8 Gyr.

**Expansion history.** In a flat ΛCDM universe
$$H(z)=H_0\sqrt{\Omega_m(1+z)^3+\Omega_\Lambda}$$
(radiation matters only at $z\gtrsim3000$), and the age is
$$t_0=\int_0^1\frac{da}{aH(a)}.$$
For $H_0=70$, $\Omega_m=0.3$ it is 13.47 Gyr; for Planck’s values 13.8 Gyr.

**Successes and tensions.** One model fits the CMB peaks, light-element abundances, the large-scale distribution of galaxies and the supernova distances. Open questions remain: what dark matter and dark energy are, the Hubble tension (67 against 73), and some small-scale puzzles in dwarf galaxies.`,
    terms: [
      ['ΛCDM', 'The standard cosmological model: Λ, cold dark matter, baryons, radiation, flat geometry.'],
      ['Cold dark matter', 'Dark matter that moved slowly in the early universe, so it clumps on small scales.'],
      ['Physical density', 'Ωh², the density independent of the uncertain H₀ (h = H₀/100).'],
      ['Spectral index', 'n_s ≈ 0.965, the tilt of the initial fluctuation spectrum.'],
      ['Age of the universe', 't₀ = ∫ da/(aH), 13.8 Gyr for Planck’s parameters.'],
    ],
    math: [
      [r`H(z)=H_0\sqrt{\Omega_m(1+z)^3+\Omega_\Lambda}`, 'Flat ΛCDM expansion rate.'],
      [r`t_0=\int_0^1\frac{da}{aH(a)}`, 'Age.'],
      [r`h=H_0/(100\ \text{km/s/Mpc})`, 'Dimensionless Hubble parameter.'],
    ],
    example: {
      title: 'Expansion rate at z = 1',
      q: r`What is $H(1)$ for $H_0=70$, $\Omega_m=0.3$, $\Omega_\Lambda=0.7$?`,
      a: r`$\sqrt{0.3\times8+0.7}=\sqrt{3.1}\approx1.761$, so $H(1)\approx123.2$ km/s/Mpc.`,
    },
    pitfall: ['“ΛCDM explains what dark matter and dark energy are.”', 'It parametrises their effects very successfully, but says nothing about their physical nature.'],
    extension: ['Extensions', 'Common extensions add curvature, neutrino masses, extra relativistic species or a varying w; so far none is clearly required.'],
    checks: [
      { p: 'How old is a flat universe with H₀ = 70, Ωm = 0.3, ΩΛ = 0.7, in Gyr? Two decimals.', hint: 'Integrate da/(aH).', num: 13.47, tol: 0.02, why: 'Numerical integration gives 13.47 Gyr.' },
      { p: 'What is Ωmh² for Ωm = 0.315 and H₀ = 67.4? Four decimals.', hint: 'h = 0.674.', num: 0.1431, tol: 0.0002, why: '0.315 × 0.4543 ≈ 0.1431.' },
    ],
    qs: [
      nq('application', 'What is H(1)/H₀ for Ωm = 0.3, ΩΛ = 0.7? Three decimals.', 1.761, 0.001, r`$\sqrt{3.1}$.`, 'ΛCDM'),
      nq('application', 'How many free parameters does the base ΛCDM model have?', 6, 0.01, r`$\Omega_bh^2,\ \Omega_ch^2,\ \theta_*,\ \tau,\ A_s,\ n_s$.`, 'ΛCDM'),
      nq('application', 'What is H(z = 1) for H₀ = 70, Ωm = 0.3, ΩΛ = 0.7, in km/s/Mpc? One decimal.', 123.2, 0.2, r`$70\times1.761$.`, 'ΛCDM'),
      mc('concept', 'Why are densities often quoted as Ωh² rather than Ω?', [
        ['Ωh² is the physical density, which the CMB measures directly regardless of H₀', 'Correct.'],
        ['Because h is always exactly 0.7', 'h is measured and uncertain.'],
        ['Because Ω has no meaning', 'It is the fraction of critical density.'],
        ['To make the numbers larger', 'Ωh² is smaller than Ω.'],
      ], 'Ω depends on ρc ∝ H₀², so Ωh² removes that dependence.', 'Physical density'),
      mc('transfer', 'If dark matter were hot (fast-moving, like light neutrinos), what would change?', [
        ['Small structures would be smoothed out and galaxies would form late, top-down', 'Correct.'],
        ['Nothing at all', 'Free-streaming erases small-scale structure.'],
        ['The CMB temperature would rise', 'That is set by the photons.'],
        ['The universe would recollapse', 'Geometry is unchanged.'],
      ], 'Observed early galaxies require cold dark matter.', 'Cold dark matter'),
      mc('interpretation', 'Planck’s ΛCDM fit gives H₀ = 67.4 ± 0.5, while local supernovae give 73.0 ± 1.0. What is the most careful reading?', [
        ['A genuine tension of about 5σ: either systematics or physics beyond base ΛCDM', 'Correct.'],
        ['ΛCDM is ruled out', 'One tension does not rule out the model.'],
        ['The two agree within errors', 'They differ by more than five times the combined error.'],
        ['H₀ is changing with time today', 'H₀ is today’s value; both measure the same thing.'],
      ], 'Hubble tension remains an open problem.', 'ΛCDM'),
    ],
  },
  {
    id: 'cos-u5-5-1',
    title: 'Growth of Perturbations',
    core: r`**Gravitational instability.** A region slightly denser than average pulls in more matter and grows denser still. Write the density contrast as
$$\delta=\frac{\rho-\bar\rho}{\bar\rho}.$$
While $\delta\ll1$, linear theory applies: each Fourier mode grows by the same factor.

**Growth in a matter universe.** In the Einstein–de Sitter model the growing mode is
$$\delta\propto a\propto t^{2/3}.$$
From recombination ($z\approx1100$) to today $\delta$ grows by about 1100. Since the CMB ripples are only $10^{-5}$, baryons alone could not have formed galaxies by today; dark matter, which started clumping before recombination while the baryons were held smooth by the photons, gives the extra head start.

**Growth with Λ.** In ΛCDM growth slows once Λ dominates. The growth factor
$$D(a)\propto H(a)\int_0^a\frac{da'}{[a'H(a')]^3}$$
is about 0.78 times the matter-only value today for $\Omega_m=0.3$.

**Collapse.** When the linear $\delta$ reaches about 1.686, the real (nonlinear) region has collapsed into a bound halo. The clustering amplitude is quoted as $\sigma_8$, the rms fluctuation in spheres of $8h^{-1}$ Mpc, about 0.8; such a sphere holds a mean mass of a few $\times10^{14}$ M☉, a galaxy cluster.`,
    terms: [
      ['Density contrast', 'δ = (ρ − ρ̄)/ρ̄, the fractional overdensity.'],
      ['Linear growth', 'δ ∝ a in a matter-dominated universe while δ ≪ 1.'],
      ['Growth factor', 'D(a), the linear growth relative to the start; suppressed once Λ dominates.'],
      ['Collapse threshold', 'A linear δ of about 1.686 marks the formation of a bound halo.'],
      ['σ8', 'The rms fluctuation in 8h⁻¹ Mpc spheres, about 0.8.'],
    ],
    math: [
      [r`\delta=(\rho-\bar\rho)/\bar\rho`, 'Density contrast.'],
      [r`\delta\propto a\propto t^{2/3}`, 'Matter-era growth.'],
      [r`\delta_c\approx1.686`, 'Linear collapse threshold.'],
    ],
    example: {
      title: 'From recombination to today',
      q: r`In a matter-only universe, by how much does $\delta$ grow from $z=1000$ to $z=0$?`,
      a: r`$\delta\propto a=1/(1+z)$: the factor is $1001$.`,
    },
    pitfall: ['“Gravity makes dense regions collapse immediately.”', 'Expansion fights the collapse; in an expanding universe growth is a slow power law, not exponential.'],
    extension: ['The S8 tension', 'Weak-lensing surveys find slightly weaker clustering than the CMB predicts; whether this is a real discrepancy is still being tested.'],
    checks: [
      { p: 'In an Einstein–de Sitter universe, by what factor does δ grow from z = 1000 to today?', hint: 'δ ∝ a.', num: 1001, tol: 0.5, why: '(1 + 1000)/1 = 1001.' },
      { p: 'In a matter-only universe the time doubles. By what factor does δ grow? Three decimals.', hint: 'δ ∝ t^(2/3).', num: 1.587, tol: 0.001, why: '2^(2/3) ≈ 1.587.' },
    ],
    qs: [
      nq('application', 'If δ = 1 today in a matter-only universe, what was it at z = 1100, in units of 10⁻⁴? Two decimals.', 9.08, 0.02, r`$1/1101\approx9.08\times10^{-4}$.`, 'Linear growth'),
      nq('application', 'For flat ΛCDM with Ωm = 0.3, what is the growth factor today relative to the matter-only value? Three decimals.', 0.779, 0.002, r`$\tfrac52\Omega_mE(1)\int_0^1da/(aE)^3\approx0.779$.`, 'Growth factor'),
      nq('application', 'What mean mass lies in a sphere of radius 8/h Mpc for h = 0.7 and Ωm = 0.3, in units of 10¹⁴ M☉? Two decimals.', 2.55, 0.02, r`$R=11.43$ Mpc, $\Omega_m\rho_c\approx4.08\times10^{10}$ M☉/Mpc³, $M\approx2.55\times10^{14}$ M☉.`, 'σ8'),
      mc('concept', 'Why did dark matter give structure a head start over baryons?', [
        ['It does not interact with light, so it clumped while the baryons were held smooth by photons', 'Correct.'],
        ['It is denser per particle', 'Density per particle is not the reason.'],
        ['It started with larger ripples', 'All components started with similar ripples.'],
        ['It collapses faster because it is hot', 'Hot dark matter would smooth structure.'],
      ], 'Baryons fell into dark-matter wells after recombination.', 'Density contrast'),
      mc('transfer', 'In a universe dominated by Λ from early times, what would happen to structure?', [
        ['Growth would stall early, and few galaxies would form', 'Correct.'],
        ['Structures would grow faster', 'Accelerated expansion suppresses growth.'],
        ['Nothing would change', 'Growth depends on the expansion history.'],
        ['All matter would collapse into one black hole', 'Λ drives matter apart.'],
      ], 'Growth needs matter domination.', 'Growth factor'),
      mc('interpretation', 'The CMB ripples are 10⁻⁵ and linear growth since recombination is about 1000. Why is that not a problem?', [
        ['Dark-matter fluctuations were already larger at recombination', 'Correct.'],
        ['Because the ripples were measured wrongly', 'They are measured well.'],
        ['Because galaxies formed before recombination', 'They formed long after.'],
        ['Because δ grows exponentially', 'It grows as a power law.'],
      ], 'Baryon-only growth would reach only δ ≈ 0.01 today.', 'Linear growth'),
    ],
  },
  {
    id: 'cos-u5-5-2',
    title: 'Large-Scale Structure',
    core: r`**The cosmic web.** Redshift surveys such as SDSS show galaxies arranged in walls and filaments around voids up to 50 Mpc across, with clusters at the junctions. On scales above a few hundred Mpc the universe becomes uniform, as the cosmological principle assumes.

**The correlation function.** The excess probability of finding a galaxy at distance $r$ from another is
$$\xi(r)\approx\left(\frac r{r_0}\right)^{-1.8},\qquad r_0\approx5h^{-1}\ \text{Mpc}.$$
At $r=r_0$ the clustering doubles the chance; at twice that distance it adds about 29 %.

**Baryon acoustic oscillations.** The same sound waves that made the CMB peaks left a preferred separation in galaxy pairs: a bump in $\xi(r)$ at the sound horizon, about 147 Mpc. Seen at redshift $z$ it subtends
$$\theta=\frac{r_s}{D_C(z)},$$
about 4.5° at $z=0.5$. As a standard ruler it measures the expansion history, independently of supernovae.

**Redshift-space distortions.** A survey measures redshifts, not distances. A peculiar velocity $v$ shifts the inferred distance by $v/H_0$: 500 km/s moves a galaxy about 7 Mpc. Clusters look stretched along the line of sight (“fingers of God”), and large-scale infall squashes structures, which measures the growth rate.`,
    terms: [
      ['Cosmic web', 'The network of filaments, walls, clusters and voids traced by galaxies.'],
      ['Correlation function', 'ξ(r), the excess probability of galaxy pairs at separation r.'],
      ['Baryon acoustic oscillations', 'The preferred 147 Mpc pair separation from early sound waves.'],
      ['Redshift-space distortions', 'Distortions of survey maps by peculiar velocities.'],
      ['Cosmological principle', 'On large enough scales the universe is homogeneous and isotropic.'],
    ],
    math: [
      [r`\xi(r)=(r/r_0)^{-1.8}`, 'Galaxy correlation function.'],
      [r`\theta_{BAO}=r_s/D_C(z)`, 'Angular BAO scale.'],
      [r`\Delta d=v/H_0`, 'Distance shift from peculiar velocity.'],
    ],
    example: {
      title: 'The BAO ruler at z = 0.5',
      q: r`$D_C(0.5)\approx1889$ Mpc. What angle does 147 Mpc subtend?`,
      a: r`$147/1889\approx0.0778$ rad $\approx4.46°$.`,
    },
    pitfall: ['“Voids are completely empty.”', 'Voids are underdense, with a density perhaps 10–20 % of the mean, and contain faint galaxies.'],
    extension: ['DESI', 'The Dark Energy Spectroscopic Instrument is mapping tens of millions of galaxies and quasars to measure BAO at many redshifts and test whether dark energy evolves.'],
    checks: [
      { p: 'What angle does the 147 Mpc BAO scale subtend at z = 0.5 (D_C = 1888.6 Mpc), in degrees? Two decimals.', hint: 'θ = r/D_C, then degrees.', num: 4.46, tol: 0.01, why: '0.0778 rad ≈ 4.46°.' },
      { p: 'A survey reaches number density 0.01 per Mpc³. How many galaxies lie in a sphere of radius 100 Mpc? Round to a whole number.', hint: 'n × (4/3)πR³.', num: 41888, tol: 1, why: '0.01 × 4.1888 × 10⁶ ≈ 41 888.' },
    ],
    qs: [
      nq('application', 'What is the comoving distance to z = 0.5 for H₀ = 70, Ωm = 0.3, ΩΛ = 0.7, in Mpc?', 1889, 2, r`$\frac{c}{H_0}\int_0^{0.5}dz/E\approx1888.6$ Mpc.`, 'Baryon acoustic oscillations'),
      nq('application', 'With ξ(r) = (r/5)^−1.8 (r in h⁻¹ Mpc), what is ξ at 10 h⁻¹ Mpc? Four decimals.', 0.2872, 0.0005, r`$2^{-1.8}\approx0.2872$.`, 'Correlation function'),
      nq('application', 'A galaxy has a 500 km/s peculiar velocity. How far is its inferred distance shifted for H₀ = 70, in Mpc? Two decimals.', 7.14, 0.01, r`$500/70\approx7.14$ Mpc.`, 'Redshift-space distortions'),
      mc('concept', 'Why does the BAO feature measure the expansion history?', [
        ['It is a fixed comoving length, so its observed angle and redshift extent give distances and H(z)', 'Correct.'],
        ['Because it changes size with time', 'Its comoving size is fixed.'],
        ['Because it is a source of light', 'It is a statistical feature of galaxy pairs.'],
        ['Because it is a supernova', 'That is a standard candle, not a ruler.'],
      ], 'A standard ruler at many redshifts maps D(z).', 'Baryon acoustic oscillations'),
      mc('transfer', 'A survey finds no structure larger than 300 Mpc and ever smaller fluctuations on bigger scales. What does that support?', [
        ['The cosmological principle', 'Correct.'],
        ['A universe with a centre', 'The opposite.'],
        ['A fractal universe without limit', 'Homogeneity on large scales rules that out.'],
        ['That dark energy clumps', 'This says nothing about that.'],
      ], 'Homogeneity on large scales is what the Friedmann models assume.', 'Cosmological principle'),
      mc('interpretation', 'A redshift map shows a cluster elongated along our line of sight. Why?', [
        ['The galaxies’ random orbital speeds spread their redshifts', 'Correct.'],
        ['The cluster really points at the Milky Way', 'Every cluster shows it, whatever the direction.'],
        ['Gravitational lensing', 'Lensing changes images, not redshifts.'],
        ['The cluster is expanding with the Hubble flow', 'Clusters are bound.'],
      ], 'Fingers of God are a redshift-space effect.', 'Redshift-space distortions'),
    ],
  },
];

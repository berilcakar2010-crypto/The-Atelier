import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Astrophysics Units 4–6: the interstellar medium, galactic dynamics and
 * high-energy astrophysics. Constants as in aphA.ts, plus 1 pc =
 * 3.086 × 10¹⁶ m, 1 AU = 1.496 × 10¹¹ m, e = 1.602 × 10⁻¹⁹ C.
 */
export const aphB: NoteSpec[] = [
  {
    id: 'aph-u4-4-1',
    title: 'Phases of the Interstellar Medium',
    core: r`**What lies between the stars.** The interstellar medium (ISM) is gas, about 99 % by mass, and dust, about 1 %, together some 10–15 % of the Milky Way disc’s visible mass. It is very far from uniform.

**Phases.** Roughly in pressure balance, with $nT$ of a few thousand K cm⁻³:
- **cold molecular clouds**, 10–20 K, $n\sim10^2$–$10^6$ cm⁻³, where stars form;
- **cold neutral medium**, about 100 K and 30 cm⁻³;
- **warm neutral and ionised medium**, about 8000 K and 0.1–0.5 cm⁻³;
- **hot ionised medium**, about $10^6$ K and $10^{-3}$ cm⁻³, heated by supernovae.
Since pressure is $nkT$, gas at $10^6$ K in balance with warm gas at 8000 K and 0.4 cm⁻³ has density $0.4\times8000/10^6=0.0032$ cm⁻³.

**The 21-cm line.** In neutral hydrogen, the electron and proton spins flip from parallel to antiparallel, emitting a photon at 1420.4 MHz ($\lambda=21.1$ cm). Its energy is only 5.9 μeV, equivalent to 0.068 K, so even cold gas populates both levels. The transition is extremely slow (about 11 million years per atom), but there is so much hydrogen that the line is bright, and radio waves pass through dust: 21-cm maps trace neutral gas across the whole Galaxy.

**HII regions.** A hot star emitting $Q$ ionising photons per second ionises a sphere in which recombinations balance ionisations, the Strömgren sphere:
$$R_S=\Big(\frac{3Q}{4\pi n^2\alpha_B}\Big)^{1/3},$$
with recombination coefficient $\alpha_B\approx2.6\times10^{-19}$ m³/s at $10^4$ K. For an O star with $Q=10^{49}$ s⁻¹ in gas of $10^2$ cm⁻³ it is about 3 pc.

**Dust.** Grains of silicate and carbon, about 0.1 μm across, absorb and scatter starlight, making distant stars dimmer (about 1 magnitude per kiloparsec in the disc) and redder, and re-emit the energy in the infrared.`,
    terms: [
      ['Interstellar medium', 'The gas and dust between the stars.'],
      ['21-cm line', 'The hyperfine spin-flip line of neutral hydrogen at 1420.4 MHz.'],
      ['HII region', 'Gas ionised by hot young stars.'],
      ['Strömgren sphere', 'The ionised sphere round a star in which recombinations balance ionisations.'],
      ['Interstellar extinction', 'Dimming and reddening of starlight by dust.'],
    ],
    math: [
      [r`P=nkT`, 'Gas pressure.'],
      [r`R_S=\Big(\frac{3Q}{4\pi n^2\alpha_B}\Big)^{1/3}`, 'Strömgren radius.'],
      [r`F/F_0=10^{-0.4A}`, 'Extinction of A magnitudes.'],
    ],
    example: {
      title: 'Hot gas in balance',
      q: 'Warm gas at 8000 K has 0.4 particles per cm³. What density does hot gas at 10⁶ K need for the same pressure?',
      a: r`$n_h=0.4\times8000/10^6=3.2\times10^{-3}$ cm⁻³.`,
    },
    pitfall: ['“Space between the stars is empty.”', 'It is an extremely good vacuum by Earth standards, but it holds enough gas to form all future stars and to dim the Galactic centre by about 30 magnitudes in visible light.'],
    extension: ['Spin temperature', 'The ratio of the two 21-cm levels defines a spin temperature. In cold clouds it is close to the gas temperature, so 21-cm absorption against radio sources measures how cold the gas is.'],
    checks: [
      { p: 'What is the energy of a 21-cm photon (1420.4 MHz), in μeV? Two decimals.', hint: 'E = hν.', num: 5.87, tol: 0.01, why: '6.626 × 10⁻³⁴ × 1.4204 × 10⁹ J ≈ 5.87 μeV.' },
      { p: 'Hot gas at 10⁶ K is in pressure balance with warm gas at 8000 K and 0.4 cm⁻³. What is the hot gas density, in units of 10⁻³ cm⁻³? One decimal.', hint: 'nT is the same.', num: 3.2, tol: 0.01, why: '0.4 × 8000/10⁶ = 3.2 × 10⁻³ cm⁻³.' },
    ],
    qs: [
      nq('application', 'An O star emits Q = 10⁴⁹ ionising photons per second into gas of n = 10⁸ m⁻³, with α_B = 2.6 × 10⁻¹⁹ m³/s. What is the Strömgren radius, in parsecs? Two decimals.', 3.15, 0.01, r`$(3\times10^{49}/(4\pi\times10^{16}\times2.6\times10^{-19}))^{1/3}\approx9.72\times10^{16}$ m ≈ 3.15 pc.`, 'Strömgren sphere'),
      nq('application', 'With 1 magnitude of extinction per kpc, what fraction of its light reaches us from a star 3 kpc away? Four decimals.', 0.0631, 0.0001, r`$10^{-0.4\times3}\approx0.0631$.`, 'Interstellar extinction'),
      nq('application', 'What temperature hν/k corresponds to the 21-cm photon energy, in kelvin? Four decimals.', 0.0682, 0.0001, r`$6.626\times10^{-34}\times1.4204\times10^9/1.381\times10^{-23}\approx0.0682$ K.`, '21-cm line'),
      mc('concept', 'Why can gas at 100 K and gas at a million kelvin coexist side by side?', [
        ['They are in rough pressure balance: the hot gas is far less dense', 'Correct.'],
        ['They are separated by walls of dust', 'Dust does not confine gas.'],
        ['The hot gas is moving too fast to mix', 'Speed alone does not prevent mixing.'],
        ['The cold gas is held by magnetic fields alone', 'Fields help, but pressure balance is the main reason.'],
      ], 'nT is similar across the phases.', 'Interstellar medium'),
      mc('transfer', 'The same O star sits in gas 8 times denser. How does its Strömgren radius change?', [
        ['It shrinks by a factor of 4', 'Correct.'],
        ['It shrinks by a factor of 8', 'R_S ∝ n^(−2/3).'],
        ['It shrinks by a factor of 2', 'That would be n^(−1/3).'],
        ['It stays the same', 'Denser gas recombines faster.'],
      ], 'R_S ∝ n^(−2/3), and 8^(2/3) = 4.', 'Strömgren sphere'),
      mc('interpretation', 'Optical images show dark lanes across the Milky Way, but 21-cm maps show gas filling them. What does that show?', [
        ['Dust blocks visible light while radio waves pass through, revealing the gas', 'Correct.'],
        ['The dark lanes are empty of stars', 'Stars are hidden, not absent.'],
        ['21-cm maps are wrong in those regions', 'Radio waves pass dust freely.'],
        ['The gas is hotter in the lanes', 'Darkness comes from dust, not temperature.'],
      ], 'Radio waves are far longer than dust grains.', '21-cm line'),
    ],
  },
  {
    id: 'aph-u4-4-2',
    title: 'Jeans Instability and Star Formation',
    core: r`**Gravity against pressure.** A cloud collapses if its gravitational energy outweighs its thermal energy. Applying the virial theorem to a uniform sphere of temperature $T$, density $\rho$ and mean particle mass $\mu m_H$ gives the Jeans mass
$$M_J=\Big(\frac{5kT}{G\mu m_H}\Big)^{3/2}\Big(\frac{3}{4\pi\rho}\Big)^{1/2}$$
and the Jeans length $\lambda_J=\sqrt{15kT/(4\pi G\mu m_H\rho)}$. Clouds more massive (or larger) than these collapse.

**A molecular cloud core.** With $T=10$ K, $n=10^{10}$ m⁻³ ($10^4$ cm⁻³) and $\mu=2.33$ (molecular hydrogen with helium), $\rho=n\mu m_H$ and $M_J\approx5$ M☉, $\lambda_J\approx0.13$ pc. The sound speed $\sqrt{kT/\mu m_H}$ is only about 0.19 km/s.

**How fast.** A pressureless sphere collapses in the free-fall time
$$t_{ff}=\sqrt{\frac{3\pi}{32G\rho}},$$
which depends only on density: about 340 000 years for the core above.

**Fragmentation.** As a cloud collapses and stays cold (it radiates efficiently while transparent), $\rho$ rises and $M_J\propto T^{3/2}\rho^{-1/2}$ falls, so pieces of the cloud become unstable on their own. This hierarchical fragmentation explains why stars form in clusters. It stops when the fragments become opaque and heat up.

**Inefficiency.** Turbulence, magnetic fields and the feedback of young stars (winds, radiation, supernovae) mean that only a few per cent of a cloud’s mass ends up in stars per free-fall time.`,
    terms: [
      ['Jeans mass', 'The minimum mass of a uniform cloud that collapses under its own gravity.'],
      ['Jeans length', 'The minimum size of a region that collapses.'],
      ['Free-fall time', 'The collapse time of a pressureless sphere, √(3π/32Gρ).'],
      ['Molecular cloud', 'A cold, dense cloud of mostly H₂ where stars form.'],
      ['Fragmentation', 'Break-up of a collapsing cloud as the Jeans mass falls.'],
    ],
    math: [
      [r`M_J=\Big(\frac{5kT}{G\mu m_H}\Big)^{3/2}\Big(\frac{3}{4\pi\rho}\Big)^{1/2}`, 'Jeans mass.'],
      [r`t_{ff}=\sqrt{\frac{3\pi}{32G\rho}}`, 'Free-fall time.'],
      [r`c_s=\sqrt{kT/\mu m_H}`, 'Isothermal sound speed.'],
    ],
    example: {
      title: 'The Jeans mass of a cloud core',
      q: r`Find $M_J$ for $T=10$ K, $n=10^{10}$ m⁻³ and $\mu=2.33$.`,
      a: r`$\rho=10^{10}\times2.33\times1.674\times10^{-27}=3.90\times10^{-17}$ kg/m³; $M_J\approx1.07\times10^{31}$ kg ≈ 5.4 M☉.`,
    },
    pitfall: ['“Bigger clouds take longer to collapse.”', 'The free-fall time depends only on density; a huge diffuse cloud is slow because it is diffuse, not because it is big.'],
    extension: ['Magnetic support', 'A magnetic field threading a cloud adds support. The cloud collapses only if its mass-to-flux ratio exceeds a critical value; ambipolar diffusion slowly lets neutral gas slip through the field.'],
    checks: [
      { p: 'What is the Jeans mass for T = 10 K, n = 10¹⁰ m⁻³ and μ = 2.33, in solar masses? Two decimals.', hint: 'ρ = nμm_H; use the formula above.', num: 5.37, tol: 0.01, why: '≈ 1.07 × 10³¹ kg ≈ 5.37 M☉.' },
      { p: 'What is the free-fall time for that density, in units of 10⁵ years? Two decimals.', hint: '√(3π/32Gρ) with ρ = 3.90 × 10⁻¹⁷ kg/m³.', num: 3.37, tol: 0.01, why: '≈ 1.06 × 10¹³ s ≈ 3.37 × 10⁵ yr.' },
    ],
    qs: [
      nq('application', 'At fixed density, by what factor does the Jeans mass change when the temperature doubles? Two decimals.', 2.83, 0.01, r`$M_J\propto T^{3/2}$: $2^{1.5}\approx2.83$.`, 'Jeans mass'),
      nq('application', 'What is the Jeans length for the same core, in parsecs? Three decimals.', 0.131, 0.001, r`$\sqrt{15kT/(4\pi G\mu m_H\rho)}\approx4.03\times10^{15}$ m ≈ 0.131 pc.`, 'Jeans length'),
      nq('application', 'What is the isothermal sound speed √(kT/μm_H) at 10 K with μ = 2.33, in km/s? Three decimals.', 0.188, 0.001, r`$\sqrt{1.381\times10^{-23}\times10/(2.33\times1.674\times10^{-27})}\approx188$ m/s.`, 'Molecular cloud'),
      mc('concept', 'What decides whether a cloud collapses?', [
        ['Whether its gravity outweighs its thermal (and other) support', 'Correct.'],
        ['Whether a star is already inside it', 'Collapse is what forms the star.'],
        ['Whether it is moving through the Galaxy', 'Motion alone does not decide it.'],
        ['Whether it is larger than 1 parsec', 'Size matters only compared with the Jeans length.'],
      ], 'M > M_J means gravity wins.', 'Jeans mass'),
      mc('transfer', 'A collapsing cloud stays at 10 K while its density rises 100-fold. What happens to its Jeans mass?', [
        ['It falls tenfold, so smaller fragments can collapse', 'Correct.'],
        ['It rises tenfold', 'M_J ∝ ρ^(−1/2).'],
        ['It stays the same', 'It depends on density.'],
        ['It falls a hundredfold', 'The power is −1/2.'],
      ], 'Isothermal collapse drives fragmentation.', 'Fragmentation'),
      mc('interpretation', 'Clouds turn only a few per cent of their mass into stars per free-fall time. What does that show?', [
        ['Turbulence, magnetic fields and stellar feedback resist collapse', 'Correct.'],
        ['The Jeans criterion is wrong', 'It still sets which regions can collapse.'],
        ['Most gas is too hot to form stars', 'Molecular clouds are cold.'],
        ['Free fall takes longer than the age of the Galaxy', 'It takes about a million years.'],
      ], 'Star formation is slow compared with free fall.', 'Free-fall time'),
    ],
  },
  {
    id: 'aph-u5-5-1',
    title: 'Rotation Curves and Galaxy Mass',
    core: r`**Weighing with orbits.** A star on a circular orbit of radius $r$ at speed $v$ needs a central force $v^2/r$. For a spherical mass distribution only the mass inside matters, so
$$M(<r)=\frac{v^2r}{G}.$$
For the Sun, $v\approx220$ km/s at $R_0\approx8.2$ kpc gives about $9\times10^{10}$ M☉ inside its orbit, and an orbital period $2\pi R_0/v\approx230$ million years.

**Rotation curves.** A plot of $v$ against $r$ is a rotation curve.
- If all the mass were concentrated in the centre, $v\propto r^{-1/2}$ (Keplerian), as for the planets.
- Inside a uniform core, $v\propto r$, like a rigid wheel.
- Measured from stars, HII regions and 21-cm gas, real spiral galaxies have **flat** rotation curves far beyond their visible discs.

**Dark halos.** A flat curve means $M(<r)\propto r$: mass keeps growing where little light is seen. The simplest model is the isothermal sphere with density
$$\rho(r)=\frac{v^2}{4\pi Gr^2}.$$
The Milky Way’s total mass within 50 kpc or so is several times $10^{11}$ M☉, mostly dark matter.

**The Oort constants.** From the Sun’s neighbourhood, differential rotation shows up in the motions of nearby stars through Oort’s constants $A\approx15.3$ and $B\approx-11.9$ km/s/kpc. Their difference is the local angular speed, $\Omega_0=A-B$, so $v_0=(A-B)R_0$; their combination $-(A+B)/(A-B)$ gives the local slope of the curve, close to flat.`,
    terms: [
      ['Rotation curve', 'Circular speed plotted against radius in a galaxy.'],
      ['Enclosed mass', 'The mass inside radius r, v²r/G for a spherical system.'],
      ['Dark matter halo', 'An extended distribution of unseen mass round a galaxy.'],
      ['Isothermal sphere', 'A model halo with ρ ∝ 1/r², giving a flat rotation curve.'],
      ['Oort constants', 'Constants A and B describing differential rotation near the Sun; A − B = Ω₀.'],
    ],
    math: [
      [r`M(<r)=\frac{v^2r}{G}`, 'Enclosed mass.'],
      [r`\rho=\frac{v^2}{4\pi Gr^2}`, 'Isothermal sphere.'],
      [r`\Omega_0=A-B`, 'Local angular speed from the Oort constants.'],
    ],
    example: {
      title: 'How massive is the Galaxy inside the Sun’s orbit?',
      q: 'Use v = 220 km/s and R₀ = 8.2 kpc.',
      a: r`$M=(2.2\times10^5)^2\times8.2\times3.086\times10^{19}/6.674\times10^{-11}\approx1.84\times10^{41}$ kg ≈ $9.2\times10^{10}$ M☉.`,
    },
    pitfall: ['“Stars far from the centre should orbit slowly, as the outer planets do.”', 'That holds only if the mass is concentrated in the centre; flat rotation curves show that galaxies are not like the solar system.'],
    extension: ['Alternatives', 'Modified Newtonian dynamics (MOND) changes gravity at low accelerations instead of adding dark matter. It fits many rotation curves but struggles with clusters, lensing and the CMB.'],
    checks: [
      { p: 'What mass lies inside the Sun’s orbit (v = 220 km/s, R₀ = 8.2 kpc), in units of 10¹⁰ M☉? Two decimals.', hint: 'M = v²r/G with 1 kpc = 3.086 × 10¹⁹ m.', num: 9.23, tol: 0.01, why: '≈ 1.84 × 10⁴¹ kg ≈ 9.23 × 10¹⁰ M☉.' },
      { p: 'What is the Sun’s orbital period round the Galaxy, in millions of years? Nearest whole number.', hint: '2πR₀/v.', num: 229, tol: 1, why: '2π × 2.53 × 10²⁰/2.2 × 10⁵ s ≈ 229 Myr.' },
    ],
    qs: [
      nq('application', 'If the rotation curve stays flat at 220 km/s out to 50 kpc, what mass lies within 50 kpc, in units of 10¹¹ M☉? Two decimals.', 5.63, 0.01, r`$M\propto r$: $9.23\times10^{10}\times50/8.2\approx5.63\times10^{11}$ M☉.`, 'Enclosed mass'),
      nq('application', 'If all the mass inside 8 kpc gave 220 km/s there and none lay outside, what would the speed be at 32 kpc, in km/s?', 110, 0.5, r`Keplerian $v\propto r^{-1/2}$: $220/2=110$ km/s.`, 'Rotation curve'),
      nq('application', 'With A = 15.3 and B = −11.9 km/s/kpc and R₀ = 8.2 kpc, what is the circular speed (A − B)R₀, in km/s? Nearest whole number.', 223, 0.5, r`$27.2\times8.2\approx223$ km/s.`, 'Oort constants'),
      mc('concept', 'Why does a flat rotation curve imply unseen mass?', [
        ['M(<r) = v²r/G grows linearly where little light is seen', 'Correct.'],
        ['Flat curves mean the stars are not orbiting', 'They are orbiting at constant speed.'],
        ['Gas hides the stars', 'The mass is inferred, whatever we see.'],
        ['Galaxies are rotating rigidly', 'Rigid rotation gives v ∝ r.'],
      ], 'Constant v needs enclosed mass ∝ r.', 'Dark matter halo'),
      mc('transfer', 'In a galaxy’s inner kiloparsec, v rises in proportion to r. What does that imply?', [
        ['Roughly uniform density there', 'Correct.'],
        ['All the mass is at the centre', 'That would give v ∝ r^(−1/2).'],
        ['An isothermal halo dominates there', 'That gives a flat curve.'],
        ['No mass there', 'Then v would fall.'],
      ], 'For uniform density M ∝ r³, so v² ∝ r².', 'Rotation curve'),
      mc('interpretation', 'Planets’ speeds fall as r^(−1/2), but stars in the outer Milky Way keep the same speed. What does the contrast show?', [
        ['The Sun dominates the solar system’s mass; the Galaxy’s mass is spread far out', 'Correct.'],
        ['Gravity works differently for stars', 'Same gravity, different mass distribution.'],
        ['The Galaxy is younger', 'Age does not set the curve.'],
        ['Stars are measured less accurately', 'The effect is far larger than the errors.'],
      ], 'The shape of the curve maps where the mass is.', 'Enclosed mass'),
    ],
  },
  {
    id: 'aph-u5-5-2',
    title: 'Stellar Encounters and Relaxation',
    core: r`**Crossing time.** A star moving at the typical speed $v$ crosses a system of size $R$ in
$$t_{\rm cross}=R/v.$$
A globular cluster ($R\approx10$ pc, $v\approx10$ km/s) is crossed in about a million years; a galaxy ($R\approx10$ kpc, $v\approx200$ km/s) in about 50 million.

**Encounters.** As stars pass, each gets small gravitational tugs. A strong encounter, one that changes a star’s path by order 1, needs an approach within
$$r_s=\frac{2Gm}{v^2},$$
about 18 AU for 1 M☉ stars at 10 km/s. Such encounters are rare; the many weak ones add up instead, as a random walk in velocity.

**Relaxation.** The relaxation time is the time for those tugs to change a star’s velocity by about itself. Adding up the weak encounters gives
$$t_{\rm relax}\approx\frac{N}{8\ln N}\,t_{\rm cross}.$$
- For a globular cluster with $N=10^5$, about a billion years: shorter than its age, so the cluster has relaxed.
- For a galaxy with $N=10^{11}$, about $10^{16}$ years: vastly longer than the age of the universe. Galaxies are **collisionless**: stars move in the smooth mean field and keep a memory of how they formed.

**Consequences of relaxation.**
- **Mass segregation**: energy is shared, so heavy stars slow and sink to the centre while light ones move out.
- **Evaporation**: stars that gain enough energy leave, so clusters slowly dissolve.
- **Core collapse**: the centre contracts and heats as stars leave.

**Dynamical friction.** A massive body moving through a sea of lighter ones pulls a wake behind it that drags it back, with a force $\propto M^2\rho/v^2$. It makes satellite galaxies and globular clusters spiral inwards.`,
    terms: [
      ['Crossing time', 'The time to cross a system, R/v.'],
      ['Strong encounter', 'A close pass that deflects a star by order 1, within 2Gm/v².'],
      ['Relaxation time', 'The time for encounters to change a star’s velocity by order itself.'],
      ['Collisionless system', 'A system whose stars move in the smooth mean field, with t_relax far longer than its age.'],
      ['Dynamical friction', 'The drag on a massive body from the wake it raises in lighter bodies.'],
    ],
    math: [
      [r`t_{\rm cross}=R/v`, 'Crossing time.'],
      [r`r_s=\frac{2Gm}{v^2}`, 'Strong-encounter radius.'],
      [r`t_{\rm relax}\approx\frac{N}{8\ln N}t_{\rm cross}`, 'Two-body relaxation time.'],
    ],
    example: {
      title: 'Has a globular cluster relaxed?',
      q: r`$N=10^5$, $R=10$ pc, $v=10$ km/s.`,
      a: r`$t_{\rm cross}=3.086\times10^{17}/10^4$ s ≈ 0.98 Myr; $t_{\rm relax}\approx10^5/(8\ln10^5)\times0.98$ Myr ≈ 1.06 Gyr, much less than its 12 Gyr age.`,
    },
    pitfall: ['“When galaxies collide, their stars smash into each other.”', 'Stars are so small and far apart that almost none collide; galaxies pass through each other and merge through their mean gravity.'],
    extension: ['Where the logarithm comes from', 'Encounters at every impact parameter from r_s to R contribute equally per logarithmic interval; integrating gives ln(R/r_s) ≈ ln N, the Coulomb logarithm.'],
    checks: [
      { p: 'What is the crossing time of a globular cluster with R = 10 pc and v = 10 km/s, in millions of years? Three decimals.', hint: 't = R/v with 1 pc = 3.086 × 10¹⁶ m.', num: 0.978, tol: 0.001, why: '3.086 × 10¹³ s ≈ 0.978 Myr.' },
      { p: 'What is its relaxation time for N = 10⁵, in millions of years? Nearest whole number.', hint: 't_relax = N/(8 ln N) × t_cross.', num: 1062, tol: 2, why: '10⁵/92.1 ≈ 1086 crossings ≈ 1062 Myr.' },
    ],
    qs: [
      nq('application', 'A galaxy has N = 10¹¹, R = 10 kpc and v = 200 km/s. What is its relaxation time, in units of 10¹⁶ years? Two decimals.', 2.41, 0.01, r`$t_{\rm cross}\approx48.9$ Myr; $10^{11}/(8\ln10^{11})\approx4.94\times10^8$ crossings, so about $2.41\times10^{16}$ yr.`, 'Collisionless system'),
      nq('application', 'What is the strong-encounter radius 2Gm/v² for 1 M☉ stars at 10 km/s, in AU? One decimal.', 17.7, 0.1, r`$2\times6.674\times10^{-11}\times1.989\times10^{30}/10^8\approx2.65\times10^{12}$ m ≈ 17.7 AU.`, 'Strong encounter'),
      nq('application', 'How many crossing times N/(8 ln N) does relaxation take for N = 10⁶? Nearest whole number.', 9048, 1, r`$10^6/(8\times13.82)\approx9048$.`, 'Relaxation time'),
      mc('concept', 'Why can a galaxy be treated as collisionless?', [
        ['Its relaxation time is far longer than the age of the universe', 'Correct.'],
        ['Its stars never pass near each other', 'They pass; the tugs just add up too slowly.'],
        ['Dark matter shields the stars', 'Shielding is not the reason.'],
        ['Its stars all move in the same direction', 'Ellipticals are collisionless too.'],
      ], 't_relax ≈ 10¹⁶ yr for N = 10¹¹.', 'Collisionless system'),
      mc('transfer', 'In an old, relaxed globular cluster, where would you expect the heaviest stars?', [
        ['Concentrated towards the centre', 'Correct.'],
        ['Spread evenly', 'Relaxation shares energy, so heavy stars slow down.'],
        ['In the outskirts', 'Light stars move outwards.'],
        ['Ejected from the cluster', 'Light stars are the ones mostly lost.'],
      ], 'Mass segregation follows from energy sharing.', 'Relaxation time'),
      mc('interpretation', 'Simulations show massive satellite galaxies slowly spiralling into their hosts’ centres. Which effect drives that?', [
        ['Dynamical friction from the Milky Way’s halo', 'Correct.'],
        ['Two-body relaxation of the satellite’s stars', 'That acts inside the satellite.'],
        ['Gas drag on the LMC’s stars', 'Stars feel little gas drag.'],
        ['Tidal heating of the Milky Way’s disc', 'That is a different effect.'],
      ], 'A massive satellite drags a wake through the halo.', 'Dynamical friction'),
    ],
  },
  {
    id: 'aph-u6-6-1',
    title: 'Accretion and the Eddington Limit',
    core: r`**Accretion power.** Gas falling from far away onto a body of mass $M$ and radius $R$ releases energy $GMm/R$ per mass $m$. At accretion rate $\dot M$,
$$L_{\rm acc}=\frac{GM\dot M}{R}=\eta\dot Mc^2,\qquad\eta=\frac{GM}{Rc^2}.$$
For a neutron star ($1.4$ M☉, 12 km), $\eta\approx0.17$, some 25 times better than fusion’s 0.7 %. For black holes the efficiency of a disk is set by the innermost stable orbit: about 6 % without spin and up to 42 % for maximal spin; $\eta\approx0.1$ is a common round figure.

**Accretion disks.** Infalling gas has angular momentum, so it settles into a disk. Viscosity (in practice magnetised turbulence) moves angular momentum outwards and lets gas spiral in, heating it. Inner disks round stellar-mass objects glow in X-rays; around supermassive black holes, in ultraviolet.

**The Eddington limit.** Radiation pushes on electrons through Thomson scattering, cross-section $\sigma_T$; gravity pulls on protons, which drag electrons along. The outward force balances gravity when
$$L_{\rm Edd}=\frac{4\pi GMm_pc}{\sigma_T}\approx1.26\times10^{31}\,\frac{M}{M_\odot}\ {\rm W}.$$
Brighter sources blow their own fuel away (for spherical accretion of ionised hydrogen). An Eddington-limited quasar thus gives a minimum black-hole mass: a quasar at $10^{40}$ W needs about $8\times10^8$ M☉.

**Temperatures.** Emitting $L$ as a blackbody from area $4\pi R^2$ gives $T=(L/4\pi R^2\sigma)^{1/4}$: about $2\times10^7$ K for an Eddington-limited neutron star, so X-rays.`,
    terms: [
      ['Accretion', 'Infall of matter onto a body, releasing gravitational energy.'],
      ['Radiative efficiency', 'The fraction η of the rest-mass energy of accreted matter that is radiated.'],
      ['Accretion disk', 'A rotating disk in which gas spirals inwards as it loses angular momentum.'],
      ['Thomson scattering', 'Scattering of light by free electrons, cross-section σ_T = 6.652 × 10⁻²⁹ m².'],
      ['Eddington luminosity', 'The luminosity at which radiation pressure on electrons balances gravity on protons.'],
    ],
    math: [
      [r`L_{\rm acc}=\frac{GM\dot M}{R}`, 'Accretion luminosity.'],
      [r`L_{\rm Edd}=\frac{4\pi GMm_pc}{\sigma_T}`, 'Eddington luminosity.'],
      [r`\dot M=\frac{L}{\eta c^2}`, 'Accretion rate needed for luminosity L.'],
    ],
    example: {
      title: 'Feeding a quasar',
      q: r`A quasar radiates $10^{39}$ W with efficiency 0.1. How much mass does it swallow per year?`,
      a: r`$\dot M=10^{39}/(0.1\times8.988\times10^{16})\approx1.11\times10^{23}$ kg/s ≈ 1.8 M☉ per year.`,
    },
    pitfall: ['“Nothing can be brighter than the Eddington limit.”', 'The limit assumes spherical accretion of ionised hydrogen; disks, beaming and outflows let some sources exceed it.'],
    extension: ['Ultraluminous X-ray sources', 'Some X-ray sources outshine the Eddington limit of a 10 M☉ black hole. Several turned out to be pulsars, so they really are super-Eddington, probably through strong fields and beaming.'],
    checks: [
      { p: 'What is the Eddington luminosity of 1 M☉, in units of 10³¹ W? Two decimals.', hint: '4πGMm_pc/σ_T.', num: 1.26, tol: 0.01, why: '≈ 1.258 × 10³¹ W.' },
      { p: 'What is the accretion efficiency GM/(Rc²) of a 1.4 M☉ neutron star of radius 12 km? Three decimals.', hint: 'Use M = 2.785 × 10³⁰ kg.', num: 0.172, tol: 0.001, why: '6.674 × 10⁻¹¹ × 2.785 × 10³⁰/(1.2 × 10⁴ × 8.988 × 10¹⁶) ≈ 0.172.' },
    ],
    qs: [
      nq('application', 'What is the Eddington luminosity of a 10⁸ M☉ black hole, in units of 10¹² L☉? Two decimals.', 3.29, 0.01, r`$1.258\times10^{39}/3.828\times10^{26}\approx3.29\times10^{12}$ L☉.`, 'Eddington luminosity'),
      nq('application', 'A quasar radiates 10³⁹ W with efficiency 0.1. What is its accretion rate, in M☉ per year? Two decimals.', 1.77, 0.01, r`$1.113\times10^{23}$ kg/s × $3.156\times10^7$ s/yr ÷ $1.989\times10^{30}$ ≈ 1.77.`, 'Radiative efficiency'),
      nq('application', 'A neutron star of radius 10 km radiates 10³¹ W as a blackbody from its whole surface. What is its temperature, in units of 10⁷ K? Two decimals.', 1.94, 0.01, r`$(10^{31}/(4\pi\times10^8\times5.670\times10^{-8}))^{1/4}\approx1.94\times10^7$ K.`, 'Accretion'),
      mc('concept', 'What sets the Eddington limit?', [
        ['Radiation pressure on electrons balancing gravity on protons', 'Correct.'],
        ['The speed of light limiting infall', 'Infall speed is not the limit.'],
        ['The size of the event horizon', 'The limit applies to any accreting body.'],
        ['The available fuel', 'Fuel sets the rate, not the limit.'],
      ], 'Thomson scattering couples radiation to the gas.', 'Eddington luminosity'),
      mc('transfer', 'Why does accretion onto a neutron star release far more energy per kilogram than fusion?', [
        ['Its gravity is so deep that GM/(Rc²) ≈ 0.17, against 0.007 for fusion', 'Correct.'],
        ['Accreted gas also fuses', 'That adds only 0.7 %.'],
        ['Neutron stars convert mass to energy completely', 'Only about 17 % is released.'],
        ['Accretion is magnetic, not gravitational', 'The energy source is gravity.'],
      ], 'Compactness sets the efficiency.', 'Radiative efficiency'),
      mc('interpretation', 'Assuming a quasar shines at its Eddington limit gives its black hole’s mass. Why is that a lower limit?', [
        ['A source below the limit would need an even more massive hole for the same light', 'Correct.'],
        ['Black holes always shine at exactly the limit', 'Many are far below it.'],
        ['Larger masses would collapse', 'Black holes can be more massive.'],
        ['The limit gives an upper limit instead', 'L ≤ L_Edd means M ≥ L/(1.26 × 10³¹ W).'],
      ], 'L ≤ L_Edd ∝ M, so M ≥ L/L_Edd per solar mass.', 'Eddington luminosity'),
    ],
  },
  {
    id: 'aph-u6-6-2',
    title: 'Synchrotron Radiation and Jets',
    core: r`**Gyration.** An electron in a magnetic field $B$ spirals at the gyrofrequency
$$\nu_g=\frac{eB}{2\pi m_e},$$
about 28 Hz in a typical interstellar field of $10^{-9}$ T (10 μG). Slow electrons radiate at $\nu_g$ (cyclotron radiation).

**Synchrotron radiation.** Relativistic electrons with Lorentz factor $\gamma$ beam their radiation into a cone of half-angle $1/\gamma$, so an observer sees short flashes and a broad spectrum peaking near the critical frequency
$$\nu_c=\tfrac32\gamma^2\nu_g\sin\alpha,$$
for pitch angle $\alpha$. With $\gamma=10^4$ in $10^{-9}$ T, $\nu_c\approx4$ GHz: radio. A power-law population of electrons gives a power-law spectrum, and the emission is strongly linearly polarised, a signature of ordered fields. It is the light of radio galaxies, supernova remnants and the Crab Nebula.

**Relativistic jets.** Black holes and neutron stars launch narrow jets at speeds close to $c$. A blob moving at speed $\beta c$ at angle $\theta$ to our line of sight appears to move across the sky at
$$\beta_{\rm app}=\frac{\beta\sin\theta}{1-\beta\cos\theta},$$
because the blob nearly keeps up with its own light, shortening the time between our observations. The maximum, at $\cos\theta=\beta$, is $\gamma\beta$: blobs with $\gamma=10$ can appear to move at almost 10 $c$.

**Doppler beaming.** Light from an approaching jet is boosted by the Doppler factor $\delta=1/[\gamma(1-\beta\cos\theta)]$ to a high power, while the receding counterjet is dimmed. This is why many jets look one-sided.`,
    terms: [
      ['Gyrofrequency', 'The frequency eB/(2πmₑ) at which an electron circles a magnetic field.'],
      ['Synchrotron radiation', 'Beamed, polarised radiation from relativistic electrons spiralling in a magnetic field.'],
      ['Relativistic jet', 'A narrow outflow moving close to the speed of light.'],
      ['Superluminal motion', 'Apparent motion across the sky faster than light, a light-travel-time effect.'],
      ['Doppler beaming', 'Brightening of approaching and dimming of receding relativistic sources.'],
    ],
    math: [
      [r`\nu_g=\frac{eB}{2\pi m_e}`, 'Gyrofrequency.'],
      [r`\nu_c=\tfrac32\gamma^2\nu_g\sin\alpha`, 'Synchrotron critical frequency.'],
      [r`\beta_{\rm app}=\frac{\beta\sin\theta}{1-\beta\cos\theta}`, 'Apparent transverse speed.'],
    ],
    example: {
      title: 'A superluminal blob',
      q: r`A blob moves at $\beta=0.99$ at $10°$ to our line of sight. How fast does it seem to move?`,
      a: r`$0.99\times0.1736/(1-0.99\times0.9848)=0.1719/0.0250\approx6.9\,c$.`,
    },
    pitfall: ['“Superluminal motion means jets break relativity.”', 'Nothing moves faster than light; the blob nearly catches up with its own light, compressing the arrival times.'],
    extension: ['Synchrotron self-absorption', 'At low frequencies a compact source absorbs its own synchrotron light, and the spectrum turns over. The turnover frequency and angular size give the magnetic field.'],
    checks: [
      { p: 'A blob moves at β = 0.99 at 10° to the line of sight. What is its apparent speed, in units of c? Two decimals.', hint: 'β sin θ/(1 − β cos θ).', num: 6.87, tol: 0.01, why: '0.1719/0.02504 ≈ 6.87.' },
      { p: 'What is the largest apparent speed for γ = 10, in units of c? Two decimals.', hint: 'The maximum is γβ.', num: 9.95, tol: 0.01, why: 'γβ = √(γ² − 1) = √99 ≈ 9.95.' },
    ],
    qs: [
      nq('application', 'At what angle to the line of sight does a γ = 10 blob appear fastest, in degrees? Two decimals.', 5.74, 0.01, r`$\cos\theta=\beta=\sqrt{0.99}$, $\theta\approx5.74°$.`, 'Superluminal motion'),
      nq('application', 'What is the electron gyrofrequency in a 10⁻⁹ T field, in Hz? One decimal.', 28, 0.1, r`$1.602\times10^{-19}\times10^{-9}/(2\pi\times9.109\times10^{-31})\approx28.0$ Hz.`, 'Gyrofrequency'),
      nq('application', 'What is the critical frequency for γ = 10⁴ electrons at 90° pitch in that field, in GHz? Two decimals.', 4.2, 0.01, r`$1.5\times10^8\times27.99\approx4.20\times10^9$ Hz.`, 'Synchrotron radiation'),
      mc('concept', 'Why can a jet blob appear to move faster than light?', [
        ['It nearly keeps up with its own light, compressing the arrival times', 'Correct.'],
        ['It really moves faster than light', 'Its speed is below c.'],
        ['Gravitational lensing magnifies its motion', 'Lensing is not the reason.'],
        ['The distance to the source is wrong', 'Correct distances still give superluminal speeds.'],
      ], 'The light-travel time shrinks as the blob approaches.', 'Superluminal motion'),
      mc('transfer', 'A radio galaxy shows a bright jet on one side and no visible counterjet. What is the likely reason?', [
        ['Doppler beaming brightens the approaching jet and dims the receding one', 'Correct.'],
        ['The black hole launched only one jet', 'Jets are usually launched in pairs.'],
        ['Dust hides the counterjet', 'Radio waves pass dust.'],
        ['The counterjet is moving faster', 'Both move at similar speeds.'],
      ], 'Relativistic beaming makes approaching emission much brighter.', 'Doppler beaming'),
      mc('interpretation', 'Radio emission from a supernova remnant is strongly polarised with a power-law spectrum. What does that indicate?', [
        ['Synchrotron radiation from relativistic electrons in an ordered magnetic field', 'Correct.'],
        ['Thermal emission from hot gas', 'That is unpolarised with a different spectrum.'],
        ['21-cm emission from hydrogen', 'That is a single line.'],
        ['Reflected starlight', 'The power is far too great.'],
      ], 'Polarisation and a power law are synchrotron signatures.', 'Synchrotron radiation'),
    ],
  },
];

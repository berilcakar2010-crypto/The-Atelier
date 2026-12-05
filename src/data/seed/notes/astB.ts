import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Astronomy Units 5–7: stellar evolution, galaxies and exoplanets.
 * Constants as in astA.ts, plus c = 2.998 × 10⁸ m/s, L☉ = 3.828 × 10²⁶ W,
 * 1 kpc = 3.086 × 10¹⁹ m and 1 year = 3.156 × 10⁷ s.
 */
export const astB: NoteSpec[] = [
  {
    id: 'ast-u5-5-1',
    title: 'Stellar Energy and Main-Sequence Lifetimes',
    core: r`**Fusion powers the stars.** In the Sun’s core, at about 15 million K, hydrogen nuclei fuse into helium. Four hydrogen atoms (4 × 1.007825 u) make one helium atom (4.002603 u); the missing 0.71 % of the mass becomes energy, $E=\Delta m\,c^2$. To shine at $L_\odot=3.828\times10^{26}$ W, the Sun turns about $4.26\times10^9$ kg of mass into energy every second.

**Hydrostatic equilibrium.** A star is a balance: gravity pulls inward, and the pressure of hot gas pushes outward. Fusion replaces the energy radiated away, so the star can stay in balance for a long time.

**Mass decides everything.** On the main sequence, luminosity rises steeply with mass, roughly $L\propto M^{3.5}$. A star of $2M_\odot$ is about 11 times as luminous as the Sun. A star has fuel in proportion to $M$ but spends it in proportion to $L$, so its lifetime is
$$t\approx10\text{ Gyr}\times\left(\frac{M}{M_\odot}\right)^{-2.5}.$$
If the Sun burns about 10 % of its mass at 0.7 % efficiency, it lasts about $0.1\times0.007\,M_\odot c^2/L_\odot\approx10$ Gyr. A $4M_\odot$ star lasts only about 0.3 Gyr, and a massive O star a few million years.

**Leaving the main sequence.** When the core’s hydrogen runs out, the core contracts and heats, hydrogen burns in a shell around it, and the envelope swells: the star becomes a red giant. Star clusters, whose stars share an age, show this clearly. The most massive stars have already turned off the main sequence, and the turn-off point dates the cluster.`,
    terms: [
      ['Nuclear fusion', 'Joining light nuclei into heavier ones, releasing the mass difference as energy.'],
      ['Hydrostatic equilibrium', 'The balance between gravity and gas pressure inside a star.'],
      ['Mass–luminosity relation', 'L ∝ M^3.5 roughly, for main-sequence stars.'],
      ['Main-sequence lifetime', 'About 10 Gyr × (M/M☉)^−2.5: massive stars die young.'],
      ['Turn-off point', 'Where a cluster’s stars leave the main sequence; it dates the cluster.'],
    ],
    math: [
      [r`E=\Delta m\,c^2,\quad\Delta m/m\approx0.0071`, 'Energy from hydrogen fusion.'],
      [r`L\propto M^{3.5}`, 'Mass–luminosity relation (approximate).'],
      [r`t\approx10\ \text{Gyr}\,(M/M_\odot)^{-2.5}`, 'Main-sequence lifetime.'],
    ],
    example: {
      title: 'How long a 4 M☉ star lives',
      q: r`Estimate the main-sequence lifetime of a star of $4M_\odot$.`,
      a: r`$10\times4^{-2.5}=10/32\approx0.31$ Gyr.`,
    },
    pitfall: ['“Bigger stars have more fuel, so they live longer.”', 'They have more fuel but burn it far faster: lifetime falls as M^−2.5.'],
    extension: ['The CNO cycle', 'In stars above about 1.3 M☉, carbon, nitrogen and oxygen nuclei act as catalysts for hydrogen fusion; the rate depends very steeply on temperature, which helps explain why massive stars are so luminous.'],
    checks: [
      { p: 'The Sun radiates 3.828 × 10²⁶ W. How much mass does it convert to energy each second, in units of 10⁹ kg? Two decimals.', hint: r`$\Delta m=L/c^2$.`, num: 4.26, tol: 0.01, why: '3.828e26 / (2.998e8)² ≈ 4.26e9 kg.' },
      { p: 'Using t ≈ 10 Gyr × M^−2.5, how long does a 4 M☉ star live on the main sequence, in Gyr? Four decimals.', hint: '4^2.5 = 32.', num: 0.3125, tol: 0.0001, why: '10/32 = 0.3125 Gyr.' },
    ],
    qs: [
      nq('application', 'Four hydrogen atoms (1.007825 u each) fuse into helium (4.002603 u). What fraction of the mass is released, in units of 10⁻³? Two decimals.', 7.12, 0.01, r`$(4.0313-4.002603)/4.0313\approx7.12\times10^{-3}$.`, 'Nuclear fusion'),
      nq('application', 'Using L ∝ M^3.5, how many times as luminous as the Sun is a 2 M☉ main-sequence star? Two decimals.', 11.31, 0.01, r`$2^{3.5}\approx11.31$.`, 'Mass–luminosity relation'),
      nq('application', 'If the Sun converts 10 % of its mass at 0.7 % efficiency at its present luminosity, how long does it last, in Gyr? One decimal.', 10.4, 0.1, r`$0.1\times0.007\times M_\odot c^2/L_\odot\approx3.27\times10^{17}$ s ≈ 10.4 Gyr.`, 'Main-sequence lifetime'),
      mc('concept', 'Why do massive stars have shorter lives?', [
        ['Luminosity rises much faster than mass, so they burn their fuel quickly', 'Correct.'],
        ['They contain less hydrogen', 'They contain more.'],
        ['They are farther from equilibrium', 'They are in equilibrium too.'],
        ['They lose mass to companions', 'Most do not have to.'],
      ], 'Fuel ∝ M but burning rate ∝ M^3.5.', 'Main-sequence lifetime'),
      mc('transfer', 'Two clusters: one still has blue B stars on its main sequence, the other turns off at G stars. Which is older?', [
        ['The one turning off at G stars', 'Correct: its massive stars are gone.'],
        ['The one with B stars', 'B stars live only tens to hundreds of millions of years.'],
        ['They are the same age', 'Turn-off points differ.'],
        ['It cannot be told from the turn-off', 'The turn-off is the standard clock.'],
      ], 'The turn-off moves down the main sequence with age.', 'Turn-off point'),
      mc('interpretation', 'What keeps the Sun from collapsing under its own gravity?', [
        ['Pressure of hot gas, kept hot by fusion in the core', 'Correct.'],
        ['Its rotation', 'Rotation is far too slow.'],
        ['Its magnetic field', 'The field is far too weak overall.'],
        ['Radiation from other stars', 'That is negligible.'],
      ], 'Hydrostatic equilibrium balances pressure against gravity.', 'Hydrostatic equilibrium'),
    ],
  },
  {
    id: 'ast-u5-5-2',
    title: 'White Dwarfs, Neutron Stars and Black Holes',
    core: r`**Low-mass endings.** A star like the Sun ends its giant phase by puffing off its outer layers as a planetary nebula. The exposed core, mostly carbon and oxygen, is a white dwarf: about the size of Earth with half or more of the Sun’s mass. No fusion goes on in it. Gravity is held off by electron degeneracy pressure, which arises because electrons cannot be squeezed into the same quantum state. Above the Chandrasekhar limit of about $1.4M_\odot$ this pressure fails.

**Massive endings.** Stars above about $8M_\odot$ build an iron core, from which fusion can release no more energy. The core collapses in under a second, and the star explodes as a core-collapse supernova. What remains is either a neutron star or a black hole.
- A neutron star holds about $1.4M_\odot$ in a ball about 12 km across, a mean density of about $4\times10^{17}$ kg/m³, more than an atomic nucleus. Collapse spins it up: angular momentum $\propto R^2/P$ is conserved, so shrinking by $10^5$ shortens the period by $10^{10}$. Beamed radiation from fast-spinning neutron stars is seen as pulsars.
- Above about $3M_\odot$ nothing can stop the collapse, and a black hole forms.

**Black holes.** Light cannot escape from inside the Schwarzschild radius
$$R_s=\frac{2GM}{c^2}\approx2.95\text{ km}\times\frac{M}{M_\odot}.$$
A $10M_\odot$ black hole has $R_s\approx30$ km. For a neutron star, the ratio $R_s/R$ measures how strong its gravity is: the escape speed is $c\sqrt{R_s/R}$, about $0.59c$ for 1.4 M☉ in 12 km.`,
    terms: [
      ['White dwarf', 'The Earth-sized, degenerate remnant core of a low-mass star.'],
      ['Chandrasekhar limit', 'About 1.4 M☉, the largest mass electron degeneracy can support.'],
      ['Neutron star', 'A collapsed core of about 1.4 M☉ in roughly 12 km, supported by neutrons.'],
      ['Pulsar', 'A spinning neutron star whose beamed radiation sweeps past us.'],
      ['Schwarzschild radius', 'R_s = 2GM/c², the radius of a black hole’s event horizon.'],
    ],
    math: [
      [r`R_s=2GM/c^2`, 'Event-horizon radius of a non-rotating black hole.'],
      [r`v_\text{esc}=c\sqrt{R_s/R}`, 'Escape speed in terms of R_s (Newtonian form).'],
      [r`R^2/P=\text{const}`, 'Spin-up of a collapsing uniform body.'],
    ],
    example: {
      title: 'The size of a stellar black hole',
      q: r`What is the Schwarzschild radius of a $10M_\odot$ black hole?`,
      a: r`$2GM/c^2=2\times6.674\times10^{-11}\times1.989\times10^{31}/(2.998\times10^8)^2\approx29.5$ km.`,
    },
    pitfall: ['“Black holes suck in everything around them.”', 'Far from the horizon a black hole pulls like any body of the same mass: if the Sun became a black hole, Earth’s orbit would not change.'],
    extension: ['Gravitational waves', 'Pairs of neutron stars and black holes spiral together and merge, emitting gravitational waves; LIGO first detected such waves in 2015, from two black holes of about 30 solar masses.'],
    checks: [
      { p: 'What is the Schwarzschild radius of a 10 M☉ black hole, in km? Two decimals.', hint: r`$R_s=2GM/c^2$.`, num: 29.54, tol: 0.02, why: '≈ 29.54 km.' },
      { p: 'A neutron star has 1.4 M☉ in a radius of 12 km. What is its mean density, in units of 10¹⁷ kg/m³? Two decimals.', hint: r`$\rho=M/(\tfrac43\pi R^3)$.`, num: 3.85, tol: 0.02, why: '2.785e30 / 7.238e12 ≈ 3.85e17 kg/m³.' },
    ],
    qs: [
      nq('application', 'What would the Sun’s Schwarzschild radius be, in km? Three decimals.', 2.954, 0.002, r`$2GM_\odot/c^2\approx2.954$ km.`, 'Schwarzschild radius'),
      nq('application', 'A core of radius 10⁶ km spinning once in 30 days collapses to 10 km, conserving angular momentum. What is its new period, in milliseconds? Four decimals.', 0.2592, 0.0001, r`$P=30\times86400\times(10/10^6)^2\approx2.592\times10^{-4}$ s.`, 'Pulsar'),
      nq('application', 'At the surface of a 1.4 M☉, 12 km neutron star, what is the escape speed as a fraction of c? Three decimals.', 0.587, 0.001, r`$\sqrt{R_s/R}=\sqrt{4.135/12}\approx0.587$.`, 'Neutron star'),
      mc('concept', 'What supports a white dwarf against gravity?', [
        ['Electron degeneracy pressure', 'Correct.'],
        ['Fusion in its core', 'White dwarfs no longer fuse.'],
        ['Rotation', 'Rotation is not the support.'],
        ['Neutron pressure', 'That supports neutron stars.'],
      ], 'Quantum exclusion of electrons resists compression.', 'White dwarf'),
      mc('transfer', 'A white dwarf in a binary gains mass from its companion until it nears 1.4 M☉. What can happen?', [
        ['It can explode as a thermonuclear (type Ia) supernova', 'Correct.'],
        ['It becomes a main-sequence star again', 'It cannot restart hydrogen burning in its core.'],
        ['Nothing: white dwarfs can grow indefinitely', 'Above the Chandrasekhar limit degeneracy fails.'],
        ['It turns into a planet', 'Its mass is far too large.'],
      ], 'Approaching the limit triggers runaway carbon fusion.', 'Chandrasekhar limit'),
      mc('interpretation', 'If the Sun were replaced by a black hole of the same mass, what would happen to Earth’s orbit?', [
        ['Nothing: the gravity at 1 AU is the same', 'Correct (though Earth would freeze).'],
        ['Earth would be pulled in', 'The force at 1 AU depends only on the mass.'],
        ['Earth would fly away', 'Gravity is unchanged.'],
        ['The orbit would become a spiral at once', 'Only close to the horizon does gravity differ.'],
      ], 'Outside the body, gravity depends only on the enclosed mass.', 'Schwarzschild radius'),
    ],
  },
  {
    id: 'ast-u6-6-1',
    title: 'The Milky Way and Its Mass',
    core: r`**Our Galaxy.** The Milky Way is a barred spiral of a few hundred billion stars. A thin disc about 30 kpc across holds young stars, gas and dust in spiral arms. A central bulge and a large, round halo of old stars and globular clusters surround it. The Sun lies in the disc about 8.2 kpc from the centre, where a black hole of about four million solar masses sits.

**Stellar populations.** Young disc stars rich in heavy elements are called Population I. Old stars of the halo and globular clusters, poor in heavy elements, are Population II. The difference records the Galaxy’s history: later generations of stars formed from gas enriched by earlier supernovae.

**Weighing the Galaxy.** The Sun orbits the centre at about 230 km/s. For a roughly circular orbit, the mass inside it is
$$M(<R)=\frac{v^2R}{G}\approx10^{11}M_\odot,$$
and one orbit takes $2\pi R/v\approx220$ million years, about 21 laps since the Sun formed.

**The rotation curve and dark matter.** If most of the mass were in the visible stars near the centre, speeds farther out would fall as $1/\sqrt R$, like the planets. Instead the rotation curve stays nearly flat to large radii. A flat curve means $M(<R)\propto R$: doubling the radius doubles the enclosed mass. Most of the Galaxy’s mass is in an unseen dark matter halo.`,
    terms: [
      ['Galactic disc', 'The thin rotating layer of stars, gas and dust where spiral arms and the Sun lie.'],
      ['Galactic halo', 'The large round region of old stars, globular clusters and dark matter around the disc.'],
      ['Stellar population', 'Population I (young, metal-rich, disc) or Population II (old, metal-poor, halo).'],
      ['Rotation curve', 'Orbital speed plotted against distance from a galaxy’s centre.'],
      ['Dark matter', 'Unseen mass revealed only by its gravity, for example by flat rotation curves.'],
    ],
    math: [
      [r`M(<R)=v^2R/G`, 'Enclosed mass from a circular orbit.'],
      [r`P=2\pi R/v`, 'Orbital period.'],
      [r`v=\text{const}\Rightarrow M(<R)\propto R`, 'What a flat rotation curve implies.'],
    ],
    example: {
      title: 'The Sun’s galactic year',
      q: r`How long does the Sun take to orbit the Galaxy at 230 km/s and 8.2 kpc?`,
      a: r`$2\pi\times8.2\times3.086\times10^{19}/2.3\times10^5\approx6.9\times10^{15}$ s ≈ 219 million years.`,
    },
    pitfall: ['“The stars we see are most of the Galaxy’s mass.”', 'The flat rotation curve shows that dark matter outweighs the stars and gas several times over.'],
    extension: ['The central black hole', 'Stars near the Galactic centre, such as S2, follow Keplerian orbits whose periods and sizes give about 4 million solar masses inside a region smaller than the solar system; the 2020 Nobel Prize in Physics honoured this work.'],
    checks: [
      { p: 'The Sun orbits at 230 km/s at 8.2 kpc from the centre. What mass lies inside its orbit, in units of 10¹¹ M☉? Two decimals.', hint: r`$M=v^2R/G$ with 1 kpc = 3.086 × 10¹⁹ m.`, num: 1.01, tol: 0.01, why: '(2.3e5)² × 2.531e20 / 6.674e-11 / 1.989e30 ≈ 1.01e11.' },
      { p: 'How long is one orbit of the Sun around the Galaxy, in millions of years? Nearest whole number.', hint: r`$P=2\pi R/v$, with 1 year = 3.156 × 10⁷ s.`, num: 219, tol: 1, why: '≈ 219 Myr.' },
    ],
    qs: [
      nq('application', 'With a flat rotation curve, how many times more mass lies within 16.4 kpc than within 8.2 kpc?', 2, 0.001, r`$M\propto R$ when $v$ is constant.`, 'Rotation curve'),
      nq('application', 'How many galactic orbits has the Sun made in its 4.6 Gyr life, at 219 Myr per orbit? Nearest whole number.', 21, 0.5, r`$4600/219\approx21$.`, 'Galactic disc'),
      nq('application', 'If all the mass were inside 8.2 kpc, how fast would a star orbit at 16.4 kpc, in km/s? One decimal.', 162.6, 0.1, r`$230/\sqrt2\approx162.6$ km/s.`, 'Dark matter'),
      mc('concept', 'What does a flat rotation curve far from the centre tell us?', [
        ['The enclosed mass keeps growing with radius, though little light does', 'Correct: dark matter.'],
        ['The outer stars are moving too slowly', 'They are faster than visible mass predicts.'],
        ['Gravity is repulsive at large distances', 'There is no evidence for that.'],
        ['Most mass is at the centre', 'Then speeds would fall as 1/√R.'],
      ], 'v constant means M(<R) ∝ R.', 'Rotation curve'),
      mc('transfer', 'A globular cluster in the halo has stars very poor in heavy elements. What does that suggest?', [
        ['It formed early, before supernovae had enriched the gas', 'Correct: Population II.'],
        ['It formed recently', 'Young stars are metal-rich.'],
        ['Heavy elements sank to its centre', 'Composition is set at birth.'],
        ['Its stars are all white dwarfs', 'Composition does not say that.'],
      ], 'Metal content is a clock of chemical enrichment.', 'Stellar population'),
      mc('interpretation', 'A galaxy’s visible light falls off quickly beyond 10 kpc, but its gas orbits at the same speed out to 40 kpc. What do you conclude?', [
        ['A dark matter halo extends well beyond the visible disc', 'Correct.'],
        ['The gas is not in orbit', 'Orbiting gas gives the curve.'],
        ['The galaxy is about to fly apart', 'It is bound by the unseen mass.'],
        ['The distance is wrong', 'The pattern does not depend on distance errors.'],
      ], 'Flat curves beyond the light are the classic evidence for dark matter.', 'Dark matter'),
    ],
  },
  {
    id: 'ast-u6-6-2',
    title: 'Galaxies and the Expanding Universe',
    core: r`**Kinds of galaxies.** Galaxies are spirals (with discs, arms, gas and young stars), ellipticals (smooth, mostly old stars, little gas) and irregulars. The nearest large spiral, Andromeda, is about 0.77 Mpc away.

**Standard candles.** To measure distances beyond parallax, astronomers use objects of known luminosity. Cepheid variables pulsate with periods that reveal their luminosity; a Cepheid of absolute magnitude −4 seen at magnitude 26 is $10^{(26+4+5)/5}$ pc = 10 Mpc away. Type Ia supernovae, far brighter, reach billions of light-years.

**Hubble’s law.** In the 1920s Edwin Hubble found that the spectral lines of galaxies are redshifted, by more the farther they are:
$$v=H_0d,\qquad H_0\approx70\ \text{km s}^{-1}\,\text{Mpc}^{-1}.$$
For small redshifts $v=cz$. A galaxy with $z=0.05$ recedes at about 15 000 km/s and lies about 214 Mpc away. Its hydrogen line at 656.28 nm is seen at $656.28(1+z)\approx689.1$ nm.

**Expansion.** Every galaxy sees the others receding, so we are not at a centre: space itself is expanding. Running the expansion backwards, $1/H_0$ is about 14 billion years. That is close to the age of the universe, 13.8 Gyr. Hubble’s law makes redshift a distance indicator for the far universe.`,
    terms: [
      ['Spiral galaxy', 'A galaxy with a rotating disc, spiral arms, gas and ongoing star formation.'],
      ['Elliptical galaxy', 'A smooth, round to elongated galaxy of mostly old stars with little gas.'],
      ['Standard candle', 'An object of known luminosity, whose apparent brightness gives its distance.'],
      ['Redshift', 'z = Δλ/λ; for small z the recession speed is cz.'],
      ['Hubble’s law', 'v = H₀d: galaxies recede at speeds proportional to their distances.'],
    ],
    math: [
      [r`v=H_0d`, 'Hubble’s law.'],
      [r`v\approx cz,\quad\lambda_\text{obs}=\lambda_0(1+z)`, 'Small redshifts.'],
      [r`t_H=1/H_0`, 'Hubble time.'],
    ],
    example: {
      title: 'The distance from a redshift',
      q: r`A galaxy has $z=0.05$. How far is it, with $H_0=70$ km/s/Mpc?`,
      a: r`$v=0.05\times2.998\times10^5\approx14\,990$ km/s, so $d=14\,990/70\approx214$ Mpc.`,
    },
    pitfall: ['“The galaxies are flying away from us because we are at the centre of an explosion.”', 'Every observer sees the same pattern; the expansion is of space itself, with no centre.'],
    extension: ['The Hubble tension', 'Measurements of H₀ from the local distance ladder give about 73 km/s/Mpc, while the cosmic microwave background implies about 67; the disagreement is an open question.'],
    checks: [
      { p: 'A galaxy has redshift z = 0.05. How far is it with H₀ = 70 km/s/Mpc (c = 2.998 × 10⁵ km/s), in Mpc? One decimal.', hint: r`$d=cz/H_0$.`, num: 214.1, tol: 0.1, why: '14 990 / 70 ≈ 214.1 Mpc.' },
      { p: 'What is the Hubble time 1/H₀ for H₀ = 70 km/s/Mpc, in Gyr? Two decimals.', hint: 'One Mpc is 3.086 × 10¹⁹ km; one Gyr is 3.156 × 10¹⁶ s.', num: 13.97, tol: 0.01, why: '3.086e19 / 70 / 3.156e16 ≈ 13.97 Gyr.' },
    ],
    qs: [
      nq('application', 'How fast does a galaxy 50 Mpc away recede, in km/s (H₀ = 70)?', 3500, 0.5, r`$70\times50$.`, 'Hubble’s law'),
      nq('application', 'A Cepheid of absolute magnitude −4 appears at magnitude 26. How far is it, in Mpc?', 10, 0.001, r`$10^{(26+4+5)/5}=10^7$ pc.`, 'Standard candle'),
      nq('application', 'At what wavelength is the 656.28 nm hydrogen line seen from a galaxy at z = 0.05, in nm? Two decimals.', 689.09, 0.01, r`$656.28\times1.05$.`, 'Redshift'),
      mc('concept', 'Why does Hubble’s law not mean we are at the centre of the universe?', [
        ['In uniform expansion every observer sees speeds proportional to distance', 'Correct.'],
        ['Because the Milky Way is moving fastest', 'Our motion does not explain the pattern.'],
        ['Because nearby galaxies approach us', 'A few do, through local gravity, but that is not the reason.'],
        ['It does mean that', 'Uniform expansion has no centre.'],
      ], 'Stretching a grid makes every point see the others recede.', 'Hubble’s law'),
      mc('transfer', 'A type Ia supernova in a distant galaxy appears 100 times fainter than an identical one at 100 Mpc. How far is the galaxy?', [
        ['About 1000 Mpc', 'Correct: flux falls as 1/d².'],
        ['About 10 000 Mpc', 'That would be 10 000 times fainter.'],
        ['About 200 Mpc', 'Brightness falls as the square of distance.'],
        ['It cannot be told', 'A standard candle gives the distance.'],
      ], 'A factor of 100 in flux is a factor of 10 in distance.', 'Standard candle'),
      mc('interpretation', 'An old elliptical galaxy shows almost no gas and no blue stars. What does it tell you?', [
        ['Star formation stopped long ago, and its massive stars have died', 'Correct.'],
        ['It is a very young galaxy', 'Young galaxies have blue stars and gas.'],
        ['It is moving towards us', 'Colour and gas do not give motion.'],
        ['It has no dark matter', 'Its gas content says nothing about that.'],
      ], 'Without gas there are no new stars, and blue stars live briefly.', 'Elliptical galaxy'),
    ],
  },
  {
    id: 'ast-u7-7-1',
    title: 'Finding Exoplanets',
    core: r`**Transits.** If a planet crosses the face of its star, the starlight dips by the fraction of the disc it covers:
$$\delta=\left(\frac{R_p}{R_\star}\right)^2.$$
A Jupiter-size planet (71 492 km) dims a Sun-like star by about 1 %; an Earth-size planet by only 84 parts per million. Space telescopes such as Kepler and TESS measure such dips precisely. The repeat time gives the period, and Kepler’s third law then gives the orbit. Only orbits seen nearly edge-on transit: the chance is about $R_\star/a$, under 0.5 % for an Earth-like orbit around a Sun-like star.

**Radial velocities.** A planet and its star orbit their common centre of mass, so the star wobbles. Momentum balance gives $M_\star v_\star=M_pv_p$. Jupiter makes the Sun move at about 12.5 m/s with a 12-year period. Earth makes it move at only 9 cm/s. Spectrographs measure the Doppler shift of the star’s lines to below 1 m/s. The wobble gives the planet’s mass, multiplied by the sine of the orbit’s tilt.

**Putting them together.** A transit gives the radius; radial velocity gives the mass. Together they give the density, which tells rocky planets from gas-rich ones. The first planet found around a Sun-like star, 51 Pegasi b in 1995, was a "hot Jupiter": a giant on a 4-day orbit, unlike anything in our solar system.`,
    terms: [
      ['Transit method', 'Detecting a planet by the dip in starlight as it crosses its star.'],
      ['Transit depth', 'The fractional dip (R_p/R_⋆)², which gives the planet’s radius.'],
      ['Radial velocity method', 'Detecting a planet by the Doppler wobble of its star.'],
      ['Centre of mass', 'The point both bodies orbit; M⋆v⋆ = M_p v_p.'],
      ['Hot Jupiter', 'A giant planet orbiting very close to its star, with a period of days.'],
    ],
    math: [
      [r`\delta=(R_p/R_\star)^2`, 'Transit depth.'],
      [r`v_\star=\frac{M_p}{M_\star}v_p`, 'Star’s reflex speed.'],
      [r`P_\text{transit}\approx R_\star/a`, 'Chance that a random orbit transits.'],
    ],
    example: {
      title: 'A Jupiter crossing the Sun',
      q: r`By what percentage would Jupiter (71 492 km) dim the Sun (695 700 km) in transit?`,
      a: r`$(71492/695700)^2\approx0.0106$, about 1.06 %.`,
    },
    pitfall: ['“If no transit is seen, the star has no planets.”', 'Most orbits are tilted so that the planet never crosses the star as seen from Earth.'],
    extension: ['Direct imaging', 'Blocking the starlight with a coronagraph lets large telescopes photograph young, hot giant planets far from their stars, and measure their spectra directly.'],
    checks: [
      { p: 'A Jupiter-size planet (71 492 km) transits a Sun-like star (695 700 km). What is the transit depth, in per cent? Three decimals.', hint: r`$\delta=(R_p/R_\star)^2$.`, num: 1.056, tol: 0.001, why: '(71492/695700)² ≈ 0.01056.' },
      { p: 'What is the transit depth of an Earth-size planet (6371 km) across the Sun, in parts per million? One decimal.', hint: 'Square the radius ratio and multiply by 10⁶.', num: 83.9, tol: 0.1, why: '(6371/695700)² × 10⁶ ≈ 83.9 ppm.' },
    ],
    qs: [
      nq('application', 'A transit around a Sun-like star (695 700 km) has depth 0.0025. What is the planet’s radius in Earth radii (6371 km)? Two decimals.', 5.46, 0.01, r`$R_p=0.05\times695700/6371\approx5.46\,R_\oplus$.`, 'Transit depth'),
      nq('application', 'Jupiter (1.898 × 10²⁷ kg) orbits the Sun at 5.204 AU. How fast does the Sun move about the centre of mass, in m/s? One decimal.', 12.5, 0.1, r`$v_J=\sqrt{GM_\odot/a}\approx13.06$ km/s and $v_\odot=(M_J/M_\odot)v_J\approx12.5$ m/s.`, 'Radial velocity method'),
      nq('application', 'What is the chance that an Earth-like orbit (1 AU) around a Sun-like star is aligned to transit, in per cent? Three decimals.', 0.465, 0.001, r`$R_\odot/a=6.957\times10^8/1.496\times10^{11}\approx0.00465$.`, 'Transit method'),
      mc('concept', 'Why do transits and radial velocities together tell us so much more than either alone?', [
        ['One gives the radius, the other the mass, so together they give the density', 'Correct.'],
        ['They give the same quantity twice', 'They measure different things.'],
        ['Radial velocity gives the radius', 'It gives the mass.'],
        ['Transits give the mass', 'They give the radius.'],
      ], 'Density distinguishes rocky from gas-rich planets.', 'Transit method'),
      mc('transfer', 'Why were the first planets found by radial velocity mostly hot Jupiters?', [
        ['Massive planets on short orbits make the largest, fastest wobbles', 'Correct.'],
        ['Hot Jupiters are the most common planets', 'They are rare; they are just easiest to find.'],
        ['Small planets do not cause wobbles', 'They do, but tiny ones.'],
        ['Hot Jupiters emit radio waves', 'Detection used Doppler shifts.'],
      ], 'A selection effect favours big, close planets.', 'Hot Jupiter'),
      mc('interpretation', 'A star’s brightness dips by 1 % every 3.5 days, and its lines shift by ±100 m/s with the same period. What has been found?', [
        ['A giant planet on a very short orbit', 'Correct: a hot Jupiter.'],
        ['An Earth-size planet in the habitable zone', 'An Earth would give a dip of under 0.01 %.'],
        ['A second star of equal mass', 'That would give km/s wobbles.'],
        ['Starspots', 'Spots would not repeat with a matching Doppler signal of this kind.'],
      ], 'Depth gives a Jupiter-size radius; the wobble gives a planetary mass.', 'Centre of mass'),
    ],
  },
  {
    id: 'ast-u7-7-2',
    title: 'Habitable Zones and Planet Populations',
    core: r`**The habitable zone.** The habitable zone is the range of distances where a planet like Earth could keep liquid water on its surface. Because flux scales as $L/d^2$, a planet receives Earth’s sunlight at
$$d_\oplus=\sqrt{\frac{L}{L_\odot}}\ \text{AU}.$$
Around a star of $0.25L_\odot$ that is 0.5 AU; around a dim red dwarf of $0.01L_\odot$, only 0.1 AU. Close-in planets of red dwarfs have short years. Around a $0.15M_\odot$ star a planet at 0.1 AU circles in about 30 days, and it is probably tidally locked, with one side always facing the star.

**Temperature and flux.** Equilibrium temperature goes as the fourth root of the flux. A planet receiving twice Earth’s sunlight (with Earth’s albedo) has $T_\text{eq}\approx255\times2^{1/4}\approx303$ K. An atmosphere can shift the real surface temperature far from this, as Venus and Earth show.

**What surveys have found.** Thousands of exoplanets are now known. The commonest are planets between Earth and Neptune in size, which our solar system lacks. Many systems are compact, with several planets inside Mercury’s orbit. Correcting for transit probability shows that most stars have planets, and that roughly one in a few Sun-like stars may have an Earth-size planet in its habitable zone, though the number is still uncertain.`,
    terms: [
      ['Habitable zone', 'The range of orbits where an Earth-like planet could keep surface liquid water.'],
      ['Stellar flux', 'The power per unit area a planet receives, L/(4πd²).'],
      ['Red dwarf', 'A small, cool, faint M star, the commonest kind of star.'],
      ['Tidal locking', 'Rotation slowed until one side always faces the star.'],
      ['Super-Earth', 'A planet between Earth and Neptune in size, common in the Galaxy but absent here.'],
    ],
    math: [
      [r`d_\oplus=\sqrt{L/L_\odot}\ \text{AU}`, 'Distance receiving Earth’s flux.'],
      [r`P=\sqrt{a^3/M}`, 'Period in years, a in AU and M in solar masses.'],
      [r`T_\text{eq}\propto F^{1/4}`, 'Equilibrium temperature and flux.'],
    ],
    example: {
      title: 'The habitable zone of a red dwarf',
      q: r`Where does a planet get Earth’s flux from a $0.01L_\odot$ star, and how long is its year if the star has $0.15M_\odot$?`,
      a: r`$d=\sqrt{0.01}=0.1$ AU and $P=\sqrt{0.001/0.15}\approx0.0816$ yr ≈ 29.8 days.`,
    },
    pitfall: ['“A planet in the habitable zone has life.”', 'The zone only marks where liquid water is possible; a planet there may lack water, have no atmosphere, or be a gas giant.'],
    extension: ['Biosignatures', 'Telescopes such as JWST can take spectra of some exoplanet atmospheres during transits; gases like oxygen, ozone and methane together could hint at life, though non-biological sources must be ruled out.'],
    checks: [
      { p: 'Where does a planet receive Earth’s flux around a star of 0.25 L☉, in AU? One decimal.', hint: r`$d=\sqrt{L/L_\odot}$.`, num: 0.5, tol: 0.001, why: '√0.25 = 0.5 AU.' },
      { p: 'What is the period of a planet at 0.5 AU around a star of 0.5 M☉, in years? One decimal.', hint: r`$P=\sqrt{a^3/M}$.`, num: 0.5, tol: 0.001, why: '√(0.125/0.5) = 0.5.' },
    ],
    qs: [
      nq('application', 'Where does a planet receive Earth’s flux around a star of 4 L☉, in AU?', 2, 0.001, r`$\sqrt4=2$ AU.`, 'Habitable zone'),
      nq('application', 'A planet receives Earth’s flux from a 0.01 L☉, 0.15 M☉ red dwarf. How long is its year, in days? One decimal.', 29.8, 0.1, r`$a=0.1$ AU and $P=\sqrt{0.001/0.15}\times365.25\approx29.8$ days.`, 'Red dwarf'),
      nq('application', 'With Earth’s albedo (0.30), what is the equilibrium temperature of a planet receiving twice Earth’s flux, in K? One decimal.', 302.8, 0.3, r`$254.6\times2^{1/4}\approx302.8$ K.`, 'Stellar flux'),
      mc('concept', 'Why is the habitable zone of a red dwarf so close to the star?', [
        ['The star is faint, so a planet must be close to receive enough flux', 'Correct.'],
        ['Red dwarfs are hotter than the Sun', 'They are cooler.'],
        ['Red dwarfs have stronger gravity', 'They are less massive.'],
        ['Water freezes at a higher temperature there', 'Water behaves the same.'],
      ], 'Flux ∝ L/d², so d ∝ √L.', 'Habitable zone'),
      mc('transfer', 'A planet in its star’s habitable zone always shows the same face to the star. What should a climate model include?', [
        ['Heat carried by the atmosphere from the day side to the night side', 'Correct.'],
        ['Seasons from a large axial tilt', 'A locked planet has its rotation tied to its orbit.'],
        ['Day–night cycles of 24 hours', 'There is no day–night cycle.'],
        ['Nothing different from Earth', 'Tidal locking changes the climate greatly.'],
      ], 'Tidal locking gives a permanent day side and night side.', 'Tidal locking'),
      mc('interpretation', 'Surveys find planets between Earth and Neptune in size to be the most common. What does that suggest?', [
        ['Our solar system is not a typical planetary system', 'Correct: it has no such planet.'],
        ['The surveys are wrong', 'Several methods agree.'],
        ['Such planets are all habitable', 'Size alone does not imply habitability.'],
        ['Earth is the commonest kind of planet', 'Super-Earths and sub-Neptunes outnumber Earths in the surveys.'],
      ], 'Exoplanet demographics show a variety our system does not sample.', 'Super-Earth'),
    ],
  },
];

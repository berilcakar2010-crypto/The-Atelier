import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Astronomy Units 1–4: the sky and orbits, light and telescopes, the solar
 * system, and the properties of stars. Constants used throughout:
 * G = 6.674 × 10⁻¹¹ N m²/kg², M☉ = 1.989 × 10³⁰ kg, 1 AU = 1.496 × 10¹¹ m,
 * R☉ = 6.957 × 10⁸ m, T☉ = 5772 K, M⊕ = 5.972 × 10²⁴ kg, R⊕ = 6371 km.
 */
export const astA: NoteSpec[] = [
  {
    id: 'ast-u1-1-1',
    title: 'Kepler’s Laws and Orbits',
    core: r`**Kepler’s three laws.** From Tycho Brahe’s measurements of Mars, Johannes Kepler found that
1. planets move on ellipses with the Sun at one focus;
2. the line from the Sun to a planet sweeps out equal areas in equal times, so a planet moves fastest at perihelion;
3. the square of the period is proportional to the cube of the semi-major axis. With $P$ in years and $a$ in AU, $P^2=a^3$ for anything orbiting the Sun.

Mars, with $a=1.524$ AU, takes $1.524^{1.5}\approx1.881$ years to go round.

**Newton’s version.** Newton showed that an inverse-square force gives all three laws, and that the third law depends on the masses:
$$P^2=\frac{4\pi^2a^3}{G(M+m)}.$$
This is how astronomers weigh things: measure a period and a distance, and the mass follows.

**Circular orbits and escape.** On a circle gravity provides the centripetal force, so $v=\sqrt{GM/r}$. Earth moves round the Sun at about 29.8 km/s. To escape completely from a body of mass $M$ and radius $R$ needs $v_\text{esc}=\sqrt{2GM/R}$, which is about 11.2 km/s from Earth’s surface.

**Ellipses.** The semi-major axis is the average of the closest (perihelion) and farthest (aphelion) distances. A comet moving between 0.5 and 35.5 AU has $a=18$ AU and a period of $18^{1.5}\approx76$ years.`,
    terms: [
      ['Kepler’s laws', 'Elliptical orbits, equal areas in equal times, and P² ∝ a³.'],
      ['Semi-major axis', 'Half the longest diameter of an ellipse: the average of the perihelion and aphelion distances.'],
      ['Orbital period', 'The time for one complete orbit; P² = a³ in years and AU for the Sun.'],
      ['Circular speed', 'v = √(GM/r), the speed of a circular orbit at radius r.'],
      ['Escape speed', 'v = √(2GM/R), the speed needed to leave a body for good, ignoring air.'],
    ],
    math: [
      [r`P^2=\frac{4\pi^2a^3}{G(M+m)}\;\Rightarrow\;P_\text{yr}^2=a_\text{AU}^3`, 'Kepler’s third law in Newton’s form, and in solar units.'],
      [r`v_\text{circ}=\sqrt{GM/r}`, 'Speed on a circular orbit.'],
      [r`v_\text{esc}=\sqrt{2GM/R}`, 'Escape speed.'],
    ],
    example: {
      title: 'The period of Mars',
      q: r`Mars has $a=1.524$ AU. How long is its year?`,
      a: r`$P=a^{3/2}=1.524^{1.5}\approx1.881$ Earth years.`,
    },
    pitfall: ['“Planets move fastest when they are farthest from the Sun, where they have room to speed up.”', 'Kepler’s second law says the opposite: equal areas mean a planet moves fastest at perihelion.'],
    extension: ['Weighing the Sun', 'Earth’s year and distance in Newton’s formula give M☉ ≈ 2 × 10³⁰ kg; the same method weighs planets from their moons and black holes from the stars that orbit them.'],
    checks: [
      { p: 'Mars has a semi-major axis of 1.524 AU. What is its orbital period in years? Three decimals.', hint: r`$P=a^{3/2}$ in years and AU.`, num: 1.881, tol: 0.001, why: '1.524^1.5 ≈ 1.881.' },
      { p: 'What is Earth’s circular orbital speed around the Sun (r = 1 AU), in km/s? Two decimals.', hint: r`$v=\sqrt{GM_\odot/r}$.`, num: 29.79, tol: 0.02, why: '√(6.674e-11 × 1.989e30 / 1.496e11) ≈ 29.79 km/s.' },
    ],
    qs: [
      nq('application', 'An asteroid takes 8 years to orbit the Sun. What is its semi-major axis in AU?', 4, 0.001, r`$a=P^{2/3}=8^{2/3}=4$ AU.`, 'Kepler’s laws'),
      nq('application', 'A comet’s perihelion is 0.5 AU and its aphelion 35.5 AU. What is its period in years? One decimal.', 76.4, 0.1, r`$a=(0.5+35.5)/2=18$ AU and $P=18^{1.5}\approx76.4$ years.`, 'Semi-major axis'),
      nq('application', 'What is the escape speed from Earth’s surface (M = 5.972 × 10²⁴ kg, R = 6371 km), in km/s? Two decimals.', 11.19, 0.02, r`$\sqrt{2GM/R}\approx11.19$ km/s.`, 'Escape speed'),
      mc('concept', 'Why does a planet move fastest at perihelion?', [
        ['Its angular momentum is conserved, so a shorter distance needs a higher speed', 'Correct: this is the law of equal areas.'],
        ['The Sun pushes it forward there', 'Gravity pulls towards the Sun; it does not push sideways.'],
        ['Space is thinner near the Sun', 'There is no such effect.'],
        ['It is a coincidence of the ellipse’s shape', 'It follows from a central force.'],
      ], 'Kepler’s second law is conservation of angular momentum for a central force.', 'Kepler’s laws'),
      mc('transfer', 'A moon orbits Jupiter at the same distance as another moon orbits Saturn, but takes less time. What does that tell you?', [
        ['Jupiter is more massive than Saturn', 'Correct: P² ∝ a³/M.'],
        ['Jupiter is closer to the Sun', 'The Sun does not set a moon’s period.'],
        ['The Jupiter moon is heavier', 'A small moon’s own mass hardly matters.'],
        ['Kepler’s third law fails for moons', 'It holds, with the planet’s mass.'],
      ], 'At fixed a, a shorter period means a larger central mass.', 'Orbital period'),
      mc('interpretation', 'Satellites in low orbits circle Earth faster than the Moon does. Why?', [
        ['Circular speed falls as 1/√r, so closer orbits are faster', 'Correct.'],
        ['Low satellites have more powerful engines', 'Orbiting needs no engine.'],
        ['The Moon is slowed by the Sun', 'The Sun does not explain the difference.'],
        ['Air drag speeds them up', 'Drag removes energy.'],
      ], 'v = √(GM/r): the Moon at 384 000 km moves at about 1 km/s, low orbits at about 7.7 km/s.', 'Circular speed'),
    ],
  },
  {
    id: 'ast-u1-1-2',
    title: 'Seasons, Phases and Eclipses',
    core: r`**Why we have seasons.** Earth’s axis is tilted by $23.44^\circ$ to its orbit and keeps pointing the same way in space. At the June solstice the northern hemisphere leans towards the Sun: the Sun climbs higher and the days are longer. Sunlight then strikes the ground more steeply, so each square metre receives more power, in proportion to the sine of the Sun’s altitude.

At latitude $\phi$ the noon Sun stands at
$$h=90^\circ-\phi+\delta,$$
where the Sun’s declination $\delta$ runs from $+23.44^\circ$ in June to $-23.44^\circ$ in December. In Istanbul ($\phi\approx41^\circ$) the noon Sun is $72.4^\circ$ high in June and only $25.6^\circ$ in December; summer ground receives $\sin72.4^\circ/\sin25.6^\circ\approx2.2$ times more power per square metre at noon. Earth’s distance from the Sun changes by only about 3 % and is smallest in January, so distance does not cause the seasons.

**Phases of the Moon.** The Moon is always half lit by the Sun; the phase is how much of the lit half we see. The Moon goes round in a sidereal month of 27.32 days, but because Earth moves along its orbit, the cycle of phases (the synodic month) takes
$$\frac1{P_\text{syn}}=\frac1{27.32}-\frac1{365.25}\Rightarrow P_\text{syn}\approx29.53\text{ days}.$$

**Eclipses.** The Moon’s orbit is tilted by about $5^\circ$ to Earth’s, so the Sun, Earth and Moon line up only near the two crossing points (the nodes). That is why eclipses do not happen every month. The Moon and the Sun both span about half a degree, so the Moon can just cover the Sun in a total solar eclipse.`,
    terms: [
      ['Axial tilt', 'The 23.44° angle between Earth’s axis and the perpendicular to its orbit.'],
      ['Solstice', 'The date when the Sun reaches its farthest north or south declination.'],
      ['Synodic month', 'The 29.53-day cycle of lunar phases, longer than the sidereal month.'],
      ['Lunar phase', 'The fraction of the Moon’s lit half that faces Earth.'],
      ['Eclipse', 'One body passing into the shadow of another; for the Sun and Moon it needs the Moon near a node.'],
    ],
    math: [
      [r`h_\text{noon}=90^\circ-\phi+\delta`, 'Noon altitude of the Sun at latitude φ.'],
      [r`\frac1{P_\text{syn}}=\frac1{P_\text{sid}}-\frac1{P_\oplus}`, 'Synodic period.'],
      [r`\theta\approx\frac{D}{d}\ \text{(radians)}`, 'Small angular size.'],
    ],
    example: {
      title: 'The summer Sun in Istanbul',
      q: r`How high is the noon Sun at latitude $41^\circ$ N at the June solstice?`,
      a: r`$h=90^\circ-41^\circ+23.44^\circ=72.44^\circ$.`,
    },
    pitfall: ['“It is summer because Earth is closer to the Sun.”', 'Earth is closest in early January, during northern winter; the tilt sets the seasons, and the two hemispheres have opposite seasons.'],
    extension: ['Precession', 'Earth’s axis slowly traces a circle every 26 000 years, so the pole star changes and, in about 13 000 years, northern summer will fall near perihelion.'],
    checks: [
      { p: 'At latitude 41° N, how high (in degrees) is the noon Sun at the June solstice? Two decimals.', hint: r`$h=90^\circ-\phi+23.44^\circ$.`, num: 72.44, tol: 0.01, why: '90 − 41 + 23.44.' },
      { p: 'At the same latitude, how high is the noon Sun at the December solstice? Two decimals.', hint: 'The declination is now −23.44°.', num: 25.56, tol: 0.01, why: '90 − 41 − 23.44.' },
    ],
    qs: [
      nq('application', 'The sidereal month is 27.32 days and the year 365.25 days. How long is the synodic month, in days? Two decimals.', 29.53, 0.01, r`$1/(1/27.32-1/365.25)\approx29.53$ days.`, 'Synodic month'),
      nq('application', 'At 41° N, how many times more power per square metre does flat ground get from the noon Sun in June than in December? Two decimals.', 2.21, 0.01, r`$\sin72.44^\circ/\sin25.56^\circ\approx2.21$.`, 'Axial tilt'),
      nq('application', 'The Moon (diameter 3474 km) is 384 400 km away. What is its angular diameter in degrees? Three decimals.', 0.518, 0.001, r`$2\arctan(1737/384400)\approx0.518^\circ$.`, 'Eclipse'),
      mc('concept', 'What causes Earth’s seasons?', [
        ['The tilt of the axis, which changes the Sun’s height and the length of the day', 'Correct.'],
        ['Earth’s changing distance from the Sun', 'It varies by about 3 % and is smallest in northern winter.'],
        ['The Sun’s changing power', 'Its output is nearly constant.'],
        ['The Moon’s position', 'The Moon does not set the seasons.'],
      ], 'Tilt changes both the angle of sunlight and the hours of daylight.', 'Axial tilt'),
      mc('transfer', 'A planet has an axis perpendicular to its circular orbit. What seasons does it have?', [
        ['Essentially none: every day of the year has the same sunlight', 'Correct.'],
        ['Very strong seasons', 'Strong seasons need a large tilt.'],
        ['Seasons twice as long as Earth’s', 'There is nothing to make seasons.'],
        ['Seasons set by its moons', 'Moons do not change the sunlight.'],
      ], 'Without tilt or eccentricity, the Sun’s path is the same every day.', 'Solstice'),
      mc('interpretation', 'Why is there not a solar eclipse at every new moon?', [
        ['The Moon’s orbit is tilted about 5°, so it usually passes above or below the Sun', 'Correct.'],
        ['The Moon is too small to cover the Sun', 'It just covers it.'],
        ['Clouds hide most eclipses', 'Eclipses happen whether or not we see them.'],
        ['The Moon moves too fast', 'Speed does not prevent alignment.'],
      ], 'Alignment needs new moon near a node of the orbit.', 'Eclipse'),
    ],
  },
  {
    id: 'ast-u2-2-1',
    title: 'Blackbody Radiation and the Doppler Effect',
    core: r`**Thermal radiation.** A dense hot object glows with a continuous spectrum set mainly by its temperature: a blackbody. Two laws summarise it.
- **Wien’s law**: the spectrum peaks at $\lambda_\text{max}=b/T$ with $b=2.898\times10^{-3}$ m K. The Sun’s surface, at 5772 K, peaks near 502 nm, in the green.
- **Stefan–Boltzmann law**: each square metre radiates $\sigma T^4$, with $\sigma=5.670\times10^{-8}$ W m⁻² K⁻⁴. Doubling the temperature multiplies the power per square metre by 16.

Hotter stars are therefore bluer and, area for area, far brighter. A star’s colour is a thermometer.

**Spectral lines.** Atoms absorb and emit only at particular wavelengths, set by their energy levels; a photon of wavelength $\lambda$ carries $E=hc/\lambda$, which is $1239.84\text{ eV nm}/\lambda$. Hot thin gas gives bright emission lines; a cooler gas in front of a hot source gives dark absorption lines. Star spectra show absorption lines, and their pattern reveals composition and temperature.

**Doppler shift.** Motion along the line of sight shifts every line:
$$\frac{\Delta\lambda}{\lambda}=\frac{v_r}{c}\qquad(v_r\ll c),$$
longer (redshift) for a receding source, shorter (blueshift) for an approaching one. The hydrogen line at 656.28 nm seen at 656.50 nm means the star recedes at about 100.5 km/s.`,
    terms: [
      ['Blackbody', 'An ideal emitter whose spectrum depends only on its temperature.'],
      ['Wien’s law', 'λ_max = 2.898 × 10⁻³ m K / T: hotter bodies peak at shorter wavelengths.'],
      ['Stefan–Boltzmann law', 'Power per unit area σT⁴, so total luminosity L = 4πR²σT⁴.'],
      ['Absorption line', 'A dark line where a cooler gas absorbs light at an atom’s particular wavelength.'],
      ['Doppler effect', 'The shift Δλ/λ = v/c of lines from motion along the line of sight.'],
    ],
    math: [
      [r`\lambda_\text{max}=\frac{2.898\times10^{-3}\ \text{m K}}{T}`, 'Wien’s law.'],
      [r`F=\sigma T^4`, 'Power per square metre of surface.'],
      [r`\frac{\Delta\lambda}{\lambda_0}=\frac{v_r}{c}`, 'Doppler shift for speeds much less than c.'],
    ],
    example: {
      title: 'Where the Sun’s light peaks',
      q: r`At what wavelength does a 5772 K blackbody peak?`,
      a: r`$\lambda_\text{max}=2.898\times10^{-3}/5772\approx5.02\times10^{-7}$ m, about 502 nm.`,
    },
    pitfall: ['“A red star is hotter, because red means hot.”', 'In astronomy red stars are the coolest and blue stars the hottest; Wien’s law puts hotter peaks at shorter wavelengths.'],
    extension: ['Planck’s law', 'Both laws come from Planck’s formula for blackbody radiation; integrating it over wavelength gives σT⁴, and setting its slope to zero gives Wien’s constant.'],
    checks: [
      { p: 'At what wavelength, in nm, does the spectrum of the Sun’s 5772 K surface peak? One decimal.', hint: r`$\lambda_\text{max}=b/T$.`, num: 502.1, tol: 0.1, why: '2.898e-3 / 5772 ≈ 502.1 nm.' },
      { p: 'The hydrogen line at 656.28 nm is seen at 656.50 nm. How fast is the star receding, in km/s? One decimal.', hint: r`$v=c\,\Delta\lambda/\lambda$ with $c=2.998\times10^5$ km/s.`, num: 100.5, tol: 0.1, why: '2.998e5 × 0.22 / 656.28 ≈ 100.5 km/s.' },
    ],
    qs: [
      nq('application', 'How many times more power per square metre does a 10 000 K surface radiate than a 5000 K surface?', 16, 0.001, r`$(10000/5000)^4=16$.`, 'Stefan–Boltzmann law'),
      nq('application', 'A star’s spectrum peaks at 290 nm. What is its temperature, in K? Nearest whole number.', 9993, 2, r`$2.898\times10^{-3}/(290\times10^{-9})\approx9993$ K.`, 'Wien’s law'),
      nq('application', 'What is the energy of a 500 nm photon, in eV? Three decimals.', 2.48, 0.001, r`$1239.84/500\approx2.480$ eV.`, 'Absorption line'),
      mc('concept', 'Two stars have the same size; one is twice as hot. How do they compare?', [
        ['The hotter one is bluer and 16 times more luminous', 'Correct.'],
        ['The hotter one is redder and twice as luminous', 'Hotter means bluer, and power goes as T⁴.'],
        ['They look the same colour', 'Temperature sets colour.'],
        ['The hotter one is bluer but equally luminous', 'Luminosity rises steeply with temperature.'],
      ], 'Wien shifts the peak; Stefan–Boltzmann scales the power.', 'Blackbody'),
      mc('transfer', 'A glowing cloud of thin hot hydrogen with no star behind it. What spectrum do you see?', [
        ['Bright emission lines on a dark background', 'Correct.'],
        ['A continuous spectrum with dark lines', 'That needs a hot source behind cooler gas.'],
        ['A pure blackbody', 'Thin gas does not emit a continuum.'],
        ['No light at all', 'Hot gas emits at its line wavelengths.'],
      ], 'Kirchhoff’s rules: thin hot gas gives emission lines.', 'Absorption line'),
      mc('interpretation', 'All lines in a galaxy’s spectrum are shifted to longer wavelengths by the same fraction. What does it mean?', [
        ['The galaxy is moving away from us', 'Correct: a redshift.'],
        ['The galaxy is cooler than expected', 'Temperature changes line strengths, not their positions.'],
        ['The galaxy is moving towards us', 'That would be a blueshift.'],
        ['Its atoms are different from ours', 'The pattern of lines is the same, only shifted.'],
      ], 'A common fractional shift is the signature of motion.', 'Doppler effect'),
    ],
  },
  {
    id: 'ast-u2-2-2',
    title: 'Telescopes and Resolution',
    core: r`**Collecting light.** A telescope’s first job is to gather light. The light collected grows with the area of the main mirror or lens, so with the square of its diameter $D$. A 10 m telescope collects $(10/0.007)^2\approx2\times10^6$ times more light than a dark-adapted eye with a 7 mm pupil.

**Resolution.** Waves passing through an aperture spread out, so even a perfect telescope blurs a point into a small disc. The smallest angle it can separate is
$$\theta\approx1.22\frac{\lambda}{D}\ \text{radians}=2.52\times10^5\,\frac{\lambda}{D}\ \text{arcseconds}.$$
A 2.4 m space telescope at 550 nm reaches about 0.058 arcseconds. Radio waves are a million times longer than light, so a single radio dish has poor resolution: matching 1 arcsecond at 21 cm needs a dish about 53 km across. Radio astronomers instead link dishes far apart into an interferometer.

**Magnification** is the focal length of the objective divided by that of the eyepiece; a 1200 mm telescope with a 25 mm eyepiece magnifies 48 times. It spreads out the image but adds no detail beyond the resolution limit.

**The atmosphere.** Turbulent air blurs ground-based images to about one arcsecond ("seeing"), and the atmosphere absorbs gamma rays, X-rays, most ultraviolet and much of the infrared. That is why many telescopes are put in space, and why ground telescopes use adaptive optics.`,
    terms: [
      ['Light-gathering power', 'Proportional to the collecting area, so to D².'],
      ['Angular resolution', 'The smallest separable angle, about 1.22 λ/D for a perfect aperture.'],
      ['Magnification', 'Objective focal length over eyepiece focal length; it adds no resolution.'],
      ['Interferometer', 'Several telescopes combined to resolve like one as large as their separation.'],
      ['Seeing', 'Blurring of images by atmospheric turbulence, typically about one arcsecond.'],
    ],
    math: [
      [r`\text{light}\propto D^2`, 'Light-gathering power.'],
      [r`\theta=1.22\,\lambda/D`, 'Diffraction limit in radians.'],
      [r`M=f_\text{obj}/f_\text{eye}`, 'Magnification.'],
    ],
    example: {
      title: 'A space telescope’s sharpness',
      q: r`What is the diffraction limit of a 2.4 m mirror at 550 nm, in arcseconds?`,
      a: r`$1.22\times550\times10^{-9}/2.4\times206265\approx0.058''$.`,
    },
    pitfall: ['“The most important property of a telescope is its magnification.”', 'Aperture sets both how much light is gathered and how much detail can be seen; magnification only enlarges the image.'],
    extension: ['Adaptive optics', 'A deformable mirror, adjusted hundreds of times a second using a guide star, undoes much of the atmospheric blurring and lets large ground telescopes approach their diffraction limit in the infrared.'],
    checks: [
      { p: 'What is the diffraction limit of a 2.4 m telescope at 550 nm, in arcseconds? Four decimals.', hint: r`$1.22\lambda/D$ in radians, times 206 265.`, num: 0.0577, tol: 0.0001, why: '1.22 × 550e-9 / 2.4 × 206265 ≈ 0.0577″.' },
      { p: 'How many times more light does a 10 m mirror collect than a 7 mm pupil, in units of 10⁶? Three decimals.', hint: 'The ratio of the areas is the square of the ratio of diameters.', num: 2.041, tol: 0.001, why: '(10/0.007)² ≈ 2.041 × 10⁶.' },
    ],
    qs: [
      nq('application', 'A telescope of focal length 1200 mm is used with a 25 mm eyepiece. What is the magnification?', 48, 0.001, r`$1200/25=48$.`, 'Magnification'),
      nq('application', 'How large a single radio dish would resolve 1 arcsecond at 21 cm, in km? One decimal.', 52.8, 0.1, r`$D=1.22\times0.21/(1/206265)\approx52\,845$ m.`, 'Angular resolution'),
      nq('application', 'How many times more light does an 8 m telescope collect than a 4 m one?', 4, 0.001, r`$(8/4)^2=4$.`, 'Light-gathering power'),
      mc('concept', 'Why do astronomers build ever larger telescopes?', [
        ['To collect more light and resolve finer detail', 'Correct.'],
        ['To magnify more', 'Magnification is set by the eyepiece.'],
        ['To get closer to the stars', 'The distance saved is negligible.'],
        ['To block the atmosphere', 'Size does not remove the atmosphere.'],
      ], 'Both faintness and detail improve with aperture.', 'Light-gathering power'),
      mc('transfer', 'Radio dishes on different continents observe the same source together. What do they gain?', [
        ['The resolution of a telescope as wide as their separation', 'Correct: an interferometer.'],
        ['The combined light of a single dish as wide as their separation', 'The collecting area is only the sum of the dishes.'],
        ['Freedom from radio interference', 'That is not the purpose.'],
        ['A view through the atmosphere at X-ray wavelengths', 'Radio dishes do not see X-rays.'],
      ], 'Resolution depends on the longest baseline.', 'Interferometer'),
      mc('interpretation', 'A 10 m ground telescope and a 2.4 m space telescope both photograph a galaxy in visible light. The space image is sharper. Why?', [
        ['Atmospheric seeing limits the ground telescope well above its diffraction limit', 'Correct.'],
        ['Smaller mirrors resolve better', 'Smaller mirrors have a coarser diffraction limit.'],
        ['Space is closer to the galaxy', 'The distance saved is negligible.'],
        ['The ground telescope magnifies less', 'Magnification does not add detail.'],
      ], 'Without adaptive optics, seeing blurs to about 1″, far coarser than 0.06″.', 'Seeing'),
    ],
  },
  {
    id: 'ast-u3-3-1',
    title: 'Planets and Their Temperatures',
    core: r`**Sunlight at a distance.** The Sun’s light spreads over spheres, so the flux falls as $1/d^2$. At 1 AU it is about 1361 W/m²; at Mars (1.524 AU) only about 586 W/m².

**Equilibrium temperature.** A planet absorbs sunlight on its cross-section $\pi R^2$ (minus the reflected fraction, its albedo $A$) and radiates as a blackbody from its whole surface $4\pi R^2$. Balancing the two gives
$$T_\text{eq}=T_\odot\sqrt{\frac{R_\odot}{2d}}\,(1-A)^{1/4}.$$
At 1 AU with no reflection this is about 278 K; with Earth’s albedo of 0.30 it is about 255 K. Earth’s actual average, about 288 K, is higher because the atmosphere traps outgoing infrared: the greenhouse effect. Venus shows the extreme: its thick carbon dioxide atmosphere keeps the surface near 740 K.

**Two families of planets.** Density, mass divided by volume, sorts the planets:
- the four inner, terrestrial planets (Mercury, Venus, Earth, Mars) are rocky and dense, 3.9 to 5.5 g/cm³;
- the four giants (Jupiter, Saturn, Uranus, Neptune) are mostly hydrogen, helium and ices, 0.7 to 1.6 g/cm³; Saturn would float in water.

The split reflects where ices could freeze in the young solar system: inside the frost line only rock and metal condensed.`,
    terms: [
      ['Equilibrium temperature', 'The temperature at which a planet radiates as much as it absorbs, ignoring its atmosphere.'],
      ['Albedo', 'The fraction of incoming sunlight a body reflects.'],
      ['Greenhouse effect', 'Warming of a surface by an atmosphere that absorbs outgoing infrared.'],
      ['Terrestrial planet', 'A small, dense, rocky planet like Earth.'],
      ['Giant planet', 'A large, low-density planet made mostly of hydrogen, helium or ices.'],
    ],
    math: [
      [r`F=\frac{L_\odot}{4\pi d^2}`, 'Flux at distance d.'],
      [r`T_\text{eq}=T_\odot\sqrt{R_\odot/2d}\,(1-A)^{1/4}`, 'Equilibrium temperature of a fast-rotating planet.'],
      [r`\rho=\frac{M}{\tfrac43\pi R^3}`, 'Mean density.'],
    ],
    example: {
      title: 'Earth without an atmosphere',
      q: r`What is the equilibrium temperature of Earth (albedo 0.30) at 1 AU?`,
      a: r`$5772\sqrt{6.957\times10^8/(2\times1.496\times10^{11})}\times0.7^{1/4}\approx255$ K, about 33 K below the real average.`,
    },
    pitfall: ['“The planet closest to the Sun is the hottest.”', 'Venus, twice as far as Mercury, has the hotter surface because of its greenhouse atmosphere.'],
    extension: ['Internal heat', 'Jupiter radiates about twice the energy it receives from the Sun, still releasing heat from its slow contraction; its measured temperature is above its equilibrium value.'],
    checks: [
      { p: 'What is Earth’s equilibrium temperature at 1 AU with albedo 0.30, in K? One decimal.', hint: r`$T_\odot\sqrt{R_\odot/2d}(1-A)^{1/4}$ with $T_\odot=5772$ K.`, num: 254.6, tol: 0.2, why: '278.3 × 0.7^¼ ≈ 254.6 K.' },
      { p: 'The solar flux at 1 AU is 1361 W/m². What is it at Mars (1.524 AU), in W/m²? One decimal.', hint: 'Flux falls as 1/d².', num: 586.0, tol: 0.1, why: '1361 / 1.524² ≈ 586.0.' },
    ],
    qs: [
      nq('application', 'What is the equilibrium temperature at 1 AU for a body that reflects nothing, in K? One decimal.', 278.3, 0.2, r`$5772\sqrt{R_\odot/2\,\text{AU}}\approx278.3$ K.`, 'Equilibrium temperature'),
      nq('application', 'What is Jupiter’s equilibrium temperature (5.20 AU, albedo 0.34), in K? One decimal.', 110.0, 0.2, r`$278.3\times0.66^{1/4}/\sqrt{5.20}\approx110.0$ K.`, 'Albedo'),
      nq('application', 'What is Earth’s mean density (M = 5.972 × 10²⁴ kg, R = 6371 km), in kg/m³? Nearest ten.', 5513, 10, r`$M/(\tfrac43\pi R^3)\approx5513$ kg/m³.`, 'Terrestrial planet'),
      mc('concept', 'Why is Earth’s average surface about 33 K warmer than its equilibrium temperature?', [
        ['Greenhouse gases absorb and re-emit outgoing infrared', 'Correct.'],
        ['Heat from Earth’s core', 'Internal heat is tiny compared with sunlight.'],
        ['The Sun is brighter than assumed', 'The solar flux is measured.'],
        ['Earth’s albedo is zero', 'Earth reflects about 30 %.'],
      ], 'The atmosphere is transparent to sunlight but partly opaque to infrared.', 'Greenhouse effect'),
      mc('transfer', 'A newly found planet has a density of 1.0 g/cm³. What is it probably made of?', [
        ['Mostly hydrogen, helium or ices, like a giant planet', 'Correct.'],
        ['Iron and rock like Earth', 'Rocky planets are 3–8 g/cm³.'],
        ['Solid iron', 'Iron is near 8 g/cm³.'],
        ['Nothing can be said', 'Density strongly constrains composition.'],
      ], 'Low density means light elements dominate.', 'Giant planet'),
      mc('interpretation', 'Why are the inner planets rocky and the outer ones gas- and ice-rich?', [
        ['Near the young Sun only rock and metal could condense; beyond the frost line ices froze too', 'Correct.'],
        ['The Sun’s gravity pulled the heavy elements inwards', 'Gravity does not sort elements this way across the disc.'],
        ['The outer planets formed later from a different cloud', 'All formed from the same nebula.'],
        ['The inner planets lost their rock to the Sun', 'They are made of rock.'],
      ], 'Temperature in the disc decided which solids were available.', 'Terrestrial planet'),
    ],
  },
  {
    id: 'ast-u3-3-2',
    title: 'Small Bodies and the Origin of the Solar System',
    core: r`**Asteroids and comets.** Most asteroids are rocky or metallic bodies orbiting between Mars and Jupiter, near 2.2 to 3.3 AU; at 2.8 AU the period is $2.8^{1.5}\approx4.7$ years. Comets are icy bodies from the Kuiper belt beyond Neptune and the distant Oort cloud. Near the Sun their ice turns to gas, and the solar wind and sunlight push gas and dust into tails that point away from the Sun. Halley’s comet ($a=17.8$ AU, perihelion 0.586 AU) swings out to $2a-q\approx35$ AU.

**Meteors and meteorites.** Grains of comet dust burning up in the air are meteors; showers happen when Earth crosses a comet’s debris stream. Rocks that reach the ground are meteorites.

**Radioactive clocks.** A radioactive parent decays with a fixed half-life $t_{1/2}$: the fraction left after time $t$ is
$$\frac{N}{N_0}=\left(\tfrac12\right)^{t/t_{1/2}}.$$
Measuring parent and daughter atoms in a rock gives its age. The oldest meteorites solidified 4.56 billion years ago; this is the age of the solar system. Earth’s surface rocks are younger because the crust is constantly recycled.

**The solar nebula.** The Sun and planets formed together from a rotating cloud that flattened into a disc. This explains why the planets orbit in the same direction and nearly in one plane. Close to the Sun only rock and metal could condense. Beyond the frost line, where the temperature fell below about 170 K, water ice also froze. There, more solid material let giant cores grow large enough to capture gas.`,
    terms: [
      ['Asteroid', 'A rocky or metallic small body, mostly in the main belt between Mars and Jupiter.'],
      ['Comet', 'An icy small body that grows a gas and dust tail near the Sun.'],
      ['Half-life', 'The time for half of a radioactive sample to decay.'],
      ['Frost line', 'The distance in the young disc beyond which water ice could condense.'],
      ['Solar nebula', 'The rotating disc of gas and dust from which the Sun and planets formed.'],
    ],
    math: [
      [r`N/N_0=(1/2)^{t/t_{1/2}}`, 'Radioactive decay.'],
      [r`t=t_{1/2}\log_2(N_0/N)`, 'Age from the remaining fraction.'],
      [r`Q=2a-q`, 'Aphelion from the semi-major axis and perihelion.'],
    ],
    example: {
      title: 'Dating a meteorite',
      q: r`A mineral keeps one eighth of its uranium-235 (half-life 0.704 Gyr). How old is it?`,
      a: r`One eighth is three half-lives: $3\times0.704=2.112$ Gyr.`,
    },
    pitfall: ['“A comet’s tail streams behind it like smoke from a train.”', 'The tail points away from the Sun, pushed by sunlight and the solar wind; going outward, a comet travels tail first.'],
    extension: ['Planetary defence', 'Surveys track near-Earth asteroids, and in 2022 the DART spacecraft changed the orbit of a small asteroid moon by striking it, showing that deflection is possible.'],
    checks: [
      { p: 'What is the orbital period of an asteroid at 2.8 AU, in years? Three decimals.', hint: r`$P=a^{3/2}$.`, num: 4.685, tol: 0.001, why: '2.8^1.5 ≈ 4.685.' },
      { p: 'Halley’s comet has a = 17.8 AU and perihelion 0.586 AU. What is its aphelion, in AU? Three decimals.', hint: r`$Q=2a-q$.`, num: 35.014, tol: 0.001, why: '35.6 − 0.586 = 35.014.' },
    ],
    qs: [
      nq('application', 'Potassium-40 has a half-life of 1.25 Gyr. What fraction of it is left after 4.5 Gyr? Four decimals.', 0.0825, 0.0001, r`$0.5^{4.5/1.25}=0.5^{3.6}\approx0.0825$.`, 'Half-life'),
      nq('application', 'A rock keeps one eighth of its uranium-235 (half-life 0.704 Gyr). How old is it, in Gyr? Three decimals.', 2.112, 0.001, r`$3\times0.704$.`, 'Half-life'),
      nq('application', 'At what distance does the equilibrium temperature of a non-reflecting body fall to 170 K, in AU? Two decimals.', 2.68, 0.01, r`$T\propto d^{-1/2}$, so $d=(278.3/170)^2\approx2.68$ AU.`, 'Frost line'),
      mc('concept', 'Why do all the planets orbit the Sun in the same direction, nearly in one plane?', [
        ['They formed from one rotating, flattened disc', 'Correct: the solar nebula.'],
        ['The Sun’s magnetic field aligned them', 'Magnetism does not set orbits.'],
        ['They were captured one by one', 'Captures would give random orbits.'],
        ['Collisions removed the others', 'There is no evidence for that.'],
      ], 'The disc’s angular momentum is preserved in the orbits.', 'Solar nebula'),
      mc('transfer', 'Every year around 12 August Earth meets the Perseid meteor shower. What is happening?', [
        ['Earth crosses the dust stream left along a comet’s orbit', 'Correct.'],
        ['Asteroids pass close to Earth', 'Shower meteors are dust grains.'],
        ['The Moon sheds dust', 'Lunar dust does not make showers.'],
        ['The Sun throws out debris', 'The source is a comet.'],
      ], 'The date repeats because Earth reaches the same point of its orbit.', 'Comet'),
      mc('interpretation', 'Meteorites are dated at 4.56 Gyr, while the oldest Earth minerals are about 4.4 Gyr. Why the difference?', [
        ['Earth’s crust has been melted and recycled, while meteorites stayed unchanged', 'Correct.'],
        ['Earth formed long after the meteorites', 'The difference is due to resurfacing, not late formation.'],
        ['Radioactive clocks run faster on Earth', 'Half-lives do not change.'],
        ['Meteorites come from another star', 'They come from the solar system.'],
      ], 'Small bodies preserve the earliest solids.', 'Asteroid'),
    ],
  },
  {
    id: 'ast-u4-4-1',
    title: 'Distances and Magnitudes',
    core: r`**Parallax.** As Earth orbits, a nearby star seems to shift against distant ones. Half the total shift is the parallax angle $p$, and
$$d\ (\text{pc})=\frac1{p\ (\text{arcsec})}.$$
One parsec, the distance at which $p=1''$, is 3.26 light-years or $3.086\times10^{16}$ m. The nearest star, Proxima Centauri, has $p=0.7685''$: 1.30 pc or 4.24 light-years. Parallax shrinks with distance, so measurement errors limit it; the Gaia spacecraft measures parallaxes to tens of microarcseconds.

**The magnitude scale.** Astronomers rank brightness by apparent magnitude $m$; brighter means smaller. Five magnitudes are a factor of exactly 100 in flux, so one magnitude is a factor of $100^{1/5}\approx2.512$:
$$m_1-m_2=-2.5\log_{10}\frac{F_1}{F_2}.$$

**Absolute magnitude and distance.** The absolute magnitude $M$ is the apparent magnitude a star would have at 10 pc, a measure of its luminosity. The distance modulus links the two:
$$m-M=5\log_{10}\frac{d}{10\text{ pc}}.$$
The Sun, with $M=4.83$, would be at the naked-eye limit $m=6$ from about 17 pc away. A star of known $M$ and measured $m$ gives its distance; this is the idea behind every standard candle.`,
    terms: [
      ['Parallax', 'The apparent shift of a nearby star as Earth orbits; d = 1/p.'],
      ['Parsec', 'The distance at which the parallax is one arcsecond: 3.26 light-years.'],
      ['Apparent magnitude', 'Brightness as seen from Earth; five magnitudes are a factor of 100.'],
      ['Absolute magnitude', 'The apparent magnitude a star would have at 10 pc.'],
      ['Distance modulus', 'm − M = 5 log₁₀(d / 10 pc).'],
    ],
    math: [
      [r`d=1/p`, 'Distance in parsecs from parallax in arcseconds.'],
      [r`m_1-m_2=-2.5\log_{10}(F_1/F_2)`, 'The magnitude scale.'],
      [r`m-M=5\log_{10}(d/10\ \text{pc})`, 'Distance modulus.'],
    ],
    example: {
      title: 'The nearest star',
      q: r`Proxima Centauri has $p=0.7685''$. How far is it in light-years?`,
      a: r`$d=1/0.7685\approx1.301$ pc $\times3.2616\approx4.24$ light-years.`,
    },
    pitfall: ['“A star of magnitude 2 is twice as bright as one of magnitude 1.”', 'Larger magnitudes are fainter, and the scale is logarithmic: magnitude 1 is 2.512 times brighter than magnitude 2.'],
    extension: ['The distance ladder', 'Parallax calibrates nearby stars; those calibrate Cepheid variables and other standard candles, which reach other galaxies, and those in turn calibrate supernovae seen across the universe.'],
    checks: [
      { p: 'A star has a parallax of 0.1 arcsecond. How far is it, in parsecs?', hint: 'd = 1/p.', num: 10, tol: 0.001, why: '1/0.1 = 10 pc.' },
      { p: 'A star of absolute magnitude 0 appears at magnitude 10. How far is it, in parsecs?', hint: r`$d=10^{(m-M+5)/5}$ pc.`, num: 1000, tol: 0.5, why: '10^(15/5) = 1000 pc.' },
    ],
    qs: [
      nq('application', 'By what factor do the fluxes of two stars differ if their magnitudes differ by 5?', 100, 0.001, r`$10^{0.4\times5}=100$.`, 'Apparent magnitude'),
      nq('application', 'A star of apparent magnitude 5 is 100 pc away. What is its absolute magnitude?', 0, 0.001, r`$M=m-5\log_{10}(100/10)=5-5=0$.`, 'Distance modulus'),
      nq('application', 'Proxima Centauri’s parallax is 0.7685″. How far is it, in light-years (1 pc = 3.2616 ly)? Three decimals.', 4.244, 0.001, r`$3.2616/0.7685\approx4.244$ ly.`, 'Parsec'),
      mc('concept', 'Why does parallax work only for relatively nearby stars?', [
        ['The angle shrinks as 1/d until it is smaller than the measurement error', 'Correct.'],
        ['Distant stars do not move', 'All stars shift; distant ones by less.'],
        ['Light from distant stars is bent', 'Bending is not the limit.'],
        ['Earth’s orbit changes size', 'The baseline is fixed.'],
      ], 'The precision of the angle sets the reach.', 'Parallax'),
      mc('transfer', 'Two stars look equally bright, but one has absolute magnitude 0 and the other 5. Which is farther?', [
        ['The one with M = 0, ten times farther', 'Correct: m − M differs by 5, a factor of 10 in distance.'],
        ['The one with M = 5', 'The fainter star in absolute terms must be closer.'],
        ['They are at the same distance', 'Equal apparent brightness with different luminosity means different distances.'],
        ['It cannot be told', 'The distance modulus decides it.'],
      ], 'Five magnitudes of luminosity are a factor of 10 in distance.', 'Absolute magnitude'),
      mc('interpretation', 'A catalogue lists Sirius at m = −1.46 and Polaris at m = 1.98. Which looks brighter, and by how much?', [
        ['Sirius, by about 24 times', 'Correct: 2.512^3.44 ≈ 24.'],
        ['Polaris, because its number is larger', 'Larger magnitudes are fainter.'],
        ['Sirius, by 3.44 times', 'The scale is logarithmic.'],
        ['They look the same', 'They differ by 3.44 magnitudes.'],
      ], 'Smaller magnitude means brighter; each magnitude is a factor of 2.512.', 'Apparent magnitude'),
    ],
  },
  {
    id: 'ast-u4-4-2',
    title: 'Spectra, Radii and the H–R Diagram',
    core: r`**Spectral classes.** Stellar absorption spectra fall into a sequence of classes, O B A F G K M, from hottest (above 30 000 K) to coolest (below 3500 K). Temperature decides which atoms can absorb: hydrogen lines are strongest near 10 000 K (class A), and molecules appear only in cool M stars. The Sun is a G2 star at 5772 K.

**Radius from luminosity and temperature.** A star radiates $L=4\pi R^2\sigma T^4$, so in solar units
$$\frac{R}{R_\odot}=\sqrt{\frac{L}{L_\odot}}\left(\frac{T_\odot}{T}\right)^2.$$
A star 100 times as luminous as the Sun at the Sun’s temperature is 10 times its size. A cool star at 3500 K and 1000 L☉ must be about 86 R☉: a red giant. A white dwarf of 10 000 K and 0.01 R☉ shines at less than a thousandth of the Sun.

**Masses from binaries.** For two stars orbiting each other, Kepler’s third law in solar units gives
$$M_1+M_2=\frac{a^3}{P^2}\quad(a\text{ in AU},\ P\text{ in years}).$$
Binaries are the only direct way to weigh stars.

**The H–R diagram.** Plotting luminosity against temperature (hot on the left) puts about 90 % of stars on a diagonal band, the main sequence, where stars fuse hydrogen. Mass increases up the band. Giants and supergiants lie above it to the right (large and cool), and white dwarfs below it to the left (small and hot).`,
    terms: [
      ['Spectral class', 'The O B A F G K M sequence of stellar spectra, ordered by temperature.'],
      ['Luminosity', 'The total power a star radiates, L = 4πR²σT⁴.'],
      ['Binary star', 'Two stars orbiting each other; their orbit gives their combined mass.'],
      ['H–R diagram', 'A plot of stellar luminosity against surface temperature.'],
      ['Main sequence', 'The band of the H–R diagram where stars fuse hydrogen in their cores.'],
    ],
    math: [
      [r`L=4\pi R^2\sigma T^4`, 'Luminosity of a spherical blackbody.'],
      [r`R/R_\odot=\sqrt{L/L_\odot}\,(T_\odot/T)^2`, 'Radius in solar units.'],
      [r`M_1+M_2=a^3/P^2`, 'Binary mass in solar masses, AU and years.'],
    ],
    example: {
      title: 'A star ten times the Sun’s size',
      q: r`A star at 5772 K is 100 times as luminous as the Sun. What is its radius?`,
      a: r`$R=\sqrt{100}\times1=10\,R_\odot$.`,
    },
    pitfall: ['“Stars on the main sequence are all the same.”', 'The main sequence runs from cool red dwarfs of 0.1 M☉ to hot O stars of over 50 M☉; position along it is set by mass.'],
    extension: ['Spectroscopic parallax', 'Classifying a main-sequence star by its spectrum gives its luminosity from the H–R diagram; with the apparent magnitude this gives its distance, well beyond the reach of parallax.'],
    checks: [
      { p: 'A star at 5772 K has 100 times the Sun’s luminosity. What is its radius in solar radii?', hint: r`$R\propto\sqrt L$ at fixed T.`, num: 10, tol: 0.001, why: '√100 = 10.' },
      { p: 'Two stars orbit each other with a = 4 AU and P = 2 years. What is their total mass, in solar masses?', hint: r`$M=a^3/P^2$.`, num: 16, tol: 0.001, why: '64/4 = 16.' },
    ],
    qs: [
      nq('application', 'A star has twice the Sun’s radius and twice its temperature. What is its luminosity in solar units?', 64, 0.001, r`$2^2\times2^4=64$.`, 'Luminosity'),
      nq('application', 'A white dwarf has R = 0.01 R☉ and T = 10 000 K. What is its luminosity, in units of 10⁻³ L☉? Three decimals.', 0.901, 0.001, r`$10^{-4}\times(10000/5772)^4\approx9.01\times10^{-4}$.`, 'H–R diagram'),
      nq('application', 'A binary has a = 10 AU and P = 10 years. What is its total mass, in solar masses?', 10, 0.001, r`$1000/100=10$.`, 'Binary star'),
      mc('concept', 'Why are hydrogen lines weak in both the hottest and the coolest stars?', [
        ['In hot stars hydrogen is ionised; in cool stars too few atoms are excited to absorb visible light', 'Correct.'],
        ['Hot and cool stars contain little hydrogen', 'Nearly all stars are mostly hydrogen.'],
        ['The lines are hidden by dust', 'Dust does not erase lines this way.'],
        ['Hydrogen only absorbs in G stars', 'Hydrogen lines peak in A stars.'],
      ], 'Line strength depends on temperature, not mainly on composition.', 'Spectral class'),
      mc('transfer', 'A star in the upper right of the H–R diagram: what kind of star is it?', [
        ['A cool, very large giant or supergiant', 'Correct.'],
        ['A hot, small white dwarf', 'Those lie lower left.'],
        ['A typical main-sequence star', 'Those lie on the diagonal band.'],
        ['A newborn star with no fusion', 'Its position says large and cool, not young.'],
      ], 'High luminosity at low temperature needs a huge surface.', 'H–R diagram'),
      mc('interpretation', 'Main-sequence stars higher up the band are both hotter and more luminous. What property changes along it?', [
        ['Mass', 'Correct.'],
        ['Age', 'Age moves stars off the main sequence, not along it.'],
        ['Distance', 'The diagram uses luminosity, not apparent brightness.'],
        ['Composition', 'Composition varies little.'],
      ], 'The mass–luminosity relation orders the main sequence.', 'Main sequence'),
    ],
  },
];

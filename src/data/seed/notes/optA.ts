import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Optics & Photonics Units 1–3: geometric optics, wave optics and interference.
 * Constants used throughout: c = 2.998 × 10⁸ m/s, ε₀ = 8.854 × 10⁻¹² F/m,
 * h = 6.626 × 10⁻³⁴ J s, e = 1.602 × 10⁻¹⁹ C, hc ≈ 1240 eV nm.
 */
export const optA: NoteSpec[] = [
  {
    id: 'opt-u1-1-1',
    title: 'Reflection and Refraction',
    core: r`Light travels more slowly in matter. The **refractive index** $n=c/v$ is 1.00 for air, 1.33 for water, about 1.5 for glass and 2.42 for diamond. Glass with $n=1.5$ carries light at $2.998\times10^8/1.5\approx2.0\times10^8$ m/s.

**Reflection.** At a smooth surface the angle of reflection equals the angle of incidence, both measured from the normal.

**Refraction.** Crossing into a new medium, the ray bends according to **Snell’s law**
$$n_1\sin\theta_1=n_2\sin\theta_2 .$$
Entering a denser medium the ray bends toward the normal: light at 30° in air enters water at $\arcsin(0.5/1.33)\approx22.1°$.

**Total internal reflection.** Going from a higher to a lower index, $\sin\theta_2$ would exceed 1 beyond the **critical angle**
$$\sin\theta_c=\frac{n_2}{n_1}.$$
For glass to air $\theta_c\approx41.8°$, for water to air about 48.8°, and for diamond only about 24.4°, which is why a cut diamond traps and returns so much light.

**Dispersion.** The index depends on wavelength: in glass it is larger for blue than for red, so a prism spreads white light into a spectrum.

**Apparent depth.** Seen from straight above, an object at depth $d$ in water appears at $d/n$: a pool 2 m deep looks about 1.5 m deep.`,
    terms: [
      ['Refractive index', 'n = c/v, the ratio of the speed of light in vacuum to that in the medium.'],
      ['Snell’s law', 'n₁ sin θ₁ = n₂ sin θ₂ at a refracting interface.'],
      ['Critical angle', 'The angle of incidence beyond which light is totally reflected, sin θ_c = n₂/n₁.'],
      ['Total internal reflection', 'Complete reflection inside a higher-index medium beyond the critical angle.'],
      ['Dispersion', 'Variation of refractive index with wavelength.'],
    ],
    math: [
      [r`n_1\sin\theta_1=n_2\sin\theta_2`, 'Snell’s law.'],
      [r`\sin\theta_c=n_2/n_1\quad(n_1>n_2)`, 'Critical angle.'],
    ],
    example: {
      title: 'How deep is the pool?',
      q: r`A coin lies 2.00 m below the surface of water ($n=1.33$). Seen from directly above, how deep does it appear?`,
      a: r`For near-normal rays the apparent depth is $d/n=2.00/1.33\approx1.50$ m.`,
    },
    pitfall: ['“Total internal reflection can happen when light enters glass from air.”', 'It needs n₁ > n₂. Going from air into glass, sin θ₂ = sin θ₁/1.5 is always below 1, so a refracted ray always exists.'],
    extension: ['Fermat’s principle', 'Snell’s law follows from requiring that light take the path of least time between two points.'],
    checks: [
      { p: 'Light hits water (n = 1.33) at 30° from the normal. What is the angle of refraction in degrees? Two decimals.', hint: r`$\sin\theta_2=\sin30°/1.33$.`, num: 22.08, tol: 0.01, why: 'arcsin(0.3759) ≈ 22.08°.' },
      { p: 'What is the critical angle in degrees for glass (n = 1.5) to air? Two decimals.', hint: r`$\sin\theta_c=1/1.5$.`, num: 41.81, tol: 0.01, why: 'arcsin(0.6667) ≈ 41.81°.' },
    ],
    qs: [
      nq('application', 'What is the speed of light in glass with n = 1.5, in units of 10⁸ m/s? Three decimals.', 1.999, 0.001, r`$2.998/1.5\approx1.999$.`, 'Refractive index'),
      nq('application', 'What is the critical angle in degrees for water (n = 1.33) to air? Two decimals.', 48.75, 0.01, r`$\arcsin(1/1.33)\approx48.75°$.`, 'Critical angle'),
      nq('application', 'A coin lies 2 m deep in water (n = 1.33). What is its apparent depth in metres seen from directly above? Three decimals.', 1.504, 0.001, r`$2/1.33\approx1.504$ m.`, 'Apparent depth'),
      mc('concept', 'Why can total internal reflection occur only when light travels toward a lower index?', [
        ['Only then can Snell’s law demand sin θ₂ > 1', 'Correct.'],
        ['Lower-index media absorb more light', 'Absorption is not involved.'],
        ['Light cannot reflect inside a lower-index medium', 'It reflects partially at any interface.'],
        ['Higher-index media are always mirrors', 'They transmit most light at normal incidence.'],
      ], 'sin θ₂ = (n₁/n₂) sin θ₁ exceeds 1 only if n₁ > n₂.', 'Total internal reflection'),
      mc('transfer', 'A diamond (n = 2.42) sparkles more than a glass copy (n = 1.5) of the same cut. Why?', [
        ['Its critical angle is smaller, so more internal rays are totally reflected', 'Correct.'],
        ['Diamond emits light', 'It only redirects light.'],
        ['Its surfaces are smoother', 'The cut is the same.'],
        ['Light travels faster in diamond', 'It travels slower.'],
      ], 'θ_c ≈ 24.4° for diamond against 41.8° for glass.', 'Critical angle'),
      mc('interpretation', 'A prism bends violet light more than red. What does this say about its refractive index?', [
        ['n is larger for shorter wavelengths', 'Correct.'],
        ['n is the same for all colours', 'Then there would be no spectrum.'],
        ['Red light travels slower in glass', 'Red travels slightly faster.'],
        ['Violet light is reflected, not refracted', 'Both are refracted.'],
      ], 'Normal dispersion: n rises toward the blue.', 'Dispersion'),
    ],
  },
  {
    id: 'opt-u1-1-2',
    title: 'Mirrors and Thin Lenses',
    core: r`A spherical mirror of radius $R$ has focal length $f=R/2$ (positive for concave). A **thin lens** has focal length given by the **lensmaker’s equation**
$$\frac1f=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right),$$
so a symmetric glass lens ($n=1.5$) with $R_1=20$ cm and $R_2=-20$ cm has $f=20$ cm.

**Imaging.** Mirrors and thin lenses obey the same equation
$$\frac1{d_o}+\frac1{d_i}=\frac1f,\qquad m=-\frac{d_i}{d_o},$$
with real images at positive $d_i$ and a negative $m$ meaning inverted. An object 30 cm from a lens with $f=10$ cm forms a real, inverted image 15 cm away with $m=-0.5$.

**Cases for a converging lens.**
- object beyond $2f$: real, inverted, smaller;
- at $2f$: real, inverted, same size;
- between $f$ and $2f$: real, inverted, larger;
- inside $f$: virtual, upright, larger (a magnifier).

A diverging lens always gives a virtual, upright, smaller image.

**Power.** Opticians use the **power** $P=1/f$ in dioptres (m⁻¹): a lens with $f=25$ cm has $P=4$ D. Powers of thin lenses in contact add.`,
    terms: [
      ['Focal length', 'Distance from a lens or mirror to the point where parallel rays converge.'],
      ['Real image', 'An image where rays actually converge; it can be projected.'],
      ['Virtual image', 'An image from which rays only appear to diverge.'],
      ['Magnification', 'm = −d_i/d_o, the ratio of image to object height.'],
      ['Dioptre', 'Unit of lens power, 1/f with f in metres.'],
    ],
    math: [
      [r`\frac1{d_o}+\frac1{d_i}=\frac1f`, 'Thin-lens and mirror equation.'],
      [r`\frac1f=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right)`, 'Lensmaker’s equation.'],
    ],
    example: {
      title: 'A shaving mirror',
      q: r`A concave mirror has $R=40$ cm. Where is the image of a face 10 cm away, and what is the magnification?`,
      a: r`$f=20$ cm, so $1/d_i=1/20-1/10=-1/20$: $d_i=-20$ cm (virtual, behind the mirror) and $m=-d_i/d_o=+2$, upright and twice as large.`,
    },
    pitfall: ['“A converging lens always forms a real image.”', 'An object inside the focal length gives a virtual, upright image; that is how a magnifying glass works.'],
    extension: ['Aberrations', 'Real spherical surfaces focus edge rays and different colours at slightly different points; lens designers combine elements to cancel these errors.'],
    checks: [
      { p: 'An object is 30 cm from a lens with f = 10 cm. Where is the image, in cm?', hint: r`$1/d_i=1/10-1/30$.`, num: 15, tol: 0.01, why: '1/d_i = 2/30, so d_i = 15 cm.' },
      { p: 'What is the magnification of that image?', hint: r`$m=-d_i/d_o$.`, num: -0.5, tol: 0.001, why: '−15/30 = −0.5: inverted and half size.' },
    ],
    qs: [
      nq('application', 'A symmetric glass lens (n = 1.5) has R₁ = 20 cm and R₂ = −20 cm. What is its focal length in cm?', 20, 0.01, r`$1/f=0.5\,(1/20+1/20)=1/20$.`, 'Lensmaker’s equation'),
      nq('application', 'A face is 10 cm from a concave mirror with R = 40 cm. What is the magnification?', 2, 0.001, r`$d_i=-20$ cm, so $m=+2$.`, 'Mirror equation'),
      nq('application', 'What is the power in dioptres of a lens with f = 25 cm?', 4, 0.001, r`$1/0.25$ m $=4$ D.`, 'Lens power'),
      mc('concept', 'Why does a negative image distance mean a virtual image?', [
        ['The rays only appear to come from a point on the object’s side; they never meet there', 'Correct.'],
        ['The image is upside down', 'Orientation is the sign of m.'],
        ['The lens is diverging', 'Converging lenses can also give virtual images.'],
        ['The image is smaller', 'Size is |m|.'],
      ], 'Real images form where rays actually converge.', 'Real and virtual images'),
      mc('transfer', 'You want a real image the same size as the object from a converging lens with f = 15 cm. Where do you place the object?', [
        ['30 cm from the lens', 'Correct.'],
        ['15 cm from the lens', 'At f the image goes to infinity.'],
        ['7.5 cm from the lens', 'That gives a virtual image.'],
        ['Anywhere beyond 15 cm', 'Only 2f gives |m| = 1.'],
      ], 'd_o = d_i = 2f gives m = −1.', 'Imaging cases'),
      mc('interpretation', 'Two thin lenses of +2 D and +3 D touch. What does the combination act like?', [
        ['A single +5 D lens with f = 20 cm', 'Correct.'],
        ['A +6 D lens', 'Powers add, they do not multiply.'],
        ['A +1 D lens', 'They do not subtract.'],
        ['Two separate images', 'In contact they act as one lens.'],
      ], 'Powers of thin lenses in contact add.', 'Lens power'),
    ],
  },
  {
    id: 'opt-u1-1-3',
    title: 'Optical Instruments',
    core: r`The relaxed eye focuses comfortably no closer than its **near point**, conventionally 25 cm. Instruments increase the angle an object subtends.

**Magnifier.** A converging lens with the object at its focal point gives angular magnification
$$M=\frac{25\text{ cm}}{f}:$$
a 5 cm lens magnifies 5 times.

**Microscope.** An objective of focal length $f_o$ forms a real image a tube length $L$ beyond its focal point; the eyepiece views it as a magnifier:
$$M=-\frac{L}{f_o}\cdot\frac{25\text{ cm}}{f_e}.$$
With $f_o=0.4$ cm, $f_e=2.5$ cm and $L=16$ cm, $M=-400$.

**Telescope.** A refracting telescope places the objective’s focus at the eyepiece’s focus. Its angular magnification and length are
$$M=-\frac{f_o}{f_e},\qquad \ell=f_o+f_e.$$
With $f_o=100$ cm and $f_e=2.5$ cm, $|M|=40$ in a tube 102.5 cm long. The objective’s diameter sets how much light is collected and the finest detail that can be resolved, not the magnification.

**Correcting the eye.** A farsighted eye with near point 100 cm needs a lens that images an object at 25 cm to a virtual image at 100 cm: $P=1/0.25-1/1.00=3$ D.`,
    terms: [
      ['Near point', 'The closest distance at which the eye can focus, taken as 25 cm.'],
      ['Angular magnification', 'The ratio of the angle subtended with the instrument to that without it.'],
      ['Objective', 'The lens nearest the object, which forms the first image.'],
      ['Eyepiece', 'The lens used as a magnifier to view the objective’s image.'],
      ['Tube length', 'The distance between the objective’s focal point and its image in a microscope.'],
    ],
    math: [
      [r`M_{\text{mic}}=-\frac{L}{f_o}\frac{25\text{ cm}}{f_e}`, 'Microscope magnification.'],
      [r`M_{\text{tel}}=-\frac{f_o}{f_e}`, 'Telescope magnification.'],
    ],
    example: {
      title: 'Reading glasses',
      q: r`A person’s near point is 100 cm. What lens power lets them read at 25 cm?`,
      a: r`The lens must form a virtual image at $-100$ cm of an object at 25 cm: $P=1/0.25+1/(-1.00)=3$ D.`,
    },
    pitfall: ['“A bigger objective lens gives a telescope more magnification.”', 'Magnification is f_o/f_e. A larger diameter gathers more light and resolves finer detail.'],
    extension: ['Reflecting telescopes', 'Large telescopes use mirrors, which have no chromatic aberration and can be supported from behind.'],
    checks: [
      { p: 'What is the angular magnification of a magnifier with f = 5 cm?', hint: r`$M=25/f$.`, num: 5, tol: 0.001, why: '25/5 = 5.' },
      { p: 'A telescope has f_o = 100 cm and f_e = 2.5 cm. What is |M|?', hint: r`$f_o/f_e$.`, num: 40, tol: 0.001, why: '100/2.5 = 40.' },
    ],
    qs: [
      nq('application', 'A microscope has f_o = 0.4 cm, f_e = 2.5 cm and L = 16 cm. What is |M|?', 400, 0.5, r`$(16/0.4)(25/2.5)=400$.`, 'Microscope'),
      nq('application', 'How long in cm is a telescope with f_o = 100 cm and f_e = 2.5 cm?', 102.5, 0.01, r`$f_o+f_e=102.5$ cm.`, 'Telescope'),
      nq('application', 'A near point is 100 cm. What lens power in dioptres lets the person read at 25 cm?', 3, 0.001, r`$1/0.25-1/1.00=3$ D.`, 'Correcting vision'),
      mc('concept', 'Why does a telescope’s eyepiece need a short focal length for high magnification?', [
        ['The magnification is f_o/f_e, so a smaller f_e gives a larger ratio', 'Correct.'],
        ['Short lenses gather more light', 'Light gathering depends on the objective’s area.'],
        ['It brings the eye closer to the stars', 'Distances to stars are unchanged.'],
        ['It removes aberrations', 'Aberrations depend on design, not just f_e.'],
      ], 'Angular magnification of a telescope is f_o/f_e.', 'Telescope'),
      mc('transfer', 'You need a 200× microscope with L = 16 cm and a 2.5 cm eyepiece. What objective focal length do you need?', [
        ['0.8 cm', 'Correct.'],
        ['0.4 cm', 'That gives 400×.'],
        ['1.6 cm', 'That gives 100×.'],
        ['8 cm', 'That gives 20×.'],
      ], '200 = (16/f_o)(10), so f_o = 0.8 cm.', 'Microscope'),
      mc('interpretation', 'Two telescopes have the same eyepiece and objective focal length, but one objective is twice as wide. What differs?', [
        ['The wider one collects four times the light and resolves finer detail', 'Correct.'],
        ['The wider one magnifies twice as much', 'Magnification is f_o/f_e.'],
        ['They are identical in every respect', 'Aperture matters for brightness and resolution.'],
        ['The wider one has a longer tube', 'Length is f_o + f_e.'],
      ], 'Collected light scales with area; resolution with diameter.', 'Aperture'),
    ],
  },
  {
    id: 'opt-u2-2-1',
    title: 'Light as an Electromagnetic Wave',
    core: r`Light is a transverse electromagnetic wave. In a plane wave the electric and magnetic fields are perpendicular to each other and to the direction of travel, with
$$E_0=cB_0 .$$

**Intensity.** The time-averaged power per unit area (irradiance) is
$$I=\tfrac12c\varepsilon_0E_0^2 .$$
Sunlight at about 1000 W/m² has $E_0\approx868$ V/m and $B_0\approx2.9$ μT.

**Momentum.** Light carries momentum: absorbed light exerts a radiation pressure $I/c$ (twice that if reflected). Sunlight presses on an absorbing surface with only about 3.3 μPa.

**In matter.** In a medium of index $n$ the frequency is unchanged, but the speed falls to $c/n$ and the wavelength shrinks to $\lambda_0/n$: 600 nm light has a wavelength of 400 nm in glass with $n=1.5$. The frequency of 500 nm light is $c/\lambda\approx6.0\times10^{14}$ Hz.

**Phase and group velocity.** A single frequency travels at the phase velocity $c/n$. A pulse travels at the group velocity $c/n_g$, with $n_g=n-\lambda\,dn/d\lambda$; in glass $n_g$ is larger than $n$ because $n$ falls with wavelength.`,
    terms: [
      ['Plane wave', 'A wave whose fields are uniform across planes perpendicular to its direction.'],
      ['Irradiance', 'Time-averaged power per unit area, I = ½cε₀E₀².'],
      ['Radiation pressure', 'Force per area from light’s momentum, I/c when absorbed.'],
      ['Phase velocity', 'Speed of a single-frequency wave crest, c/n.'],
      ['Group velocity', 'Speed of a pulse envelope, c/n_g.'],
    ],
    math: [
      [r`I=\tfrac12c\varepsilon_0E_0^2,\quad E_0=cB_0`, 'Intensity and field amplitudes.'],
      [r`\lambda=\lambda_0/n,\quad v=c/n`, 'Wavelength and speed in a medium.'],
    ],
    example: {
      title: 'The field of sunlight',
      q: r`What is the amplitude of the electric field in sunlight of intensity 1000 W/m²?`,
      a: r`$E_0=\sqrt{2I/(c\varepsilon_0)}=\sqrt{2000/(2.998\times10^8\times8.854\times10^{-12})}\approx868$ V/m.`,
    },
    pitfall: ['“Light changes colour when it enters water because its frequency changes.”', 'Frequency is fixed by the source; only speed and wavelength change. Colour perception follows frequency.'],
    extension: ['Solar sails', 'A perfectly reflecting sail facing the Sun near Earth (1361 W/m²) feels about 9 μN per square metre: tiny, but over months enough to change a spacecraft’s orbit.'],
    checks: [
      { p: 'What is E₀ in V/m for light of intensity 1000 W/m²? Nearest whole number.', hint: r`$E_0=\sqrt{2I/(c\varepsilon_0)}$.`, num: 868, tol: 1, why: '√753.4 ≈ 868 V/m.' },
      { p: 'What is the wavelength in nm of 600 nm light inside glass with n = 1.5?', hint: r`$\lambda_0/n$.`, num: 400, tol: 0.01, why: '600/1.5 = 400 nm.' },
    ],
    qs: [
      nq('application', 'What is B₀ in μT when E₀ = 868 V/m? Three decimals.', 2.895, 0.001, r`$868/2.998\times10^8\approx2.895\times10^{-6}$ T.`, 'Field amplitudes'),
      nq('application', 'What is the frequency of 500 nm light in units of 10¹⁴ Hz? Three decimals.', 5.996, 0.001, r`$2.998\times10^8/5\times10^{-7}=5.996\times10^{14}$ Hz.`, 'Frequency'),
      nq('application', 'What radiation pressure in μPa does 1000 W/m² exert on a perfectly absorbing surface? Three decimals.', 3.336, 0.001, r`$I/c=1000/2.998\times10^8\approx3.336$ μPa.`, 'Radiation pressure'),
      mc('concept', 'Why does doubling E₀ quadruple the intensity?', [
        ['Intensity is proportional to the square of the field amplitude', 'Correct.'],
        ['The frequency doubles too', 'Frequency is unchanged.'],
        ['The wave travels twice as fast', 'Speed is c/n regardless of amplitude.'],
        ['Both E and B double, so their sum quadruples', 'Their energies add, each ∝ amplitude squared.'],
      ], 'I = ½cε₀E₀².', 'Intensity'),
      mc('transfer', 'A laser pulse enters glass. Which arrives later at the far side: a crest of one frequency, or the pulse’s peak?', [
        ['The pulse’s peak, because the group index exceeds the phase index in glass', 'Correct.'],
        ['The crest, because phase velocity is always slower', 'In normal dispersion the group is slower.'],
        ['They arrive together', 'Only without dispersion.'],
        ['Neither; light stops in glass', 'It slows but does not stop.'],
      ], 'n_g = n − λ dn/dλ > n when n falls with λ.', 'Group velocity'),
      mc('interpretation', 'A light sail reflects all incident light. How does its push compare with an absorbing sail?', [
        ['Twice as large', 'Correct.'],
        ['The same', 'Reflection reverses the momentum.'],
        ['Half as large', 'Reflection increases the momentum change.'],
        ['Zero', 'Reflected light still transfers momentum.'],
      ], 'Reflection changes the photon momentum by 2p.', 'Radiation pressure'),
    ],
  },
  {
    id: 'opt-u2-2-2',
    title: 'Superposition, Phasors and Coherence',
    core: r`Fields add. Two waves of the same frequency with amplitudes $E_1$, $E_2$ and phase difference $\varphi$ combine to amplitude
$$E^2=E_1^2+E_2^2+2E_1E_2\cos\varphi,$$
which is the law of cosines for **phasors**: arrows of length $E_i$ at angle $\varphi$. For equal amplitudes the intensity is
$$I=4I_0\cos^2(\varphi/2),$$
ranging from $4I_0$ (in phase) through $2I_0$ ($\varphi=90°$) to 0 (out of phase). At $\varphi=60°$, $I=3I_0$. Amplitudes 3 and 4 at 90° give 5.

**Energy is conserved.** Bright fringes at $4I_0$ are balanced by dark ones; averaged over position the intensity is $2I_0$.

**Coherence.** Interference needs a fixed phase relation. Real sources have a spread of wavelengths $\Delta\lambda$, and their phase wanders after a **coherence length**
$$\ell_c\approx\frac{\lambda^2}{\Delta\lambda}.$$
- a single-mode laser (633 nm, $\Delta\lambda\sim10^{-6}$ nm): hundreds of metres;
- a sodium lamp line (589 nm, 0.02 nm): about 17 mm;
- an LED (550 nm, 30 nm): about 10 μm;
- sunlight: about 1 μm.

Path differences longer than $\ell_c$ wash interference out; that is why thin soap films show colours but thick windows do not.`,
    terms: [
      ['Superposition', 'Fields of overlapping waves add as vectors.'],
      ['Phasor', 'An arrow whose length is the amplitude and whose angle is the phase.'],
      ['Phase difference', 'The difference in phase between two waves at the same point.'],
      ['Coherence length', 'The path difference over which a source keeps a fixed phase, ≈ λ²/Δλ.'],
      ['Incoherent addition', 'Adding intensities, not fields, when phases are random.'],
    ],
    math: [
      [r`I=4I_0\cos^2(\varphi/2)`, 'Two equal coherent waves.'],
      [r`\ell_c\approx\lambda^2/\Delta\lambda`, 'Coherence length.'],
    ],
    example: {
      title: 'An LED in an interferometer',
      q: r`An LED emits at 550 nm with a spread of 30 nm. Over what path difference can it make fringes?`,
      a: r`$\ell_c\approx(550\text{ nm})^2/30\text{ nm}\approx10.1$ μm: only for nearly equal paths.`,
    },
    pitfall: ['“Two waves of intensity I₀ always add to 2I₀.”', 'Coherent waves add fields: the result ranges from 0 to 4I₀ depending on phase. Only on average, or for incoherent waves, is it 2I₀.'],
    extension: ['White-light interferometry', 'Because white light has a coherence length of about a micrometre, fringes appear only at almost exactly equal paths, which makes them a precise depth marker in surface profilers.'],
    checks: [
      { p: 'Two equal coherent waves meet with φ = 60°. What is I/I₀?', hint: r`$4\cos^2(30°)$.`, num: 3, tol: 0.001, why: '4 × 0.75 = 3.' },
      { p: 'What is the coherence length in mm for λ = 600 nm and Δλ = 0.1 nm?', hint: r`$\lambda^2/\Delta\lambda$.`, num: 3.6, tol: 0.01, why: '(600 nm)²/0.1 nm = 3.6 × 10⁶ nm = 3.6 mm.' },
    ],
    qs: [
      nq('application', 'Waves of amplitude 3 and 4 (same frequency) meet 90° out of phase. What is the resultant amplitude?', 5, 0.001, r`$\sqrt{9+16}=5$.`, 'Phasors'),
      nq('application', 'Two equal coherent waves meet with φ = 90°. What is I/I₀?', 2, 0.001, r`$4\cos^2 45°=2$.`, 'Two-wave intensity'),
      nq('application', 'What is the coherence length in μm of an LED with λ = 550 nm and Δλ = 30 nm? Two decimals.', 10.08, 0.01, r`$550^2/30\approx10\,083$ nm.`, 'Coherence length'),
      mc('concept', 'Why do two separate light bulbs not produce visible interference fringes?', [
        ['Their relative phase changes randomly far faster than we can observe', 'Correct.'],
        ['Bulbs emit only one polarisation', 'They emit unpolarised light.'],
        ['Light from different sources cannot overlap', 'It overlaps freely.'],
        ['Their intensities are too low', 'Intensity is not the issue.'],
      ], 'A stable pattern needs a fixed phase relation.', 'Coherence'),
      mc('transfer', 'A Michelson interferometer shows fringes with a laser but none with a lamp when one arm is 5 cm longer. What would restore fringes with the lamp?', [
        ['Equalising the arm lengths to within the lamp’s coherence length', 'Correct.'],
        ['Making the lamp brighter', 'Brightness does not restore coherence.'],
        ['Using a larger detector', 'The phase relation is lost.'],
        ['Lengthening the arm further', 'That makes it worse.'],
      ], 'Path differences beyond ℓ_c wash out fringes.', 'Coherence length'),
      mc('interpretation', 'In a two-wave pattern the bright fringes reach 4I₀. What happens to energy conservation?', [
        ['Dark fringes compensate, so the average stays 2I₀', 'Correct.'],
        ['Energy is created at the bright fringes', 'Energy is redistributed, not created.'],
        ['The sources must emit more power', 'Their power is unchanged.'],
        ['Conservation fails for light', 'It holds.'],
      ], 'The average of cos² is ½.', 'Superposition'),
    ],
  },
  {
    id: 'opt-u3-3-1',
    title: 'Two-Slit Interference',
    core: r`In Young’s experiment light from two slits a distance $d$ apart reaches a screen at distance $L\gg d$. The path difference at angle $\theta$ is $d\sin\theta$, so
$$d\sin\theta=m\lambda\ \text{(bright)},\qquad d\sin\theta=(m+\tfrac12)\lambda\ \text{(dark)}.$$

**Fringe positions.** For small angles the bright fringes sit at $y_m=m\lambda L/d$, equally spaced by
$$\Delta y=\frac{\lambda L}{d}.$$
With $\lambda=600$ nm, $d=0.2$ mm and $L=1$ m the spacing is 3 mm. Measuring a 2.5 mm spacing with $d=0.25$ mm and $L=1$ m gives $\lambda=625$ nm.

**Intensity.** Ignoring the finite slit width,
$$I=I_{\max}\cos^2\left(\frac{\pi d\sin\theta}{\lambda}\right),$$
so a quarter of the way between bright fringes the intensity is half the maximum.

**Limits.** Since $\sin\theta\le1$, the highest order is the largest $m\le d/\lambda$: with $d=2$ μm and 600 nm light, $m=3$.

**What changes the spacing.** Longer wavelength or a farther screen spreads the fringes; wider slit separation or immersing the apparatus in water (which shortens the wavelength) squeezes them.`,
    terms: [
      ['Path difference', 'The difference in distance travelled by two waves to a point.'],
      ['Bright fringe', 'A maximum where the path difference is a whole number of wavelengths.'],
      ['Dark fringe', 'A minimum where the path difference is an odd number of half wavelengths.'],
      ['Order', 'The integer m labelling a fringe.'],
      ['Fringe spacing', 'λL/d, the distance between adjacent bright fringes.'],
    ],
    math: [
      [r`d\sin\theta=m\lambda`, 'Bright fringes.'],
      [r`\Delta y=\lambda L/d`, 'Small-angle fringe spacing.'],
    ],
    example: {
      title: 'Measuring a wavelength',
      q: r`Slits 0.25 mm apart give fringes 2.5 mm apart on a screen 1.0 m away. What is the wavelength?`,
      a: r`$\lambda=\Delta y\,d/L=2.5\times10^{-3}\times2.5\times10^{-4}/1.0=6.25\times10^{-7}$ m $=625$ nm.`,
    },
    pitfall: ['“Moving the slits closer together makes the fringes closer together.”', 'Δy = λL/d: a smaller d spreads the fringes out.'],
    extension: ['Single photons', 'Sent one at a time, photons still build up the fringe pattern, each arriving at a single point with probability following cos².'],
    checks: [
      { p: 'What is the fringe spacing in mm for λ = 600 nm, d = 0.2 mm and L = 1 m?', hint: r`$\lambda L/d$.`, num: 3, tol: 0.001, why: '6 × 10⁻⁷ / 2 × 10⁻⁴ = 3 × 10⁻³ m.' },
      { p: 'At what angle in degrees is the second bright fringe for λ = 500 nm and d = 10 μm? Two decimals.', hint: r`$\sin\theta=2\lambda/d$.`, num: 5.74, tol: 0.01, why: 'arcsin(0.1) ≈ 5.74°.' },
    ],
    qs: [
      nq('application', 'Fringes are 2.5 mm apart with d = 0.25 mm and L = 1.0 m. What is λ in nm?', 625, 0.5, r`$\lambda=\Delta y\,d/L=625$ nm.`, 'Fringe spacing'),
      nq('application', 'What is the highest bright-fringe order for d = 2 μm and λ = 600 nm?', 3, 0, r`$m\le d/\lambda=3.33$, so 3.`, 'Highest order'),
      nq('application', 'Bright fringes are 3 mm apart. What is I/I_max at 0.75 mm from a bright fringe? Three decimals.', 0.5, 0.001, r`$\cos^2(\pi\times0.25)=0.5$.`, 'Fringe intensity'),
      mc('concept', 'Why are two-slit fringes equally spaced on a distant screen?', [
        ['For small angles the path difference grows linearly with position y', 'Correct.'],
        ['The slits emit at equal intervals', 'They emit continuously.'],
        ['Diffraction spreads light evenly', 'Even spacing comes from the linear path difference.'],
        ['The screen is curved', 'A flat screen is assumed.'],
      ], 'd sin θ ≈ d y/L.', 'Fringe spacing'),
      mc('transfer', 'The whole apparatus is immersed in water (n = 1.33). What happens to the fringe spacing?', [
        ['It shrinks by a factor 1.33', 'Correct.'],
        ['It grows by 1.33', 'The wavelength shrinks.'],
        ['It does not change', 'The wavelength in water is λ/n.'],
        ['The fringes vanish', 'Interference still occurs.'],
      ], 'Δy = (λ/n)L/d.', 'Medium'),
      mc('interpretation', 'Blue light gives fringes 2.4 mm apart and red light 3.2 mm apart in the same apparatus. What is the ratio of their wavelengths?', [
        ['λ_red/λ_blue = 4/3', 'Correct.'],
        ['3/4', 'Red has the longer wavelength.'],
        ['16/9', 'Spacing is linear in λ.'],
        ['1, because the slits are the same', 'Spacing depends on λ.'],
      ], 'Δy ∝ λ.', 'Fringe spacing'),
    ],
  },
  {
    id: 'opt-u3-3-2',
    title: 'Thin Films',
    core: r`Light reflected from the top and bottom of a thin film of thickness $t$ and index $n$ interferes. At near-normal incidence the extra path is $2nt$.

**Phase shifts.** Reflection from a medium of higher index adds a half-wave (π) phase shift; reflection from a lower index adds none. Count the shifts:
- **one** π shift (soap film in air, oil on water): bright reflection when $2nt=(m+\tfrac12)\lambda$, dark when $2nt=m\lambda$;
- **zero or two** shifts (a coating between air and glass with $n_{\text{air}}<n<n_{\text{glass}}$): bright when $2nt=m\lambda$, dark when $2nt=(m+\tfrac12)\lambda$.

**Examples.**
- A soap film ($n=1.33$) 100 nm thick reflects most strongly at $4nt=532$ nm.
- The thinnest soap film dark in reflection at 600 nm (apart from $t\to0$) is $t=\lambda/(2n)\approx226$ nm.
- Oil ($n=1.45$) 300 nm thick on water reflects $580$ nm most strongly: $2nt=870$ nm $=(1+\tfrac12)\lambda$.
- An **anti-reflection coating** of MgF₂ ($n=1.38$) cancels reflection at 550 nm when it is a quarter wave thick: $t=\lambda/(4n)\approx99.6$ nm.

**Very thin films.** As $t\to0$ a soap film turns black in reflection, because the single π shift makes the two reflections cancel.

**Wedges.** Between two plates meeting at a small angle θ, fringes appear every $\lambda/(2\theta)$ along the wedge.`,
    terms: [
      ['Thin film', 'A layer thin enough that reflections from its two faces stay coherent.'],
      ['Phase shift on reflection', 'A half-wave shift when light reflects from a higher-index medium.'],
      ['Anti-reflection coating', 'A quarter-wave layer that cancels reflection at a design wavelength.'],
      ['Optical path length', 'n times the geometric path.'],
      ['Air wedge', 'A thin wedge of air between two plates that produces equally spaced fringes.'],
    ],
    math: [
      [r`2nt=(m+\tfrac12)\lambda`, 'Bright reflection with one phase shift.'],
      [r`t=\lambda/(4n)`, 'Quarter-wave anti-reflection coating.'],
    ],
    example: {
      title: 'An oil slick',
      q: r`Oil ($n=1.45$) 300 nm thick floats on water ($n=1.33$). Which visible wavelength reflects most strongly?`,
      a: r`Only the top surface gives a π shift, so bright needs $2nt=(m+\tfrac12)\lambda$: $\lambda=870/(m+\tfrac12)$ nm $=1740, 580, 348,\dots$ The visible one is 580 nm (yellow).`,
    },
    pitfall: ['“Thicker films always show more colour.”', 'Beyond the coherence length of the light (about a micrometre for sunlight) the colours wash out, which is why windows look colourless.'],
    extension: ['Multilayer mirrors', 'Stacks of alternating quarter-wave layers can reflect over 99.9 % at a chosen wavelength, the basis of laser mirrors and dichroic filters.'],
    checks: [
      { p: 'What thickness in nm should an MgF₂ coating (n = 1.38) have to cancel reflection at 550 nm? One decimal.', hint: r`$t=\lambda/(4n)$.`, num: 99.6, tol: 0.1, why: '550/5.52 ≈ 99.6 nm.' },
      { p: 'A soap film (n = 1.33) is 100 nm thick. Which wavelength in nm does it reflect most strongly?', hint: r`One π shift: $\lambda=4nt$ for $m=0$.`, num: 532, tol: 0.5, why: '4 × 1.33 × 100 = 532 nm.' },
    ],
    qs: [
      nq('application', 'What is the thinnest non-zero soap-film thickness in nm (n = 1.33) that looks dark in reflection at 600 nm? One decimal.', 225.6, 0.1, r`$2nt=\lambda$: $t=600/2.66\approx225.6$ nm.`, 'Dark reflection'),
      nq('application', 'Oil (n = 1.45) 300 nm thick on water (n = 1.33): which visible wavelength in nm reflects most strongly?', 580, 0.5, r`$870/(1+\tfrac12)=580$ nm.`, 'Phase shifts'),
      nq('application', 'An air wedge rises 0.05 mm over 10 cm. What is the fringe spacing in mm at 600 nm? Three decimals.', 0.6, 0.001, r`$\theta=5\times10^{-4}$, spacing $\lambda/(2\theta)=0.6$ mm.`, 'Air wedge'),
      mc('concept', 'Why does a soap film turn black just before it bursts?', [
        ['With t → 0 the single π shift makes the two reflections cancel', 'Correct.'],
        ['The soap absorbs all light', 'Soap films are transparent.'],
        ['The film becomes opaque', 'It becomes thinner, not opaque.'],
        ['Light passes through without reflecting at either face', 'Both faces still reflect.'],
      ], 'Path difference 0 plus a half-wave shift gives destructive interference.', 'Phase shifts'),
      mc('transfer', 'A coating has n = 1.8 on glass with n = 1.5. Compared with MgF₂ (n = 1.38), what changes in the reflection condition?', [
        ['Only the top surface now gives a π shift, so a quarter-wave layer enhances reflection', 'Correct.'],
        ['Nothing changes', 'The bottom reflection is now from lower index.'],
        ['Both surfaces now give no shift', 'The top one still gives a shift.'],
        ['The coating stops interfering', 'It still interferes.'],
      ], 'Count shifts: air→1.8 yes, 1.8→1.5 no.', 'Coatings'),
      mc('interpretation', 'A lens coating looks faintly purple in reflection. What does that suggest?', [
        ['It cancels the middle (green) of the spectrum best, leaving some red and blue', 'Correct.'],
        ['It absorbs green light', 'Coatings work by interference.'],
        ['It is defective', 'This is the expected look.'],
        ['It reflects only purple light', 'It reflects a little red and blue.'],
      ], 'A quarter-wave coating is exact at one wavelength.', 'Anti-reflection'),
    ],
  },
  {
    id: 'opt-u3-3-3',
    title: 'Interferometers',
    core: r`**Michelson interferometer.** A beam splitter sends light down two arms to mirrors and recombines it. Moving one mirror by $\Delta d$ changes the path by $2\Delta d$, so the number of fringes that pass is
$$N=\frac{2\Delta d}{\lambda}.$$
Moving a mirror 0.1 mm with a 632.8 nm laser passes 316 fringes; counting 1000 fringes over 0.29 mm reveals $\lambda=580$ nm. A gas cell of length $L$ in one arm adds $2L(n-1)/\lambda$ fringes as it fills: air ($n-1=2.93\times10^{-4}$) in a 5 cm cell gives about 46.3.

**Fabry–Pérot interferometer.** Two parallel mirrors of reflectance $R$ a distance $L$ apart transmit only when the round trip holds a whole number of wavelengths, $2nL=m\lambda$. Adjacent transmission peaks are a **free spectral range**
$$\Delta\nu_{\text{FSR}}=\frac{c}{2nL}$$
apart: about 10.0 GHz for a 1.5 cm air gap. Their width is set by the **finesse**
$$\mathcal F=\frac{\pi\sqrt R}{1-R},$$
about 61 for $R=0.95$; peaks are $\mathcal F$ times narrower than their spacing, so high reflectance gives sharp peaks.

**Uses.** Michelson interferometers measure displacements (and, in kilometre form, gravitational waves); Fabry–Pérot étalons resolve close spectral lines and form laser cavities.`,
    terms: [
      ['Michelson interferometer', 'A two-arm interferometer that compares path lengths.'],
      ['Fringe counting', 'Measuring a length change by counting passing fringes.'],
      ['Fabry–Pérot interferometer', 'Two parallel mirrors that transmit at resonant wavelengths.'],
      ['Free spectral range', 'Frequency spacing between adjacent Fabry–Pérot peaks, c/(2nL).'],
      ['Finesse', 'Ratio of peak spacing to peak width, π√R/(1 − R).'],
    ],
    math: [
      [r`N=2\Delta d/\lambda`, 'Michelson fringe count.'],
      [r`\Delta\nu_{\text{FSR}}=\frac c{2nL},\quad\mathcal F=\frac{\pi\sqrt R}{1-R}`, 'Fabry–Pérot spacing and finesse.'],
    ],
    example: {
      title: 'Measuring the index of air',
      q: r`A 5.0 cm cell in one arm of a Michelson interferometer (632.8 nm) is filled with air, $n-1=2.93\times10^{-4}$. How many fringes pass?`,
      a: r`$N=2L(n-1)/\lambda=2\times0.05\times2.93\times10^{-4}/6.328\times10^{-7}\approx46.3$.`,
    },
    pitfall: ['“Moving a Michelson mirror by λ passes one fringe.”', 'The light goes there and back, so a move of λ/2 passes one fringe.'],
    extension: ['LIGO', 'Gravitational-wave detectors are Michelson interferometers with 4 km arms folded by Fabry–Pérot cavities, sensitive to length changes far smaller than a proton.'],
    checks: [
      { p: 'A Michelson mirror moves 0.1 mm with a 632.8 nm laser. How many whole fringes pass?', hint: r`$\lfloor2\Delta d/\lambda\rfloor$.`, num: 316, tol: 0, why: '2 × 10⁻⁴/6.328 × 10⁻⁷ ≈ 316.06.' },
      { p: 'What is the free spectral range in GHz of a 1.5 cm air-gap Fabry–Pérot? Three decimals.', hint: r`$c/(2L)$.`, num: 9.993, tol: 0.001, why: '2.998 × 10⁸/0.03 ≈ 9.993 × 10⁹ Hz.' },
    ],
    qs: [
      nq('application', '1000 fringes pass as a Michelson mirror moves 0.29 mm. What is λ in nm?', 580, 0.5, r`$\lambda=2\Delta d/N=580$ nm.`, 'Fringe counting'),
      nq('application', 'What is the finesse of a Fabry–Pérot with R = 0.95? One decimal.', 61.2, 0.1, r`$\pi\sqrt{0.95}/0.05\approx61.2$.`, 'Finesse'),
      nq('application', 'A 5 cm cell fills with air (n − 1 = 2.93 × 10⁻⁴) in a Michelson at 632.8 nm. How many fringes pass? One decimal.', 46.3, 0.1, r`$2L(n-1)/\lambda\approx46.3$.`, 'Index measurement'),
      mc('concept', 'Why does a Fabry–Pérot with more reflective mirrors give narrower transmission peaks?', [
        ['Light makes more round trips, so only wavelengths very close to resonance add up constructively', 'Correct.'],
        ['Reflective mirrors absorb the off-resonant light', 'Off-resonant light is reflected, not absorbed.'],
        ['The free spectral range shrinks', 'FSR depends only on L.'],
        ['The mirrors move closer together', 'L is fixed.'],
      ], 'Finesse grows as R → 1.', 'Finesse'),
      mc('transfer', 'You need to separate two laser lines 2 GHz apart without the next order overlapping. Which étalon works?', [
        ['A 1.5 cm air gap (FSR ≈ 10 GHz) with finesse over about 5', 'Correct.'],
        ['A 15 cm gap (FSR ≈ 1 GHz)', 'Orders would overlap.'],
        ['Any étalon with R = 0.5', 'Finesse 4.4 gives 2.3 GHz peaks at 10 GHz FSR: too broad.'],
        ['A mirror alone', 'One mirror has no resonance.'],
      ], 'Need FSR > separation and FSR/F < separation.', 'Free spectral range'),
      mc('interpretation', 'A Michelson fringe count rises steadily while nothing visibly moves. What could explain it?', [
        ['The optical path in one arm is changing, for example by heating or a change in air pressure', 'Correct.'],
        ['The laser is getting brighter', 'Brightness does not move fringes.'],
        ['The detector is faulty', 'Steady counting suggests a real path change.'],
        ['Nothing; fringes always drift', 'Drift has a cause.'],
      ], 'Fringes track optical path, n times length.', 'Interferometry'),
    ],
  },
];

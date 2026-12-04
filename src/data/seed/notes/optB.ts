import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Optics & Photonics Units 4–7: diffraction, polarisation, lasers, fibres and
 * photonic devices. Constants: c = 2.998 × 10⁸ m/s, h = 6.626 × 10⁻³⁴ J s,
 * e = 1.602 × 10⁻¹⁹ C, hc ≈ 1240 eV nm, k = 8.617 × 10⁻⁵ eV/K.
 */
export const optB: NoteSpec[] = [
  {
    id: 'opt-u4-4-1',
    title: 'Single Slit and Circular Apertures',
    core: r`Light passing a single slit of width $a$ spreads. Pairing wavelets from the two halves of the slit shows that the far-field intensity has **minima** at
$$a\sin\theta=m\lambda,\quad m=\pm1,\pm2,\dots$$
and follows
$$I=I_0\left(\frac{\sin\beta}{\beta}\right)^2,\qquad\beta=\frac{\pi a\sin\theta}{\lambda}.$$
The central maximum is twice as wide as the others, with full width $2\lambda L/a$ on a screen at distance $L$: 24 mm for 600 nm light, a 0.1 mm slit and a 2 m screen. The first side maximum is only about 4.7 % as bright as the centre.

**Circular apertures.** A lens or pupil of diameter $D$ images a point as an **Airy disc** whose first dark ring is at
$$\theta_1=1.22\frac{\lambda}{D}.$$

**Rayleigh criterion.** Two points are just resolved when one’s central maximum falls on the other’s first minimum, at angular separation $1.22\lambda/D$.
- The eye ($D\approx5$ mm, 550 nm): about 134 μrad, so two car headlights 1.5 m apart merge beyond about 11 km.
- The Hubble Space Telescope ($D=2.4$ m, 500 nm): about 0.052 arcseconds.

Narrowing the slit or aperture widens the pattern; this is why the resolution of every instrument is limited by its aperture.`,
    terms: [
      ['Fraunhofer diffraction', 'Far-field diffraction, with the pattern depending only on angle.'],
      ['Central maximum', 'The bright centre of a diffraction pattern, between the first minima.'],
      ['Airy disc', 'The central bright spot of diffraction by a circular aperture.'],
      ['Rayleigh criterion', 'Two points are resolved when separated by 1.22λ/D.'],
      ['Diffraction limit', 'The finest angular detail an aperture can resolve.'],
    ],
    math: [
      [r`a\sin\theta=m\lambda`, 'Single-slit minima.'],
      [r`\theta_R=1.22\lambda/D`, 'Rayleigh criterion.'],
    ],
    example: {
      title: 'Headlights at night',
      q: r`Two headlights 1.5 m apart are viewed at 550 nm with a 5.0 mm pupil. Beyond what distance do they merge?`,
      a: r`$\theta_R=1.22\times550\times10^{-9}/5\times10^{-3}\approx1.34\times10^{-4}$ rad, so $L=1.5/1.34\times10^{-4}\approx11.2$ km.`,
    },
    pitfall: ['“A narrower slit gives a narrower bright band.”', 'The central maximum’s width is 2λL/a: narrowing the slit widens it.'],
    extension: ['Beating the limit', 'Super-resolution microscopy switches fluorescent molecules on a few at a time and locates each to far better than λ/D, sidestepping the Rayleigh limit.'],
    checks: [
      { p: 'What is the full width in mm of the central maximum for 600 nm light, a 0.1 mm slit and a 2 m screen?', hint: r`$2\lambda L/a$.`, num: 24, tol: 0.01, why: '2 × 6 × 10⁻⁷ × 2/10⁻⁴ = 0.024 m.' },
      { p: 'What is the Rayleigh angle in μrad for a 5 mm pupil at 550 nm? One decimal.', hint: r`$1.22\lambda/D$.`, num: 134.2, tol: 0.1, why: '1.22 × 5.5 × 10⁻⁷/5 × 10⁻³ = 1.342 × 10⁻⁴ rad.' },
    ],
    qs: [
      nq('application', 'What is the intensity of the first side maximum of a single slit relative to the centre? Four decimals.', 0.0472, 0.0001, r`At $\beta\approx1.4303\pi$ (where $\tan\beta=\beta$), $(\sin\beta/\beta)^2\approx0.0472$.`, 'Single-slit pattern'),
      nq('application', 'What is Hubble’s Rayleigh limit in arcseconds (D = 2.4 m, 500 nm)? Four decimals.', 0.0524, 0.0001, r`$2.542\times10^{-7}$ rad $\approx0.0524''$.`, 'Rayleigh criterion'),
      nq('application', 'Headlights 1.5 m apart, 5 mm pupil, 550 nm: beyond what distance in km do they merge? Two decimals.', 11.18, 0.01, r`$1.5/1.342\times10^{-4}\approx11\,177$ m.`, 'Resolution'),
      mc('concept', 'Why is the first single-slit minimum where a sin θ = λ?', [
        ['Each wavelet from the top half cancels one from the bottom half, half a wavelength out of step', 'Correct.'],
        ['The slit edges block light there', 'Edges do not block at that angle.'],
        ['Light cannot travel at that angle', 'Light reaches other angles nearby.'],
        ['The two edges interfere like two slits', 'All wavelets across the slit contribute.'],
      ], 'Pairing wavelets a/2 apart gives λ/2 path differences.', 'Single slit'),
      mc('transfer', 'A telescope designer doubles the mirror diameter. How does the smallest resolvable angle change?', [
        ['It halves', 'Correct.'],
        ['It doubles', 'Larger apertures resolve finer detail.'],
        ['It quarters', 'θ_R ∝ 1/D, not 1/D².'],
        ['It is unchanged', 'Diffraction depends on D.'],
      ], 'θ_R = 1.22λ/D.', 'Rayleigh criterion'),
      mc('interpretation', 'Stars seen through a small telescope look like tiny discs with rings, whatever their true size. Why?', [
        ['The rings are the Airy pattern of the telescope’s aperture, not the star', 'Correct.'],
        ['Stars really are surrounded by rings', 'The rings are instrumental.'],
        ['The atmosphere adds rings', 'Turbulence blurs; it does not make neat rings.'],
        ['The eyepiece is dirty', 'Rings appear with clean optics.'],
      ], 'A point source is imaged as an Airy disc.', 'Airy disc'),
    ],
  },
  {
    id: 'opt-u4-4-2',
    title: 'Diffraction Gratings',
    core: r`A **grating** has many slits a distance $d$ apart (often given as lines per millimetre, $d=1/N_{\text{mm}}$). All slits add in phase when
$$d\sin\theta=m\lambda,$$
the same condition as two slits, but with $N$ slits the bright orders become very narrow while everything in between is nearly dark.

**Angles and orders.** A 600 lines/mm grating ($d=1667$ nm) sends 500 nm light into first order at $\arcsin0.3\approx17.5°$, and allows orders up to $m=3$. A 1000 lines/mm grating diffracts 500 nm into first order at exactly 30°.

**Resolving power.** Two wavelengths are just resolved when
$$\frac{\lambda}{\Delta\lambda}\le mN,$$
where $N$ is the number of illuminated lines. The sodium doublet (589.0 and 589.6 nm) needs $\lambda/\Delta\lambda\approx982$: about 1000 lines in first order, or 500 in second.

**Dispersion.** Higher orders spread wavelengths further: in second order on a 600 lines/mm grating the sodium lines are about 0.058° apart.

Spectrometers, from school spectroscopes to astronomical instruments, use gratings because their resolution grows with their size.`,
    terms: [
      ['Diffraction grating', 'A surface with many equally spaced lines that diffracts light into sharp orders.'],
      ['Grating equation', 'd sin θ = mλ for the bright orders.'],
      ['Resolving power', 'λ/Δλ, the ability to separate close wavelengths, equal to mN.'],
      ['Angular dispersion', 'How fast the diffraction angle changes with wavelength.'],
      ['Spectrometer', 'An instrument that measures intensity against wavelength.'],
    ],
    math: [
      [r`d\sin\theta=m\lambda`, 'Grating equation.'],
      [r`\lambda/\Delta\lambda=mN`, 'Resolving power.'],
    ],
    example: {
      title: 'Splitting the sodium doublet',
      q: r`How many lines must a grating illuminate to resolve 589.0 and 589.6 nm in first order?`,
      a: r`$\lambda/\Delta\lambda=589.3/0.6\approx982.2$, so $N\ge983$ in first order (492 in second).`,
    },
    pitfall: ['“More lines per millimetre always means better resolution.”', 'Resolving power is mN, the number of illuminated lines times the order; line density sets the angles.'],
    extension: ['Blazed gratings', 'Tilting each groove like a tiny mirror sends most of the light into one chosen order instead of spreading it over all of them.'],
    checks: [
      { p: 'At what angle in degrees does a 600 lines/mm grating send 500 nm light in first order? Two decimals.', hint: r`$\sin\theta=\lambda/d$, $d=1/600$ mm.`, num: 17.46, tol: 0.01, why: 'arcsin(0.3) ≈ 17.46°.' },
      { p: 'What λ/Δλ is needed to resolve the sodium doublet (589.0 and 589.6 nm)? Nearest whole number.', hint: r`Mean wavelength over the gap.`, num: 982, tol: 1, why: '589.3/0.6 ≈ 982.' },
    ],
    qs: [
      nq('application', 'What is the highest order of 500 nm light from a 600 lines/mm grating?', 3, 0, r`$m\le d/\lambda=3.33$.`, 'Orders'),
      nq('application', 'A 1000 lines/mm grating diffracts a line into first order at 30°. What is λ in nm?', 500, 0.5, r`$\lambda=d\sin30°=1000\times0.5$ nm.`, 'Grating equation'),
      nq('application', 'How many degrees apart are 589.0 and 589.6 nm in second order on a 600 lines/mm grating? Three decimals.', 0.058, 0.001, r`$\arcsin(2\times589.6/1666.7)-\arcsin(2\times589.0/1666.7)\approx0.058°$.`, 'Dispersion'),
      mc('concept', 'Why are a grating’s bright orders much sharper than two-slit fringes?', [
        ['With N slits, a small angle change puts the outermost slits far out of step, cancelling the sum', 'Correct.'],
        ['Gratings use brighter light', 'Brightness does not sharpen peaks.'],
        ['Each slit is narrower', 'Slit width sets the envelope, not the peak width.'],
        ['The orders are at different angles', 'Angles match the two-slit case.'],
      ], 'Peak width scales as 1/N.', 'Grating'),
      mc('transfer', 'Your grating illuminates 600 lines and cannot resolve two lines 0.5 nm apart near 600 nm in first order. What helps?', [
        ['Working in second order, or illuminating more lines', 'Correct.'],
        ['Moving the screen closer', 'Resolution is set by mN.'],
        ['Using a brighter lamp', 'Brightness does not separate lines.'],
        ['Narrowing the beam', 'That reduces N.'],
      ], 'Need mN ≥ 1200.', 'Resolving power'),
      mc('interpretation', 'In first order a white-light spectrum runs from violet nearest the centre to red farthest. Why?', [
        ['sin θ = λ/d grows with wavelength', 'Correct.'],
        ['Red light is brighter', 'Order positions depend on λ only.'],
        ['The grating absorbs violet', 'It diffracts all colours.'],
        ['Refraction bends violet more', 'Gratings diffract; prisms refract.'],
      ], 'Longer wavelength, larger angle; the reverse of a prism.', 'Grating equation'),
    ],
  },
  {
    id: 'opt-u5-5-1',
    title: 'Polarisers and Malus’s Law',
    core: r`The electric field of light points in a definite direction: its **polarisation**. Light from the Sun or a bulb is **unpolarised**, a random mix of directions.

**Polarisers.** An ideal polariser passes the field component along its axis. Unpolarised light emerges with half its intensity. Polarised light at angle θ to the axis emerges with
$$I=I_0\cos^2\theta\quad\text{(Malus’s law)}.$$
- At 30°, three quarters gets through; at 60°, a quarter; at 70°, about 11.7 %.
- Crossed polarisers (90°) block everything.
- Unpolarised 100 W/m² through a polariser and then an analyser at 30° gives 50 × 0.75 = 37.5 W/m².

**The middle polariser.** Crossed polarisers pass nothing, but a third polariser at 45° between them lets through $I_0/8$ of unpolarised light. Splitting the 90° turn into many small steps passes even more: ten steps of 9° transmit $(\cos^29°)^{10}\approx78\%$ of polarised light. In the limit of infinitely many steps nothing is lost.

**Where polarised light comes from.** Polarisers absorb one component (long-chain molecules in sheet polarisers), reflection at glancing angles favours one component (next topic), and scattering of sunlight in the sky partly polarises it at 90° from the Sun.`,
    terms: [
      ['Polarisation', 'The direction of light’s electric field.'],
      ['Unpolarised light', 'Light whose polarisation varies randomly.'],
      ['Polariser', 'A device that transmits one polarisation component.'],
      ['Malus’s law', 'I = I₀ cos²θ for polarised light through a polariser.'],
      ['Analyser', 'A second polariser used to test polarisation.'],
    ],
    math: [
      [r`I=I_0\cos^2\theta`, 'Malus’s law.'],
      [r`I=\tfrac12I_{\text{unpol}}`, 'Unpolarised light through one polariser.'],
    ],
    example: {
      title: 'Three polarisers',
      q: r`Unpolarised light passes polarisers at 0°, 45° and 90°. What fraction gets through?`,
      a: r`$\tfrac12\times\cos^245°\times\cos^245°=\tfrac12\times\tfrac12\times\tfrac12=\tfrac18$.`,
    },
    pitfall: ['“Adding a polariser can only reduce the light.”', 'A polariser at 45° between crossed ones turns zero transmission into one eighth, because it changes the polarisation the last one sees.'],
    extension: ['Liquid-crystal displays', 'Each pixel sits between crossed polarisers; a voltage changes how much the liquid crystal rotates the polarisation, and so how bright the pixel is.'],
    checks: [
      { p: 'Unpolarised 100 W/m² passes a polariser and then an analyser at 30°. What intensity in W/m² emerges?', hint: r`$\tfrac12\times100\times\cos^230°$.`, num: 37.5, tol: 0.01, why: '50 × 0.75 = 37.5 W/m².' },
      { p: 'At what angle in degrees does a polariser pass 25 % of polarised light?', hint: r`$\cos^2\theta=0.25$.`, num: 60, tol: 0.01, why: 'cos θ = 0.5, θ = 60°.' },
    ],
    qs: [
      nq('application', 'What fraction of unpolarised light passes polarisers at 0°, 45° and 90°? Three decimals.', 0.125, 0.001, r`$\tfrac12\cdot\tfrac12\cdot\tfrac12$.`, 'Three polarisers'),
      nq('application', 'Polarised light passes ten polarisers each turned 9° from the last. What fraction gets through? Four decimals.', 0.7805, 0.0001, r`$(\cos^29°)^{10}\approx0.7805$.`, 'Many polarisers'),
      nq('application', 'What fraction of polarised light passes a polariser at 70°? Four decimals.', 0.117, 0.0001, r`$\cos^270°\approx0.1170$.`, 'Malus’s law'),
      mc('concept', 'Why does a polariser pass exactly half of unpolarised light?', [
        ['The average of cos²θ over all directions is ½', 'Correct.'],
        ['It absorbs half of every wave', 'It passes the component along its axis.'],
        ['Unpolarised light has two beams', 'It is a random mix of directions.'],
        ['Polarisers are half transparent', 'An ideal one passes 100 % of aligned light.'],
      ], 'Average Malus’s law over θ.', 'Unpolarised light'),
      mc('transfer', 'Polarised sunglasses cut glare from a lake. How are their axes oriented?', [
        ['Vertically, to block the horizontally polarised reflection', 'Correct.'],
        ['Horizontally', 'That would pass the glare.'],
        ['At 45°', 'That passes half the glare.'],
        ['It does not matter', 'Orientation is the whole point.'],
      ], 'Reflection from water favours horizontal polarisation.', 'Glare'),
      mc('interpretation', 'Rotating an analyser in a beam, the intensity never drops below 40 % of its maximum. What does that tell you?', [
        ['The beam is only partly polarised', 'Correct.'],
        ['The beam is fully polarised', 'Then it would reach zero.'],
        ['The beam is unpolarised', 'Then it would not vary.'],
        ['The analyser is broken', 'Partial polarisation explains it.'],
      ], 'A partly polarised beam is a mix of polarised and unpolarised light.', 'Analyser'),
    ],
  },
  {
    id: 'opt-u5-5-2',
    title: 'Fresnel Equations and Brewster’s Angle',
    core: r`At an interface, Maxwell’s boundary conditions fix how much light reflects. The answer depends on polarisation: **s** (field perpendicular to the plane of incidence) or **p** (field in that plane). With $\theta_t$ from Snell’s law,
$$r_s=\frac{n_1\cos\theta_i-n_2\cos\theta_t}{n_1\cos\theta_i+n_2\cos\theta_t},\qquad r_p=\frac{n_2\cos\theta_i-n_1\cos\theta_t}{n_2\cos\theta_i+n_1\cos\theta_t},$$
and the reflectances are $R=r^2$.

**Normal incidence.** Both reduce to
$$R=\left(\frac{n_1-n_2}{n_1+n_2}\right)^2:$$
4 % for glass ($n=1.5$), 2 % for water, about 17 % for diamond. A pane of uncoated glass, with two surfaces, transmits about $0.96^2\approx92\%$.

**Brewster’s angle.** The p-reflectance vanishes at
$$\tan\theta_B=\frac{n_2}{n_1},$$
56.3° for air to glass and 53.1° for air to water. Light reflected at that angle is purely s-polarised, which is why glare from water and roads is horizontally polarised. At Brewster’s angle the reflected and refracted rays are perpendicular.

**Oblique s-reflection.** At 45° on glass, $R_s\approx9.2\%$, more than at normal incidence; s-reflectance rises steadily to 100 % at grazing incidence.

Brewster windows on laser tubes let p-polarised light pass without loss, so such lasers emit polarised light.`,
    terms: [
      ['Plane of incidence', 'The plane containing the incident ray and the surface normal.'],
      ['s-polarisation', 'Electric field perpendicular to the plane of incidence.'],
      ['p-polarisation', 'Electric field in the plane of incidence.'],
      ['Fresnel equations', 'Formulas for the reflected and transmitted amplitudes at an interface.'],
      ['Brewster’s angle', 'The angle at which p-polarised light is not reflected, tan θ_B = n₂/n₁.'],
    ],
    math: [
      [r`R_{\perp}=\left(\frac{n_1-n_2}{n_1+n_2}\right)^2`, 'Normal-incidence reflectance.'],
      [r`\tan\theta_B=n_2/n_1`, 'Brewster’s angle.'],
    ],
    example: {
      title: 'Glare at 45°',
      q: r`What fraction of s-polarised light reflects from glass ($n=1.5$) at 45°?`,
      a: r`$\theta_t=\arcsin(0.7071/1.5)\approx28.1°$; $r_s=(0.7071-1.5\times0.8819)/(0.7071+1.5\times0.8819)\approx-0.303$; $R_s\approx0.092$.`,
    },
    pitfall: ['“At Brewster’s angle no light is reflected.”', 'Only the p component vanishes; s-polarised light still reflects, which is why the reflection is polarised.'],
    extension: ['Fibre-optic connectors', 'A 4 % reflection at each glass–air gap wastes light and sends echoes back to the laser, so connectors are index-matched or angle-polished.'],
    checks: [
      { p: 'What is Brewster’s angle in degrees from air into glass (n = 1.5)? Two decimals.', hint: r`$\arctan1.5$.`, num: 56.31, tol: 0.01, why: 'arctan 1.5 ≈ 56.31°.' },
      { p: 'What is the normal-incidence reflectance of glass (n = 1.5) in air? Three decimals.', hint: r`$((1-1.5)/(1+1.5))^2$.`, num: 0.04, tol: 0.001, why: '(0.5/2.5)² = 0.04.' },
    ],
    qs: [
      nq('application', 'What is Brewster’s angle in degrees from air into water (n = 1.33)? Two decimals.', 53.06, 0.01, r`$\arctan1.33\approx53.06°$.`, 'Brewster’s angle'),
      nq('application', 'What is R_s at 45° from air onto glass (n = 1.5)? Four decimals.', 0.092, 0.0001, r`$r_s\approx-0.3033$, $R_s\approx0.0920$.`, 'Fresnel equations'),
      nq('application', 'What fraction passes both surfaces of an uncoated glass pane (n = 1.5) at normal incidence, ignoring multiple reflections? Four decimals.', 0.9216, 0.0001, r`$0.96^2=0.9216$.`, 'Transmission'),
      mc('concept', 'Why does p-polarised light not reflect at Brewster’s angle?', [
        ['The reflected ray would point along the dipoles’ oscillation in the second medium, a direction in which they do not radiate', 'Correct.'],
        ['The p component is absorbed', 'It is fully transmitted.'],
        ['The surface becomes transparent to all light', 's-light still reflects.'],
        ['Snell’s law fails there', 'Snell’s law holds.'],
      ], 'At θ_B the reflected and refracted rays are perpendicular.', 'Brewster’s angle'),
      mc('transfer', 'A gas-laser tube is closed by windows tilted at Brewster’s angle. What follows for its output?', [
        ['It is linearly polarised (p), because p-light circulates without reflection loss', 'Correct.'],
        ['It is unpolarised', 'The windows favour p.'],
        ['It is circularly polarised', 'Brewster windows do not create circular light.'],
        ['The laser cannot work', 'Brewster windows reduce loss.'],
      ], 's-light loses some intensity at each pass; p-light none.', 'Brewster windows'),
      mc('interpretation', 'Diamond reflects about 17 % at normal incidence, glass 4 %. What explains the difference?', [
        ['Diamond’s much higher index makes (n − 1)/(n + 1) larger', 'Correct.'],
        ['Diamond is metallic', 'It is a dielectric.'],
        ['Diamond is harder', 'Hardness does not set reflectance.'],
        ['Diamond is denser', 'Index, not density, enters.'],
      ], '((2.42 − 1)/3.42)² ≈ 0.17.', 'Normal incidence'),
    ],
  },
  {
    id: 'opt-u5-5-3',
    title: 'Birefringence and Wave Plates',
    core: r`In a **birefringent** crystal such as calcite or quartz, the refractive index depends on polarisation: light polarised along the **optic axis** sees $n_e$, light perpendicular to it sees $n_o$. After a thickness $d$ the two components are out of step by
$$\Delta\varphi=\frac{2\pi\,\Delta n\,d}{\lambda},\qquad\Delta n=|n_e-n_o| .$$

**Wave plates.**
- A **quarter-wave plate** ($\Delta\varphi=\pi/2$, $d=\lambda/(4\Delta n)$) turns linear light at 45° to its axes into **circular** light. In quartz ($\Delta n\approx0.0092$) at 633 nm that is about 17.2 μm.
- A **half-wave plate** ($\Delta\varphi=\pi$) reflects the polarisation direction about its axis: light at θ to the axis comes out at −θ, rotated by 2θ. A plate at 20° rotates the polarisation by 40°. Calcite ($\Delta n\approx0.172$) needs only about 1.71 μm at 589 nm.
- Retardances in between give **elliptical** light; three quarters of a wave gives circular light of the opposite handedness.

**Thick plates.** A 1 mm quartz plate holds about 14.5 waves of retardance at 633 nm: such multi-order plates work only near their design wavelength.

**Circular light through a polariser.** Circular light has equal components in every direction, so a polariser at any angle passes half of it.

**Uses.** Wave plates control polarisation in lasers and optical isolators; stress makes plastics birefringent, which shows up as colours between crossed polarisers.`,
    terms: [
      ['Birefringence', 'Dependence of refractive index on polarisation.'],
      ['Optic axis', 'The direction in a uniaxial crystal along which the index does not depend on polarisation.'],
      ['Retardance', 'The phase difference between the two polarisation components.'],
      ['Quarter-wave plate', 'A plate giving a π/2 retardance; converts linear to circular light.'],
      ['Half-wave plate', 'A plate giving a π retardance; rotates linear polarisation by twice its angle.'],
    ],
    math: [
      [r`\Delta\varphi=2\pi\Delta n\,d/\lambda`, 'Retardance.'],
      [r`d_{\lambda/4}=\frac{\lambda}{4\Delta n}`, 'Quarter-wave thickness.'],
    ],
    example: {
      title: 'A quartz quarter-wave plate',
      q: r`How thick must a zero-order quartz quarter-wave plate ($\Delta n=0.0092$) be for 633 nm?`,
      a: r`$d=\lambda/(4\Delta n)=633\times10^{-9}/0.0368\approx17.2$ μm.`,
    },
    pitfall: ['“A half-wave plate turns any polarisation by 90°.”', 'It rotates by twice the angle between the polarisation and the plate’s axis; only at 45° is that 90°.'],
    extension: ['Optical isolators', 'A polariser followed by a 45° Faraday rotator blocks light coming back, protecting lasers from their own reflections.'],
    checks: [
      { p: 'How thick in μm is a quartz (Δn = 0.0092) quarter-wave plate for 633 nm? Two decimals.', hint: r`$\lambda/(4\Delta n)$.`, num: 17.2, tol: 0.01, why: '633 nm/0.0368 ≈ 17.20 μm.' },
      { p: 'A half-wave plate’s axis is at 20° to the input polarisation. By how many degrees is the polarisation rotated?', hint: r`Twice the angle.`, num: 40, tol: 0.01, why: 'θ → −θ about the axis: a turn of 2 × 20° = 40°.' },
    ],
    qs: [
      nq('application', 'How thick in μm is a calcite (Δn = 0.172) half-wave plate at 589 nm? Three decimals.', 1.712, 0.001, r`$\lambda/(2\Delta n)=589/0.344$ nm $\approx1.712$ μm.`, 'Half-wave plate'),
      nq('application', 'How many waves of retardance does 1 mm of quartz (Δn = 0.0092) give at 633 nm? Two decimals.', 14.53, 0.01, r`$\Delta n\,d/\lambda=9.2\times10^{-6}/6.33\times10^{-7}\approx14.53$.`, 'Retardance'),
      nq('application', 'Light at 45° to a quarter-wave plate’s axes then meets a polariser parallel to the original polarisation. What fraction passes? Three decimals.', 0.5, 0.001, r`Circular light passes half through any polariser.`, 'Circular light'),
      mc('concept', 'Why does a quarter-wave plate make circular light only when the input is at 45° to its axes?', [
        ['Circular light needs equal amplitudes in the two components, a quarter wave apart', 'Correct.'],
        ['The plate only transmits light at 45°', 'It transmits all polarisations.'],
        ['45° is the Brewster angle', 'Brewster’s angle concerns reflection.'],
        ['Other angles give linear light', 'Other angles give elliptical light.'],
      ], 'At 45° the components are equal.', 'Quarter-wave plate'),
      mc('transfer', 'A laser’s polarisation is vertical but your experiment needs it at 30° from vertical. What do you use?', [
        ['A half-wave plate with its axis at 15° from vertical', 'Correct.'],
        ['A half-wave plate at 30°', 'That rotates by 60°.'],
        ['A quarter-wave plate at 30°', 'That makes elliptical light.'],
        ['A polariser at 30°', 'That works but throws away a quarter of the power.'],
      ], 'Half-wave plates rotate by twice their angle without loss.', 'Half-wave plate'),
      mc('interpretation', 'A plastic ruler between crossed polarisers shows coloured bands. What do they reveal?', [
        ['Stress-induced birefringence varying across the ruler', 'Correct.'],
        ['Dye in the plastic', 'Clear plastic shows them too.'],
        ['Thin-film interference', 'Crossed polarisers point to birefringence.'],
        ['Scratches on the surface', 'The bands follow internal stress.'],
      ], 'Retardance, and so the transmitted colour, varies with stress.', 'Photoelasticity'),
    ],
  },
  {
    id: 'opt-u6-6-1',
    title: 'Stimulated Emission and Population Inversion',
    core: r`An atom can **absorb** a photon of energy $E_2-E_1$, **spontaneously emit** one in a random direction, or be **stimulated** by a passing photon to emit an identical one: same frequency, direction, phase and polarisation. Stimulated emission is the amplifier inside every laser.

**Photon energy.** $E=hc/\lambda$, with $hc\approx1240$ eV nm. A helium–neon laser at 632.8 nm emits 1.96 eV photons; a 1 mW beam carries about $3.19\times10^{15}$ photons per second.

**Why thermal light cannot lase.** In equilibrium the upper level holds fewer atoms than the lower:
$$\frac{N_2}{N_1}=e^{-(E_2-E_1)/kT}.$$
For 1.96 eV at 300 K the ratio is about $10^{-32.9}$; even at about 9900 K it is only 0.1. Absorption then always beats stimulated emission.

**Population inversion.** Amplification needs $N_2>N_1$, which no temperature provides. A laser **pumps** atoms through extra levels: in a three- or four-level scheme atoms are lifted high, decay quickly into a long-lived upper laser level, and pile up there. Two levels alone cannot be inverted by optical pumping, because pumping also stimulates emission.

**Gain.** With inversion a beam grows as $I=I_0e^{gL}$: a gain of 0.05 cm⁻¹ over 20 cm multiplies the intensity by $e\approx2.72$.`,
    terms: [
      ['Stimulated emission', 'Emission triggered by a photon, producing an identical photon.'],
      ['Spontaneous emission', 'Emission at a random time and direction from an excited atom.'],
      ['Population inversion', 'More atoms in the upper level than the lower one.'],
      ['Pumping', 'Supplying energy to create a population inversion.'],
      ['Gain coefficient', 'g in I = I₀e^{gL}, the fractional growth per unit length.'],
    ],
    math: [
      [r`E=hc/\lambda\approx\frac{1240\ \text{eV nm}}{\lambda}`, 'Photon energy.'],
      [r`N_2/N_1=e^{-\Delta E/kT}`, 'Thermal populations.'],
    ],
    example: {
      title: 'Photons in a laser pointer',
      q: r`How many photons per second does a 1.0 mW helium–neon laser (632.8 nm) emit?`,
      a: r`Each photon carries $hc/\lambda=3.14\times10^{-19}$ J, so $10^{-3}/3.14\times10^{-19}\approx3.19\times10^{15}$ per second.`,
    },
    pitfall: ['“A hot enough gas becomes a laser.”', 'Heating gives N₂/N₁ = e^(−ΔE/kT) < 1 at any temperature. Inversion needs a non-equilibrium pump.'],
    extension: ['Einstein coefficients', 'Einstein showed that absorption, spontaneous and stimulated emission are linked; the ratio of spontaneous to stimulated rates grows as ν³, which makes short-wavelength lasers hard to build.'],
    checks: [
      { p: 'What is the photon energy in eV at 632.8 nm? Three decimals.', hint: r`$1240/632.8$.`, num: 1.96, tol: 0.001, why: '1240/632.8 ≈ 1.960 eV.' },
      { p: 'What is log₁₀(N₂/N₁) at 300 K for a 1.96 eV gap? One decimal.', hint: r`$-\Delta E/(kT\ln10)$.`, num: -32.9, tol: 0.1, why: '−1.96/(0.02585 × 2.303) ≈ −32.9.' },
    ],
    qs: [
      nq('application', 'How many photons per second, in units of 10¹⁵, does a 1 mW laser at 632.8 nm emit? Two decimals.', 3.19, 0.01, r`$10^{-3}/(hc/\lambda)\approx3.19\times10^{15}$ s⁻¹.`, 'Photon flux'),
      nq('application', 'At what temperature in kelvin is N₂/N₁ = 0.1 for a 1.96 eV gap? Nearest whole number.', 9876, 5, r`$T=\Delta E/(k\ln10)\approx9876$ K.`, 'Thermal populations'),
      nq('application', 'A gain medium has g = 0.05 cm⁻¹ and length 20 cm. By what factor does one pass amplify the beam? Three decimals.', 2.718, 0.001, r`$e^{0.05\times20}=e\approx2.718$.`, 'Gain'),
      mc('concept', 'Why can optical pumping not invert a simple two-level system?', [
        ['The pump light stimulates emission as readily as absorption, so populations at best equalise', 'Correct.'],
        ['Two-level atoms do not absorb', 'They absorb at the transition.'],
        ['The upper level decays instantly', 'Lifetimes need not be short.'],
        ['Inversion breaks energy conservation', 'It is allowed out of equilibrium.'],
      ], 'Absorption and stimulated emission have equal coefficients.', 'Population inversion'),
      mc('transfer', 'A four-level laser has its lower laser level 0.2 eV above the ground state. Why does that help at room temperature?', [
        ['That level is almost empty thermally (e^(−0.2/0.026) ≈ 4 × 10⁻⁴), so a small upper population already inverts', 'Correct.'],
        ['It raises the photon energy', 'It lowers it slightly.'],
        ['It makes spontaneous emission impossible', 'Spontaneous emission still occurs.'],
        ['It removes the need for a pump', 'A pump is still needed.'],
      ], 'Inversion is relative to the lower laser level.', 'Four-level laser'),
      mc('interpretation', 'Laser light is far more directional and monochromatic than lamp light. Which property of stimulated emission explains this?', [
        ['The emitted photon copies the stimulating photon’s direction, frequency and phase', 'Correct.'],
        ['Laser atoms are colder', 'Temperature is not the reason.'],
        ['Lasers are brighter', 'Brightness follows from coherence, not the reverse.'],
        ['Lamps emit only spontaneously, lasers only by absorption', 'Lasers amplify by stimulated emission.'],
      ], 'Cloned photons build one coherent mode.', 'Stimulated emission'),
    ],
  },
  {
    id: 'opt-u6-6-2',
    title: 'Laser Cavities and Gaussian Beams',
    core: r`A laser puts the gain medium between two mirrors, so light makes many passes. Only frequencies whose round trip holds a whole number of wavelengths survive: the **longitudinal modes**, spaced by
$$\Delta\nu=\frac{c}{2L}.$$
A 30 cm cavity has modes about 500 MHz apart, so about three fit under a 1.5 GHz gain curve.

**Stability.** With mirror radii $R_1$, $R_2$ and spacing $L$, define $g_i=1-L/R_i$. Rays stay trapped when
$$0\le g_1g_2\le1 .$$
Two 2 m mirrors 1 m apart give $g_1g_2=0.25$ (stable); two 1 m mirrors 2.5 m apart give 2.25 (unstable). A flat mirror has $R=\infty$, $g=1$.

**Gaussian beams.** A stable cavity emits a beam whose intensity falls off as a Gaussian of radius $w(z)$. From its narrowest point, the waist $w_0$,
$$w(z)=w_0\sqrt{1+(z/z_R)^2},\qquad z_R=\frac{\pi w_0^2}{\lambda},\qquad\theta=\frac{\lambda}{\pi w_0}.$$
For $w_0=0.5$ mm at 633 nm: $z_R\approx1.24$ m, far-field divergence about 0.40 mrad, and a radius of about 4.1 mm 10 m away.

A smaller waist diverges faster: focusing tightly and keeping a beam narrow over a long distance pull in opposite directions.`,
    terms: [
      ['Optical cavity', 'Mirrors that send light repeatedly through the gain medium.'],
      ['Longitudinal mode', 'A cavity resonance with a whole number of half-wavelengths in the length.'],
      ['Stability parameter', 'g = 1 − L/R for each mirror; stable when 0 ≤ g₁g₂ ≤ 1.'],
      ['Beam waist', 'The smallest radius w₀ of a Gaussian beam.'],
      ['Rayleigh range', 'z_R = πw₀²/λ, the distance over which the beam area doubles.'],
    ],
    math: [
      [r`\Delta\nu=c/2L,\quad 0\le g_1g_2\le1`, 'Mode spacing and stability.'],
      [r`z_R=\pi w_0^2/\lambda,\quad\theta=\lambda/(\pi w_0)`, 'Rayleigh range and divergence.'],
    ],
    example: {
      title: 'A laser beam across a room',
      q: r`A 633 nm beam has a 0.5 mm waist. How wide is it 10 m away?`,
      a: r`$z_R=\pi(0.5\text{ mm})^2/633\text{ nm}\approx1.24$ m, so $w=0.5\sqrt{1+(10/1.24)^2}\approx4.1$ mm.`,
    },
    pitfall: ['“Any two mirrors facing each other make a laser cavity.”', 'Only stable geometries (0 ≤ g₁g₂ ≤ 1) keep rays inside; two convex mirrors, for instance, scatter the light out.'],
    extension: ['Single-frequency lasers', 'Shortening the cavity or adding an étalon leaves only one mode under the gain curve, giving coherence lengths of hundreds of metres.'],
    checks: [
      { p: 'What is the longitudinal mode spacing in MHz of a 30 cm cavity? One decimal.', hint: r`$c/2L$.`, num: 499.7, tol: 0.1, why: '2.998 × 10⁸/0.6 ≈ 499.7 MHz.' },
      { p: 'What is the Rayleigh range in m for w₀ = 0.5 mm at 633 nm? Three decimals.', hint: r`$\pi w_0^2/\lambda$.`, num: 1.241, tol: 0.001, why: 'π × 2.5 × 10⁻⁷/6.33 × 10⁻⁷ ≈ 1.241 m.' },
    ],
    qs: [
      nq('application', 'How many mode spacings of a 30 cm cavity fit in a 1.5 GHz gain width? Two decimals.', 3, 0.01, r`$1.5\times10^9/4.997\times10^8\approx3.00$.`, 'Longitudinal modes'),
      nq('application', 'What is the far-field divergence half-angle in mrad for w₀ = 0.5 mm at 633 nm? Three decimals.', 0.403, 0.001, r`$\lambda/(\pi w_0)\approx4.03\times10^{-4}$ rad.`, 'Divergence'),
      nq('application', 'Two mirrors of R = 2 m are 1 m apart. What is g₁g₂? Three decimals.', 0.25, 0.001, r`$g=1-1/2=0.5$; $g_1g_2=0.25$.`, 'Stability'),
      mc('concept', 'Why does a smaller beam waist diverge faster?', [
        ['Diffraction: a narrower aperture spreads light over a wider angle, θ = λ/(πw₀)', 'Correct.'],
        ['Small beams have less power', 'Power does not set divergence.'],
        ['The mirrors are more curved', 'Divergence follows from the waist alone.'],
        ['Short wavelengths are selected', 'λ is fixed by the medium.'],
      ], 'Waist and divergence are inversely related.', 'Gaussian beams'),
      mc('transfer', 'You want the smallest possible beam radius 10 m from the waist at 633 nm. Roughly what waist do you choose?', [
        ['About 1.4 mm, where z_R ≈ 10 m', 'Correct.'],
        ['As small as possible', 'Then it diverges quickly.'],
        ['As large as possible', 'Then it starts too wide.'],
        ['The waist does not matter', 'It sets z_R and θ.'],
      ], 'w(z) is minimised at given z when z_R = z, i.e. w₀ = √(λz/π).', 'Rayleigh range'),
      mc('interpretation', 'A laser’s spectrum shows three sharp lines 500 MHz apart under a broad gain curve. What are they?', [
        ['Longitudinal modes of a cavity about 30 cm long', 'Correct.'],
        ['Three different atomic transitions', 'They are evenly spaced by c/2L.'],
        ['Noise', 'They are real modes.'],
        ['Transverse modes only', 'Even spacing at c/2L marks longitudinal modes.'],
      ], 'Δν = c/2L gives L = 30 cm.', 'Cavity modes'),
    ],
  },
  {
    id: 'opt-u7-7-1',
    title: 'Optical Fibres',
    core: r`An optical fibre guides light in a **core** of index $n_1$ surrounded by **cladding** of slightly lower index $n_2$. Rays striking the boundary beyond the critical angle are totally reflected and stay in the core.

**Acceptance.** Only rays entering within the **acceptance angle** are guided:
$$\sin\theta_a=\text{NA}=\sqrt{n_1^2-n_2^2}.$$
For $n_1=1.48$ and $n_2=1.46$, NA ≈ 0.2425 and $\theta_a\approx14.0°$.

**Modes.** A fibre supports a finite number of guided patterns. The **V-number**
$$V=\frac{2\pi a}{\lambda}\,\text{NA}$$
(core radius $a$) decides: for $V<2.405$ only one mode propagates (**single-mode** fibre). A 4.1 μm core with NA 0.12 has $V\approx1.99$ at 1550 nm.

**Modal dispersion.** In a multimode step-index fibre, steep rays travel farther than axial ones. Over length $L$ the spread in arrival times is about
$$\Delta t=\frac{Ln_1}{c}\left(\frac{n_1}{n_2}-1\right),$$
about 68 ns per kilometre for the fibre above. Single-mode fibre removes this, leaving only the much smaller chromatic dispersion.

**Attenuation.** Losses are quoted in decibels, $10\log_{10}(P_{\text{in}}/P_{\text{out}})$. Silica fibre loses about 0.2 dB/km at 1550 nm: after 50 km (10 dB) a 1 mW signal is down to 0.1 mW.`,
    terms: [
      ['Core and cladding', 'The inner guiding region and its slightly lower-index surround.'],
      ['Numerical aperture', 'NA = √(n₁² − n₂²), the sine of the acceptance angle in air.'],
      ['V-number', '(2πa/λ)NA; single-mode below 2.405.'],
      ['Modal dispersion', 'Pulse spreading because different modes travel different path lengths.'],
      ['Decibel', '10 log₁₀ of a power ratio.'],
    ],
    math: [
      [r`\text{NA}=\sqrt{n_1^2-n_2^2}`, 'Numerical aperture.'],
      [r`V=\frac{2\pi a}{\lambda}\text{NA}<2.405`, 'Single-mode condition.'],
    ],
    example: {
      title: 'A 50 km link',
      q: r`A 1.0 mW signal travels 50 km of fibre losing 0.2 dB/km. What power arrives?`,
      a: r`Total loss 10 dB, a factor of 10: 0.10 mW.`,
    },
    pitfall: ['“Fibres guide light by reflecting it off a mirror coating.”', 'They use total internal reflection at the core–cladding boundary; there is no metal, which is why losses are so low.'],
    extension: ['Optical amplifiers', 'Erbium-doped fibre amplifiers boost 1550 nm signals directly with stimulated emission, letting links span oceans without converting to electronics.'],
    checks: [
      { p: 'What is the NA of a fibre with n₁ = 1.48 and n₂ = 1.46? Four decimals.', hint: r`$\sqrt{n_1^2-n_2^2}$.`, num: 0.2425, tol: 0.0001, why: '√0.0588 ≈ 0.2425.' },
      { p: 'What is its acceptance half-angle in air, in degrees? Two decimals.', hint: r`$\arcsin(\text{NA})$.`, num: 14.03, tol: 0.01, why: 'arcsin 0.2425 ≈ 14.03°.' },
    ],
    qs: [
      nq('application', 'A 1 mW signal crosses 50 km at 0.2 dB/km. What power in mW arrives? Three decimals.', 0.1, 0.001, r`10 dB is a factor 10.`, 'Attenuation'),
      nq('application', 'What is V for a 4.1 μm core radius, NA = 0.12, at 1550 nm? Three decimals.', 1.994, 0.001, r`$2\pi\times4.1/1.55\times0.12\approx1.994$.`, 'V-number'),
      nq('application', 'What is the modal spread in ns over 1 km of step-index fibre with n₁ = 1.48 and n₂ = 1.46? One decimal.', 67.6, 0.1, r`$(1000\times1.48/c)(1.48/1.46-1)\approx67.6$ ns.`, 'Modal dispersion'),
      mc('concept', 'Why does a single-mode fibre carry data faster than a multimode one?', [
        ['With one mode there is no spread of path lengths, so pulses stay short', 'Correct.'],
        ['Light travels faster in it', 'The speed is about c/n in both.'],
        ['It has lower attenuation in all cases', 'Bandwidth, not loss, is the point.'],
        ['It carries more power', 'It carries less.'],
      ], 'Modal dispersion vanishes with one mode.', 'Single-mode fibre'),
      mc('transfer', 'A fibre is single-mode at 1550 nm with V = 1.99. Is it single-mode at 850 nm?', [
        ['No: V rises to about 3.6, above 2.405', 'Correct.'],
        ['Yes, V does not depend on wavelength', 'V ∝ 1/λ.'],
        ['Yes, shorter wavelengths always give fewer modes', 'They give more.'],
        ['Fibres cannot carry 850 nm', 'Many links use 850 nm.'],
      ], '1.99 × 1550/850 ≈ 3.63.', 'V-number'),
      mc('interpretation', 'A link budget allows 20 dB of loss. What does that mean for the received power?', [
        ['It may fall to one hundredth of the launched power', 'Correct.'],
        ['One twentieth', 'dB are logarithmic.'],
        ['It falls by 20 %', '20 dB is a factor of 100.'],
        ['It falls to zero', 'A factor of 100 is not zero.'],
      ], '10^(20/10) = 100.', 'Decibels'),
    ],
  },
  {
    id: 'opt-u7-7-2',
    title: 'LEDs and Photodetectors',
    core: r`In a semiconductor, an electron dropping across the **band gap** $E_g$ emits a photon of about that energy, and a photon with at least $E_g$ can lift an electron across it.

**LEDs.** A light-emitting diode emits near
$$\lambda\approx\frac{hc}{E_g}\approx\frac{1240\text{ eV nm}}{E_g}:$$
GaAs ($E_g=1.42$ eV) emits around 873 nm in the infrared, and a red LED at 650 nm needs about 1.91 eV. LED light comes from spontaneous emission, so it is incoherent with a bandwidth of tens of nanometres.

**Efficiencies.** The **external quantum efficiency** is photons out per electron in. A 470 nm LED emitting 5 mW at 20 mA has EQE $=(P\lambda/hc)/(I/e)\approx0.095$; its wall-plug efficiency, optical power over electrical power (5 mW over 60 mW at 3 V), is about 8 %.

**Photodetectors.** A photodiode turns photons into current. Its **responsivity**
$$\mathcal R=\frac{\eta e\lambda}{hc}\approx\frac{\eta\,\lambda(\text{nm})}{1240}\ \text{A/W}$$
grows with wavelength (each photon brings one electron but carries less energy), up to the cutoff $\lambda_c=hc/E_g$. Silicon ($E_g=1.12$ eV) stops at about 1107 nm, so 1310 and 1550 nm telecom light needs InGaAs detectors.
- At 850 nm with $\eta=0.8$: $\mathcal R\approx0.548$ A/W.
- At 1550 nm with $\eta=0.9$: 10 μW gives about 11.3 μA.`,
    terms: [
      ['Band gap', 'The energy between the valence and conduction bands of a semiconductor.'],
      ['Light-emitting diode', 'A diode that emits light by spontaneous recombination across the gap.'],
      ['External quantum efficiency', 'Photons emitted per electron injected.'],
      ['Responsivity', 'Photocurrent per optical power, in A/W.'],
      ['Cutoff wavelength', 'hc/E_g, the longest wavelength a detector can absorb.'],
    ],
    math: [
      [r`\lambda\approx1240/E_g\ \text{(nm, eV)}`, 'Emission or cutoff wavelength.'],
      [r`\mathcal R=\eta e\lambda/(hc)`, 'Responsivity.'],
    ],
    example: {
      title: 'A telecom receiver',
      q: r`An InGaAs photodiode with $\eta=0.9$ receives 10 μW at 1550 nm. What current flows?`,
      a: r`$\mathcal R=0.9\times1550/1240\approx1.125$ A/W, so $I\approx11.3$ μA.`,
    },
    pitfall: ['“Blue light gives a bigger photocurrent than red light of the same power.”', 'Same power at a longer wavelength means more photons, so red gives more current (below the cutoff).'],
    extension: ['White LEDs', 'Most white LEDs are blue LEDs coated with a phosphor that converts part of the blue into yellow; the mix looks white.'],
    checks: [
      { p: 'At what wavelength in nm does a GaAs LED (E_g = 1.42 eV) emit? Nearest whole number.', hint: r`$1240/E_g$.`, num: 873, tol: 1, why: '1240/1.42 ≈ 873 nm.' },
      { p: 'What is the responsivity in A/W of a photodiode with η = 0.8 at 850 nm? Three decimals.', hint: r`$\eta\lambda/1240$.`, num: 0.548, tol: 0.001, why: '0.8 × 850/1240 ≈ 0.548 A/W.' },
    ],
    qs: [
      nq('application', 'What photocurrent in μA does 10 μW at 1550 nm give with η = 0.9? Two decimals.', 11.25, 0.01, r`$1.125$ A/W × 10 μW.`, 'Responsivity'),
      nq('application', 'What is the cutoff wavelength in nm of silicon (E_g = 1.12 eV)? Nearest whole number.', 1107, 1, r`$1240/1.12\approx1107$ nm.`, 'Cutoff wavelength'),
      nq('application', 'A 470 nm LED emits 5 mW at 20 mA. What is its external quantum efficiency? Four decimals.', 0.0948, 0.0001, r`$(5\times10^{-3}\lambda/hc)/(0.02/e)\approx0.0948$.`, 'Quantum efficiency'),
      mc('concept', 'Why does a photodiode’s responsivity rise with wavelength up to the cutoff?', [
        ['Each photon still frees about one electron but carries less energy, so a watt holds more photons', 'Correct.'],
        ['Long-wavelength photons carry more energy', 'They carry less.'],
        ['The band gap shrinks at long wavelength', 'E_g is a material constant.'],
        ['Red light is absorbed more strongly', 'Absorption falls toward the cutoff.'],
      ], 'R ∝ λ for fixed quantum efficiency.', 'Responsivity'),
      mc('transfer', 'You must detect 1310 nm light. Why not use a silicon photodiode?', [
        ['1310 nm photons (0.95 eV) are below silicon’s 1.12 eV gap', 'Correct.'],
        ['Silicon is too slow', 'Speed is not the limit here.'],
        ['Silicon reflects infrared', 'It transmits it.'],
        ['1310 nm is ultraviolet', 'It is infrared.'],
      ], 'Cutoff is 1107 nm.', 'Cutoff wavelength'),
      mc('interpretation', 'An LED’s wall-plug efficiency is lower than its external quantum efficiency. Why?', [
        ['Each electron gives up qV of electrical energy, more than the photon energy it produces', 'Correct.'],
        ['Some photons have negative energy', 'Impossible.'],
        ['Quantum efficiency counts heat', 'It counts photons.'],
        ['They are always equal', 'Only if qV equals the photon energy.'],
      ], '3 eV per electron against 2.64 eV per photon at 470 nm.', 'Efficiencies'),
    ],
  },
];

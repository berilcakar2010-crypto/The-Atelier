import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Gravitational Physics Units 1–2: sources, detection and data analysis.
 * Constants: G = 6.674 × 10⁻¹¹ N m²/kg², c = 2.998 × 10⁸ m/s,
 * M☉ = 1.989 × 10³⁰ kg, 1 pc = 3.086 × 10¹⁶ m, 1 Mpc = 3.086 × 10²² m,
 * 1 AU = 1.496 × 10¹¹ m, M⊕ = 5.972 × 10²⁴ kg, 1 yr = 3.156 × 10⁷ s,
 * h = 6.626 × 10⁻³⁴ J s.
 */
export const grpA: NoteSpec[] = [
  {
    id: 'grp-u1-1-1',
    title: 'Compact Binary Inspirals',
    core: r`**Chirping binaries.** Two compact objects in orbit radiate gravitational waves at twice the orbital frequency. The waves carry off energy, the orbit shrinks, Kepler’s law makes it faster, and the frequency and amplitude sweep upwards: a chirp.

**The chirp mass.** At leading order the frequency evolution depends on the masses only through
$$\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}.$$
Two 1.4 M☉ neutron stars have $\mathcal M\approx1.22$ M☉; 36 and 29 M☉ black holes have $\mathcal M\approx28.1$ M☉. Because the whole phase evolution depends on it, $\mathcal M$ is the best-measured property of a detected binary.

**Frequency and time.** The time left before merger, from gravitational-wave frequency $f$, is
$$\tau=\frac{5}{256}(\pi f)^{-8/3}\Big(\frac{G\mathcal M}{c^3}\Big)^{-5/3}.$$
A neutron-star pair spends about 54 s above 30 Hz; heavy black-hole pairs spend a fraction of a second. Light binaries therefore leave long signals with thousands of cycles in the detectors.

**The end of the inspiral.** The inspiral ends roughly at the innermost stable circular orbit, $r=6GM/c^2$ for total mass $M$, where the gravitational-wave frequency is
$$f_{\rm ISCO}=\frac{c^3}{6^{3/2}\pi GM},$$
about 1570 Hz for 2.8 M☉ and 4400 Hz/(M/M☉) in general. Then come the merger and the ringdown of the final black hole (topic 4.3).

**Orbital size.** At gravitational-wave frequency $f$ the orbital angular frequency is $\pi f$, and Kepler’s law gives the separation $a=(GM/(\pi f)^2)^{1/3}$: two 30 M☉ holes radiating at 100 Hz are only about 430 km apart.`,
    terms: [
      ['Inspiral', 'The phase in which a binary’s orbit shrinks as it radiates gravitational waves.'],
      ['Chirp mass', 'The combination (m₁m₂)^(3/5)/(m₁ + m₂)^(1/5) that fixes the leading-order frequency evolution.'],
      ['Chirp', 'The upward sweep of frequency and amplitude as a binary spirals in.'],
      ['Time to merger', 'The time left from frequency f, ∝ f^(−8/3) 𝓜^(−5/3).'],
      ['ISCO frequency', 'The gravitational-wave frequency at the innermost stable circular orbit, c³/(6^(3/2)πGM).'],
    ],
    math: [
      [r`\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}`, 'Chirp mass.'],
      [r`\tau=\frac{5}{256}(\pi f)^{-8/3}\Big(\frac{G\mathcal M}{c^3}\Big)^{-5/3}`, 'Time to merger.'],
      [r`f_{\rm ISCO}=\frac{c^3}{6^{3/2}\pi GM}`, 'Frequency at the innermost stable orbit.'],
    ],
    example: {
      title: 'A neutron-star pair',
      q: 'How long does a pair of 1.4 M☉ neutron stars take to merge once its signal passes 30 Hz?',
      a: r`$\mathcal M=1.96^{3/5}/2.8^{1/5}\approx1.219$ M☉, and $\tau\approx54$ s.`,
    },
    pitfall: ['“The waves have the same frequency as the orbit.”', 'A quadrupole pattern repeats twice per orbit, so the gravitational-wave frequency is twice the orbital frequency.'],
    extension: ['Beyond leading order', 'Post-Newtonian corrections add terms in (v/c)², which depend on the mass ratio and spins. Measuring them gives the individual masses, not just the chirp mass.'],
    checks: [
      { p: 'What is the chirp mass of two 1.4 M☉ neutron stars, in M☉? Three decimals.', hint: '(m₁m₂)^(3/5)/(m₁ + m₂)^(1/5).', num: 1.219, tol: 0.001, why: '1.96^0.6/2.8^0.2 ≈ 1.219.' },
      { p: 'What is the ISCO gravitational-wave frequency for a total mass of 2.8 M☉, in Hz? Nearest whole number.', hint: 'c³/(6^(3/2)πGM).', num: 1570, tol: 1, why: '≈ 1570 Hz.' },
    ],
    qs: [
      nq('application', 'How long, in seconds, does the 1.4 + 1.4 M☉ pair take to merge from 30 Hz? One decimal.', 53.5, 0.1, r`$\tau=\tfrac{5}{256}(30\pi)^{-8/3}(G\mathcal M/c^3)^{-5/3}\approx53.5$ s.`, 'Time to merger'),
      nq('application', 'What is the chirp mass of a 36 + 29 M☉ black-hole pair, in M☉? One decimal.', 28.1, 0.05, r`$(36\times29)^{0.6}/65^{0.2}\approx28.1$.`, 'Chirp mass'),
      nq('application', 'Two 30 M☉ black holes radiate at 100 Hz. How far apart are they, in km? Nearest whole number.', 432, 1, r`$a=(GM/(\pi f)^2)^{1/3}$ with $M=60$ M☉: about 432 km.`, 'Inspiral'),
      mc('concept', 'Why does the frequency of an inspiral rise?', [
        ['Radiated energy shrinks the orbit, and smaller orbits are faster', 'Correct.'],
        ['The stars spin up by tidal forces', 'Spin is not the main effect.'],
        ['The waves are Doppler shifted as the binary approaches us', 'The rise is intrinsic, not a motion towards us.'],
        ['The masses grow by accretion', 'Accretion is negligible.'],
      ], 'Losing energy tightens the orbit: Kepler then gives a higher frequency.', 'Inspiral'),
      mc('transfer', 'A 10 + 10 M☉ pair and a 1.4 + 1.4 M☉ pair both pass 30 Hz. Which stays longer in the detector band?', [
        ['The neutron-star pair: τ ∝ 𝓜^(−5/3)', 'Correct.'],
        ['The black-hole pair, because it is heavier', 'Heavier binaries sweep faster.'],
        ['They stay equally long', 'τ depends on the chirp mass.'],
        ['Neither reaches 30 Hz', 'Both do.'],
      ], 'Light binaries chirp slowly and give long signals.', 'Time to merger'),
      mc('interpretation', 'Detections quote the chirp mass far more precisely than the individual masses. Why?', [
        ['The leading-order phase depends only on the chirp mass', 'Correct.'],
        ['Detectors measure only the total mass', 'They measure the phase, dominated by 𝓜.'],
        ['The individual masses are unknowable in principle', 'Higher-order terms do constrain them.'],
        ['The chirp mass is assumed, not measured', 'It is measured from the signal.'],
      ], 'Many cycles pin down 𝓜; the mass ratio enters only at higher order.', 'Chirp mass'),
    ],
  },
  {
    id: 'grp-u1-1-2',
    title: 'Strain and Radiated Energy',
    core: r`**The quadrupole formula.** Gravitational waves are made by a changing mass quadrupole. Mass is conserved (no monopole radiation) and momentum is conserved (no dipole radiation), so the quadrupole is the leading term. For a circular binary of masses $m_1,m_2$ and separation $a$, the radiated power is
$$P=\frac{32}{5}\frac{G^4}{c^5}\frac{(m_1m_2)^2(m_1+m_2)}{a^5}.$$
Halving the separation raises the power 32 times. For the Earth and the Sun it is only about 200 W.

**The scale of gravitational luminosity.** The combination $c^5/G\approx3.6\times10^{52}$ W sets the scale. Merging black holes reach about a thousandth of it at their peak, briefly outshining all the stars in the observable universe; GW150914 radiated about 3 M☉c², some $5\times10^{47}$ J, in a fraction of a second.

**Strain.** A passing wave changes distances by the fraction $h$, the strain. For a binary at distance $D$, at frequency $f$,
$$h\approx\frac{4}{D}\Big(\frac{G\mathcal M}{c^2}\Big)^{5/3}\Big(\frac{\pi f}{c}\Big)^{2/3}.$$
A 28 M☉ chirp mass at 410 Mpc gives about $2\times10^{-21}$ at 150 Hz.

**Amplitude, not intensity.** Detectors measure the strain, which falls as $1/D$ rather than $1/D^2$. Doubling a detector’s sensitivity doubles the distance it reaches and multiplies the volume it surveys, and so the event rate, by eight.

**Polarisations.** A wave has two polarisations, $+$ and $\times$, rotated by 45°. A binary seen face-on emits circularly polarised waves; edge-on, linearly polarised waves with only the $+$ pattern. The ratio of the two polarisations measures the inclination.`,
    terms: [
      ['Quadrupole formula', 'Gravitational-wave power from the third time derivative of the mass quadrupole.'],
      ['Strain', 'The fractional change in distance, h, produced by a passing wave.'],
      ['Polarisation', 'One of the two independent patterns, + and ×, of a gravitational wave.'],
      ['Radiated energy', 'The energy carried off by gravitational waves, often quoted in M☉c².'],
      ['Detection volume', 'The volume a detector surveys, growing as the cube of its range.'],
    ],
    math: [
      [r`P=\frac{32G^4}{5c^5}\frac{(m_1m_2)^2(m_1+m_2)}{a^5}`, 'Power from a circular binary.'],
      [r`h\approx\frac{4}{D}\Big(\frac{G\mathcal M}{c^2}\Big)^{5/3}\Big(\frac{\pi f}{c}\Big)^{2/3}`, 'Strain of an inspiral.'],
      [r`c^5/G\approx3.6\times10^{52}\ {\rm W}`, 'The natural scale of gravitational luminosity.'],
    ],
    example: {
      title: 'The Earth’s gravitational waves',
      q: 'How much power does the Earth–Sun system radiate in gravitational waves?',
      a: r`$\tfrac{32}{5}G^4(M_\odot M_\oplus)^2(M_\odot+M_\oplus)/(c^5a^5)\approx196$ W: about two light bulbs.`,
    },
    pitfall: ['“A spinning, perfectly round star radiates gravitational waves.”', 'An axisymmetric spinning body has a constant quadrupole and radiates nothing; it needs a deformation (topic 1.3).'],
    extension: ['Why no dipole', 'In electromagnetism, dipole radiation comes from charges sloshing relative to the centre of charge. For gravity the “centre of charge” is the centre of mass, which cannot move without an external force, so the dipole term vanishes.'],
    checks: [
      { p: 'How much power does the Earth–Sun system radiate in gravitational waves, in watts? Nearest whole number.', hint: 'Use a = 1 AU, M⊕ and M☉.', num: 196, tol: 1, why: '≈ 196 W.' },
      { p: 'What strain does a binary of chirp mass 28 M☉ at 410 Mpc produce at 150 Hz, in units of 10⁻²¹? Two decimals.', hint: 'Use the strain formula above.', num: 2.11, tol: 0.01, why: '≈ 2.11 × 10⁻²¹.' },
    ],
    qs: [
      nq('application', 'How much energy is 2.5 M☉c², in units of 10⁴⁷ J? Two decimals.', 4.47, 0.01, r`$2.5\times1.989\times10^{30}\times(2.998\times10^8)^2\approx4.47\times10^{47}$ J.`, 'Radiated energy'),
      nq('application', 'By what factor does a binary’s gravitational-wave power grow when its separation halves (same masses)?', 32, 0.001, r`$P\propto a^{-5}$: $2^5=32$.`, 'Quadrupole formula'),
      nq('application', 'What is c⁵/G, in units of 10⁵² W? Two decimals.', 3.63, 0.01, r`$(2.998\times10^8)^5/6.674\times10^{-11}\approx3.63\times10^{52}$ W.`, 'Radiated energy'),
      mc('concept', 'Why is the quadrupole the leading source of gravitational waves?', [
        ['Conservation of mass and momentum rules out monopole and dipole radiation', 'Correct.'],
        ['Gravity has no monopole', 'It does: the mass. It just cannot change.'],
        ['Detectors respond only to quadrupoles', 'This is about emission.'],
        ['The dipole term is too small to measure', 'It is exactly zero.'],
      ], 'The first changing multipole is the quadrupole.', 'Quadrupole formula'),
      mc('transfer', 'A detector upgrade doubles the distance it can reach. How does the expected number of detections change?', [
        ['It grows about eightfold', 'Correct.'],
        ['It doubles', 'Volume grows as the cube of distance.'],
        ['It quadruples', 'That would be for an area.'],
        ['It stays the same', 'More volume means more sources.'],
      ], 'Strain falls as 1/D, so range doubles and volume grows 2³.', 'Detection volume'),
      mc('interpretation', 'A detected signal shows almost only the + polarisation. What does that suggest?', [
        ['The binary is seen nearly edge-on', 'Correct.'],
        ['The binary is seen face-on', 'Face-on gives equal + and × (circular).'],
        ['The source is not a binary', 'Binaries can give linear polarisation.'],
        ['The detector is broken', 'It is a property of the source orientation.'],
      ], 'Polarisation content measures inclination.', 'Polarisation'),
    ],
  },
  {
    id: 'grp-u1-1-3',
    title: 'Continuous-Wave Sources',
    core: r`**Mountains on neutron stars.** A spinning neutron star with a small deformation, measured by its ellipticity $\varepsilon=(I_{xx}-I_{yy})/I_{zz}$, has a quadrupole that rotates with it and emits a steady, almost monochromatic wave at **twice** the rotation frequency. The Crab pulsar, spinning at 29.9 Hz, would emit at 59.9 Hz.

**The amplitude.** At distance $d$, a star of moment of inertia $I$ gives
$$h_0=\frac{4\pi^2GI\varepsilon f^2}{c^4d},$$
with $f$ the gravitational-wave frequency. For the Crab ($I=10^{38}$ kg m², $d=2$ kpc) an ellipticity of $10^{-6}$ gives only about $2\times10^{-27}$.

**The spin-down limit.** A pulsar cannot radiate more than the rotational energy it loses. If all of its spin-down went into gravitational waves, the strain would be
$$h_{\rm sd}=\frac1d\sqrt{\frac{5GI|\dot f_{\rm rot}|}{2c^3f_{\rm rot}}},$$
about $1.4\times10^{-24}$ for the Crab. Searches have set upper limits well below this, so well under 1 % of the Crab’s spin-down energy can go into gravitational waves.

**Long integrations.** A continuous wave is weak but endless. Integrating for a year at 60 Hz collects nearly $2\times10^9$ cycles, and the sensitivity grows as the square root of the observing time. The searches must follow the Doppler shift of the Earth’s motion and the pulsar’s own slow-down.

**Other persistent sources.** Accreting neutron stars in X-ray binaries, such as Sco X-1, may be held at a steady spin by gravitational waves. A stochastic background, the sum of many unresolved sources or of waves from the early universe, appears as correlated noise between detectors.`,
    terms: [
      ['Continuous wave', 'A long-lasting, nearly monochromatic gravitational wave.'],
      ['Ellipticity', 'The fractional asymmetry (I_xx − I_yy)/I_zz of a spinning star.'],
      ['Spin-down limit', 'The strain if all of a pulsar’s lost rotational energy went into gravitational waves.'],
      ['Coherent integration', 'Adding a signal in phase over many cycles, so sensitivity grows as √T.'],
      ['Stochastic background', 'A random superposition of many unresolved gravitational waves.'],
    ],
    math: [
      [r`h_0=\frac{4\pi^2GI\varepsilon f^2}{c^4d}`, 'Continuous-wave amplitude.'],
      [r`f=2f_{\rm rot}`, 'Wave frequency of a spinning deformed star.'],
      [r`h_{\rm sd}=\frac1d\sqrt{\frac{5GI|\dot f_{\rm rot}|}{2c^3f_{\rm rot}}}`, 'Spin-down limit.'],
    ],
    example: {
      title: 'The Crab’s spin-down limit',
      q: r`The Crab spins at 29.94 Hz with $|\dot f_{\rm rot}|=3.77\times10^{-10}$ Hz/s at 2 kpc. Find $h_{\rm sd}$.`,
      a: r`$\sqrt{2.5\times6.674\times10^{-11}\times10^{38}\times3.77\times10^{-10}/(2.998^3\times10^{24}\times29.94)}/6.17\times10^{19}\approx1.4\times10^{-24}$.`,
    },
    pitfall: ['“A continuous wave comes out at the pulsar’s rotation frequency.”', 'A rotating ellipsoid looks the same after half a turn, so its quadrupole repeats twice per rotation: f = 2f_rot.'],
    extension: ['How big a mountain?', 'An ellipticity of 10⁻⁶ on a 12 km star is a bump of about a centimetre. Neutron-star crusts are thought to support ellipticities of 10⁻⁶ or more at most.'],
    checks: [
      { p: 'The Crab pulsar has P = 0.0334 s. At what frequency would its continuous waves be, in Hz? Two decimals.', hint: 'f = 2/P.', num: 59.88, tol: 0.01, why: '2/0.0334 ≈ 59.88 Hz.' },
      { p: 'With I = 10³⁸ kg m², ε = 10⁻⁶ and d = 2 kpc, what is h₀ at that frequency, in units of 10⁻²⁶? Three decimals.', hint: 'h₀ = 4π²GIεf²/(c⁴d).', num: 0.189, tol: 0.001, why: '≈ 1.89 × 10⁻²⁷.' },
    ],
    qs: [
      nq('application', 'What is the Crab’s spin-down limit h_sd (P = 0.0334 s, Ṗ = 4.2 × 10⁻¹³, so |ḟ_rot| = Ṗ/P²), in units of 10⁻²⁴? Two decimals.', 1.43, 0.01, r`$\dot f=4.2\times10^{-13}/0.0334^2\approx3.77\times10^{-10}$ Hz/s; $h_{\rm sd}\approx1.43\times10^{-24}$.`, 'Spin-down limit'),
      nq('application', 'What ellipticity would give the Crab h₀ = 10⁻²⁵, in units of 10⁻⁶? One decimal.', 52.8, 0.1, r`$\varepsilon=10^{-25}/(4\pi^2GIf^2/(c^4d))\approx5.28\times10^{-5}$.`, 'Ellipticity'),
      nq('application', 'How many wave cycles at 59.88 Hz arrive in one year, in units of 10⁹? Three decimals.', 1.89, 0.001, r`$59.88\times3.156\times10^7\approx1.890\times10^9$.`, 'Coherent integration'),
      mc('concept', 'Why is the wave frequency twice the rotation frequency?', [
        ['A rotating ellipsoid repeats its quadrupole every half turn', 'Correct.'],
        ['Relativity doubles all frequencies', 'No such rule.'],
        ['The star has two magnetic poles', 'Poles matter for radio pulses, not for the mass quadrupole.'],
        ['The Doppler shift of the Earth doubles it', 'Doppler shifts are tiny.'],
      ], 'f = 2f_rot for a triaxial star spinning about its axis.', 'Continuous wave'),
      mc('transfer', 'A neutron star is perfectly symmetric about its spin axis. What continuous waves does it emit?', [
        ['None', 'Correct.'],
        ['Waves at the rotation frequency', 'There is no changing quadrupole.'],
        ['Waves at twice the rotation frequency', 'Only if deformed.'],
        ['A stochastic background', 'That comes from many sources.'],
      ], 'An axisymmetric rotation keeps the quadrupole constant.', 'Ellipticity'),
      mc('interpretation', 'Searches find no waves from the Crab, with limits far below h_sd. What do they show?', [
        ['Only a small fraction of its spin-down energy goes into gravitational waves', 'Correct.'],
        ['The Crab is not spinning down', 'Its spin-down is measured.'],
        ['General relativity is wrong', 'The limits constrain the star, not the theory.'],
        ['The distance is wrong', 'The distance is well known.'],
      ], 'Most spin-down goes into the magnetic wind that lights the nebula.', 'Spin-down limit'),
    ],
  },
  {
    id: 'grp-u2-2-1',
    title: 'Laser Interferometers',
    core: r`**The idea.** A gravitational wave of strain $h$ travelling perpendicular to a Michelson interferometer stretches one arm and squeezes the other: each arm of length $L$ changes by about $hL/2$, in opposite directions. Light returning from the two arms then interferes slightly differently, and a photodetector at the dark port sees the change.

**How small.** For $h=10^{-21}$ and $L=4$ km, $\Delta L=2\times10^{-18}$ m, about a thousandth of a proton’s diameter. The round-trip phase shift of 1064 nm laser light is
$$\Delta\phi=\frac{4\pi\Delta L}{\lambda}\approx2\times10^{-11}\ {\rm rad}.$$

**Making the arms longer.** Fabry–Perot cavities in each arm bounce the light back and forth some 280 times, so the light effectively travels about 1100 km and the phase shift grows by the same factor. Power recycling and signal recycling mirrors build up the circulating power to hundreds of kilowatts and tune the response.

**Free test masses.** The 40 kg mirrors hang from multi-stage pendulums, so above a few hertz they move freely in the detector plane like test particles; the wave changes the light-travel time between them.

**Response.** A single interferometer is most sensitive to waves arriving from overhead and is blind to some directions and polarisations, its antenna pattern. A wave passing through also takes time to cross the arms: a round trip of a 4 km arm takes 27 μs, far less than the period of a 100 Hz wave, so the arms respond almost instantly.`,
    terms: [
      ['Laser interferometer', 'A Michelson interferometer whose arm lengths change differentially under a gravitational wave.'],
      ['Arm length change', 'ΔL ≈ hL/2 in each arm, in opposite senses.'],
      ['Fabry–Perot cavity', 'A pair of mirrors that stores light for many round trips, lengthening the effective arm.'],
      ['Test mass', 'A suspended mirror that moves freely in the detector band.'],
      ['Antenna pattern', 'The dependence of a detector’s response on the wave’s direction and polarisation.'],
    ],
    math: [
      [r`\Delta L\approx\tfrac12hL`, 'Arm length change.'],
      [r`\Delta\phi=\frac{4\pi\Delta L}{\lambda}`, 'Round-trip phase shift.'],
      [r`L_{\rm eff}\approx NL`, 'Effective length with N round trips.'],
    ],
    example: {
      title: 'A thousandth of a proton',
      q: 'A strain of 10⁻²¹ passes a detector with 4 km arms. How much does each arm change?',
      a: r`$\Delta L=\tfrac12\times10^{-21}\times4000=2\times10^{-18}$ m, about 1/850 of a proton’s diameter of $1.7\times10^{-15}$ m.`,
    },
    pitfall: ['“The light is stretched too, so the wave cannot be measured.”', 'The light’s wavelength is stretched, but the phase is accumulated over the changing travel time; for waves much slower than the light’s storage time the effect survives.'],
    extension: ['Space detectors', 'LISA will use three spacecraft 2.5 million km apart, measuring distance changes by laser transponders, to reach millihertz waves from massive black-hole mergers.'],
    checks: [
      { p: 'A strain of 10⁻²¹ passes a detector with 4 km arms. What is ΔL = hL/2, in units of 10⁻¹⁸ m?', hint: 'Half of h times L.', num: 2, tol: 0.001, why: '0.5 × 10⁻²¹ × 4000 = 2 × 10⁻¹⁸ m.' },
      { p: 'What fraction of a proton diameter (1.7 × 10⁻¹⁵ m) is that, in units of 10⁻³? Two decimals.', hint: 'Divide.', num: 1.18, tol: 0.01, why: '2 × 10⁻¹⁸/1.7 × 10⁻¹⁵ ≈ 1.18 × 10⁻³.' },
    ],
    qs: [
      nq('application', 'Light makes 280 round trips in a 4 km Fabry–Perot arm. What effective arm length does that give, in km?', 1120, 1, r`$280\times4=1120$ km.`, 'Fabry–Perot cavity'),
      nq('application', 'What round-trip phase shift 4πΔL/λ does ΔL = 2 × 10⁻¹⁸ m give for λ = 1064 nm, in units of 10⁻¹¹ rad? Two decimals.', 2.36, 0.01, r`$4\pi\times2\times10^{-18}/1.064\times10^{-6}\approx2.36\times10^{-11}$.`, 'Laser interferometer'),
      nq('application', 'How long does light take for one round trip of a 4 km arm, in microseconds? Two decimals.', 26.68, 0.01, r`$8000/2.998\times10^8\approx26.68$ μs.`, 'Test mass'),
      mc('concept', 'How does a gravitational wave change the output of an interferometer?', [
        ['It lengthens one arm while shortening the other, shifting the interference', 'Correct.'],
        ['It changes the laser’s wavelength at the source', 'The laser is unaffected.'],
        ['It deflects the beam sideways', 'The effect is along the arms.'],
        ['It shakes the ground under the detector', 'That is seismic noise.'],
      ], 'Differential arm-length changes alter the phase at the dark port.', 'Laser interferometer'),
      mc('transfer', 'Why would 40 km arms improve sensitivity over 4 km arms?', [
        ['The same strain gives ten times the length change', 'Correct.'],
        ['Longer arms reduce the strain', 'Strain is set by the source.'],
        ['Longer arms remove all noise', 'Some noise grows with length too, but ΔL wins.'],
        ['The wave travels faster along long arms', 'Its speed is c.'],
      ], 'ΔL = hL/2 grows with L.', 'Arm length change'),
      mc('interpretation', 'A loud event is seen clearly in one detector but barely in another of similar sensitivity. What is a likely reason?', [
        ['The source lies near a blind spot of the second detector’s antenna pattern', 'Correct.'],
        ['The wave did not reach the second detector', 'Gravitational waves pass through the Earth.'],
        ['The second detector is farther from the source', 'The distance difference is negligible.'],
        ['The signal was a glitch', 'A real signal can still be weak in one detector.'],
      ], 'Orientation relative to the source matters.', 'Antenna pattern'),
    ],
  },
  {
    id: 'grp-u2-2-2',
    title: 'Noise and Sensitivity',
    core: r`**Noise sets the limit.** A detector’s sensitivity is described by its noise amplitude spectral density, the strain noise per $\sqrt{\rm Hz}$ at each frequency. Different sources dominate in different bands:
- **seismic noise**, ground motion filtered by the suspensions, below about 10 Hz;
- **Newtonian noise**, the direct gravitational pull of moving air and ground, also at low frequency;
- **thermal noise**, Brownian motion in mirror coatings and suspensions, in the middle;
- **quantum noise**: shot noise from photon-counting statistics at high frequency, and radiation-pressure noise from photon kicks at low frequency.

**Shot noise.** Counting $N$ photons has an uncertainty $\sqrt N$, so the relative error falls as $1/\sqrt N$. A 1 W laser at 1064 nm sends $5.4\times10^{18}$ photons per second. Shot-noise-limited strain sensitivity improves as $1/\sqrt P$: four times the power halves it. Squeezed light, which trades phase noise for amplitude noise, now lowers shot noise further.

**From sensitivity to range.** For a source of fixed loudness, the signal-to-noise ratio falls as $1/D$: a signal with SNR 24 at 100 Mpc would have SNR 6 at 400 Mpc. A detector’s range is the distance at which a standard source (a 1.4 + 1.4 M☉ pair) reaches a set SNR, averaged over orientations.

**Rates.** Sources are spread roughly uniformly in volume, so the detection rate grows as the cube of the range. Raising the range from 120 to 160 Mpc multiplies the rate by about 2.4.

**Glitches.** Short bursts of non-Gaussian noise mimic signals. Requiring coincidence between detectors, and checking auxiliary sensors that monitor the environment, separates them from real events.`,
    terms: [
      ['Amplitude spectral density', 'The strain noise per √Hz at each frequency.'],
      ['Seismic noise', 'Ground motion reaching the mirrors, dominant at low frequency.'],
      ['Shot noise', 'Noise from photon-counting statistics, falling as 1/√P.'],
      ['Detection range', 'The distance at which a standard source reaches a threshold SNR.'],
      ['Glitch', 'A short burst of non-Gaussian instrumental noise.'],
    ],
    math: [
      [r`\frac{\delta N}{N}=\frac1{\sqrt N}`, 'Counting statistics.'],
      [r`h_{\rm shot}\propto P^{-1/2}`, 'Shot-noise scaling with laser power.'],
      [r`{\rm rate}\propto D_{\rm range}^3`, 'Detection rate and range.'],
    ],
    example: {
      title: 'Photons per second',
      q: 'How many photons per second does a 1 W, 1064 nm laser emit?',
      a: r`$P\lambda/(hc)=1.064\times10^{-6}/(6.626\times10^{-34}\times2.998\times10^8)\approx5.4\times10^{18}$.`,
    },
    pitfall: ['“More laser power always means better sensitivity.”', 'More power lowers shot noise but raises radiation-pressure noise; the best power balances the two at each frequency (the standard quantum limit).'],
    extension: ['The standard quantum limit', 'Shot noise falls and radiation-pressure noise rises with power; their sum has a minimum that depends on the mirror mass and frequency. Squeezed light with frequency-dependent squeezing can beat it.'],
    checks: [
      { p: 'Shot-noise strain falls as 1/√P. If the power is quadrupled, by what factor does the shot noise change? One decimal.', hint: '1/√4.', num: 0.5, tol: 0.001, why: 'It halves.' },
      { p: 'If the range grows by a factor 1.5, by what factor does the surveyed volume grow? Three decimals.', hint: 'Cube it.', num: 3.375, tol: 0.001, why: '1.5³ = 3.375.' },
    ],
    qs: [
      nq('application', 'How many photons per second does a 1 W, 1064 nm laser emit, in units of 10¹⁸? Two decimals.', 5.36, 0.01, r`$P\lambda/(hc)\approx5.36\times10^{18}$.`, 'Shot noise'),
      nq('application', 'A signal has SNR 24 from 100 Mpc. What SNR would the same source give from 400 Mpc?', 6, 0.001, r`SNR ∝ 1/D: $24/4=6$.`, 'Detection range'),
      nq('application', 'The range grows from 120 to 160 Mpc. By what factor does the detection rate grow? Two decimals.', 2.37, 0.01, r`$(160/120)^3\approx2.37$.`, 'Detection range'),
      mc('concept', 'Why does shot noise fall as laser power rises?', [
        ['The relative fluctuation of N counted photons is 1/√N', 'Correct.'],
        ['Brighter light has a shorter wavelength', 'Power does not change wavelength.'],
        ['More power heats the mirrors', 'That adds noise, if anything.'],
        ['High power stops the mirrors moving', 'It makes them move more (radiation pressure).'],
      ], 'Counting statistics improve with more photons.', 'Shot noise'),
      mc('transfer', 'A new detector site has much stronger ground vibrations. Which band suffers most?', [
        ['The lowest frequencies, below about 10 Hz', 'Correct.'],
        ['The highest frequencies, above 1 kHz', 'There shot noise dominates.'],
        ['All frequencies equally', 'Suspensions filter high frequencies strongly.'],
        ['None, because the mirrors are suspended', 'Suspensions reduce but do not remove it.'],
      ], 'Seismic noise dominates at low frequency.', 'Seismic noise'),
      mc('interpretation', 'A loud signal appears in only one detector and matches an environmental sensor spike. What should be concluded?', [
        ['It is probably a glitch, not a gravitational wave', 'Correct.'],
        ['It is a gravitational wave missed by the others', 'Coincidence and environment checks argue against it.'],
        ['It is a continuous wave', 'Those are steady, not single spikes.'],
        ['The other detectors are broken', 'There is no evidence of that.'],
      ], 'Coincidence and auxiliary channels veto glitches.', 'Glitch'),
    ],
  },
  {
    id: 'grp-u2-2-3',
    title: 'Matched Filtering and Parameter Estimation',
    core: r`**Matched filtering.** When the shape of a signal is known, the optimal way to find it in Gaussian noise is to correlate the data with a template of that shape. Each cycle adds a little signal in phase while the noise adds randomly, so the SNR grows with the square root of the number of cycles. A neutron-star pair gives some 2500 cycles between 30 and 1500 Hz:
$$N_{\rm cyc}=\frac{1}{32\pi^{8/3}}\Big(\frac{G\mathcal M}{c^3}\Big)^{-5/3}\big(f_1^{-5/3}-f_2^{-5/3}\big).$$

**Template banks.** The masses and spins are unknown, so searches use banks of hundreds of thousands of templates and keep the best match. Unmodelled searches for bursts look for excess power instead.

**A network of detectors.** The SNRs of independent detectors add in quadrature: 13 and 8 give $\sqrt{13^2+8^2}\approx15.3$. The arrival-time difference fixes a ring on the sky: for detectors $d$ apart, $\cos\theta=c\Delta t/d$, where $\theta$ is measured from the line joining them. The two LIGO sites, 3002 km apart, are separated by at most 10.0 ms of light travel. Three or more detectors narrow the ring to patches.

**What is measured.**
- The **chirp mass** very precisely, from the phase.
- The **mass ratio** and spins, less precisely, from higher-order terms. With $\mathcal M$ and the total mass $M$, the symmetric mass ratio is $\eta=(\mathcal M/M)^{5/3}$, and $m_{1,2}=\tfrac M2(1\pm\sqrt{1-4\eta})$.
- The **distance**, from the amplitude, but degenerate with the inclination.

**Significance.** A candidate’s significance is its false-alarm rate: how often noise alone, estimated by shifting one detector’s data in time, gives an equally loud event.`,
    terms: [
      ['Matched filtering', 'Correlating data with a template of the expected signal.'],
      ['Signal-to-noise ratio', 'The strength of a signal relative to the noise; adds in quadrature across detectors.'],
      ['Template bank', 'A set of waveforms covering the possible source parameters.'],
      ['Sky localisation', 'Locating a source from arrival-time differences and amplitudes across detectors.'],
      ['False-alarm rate', 'How often noise alone would produce an event as loud.'],
    ],
    math: [
      [r`\rho_{\rm net}=\sqrt{\textstyle\sum_i\rho_i^2}`, 'Network SNR.'],
      [r`\cos\theta=\frac{c\Delta t}{d}`, 'Direction from the time delay.'],
      [r`\eta=\frac{m_1m_2}{(m_1+m_2)^2}=\Big(\frac{\mathcal M}{M}\Big)^{5/3}`, 'Symmetric mass ratio.'],
    ],
    example: {
      title: 'Where on the sky?',
      q: 'A signal reaches two detectors 3002 km apart 6.9 ms apart. At what angle to the line joining them did it come?',
      a: r`$\cos\theta=2.998\times10^8\times0.0069/3.002\times10^6\approx0.689$, so $\theta\approx46.4°$: anywhere on that cone.`,
    },
    pitfall: ['“A higher SNR in one detector means the source is nearer to it.”', 'The detectors are a few thousand km apart, negligible next to megaparsecs; SNR differences come from orientation and sensitivity.'],
    extension: ['Bayesian parameter estimation', 'Parameters are inferred by sampling the posterior probability of the waveform given the data, with priors on masses, spins, distance and orientation; the results are credible intervals, not single values.'],
    checks: [
      { p: 'What is the light travel time between detectors 3002 km apart, in milliseconds? Two decimals.', hint: 'd/c.', num: 10.01, tol: 0.01, why: '3.002 × 10⁶/2.998 × 10⁸ ≈ 10.01 ms.' },
      { p: 'A signal arrives 6.9 ms apart at those detectors. What angle does its direction make with the baseline, in degrees? One decimal.', hint: 'cos θ = cΔt/d.', num: 46.4, tol: 0.1, why: 'arccos(0.689) ≈ 46.4°.' },
    ],
    qs: [
      nq('application', 'Two detectors record SNR 13 and 8. What is the network SNR? Two decimals.', 15.26, 0.01, r`$\sqrt{169+64}\approx15.26$.`, 'Signal-to-noise ratio'),
      nq('application', 'How many cycles does a 1.4 + 1.4 M☉ pair spend between 30 and 1500 Hz? Nearest 10.', 2570, 10, r`$N_{\rm cyc}\approx2566$.`, 'Matched filtering'),
      nq('application', 'A binary has 𝓜 = 1.188 M☉ and total mass 2.73 M☉. What is the heavier mass, in M☉? Three decimals.', 1.393, 0.002, r`$\eta=(1.188/2.73)^{5/3}\approx0.2499$, $m_1=1.365(1+\sqrt{1-4\eta})\approx1.393$.`, 'Template bank'),
      mc('concept', 'Why does matched filtering pull signals out of noise so well?', [
        ['The signal adds coherently over many cycles while noise adds randomly', 'Correct.'],
        ['It removes all noise from the data', 'It only weights the data optimally.'],
        ['It amplifies the detector’s laser', 'It is a data-analysis method.'],
        ['It works only for loud signals', 'It is most useful for weak ones.'],
      ], 'SNR grows as √N_cycles for a matched template.', 'Matched filtering'),
      mc('transfer', 'A supernova’s waveform cannot be predicted in detail. How would you search for it?', [
        ['With an unmodelled search for excess coincident power', 'Correct.'],
        ['With a binary-inspiral template bank', 'The templates would not match.'],
        ['By looking for a continuous wave', 'A supernova signal is short.'],
        ['It cannot be searched for at all', 'Burst searches exist for this.'],
      ], 'Without templates, look for coherent excess power across detectors.', 'Matched filtering'),
      mc('interpretation', 'A source’s distance has a wide uncertainty that is correlated with its inclination. Why?', [
        ['A distant face-on binary and a nearer edge-on one can give similar amplitudes', 'Correct.'],
        ['Distances cannot be measured from gravitational waves', 'They can, from the amplitude.'],
        ['The detectors were badly calibrated', 'The correlation is physical.'],
        ['Inclination changes the chirp mass', 'It does not.'],
      ], 'Amplitude depends on both distance and orientation.', 'Sky localisation'),
    ],
  },
];

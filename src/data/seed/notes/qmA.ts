import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Quantum Mechanics Units 1 and 2: wave–particle duality and wave functions.
 * Constants: h = 6.626 × 10⁻³⁴ J·s, ħ = 1.0546 × 10⁻³⁴ J·s, hc = 1239.84 eV·nm,
 * mₑ = 9.109 × 10⁻³¹ kg, e = 1.602 × 10⁻¹⁹ C.
 */
export const qmA: NoteSpec[] = [
  {
    id: 'qm-u1-1-1',
    title: 'Blackbody Radiation and Photons',
    core: r`A **blackbody** absorbs all radiation that falls on it, so the light it emits depends only on its temperature. Two measured laws describe that light:
- **Wien’s displacement law**: the spectrum peaks at $\lambda_{\max}=b/T$ with $b=2.898\times10^{-3}$ m·K. The Sun’s surface, near 5800 K, peaks near 500 nm.
- **Stefan–Boltzmann law**: the power radiated per unit area is $\sigma T^4$. Doubling the temperature multiplies it by 16.

Classical physics gives every mode of the radiation an average energy $k_BT$. There are more and more modes at short wavelengths, so the predicted intensity grows without limit in the ultraviolet: the **ultraviolet catastrophe**.

**Planck’s fix (1900).** Suppose an oscillator of frequency $f$ can only hold energy in whole multiples of $hf$. High-frequency modes then cost so much energy that they are rarely excited, and the spectrum turns over. Fitting the data fixes **Planck’s constant**, $h=6.626\times10^{-34}$ J·s.

Einstein (1905) went further: light itself comes in **photons**, each with
$$E=hf=\frac{hc}{\lambda},\qquad p=\frac{h}{\lambda}.$$
A handy form is $E\,[\text{eV}]\approx1240/\lambda\,[\text{nm}]$.`,
    terms: [
      ['Blackbody', 'An ideal absorber; its emission depends only on its temperature.'],
      ['Photon', r`A quantum of light with energy $hf$ and momentum $h/\lambda$.`],
      ['Planck constant', r`$h=6.626\times10^{-34}$ J·s, the scale of quantum effects.`],
    ],
    math: [
      [r`E=hf=\frac{hc}{\lambda}`, 'Photon energy.'],
      [r`\lambda_{\max}T=2.898\times10^{-3}\ \text{m}\cdot\text{K}`, 'Wien’s displacement law.'],
    ],
    example: {
      title: 'The colour of the Sun',
      q: 'The Sun’s surface is at about 5800 K. Where does its spectrum peak, and what is the energy of a photon at that wavelength?',
      a: r`$\lambda_{\max}=2.898\times10^{-3}/5800\approx500$ nm (green-blue). $E=1240/500\approx2.48$ eV.`,
    },
    pitfall: ['A brighter lamp of the same colour emits more energetic photons.', r`Brightness sets the **number** of photons per second. Each photon’s energy depends only on its frequency, $E=hf$.`],
    extension: ['Counting photons', r`A 1 mW red laser (633 nm) emits $P\lambda/hc\approx3.2\times10^{15}$ photons per second. Light looks continuous because the numbers are huge; single-photon detectors reveal the graininess.`],
    checks: [
      { p: 'A star’s surface temperature doubles. By what factor does its radiated power per unit area grow?', hint: r`$\sigma T^4$.`, num: 16, tol: 0, why: r`$2^4=16$.` },
      { p: 'Energy of a 1240 nm photon (eV)?', hint: r`$E\approx1240/\lambda$.`, num: 1, tol: 0.01, why: r`$1240/1240=1$ eV.` },
    ],
    qs: [
      nq('application', 'What is the energy of a 620 nm photon (eV)?', 2.0, 0.01, r`$E=hc/\lambda=1239.84/620\approx2.00$ eV.`, 'Photon energy'),
      nq('application', 'Where does the spectrum of a 3000 K filament peak (nm)?', 966, 2, r`$\lambda_{\max}=2.898\times10^{-3}/3000=9.66\times10^{-7}$ m $=966$ nm, in the infrared.`, 'Wien’s law'),
      nq('application', r`How many photons per second does a 1.0 mW laser at 633 nm emit? Give the answer in units of $10^{15}$.`, 3.19, 0.02, r`$N=P\lambda/(hc)=\dfrac{10^{-3}\cdot633\times10^{-9}}{6.626\times10^{-34}\cdot2.998\times10^8}\approx3.19\times10^{15}$ per second.`, 'Photon flux'),
      mc('concept', 'Why did classical physics predict an “ultraviolet catastrophe”?', [
        ['Every mode got average energy k_BT, and the number of modes grows without limit at short wavelengths', 'Correct.'],
        ['Atoms emit only ultraviolet light classically', 'Classical oscillators can radiate at any frequency.'],
        ['Classical physics had no theory of light', 'Maxwell’s theory was well established.'],
        ['The Sun’s spectrum was measured wrongly', 'The measurements were right; the theory failed.'],
      ], 'Equipartition over infinitely many modes diverges; quantisation suppresses the high-frequency modes.', 'Ultraviolet catastrophe'),
      mc('transfer', 'A thermal camera sees people in the dark. Using Wien’s law with body temperature about 310 K, where does human emission peak?', [
        ['Around 9 to 10 μm, in the infrared', r`Correct: $2.898\times10^{-3}/310\approx9.3$ μm.`],
        ['Around 500 nm, visible green', 'That is the Sun at 5800 K.'],
        ['In the ultraviolet', 'Much too hot.'],
        ['In the microwave, around 1 cm', 'That is closer to the 2.7 K cosmic background.'],
      ], 'Cooler bodies peak at longer wavelengths.', 'Wien’s law'),
      mc('interpretation', 'A blue star and a red star have the same radius. What can you conclude?', [
        ['The blue star is hotter and radiates more power per unit area', 'Correct: its spectrum peaks at a shorter wavelength.'],
        ['The red star is hotter', 'Red means a longer peak wavelength, so cooler.'],
        ['They radiate the same power, since the radius is the same', r`Power per area grows as $T^4$.`],
        ['Colour tells us nothing about temperature', 'For a near-blackbody it does, through Wien’s law.'],
      ], 'Colour indicates temperature for thermal sources.', 'Blackbody spectra', 3),
    ],
  },
  {
    id: 'qm-u1-1-2',
    title: 'The Photoelectric Effect',
    core: r`Light shining on a clean metal can knock electrons out. The experiments found three facts that waves could not explain:
1. Below a **threshold frequency**, no electrons come out, however bright the light.
2. Above it, the **maximum kinetic energy** of the electrons grows linearly with frequency and does not depend on intensity.
3. Electrons appear without measurable delay, even in very dim light.

Einstein’s explanation: each photon gives all its energy $hf$ to one electron. The electron needs at least the **work function** $\phi$ of the metal to escape, so
$$K_{\max}=hf-\phi.$$
- The threshold is $f_0=\phi/h$, or wavelength $\lambda_0=hc/\phi$.
- The **stopping voltage** $V_s$ that halts the fastest electrons satisfies $eV_s=K_{\max}$.
- A plot of $V_s$ against $f$ is a straight line of slope $h/e$, the same for every metal. Millikan’s measurements of this slope gave an accurate value of $h$.

Brighter light means more photons, so more electrons, but not faster ones.`,
    terms: [
      ['Work function', r`$\phi$, the minimum energy needed to free an electron from a metal surface.`],
      ['Threshold frequency', r`$f_0=\phi/h$; below it no electrons are emitted.`],
      ['Stopping voltage', r`$V_s$ with $eV_s=K_{\max}$.`],
    ],
    math: [[r`K_{\max}=hf-\phi=eV_s`, 'Einstein’s photoelectric equation.']],
    example: {
      title: 'Violet light on a metal',
      q: 'Light of 400 nm falls on a metal with φ = 2.3 eV. Find the maximum kinetic energy of the electrons and the stopping voltage.',
      a: r`$hf=1239.84/400\approx3.10$ eV, so $K_{\max}=3.10-2.3=0.80$ eV and $V_s=0.80$ V.`,
    },
    pitfall: ['Doubling the intensity doubles the electrons’ maximum kinetic energy.', r`Intensity sets the number of photons. Each electron still receives one photon’s energy, so $K_{\max}$ is unchanged; only the current doubles.`],
    extension: ['Compton scattering', r`X-rays scattered by electrons come out with a longer wavelength, $\Delta\lambda=\frac{h}{m_ec}(1-\cos\theta)$, where $h/m_ec\approx2.43$ pm. Treating the photon as a particle with momentum $h/\lambda$ that collides elastically gives exactly this shift.`],
    checks: [
      { p: 'Fastest electrons have 1.5 eV of kinetic energy. Stopping voltage (V)?', hint: r`$eV_s=K_{\max}$.`, num: 1.5, tol: 0, why: '1.5 eV ↔ 1.5 V.' },
      { p: 'The light intensity doubles at fixed colour. By what factor does K_max change?', hint: 'One photon per electron.', num: 1, tol: 0, why: 'It is unchanged.' },
    ],
    qs: [
      nq('application', 'A metal has work function 2.0 eV. What is its threshold wavelength (nm)?', 619.9, 1, r`$\lambda_0=hc/\phi=1239.84/2.0\approx620$ nm; longer wavelengths eject nothing.`, 'Threshold'),
      nq('application', 'Ultraviolet light of 250 nm falls on a metal with φ = 4.5 eV. Maximum kinetic energy of the electrons (eV)?', 0.459, 0.01, r`$hf=1239.84/250=4.959$ eV, so $K_{\max}=0.459$ eV.`, 'Photoelectric equation'),
      nq('application', r`Stopping voltages are 1.00 V at $7.00\times10^{14}$ Hz and 2.00 V at $9.42\times10^{14}$ Hz. What value of $h$ do they give, in units of $10^{-34}$ J·s?`, 6.62, 0.05, r`$h=e\,\Delta V_s/\Delta f=1.602\times10^{-19}\cdot1.00/(2.42\times10^{14})\approx6.62\times10^{-34}$ J·s.`, 'Measuring h'),
      mc('concept', 'Which observation most directly shows that light energy arrives in packets?', [
        ['K_max depends on frequency but not on intensity', 'Correct.'],
        ['Brighter light gives a larger current', 'Waves could also explain more energy giving more electrons.'],
        ['Metals reflect light', 'Not related to quanta.'],
        ['Electrons are negatively charged', 'Not related to the nature of light.'],
      ], 'Energy per electron is set by the photon, not the beam’s power.', 'Photons'),
      mc('transfer', 'Old black-and-white photo paper can be handled under a dim red safelight but not under dim blue light. Why?', [
        ['Red photons have too little energy to trigger the chemistry, however many there are; blue photons have enough', 'Correct: a threshold per photon.'],
        ['Red light is always dimmer', 'A bright red light would still be safe.'],
        ['Blue light heats the paper', 'Heating is not the mechanism.'],
        ['The paper reflects red light perfectly', 'It need not; the point is the energy per photon.'],
      ], 'A per-photon threshold, like the work function.', 'Threshold'),
      mc('interpretation', 'On a graph of stopping voltage against frequency for two metals, what do the lines share and what differs?', [
        ['Same slope h/e; different intercepts set by the work functions', 'Correct.'],
        ['Same intercept; different slopes', 'The slope is a universal constant.'],
        ['Both are the same line', 'Different work functions shift the line.'],
        ['The lines are curved', r`$V_s=(h/e)f-\phi/e$ is linear.`],
      ], r`$V_s=(h/e)f-\phi/e$.`, 'Millikan plot', 3),
    ],
  },
  {
    id: 'qm-u1-1-3',
    title: 'de Broglie Waves',
    core: r`In 1924 de Broglie proposed that matter, like light, has a wavelength:
$$\lambda=\frac{h}{p}.$$
For an electron accelerated from rest through a voltage $V$, $p=\sqrt{2m_eeV}$, which gives $\lambda\approx1.226/\sqrt{V}$ nm (non-relativistic). At 54 V that is 0.167 nm, comparable to the spacing of atoms in a crystal.

**Evidence.** Davisson and Germer (1927) scattered 54 eV electrons off a nickel crystal and found a diffraction peak at exactly the angle a wave of that wavelength predicts. Electron microscopes use the same idea: shorter wavelengths resolve finer detail.

**Why we do not notice.** For everyday objects $p$ is enormous and $\lambda$ absurdly small: a thrown ball has $\lambda\sim10^{-34}$ m, far below any slit or atom.

**Standing waves and Bohr’s orbits.** If an electron wave must fit around a circular orbit, $n\lambda=2\pi r$. With $\lambda=h/p$ this is $L=pr=n\hbar$, Bohr’s quantisation rule, which gives hydrogen’s energy levels $E_n=-13.6\text{ eV}/n^2$.`,
    terms: [
      ['de Broglie wavelength', r`$\lambda=h/p$, the wavelength associated with a particle of momentum $p$.`],
      ['Electron diffraction', 'Interference of electron waves scattered by a crystal lattice.'],
      ['Reduced Planck constant', r`$\hbar=h/2\pi=1.0546\times10^{-34}$ J·s.`],
    ],
    math: [[r`\lambda=\frac{h}{p}=\frac{h}{\sqrt{2mK}}`, 'de Broglie wavelength (non-relativistic).']],
    example: {
      title: 'Davisson and Germer’s electrons',
      q: 'What is the de Broglie wavelength of an electron accelerated through 54 V?',
      a: r`$\lambda=h/\sqrt{2m_eeV}=1.226/\sqrt{54}\approx0.167$ nm, close to the atomic spacing in nickel, which is why the crystal diffracts it.`,
    },
    pitfall: ['The de Broglie wave is a small physical ripple in the particle’s path.', 'The wave describes probability amplitudes for where the particle is detected (unit 2). The particle does not wiggle along a sinusoidal track.'],
    extension: ['Neutron diffraction', r`“Thermal” neutrons, with kinetic energy about 0.025 eV, have $\lambda\approx0.18$ nm. Because they are neutral and carry a magnetic moment, they are used to map crystal and magnetic structures that X-rays miss.`],
    checks: [
      { p: 'A particle’s momentum doubles. By what factor does its de Broglie wavelength change?', hint: r`$\lambda=h/p$.`, num: 0.5, tol: 0, why: 'It halves.' },
      { p: 'An electron is accelerated through 400 V instead of 100 V. Ratio of the new wavelength to the old?', hint: r`$\lambda\propto1/\sqrt V$.`, num: 0.5, tol: 0, why: r`$\sqrt{100/400}=1/2$.` },
    ],
    qs: [
      nq('application', 'de Broglie wavelength of an electron accelerated through 100 V (nm)?', 0.1226, 0.001, r`$\lambda=1.226/\sqrt{100}\approx0.1226$ nm.`, 'Electron wavelength'),
      nq('application', r`A 0.145 kg baseball moves at 40 m/s. Its de Broglie wavelength, in units of $10^{-34}$ m?`, 1.142, 0.01, r`$\lambda=h/mv=6.626\times10^{-34}/5.8\approx1.14\times10^{-34}$ m: unobservable.`, 'Macroscopic objects'),
      nq('application', r`A neutron ($m=1.675\times10^{-27}$ kg) has kinetic energy 0.025 eV. Its wavelength (nm)?`, 0.181, 0.002, r`$p=\sqrt{2mK}=\sqrt{2\cdot1.675\times10^{-27}\cdot4.005\times10^{-21}}\approx3.66\times10^{-24}$ kg·m/s, so $\lambda=h/p\approx0.181$ nm.`, 'Neutron wavelength'),
      mc('concept', 'An electron and a proton have the same kinetic energy. Which has the longer de Broglie wavelength?', [
        ['The electron, because its momentum is smaller', r`Correct: $p=\sqrt{2mK}$ is smaller for the lighter particle.`],
        ['The proton, because it is heavier', 'Heavier means more momentum at the same energy, so a shorter wavelength.'],
        ['They are equal, since the energies are equal', 'Wavelength depends on momentum, not energy alone.'],
        ['Protons have no wavelength', 'All matter does.'],
      ], r`$\lambda=h/\sqrt{2mK}$.`, 'de Broglie relation'),
      mc('transfer', 'Why can an electron microscope resolve much finer detail than a light microscope?', [
        ['Its electrons have wavelengths thousands of times shorter than visible light', 'Correct: resolution is limited by wavelength.'],
        ['Electrons are smaller than photons', 'Size is not the limit; wavelength is.'],
        ['Electrons travel faster than light', 'They do not.'],
        ['Magnetic lenses have no aberrations', 'They do; the gain comes from wavelength.'],
      ], 'Diffraction limits resolution to about a wavelength.', 'Applications'),
      mc('interpretation', 'Electrons fired at a crystal produce bright spots at specific angles, like X-rays do. What does this show?', [
        ['Electrons interfere like waves, with wavelength h/p', 'Correct: the Davisson–Germer result.'],
        ['The crystal emits its own electrons', 'The spots move when the beam energy changes, as λ = h/p predicts.'],
        ['Electrons are photons', 'They have mass and charge.'],
        ['The crystal is magnetised', 'Not the cause of diffraction peaks.'],
      ], 'Diffraction peaks are the signature of waves.', 'Electron diffraction', 3),
    ],
  },
  {
    id: 'qm-u1-1-4',
    title: 'The Double-Slit Experiment',
    core: r`Send waves through two narrow slits a distance $d$ apart. On a screen at distance $L$, bright fringes appear where the path difference is a whole number of wavelengths, spaced by
$$\Delta y=\frac{\lambda L}{d}.$$

**One particle at a time.** Fire electrons (or photons) so slowly that only one is in the apparatus at once. Each arrives as a single dot at a random place. After many thousands of dots the interference pattern builds up. So:
- each particle is detected at one point, like a particle;
- the **probability** of where it lands follows the interference pattern, like a wave passing through both slits.

**Amplitudes add, not probabilities.** If slit 1 alone gives amplitude $\psi_1$ and slit 2 alone gives $\psi_2$, both open give $|\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+2\,\text{Re}(\psi_1^*\psi_2)$. The last term is the interference.

**Which-path information destroys it.** If any device records which slit each particle used, the fringes vanish and the pattern becomes the plain sum of two single-slit patterns.`,
    terms: [
      ['Interference', 'Adding amplitudes so that the probability shows bright and dark fringes.'],
      ['Probability amplitude', r`A complex number $\psi$ whose squared modulus is a probability.`],
      ['Which-path information', 'Any record, in principle readable, of which slit a particle passed through.'],
    ],
    math: [[r`P=|\psi_1+\psi_2|^2\neq|\psi_1|^2+|\psi_2|^2`, 'Amplitudes add; probabilities do not.'], [r`\Delta y=\lambda L/d`, 'Fringe spacing.']],
    example: {
      title: 'Fringes from laser light',
      q: 'Light of 600 nm passes through slits 0.20 mm apart onto a screen 1.5 m away. Fringe spacing?',
      a: r`$\Delta y=600\times10^{-9}\cdot1.5/(2.0\times10^{-4})=4.5$ mm.`,
    },
    pitfall: ['Each electron goes through one slit; the pattern comes from electrons interfering with each other.', 'The pattern builds up even when electrons pass one at a time, so each one’s amplitude goes through both slits. With only one slit open the fringes vanish.'],
    extension: ['Big molecules interfere too', r`Interference has been seen with C₆₀ molecules (720 atomic mass units) and heavier. The limit is practical: very short wavelengths, and decoherence from stray collisions or emitted heat, which carry away which-path information.`],
    checks: [
      { p: 'Each slit alone gives intensity I₀ at a point. Both open, at a bright fringe, the intensity is how many times I₀?', hint: r`$|\psi+\psi|^2$.`, num: 4, tol: 0, why: r`Amplitudes add: $(2\psi)^2=4|\psi|^2$.` },
      { p: 'Same setup, at a dark fringe: intensity in units of I₀?', hint: 'The amplitudes cancel.', num: 0, tol: 0, why: r`$|\psi-\psi|^2=0$.` },
    ],
    qs: [
      nq('application', 'Light of 500 nm passes through slits 0.25 mm apart to a screen 2.0 m away. Fringe spacing (mm)?', 4.0, 0.01, r`$\Delta y=500\times10^{-9}\cdot2.0/2.5\times10^{-4}=4.0$ mm.`, 'Fringe spacing'),
      nq('application', 'Electrons accelerated through 500 V pass two slits 1.0 μm apart onto a screen 1.0 m away. Fringe spacing (μm)?', 54.8, 0.3, r`$\lambda=1.226/\sqrt{500}\approx0.0548$ nm, so $\Delta y=\lambda L/d\approx5.48\times10^{-5}$ m $=54.8$ μm.`, 'Electron interference'),
      nq('application', r`Each slit alone gives intensity $I_0$ at a point. With both open, the two amplitudes arrive with phase difference $\pi/3$. Intensity in units of $I_0$?`, 3, 0.01, r`$|1+e^{i\pi/3}|^2=2+2\cos(\pi/3)=3$.`, 'Adding amplitudes'),
      mc('concept', 'With both slits open, the number of electrons reaching a dark fringe drops to nearly zero, though each slit alone sends some there. Why?', [
        ['The amplitudes from the two slits cancel there', 'Correct.'],
        ['Electrons from the two slits collide', 'The effect persists one electron at a time.'],
        ['The second slit absorbs electrons', 'Opening a slit cannot absorb electrons headed elsewhere.'],
        ['The detector fails at those points', 'The pattern moves when λ or d changes.'],
      ], 'Destructive interference of amplitudes.', 'Interference'),
      mc('transfer', 'A tiny light source beside the slits scatters a photon off each electron, revealing which slit it used. What happens to the screen pattern?', [
        ['The fringes disappear, leaving the sum of two single-slit patterns', 'Correct.'],
        ['The fringes get sharper', 'Information about the path removes the interference.'],
        ['Nothing changes', 'Readable which-path information destroys the fringes.'],
        ['All electrons go through one slit', 'They split roughly evenly.'],
      ], 'Which-path information kills interference.', 'Complementarity'),
      mc('interpretation', 'An interference pattern builds up dot by dot from single electrons. Which reading is correct?', [
        ['Each detection is a localised event, but the probability of where it occurs shows interference', 'Correct.'],
        ['The electron splits into two halves that later recombine', 'Detectors never find half an electron.'],
        ['Electrons are only waves; the dots are an artefact', 'Each electron is detected at one point.'],
        ['The pattern is caused by the screen', 'It changes with the slit spacing.'],
      ], 'Wave-like probabilities, particle-like detections.', 'Wave–particle duality', 3),
    ],
  },
  {
    id: 'qm-u2-2-1',
    title: 'The Born Interpretation',
    core: r`A quantum state in one dimension is described by a complex **wave function** $\psi(x,t)$. Born’s rule:
$$P(a\le x\le b)=\int_a^b|\psi(x,t)|^2\,dx.$$
So $|\psi|^2$ is a **probability density**, with units of 1/length in one dimension. The wave function itself is not observable: multiplying $\psi$ by a constant phase $e^{i\alpha}$ changes nothing measurable.

**Superposition.** If $\psi_1$ and $\psi_2$ are allowed states, so is $c_1\psi_1+c_2\psi_2$. When $\psi_1$ and $\psi_2$ are states of definite energy (orthonormal), a measurement of energy gives $E_1$ with probability $|c_1|^2$ and $E_2$ with probability $|c_2|^2$.

**Before measurement** the particle does not have a hidden definite position that we merely do not know: interference (the double slit) shows that the amplitudes for different possibilities combine. After a position measurement, a repeat measurement straight away gives the same result: the state has changed (unit 8).`,
    terms: [
      ['Wave function', r`$\psi(x,t)$, a complex amplitude whose squared modulus is a probability density.`],
      ['Probability density', r`$|\psi|^2$; integrating it over a region gives a probability.`],
      ['Superposition', 'A sum of allowed states, itself an allowed state.'],
    ],
    math: [[r`P(a\le x\le b)=\int_a^b|\psi|^2\,dx`, 'Born’s rule.']],
    example: {
      title: 'Middle third of a box',
      q: r`A particle in a box of width $L$ has $\psi=\sqrt{2/L}\sin(\pi x/L)$. What is the probability of finding it in the middle third?`,
      a: r`$\frac{2}{L}\int_{L/3}^{2L/3}\sin^2(\pi x/L)\,dx=\frac13+\frac{\sqrt3}{2\pi}\approx0.609$. A classical particle bouncing at constant speed would give 1/3.`,
    },
    pitfall: [r`$\psi(x)$ is the probability of finding the particle at $x$.`, r`$|\psi|^2$ is a probability **density**. The probability of any exact point is zero; you integrate over an interval. $\psi$ itself can be negative or complex.`],
    extension: ['Why complex numbers?', r`Interference needs relative phases. Real amplitudes could cancel, but time evolution $e^{-iEt/\hbar}$ turns phases continuously, which needs complex values. Only relative phases between parts of a superposition are physical.`],
    checks: [
      { p: r`$\psi=(\psi_1+\psi_2)/\sqrt2$ with orthonormal energy states. Probability of measuring $E_2$?`, hint: r`$|c_2|^2$.`, num: 0.5, tol: 0, why: r`$|1/\sqrt2|^2$.` },
      { p: r`$\psi$ is multiplied by $e^{i\pi/4}$. By what factor do all probabilities change?`, hint: 'A global phase.', num: 1, tol: 0, why: r`$|e^{i\alpha}|^2=1$.` },
    ],
    qs: [
      nq('application', r`For $\psi=\sqrt{2/L}\sin(\pi x/L)$ on $[0,L]$, what is the probability of finding the particle in the middle third?`, 0.609, 0.002, r`$\frac13+\frac{\sqrt3}{2\pi}\approx0.609$.`, 'Born’s rule'),
      nq('application', r`$\psi(x)=\sqrt\kappa\,e^{-\kappa|x|}$. What is the probability that $|x|<1/\kappa$?`, 0.8647, 0.002, r`$2\kappa\int_0^{1/\kappa}e^{-2\kappa x}dx=1-e^{-2}\approx0.865$.`, 'Born’s rule'),
      nq('application', r`$\psi=\frac35\psi_1+\frac{4i}{5}\psi_2$ with orthonormal energy states. Probability of measuring $E_1$?`, 0.36, 0.001, r`$|3/5|^2=0.36$; the factor $i$ does not change $|c_2|^2=0.64$.`, 'Superposition'),
      mc('concept', r`Two states differ only by an overall factor: $\psi_B=e^{i\alpha}\psi_A$. How do their predictions compare?`, [
        ['They are identical for every measurement', 'Correct: a global phase is unobservable.'],
        ['They differ by a factor of α', 'Probabilities use the modulus squared.'],
        ['Only position predictions agree', 'All predictions agree.'],
        ['ψ_B is not normalised', r`$|e^{i\alpha}|=1$ keeps the norm.`],
      ], 'Global phases are unphysical; relative phases matter.', 'Phase'),
      mc('transfer', 'In a scanning tunnelling microscope image, bright spots show where electrons are likely to be. What is the image mapping?', [
        ['Something closely related to |ψ|², the probability density near the surface', 'Correct.'],
        ['The real part of ψ', 'Not observable.'],
        ['The exact paths of electrons', 'Electrons have no definite paths there.'],
        ['The nuclei only', 'The current flows through electron states.'],
      ], 'Measurable densities come from |ψ|².', 'Probability density'),
      mc('interpretation', r`A measurement finds a particle at $x_0$. An identical measurement immediately afterwards will:`, [
        ['Find it at (very nearly) x₀ again', 'Correct: the state has collapsed near x₀.'],
        ['Give a random position drawn from the original |ψ|²', 'Repeated measurements agree.'],
        ['Find nothing', 'The particle is still there.'],
        ['Give the expectation value', 'Single measurements give eigenvalues, not averages.'],
      ], 'Measurement updates the state.', 'Measurement', 3),
    ],
  },
  {
    id: 'qm-u2-2-2',
    title: 'Normalisation',
    core: r`The particle must be somewhere, so a physical wave function must satisfy
$$\int_{-\infty}^{\infty}|\psi(x,t)|^2\,dx=1.$$
To **normalise** a trial function, compute $N=\int|\psi|^2dx$ and divide $\psi$ by $\sqrt N$.

- Only **square-integrable** functions can be normalised. A plane wave $e^{ikx}$ cannot: it is an idealisation, used to build wave packets.
- A function that is zero everywhere is not a state.

**Normalisation is kept in time.** The Schrödinger equation gives the continuity equation
$$\frac{\partial|\psi|^2}{\partial t}+\frac{\partial j}{\partial x}=0,\qquad j=\frac{\hbar}{m}\,\text{Im}\Big(\psi^*\frac{\partial\psi}{\partial x}\Big),$$
so total probability can only flow, not appear or vanish. Normalise once and it stays normalised.

**Superpositions.** For orthonormal $\psi_n$, the state $\sum c_n\psi_n$ is normalised exactly when $\sum|c_n|^2=1$.`,
    terms: [
      ['Normalisation', r`Scaling $\psi$ so that $\int|\psi|^2=1$.`],
      ['Square-integrable', r`$\int|\psi|^2dx$ is finite.`],
      ['Probability current', r`$j=\frac{\hbar}{m}\text{Im}(\psi^*\psi')$, the flow of probability.`],
    ],
    math: [[r`\int|\psi|^2\,dx=1`, 'Normalisation condition.'], [r`\partial_t|\psi|^2+\partial_xj=0`, 'Conservation of probability.']],
    example: {
      title: 'A parabolic trial function',
      q: r`Normalise $\psi=Ax(L-x)$ on $0\le x\le L$ (zero outside).`,
      a: r`$\int_0^Lx^2(L-x)^2dx=L^5/30$, so $A=\sqrt{30/L^5}$.`,
    },
    pitfall: ['Normalising fixes A, including its phase.', r`It fixes only $|A|$. $A$ and $Ae^{i\alpha}$ are equally good; by convention one takes $A$ real and positive.`],
    extension: ['Probability current of a plane wave', r`For $\psi=Ae^{ikx}$, $j=|A|^2\hbar k/m$: density times velocity $p/m$. A plane wave is a steady beam, which is how scattering problems use it (unit 3).`],
    checks: [
      { p: r`Normalise $A(\psi_1+2\psi_2)$ for orthonormal $\psi_n$: what is $A$?`, hint: r`$|A|^2(1+4)=1$.`, num: 0.4472, tol: 0.001, why: r`$A=1/\sqrt5$.` },
      { p: r`$\psi=Ax(L-x)$ with $L=1$: what is $A$?`, hint: r`$A^2/30=1$.`, num: 5.477, tol: 0.002, why: r`$\sqrt{30}$.` },
    ],
    qs: [
      nq('application', r`$\psi=Ae^{-|x|/a}$ with $a=2$ nm. What is $A^2$ in nm⁻¹?`, 0.5, 0.001, r`$\int|\psi|^2=A^2\cdot2\cdot\frac a2=A^2a$, so $A^2=1/a=0.5$ nm⁻¹.`, 'Normalisation'),
      nq('application', r`$\psi=Ae^{-x^2/(2\sigma^2)}$ with $\sigma=1$. What is $A^2$?`, 0.5642, 0.001, r`$\int e^{-x^2/\sigma^2}dx=\sigma\sqrt\pi$, so $A^2=1/\sqrt\pi\approx0.564$.`, 'Gaussian'),
      nq('application', r`$\psi=A(2\psi_1-i\psi_2+2\psi_3)$, orthonormal $\psi_n$. What is $A$?`, 0.3333, 0.001, r`$|A|^2(4+1+4)=1$, so $A=1/3$.`, 'Superposition'),
      mc('concept', 'Why does a normalised state stay normalised as it evolves?', [
        ['The Schrödinger equation implies a continuity equation: probability flows but is conserved', 'Correct.'],
        ['ψ does not change in time', 'It does; its norm does not.'],
        ['We re-normalise at each instant', 'Unnecessary.'],
        ['Only stationary states stay normalised', 'All solutions do.'],
      ], 'Conservation of probability.', 'Probability current'),
      mc('transfer', 'Why can a single plane wave e^{ikx} not represent a real electron?', [
        ['It cannot be normalised: |ψ|² is the same everywhere to infinity', 'Correct; real electrons are wave packets.'],
        ['It has no definite momentum', 'It has exactly momentum ħk.'],
        ['It is not a solution of the Schrödinger equation', 'It solves the free equation.'],
        ['It is purely real', 'It is complex.'],
      ], 'Plane waves are idealisations.', 'Square-integrability'),
      mc('interpretation', 'A trial wave function has ∫|ψ|² dx = 4. What should you do before computing probabilities?', [
        ['Divide ψ by 2', r`Correct: then $\int|\psi|^2=1$.`],
        ['Divide ψ by 4', 'That gives an integral of 1/4.'],
        ['Nothing: probabilities can exceed 1', 'They cannot.'],
        ['Square ψ again', 'Not meaningful.'],
      ], r`Divide by $\sqrt N$.`, 'Normalisation', 3),
    ],
  },
  {
    id: 'qm-u2-2-3',
    title: 'Expectation Values',
    core: r`The **expectation value** of an observable is the average of many measurements on identically prepared systems. For position,
$$\langle x\rangle=\int x\,|\psi|^2\,dx.$$
Every observable has an **operator**:
- position: $\hat x=x$;
- momentum: $\hat p=-i\hbar\,\dfrac{\partial}{\partial x}$;
- energy: $\hat H=\dfrac{\hat p^2}{2m}+V(x)$.

Then $\langle Q\rangle=\int\psi^*\,\hat Q\,\psi\,dx$, with the operator acting on $\psi$ first.

**Useful facts.**
- If $\psi$ is real (up to a constant phase), $\langle p\rangle=0$.
- Multiplying a real $f(x)$ by $e^{ik_0x}$ shifts the momentum: $\langle p\rangle=\hbar k_0$.
- For a superposition of energy eigenstates, $\langle H\rangle=\sum|c_n|^2E_n$.
- **Ehrenfest’s theorem**: $\dfrac{d\langle x\rangle}{dt}=\dfrac{\langle p\rangle}{m}$ and $\dfrac{d\langle p\rangle}{dt}=-\Big\langle\dfrac{\partial V}{\partial x}\Big\rangle$, so averages follow roughly classical laws.`,
    terms: [
      ['Expectation value', r`$\langle Q\rangle=\int\psi^*\hat Q\psi\,dx$, the average over many measurements.`],
      ['Momentum operator', r`$\hat p=-i\hbar\,\partial/\partial x$.`],
      ['Ehrenfest’s theorem', 'Expectation values obey equations like Newton’s laws.'],
    ],
    math: [[r`\langle p\rangle=\int\psi^*\Big(-i\hbar\frac{\partial\psi}{\partial x}\Big)dx`, 'Momentum expectation value.'], [r`\langle H\rangle=\sum_n|c_n|^2E_n`, 'Average energy of a superposition.']],
    example: {
      title: 'Spread in a box',
      q: r`For the box ground state $\psi=\sqrt{2/L}\sin(\pi x/L)$, find $\langle x\rangle$ and $\langle x^2\rangle$.`,
      a: r`By symmetry $\langle x\rangle=L/2$. Integrating, $\langle x^2\rangle=L^2\big(\frac13-\frac{1}{2\pi^2}\big)\approx0.2827L^2$.`,
    },
    pitfall: [r`The expectation value is the most likely result of a single measurement.`, r`It is an average. For a 50/50 mix of energies 1 eV and 4 eV, $\langle E\rangle=2.5$ eV is never measured.`],
    extension: ['Ehrenfest and the classical limit', r`$d\langle p\rangle/dt=-\langle V'(x)\rangle$, which equals $-V'(\langle x\rangle)$ only if $V'$ is linear over the packet. For narrow packets in smooth potentials the centre moves classically; this is how Newton’s laws emerge.`],
    checks: [
      { p: 'A state is an equal mixture of energies 1 eV and 4 eV. ⟨E⟩ (eV)?', hint: 'Weighted average.', num: 2.5, tol: 0, why: r`$\frac12\cdot1+\frac12\cdot4$.` },
      { p: r`A real wave function $\psi(x)$: what is $\langle p\rangle$?`, hint: r`The integrand is $-i\hbar\psi\psi'$, a total derivative.`, num: 0, tol: 0, why: r`$-\frac{i\hbar}{2}[\psi^2]_{-\infty}^\infty=0$.` },
    ],
    qs: [
      nq('application', r`For the box ground state, what is $\langle x^2\rangle/L^2$?`, 0.2827, 0.0005, r`$\frac13-\frac1{2\pi^2}\approx0.2827$.`, 'Expectation values'),
      nq('application', r`$\psi=\frac35\psi_1+\frac45\psi_2$ in a box with $E_n=n^2\cdot1$ eV. What is $\langle E\rangle$ (eV)?`, 2.92, 0.001, r`$0.36\cdot1+0.64\cdot4=2.92$ eV.`, 'Energy expectation'),
      nq('application', r`$\psi=f(x)e^{ik_0x}$ with $f$ real and normalised, $k_0=5\times10^9$ m⁻¹. What is $\langle p\rangle$ in units of $10^{-25}$ kg·m/s?`, 5.273, 0.01, r`$\langle p\rangle=\hbar k_0=1.0546\times10^{-34}\cdot5\times10^9\approx5.27\times10^{-25}$.`, 'Momentum'),
      mc('concept', 'What does ⟨x⟩ mean physically?', [
        ['The average of position measurements over many identically prepared systems', 'Correct.'],
        ['The particle’s actual position before measurement', 'It need not have one.'],
        ['The most probable position', 'That is the peak of |ψ|², often different.'],
        ['The result of one measurement', 'One measurement gives a single random value.'],
      ], 'An ensemble average.', 'Expectation value'),
      mc('transfer', 'A wave packet sits in a uniform force field F. How does ⟨p⟩ change in time?', [
        ['d⟨p⟩/dt = F, exactly as for a classical particle', 'Correct: Ehrenfest’s theorem with a linear potential.'],
        ['⟨p⟩ stays fixed', 'There is a force.'],
        ['⟨p⟩ oscillates', 'Not in a uniform field.'],
        ['Only the spread changes', 'The centre accelerates.'],
      ], 'Ehrenfest’s theorem.', 'Ehrenfest’s theorem'),
      mc('interpretation', r`A measured average energy is $\langle E\rangle=2.92$ eV for the state in this lesson. A single energy measurement can give:`, [
        ['1 eV or 4 eV only', 'Correct: only eigenvalues are possible outcomes.'],
        ['2.92 eV', 'That is the average, not an eigenvalue.'],
        ['Any value between 1 and 4 eV', 'Outcomes are discrete eigenvalues.'],
        ['Always 4 eV, the more likely one', 'It is random, with probability 0.64.'],
      ], 'Outcomes are eigenvalues; ⟨E⟩ is their average.', 'Measurement outcomes', 3),
    ],
  },
  {
    id: 'qm-u2-2-4',
    title: 'The Uncertainty Principle',
    core: r`The **standard deviation** of an observable is $\sigma_Q=\sqrt{\langle Q^2\rangle-\langle Q\rangle^2}$. Heisenberg’s uncertainty principle:
$$\sigma_x\,\sigma_p\ \ge\ \frac{\hbar}{2}.$$
It is not about clumsy measurement. A state narrowly peaked in position is built from a wide range of wavelengths, so its momentum is spread out, and vice versa: position and momentum amplitudes are Fourier transforms of each other.

- A **Gaussian** wave packet has the minimum product, exactly $\hbar/2$.
- The infinite-well ground state has $\sigma_x\sigma_p\approx0.568\hbar$.

**Estimating sizes.** Confining a particle to a region $\Delta x$ forces a momentum spread $\gtrsim\hbar/(2\Delta x)$ and so a kinetic energy of order $(\hbar/\Delta x)^2/2m$. This **zero-point energy** is why atoms do not collapse and why electrons confined to an atom have energies of a few eV.

An energy–time relation $\Delta E\,\Delta t\gtrsim\hbar/2$ connects the lifetime of a state with the spread of its energy, so short-lived states have broad spectral lines.`,
    terms: [
      ['Standard deviation', r`$\sigma_Q=\sqrt{\langle Q^2\rangle-\langle Q\rangle^2}$, the spread of measurement results.`],
      ['Uncertainty principle', r`$\sigma_x\sigma_p\ge\hbar/2$ for every state.`],
      ['Zero-point energy', 'The minimum kinetic energy forced by confinement.'],
    ],
    math: [[r`\sigma_x\sigma_p\ge\frac\hbar2`, 'Heisenberg’s uncertainty relation.']],
    example: {
      title: 'An electron in an atom',
      q: 'An electron is confined to Δx = 0.1 nm. Estimate the smallest spread in its velocity.',
      a: r`$\sigma_p\ge\hbar/(2\sigma_x)=1.0546\times10^{-34}/(2\times10^{-10})\approx5.3\times10^{-25}$ kg·m/s, so $\sigma_v\ge\sigma_p/m_e\approx5.8\times10^5$ m/s, about 580 km/s.`,
    },
    pitfall: ['The uncertainty principle only says our instruments disturb the particle.', 'It is a property of the state itself: no wave function, however prepared, has both spreads small. Measurement disturbance is a separate (related) issue.'],
    extension: ['Fourier pairs everywhere', r`The same mathematics limits signals: a pulse lasting $\Delta t$ has a frequency spread of order $1/\Delta t$. Ultrafast lasers with 10 fs pulses therefore cover a broad band of colours.`],
    checks: [
      { p: r`What is $\sigma_x\sigma_p/\hbar$ for a Gaussian wave packet?`, hint: 'The minimum.', num: 0.5, tol: 0, why: 'Gaussians saturate the bound.' },
      { p: r`What is $\sigma_x\sigma_p/\hbar$ for the infinite-well ground state (3 s.f.)?`, hint: r`$\sigma_x=L\sqrt{1/12-1/2\pi^2}$, $\sigma_p=\pi\hbar/L$.`, num: 0.568, tol: 0.002, why: r`$\pi\sqrt{1/12-1/2\pi^2}\approx0.568$.` },
    ],
    qs: [
      nq('application', 'An electron is confined to σ_x = 0.1 nm. Minimum σ_v (km/s)?', 579, 3, r`$\sigma_v\ge\hbar/(2m_e\sigma_x)=1.0546\times10^{-34}/(2\cdot9.109\times10^{-31}\cdot10^{-10})\approx5.79\times10^5$ m/s.`, 'Uncertainty estimate'),
      nq('application', r`Estimate the kinetic energy $\sigma_p^2/2m_e$ for that minimum $\sigma_p$ (eV).`, 0.953, 0.01, r`$\sigma_p=5.27\times10^{-25}$, so $\sigma_p^2/2m_e\approx1.53\times10^{-19}$ J $\approx0.95$ eV.`, 'Zero-point energy'),
      nq('application', r`An excited state lives about 10 ns. Estimate its energy spread $\hbar/(2\Delta t)$ in units of $10^{-8}$ eV.`, 3.29, 0.02, r`$1.0546\times10^{-34}/(2\times10^{-8})=5.27\times10^{-27}$ J $\approx3.29\times10^{-8}$ eV.`, 'Energy–time'),
      mc('concept', 'Why can no state have both σ_x and σ_p arbitrarily small?', [
        ['Position and momentum amplitudes are Fourier transforms; a narrow function has a wide transform', 'Correct.'],
        ['Measuring position always kicks the particle', 'The bound holds for the state, before any measurement.'],
        ['Particles move too fast to locate', 'Speed is not the reason.'],
        ['Instruments have finite precision', 'Better instruments cannot beat it.'],
      ], 'A property of waves.', 'Uncertainty principle'),
      mc('transfer', 'Why doesn’t the electron in hydrogen spiral into the proton, as classical physics predicts?', [
        ['Squeezing it closer raises its kinetic energy (σ_p ≳ ħ/σ_x) faster than the potential energy falls', 'Correct: the balance sets the atom’s size.'],
        ['The proton repels it at short range', 'The Coulomb force is attractive.'],
        ['It moves too fast to fall', 'A classical orbit would still radiate.'],
        ['Electrons have no charge inside atoms', 'They do.'],
      ], 'Zero-point energy stabilises atoms.', 'Stability of atoms'),
      mc('interpretation', 'A spectral line from a very short-lived excited state is unusually broad. What explains this?', [
        ['A short lifetime means a large energy spread, ΔE ≳ ħ/2Δt', 'Correct.'],
        ['The atom is moving very fast', 'That gives Doppler broadening, a separate effect.'],
        ['The detector is poor', 'The width is intrinsic.'],
        ['The state has a definite energy', 'A decaying state does not.'],
      ], 'Lifetime broadening.', 'Energy–time relation', 3),
    ],
  },
];

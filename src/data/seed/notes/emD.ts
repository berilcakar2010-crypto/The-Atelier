import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Electromagnetism Unit 7: electromagnetic waves.
 * Constants: ε₀ = 8.85 × 10⁻¹² F/m, μ₀ = 4π × 10⁻⁷ T·m/A, c = 3 × 10⁸ m/s,
 * e = 1.6 × 10⁻¹⁹ C, h = 6.626 × 10⁻³⁴ J·s.
 */
export const emD: NoteSpec[] = [
  {
    id: 'em-u7-7-1',
    title: 'Wave Equation',
    core: r`In empty space ($\rho=0$, $\mathbf J=0$) take the curl of Faraday’s law and use the Ampère–Maxwell law:
$$\nabla\times(\nabla\times\mathbf E)=-\frac{\partial}{\partial t}\nabla\times\mathbf B=-\mu_0\varepsilon_0\frac{\partial^2\mathbf E}{\partial t^2}.$$
Since $\nabla\times(\nabla\times\mathbf E)=\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E$ and $\nabla\cdot\mathbf E=0$,
$$\nabla^2\mathbf E=\frac1{c^2}\frac{\partial^2\mathbf E}{\partial t^2},\qquad c=\frac1{\sqrt{\mu_0\varepsilon_0}},$$
and the same for $\mathbf B$. Each component obeys the **wave equation**.

**Solutions.** Any $f(x-ct)$ is a pulse moving at speed $c$ without changing shape. Sinusoidal waves $E_0\cos(kx-\omega t)$ need the **dispersion relation** $\omega=ck$, with wavelength $\lambda=2\pi/k$ and frequency $f=\omega/2\pi$, so $c=f\lambda$.

**Numbers.**
- FM radio at 100 MHz: $\lambda=3$ m and $k=2\pi/3\approx2.09$ rad/m.
- Green light at 500 nm: $f=6\times10^{14}$ Hz.
- $k=10$ rad/m needs $\omega=ck=3\times10^9$ rad/s.
- Sunlight takes about 499 s to cross 1 AU ($1.496\times10^{11}$ m).

**The spectrum.** Radio, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays are all solutions of the same equation, differing only in wavelength.`,
    terms: [
      ['Wave equation', '∇²E = (1/c²)∂²E/∂t².'],
      ['Wavenumber k', '2π/λ, radians per metre.'],
      ['Angular frequency ω', '2πf, radians per second.'],
      ['Dispersion relation', 'ω = ck in vacuum.'],
      ['Electromagnetic spectrum', 'The range of wavelengths from radio to gamma rays.'],
    ],
    math: [
      [r`\nabla^2\mathbf E=\frac1{c^2}\frac{\partial^2\mathbf E}{\partial t^2}`, 'The wave equation in vacuum.'],
      [r`c=f\lambda=\frac{\omega}{k}`, 'Speed, frequency and wavelength.'],
    ],
    example: {
      title: 'An FM wave',
      q: r`A radio station broadcasts at 100 MHz. What are its wavelength and wavenumber?`,
      a: r`$\lambda=c/f=3$ m and $k=2\pi/\lambda\approx2.094$ rad/m.`,
    },
    pitfall: ['“Electromagnetic waves need a medium.”', 'They are self-sustaining field oscillations and travel through vacuum.'],
    extension: ['Lorentz invariance', 'The speed c in the wave equation is the same for all inertial observers, which led Einstein to special relativity.'],
    checks: [
      { p: 'What is the wavelength of a 100 MHz wave, in metres?', hint: r`$\lambda=c/f$.`, num: 3, tol: 0, why: '3 × 10⁸/10⁸ = 3 m.' },
      { p: 'What is its wavenumber, in rad/m? Three decimals.', hint: r`$k=2\pi/\lambda$.`, num: 2.094, tol: 0.001, why: '2π/3 ≈ 2.094.' },
    ],
    qs: [
      nq('application', 'What is the frequency of 500 nm light, in 10¹⁴ Hz?', 6, 0, r`$c/\lambda=6\times10^{14}$ Hz.`, 'Frequency and wavelength'),
      nq('application', 'A wave in vacuum has k = 10 rad/m. What is ω, in 10⁹ rad/s?', 3, 0, r`$\omega=ck$.`, 'Dispersion relation'),
      nq('application', 'How long does light take to travel 1.496 × 10¹¹ m, in seconds? One decimal.', 498.7, 0.5, r`$1.496\times10^{11}/3\times10^8\approx498.7$ s.`, 'Speed of light'),
      mc('concept', 'Which two of Maxwell’s equations combine to give the wave equation?', [
        ['Faraday’s law and the Ampère–Maxwell law', 'Correct.'],
        ['The two Gauss laws', 'They give constraints, not propagation.'],
        ['Coulomb’s law and Biot–Savart', 'Those are static.'],
        ['The continuity equation and Gauss’s law', 'No wave appears.'],
      ], 'Each changing field generates the other.', 'Origin of waves'),
      mc('transfer', 'Why would the waves not exist without the displacement current?', [
        ['A changing E would then make no B, so the fields could not regenerate each other', 'Correct.'],
        ['Charges would vanish', 'Charge is unaffected.'],
        ['c would be infinite', 'There would be no wave at all.'],
        ['Faraday’s law would fail', 'It is separate.'],
      ], 'Both cross-couplings are needed.', 'Role of displacement current'),
      mc('interpretation', 'A pulse described by f(x − ct) is plotted at two times. What will the plots show?', [
        ['The same shape shifted by c times the elapsed time', 'Correct.'],
        ['The pulse spreading out', 'Vacuum waves do not disperse.'],
        ['The pulse shrinking', 'Its shape is fixed.'],
        ['The pulse moving left', 'x − ct moves to +x.'],
      ], 'Rigid translation at speed c.', 'Travelling waves'),
    ],
  },
  {
    id: 'em-u7-7-2',
    title: 'Plane Waves and Polarisation',
    core: r`A **plane wave** travelling along $z$ has
$$\mathbf E=E_0\cos(kz-\omega t)\,\hat{\mathbf x},\qquad \mathbf B=\frac{E_0}{c}\cos(kz-\omega t)\,\hat{\mathbf y}.$$
Maxwell’s equations force three facts: the fields are **transverse** (perpendicular to the direction of travel), $\mathbf E\perp\mathbf B$ with $\mathbf E\times\mathbf B$ along the motion, and $B_0=E_0/c$ (300 V/m goes with 1 μT). The fields are in phase.

**Polarisation** is the direction of $\mathbf E$.
- **Linear:** $\mathbf E$ stays along one line.
- **Circular:** two equal perpendicular components a quarter cycle apart; $\mathbf E$ rotates.
- **Unpolarised:** the direction changes randomly, as in sunlight or a lamp.

**Malus’s law.** An ideal polariser passes the component of $\mathbf E$ along its axis, so the intensity becomes
$$I=I_0\cos^2\theta .$$
At 60° only a quarter passes (25 of 100 W/m²). Unpolarised light loses half at the first polariser (averaging $\cos^2$ gives ½).

**Three polarisers.** Crossed polarisers at 0° and 90° block everything, but inserting one at 45° between them lets through $50\times\tfrac12\times\tfrac12=12.5$ W/m² of 100 W/m² unpolarised.

**Brewster’s angle.** Light reflected at $\theta_B=\arctan(n_2/n_1)$ is fully polarised parallel to the surface: about 56.3° for glass with $n=1.5$.`,
    terms: [
      ['Plane wave', 'A wave whose fields are constant across planes perpendicular to its motion.'],
      ['Transverse wave', 'Fields perpendicular to the direction of travel.'],
      ['Polarisation', 'The direction in which E oscillates.'],
      ['Malus’s law', 'I = I₀cos²θ through an ideal polariser.'],
      ['Brewster’s angle', 'The incidence angle at which reflected light is fully polarised.'],
    ],
    math: [
      [r`B_0=\frac{E_0}{c}`, 'Field amplitudes in a plane wave.'],
      [r`I=I_0\cos^2\theta`, 'Malus’s law.'],
    ],
    example: {
      title: 'Three polarisers',
      q: r`Unpolarised light of 100 W/m² passes polarisers at 0°, 45° and 90°. What comes out?`,
      a: r`$100\to50$ after the first, then $\times\cos^245^\circ$ twice: $50\times\tfrac12\times\tfrac12=12.5$ W/m².`,
    },
    pitfall: ['“A polariser adds polarisation by rotating the light.”', 'An ideal polariser only removes the component across its axis.'],
    extension: ['Polarised sunglasses', 'Glare reflected from water near Brewster’s angle is mostly horizontally polarised, so vertical polarisers block it.'],
    checks: [
      { p: 'Polarised light of 100 W/m² meets a polariser at 60° to its polarisation. What intensity passes, in W/m²?', hint: r`$I=I_0\cos^2\theta$.`, num: 25, tol: 0, why: '100 × 0.25.' },
      { p: 'Unpolarised light of 100 W/m² passes one polariser. What intensity remains, in W/m²?', hint: r`The average of $\cos^2$ is ½.`, num: 50, tol: 0, why: 'Half is removed.' },
    ],
    qs: [
      nq('application', 'Unpolarised 100 W/m² passes polarisers at 0°, 45° and 90°. What intensity emerges, in W/m²? One decimal.', 12.5, 0, r`$50\times\tfrac12\times\tfrac12$.`, 'Three polarisers'),
      nq('application', 'What is Brewster’s angle for light in air meeting glass with n = 1.5, in degrees? Two decimals.', 56.31, 0.01, r`$\arctan1.5\approx56.31^\circ$.`, 'Brewster’s angle'),
      nq('application', 'A plane wave has E₀ = 300 V/m. What is B₀, in μT?', 1, 0, r`$300/3\times10^8=10^{-6}$ T.`, 'Field amplitudes'),
      mc('concept', 'Why are electromagnetic waves in vacuum transverse?', [
        ['∇·E = 0 and ∇·B = 0 forbid field components along the direction of travel', 'Correct.'],
        ['Because they travel at c', 'Speed does not fix direction.'],
        ['Because light is made of photons', 'Classical theory already requires it.'],
        ['They are not always transverse', 'In vacuum they are.'],
      ], 'Zero divergence kills the longitudinal part.', 'Transversality'),
      mc('transfer', 'Two crossed polarisers block all light. A third is inserted between them at 45°. What happens?', [
        ['Some light passes, one eighth of the unpolarised input', 'Correct.'],
        ['Still nothing passes', 'The middle polariser rotates the transmitted axis.'],
        ['All light passes', 'Each polariser removes some.'],
        ['Half passes', 'It is ½ × ½ × ½.'],
      ], '0.5 × cos²45° × cos²45° = 1/8.', 'Malus’s law'),
      mc('interpretation', 'Rotating a polariser in front of a light source leaves the intensity unchanged at half. What does that suggest?', [
        ['The light is unpolarised (or circularly polarised)', 'Correct.'],
        ['The light is linearly polarised', 'Then the intensity would vary as cos²θ.'],
        ['The polariser is broken', 'A working polariser gives this for unpolarised light.'],
        ['The light is not electromagnetic', 'It is.'],
      ], 'No preferred direction, no variation.', 'Testing polarisation'),
    ],
  },
  {
    id: 'em-u7-7-3',
    title: 'Energy and Momentum of Light',
    core: r`In a plane wave the electric and magnetic energy densities are equal, so $u=\varepsilon_0E^2$, and the Poynting vector is $S=cu$. Averaging $\cos^2$ over a cycle gives the **intensity**
$$I=\langle S\rangle=\tfrac12c\varepsilon_0E_0^2 .$$
A wave with $E_0=1000$ V/m carries about 1328 W/m², close to sunlight above the atmosphere (1361 W/m²).

**Point sources.** Power $P$ spreads over spheres: $I=P/(4\pi r^2)$. A 100 W isotropic source gives about 1.99 W/m² at 2 m.

**Momentum.** Light carries momentum density $\mathbf S/c^2$, so a beam delivers momentum $I/c$ per unit area per second. The **radiation pressure** is
$$P_{\text{rad}}=\frac Ic\ \text{(absorbed)},\qquad P_{\text{rad}}=\frac{2I}c\ \text{(reflected)}.$$
Sunlight presses with about 4.54 μPa on an absorber and 9.07 μPa on a mirror. Tiny, but enough to steer solar sails and to shape comet tails.

**Photons.** In quantum terms the wave is a stream of photons of energy $hf$ and momentum $h/\lambda$; at 500 nm each carries $1.325\times10^{-27}$ kg·m/s.`,
    terms: [
      ['Intensity', 'Time-averaged power per unit area, ½cε₀E₀².'],
      ['Radiation pressure', 'Force per unit area exerted by light: I/c or 2I/c.'],
      ['Momentum density', 'S/c², momentum per unit volume of field.'],
      ['Inverse-square spreading', 'I = P/(4πr²) from a point source.'],
      ['Photon momentum', 'h/λ.'],
    ],
    math: [
      [r`I=\tfrac12c\varepsilon_0E_0^2`, 'Intensity of a plane wave.'],
      [r`P_{\text{rad}}=\frac{I}{c}`, 'Radiation pressure on an absorber.'],
    ],
    example: {
      title: 'Pressure of sunlight',
      q: r`Sunlight of 1361 W/m² falls on a perfect mirror. What pressure does it exert?`,
      a: r`$2I/c=2722/3\times10^8\approx9.07\times10^{-6}$ Pa.`,
    },
    pitfall: ['“Light has no mass, so it cannot push.”', 'Light carries momentum without mass; absorbing or reflecting it transfers momentum.'],
    extension: ['Optical tweezers', 'Focused laser light traps and moves tiny beads and cells by radiation forces of piconewtons.'],
    checks: [
      { p: 'What is the intensity of a plane wave with E₀ = 1000 V/m, in W/m²? One decimal.', hint: r`$I=\tfrac12c\varepsilon_0E_0^2$.`, num: 1327.5, tol: 1, why: '0.5 × 3 × 10⁸ × 8.85 × 10⁻¹² × 10⁶ = 1327.5.' },
      { p: 'Sunlight of 1361 W/m² is absorbed. What pressure does it exert, in μPa? Two decimals.', hint: r`$P=I/c$.`, num: 4.54, tol: 0.01, why: '1361/3 × 10⁸ ≈ 4.54 × 10⁻⁶ Pa.' },
    ],
    qs: [
      nq('application', 'The same sunlight hits a perfect mirror. What pressure does it exert, in μPa? Two decimals.', 9.07, 0.01, r`$2I/c\approx9.07\times10^{-6}$ Pa.`, 'Reflection'),
      nq('application', 'A 100 W source radiates equally in all directions. What is the intensity at 2 m, in W/m²? Three decimals.', 1.989, 0.001, r`$100/(4\pi\times4)\approx1.989$.`, 'Point sources'),
      nq('application', 'What is the momentum of a 500 nm photon, in 10⁻²⁷ kg·m/s? Three decimals.', 1.325, 0.001, r`$h/\lambda=6.626\times10^{-34}/5\times10^{-7}$.`, 'Photon momentum'),
      mc('concept', 'Why is the pressure on a mirror twice that on an absorber?', [
        ['Reflection reverses the light’s momentum, transferring twice as much', 'Correct.'],
        ['Mirrors absorb twice as much energy', 'They absorb none.'],
        ['The intensity doubles at a mirror', 'Intensity is the same.'],
        ['Because of interference', 'Momentum transfer explains it.'],
      ], 'Δp = 2p for a reversal.', 'Radiation pressure'),
      mc('transfer', 'A solar sail moves from 1 AU to 2 AU from the Sun. What happens to the radiation pressure on it?', [
        ['It falls to a quarter', 'Correct.'],
        ['It halves', 'Intensity falls as 1/r².'],
        ['It stays the same', 'Sunlight weakens with distance.'],
        ['It doubles', 'It falls.'],
      ], 'P ∝ I ∝ 1/r².', 'Inverse-square spreading'),
      mc('interpretation', 'A light beam’s measured pressure on a surface is 1.5 I/c. What does that suggest about the surface?', [
        ['It reflects about half of the light and absorbs the rest', 'Correct.'],
        ['It is a perfect mirror', 'That gives 2I/c.'],
        ['It is a perfect absorber', 'That gives I/c.'],
        ['The beam is unpolarised', 'Polarisation does not change pressure here.'],
      ], 'Pressure = (1 + R) I/c for reflectance R.', 'Reading radiation pressure'),
    ],
  },
  {
    id: 'em-u7-7-4',
    title: 'Radiation',
    core: r`Static charges and steady currents make fields that fall as $1/r^2$ and carry no energy away. **Accelerated** charges produce, in addition, radiation fields that fall as $1/r$, so their Poynting flux falls as $1/r^2$ and the power through any large sphere stays finite: energy escapes to infinity.

**The Larmor formula.** A charge $q$ with acceleration $a$ (much slower than light) radiates power
$$P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}.$$
An electron accelerating at $10^{18}$ m/s² radiates about $5.68\times10^{-18}$ W. Power grows as $a^2$: doubling $a$ quadruples it.

**Angular pattern.** Radiation is strongest perpendicular to the acceleration and zero along it: intensity $\propto\sin^2\theta$. At $\theta=30^\circ$ it is a quarter of the maximum.

**The oscillating dipole.** A dipole $p_0\cos\omega t$ has acceleration $\propto\omega^2$, so its average power is
$$\langle P\rangle=\frac{p_0^2\omega^4}{12\pi\varepsilon_0c^3}\propto\omega^4 .$$
Doubling the frequency gives 16 times the power. Air molecules scatter blue light much more than red for exactly this reason: the sky is blue.

**Antennas** are oscillating dipoles: currents driven up and down a wire radiate in the doughnut-shaped $\sin^2\theta$ pattern.`,
    terms: [
      ['Radiation field', 'The 1/r part of the field of an accelerated charge.'],
      ['Larmor formula', 'P = q²a²/(6πε₀c³).'],
      ['Dipole radiation', 'Radiation from an oscillating dipole, ∝ ω⁴.'],
      ['Radiation pattern', 'The angular distribution, ∝ sin²θ for a dipole.'],
      ['Rayleigh scattering', 'Scattering by small particles, ∝ ω⁴.'],
    ],
    math: [
      [r`P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}`, 'The Larmor formula.'],
      [r`\frac{dP}{d\Omega}\propto\sin^2\theta`, 'Angular pattern of dipole radiation.'],
    ],
    example: {
      title: 'Why the sky is blue',
      q: r`Compare the dipole scattering of 400 nm and 800 nm light.`,
      a: r`Frequency doubles, so power rises by $2^4=16$: violet-blue light is scattered far more than red.`,
    },
    pitfall: ['“Any moving charge radiates.”', 'Uniform motion does not radiate; only acceleration does.'],
    extension: ['Synchrotron light', 'Electrons circling in a storage ring accelerate centripetally and radiate intense X-rays used in materials science and structural biology.'],
    checks: [
      { p: 'An electron accelerates at 10¹⁸ m/s². What power does it radiate, in 10⁻¹⁸ W? Two decimals.', hint: r`$P=q^2a^2/(6\pi\varepsilon_0c^3)$.`, num: 5.68, tol: 0.01, why: '0.0256/(6π × 8.85 × 10⁻¹² × 2.7 × 10²⁵) ≈ 5.68 × 10⁻¹⁸ W.' },
      { p: 'If the acceleration doubles, by what factor does the radiated power change?', hint: 'P ∝ a².', num: 4, tol: 0, why: '2² = 4.' },
    ],
    qs: [
      nq('application', 'What fraction of its maximum intensity does a dipole radiate at θ = 30° from its axis? Two decimals.', 0.25, 0, r`$\sin^230^\circ=0.25$.`, 'Radiation pattern'),
      nq('application', 'What intensity does a dipole radiate along its own axis (θ = 0)?', 0, 0, r`$\sin^20=0$.`, 'Radiation pattern'),
      nq('application', 'If a dipole’s frequency doubles at fixed amplitude, by what factor does its power change?', 16, 0, r`$\omega^4$: $2^4=16$.`, 'Dipole power'),
      mc('concept', 'Why do only accelerated charges radiate energy to infinity?', [
        ['Only their fields have a 1/r part, whose flux through large spheres stays finite', 'Correct.'],
        ['Moving charges have no field', 'They do.'],
        ['Static fields carry energy away', 'Their flux falls to zero far away.'],
        ['Because of the Lorentz force', 'It is a field effect.'],
      ], 'S ∝ 1/r² from the radiation field gives finite power at infinity.', 'Radiation fields'),
      mc('transfer', 'A vertical radio antenna is driven at its base. Where is reception weakest?', [
        ['Directly above it', 'Correct.'],
        ['Along the horizon', 'That is the strongest direction.'],
        ['At 45° elevation', 'Intensity is half the maximum there.'],
        ['Equally everywhere', 'The pattern is sin²θ.'],
      ], 'No radiation along the dipole axis.', 'Antennas'),
      mc('interpretation', 'Sunsets look red. How does dipole scattering explain it?', [
        ['The long path through air scatters away most blue light, leaving red', 'Correct.'],
        ['The Sun’s colour changes at sunset', 'It does not.'],
        ['Red light is scattered more', 'Blue is scattered more (ω⁴).'],
        ['Clouds absorb blue light', 'Clear skies show it too.'],
      ], 'Strong ω⁴ scattering removes blue along a long path.', 'Rayleigh scattering'),
    ],
  },
];

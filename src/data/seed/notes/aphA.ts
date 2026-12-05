import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Astrophysics Units 1–3: radiative processes, stellar structure and compact
 * objects. Constants: G = 6.674 × 10⁻¹¹ N m²/kg², c = 2.998 × 10⁸ m/s,
 * M☉ = 1.989 × 10³⁰ kg, R☉ = 6.957 × 10⁸ m, L☉ = 3.828 × 10²⁶ W,
 * k = 1.381 × 10⁻²³ J/K, mₚ = 1.673 × 10⁻²⁷ kg, m_H = 1.674 × 10⁻²⁷ kg,
 * σ_T = 6.652 × 10⁻²⁹ m², σ = 5.670 × 10⁻⁸ W m⁻² K⁻⁴, h = 6.626 × 10⁻³⁴ J s,
 * mₑ = 9.109 × 10⁻³¹ kg, 1 yr = 3.156 × 10⁷ s, 1 eV = 1.602 × 10⁻¹⁹ J.
 */
export const aphA: NoteSpec[] = [
  {
    id: 'aph-u1-1-1',
    title: 'Radiative Transfer',
    core: r`**Specific intensity.** The specific intensity $I_\nu$ is the energy per unit time, area, frequency and solid angle carried along a ray. In empty space it does not change along the ray: a surface looks equally bright from any distance, though it covers a smaller solid angle. The flux, which integrates over solid angle, does fall as $1/d^2$. For the Sun, the surface flux $\sigma T^4$ diluted by $(R_\odot/d)^2$ gives about 1361 W/m² at the Earth.

**Optical depth.** Matter removes light with an absorption coefficient: for particles of number density $n$ and cross-section $\sigma$, $d\tau=n\sigma\,ds$. The optical depth $\tau$ counts mean free paths, $\ell=1/(n\sigma)$, along the ray. A beam crossing optical depth $\tau$ keeps the fraction $e^{-\tau}$.

**The equation of transfer.** Along a ray,
$$\frac{dI_\nu}{d\tau_\nu}=-I_\nu+S_\nu,$$
where the source function $S_\nu$ is the ratio of emission to absorption. In thermal equilibrium $S_\nu$ is the Planck function. For a uniform slab with background intensity $I_0$,
$$I=I_0e^{-\tau}+S\,(1-e^{-\tau}).$$
An optically thin slab adds about $S\tau$; a thick one shows only $S$. A cloud with $S>I_0$ appears in emission, one with $S<I_0$ in absorption.

**The photosphere.** We see down to optical depth about 1. In the Eddington approximation the temperature equals the effective temperature at $\tau=2/3$; since deeper layers are hotter and we see deeper at the centre of the disc, the Sun’s limb looks darker.

**Random walks.** A photon scattered $N$ times travels about $\sqrt N\,\ell$ from where it started, so escaping optical depth $\tau\gg1$ takes about $\tau^2$ scatterings. With electron scattering alone at $n_e=10^{30}$ m⁻³, $\ell\approx1.5$ cm and the diffusion time $R_\odot^2/(\ell c)$ is a few thousand years; real opacities are larger, and the true time is of order $10^5$ years.`,
    terms: [
      ['Specific intensity', 'Energy per unit time, area, frequency and solid angle along a ray; constant in empty space.'],
      ['Optical depth', 'The number of mean free paths along a ray; a beam keeps the fraction e^(−τ).'],
      ['Source function', 'The ratio of emission to absorption; the Planck function in thermal equilibrium.'],
      ['Mean free path', 'The average distance between interactions, 1/(nσ).'],
      ['Photosphere', 'The layer, near optical depth 2/3, from which most escaping light leaves.'],
    ],
    math: [
      [r`\frac{dI_\nu}{d\tau_\nu}=-I_\nu+S_\nu`, 'The equation of transfer.'],
      [r`I=I_0e^{-\tau}+S(1-e^{-\tau})`, 'A uniform slab.'],
      [r`\ell=\frac{1}{n\sigma}`, 'Mean free path.'],
    ],
    example: {
      title: 'Seeing through a cloud',
      q: r`A cloud of optical depth 2 and source function $S$ lies in front of a background of intensity $3S$. What intensity emerges?`,
      a: r`$3S e^{-2}+S(1-e^{-2})=S(1+2e^{-2})\approx1.27S$: less than the background, so the cloud is seen in absorption.`,
    },
    pitfall: ['“A star looks fainter from farther away because its surface gets dimmer.”', 'The surface brightness (intensity) is unchanged; the star looks fainter because it covers a smaller solid angle, so its flux falls as 1/d².'],
    extension: ['Why τ = 2/3', 'In a grey atmosphere with the Eddington approximation, T⁴ = (3/4)T_eff⁴(τ + 2/3). The temperature equals T_eff at τ = 2/3, which is where the emergent flux effectively originates.'],
    checks: [
      { p: 'What fraction of a beam passes through an absorber of optical depth 2? Four decimals.', hint: 'The beam keeps e^(−τ).', num: 0.1353, tol: 0.0001, why: 'e⁻² ≈ 0.1353.' },
      { p: 'A slab of optical depth 1 with source function S = 1 has no background light behind it. What intensity emerges? Three decimals.', hint: 'I = S(1 − e^(−τ)).', num: 0.632, tol: 0.001, why: '1 − e⁻¹ ≈ 0.632.' },
    ],
    qs: [
      nq('application', 'What is the photon mean free path for electron scattering at nₑ = 10³⁰ m⁻³, in centimetres? Two decimals.', 1.5, 0.01, r`$\ell=1/(n_e\sigma_T)=1/(10^{30}\times6.652\times10^{-29})\approx0.0150$ m.`, 'Mean free path'),
      nq('application', 'With that mean free path, estimate the diffusion time R☉²/(ℓc) for light to leave the Sun, in years. Nearest 10.', 3400, 10, r`$(6.957\times10^8)^2/(0.01503\times2.998\times10^8)\approx1.07\times10^{11}$ s ≈ 3400 yr.`, 'Optical depth'),
      nq('application', 'The Sun has T = 5772 K. What flux reaches the Earth at 1.496 × 10¹¹ m, in W/m²? Nearest whole number.', 1361, 1, r`$\sigma T^4(R_\odot/d)^2\approx6.29\times10^7\times2.16\times10^{-5}\approx1361$ W/m².`, 'Specific intensity'),
      mc('concept', 'Why does the Sun’s disc look equally bright per unit area from Mercury and from Mars?', [
        ['Specific intensity does not change along a ray in empty space', 'Correct.'],
        ['The Sun emits more light towards Mars', 'Emission does not depend on where the observer is.'],
        ['Interplanetary dust brightens the Sun seen from Mars', 'Dust only dims light.'],
        ['The disc is the same size from both planets', 'It is smaller from Mars; the brightness per area is what stays the same.'],
      ], 'Flux falls with distance because the solid angle shrinks, not the intensity.', 'Specific intensity'),
      mc('transfer', 'A cool cloud lies in front of a hotter star. In which form do the cloud’s lines appear?', [
        ['As absorption lines, because the source function is below the background intensity', 'Correct.'],
        ['As emission lines, because any gas emits', 'It emits, but less than it absorbs from the brighter background.'],
        ['Not at all, because the cloud is transparent', 'At line frequencies the cloud has optical depth.'],
        ['As a continuous spectrum', 'Lines appear exactly where the optical depth is large.'],
      ], 'S < I₀ gives absorption; S > I₀ gives emission.', 'Source function'),
      mc('interpretation', 'Photographs show the Sun darker at its limb than at its centre. What does that show?', [
        ['Temperature falls outwards: at the limb we see higher, cooler layers', 'Correct.'],
        ['The Sun is less dense at its centre', 'Limb darkening is about temperature with depth.'],
        ['The Sun’s limb is farther from us, so dimmer', 'The extra distance is negligible.'],
        ['Sunspots crowd near the limb', 'Limb darkening is seen everywhere round the limb.'],
      ], 'At an oblique angle, τ = 2/3 is reached higher in the atmosphere, where it is cooler.', 'Photosphere'),
    ],
  },
  {
    id: 'aph-u1-1-2',
    title: 'Line Formation and Broadening',
    core: r`**Where lines come from.** Atoms absorb and emit at frequencies $\nu=\Delta E/h$ between their levels. How strong a line is depends on how many atoms sit in the lower level. In thermal equilibrium the Boltzmann equation gives
$$\frac{n_2}{n_1}=\frac{g_2}{g_1}e^{-\Delta E/kT},$$
with statistical weights $g$ (for hydrogen, $g_n=2n^2$). At 10 000 K only about 3 in 100 000 hydrogen atoms are in level 2, ready to absorb Balmer lines; the Saha equation adds how many atoms are ionised.

**Natural broadening.** A level that lives for time $\tau$ has an energy spread $\hbar/\tau$, so the line has a Lorentzian profile of full width
$$\Delta\nu=\frac{1}{2\pi\tau}.$$
For $\tau=10^{-8}$ s this is about 16 MHz, tiny compared with the frequency.

**Thermal (Doppler) broadening.** Atoms move with typical speed $v_0=\sqrt{2kT/m}$, shifting the line by $\Delta\lambda/\lambda=v/c$. The profile is Gaussian with width $\Delta\lambda_D=\lambda v_0/c$. Hydrogen at 10 000 K has $v_0\approx12.8$ km/s, giving about 0.028 nm for H$\alpha$. Heavier atoms have narrower lines, as $1/\sqrt m$.

**Pressure broadening.** Collisions interrupt emission and perturb levels, adding Lorentzian wings that grow with density. Dense dwarf atmospheres give broader lines than the thin atmospheres of giants: this is how luminosity classes are told apart.

**The Voigt profile.** The real profile convolves the Gaussian core with the Lorentzian wings. Near the centre Doppler broadening dominates; far out, the slowly falling Lorentzian wings take over.`,
    terms: [
      ['Boltzmann equation', 'The ratio of populations of two levels in thermal equilibrium: (g₂/g₁)e^(−ΔE/kT).'],
      ['Natural broadening', 'Line width from the finite lifetime of a level, Δν = 1/(2πτ).'],
      ['Doppler broadening', 'Line width from thermal motion, Δλ/λ = √(2kT/m)/c.'],
      ['Pressure broadening', 'Line width from collisions, larger in denser gas.'],
      ['Voigt profile', 'A Gaussian core convolved with Lorentzian wings.'],
    ],
    math: [
      [r`\frac{n_2}{n_1}=\frac{g_2}{g_1}e^{-\Delta E/kT}`, 'Boltzmann equation.'],
      [r`\Delta\lambda_D=\frac{\lambda}{c}\sqrt{\frac{2kT}{m}}`, 'Doppler width.'],
      [r`\Delta\nu=\frac{1}{2\pi\tau}`, 'Natural width.'],
    ],
    example: {
      title: 'How wide is Hα?',
      q: r`Estimate the Doppler width of H$\alpha$ (656.28 nm) in gas at 10 000 K.`,
      a: r`$v_0=\sqrt{2kT/m_H}\approx12.85$ km/s, so $\Delta\lambda_D=656.28\times12.85/299\,800\approx0.028$ nm.`,
    },
    pitfall: ['“The Balmer lines are strongest in the hottest stars, because hotter gas excites more atoms.”', 'Heating raises the level-2 population, but above about 10 000 K hydrogen ionises; Balmer lines peak in A stars.'],
    extension: ['Turbulence', 'Large-scale motions add a turbulent speed ξ in quadrature: v₀² = 2kT/m + ξ². Because ξ does not depend on mass, comparing lines of light and heavy elements separates temperature from turbulence.'],
    checks: [
      { p: 'What is the thermal speed √(2kT/m) of hydrogen at 10 000 K, in km/s? Two decimals.', hint: 'Use m_H = 1.674 × 10⁻²⁷ kg.', num: 12.85, tol: 0.01, why: '√(2 × 1.381 × 10⁻²³ × 10⁴ / 1.674 × 10⁻²⁷) ≈ 12 845 m/s.' },
      { p: 'What is the Doppler width of Hα (656.28 nm) at that speed, in picometres? One decimal.', hint: 'Δλ = λv₀/c.', num: 28.1, tol: 0.1, why: '656.28 nm × 12 845/2.998 × 10⁸ ≈ 0.0281 nm.' },
    ],
    qs: [
      nq('application', 'For hydrogen at 10 000 K, what is n₂/n₁ (ΔE = 10.2 eV, g₂/g₁ = 4), in units of 10⁻⁵? Two decimals.', 2.91, 0.02, r`$kT=0.8617$ eV, $4e^{-10.2/0.8617}\approx2.91\times10^{-5}$.`, 'Boltzmann equation'),
      nq('application', 'A level has lifetime 10⁻⁸ s. What is the natural line width, in MHz? One decimal.', 15.9, 0.1, r`$1/(2\pi\times10^{-8})\approx1.59\times10^7$ Hz.`, 'Natural broadening'),
      nq('application', 'Iron atoms (56 m_H) and hydrogen share the same temperature. What is the ratio of their Doppler widths, iron to hydrogen? Four decimals.', 0.1336, 0.0001, r`$\sqrt{1/56}\approx0.1336$.`, 'Doppler broadening'),
      mc('concept', 'Why are spectral lines wider in hotter gas?', [
        ['Faster thermal motions spread the Doppler shifts', 'Correct.'],
        ['Hotter atoms have shorter-lived levels', 'Natural widths do not depend on temperature.'],
        ['Hot gas has more atoms per volume', 'Temperature alone does not set density.'],
        ['Hotter atoms are heavier', 'Atomic masses do not change with temperature.'],
      ], 'Δλ_D grows as √T.', 'Doppler broadening'),
      mc('transfer', 'Two stars have the same temperature, but one is a giant and the other a dwarf. Whose lines are narrower?', [
        ['The giant’s: its thin atmosphere has less pressure broadening', 'Correct.'],
        ['The dwarf’s: it is smaller, so its lines are smaller', 'Line width does not scale with the star’s size.'],
        ['They are identical, because the temperatures match', 'Pressure broadening also depends on density.'],
        ['The giant’s, because giants rotate faster', 'Giants usually rotate slowly; the point is pressure.'],
      ], 'Line widths at fixed temperature measure surface gravity: luminosity classes.', 'Pressure broadening'),
      mc('interpretation', 'A strong line has a Gaussian core but wings that fall off slowly. What does that show?', [
        ['A Voigt profile: Doppler broadening in the core, damping in the wings', 'Correct.'],
        ['Two separate clouds at different speeds', 'That would give two cores, not slow wings.'],
        ['A faulty spectrograph', 'Voigt wings are expected in real stars.'],
        ['The star is cooler in its wings', 'Wings are in frequency, not in position on the star.'],
      ], 'A Lorentzian falls as 1/Δν², far more slowly than a Gaussian.', 'Voigt profile'),
    ],
  },
  {
    id: 'aph-u2-2-1',
    title: 'Hydrostatic Equilibrium',
    core: r`**The balance.** A star that is neither expanding nor collapsing has, at every radius, a pressure gradient that holds up the layers above:
$$\frac{dP}{dr}=-\frac{G\,m(r)\,\rho(r)}{r^2},\qquad\frac{dm}{dr}=4\pi r^2\rho.$$
Replacing derivatives by ratios gives an estimate of the central pressure, $P_c\sim GM^2/R^4$: about $10^{15}$ Pa for the Sun (detailed models give about $2\times10^{16}$ Pa, since the core is far denser than average).

**The virial theorem.** For a star in equilibrium, $2K+U=0$, where $K$ is the thermal kinetic energy and $U$ the gravitational energy ($U=-\tfrac35GM^2/R$ for a uniform sphere). With $K=\tfrac32NkT$ and $N=M/(\mu m_H)$, the mean temperature is
$$T\approx\frac{GM\mu m_H}{5kR},$$
about 3 million K for the Sun with $\mu=0.6$. The total energy $E=U/2$ is negative: a star that loses energy contracts and heats up.

**Time scales.**
- The dynamical (free-fall) time, $t_{\rm dyn}\sim\sqrt{R^3/GM}$, is about half an hour for the Sun.
- The Kelvin–Helmholtz time, $t_{KH}\sim GM^2/(RL)$, is how long contraction alone could power the Sun: about 30 million years, far less than the age of the Earth.
- The nuclear time (topic 2.2) is about 10 billion years.

**Polytropes.** If $P=K\rho^{1+1/n}$, hydrostatic equilibrium becomes the Lane–Emden equation
$$\frac{1}{\xi^2}\frac{d}{d\xi}\Big(\xi^2\frac{d\theta}{d\xi}\Big)=-\theta^n,$$
with $\rho=\rho_c\theta^n$. Its first zero $\xi_1$ marks the surface; $n=1$ gives $\xi_1=\pi$ exactly. Larger $n$ means a more centrally concentrated star: $n=3$ (a fair model of the Sun) has a central density 54 times its mean.`,
    terms: [
      ['Hydrostatic equilibrium', 'Pressure gradient balancing gravity at every radius.'],
      ['Virial theorem', 'For a bound system in equilibrium, 2K + U = 0.'],
      ['Kelvin–Helmholtz timescale', 'How long gravitational contraction could supply the luminosity, GM²/(RL).'],
      ['Dynamical timescale', 'The free-fall time √(R³/GM) on which a star responds to imbalance.'],
      ['Polytrope', 'A model star with P ∝ ρ^(1 + 1/n), described by the Lane–Emden equation.'],
    ],
    math: [
      [r`\frac{dP}{dr}=-\frac{Gm\rho}{r^2}`, 'Hydrostatic equilibrium.'],
      [r`2K+U=0`, 'Virial theorem.'],
      [r`t_{KH}\sim\frac{GM^2}{RL}`, 'Kelvin–Helmholtz time.'],
    ],
    example: {
      title: 'How hot is the Sun inside?',
      q: r`Use the virial theorem to estimate the Sun’s mean internal temperature, with $\mu=0.6$.`,
      a: r`$T\approx GM\mu m_H/(5kR)=\dfrac{6.674\times10^{-11}\times1.989\times10^{30}\times0.6\times1.674\times10^{-27}}{5\times1.381\times10^{-23}\times6.957\times10^8}\approx2.8\times10^6$ K.`,
    },
    pitfall: ['“A star that radiates energy away must cool down.”', 'By the virial theorem a star losing energy contracts and its interior heats: self-gravitating gas has negative heat capacity.'],
    extension: ['The Kelvin–Helmholtz problem', 'In the nineteenth century, a 30-million-year Sun clashed with geology and evolution, which needed far longer. Nuclear energy, discovered in the twentieth century, resolved the conflict.'],
    checks: [
      { p: 'Estimate the Sun’s central pressure as GM²/R⁴, in units of 10¹⁴ Pa. One decimal.', hint: 'Use M☉ and R☉.', num: 11.3, tol: 0.1, why: '6.674 × 10⁻¹¹ × (1.989 × 10³⁰)²/(6.957 × 10⁸)⁴ ≈ 1.13 × 10¹⁵ Pa.' },
      { p: 'What is the Sun’s Kelvin–Helmholtz time GM²/(RL), in millions of years? One decimal.', hint: 'Use L☉ = 3.828 × 10²⁶ W and 1 yr = 3.156 × 10⁷ s.', num: 31.4, tol: 0.1, why: '≈ 9.91 × 10¹⁴ s ≈ 31.4 Myr.' },
    ],
    qs: [
      nq('application', 'What is the Sun’s mean density, in kg/m³? Nearest whole number.', 1410, 1, r`$M/(\tfrac43\pi R^3)\approx1410$ kg/m³.`, 'Hydrostatic equilibrium'),
      nq('application', 'What is the Sun’s dynamical time √(R³/GM), in minutes? One decimal.', 26.5, 0.1, r`$\sqrt{(6.957\times10^8)^3/(6.674\times10^{-11}\times1.989\times10^{30})}\approx1593$ s.`, 'Dynamical timescale'),
      nq('application', 'Using T ≈ GMμm_H/(5kR) with μ = 0.6, what is the Sun’s mean internal temperature, in millions of kelvin? Two decimals.', 2.78, 0.01, r`$\approx2.78\times10^6$ K.`, 'Virial theorem'),
      mc('concept', 'What does hydrostatic equilibrium balance?', [
        ['The outward push of the pressure gradient against the inward pull of gravity', 'Correct.'],
        ['The energy made by fusion against the energy radiated', 'That is thermal equilibrium, a different balance.'],
        ['Radiation pressure against magnetic pressure', 'Gas pressure usually dominates in ordinary stars.'],
        ['The star’s rotation against gravity', 'Most stars rotate far too slowly for that.'],
      ], 'dP/dr = −Gmρ/r² at every radius.', 'Hydrostatic equilibrium'),
      mc('transfer', 'A protostar radiates but has no fusion yet. What happens to its central temperature?', [
        ['It rises as the protostar contracts', 'Correct.'],
        ['It falls as energy is lost', 'Self-gravitating gas heats as it loses energy.'],
        ['It stays fixed until fusion starts', 'Contraction changes the virial temperature.'],
        ['It oscillates wildly', 'Contraction is slow, on the Kelvin–Helmholtz time.'],
      ], 'Half the gravitational energy released heats the gas; the other half is radiated.', 'Virial theorem'),
      mc('interpretation', 'An n = 3 polytrope has central density 54 times its mean; an n = 1 polytrope only about 3.3 times. What does that say?', [
        ['Higher-index stars are much more centrally concentrated', 'Correct.'],
        ['n = 3 stars are 54 times more massive', 'The ratio compares densities in one star.'],
        ['n = 1 stars are hotter', 'The index describes the pressure–density relation, not the temperature.'],
        ['The two models disagree, so one must be wrong', 'They describe different stars.'],
      ], 'A softer equation of state lets matter sink towards the centre.', 'Polytrope'),
    ],
  },
  {
    id: 'aph-u2-2-2',
    title: 'Energy Generation and Transport',
    core: r`**Fusion.** Stars on the main sequence fuse hydrogen into helium. Four hydrogen atoms (4 × 1.007825 u) become one helium atom (4.002603 u), releasing
$$\Delta m\,c^2=0.028697\ {\rm u}\times931.494\ {\rm MeV/u}\approx26.73\ {\rm MeV},$$
or 0.71 % of the mass. To shine at $L_\odot$ the Sun converts about 4.3 billion kg of mass into energy every second, burning about 600 billion kg of hydrogen.

**Two routes.**
- The **proton–proton chain** dominates in the Sun. Its rate grows roughly as $T^4$.
- The **CNO cycle** uses carbon, nitrogen and oxygen as catalysts and grows roughly as $T^{17}$. It dominates in stars above about 1.3 M☉. The steep temperature dependence concentrates energy release in the centre, which makes their cores convective.

**Lifetimes.** Main-sequence stars roughly obey $L\propto M^{3.5}$. The fuel is proportional to $M$, so the lifetime scales as
$$t\propto\frac{M}{L}\propto M^{-2.5}.$$
With the Sun lasting about 10 billion years, a 10 M☉ star lasts about 30 million.

**Transport.** Energy leaves the core by:
- **radiation**, a slow diffusion of photons whose rate depends on the opacity;
- **convection**, where hot gas rises bodily, taking over when the temperature gradient is too steep for radiation (as in the Sun’s outer 30 % and in massive stars’ cores).

The photons emerging today were made in the core tens of thousands of years or more ago, after countless absorptions and re-emissions; the neutrinos made in the same reactions leave in about two seconds.`,
    terms: [
      ['Proton–proton chain', 'The sequence that fuses hydrogen into helium in the Sun, rate about ∝ T⁴.'],
      ['CNO cycle', 'Hydrogen fusion catalysed by carbon, nitrogen and oxygen, rate about ∝ T¹⁷.'],
      ['Mass–luminosity relation', 'For main-sequence stars, roughly L ∝ M^3.5.'],
      ['Radiative diffusion', 'Energy transport by photons random-walking outwards.'],
      ['Convection', 'Energy transport by rising hot and sinking cool gas.'],
    ],
    math: [
      [r`E=(4m_H-m_{He})c^2\approx26.73\ {\rm MeV}`, 'Energy per helium nucleus made.'],
      [r`L\propto M^{3.5}`, 'Mass–luminosity relation.'],
      [r`t\propto M^{-2.5}`, 'Main-sequence lifetime.'],
    ],
    example: {
      title: 'How long does a massive star live?',
      q: 'The Sun lasts about 10 billion years on the main sequence. Estimate the lifetime of a 10 M☉ star.',
      a: r`$t=10\ {\rm Gyr}\times10^{-2.5}\approx0.032$ Gyr, about 32 million years.`,
    },
    pitfall: ['“More massive stars live longer because they have more fuel.”', 'Fuel grows as M but luminosity as M^3.5: massive stars burn far faster and die young.'],
    extension: ['Solar neutrinos', 'Detectors counting solar neutrinos found only a third to a half of those predicted. The shortfall was explained by neutrino oscillations, confirming the solar models.'],
    checks: [
      { p: 'What percentage of the mass of four hydrogen atoms is released when they fuse into helium? Three decimals.', hint: '(4 × 1.007825 − 4.002603)/(4 × 1.007825).', num: 0.712, tol: 0.001, why: '0.028697/4.0313 ≈ 0.712 %.' },
      { p: 'How much energy, in MeV, does making one helium nucleus release? Two decimals.', hint: '1 u = 931.494 MeV/c².', num: 26.73, tol: 0.01, why: '0.028697 × 931.494 ≈ 26.73 MeV.' },
    ],
    qs: [
      nq('application', 'With t ∝ M^(−2.5) and 10 Gyr for the Sun, how long does a 10 M☉ star last on the main sequence, in millions of years? One decimal.', 31.6, 0.1, r`$10^4\times10^{-2.5}$ Myr ≈ 31.6 Myr.`, 'Mass–luminosity relation'),
      nq('application', 'How much hydrogen does the Sun burn per second, in units of 10¹¹ kg? Two decimals.', 5.98, 0.01, r`$L/(0.00712c^2)=3.828\times10^{26}/(0.00712\times8.988\times10^{16})\approx5.98\times10^{11}$ kg/s.`, 'Proton–proton chain'),
      nq('application', 'With L ∝ M^3.5, how many times more luminous than the Sun is a 2 M☉ star? One decimal.', 11.3, 0.1, r`$2^{3.5}\approx11.3$.`, 'Mass–luminosity relation'),
      mc('concept', 'Why do massive stars have convective cores?', [
        ['The CNO cycle’s steep temperature dependence concentrates the energy release', 'Correct.'],
        ['Their cores are cooler than the Sun’s', 'They are hotter.'],
        ['Their opacity is zero', 'Then radiation would carry everything.'],
        ['They rotate faster', 'Rotation is not the reason.'],
      ], 'A rate ∝ T¹⁷ produces a gradient too steep for radiation alone.', 'CNO cycle'),
      mc('transfer', 'The opacity in a star’s envelope suddenly doubles. How does radiative transport respond?', [
        ['Photons diffuse more slowly, steepening the temperature gradient, possibly triggering convection', 'Correct.'],
        ['Photons diffuse faster', 'Higher opacity shortens the mean free path.'],
        ['Nothing changes', 'The diffusion rate depends on opacity.'],
        ['Fusion stops', 'Fusion is set by the core, not the envelope opacity.'],
      ], 'Large opacity is why the Sun’s outer envelope is convective.', 'Radiative diffusion'),
      mc('interpretation', 'Solar neutrinos leave the core in seconds, while photons take a very long time. What do neutrinos tell us?', [
        ['What the core is doing now', 'Correct.'],
        ['What the core was doing long ago', 'That is what surface light tells us.'],
        ['Nothing, as they do not interact', 'They interact rarely, but detectors do catch them.'],
        ['The temperature of the surface', 'They come from the core.'],
      ], 'Neutrinos escape almost freely, so they report the present core.', 'Radiative diffusion'),
    ],
  },
  {
    id: 'aph-u3-3-1',
    title: 'White Dwarfs and Degeneracy',
    core: r`**Degeneracy pressure.** Electrons are fermions: no two can share a quantum state. When matter is squeezed, electrons are forced into states of higher and higher momentum, up to the Fermi momentum
$$p_F=\hbar(3\pi^2n_e)^{1/3}.$$
Their motion gives a pressure that does not depend on temperature. In the non-relativistic regime $P\propto n_e^{5/3}$, and the Fermi energy is $E_F=p_F^2/2m_e$.

**White dwarfs.** A white dwarf is the carbon–oxygen core of a star like the Sun, held up by electron degeneracy. A typical one has 0.6 M☉ in a sphere of radius about 8700 km, close to the Earth’s size, giving a mean density of about $4\times10^8$ kg/m³. For a carbon–oxygen mix there are two nucleons per electron ($\mu_e=2$), so $n_e=\rho/(2m_u)$.

**Mass and radius.** Balancing degeneracy pressure against gravity gives, for non-relativistic electrons,
$$R\propto M^{-1/3}:$$
more massive white dwarfs are smaller. As mass grows the electrons become relativistic, the pressure softens to $P\propto n_e^{4/3}$, and no radius can balance gravity above the Chandrasekhar mass
$$M_{\rm Ch}\approx\frac{5.83}{\mu_e^2}\,M_\odot\approx1.46\,M_\odot\quad(\mu_e=2).$$

**Cooling.** With no fusion, a white dwarf only cools, slowly, through its thin non-degenerate envelope. The coolest ones constrain the age of the Galaxy’s disc.

**Beyond the limit.** A white dwarf pushed over the limit by accretion from a companion can explode as a type Ia supernova, the standard candle of topic 4.2 in Cosmology.`,
    terms: [
      ['Pauli exclusion principle', 'No two fermions can occupy the same quantum state.'],
      ['Electron degeneracy', 'Pressure from electrons filling momentum states up to p_F, independent of temperature.'],
      ['Fermi energy', 'The energy of the highest filled electron state, p_F²/2mₑ when non-relativistic.'],
      ['White dwarf', 'A stellar remnant of up to about 1.4 M☉ held up by electron degeneracy.'],
      ['Chandrasekhar limit', 'The maximum white-dwarf mass, 5.83/μₑ² M☉ ≈ 1.46 M☉.'],
    ],
    math: [
      [r`p_F=\hbar(3\pi^2n_e)^{1/3}`, 'Fermi momentum.'],
      [r`R\propto M^{-1/3}`, 'Non-relativistic mass–radius relation.'],
      [r`M_{\rm Ch}\approx5.83\,\mu_e^{-2}M_\odot`, 'Chandrasekhar mass.'],
    ],
    example: {
      title: 'Density of a white dwarf',
      q: 'Find the mean density of a 0.6 M☉ white dwarf of radius 8700 km.',
      a: r`$0.6\times1.989\times10^{30}/(\tfrac43\pi(8.7\times10^6)^3)\approx4.3\times10^8$ kg/m³: a teaspoon would weigh about two tonnes.`,
    },
    pitfall: ['“Adding mass to a white dwarf makes it bigger, like adding sand to a pile.”', 'Degenerate stars shrink as they gain mass: R ∝ M^(−1/3), down to zero radius at the Chandrasekhar limit in the ideal model.'],
    extension: ['Why 4/3 is fatal', 'With P ∝ ρ^(4/3), both pressure support and gravity scale as 1/R⁴, so shrinking does not help; only one mass balances, and above it collapse proceeds.'],
    checks: [
      { p: 'What is the Chandrasekhar mass 5.83/μₑ² M☉ for μₑ = 2? Two decimals.', hint: '5.83/4.', num: 1.46, tol: 0.01, why: '5.83/4 ≈ 1.46 M☉.' },
      { p: 'What is the mean density of a 0.6 M☉ white dwarf of radius 8700 km, in units of 10⁸ kg/m³? Two decimals.', hint: 'M/(4πR³/3).', num: 4.33, tol: 0.01, why: '1.193 × 10³⁰/2.758 × 10²¹ ≈ 4.33 × 10⁸ kg/m³.' },
    ],
    qs: [
      nq('application', 'A 0.6 M☉ white dwarf has radius 8700 km. With R ∝ M^(−1/3), what is the radius of a 1.0 M☉ white dwarf, in km? Nearest 10.', 7340, 10, r`$8700\times(1/0.6)^{-1/3}\approx7340$ km.`, 'White dwarf'),
      nq('application', 'Carbon–oxygen matter at ρ = 10⁹ kg/m³ with μₑ = 2 (m_u = 1.661 × 10⁻²⁷ kg). What is nₑ, in units of 10³⁵ m⁻³? Two decimals.', 3.01, 0.01, r`$10^9/(2\times1.661\times10^{-27})\approx3.01\times10^{35}$ m⁻³.`, 'Electron degeneracy'),
      nq('application', 'What is the non-relativistic Fermi energy at nₑ = 10³⁴ m⁻³, in keV? One decimal.', 16.9, 0.1, r`$p_F=\hbar(3\pi^2\times10^{34})^{1/3}$, $E_F=p_F^2/2m_e\approx2.71\times10^{-15}$ J ≈ 16.9 keV.`, 'Fermi energy'),
      mc('concept', 'Why does a white dwarf not need to be hot to resist gravity?', [
        ['Degeneracy pressure comes from the Pauli principle, not from thermal motion', 'Correct.'],
        ['Its core still fuses helium', 'White dwarfs have no fusion.'],
        ['Its rotation holds it up', 'Rotation is minor.'],
        ['Its magnetic field supports it', 'Fields are minor for support.'],
      ], 'Electrons are forced into high-momentum states even at zero temperature.', 'Pauli exclusion principle'),
      mc('transfer', 'A white dwarf in a binary slowly accretes gas. What happens to its radius before it reaches the limit?', [
        ['It shrinks', 'Correct.'],
        ['It grows', 'Degenerate stars shrink as mass grows.'],
        ['It stays the same', 'R depends on M.'],
        ['It grows, then shrinks', 'The relation is monotonic.'],
      ], 'R ∝ M^(−1/3), and steeper near the limit.', 'White dwarf'),
      mc('interpretation', 'No white dwarf has been found with mass well above 1.4 M☉. What does that support?', [
        ['The Chandrasekhar limit set by relativistic degeneracy', 'Correct.'],
        ['That stars never exceed 1.4 M☉', 'Many stars are far more massive.'],
        ['That white dwarfs lose mass as they cool', 'Cooling does not change mass.'],
        ['That surveys are biased against them', 'Massive white dwarfs would be no harder to find.'],
      ], 'Heavier remnants become neutron stars or black holes.', 'Chandrasekhar limit'),
    ],
  },
  {
    id: 'aph-u3-3-2',
    title: 'Neutron Stars and Pulsars',
    core: r`**Neutron stars.** Above the Chandrasekhar limit a collapsing core squeezes electrons onto protons, making neutrons. Neutron degeneracy and nuclear forces halt the collapse at a radius of about 12 km for 1.4 M☉: a mean density of about $4\times10^{17}$ kg/m³, more than the density inside an atomic nucleus. The maximum mass is uncertain, around 2–2.3 M☉.

**Spin and field.** A collapsing core keeps its angular momentum and magnetic flux, so the neutron star spins fast and has a field of $10^8$–$10^{11}$ T. It cannot spin faster than the breakup rate where gravity just holds the equator, $\Omega^2R^3=GM$, a period of about half a millisecond for 1.4 M☉ and 12 km.

**Pulsars.** A rotating magnetised neutron star beams radio waves from its magnetic poles; if the beam sweeps the Earth we see pulses with period $P$. The pulsar slows down, $\dot P>0$, as magnetic dipole radiation and a wind carry off rotational energy:
$$L_{\rm sd}=-\frac{d}{dt}\Big(\frac12I\Omega^2\Big)=\frac{4\pi^2I\dot P}{P^3},$$
with moment of inertia $I\approx10^{38}$ kg m².

**What P and Ṗ tell us.**
- The surface field: $B\approx3.2\times10^{15}\sqrt{P\dot P}$ T.
- The characteristic age: $\tau_c=P/(2\dot P)$, the age if the pulsar was born spinning much faster.
For the Crab pulsar, $P=0.0334$ s and $\dot P=4.2\times10^{-13}$: $\tau_c\approx1260$ years (the supernova was seen in 1054), $B\approx4\times10^8$ T and $L_{\rm sd}\approx4.5\times10^{31}$ W, enough to light the whole Crab Nebula.

**Kinds of neutron star.** Magnetars have fields of $10^{10}$–$10^{11}$ T; millisecond pulsars were spun up by accretion from a companion and have weak fields and great ages.`,
    terms: [
      ['Neutron star', 'A remnant of about 1.4 M☉ and 12 km radius, held up by neutron degeneracy and nuclear forces.'],
      ['Pulsar', 'A rotating magnetised neutron star whose beam sweeps past us.'],
      ['Spin-down luminosity', 'The rate of loss of rotational energy, 4π²IṖ/P³.'],
      ['Characteristic age', 'P/(2Ṗ), the age of a pulsar born spinning fast with constant field.'],
      ['Magnetic dipole braking', 'Slowing of a pulsar by radiation from its rotating magnetic dipole.'],
    ],
    math: [
      [r`L_{\rm sd}=\frac{4\pi^2I\dot P}{P^3}`, 'Spin-down luminosity.'],
      [r`\tau_c=\frac{P}{2\dot P}`, 'Characteristic age.'],
      [r`B\approx3.2\times10^{15}\sqrt{P\dot P}\ {\rm T}`, 'Dipole field at the surface.'],
    ],
    example: {
      title: 'How old is the Crab pulsar?',
      q: 'The Crab pulsar has P = 0.0334 s and Ṗ = 4.2 × 10⁻¹³. Find its characteristic age.',
      a: r`$P/(2\dot P)=3.98\times10^{10}$ s ≈ 1260 years, close to the 970 years since the supernova of 1054.`,
    },
    pitfall: ['“A pulsar’s pulses come from the star switching on and off.”', 'The star shines steadily; we see a pulse each time the rotating beam sweeps across the Earth, like a lighthouse.'],
    extension: ['The braking index', 'If Ω̇ ∝ −Ωⁿ, the braking index n = ΩΩ̈/Ω̇² is 3 for pure dipole radiation. Measured values are mostly between 1 and 3, so winds and changing fields also matter.'],
    checks: [
      { p: 'What is the mean density of a 1.4 M☉ neutron star of radius 12 km, in units of 10¹⁷ kg/m³? Two decimals.', hint: 'M/(4πR³/3).', num: 3.85, tol: 0.01, why: '2.785 × 10³⁰/7.24 × 10¹² ≈ 3.85 × 10¹⁷ kg/m³.' },
      { p: 'What is the Crab pulsar’s characteristic age P/(2Ṗ), in years (P = 0.0334 s, Ṗ = 4.2 × 10⁻¹³)? Nearest 10.', hint: 'Convert seconds with 3.156 × 10⁷ s/yr.', num: 1260, tol: 10, why: '3.98 × 10¹⁰ s ≈ 1260 yr.' },
    ],
    qs: [
      nq('application', 'What is the Crab pulsar’s surface field 3.2 × 10¹⁵ √(PṖ) T, in units of 10⁸ T? Two decimals.', 3.79, 0.01, r`$\sqrt{0.0334\times4.2\times10^{-13}}=1.184\times10^{-7}$, times $3.2\times10^{15}$ ≈ $3.79\times10^8$ T.`, 'Magnetic dipole braking'),
      nq('application', 'With I = 10³⁸ kg m², what is the Crab’s spin-down luminosity, in units of 10³¹ W? Two decimals.', 4.45, 0.01, r`$4\pi^2\times10^{38}\times4.2\times10^{-13}/0.0334^3\approx4.45\times10^{31}$ W.`, 'Spin-down luminosity'),
      nq('application', 'What is the shortest period 2π√(R³/GM) of a 1.4 M☉ neutron star of radius 12 km, in milliseconds? Three decimals.', 0.606, 0.001, r`$2\pi\sqrt{(1.2\times10^4)^3/(6.674\times10^{-11}\times2.785\times10^{30})}\approx6.06\times10^{-4}$ s.`, 'Neutron star'),
      mc('concept', 'Why do newborn neutron stars spin so fast?', [
        ['The collapsing core conserves angular momentum while shrinking enormously', 'Correct.'],
        ['The supernova blast spins them up', 'The explosion does not supply that much angular momentum.'],
        ['Their magnetic fields drive the rotation', 'Fields slow them down.'],
        ['Neutrons spin faster than atoms', 'The spin of particles is not the star’s rotation.'],
      ], 'Shrinking by 10⁵ in radius speeds rotation by 10¹⁰ in the ideal case.', 'Neutron star'),
      mc('transfer', 'A pulsar has a much larger Ṗ than the Crab at a similar period. What does that suggest?', [
        ['A stronger magnetic field, like a magnetar', 'Correct.'],
        ['A weaker field', 'B grows with √(PṖ).'],
        ['An older pulsar', 'τ_c = P/2Ṗ would be smaller: younger.'],
        ['A lower mass', 'Ṗ is set mostly by the field.'],
      ], 'Fast braking needs a strong dipole.', 'Magnetic dipole braking'),
      mc('interpretation', 'Millisecond pulsars have tiny Ṗ and characteristic ages of billions of years. What does that show?', [
        ['They are old, weak-field stars spun up by accretion', 'Correct.'],
        ['They were born spinning this fast', 'Their weak fields and binary companions point to recycling.'],
        ['Their ages are wrong because they are young', 'Most are in old binaries.'],
        ['They are white dwarfs', 'White dwarfs cannot spin at millisecond periods.'],
      ], 'Accretion from a companion adds angular momentum.', 'Characteristic age'),
    ],
  },
];

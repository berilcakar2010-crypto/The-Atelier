import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * General Relativity Units 4–5: black holes, gravitational waves and the
 * FRW metric. Same constants as grA; also ħ = 1.0546 × 10⁻³⁴ J s,
 * k = 1.3806 × 10⁻²³ J/K, 1 AU = 1.496 × 10¹¹ m, 1 Mpc = 3.086 × 10²² m.
 * Kerr quantities use geometric units (G = c = 1) with a = J/M.
 */
export const grB: NoteSpec[] = [
  {
    id: 'gr-u4-4-1',
    title: 'Schwarzschild Solution',
    core: r`**The unique spherical vacuum.** Outside any spherical, non-rotating mass $M$, the vacuum equations have one solution (Birkhoff’s theorem):
$$ds^2=-\left(1-\frac{r_s}r\right)c^2dt^2+\frac{dr^2}{1-r_s/r}+r^2d\Omega^2,\qquad r_s=\frac{2GM}{c^2}.$$
The Schwarzschild radius is 2.95 km for the Sun and 8.9 mm for the Earth; both bodies are far larger, so their fields are weak.

**Clocks.** A clock at rest at radius $r$ ticks at $\sqrt{1-r_s/r}$ times the rate of one far away: at $r=4r_s$, 0.866.

**Orbits.** The geodesic equation gives an effective potential with an extra $-GML^2/(c^2r^3)$ term. Circular orbits are stable only for $r\ge6GM/c^2=3r_s$, the innermost stable circular orbit (ISCO): 88.6 km for a 10 M☉ black hole. Gas spiralling inwards releases its binding energy down to the ISCO, which is why accreting black holes shine so brightly. Light can orbit, unstably, at the photon sphere $r=1.5r_s$.

**Light bending.** A ray passing at impact parameter $b\gg r_s$ is deflected by
$$\alpha=\frac{4GM}{c^2b},$$
1.75″ at the Sun’s edge, confirmed in 1919 and now to 0.01 % with radio interferometry. Bending makes gravitational lenses: Einstein rings, arcs and multiple images.`,
    terms: [
      ['Schwarzschild metric', 'The unique vacuum metric outside a spherical, non-rotating mass.'],
      ['Schwarzschild radius', 'r_s = 2GM/c²: 2.95 km for the Sun.'],
      ['Innermost stable circular orbit', 'r = 3r_s = 6GM/c², inside which circular orbits are unstable.'],
      ['Photon sphere', 'r = 1.5r_s, where light can circle the hole.'],
      ['Birkhoff’s theorem', 'Any spherical vacuum solution is a piece of Schwarzschild.'],
    ],
    math: [
      [r`ds^2=-(1-r_s/r)c^2dt^2+\frac{dr^2}{1-r_s/r}+r^2d\Omega^2`, 'Schwarzschild metric.'],
      [r`r_s=2GM/c^2`, 'Schwarzschild radius.'],
      [r`\alpha=4GM/(c^2b)`, 'Light deflection.'],
    ],
    example: {
      title: 'The Sun’s Schwarzschild radius',
      q: r`What is $r_s$ for the Sun?`,
      a: r`$2\times6.674\times10^{-11}\times1.989\times10^{30}/(2.998\times10^8)^2\approx2954$ m.`,
    },
    pitfall: ['“Black holes suck in everything near them.”', 'Far outside r_s the field is exactly that of any other mass M: if the Sun became a black hole, the Earth’s orbit would not change.'],
    extension: ['Shadows', 'The Event Horizon Telescope imaged the shadows of M87* and Sgr A*: dark regions bounded by light near the photon sphere, about 5.2 r_s across for a non-spinning hole (radius √27 GM/c²).'],
    checks: [
      { p: 'What is the Sun’s Schwarzschild radius, in km? Two decimals.', hint: 'r_s = 2GM/c².', num: 2.95, tol: 0.01, why: '≈ 2.95 km.' },
      { p: 'What is the Earth’s Schwarzschild radius, in mm? Two decimals.', hint: 'M⊕ = 5.972 × 10²⁴ kg.', num: 8.87, tol: 0.01, why: '≈ 8.87 mm.' },
    ],
    qs: [
      nq('application', 'At what rate does a clock at rest at r = 4r_s tick relative to one far away? Four decimals.', 0.866, 0.0001, r`$\sqrt{1-1/4}$.`, 'Schwarzschild metric'),
      nq('application', 'What is the ISCO radius for a 10 M☉ black hole, in km? One decimal.', 88.6, 0.1, r`$6GM/c^2\approx88.6$ km.`, 'Innermost stable circular orbit'),
      nq('application', 'By how many arcseconds does the Sun bend light grazing its edge? Two decimals.', 1.75, 0.01, r`$4GM_\odot/(c^2R_\odot)\approx8.49\times10^{-6}$ rad.`, 'Schwarzschild metric'),
      mc('concept', 'Why would the Earth’s orbit not change if the Sun collapsed to a black hole of the same mass?', [
        ['Outside the mass, the Schwarzschild metric depends only on M', 'Correct.'],
        ['Because black holes have no gravity outside', 'They have exactly the same far field.'],
        ['Because the Earth is too far to be sucked in', 'Nothing sucks; the field is unchanged.'],
        ['It would change, spiralling inwards', 'Orbits outside the original Sun are unaffected.'],
      ], 'Birkhoff’s theorem.', 'Birkhoff’s theorem'),
      mc('transfer', 'Gas orbits a black hole just outside the ISCO and then plunges. Why do accretion disks have an inner edge?', [
        ['Inside 3r_s no stable circular orbit exists, so gas falls in quickly', 'Correct.'],
        ['The gas is blown away by radiation at that radius', 'Radiation pressure is not the cause.'],
        ['The horizon is at 3r_s', 'The horizon is at r_s.'],
        ['Gas freezes at that radius', 'It is extremely hot there.'],
      ], 'The ISCO is a GR effect absent in Newtonian gravity.', 'Innermost stable circular orbit'),
      mc('interpretation', 'Radio measurements confirm 4GM/(c²b) to 0.01 %. What does the factor of 2 over the Newtonian-style 2GM/(c²b) show?', [
        ['Space as well as time is curved', 'Correct.'],
        ['Light has twice the mass previously thought', 'Light is massless.'],
        ['The Sun is twice as heavy', 'Its mass is fixed by planetary orbits.'],
        ['The measurements are biased', 'Several methods agree.'],
      ], 'Half the bending comes from g₀₀, half from g_rr.', 'Schwarzschild metric'),
    ],
  },
  {
    id: 'gr-u4-4-2',
    title: 'Event Horizons',
    core: r`**A one-way surface.** At $r=r_s$ the Schwarzschild coordinates misbehave, but the curvature is finite there: it is a coordinate singularity. In coordinates that follow infalling light (Eddington–Finkelstein, Kruskal) the surface is smooth, and it is a null surface. Inside it, $r$ becomes a time coordinate: decreasing $r$ is as unavoidable as the future. That surface is the event horizon. The only true singularity is at $r=0$.

**Falling in.** A freely falling observer crosses the horizon in finite proper time and notices nothing special locally. Once inside, they reach $r=0$ within at most $\pi GM/c^3$ of proper time: 0.15 ms for 10 M☉. A distant observer instead sees their signals redshift and fade, never quite reaching the horizon.

**Tides.** The tidal stretching across a length $\xi$ near the horizon is about $2GM\xi/r_s^3\propto1/M^2$. For 10 M☉, across 2 m, it is $2\times10^8$ m/s²: fatal well before the horizon. For Sgr A* ($4.3\times10^6$ M☉, $r_s=1.27\times10^{10}$ m) it is harmless. Large black holes are also not dense: the mean density inside the horizon, $3c^6/(32\pi G^3M^2)$, equals that of water for $1.4\times10^8$ M☉.

**Hawking radiation.** Quantum effects make a black hole radiate as a blackbody at
$$T_H=\frac{\hbar c^3}{8\pi GMk},$$
$6.2\times10^{-8}$ K for one solar mass, far colder than the CMB, so real stellar black holes absorb more than they emit.`,
    terms: [
      ['Event horizon', 'The boundary of the region from which no signal can escape; r = r_s for Schwarzschild.'],
      ['Curvature singularity', 'r = 0, where curvature diverges.'],
      ['Eddington–Finkelstein coordinates', 'Coordinates following infalling light, smooth across the horizon.'],
      ['Hawking temperature', 'T = ħc³/(8πGMk), the temperature of a black hole’s quantum radiation.'],
      ['Spaghettification', 'Extreme tidal stretching near small black holes.'],
    ],
    math: [
      [r`\tau_{max}=\pi GM/c^3`, 'Longest proper time from horizon to singularity.'],
      [r`\Delta a\approx2GM\xi/r_s^3`, 'Tidal stretching at the horizon.'],
      [r`T_H=\frac{\hbar c^3}{8\pi GMk}`, 'Hawking temperature.'],
    ],
    example: {
      title: 'The horizon of Sgr A*',
      q: r`What is $r_s$ for $4.3\times10^6$ M☉?`,
      a: r`$2GM/c^2\approx1.27\times10^{10}$ m, about 0.085 AU.`,
    },
    pitfall: ['“At the horizon, an infalling observer hits a wall or freezes.”', 'Locally nothing special happens; the freezing is how distant observers see delayed signals.'],
    extension: ['The information problem', 'If black holes evaporate completely into thermal radiation, what happens to the information that fell in? Reconciling this with quantum mechanics is an open question.'],
    checks: [
      { p: 'What is r_s for Sgr A* (4.3 × 10⁶ M☉), in units of 10¹⁰ m? Two decimals.', hint: 'r_s = 2GM/c².', num: 1.27, tol: 0.01, why: '≈ 1.27 × 10¹⁰ m.' },
      { p: 'What is the Hawking temperature of a 1 M☉ black hole, in units of 10⁻⁸ K? Two decimals.', hint: r`$T=\hbar c^3/(8\pi GMk)$.`, num: 6.17, tol: 0.01, why: '≈ 6.17 × 10⁻⁸ K.' },
    ],
    qs: [
      nq('application', 'What is the tidal stretching 2GMξ/r_s³ across 2 m at the horizon of a 10 M☉ black hole, in units of 10⁸ m/s²? Two decimals.', 2.06, 0.01, r`$r_s=29.5$ km; $\approx2.06\times10^8$ m/s².`, 'Spaghettification'),
      nq('application', 'What is the longest proper time from the horizon to the singularity for 10 M☉, in ms? Three decimals.', 0.155, 0.001, r`$\pi GM/c^3\approx1.55\times10^{-4}$ s.`, 'Event horizon'),
      nq('application', 'For what mass is the mean density inside the horizon equal to water’s (1000 kg/m³), in units of 10⁸ M☉? Two decimals.', 1.36, 0.01, r`$M=\sqrt{3c^6/(32\pi G^3\rho)}\approx1.36\times10^8$ M☉.`, 'Event horizon'),
      mc('concept', 'Why is r = r_s called a coordinate singularity and r = 0 a real one?', [
        ['Curvature invariants are finite at r_s but diverge at r = 0', 'Correct.'],
        ['Because nothing can reach r = 0', 'Infalling matter reaches it.'],
        ['Because the metric is finite at r = 0', 'It diverges there too.'],
        ['There is no difference', 'Other coordinates remove one but not the other.'],
      ], 'Coordinate-free quantities decide.', 'Curvature singularity'),
      mc('transfer', 'Could an astronaut survive crossing the horizon of a 10⁹ M☉ black hole?', [
        ['Yes: tides there are tiny, because they fall as 1/M²', 'Correct.'],
        ['No: horizons destroy everything', 'Locally the horizon is unremarkable.'],
        ['No: the density there is enormous', 'The mean density inside is below water’s.'],
        ['Only if moving at the speed of light', 'Massive bodies cannot.'],
      ], 'Survival ends later, at the singularity.', 'Spaghettification'),
      mc('interpretation', 'A 1 M☉ black hole at 6 × 10⁻⁸ K sits in the 2.7 K CMB. What happens to its mass today?', [
        ['It grows: it absorbs more CMB than it radiates', 'Correct.'],
        ['It shrinks quickly by Hawking radiation', 'Its temperature is far below the CMB.'],
        ['It stays exactly constant', 'It exchanges energy with the CMB.'],
        ['It explodes', 'Only tiny black holes could approach that stage.'],
      ], 'Evaporation needs a hole hotter than its surroundings.', 'Hawking temperature'),
    ],
  },
  {
    id: 'gr-u4-4-3',
    title: 'Rotating Black Holes',
    core: r`**The Kerr solution.** A rotating black hole is described by its mass $M$ and angular momentum $J$, through the spin parameter $a=J/(Mc)$; in geometric units ($G=c=1$) $0\le a\le M$. (The no-hair theorem: an uncharged black hole has no other features.)

**Horizon and ergosphere.** The horizon sits at
$$r_+=M+\sqrt{M^2-a^2},$$
from $2M$ (no spin) down to $M$ (maximal spin): $1.436M$ for $a=0.9M$, $1.8M$ for $a=0.6M$. Outside it lies the ergosphere, out to $2M$ at the equator, where spacetime is dragged so strongly that nothing can stay at rest relative to distant stars.

**Extracting energy.** Inside the ergosphere particles can have negative energy as seen from infinity. The Penrose process uses this to extract rotational energy. Only the part above the irreducible mass
$$M_{irr}=\tfrac12\sqrt{r_+^2+a^2}$$
can be extracted: the fraction $1-M_{irr}/M$ is 29.3 % for maximal spin, 15.3 % for $a=0.9M$ and 5.1 % for $a=0.6M$. The horizon area, $16\pi M_{irr}^2$, never decreases.

**Orbits.** Frame dragging moves the ISCO for prograde orbits inward, from $6M$ to $M$ at maximal spin (and outward to $9M$ for retrograde orbits). Gas can therefore release up to 42 % of its rest energy near a fast-spinning hole, compared with 5.7 % for a non-spinning one. Measured spins are often large: the remnant of GW150914 had $a\approx0.67M$.`,
    terms: [
      ['Kerr black hole', 'The rotating black-hole solution, fixed by M and a = J/(Mc).'],
      ['Spin parameter', 'a/M between 0 and 1; maximal spin is a = M.'],
      ['Ergosphere', 'The region outside the horizon where frame dragging forbids staying at rest.'],
      ['Penrose process', 'Extracting rotational energy using negative-energy orbits in the ergosphere.'],
      ['Irreducible mass', 'M_irr = ½√(r₊² + a²), the part of the mass that cannot be extracted.'],
    ],
    math: [
      [r`r_+=M+\sqrt{M^2-a^2}`, 'Kerr horizon (G = c = 1).'],
      [r`M_{irr}=\tfrac12\sqrt{r_+^2+a^2}`, 'Irreducible mass.'],
      [r`A=16\pi M_{irr}^2`, 'Horizon area.'],
    ],
    example: {
      title: 'A fast-spinning hole',
      q: r`Where is the horizon for $a=0.9M$?`,
      a: r`$r_+=M(1+\sqrt{1-0.81})=1.436M$.`,
    },
    pitfall: ['“A spinning black hole could spin faster than a = M if fed enough angular momentum.”', 'Above a = M there would be no horizon; matter falling in can only approach the limit (Thorne’s limit is about 0.998).'],
    extension: ['Black-hole thermodynamics', 'Area never decreasing, like entropy, led Bekenstein and Hawking to assign black holes an entropy proportional to their horizon area.'],
    checks: [
      { p: 'Where is the horizon of a Kerr black hole with a = 0.9M, in units of M? Three decimals.', hint: 'r₊ = M + √(M² − a²).', num: 1.436, tol: 0.001, why: '1 + √0.19 ≈ 1.436.' },
      { p: 'What percentage of a maximally spinning black hole’s mass can be extracted? One decimal.', hint: 'M_irr = M/√2.', num: 29.3, tol: 0.1, why: '1 − 1/√2 ≈ 29.3 %.' },
    ],
    qs: [
      nq('application', 'Where is the horizon for a = 0.6M, in units of M?', 1.8, 0.001, r`$1+\sqrt{0.64}=1.8$.`, 'Kerr black hole'),
      nq('application', 'What percentage of the mass can be extracted for a = 0.6M? Two decimals.', 5.13, 0.01, r`$M_{irr}=\tfrac12\sqrt{3.24+0.36}=0.9487M$; $1-0.9487$.`, 'Irreducible mass'),
      nq('application', 'What is M_irr/M for a = 0.9M? Four decimals.', 0.8473, 0.0005, r`$\tfrac12\sqrt{1.436^2+0.81}\approx0.8473$.`, 'Irreducible mass'),
      mc('concept', 'Why can energy be extracted from a spinning black hole but not from a non-spinning one?', [
        ['Rotational energy lives above the irreducible mass; a non-spinning hole has M = M_irr', 'Correct.'],
        ['Non-spinning holes have no ergosphere, but the same extractable energy', 'They have none to extract.'],
        ['Only spinning holes have horizons', 'Both have horizons.'],
        ['Because spin makes the hole hotter', 'The Penrose process is classical.'],
      ], 'Extractable energy is M − M_irr.', 'Penrose process'),
      mc('transfer', 'Two holes merge and their total horizon area must not decrease. What does this limit?', [
        ['How much energy can be radiated as gravitational waves', 'Correct.'],
        ['The spin of the final hole only', 'It limits the mass-energy loss.'],
        ['Nothing: area can decrease in mergers', 'Classically it cannot.'],
        ['The distance at which they merge', 'It is a limit on energetics.'],
      ], 'Hawking’s area theorem.', 'Irreducible mass'),
      mc('interpretation', 'A quasar’s disk is found to reach in to about 1.2M. What does that suggest?', [
        ['The black hole spins rapidly, with the gas orbiting prograde', 'Correct.'],
        ['The hole is not spinning', 'Non-spinning holes have their ISCO at 6M.'],
        ['The gas orbits retrograde', 'Retrograde orbits push the ISCO outward.'],
        ['The disk is inside the horizon', 'Nothing seen can be inside the horizon.'],
      ], 'The ISCO shrinks toward M as a → M.', 'Spin parameter'),
    ],
  },
  {
    id: 'gr-u5-5-1',
    title: 'Linearised Gravity',
    core: r`**Small perturbations.** Write $g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$ with $|h|\ll1$ and keep terms linear in $h$. Near the Earth’s surface $|h_{00}|=2GM_\oplus/(R_\oplus c^2)\approx1.4\times10^{-9}$; at 1 AU from the Sun, $2.0\times10^{-8}$. Gravity in the solar system is a small perturbation of flat spacetime.

**Gauge freedom.** An infinitesimal change of coordinates $x^\mu\to x^\mu+\xi^\mu$ changes $h_{\mu\nu}$ by $\partial_\mu\xi_\nu+\partial_\nu\xi_\mu$ without changing the physics, just as electromagnetism has gauge freedom. Choosing the Lorenz gauge $\partial^\mu\bar h_{\mu\nu}=0$, with the trace-reversed $\bar h_{\mu\nu}=h_{\mu\nu}-\tfrac12\eta_{\mu\nu}h$, gives the wave equation
$$\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}T_{\mu\nu}.$$

**Counting degrees of freedom.** $h_{\mu\nu}$ has 10 components. The gauge condition removes 4, and the remaining gauge freedom removes 4 more, leaving 2: the plus and cross polarisations of a gravitational wave.

**Static fields.** For a slowly moving source, $\bar h_{00}=4\Phi/c^2$, so $h_{00}=h_{xx}=h_{yy}=h_{zz}=-2\Phi/c^2$: space is curved as much as time. This doubles light bending and causes the Shapiro delay: radar to Mars passing the Sun’s limb is delayed one way by
$$\Delta t=\frac{2GM}{c^3}\ln\frac{4r_1r_2}{b^2}\approx124\ \mu\text{s},$$
measured by Shapiro’s team from 1964 and by the Cassini probe to $10^{-5}$.`,
    terms: [
      ['Linearised gravity', 'GR expanded to first order in h_μν = g_μν − η_μν.'],
      ['Gauge transformation', 'h_μν → h_μν + ∂_μξ_ν + ∂_νξ_μ, an infinitesimal change of coordinates.'],
      ['Trace-reversed perturbation', 'h̄_μν = h_μν − ½η_μν h.'],
      ['Polarisation', 'The two physical modes, plus and cross, of a gravitational wave.'],
      ['Shapiro delay', 'The extra travel time of light passing a mass.'],
    ],
    math: [
      [r`g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}`, 'Perturbed metric.'],
      [r`\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}T_{\mu\nu}`, 'Linearised field equations (Lorenz gauge).'],
      [r`\Delta t=\frac{2GM}{c^3}\ln\frac{4r_1r_2}{b^2}`, 'One-way Shapiro delay.'],
    ],
    example: {
      title: 'How big is h near the Earth?',
      q: r`What is $2GM_\oplus/(R_\oplus c^2)$?`,
      a: r`$2\times6.96\times10^{-10}\approx1.39\times10^{-9}$.`,
    },
    pitfall: ['“Every component of h_μν is physical.”', 'Most can be changed by a coordinate change; only gauge-invariant combinations, such as the linearised Riemann tensor, are observable.'],
    extension: ['Gravitomagnetism', 'The h₀ᵢ components act like a magnetic field produced by moving masses; Gravity Probe B measured the resulting frame dragging around the Earth.'],
    checks: [
      { p: 'What is 2GM⊕/(R⊕c²), in units of 10⁻⁹? Two decimals.', hint: 'Twice the dimensionless potential.', num: 1.39, tol: 0.01, why: '≈ 1.39 × 10⁻⁹.' },
      { p: 'How many physical polarisations does a gravitational wave have in GR?', hint: '10 − 4 − 4.', num: 2, tol: 0.01, why: 'Plus and cross.' },
    ],
    qs: [
      nq('application', 'What is 2GM☉/(c²r) at 1 AU, in units of 10⁻⁸? Two decimals.', 1.97, 0.01, r`$2\times1476.6/1.496\times10^{11}\approx1.97\times10^{-8}$.`, 'Linearised gravity'),
      nq('application', 'What is the one-way Shapiro delay for radar from Earth (1 AU) to Mars (1.524 AU) grazing the Sun (b = R☉), in μs? One decimal.', 123.6, 0.5, r`$9.85\ \mu$s $\times\ln(4r_1r_2/b^2)\approx123.6$ μs.`, 'Shapiro delay'),
      nq('application', 'What is 2GM⊕/(c²r) at 1 AU from the Earth, in units of 10⁻¹⁴? Two decimals.', 5.93, 0.01, r`$\approx5.93\times10^{-14}$.`, 'Linearised gravity'),
      mc('concept', 'Why are only 2 of the 10 components of h_μν physical in a gravitational wave?', [
        ['Coordinate (gauge) freedom and the field equations’ constraints remove 8', 'Correct.'],
        ['Because spacetime is two-dimensional', 'It is four-dimensional.'],
        ['Because waves travel in one direction', 'Direction alone does not remove eight components.'],
        ['Because the metric is symmetric', 'Symmetry gives 10, not 2.'],
      ], 'Like the photon’s two polarisations from four potentials.', 'Polarisation'),
      mc('transfer', 'A radar signal passes the Sun at 10 solar radii instead of 1. How does the delay change?', [
        ['It falls a little, by ln(100) × 9.85 μs ≈ 45 μs', 'Correct.'],
        ['It falls by a factor of 10', 'The dependence on b is logarithmic.'],
        ['It falls by a factor of 100', 'Logarithmic, not inverse square.'],
        ['It stays the same', 'b appears in the logarithm.'],
      ], 'Δt ∝ ln(4r₁r₂/b²).', 'Shapiro delay'),
      mc('interpretation', 'In the static weak-field metric, h_xx = h₀₀. Which observation is sensitive to the spatial part?', [
        ['Light bending and the Shapiro delay', 'Correct.'],
        ['The fall of a slow apple', 'That probes only h₀₀.'],
        ['The Earth’s orbital period', 'Slow orbits probe h₀₀ to leading order.'],
        ['None', 'Light probes both parts.'],
      ], 'Fast particles feel space curvature as much as time curvature.', 'Linearised gravity'),
    ],
  },
  {
    id: 'gr-u5-5-2',
    title: 'Gravitational Waves',
    core: r`**Ripples of spacetime.** In vacuum the linearised equations become $\Box\bar h_{\mu\nu}=0$: waves travelling at $c$. A wave along $z$ stretches and squeezes lengths across it. A strain $h$ changes a length $L$ by $\Delta L\approx\tfrac12hL$, of order $hL$: LIGO’s 4 km arms change by about $4\times10^{-18}$ m for $h=10^{-21}$, a few thousandths of a proton’s size.

**Sources.** Waves are emitted by changing mass quadrupoles (there is no dipole radiation, since momentum is conserved). A binary of masses $m_1$ and $m_2$ radiates at twice its orbital frequency, and its inspiral is governed by the chirp mass
$$\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}.$$
GW150914 (36 and 29 M☉) had $\mathcal M\approx28$ M☉. The frequency rises as the orbit shrinks; near the ISCO of the total mass $M$ the wave frequency is
$$f\approx\frac{c^3}{6^{3/2}\pi GM},$$
68 Hz for 65 M☉: in LIGO’s band.

**Energy.** GW150914 radiated about 3 M☉ of energy, $5.4\times10^{47}$ J, in a fraction of a second. At 410 Mpc its strain was about $10^{-21}$.

**The binary pulsar.** Hulse and Taylor’s pulsar (orbital period 7.75 h, so waves at $7.2\times10^{-5}$ Hz) loses energy to gravitational waves; its orbit shrinks exactly as GR predicts, the first evidence of the waves (Nobel Prize 1993). LIGO and Virgo detected them directly in 2015.`,
    terms: [
      ['Gravitational wave', 'A ripple in spacetime curvature travelling at c.'],
      ['Strain', 'h ≈ ΔL/L, the fractional change in length.'],
      ['Chirp mass', '(m₁m₂)^(3/5)/(m₁ + m₂)^(1/5), which sets the inspiral’s frequency evolution.'],
      ['Quadrupole radiation', 'Emission from a changing mass quadrupole; the lowest multipole for gravity.'],
      ['Inspiral', 'The shrinking orbit of a binary losing energy to gravitational waves.'],
    ],
    math: [
      [r`\Delta L\sim hL`, 'Length change from a strain.'],
      [r`\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}`, 'Chirp mass.'],
      [r`f_{ISCO}\approx\frac{c^3}{6^{3/2}\pi GM}`, 'Wave frequency near the ISCO.'],
    ],
    example: {
      title: 'GW150914’s chirp mass',
      q: r`What is $\mathcal M$ for 36 and 29 M☉?`,
      a: r`$(1044)^{0.6}/65^{0.2}\approx28.1$ M☉.`,
    },
    pitfall: ['“Gravitational waves move objects back and forth like a sound wave.”', 'They are transverse: they stretch and squeeze lengths across the direction of travel, not along it.'],
    extension: ['Pulsar timing arrays', 'Correlated timing changes across dozens of millisecond pulsars reveal nanohertz waves, probably from supermassive black-hole binaries.'],
    checks: [
      { p: 'A 4 km arm feels a strain of 10⁻²¹. By how much does its length change, taking ΔL ≈ hL, in units of 10⁻¹⁸ m?', hint: 'ΔL = hL.', num: 4, tol: 0.001, why: '10⁻²¹ × 4000 = 4 × 10⁻¹⁸ m.' },
      { p: 'What is the chirp mass of a 36 + 29 M☉ binary, in M☉? One decimal.', hint: '(m₁m₂)^(3/5)/(m₁ + m₂)^(1/5).', num: 28.1, tol: 0.05, why: '≈ 28.1 M☉.' },
    ],
    qs: [
      nq('application', 'What is the wave frequency near the ISCO for a total mass of 65 M☉, in Hz? One decimal.', 67.6, 0.1, r`$c^3/(6^{1.5}\pi GM)\approx67.6$ Hz.`, 'Inspiral'),
      nq('application', 'How much energy is 3 M☉c², in units of 10⁴⁷ J? Two decimals.', 5.36, 0.01, r`$3\times1.989\times10^{30}\times(2.998\times10^8)^2$.`, 'Gravitational wave'),
      nq('application', 'A binary has an orbital period of 7.75 hours. What is its gravitational-wave frequency, in units of 10⁻⁵ Hz? Two decimals.', 7.17, 0.01, r`$2/(7.75\times3600)\approx7.17\times10^{-5}$ Hz.`, 'Quadrupole radiation'),
      mc('concept', 'Why is there no dipole gravitational radiation?', [
        ['The mass dipole moves with the centre of mass, which momentum conservation fixes', 'Correct.'],
        ['Because gravity has no charge', 'Mass is its charge, all of one sign.'],
        ['Because gravitational waves are longitudinal', 'They are transverse.'],
        ['Because dipoles cancel quadrupoles', 'They are separate multipoles.'],
      ], 'The leading radiation is quadrupolar.', 'Quadrupole radiation'),
      mc('transfer', 'Two neutron stars of 1.4 M☉ merge. Compared with GW150914, where does their ISCO frequency lie?', [
        ['Much higher, about 1.6 kHz, since f ∝ 1/M', 'Correct.'],
        ['Lower, because neutron stars are smaller', 'Smaller mass gives higher frequency.'],
        ['The same, about 68 Hz', 'It scales with total mass.'],
        ['Outside any detector band, in the MHz range', 'It is about 1.6 kHz.'],
      ], 'f_ISCO ≈ 4.4 kHz × (M☉/M).', 'Inspiral'),
      mc('interpretation', 'The Hulse–Taylor orbit shrinks at the rate GR predicts to within 0.2 %. What does that establish?', [
        ['That binaries lose energy to gravitational waves as GR predicts', 'Correct.'],
        ['That gravitational waves travel faster than light', 'Their speed was measured later and equals c.'],
        ['That neutron stars evaporate', 'The masses do not change.'],
        ['Nothing, because the waves were not detected directly', 'The energy loss is direct evidence of emission.'],
      ], 'Indirect but precise evidence, 40 years before LIGO.', 'Inspiral'),
    ],
  },
  {
    id: 'gr-u5-5-3',
    title: 'FRW Metric',
    core: r`**A uniform universe.** If space is the same everywhere and in every direction, the metric must take the Friedmann–Robertson–Walker (FRW) form
$$ds^2=-c^2dt^2+a(t)^2\left[\frac{dr^2}{1-kr^2}+r^2d\Omega^2\right],$$
with $k=+1,0,-1$ for closed, flat or open space and the scale factor $a(t)$ carrying all the time dependence.

**Distances and redshift.** Galaxies at rest in comoving coordinates have proper separations $a(t)\times$ their comoving distance: a comoving 1000 Mpc was 500 Mpc when $a=\tfrac12$. Light’s wavelength stretches with $a$, so
$$1+z=\frac{a(t_0)}{a(t_e)};$$
$a=0.25$ means $z=3$. A comoving circle of radius 100 Mpc had a proper circumference $2\pi\times100\times a$, 314 Mpc at $z=1$.

**The Friedmann equations.** Putting the FRW metric and a perfect fluid into Einstein’s equations gives
$$H^2=\left(\frac{\dot a}a\right)^2=\frac{8\pi G}3\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}3,\qquad\frac{\ddot a}a=-\frac{4\pi G}3\left(\rho+\frac{3p}{c^2}\right)+\frac{\Lambda c^2}3.$$
Pressure gravitates (the $3p$ term), and a cosmological constant accelerates.

**Two simple cases.** Flat and matter-only: $a\propto t^{2/3}$ and $H=2/(3t)$, so at 13.8 Gyr $H$ would be 47 km/s/Mpc. Pure $\Lambda$ (de Sitter): $H=c\sqrt{\Lambda/3}$, constant; for our $\Lambda$ that is $70\sqrt{0.7}\approx58.6$ km/s/Mpc, the rate the universe is approaching.`,
    terms: [
      ['FRW metric', 'The metric of a homogeneous, isotropic universe with scale factor a(t) and curvature k.'],
      ['Comoving coordinates', 'Coordinates carried along with the expansion.'],
      ['Proper distance', 'a(t) times the comoving distance.'],
      ['Spatial curvature', 'k = +1, 0, −1 for closed, flat and open space.'],
      ['de Sitter space', 'A universe dominated by Λ, expanding exponentially with constant H.'],
    ],
    math: [
      [r`ds^2=-c^2dt^2+a^2\left[\frac{dr^2}{1-kr^2}+r^2d\Omega^2\right]`, 'FRW metric.'],
      [r`1+z=a_0/a_e`, 'Cosmological redshift.'],
      [r`\frac{\ddot a}a=-\frac{4\pi G}3(\rho+3p/c^2)+\frac{\Lambda c^2}3`, 'Acceleration equation.'],
    ],
    example: {
      title: 'A past proper distance',
      q: r`Two galaxies are 1000 Mpc apart today. How far apart were they at $a=0.5$?`,
      a: r`$0.5\times1000=500$ Mpc.`,
    },
    pitfall: ['“Galaxies recede through space faster than light, which breaks relativity.”', 'Recession comes from the growth of a(t); locally nothing outruns light, and special relativity’s limit applies to local motion only.'],
    extension: ['Horizons in FRW', 'The particle horizon limits what we can see; in an accelerating universe an event horizon also limits which distant events can ever affect us.'],
    checks: [
      { p: 'Two galaxies are 1000 Mpc apart (comoving). What was their proper separation when a = 0.5, in Mpc?', hint: 'Proper = a × comoving.', num: 500, tol: 0.01, why: '0.5 × 1000.' },
      { p: 'Light was emitted when a = 0.25. What is its redshift?', hint: '1 + z = 1/a.', num: 3, tol: 0.0001, why: '1/0.25 − 1 = 3.' },
    ],
    qs: [
      nq('application', 'In a flat matter-only universe, what is H at t = 13.8 Gyr, in km/s/Mpc? Two decimals.', 47.24, 0.05, r`$H=2/(3t)$; $977.8/13.8\times2/3\approx47.24$.`, 'FRW metric'),
      nq('application', 'What is the de Sitter expansion rate H = H₀√ΩΛ for H₀ = 70 and ΩΛ = 0.7, in km/s/Mpc? Two decimals.', 58.57, 0.05, r`$70\sqrt{0.7}$.`, 'de Sitter space'),
      nq('application', 'A comoving circle of radius 100 Mpc in flat space is seen at z = 1. What was its proper circumference then, in Mpc? Two decimals.', 314.16, 0.01, r`$2\pi\times100\times0.5$.`, 'Proper distance'),
      mc('concept', 'Why must a homogeneous, isotropic universe have the FRW form?', [
        ['Symmetry leaves only a time-dependent scale and a constant spatial curvature', 'Correct.'],
        ['Because Einstein’s equations require it in all cases', 'Without the symmetry, other solutions exist.'],
        ['Because the universe is flat', 'Closed and open cases also fit.'],
        ['Because galaxies are at rest', 'They are at rest in comoving coordinates, which is a consequence.'],
      ], 'Homogeneity and isotropy constrain the geometry completely.', 'FRW metric'),
      mc('transfer', 'A universe is filled with radiation (p = ρc²/3). How does its deceleration compare with dust of the same density?', [
        ['It decelerates twice as strongly, because ρ + 3p/c² = 2ρ', 'Correct.'],
        ['The same: only density matters', 'Pressure gravitates.'],
        ['Less: pressure pushes outward', 'In GR pressure adds to gravity.'],
        ['It accelerates', 'That needs p < −ρc²/3.'],
      ], 'The acceleration equation’s ρ + 3p/c².', 'FRW metric'),
      mc('interpretation', 'Our Λ gives a de Sitter rate of about 59 km/s/Mpc, below today’s H₀. What does that say about the future?', [
        ['H will fall towards about 59 and then stay constant, with exponential growth', 'Correct.'],
        ['The universe will recollapse', 'Λ prevents recollapse.'],
        ['H will rise without limit', 'It approaches a constant.'],
        ['Expansion will stop', 'It accelerates.'],
      ], 'Matter dilutes; Λ remains.', 'de Sitter space'),
    ],
  },
];

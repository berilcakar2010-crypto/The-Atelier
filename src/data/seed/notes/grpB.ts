import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Gravitational Physics Units 3–4: black-hole thermodynamics and tests of
 * general relativity. Constants as in grpA.ts, plus ħ = 1.0546 × 10⁻³⁴ J s,
 * k = 1.381 × 10⁻²³ J/K, R☉ = 6.957 × 10⁸ m, 1″ = 1/206 264.806 rad.
 */
export const grpB: NoteSpec[] = [
  {
    id: 'grp-u3-3-1',
    title: 'Horizon Area and the Area Theorem',
    core: r`**Horizon area.** A Schwarzschild black hole of mass $M$ has horizon radius $r_s=2GM/c^2$ and area
$$A=4\pi r_s^2=16\pi\Big(\frac{GM}{c^2}\Big)^2,$$
about $1.1\times10^4$ km² for 10 M☉. A Kerr hole of spin $a$ (in units of $GM/c^2$) has
$$A=8\pi\Big(\frac{GM}{c^2}\Big)^2\big(1+\sqrt{1-a^2}\big),$$
smaller for faster spin: half the Schwarzschild value at $a=1$.

**The area theorem.** Hawking showed that, if energy is positive, the total horizon area never decreases. Black holes can merge and grow, but never shrink classically. This mirrors the second law of thermodynamics, with area playing the role of entropy (topic 3.2).

**Irreducible mass.** The area defines an irreducible mass, $M_{\rm irr}=\sqrt{A/16\pi}\,c^2/G$, which cannot be reduced:
$$M_{\rm irr}=M\sqrt{\tfrac12\big(1+\sqrt{1-a^2}\big)}.$$
The rest, $M-M_{\rm irr}$, is rotational energy that can be extracted (the Penrose process): up to 29 % of the mass for a maximally spinning hole, where $M_{\rm irr}=M/\sqrt2$.

**Limits on mergers.** Two non-spinning holes of mass $m$ merging into one non-spinning hole must have final area at least the sum of the initial areas, so $M_f\ge\sqrt2\,m$; at most $1-1/\sqrt2\approx29$ % of the mass can be radiated. Real mergers radiate about 5 % and leave a spinning remnant.

**A test with gravitational waves.** Measuring the masses and spins before merger (from the inspiral) and after (from the ringdown) of GW150914 showed the area increasing, as the theorem demands.`,
    terms: [
      ['Event horizon area', 'The area of the horizon, 16π(GM/c²)² for a non-spinning hole.'],
      ['Area theorem', 'The total horizon area never decreases in classical general relativity.'],
      ['Irreducible mass', 'The mass √(A/16π)c²/G that no classical process can reduce.'],
      ['Penrose process', 'Extracting rotational energy from a spinning black hole.'],
      ['Ringdown', 'The damped oscillation of a newly formed black hole as it settles.'],
    ],
    math: [
      [r`A=16\pi\Big(\frac{GM}{c^2}\Big)^2`, 'Schwarzschild horizon area.'],
      [r`A=8\pi\Big(\frac{GM}{c^2}\Big)^2\big(1+\sqrt{1-a^2}\big)`, 'Kerr horizon area.'],
      [r`M_{\rm irr}=M\sqrt{\tfrac12(1+\sqrt{1-a^2})}`, 'Irreducible mass.'],
    ],
    example: {
      title: 'How much can a merger radiate?',
      q: 'Two non-spinning 30 M☉ holes merge into a non-spinning hole. What is the smallest final mass the area theorem allows?',
      a: r`Area ∝ $M^2$, so $M_f^2\ge30^2+30^2$ and $M_f\ge42.4$ M☉: at most 17.6 M☉, or 29 %, could be radiated.`,
    },
    pitfall: ['“The area theorem means a black hole’s mass can never decrease.”', 'Mass can decrease by extracting rotational energy; only the area (and irreducible mass) cannot. Quantum effects (topic 3.3) break even that.'],
    extension: ['Christodoulou’s formula', 'M² = M_irr² + J²c²/(4G²M_irr²): the mass is the irreducible part plus rotational energy, much as the energy of a system is its free energy plus heat.'],
    checks: [
      { p: 'What is the horizon area of a 10 M☉ non-spinning black hole, in units of 10⁴ km²? Two decimals.', hint: '16π(GM/c²)², with GM☉/c² ≈ 1.477 km.', num: 1.1, tol: 0.01, why: '16π × (14.77 km)² ≈ 1.10 × 10⁴ km².' },
      { p: 'What is the largest percentage of the mass that two equal non-spinning holes can radiate when forming a non-spinning hole? One decimal.', hint: '1 − 1/√2.', num: 29.3, tol: 0.1, why: '(1 − 0.7071) × 100 ≈ 29.3 %.' },
    ],
    qs: [
      nq('application', 'What fraction of its mass is irreducible for a maximally spinning black hole (a = 1)? Four decimals.', 0.7071, 0.0001, r`$\sqrt{\tfrac12(1+0)}=1/\sqrt2$.`, 'Irreducible mass'),
      nq('application', 'Two non-spinning 30 M☉ holes merge into a non-spinning hole. What is the smallest final mass allowed, in M☉? Two decimals.', 42.43, 0.01, r`$\sqrt{900+900}\approx42.43$.`, 'Area theorem'),
      nq('application', 'What is the horizon area of a 1 M☉ Kerr hole with a = 0.9, in km²? One decimal.', 78.7, 0.1, r`$8\pi(1.477)^2(1+\sqrt{0.19})\approx78.7$ km².`, 'Event horizon area'),
      mc('concept', 'Which law of thermodynamics does the area theorem resemble?', [
        ['The second law: entropy never decreases', 'Correct.'],
        ['The first law: energy is conserved', 'That corresponds to dM relations, not the area theorem.'],
        ['The third law: absolute zero is unreachable', 'That corresponds to the impossibility of a = 1.'],
        ['The zeroth law: equilibrium is transitive', 'That corresponds to constant surface gravity.'],
      ], 'Area plays the role of entropy.', 'Area theorem'),
      mc('transfer', 'Energy is extracted from a spinning black hole by the Penrose process. What happens to its area?', [
        ['It stays the same or grows, while the mass falls', 'Correct.'],
        ['It shrinks with the mass', 'The area theorem forbids that.'],
        ['It drops to zero', 'Only the rotational energy can be removed.'],
        ['It oscillates', 'It never decreases.'],
      ], 'Only M − M_irr is extractable.', 'Penrose process'),
      mc('interpretation', 'Masses and spins of GW150914 before and after merger show the area increasing. What does that confirm?', [
        ['Hawking’s area theorem, in a real merger', 'Correct.'],
        ['That black holes evaporate', 'Evaporation would decrease area and is far too slow.'],
        ['That gravity is Newtonian', 'The test is relativistic.'],
        ['That mass was conserved', 'About 3 M☉ was radiated.'],
      ], 'Inspiral and ringdown give the areas before and after.', 'Ringdown'),
    ],
  },
  {
    id: 'grp-u3-3-2',
    title: 'Bekenstein–Hawking Entropy',
    core: r`**Black holes have entropy.** Bekenstein argued that throwing a box of hot gas into a black hole cannot destroy its entropy; the hole must carry entropy proportional to its area. Hawking’s discovery of black-hole radiation (topic 3.3) fixed the constant:
$$S=\frac{k\,c^3A}{4G\hbar}=\frac{k\,A}{4\ell_P^2},\qquad\ell_P=\sqrt{\frac{G\hbar}{c^3}}\approx1.6\times10^{-35}\ {\rm m}.$$
The entropy is a quarter of the horizon area in Planck units.

**How big.** For a Schwarzschild hole $S\propto M^2$:
- 1 M☉: $S/k\approx1.05\times10^{77}$, about $1.5\times10^{77}$ bits. The Sun itself has only about $10^{58}$.
- Sgr A* ($4.3\times10^6$ M☉): $S/k\approx1.9\times10^{90}$.
Supermassive black holes hold most of the entropy in the observable universe.

**Area, not volume.** Ordinary entropy grows with volume. That black-hole entropy grows with area suggests that the information in a region is bounded by its surface, the holographic principle.

**The generalised second law.** The sum of ordinary entropy outside and black-hole entropy never decreases. Dropping matter in raises the hole’s entropy by more than the matter carried; Hawking radiation lowers the hole’s entropy but adds more in radiation.

**Counting states.** In statistical mechanics $S=k\ln\Omega$. What microstates the black-hole entropy counts is a central question for quantum gravity; string theory reproduces $A/4$ for some special black holes.`,
    terms: [
      ['Bekenstein–Hawking entropy', 'S = kc³A/(4Għ): a quarter of the horizon area in Planck units.'],
      ['Planck length', 'ℓ_P = √(Għ/c³) ≈ 1.6 × 10⁻³⁵ m.'],
      ['Holographic principle', 'The idea that the information in a region is bounded by its surface area.'],
      ['Generalised second law', 'Ordinary plus black-hole entropy never decreases.'],
      ['Microstate', 'One of the quantum states counted by S = k ln Ω.'],
    ],
    math: [
      [r`S=\frac{kc^3A}{4G\hbar}`, 'Bekenstein–Hawking entropy.'],
      [r`\ell_P=\sqrt{G\hbar/c^3}`, 'Planck length.'],
      [r`S\propto M^2`, 'Scaling for Schwarzschild holes.'],
    ],
    example: {
      title: 'The entropy of a solar-mass black hole',
      q: 'Find S/k for a 1 M☉ black hole.',
      a: r`$A=16\pi(1477\ {\rm m})^2\approx1.10\times10^8$ m², so $S/k=A/(4\ell_P^2)\approx1.05\times10^{77}$: about $10^{19}$ times the Sun’s entropy.`,
    },
    pitfall: ['“A black hole has no entropy because it has no hair.”', 'No-hair means few classical parameters (M, J, Q); the enormous entropy counts hidden microstates.'],
    extension: ['Information paradox', 'If a black hole evaporates into exactly thermal radiation, the information about what fell in seems lost, contradicting quantum mechanics. Most physicists now expect the information to escape in subtle correlations of the radiation.'],
    checks: [
      { p: 'What is S/k for a 1 M☉ black hole, in units of 10⁷⁷? Two decimals.', hint: 'S/k = c³A/(4Għ) with A = 16π(GM/c²)².', num: 1.05, tol: 0.01, why: '≈ 1.05 × 10⁷⁷.' },
      { p: 'What is the Planck length, in units of 10⁻³⁵ m? Three decimals.', hint: '√(Għ/c³).', num: 1.616, tol: 0.001, why: '≈ 1.616 × 10⁻³⁵ m.' },
    ],
    qs: [
      nq('application', 'What is S/k for a 10 M☉ black hole, in units of 10⁷⁹? Two decimals.', 1.05, 0.01, r`$S\propto M^2$: 100 × 1.05 × 10⁷⁷.`, 'Bekenstein–Hawking entropy'),
      nq('application', 'What is S/k for Sgr A* (4.3 × 10⁶ M☉), in units of 10⁹⁰? Two decimals.', 1.94, 0.01, r`$1.049\times10^{77}\times(4.3\times10^6)^2\approx1.94\times10^{90}$.`, 'Bekenstein–Hawking entropy'),
      nq('application', 'How many bits, S/(k ln 2), does a 1 M☉ black hole hold, in units of 10⁷⁷? Two decimals.', 1.51, 0.01, r`$1.049\times10^{77}/0.6931\approx1.51\times10^{77}$.`, 'Microstate'),
      mc('concept', 'What is unusual about how black-hole entropy scales?', [
        ['It grows with horizon area, not with volume', 'Correct.'],
        ['It grows with temperature', 'Hotter (smaller) holes have less entropy.'],
        ['It is zero', 'It is enormous.'],
        ['It grows linearly with mass', 'It grows as M².'],
      ], 'S ∝ A suggests holography.', 'Holographic principle'),
      mc('transfer', 'A box of hot gas falls into a black hole. What happens to the total entropy?', [
        ['It increases, because the hole’s entropy grows by more than the gas carried', 'Correct.'],
        ['It decreases, because the gas’s entropy is lost', 'The generalised second law forbids that.'],
        ['It stays the same exactly', 'Typically it rises.'],
        ['It becomes undefined', 'It is well defined.'],
      ], 'The generalised second law holds.', 'Generalised second law'),
      mc('interpretation', 'Supermassive black holes carry far more entropy than all the stars. What does that tell us?', [
        ['Black holes are the most entropic objects in the universe', 'Correct.'],
        ['Stars are not in thermal equilibrium', 'Irrelevant to the comparison.'],
        ['Entropy is not conserved', 'Entropy is never conserved in general; it grows.'],
        ['Black holes are hot', 'Large black holes are extremely cold.'],
      ], 'S ∝ M² makes large holes dominate.', 'Bekenstein–Hawking entropy'),
    ],
  },
  {
    id: 'grp-u3-3-3',
    title: 'Hawking Radiation and Evaporation',
    core: r`**Hawking temperature.** Quantum fields near a horizon make a black hole radiate as a blackbody at
$$T=\frac{\hbar c^3}{8\pi GMk}\approx6.2\times10^{-8}\ {\rm K}\,\frac{M_\odot}{M}.$$
Smaller holes are hotter. A hole as warm as the cosmic microwave background (2.725 K) would weigh about $4.5\times10^{22}$ kg, less than the Moon.

**Negative heat capacity.** As a hole radiates it loses mass and gets hotter, so it radiates faster: a runaway that ends in a final burst. Holes larger than about the Moon’s mass are colder than the CMB and today absorb more than they emit.

**Evaporation time.** Radiating as a blackbody of area $\propto M^2$ at $T\propto1/M$, the power falls as $M^{-2}$, so $dM/dt=-K/M^2$ and the lifetime is
$$t=\frac{5120\pi G^2M^3}{\hbar c^4}$$
(counting only photons). A solar-mass hole would take about $2\times10^{67}$ years. A hole of about $1.7\times10^{11}$ kg, if one formed in the early universe, would be finishing now; this simple formula ignores the extra particle species that real holes emit when hot, which shorten the time.

**Spectrum.** The radiation peaks near $\lambda\approx2.9\times10^{-3}\,{\rm m\,K}/T$ (Wien’s law): about 47 km for a solar-mass hole, some 16 times the hole’s 3 km horizon radius.

**Why we have not seen it.** For any astrophysical black hole the radiation is unmeasurably faint and colder than the CMB. Searches look instead for bursts of gamma rays from evaporating primordial holes, and laboratory analogues (sound waves in flowing fluids) show related effects.`,
    terms: [
      ['Hawking temperature', 'The temperature ħc³/(8πGMk) of a black hole’s thermal radiation.'],
      ['Hawking radiation', 'Thermal radiation from a black hole caused by quantum fields near the horizon.'],
      ['Evaporation', 'The slow loss of mass of a black hole by Hawking radiation.'],
      ['Negative heat capacity', 'Getting hotter while losing energy, as black holes do.'],
      ['Primordial black hole', 'A hypothetical black hole formed in the early universe, possibly small enough to evaporate now.'],
    ],
    math: [
      [r`T=\frac{\hbar c^3}{8\pi GMk}`, 'Hawking temperature.'],
      [r`t=\frac{5120\pi G^2M^3}{\hbar c^4}`, 'Evaporation time (photons only).'],
      [r`\frac{dM}{dt}=-\frac{K}{M^2}`, 'Mass loss rate.'],
    ],
    example: {
      title: 'A hole in equilibrium with the CMB',
      q: 'What mass of black hole has the CMB temperature, 2.725 K?',
      a: r`$M=\hbar c^3/(8\pi Gk\times2.725)\approx4.5\times10^{22}$ kg, about 60 % of the Moon’s mass.`,
    },
    pitfall: ['“Large black holes evaporate fastest because they have the most surface.”', 'Large holes are far colder; the power ∝ T⁴A ∝ M⁻² is smallest for them.'],
    extension: ['Why the Hawking constant is exact', 'The temperature follows from the surface gravity κ = c⁴/(4GM) through kT = ħκ/(2πc), the same relation that gives the Unruh temperature of an accelerated observer.'],
    checks: [
      { p: 'What is the Hawking temperature of a 1 M☉ black hole, in units of 10⁻⁸ K? Two decimals.', hint: 'ħc³/(8πGMk).', num: 6.17, tol: 0.01, why: '≈ 6.17 × 10⁻⁸ K.' },
      { p: 'What mass of black hole has a Hawking temperature of 2.725 K, in units of 10²² kg? Two decimals.', hint: 'Solve for M.', num: 4.5, tol: 0.01, why: '≈ 4.50 × 10²² kg.' },
    ],
    qs: [
      nq('application', 'What is the evaporation time of a 1 M☉ black hole, in units of 10⁶⁷ years? Two decimals.', 2.1, 0.01, r`$5120\pi G^2M^3/(\hbar c^4)\approx6.62\times10^{74}$ s ≈ $2.10\times10^{67}$ yr.`, 'Evaporation'),
      nq('application', 'What mass evaporates in 13.8 billion years, in units of 10¹¹ kg? Two decimals.', 1.73, 0.01, r`$M=(t\hbar c^4/5120\pi G^2)^{1/3}\approx1.73\times10^{11}$ kg.`, 'Primordial black hole'),
      nq('application', 'At what wavelength does the Hawking radiation of a 1 M☉ hole peak (Wien’s b = 2.898 × 10⁻³ m K), in km? One decimal.', 47, 0.1, r`$2.898\times10^{-3}/6.168\times10^{-8}\approx4.70\times10^4$ m.`, 'Hawking radiation'),
      mc('concept', 'Why does an evaporating black hole speed up as it shrinks?', [
        ['Its temperature rises as its mass falls, so it radiates faster', 'Correct.'],
        ['It collides with more particles', 'Evaporation is not driven by collisions.'],
        ['Its horizon grows', 'It shrinks.'],
        ['Gravity weakens near the end', 'Temperature is what matters.'],
      ], 'Negative heat capacity drives a runaway.', 'Negative heat capacity'),
      mc('transfer', 'A 10 M☉ black hole sits in the 2.725 K CMB. Does it lose or gain mass today?', [
        ['It gains mass: it is far colder than the CMB', 'Correct.'],
        ['It loses mass by Hawking radiation', 'Its emission is tiny compared with what it absorbs.'],
        ['Its mass stays exactly constant', 'It absorbs CMB photons.'],
        ['It evaporates within a year', 'Its lifetime is enormous.'],
      ], 'T ≈ 6 × 10⁻⁹ K ≪ 2.725 K.', 'Hawking temperature'),
      mc('interpretation', 'No Hawking radiation from astrophysical black holes has been detected. What best explains this?', [
        ['It is far too faint and cold to measure', 'Correct.'],
        ['Hawking radiation has been disproved', 'It has not been tested directly.'],
        ['Black holes do not exist', 'They are well established.'],
        ['The radiation is absorbed by accretion disks', 'It is negligible even without disks.'],
      ], 'Stellar black holes are 10⁻⁸ K or colder.', 'Hawking radiation'),
    ],
  },
  {
    id: 'grp-u4-4-1',
    title: 'Solar-System Tests',
    core: r`**The PPN framework.** Many theories of gravity agree with Newton in weak fields but differ at the next order. The parametrised post-Newtonian (PPN) framework writes the metric with parameters such as $\gamma$, the space curvature produced per unit mass, and $\beta$, the nonlinearity of gravity. General relativity has $\gamma=\beta=1$.

**Light bending.** A ray passing a mass $M$ at impact parameter $b$ is deflected by
$$\delta=\frac{1+\gamma}{2}\,\frac{4GM}{c^2b}:$$
1.75″ at the Sun’s limb in general relativity, and half that, 0.875″, with $\gamma=0$ (no space curvature, a “Newtonian” value). The 1919 eclipse expedition favoured the full value. Far from the Sun the effect is smaller but measurable everywhere on the sky: 4.07 milliarcseconds at 90° from the Sun, which astrometry satellites must correct for.

**Perihelion shifts.** An orbit of semi-major axis $a$ and eccentricity $e$ precesses by
$$\Delta\varpi=\frac{6\pi GM}{c^2a(1-e^2)}\times\frac{2+2\gamma-\beta}{3}$$
per orbit. Mercury gains 43″ per century; Venus 8.6″ and the Earth 3.8″.

**Time delay.** Radar signals passing near the Sun are delayed (Shapiro delay), by
$$\Delta t\approx\frac{(1+\gamma)}{2}\frac{4GM}{c^3}\ln\frac{4r_1r_2}{b^2}$$
for a round trip. For Venus at superior conjunction, with the signal grazing the Sun, this is about 230 μs.

**The best limit.** In 2002 the Cassini spacecraft measured the frequency shift of radio signals passing the Sun and found $\gamma-1=(2.1\pm2.3)\times10^{-5}$: general relativity agrees to about one part in $10^5$.`,
    terms: [
      ['PPN parameter γ', 'The amount of space curvature produced per unit rest mass; 1 in general relativity.'],
      ['Light deflection', 'The bending of light by a mass, (1 + γ)/2 × 4GM/(c²b).'],
      ['Perihelion shift', 'The slow rotation of an orbit’s closest point.'],
      ['Shapiro delay', 'The extra travel time of light passing a mass.'],
      ['Parametrised post-Newtonian framework', 'A scheme for comparing weak-field theories of gravity by a few parameters.'],
    ],
    math: [
      [r`\delta=\frac{1+\gamma}{2}\frac{4GM}{c^2b}`, 'Light deflection.'],
      [r`\Delta\varpi=\frac{6\pi GM}{c^2a(1-e^2)}`, 'Perihelion shift per orbit (γ = β = 1).'],
      [r`\Delta t\approx\frac{4GM}{c^3}\ln\frac{4r_1r_2}{b^2}`, 'Round-trip Shapiro delay (γ = 1).'],
    ],
    example: {
      title: 'Venus’s perihelion',
      q: 'Venus has a = 1.082 × 10¹¹ m, e = 0.0068 and a period of 224.7 days. How much does its perihelion advance per century?',
      a: r`Per orbit $6\pi GM/(c^2a(1-e^2))\approx2.57\times10^{-7}$ rad; times $36\,525/224.7$ orbits ≈ 8.6″.`,
    },
    pitfall: ['“Newton predicted no bending of light at all.”', 'Treating light as particles under Newtonian gravity gives half the relativistic value; the extra half comes from the curvature of space.'],
    extension: ['Lunar laser ranging', 'Laser pulses bounced off retroreflectors on the Moon test the strong equivalence principle (the Nordtvedt effect) and constrain β and changes in G.'],
    checks: [
      { p: 'With γ = 0, what deflection would light grazing the Sun receive, in arcseconds? Three decimals.', hint: 'Half of 4GM/(c²R☉).', num: 0.876, tol: 0.001, why: '1.7515/2 ≈ 0.876″.' },
      { p: 'What is the round-trip Shapiro delay for radar to Venus at superior conjunction, grazing the Sun (r₁ = 1 AU, r₂ = 1.082 × 10¹¹ m, b = R☉), in μs? Nearest whole number.', hint: '(4GM/c³) ln(4r₁r₂/b²).', num: 233, tol: 1, why: '19.7 μs × ln(1.34 × 10⁶) ≈ 233 μs.' },
    ],
    qs: [
      nq('application', 'How much does Venus’s perihelion advance per century, in arcseconds? Two decimals.', 8.63, 0.01, r`$6\pi GM/(c^2a(1-e^2))$ per orbit times 162.5 orbits ≈ 8.63″.`, 'Perihelion shift'),
      nq('application', 'How much does the Earth’s perihelion advance per century (a = 1 AU, e = 0.0167, P = 365.25 d), in arcseconds? Two decimals.', 3.84, 0.01, r`≈ 3.84″ per century.`, 'Perihelion shift'),
      nq('application', 'Light from a star 90° from the Sun is deflected by 2GM/(c² × 1 AU). How much, in milliarcseconds? Two decimals.', 4.07, 0.01, r`$2\times1477/1.496\times10^{11}$ rad ≈ 4.07 mas.`, 'Light deflection'),
      mc('concept', 'What does the PPN parameter γ measure?', [
        ['How much space curvature a unit of mass produces', 'Correct.'],
        ['The speed of gravitational waves', 'That is a different test.'],
        ['The strength of Newton’s constant', 'G is not a PPN parameter.'],
        ['The mass of the Sun', 'γ is dimensionless and universal.'],
      ], 'γ = 1 in general relativity.', 'PPN parameter γ'),
      mc('transfer', 'A theory had γ = 0. How would its light bending at the Sun compare with general relativity?', [
        ['Half as large: 0.875″', 'Correct.'],
        ['Twice as large', 'The factor is (1 + γ)/2.'],
        ['Zero', 'Light is still attracted by Newtonian gravity.'],
        ['The same', 'It depends on γ.'],
      ], 'δ ∝ (1 + γ)/2.', 'Light deflection'),
      mc('interpretation', 'Cassini found γ − 1 = (2.1 ± 2.3) × 10⁻⁵. What does that mean?', [
        ['General relativity’s γ = 1 is confirmed to about 10⁻⁵', 'Correct.'],
        ['General relativity is ruled out', 'The result is consistent with zero deviation.'],
        ['γ is exactly 1.000021', 'The deviation is within its error.'],
        ['Light bending was not measured', 'The Shapiro frequency shift measures γ.'],
      ], 'The deviation is smaller than its uncertainty.', 'Shapiro delay'),
    ],
  },
  {
    id: 'grp-u4-4-2',
    title: 'Binary Pulsars',
    core: r`**A clock in orbit.** A pulsar in a tight orbit round another neutron star is a precise clock moving at hundreds of km/s in a strong field. The Hulse–Taylor pulsar PSR B1913+16 (discovered in 1974) has orbital period $P_b=27\,907$ s (7.75 hours), eccentricity 0.617, and masses 1.440 and 1.389 M☉.

**Orbital decay.** Gravitational waves carry off energy, and the period shrinks at the rate given by the quadrupole formula (Peters and Mathews):
$$\dot P_b=-\frac{192\pi G^{5/3}}{5c^5}\Big(\frac{P_b}{2\pi}\Big)^{-5/3}f(e)\,\frac{m_pm_c}{(m_p+m_c)^{1/3}},$$
$$f(e)=\frac{1+\tfrac{73}{24}e^2+\tfrac{37}{96}e^4}{(1-e^2)^{7/2}}.$$
Eccentricity boosts the rate: $f(0.6171)\approx11.85$. The prediction, $-2.40\times10^{-12}$ s/s, agrees with the measured decay (after correcting for the Galaxy’s acceleration) to about 0.2 %: the first evidence for gravitational waves, recognised by the 1993 Nobel Prize.

**The cumulative shift.** A shrinking period makes periastron arrive early by $\tfrac12(|\dot P_b|/P_b)t^2$: about 39 s after 30 years, the famous parabola.

**Periastron advance.** The orbit also precesses, at
$$\dot\omega=\frac{3}{1-e^2}\Big(\frac{2\pi}{P_b}\Big)^{5/3}\Big(\frac{GM}{c^3}\Big)^{2/3},$$
4.23° per year for Hulse–Taylor, 35 000 times Mercury’s rate. Measuring $\dot\omega$ and another relativistic effect gives the two masses; every further effect is then a test.

**The double pulsar.** PSR J0737−3039A/B, with both neutron stars seen as pulsars, has $P_b=8835$ s and $\dot P_b=-1.25\times10^{-12}$; it tests general relativity to better than 0.01 %.`,
    terms: [
      ['Binary pulsar', 'A pulsar in orbit with another compact star, a precise clock in a strong field.'],
      ['Orbital decay', 'The shrinking of an orbit as gravitational waves carry off energy.'],
      ['Eccentricity enhancement', 'The factor f(e) by which eccentric orbits radiate faster.'],
      ['Periastron advance', 'The precession of the orbit’s closest point.'],
      ['Post-Keplerian parameter', 'A measurable relativistic effect in pulsar timing, such as ω̇ or Ṗ_b.'],
    ],
    math: [
      [r`f(e)=\frac{1+\tfrac{73}{24}e^2+\tfrac{37}{96}e^4}{(1-e^2)^{7/2}}`, 'Eccentricity enhancement.'],
      [r`\Delta T=\tfrac12\frac{|\dot P_b|}{P_b}t^2`, 'Cumulative periastron shift.'],
      [r`\dot\omega=\frac{3}{1-e^2}\Big(\frac{2\pi}{P_b}\Big)^{5/3}\Big(\frac{GM}{c^3}\Big)^{2/3}`, 'Periastron advance.'],
    ],
    example: {
      title: 'The Hulse–Taylor decay',
      q: 'Predict Ṗ_b for P_b = 27 906.98 s, e = 0.6171, masses 1.4398 and 1.3886 M☉.',
      a: r`$f(e)\approx11.85$, and the formula gives $\dot P_b\approx-2.40\times10^{-12}$: the orbit loses about 76 μs per year.`,
    },
    pitfall: ['“The pulsar’s spin-down is what shrinks the orbit.”', 'Spin-down changes the pulse period; orbital decay changes the orbital period, through gravitational radiation.'],
    extension: ['Galactic correction', 'The observed Ṗ_b includes an apparent change from the pulsar’s acceleration in the Galaxy and its proper motion (the Shklovskii effect). Correcting for them is essential to the 0.2 % agreement.'],
    checks: [
      { p: 'What is the eccentricity factor f(e) for e = 0.6171? Two decimals.', hint: '(1 + 73e²/24 + 37e⁴/96)/(1 − e²)^3.5.', num: 11.85, tol: 0.01, why: '≈ 11.85.' },
      { p: 'What is |Ṗ_b| predicted for the Hulse–Taylor pulsar, in units of 10⁻¹²? Two decimals.', hint: 'Use the Peters–Mathews formula.', num: 2.4, tol: 0.01, why: '≈ 2.40 × 10⁻¹².' },
    ],
    qs: [
      nq('application', 'How early does periastron arrive after 30 years of decay at that rate, in seconds? One decimal.', 38.6, 0.1, r`$\tfrac12\times(2.40\times10^{-12}/27\,907)\times(9.47\times10^8)^2\approx38.6$ s.`, 'Orbital decay'),
      nq('application', 'What is the Hulse–Taylor periastron advance, in degrees per year? Two decimals.', 4.23, 0.01, r`The formula with $M=2.828$ M☉ gives about 4.23°/yr.`, 'Periastron advance'),
      nq('application', 'Predict |Ṗ_b| for the double pulsar (P_b = 8834.5 s, e = 0.0878, masses 1.338 and 1.249 M☉), in units of 10⁻¹². Two decimals.', 1.25, 0.01, r`$f(e)\approx1.04$; the formula gives about $1.25\times10^{-12}$.`, 'Binary pulsar'),
      mc('concept', 'Why does a binary pulsar’s orbit shrink?', [
        ['Gravitational waves carry off orbital energy', 'Correct.'],
        ['Tidal friction between the stars', 'Neutron stars are too compact for significant tides at this separation.'],
        ['Drag from interstellar gas', 'Far too weak.'],
        ['The pulsar’s spin-down', 'That affects the pulse period.'],
      ], 'The decay matches the quadrupole formula.', 'Orbital decay'),
      mc('transfer', 'A binary with the same masses but a circular orbit and the same period. How does its decay compare?', [
        ['About 12 times slower', 'Correct.'],
        ['The same', 'f(e) is 11.85 for e = 0.617 and 1 for e = 0.'],
        ['Faster', 'Eccentricity speeds the decay.'],
        ['Zero', 'Circular binaries still radiate.'],
      ], 'Close periastron passages dominate the radiation.', 'Eccentricity enhancement'),
      mc('interpretation', 'The measured decay of the Hulse–Taylor orbit agrees with the prediction to 0.2 %. What did that establish?', [
        ['Gravitational waves exist and carry energy as general relativity predicts', 'Correct.'],
        ['Gravitational waves were directly detected', 'The direct detection came in 2015.'],
        ['Neutron stars are black holes', 'They are neutron stars.'],
        ['Newtonian gravity is exact', 'Newton predicts no decay.'],
      ], 'Indirect but decisive evidence for gravitational radiation.', 'Post-Keplerian parameter'),
    ],
  },
  {
    id: 'grp-u4-4-3',
    title: 'Strong-Field Tests',
    core: r`**Ringdown.** A newly formed black hole settles by ringing in quasinormal modes, damped oscillations whose frequencies depend only on its mass and spin (the no-hair theorem). For a non-spinning hole the dominant mode has
$$\frac{GM}{c^3}\,\omega=0.3737-0.0890\,i,$$
so $f=0.3737\,c^3/(2\pi GM)$ and the damping time is $\tau=GM/(0.0890\,c^3)$. A 62 M☉ non-spinning hole would ring at about 195 Hz for a few milliseconds; spin raises the frequency, and GW150914’s spinning remnant rang near 250 Hz. Checking that the ringdown matches the mass and spin inferred from the inspiral tests the no-hair theorem.

**Inspiral–merger–ringdown consistency.** The final mass and spin predicted from the inspiral can be compared with those measured from the ringdown. They agree, a test in the regime where fields are strongest and speeds near $c$.

**The speed of gravity.** On 17 August 2017 the neutron-star merger GW170817 at about 40 Mpc was followed 1.7 s later by a gamma-ray burst. Even if the whole delay were due to a speed difference,
$$\frac{|v_g-c|}{c}\lesssim\frac{c\,\Delta t}{D}\approx4\times10^{-16}.$$
This ruled out many alternative theories of gravity in which gravitational waves travel at a different speed.

**Black-hole shadows.** A black hole in front of glowing gas casts a shadow of diameter $2\sqrt{27}\,GM/c^2$, about 5.2 Schwarzschild radii. Its angular size is
$$\theta=\frac{2\sqrt{27}\,GM}{c^2D}.$$
For M87* ($6.5\times10^9$ M☉ at 16.8 Mpc) this is about 40 μas, and for Sgr A* ($4.3\times10^6$ M☉ at 8.28 kpc) about 53 μas, consistent with the rings imaged by the Event Horizon Telescope (42 and 52 μas).`,
    terms: [
      ['Quasinormal mode', 'A damped oscillation of a black hole, set by its mass and spin.'],
      ['No-hair theorem', 'An isolated black hole is described by mass, spin and charge alone.'],
      ['Ringdown test', 'Checking that ringdown frequencies match the mass and spin from the inspiral.'],
      ['Speed of gravity', 'The propagation speed of gravitational waves, equal to c in general relativity.'],
      ['Black-hole shadow', 'The dark region of diameter 2√27 GM/c² seen against glowing gas.'],
    ],
    math: [
      [r`f=\frac{0.3737\,c^3}{2\pi GM}`, 'Fundamental ringdown frequency (non-spinning).'],
      [r`\tau=\frac{GM}{0.0890\,c^3}`, 'Ringdown damping time.'],
      [r`\theta=\frac{2\sqrt{27}\,GM}{c^2D}`, 'Angular diameter of the shadow.'],
    ],
    example: {
      title: 'How fast is gravity?',
      q: 'GW170817 at 40 Mpc arrived 1.7 s before its gamma rays. Bound the speed difference.',
      a: r`$c\Delta t/D=2.998\times10^8\times1.7/1.234\times10^{24}\approx4.1\times10^{-16}$.`,
    },
    pitfall: ['“The gamma rays arrived later, so gravity is faster than light.”', 'The delay is consistent with the burst being emitted a little after the merger; it bounds the speed difference rather than measuring one.'],
    extension: ['Testing the photon ring', 'Light orbiting the black hole several times forms nested sub-rings whose sizes depend on the spacetime alone. Future space-based interferometry could measure them as a sharper test of the Kerr metric.'],
    checks: [
      { p: 'At what frequency would a non-spinning 62 M☉ black hole ring, in Hz? Nearest whole number.', hint: 'f = 0.3737c³/(2πGM).', num: 195, tol: 0.5, why: '≈ 194.7 Hz.' },
      { p: 'What is its damping time GM/(0.0890c³), in milliseconds? Two decimals.', hint: 'GM/c³ ≈ 0.305 ms for 62 M☉.', num: 3.43, tol: 0.01, why: '0.3054/0.0890 ≈ 3.43 ms.' },
    ],
    qs: [
      nq('application', 'Bound |v_g − c|/c from a 1.7 s delay over 40 Mpc, in units of 10⁻¹⁶. Two decimals.', 4.13, 0.01, r`$2.998\times10^8\times1.7/(40\times3.086\times10^{22})\approx4.13\times10^{-16}$.`, 'Speed of gravity'),
      nq('application', 'What is the shadow angular diameter of M87* (6.5 × 10⁹ M☉ at 16.8 Mpc), in μas? One decimal.', 39.7, 0.1, r`$2\sqrt{27}GM/(c^2D)\approx1.92\times10^{-10}$ rad ≈ 39.7 μas.`, 'Black-hole shadow'),
      nq('application', 'What is the shadow angular diameter of Sgr A* (4.3 × 10⁶ M☉ at 8.28 kpc), in μas? One decimal.', 53.3, 0.1, r`≈ 53.3 μas.`, 'Black-hole shadow'),
      mc('concept', 'Why do ringdown frequencies test the no-hair theorem?', [
        ['They should depend only on the final mass and spin', 'Correct.'],
        ['They measure the black hole’s charge directly', 'Astrophysical holes are nearly uncharged.'],
        ['They reveal what fell into the hole', 'No-hair says that information is not in the modes.'],
        ['They test the speed of gravity', 'That is a separate test.'],
      ], 'Two or more modes must agree on one (M, a).', 'No-hair theorem'),
      mc('transfer', 'If gravitational waves travelled 10⁻¹⁰ slower than light, what would GW170817 have shown?', [
        ['The gamma rays arriving about five days before the waves', 'Correct.'],
        ['No difference at all', 'A lag of 10⁻¹⁰ over 1.3 × 10⁸ years of travel is days, easily seen.'],
        ['The waves arriving first by 1.7 s', 'That is what was seen.'],
        ['No gamma rays', 'The burst would still arrive.'],
      ], '40 Mpc is about 1.3 × 10⁸ light-years, and 10⁻¹⁰ of that travel time is about 4 × 10⁵ s, nearly five days.', 'Speed of gravity'),
      mc('interpretation', 'The Event Horizon Telescope ring of M87* is about 42 μas, close to the predicted shadow. What does that support?', [
        ['The Kerr black-hole picture with the dynamically measured mass', 'Correct.'],
        ['That M87* is a neutron star', 'A neutron star could not be so massive.'],
        ['That general relativity is wrong by 10 %', 'Emission and spin effects account for the difference.'],
        ['That the distance to M87 is unknown', 'The distance is well measured.'],
      ], 'Shadow size scales with M/D.', 'Black-hole shadow'),
    ],
  },
];

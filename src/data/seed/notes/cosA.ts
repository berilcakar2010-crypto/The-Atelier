import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Cosmology Units 1–2: cosmological expansion, and the early universe.
 * Constants: G = 6.674 × 10⁻¹¹ N m²/kg², c = 2.998 × 10⁵ km/s,
 * 1 Mpc = 3.086 × 10²² m, 1 year = 3.156 × 10⁷ s, k = 8.617 × 10⁻⁵ eV/K,
 * T₀ = 2.7255 K. Examples take H₀ = 70 km/s/Mpc, Ωm = 0.3, ΩΛ = 0.7.
 */
export const cosA: NoteSpec[] = [
  {
    id: 'cos-u1-1-1',
    title: 'Hubble’s Law',
    core: r`**Galaxies recede.** Distant galaxies move away from us at speeds proportional to their distances:
$$v=H_0\,d.$$
The Hubble constant is about $70$ km s⁻¹ Mpc⁻¹: a galaxy 100 Mpc away recedes at about 7000 km/s. Measurements disagree slightly: the CMB gives 67.4, local supernovae about 73.

**No centre.** Uniform expansion looks the same from every galaxy: stretch a grid and every point sees the others recede at speeds proportional to their distances. Galaxies are not flying through space from an explosion; the space between them is growing.

**Time and distance scales.** Running the expansion backwards at a constant rate brings everything together a time
$$t_H=\frac1{H_0}\approx14\ \text{Gyr}$$
ago (14.0 Gyr for $H_0=70$, 14.5 Gyr for 67.4). The true age depends on how the expansion rate has changed, but it is close. The Hubble distance $c/H_0\approx4300$ Mpc is the distance at which the law would give the speed of light; it sets the size of the observable universe.

**Redshift.** Light from a receding galaxy is stretched. For small redshifts $z\approx v/c$, so $d\approx cz/H_0$. At $z=0.1$ that is about 430 Mpc. At larger $z$ the redshift is not a Doppler speed but a measure of how much the universe has expanded (topic 1.3).`,
    terms: [
      ['Hubble constant', 'H₀ ≈ 70 km/s/Mpc, the present expansion rate: speed per unit distance.'],
      ['Hubble’s law', 'v = H₀d for galaxies far enough that local motions are small.'],
      ['Hubble time', '1/H₀ ≈ 14 Gyr, the time scale of the expansion.'],
      ['Hubble distance', 'c/H₀ ≈ 4300 Mpc, the scale of the observable universe.'],
      ['Cosmological redshift', 'The stretching of light by expansion; z ≈ v/c only for small z.'],
    ],
    math: [
      [r`v=H_0d`, 'Hubble’s law.'],
      [r`t_H=1/H_0,\quad d_H=c/H_0`, 'Hubble time and distance.'],
      [r`d\approx cz/H_0\quad(z\ll1)`, 'Distance from a small redshift.'],
    ],
    example: {
      title: 'A galaxy at 7000 km/s',
      q: r`A galaxy recedes at 7000 km/s. How far is it, for $H_0=70$ km/s/Mpc?`,
      a: r`$d=v/H_0=7000/70=100$ Mpc.`,
    },
    pitfall: ['“The Big Bang happened at a point, and we are near the middle.”', 'Every observer sees the same Hubble flow; the expansion has no centre and happened everywhere.'],
    extension: ['The Hubble tension', 'Local distance-ladder measurements give about 73 km/s/Mpc, the CMB with ΛCDM about 67; the gap is many times the stated errors and may point to new physics or hidden systematics.'],
    checks: [
      { p: 'A galaxy recedes at 7000 km/s. How far is it for H₀ = 70 km/s/Mpc, in Mpc?', hint: 'd = v/H₀.', num: 100, tol: 0.01, why: '7000/70 = 100 Mpc.' },
      { p: 'What is the Hubble distance c/H₀ for H₀ = 70 km/s/Mpc, in Mpc? One decimal.', hint: 'c = 2.998 × 10⁵ km/s.', num: 4282.9, tol: 0.5, why: '299 800/70 ≈ 4282.9 Mpc.' },
    ],
    qs: [
      nq('application', 'How fast does a galaxy 200 Mpc away recede for H₀ = 67.4 km/s/Mpc, in km/s?', 13480, 1, r`$67.4\times200$.`, 'Hubble’s law'),
      nq('application', 'A galaxy has z = 0.1. Using d ≈ cz/H₀ with H₀ = 70, how far is it, in Mpc? One decimal.', 428.3, 0.1, r`$0.1\times299\,800/70\approx428.3$.`, 'Cosmological redshift'),
      nq('application', 'What is the Hubble time for H₀ = 67.4 km/s/Mpc, in Gyr? Two decimals.', 14.51, 0.01, r`$3.086\times10^{19}\ \text{km}/67.4/3.156\times10^{16}\approx14.51$ Gyr.`, 'Hubble time'),
      mc('concept', 'Why does Hubble’s law not single out our position?', [
        ['In uniform expansion every observer sees speed proportional to distance', 'Correct.'],
        ['Because our galaxy is at rest', 'Rest is not what makes the law universal.'],
        ['Because we are at the centre', 'Expansion has no centre.'],
        ['Because nearby galaxies are moving towards us', 'Local motions are a separate effect.'],
      ], 'Scaling all distances by one factor gives the same law from every point.', 'Hubble’s law'),
      mc('transfer', 'If H₀ were twice as large, what would happen to the Hubble time?', [
        ['It would halve', 'Correct: t_H = 1/H₀.'],
        ['It would double', 'A faster expansion means a shorter time scale.'],
        ['It would not change', 'It depends directly on H₀.'],
        ['It would fall by four', 'It is inversely proportional, not to the square.'],
      ], 'A faster expansion reaches today’s size sooner.', 'Hubble time'),
      mc('interpretation', 'The Andromeda galaxy is approaching us at about 110 km/s. Does this contradict Hubble’s law?', [
        ['No: at 0.77 Mpc its own motion outweighs the 54 km/s Hubble flow', 'Correct.'],
        ['Yes: all galaxies should recede', 'Local gravity dominates for nearby galaxies.'],
        ['Yes: H₀ must be negative nearby', 'H₀ is the same everywhere.'],
        ['No: Andromeda is inside the Milky Way', 'It is a separate galaxy.'],
      ], 'Hubble’s law holds when the expansion speed exceeds peculiar motions of a few hundred km/s.', 'Hubble constant'),
    ],
  },
  {
    id: 'cos-u1-1-2',
    title: 'Friedmann Equations',
    core: r`**The expansion equation.** For a uniform universe general relativity gives the Friedmann equation
$$H^2=\left(\frac{\dot a}{a}\right)^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}.$$
A Newtonian picture helps: a ball of galaxies expanding against its own gravity has kinetic minus potential energy fixed, and the curvature term $k$ plays the role of that energy.

**Critical density.** A flat universe ($k=0$, no $\Lambda$) needs exactly
$$\rho_c=\frac{3H_0^2}{8\pi G}.$$
For $H_0=70$ km/s/Mpc, $\rho_c=9.20\times10^{-27}$ kg/m³, about five and a half hydrogen atoms per cubic metre. Densities are quoted as fractions $\Omega=\rho/\rho_c$, and the Friedmann equation today reads
$$\Omega_m+\Omega_r+\Omega_\Lambda+\Omega_k=1.$$
Observations give a flat universe ($|\Omega_k|<0.01$) with $\Omega_m\approx0.3$ and $\Omega_\Lambda\approx0.7$.

**Acceleration.** The second Friedmann equation says that matter and radiation decelerate the expansion while a cosmological constant accelerates it. Today’s deceleration parameter is
$$q_0=\tfrac12\Omega_m-\Omega_\Lambda,$$
so a universe with 0.3 and 0.7 has $q_0=-0.55$: it is accelerating.

**A simple solution.** A flat universe of matter alone (the Einstein–de Sitter model) grows as $a\propto t^{2/3}$ and is $\tfrac23t_H$ old: 9.3 Gyr for $H_0=70$. That is younger than the oldest stars, one early sign that matter alone is not enough.`,
    terms: [
      ['Friedmann equation', 'H² = (8πG/3)ρ − kc²/a² + Λc²/3, the expansion law of a uniform universe.'],
      ['Critical density', 'ρc = 3H₀²/8πG, the density of a flat universe.'],
      ['Density parameter', 'Ω = ρ/ρc for each component; the Ωs (with curvature) sum to 1.'],
      ['Deceleration parameter', 'q₀ = Ωm/2 − ΩΛ; negative means accelerating.'],
      ['Einstein–de Sitter model', 'A flat universe of matter only, with a ∝ t^(2/3) and age 2/(3H₀).'],
    ],
    math: [
      [r`H^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}`, 'Friedmann equation.'],
      [r`\rho_c=\frac{3H_0^2}{8\pi G}`, 'Critical density.'],
      [r`q_0=\tfrac12\Omega_m-\Omega_\Lambda`, 'Deceleration parameter (radiation neglected).'],
    ],
    example: {
      title: 'How dense is a flat universe?',
      q: r`What is the critical density for $H_0=70$ km/s/Mpc?`,
      a: r`$H_0=2.268\times10^{-18}$ s⁻¹, so $\rho_c=3H_0^2/8\pi G\approx9.20\times10^{-27}$ kg/m³.`,
    },
    pitfall: ['“A flat universe cannot be infinite” or “curvature means the universe is shaped like a ball in space.”', 'Curvature describes the geometry of space itself; a flat universe can be infinite, and nothing lies “outside” a curved one.'],
    extension: ['The flatness problem', 'Any small departure from Ωtotal = 1 grows with time; that ours is still within 1 % of flat needed extreme fine-tuning early on, which inflation explains.'],
    checks: [
      { p: 'What is the critical density for H₀ = 70 km/s/Mpc, in units of 10⁻²⁶ kg/m³? Three decimals.', hint: r`$\rho_c=3H_0^2/8\pi G$ with $H_0$ in s⁻¹.`, num: 0.920, tol: 0.001, why: '≈ 9.20 × 10⁻²⁷ kg/m³.' },
      { p: 'A universe has Ωm = 0.3 and ΩΛ = 0.6 (radiation negligible). What is Ωk?', hint: 'The Ωs sum to 1.', num: 0.1, tol: 0.001, why: '1 − 0.3 − 0.6 = 0.1 (open).' },
    ],
    qs: [
      nq('application', 'How many hydrogen atoms (1.6735 × 10⁻²⁷ kg) per cubic metre make up the critical density for H₀ = 70? Two decimals.', 5.50, 0.01, r`$9.20\times10^{-27}/1.6735\times10^{-27}\approx5.50$.`, 'Critical density'),
      nq('application', 'What is q₀ for Ωm = 0.3 and ΩΛ = 0.7? Two decimals.', -0.55, 0.001, r`$0.15-0.7=-0.55$.`, 'Deceleration parameter'),
      nq('application', 'How old is an Einstein–de Sitter universe with H₀ = 70, in Gyr? Two decimals.', 9.31, 0.01, r`$\tfrac23\times13.97\approx9.31$ Gyr.`, 'Einstein–de Sitter model'),
      mc('concept', 'What does the curvature term in the Friedmann equation correspond to in the Newtonian picture?', [
        ['The total energy of an expanding ball of galaxies', 'Correct.'],
        ['The rotation of the universe', 'The model has no rotation.'],
        ['The pressure of radiation', 'That enters through the density and the second equation.'],
        ['The speed of light', 'c appears only as a unit conversion.'],
      ], 'Positive energy means unbound (open), negative bound (closed).', 'Friedmann equation'),
      mc('transfer', 'A survey finds Ωm = 0.3 and no dark energy. What geometry and fate follow?', [
        ['Open (Ωk = 0.7) and expanding for ever', 'Correct.'],
        ['Flat and slowly halting', 'The Ωs do not sum to 1 without curvature.'],
        ['Closed and recollapsing', 'Ωm < 1 is not enough to close it.'],
        ['Accelerating', 'Without Λ, q₀ = 0.15 > 0.'],
      ], 'With Λ = 0, the matter density alone decides geometry and fate.', 'Density parameter'),
      mc('interpretation', 'Globular clusters are about 12–13 Gyr old, yet a matter-only universe with H₀ = 70 is 9.3 Gyr old. What does that suggest?', [
        ['The expansion has not been decelerating all along: something like dark energy is needed', 'Correct.'],
        ['The stars must be wrongly dated by a factor of two', 'Stellar ages are well constrained.'],
        ['H₀ must be much larger', 'That would make the universe younger still.'],
        ['The universe is closed', 'That makes it younger, not older.'],
      ], 'An accelerating universe is older than 2/(3H₀).', 'Einstein–de Sitter model'),
    ],
  },
  {
    id: 'cos-u1-1-3',
    title: 'Cosmic Scale Factor',
    core: r`**The scale factor.** All distances between galaxies grow in proportion to one function of time, the scale factor $a(t)$, set to 1 today. Light emitted when the universe was smaller arrives stretched by the same factor:
$$1+z=\frac{1}{a}.$$
A galaxy at $z=3$ is seen as it was when the universe was a quarter of its present size.

**How the contents dilute.** As $a$ grows,
- matter (cold) thins out as volume: $\rho_m\propto a^{-3}$;
- radiation thins as volume and each photon is redshifted: $\rho_r\propto a^{-4}$;
- a cosmological constant does not dilute: $\rho_\Lambda=$ constant.

So radiation dominated early, matter later, and dark energy today. Matter and radiation were equal when $\Omega_r(1+z)^4=\Omega_m(1+z)^3$; with $\Omega_r\approx9\times10^{-5}$ and $\Omega_m=0.3$, at $z\approx3300$.

**Temperature.** The CMB keeps a blackbody shape with $T\propto1/a$: $T=T_0(1+z)$, with $T_0=2.7255$ K. At $z=1100$ it was about 3000 K.

**Growth laws.** In a flat universe dominated by one component, $a\propto t^{2/3}$ for matter and $a\propto t^{1/2}$ for radiation; with only $\Lambda$, $a$ grows exponentially. Doubling the size in the matter era takes the age from $t$ to $2^{3/2}t\approx2.83t$.`,
    terms: [
      ['Scale factor', 'a(t), the relative size of the universe, with a = 1 today.'],
      ['Redshift', '1 + z = 1/a: the factor by which light has been stretched.'],
      ['Matter–radiation equality', 'When matter and radiation densities were equal, near z ≈ 3300.'],
      ['Radiation era', 'The early time when radiation dominated and a ∝ t^(1/2).'],
      ['Matter era', 'The time when matter dominated and a ∝ t^(2/3).'],
    ],
    math: [
      [r`1+z=1/a`, 'Redshift and scale factor.'],
      [r`\rho_m\propto a^{-3},\ \rho_r\propto a^{-4},\ \rho_\Lambda=\text{const}`, 'Dilution of each component.'],
      [r`T=T_0(1+z)`, 'Temperature of the background radiation.'],
    ],
    example: {
      title: 'The universe at z = 3',
      q: r`What were the scale factor and the CMB temperature at $z=3$?`,
      a: r`$a=1/4=0.25$, and $T=2.7255\times4\approx10.9$ K.`,
    },
    pitfall: ['“Galaxies, atoms and people expand with the universe.”', 'Bound systems are held together by their own forces and do not grow; only the distances between unbound galaxies follow a(t).'],
    extension: ['Horizons', 'Light has had a finite time to travel, so we see only a finite region, the particle horizon, now about 14 000 Mpc in comoving distance; points farther than that have never been in causal contact with us.'],
    checks: [
      { p: 'What was the scale factor at z = 3?', hint: 'a = 1/(1 + z).', num: 0.25, tol: 0.0001, why: '1/4.' },
      { p: 'What was the CMB temperature at z = 1100 (T₀ = 2.7255 K), in K? One decimal.', hint: 'T = T₀(1 + z).', num: 3000.8, tol: 0.2, why: '2.7255 × 1101 ≈ 3000.8 K.' },
    ],
    qs: [
      nq('application', 'At what redshift was the universe half its present size?', 1, 0.0001, r`$1+z=2$.`, 'Redshift'),
      nq('application', 'In the matter era a ∝ t^(2/3). By what factor does the age grow while the scale factor doubles? Three decimals.', 2.828, 0.001, r`$t\propto a^{3/2}$, so $2^{1.5}\approx2.828$.`, 'Matter era'),
      nq('application', 'With Ωr = 9.0 × 10⁻⁵ and Ωm = 0.3, at what redshift were matter and radiation densities equal? One decimal.', 3332.3, 1, r`$1+z=\Omega_m/\Omega_r=3333.3$.`, 'Matter–radiation equality'),
      mc('concept', 'Why does radiation density fall faster than matter density as the universe expands?', [
        ['Photons are diluted by volume and each loses energy to redshift', 'Correct: a⁻⁴ against a⁻³.'],
        ['Photons are absorbed by matter', 'The CMB is hardly absorbed.'],
        ['Matter is created as the universe grows', 'Matter is conserved.'],
        ['Radiation leaks out of the universe', 'There is nowhere to leak to.'],
      ], 'The extra factor of a is the redshift of each photon.', 'Radiation era'),
      mc('transfer', 'A distant quasar’s lines show λ_obs = 4λ_emit. What do you conclude?', [
        ['The universe has grown fourfold since the light left: z = 3', 'Correct.'],
        ['The quasar moves at four times the speed of light', 'Cosmological redshift is not a Doppler speed.'],
        ['z = 4', '1 + z = 4, so z = 3.'],
        ['The light came from a hotter source', 'Temperature does not shift lines this way.'],
      ], '1 + z is the ratio of the scale factors.', 'Scale factor'),
      mc('interpretation', 'Which component will dominate the far future of an expanding universe with Λ, matter and radiation?', [
        ['The cosmological constant, because it does not dilute', 'Correct.'],
        ['Radiation, because it is fastest', 'It dilutes fastest.'],
        ['Matter, because it has mass', 'It dilutes as a⁻³.'],
        ['They stay in fixed proportions', 'They dilute at different rates.'],
      ], 'Anything that dilutes eventually loses to something that does not.', 'Scale factor'),
    ],
  },
  {
    id: 'cos-u2-2-1',
    title: 'Big Bang Nucleosynthesis',
    core: r`**A hot beginning.** In the first second the universe was a dense soup of photons, electrons, positrons, neutrinos, protons and neutrons, hotter than $10^{10}$ K ($kT\approx1$ MeV). Weak reactions such as $n+\nu_e\leftrightarrow p+e^-$ kept neutrons and protons in thermal balance, with
$$\frac{n}{p}=e^{-\Delta mc^2/kT},\qquad\Delta mc^2=1.293\ \text{MeV}.$$

**Freeze-out.** As the universe cooled, the weak reactions became too slow to keep up with the expansion. Near $kT\approx0.8$ MeV the ratio froze at about $e^{-1.293/0.8}\approx0.20$, roughly one neutron for every five protons. Free neutrons then decayed (lifetime 879.4 s) until nuclei could form.

**Making helium.** Deuterium is fragile: the many photons broke it apart until the temperature fell to about $10^9$ K, a few minutes in. By then decays had lowered the ratio to about 1/7. Almost every surviving neutron ended in helium-4, which has two neutrons and two protons. So the helium mass fraction is
$$Y=\frac{2(n/p)}{1+n/p}\approx\frac{2/7}{8/7}=0.25.$$
Observed primordial helium is close to 0.245, a striking success.

**The other light elements.** Traces of deuterium (about 2.5 per 100 000 hydrogen atoms), helium-3 and lithium-7 were also made. The deuterium abundance depends steeply on the density of ordinary matter. It gives $\Omega_bh^2\approx0.022$, so ordinary matter is only about 5 % of the critical density. Heavier elements were not made: there is no stable nucleus of mass 5 or 8 to step through, and the universe cooled too fast.`,
    terms: [
      ['Freeze-out', 'When a reaction becomes too slow to keep up with the expansion, fixing an abundance.'],
      ['Neutron-to-proton ratio', 'n/p = e^(−1.293 MeV/kT) in equilibrium; about 1/5 at freeze-out and 1/7 when helium forms.'],
      ['Helium mass fraction', 'Y = 2(n/p)/(1 + n/p), about 0.25 by mass.'],
      ['Deuterium bottleneck', 'The delay in nucleosynthesis while photons break up deuterium.'],
      ['Baryon density', 'Ωb h² ≈ 0.022, fixed by the deuterium abundance.'],
    ],
    math: [
      [r`n/p=e^{-\Delta mc^2/kT}`, 'Equilibrium neutron-to-proton ratio.'],
      [r`Y=\frac{2(n/p)}{1+n/p}`, 'Helium mass fraction if every neutron ends in helium.'],
      [r`N(t)=N_0e^{-t/\tau_n}`, 'Free-neutron decay, τn = 879.4 s.'],
    ],
    example: {
      title: 'The helium fraction',
      q: r`If n/p = 1/7 when nuclei form, what fraction of the mass ends in helium?`,
      a: r`Out of 8 nucleons (1 n, 7 p), 2 form half a helium nucleus with 2 protons: $Y=2/8=0.25$.`,
    },
    pitfall: ['“The light elements were all made in stars.”', 'Stars do make helium, but not nearly enough to explain 25 % everywhere, and stars destroy deuterium; both point to a hot early universe.'],
    extension: ['The lithium problem', 'Old stars show about three times less lithium-7 than nucleosynthesis predicts, while deuterium and helium agree; whether the cause is stellar physics or new physics is open.'],
    checks: [
      { p: 'What is the equilibrium n/p ratio at kT = 0.8 MeV (Δmc² = 1.293 MeV)? Four decimals.', hint: r`$e^{-1.293/0.8}$.`, num: 0.1986, tol: 0.0001, why: 'e^(−1.616) ≈ 0.1986.' },
      { p: 'If n/p = 1/7 when nuclei form, what is the helium mass fraction Y?', hint: r`$Y=2(n/p)/(1+n/p)$.`, num: 0.25, tol: 0.0001, why: '(2/7)/(8/7) = 0.25.' },
    ],
    qs: [
      nq('application', 'What fraction of free neutrons survives 180 s (lifetime 879.4 s)? Four decimals.', 0.8149, 0.0001, r`$e^{-180/879.4}\approx0.8149$.`, 'Freeze-out'),
      nq('application', 'What would Y be if n/p were 1/6 when nuclei formed? Four decimals.', 0.2857, 0.0001, r`$(2/6)/(7/6)=2/7$.`, 'Helium mass fraction'),
      nq('application', 'What temperature corresponds to kT = 1 MeV, in units of 10¹⁰ K? Three decimals.', 1.160, 0.001, r`$10^6/8.617\times10^{-5}\approx1.160\times10^{10}$ K.`, 'Freeze-out'),
      mc('concept', 'Why does nearly every neutron end up in helium-4?', [
        ['Helium-4 is by far the most tightly bound light nucleus, and no stable mass-5 or 8 nucleus lets fusion go further', 'Correct.'],
        ['Neutrons prefer helium', 'Binding energy decides it.'],
        ['Deuterium is heavier than helium', 'It is lighter.'],
        ['Protons decay into helium', 'Protons are stable.'],
      ], 'Fusion stops at helium-4 because of the gaps at mass 5 and 8.', 'Helium mass fraction'),
      mc('transfer', 'If the neutron lifetime were much shorter, how would the helium fraction change?', [
        ['It would fall, because more neutrons decay before nuclei form', 'Correct.'],
        ['It would rise', 'Fewer neutrons means less helium.'],
        ['It would not change', 'Y depends on n/p when nuclei form.'],
        ['Helium would be replaced by lithium', 'Lithium needs neutrons too.'],
      ], 'Fewer neutrons at the bottleneck means less helium.', 'Neutron-to-proton ratio'),
      mc('interpretation', 'A gas cloud with almost no heavy elements still has 24.5 % helium by mass. What does that tell us?', [
        ['Most helium was made before any stars, in the early universe', 'Correct.'],
        ['The cloud was enriched by many supernovae', 'Then it would contain heavy elements.'],
        ['Helium forms by itself in cold gas', 'Fusion needs extreme temperatures.'],
        ['The measurement must be wrong', 'It matches the Big Bang prediction.'],
      ], 'Primordial helium is a fossil of the first minutes.', 'Baryon density'),
    ],
  },
  {
    id: 'cos-u2-2-2',
    title: 'Recombination',
    core: r`**A foggy universe.** For the first 380 000 years the universe was an ionised plasma. Free electrons scattered photons constantly, so light could not travel far: the universe was opaque, like the inside of a star.

**Neutral atoms form.** As the universe cooled, electrons combined with nuclei to make neutral hydrogen and helium. Hydrogen’s ionisation energy is 13.6 eV, which corresponds to $13.6/k\approx158\,000$ K. Yet recombination happened only at about 3000 K, where $kT\approx0.26$ eV. The reason is the enormous number of photons: about 411 per cubic centimetre today, some $1.6\times10^9$ for every proton. Even when typical photons were too weak, the rare energetic ones in the blackbody tail kept re-ionising hydrogen until the temperature dropped far below 13.6 eV.

**Last scattering.** Once the electrons were bound, photons stopped scattering and travelled freely. The surface they last scattered from, at $z\approx1090$ and $T=2.7255\times1091\approx2970$ K, is what we see as the cosmic microwave background. At that temperature the radiation peaked near 970 nm, in the near infrared. It has since been stretched by a factor of 1091 into microwaves.

**Decoupling of matter.** Freed from the photons’ pressure, ordinary matter could start falling into the dark-matter clumps that had already begun to grow. This is why recombination matters for structure formation (Unit 5).`,
    terms: [
      ['Recombination', 'The formation of neutral atoms as the universe cooled to about 3000 K.'],
      ['Photon-to-baryon ratio', 'About 1.6 × 10⁹ photons for every baryon; it delays recombination.'],
      ['Last-scattering surface', 'The shell at z ≈ 1090 from which CMB photons last scattered.'],
      ['Decoupling', 'When photons stop interacting with matter and travel freely.'],
      ['Ionisation energy', '13.6 eV for hydrogen, the energy to free its electron.'],
    ],
    math: [
      [r`T_\text{rec}=T_0(1+z_\text{rec})\approx2970\ \text{K}`, 'Temperature at recombination.'],
      [r`n_\gamma=\frac{2\zeta(3)}{\pi^2}\left(\frac{kT}{\hbar c}\right)^3`, 'Number density of blackbody photons.'],
      [r`kT_\text{rec}\approx0.26\ \text{eV}\ll13.6\ \text{eV}`, 'Recombination waits for a cool universe.'],
    ],
    example: {
      title: 'The temperature at last scattering',
      q: r`What was the CMB temperature at $z=1090$?`,
      a: r`$T=2.7255\times1091\approx2973.5$ K.`,
    },
    pitfall: ['“The CMB comes from the Big Bang itself, a single moment.”', 'It comes from the last-scattering surface 380 000 years later; earlier light was scattered and erased.'],
    extension: ['Reionisation', 'The first stars and quasars later re-ionised the thin intergalactic gas around z ≈ 7; about 5 % of CMB photons scattered again, which leaves a mark on CMB polarisation.'],
    checks: [
      { p: 'What was the CMB temperature at z = 1090 (T₀ = 2.7255 K), in K? One decimal.', hint: 'T = T₀(1 + z).', num: 2973.5, tol: 0.2, why: '2.7255 × 1091 ≈ 2973.5 K.' },
      { p: 'What is kT at that temperature, in eV (k = 8.617 × 10⁻⁵ eV/K)? Three decimals.', hint: 'Multiply.', num: 0.256, tol: 0.001, why: '8.617e-5 × 2973.5 ≈ 0.256 eV.' },
    ],
    qs: [
      nq('application', 'What temperature corresponds to kT = 13.6 eV, in thousands of K? One decimal.', 157.8, 0.1, r`$13.6/8.617\times10^{-5}\approx157\,800$ K.`, 'Ionisation energy'),
      nq('application', 'How many CMB photons are there per cubic centimetre today (T = 2.7255 K)? One decimal.', 410.7, 0.5, r`$n_\gamma=\frac{2\zeta(3)}{\pi^2}(kT/\hbar c)^3\approx410.7$ cm⁻³.`, 'Photon-to-baryon ratio'),
      nq('application', 'At what wavelength did 3000 K radiation peak, in nm? One decimal.', 966.0, 0.1, r`$2.898\times10^6/3000=966.0$ nm.`, 'Last-scattering surface'),
      mc('concept', 'Why did hydrogen not recombine as soon as kT fell below 13.6 eV?', [
        ['A billion photons per baryon meant enough energetic ones in the tail to keep ionising', 'Correct.'],
        ['Electrons were moving too slowly', 'Slow electrons recombine more easily.'],
        ['Protons had not yet formed', 'They formed in the first microseconds.'],
        ['Gravity kept electrons away', 'Gravity is negligible here.'],
      ], 'The photon-to-baryon ratio pushes recombination down to kT ≈ 0.26 eV.', 'Photon-to-baryon ratio'),
      mc('transfer', 'An astronomer looks for light from before z = 1100 with a radio telescope. What will they find?', [
        ['Nothing direct: the universe was opaque, so the CMB is the earliest light', 'Correct.'],
        ['Brighter galaxies', 'There were no galaxies then.'],
        ['The moment of the Big Bang', 'Earlier light was scattered and thermalised.'],
        ['Hotter CMB photons from behind the surface', 'They were scattered into the same background.'],
      ], 'Light cannot see past the last-scattering surface; neutrinos or gravitational waves might.', 'Last-scattering surface'),
      mc('interpretation', 'Why is the CMB a near-perfect blackbody?', [
        ['Before recombination matter and radiation were in close thermal equilibrium', 'Correct.'],
        ['It was emitted by stars', 'Stars give different spectra.'],
        ['Dust reprocessed it', 'Dust would distort the spectrum.'],
        ['Expansion created the blackbody shape', 'Expansion only rescales an existing blackbody.'],
      ], 'Frequent scattering in a dense plasma thermalised the radiation.', 'Decoupling'),
    ],
  },
];

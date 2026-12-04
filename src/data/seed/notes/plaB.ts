import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Plasma Physics Units 4–6: waves, kinetic theory and controlled fusion.
 * Constants as in plaA.ts; c = 2.99792458 × 10⁸ m/s and 1 u =
 * 1.66053907 × 10⁻²⁷ kg.
 */
export const plaB: NoteSpec[] = [
  {
    id: 'pla-u4-4-1',
    title: 'Electron Waves and Cutoffs',
    core: r`**Langmuir waves.** In a cold plasma, electrons oscillate at $\omega_{pe}$ whatever the wavelength (topic 1.2). Pressure adds a restoring force, and the oscillation travels as a wave with the **Bohm–Gross** dispersion relation
$$\omega^2=\omega_{pe}^2+3k^2v_{th}^2,\qquad v_{th}=\sqrt{k_BT_e/m_e}.$$
Since $v_{th}=\omega_{pe}\lambda_D$, this is $\omega/\omega_{pe}=\sqrt{1+3k^2\lambda_D^2}$: 1.058 at $k\lambda_D=0.2$. Waves with $k\lambda_D$ near 1 are strongly damped (topic 5.2), so Langmuir waves live at long wavelengths.

**Light in a plasma.** An electromagnetic wave makes the electrons oscillate, and their current changes the wave’s dispersion:
$$\omega^2=\omega_{pe}^2+c^2k^2.$$
The refractive index is
$$N=\frac{ck}{\omega}=\sqrt{1-\frac{\omega_{pe}^2}{\omega^2}},$$
less than 1, so the phase velocity exceeds $c$ while the group velocity $c^2/v_\phi$ stays below it. At $f=2f_{pe}$, $N=0.866$.

**Cutoff.** Below $\omega_{pe}$, $k$ becomes imaginary and the wave is reflected. For a given frequency, the **critical density** is
$$n_c=\frac{\varepsilon_0m_e\omega^2}{e^2}.$$
- A 2.45 GHz microwave oven frequency is cut off above $7.45\times10^{16}$ m⁻³.
- A CO₂ laser at 10.6 μm reaches $9.9\times10^{24}$ m⁻³; a 351 nm laser reaches a density about 900 times higher.

**Uses.**
- Shortwave radio below the ionosphere’s plasma frequency (12.7 MHz at $2\times10^{12}$ m⁻³) is reflected back to the ground.
- **Interferometry**: a microwave or laser beam through a plasma picks up a phase shift proportional to the line-integrated density, the standard density measurement in tokamaks.
- **Reflectometry**: the reflection point of a swept frequency maps the density profile.

**Magnetised plasmas** have more cutoffs and resonances: the upper hybrid frequency $\omega_{uh}^2=\omega_{pe}^2+\omega_{ce}^2$ and cyclotron resonances where waves are absorbed (topic 2.1).`,
    terms: [
      ['Langmuir wave', 'An electron plasma wave with ω² = ω_pe² + 3k²v_th².'],
      ['Bohm–Gross relation', 'ω² = ω_pe² + 3k²v_th², the dispersion of Langmuir waves.'],
      ['Refractive index', 'N = √(1 − ω_pe²/ω²) for light in an unmagnetised plasma.'],
      ['Cutoff', 'The frequency ω = ω_pe below which a wave cannot propagate and is reflected.'],
      ['Critical density', 'n_c = ε₀mₑω²/e², the density at which a wave of frequency ω is cut off.'],
    ],
    math: [
      [r`\omega^2=\omega_{pe}^2+3k^2v_{th}^2`, 'Bohm–Gross dispersion relation.'],
      [r`\omega^2=\omega_{pe}^2+c^2k^2`, 'Electromagnetic waves in a plasma.'],
      [r`n_c=\dfrac{\varepsilon_0m_e\omega^2}{e^2}`, 'Critical density.'],
    ],
    example: {
      title: 'Microwaves into a plasma',
      q: r`Above what density is a 2.45 GHz microwave reflected?`,
      a: r`$n_c=8.854\times10^{-12}\times9.109\times10^{-31}\times(2\pi\times2.45\times10^9)^2/(1.602\times10^{-19})^2\approx7.45\times10^{16}$ m⁻³.`,
    },
    pitfall: ['“A phase velocity above c breaks relativity.”', 'No signal travels at the phase velocity; energy moves at the group velocity c²/v_φ < c.'],
    extension: ['Radio blackout', 'A spacecraft re-entering the atmosphere is wrapped in plasma whose plasma frequency exceeds its radio frequencies, cutting communication for several minutes.'],
    checks: [
      { p: 'What is the critical density for 2.45 GHz microwaves, in units of 10¹⁶ m⁻³? Two decimals.', hint: r`$n_c=\varepsilon_0m_e(2\pi f)^2/e^2$.`, num: 7.45, tol: 0.01, why: '8.854 × 10⁻¹² × 9.109 × 10⁻³¹ × (1.539 × 10¹⁰)²/(1.602 × 10⁻¹⁹)² ≈ 7.45 × 10¹⁶ m⁻³.' },
      { p: 'What is the refractive index of a plasma for a wave at twice the plasma frequency? Three decimals.', hint: r`$N=\sqrt{1-f_p^2/f^2}$.`, num: 0.866, tol: 0.001, why: '√(1 − 1/4) = √0.75 ≈ 0.866.' },
    ],
    qs: [
      nq('application', 'What is the plasma frequency of an ionospheric layer with n = 2 × 10¹² m⁻³, in MHz? One decimal.', 12.7, 0.1, r`$8.98\sqrt{2\times10^{12}}$ Hz ≈ 12.7 MHz.`, 'Cutoff'),
      nq('application', 'What is ω/ω_pe for a Langmuir wave with kλ_D = 0.2? Three decimals.', 1.058, 0.001, r`$\sqrt{1+3\times0.04}=\sqrt{1.12}\approx1.058$.`, 'Bohm–Gross relation'),
      nq('application', 'What is the critical density for a CO₂ laser at 10.6 μm, in units of 10²⁴ m⁻³? Two decimals.', 9.92, 0.01, r`$f=c/\lambda=2.83\times10^{13}$ Hz gives $n_c\approx9.92\times10^{24}$ m⁻³.`, 'Critical density'),
      mc('concept', 'Why can an electromagnetic wave not propagate below the plasma frequency?', [
        ['The electrons respond fast enough to screen out its field, so k becomes imaginary and the wave is reflected', 'Correct.'],
        ['The wave is absorbed by ions', 'Reflection, not ion absorption, is the cause.'],
        ['The wave travels faster than light', 'Below cutoff it does not travel at all.'],
        ['Collisions stop it', 'The cutoff exists without collisions.'],
      ], 'ω² = ω_pe² + c²k² has no real k for ω < ω_pe.', 'Cutoff'),
      mc('transfer', 'A laser’s wavelength is halved. What happens to the density it can reach before cutoff?', [
        ['It rises fourfold', 'Correct: n_c ∝ ω² ∝ 1/λ².'],
        ['It doubles', 'The dependence is on ω².'],
        ['It halves', 'Shorter wavelengths go deeper.'],
        ['It is unchanged', 'n_c depends on the frequency.'],
      ], 'n_c = ε₀mₑω²/e².', 'Critical density'),
      mc('interpretation', 'A swept-frequency microwave beam aimed into a plasma reflects from deeper inside as the frequency rises. What does this tell you?', [
        ['The density rises towards the centre, and each frequency reflects where n reaches its critical density', 'Correct: this is reflectometry.'],
        ['The plasma is cooling', 'Reflection depends on density, not temperature.'],
        ['The beam is being absorbed', 'The beam is reflected.'],
        ['The magnetic field is zero', 'The method works in either case.'],
      ], 'Each frequency maps one density layer.', 'Critical density'),
    ],
  },
  {
    id: 'pla-u4-4-2',
    title: 'Ion-Acoustic and Alfvén Waves',
    core: r`**Ion-acoustic waves.** The heavy ions also carry waves, at frequencies far below $\omega_{pe}$. Their inertia comes from the ions, but their restoring force comes mostly from the electron pressure, because the light electrons follow the potential and push back. For long wavelengths
$$c_s=\sqrt{\frac{k_BT_e+\gamma_ik_BT_i}{m_i}}\approx\sqrt{\frac{k_BT_e}{m_i}}.$$
This is the plasma’s sound speed: 30.9 km/s in hydrogen with $T_e=10$ eV, so a 100 kHz wave has a wavelength of 0.31 m. Ion-acoustic waves survive only when $T_e\gg T_i$; otherwise ions moving near $c_s$ damp them (topic 5.2).

**Alfvén waves.** In a magnetised plasma, field lines behave like stretched strings (magnetic tension, topic 3.2) loaded with the plasma’s mass, since the plasma is frozen to them. Plucking a field line sends a transverse wave along it at the **Alfvén speed**
$$v_A=\frac{B}{\sqrt{\mu_0\rho}},\qquad\rho=n_im_i.$$
- In a tokamak (1 T, $10^{20}$ m⁻³ hydrogen), $v_A=2.18\times10^6$ m/s.
- In the solar wind (5 nT, $5\times10^6$ m⁻³), $v_A\approx49$ km/s.
- A deuterium plasma at the same density and field has $v_A$ smaller by $\sqrt2$.

**Magnetosonic waves.** Compressing the field across $\mathbf B$ pushes against both magnetic and plasma pressure; this fast wave travels at $\sqrt{v_A^2+c_s^2}$.

**Where they matter.**
- Alfvén waves carry energy along the Sun’s field lines and may help heat the solar corona.
- Fast ions in a tokamak can resonate with Alfvén eigenmodes and be expelled.
- Comparing $v_A$ and $c_s$ gives the plasma beta: $\beta\approx(2/\gamma)c_s^2/v_A^2$.`,
    terms: [
      ['Ion-acoustic wave', 'A sound wave with ion inertia and electron-pressure restoring force, at c_s ≈ √(k_BT_e/m_i).'],
      ['Ion sound speed', 'c_s = √((k_BT_e + γk_BT_i)/m_i).'],
      ['Alfvén wave', 'A transverse wave travelling along B, driven by magnetic tension.'],
      ['Alfvén speed', 'v_A = B/√(μ₀ρ).'],
      ['Magnetosonic wave', 'A compressional wave across B at √(v_A² + c_s²).'],
    ],
    math: [
      [r`c_s\approx\sqrt{\dfrac{k_BT_e}{m_i}}`, 'Ion sound speed for T_e ≫ T_i.'],
      [r`v_A=\dfrac{B}{\sqrt{\mu_0n_im_i}}`, 'Alfvén speed.'],
      [r`v_{ms}=\sqrt{v_A^2+c_s^2}`, 'Fast magnetosonic speed across B.'],
    ],
    example: {
      title: 'Alfvén waves in a tokamak',
      q: r`Find the Alfvén speed for $B=1$ T in a hydrogen plasma with $n=10^{20}$ m⁻³.`,
      a: r`$\rho=1.6726\times10^{-7}$ kg/m³, so $v_A=1/\sqrt{1.2566\times10^{-6}\times1.6726\times10^{-7}}\approx2.18\times10^6$ m/s.`,
    },
    pitfall: ['“Ion sound speed depends mainly on the ion temperature.”', 'The electron pressure supplies the restoring force; c_s ≈ √(k_BT_e/m_i).'],
    extension: ['Alfvén’s prize', 'Hannes Alfvén predicted these waves in 1942, when many doubted that magnetic waves could travel through a conductor; he received the 1970 Nobel Prize for MHD.'],
    checks: [
      { p: 'What is the ion sound speed in hydrogen with T_e = 10 eV and cold ions, in km/s? One decimal.', hint: r`$\sqrt{k_BT_e/m_p}$.`, num: 30.9, tol: 0.1, why: '√(10 × 1.602 × 10⁻¹⁹/1.6726 × 10⁻²⁷) ≈ 3.09 × 10⁴ m/s.' },
      { p: 'What is the Alfvén speed for B = 1 T in hydrogen with n = 10²⁰ m⁻³, in units of 10⁶ m/s? Two decimals.', hint: r`$B/\sqrt{\mu_0nm_p}$.`, num: 2.18, tol: 0.01, why: '1/√(1.2566 × 10⁻⁶ × 1.6726 × 10⁻⁷) ≈ 2.18 × 10⁶ m/s.' },
    ],
    qs: [
      nq('application', 'What is the Alfvén speed in the solar wind (B = 5 nT, n = 5 × 10⁶ protons per m³), in km/s? One decimal.', 48.8, 0.1, r`$5\times10^{-9}/\sqrt{1.2566\times10^{-6}\times8.363\times10^{-21}}\approx48.8$ km/s.`, 'Alfvén speed'),
      nq('application', 'Taking the deuteron mass as 2m_p, what is v_A(deuterium)/v_A(hydrogen) at equal n and B? Three decimals.', 0.707, 0.001, r`$v_A\propto1/\sqrt{m_i}$, so $1/\sqrt2\approx0.707$.`, 'Alfvén speed'),
      nq('application', 'What is the wavelength of a 100 kHz ion-acoustic wave in hydrogen with T_e = 10 eV, in m? Three decimals.', 0.309, 0.001, r`$c_s/f=30\,950/10^5\approx0.309$ m.`, 'Ion-acoustic wave'),
      mc('concept', 'Why do Alfvén waves travel along the magnetic field?', [
        ['Magnetic tension pulls a bent field line straight, and the frozen-in plasma gives it inertia, like a loaded string', 'Correct.'],
        ['The plasma pressure pushes them', 'They are transverse, driven by tension.'],
        ['Electrons oscillate at ω_pe', 'That is a Langmuir wave.'],
        ['They are light waves', 'They are much slower and need plasma mass.'],
      ], 'v_A = √(tension/mass density) = B/√(μ₀ρ).', 'Alfvén wave'),
      mc('transfer', 'The plasma density in a device is quadrupled at fixed field. What happens to the Alfvén speed?', [
        ['It halves', 'Correct: v_A ∝ 1/√n.'],
        ['It quarters', 'The dependence is on √ρ.'],
        ['It doubles', 'More mass slows the wave.'],
        ['It is unchanged', 'v_A depends on density.'],
      ], 'v_A = B/√(μ₀nm_i).', 'Alfvén speed'),
      mc('interpretation', 'Ion-acoustic waves are seen clearly in a plasma with T_e = 20T_i but not in one with T_e = T_i. Why?', [
        ['When T_i ≈ T_e many ions move near the wave speed and damp it strongly', 'Correct.'],
        ['The waves need hot ions', 'Hot ions damp them.'],
        ['The second plasma has no electrons', 'Both have electrons.'],
        ['Equal temperatures mean no pressure', 'Pressure is still there.'],
      ], 'Ion Landau damping is strong unless c_s ≫ ion thermal speed.', 'Ion sound speed'),
    ],
  },
  {
    id: 'pla-u5-5-1',
    title: 'The Vlasov Equation and Distributions',
    core: r`Fluid equations keep only averages. **Kinetic theory** keeps the full **distribution function** $f(\mathbf x,\mathbf v,t)$: the density of particles in six-dimensional phase space. Integrating over velocity gives back the fluid quantities: $n=\int f\,d^3v$, $n\mathbf u=\int\mathbf vf\,d^3v$, and so on.

**The Vlasov equation.** In a collisionless plasma, particles move smoothly through phase space under the average fields, and $f$ is constant along each orbit:
$$\frac{\partial f}{\partial t}+\mathbf v\cdot\nabla f+\frac{q}{m}(\mathbf E+\mathbf v\times\mathbf B)\cdot\frac{\partial f}{\partial\mathbf v}=0.$$
The fields come from Maxwell’s equations with charges and currents computed from $f$. Because $N_D\gg1$ (topic 1.1), the smooth average field dominates over close encounters. Collisions, when needed, add a term on the right (the Fokker–Planck operator).

**The Maxwellian.** Collisions drive $f$ towards
$$f(\mathbf v)=n\left(\frac{m}{2\pi k_BT}\right)^{3/2}e^{-mv^2/2k_BT}.$$
Its speeds for electrons at 10 eV:
- mean speed $\bar v=\sqrt{8k_BT/\pi m}=2.12\times10^6$ m/s;
- rms speed $\sqrt{3k_BT/m}=2.30\times10^6$ m/s.

**The tail.** The fraction of particles with energy above $xk_BT$ is
$$P(E>xk_BT)=2\sqrt{x/\pi}\,e^{-x}+\operatorname{erfc}\sqrt x.$$
- 57 % have more than $k_BT$;
- 11 % have more than $3k_BT$;
- 1.9 % have more than $5k_BT$.

Fusion reactions (topic 6.1) and ionisation come mostly from this tail, which is why a plasma at 15 keV can burn although the reaction rate peaks far higher.

**Non-Maxwellian plasmas.** Collisionless plasmas often keep other shapes: beams, loss-cone distributions in mirrors (topic 2.3), and the power-law **kappa distributions** of the solar wind. Such free energy can drive instabilities.`,
    terms: [
      ['Distribution function', 'f(x, v, t), the density of particles in position and velocity.'],
      ['Vlasov equation', 'The collisionless kinetic equation: f is constant along particle orbits in the average fields.'],
      ['Maxwellian distribution', 'The equilibrium f ∝ exp(−mv²/2k_BT).'],
      ['Mean speed', 'v̄ = √(8k_BT/πm) for a Maxwellian.'],
      ['Maxwellian tail', 'The fraction of particles at energies many times k_BT.'],
    ],
    math: [
      [r`\dfrac{\partial f}{\partial t}+\mathbf v\cdot\nabla f+\dfrac{q}{m}(\mathbf E+\mathbf v\times\mathbf B)\cdot\dfrac{\partial f}{\partial\mathbf v}=0`, 'Vlasov equation.'],
      [r`\bar v=\sqrt{\dfrac{8k_BT}{\pi m}},\quad v_{\text{rms}}=\sqrt{\dfrac{3k_BT}{m}}`, 'Maxwellian speeds.'],
      [r`P(E>xk_BT)=2\sqrt{x/\pi}\,e^{-x}+\operatorname{erfc}\sqrt x`, 'Fraction above an energy.'],
    ],
    example: {
      title: 'The energetic tail',
      q: r`What fraction of a Maxwellian plasma has more than $3k_BT$ of kinetic energy?`,
      a: r`$2\sqrt{3/\pi}\,e^{-3}+\operatorname{erfc}\sqrt3=0.0973+0.0143\approx0.112$, about 11 %.`,
    },
    pitfall: ['“Every particle in a 10 keV plasma has 10 keV.”', 'The temperature sets a distribution; a sizeable fraction has several times k_BT, and fusion relies on them.'],
    extension: ['Particle-in-cell simulation', 'Computers solve the Vlasov–Maxwell system by following millions of “superparticles” through self-consistent fields; the plasma-oscillation practical is a small example.'],
    checks: [
      { p: 'What is the mean speed of electrons at T = 10 eV, in units of 10⁶ m/s? Two decimals.', hint: r`$\sqrt{8k_BT/\pi m_e}$.`, num: 2.12, tol: 0.01, why: '√(8 × 1.602 × 10⁻¹⁸/(π × 9.109 × 10⁻³¹)) ≈ 2.12 × 10⁶ m/s.' },
      { p: 'What fraction of a Maxwellian has energy above 3k_BT? Three decimals.', hint: r`$2\sqrt{x/\pi}e^{-x}+\operatorname{erfc}\sqrt x$ with $x=3$.`, num: 0.112, tol: 0.001, why: '0.0973 + 0.0143 ≈ 0.112.' },
    ],
    qs: [
      nq('application', 'What is the rms speed of electrons at T = 10 eV, in units of 10⁶ m/s? Two decimals.', 2.3, 0.01, r`$\sqrt{3\times1.602\times10^{-18}/9.109\times10^{-31}}\approx2.30\times10^6$ m/s.`, 'Maxwellian distribution'),
      nq('application', 'What fraction of a Maxwellian has energy above k_BT? Three decimals.', 0.572, 0.001, r`$2/\sqrt\pi\,e^{-1}+\operatorname{erfc}1=0.415+0.157\approx0.572$.`, 'Maxwellian tail'),
      nq('application', 'What fraction of a Maxwellian has energy above 5k_BT? Four decimals.', 0.0186, 0.0001, r`$2\sqrt{5/\pi}\,e^{-5}+\operatorname{erfc}\sqrt5\approx0.0170+0.0016=0.0186$.`, 'Maxwellian tail'),
      mc('concept', 'Why can the Vlasov equation ignore close collisions?', [
        ['With many particles in a Debye sphere, the smooth collective field outweighs individual encounters', 'Correct.'],
        ['Plasma particles never come close', 'They do, but rarely matter on short time scales.'],
        ['The magnetic field prevents collisions', 'Collisions happen in any field.'],
        ['Collisions conserve f', 'They change f; the Vlasov equation neglects them.'],
      ], 'N_D ≫ 1 makes the plasma nearly collisionless on fast time scales.', 'Vlasov equation'),
      mc('transfer', 'A plasma’s temperature is quadrupled. How does the mean electron speed change?', [
        ['It doubles', 'Correct: v̄ ∝ √T.'],
        ['It quadruples', 'Speed goes as the square root.'],
        ['It is unchanged', 'Speeds grow with T.'],
        ['It rises 16-fold', 'That is T².'],
      ], 'v̄ = √(8k_BT/πm).', 'Mean speed'),
      mc('interpretation', 'A detector in the solar wind finds far more fast electrons than a Maxwellian fit to the core predicts. What does this indicate?', [
        ['The distribution has a non-thermal tail, as in a kappa distribution, kept by weak collisions', 'Correct.'],
        ['The detector is wrong', 'Such tails are routinely measured.'],
        ['The wind is in thermal equilibrium', 'Equilibrium would be Maxwellian.'],
        ['The electrons are cold', 'The tail is hot, not cold.'],
      ], 'A nearly collisionless plasma need not relax to a Maxwellian.', 'Distribution function'),
    ],
  },
  {
    id: 'pla-u5-5-2',
    title: 'Landau Damping',
    core: r`A Langmuir wave in a collisionless plasma still dies away. Lev Landau found the reason in 1946 by solving the Vlasov equation (topic 5.1) carefully.

**Resonant particles.** Particles moving close to the wave’s phase velocity $v_\phi=\omega/k$ ride with it and exchange energy:
- particles slightly slower than $v_\phi$ are pushed forward and take energy from the wave;
- particles slightly faster are held back and give energy to it.

In a Maxwellian there are more slower particles than faster ones at any $v>0$, so the wave loses energy. No collisions are needed: the energy goes into resonant particles.

**The damping rate.** For a Langmuir wave in a Maxwellian, with $\omega$ from Bohm–Gross (topic 4.1),
$$\frac{\gamma}{\omega_{pe}}\approx\sqrt{\frac\pi8}\,\frac{1}{(k\lambda_D)^3}\exp\!\left(-\frac{1}{2k^2\lambda_D^2}-\frac32\right).$$
The exponential makes it extremely sensitive to $k\lambda_D$:

| $k\lambda_D$ | formula | full Vlasov root |
|---|---|---|
| 0.2 | $6.5\times10^{-5}$ | $5.5\times10^{-5}$ |
| 0.3 | 0.020 | 0.0126 |
| 0.4 | 0.096 | 0.066 |

The formula is the leading term of an expansion in small $k\lambda_D$. Solving the full Vlasov dispersion relation numerically gives the right-hand column: the same steep rise, but rates about a third lower once $k\lambda_D\gtrsim0.3$. By the formula, at $k\lambda_D=0.3$ the phase velocity is $3.76\,v_{th}$ and the wave takes about 9 periods to fall by a factor $e$. Long waves, with $v_\phi$ far out in the thin tail, are barely damped; short waves, with $v_\phi$ near $v_{th}$, die within a period.

**The general rule.** Waves are damped where $\partial f/\partial v<0$ at $v_\phi$. If there are more fast particles than slow ones there, as with a beam, the wave grows instead: the **bump-on-tail instability**.

**Why it matters.**
- Ion-acoustic waves are Landau-damped by ions unless $T_e\gg T_i$ (topic 4.2).
- Lower-hybrid and electron-cyclotron current drive in tokamaks use resonant wave–particle interactions to push electrons.
- Landau damping showed that a smooth, reversible equation can still produce irreversible-looking decay; the information goes into ever finer structure in $f$.`,
    terms: [
      ['Landau damping', 'The collisionless damping of a wave by particles moving near its phase velocity.'],
      ['Resonant particle', 'A particle whose speed is close to the wave’s phase velocity.'],
      ['Phase velocity', 'v_φ = ω/k, the speed of the wave crests.'],
      ['Bump-on-tail instability', 'Wave growth where ∂f/∂v > 0, as with a beam.'],
      ['Damping rate', 'γ, the rate at which a wave’s amplitude falls as e^(−γt).'],
    ],
    math: [
      [r`\dfrac{\gamma}{\omega_{pe}}\approx\sqrt{\dfrac\pi8}\dfrac{1}{(k\lambda_D)^3}e^{-1/(2k^2\lambda_D^2)-3/2}`, 'Landau damping of Langmuir waves.'],
      [r`\dfrac{v_\phi}{v_{th}}=\dfrac{\sqrt{1+3k^2\lambda_D^2}}{k\lambda_D}`, 'Phase velocity in thermal units.'],
      [r`\gamma\propto\left.\dfrac{\partial f}{\partial v}\right|_{v_\phi}`, 'Sign rule: damping where f falls.'],
    ],
    example: {
      title: 'How fast does the wave die?',
      q: r`Find $\gamma/\omega_{pe}$ for $k\lambda_D=0.3$.`,
      a: r`$\sqrt{\pi/8}=0.6267$, $1/0.027=37.04$, $e^{-5.556-1.5}=8.63\times10^{-4}$; the product is $0.0200$.`,
    },
    pitfall: ['“Landau damping is a kind of collisional friction.”', 'It needs no collisions; energy goes to particles resonant with the wave.'],
    extension: ['Plasma echoes', 'Two damped waves applied at different times can produce a third “echo” later, showing that the information in a Landau-damped wave is hidden in f, not lost.'],
    checks: [
      { p: 'By the approximate formula, what is γ/ω_pe for a Langmuir wave with kλ_D = 0.3? Four decimals.', hint: r`$\sqrt{\pi/8}\,(k\lambda_D)^{-3}e^{-1/(2k^2\lambda_D^2)-3/2}$.`, num: 0.02, tol: 0.0001, why: '0.6267 × 37.04 × 8.63 × 10⁻⁴ ≈ 0.0200.' },
      { p: 'What is the phase velocity in units of v_th for kλ_D = 0.3? Two decimals.', hint: r`$\sqrt{1+3k^2\lambda_D^2}/k\lambda_D$.`, num: 3.76, tol: 0.01, why: '√1.27/0.3 ≈ 3.76.' },
    ],
    qs: [
      nq('application', 'By the approximate formula, what is γ/ω_pe for kλ_D = 0.4? Four decimals.', 0.096, 0.0001, r`$0.6267\times15.63\times e^{-3.125-1.5}\approx0.0960$.`, 'Damping rate'),
      nq('application', 'At kλ_D = 0.3, how many wave periods ω/(2πγ) does the amplitude take to fall by a factor e, using the formula’s γ and the Bohm–Gross ω? Two decimals.', 8.96, 0.01, r`$\omega/\omega_{pe}=1.127$, so $1.127/(2\pi\times0.0200)\approx8.96$.`, 'Damping rate'),
      nq('application', 'By the approximate formula, what is γ/ω_pe for kλ_D = 0.2, in units of 10⁻⁵? Two decimals.', 6.51, 0.01, r`$0.6267\times125\times e^{-12.5-1.5}\approx6.51\times10^{-5}$.`, 'Landau damping'),
      mc('concept', 'Why does a Maxwellian plasma damp a Langmuir wave rather than amplify it?', [
        ['At the phase velocity there are more slower particles, which take energy, than faster ones, which give it', 'Correct.'],
        ['Collisions remove the wave energy', 'No collisions are involved.'],
        ['The ions absorb the wave', 'The resonant electrons absorb it.'],
        ['The wave radiates away', 'It is damped locally.'],
      ], 'Damping needs ∂f/∂v < 0 at v_φ.', 'Resonant particle'),
      mc('transfer', 'A fast electron beam is fired into a plasma, making a bump in f at high speed. What happens to Langmuir waves with v_φ on the rising side of the bump?', [
        ['They grow: the bump-on-tail instability', 'Correct: ∂f/∂v > 0 there.'],
        ['They are damped faster', 'The slope has the opposite sign.'],
        ['Nothing changes', 'The slope at v_φ decides.'],
        ['They become ion-acoustic waves', 'They stay Langmuir waves.'],
      ], 'More fast than slow particles at v_φ feeds the wave.', 'Bump-on-tail instability'),
      mc('interpretation', 'Langmuir waves with kλ_D = 0.1 survive many periods, but those with kλ_D = 0.5 vanish almost at once. Why?', [
        ['Short waves have v_φ near the thermal speed, where many resonant electrons are available', 'Correct.'],
        ['Short waves have lower frequencies', 'Their frequencies are higher.'],
        ['Long waves are more collisional', 'Collisions are not involved.'],
        ['Short waves are cut off', 'They propagate but are damped.'],
      ], 'v_φ/v_th falls as kλ_D rises, into the bulk of the distribution.', 'Phase velocity'),
    ],
  },
  {
    id: 'pla-u6-6-1',
    title: 'Fusion Power and the Lawson Criterion',
    core: r`**Fusion reactions.** Light nuclei release energy when they fuse, because the product is more tightly bound. The easiest reaction is
$$\text{D}+\text{T}\to{}^4\text{He}\,(3.5\ \text{MeV})+\text{n}\,(14.1\ \text{MeV}),\qquad Q=17.59\ \text{MeV}.$$
Momentum conservation gives the lighter neutron most of the energy: the alpha gets $Q\,m_n/(m_n+m_\alpha)=3.54$ MeV. Other reactions are harder:
- D–D: about 3.3 or 4.0 MeV per branch, at a lower rate;
- D–³He: 18.3 MeV with few neutrons, but much hotter ignition.

One kilogram of D–T releases $3.4\times10^{14}$ J, about eight million times more than burning a kilogram of oil (42 MJ).

**Why it is hard.** Nuclei must approach to about 4 fm against Coulomb repulsion of several hundred keV. They tunnel through at much lower energies, so the reaction rate $\langle\sigma v\rangle$ of D–T, averaged over a Maxwellian (topic 5.1), is useful from about 10 keV and is $3\times10^{-22}$ m³/s near 15 keV.

**Fusion power density.** With equal D and T densities $n/2$,
$$P_f=\tfrac14n^2\langle\sigma v\rangle Q.$$
At $n=10^{20}$ m⁻³ that is 2.1 MW/m³.

**Lawson criterion.** The plasma loses energy $3nk_BT$ per unit volume in a confinement time $\tau_E$. The alphas, which stay in the plasma, must replace it. Setting $\tfrac14n^2\langle\sigma v\rangle E_\alpha\ge3nk_BT/\tau_E$ and using $\langle\sigma v\rangle\propto T^2$ near 15 keV gives the **triple product**
$$n\,T\,\tau_E\gtrsim3\times10^{21}\ \text{keV s m}^{-3}$$
for **ignition**. At $n=10^{20}$ m⁻³ and 15 keV this needs $\tau_E=2$ s.

**Gain.** $Q_{\text{fus}}=P_{\text{fusion}}/P_{\text{heating}}$. Breakeven is $Q=1$; ignition is $Q\to\infty$. ITER aims for $Q=10$. In 2022 the National Ignition Facility reached a target gain above 1 with lasers (topic 6.2).`,
    terms: [
      ['D-T reaction', 'D + T → ⁴He + n, releasing 17.59 MeV.'],
      ['Reactivity', '⟨σv⟩, the cross-section times speed averaged over a Maxwellian.'],
      ['Fusion power density', 'P_f = ¼n²⟨σv⟩Q for a 50:50 D-T plasma.'],
      ['Lawson criterion', 'The condition that fusion heating replaces energy losses.'],
      ['Triple product', 'nTτ_E, which must exceed about 3 × 10²¹ keV s m⁻³ for D-T ignition.'],
    ],
    math: [
      [r`\text D+\text T\to{}^4\text{He}+\text n+17.59\ \text{MeV}`, 'D-T fusion.'],
      [r`P_f=\tfrac14n^2\langle\sigma v\rangle Q`, 'Fusion power density.'],
      [r`nT\tau_E\gtrsim3\times10^{21}\ \text{keV s m}^{-3}`, 'Ignition triple product.'],
    ],
    example: {
      title: 'Where does the energy go?',
      q: r`Share the 17.59 MeV of a D-T reaction between the alpha particle and the neutron.`,
      a: r`Equal and opposite momenta give energies in inverse ratio to mass: $E_\alpha=17.59\times1.0087/(1.0087+4.0015)\approx3.54$ MeV and $E_n\approx14.05$ MeV.`,
    },
    pitfall: ['“The plasma must be hot enough for nuclei to overcome the full Coulomb barrier.”', 'Tunnelling and the Maxwellian tail let fusion proceed at 10–20 keV, far below the barrier of several hundred keV.'],
    extension: ['Breeding tritium', 'Tritium is scarce, so a reactor must make its own: the 14 MeV neutrons hit lithium in a blanket around the plasma, producing tritium and helium.'],
    checks: [
      { p: 'What is the Q-value of D + T → ⁴He + n, in MeV? Two decimals.', hint: r`Mass difference times $c^2$.`, num: 17.59, tol: 0.01, why: '(2.014102 + 3.016049 − 4.002603 − 1.008665) u × 931.494 MeV/u ≈ 17.59 MeV.' },
      { p: 'How much of that energy does the alpha particle carry, in MeV? Two decimals.', hint: r`$Q\,m_n/(m_n+m_\alpha)$.`, num: 3.54, tol: 0.01, why: '17.59 × 1.0087/5.0102 ≈ 3.54 MeV.' },
    ],
    qs: [
      nq('application', 'What energy confinement time gives a triple product of 3 × 10²¹ keV s m⁻³ at n = 10²⁰ m⁻³ and T = 15 keV, in s? Two decimals.', 2, 0.01, r`$3\times10^{21}/(10^{20}\times15)=2.00$ s.`, 'Triple product'),
      nq('application', 'What is the fusion power density of a 50:50 D-T plasma with n = 10²⁰ m⁻³, ⟨σv⟩ = 3 × 10⁻²² m³/s and Q = 17.6 MeV, in MW/m³? Two decimals.', 2.11, 0.01, r`$\tfrac14\times10^{40}\times3\times10^{-22}\times2.82\times10^{-12}\approx2.11\times10^6$ W/m³.`, 'Fusion power density'),
      nq('application', 'How much energy does 1 kg of D-T release at 17.6 MeV per reaction (reactant mass 5.030 u), in units of 10¹⁴ J/kg? Two decimals.', 3.38, 0.01, r`$2.82\times10^{-12}\ \text{J}/(5.030\times1.6605\times10^{-27}\ \text{kg})\approx3.38\times10^{14}$ J/kg.`, 'D-T reaction'),
      mc('concept', 'Why does the neutron carry most of the D-T fusion energy?', [
        ['The products share equal and opposite momenta, so the lighter neutron gets the larger kinetic energy', 'Correct: E = p²/2m.'],
        ['Neutrons are uncharged', 'Charge does not set the share.'],
        ['The alpha is bound', 'It is free but heavier.'],
        ['The neutron is formed first', 'They are produced together.'],
      ], 'E_n/E_α = m_α/m_n ≈ 4.', 'D-T reaction'),
      mc('transfer', 'A reactor’s density doubles at fixed temperature. How does its fusion power density change?', [
        ['It rises fourfold', 'Correct: P_f ∝ n².'],
        ['It doubles', 'Two reacting densities multiply.'],
        ['It is unchanged', 'More fuel reacts more often.'],
        ['It halves', 'Density increases power.'],
      ], 'P_f = ¼n²⟨σv⟩Q.', 'Fusion power density'),
      mc('interpretation', 'Why must the alphas, not the neutrons, keep an ignited plasma hot?', [
        ['The charged alphas are confined and slow down in the plasma, while the neutrons escape to the walls', 'Correct.'],
        ['Neutrons carry no energy', 'They carry 14.1 MeV.'],
        ['Alphas are faster', 'They are slower.'],
        ['Neutrons cool the plasma', 'They simply leave.'],
      ], 'Only the 3.5 MeV alphas count in the ignition balance.', 'Lawson criterion'),
    ],
  },
  {
    id: 'pla-u6-6-2',
    title: 'Magnetic and Inertial Confinement',
    core: r`Two strategies meet the Lawson criterion (topic 6.1) from opposite ends: hold a thin plasma for seconds, or crush a dense one for a fraction of a nanosecond.

**Magnetic confinement: the tokamak.** A purely toroidal field loses plasma by drifts (topic 2.2), so the field lines must twist.
- **Toroidal field** $B_T$ from external coils: 5.3 T at ITER’s major radius $R=6.2$ m, falling as $1/R$ (4.0 T at 8.2 m).
- **Poloidal field** from a large current in the plasma itself: $B_p=\mu_0I/(2\pi a)$, 1.5 T at the edge of a 2 m minor radius carrying 15 MA. The current also heats the plasma ohmically.
- The **safety factor** $q=aB_T/(RB_p)$ counts how many times a field line goes round the long way for each poloidal turn. Stability against kinks needs $q$ at the edge above about 2 to 3; the cylindrical estimate gives 1.14 for the numbers above, and shaping the plasma into a D raises the true value to about 3.

**Stellarators** twist the field with complex external coils and need no plasma current, avoiding current-driven disruptions; Wendelstein 7-X in Germany is the largest.

**Inertial confinement.** A millimetre capsule of frozen D-T is imploded by lasers or X-rays. The outer layer ablates and the rocket reaction drives the fuel inward at hundreds of km/s.
- Compression by 1200 in density shrinks the radius by $1200^{1/3}\approx10.6$.
- The relevant figure is the **areal density** $\rho R$: alphas must stop in the fuel, which needs about 0.3 g/cm² in the hot spot and 1–3 g/cm² overall. A fuel at 300 g/cm³ and radius 0.01 cm has $\rho R=3$ g/cm².
- The plasma is held only by its own inertia for about $R/c_s\sim$ 100 ps.

**Status.** The National Ignition Facility first reached target gain above 1 in December 2022. Tokamaks have reached triple products within a factor of a few of ignition; ITER, under construction, aims for $Q=10$. Engineering problems remain: neutron damage to walls, tritium breeding, heat exhaust and, for lasers, repetition rates.`,
    terms: [
      ['Tokamak', 'A torus whose twisted field combines external toroidal coils with a plasma current.'],
      ['Poloidal field', 'B_p, the field circling the minor radius, made by the plasma current.'],
      ['Safety factor', 'q = aB_T/(RB_p), toroidal turns per poloidal turn of a field line.'],
      ['Stellarator', 'A torus whose twist comes entirely from shaped external coils.'],
      ['Inertial confinement', 'Fusion in a fuel pellet compressed so fast that its inertia holds it together.'],
    ],
    math: [
      [r`B_p=\dfrac{\mu_0I}{2\pi a}`, 'Edge poloidal field.'],
      [r`q=\dfrac{aB_T}{RB_p}`, 'Cylindrical safety factor.'],
      [r`\rho R\gtrsim0.3\text{–}3\ \text{g/cm}^2`, 'Areal density for inertial fusion.'],
    ],
    example: {
      title: 'The poloidal field of a large tokamak',
      q: r`A 15 MA current flows in a plasma of minor radius 2 m. Find $B_p$ at the edge.`,
      a: r`$B_p=4\pi\times10^{-7}\times1.5\times10^7/(2\pi\times2)=1.50$ T.`,
    },
    pitfall: ['“A stronger plasma current always improves a tokamak.”', 'More current lowers the safety factor q, and below about 2 at the edge the plasma kinks and can disrupt.'],
    extension: ['High-temperature superconductors', 'New REBCO magnets reach over 20 T, and confinement improves steeply with field, opening the way to smaller tokamaks.'],
    checks: [
      { p: 'What is the edge poloidal field for I = 15 MA and a = 2 m, in T? Two decimals.', hint: r`$\mu_0I/(2\pi a)$.`, num: 1.5, tol: 0.01, why: '4π × 10⁻⁷ × 1.5 × 10⁷/(4π) = 1.50 T.' },
      { p: 'What is the cylindrical safety factor for a = 2 m, R = 6.2 m, B_T = 5.3 T and B_p = 1.5 T? Two decimals.', hint: r`$aB_T/(RB_p)$.`, num: 1.14, tol: 0.01, why: '10.6/9.3 ≈ 1.14.' },
    ],
    qs: [
      nq('application', 'The toroidal field is 5.3 T at R = 6.2 m. What is it at R = 8.2 m, in T? Two decimals.', 4.01, 0.01, r`$B_T\propto1/R$: $5.3\times6.2/8.2\approx4.01$ T.`, 'Tokamak'),
      nq('application', 'What is ρR for fuel of density 300 g/cm³ and radius 0.01 cm, in g/cm²? Two decimals.', 3, 0.01, r`$300\times0.01=3.00$ g/cm².`, 'Inertial confinement'),
      nq('application', 'By what factor must a spherical capsule’s radius shrink to raise its density 1200 times? One decimal.', 10.6, 0.1, r`$\rho\propto R^{-3}$, so $1200^{1/3}\approx10.6$.`, 'Inertial confinement'),
      mc('concept', 'Why does a tokamak need a poloidal field as well as a toroidal one?', [
        ['Twisting the field lines lets charges flow along them and cancel the vertical charge separation from drifts', 'Correct.'],
        ['To heat the plasma only', 'Heating is a bonus of the current.'],
        ['To make the plasma denser', 'It confines, it does not compress.'],
        ['To cancel the toroidal field', 'It adds to it.'],
      ], 'Without twist, grad-B and curvature drifts push the plasma out.', 'Poloidal field'),
      mc('transfer', 'A tokamak’s plasma current is raised at fixed toroidal field and size. What happens to the edge safety factor?', [
        ['It falls, since q ∝ 1/B_p ∝ 1/I', 'Correct.'],
        ['It rises', 'More current means more twist and lower q.'],
        ['It is unchanged', 'q depends on I.'],
        ['It becomes negative', 'It stays positive.'],
      ], 'q = aB_T/(RB_p) with B_p ∝ I.', 'Safety factor'),
      mc('interpretation', 'Why does inertial fusion aim for ρR of about 3 g/cm² rather than simply a high density?', [
        ['The 3.5 MeV alphas must deposit their energy within the fuel to drive a burn wave', 'Correct.'],
        ['High density lowers the temperature', 'Compression heats the fuel.'],
        ['Areal density sets the laser energy only', 'It sets the alpha stopping.'],
        ['ρR measures the magnetic field', 'There is no field involved.'],
      ], 'ρR is the alpha’s stopping column in the fuel.', 'Inertial confinement'),
    ],
  },
];

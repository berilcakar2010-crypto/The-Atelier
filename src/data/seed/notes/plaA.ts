import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Plasma Physics Units 1–3: what a plasma is, single-particle motion and
 * the fluid description. Constants used throughout: e = 1.602176634 ×
 * 10⁻¹⁹ C, mₑ = 9.1093837 × 10⁻³¹ kg, m_p = 1.6726219 × 10⁻²⁷ kg,
 * ε₀ = 8.8541878 × 10⁻¹² F/m, μ₀ = 4π × 10⁻⁷ T m/A. Temperatures are in
 * eV, so k_BT = T × e joules and 1 eV = 11 605 K.
 */
export const plaA: NoteSpec[] = [
  {
    id: 'pla-u1-1-1',
    title: 'Debye Shielding and Plasma Parameters',
    core: r`A **plasma** is an ionised gas whose free charges act collectively. Over 99 % of the visible matter in the universe is plasma: stars, the solar wind, the ionosphere, lightning and the inside of a fusion reactor.

**Debye shielding.** Put a test charge into a plasma. Electrons crowd towards it (or away from it), and their cloud screens its field. Linearising the Boltzmann distribution in Poisson’s equation gives a potential
$$\phi(r)=\frac{q}{4\pi\varepsilon_0r}e^{-r/\lambda_D},\qquad\lambda_D=\sqrt{\frac{\varepsilon_0k_BT_e}{ne^2}}.$$
Beyond a few **Debye lengths** the charge is invisible.
- A laboratory plasma with $n=10^{18}$ m⁻³ and $T_e=10$ eV has $\lambda_D=23.5$ μm.
- The ionosphere ($10^{12}$ m⁻³, 0.1 eV) has 2.35 mm.
- A fusion plasma ($10^{20}$ m⁻³, 10 keV) has 74 μm.

**Quasineutrality.** On scales much larger than $\lambda_D$, any imbalance of charge is shielded, so $n_e\approx Zn_i$.

**The plasma parameter.** Shielding is statistical, so it needs many electrons in a Debye sphere:
$$N_D=\tfrac43\pi n\lambda_D^3\gg1.$$
For the laboratory example, $N_D=5.4\times10^4$. A large $N_D$ also means each particle’s kinetic energy far exceeds its potential energy with its neighbours, so the plasma behaves like an ideal gas of charges.

**The three conditions** for an ionised gas to act as a plasma:
1. $\lambda_D\ll L$, the size of the system;
2. $N_D\gg1$;
3. $\omega_p\tau\gg1$: collective oscillations (topic 1.2) are faster than collisions with neutral atoms.

**Temperature in eV.** Plasma physicists quote $k_BT$ in electronvolts: 1 eV corresponds to 11 605 K, so a 10 keV fusion plasma is at about 116 million kelvin.`,
    terms: [
      ['Debye length', 'λ_D = √(ε₀k_BT_e/ne²), the distance over which a charge is screened.'],
      ['Debye shielding', 'The screening of a charge by the cloud of electrons it attracts or repels.'],
      ['Quasineutrality', 'n_e ≈ Zn_i on scales much larger than λ_D.'],
      ['Plasma parameter', 'N_D, the number of electrons in a Debye sphere; ≫ 1 in a plasma.'],
      ['Electronvolt temperature', 'k_BT quoted in eV; 1 eV ↔ 11 605 K.'],
    ],
    math: [
      [r`\lambda_D=\sqrt{\dfrac{\varepsilon_0k_BT_e}{ne^2}}`, 'Debye length.'],
      [r`\phi=\dfrac{q}{4\pi\varepsilon_0r}e^{-r/\lambda_D}`, 'Shielded potential.'],
      [r`N_D=\tfrac43\pi n\lambda_D^3`, 'Plasma parameter.'],
    ],
    example: {
      title: 'A laboratory plasma',
      q: r`Find $\lambda_D$ for $n=10^{18}$ m⁻³ and $T_e=10$ eV.`,
      a: r`$\lambda_D=\sqrt{8.854\times10^{-12}\times10\times1.602\times10^{-19}/(10^{18}\times(1.602\times10^{-19})^2)}=\sqrt{5.53\times10^{-10}}\approx23.5$ μm.`,
    },
    pitfall: ['“Hotter plasmas shield charges better.”', 'λ_D grows as √T: fast electrons are harder to gather, so hotter plasmas shield over longer distances.'],
    extension: ['Dusty plasmas', 'Micron-sized grains in a plasma charge up to thousands of electrons and can arrange themselves into crystals visible with a camera.'],
    checks: [
      { p: 'What is the Debye length for n = 10¹⁸ m⁻³ and T_e = 10 eV, in μm? One decimal.', hint: r`$\sqrt{\varepsilon_0T/(ne)}$ with $T$ in eV.`, num: 23.5, tol: 0.1, why: '√(8.854 × 10⁻¹² × 10/(10¹⁸ × 1.602 × 10⁻¹⁹)) ≈ 2.35 × 10⁻⁵ m.' },
      { p: 'How many electrons are in a Debye sphere of that plasma, in units of 10⁴? Two decimals.', hint: r`$N_D=\tfrac43\pi n\lambda_D^3$.`, num: 5.44, tol: 0.01, why: '4.189 × 10¹⁸ × (2.351 × 10⁻⁵)³ ≈ 5.44 × 10⁴.' },
    ],
    qs: [
      nq('application', 'What is the Debye length in the ionosphere (n = 10¹² m⁻³, T = 0.1 eV), in mm? Two decimals.', 2.35, 0.01, r`$\lambda_D$ scales as $\sqrt{T/n}$: $23.5\ \mu\text{m}\times\sqrt{0.01\times10^6}\approx2.35$ mm.`, 'Debye length'),
      nq('application', 'What temperature in kelvin corresponds to k_BT = 1 eV? Nearest kelvin.', 11605, 1, r`$1.602\times10^{-19}/1.380649\times10^{-23}\approx11\,605$ K.`, 'Electronvolt temperature'),
      nq('application', 'What is the Debye length of a fusion plasma (n = 10²⁰ m⁻³, T_e = 10 keV), in μm? One decimal.', 74.3, 0.1, r`$\sqrt{8.854\times10^{-12}\times10^4/(10^{20}\times1.602\times10^{-19})}\approx74.3$ μm.`, 'Debye length'),
      mc('concept', 'Why must a plasma contain many electrons in each Debye sphere?', [
        ['Shielding is a collective, statistical effect that needs many particles to work', 'Correct.'],
        ['So that the plasma is hot', 'Temperature enters λ_D, but the condition is about numbers.'],
        ['So that it conducts electricity', 'Conductivity needs free charges, not N_D ≫ 1 specifically.'],
        ['So that the ions are fully stripped', 'Ionisation state is a separate question.'],
      ], 'With few particles the screening cloud would be meaningless.', 'Plasma parameter'),
      mc('transfer', 'A plasma’s density rises fourfold at fixed temperature. What happens to λ_D?', [
        ['It halves', 'Correct: λ_D ∝ n^(−1/2).'],
        ['It quarters', 'λ_D falls as the square root.'],
        ['It doubles', 'More electrons screen more effectively.'],
        ['It is unchanged', 'λ_D depends on n.'],
      ], 'λ_D ∝ √(T/n).', 'Debye length'),
      mc('interpretation', 'A gas is ionised, but its Debye length is larger than the container. What does this tell you?', [
        ['It does not behave as a plasma: charges are not screened within the system', 'Correct.'],
        ['It is a very dense plasma', 'Dense plasmas have short Debye lengths.'],
        ['It is fully ionised', 'λ_D says nothing about the degree of ionisation.'],
        ['It must be very cold', 'A long λ_D usually means hot or tenuous.'],
      ], 'The first condition, λ_D ≪ L, fails.', 'Quasineutrality'),
    ],
  },
  {
    id: 'pla-u1-1-2',
    title: 'Plasma Oscillations and Collisions',
    core: r`**Plasma oscillations.** Displace a slab of electrons by $x$ against the heavy ions. The uncovered charge makes a field $E=nex/\varepsilon_0$ that pulls them back:
$$m_e\ddot x=-\frac{ne^2}{\varepsilon_0}x\quad\Rightarrow\quad\omega_{pe}=\sqrt{\frac{ne^2}{\varepsilon_0m_e}}.$$
In handy units, $f_{pe}=\omega_{pe}/2\pi\approx8.98\sqrt{n}$ Hz with $n$ in m⁻³:
- 8.98 GHz at $10^{18}$ m⁻³;
- 8.98 MHz in the ionosphere ($10^{12}$ m⁻³).

The plasma frequency is the fastest natural response of the electrons. Note that $\omega_{pe}\lambda_D=\sqrt{k_BT_e/m_e}$, the electron thermal speed (1.33 × 10⁶ m/s at 10 eV): an electron crosses a Debye length in about one plasma period.

**Coulomb collisions.** Charged particles deflect each other through long-range Coulomb forces. Many small-angle deflections add up to more than the rare large ones, by the **Coulomb logarithm**
$$\ln\Lambda\approx\ln(12\pi n\lambda_D^3),$$
which is 10 to 20 in most plasmas (21 for $10^{20}$ m⁻³ at 10 keV).

The electron–ion collision rate falls steeply with temperature, $\nu_{ei}\propto nT_e^{-3/2}\ln\Lambda$, because fast electrons are deflected less. So hot plasmas are nearly **collisionless**.

**Spitzer resistivity.** The resulting resistivity is independent of density:
$$\eta\approx5.2\times10^{-5}\frac{Z\ln\Lambda}{T_e^{3/2}}\ \Omega\,\text{m}\quad(T_e\text{ in eV}).$$
At 1 keV with $\ln\Lambda=17$ this is $2.8\times10^{-8}$ Ω m, about the same as copper. That makes ohmic heating weak in hot plasmas, and fusion devices need other heating.`,
    terms: [
      ['Plasma frequency', 'ω_pe = √(ne²/ε₀mₑ), the natural oscillation frequency of the electrons.'],
      ['Coulomb logarithm', 'ln Λ, the factor by which many small deflections outweigh large ones.'],
      ['Collision frequency', 'ν_ei ∝ nT_e^(−3/2) ln Λ, falling steeply with temperature.'],
      ['Spitzer resistivity', 'η ≈ 5.2 × 10⁻⁵ Z ln Λ/T_e^(3/2) Ω m, independent of density.'],
      ['Collisionless plasma', 'A plasma whose particles rarely collide during the processes of interest.'],
    ],
    math: [
      [r`\omega_{pe}=\sqrt{\dfrac{ne^2}{\varepsilon_0m_e}},\quad f_{pe}\approx8.98\sqrt n\ \text{Hz}`, 'Plasma frequency.'],
      [r`\ln\Lambda=\ln(12\pi n\lambda_D^3)`, 'Coulomb logarithm.'],
      [r`\eta\approx5.2\times10^{-5}\,Z\ln\Lambda\,T_e^{-3/2}`, 'Spitzer resistivity (Ω m, T_e in eV).'],
    ],
    example: {
      title: 'Radio and the ionosphere',
      q: r`Find the plasma frequency of an ionospheric layer with $n=10^{12}$ m⁻³.`,
      a: r`$f_{pe}=\sqrt{10^{12}\times(1.602\times10^{-19})^2/(8.854\times10^{-12}\times9.109\times10^{-31})}/2\pi\approx8.98$ MHz. Shortwave radio below this is reflected, which is how it travels around the Earth.`,
    },
    pitfall: ['“A hotter plasma has a higher resistance, like a metal.”', 'Plasma resistivity falls as T^(−3/2): hot plasmas conduct better.'],
    extension: ['Runaway electrons', 'Because the collisional drag falls with speed, electrons above a critical speed in a strong field accelerate without limit; in tokamak disruptions they can carry megaamperes.'],
    checks: [
      { p: 'What is the electron plasma frequency f_pe for n = 10¹⁸ m⁻³, in GHz? Two decimals.', hint: r`$f=\sqrt{ne^2/\varepsilon_0m_e}/2\pi$.`, num: 8.98, tol: 0.01, why: 'ω = √(ne²/ε₀mₑ) = 5.64 × 10¹⁰ rad/s, so f ≈ 8.98 GHz.' },
      { p: 'What is ω_pe λ_D for T_e = 10 eV, in units of 10⁶ m/s? Two decimals.', hint: r`It equals $\sqrt{k_BT_e/m_e}$.`, num: 1.33, tol: 0.01, why: '√(10 × 1.602 × 10⁻¹⁹/9.109 × 10⁻³¹) ≈ 1.33 × 10⁶ m/s.' },
    ],
    qs: [
      nq('application', 'What is the plasma frequency of the ionosphere (n = 10¹² m⁻³), in MHz? Two decimals.', 8.98, 0.01, r`$8.98\sqrt{10^{12}}$ Hz ≈ 8.98 MHz.`, 'Plasma frequency'),
      nq('application', 'What is the Spitzer resistivity of a hydrogen plasma at T_e = 1 keV with ln Λ = 17, in units of 10⁻⁸ Ω m? Two decimals.', 2.8, 0.01, r`$5.2\times10^{-5}\times17/1000^{1.5}\approx2.80\times10^{-8}$ Ω m.`, 'Spitzer resistivity'),
      nq('application', 'What is ln(12πnλ_D³) for n = 10²⁰ m⁻³ and T_e = 10 keV? One decimal.', 21.2, 0.1, r`$\lambda_D=74.3$ μm gives $12\pi n\lambda_D^3=1.55\times10^9$, and its logarithm is 21.2.`, 'Coulomb logarithm'),
      mc('concept', 'Why does the plasma frequency depend on the electron mass but not the ion mass?', [
        ['The light electrons do the oscillating while the heavy ions barely move', 'Correct.'],
        ['Ions carry no charge', 'They carry positive charge.'],
        ['The ion mass cancels in Gauss’s law', 'Ions simply respond too slowly.'],
        ['Electrons are hotter', 'Temperature does not enter ω_pe.'],
      ], 'On the time scale 1/ω_pe the ions are a fixed background.', 'Plasma frequency'),
      mc('transfer', 'A plasma is heated from 100 eV to 10 keV at fixed density. How does its resistivity change?', [
        ['It falls by a factor of about 1000', 'Correct: η ∝ T^(−3/2) and 100^(1.5) = 1000.'],
        ['It rises by 1000', 'Hot electrons collide less.'],
        ['It falls by 100', 'The exponent is 3/2.'],
        ['It is unchanged, because n is unchanged', 'η does not depend on n but does on T.'],
      ], 'Spitzer: η ∝ T_e^(−3/2), apart from the slow change in ln Λ.', 'Spitzer resistivity'),
      mc('interpretation', 'A radio wave of 5 MHz is sent straight up into an ionospheric layer whose plasma frequency is 9 MHz. What happens?', [
        ['It is reflected back down', 'Correct: waves below ω_p cannot propagate.'],
        ['It passes through', 'That needs f above f_p.'],
        ['It is absorbed entirely by collisions', 'Reflection, not absorption, dominates.'],
        ['It is converted into a plasma oscillation', 'It is reflected at the cutoff.'],
      ], 'Below the plasma frequency electrons screen out the wave.', 'Plasma frequency'),
    ],
  },
  {
    id: 'pla-u2-2-1',
    title: 'Gyration in a Magnetic Field',
    core: r`In a uniform magnetic field $\mathbf B$ the Lorentz force $q\mathbf v\times\mathbf B$ does no work. The velocity along $\mathbf B$ is unchanged, and the perpendicular velocity rotates in a circle.

**Cyclotron frequency.**
$$\omega_c=\frac{|q|B}{m},$$
independent of speed. Electrons gyrate at $f_{ce}=28.0$ GHz per tesla, protons at 15.2 MHz per tesla (76.2 MHz in a 5 T field). Ions and electrons turn in opposite senses: each gyrates so that its own current *reduces* the field inside the orbit, which is why a plasma is **diamagnetic**.

**Larmor radius.**
$$r_L=\frac{mv_\perp}{|q|B}.$$
A 10 keV proton with $v_\perp=\sqrt{2W_\perp/m}$ in 5 T has $r_L=2.89$ mm. A 10 keV electron has $r_L$ smaller by $\sqrt{m_e/m_p}$, 67 μm. Particles of the same energy have $r_L\propto\sqrt m/q$.

**The motion as a whole** is a helix around a **guiding centre** that moves along the field line. The pitch angle $\theta$ between $\mathbf v$ and $\mathbf B$ sets the shape: $v_\perp=v\sin\theta$ and $v_\parallel=v\cos\theta$.

**The magnetic moment.** The gyrating charge is a current loop with moment
$$\mu=\frac{mv_\perp^2}{2B}=\frac{W_\perp}{B},$$
pointing against $\mathbf B$. For 10 keV of perpendicular energy in 5 T, $\mu=3.2\times10^{-16}$ J/T. When $B$ changes slowly, $\mu$ stays constant (topic 2.3).

**Heating at resonance.** A wave at $\omega_c$ accelerates particles continuously. Electron-cyclotron heating in tokamaks uses 170 GHz gyrotrons in fields of about 6 T.`,
    terms: [
      ['Cyclotron frequency', 'ω_c = |q|B/m, independent of speed.'],
      ['Larmor radius', 'r_L = mv⊥/|q|B, the radius of gyration.'],
      ['Guiding centre', 'The centre of the gyration circle, which moves along and across B.'],
      ['Pitch angle', 'The angle θ between the velocity and the field.'],
      ['Magnetic moment', 'μ = mv⊥²/2B, the moment of the gyrating current loop.'],
    ],
    math: [
      [r`\omega_c=\dfrac{|q|B}{m}`, 'Cyclotron frequency.'],
      [r`r_L=\dfrac{mv_\perp}{|q|B}`, 'Larmor radius.'],
      [r`\mu=\dfrac{mv_\perp^2}{2B}`, 'Magnetic moment.'],
    ],
    example: {
      title: 'A fusion proton',
      q: r`A proton with 10 keV of perpendicular energy gyrates in 5 T. Find its Larmor radius.`,
      a: r`$v_\perp=\sqrt{2\times1.602\times10^{-15}/1.6726\times10^{-27}}=1.384\times10^6$ m/s, so $r_L=1.6726\times10^{-27}\times1.384\times10^6/(1.602\times10^{-19}\times5)\approx2.89$ mm.`,
    },
    pitfall: ['“A faster particle gyrates faster.”', 'ω_c does not depend on speed; a faster particle just moves on a bigger circle.'],
    extension: ['Cyclotrons', 'Because ω_c is the same at every speed, an alternating voltage at ω_c can keep accelerating particles on a growing spiral, the principle of Lawrence’s cyclotron.'],
    checks: [
      { p: 'What is the electron cyclotron frequency f_ce in a 1 T field, in GHz? One decimal.', hint: r`$eB/(2\pi m_e)$.`, num: 28, tol: 0.1, why: '1.602 × 10⁻¹⁹/(2π × 9.109 × 10⁻³¹) ≈ 27.99 GHz.' },
      { p: 'What is the Larmor radius of a proton with 10 keV of perpendicular energy in 5 T, in mm? Two decimals.', hint: r`$r_L=\sqrt{2mW_\perp}/(eB)$.`, num: 2.89, tol: 0.01, why: '√(2 × 1.6726 × 10⁻²⁷ × 1.602 × 10⁻¹⁵)/(8.01 × 10⁻¹⁹) ≈ 2.89 mm.' },
    ],
    qs: [
      nq('application', 'What is the Larmor radius of an electron with 10 keV of perpendicular energy in 5 T, in μm? One decimal.', 67.4, 0.1, r`$\sqrt{2m_eW_\perp}/(eB)\approx67.4$ μm.`, 'Larmor radius'),
      nq('application', 'What is the proton cyclotron frequency in 5 T, in MHz? One decimal.', 76.2, 0.1, r`$eB/(2\pi m_p)\approx76.2$ MHz.`, 'Cyclotron frequency'),
      nq('application', 'What is the magnetic moment of a particle with 10 keV of perpendicular energy in 5 T, in units of 10⁻¹⁶ J/T? Two decimals.', 3.2, 0.01, r`$\mu=W_\perp/B=1.602\times10^{-15}/5\approx3.20\times10^{-16}$ J/T.`, 'Magnetic moment'),
      mc('concept', 'Why is a magnetised plasma diamagnetic?', [
        ['Every gyrating charge, whatever its sign, makes a current loop whose field opposes the applied field', 'Correct.'],
        ['Its electrons have no spin', 'Spin is irrelevant here.'],
        ['Ions cancel the electrons’ effect', 'Both species add to the diamagnetism.'],
        ['The plasma is a superconductor', 'It is diamagnetic but not superconducting.'],
      ], 'Opposite charges gyrate in opposite senses, so both currents oppose B.', 'Magnetic moment'),
      mc('transfer', 'A deuteron and a proton have the same kinetic energy in the same field. How do their Larmor radii compare?', [
        ['The deuteron’s is √2 times larger', 'Correct: r_L ∝ √(mW)/q.'],
        ['The deuteron’s is twice as large', 'At equal energy r_L ∝ √m.'],
        ['They are equal', 'The masses differ.'],
        ['The deuteron’s is smaller', 'Heavier particles at equal energy gyrate wider.'],
      ], 'r_L = √(2mW)/(qB), and the charges are equal.', 'Larmor radius'),
      mc('interpretation', 'A microwave source at 170 GHz heats electrons strongly only at one radius of a tokamak. Why?', [
        ['Only there does the field (about 6 T) make the electron cyclotron frequency match 170 GHz', 'Correct.'],
        ['The plasma is densest there', 'Resonance depends on B, not n.'],
        ['The wave is absorbed by ions elsewhere', 'Ions resonate at much lower frequencies.'],
        ['Electrons are only present there', 'Electrons are everywhere.'],
      ], 'f_ce = 28 GHz/T × B; B varies across the tokamak.', 'Cyclotron frequency'),
    ],
  },
  {
    id: 'pla-u2-2-2',
    title: 'Guiding-Centre Drifts',
    core: r`Add any force $\mathbf F$ perpendicular to $\mathbf B$ and the gyration no longer closes: the orbit is a little larger on one side than the other, and the guiding centre **drifts** at
$$\mathbf v_F=\frac{\mathbf F\times\mathbf B}{qB^2}.$$

**E × B drift.** With $\mathbf F=q\mathbf E$ the charge cancels:
$$\mathbf v_E=\frac{\mathbf E\times\mathbf B}{B^2}.$$
Electrons and ions drift together at $E/B$, so no current flows; the whole plasma moves. Examples: 1000 V/m across 0.1 T gives $10^4$ m/s, and 0.01 V/m across the Earth’s field ($5\times10^{-5}$ T) gives 200 m/s.

**Gravitational drift.** With $\mathbf F=m\mathbf g$ the drift $mg/qB$ depends on charge and mass, so it does make a current. It is tiny: 3.4 mm/s for a proton in $3\times10^{-5}$ T.

**Gradient drift.** If $B$ is stronger on one side, the orbit is tighter there. The gyration-averaged force is $-\mu\nabla B$, giving
$$\mathbf v_{\nabla B}=\frac{W_\perp}{qB}\,\frac{\mathbf B\times\nabla B}{B^2}.$$
For a field changing over a length $L=B/|\nabla B|$, the speed is $W_\perp/(qBL)$: 1000 m/s for a 1 keV proton with $B=1$ T and $L=1$ m.

**Curvature drift.** Following a curved field line of radius $R_c$ needs a centripetal force $mv_\parallel^2/R_c$, giving a drift $2W_\parallel/(qBR_c)$. In a vacuum field $L=R_c$, and the two combine to
$$v=\frac{2W_\parallel+W_\perp}{qBR_c}.$$

Gradient and curvature drifts have opposite directions for ions and electrons. In a simple torus they separate the charges vertically, and the resulting field drives the whole plasma outward by E × B. This is why toroidal confinement needs a twisted field (topic 6.2).`,
    terms: [
      ['Guiding-centre drift', 'The slow motion of the gyration centre across B under a perpendicular force.'],
      ['E × B drift', 'v = E × B/B², the same for all charges and masses.'],
      ['Grad-B drift', 'The drift W⊥/(qBL) caused by a field whose strength varies across it.'],
      ['Curvature drift', 'The drift 2W∥/(qBR_c) caused by following curved field lines.'],
      ['Gravitational drift', 'The drift mg/(qB), which depends on charge and so makes a current.'],
    ],
    math: [
      [r`\mathbf v_F=\dfrac{\mathbf F\times\mathbf B}{qB^2}`, 'General force drift.'],
      [r`\mathbf v_E=\dfrac{\mathbf E\times\mathbf B}{B^2}`, 'E × B drift.'],
      [r`v_{\nabla B}+v_c=\dfrac{2W_\parallel+W_\perp}{qBR_c}`, 'Gradient plus curvature drift in a vacuum field.'],
    ],
    example: {
      title: 'Crossed fields',
      q: r`A plasma sits in $E=1000$ V/m across $B=0.1$ T. How fast does it drift?`,
      a: r`$v_E=E/B=10^4$ m/s, for ions and electrons alike, perpendicular to both fields.`,
    },
    pitfall: ['“An electric field across a magnetised plasma drives a current along E.”', 'Both species drift together along E × B; with no collisions there is no current along E.'],
    extension: ['The ring current', 'Gradient and curvature drifts carry energetic ions westward and electrons eastward around the Earth, making a ring current that weakens the surface field during magnetic storms.'],
    checks: [
      { p: 'What is the E × B drift speed for E = 1000 V/m and B = 0.1 T, in m/s?', hint: r`$E/B$.`, num: 10000, tol: 1, why: '1000/0.1 = 10⁴ m/s.' },
      { p: 'What is the grad-B drift of a proton with W⊥ = 1 keV in B = 1 T with L = 1 m, in m/s?', hint: r`$W_\perp/(qBL)$, with $W_\perp/q=1000$ V.`, num: 1000, tol: 1, why: '1000 V/(1 T × 1 m) = 1000 m/s.' },
    ],
    qs: [
      nq('application', 'A proton with W∥ = W⊥ = 1 keV moves in a vacuum field of 1 T curving with radius 1 m. What is its combined gradient and curvature drift, in m/s?', 3000, 1, r`$(2\times1000+1000)\ \text{V}/(1\ \text{T}\times1\ \text{m})=3000$ m/s.`, 'Curvature drift'),
      nq('application', 'What is the gravitational drift of a proton in a field of 3 × 10⁻⁵ T, in mm/s? Two decimals.', 3.41, 0.01, r`$m_pg/(eB)=1.6726\times10^{-27}\times9.81/(4.807\times10^{-24})\approx3.41$ mm/s.`, 'Gravitational drift'),
      nq('application', 'What is the E × B drift for E = 0.01 V/m across B = 5 × 10⁻⁵ T, in m/s?', 200, 1, r`$0.01/(5\times10^{-5})=200$ m/s.`, 'E × B drift'),
      mc('concept', 'Why does the E × B drift not depend on charge or mass?', [
        ['A larger charge or smaller mass changes the gyration and the push from E in exactly compensating ways', 'Correct: v = E/B.'],
        ['Because only electrons move', 'Ions drift too, at the same velocity.'],
        ['Because E is weak', 'The result holds for any E ≪ cB.'],
        ['Because B does no work', 'True, but it does not explain the independence.'],
      ], 'In v = F × B/(qB²) with F = qE, the charge cancels and mass never appears.', 'E × B drift'),
      mc('transfer', 'Electrons and protons with the same W⊥ sit in the same field gradient. How do their grad-B drifts compare?', [
        ['Equal speeds in opposite directions', 'Correct: v = W⊥/(qBL) depends on the sign of q, not the mass.'],
        ['The electrons drift 1836 times faster', 'Mass does not enter at fixed energy.'],
        ['Same direction, same speed', 'The sign of q reverses it.'],
        ['Electrons do not drift', 'Every charge drifts.'],
      ], 'At equal energy only the sign of the charge differs.', 'Grad-B drift'),
      mc('interpretation', 'In a purely toroidal magnetic field, the plasma quickly moves to the outer wall. What causes this?', [
        ['Gradient and curvature drifts separate charges vertically, and the resulting E field drives an outward E × B drift', 'Correct.'],
        ['Gravity pulls the plasma outward', 'Gravity is negligible.'],
        ['Collisions push the plasma outward', 'The loss happens without collisions.'],
        ['The field is too strong', 'Any purely toroidal field gives this.'],
      ], 'Twisting the field lines (a poloidal field) shorts out the charge separation.', 'Curvature drift'),
    ],
  },
  {
    id: 'pla-u2-2-3',
    title: 'Magnetic Mirrors and Adiabatic Invariants',
    core: r`**The first adiabatic invariant.** If the field a particle sees changes slowly compared with its gyration, the magnetic moment
$$\mu=\frac{mv_\perp^2}{2B}$$
stays constant. With energy also conserved in a static field, a particle moving into stronger field gains $W_\perp=\mu B$ at the expense of $W_\parallel$. For example, a particle going from 1 T to 3 T with 1 keV of perpendicular energy reaches 3 keV of perpendicular energy, if it has enough total energy.

**Magnetic mirrors.** When $W_\parallel$ falls to zero the particle is reflected. A field that is weak in the middle ($B_{\min}$) and strong at both ends ($B_{\max}$) traps particles between the ends. A particle with pitch angle $\theta$ at the midplane is reflected where $B=B_{\min}/\sin^2\theta$:
- a 45° particle turns back where the field has doubled;
- a particle reflects only if that point is reached before $B_{\max}$.

**The loss cone.** With **mirror ratio** $R_m=B_{\max}/B_{\min}$, particles whose midplane pitch angle satisfies
$$\sin^2\theta<\frac{1}{R_m}$$
escape through the ends. The loss cone has half-angle 30° for $R_m=4$ and 18.4° for $R_m=10$. For an isotropic distribution the fraction lost is
$$1-\sqrt{1-1/R_m},$$
13.4 % for $R_m=4$. Collisions keep scattering particles into the loss cone, so simple mirrors leak; this is why mirror machines lost out to tokamaks.

**Nature’s mirrors.** The Earth’s dipole field is strongest near the poles, so it traps the protons and electrons of the **Van Allen belts**, which bounce between the hemispheres every few seconds while drifting around the planet (topic 2.2). Particles in the loss cone reach the atmosphere and help make aurorae.

**Other invariants.** The longitudinal invariant $J=\oint v_\parallel\,dl$ over a bounce, and the flux enclosed by the drift orbit, are also conserved when changes are slow on the bounce and drift time scales.`,
    terms: [
      ['Adiabatic invariant', 'A quantity conserved when the system changes slowly compared with its periodic motion.'],
      ['Magnetic moment', 'μ = mv⊥²/2B, the first adiabatic invariant.'],
      ['Magnetic mirror', 'A region of rising field that reflects gyrating particles.'],
      ['Mirror ratio', 'R_m = B_max/B_min.'],
      ['Loss cone', 'The pitch angles with sin²θ < 1/R_m, whose particles escape.'],
    ],
    math: [
      [r`\mu=\dfrac{mv_\perp^2}{2B}=\text{const}`, 'First adiabatic invariant.'],
      [r`\sin^2\theta_m=\dfrac{1}{R_m}`, 'Loss-cone angle.'],
      [r`f_{\text{lost}}=1-\sqrt{1-1/R_m}`, 'Fraction of an isotropic distribution in the loss cone.'],
    ],
    example: {
      title: 'A mirror with R = 4',
      q: r`Find the loss-cone angle and the fraction of an isotropic plasma lost from a mirror with $R_m=4$.`,
      a: r`$\sin\theta_m=1/2$, so $\theta_m=30°$; the lost fraction is $1-\cos30°=1-0.866=0.134$.`,
    },
    pitfall: ['“A strong enough mirror traps every particle.”', 'Particles moving nearly along the field always escape; only the loss-cone angle shrinks as R_m grows.'],
    extension: ['Fermi acceleration', 'A particle bouncing between two mirrors that approach each other gains energy at each bounce; Fermi proposed this as a source of cosmic rays.'],
    checks: [
      { p: 'What is the loss-cone half-angle for a mirror ratio of 4, in degrees? One decimal.', hint: r`$\sin\theta_m=1/\sqrt{R_m}$.`, num: 30, tol: 0.1, why: 'arcsin(0.5) = 30°.' },
      { p: 'What fraction of an isotropic plasma is lost from a mirror with R_m = 4? Three decimals.', hint: r`$1-\sqrt{1-1/R_m}$.`, num: 0.134, tol: 0.001, why: '1 − √0.75 ≈ 0.134.' },
    ],
    qs: [
      nq('application', 'What is the loss-cone half-angle for R_m = 10, in degrees? One decimal.', 18.4, 0.1, r`$\arcsin\sqrt{0.1}\approx18.4°$.`, 'Loss cone'),
      nq('application', 'A particle has a 45° pitch angle at the field minimum. At what ratio B/B_min is it reflected? Two decimals.', 2, 0.01, r`$1/\sin^245°=2.00$.`, 'Magnetic mirror'),
      nq('application', 'A particle with 1 keV of perpendicular energy moves slowly from 1 T to 3 T and is not reflected. What is its perpendicular energy then, in keV? Two decimals.', 3, 0.01, r`$W_\perp=\mu B$ with $\mu$ fixed: $1\times3=3.00$ keV.`, 'Adiabatic invariant'),
      mc('concept', 'Why is μ conserved only when the field changes slowly?', [
        ['It is an adiabatic invariant, defined by averaging over gyrations, which only makes sense if B barely changes during one', 'Correct.'],
        ['Energy is not conserved in fast changes', 'Energy is conserved in static fields either way.'],
        ['μ depends on the electric field', 'It depends on v⊥ and B.'],
        ['Fast changes reverse the charge', 'Charge never changes.'],
      ], 'Adiabatic invariants hold when the change per period is small.', 'Adiabatic invariant'),
      mc('transfer', 'The mirror ratio of a device is doubled. What happens to the fraction of an isotropic plasma lost?', [
        ['It falls, but not to zero', 'Correct: 1 − √(1 − 1/R_m) shrinks with R_m.'],
        ['It doubles', 'A stronger mirror traps more.'],
        ['It halves exactly', 'The dependence is not exactly inverse.'],
        ['It becomes zero', 'The loss cone never closes.'],
      ], 'R_m = 4 loses 13.4 %, R_m = 8 loses 6.5 %.', 'Mirror ratio'),
      mc('interpretation', 'Satellites see a gap in the electron pitch-angle distribution around the field direction at low altitude. What is it?', [
        ['The loss cone: those electrons have already been lost into the atmosphere', 'Correct.'],
        ['A detector fault', 'It is a well-known physical feature.'],
        ['Electrons that never left the Sun', 'The distribution is local.'],
        ['Particles gyrating too fast to measure', 'Gyration speed is not the issue.'],
      ], 'Particles with small pitch angles reach the atmosphere before mirroring.', 'Loss cone'),
    ],
  },
  {
    id: 'pla-u3-3-1',
    title: 'Two-Fluid Equations',
    core: r`Following $10^{20}$ particles is impossible, so we average. Each species $s$ (electrons, ions) becomes a fluid with density $n_s$, velocity $\mathbf u_s$ and pressure $p_s=n_sk_BT_s$, obeying:
- **continuity:** $\partial n_s/\partial t+\nabla\cdot(n_s\mathbf u_s)=0$;
- **momentum:**
$$m_sn_s\frac{d\mathbf u_s}{dt}=q_sn_s(\mathbf E+\mathbf u_s\times\mathbf B)-\nabla p_s-\text{(friction with the other species)};$$
- an **equation of state** closing the set, such as isothermal $p\propto n$ or adiabatic $p\propto n^{\gamma}$;
- Maxwell’s equations, with charge $\sum q_sn_s$ and current $\sum q_sn_s\mathbf u_s$.

**Pressure.** A fusion plasma with $n=10^{20}$ m⁻³ and $T_e=T_i=10$ keV has $p=n k_B(T_e+T_i)=320$ kPa, about 3.2 atmospheres: thin as a gas, but very hot.

**The diamagnetic drift.** In steady state, the pressure gradient across $\mathbf B$ is balanced by a flow
$$\mathbf u_D=-\frac{\nabla p\times\mathbf B}{qnB^2}.$$
For a density falling over a length $L$ at fixed $T$, its speed is $k_BT/(qBL)$: $10^4$ m/s for 1 keV ions in 1 T with $L=0.1$ m. No particle’s guiding centre actually moves at this speed. The drift comes from more particles gyrating one way on the dense side than on the thin side.

**Diamagnetic current.** Ions and electrons drift in opposite directions, carrying a current
$$\mathbf J=\frac{\mathbf B\times\nabla p}{B^2}$$
that weakens the field inside the plasma. A pressure drop of 320 kPa over 0.5 m in 5 T gives $1.3\times10^5$ A/m².

**Diffusion across B.** Collisions let particles step across field lines by about a Larmor radius each time, so classical diffusion is slow, $D_\perp\sim r_L^2\nu$. Experiments often show the faster **Bohm diffusion**, $D_B=k_BT/(16eB)$ (6.25 m²/s for 100 eV in 1 T), driven by turbulence.`,
    terms: [
      ['Two-fluid model', 'Electrons and ions treated as two interpenetrating conducting fluids.'],
      ['Plasma pressure', 'p = nk_B(T_e + T_i) for a plasma of density n.'],
      ['Diamagnetic drift', 'u_D = −∇p × B/(qnB²), a fluid drift with no guiding-centre motion.'],
      ['Diamagnetic current', 'J = B × ∇p/B², which weakens the field inside a plasma.'],
      ['Bohm diffusion', 'D_B = k_BT/16eB, an empirical anomalous rate of transport across B.'],
    ],
    math: [
      [r`m n\dfrac{d\mathbf u}{dt}=qn(\mathbf E+\mathbf u\times\mathbf B)-\nabla p`, 'Fluid momentum equation for one species.'],
      [r`\mathbf u_D=-\dfrac{\nabla p\times\mathbf B}{qnB^2}`, 'Diamagnetic drift.'],
      [r`D_B=\dfrac{k_BT}{16eB}`, 'Bohm diffusion coefficient.'],
    ],
    example: {
      title: 'Pressure of a fusion plasma',
      q: r`Find the pressure of a plasma with $n_e=n_i=10^{20}$ m⁻³ and $T_e=T_i=10$ keV.`,
      a: r`$p=2\times10^{20}\times10^4\times1.602\times10^{-19}=3.20\times10^5$ Pa, about 3.2 atm.`,
    },
    pitfall: ['“The diamagnetic drift moves particles across the field.”', 'It is a fluid flow from unequal gyration currents; the guiding centres do not move with it.'],
    extension: ['Drift waves', 'The diamagnetic drift drives drift-wave turbulence in tokamaks, one of the main causes of the heat losses that Bohm-like diffusion describes.'],
    checks: [
      { p: 'What is the pressure of a plasma with n = 10²⁰ m⁻³ and T_e = T_i = 10 keV, in kPa? Nearest kPa.', hint: r`$p=n(T_e+T_i)e$ with $T$ in eV.`, num: 320, tol: 1, why: '2 × 10²⁰ × 10⁴ × 1.602 × 10⁻¹⁹ ≈ 3.20 × 10⁵ Pa.' },
      { p: 'What is the diamagnetic drift of 1 keV ions in 1 T with a density falling over 0.1 m, in m/s?', hint: r`$k_BT/(qBL)$ with $k_BT/q=1000$ V.`, num: 10000, tol: 1, why: '1000/(1 × 0.1) = 10⁴ m/s.' },
    ],
    qs: [
      nq('application', 'What is 320.4 kPa in standard atmospheres (101 325 Pa)? Two decimals.', 3.16, 0.01, r`$320\,435/101\,325\approx3.16$ atm.`, 'Plasma pressure'),
      nq('application', 'A pressure of 320.4 kPa falls to zero over 0.5 m in a 5 T field. What diamagnetic current density flows, in units of 10⁵ A/m²? Two decimals.', 1.28, 0.01, r`$|\nabla p|/B=6.41\times10^5/5\approx1.28\times10^5$ A/m².`, 'Diamagnetic current'),
      nq('application', 'What is the Bohm diffusion coefficient for T = 100 eV in 1 T, in m²/s? Two decimals.', 6.25, 0.01, r`$100/(16\times1)=6.25$ m²/s.`, 'Bohm diffusion'),
      mc('concept', 'Why does a plasma’s diamagnetic current weaken the field inside it?', [
        ['Gyrating particles make magnetic moments that oppose B, and a pressure gradient leaves a net current of them', 'Correct.'],
        ['The plasma is a perfect conductor', 'Diamagnetism comes from gyration, not conductivity.'],
        ['Ions and electrons cancel each other', 'Their currents add.'],
        ['The plasma is magnetised along B', 'The moments point against B.'],
      ], 'The magnetisation from gyration is −(p/B²)B.', 'Diamagnetic current'),
      mc('transfer', 'A plasma’s temperature doubles at fixed n, B and profile length. What happens to its diamagnetic drift?', [
        ['It doubles', 'Correct: u_D = k_BT/(qBL).'],
        ['It halves', 'Hotter means faster.'],
        ['It is unchanged', 'It depends on T.'],
        ['It quadruples', 'It is linear in T.'],
      ], 'u_D ∝ T/(BL).', 'Diamagnetic drift'),
      mc('interpretation', 'Measured transport across a magnetic field is a hundred times faster than classical collisional diffusion. What does this suggest?', [
        ['Turbulent fluctuations drive anomalous transport, closer to Bohm diffusion', 'Correct.'],
        ['The field is zero', 'Then there would be no magnetised transport at all.'],
        ['The plasma is too cold for collisions', 'Colder plasmas collide more.'],
        ['The measurement must be wrong', 'Anomalous transport is the usual finding.'],
      ], 'Bohm diffusion is an empirical marker of turbulent transport.', 'Bohm diffusion'),
    ],
  },
  {
    id: 'pla-u3-3-2',
    title: 'Magnetohydrodynamics',
    core: r`On scales much larger than Larmor radii and Debye lengths, and slower than the gyration, the two fluids move nearly together. **Magnetohydrodynamics (MHD)** treats the plasma as one conducting fluid of mass density $\rho$ and velocity $\mathbf u$:
$$\rho\frac{d\mathbf u}{dt}=\mathbf J\times\mathbf B-\nabla p,\qquad\mathbf E+\mathbf u\times\mathbf B=\eta\mathbf J,$$
with Ampère’s law $\nabla\times\mathbf B=\mu_0\mathbf J$ and Faraday’s law.

**Magnetic pressure and tension.** Using Ampère’s law,
$$\mathbf J\times\mathbf B=-\nabla\frac{B^2}{2\mu_0}+\frac{(\mathbf B\cdot\nabla)\mathbf B}{\mu_0}.$$
- The field pushes like a gas of pressure $B^2/2\mu_0$: 9.95 MPa at 5 T, about 100 atmospheres.
- Curved field lines also pull straight, like stretched strings: **magnetic tension**.

**Plasma beta.**
$$\beta=\frac{p}{B^2/2\mu_0}.$$
The 320 kPa plasma of topic 3.1 in 5 T has $\beta=0.032$. Tokamaks work at a few per cent because instabilities set in at higher $\beta$; the solar wind often has $\beta\approx1$. To hold 1 atmosphere at $\beta=1$ needs only 0.5 T.

**Frozen-in flux.** In an ideal plasma ($\eta=0$), $\mathbf E+\mathbf u\times\mathbf B=0$ and the magnetic flux through any surface moving with the fluid is constant. Field lines are carried with the plasma: compressing a flux tube to a quarter of its area quadruples its field. This explains the solar wind dragging the Sun’s field out into the Parker spiral, and why stretching and twisting flows can amplify fields in a **dynamo**.

**Resistive diffusion.** With resistivity the field slips through the plasma, diffusing over a length $L$ in
$$\tau_R=\frac{\mu_0L^2}{\eta},$$
45 s for $L=1$ m and $\eta=2.8\times10^{-8}$ Ω m. The **magnetic Reynolds number** $R_m=\mu_0uL/\eta$ compares flow with diffusion; in astrophysics it is enormous, so fields are frozen in almost everywhere. Where they are not, in thin sheets, field lines break and reconnect, releasing energy in solar flares.`,
    terms: [
      ['Magnetohydrodynamics', 'The single-fluid description of a conducting plasma with its magnetic field.'],
      ['Magnetic pressure', 'B²/2μ₀, the pressure a magnetic field exerts across itself.'],
      ['Plasma beta', 'β = p/(B²/2μ₀), the ratio of plasma to magnetic pressure.'],
      ['Frozen-in flux', 'In an ideal plasma, field lines move with the fluid.'],
      ['Magnetic diffusion time', 'τ_R = μ₀L²/η, the time for a field to leak through a resistive plasma.'],
    ],
    math: [
      [r`\rho\dfrac{d\mathbf u}{dt}=\mathbf J\times\mathbf B-\nabla p`, 'MHD momentum equation.'],
      [r`\beta=\dfrac{2\mu_0p}{B^2}`, 'Plasma beta.'],
      [r`\tau_R=\dfrac{\mu_0L^2}{\eta}`, 'Resistive diffusion time.'],
    ],
    example: {
      title: 'Holding a fusion plasma',
      q: r`What β does a 320 kPa plasma have in a 5 T field?`,
      a: r`$B^2/2\mu_0=25/(2.513\times10^{-6})=9.95\times10^6$ Pa, so $\beta=3.20\times10^5/9.95\times10^6\approx0.032$.`,
    },
    pitfall: ['“Magnetic field lines are real strings that the plasma slides along.”', 'They are a picture; in ideal MHD the plasma and field move together, and only along B can plasma flow freely.'],
    extension: ['Magnetic reconnection', 'In thin current sheets the frozen-in condition breaks and field lines reconnect, converting magnetic energy into heat and fast particles, as in solar flares and the Earth’s magnetotail.'],
    checks: [
      { p: 'What is the magnetic pressure of a 5 T field, in MPa? Two decimals.', hint: r`$B^2/2\mu_0$.`, num: 9.95, tol: 0.01, why: '25/(2 × 1.2566 × 10⁻⁶) ≈ 9.95 × 10⁶ Pa.' },
      { p: 'What is β for a plasma pressure of 320.4 kPa in 5 T? Four decimals.', hint: r`$p/(B^2/2\mu_0)$.`, num: 0.0322, tol: 0.0001, why: '3.204 × 10⁵/9.947 × 10⁶ ≈ 0.0322.' },
    ],
    qs: [
      nq('application', 'What field, in T, balances a plasma pressure of 10⁵ Pa at β = 1? Three decimals.', 0.501, 0.001, r`$B=\sqrt{2\mu_0p}=\sqrt{0.2513}\approx0.501$ T.`, 'Magnetic pressure'),
      nq('application', 'An ideal plasma flux tube is compressed to a quarter of its cross-section. By what factor does its field grow?', 4, 0, r`Flux $BA$ is frozen in, so $B$ grows 4 times.`, 'Frozen-in flux'),
      nq('application', 'What is the resistive diffusion time for L = 1 m and η = 2.8 × 10⁻⁸ Ω m, in s? One decimal.', 44.9, 0.1, r`$\mu_0L^2/\eta=1.2566\times10^{-6}/2.8\times10^{-8}\approx44.9$ s.`, 'Magnetic diffusion time'),
      mc('concept', 'What does “frozen-in flux” mean physically?', [
        ['In a perfectly conducting plasma, field lines move with the fluid, so the flux through a moving loop is constant', 'Correct.'],
        ['The magnetic field cannot change', 'It changes as the plasma moves.'],
        ['The plasma cannot move', 'It moves and carries the field.'],
        ['The field is zero inside the plasma', 'That is a superconductor.'],
      ], 'E + u × B = 0 makes the flux through a fluid loop constant.', 'Frozen-in flux'),
      mc('transfer', 'A tokamak’s field is doubled at fixed plasma pressure. What happens to β?', [
        ['It falls to a quarter', 'Correct: β ∝ 1/B².'],
        ['It halves', 'β depends on B².'],
        ['It doubles', 'More field lowers β.'],
        ['It is unchanged', 'β depends on B.'],
      ], 'β = 2μ₀p/B².', 'Plasma beta'),
      mc('interpretation', 'A solar flare releases magnetic energy in minutes, although resistive diffusion over the size of a sunspot would take millions of years. What does this suggest?', [
        ['The energy is released in very thin current sheets where reconnection is fast', 'Correct.'],
        ['The Sun’s resistivity is huge', 'Hot plasma has low resistivity.'],
        ['MHD does not apply to the Sun', 'It applies almost everywhere, except in thin sheets.'],
        ['Flares are not magnetic', 'They are powered by magnetic energy.'],
      ], 'τ_R ∝ L², so thin sheets diffuse quickly.', 'Magnetic diffusion time'),
    ],
  },
];

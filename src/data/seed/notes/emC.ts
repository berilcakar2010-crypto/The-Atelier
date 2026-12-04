import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Electromagnetism Units 5–6: induction and Maxwell’s equations.
 * Constants: ε₀ = 8.85 × 10⁻¹² F/m, μ₀ = 4π × 10⁻⁷ T·m/A, c = 3 × 10⁸ m/s.
 */
export const emC: NoteSpec[] = [
  {
    id: 'em-u5-5-1',
    title: 'Faraday’s Law',
    core: r`A changing magnetic flux through a circuit drives an **emf** around it:
$$\mathcal E=-\frac{d\Phi_B}{dt},\qquad \Phi_B=\int\mathbf B\cdot d\mathbf A .$$
For a coil of $N$ turns the emf is $N$ times larger. In differential form, $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$: a changing $\mathbf B$ makes a **curling electric field**, which is not conservative.

**Lenz’s law.** The minus sign means the induced current opposes the change in flux that caused it. Otherwise induction would create energy from nothing.

**Ways to change the flux.**
- Change $B$: a 100-turn coil whose flux falls from 0.02 Wb to 0 in 0.1 s gives $100\times0.2=20$ V.
- Change the area: a rod of length 0.5 m sliding at 4 m/s on rails in 0.2 T gives the **motional emf** $BLv=0.4$ V; with 2 Ω in the circuit, 0.2 A flows.
- Change the angle: a coil rotating at angular speed $\omega$ has $\Phi=NBA\cos\omega t$ and a peak emf $NBA\omega$. 50 turns, 0.01 m², 0.5 T, 100 rad/s gives 25 V. This is a **generator**.

**Time-dependent fields.** If $B=0.1t^2$ T through 0.05 m², then $\mathcal E=0.05\times0.2t$, which is 30 mV at $t=3$ s.`,
    terms: [
      ['Magnetic flux', 'Φ = ∫B·dA through a surface.'],
      ['Electromotive force (emf)', 'The work per unit charge around a circuit.'],
      ['Lenz’s law', 'Induced currents oppose the change in flux.'],
      ['Motional emf', 'BLv from a conductor moving through a field.'],
      ['Generator', 'A rotating coil that converts mechanical work into emf.'],
    ],
    math: [
      [r`\mathcal E=-N\frac{d\Phi_B}{dt}`, 'Faraday’s law for N turns.'],
      [r`\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}`, 'Faraday’s law in differential form.'],
    ],
    example: {
      title: 'A sliding rod',
      q: r`A 0.5 m rod slides at 4 m/s on rails across a 0.2 T field, closing a 2 Ω circuit. Find the emf and the current.`,
      a: r`$\mathcal E=BLv=0.4$ V and $I=\mathcal E/R=0.2$ A. The current’s force $ILB$ opposes the motion, as Lenz requires.`,
    },
    pitfall: ['“A strong magnetic field induces an emf.”', 'Only a changing flux does; a steady field through a fixed loop induces nothing.'],
    extension: ['Eddy currents', 'Changing flux in a solid conductor drives swirling currents that heat it and brake motion: induction cooktops and magnetic brakes.'],
    checks: [
      { p: 'A 100-turn coil’s flux falls steadily from 0.02 Wb to 0 in 0.1 s. What is the emf, in volts?', hint: r`$\mathcal E=N\Delta\Phi/\Delta t$.`, num: 20, tol: 0, why: '100 × 0.02/0.1 = 20 V.' },
      { p: 'A 0.5 m rod moves at 4 m/s across 0.2 T. What is the motional emf, in volts?', hint: r`$\mathcal E=BLv$.`, num: 0.4, tol: 0, why: '0.2 × 0.5 × 4 = 0.4 V.' },
    ],
    qs: [
      nq('application', 'A 50-turn coil of 0.01 m² rotates at 100 rad/s in 0.5 T. What is the peak emf, in volts?', 25, 0, r`$NBA\omega=25$ V.`, 'Generators'),
      nq('application', 'The 0.4 V rod circuit has resistance 2 Ω. What current flows, in amperes?', 0.2, 0, r`$0.4/2$.`, 'Induced current'),
      nq('application', 'B = 0.1t² T passes through 0.05 m². What is the emf at t = 3 s, in mV?', 30, 0, r`$0.05\times0.2t=0.03$ V.`, 'Time-dependent flux'),
      mc('concept', 'Why does Lenz’s law have to hold?', [
        ['Otherwise induced currents would reinforce the change and create energy from nothing', 'Correct.'],
        ['Because charges are negative', 'The sign of the carriers is irrelevant.'],
        ['Because of Ampère’s law', 'It follows from energy conservation.'],
        ['It holds only for coils', 'It holds for every circuit.'],
      ], 'Opposition keeps energy conserved.', 'Lenz’s law'),
      mc('transfer', 'A magnet is dropped through a copper pipe. What happens?', [
        ['It falls slowly, braked by induced eddy currents', 'Correct.'],
        ['It falls freely: copper is not magnetic', 'Induced currents need only a conductor.'],
        ['It sticks to the pipe', 'Copper is not ferromagnetic.'],
        ['It speeds up', 'Lenz’s law opposes the motion.'],
      ], 'Changing flux in the pipe walls induces opposing currents.', 'Eddy currents'),
      mc('interpretation', 'An emf trace from a rotating coil is a sine wave whose peak doubles when the rotation speed doubles. Why?', [
        ['The peak emf is NBAω, proportional to ω', 'Correct.'],
        ['The field doubles', 'B is fixed.'],
        ['The area doubles', 'The coil is the same.'],
        ['Resistance halves', 'emf does not depend on resistance.'],
      ], 'Faster change of flux, larger emf.', 'Reading generator output'),
    ],
  },
  {
    id: 'em-u5-5-2',
    title: 'Inductance',
    core: r`A current makes magnetic flux, so a changing current induces an emf in its own circuit and in nearby ones.

**Self-inductance.** Flux linkage is proportional to current, $N\Phi=LI$, so
$$\mathcal E=-L\frac{dI}{dt}.$$
For a long solenoid of $N$ turns, length $l$ and area $A$, $B=\mu_0NI/l$ and
$$L=\frac{\mu_0N^2A}{l}.$$
500 turns, 0.25 m long, 10 cm² give 1.257 mH; a current changing at 100 A/s then induces 0.126 V.

**Mutual inductance.** A coil of $N_2$ turns inside a solenoid with $n_1$ turns per metre links flux $N_2\mu_0n_1I_1A$, so $M=\mu_0n_1N_2A$: 1000 turns/m, 200 turns, 10 cm² give 0.251 mH. $M_{12}=M_{21}$ always.

**RL circuits.** Switching a battery $\mathcal E$ onto $R$ and $L$ in series:
$$I(t)=\frac{\mathcal E}{R}\left(1-e^{-t/\tau}\right),\qquad\tau=\frac LR .$$
0.02 H with 4 Ω gives $\tau=5$ ms; after one $\tau$ the current reaches $1-e^{-1}\approx63\%$ of its final value (1.264 A of 2 A).

**Inductors resist change.** They smooth currents just as capacitors smooth voltages.`,
    terms: [
      ['Self-inductance L', 'Flux linkage per unit current; emf = −L dI/dt.'],
      ['Mutual inductance M', 'Flux linked in one coil per unit current in another.'],
      ['Henry', 'The SI unit of inductance, V·s/A.'],
      ['Time constant τ', 'L/R, the e-folding time of an RL circuit.'],
      ['Back emf', 'The self-induced emf opposing a change in current.'],
    ],
    math: [
      [r`L=\frac{\mu_0N^2A}{l}`, 'Inductance of a long solenoid.'],
      [r`I(t)=\frac{\mathcal E}{R}\left(1-e^{-Rt/L}\right)`, 'Current rising in an RL circuit.'],
    ],
    example: {
      title: 'Switching on an RL circuit',
      q: r`$L=0.02$ H and $R=4$ Ω are switched onto 8 V. How long is the time constant, and what is the current after it?`,
      a: r`$\tau=L/R=5$ ms; $I=2(1-e^{-1})\approx1.264$ A, of a final 2 A.`,
    },
    pitfall: ['“An inductor blocks current.”', 'It opposes changes in current; a steady current passes through it freely.'],
    extension: ['Transformers', 'Two coils sharing a core have M close to √(L₁L₂); the voltage ratio equals the turns ratio.'],
    checks: [
      { p: 'A solenoid has 500 turns, length 0.25 m and area 10⁻³ m². What is its inductance, in mH? Three decimals.', hint: r`$L=\mu_0N^2A/l$.`, num: 1.257, tol: 0.001, why: '4π × 10⁻⁷ × 250 000 × 10⁻³ / 0.25 ≈ 1.257 × 10⁻³ H.' },
      { p: 'Its current changes at 100 A/s. What emf is induced, in volts? Three decimals.', hint: r`$\mathcal E=L\,dI/dt$.`, num: 0.126, tol: 0.001, why: '1.257 × 10⁻³ × 100 ≈ 0.126 V.' },
    ],
    qs: [
      nq('application', 'What is the time constant of an RL circuit with L = 0.02 H and R = 4 Ω, in ms?', 5, 0, r`$L/R=0.005$ s.`, 'RL time constant'),
      nq('application', 'The final current is 2 A. What is the current one time constant after switching on, in amperes? Three decimals.', 1.264, 0.001, r`$2(1-e^{-1})$.`, 'RL growth'),
      nq('application', 'A 200-turn coil sits inside a solenoid with 1000 turns per metre, sharing area 10⁻³ m². What is M, in mH? Three decimals.', 0.251, 0.001, r`$\mu_0n_1N_2A\approx2.513\times10^{-4}$ H.`, 'Mutual inductance'),
      mc('concept', 'Why does the inductance of a solenoid grow as N²?', [
        ['More turns make more field, and each turn links that field', 'Correct.'],
        ['Resistance grows as N²', 'Inductance does not depend on resistance.'],
        ['The area grows with N', 'The area is fixed.'],
        ['Because of mutual inductance with other coils', 'This is self-inductance.'],
      ], 'B ∝ N and linkage ∝ N.', 'Inductance'),
      mc('transfer', 'A switch in a circuit with a large inductor is opened suddenly. What happens?', [
        ['A large emf appears across the gap, often making a spark', 'Correct.'],
        ['The current stops instantly with no effect', 'L dI/dt would be huge.'],
        ['The inductor stores the current forever', 'The energy is dissipated.'],
        ['Nothing, inductors only matter in AC', 'They matter whenever current changes.'],
      ], 'A sudden drop in current gives a large −L dI/dt.', 'Back emf'),
      mc('interpretation', 'An RL current trace reaches 63 % of its final value at 5 ms. What does that tell you?', [
        ['τ = L/R = 5 ms', 'Correct.'],
        ['The resistance is 5 Ω', 'Only the ratio L/R is fixed.'],
        ['The inductor is faulty', 'This is the normal curve.'],
        ['The battery is 63 % charged', 'There is no capacitor.'],
      ], '1 − e⁻¹ ≈ 0.632 at t = τ.', 'Reading a transient'),
    ],
  },
  {
    id: 'em-u5-5-3',
    title: 'Energy in Magnetic Fields',
    core: r`Building up a current $I$ in an inductor against its back emf takes work $\int LI\,dI$, stored as
$$U=\tfrac12LI^2 .$$
0.5 H carrying 2 A stores 1 J. Doubling the current stores four times as much.

**Energy in the field.** For a solenoid, $L=\mu_0n^2Al$ and $B=\mu_0nI$, so $U=\frac{B^2}{2\mu_0}\times(Al)$. The energy lives in the field with density
$$u_B=\frac{B^2}{2\mu_0},$$
the magnetic twin of $u_E=\tfrac12\varepsilon_0E^2$. A 1 T field holds about 398 kJ/m³; 0.01 T in $2.5\times10^{-4}$ m³ holds about 9.95 mJ.

**LC oscillations.** A charged capacitor discharging through an inductor sloshes energy between $\tfrac12CV^2$ and $\tfrac12LI^2$ at angular frequency
$$\omega=\frac1{\sqrt{LC}} .$$
1 mH and 1 μF give $\omega\approx31\,623$ rad/s, $f\approx5033$ Hz. It is the electrical analogue of a mass on a spring, with $L$ as mass and $1/C$ as stiffness.

**Magnetic pressure.** Field energy density is also a pressure: strong magnets push outward on their windings with $B^2/(2\mu_0)$, about 4 atmospheres per tesla squared.`,
    terms: [
      ['Magnetic energy', 'U = ½LI², stored by an inductor.'],
      ['Energy density', 'u_B = B²/(2μ₀), energy per unit volume of field.'],
      ['LC circuit', 'An inductor and capacitor exchanging energy.'],
      ['Resonant frequency', 'ω = 1/√(LC).'],
      ['Magnetic pressure', 'The outward stress B²/(2μ₀) of a magnetic field.'],
    ],
    math: [
      [r`U=\tfrac12LI^2`, 'Energy in an inductor.'],
      [r`u_B=\frac{B^2}{2\mu_0}`, 'Magnetic energy density.'],
    ],
    example: {
      title: 'Energy in a solenoid',
      q: r`A solenoid of volume $2.5\times10^{-4}$ m³ has a uniform 0.01 T field inside. How much energy does it store?`,
      a: r`$u_B=10^{-4}/(2\mu_0)\approx39.8$ J/m³, so $U\approx39.8\times2.5\times10^{-4}\approx9.95$ mJ.`,
    },
    pitfall: ['“The energy is stored in the wire.”', 'It is stored in the field, mostly inside the coil.'],
    extension: ['Superconducting magnets', 'MRI magnets store megajoules in their fields; a sudden loss of superconductivity (a quench) must dump that energy safely.'],
    checks: [
      { p: 'How much energy does a 0.5 H inductor store at 2 A, in joules?', hint: r`$U=\tfrac12LI^2$.`, num: 1, tol: 0, why: '0.5 × 0.5 × 4 = 1 J.' },
      { p: 'What is the energy density of a 1 T field, in kJ/m³? One decimal.', hint: r`$u_B=B^2/(2\mu_0)$.`, num: 397.9, tol: 0.1, why: '1/(2 × 4π × 10⁻⁷) ≈ 397 887 J/m³.' },
    ],
    qs: [
      nq('application', 'A uniform 0.01 T field fills 2.5 × 10⁻⁴ m³. How much energy is stored, in mJ? Two decimals.', 9.95, 0.01, r`$\frac{10^{-4}}{2\mu_0}\times2.5\times10^{-4}\approx9.95\times10^{-3}$ J.`, 'Field energy'),
      nq('application', 'If the current in an inductor doubles, by what factor does its stored energy change?', 4, 0, 'U ∝ I².', 'Energy scaling'),
      nq('application', 'What is the resonant frequency of an LC circuit with 1 mH and 1 μF, in Hz? Nearest whole number.', 5033, 1, r`$1/(2\pi\sqrt{LC})\approx5033$ Hz.`, 'LC oscillations'),
      mc('concept', 'Where is the energy of a current-carrying solenoid stored?', [
        ['In its magnetic field, with density B²/(2μ₀)', 'Correct.'],
        ['In the kinetic energy of the electrons', 'That is tiny.'],
        ['In the battery', 'The battery supplied it.'],
        ['In the resistance', 'Resistance dissipates energy.'],
      ], 'Field energy accounts for ½LI².', 'Field energy'),
      mc('transfer', 'In an LC circuit, when the capacitor’s charge is zero, where is the energy?', [
        ['All in the inductor’s magnetic field, with the current at its maximum', 'Correct.'],
        ['Lost', 'An ideal LC circuit keeps it.'],
        ['In the capacitor', 'It is uncharged at that instant.'],
        ['Split equally', 'Equal split happens at a quarter-way point.'],
      ], 'Energy alternates between ½CV² and ½LI².', 'LC energy exchange'),
      mc('interpretation', 'Halving C in an LC circuit raises the frequency by what factor?', [
        ['√2', 'Correct.'],
        ['2', 'ω ∝ 1/√C.'],
        ['1/√2', 'Smaller C, higher frequency.'],
        ['4', 'Square root, not square.'],
      ], 'ω = 1/√(LC).', 'Scaling of resonance'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'em-u6-6-1',
    title: 'Displacement Current',
    core: r`Ampère’s law $\oint\mathbf B\cdot d\mathbf l=\mu_0I_{\text{enc}}$ fails for a charging capacitor: a flat surface through the wire is crossed by current, but a bulging surface between the plates is not, though both have the same boundary loop.

**Maxwell’s fix.** Between the plates the electric flux grows. Adding the **displacement current**
$$I_d=\varepsilon_0\frac{d\Phi_E}{dt}$$
makes the law consistent:
$$\oint\mathbf B\cdot d\mathbf l=\mu_0\left(I+\varepsilon_0\frac{d\Phi_E}{dt}\right),\qquad \nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}.$$
In a capacitor $I_d=C\,dV/dt$ exactly equals the wire current: 1 μF charging at 1000 V/s gives 1 mA.

**Its magnetic field.** Between circular plates of radius $R$, the field at radius $r<R$ is $B=\mu_0I_dr/(2\pi R^2)$: 1 nT at 5 cm for 1 mA and $R=10$ cm. Outside the plates, $B=\mu_0I_d/(2\pi r)$, just as around the wire.

**Size.** The displacement current density is $\varepsilon_0\partial E/\partial t$: $10^{12}$ V/(m·s) gives only 8.85 A/m². In a good conductor it is negligible beside the conduction current: in copper at 1 GHz the ratio $\sigma/(\omega\varepsilon_0)$ is about $10^9$. In empty space it is the **only** source of $\mathbf B$, and it makes electromagnetic waves possible.`,
    terms: [
      ['Displacement current', 'ε₀ dΦ_E/dt, the term Maxwell added to Ampère’s law.'],
      ['Ampère–Maxwell law', '∮B·dl = μ₀(I + ε₀ dΦ_E/dt).'],
      ['Electric flux', 'Φ_E = ∫E·dA.'],
      ['Conduction current', 'Current carried by moving charges.'],
      ['Consistency', 'The requirement that the law give the same answer for any surface on a loop.'],
    ],
    math: [
      [r`I_d=\varepsilon_0\frac{d\Phi_E}{dt}`, 'Displacement current.'],
      [r`\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}`, 'The Ampère–Maxwell law.'],
    ],
    example: {
      title: 'A charging capacitor',
      q: r`A 1 μF capacitor with plates of radius 10 cm charges at 1000 V/s. Find $I_d$ and $B$ at 5 cm from the axis between the plates.`,
      a: r`$I_d=C\,dV/dt=1$ mA. $B=\mu_0I_dr/(2\pi R^2)=2\times10^{-7}\times10^{-3}\times0.05/0.01=10^{-9}$ T.`,
    },
    pitfall: ['“The displacement current is charge moving across the gap.”', 'No charge crosses the gap; it is the changing electric field that acts as a current.'],
    extension: ['Charge conservation', 'Taking the divergence of the Ampère–Maxwell law gives ∇·J + ∂ρ/∂t = 0; without the new term the law would contradict conservation of charge.'],
    checks: [
      { p: 'A 1 μF capacitor charges at 1000 V/s. What is the displacement current between its plates, in mA?', hint: r`$I_d=C\,dV/dt$.`, num: 1, tol: 0, why: '10⁻⁶ × 1000 = 10⁻³ A.' },
      { p: 'The plates have radius 0.1 m. What is B at 0.05 m from the axis between them, in nT?', hint: r`$B=\mu_0I_dr/(2\pi R^2)$.`, num: 1, tol: 0, why: '2 × 10⁻⁷ × 10⁻³ × 0.05/0.01 = 10⁻⁹ T.' },
    ],
    qs: [
      nq('application', 'An electric field changes at 10¹² V/(m·s). What is the displacement current density, in A/m²? Two decimals.', 8.85, 0.01, r`$\varepsilon_0\partial E/\partial t=8.85$ A/m².`, 'Displacement current density'),
      nq('application', 'For the same 1 mA capacitor, what is B at 0.2 m from the axis (outside the plates), in nT?', 1, 0, r`$\mu_0I_d/(2\pi r)=2\times10^{-7}\times10^{-3}/0.2$.`, 'Field outside the plates'),
      nq('application', 'What is log₁₀ of σ/(ωε₀) for copper (σ = 5.8 × 10⁷ S/m) at 1 GHz? Two decimals.', 9.02, 0.01, r`$5.8\times10^7/(2\pi\times10^9\times8.85\times10^{-12})\approx1.04\times10^9$.`, 'Conduction versus displacement'),
      mc('concept', 'Why did Ampère’s law need the displacement current?', [
        ['Without it, the law gives different answers for different surfaces on the same loop and violates charge conservation', 'Correct.'],
        ['To include magnetic charges', 'There are none.'],
        ['Because currents are not steady in wires', 'The problem is in the gap.'],
        ['To explain Faraday’s law', 'That is a separate law.'],
      ], 'Consistency with conservation of charge.', 'Ampère–Maxwell law'),
      mc('transfer', 'In empty space, what can produce a magnetic field?', [
        ['A changing electric field', 'Correct.'],
        ['Nothing', 'Changing E makes B.'],
        ['A static electric field', 'Only a changing one.'],
        ['Magnetic charges', 'None exist.'],
      ], 'With J = 0, only ε₀∂E/∂t remains.', 'Fields in vacuum'),
      mc('interpretation', 'A probe finds a magnetic field circling the gap of a charging capacitor. What explains it?', [
        ['The displacement current from the growing electric field', 'Correct.'],
        ['Leakage current across the gap', 'An ideal gap has none.'],
        ['The plates are magnetised', 'They are not magnetic.'],
        ['The field is from the battery', 'The gap field circles the axis like a current.'],
      ], 'I_d equals the wire current.', 'Evidence for displacement current'),
    ],
  },
  {
    id: 'em-u6-6-2',
    title: 'Maxwell’s Equations in Vacuum and Matter',
    core: r`**In vacuum**, with charge density $\rho$ and current density $\mathbf J$:
$$\nabla\cdot\mathbf E=\frac{\rho}{\varepsilon_0},\quad \nabla\cdot\mathbf B=0,\quad \nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t},\quad \nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}.$$
With the Lorentz force they describe all classical electromagnetism. In empty space they predict waves at speed $c=1/\sqrt{\mu_0\varepsilon_0}\approx2.998\times10^8$ m/s, the measured speed of light.

**In matter.** Atoms polarise and magnetise. Bound charges and currents are absorbed into two auxiliary fields, $\mathbf D=\varepsilon\mathbf E$ and $\mathbf H=\mathbf B/\mu$ for linear media, leaving only free sources:
$$\nabla\cdot\mathbf D=\rho_f,\qquad \nabla\times\mathbf H=\mathbf J_f+\frac{\partial\mathbf D}{\partial t}.$$
With $\varepsilon=\varepsilon_r\varepsilon_0$, a dielectric weakens the field from free charge by $\varepsilon_r$: free $\sigma=1\ \mu$C/m² gives $E=\sigma/(\varepsilon_r\varepsilon_0)\approx22.6$ kV/m in $\varepsilon_r=5$.

**Light in matter.** Waves travel at $v=1/\sqrt{\mu\varepsilon}=c/n$ with refractive index $n=\sqrt{\varepsilon_r\mu_r}$: $\varepsilon_r=4$ halves the speed, and $\varepsilon_r=2.25$ gives $n=1.5$.

**Boundary conditions.** Without free surface charge, the normal component of $\mathbf D$ is continuous: crossing from $\varepsilon_r=1$ to $\varepsilon_r=4$, a normal field of 1000 V/m drops to 250 V/m. Tangential $\mathbf E$ is continuous.`,
    terms: [
      ['Maxwell’s equations', 'The four field equations of electromagnetism.'],
      ['Electric displacement D', 'εE in a linear medium; its sources are free charges.'],
      ['Auxiliary field H', 'B/μ in a linear medium; its sources are free currents.'],
      ['Relative permittivity εᵣ', 'The factor by which a medium reduces E from free charge.'],
      ['Refractive index', 'n = c/v = √(εᵣμᵣ).'],
    ],
    math: [
      [r`c=\frac1{\sqrt{\mu_0\varepsilon_0}}`, 'Speed of light from electric and magnetic constants.'],
      [r`n=\sqrt{\varepsilon_r\mu_r}`, 'Refractive index of a linear medium.'],
    ],
    example: {
      title: 'Light from two constants',
      q: r`Compute $1/\sqrt{\mu_0\varepsilon_0}$ with $\mu_0=4\pi\times10^{-7}$ and $\varepsilon_0=8.85\times10^{-12}$.`,
      a: r`$\mu_0\varepsilon_0\approx1.112\times10^{-17}$, so $c\approx2.999\times10^8$ m/s, the speed of light.`,
    },
    pitfall: ['“D and E are the same field in different units.”', 'In matter they differ: D tracks free charge only, E includes the bound charge’s effect.'],
    extension: ['Magnetic monopoles', 'If magnetic charges existed, ∇·B would equal μ₀ρ_m and Faraday’s law would gain a magnetic current, making the equations symmetric.'],
    checks: [
      { p: 'What is 1/√(μ₀ε₀), in 10⁸ m/s? Three decimals.', hint: 'μ₀ = 4π × 10⁻⁷, ε₀ = 8.85 × 10⁻¹².', num: 2.999, tol: 0.002, why: '1/√(1.112 × 10⁻¹⁷) ≈ 2.999 × 10⁸.' },
      { p: 'Light enters a nonmagnetic medium with εᵣ = 4. What is its speed as a fraction of c?', hint: r`$v=c/\sqrt{\varepsilon_r}$.`, num: 0.5, tol: 0, why: '1/√4.' },
    ],
    qs: [
      nq('application', 'What is the refractive index of a nonmagnetic medium with εᵣ = 2.25?', 1.5, 0, r`$\sqrt{2.25}$.`, 'Refractive index'),
      nq('application', 'Free surface charge 1 μC/m² faces a dielectric with εᵣ = 5. What is E inside it, in kV/m? Two decimals.', 22.6, 0.01, r`$\sigma/(\varepsilon_r\varepsilon_0)\approx22\,599$ V/m.`, 'Dielectrics'),
      nq('application', 'A normal field of 1000 V/m in vacuum meets a medium with εᵣ = 4 (no free surface charge). What is the normal field inside, in V/m?', 250, 0, 'Normal D is continuous: E drops by εᵣ.', 'Boundary conditions'),
      mc('concept', 'Why does ∇·B = 0?', [
        ['No magnetic charges have been found, so field lines never begin or end', 'Correct.'],
        ['Magnetic fields are weak', 'Strength is irrelevant.'],
        ['B is always uniform', 'It varies.'],
        ['Because of Faraday’s law', 'It is an independent law.'],
      ], 'No magnetic monopoles.', 'Gauss’s law for magnetism'),
      mc('transfer', 'Water has εᵣ ≈ 80 at low frequencies but n ≈ 1.33 for light. What explains the difference?', [
        ['Permittivity depends on frequency: molecules cannot reorient at optical frequencies', 'Correct.'],
        ['Water is magnetic', 'μᵣ ≈ 1.'],
        ['The formula n = √εᵣ is wrong', 'It holds with εᵣ at the light’s frequency.'],
        ['Light does not enter water', 'It does.'],
      ], 'Dispersion: εᵣ(ω).', 'Dispersion'),
      mc('interpretation', 'Maxwell found that 1/√(μ₀ε₀) matched the measured speed of light. What did he conclude?', [
        ['Light is an electromagnetic wave', 'Correct.'],
        ['The constants were wrong', 'They agreed.'],
        ['Light is made of charges', 'It is a field wave.'],
        ['It was a coincidence', 'The match was the key evidence.'],
      ], 'The constants of electricity and magnetism predict c.', 'Unification'),
    ],
  },
  {
    id: 'em-u6-6-3',
    title: 'Conservation Laws',
    core: r`**Charge.** The divergence of the Ampère–Maxwell law, with Gauss’s law, gives the **continuity equation**
$$\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J=0 .$$
Charge in a region changes only by flowing through its boundary: if it falls at 2 mC/s, a net current of 2 mA flows out.

**Energy.** Fields store energy with density
$$u=\tfrac12\varepsilon_0E^2+\frac{B^2}{2\mu_0},$$
and carry it with the **Poynting vector** $\mathbf S=\frac1{\mu_0}\mathbf E\times\mathbf B$ (watts per square metre). **Poynting’s theorem** says
$$\frac{\partial u}{\partial t}+\nabla\cdot\mathbf S=-\mathbf J\cdot\mathbf E:$$
field energy in a region falls by what flows out and what is done on charges.

**Examples.**
- $E=10^6$ V/m stores $\tfrac12\varepsilon_0E^2\approx4.43$ J/m³.
- In a wave with $E=100$ V/m and $B=E/c$ at right angles, $S=E^2/(\mu_0c)\approx26.5$ W/m².
- In a wave the magnetic field is small in tesla: $E_0=100$ V/m goes with $B_0=E_0/c\approx0.333\ \mu$T.
- In a resistor, $\mathbf S$ points **into** the wire from the surrounding field, and its total inflow equals $I^2R$: 20 W for 2 A through 5 Ω. Energy reaches the resistor through the field, not along the wire.

**Momentum** is also carried, with density $\mathbf S/c^2$, which is why light exerts pressure.`,
    terms: [
      ['Continuity equation', '∂ρ/∂t + ∇·J = 0, local conservation of charge.'],
      ['Energy density', 'u = ½ε₀E² + B²/(2μ₀).'],
      ['Poynting vector', 'S = E × B/μ₀, the energy flux.'],
      ['Poynting’s theorem', 'Local conservation of electromagnetic energy.'],
      ['Joule heating', 'J·E, the power delivered to charges per unit volume.'],
    ],
    math: [
      [r`\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J=0`, 'Conservation of charge.'],
      [r`\mathbf S=\frac1{\mu_0}\mathbf E\times\mathbf B`, 'The Poynting vector.'],
    ],
    example: {
      title: 'Energy into a resistor',
      q: r`A wire of resistance 5 Ω carries 2 A. Where does the energy dissipated in it come from, and how much per second?`,
      a: r`The Poynting vector of the field around the wire points radially inward; integrated over the wire’s surface it gives $I^2R=20$ W.`,
    },
    pitfall: ['“Electrical energy flows inside the wires like water.”', 'It flows through the surrounding fields; the wires guide it.'],
    extension: ['Conservation and symmetry', 'Charge conservation is tied to gauge invariance, and energy and momentum conservation to the time and space symmetry of the field equations (Noether’s theorem).'],
    checks: [
      { p: 'Charge inside a closed surface decreases at 2 mC/s. What net current flows out, in mA?', hint: 'Continuity.', num: 2, tol: 0, why: 'dQ/dt = −I_out.' },
      { p: 'E = 100 V/m and B = E/c are perpendicular. What is |S|, in W/m²? Two decimals.', hint: r`$S=EB/\mu_0=E^2/(\mu_0c)$.`, num: 26.53, tol: 0.01, why: '10⁴/(4π × 10⁻⁷ × 3 × 10⁸) ≈ 26.53.' },
    ],
    qs: [
      nq('application', 'A resistor of 5 Ω carries 2 A. What power does the Poynting flux deliver into it, in watts?', 20, 0, r`$I^2R=20$ W.`, 'Poynting’s theorem'),
      nq('application', 'What is the energy density of an electric field of 10⁶ V/m, in J/m³? Two decimals.', 4.43, 0.01, r`$\tfrac12\varepsilon_0E^2=4.425$.`, 'Energy density'),
      nq('application', 'A wave has E₀ = 100 V/m. What is B₀, in μT? Three decimals.', 0.333, 0.001, r`$E_0/c=3.33\times10^{-7}$ T.`, 'Fields in a wave'),
      mc('concept', 'What does the continuity equation express?', [
        ['Charge is conserved locally: it changes only by flowing', 'Correct.'],
        ['Current is constant everywhere', 'It can vary.'],
        ['Charge density is zero', 'It need not be.'],
        ['Energy is conserved', 'That is Poynting’s theorem.'],
      ], '∂ρ/∂t = −∇·J.', 'Charge conservation'),
      mc('transfer', 'Which way does the Poynting vector point near a current-carrying resistor?', [
        ['Radially inward, into the wire', 'Correct.'],
        ['Along the wire', 'E × B is radial at the surface.'],
        ['Outward from the wire', 'Energy enters the resistor.'],
        ['It is zero', 'E and B are both nonzero there.'],
      ], 'E along the wire, B around it: E × B points in.', 'Energy flow'),
      mc('interpretation', 'A region’s field energy falls although no energy flows out through its boundary. What must be happening?', [
        ['The fields are doing work on charges inside, J·E > 0', 'Correct.'],
        ['Energy is being destroyed', 'Energy is conserved.'],
        ['The Poynting vector is wrong', 'Poynting’s theorem has a third term.'],
        ['Charge is being created', 'Charge is conserved.'],
      ], 'Field energy goes into the charges.', 'Reading Poynting’s theorem'),
    ],
  },
];

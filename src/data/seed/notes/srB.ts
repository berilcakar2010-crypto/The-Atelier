import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Special Relativity Units 3–4: relativistic dynamics and tensor
 * fundamentals. Metric signature (+, −, −, −). Particle masses (MeV/c²):
 * electron 0.511, muon 105.66, charged pion 139.57, neutral pion 134.98,
 * proton 938.27 (938.272 where the deuteron is used), neutron 939.565,
 * deuteron 1875.613, hydrogen atom 938.783. c = 2.998 × 10⁸ m/s.
 */
export const srB: NoteSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'sr-u3-3-1',
    title: 'Four-Vectors',
    core: r`A **four-vector** is a set of four components that transforms between inertial frames exactly as $(ct,x,y,z)$ does. Its Minkowski “length squared” is invariant:
$$A\cdot A=(A^0)^2-(A^1)^2-(A^2)^2-(A^3)^2 .$$
The four-vector $(5,3,0,0)$ has $A\cdot A=25-9=16$ in every frame.

**Four-velocity.** Differentiating position with respect to proper time gives
$$U=\frac{dx}{d\tau}=\gamma\,(c,\ \vec v),\qquad U\cdot U=c^2 .$$
At $\beta=0.8$, $U=(1.667c,\ 1.333c,\ 0,\ 0)$.

**Four-momentum.** $P=mU=(E/c,\ \vec p)$, with $P\cdot P=m^2c^2$. It is the subject of the next topic.

**The wave four-vector and the Doppler effect.** A light wave has $K=(\omega/c,\ \vec k)$. Transforming it gives the relativistic Doppler shift along the line of sight,
$$f_{\text{obs}}=f\sqrt{\frac{1+\beta}{1-\beta}}\quad(\text{approaching}),$$
with $\beta\to-\beta$ for a receding source. At $0.6c$ the factor is 2 or 1/2: 600 nm light from a receding source arrives at 1200 nm. Astronomers write the redshift as $1+z=\lambda_{\text{obs}}/\lambda$, so $z=1$ along the line of sight means $\beta=0.6$.

Unlike sound, light shows a **transverse Doppler effect**: a source moving across the line of sight is seen at $f/\gamma$, pure time dilation, 0.8 of the emitted frequency at $0.6c$.`,
    terms: [
      ['Four-vector', 'Four components that transform like (ct, x, y, z) under Lorentz transformations.'],
      ['Four-velocity', 'U = dx/dτ = γ(c, v), with U·U = c².'],
      ['Minkowski product', 'A·B = A⁰B⁰ − A¹B¹ − A²B² − A³B³, the same in every frame.'],
      ['Relativistic Doppler effect', 'f_obs = f√((1 + β)/(1 − β)) for an approaching source.'],
      ['Transverse Doppler effect', 'A source moving across the line of sight is seen at f/γ.'],
    ],
    math: [
      [r`U=\gamma(c,\vec v),\quad U\cdot U=c^2`, 'Four-velocity and its invariant.'],
      [r`f_{\text{obs}}=f\sqrt{(1+\beta)/(1-\beta)}`, 'Longitudinal Doppler shift, approaching source.'],
    ],
    example: {
      title: 'Red light turned infrared',
      q: r`A source receding at $0.6c$ emits at 600 nm. What wavelength arrives?`,
      a: r`$\lambda_{\text{obs}}=\lambda\sqrt{(1+\beta)/(1-\beta)}=600\times\sqrt{1.6/0.4}=1200$ nm.`,
    },
    pitfall: ['“Any four numbers, such as (E, p_x, t, x), make a four-vector.”', 'Only sets that transform together under a boost qualify; (ct, x, y, z), (E/c, p) and (ω/c, k) do.'],
    extension: ['Four-acceleration', 'A = dU/dτ is always orthogonal to U, since U·U is constant.'],
    checks: [
      { p: 'A source receding at 0.6c emits at 600 nm. At what wavelength, in nm, is it received? One decimal.', hint: r`Multiply by $\sqrt{(1+\beta)/(1-\beta)}$ for a receding source.`, num: 1200.0, tol: 0.1, why: '600 × √(1.6/0.4) = 1200.0 nm.' },
      { p: 'What is the spatial component U¹/c of the four-velocity at β = 0.8 along x? Three decimals.', hint: r`$U^1/c=\gamma\beta$.`, num: 1.333, tol: 0.001, why: '(5/3)(0.8) ≈ 1.333.' },
    ],
    qs: [
      nq('application', 'A galaxy has redshift z = 1 along the line of sight. Using the relativistic Doppler formula, what is β? Three decimals.', 0.6, 0.001, r`$(1+z)^2=(1+\beta)/(1-\beta)$ gives $4-4\beta=1+\beta$, $\beta=0.6$.`, 'Relativistic Doppler effect'),
      nq('application', 'What is the invariant length √(A·A) of the four-vector A = (5, 3, 0, 0)? One decimal.', 4.0, 0.1, r`$\sqrt{25-9}=4.0$.`, 'Minkowski product'),
      nq('application', 'A source moves across the line of sight at 0.6c. What fraction of its emitted frequency is observed? Two decimals.', 0.8, 0.01, r`$1/\gamma=0.80$.`, 'Transverse Doppler effect'),
      mc('concept', 'Why does U·U = c² hold for every massive particle?', [
        ['Because dτ is defined by c²dτ² = c²dt² − dx², so the components of dx/dτ satisfy it', 'Correct.'],
        ['Because all particles move at c', 'Massive particles move slower.'],
        ['It is true only in the rest frame', 'It is invariant, so true in every frame.'],
        ['Because γ = 1 always', 'γ ≥ 1.'],
      ], 'Divide the interval by dτ².', 'Four-velocity'),
      mc('transfer', 'Light from a source moving straight across your line of sight is redshifted. What causes it?', [
        ['Time dilation of the source', 'Correct.'],
        ['The source moving away', 'At that instant it neither approaches nor recedes.'],
        ['Absorption along the path', 'This is a kinematic effect.'],
        ['Nothing: transverse motion gives no shift', 'Light shows a transverse shift of 1/γ.'],
      ], 'The transverse Doppler factor is 1/γ.', 'Transverse Doppler effect'),
      mc('interpretation', 'Two observers measure different energies and momenta for a particle but compute the same E² − (pc)². What does this show?', [
        ['(E/c, p) is a four-vector with an invariant length mc', 'Correct.'],
        ['One of them made an error', 'Components differ between frames; the invariant does not.'],
        ['Energy is not conserved', 'Conservation is about one frame over time.'],
        ['The particle is massless', 'Then the invariant would be zero.'],
      ], 'P·P = m²c² in every frame.', 'Four-vector'),
    ],
  },
  {
    id: 'sr-u3-3-2',
    title: 'Relativistic Momentum and Energy',
    core: r`Momentum is conserved in every frame only if it is defined as
$$\vec p=\gamma m\vec v .$$
The matching energy is
$$E=\gamma mc^2,\qquad K=E-mc^2=(\gamma-1)mc^2 ,$$
and the two are tied by the **energy–momentum relation**
$$E^2=(pc)^2+(mc^2)^2 .$$

**Units.** Particle physicists quote energies in MeV, momenta in MeV/c and masses in MeV/c². The electron has $mc^2=0.511$ MeV, the muon 105.66 MeV and the proton 938.27 MeV.

**Examples.** An electron at $0.99c$ has $\gamma\approx7.089$ and $E\approx3.622$ MeV. A proton with 1 GeV of kinetic energy has $E=1938.27$ MeV and $pc=\sqrt{1938.27^2-938.27^2}\approx1696$ MeV. A muon with $p=100$ MeV/c has $E\approx145.48$ MeV.

**The classical limit.** For $\beta\ll1$, $(\gamma-1)mc^2\approx\tfrac12mv^2$; an electron at $0.6c$ already has $K=0.25\times0.511\approx0.128$ MeV against the Newtonian 0.092 MeV.

**Massless particles.** With $m=0$, $E=pc$ and $v=c$: photons carry momentum $E/c$.

**Speed from energy.** $\beta=pc/E$. An electron given 1 MeV of kinetic energy has $\gamma=1+1/0.511\approx2.957$ and $\beta\approx0.941$: pouring in energy pushes the speed ever closer to, but never to, $c$.`,
    terms: [
      ['Relativistic momentum', 'p = γmv, conserved in every inertial frame.'],
      ['Total energy', 'E = γmc², including rest energy.'],
      ['Kinetic energy', 'K = (γ − 1)mc².'],
      ['Energy–momentum relation', 'E² = (pc)² + (mc²)².'],
      ['Electronvolt', 'The energy an electron gains across 1 V, 1.602 × 10⁻¹⁹ J; MeV = 10⁶ eV.'],
    ],
    math: [
      [r`E^2=(pc)^2+(mc^2)^2`, 'Energy–momentum relation.'],
      [r`\beta=pc/E`, 'Speed from energy and momentum.'],
    ],
    example: {
      title: 'A 1 GeV proton',
      q: r`A proton ($mc^2=938.27$ MeV) has kinetic energy 1.000 GeV. What is its momentum?`,
      a: r`$E=1938.27$ MeV, so $pc=\sqrt{1938.27^2-938.27^2}\approx1696$ MeV, $p\approx1.696$ GeV/c.`,
    },
    pitfall: ['“The mass of a particle grows with speed, so we can keep using p = mv.”', 'Modern usage keeps m as the invariant rest mass and puts γ in the formulas; “relativistic mass” hides that E and p transform as a four-vector.'],
    extension: ['Force', 'F = dp/dt still holds, but force and acceleration are no longer parallel in general.'],
    checks: [
      { p: 'What is the total energy, in MeV, of an electron (0.511 MeV) moving at 0.99c? Three decimals.', hint: r`$E=\gamma mc^2$ with $\gamma=1/\sqrt{1-0.9801}$.`, num: 3.622, tol: 0.001, why: '7.0888 × 0.511 ≈ 3.622 MeV.' },
      { p: 'A proton (938.27 MeV) has kinetic energy 1.000 GeV. What is its momentum in GeV/c? Three decimals.', hint: r`$pc=\sqrt{E^2-(mc^2)^2}$ with $E=1938.27$ MeV.`, num: 1.696, tol: 0.001, why: '√(1938.27² − 938.27²) ≈ 1696.0 MeV.' },
    ],
    qs: [
      nq('application', 'What is the kinetic energy, in MeV, of an electron (0.511 MeV) at 0.6c? Three decimals.', 0.128, 0.001, r`$(1.25-1)\times0.511\approx0.128$ MeV.`, 'Kinetic energy'),
      nq('application', 'An electron (0.511 MeV) is given 1.000 MeV of kinetic energy. What is its speed as a fraction of c? Three decimals.', 0.941, 0.001, r`$\gamma=1+1/0.511\approx2.957$, $\beta=\sqrt{1-1/\gamma^2}\approx0.941$.`, 'Kinetic energy'),
      nq('application', 'A muon (105.66 MeV) has momentum 100 MeV/c. What is its total energy in MeV? Two decimals.', 145.48, 0.01, r`$\sqrt{100^2+105.66^2}\approx145.48$ MeV.`, 'Energy–momentum relation'),
      mc('concept', 'Why must momentum be redefined as γmv in relativity?', [
        ['So that it is conserved in collisions in every inertial frame', 'Correct.'],
        ['To make it smaller at high speed', 'γmv is larger than mv.'],
        ['Because mass changes in collisions', 'That is not the reason.'],
        ['Because mv is not a vector', 'It is a vector, but not conserved in every frame.'],
      ], 'mv conserved in one frame is not conserved in another after Lorentz transformation.', 'Relativistic momentum'),
      mc('transfer', 'A photon has energy 2 eV. What is its momentum?', [
        ['2 eV/c', 'Correct.'],
        ['Zero, because it has no mass', 'E = pc for massless particles.'],
        ['Infinite, because γ is infinite', 'p = E/c is finite.'],
        ['1 eV/c', 'p = E/c exactly.'],
      ], 'With m = 0, E² = (pc)².', 'Energy–momentum relation'),
      mc('interpretation', 'An accelerator doubles a proton’s energy from 50 to 100 GeV. How much faster does it go?', [
        ['Almost no faster: it was already within 0.02 % of c', 'Correct.'],
        ['Twice as fast', 'Speed cannot exceed c.'],
        ['√2 times faster', 'That is the Newtonian answer.'],
        ['It slows down', 'β = pc/E rises toward 1.'],
      ], 'At γ ≈ 53, 1 − β ≈ 1/(2γ²) ≈ 1.8 × 10⁻⁴.', 'Total energy'),
    ],
  },
  {
    id: 'sr-u3-3-3',
    title: 'E = mc²',
    core: r`At rest a body of mass $m$ has energy
$$E_0=mc^2 .$$
Mass is a form of energy, and any change of a body’s internal energy changes its mass by $\Delta m=\Delta E/c^2$.

**Scale.** One gram corresponds to $10^{-3}\times(2.998\times10^8)^2\approx8.988\times10^{13}$ J, roughly the energy of a 20-kiloton explosion.

**Binding energy.** A bound system weighs less than its separated parts. The deuteron has $m_pc^2+m_nc^2-m_dc^2=938.272+939.565-1875.613\approx2.224$ MeV of binding energy. In a hydrogen atom the 13.6 eV binding is only $1.45\times10^{-8}$ of the atom’s rest energy, which is why chemists never notice mass changes.

**The Sun.** Fusion in the core converts mass to radiation. A luminosity of $3.828\times10^{26}$ W means a mass loss of $L/c^2\approx4.26\times10^9$ kg every second.

**Annihilation.** An electron and positron at rest annihilate into two photons, each of 0.511 MeV, wavelength $hc/E\approx2.43$ pm.

**Hot and spinning bodies.** Heating a kettle or winding a spring raises its mass, by a tiny amount: 1 MJ adds about $1.1\times10^{-11}$ kg.`,
    terms: [
      ['Rest energy', 'E₀ = mc², the energy of a body at rest.'],
      ['Mass defect', 'The amount by which a bound system’s mass is less than the sum of its parts.'],
      ['Binding energy', 'The energy needed to separate a bound system, equal to the mass defect times c².'],
      ['Annihilation', 'A particle and its antiparticle turning entirely into other particles, such as photons.'],
      ['Luminosity', 'The power radiated by a star.'],
    ],
    math: [
      [r`E_0=mc^2`, 'Rest energy.'],
      [r`B=(\textstyle\sum m_{\text{parts}}-m_{\text{bound}})c^2`, 'Binding energy from the mass defect.'],
    ],
    example: {
      title: 'The deuteron’s missing mass',
      q: r`The proton, neutron and deuteron have rest energies 938.272, 939.565 and 1875.613 MeV. What is the deuteron’s binding energy?`,
      a: r`$938.272+939.565-1875.613=2.224$ MeV.`,
    },
    pitfall: ['“E = mc² applies only to nuclear reactions.”', 'It applies to every energy change; in chemistry the mass changes are about a billion times too small to weigh.'],
    extension: ['Mass of light in a box', 'A box of mirrors filled with photons weighs more than the empty box by E/c², although each photon is massless.'],
    checks: [
      { p: 'What is the rest energy of 1 g of matter, in units of 10¹³ J? Three decimals.', hint: r`$E=mc^2$ with $m=10^{-3}$ kg.`, num: 8.988, tol: 0.001, why: '10⁻³ × (2.998 × 10⁸)² ≈ 8.988 × 10¹³ J.' },
      { p: 'With rest energies 938.272 (p), 939.565 (n) and 1875.613 MeV (d), what is the deuteron’s binding energy in MeV? Three decimals.', hint: r`Sum of parts minus the deuteron.`, num: 2.224, tol: 0.001, why: '1877.837 − 1875.613 = 2.224 MeV.' },
    ],
    qs: [
      nq('application', 'The Sun radiates 3.828 × 10²⁶ W. How much mass does it lose per second, in units of 10⁹ kg? Three decimals.', 4.259, 0.001, r`$3.828\times10^{26}/(2.998\times10^8)^2\approx4.259\times10^9$ kg/s.`, 'Luminosity'),
      nq('application', 'An electron and positron at rest annihilate into two equal photons of 0.511 MeV. What is each photon’s wavelength in picometres? Two decimals.', 2.43, 0.01, r`$\lambda=hc/E=1239.84\text{ eV nm}/511000\text{ eV}\approx2.43$ pm.`, 'Annihilation'),
      nq('application', 'The hydrogen atom (938.783 MeV) is bound by 13.6 eV. What fraction of its rest energy is this, in units of 10⁻⁸? Two decimals.', 1.45, 0.01, r`$13.6/938.783\times10^6\approx1.45\times10^{-8}$.`, 'Binding energy'),
      mc('concept', 'Why does a deuteron have less mass than a free proton plus a free neutron?', [
        ['Energy was released when they bound, and mass is energy', 'Correct.'],
        ['Some quarks were destroyed', 'The quarks are all still there.'],
        ['The neutron decayed', 'The bound neutron is stable.'],
        ['Mass measurements in nuclei are unreliable', 'The defect is measured precisely.'],
      ], 'Binding energy B = Δm c² left the system.', 'Mass defect'),
      mc('transfer', 'A sealed, perfectly insulated flask of gas is heated by a laser through a window. What happens to its mass?', [
        ['It increases by the absorbed energy divided by c²', 'Correct.'],
        ['It stays exactly the same', 'Internal energy contributes to mass.'],
        ['It decreases because the gas expands', 'Expansion does not remove mass-energy from the flask.'],
        ['It increases by the energy times c²', 'Divide by c², not multiply.'],
      ], 'Δm = ΔE/c², tiny but real.', 'Rest energy'),
      mc('interpretation', 'A chemical reaction releases 1 MJ. Why has the mass loss never been weighed directly?', [
        ['It is about 10⁻¹¹ kg, far below what a balance can detect against the reactants’ mass', 'Correct.'],
        ['Chemical reactions do not change mass', 'They do, by ΔE/c².'],
        ['The energy comes from the surroundings', 'Released energy leaves the system.'],
        ['Mass is only lost in nuclear reactions', 'Any released energy carries mass away.'],
      ], '10⁶/9 × 10¹⁶ ≈ 1.1 × 10⁻¹¹ kg.', 'Rest energy'),
    ],
  },
  {
    id: 'sr-u3-3-4',
    title: 'Particle Collisions',
    core: r`In every collision and decay the total four-momentum is conserved: total energy *and* total momentum, in every frame. Rest mass is not conserved; the **invariant mass** of the system is:
$$M^2c^4=\Big(\sum E\Big)^2-\Big|\sum\vec p\,\Big|^2c^2 .$$

**Two-body decay at rest.** For $\pi^+\to\mu^+\nu$ (pion 139.57 MeV, muon 105.66 MeV, massless neutrino), momentum balance and energy conservation give
$$p_\mu c=\frac{(m_\pi^2-m_\mu^2)c^2}{2m_\pi}\approx29.79\ \text{MeV}.$$
A neutral pion (134.98 MeV) at rest decays into two photons of 67.49 MeV each.

**Photon pairs.** Two photons of energies $E_1,E_2$ at angle $\theta$ have $M^2c^4=2E_1E_2(1-\cos\theta)$. Two 100 MeV photons at 90° have $M\approx141.42$ MeV/c².

**Sticky collisions.** Two 1 kg lumps meeting head-on at $0.6c$ stick and stop. Energy conservation gives the combined mass $2\gamma=2.5$ kg: kinetic energy became rest energy.

**Thresholds.** To make an antiproton by $pp\to ppp\bar p$ on a fixed target, the invariant mass must reach $4m_p$. With $s=2m_p^2c^4+2m_pc^2E_{\text{beam}}=(4m_pc^2)^2$, $E_{\text{beam}}=7m_pc^2$ and the kinetic energy needed is $6m_pc^2\approx5.63$ GeV, three times the $2m_pc^2$ that head-on beams would need. This is why modern machines are colliders.`,
    terms: [
      ['Conservation of four-momentum', 'Total energy and total momentum are each conserved in every frame.'],
      ['Invariant mass', 'M with M²c⁴ = (ΣE)² − |Σp|²c², the same in every frame.'],
      ['Threshold energy', 'The least beam energy that can create a given final state.'],
      ['Centre-of-momentum frame', 'The frame in which the total momentum is zero.'],
      ['Collider', 'A machine that collides two beams head-on, wasting no energy on recoil.'],
    ],
    math: [
      [r`M^2c^4=(\textstyle\sum E)^2-|\textstyle\sum\vec p|^2c^2`, 'Invariant mass of a system.'],
      [r`p\,c=\frac{(M^2-m^2)c^2}{2M}`, 'Momentum in a decay at rest to a mass m and a massless particle.'],
    ],
    example: {
      title: 'The muon from pion decay',
      q: r`A $\pi^+$ (139.57 MeV) decays at rest to $\mu^+$ (105.66 MeV) and a massless neutrino. What is the muon’s momentum?`,
      a: r`$pc=(139.57^2-105.66^2)/(2\times139.57)\approx29.79$ MeV, so $p\approx29.79$ MeV/c.`,
    },
    pitfall: ['“Kinetic energy is conserved in a relativistic collision.”', 'Only total energy is; kinetic energy can turn into rest energy, as in a sticky collision or particle creation.'],
    extension: ['Mandelstam s', 'The square of the total four-momentum, s, is the invariant that sets the energy available to make new particles.'],
    checks: [
      { p: 'A π⁺ (139.57 MeV) decays at rest to a μ⁺ (105.66 MeV) and a massless neutrino. What is the muon’s momentum in MeV/c? Two decimals.', hint: r`$pc=(m_\pi^2-m_\mu^2)/(2m_\pi)$.`, num: 29.79, tol: 0.01, why: '(19479.8 − 11164.0)/279.14 ≈ 29.79 MeV.' },
      { p: 'What is the threshold kinetic energy, in GeV, for pp → ppp p̄ on a fixed proton target (m_p = 938.27 MeV)? Three decimals.', hint: r`The beam needs $E=7m_pc^2$, so $K=6m_pc^2$.`, num: 5.63, tol: 0.001, why: '6 × 0.93827 ≈ 5.630 GeV.' },
    ],
    qs: [
      nq('application', 'Two 100 MeV photons travel at 90° to each other. What is their invariant mass, in MeV/c²? Two decimals.', 141.42, 0.01, r`$\sqrt{2\times100\times100\times(1-0)}\approx141.42$.`, 'Invariant mass'),
      nq('application', 'A π⁰ (134.98 MeV) decays at rest into two photons. What is each photon’s energy in MeV? Two decimals.', 67.49, 0.01, r`Equal and opposite momenta: each gets 134.98/2 = 67.49 MeV.`, 'Conservation of four-momentum'),
      nq('application', 'Two 1.0 kg lumps collide head-on at 0.6c each and stick. What is the mass, in kg, of the combined lump? One decimal.', 2.5, 0.1, r`It is at rest with energy $2\gamma mc^2$, so $M=2\times1.25=2.5$ kg.`, 'Invariant mass'),
      mc('concept', 'What is conserved in every relativistic collision?', [
        ['Total energy and total momentum', 'Correct.'],
        ['Total rest mass', 'Rest mass can change.'],
        ['Total kinetic energy', 'It can turn into rest energy.'],
        ['The number of particles', 'Particles can be created.'],
      ], 'The four-momentum of the system is conserved.', 'Conservation of four-momentum'),
      mc('transfer', 'Why do colliders reach new particles that fixed-target machines of the same beam energy cannot?', [
        ['Head-on beams put all their energy into invariant mass, with no recoil to pay for', 'Correct.'],
        ['Colliders use heavier particles', 'Beam particles are often the same.'],
        ['Fixed targets absorb the new particles', 'The issue is energy available, not detection.'],
        ['Colliders break conservation of momentum', 'Total momentum is zero in a symmetric collider.'],
      ], 'In a collider the lab is the centre-of-momentum frame.', 'Collider'),
      mc('interpretation', 'A detector sees two photons whose invariant mass is 135 MeV/c² in many events. What is the best interpretation?', [
        ['They come from decays of a neutral pion', 'Correct.'],
        ['Each photon has mass 67.5 MeV/c²', 'Photons are massless; the pair has invariant mass.'],
        ['The photons were emitted at random', 'Random pairs would not cluster at one value.'],
        ['The detector is miscalibrated', 'A sharp peak at the π⁰ mass is expected.'],
      ], 'A peak in invariant mass reveals the parent particle.', 'Invariant mass'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'sr-u4-4-1',
    title: 'Index Notation',
    core: r`Write the coordinates of an event as $x^\mu=(x^0,x^1,x^2,x^3)=(ct,x,y,z)$, with Greek indices running over 0 to 3.

**The summation convention.** An index repeated once up and once down is summed: $A_\mu B^\mu=\sum_{\mu=0}^3A_\mu B^\mu$. A summed index is a dummy; a free index must match on both sides of an equation.

**Lorentz transformations.** A boost is a matrix: $x'^\mu=\Lambda^\mu{}_\nu\,x^\nu$, with
$$\Lambda=\begin{pmatrix}\gamma&-\gamma\beta&0&0\\-\gamma\beta&\gamma&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$
for motion along $x$. Applied to $x^\mu=(10,6,0,0)$ at $\beta=0.6$ it gives $x'^0=1.25(10-3.6)=8$.

**Upper and lower indices.** Contravariant components $A^\mu$ transform like $dx^\mu$; covariant components $A_\mu$ like the gradient $\partial_\mu=\partial/\partial x^\mu$. Contracting one of each gives a **scalar**, the same in every frame: $A\cdot B=A_\mu B^\mu$. For $A^\mu=(3,1,2,0)$ and $B^\mu=(2,1,0,1)$ this is $6-1-0-0=5$.

**Tensors.** A rank-2 tensor $T^{\mu\nu}$ has 16 components and transforms with two factors of $\Lambda$. A symmetric one has 10 independent components, an antisymmetric one 6. The **Kronecker delta** $\delta^\mu{}_\nu$ is the identity, with trace $\delta^\mu{}_\mu=4$.`,
    terms: [
      ['Summation convention', 'A repeated upper–lower index pair is summed over 0 to 3.'],
      ['Contravariant', 'Components with upper indices, transforming like dx^μ.'],
      ['Covariant', 'Components with lower indices, transforming like ∂_μ.'],
      ['Scalar', 'A quantity with no free indices, the same in every frame.'],
      ['Rank-2 tensor', 'An object T^{μν} that transforms with one Λ for each index.'],
    ],
    math: [
      [r`x'^\mu=\Lambda^\mu{}_\nu\,x^\nu`, 'A Lorentz transformation in index notation.'],
      [r`A\cdot B=A_\mu B^\mu=A^0B^0-\vec A\cdot\vec B`, 'Contraction gives a scalar.'],
    ],
    example: {
      title: 'Contracting two four-vectors',
      q: r`Compute $A_\mu B^\mu$ for $A^\mu=(3,1,2,0)$ and $B^\mu=(2,1,0,1)$ with signature $(+,-,-,-)$.`,
      a: r`$A_\mu=(3,-1,-2,0)$, so $A_\mu B^\mu=6-1-0-0=5$.`,
    },
    pitfall: ['“A_μB_μ is fine: just sum over μ.”', 'Summation pairs one upper with one lower index; two lower indices do not give a Lorentz scalar.'],
    extension: ['The Lorentz group', 'All Λ with ΛᵀηΛ = η form a group; boosts along different axes do not commute, and two of them combine into a boost plus a rotation (Thomas–Wigner rotation).'],
    checks: [
      { p: 'Compute A_μB^μ for A^μ = (3, 1, 2, 0) and B^μ = (2, 1, 0, 1), signature (+, −, −, −).', hint: r`$A^0B^0-A^1B^1-A^2B^2-A^3B^3$.`, num: 5, tol: 0, why: '6 − 1 − 0 − 0 = 5.' },
      { p: 'How many independent components does a symmetric rank-2 tensor in four dimensions have?', hint: r`Diagonal plus one triangle: $4+6$.`, num: 10, tol: 0, why: '4 × 5/2 = 10.' },
    ],
    qs: [
      nq('application', 'What is δ^μ_μ in four-dimensional spacetime?', 4, 0, r`$1+1+1+1=4$.`, 'Summation convention'),
      nq('application', 'Apply a boost with β = 0.6 along x to x^μ = (10, 6, 0, 0). What is x′⁰? One decimal.', 8.0, 0.1, r`$\gamma(x^0-\beta x^1)=1.25(10-3.6)=8.0$.`, 'Contravariant'),
      nq('application', 'Compute A_μB^μ for A^μ = (5, 2, 1, 0) and B^μ = (1, 1, 2, 3).', 1, 0, r`$5-2-2-0=1$.`, 'Scalar'),
      mc('concept', 'In the equation C^μ = T^μ_ν A^ν, which index is summed?', [
        ['ν', 'Correct.'],
        ['μ', 'μ is free and appears on both sides.'],
        ['Both', 'Only the repeated up–down pair is summed.'],
        ['Neither', 'ν appears once up and once down.'],
      ], 'Repeated upper–lower pairs are dummies.', 'Summation convention'),
      mc('transfer', 'Why does an antisymmetric 4 × 4 tensor have 6 independent components?', [
        ['The diagonal vanishes and the lower triangle is minus the upper', 'Correct.'],
        ['Because spacetime has 6 dimensions', 'It has 4.'],
        ['Because 4 + 2 = 6', 'Count the off-diagonal pairs: 4 × 3/2.'],
        ['Because only spatial indices count', 'Time–space components count too.'],
      ], '16 − 4 = 12 off-diagonal entries, paired into 6.', 'Rank-2 tensor'),
      mc('interpretation', 'Two observers compute A_μB^μ from their own components and get the same number. What does that tell you?', [
        ['A_μB^μ is a Lorentz scalar, as any full contraction is', 'Correct.'],
        ['The two observers are in the same frame', 'Scalars agree across frames.'],
        ['A and B are parallel', 'Any two four-vectors give an invariant product.'],
        ['The components themselves are invariant', 'Components change; the contraction does not.'],
      ], 'Contracting all indices removes the frame dependence.', 'Scalar'),
    ],
  },
  {
    id: 'sr-u4-4-2',
    title: 'The Metric Tensor',
    core: r`The **Minkowski metric** encodes the interval:
$$ds^2=\eta_{\mu\nu}\,dx^\mu dx^\nu,\qquad \eta_{\mu\nu}=\mathrm{diag}(1,-1,-1,-1).$$
This course uses the signature $(+,-,-,-)$; many relativity texts use $(-,+,+,+)$, which flips every sign of $\eta$ but none of the physics.

**Lowering and raising.** $A_\mu=\eta_{\mu\nu}A^\nu$, so $A_\mu=(A^0,-\vec A)$. The inverse metric $\eta^{\mu\nu}$ raises indices, and $\eta^{\mu\lambda}\eta_{\lambda\nu}=\delta^\mu{}_\nu$.

**Lengths and products.** $A\cdot A=\eta_{\mu\nu}A^\mu A^\nu$. For $A^\mu=(4,1,2,2)$: $16-1-4-4=7$. The displacement $(13,3,4,0)$ has $ds^2=169-9-16=144$, a timelike interval of 12 units. For $A^\mu=(5,3,0,0)$ and $B^\mu=(5,-3,0,0)$, $\eta_{\mu\nu}A^\mu B^\nu=25+9=34$.

**What defines a Lorentz transformation.** Exactly those $\Lambda$ that keep the metric: $\Lambda^\alpha{}_\mu\Lambda^\beta{}_\nu\,\eta_{\alpha\beta}=\eta_{\mu\nu}$. Since $\det\eta=-1$, this forces $\det\Lambda=\pm1$.

**Toward general relativity.** In curved coordinates or curved spacetime the metric components $g_{\mu\nu}(x)$ vary from place to place, but the rule $ds^2=g_{\mu\nu}dx^\mu dx^\nu$ is the same. Special relativity is the case $g_{\mu\nu}=\eta_{\mu\nu}$ everywhere.`,
    terms: [
      ['Minkowski metric', 'η_{μν} = diag(1, −1, −1, −1) in this course’s signature.'],
      ['Signature', 'The pattern of signs of the metric’s diagonal, (+, −, −, −) or (−, +, +, +).'],
      ['Lowering an index', 'A_μ = η_{μν}A^ν.'],
      ['Inverse metric', 'η^{μν}, with η^{μλ}η_{λν} = δ^μ_ν.'],
      ['Line element', 'ds² = η_{μν}dx^μdx^ν, the invariant interval between nearby events.'],
    ],
    math: [
      [r`ds^2=\eta_{\mu\nu}dx^\mu dx^\nu`, 'Line element.'],
      [r`\Lambda^\alpha{}_\mu\Lambda^\beta{}_\nu\,\eta_{\alpha\beta}=\eta_{\mu\nu}`, 'The condition a Lorentz transformation satisfies.'],
    ],
    example: {
      title: 'Lowering an index',
      q: r`Lower the index of $A^\mu=(4,1,2,2)$ and compute $A_\mu A^\mu$.`,
      a: r`$A_\mu=(4,-1,-2,-2)$, so $A_\mu A^\mu=16-1-4-4=7$: a timelike vector.`,
    },
    pitfall: ['“Different books disagree, so one of them has the physics wrong.”', 'They use opposite signatures. Squared intervals change sign between conventions, but every measurable prediction is the same.'],
    extension: ['Metric in other coordinates', 'In spherical spatial coordinates ds² = c²dt² − dr² − r²dθ² − r² sin²θ dφ²: still flat spacetime, but with varying g_{μν}.'],
    checks: [
      { p: 'For A^μ = (4, 1, 2, 2), what is A_μA^μ with η = diag(1, −1, −1, −1)?', hint: r`$16-1-4-4$.`, num: 7, tol: 0, why: '16 − 9 = 7.' },
      { p: 'A displacement has dx^μ = (13, 3, 4, 0). What is √(ds²)? One decimal.', hint: r`$ds^2=169-9-16$.`, num: 12.0, tol: 0.1, why: '√144 = 12.0.' },
    ],
    qs: [
      nq('application', 'What is the determinant of η_{μν} = diag(1, −1, −1, −1)?', -1, 0, r`$1\times(-1)^3=-1$.`, 'Minkowski metric'),
      nq('application', 'Compute η_{μν}A^μB^ν for A^μ = (5, 3, 0, 0) and B^μ = (5, −3, 0, 0).', 34, 0, r`$25-(3)(-3)=34$.`, 'Lowering an index'),
      nq('application', 'What is the sum of the diagonal entries of η_{μν} in the (+, −, −, −) signature?', -2, 0, r`$1-1-1-1=-2$.`, 'Signature'),
      mc('concept', 'What role does η_{μν} play in special relativity?', [
        ['It turns coordinate differences into the invariant interval and lowers indices', 'Correct.'],
        ['It is the matrix of a Lorentz boost', 'That is Λ.'],
        ['It changes from frame to frame', 'It has the same components in every inertial frame.'],
        ['It describes gravity', 'Gravity needs a curved g_{μν}.'],
      ], 'ds² = η_{μν}dx^μdx^ν.', 'Minkowski metric'),
      mc('transfer', 'A text using signature (−, +, +, +) writes a timelike interval as ds² = −16. In this course’s convention, what is it?', [
        ['+16', 'Correct.'],
        ['−16', 'The sign flips between conventions.'],
        ['4', 'That is √16, not ds².'],
        ['0', 'Only lightlike intervals vanish.'],
      ], 'Flipping the signature flips the sign of every ds².', 'Signature'),
      mc('interpretation', 'Which matrices count as Lorentz transformations?', [
        ['Those that leave η_{μν} unchanged: ΛᵀηΛ = η', 'Correct.'],
        ['Any matrix with determinant 1', 'Rotations of x into t with determinant 1 need not keep η.'],
        ['Only boosts along x', 'Rotations and boosts in any direction qualify.'],
        ['Any symmetric matrix', 'Symmetry is not the condition.'],
      ], 'Preserving the metric is the definition.', 'Minkowski metric'),
    ],
  },
  {
    id: 'sr-u4-4-3',
    title: 'Electromagnetism in Covariant Form',
    core: r`Special relativity grew out of electromagnetism, and Maxwell’s equations already obey it. Written with four-vectors and tensors the fact is plain.

**Four-current and four-potential.** Charge and current densities form $J^\mu=(c\rho,\ \vec J)$, and charge conservation is $\partial_\mu J^\mu=0$. The potentials form $A^\mu=(\phi/c,\ \vec A)$.

**The field tensor.** $F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu$ is antisymmetric, so it has 6 components: the three of $\vec E/c$ and the three of $\vec B$.

**Maxwell’s equations** become two lines:
$$\partial_\mu F^{\mu\nu}=\mu_0J^\nu,\qquad \partial_\lambda F_{\mu\nu}+\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}=0 .$$
The **Lorentz force** is $dp^\mu/d\tau=qF^{\mu\nu}U_\nu$.

**Fields mix under boosts.** For a frame moving at $\vec v$, the parallel components are unchanged and
$$\vec E'_\perp=\gamma(\vec E+\vec v\times\vec B)_\perp,\qquad \vec B'_\perp=\gamma\Big(\vec B-\frac{\vec v\times\vec E}{c^2}\Big)_\perp .$$
A pure field $E_y=1000$ V/m seen from a frame moving at $0.6c$ along $x$ becomes $E'_y=1250$ V/m with a magnetic field $B'_z=-\gamma vE_y/c^2\approx-2.50$ μT. Magnetism is, in this sense, electricity seen from a moving frame.

**Invariants.** $E^2-c^2B^2$ and $\vec E\cdot\vec B$ are the same in every frame. For a light wave both are zero ($E=cB$: 300 V/m goes with 1.001 μT). If $E<cB$ and the fields are perpendicular, a frame moving at $v=E/B$ sees no electric field at all: for 600 V/m and 10 μT, $v\approx0.200c$.`,
    terms: [
      ['Four-current', 'J^μ = (cρ, J), with ∂_μJ^μ = 0 expressing charge conservation.'],
      ['Four-potential', 'A^μ = (φ/c, A).'],
      ['Field tensor', 'F^{μν} = ∂^μA^ν − ∂^νA^μ, holding E/c and B.'],
      ['Field invariants', 'E² − c²B² and E·B, the same in every inertial frame.'],
      ['Covariant form', 'An equation written so that both sides transform the same way under Lorentz transformations.'],
    ],
    math: [
      [r`\partial_\mu F^{\mu\nu}=\mu_0J^\nu`, 'Gauss’s and Ampère–Maxwell laws in one equation.'],
      [r`\vec E'_\perp=\gamma(\vec E+\vec v\times\vec B)_\perp`, 'Transverse electric field in a moving frame.'],
    ],
    example: {
      title: 'A magnetic field from nowhere',
      q: r`In frame S there is only $E_y=1000$ V/m. What fields does a frame moving at $0.6c$ along $x$ measure?`,
      a: r`$\gamma=1.25$: $E'_y=1250$ V/m and $B'_z=-\gamma vE_y/c^2=-1.25\times0.6\times1000/2.998\times10^8\approx-2.50$ μT.`,
    },
    pitfall: ['“Electric and magnetic fields are separate things that each observer agrees on.”', 'They are parts of one tensor; how much is electric and how much magnetic depends on the frame.'],
    extension: ['The current-carrying wire', 'A neutral wire with a current exerts only a magnetic force on a moving charge; in the charge’s frame, length contraction makes the wire charged and the force is electric.'],
    checks: [
      { p: 'Frame S has only E_y = 1000 V/m. What is E′_y, in V/m, in a frame moving at 0.6c along x? One decimal.', hint: r`$E'_y=\gamma E_y$.`, num: 1250.0, tol: 0.1, why: '1.25 × 1000 = 1250.0 V/m.' },
      { p: 'In the same boost, what is the magnitude of B′_z in μT? Three decimals.', hint: r`$|B'_z|=\gamma vE_y/c^2$.`, num: 2.502, tol: 0.001, why: '1.25 × 0.6 × 1000 / 2.998 × 10⁸ ≈ 2.502 × 10⁻⁶ T.' },
    ],
    qs: [
      nq('application', 'A region has E = 600 V/m and B = 1.0 μT. What is the invariant E² − c²B², in units of 10⁵ V²/m²? Two decimals.', 2.7, 0.01, r`$360000-(299.8)^2\approx2.70\times10^5$.`, 'Field invariants'),
      nq('application', 'Perpendicular fields E = 600 V/m and B = 10 μT. A frame moving at v = E/B sees no electric field. What is v/c? Three decimals.', 0.2, 0.001, r`$6\times10^7/2.998\times10^8\approx0.200$.`, 'Field invariants'),
      nq('application', 'A light wave has E = 300 V/m. What is its magnetic field in μT? Three decimals.', 1.001, 0.001, r`$B=E/c\approx1.001$ μT.`, 'Field invariants'),
      mc('concept', 'Why do E and B together form one antisymmetric tensor rather than two separate vectors?', [
        ['Because a boost mixes them, as only parts of one tensor can', 'Correct.'],
        ['Because they always have equal magnitudes', 'Only in light waves is E = cB.'],
        ['Because magnetic monopoles exist', 'None have been found.'],
        ['Because they are both zero in vacuum', 'They need not be.'],
      ], 'The six components of F^{μν} transform into each other.', 'Field tensor'),
      mc('transfer', 'A charge moves parallel to a neutral current-carrying wire and feels a magnetic force. What does an observer moving with the charge say?', [
        ['The wire is charged in that frame and the force is electric', 'Correct.'],
        ['There is no force in that frame', 'All frames agree that the charge is pushed.'],
        ['The force is still purely magnetic', 'A charge at rest feels no magnetic force.'],
        ['The wire carries no current in that frame', 'The current changes but does not vanish.'],
      ], 'Length contraction changes the charge densities of the moving carriers and ions differently.', 'Covariant form'),
      mc('interpretation', 'In one frame E·B = 0 and E < cB. What does this tell you?', [
        ['Some frame sees a purely magnetic field', 'Correct.'],
        ['Every frame sees a purely magnetic field', 'Most frames see some E.'],
        ['The fields form a light wave', 'A wave also needs E = cB.'],
        ['Some frame sees a purely electric field', 'That needs E > cB.'],
      ], 'Both invariants fix which pure field can be reached.', 'Field invariants'),
    ],
  },
];

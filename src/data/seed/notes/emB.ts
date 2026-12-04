import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Electromagnetism Units 3–4: the electric potential and magnetic fields.
 * Constants: k = 8.99 × 10⁹, ε₀ = 8.85 × 10⁻¹² F/m, μ₀ = 4π × 10⁻⁷ T·m/A,
 * e = 1.6 × 10⁻¹⁹ C, mₑ = 9.11 × 10⁻³¹ kg, mₚ = 1.673 × 10⁻²⁷ kg.
 */
export const emB: NoteSpec[] = [
  {
    id: 'em-u3-3-1',
    title: 'Potential and Work',
    core: r`Because the electrostatic field is **conservative** ($\nabla\times\mathbf E=0$), the work it does on a charge depends only on the endpoints. This lets us define the **potential**
$$V(\mathbf b)-V(\mathbf a)=-\int_{\mathbf a}^{\mathbf b}\mathbf E\cdot d\mathbf l,\qquad \mathbf E=-\nabla V .$$
The field points downhill in potential.

**A point charge.** With $V(\infty)=0$, $V=kQ/r$. For 2 nC at 0.1 m, $V\approx179.8$ V.

**Work and energy.** Bringing charge $q$ from infinity to a point at potential $V$ takes work $W=qV$, stored as potential energy $U=qV$. For 1 nC at 179.8 V that is about 0.18 μJ.

**Accelerating charges.** A charge falling through a potential difference $\Delta V$ gains kinetic energy $|q\Delta V|$. An electron through 100 V gets 100 eV $=1.6\times10^{-17}$ J and a speed $\sqrt{2K/m}\approx5.93\times10^6$ m/s.

**Field from potential.** If $V=3x^2$ volts (x in metres), then $E_x=-dV/dx=-6x$, which is $-12$ V/m at $x=2$.

**Uniform field.** $\Delta V=-Ed$ along the field: 200 V/m across 5 cm is a 10 V drop.`,
    terms: [
      ['Electric potential', 'Potential energy per unit charge, V = U/q.'],
      ['Conservative field', 'A field whose line integrals depend only on endpoints.'],
      ['Equipotential', 'A surface of constant V, perpendicular to E.'],
      ['Electronvolt', 'The energy gained by charge e through 1 V: 1.6 × 10⁻¹⁹ J.'],
      ['Gradient', '∇V, pointing up the steepest rise of V.'],
    ],
    math: [
      [r`\mathbf E=-\nabla V`, 'Field from potential.'],
      [r`V=\frac{kQ}{r}`, 'Potential of a point charge.'],
    ],
    example: {
      title: 'An electron gun',
      q: r`An electron starts at rest and is accelerated through 100 V. How fast does it go?`,
      a: r`$K=e\times100=1.6\times10^{-17}$ J, so $v=\sqrt{2K/m_e}=\sqrt{3.51\times10^{13}}\approx5.93\times10^6$ m/s.`,
    },
    pitfall: ['“Where V is zero, E is zero.”', 'E depends on how V changes: midway between +q and −q, V = 0 but E is large.'],
    extension: ['Why a scalar helps', 'Potentials add as numbers, not vectors, so V of a distribution is one scalar integral; E then follows by differentiation.'],
    checks: [
      { p: 'What is the potential 0.1 m from a 2 nC charge, in volts? One decimal.', hint: r`$V=kQ/r$.`, num: 179.8, tol: 0.1, why: '8.99 × 10⁹ × 2 × 10⁻⁹ / 0.1 = 179.8 V.' },
      { p: 'How much work, in μJ, brings a 1 nC charge from infinity to that point? Three decimals.', hint: r`$W=qV$.`, num: 0.18, tol: 0.001, why: '10⁻⁹ × 179.8 = 1.798 × 10⁻⁷ J.' },
    ],
    qs: [
      nq('application', 'An electron is accelerated from rest through 100 V. What is its speed, in 10⁶ m/s? Two decimals.', 5.93, 0.01, r`$\sqrt{2\times1.6\times10^{-17}/9.11\times10^{-31}}\approx5.93\times10^6$.`, 'Energy and potential'),
      nq('application', 'V = 3x² volts (x in metres). What is Eₓ at x = 2 m, in V/m?', -12, 0, r`$E_x=-6x=-12$.`, 'Field from potential'),
      nq('application', 'In a uniform 200 V/m field, what is the potential difference across 0.05 m along the field, in volts?', 10, 0, r`$Ed=10$ V.`, 'Uniform field'),
      mc('concept', 'Why can the electrostatic field be described by a scalar potential?', [
        ['It is conservative: its curl is zero, so work is path-independent', 'Correct.'],
        ['It is uniform', 'It need not be.'],
        ['Charges are scalars', 'That is not the reason.'],
        ['Its divergence is zero', 'Divergence is ρ/ε₀, not zero.'],
      ], 'Path-independence defines V.', 'Conservative fields'),
      mc('transfer', 'A proton moves from a point at 50 V to one at 20 V. What happens to its kinetic energy?', [
        ['It rises by 30 eV', 'Correct.'],
        ['It falls by 30 eV', 'A positive charge gains energy moving to lower V.'],
        ['It stays the same', 'The field does work.'],
        ['It rises by 70 eV', 'The difference is 30 V.'],
      ], 'ΔK = −qΔV = e × 30 V.', 'Energy conservation'),
      mc('interpretation', 'Equipotential lines crowd together in one region of a map. What does that show?', [
        ['The field is strong there', 'Correct.'],
        ['The potential is high there', 'Spacing shows the gradient, not the value.'],
        ['There is no field', 'Crowding means a steep gradient.'],
        ['The charge is negative there', 'Spacing does not show sign.'],
      ], '|E| = |∇V|: close spacing, steep slope.', 'Reading equipotentials'),
    ],
  },
  {
    id: 'em-u3-3-2',
    title: 'Poisson and Laplace Equations',
    core: r`Combining $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ with $\mathbf E=-\nabla V$ gives **Poisson’s equation**
$$\nabla^2V=-\frac{\rho}{\varepsilon_0},$$
and, where there is no charge, **Laplace’s equation** $\nabla^2V=0$. Given $V$ on the boundary of a region, the solution inside is **unique**.

**One dimension.** Between plates at $V=0$ ($x=0$) and $V=100$ V ($x=0.02$ m), $V''=0$ makes $V$ linear: $V=5000x$. At $x=0.005$ m, $V=25$ V, and $E=5000$ V/m.

**The averaging property.** A solution of Laplace’s equation equals the average of its values around any circle (or sphere) about a point. So it has no local maxima or minima inside the region: a charge cannot be held in stable equilibrium by electrostatic forces alone (Earnshaw’s theorem).

**Relaxation.** On a grid, Laplace’s equation says each interior value is the average of its four neighbours. Replacing every value by that average, again and again, converges to the solution. Neighbours of 10, 20, 30 and 40 give 25.

**Poisson examples.** $V=x^2+y^2+z^2$ has $\nabla^2V=6$, so it describes uniform negative charge. $V=-50x^2$ V gives $\nabla^2V=-100$ V/m², so $\rho=100\varepsilon_0\approx0.885$ nC/m³.`,
    terms: [
      ['Poisson’s equation', '∇²V = −ρ/ε₀.'],
      ['Laplace’s equation', '∇²V = 0 in a charge-free region.'],
      ['Harmonic function', 'A solution of Laplace’s equation.'],
      ['Uniqueness theorem', 'Boundary values determine the solution inside.'],
      ['Relaxation', 'Iteratively replacing grid values by neighbour averages.'],
    ],
    math: [
      [r`\nabla^2V=-\frac{\rho}{\varepsilon_0}`, 'Poisson’s equation.'],
      [r`V_{i,j}=\tfrac14\left(V_{i+1,j}+V_{i-1,j}+V_{i,j+1}+V_{i,j-1}\right)`, 'Laplace’s equation on a square grid.'],
    ],
    example: {
      title: 'Between two plates',
      q: r`Plates at $x=0$ (0 V) and $x=2$ cm (100 V), no charge between. Find $V(0.5\ \text{cm})$ and $E$.`,
      a: r`$V''=0$, so $V$ is linear: $V=5000x$, giving 25 V and $|E|=5000$ V/m.`,
    },
    pitfall: ['“A charge can be trapped at a potential minimum in empty space.”', 'Harmonic functions have no interior minima (Earnshaw’s theorem).'],
    extension: ['Separation of variables', 'In rectangles, cylinders and spheres, Laplace’s equation splits into ordinary differential equations whose solutions are sines, Bessel functions or Legendre polynomials.'],
    checks: [
      { p: 'Plates at x = 0 (0 V) and x = 0.02 m (100 V), no charge between. What is V at x = 0.005 m, in volts?', hint: 'V is linear between the plates.', num: 25, tol: 0, why: '100 × 0.005/0.02 = 25 V.' },
      { p: 'What is the field magnitude between those plates, in V/m?', hint: r`$|E|=\Delta V/d$.`, num: 5000, tol: 0, why: '100/0.02 = 5000 V/m.' },
    ],
    qs: [
      nq('application', 'A grid point’s four neighbours hold 10, 20, 30 and 40 V. What value does one relaxation step give it?', 25, 0, 'Their average.', 'Relaxation'),
      nq('application', 'What is ∇²V for V = x² + y² + z²?', 6, 0, '2 + 2 + 2.', 'Laplacian'),
      nq('application', 'V = −50x² volts (x in metres). What charge density does it imply, in nC/m³? Three decimals.', 0.885, 0.001, r`$\rho=-\varepsilon_0\nabla^2V=100\varepsilon_0=8.85\times10^{-10}$ C/m³.`, 'Poisson’s equation'),
      mc('concept', 'Why does a solution of Laplace’s equation have no maximum inside its region?', [
        ['Its value at each point is the average of its neighbours', 'Correct.'],
        ['It is always linear', 'Only in one dimension.'],
        ['It is zero everywhere', 'Only with zero boundary values.'],
        ['The field is zero inside', 'It need not be.'],
      ], 'An average cannot exceed every value it averages.', 'Mean-value property'),
      mc('transfer', 'Two different methods give potentials in a charge-free box with the same boundary values. What follows?', [
        ['They are the same solution', 'Correct.'],
        ['At least one is wrong', 'Both may be right.'],
        ['They differ by a constant', 'Matching boundaries fix the constant.'],
        ['Nothing can be said', 'Uniqueness settles it.'],
      ], 'The uniqueness theorem.', 'Uniqueness'),
      mc('interpretation', 'After many relaxation sweeps the grid values stop changing. What does that indicate?', [
        ['The grid satisfies the discrete Laplace equation', 'Correct.'],
        ['The field is zero', 'Values can be unequal.'],
        ['The method failed', 'Convergence is success.'],
        ['There is charge inside', 'The averaging rule assumes none.'],
      ], 'A fixed point of averaging is a discrete harmonic function.', 'Convergence'),
    ],
  },
  {
    id: 'em-u3-3-3',
    title: 'Conductors and Boundary Conditions',
    core: r`In electrostatic equilibrium a **conductor** has:
- $\mathbf E=0$ inside (otherwise its free charges would move);
- no net charge inside: any excess sits on the surface;
- a constant potential throughout;
- a field just outside that is normal to the surface, with $E=\sigma/\varepsilon_0$.

**Boundary conditions.** Across any surface charge $\sigma$, the normal component of $\mathbf E$ jumps by $\sigma/\varepsilon_0$ and the tangential component is continuous. For a conductor the inside field is zero, giving the rules above. With $\sigma=2\ \mu$C/m², $E\approx226$ kN/C just outside.

**Capacitance.** Two conductors carrying $\pm Q$ at potential difference $V$ have $C=Q/V$, fixed by geometry alone.
- Parallel plates: $C=\varepsilon_0A/d$. For $A=0.01$ m², $d=1$ mm: 88.5 pF; at 10 V it holds 0.885 nC.
- An isolated sphere: $C=4\pi\varepsilon_0R$, about 11.1 pF for $R=0.1$ m.

**Energy.** A capacitor stores $U=\tfrac12CV^2=\tfrac12QV$, which can be seen as energy density $\tfrac12\varepsilon_0E^2$ in its field. 88.5 pF at 20 V stores 17.7 nJ.

**Method of images.** A point charge $q$ at height $d$ above a grounded plane produces the same field above the plane as $q$ together with $-q$ at depth $d$: the image charge enforces $V=0$ on the plane.`,
    terms: [
      ['Conductor', 'A material with free charges that move until E = 0 inside.'],
      ['Surface charge', 'Excess charge on a conductor’s surface, density σ.'],
      ['Capacitance', 'C = Q/V for two conductors with ±Q.'],
      ['Boundary condition', 'A rule linking fields on either side of a surface.'],
      ['Image charge', 'A fictitious charge that reproduces a boundary condition.'],
    ],
    math: [
      [r`E_\perp^{\text{above}}-E_\perp^{\text{below}}=\frac{\sigma}{\varepsilon_0}`, 'Jump in the normal field.'],
      [r`C=\frac{\varepsilon_0A}{d},\qquad U=\tfrac12CV^2`, 'Parallel-plate capacitor and its energy.'],
    ],
    example: {
      title: 'A small capacitor',
      q: r`Plates of 0.01 m² are 1 mm apart. Find $C$, and the charge at 10 V.`,
      a: r`$C=8.85\times10^{-12}\times0.01/0.001=88.5$ pF; $Q=CV=0.885$ nC.`,
    },
    pitfall: ['“Capacitance depends on how much charge is stored.”', 'C is fixed by geometry; Q and V rise together.'],
    extension: ['Faraday cage', 'A closed conducting shell shields its interior from outside static fields, because the inside of a conductor-bounded cavity with no charge has E = 0.'],
    checks: [
      { p: 'Plates of 0.01 m² are 1 mm apart. What is the capacitance, in pF? One decimal.', hint: r`$C=\varepsilon_0A/d$.`, num: 88.5, tol: 0.1, why: '8.85 × 10⁻¹² × 0.01/0.001 = 8.85 × 10⁻¹¹ F.' },
      { p: 'What charge does it hold at 10 V, in nC? Three decimals.', hint: r`$Q=CV$.`, num: 0.885, tol: 0.001, why: '8.85 × 10⁻¹¹ × 10 = 8.85 × 10⁻¹⁰ C.' },
    ],
    qs: [
      nq('application', 'A conductor’s surface charge is 2 μC/m². What is the field just outside, in kN/C? Two decimals.', 225.99, 0.05, r`$\sigma/\varepsilon_0\approx225\,989$ N/C.`, 'Field at a conductor'),
      nq('application', 'What is the capacitance of an isolated sphere of radius 0.1 m, in pF? Two decimals.', 11.12, 0.01, r`$4\pi\varepsilon_0R\approx1.112\times10^{-11}$ F.`, 'Capacitance of a sphere'),
      nq('application', 'How much energy does an 88.5 pF capacitor store at 20 V, in nJ? One decimal.', 17.7, 0.05, r`$\tfrac12CV^2=\tfrac12\times88.5\times10^{-12}\times400$.`, 'Stored energy'),
      mc('concept', 'Why is the field inside a conductor zero in equilibrium?', [
        ['Any field would move the free charges until it was cancelled', 'Correct.'],
        ['Conductors contain no charges', 'They contain many free charges.'],
        ['Fields cannot enter metal', 'Changing fields can; static ones are cancelled.'],
        ['The surface charge is zero', 'It is generally not.'],
      ], 'Equilibrium means no force on free charges.', 'Conductors in equilibrium'),
      mc('transfer', 'The plate separation of an isolated, charged capacitor is doubled. What happens to its voltage?', [
        ['It doubles, because C halves while Q stays fixed', 'Correct.'],
        ['It halves', 'C halves, so V = Q/C doubles.'],
        ['It stays the same', 'Only if connected to a battery.'],
        ['It quadruples', 'V is proportional to d.'],
      ], 'Isolated: Q fixed, V = Q/C.', 'Capacitors'),
      mc('interpretation', 'Field lines meet a metal surface at a slant in a simulation. What does that show?', [
        ['The simulation has not reached equilibrium or has an error', 'Correct.'],
        ['The metal is charged', 'Charged metal still has normal field lines.'],
        ['The field is strong', 'Strength does not change the angle.'],
        ['The surface is curved', 'Lines are normal on curved surfaces too.'],
      ], 'A tangential field would move surface charge.', 'Boundary conditions'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'em-u4-4-1',
    title: 'Lorentz Force',
    core: r`A charge $q$ moving with velocity $\mathbf v$ feels the **Lorentz force**
$$\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B).$$
The magnetic part is perpendicular to $\mathbf v$, so it does **no work**: it bends paths but never changes speed.

**Circular motion.** With $\mathbf v\perp\mathbf B$ in a uniform field, $qvB=mv^2/r$ gives
$$r=\frac{mv}{qB},\qquad f_c=\frac{qB}{2\pi m}.$$
The **cyclotron frequency** does not depend on speed. A proton at $10^6$ m/s in 0.5 T feels $8\times10^{-14}$ N and circles with radius 20.9 mm; an electron in 0.01 T circles at about 280 MHz.

**Velocity selector.** Crossed $\mathbf E$ and $\mathbf B$ cancel for one speed, $v=E/B$: $10^4$ V/m and 0.02 T pass $5\times10^5$ m/s undeflected.

**Force on a current.** Summing over the moving charges in a wire gives $\mathbf F=I\mathbf L\times\mathbf B$. A 0.5 m wire with 2 A across 0.3 T feels 0.3 N.

**Helices.** A velocity component along $\mathbf B$ is unaffected, so general motion is a helix around the field lines.`,
    terms: [
      ['Lorentz force', 'F = q(E + v × B).'],
      ['Cyclotron frequency', 'f = qB/(2πm), independent of speed.'],
      ['Larmor radius', 'r = mv/(qB), the radius of circular motion in B.'],
      ['Velocity selector', 'Crossed E and B that pass only v = E/B.'],
      ['Right-hand rule', 'The direction of v × B.'],
    ],
    math: [
      [r`\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)`, 'The Lorentz force.'],
      [r`r=\frac{mv}{qB}`, 'Radius of the circular orbit.'],
    ],
    example: {
      title: 'A proton in a magnet',
      q: r`A proton moves at $10^6$ m/s perpendicular to a 0.5 T field. Find the force and the radius.`,
      a: r`$F=evB=8\times10^{-14}$ N; $r=m_pv/(eB)=1.673\times10^{-21}/8\times10^{-20}\approx20.9$ mm.`,
    },
    pitfall: ['“A magnetic field speeds charges up.”', 'v × B is perpendicular to v, so the magnetic force does no work.'],
    extension: ['Mass spectrometers', 'Ions of equal speed and charge circle with radii proportional to their masses, so the radius sorts them by mass.'],
    checks: [
      { p: 'A proton moves at 10⁶ m/s perpendicular to 0.5 T. What is the force, in units of 10⁻¹⁴ N?', hint: r`$F=qvB$.`, num: 8, tol: 0, why: '1.6 × 10⁻¹⁹ × 10⁶ × 0.5 = 8 × 10⁻¹⁴ N.' },
      { p: 'What is the radius of its orbit, in mm? Two decimals.', hint: r`$r=mv/(qB)$.`, num: 20.91, tol: 0.02, why: '1.673 × 10⁻²¹/8 × 10⁻²⁰ = 0.02091 m.' },
    ],
    qs: [
      nq('application', 'What is the cyclotron frequency of an electron in 0.01 T, in MHz? One decimal.', 279.5, 0.5, r`$eB/(2\pi m_e)\approx2.795\times10^8$ Hz.`, 'Cyclotron frequency'),
      nq('application', 'Crossed fields of 10⁴ V/m and 0.02 T: what speed passes undeflected, in 10⁵ m/s?', 5, 0, r`$v=E/B=5\times10^5$.`, 'Velocity selector'),
      nq('application', 'A 0.5 m wire carrying 2 A is perpendicular to 0.3 T. What is the force on it, in newtons?', 0.3, 0, r`$ILB=0.3$ N.`, 'Force on a current'),
      mc('concept', 'Why does a uniform magnetic field not change a charge’s speed?', [
        ['The force is always perpendicular to the velocity, so it does no work', 'Correct.'],
        ['The force is zero', 'It is qvB for perpendicular motion.'],
        ['The charge is too heavy', 'Mass does not matter.'],
        ['The field is uniform', 'Non-uniform B does no work either.'],
      ], 'Work needs a force component along the motion.', 'Magnetic force and work'),
      mc('transfer', 'A particle’s speed doubles in the same field. What happens to its cyclotron period?', [
        ['Nothing: the radius doubles and the period stays the same', 'Correct.'],
        ['It halves', 'The longer path cancels the higher speed.'],
        ['It doubles', 'Period is 2πm/(qB).'],
        ['It quadruples', 'Period is independent of speed.'],
      ], 'r ∝ v, so 2πr/v is constant.', 'Cyclotron frequency'),
      mc('interpretation', 'Two ions with the same charge and speed curve with radii in the ratio 2 : 1. What does that tell you?', [
        ['Their masses are in the ratio 2 : 1', 'Correct.'],
        ['Their charges differ', 'The charges are equal.'],
        ['The field is twice as strong for one', 'Same field.'],
        ['Their speeds differ', 'Speeds are equal.'],
      ], 'r = mv/(qB) ∝ m.', 'Mass spectrometry'),
    ],
  },
  {
    id: 'em-u4-4-2',
    title: 'Biot–Savart Law',
    core: r`A steady current element $I\,d\mathbf l$ produces a magnetic field
$$d\mathbf B=\frac{\mu_0}{4\pi}\frac{I\,d\mathbf l\times\hat{\mathbf r}}{r^2},\qquad \mu_0=4\pi\times10^{-7}\ \text{T}\,\text{m/A}.$$
Like Coulomb’s law it is inverse-square, but the field is **perpendicular** to both the current and the line to the field point.

**A long straight wire.** Integrating along the wire gives
$$B=\frac{\mu_0I}{2\pi r},$$
circling the wire by the right-hand rule. 10 A gives 100 μT at 2 cm.

**A circular loop at its centre.** Every element is at distance $R$ and perpendicular to $\hat{\mathbf r}$: $B=\mu_0I/(2R)$. With 2 A and $R=5$ cm, about 25.1 μT. On the axis,
$$B_z=\frac{\mu_0IR^2}{2(R^2+z^2)^{3/2}},$$
so at $z=R$ it is $1/2^{3/2}\approx0.354$ of the centre value.

**A finite straight segment** gives $B=\frac{\mu_0I}{4\pi d}(\sin\theta_2-\sin\theta_1)$. Four sides of a square of side $a$ give $2\sqrt2\,\mu_0I/(\pi a)$ at the centre: 11.3 μT for 1 A and 10 cm.

**Force between wires.** Parallel currents attract with force per length $\mu_0I_1I_2/(2\pi d)$: $2\times10^{-7}$ N/m for 1 A, 1 m apart, the old definition of the ampere.`,
    terms: [
      ['Biot–Savart law', 'The field of a current element, dB = (μ₀/4π) I dl × r̂ / r².'],
      ['Permeability of free space', 'μ₀ = 4π × 10⁻⁷ T·m/A.'],
      ['Right-hand rule', 'Thumb along I, fingers curl along B.'],
      ['Magnetic dipole', 'A small current loop; far away its field falls as 1/r³.'],
      ['Tesla', 'The SI unit of magnetic field.'],
    ],
    math: [
      [r`B_{\text{wire}}=\frac{\mu_0I}{2\pi r}`, 'Long straight wire.'],
      [r`B_{\text{loop}}=\frac{\mu_0I}{2R}`, 'Centre of a circular loop.'],
    ],
    example: {
      title: 'A square loop',
      q: r`A square loop of side 0.1 m carries 1 A. What is the field at its centre?`,
      a: r`Each side gives $\frac{\mu_0I}{4\pi(a/2)}\cdot2\sin45^\circ$; four sides give $2\sqrt2\,\mu_0I/(\pi a)\approx1.13\times10^{-5}$ T.`,
    },
    pitfall: ['“The magnetic field points along the current.”', 'dl × r̂ is perpendicular to the current; field lines circle a wire.'],
    extension: ['Helmholtz coils', 'Two coaxial loops a radius apart give an unusually uniform field between them, because the second derivative of B on the axis cancels.'],
    checks: [
      { p: 'A circular loop of radius 0.05 m carries 2 A. What is the field at its centre, in μT? Two decimals.', hint: r`$B=\mu_0I/(2R)$.`, num: 25.13, tol: 0.01, why: '4π × 10⁻⁷ × 2/0.1 ≈ 2.513 × 10⁻⁵ T.' },
      { p: 'What is the field 0.02 m from a long wire carrying 10 A, in μT?', hint: r`$B=\mu_0I/(2\pi r)$.`, num: 100, tol: 0, why: '2 × 10⁻⁷ × 10/0.02 = 10⁻⁴ T.' },
    ],
    qs: [
      nq('application', 'On the axis of a loop at distance z = R, what fraction of the centre field remains? Three decimals.', 0.354, 0.001, r`$1/2^{3/2}\approx0.354$.`, 'Field on the axis'),
      nq('application', 'A square loop of side 0.1 m carries 1 A. What is the field at the centre, in μT? Two decimals.', 11.31, 0.01, r`$2\sqrt2\mu_0I/(\pi a)\approx11.31\ \mu$T.`, 'Finite segments'),
      nq('application', 'Two long parallel wires 1 m apart carry 1 A each. What is the force per metre, in 10⁻⁷ N/m?', 2, 0, r`$\mu_0I^2/(2\pi d)=2\times10^{-7}$.`, 'Force between wires'),
      mc('concept', 'Why does the field of a long wire fall as 1/r rather than 1/r²?', [
        ['The wire is infinitely long, so contributions from distant elements add up', 'Correct.'],
        ['Magnetic fields are not inverse-square', 'Each element’s field is inverse-square.'],
        ['The current spreads out', 'It stays in the wire.'],
        ['Because of the right-hand rule', 'That fixes direction, not strength.'],
      ], 'Integrating an inverse-square law along a line gives 1/r.', 'Geometry of fields'),
      mc('transfer', 'Two parallel wires carry currents in opposite directions. What do they do?', [
        ['Repel', 'Correct.'],
        ['Attract', 'That is for parallel currents.'],
        ['Feel no force', 'Each sits in the other’s field.'],
        ['Twist', 'The forces are along the line between them.'],
      ], 'Opposite currents repel.', 'Forces between currents'),
      mc('interpretation', 'Far from a small current loop, a field probe finds B falling as 1/r³. What does that tell you?', [
        ['The loop acts as a magnetic dipole', 'Correct.'],
        ['It carries a net magnetic charge', 'No magnetic monopoles: that would be 1/r².'],
        ['The current is changing', 'This is a static field law.'],
        ['The probe is broken', 'Dipoles fall as 1/r³.'],
      ], 'A small loop is a dipole.', 'Dipole fields'),
    ],
  },
  {
    id: 'em-u4-4-3',
    title: 'Ampère’s Law',
    core: r`For any closed loop $C$,
$$\oint_C\mathbf B\cdot d\mathbf l=\mu_0I_{\text{enc}},$$
where $I_{\text{enc}}$ is the net current through any surface bounded by $C$. In differential form, by Stokes’s theorem, $\nabla\times\mathbf B=\mu_0\mathbf J$. Like Gauss’s law, it always holds but finds $\mathbf B$ only with symmetry.

**A long wire** (circle of radius $r$): $B\cdot2\pi r=\mu_0I$, the Biot–Savart result in one line.

**Inside a thick wire** with uniform current: $I_{\text{enc}}=Ir^2/R^2$, so $B=\mu_0Ir/(2\pi R^2)$. For 5 A in radius 1 cm, $B=50\ \mu$T at 5 mm.

**A long solenoid** with $n$ turns per metre (rectangular loop, one side inside): $B=\mu_0nI$ inside and almost zero outside. 1000 turns/m with 2 A gives 2.51 mT.

**A toroid** of $N$ turns (circle of radius $r$ inside the core): $B=\mu_0NI/(2\pi r)$: 500 turns, 1 A, $r=0.1$ m gives 1 mT.

**A coaxial cable** with equal and opposite currents: a loop outside encloses zero net current, so $B=0$ outside.

**Signs.** Currents through the loop in the right-hand sense count positive: loops around 3 A one way and 1 A the other give $\mu_0\times2$ A $\approx2.51\ \mu$T·m.`,
    terms: [
      ['Ampère’s law', 'The circulation of B equals μ₀ times the enclosed current.'],
      ['Amperian loop', 'A closed path chosen to exploit symmetry.'],
      ['Current density J', 'Current per unit area.'],
      ['Solenoid', 'A long helical coil with a nearly uniform field inside.'],
      ['Toroid', 'A coil wound on a ring, with field confined to its core.'],
    ],
    math: [
      [r`\oint\mathbf B\cdot d\mathbf l=\mu_0I_{\text{enc}}`, 'Ampère’s law.'],
      [r`B_{\text{solenoid}}=\mu_0nI`, 'Inside a long solenoid.'],
    ],
    example: {
      title: 'Inside a thick wire',
      q: r`A wire of radius 1 cm carries 5 A spread evenly. What is $B$ at 5 mm from the axis?`,
      a: r`$I_{\text{enc}}=5/4$ A, so $B=\mu_0I_{\text{enc}}/(2\pi r)=2\times10^{-7}\times1.25/0.005=50\ \mu$T.`,
    },
    pitfall: ['“Ampère’s law says B is zero wherever no current is enclosed.”', 'Only the circulation is zero; B itself can be nonzero on the loop.'],
    extension: ['Curl', '∇ × B = μ₀J: magnetic field lines circulate around currents, as electric field lines diverge from charges.'],
    checks: [
      { p: 'A long solenoid has 1000 turns per metre and carries 2 A. What is B inside, in mT? Three decimals.', hint: r`$B=\mu_0nI$.`, num: 2.513, tol: 0.001, why: '4π × 10⁻⁷ × 1000 × 2 ≈ 2.513 × 10⁻³ T.' },
      { p: 'A loop encloses 3 A in one direction and 1 A in the other. What is ∮B·dl, in μT·m? Three decimals.', hint: 'Net enclosed current.', num: 2.513, tol: 0.001, why: 'μ₀ × 2 A ≈ 2.513 × 10⁻⁶ T·m.' },
    ],
    qs: [
      nq('application', 'A toroid has 500 turns, 1 A, and is probed at r = 0.1 m inside its core. What is B, in mT?', 1, 0, r`$\mu_0NI/(2\pi r)=10^{-3}$ T.`, 'Toroid'),
      nq('application', 'A wire of radius 1 cm carries 5 A uniformly. What is B 5 mm from the axis, in μT?', 50, 0, r`$\mu_0Ir/(2\pi R^2)=5\times10^{-5}$ T.`, 'Inside a wire'),
      nq('application', 'A coaxial cable carries equal and opposite currents. What is B outside it?', 0, 0, 'The enclosed current is zero.', 'Coaxial cable'),
      mc('concept', 'Why is the field outside an ideal long solenoid nearly zero?', [
        ['A rectangular loop outside encloses no net current, and the field must vanish far away', 'Correct.'],
        ['The wires block the field', 'Fields pass through wires.'],
        ['The current is too small', 'Even large currents give no outside field.'],
        ['The turns cancel inside', 'They add inside.'],
      ], 'Ampère’s law with a loop wholly outside.', 'Solenoids'),
      mc('transfer', 'Doubling both the turns per metre and the current of a solenoid changes the field by what factor?', [
        ['4', 'Correct.'],
        ['2', 'Both factors multiply.'],
        ['1', 'B = μ₀nI.'],
        ['8', 'Only two factors double.'],
      ], 'B ∝ nI.', 'Solenoids'),
      mc('interpretation', 'Measured ∮B·dl around a loop is zero, yet a probe shows B ≠ 0 on it. What follows?', [
        ['The net enclosed current is zero; B comes from currents outside or cancels on average', 'Correct.'],
        ['The probe is wrong', 'Both can be true.'],
        ['There is no current anywhere', 'Outside currents still make B.'],
        ['Ampère’s law fails', 'It holds.'],
      ], 'Circulation, not B, is fixed by enclosed current.', 'Reading Ampère’s law'),
    ],
  },
  {
    id: 'em-u4-4-4',
    title: 'Vector Potential',
    core: r`Because $\nabla\cdot\mathbf B=0$ (there are no magnetic charges), $\mathbf B$ can always be written as the curl of a **vector potential**:
$$\mathbf B=\nabla\times\mathbf A .$$
$\mathbf A$ is not unique: adding $\nabla\lambda$ for any function $\lambda$ leaves $\mathbf B$ unchanged (a **gauge** freedom). In the **Coulomb gauge** $\nabla\cdot\mathbf A=0$, Ampère’s law becomes
$$\nabla^2\mathbf A=-\mu_0\mathbf J,$$
three Poisson equations, solved like the electric potential: $\mathbf A=\frac{\mu_0}{4\pi}\int\frac{\mathbf J}{r}\,dV$.

**A uniform field.** $\mathbf A=\tfrac12\mathbf B\times\mathbf r=(-By/2,\,Bx/2,\,0)$ gives curl $(0,0,B)$ and zero divergence. So does $\mathbf A=(0,Bx,0)$, which differs by a gauge term.

**Flux from A.** By Stokes’s theorem the flux through a loop is the circulation of $\mathbf A$: $\Phi=\oint\mathbf A\cdot d\mathbf l$. For $B=0.4$ T and a circle of radius 0.1 m, $A_\phi=Br/2$ and $\Phi=\pi r^2B\approx12.6$ mWb.

**Outside a solenoid.** $\mathbf B=0$ there, but $\mathbf A$ is not: $A_\phi=\Phi/(2\pi r)$, about $15.9\times10^{-3}$ T·m for 0.01 Wb at 0.1 m. In quantum mechanics this $\mathbf A$ has observable effects (the Aharonov–Bohm effect).`,
    terms: [
      ['Vector potential', 'A field A with B = ∇ × A.'],
      ['Gauge freedom', 'A and A + ∇λ give the same B.'],
      ['Coulomb gauge', 'The choice ∇·A = 0.'],
      ['Stokes’s theorem', 'The circulation of A equals the flux of its curl.'],
      ['Magnetic flux', 'Φ = ∫B·dA = ∮A·dl.'],
    ],
    math: [
      [r`\mathbf B=\nabla\times\mathbf A,\qquad \nabla^2\mathbf A=-\mu_0\mathbf J`, 'Vector potential in the Coulomb gauge.'],
      [r`\Phi=\oint\mathbf A\cdot d\mathbf l`, 'Flux as a circulation.'],
    ],
    example: {
      title: 'A potential for a uniform field',
      q: r`Show that $\mathbf A=(-By/2,Bx/2,0)$ gives a uniform field $B\hat{\mathbf z}$.`,
      a: r`$(\nabla\times\mathbf A)_z=\partial_x(Bx/2)-\partial_y(-By/2)=B$, and the other components vanish.`,
    },
    pitfall: ['“Where B = 0, A must be 0.”', 'Outside a solenoid B vanishes but A circulates, carrying the enclosed flux.'],
    extension: ['Why use A?', 'A makes the magnetic Poisson problem look like the electric one, and it is the natural variable in Lagrangian and quantum descriptions of charges in fields.'],
    checks: [
      { p: 'A = (−By/2, Bx/2, 0) with B = 0.4 T. What is the z-component of ∇ × A, in tesla?', hint: r`$\partial_xA_y-\partial_yA_x$.`, num: 0.4, tol: 0, why: 'B/2 + B/2 = B.' },
      { p: 'What is the divergence of that A?', hint: 'Differentiate each component by its own variable.', num: 0, tol: 0, why: '∂ₓ(−By/2) + ∂_y(Bx/2) = 0.' },
    ],
    qs: [
      nq('application', 'With A_φ = Br/2, B = 0.4 T, what is ∮A·dl around a circle of radius 0.1 m, in mWb? Two decimals.', 12.57, 0.01, r`$2\pi r\cdot Br/2=\pi r^2B\approx0.01257$ Wb.`, 'Flux from A'),
      nq('application', 'A = (0, Bx, 0) with B = 2 T. What is the z-component of ∇ × A, in tesla?', 2, 0, r`$\partial_x(Bx)=B$.`, 'Gauge choices'),
      nq('application', 'A solenoid carries flux 0.01 Wb. What is A_φ outside it at r = 0.1 m, in 10⁻³ T·m? Two decimals.', 15.92, 0.01, r`$\Phi/(2\pi r)\approx0.01592$.`, 'A outside a solenoid'),
      mc('concept', 'Why can B always be written as the curl of a vector potential?', [
        ['Its divergence is zero, and divergence-free fields are curls', 'Correct.'],
        ['Its curl is zero', 'That would allow a scalar potential.'],
        ['Currents are steady', 'It holds for changing fields too.'],
        ['Because of gauge freedom', 'Gauge freedom is a consequence, not the reason.'],
      ], 'No magnetic monopoles: ∇·B = 0.', 'Existence of A'),
      mc('transfer', 'Two vector potentials differ by ∇(xy). What can you say about their B fields?', [
        ['They are identical', 'Correct.'],
        ['They differ by a constant', 'The curl of a gradient is zero.'],
        ['They differ by ∇(xy)', 'B changes by ∇×∇(xy) = 0.'],
        ['One is not a valid potential', 'Both are.'],
      ], 'Gauge transformations leave B unchanged.', 'Gauge freedom'),
      mc('interpretation', 'Electrons passing outside a long solenoid, where B = 0, show an interference shift that depends on the solenoid current. What does this suggest?', [
        ['A (through the enclosed flux) has physical effects in quantum mechanics', 'Correct.'],
        ['The solenoid leaks field', 'An ideal solenoid has no outside field.'],
        ['Electrons have magnetic charge', 'They do not.'],
        ['The experiment is impossible', 'It has been done: Aharonov–Bohm.'],
      ], 'The phase depends on ∮A·dl.', 'Aharonov–Bohm effect'),
    ],
  },
];

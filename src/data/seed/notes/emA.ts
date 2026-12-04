import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Electromagnetism Units 1–2: electric fields and Gauss’s law.
 * Constants used throughout: k = 8.99 × 10⁹ N·m²/C², ε₀ = 8.85 × 10⁻¹² F/m,
 * e = 1.6 × 10⁻¹⁹ C.
 */
export const emA: NoteSpec[] = [
  {
    id: 'em-u1-1-1',
    title: 'Coulomb’s Law',
    core: r`Two point charges $q_1$ and $q_2$ a distance $r$ apart push or pull on each other with a force along the line joining them:
$$\mathbf F_{12}=k\frac{q_1q_2}{r^2}\,\hat{\mathbf r}_{12},\qquad k=\frac1{4\pi\varepsilon_0}\approx8.99\times10^9\ \text{N}\,\text{m}^2/\text{C}^2 .$$
Like charges repel and unlike charges attract. The force is an **inverse-square law**: halve the distance and the force grows four times.

**The electric field.** Dividing out a small test charge $q$ gives the field $\mathbf E=\mathbf F/q$, a property of the source charges alone. A point charge $Q$ makes
$$\mathbf E=k\frac{Q}{r^2}\hat{\mathbf r},$$
so 1 nC gives $899$ N/C at 10 cm.

**Superposition.** Fields from several charges add as vectors: $\mathbf E=\sum_i kQ_i\hat{\mathbf r}_i/r_i^2$. This linearity is what makes electrostatics solvable.

**A null point.** With $+4\,\mu$C at the origin and $+1\,\mu$C at $x=0.3$ m, the fields cancel between them where $4/x^2=1/(0.3-x)^2$, that is at $x=0.2$ m: closer to the smaller charge.

**How strong is it?** Between two protons the electric force beats gravity by a factor of about $10^{36}$. Gravity dominates the large scale only because matter is almost perfectly neutral.

Constants: $k=8.99\times10^9$ N·m²/C², $\varepsilon_0=8.85\times10^{-12}$ F/m, $e=1.6\times10^{-19}$ C.`,
    terms: [
      ['Point charge', 'A charge whose size is negligible compared with the distances involved.'],
      ['Coulomb’s law', 'F = kq₁q₂/r², directed along the line between the charges.'],
      ['Electric field', 'Force per unit test charge, E = F/q.'],
      ['Superposition', 'The field of several charges is the vector sum of their separate fields.'],
      ['Inverse-square law', 'A quantity falling as 1/r² with distance.'],
    ],
    math: [
      [r`F=k\frac{|q_1q_2|}{r^2}`, 'Magnitude of the Coulomb force.'],
      [r`\mathbf E(\mathbf r)=\sum_i kQ_i\frac{\mathbf r-\mathbf r_i}{|\mathbf r-\mathbf r_i|^3}`, 'Superposition of point-charge fields.'],
    ],
    example: {
      title: 'Where the field vanishes',
      q: r`$+4\,\mu$C sits at $x=0$ and $+1\,\mu$C at $x=0.3$ m. Where between them is $\mathbf E=0$?`,
      a: r`The fields point in opposite directions between the charges. Setting $4/x^2=1/(0.3-x)^2$ gives $2(0.3-x)=x$, so $x=0.2$ m.`,
    },
    pitfall: ['“The force on the larger charge is larger.”', 'Newton’s third law holds: both charges feel forces of equal size, kq₁q₂/r².'],
    extension: ['Why superposition?', 'Maxwell’s equations are linear in the fields and sources, so solutions add. Nonlinear effects appear only in matter at very strong fields.'],
    checks: [
      { p: 'What is the force between 2 μC and 3 μC charges 0.3 m apart, in newtons? Three decimals.', hint: r`$F=kq_1q_2/r^2$.`, num: 0.599, tol: 0.001, why: '8.99 × 10⁹ × 6 × 10⁻¹² / 0.09 ≈ 0.599 N.' },
      { p: 'If the distance is halved, by what factor does the force grow?', hint: 'Inverse square.', num: 4, tol: 0, why: '(1/½)² = 4.' },
    ],
    qs: [
      nq('application', 'What is the field of a 1 nC point charge 0.1 m away, in N/C?', 899, 1, r`$8.99\times10^9\times10^{-9}/0.01=899$ N/C.`, 'Point-charge field'),
      nq('application', '+4 μC is at x = 0 and +1 μC at x = 0.3 m. At what x between them is the field zero, in metres?', 0.2, 0.001, r`$2(0.3-x)=x$, so $x=0.2$.`, 'Superposition'),
      nq('application', 'What is log₁₀ of the ratio of the electric to the gravitational force between two protons (m = 1.673 × 10⁻²⁷ kg, G = 6.674 × 10⁻¹¹)? Two decimals.', 36.09, 0.01, r`$ke^2/(Gm^2)\approx1.23\times10^{36}$.`, 'Strength of electric forces'),
      mc('concept', 'Why can the field of many charges be found by adding the fields of each?', [
        ['The field equations are linear, so fields superpose', 'Correct.'],
        ['Charges never interact', 'They do; superposition describes how.'],
        ['Only for charges on a line', 'Superposition works in any arrangement.'],
        ['Because the force is attractive', 'Sign does not matter.'],
      ], 'Linearity of electrostatics gives superposition.', 'Superposition'),
      mc('transfer', 'A third charge is placed at the null point between two positive charges. What happens if it is nudged along the line?', [
        ['It feels a force that depends on its sign: a positive charge is pushed back, a negative one pulled away', 'Correct.'],
        ['Nothing, the field is zero everywhere nearby', 'It is zero only at one point.'],
        ['It always flies off to infinity', 'A positive charge is restored along the line.'],
        ['It is attracted to the larger charge whatever its sign', 'Sign decides the direction.'],
      ], 'Away from the null point the nearer charge’s field dominates.', 'Stability at a null point'),
      mc('interpretation', 'Why does gravity, not electricity, hold planets in orbit, though the electric force is 10³⁶ times stronger between protons?', [
        ['Large bodies are almost exactly neutral, so electric forces cancel', 'Correct.'],
        ['The electric force has a short range', 'It is inverse-square, like gravity.'],
        ['Planets have no charges', 'They contain enormous numbers of charges.'],
        ['Gravity is stronger at large distances', 'Both fall as 1/r².'],
      ], 'Charge comes in two signs and cancels; mass does not.', 'Neutrality of matter'),
    ],
  },
  {
    id: 'em-u1-1-2',
    title: 'Field of Continuous Distributions',
    core: r`When charge is spread out, replace the sum by an integral over small pieces $dq$:
$$\mathbf E=k\int\frac{dq}{r^2}\hat{\mathbf r},\qquad dq=\lambda\,dl,\ \sigma\,dA\ \text{or}\ \rho\,dV .$$
Use symmetry first: components that cancel in pairs can be dropped before integrating.

**A ring on its axis.** A ring of radius $R$ with charge $Q$: the sideways components cancel, and every piece is at the same distance $\sqrt{z^2+R^2}$, so
$$E_z=\frac{kQz}{(z^2+R^2)^{3/2}} .$$
It is zero at the centre, largest at $z=R/\sqrt2$, and like a point charge for $z\gg R$.

**A finite rod on its axis.** Charge $Q$ spread evenly along length $L$, at distance $d$ beyond one end: $E=kQ/[d(d+L)]$. For $d\gg L$ this becomes $kQ/d^2$.

**An infinite line.** Line density $\lambda$: $E=2k\lambda/r$, falling only as $1/r$.

**A disc on its axis.** Surface density $\sigma$, radius $R$:
$$E_z=\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right),$$
which tends to the infinite-plane value $\sigma/(2\varepsilon_0)$ as $R\to\infty$.

**Checking limits** is the best test of any such result: far away every finite distribution looks like a point charge.`,
    terms: [
      ['Line charge density λ', 'Charge per unit length.'],
      ['Surface charge density σ', 'Charge per unit area.'],
      ['Volume charge density ρ', 'Charge per unit volume.'],
      ['Charge element dq', 'A small piece of a distribution treated as a point charge.'],
      ['Far-field limit', 'At large distances a finite distribution acts like a point charge.'],
    ],
    math: [
      [r`E_z^{\text{ring}}=\frac{kQz}{(z^2+R^2)^{3/2}}`, 'On the axis of a ring.'],
      [r`E^{\text{line}}=\frac{2k\lambda}{r}=\frac{\lambda}{2\pi\varepsilon_0r}`, 'Infinite straight line.'],
    ],
    example: {
      title: 'A ring of charge',
      q: r`A 10 nC ring has radius 0.1 m. What is its field on the axis 0.1 m from the centre?`,
      a: r`$kQz/(z^2+R^2)^{3/2}=89.9\times0.1/0.02^{3/2}\approx3178$ N/C, along the axis.`,
    },
    pitfall: ['“Add the magnitudes of the pieces’ fields.”', 'Fields are vectors; integrate components, and let symmetry cancel what it can.'],
    extension: ['Numerical integration', 'For shapes without symmetry, sum the fields of many small pieces on a computer; the result converges as the pieces shrink.'],
    checks: [
      { p: 'A 10 nC ring of radius 0.1 m: what is the field on the axis 0.1 m from the centre, in N/C? Nearest whole number.', hint: r`$E=kQz/(z^2+R^2)^{3/2}$.`, num: 3178, tol: 1, why: '8.99 / 0.0028284 ≈ 3178 N/C.' },
      { p: 'At what distance along the axis is the field of a ring of radius 0.1 m largest, in metres? Four decimals.', hint: 'Differentiate z/(z² + R²)^(3/2).', num: 0.0707, tol: 0.0005, why: 'z = R/√2.' },
    ],
    qs: [
      nq('application', 'What is the field 0.05 m from an infinite line with λ = 2 nC/m, in N/C? Nearest whole number.', 719, 1, r`$2k\lambda/r=719$ N/C.`, 'Line charge'),
      nq('application', 'A 0.2 m rod carries 4 nC evenly. What is the field on its axis 0.1 m beyond one end, in N/C? Nearest whole number.', 1199, 1, r`$kQ/[d(d+L)]=35.96/0.03\approx1199$ N/C.`, 'Finite rod'),
      nq('application', 'On the axis of a uniformly charged disc of radius R, what fraction of σ/(2ε₀) is the field at z = R? Three decimals.', 0.293, 0.001, r`$1-1/\sqrt2\approx0.293$.`, 'Disc of charge'),
      mc('concept', 'Why does the field at the centre of a uniformly charged ring vanish?', [
        ['Each piece is cancelled by the piece opposite it', 'Correct.'],
        ['The charge there is zero', 'The field depends on the charge elsewhere.'],
        ['Fields cannot exist inside a ring', 'Off the centre they do.'],
        ['The ring is a conductor', 'Nothing says so.'],
      ], 'Symmetry cancels the contributions in pairs.', 'Symmetry'),
      mc('transfer', 'Far from a finite charged rod, its field falls off like', [
        ['1/r², like a point charge', 'Correct.'],
        ['1/r, like an infinite line', 'Only close to a long rod.'],
        ['It stays constant', 'Only near a large plane.'],
        ['1/r³', 'That is a neutral dipole.'],
      ], 'Every finite distribution with net charge looks like a point far away.', 'Far-field limit'),
      mc('interpretation', 'A calculated field for a disc does not approach kQ/z² for large z. What does this suggest?', [
        ['An algebra error: the far-field limit is a required check', 'Correct.'],
        ['Discs behave differently far away', 'They act like point charges.'],
        ['The disc must be infinite', 'An infinite disc has no far field.'],
        ['The charge is negative', 'Sign does not change the 1/z² law.'],
      ], 'Limits are a standard test of a result.', 'Checking limits'),
    ],
  },
  {
    id: 'em-u1-1-3',
    title: 'Field Lines and Flux',
    core: r`**Field lines** follow the direction of $\mathbf E$; their density shows its strength. They start on positive charges, end on negative ones, and never cross.

**Flux** measures how much field passes through a surface. For a flat area $A$ in a uniform field,
$$\Phi_E=\mathbf E\cdot\mathbf A=EA\cos\theta,$$
where $\mathbf A$ is the area vector, normal to the surface. In general $\Phi_E=\int\mathbf E\cdot d\mathbf A$.

**Examples.**
- $E=500$ N/C through a 0.2 m² square whose normal makes 60° with the field: $\Phi=500\times0.2\times\tfrac12=50$ N·m²/C.
- $\mathbf E=(300,400,0)$ N/C through 0.5 m² with normal $\hat{\mathbf y}$: $\Phi=400\times0.5=200$.
- A closed cube in a uniform field: the flux in through one face leaves through the opposite face, so the total is 0.

**Flux from a point charge.** Through any sphere centred on $Q$, $\Phi=E\cdot4\pi r^2=Q/\varepsilon_0$, independent of the radius. For 1 nC that is about 113 N·m²/C. This independence is the seed of Gauss’s law.

**Lines and flux.** If we draw a number of lines proportional to the charge, the flux through a closed surface is proportional to the net number of lines leaving it.`,
    terms: [
      ['Field line', 'A curve tangent to E at every point.'],
      ['Area vector', 'A vector normal to a surface with length equal to its area.'],
      ['Electric flux', 'Φ = ∫E·dA, the field passing through a surface.'],
      ['Closed surface', 'A surface that encloses a volume, with outward normals.'],
      ['Line density', 'Number of field lines per unit area, proportional to |E|.'],
    ],
    math: [
      [r`\Phi_E=\int_S\mathbf E\cdot d\mathbf A`, 'Electric flux.'],
      [r`\oint_{\text{sphere}}\mathbf E\cdot d\mathbf A=\frac{Q}{\varepsilon_0}`, 'Flux from a point charge through a centred sphere.'],
    ],
    example: {
      title: 'A tilted window',
      q: r`A 0.2 m² square sits in a uniform 500 N/C field with its normal at 60° to the field. What is the flux?`,
      a: r`$\Phi=EA\cos60^\circ=500\times0.2\times0.5=50$ N·m²/C.`,
    },
    pitfall: ['“Flux is zero only when the field is zero.”', 'Flux is also zero when the field lies in the surface, or when as much enters a closed surface as leaves.'],
    extension: ['Flux and the inverse square', 'The flux through a centred sphere is independent of r only because E ∝ 1/r² and area ∝ r². In any other force law Gauss’s law would fail.'],
    checks: [
      { p: 'A 500 N/C uniform field passes through 0.2 m² with the normal at 60° to the field. What is the flux, in N·m²/C?', hint: r`$\Phi=EA\cos\theta$.`, num: 50, tol: 0, why: '500 × 0.2 × 0.5 = 50.' },
      { p: 'What is the total flux of a uniform field through a closed cube?', hint: 'In through one face, out through the opposite.', num: 0, tol: 0, why: 'Contributions cancel.' },
    ],
    qs: [
      nq('application', 'What is the flux through a sphere surrounding a 1 nC charge, in N·m²/C? One decimal.', 113.0, 0.1, r`$Q/\varepsilon_0=10^{-9}/8.85\times10^{-12}\approx113.0$.`, 'Flux of a point charge'),
      nq('application', 'E = (300, 400, 0) N/C passes through 0.5 m² with normal along +y. What is the flux?', 200, 0, r`$400\times0.5=200$.`, 'Dot product'),
      nq('application', 'If the enclosed charge triples, by what factor does the flux through a closed surface change?', 3, 0, 'Flux is proportional to the enclosed charge.', 'Flux and charge'),
      mc('concept', 'Why is the flux of a point charge through a centred sphere independent of the radius?', [
        ['E falls as 1/r² while the area grows as r²', 'Correct.'],
        ['The field is uniform', 'It falls with distance.'],
        ['Field lines end on the sphere', 'They pass through it.'],
        ['Only for small spheres', 'For every radius.'],
      ], 'The two powers of r cancel.', 'Inverse square and flux'),
      mc('transfer', 'A flat sheet lies parallel to a uniform field. What is the flux through it?', [
        ['Zero', 'Correct.'],
        ['EA', 'That is when the normal is parallel to E.'],
        ['EA/2', 'cos 90° = 0.'],
        ['It cannot be found', 'It can: E·A = 0.'],
      ], 'The normal is perpendicular to E.', 'Orientation'),
      mc('interpretation', 'More field lines leave a closed surface than enter it. What does that tell you?', [
        ['The surface encloses net positive charge', 'Correct.'],
        ['The field is uniform', 'A uniform field gives equal in and out.'],
        ['The surface encloses negative charge', 'Lines end on negative charge.'],
        ['Nothing about the charge', 'Net outflow measures enclosed charge.'],
      ], 'Net outward flux means a net source inside.', 'Reading field lines'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'em-u2-2-1',
    title: 'Integral Form',
    core: r`**Gauss’s law.** For any closed surface $S$,
$$\oint_S\mathbf E\cdot d\mathbf A=\frac{Q_{\text{enc}}}{\varepsilon_0}.$$
Only the charge **inside** counts, and its position inside does not matter. Charges outside change $\mathbf E$ on the surface, but their net flux is zero.

**Why it holds.** Each point charge inside sends flux $q/\varepsilon_0$ through any enclosing surface (the solid angle of a closed surface is $4\pi$); a charge outside sends as much in as out. Superposition does the rest.

**Examples.**
- $+3$ nC and $-1$ nC inside: $\Phi=2\times10^{-9}/\varepsilon_0\approx226$ N·m²/C.
- A measured flux of 1000 N·m²/C means $Q_{\text{enc}}=\varepsilon_0\Phi=8.85$ nC.
- A charge at the centre of a cube sends one sixth of its flux through each face, by symmetry. At a corner, only one eighth of its flux enters the cube.

**Using it to find fields.** Gauss’s law always holds, but gives $\mathbf E$ only when symmetry makes $|\mathbf E|$ constant and $\mathbf E$ normal (or parallel) on a well-chosen surface. Outside a spherical distribution of 5 nC, $E\cdot4\pi r^2=Q/\varepsilon_0$ gives $kQ/r^2$: at 0.2 m, about 1124 N/C.`,
    terms: [
      ['Gauss’s law', 'The flux through a closed surface equals the enclosed charge over ε₀.'],
      ['Gaussian surface', 'An imagined closed surface chosen to exploit symmetry.'],
      ['Enclosed charge', 'The net charge inside the surface.'],
      ['Solid angle', 'The 3-D analogue of angle; a closed surface subtends 4π about an inside point.'],
      ['Flux symmetry', 'Equal shares of flux through faces equivalent under a symmetry.'],
    ],
    math: [
      [r`\oint_S\mathbf E\cdot d\mathbf A=\frac{Q_{\text{enc}}}{\varepsilon_0}`, 'Gauss’s law.'],
      [r`\Phi_{\text{face}}=\frac{Q}{6\varepsilon_0}`, 'A charge at the centre of a cube, through one face.'],
    ],
    example: {
      title: 'Two charges in a box',
      q: r`A closed box contains $+3$ nC and $-1$ nC, and a $+5$ nC charge sits outside. What is the flux through the box?`,
      a: r`Only the 2 nC inside counts: $\Phi=2\times10^{-9}/8.85\times10^{-12}\approx226$ N·m²/C.`,
    },
    pitfall: ['“The field on the Gaussian surface comes only from the enclosed charge.”', 'Outside charges change E on the surface; they just contribute zero net flux.'],
    extension: ['Gauss’s law for gravity', 'Newtonian gravity obeys the same law with −4πG times the enclosed mass, which is why a uniform sphere attracts like a point.'],
    checks: [
      { p: 'A closed surface encloses +3 nC and −1 nC. What is the flux, in N·m²/C? Nearest whole number.', hint: r`$\Phi=Q_{\text{enc}}/\varepsilon_0$.`, num: 226, tol: 1, why: '2 × 10⁻⁹/8.85 × 10⁻¹² ≈ 226.' },
      { p: 'The flux through a closed surface is 1000 N·m²/C. What charge does it enclose, in nC? Two decimals.', hint: r`$Q=\varepsilon_0\Phi$.`, num: 8.85, tol: 0.01, why: '8.85 × 10⁻¹² × 1000 = 8.85 × 10⁻⁹ C.' },
    ],
    qs: [
      nq('application', 'A 6 nC charge sits at the centre of a cube. What is the flux through one face, in N·m²/C? One decimal.', 113.0, 0.1, r`$Q/(6\varepsilon_0)=10^{-9}/\varepsilon_0\approx113.0$.`, 'Symmetry of flux'),
      nq('application', 'A charge sits exactly at a corner of a cube. What fraction of its total flux passes through the cube? Three decimals.', 0.125, 0, 'Eight cubes meet at the corner, so one eighth.', 'Symmetry of flux'),
      nq('application', 'A sphere carries 5 nC spread with spherical symmetry. What is the field 0.2 m from its centre (outside), in N/C? Nearest whole number.', 1124, 1, r`$kQ/r^2=44.95/0.04\approx1124$ N/C.`, 'Field outside a sphere'),
      mc('concept', 'A charge outside a closed surface contributes what net flux?', [
        ['Zero: as much flux enters as leaves', 'Correct.'],
        ['q/ε₀', 'That is for a charge inside.'],
        ['−q/ε₀', 'Outside charges do not count at all.'],
        ['It depends on the distance', 'Zero at any distance.'],
      ], 'Lines from an outside charge cross the surface twice.', 'Outside charges'),
      mc('transfer', 'Can Gauss’s law alone find the field of a charged cube?', [
        ['No: the law holds but the field is not constant on any simple surface', 'Correct.'],
        ['Yes, with a cubic Gaussian surface', 'E varies over the faces.'],
        ['Yes, with a sphere', 'E is not radial or uniform on it.'],
        ['No, because the law fails for cubes', 'The law always holds.'],
      ], 'Without enough symmetry the integral cannot be inverted.', 'Limits of the method'),
      mc('interpretation', 'Measured flux through a sealed box is zero. Which conclusion is justified?', [
        ['The net charge inside is zero', 'Correct.'],
        ['There is no charge inside', 'Equal + and − charges also give zero.'],
        ['The field on the box is zero', 'Only its net flux is.'],
        ['There are no charges nearby', 'Outside charges give zero flux too.'],
      ], 'Gauss’s law measures net enclosed charge.', 'Interpreting flux'),
    ],
  },
  {
    id: 'em-u2-2-2',
    title: 'Differential Form and Divergence',
    core: r`The **divergence** of a vector field measures its outflow per unit volume at a point:
$$\nabla\cdot\mathbf E=\frac{\partial E_x}{\partial x}+\frac{\partial E_y}{\partial y}+\frac{\partial E_z}{\partial z}.$$
The **divergence theorem** turns a closed-surface flux into a volume integral, $\oint\mathbf E\cdot d\mathbf A=\int\nabla\cdot\mathbf E\,dV$. Comparing with Gauss’s law for every small volume gives the **differential form**
$$\nabla\cdot\mathbf E=\frac{\rho}{\varepsilon_0}.$$
Field lines spread out (positive divergence) only where there is positive charge.

**Examples.**
- $\mathbf E=(2x,3y,-z)$: $\nabla\cdot\mathbf E=2+3-1=4$. Scaled by $10^4$ V/m², the charge density is $\varepsilon_0\times4\times10^4\approx0.354\ \mu$C/m³, the same everywhere.
- $\mathbf r=(x,y,z)$ has divergence 3.
- The point-charge field $\hat{\mathbf r}/r^2$ has zero divergence everywhere except the origin, where all its flux originates.

**Inside a uniform sphere.** With density $\rho$, Gauss’s law gives $E=\rho r/(3\varepsilon_0)$, and indeed $\nabla\cdot(\rho\mathbf r/3\varepsilon_0)=\rho/\varepsilon_0$. For $\rho=1\ \mu$C/m³ at $r=0.1$ m, $E\approx3766$ N/C.`,
    terms: [
      ['Divergence', 'Net outflow of a vector field per unit volume.'],
      ['Divergence theorem', 'Flux through a closed surface equals the volume integral of the divergence.'],
      ['Differential form', '∇·E = ρ/ε₀, Gauss’s law at a point.'],
      ['Source', 'A point where field lines begin: positive divergence.'],
      ['Solenoidal field', 'A field with zero divergence.'],
    ],
    math: [
      [r`\nabla\cdot\mathbf E=\frac{\rho}{\varepsilon_0}`, 'Gauss’s law in differential form.'],
      [r`\oint_S\mathbf F\cdot d\mathbf A=\int_V\nabla\cdot\mathbf F\,dV`, 'The divergence theorem.'],
    ],
    example: {
      title: 'Charge from a field',
      q: r`$\mathbf E=10^4(2x,3y,-z)$ V/m (x, y, z in metres). What charge density produces it?`,
      a: r`$\nabla\cdot\mathbf E=4\times10^4$ V/m², so $\rho=\varepsilon_0\times4\times10^4\approx3.54\times10^{-7}$ C/m³, uniform.`,
    },
    pitfall: ['“Zero divergence means zero field.”', 'The field of a point charge is large near it yet divergence-free away from the charge.'],
    extension: ['The delta function', 'For a point charge, ∇·(r̂/r²) = 4πδ³(r): zero everywhere but with total integral 4π.'],
    checks: [
      { p: 'What is the divergence of E = (2x, 3y, −z)?', hint: 'Add ∂Eₓ/∂x, ∂E_y/∂y and ∂E_z/∂z.', num: 4, tol: 0, why: '2 + 3 − 1 = 4.' },
      { p: 'If E = 10⁴(2x, 3y, −z) V/m, what is the charge density, in μC/m³? Three decimals.', hint: r`$\rho=\varepsilon_0\nabla\cdot\mathbf E$.`, num: 0.354, tol: 0.001, why: '8.85 × 10⁻¹² × 4 × 10⁴ = 3.54 × 10⁻⁷ C/m³.' },
    ],
    qs: [
      nq('application', 'What is the divergence of r̂/r² at a point away from the origin?', 0, 0, 'Direct computation gives 0 for r ≠ 0.', 'Point-charge field'),
      nq('application', 'What is the divergence of r = (x, y, z)?', 3, 0, '1 + 1 + 1.', 'Divergence'),
      nq('application', 'A sphere has uniform ρ = 1 μC/m³. What is E 0.1 m from the centre (inside), in N/C? Nearest whole number.', 3766, 1, r`$\rho r/(3\varepsilon_0)\approx3766$ N/C.`, 'Uniform sphere'),
      mc('concept', 'What does ∇·E > 0 at a point mean?', [
        ['There is positive charge density there', 'Correct.'],
        ['The field is strong there', 'Divergence is not magnitude.'],
        ['The field is changing in time', 'This is a static statement.'],
        ['The field curls around the point', 'That is the curl.'],
      ], 'Divergence = ρ/ε₀.', 'Meaning of divergence'),
      mc('transfer', 'In a charge-free region, which must hold?', [
        ['∇·E = 0', 'Correct.'],
        ['E = 0', 'Fields of distant charges pass through.'],
        ['∇×E ≠ 0', 'Static fields are curl-free.'],
        ['E is uniform', 'It can vary while divergence-free.'],
      ], 'No charge, no divergence.', 'Charge-free regions'),
      mc('interpretation', 'A computed field has divergence −2ε₀⁻¹ C/m³ in a region. What charge is there?', [
        ['Negative charge density, −2 C/m³', 'Correct.'],
        ['Positive charge', 'The sign is negative.'],
        ['No charge', 'Nonzero divergence means charge.'],
        ['A current', 'Divergence of E gives charge, not current.'],
      ], 'ρ = ε₀∇·E.', 'Reading divergence'),
    ],
  },
  {
    id: 'em-u2-2-3',
    title: 'Symmetric Charge Distributions',
    core: r`Gauss’s law gives the field in one line when symmetry fixes its direction and makes its size constant on a surface.

**Spherical symmetry** (choose a concentric sphere). $E\cdot4\pi r^2=Q_{\text{enc}}/\varepsilon_0$.
- Outside: $E=kQ/r^2$, as if all charge were at the centre.
- Inside a thin shell: $Q_{\text{enc}}=0$, so $E=0$.
- Inside a uniform solid sphere of radius $R$: $Q_{\text{enc}}=Qr^3/R^3$, so $E=kQr/R^3$, rising linearly.

**Cylindrical symmetry** (a coaxial cylinder; the end caps carry no flux). An infinite line: $E\cdot2\pi rL=\lambda L/\varepsilon_0$, so $E=\lambda/(2\pi\varepsilon_0r)$. For 1 nC/m at 0.1 m, about 180 N/C.

**Planar symmetry** (a pillbox through the sheet). An infinite sheet: $2EA=\sigma A/\varepsilon_0$, so
$$E=\frac{\sigma}{2\varepsilon_0},$$
the same at every distance. For $\sigma=1\ \mu$C/m², about 56.5 kN/C. Two sheets with $\pm\sigma$: the fields add between them to $\sigma/\varepsilon_0$ and cancel outside. This is the ideal parallel-plate capacitor.`,
    terms: [
      ['Spherical symmetry', 'Charge depending only on distance from a centre.'],
      ['Shell theorem', 'A uniform shell gives zero field inside and kQ/r² outside.'],
      ['Pillbox', 'A short cylinder straddling a sheet, used as a Gaussian surface.'],
      ['Infinite sheet', 'A plane of uniform σ; its field is σ/(2ε₀) on each side.'],
      ['Coaxial cylinder', 'A Gaussian surface around a line or cylinder of charge.'],
    ],
    math: [
      [r`E_{\text{sheet}}=\frac{\sigma}{2\varepsilon_0}`, 'Infinite plane.'],
      [r`E_{\text{inside}}=\frac{kQr}{R^3}`, 'Inside a uniform solid sphere.'],
    ],
    example: {
      title: 'Inside a charged ball',
      q: r`A ball of radius 0.1 m carries 1 nC spread uniformly. What is the field 0.05 m from its centre?`,
      a: r`$Q_{\text{enc}}=Q/8$, so $E=kQr/R^3=8.99\times0.05/0.001\approx450$ N/C.`,
    },
    pitfall: ['“The field of a sheet weakens with distance.”', 'An infinite sheet has the same field at every distance; real finite sheets do weaken far away.'],
    extension: ['Why a pillbox?', 'Its side walls are parallel to E (no flux), and its caps are normal to E with constant |E|, so the integral is 2EA.'],
    checks: [
      { p: 'What is the field of an infinite sheet with σ = 1 μC/m², in kN/C? Two decimals.', hint: r`$E=\sigma/(2\varepsilon_0)$.`, num: 56.5, tol: 0.01, why: '10⁻⁶/(1.77 × 10⁻¹¹) ≈ 56 497 N/C.' },
      { p: 'What is the field 0.1 m from an infinite line with λ = 1 nC/m, in N/C? One decimal.', hint: r`$E=\lambda/(2\pi\varepsilon_0r)$.`, num: 179.8, tol: 0.1, why: '10⁻⁹/(2π × 8.85 × 10⁻¹² × 0.1) ≈ 179.8.' },
    ],
    qs: [
      nq('application', 'What is the field inside a uniformly charged thin spherical shell?', 0, 0, 'No charge is enclosed.', 'Shell theorem'),
      nq('application', 'A ball of radius 0.1 m holds 1 nC uniformly. What is the field 0.05 m from the centre, in N/C? One decimal.', 449.5, 0.5, r`$kQr/R^3=449.5$.`, 'Uniform sphere'),
      nq('application', 'Two parallel sheets carry ±1 μC/m². What is the field between them, in kN/C? Two decimals.', 112.99, 0.05, r`$\sigma/\varepsilon_0\approx112\,994$ N/C.`, 'Parallel plates'),
      mc('concept', 'Why does the field of an infinite sheet not depend on distance?', [
        ['Moving away, the sheet looks the same: no length scale sets a decay', 'Correct.'],
        ['The charge is infinite, so the field is infinite', 'It is finite, σ/(2ε₀).'],
        ['Field lines bend back', 'They stay perpendicular.'],
        ['It does depend on distance', 'Not for an infinite sheet.'],
      ], 'Field lines stay parallel, so their density is constant.', 'Planar symmetry'),
      mc('transfer', 'A long charged pipe (a cylindrical shell) has what field inside?', [
        ['Zero', 'Correct.'],
        ['λ/(2πε₀r)', 'That is outside.'],
        ['σ/ε₀', 'That is between parallel plates.'],
        ['Uniform and nonzero', 'No charge is enclosed.'],
      ], 'A coaxial Gaussian cylinder inside encloses no charge.', 'Cylindrical symmetry'),
      mc('interpretation', 'The field measured inside a charged ball grows linearly from the centre. What does that suggest?', [
        ['The charge is spread uniformly through its volume', 'Correct.'],
        ['All the charge is on the surface', 'Then the inside field would be zero.'],
        ['The ball is a conductor', 'Conductors have zero field inside.'],
        ['The charge is at the centre', 'Then E would fall as 1/r².'],
      ], 'E ∝ r comes from Q_enc ∝ r³.', 'Inferring distributions'),
    ],
  },
];

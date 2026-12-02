import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Classical Mechanics Units 3 and 4: central forces and rotational dynamics. */
export const cmB: NoteSpec[] = [
  {
    id: 'cm-u3-3-1',
    title: 'The Central-Force Problem and Reduced Mass',
    core: r`Two bodies interact by a force along the line joining them, with size depending only on their separation. Write $\mathbf r=\mathbf r_1-\mathbf r_2$ for the separation and $\mathbf R$ for the centre of mass.
- With no external force, $\mathbf R$ moves at constant velocity. Work in the centre-of-mass frame, where it is at rest.
- The separation obeys a **one-body** equation, with the **reduced mass** $\mu$ in place of a single mass:
$$\mu\ddot{\mathbf r}=F(r)\,\hat{\mathbf r},\qquad \mu=\frac{m_1m_2}{m_1+m_2}.$$
- If one body is much heavier, $\mu$ is almost the lighter mass and the heavy body barely moves.

A central force exerts no torque about the centre, so the angular momentum $\mathbf L=\mu\,\mathbf r\times\dot{\mathbf r}$ is conserved. Two consequences:
1. The motion stays in the fixed plane perpendicular to $\mathbf L$.
2. The separation vector sweeps area at the constant rate $dA/dt=L/2\mu$. This is Kepler’s second law, and it holds for **any** central force.

Each body then moves on a scaled copy of the relative orbit around the centre of mass: $\mathbf r_1=\mathbf R+\frac{m_2}{m_1+m_2}\mathbf r$ and $\mathbf r_2=\mathbf R-\frac{m_1}{m_1+m_2}\mathbf r$.`,
    terms: [
      ['Central force', r`A force along $\hat{\mathbf r}$ whose size depends only on $r$.`],
      ['Reduced mass', r`$\mu=m_1m_2/(m_1+m_2)$, the effective mass of the relative motion.`],
      ['Barycentre', 'The centre of mass of a two-body system, about which both bodies orbit.'],
    ],
    math: [
      [r`\mu=\frac{m_1m_2}{m_1+m_2}`, 'Reduced mass.'],
      [r`\frac{dA}{dt}=\frac{L}{2\mu}`, 'Areal velocity is constant for any central force.'],
    ],
    example: {
      title: 'Where the Earth and Moon turn',
      q: r`The Earth ($5.972\times10^{24}$ kg) and Moon ($7.342\times10^{22}$ kg) are 384 400 km apart. How far is their barycentre from the Earth’s centre?`,
      a: r`$d=384\,400\cdot\dfrac{m_M}{m_E+m_M}\approx4670$ km. That is less than the Earth’s radius (6371 km), so the barycentre lies inside the Earth, and the Earth wobbles monthly around it.`,
    },
    pitfall: ['Kepler’s second law needs an inverse-square force.', r`Equal areas in equal times follows from conservation of angular momentum alone, so it holds for every central force. It is the first and third laws that need $1/r^2$.`],
    extension: ['Finding planets by the wobble', r`A star and its planet orbit their barycentre. The star’s small orbit makes its light shift back and forth in wavelength (the Doppler effect). For the Sun and Jupiter the barycentre is about 742 000 km from the Sun’s centre, just outside the Sun’s surface; the same effect around other stars has revealed hundreds of planets.`],
    checks: [
      { p: 'Reduced mass of 2 kg and 3 kg bodies (kg)?', hint: r`$m_1m_2/(m_1+m_2)$.`, num: 1.2, tol: 0.001, why: r`$6/5=1.2$.` },
      { p: 'Two equal 4 kg masses: reduced mass (kg)?', hint: r`Equal masses give $m/2$.`, num: 2, tol: 0, why: r`$16/8=2$.` },
    ],
    qs: [
      nq('application', r`A hydrogen atom: the proton is 1836.15 times heavier than the electron. What is $\mu/m_e$ (give 6 decimals)?`, 0.999456, 0.000002, r`$\mu/m_e=1/(1+m_e/m_p)=1/(1+1/1836.15)\approx0.999456$. This small correction shifts hydrogen’s spectral lines measurably; it is how deuterium was discovered.`, 'Reduced mass'),
      nq('application', r`The Sun ($1.989\times10^{30}$ kg) and Jupiter ($1.898\times10^{27}$ kg) are $7.785\times10^8$ km apart. Distance from the Sun’s centre to the barycentre (thousands of km)?`, 742, 1, r`$7.785\times10^8\cdot\dfrac{1.898\times10^{27}}{1.991\times10^{30}}\approx7.42\times10^5$ km.`, 'Barycentre'),
      nq('application', r`A body of reduced mass 2 kg moves under a central force with $L=6$ kg·m²/s. At what rate does it sweep area (m²/s)?`, 1.5, 0.001, r`$dA/dt=L/2\mu=6/4=1.5$ m²/s.`, 'Areal velocity'),
      mc('concept', 'Why does motion under a central force stay in a plane?', [
        [r`The torque about the centre is zero, so $\mathbf L$ is constant and $\mathbf r$ stays perpendicular to it`, 'Correct.'],
        ['Energy is conserved', 'Energy conservation says nothing about direction.'],
        ['The force is inverse-square', 'Any central force gives planar motion.'],
        ['Gravity is weak', 'Strength does not matter.'],
      ], r`$\mathbf r\perp\mathbf L$ with $\mathbf L$ fixed.`, 'Conservation of angular momentum'),
      mc('transfer', 'Astronomers see a star’s spectral lines shift back and forth with a 4-year period. What is the simplest explanation?', [
        ['An unseen companion makes the star orbit their common centre of mass every 4 years', 'Correct: the radial-velocity method.'],
        ['The star is shrinking', 'That would not give a periodic shift.'],
        ['The Earth’s orbit causes it', 'That period would be 1 year, and it is corrected for.'],
        ['The star is spinning', 'Spin broadens lines; it does not shift them periodically.'],
      ], 'Both bodies orbit the barycentre.', 'Two-body problem'),
      mc('interpretation', r`In a two-body system, $m_2$ becomes very large while $m_1$ is fixed. What happens to $\mu$?`, [
        [r`It approaches $m_1$, and the heavy body barely moves`, 'Correct.'],
        [r`It grows without limit`, r`$\mu<m_1$ always.`],
        [r`It approaches $m_2$`, 'The lighter mass dominates.'],
        [r`It approaches zero`, 'Only if one mass tends to zero.'],
      ], r`$\mu=m_1/(1+m_1/m_2)\to m_1$.`, 'Reduced mass', 3),
    ],
  },
  {
    id: 'cm-u3-3-2',
    title: 'The Effective Potential',
    core: r`Write the energy of the relative motion in polar coordinates and replace $\dot\theta$ using the conserved $L=\mu r^2\dot\theta$:
$$E=\tfrac12\mu\dot r^2+\underbrace{\frac{L^2}{2\mu r^2}+U(r)}_{U_{\text{eff}}(r)}.$$
The radial motion is now a **one-dimensional** problem in the effective potential. The term $L^2/2\mu r^2$ is the **centrifugal barrier**: it keeps a particle with $L\ne0$ away from the centre.

Read the orbit from a graph of $U_{\text{eff}}$:
- The particle can only be where $U_{\text{eff}}(r)\le E$. Where $E=U_{\text{eff}}$, $\dot r=0$: these are **turning points**.
- $E$ at the minimum of $U_{\text{eff}}$: a **circular** orbit.
- $E$ between the minimum and zero (for gravity): a **bound** orbit swinging between two turning points.
- $E\ge0$: **unbound**; the particle comes in from infinity and leaves again.

For gravity, $U=-k/r$ with $k=Gm_1m_2$. Then $U_{\text{eff}}$ has its minimum at $r_0=L^2/\mu k$, where $U_{\text{eff}}=-k/2r_0$.`,
    terms: [
      ['Effective potential', r`$U_{\text{eff}}=L^2/2\mu r^2+U(r)$, governing the radial motion.`],
      ['Centrifugal barrier', r`The repulsive $L^2/2\mu r^2$ term.`],
      ['Turning point', r`A radius where $E=U_{\text{eff}}$ and the radial velocity is zero.`],
    ],
    math: [[r`U_{\text{eff}}(r)=\frac{L^2}{2\mu r^2}-\frac kr,\qquad r_0=\frac{L^2}{\mu k}`, 'Effective potential for gravity and its circular radius.']],
    example: {
      title: 'Circular orbit',
      q: r`With $\mu=1$, $k=2$, $L=2$ (in some units), find the radius and energy of the circular orbit.`,
      a: r`$r_0=L^2/\mu k=4/2=2$. The energy is $U_{\text{eff}}(r_0)=\frac{4}{2\cdot4}-\frac22=-0.5$.`,
    },
    pitfall: ['A particle with negative energy must fall into the centre.', r`With $L\ne0$, the centrifugal barrier stops it at the inner turning point. Negative energy means bound, not captured.`],
    extension: ['Why planetary orbits close', r`Small radial oscillations about $r_0$ have frequency $\omega_r$ with $\mu\omega_r^2=U_{\text{eff}}''(r_0)$. For $1/r$ gravity, $\omega_r$ equals the orbital angular frequency, so the orbit closes after one turn. Bertrand’s theorem says only the $1/r$ and $r^2$ potentials close every bound orbit. Mercury’s slow perihelion precession (43 arcseconds per century beyond Newtonian effects) was a sign that gravity is not exactly $1/r$, explained by general relativity.`],
    checks: [
      { p: r`$\mu=1$, $k=1$, $L=2$: radius of the circular orbit?`, hint: r`$r_0=L^2/\mu k$.`, num: 4, tol: 0, why: r`$4/1=4$.` },
      { p: r`Same values: energy of the circular orbit?`, hint: r`$-k/2r_0$.`, num: -0.125, tol: 0.0001, why: r`$-1/8$.` },
    ],
    qs: [
      nq('application', r`$\mu=1$, $k=1$, $L=1$ and $E=-0.375$. What is the outer turning point?`, 2, 0.001, r`$-0.375=\frac1{2r^2}-\frac1r$ gives $0.375r^2-r+0.5=0$, so $r=\frac{1\pm0.5}{0.75}$: 2 and 2/3.`, 'Turning points'),
      nq('application', 'Same values: inner turning point?', 0.6667, 0.0005, r`The smaller root, $2/3$.`, 'Turning points'),
      nq('application', r`$\mu=1$, $k=1$, $L=1$ and $E=0$ (a parabolic orbit). Closest approach?`, 0.5, 0.001, r`$0=\frac1{2r^2}-\frac1r$ gives $r=1/2$, half the circular radius.`, 'Unbound orbits'),
      mc('concept', 'On a graph of the effective potential, the energy line just touches the minimum. What is the orbit?', [
        ['A circle', 'Correct: the radius cannot change.'],
        ['A very elongated ellipse', 'That needs E well above the minimum.'],
        ['A hyperbola', 'That needs E > 0.'],
        ['A straight fall to the centre', 'Only for L = 0.'],
      ], r`$\dot r=0$ always.`, 'Reading the effective potential'),
      mc('transfer', 'Why is it hard to send a probe from Earth into the Sun?', [
        ['The Earth’s orbital angular momentum must be almost entirely removed, or the centrifugal barrier keeps the probe away', 'Correct: about 30 km/s of sideways speed must be cancelled.'],
        ['The Sun’s gravity is repulsive close in', 'Gravity is always attractive.'],
        ['The probe would gain too much energy', 'Falling in releases energy; the problem is angular momentum.'],
        ['The Sun is too far away', 'Distance is not the obstacle.'],
      ], 'Reaching small r needs small L.', 'Centrifugal barrier'),
      mc('interpretation', r`A comet has $E>0$ in the Sun’s frame. What does that tell you?`, [
        ['It will escape to infinity after one pass', 'Correct: unbound orbit.'],
        ['It is on an ellipse', 'Ellipses have E < 0.'],
        ['It will crash into the Sun', 'Not unless L ≈ 0.'],
        ['It is moving in a circle', 'Circles have the minimum (negative) energy.'],
      ], r`$E\ge0$ means unbound.`, 'Orbit classification', 3),
    ],
  },
  {
    id: 'cm-u3-3-3',
    title: 'Kepler’s Laws',
    core: r`Solving the radial equation for $U=-k/r$ (with $u=1/r$ the equation becomes linear) gives a **conic section**:
$$r(\theta)=\frac{p}{1+e\cos\theta},\qquad p=\frac{L^2}{\mu k}.$$
The **eccentricity** $e$ sets the shape: $e=0$ circle, $0<e<1$ ellipse, $e=1$ parabola, $e>1$ hyperbola.

**Kepler’s three laws** for bound orbits:
1. Each planet moves on an ellipse with the Sun at one focus.
2. The line from the Sun sweeps equal areas in equal times (conservation of $L$).
3. $T^2=\dfrac{4\pi^2}{G(M+m)}a^3$, where $a$ is the semi-major axis. For planets around the Sun, $T^2\propto a^3$: in years and astronomical units (AU), $T^2=a^3$.

Useful results:
- Perihelion $r_p=a(1-e)$, aphelion $r_a=a(1+e)$.
- Energy depends only on $a$: $E=-k/2a$.
- **Vis-viva** equation: $v^2=GM\left(\dfrac2r-\dfrac1a\right)$.
- By the second law, $r_pv_p=r_av_a$.`,
    terms: [
      ['Eccentricity', r`$e$, the shape parameter of a conic orbit.`],
      ['Semi-major axis', r`$a$, half the longest diameter of the ellipse; it fixes the energy and period.`],
      ['Perihelion and aphelion', 'The closest and farthest points of an orbit around the Sun.'],
    ],
    math: [
      [r`T^2=\frac{4\pi^2a^3}{G(M+m)}`, 'Kepler’s third law.'],
      [r`v^2=GM\left(\frac2r-\frac1a\right)`, 'Vis-viva equation.'],
    ],
    example: {
      title: 'The length of the year',
      q: r`Take $a=1.496\times10^{11}$ m and $GM_\odot=1.327\times10^{20}$ m³/s². Find the Earth’s orbital period in days.`,
      a: r`$T=2\pi\sqrt{a^3/GM}\approx3.156\times10^7$ s $\approx365.3$ days.`,
    },
    pitfall: ['The Sun sits at the centre of a planet’s ellipse.', 'It sits at a focus. For an eccentric orbit the focus is far from the centre, and the planet’s distance from the Sun changes a lot.'],
    extension: ['Weighing a planet by its moon', r`Kepler’s third law gives $G(M+m)$ from any measured $a$ and $T$. That is how masses of planets with moons were measured long before spacecraft: the Moon’s orbit gives the Earth’s mass, Io’s gives Jupiter’s.`],
    checks: [
      { p: 'A planet orbits the Sun with a = 4 AU. Its period (years)?', hint: r`$T=a^{3/2}$ in years and AU.`, num: 8, tol: 0, why: r`$4^{3/2}=8$.` },
      { p: r`An orbit has $a=1$ and $e=0.5$. Perihelion distance?`, hint: r`$a(1-e)$.`, num: 0.5, tol: 0, why: r`$1\cdot0.5$.` },
    ],
    qs: [
      nq('application', 'Halley’s comet has a = 17.8 AU. Its period (years)?', 75.1, 0.1, r`$T=17.8^{3/2}\approx75.1$ years.`, 'Third law'),
      nq('application', r`A geostationary satellite has period 86 164 s (one sidereal day). With $GM_E=3.986\times10^{14}$ m³/s², its orbital radius (km)?`, 42164, 5, r`$r=\left(GMT^2/4\pi^2\right)^{1/3}\approx42\,164$ km, about 35 800 km above the surface.`, 'Third law'),
      nq('application', r`The Earth’s orbit has $e=0.0167$. Ratio of its speed at perihelion to its speed at aphelion?`, 1.034, 0.001, r`$v_p/v_a=r_a/r_p=(1+e)/(1-e)\approx1.034$.`, 'Second law'),
      mc('concept', 'Kepler’s second law is a statement of which conservation law?', [
        ['Angular momentum', 'Correct.'],
        ['Energy', 'Energy fixes a, not the areal rate.'],
        ['Linear momentum', 'The planet’s momentum changes direction.'],
        ['Mass', 'Not relevant.'],
      ], r`$dA/dt=L/2\mu$.`, 'Second law'),
      mc('transfer', 'A satellite in an elliptical orbit is lowest at perigee. How does its speed there compare with its speed at apogee?', [
        ['It is fastest at perigee', r`Correct: $rv$ is constant at the ends of the orbit.`],
        ['It is slowest at perigee', 'The opposite is true.'],
        ['The speed is the same everywhere', 'Only for a circular orbit.'],
        ['It depends only on the satellite’s mass', 'Mass cancels.'],
      ], 'Equal areas: faster when closer.', 'Second law'),
      mc('interpretation', 'Two satellites orbit the Earth with the same semi-major axis: one circular, one very eccentric. Compare their periods and energies.', [
        ['Same period and same energy', 'Correct: both depend only on a.'],
        ['The eccentric one has a longer period', 'Period depends only on a.'],
        ['The circular one has more energy', r`$E=-k/2a$ for both.`],
        ['The eccentric one has a shorter period', 'Period depends only on a.'],
      ], 'Energy and period depend on the semi-major axis alone.', 'Kepler’s laws', 3),
    ],
  },
  {
    id: 'cm-u3-3-4',
    title: 'Orbits and Scattering',
    core: r`**Speeds worth knowing**, for a body of mass $M$ and radius $R$:
- Circular orbit at radius $r$: $v_c=\sqrt{GM/r}$.
- Escape from radius $r$: $v_{\text{esc}}=\sqrt{2GM/r}=\sqrt2\,v_c$, the speed at which $E=0$.

**Changing orbit.** A Hohmann transfer uses an ellipse that touches the starting circle (radius $r_1$) and the target circle ($r_2$). A burn at $r_1$ raises the speed from $v_c$ to the ellipse’s perihelion speed, and a second burn at $r_2$ circularises.

**Scattering.** A particle with $E>0$ follows a hyperbola. It arrives with speed $v_\infty$ along a line offset by the **impact parameter** $b$ and leaves deflected by an angle $\Theta$. For a force $k/r^2$ (attractive gravity or repulsive Coulomb):
$$\tan\frac\Theta2=\frac{k}{2Eb},\qquad E=\tfrac12\mu v_\infty^2.$$
Small $b$ means large deflection. The **Rutherford cross-section**
$$\frac{d\sigma}{d\Omega}=\left(\frac{k}{4E}\right)^2\frac1{\sin^4(\Theta/2)}$$
predicts how many particles scatter into each direction. Geiger and Marsden found that some alpha particles bounced back from gold foil, so the positive charge had to sit in a tiny nucleus (Rutherford, 1911).`,
    terms: [
      ['Escape speed', r`$\sqrt{2GM/r}$, the speed giving zero total energy.`],
      ['Impact parameter', r`$b$, the distance by which an incoming particle would miss the centre if undeflected.`],
      ['Differential cross-section', r`$d\sigma/d\Omega$, the effective target area per unit solid angle of scattering.`],
    ],
    math: [
      [r`v_{\text{esc}}=\sqrt{\frac{2GM}{r}}`, 'Escape speed.'],
      [r`\tan\frac\Theta2=\frac{k}{2Eb}`, 'Deflection in an inverse-square force.'],
    ],
    example: {
      title: 'Escaping the Earth',
      q: r`$GM_E=3.986\times10^{14}$ m³/s², $R_E=6.371\times10^6$ m. Escape speed from the surface?`,
      a: r`$v=\sqrt{2GM/R}\approx11.19$ km/s, ignoring air resistance and the Earth’s rotation.`,
    },
    pitfall: ['Escape speed depends on the direction of launch.', r`It does not (ignoring the ground and the atmosphere): $E=0$ is a condition on speed alone. Direction only changes the path, which is a parabola for any direction.`],
    extension: ['Gravity assists', r`In the planet’s frame, a spacecraft’s flyby is elastic scattering: it leaves at the same speed, turned by $\Theta$. In the Sun’s frame, adding the planet’s velocity before and after can raise the spacecraft’s speed by up to twice the planet’s orbital speed. Voyager 2 used this at Jupiter, Saturn, Uranus and Neptune.`],
    checks: [
      { p: r`Ratio of escape speed to circular orbital speed at the same radius?`, hint: r`$\sqrt2$.`, num: 1.414, tol: 0.001, why: r`$\sqrt{2GM/r}\,/\sqrt{GM/r}=\sqrt2$.` },
      { p: r`If $k/(2Eb)=1$, what is the deflection angle (degrees)?`, hint: r`$\tan(\Theta/2)=1$.`, num: 90, tol: 0, why: r`$\Theta/2=45^\circ$.` },
    ],
    qs: [
      nq('application', r`Orbital speed of the ISS at $r=6780$ km ($GM_E=3.986\times10^{14}$ m³/s²), in km/s?`, 7.667, 0.005, r`$\sqrt{GM/r}\approx7.667$ km/s.`, 'Circular orbits'),
      nq('application', r`A 7.7 MeV alpha particle (charge $2e$) heads straight at a gold nucleus ($79e$). Using $e^2/4\pi\varepsilon_0=1.440$ MeV·fm, closest approach (fm)?`, 29.5, 0.1, r`All the kinetic energy becomes Coulomb energy: $d=\dfrac{2\cdot79\cdot1.440}{7.7}\approx29.5$ fm, far larger than the nucleus.`, 'Rutherford scattering'),
      nq('application', r`Hohmann transfer from the Earth’s orbit (1 AU, $v_c=29.78$ km/s) to Mars’s (1.524 AU). First burn (km/s)?`, 2.95, 0.01, r`$\Delta v=v_c\left(\sqrt{\frac{2r_2}{r_1+r_2}}-1\right)=29.78(1.0989-1)\approx2.95$ km/s.`, 'Orbit transfers'),
      mc('concept', 'In Rutherford scattering, which particles are deflected most?', [
        ['Those with the smallest impact parameter', r`Correct: $\tan(\Theta/2)\propto1/b$.`],
        ['Those with the largest impact parameter', 'They pass far from the nucleus.'],
        ['Those with the highest energy', r`Higher E means smaller deflection.`],
        ['All are deflected equally', 'Deflection depends on b and E.'],
      ], 'Close passes, big turns.', 'Scattering angle'),
      mc('transfer', 'A spacecraft swings past Jupiter and leaves faster relative to the Sun. Where did the energy come from?', [
        ['From Jupiter’s orbital motion, which slows imperceptibly', 'Correct.'],
        ['From Jupiter’s gravity alone, in Jupiter’s frame', 'In Jupiter’s frame the speed in equals the speed out.'],
        ['From nothing: energy is not conserved in a flyby', 'Total energy is conserved.'],
        ['From the spacecraft’s fuel', 'No burn is needed.'],
      ], 'Elastic in the planet’s frame; energy exchange in the Sun’s frame.', 'Gravity assist'),
      mc('interpretation', 'In Geiger and Marsden’s experiment, about 1 in 8000 alpha particles bounced back from gold foil. What did this show?', [
        ['The atom’s positive charge and mass are concentrated in a tiny nucleus', 'Correct.'],
        ['Gold atoms are hard spheres touching each other', 'Most particles passed straight through.'],
        ['Alpha particles are negatively charged', 'They are positive.'],
        ['The positive charge is spread through the atom', 'That could not reverse a fast alpha particle.'],
      ], 'Large-angle scattering needs a small, heavy, charged centre.', 'Rutherford scattering', 3),
    ],
  },
  {
    id: 'cm-u4-4-1',
    title: 'Rigid-Body Kinematics',
    core: r`A **rigid body** keeps all distances between its points fixed. Any motion of it is a translation of one point plus a rotation about that point (Chasles’s theorem). The rotation is described by the **angular velocity** vector $\boldsymbol\omega$: along the axis, with size equal to the rotation rate, direction by the right-hand rule.

The velocity of a point at position $\mathbf r$ from a point $O$ of the body is
$$\mathbf v=\mathbf v_O+\boldsymbol\omega\times\mathbf r.$$
- Speed grows linearly with distance from the axis: $v=\omega r_\perp$.
- Angular velocities about a common point add as vectors. Finite rotations do **not** commute, so they are not vectors; only rates are.

**Rolling without slipping.** A wheel of radius $R$ rolling on the ground has $v_{\text{cm}}=\omega R$.
- The contact point is momentarily at rest.
- The top moves at $2v_{\text{cm}}$.
- A point level with the axle moves at $\sqrt2\,v_{\text{cm}}$.

The whole wheel is momentarily rotating about the contact point.`,
    terms: [
      ['Angular velocity', r`$\boldsymbol\omega$, the axis and rate of rotation.`],
      ['Rolling without slipping', r`$v_{\text{cm}}=\omega R$; the contact point does not slide.`],
      ['Instantaneous axis', 'The line of points momentarily at rest.'],
    ],
    math: [[r`\mathbf v=\mathbf v_O+\boldsymbol\omega\times\mathbf r`, 'Velocity of a point in a rigid body.']],
    example: {
      title: 'Cross product velocity',
      q: r`A body spins with $\boldsymbol\omega=(0,0,2)$ rad/s about the origin. Velocity of the point $(3,0,0)$ m?`,
      a: r`$\boldsymbol\omega\times\mathbf r=(0\cdot0-2\cdot0,\ 2\cdot3-0\cdot0,\ 0)=(0,6,0)$ m/s: 6 m/s, tangent to the circle.`,
    },
    pitfall: ['On a rolling wheel, every point on the rim moves at the same speed.', r`Only in the wheel’s own frame. On the ground the contact point is at rest and the top moves at $2v_{\text{cm}}$; that is why the top of a bicycle wheel looks blurred in photographs while the bottom spokes look sharp.`],
    extension: ['Rotations do not commute', r`Turn a book 90° about a vertical axis and then 90° about a horizontal axis; then do it in the opposite order. The book ends up in different orientations. That is why angles cannot be added as vectors, though infinitesimal rotations, and so angular velocities, can.`],
    checks: [
      { p: r`$\boldsymbol\omega=(0,0,3)$ rad/s, $\mathbf r=(1,2,0)$ m. Speed of that point (m/s)?`, hint: r`$|\boldsymbol\omega\times\mathbf r|$.`, num: 6.708, tol: 0.001, why: r`$\boldsymbol\omega\times\mathbf r=(-6,3,0)$, length $\sqrt{45}$.` },
      { p: 'A wheel rolls at 10 m/s. Speed of the top of the rim (m/s)?', hint: r`$2v_{\text{cm}}$.`, num: 20, tol: 0, why: 'It rotates about the contact point at twice the distance of the centre.' },
    ],
    qs: [
      nq('application', 'A bicycle wheel of radius 0.35 m rolls at 7 m/s. Angular speed (rad/s)?', 20, 0.001, r`$\omega=v/R=20$ rad/s.`, 'Rolling'),
      nq('application', r`The Earth turns once per 86 164 s. Speed of a point on the equator (radius 6378 km), in m/s?`, 465.1, 0.5, r`$v=\omega R=\frac{2\pi}{86\,164}\cdot6.378\times10^6\approx465$ m/s.`, 'Angular velocity'),
      nq('application', 'A wheel rolls at 10 m/s. Speed of a point on the rim level with the axle, at the front (m/s)?', 14.14, 0.01, r`It is $\sqrt2R$ from the contact point: $\sqrt2\cdot10\approx14.14$.`, 'Instantaneous axis'),
      mc('concept', 'At the instant shown, what is the velocity of the point where a rolling wheel touches the ground?', [
        ['Zero', 'Correct: no slipping.'],
        ['Equal to the centre’s velocity', 'Rotation subtracts ωR.'],
        ['Twice the centre’s velocity', 'That is the top.'],
        ['Backwards at the centre’s speed', 'Only for a wheel spinning in place.'],
      ], r`$\mathbf v_{\text{cm}}+\boldsymbol\omega\times(-R\hat{\mathbf y})=0$.`, 'Rolling'),
      mc('transfer', 'Why can’t you describe the orientation of a drone by adding up its rotation angles as a vector?', [
        ['Finite rotations do not commute, so the result depends on order', 'Correct; orientation needs a matrix, Euler angles or quaternions.'],
        ['Angles have no units', 'Not the issue.'],
        ['Drones rotate too fast', 'Speed does not matter.'],
        ['Angular velocity is not a vector', 'It is; finite angles are not.'],
      ], 'Rates add; finite turns do not.', 'Non-commuting rotations'),
      mc('interpretation', 'Points along a spoke of a spinning, non-translating wheel have speeds proportional to their distance from the hub. What does that tell you?', [
        [r`The wheel rotates rigidly: $v=\omega r$ with one $\omega$`, 'Correct.'],
        ['The wheel is slipping', 'Slipping concerns the ground contact.'],
        ['The spoke is bending', 'A bending spoke would break the linear rule.'],
        ['The angular velocity changes along the spoke', 'A rigid body has one ω.'],
      ], 'Linear speed profile signals rigid rotation.', 'Rigid rotation', 3),
    ],
  },
  {
    id: 'cm-u4-4-2',
    title: 'The Moment of Inertia Tensor',
    core: r`For rotation about a point, the angular momentum is $\mathbf L=\mathbf I\boldsymbol\omega$, where the **inertia tensor** is the symmetric matrix
$$I_{ij}=\sum m\left(r^2\delta_{ij}-x_ix_j\right).$$
- Diagonal entries such as $I_{zz}=\sum m(x^2+y^2)$ are the moments of inertia about the axes.
- Off-diagonal **products of inertia** such as $I_{xy}=-\sum mxy$ make $\mathbf L$ tilt away from $\boldsymbol\omega$.
- Kinetic energy of rotation: $T=\tfrac12\boldsymbol\omega\cdot\mathbf I\boldsymbol\omega$.

Because $\mathbf I$ is symmetric, it has three perpendicular eigenvectors, the **principal axes**, with eigenvalues $I_1,I_2,I_3$. Spinning about a principal axis gives $\mathbf L\parallel\boldsymbol\omega$. Symmetry axes of a body are principal axes.

**Parallel-axis theorem**: about an axis parallel to one through the centre of mass, at distance $d$, $I=I_{\text{cm}}+Md^2$.

Standard results (about the centre of mass unless stated):

| Body | $I$ |
|---|---|
| Thin rod, length $L$, perpendicular axis | $ML^2/12$ ($ML^2/3$ about an end) |
| Ring or hoop about its axis | $MR^2$ |
| Disc or solid cylinder about its axis | $MR^2/2$ |
| Solid sphere | $2MR^2/5$ |
| Thin spherical shell | $2MR^2/3$ |`,
    terms: [
      ['Inertia tensor', r`The symmetric matrix $\mathbf I$ with $\mathbf L=\mathbf I\boldsymbol\omega$.`],
      ['Principal axes', r`Eigenvectors of $\mathbf I$; spinning about one gives $\mathbf L\parallel\boldsymbol\omega$.`],
      ['Parallel-axis theorem', r`$I=I_{\text{cm}}+Md^2$.`],
    ],
    math: [
      [r`I_{ij}=\sum m\left(r^2\delta_{ij}-x_ix_j\right)`, 'Inertia tensor.'],
      [r`T=\tfrac12\boldsymbol\omega\cdot\mathbf I\boldsymbol\omega`, 'Rotational kinetic energy.'],
    ],
    example: {
      title: 'A tilted dumbbell',
      q: r`Unit masses sit at $(1,1,0)$ and $(-1,-1,0)$. Find $\mathbf I$ about the origin and its principal moments.`,
      a: r`$I_{xx}=\sum m(y^2+z^2)=2$, $I_{yy}=2$, $I_{zz}=\sum m(x^2+y^2)=4$, $I_{xy}=-\sum mxy=-2$. So $\mathbf I=\begin{pmatrix}2&-2&0\\-2&2&0\\0&0&4\end{pmatrix}$, with eigenvalues $0,4,4$. The zero belongs to the axis $(1,1,0)$ through both masses.`,
    },
    pitfall: [r`Angular momentum always points along the angular velocity.`, r`Only about a principal axis. Spin the dumbbell above about the $x$-axis and $\mathbf L=\mathbf I(1,0,0)=(2,-2,0)$, tilted 45° from $\boldsymbol\omega$. Bearings must then supply a torque to turn $\mathbf L$ around with the body.`],
    extension: ['Balancing car wheels', r`A wheel whose spin axis is not a principal axis wobbles: $\mathbf L$ sweeps around and the bearings must push on it every turn. Small weights clipped to the rim move a principal axis onto the axle, and the vibration disappears.`],
    checks: [
      { p: 'A 3 kg rod of length 2 m pivots about one end. Moment of inertia (kg·m²)?', hint: r`$ML^2/3$.`, num: 4, tol: 0, why: r`$3\cdot4/3=4$.` },
      { p: 'A 2 kg disc of radius 1 m turns about a perpendicular axis through its rim. Moment of inertia (kg·m²)?', hint: r`$MR^2/2+MR^2$.`, num: 3, tol: 0, why: r`$1+2=3$.` },
    ],
    qs: [
      nq('application', r`For the dumbbell example, $\boldsymbol\omega=(0,0,1)$ rad/s. What is $L_z$?`, 4, 0.001, r`$L_z=I_{zz}\omega_z=4$; the $z$-axis is principal, so $\mathbf L\parallel\boldsymbol\omega$.`, 'Angular momentum'),
      nq('application', 'A 1 kg solid sphere rolls without slipping at 2 m/s. Total kinetic energy (J)?', 2.8, 0.001, r`$\tfrac12Mv^2+\tfrac12\cdot\tfrac25MR^2(v/R)^2=\tfrac12Mv^2\cdot1.4=2.8$ J.`, 'Rolling energy'),
      nq('application', 'A solid sphere rolls without slipping down a 30° slope. Acceleration (m/s²)?', 3.5, 0.001, r`$a=\dfrac{g\sin\theta}{1+I/MR^2}=\dfrac{4.9}{1.4}=3.5$.`, 'Rolling dynamics'),
      mc('concept', 'When is the angular momentum of a spinning body parallel to its angular velocity?', [
        ['When it spins about a principal axis', 'Correct.'],
        ['Always', 'Products of inertia tilt L.'],
        ['Only for spheres', 'Any body, about a principal axis.'],
        ['Never', 'It is about a principal axis.'],
      ], r`$\mathbf I\boldsymbol\omega=\lambda\boldsymbol\omega$ means eigenvector.`, 'Principal axes'),
      mc('transfer', 'A hoop, a disc and a solid sphere of equal mass and radius roll down the same slope from rest. Which reaches the bottom first?', [
        ['The sphere', r`Correct: the smallest $I/MR^2$ (0.4) leaves most energy for translation.`],
        ['The hoop', r`It has the largest $I/MR^2$ (1), so it is slowest.`],
        ['The disc', 'Its ratio 0.5 is between the others.'],
        ['They tie', 'They would only tie when sliding without friction.'],
      ], r`$a=g\sin\theta/(1+I/MR^2)$.`, 'Rolling race'),
      mc('interpretation', 'An inertia tensor has one eigenvalue equal to zero. What does that tell you about the body?', [
        ['All its mass lies on one line through the origin', 'Correct: like the dumbbell.'],
        ['It is a sphere', 'A sphere has three equal positive eigenvalues.'],
        ['It has no mass', 'The other eigenvalues are positive.'],
        ['It cannot rotate', 'It can; it just has no inertia about that line.'],
      ], r`$I=\sum m r_\perp^2=0$ only if every $r_\perp=0$.`, 'Principal moments', 3),
    ],
  },
  {
    id: 'cm-u4-4-3',
    title: 'Euler’s Equations',
    core: r`In a frame fixed to the body and aligned with its principal axes, $\mathbf I$ is constant and diagonal. The rotating frame adds a term to $d\mathbf L/dt=\boldsymbol\tau$, giving **Euler’s equations**:
$$I_1\dot\omega_1+(I_3-I_2)\,\omega_2\omega_3=\tau_1$$
and the two cyclic versions ($1\to2\to3\to1$).

**Torque-free symmetric body** ($I_1=I_2$):
- $\omega_3$ is constant.
- $(\omega_1,\omega_2)$ rotates around the symmetry axis at the rate
$$\Omega=\frac{I_3-I_1}{I_1}\,\omega_3.$$
- Seen from the body, the spin axis circles the symmetry axis.

**Stability of free rotation** (the tennis-racket or intermediate-axis theorem). Order the moments $I_1<I_2<I_3$ and spin a body about axis 2 at rate $\omega$. Small wobbles then grow like $e^{\lambda t}$ with
$$\lambda=\omega\sqrt{\frac{(I_2-I_1)(I_3-I_2)}{I_1I_3}}.$$
About axis 1 or axis 3, small wobbles oscillate instead. So rotation about the largest or smallest axis is stable, and rotation about the intermediate axis is not.`,
    terms: [
      ['Body frame', 'Axes fixed in the rotating body, along its principal axes.'],
      ['Euler’s equations', 'The rotational equations of motion in the body frame.'],
      ['Intermediate-axis theorem', 'Free rotation about the axis of middle moment is unstable.'],
    ],
    math: [[r`I_1\dot\omega_1=(I_2-I_3)\,\omega_2\omega_3+\tau_1`, 'Euler’s first equation (the others by cycling 1→2→3).']],
    example: {
      title: 'A flipping book',
      q: r`A book has $I_1=1$, $I_2=2$, $I_3=3$ (in some units). It is spun at $\omega=1$ rad/s about axis 2. How fast do wobbles grow?`,
      a: r`$\lambda=1\cdot\sqrt{\frac{(2-1)(3-2)}{1\cdot3}}\approx0.577$ s⁻¹. A small wobble grows by a factor $e$ about every 1.7 s, and the book soon flips.`,
    },
    pitfall: ['A body spinning freely about any axis keeps spinning about that axis.', 'Only about a principal axis, and stably only about the largest or smallest one. Toss a phone spinning about its middle axis and it flips halfway every turn.'],
    extension: ['Explorer 1 and the Earth’s wobble', r`The first US satellite (1958) was spun about its long axis, the axis of least inertia. Its flexible antennas dissipated energy; at fixed $L$, energy $L^2/2I$ is lowest about the axis of greatest $I$, so it ended up tumbling end over end. For the Earth, $(I_3-I_1)/I_1\approx1/305$, so a rigid Earth would wobble with a period of about 305 days. The observed Chandler wobble takes about 433 days because the Earth is not rigid.`],
    checks: [
      { p: r`Symmetric body: $I_1=I_2=2$, $I_3=3$, $\omega_3=4$ rad/s. Body-frame precession rate $\Omega$ (rad/s)?`, hint: r`$(I_3-I_1)\omega_3/I_1$.`, num: 2, tol: 0, why: r`$1\cdot4/2=2$.` },
      { p: r`$I=(1,2,3)$, spinning at 1 rad/s about axis 3. Angular frequency of small wobbles?`, hint: r`$\omega\sqrt{(I_3-I_1)(I_3-I_2)/(I_1I_2)}$.`, num: 1, tol: 0.001, why: r`$\sqrt{2\cdot1/2}=1$: stable oscillation.` },
    ],
    qs: [
      nq('application', r`$I=(2,3,5)$, spinning at 2 rad/s about axis 2. Growth rate $\lambda$ of wobbles (s⁻¹)?`, 0.894, 0.001, r`$2\sqrt{\frac{(3-2)(5-3)}{2\cdot5}}=2\sqrt{0.2}\approx0.894$.`, 'Intermediate-axis instability'),
      nq('application', r`$I=(1,2,3)$, spinning at 1 rad/s about axis 1. Angular frequency of small wobbles?`, 0.577, 0.001, r`$\omega\sqrt{\frac{(I_2-I_1)(I_3-I_1)}{I_2I_3}}=\sqrt{\frac{1\cdot2}{6}}\approx0.577$.`, 'Stable rotation'),
      nq('application', r`A rigid Earth with $(I_3-I_1)/I_1=1/305$ spins once a day. Period of its free wobble (days)?`, 305, 0.5, r`$\Omega=\omega_3/305$, so the period is 305 days.`, 'Free precession'),
      mc('concept', 'A body has principal moments 1, 2 and 3. About which axes is free rotation stable?', [
        ['The axes with moments 1 and 3', 'Correct.'],
        ['Only the axis with moment 2', 'That one is unstable.'],
        ['All three', 'The intermediate axis is unstable.'],
        ['Only the axis with moment 3', 'Axis 1 is also stable for a rigid body.'],
      ], 'Largest and smallest are stable.', 'Intermediate-axis theorem'),
      mc('transfer', 'A satellite with flexible parts is set spinning about its axis of least inertia. What happens over time?', [
        ['Energy loss makes it drift to spinning about its axis of greatest inertia', r`Correct: at fixed $L$, $E=L^2/2I$ is lowest for largest $I$.`],
        ['It keeps spinning as set forever', 'Dissipation changes the spin.'],
        ['It stops spinning', 'L is conserved.'],
        ['It ends up spinning about the intermediate axis', 'That is unstable.'],
      ], 'Dissipation at fixed L drives to maximum I.', 'Energy dissipation'),
      mc('interpretation', r`In a simulation of a free body, $\omega_1$ and $\omega_3$ stay tiny for a while, then suddenly grow and reverse $\omega_2$, repeatedly. What is going on?`, [
        ['The body is spinning about its intermediate axis and flipping', 'Correct: the tennis-racket effect.'],
        ['The integrator is broken', 'This is real physics.'],
        ['An external torque is acting', 'It happens with no torque.'],
        ['The body is spinning about its largest axis', 'That would stay stable.'],
      ], 'Periodic flips are the signature of the intermediate axis.', 'Intermediate-axis theorem', 3),
    ],
  },
  {
    id: 'cm-u4-4-4',
    title: 'Torque-Free Motion and the Spinning Top',
    core: r`**Torque-free motion.** With no torque, $\mathbf L$ is fixed in space. For a symmetric body ($I_1=I_2$), the symmetry axis and $\boldsymbol\omega$ both circle steadily around $\mathbf L$. Seen from space, the axis goes around at
$$\Omega_{\text{space}}=\frac{L}{I_1}.$$

**The heavy top.** A spinning top with its tip fixed feels a gravitational torque. Its centre of mass is a distance $d$ from the tip. The torque $\boldsymbol\tau=\mathbf r\times M\mathbf g$ is horizontal, perpendicular to $\mathbf L$. It turns $\mathbf L$ sideways instead of tipping the top over. For a fast top, $L\approx I_3\omega_3$, and the axis **precesses** at
$$\Omega_p=\frac{Mgd}{I_3\omega_3}.$$
- Faster spin means slower precession.
- On top of the precession the axis can bob up and down: **nutation**.
- A top spinning upright (a “sleeping” top) is stable only if
$$I_3^2\omega_3^2>4I_1Mgd.$$
Friction slows it, it drops below this speed, and it starts to wobble.

A gyroscope works the same way. Its large spin angular momentum resists changes of direction, which is why gyroscopes are used to hold orientation.`,
    terms: [
      ['Precession', r`Slow rotation of the spin axis about the vertical (or about $\mathbf L$).`],
      ['Nutation', 'Nodding of the spin axis superimposed on the precession.'],
      ['Sleeping top', 'A top spinning upright without precessing.'],
    ],
    math: [
      [r`\Omega_p=\frac{Mgd}{I_3\omega_3}`, 'Precession rate of a fast heavy top.'],
      [r`I_3^2\omega_3^2>4I_1Mgd`, 'Condition for a stable sleeping top.'],
    ],
    example: {
      title: 'A toy gyroscope',
      q: r`A 0.5 kg disc gyroscope ($R=5$ cm, so $I_3=\tfrac12MR^2=6.25\times10^{-4}$ kg·m²) spins at 200 rad/s with its centre 10 cm from the pivot. Precession rate?`,
      a: r`$\Omega_p=\dfrac{0.5\cdot9.8\cdot0.1}{6.25\times10^{-4}\cdot200}=\dfrac{0.49}{0.125}=3.92$ rad/s, one turn every 1.6 s.`,
    },
    pitfall: ['A spinning top does not fall because spinning cancels gravity.', r`Gravity still acts and still exerts a torque. The torque changes the direction of the large angular momentum, so the axis swings sideways (precesses) instead of falling.`],
    extension: ['The precession of the equinoxes', r`The Sun and Moon pull on the Earth’s equatorial bulge, exerting a torque on the spinning Earth. The axis precesses once in about 26 000 years, so the pole star changes: in about 12 000 years it will be near Vega.`],
    checks: [
      { p: r`$M=1$ kg, $d=0.1$ m, $I_3=0.01$ kg·m², $\omega_3=98$ rad/s. Precession rate (rad/s)?`, hint: r`$Mgd/I_3\omega_3$.`, num: 1, tol: 0.001, why: r`$0.98/0.98=1$.` },
      { p: r`Torque-free symmetric body with $I_1=2$ and $L=6$. Space precession rate of its axis?`, hint: r`$L/I_1$.`, num: 3, tol: 0, why: r`$6/2=3$.` },
    ],
    qs: [
      nq('application', 'For the gyroscope example (Ω = 3.92 rad/s), how long is one precession turn (s)?', 1.603, 0.002, r`$2\pi/3.92\approx1.603$ s.`, 'Precession'),
      nq('application', r`A top has $M=0.1$ kg, $d=0.04$ m, $I_1=2\times10^{-4}$ and $I_3=1\times10^{-4}$ kg·m². Minimum spin for it to sleep upright (rad/s)?`, 56, 0.1, r`$\omega_3>\dfrac{2\sqrt{I_1Mgd}}{I_3}=\dfrac{2\sqrt{7.84\times10^{-6}}}{10^{-4}}=56$ rad/s.`, 'Sleeping top'),
      nq('application', 'The gyroscope in the example is spun up to 400 rad/s. New precession rate (rad/s)?', 1.96, 0.001, r`$\Omega_p\propto1/\omega_3$, so it halves to 1.96 rad/s.`, 'Precession'),
      mc('concept', 'Why does a fast top precess instead of falling over?', [
        ['The gravitational torque is horizontal and perpendicular to L, so it turns L sideways', 'Correct.'],
        ['Spinning makes gravity weaker', 'Gravity is unchanged.'],
        ['Air pressure supports the spinning top', 'It works in a vacuum.'],
        ['Friction at the tip holds it up', 'Friction slows the spin; it does not cause precession.'],
      ], r`$d\mathbf L=\boldsymbol\tau\,dt$ is sideways.`, 'Gyroscopic precession'),
      mc('transfer', 'Why do rifle barrels have spiral grooves that spin the bullet?', [
        ['The spin angular momentum resists aerodynamic torques, keeping the bullet pointing forwards', 'Correct: gyroscopic stability.'],
        ['Spinning makes the bullet faster', 'Spin does not add forward speed.'],
        ['Spinning reduces gravity on the bullet', 'Gravity is unchanged.'],
        ['The grooves seal the gas', 'That is a side effect, not the purpose of the twist.'],
      ], 'A large L needs a large torque to turn quickly.', 'Gyroscopic stability'),
      mc('interpretation', 'A toy top slows down from friction. Its precession becomes faster and it begins to wobble. Why?', [
        [r`$\Omega_p\propto1/\omega_3$, and below the sleeping threshold the upright position becomes unstable`, 'Correct.'],
        ['Its mass increases', 'Mass is constant.'],
        ['Gravity grows as it slows', 'Gravity is constant.'],
        ['The tip has moved', 'The fixed-tip model still applies.'],
      ], 'Slower spin, faster precession, then instability.', 'Heavy top', 3),
    ],
  },
];

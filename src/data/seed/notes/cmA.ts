import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Classical Mechanics Units 1 and 2: Newtonian mechanics and conservation laws. Take g = 9.8 m/s². */
export const cmA: NoteSpec[] = [
  {
    id: 'cm-u1-1-1',
    title: 'Kinematics in Vector Form',
    core: r`The **position vector** $\mathbf r(t)$ locates a particle. Its derivatives are the **velocity** $\mathbf v=\dot{\mathbf r}$ and **acceleration** $\mathbf a=\ddot{\mathbf r}$. Each Cartesian component can be treated separately, which is why a projectile is just two one-dimensional motions: constant velocity sideways and constant acceleration $-g$ vertically.

**Polar coordinates.** In the plane, use unit vectors $\hat{\mathbf r}$ (outwards) and $\hat{\boldsymbol\theta}$ (around). They turn as the particle moves, so their derivatives add terms:
$$\mathbf v=\dot r\,\hat{\mathbf r}+r\dot\theta\,\hat{\boldsymbol\theta},\qquad \mathbf a=(\ddot r-r\dot\theta^2)\,\hat{\mathbf r}+(r\ddot\theta+2\dot r\dot\theta)\,\hat{\boldsymbol\theta}.$$
- $-r\dot\theta^2$ is the **centripetal** term. For uniform circular motion it is the whole acceleration, $a=v^2/r=r\omega^2$, pointing to the centre.
- $2\dot r\dot\theta$ appears when the radius changes while the particle turns.

When $\mathbf a\perp\mathbf v$ the speed is constant: acceleration only turns the velocity.`,
    terms: [
      ['Position vector', r`$\mathbf r(t)$, from a fixed origin to the particle.`],
      ['Centripetal acceleration', r`$v^2/r$ towards the centre of a circular path.`],
      ['Polar unit vectors', r`$\hat{\mathbf r}$ and $\hat{\boldsymbol\theta}$, which rotate with the particle.`],
    ],
    math: [[r`\mathbf a=(\ddot r-r\dot\theta^2)\,\hat{\mathbf r}+(r\ddot\theta+2\dot r\dot\theta)\,\hat{\boldsymbol\theta}`, 'Acceleration in polar coordinates.']],
    example: {
      title: 'Differentiate a path',
      q: r`$\mathbf r(t)=(2t^2,\ 3t,\ 0)$ m. Find the speed and acceleration at $t=1$ s.`,
      a: r`$\mathbf v=(4t,3,0)$, so at $t=1$ the speed is $\sqrt{16+9}=5$ m/s. $\mathbf a=(4,0,0)$ m/s², constant.`,
    },
    pitfall: [r`In polar coordinates, $\mathbf a=\ddot r\,\hat{\mathbf r}+\ddot\theta\,\hat{\boldsymbol\theta}$.`, r`The unit vectors rotate, so extra terms appear: $-r\dot\theta^2$ (centripetal) and $2\dot r\dot\theta$. A particle moving in a circle at constant speed has $\ddot r=\ddot\theta=0$ but is still accelerating.`],
    extension: ['Why astronauts float', r`The International Space Station moves at about 7.66 km/s on a circle of radius about 6780 km, so its centripetal acceleration $v^2/r\approx8.7$ m/s² is nearly full surface gravity. Astronauts float because they and the station fall together.`],
    checks: [
      { p: r`For $\mathbf r(t)=(2t^2,3t,0)$, what is the speed at $t=1$?`, hint: r`$|\dot{\mathbf r}|$.`, num: 5, tol: 0, why: r`$\sqrt{4^2+3^2}=5$.` },
      { p: 'A car takes a 20 m radius curve at 10 m/s. Centripetal acceleration (m/s²)?', hint: r`$v^2/r$.`, num: 5, tol: 0, why: r`$100/20=5$.` },
    ],
    qs: [
      nq('application', 'A ball is launched at 20 m/s, 30° above level ground. How far away does it land (m)?', 35.35, 0.05, r`$R=\dfrac{v^2\sin2\theta}{g}=\dfrac{400\sin60^\circ}{9.8}\approx35.35$ m.`, 'Projectile motion'),
      nq('application', 'Same launch: what maximum height does it reach (m)?', 5.102, 0.005, r`$h=\dfrac{(v\sin\theta)^2}{2g}=\dfrac{100}{19.6}\approx5.10$ m.`, 'Projectile motion'),
      nq('application', r`A bead slides out along a rod turning at $\dot\theta=2$ rad/s, with $r=t$ m. What is the $\hat{\boldsymbol\theta}$ component of its acceleration at $t=1$ s (m/s²)?`, 4, 0.001, r`$r\ddot\theta+2\dot r\dot\theta=0+2\cdot1\cdot2=4$.`, 'Polar coordinates'),
      mc('concept', 'A particle moves on a circle at constant speed. Which is true?', [
        ['Its acceleration points to the centre and is perpendicular to its velocity', 'Correct.'],
        ['Its acceleration is zero', 'The direction of v changes.'],
        ['Its acceleration is along the velocity', 'That would change the speed.'],
        ['Its velocity points to the centre', 'Velocity is tangent to the path.'],
      ], 'Constant speed, changing direction: centripetal acceleration.', 'Circular motion'),
      mc('transfer', 'Astronauts on the International Space Station appear weightless. Why?', [
        ['They and the station are in free fall together, with gravity supplying the centripetal acceleration', 'Correct.'],
        ['Gravity is almost zero at that height', r`At 400 km gravity is still about 90% of its surface value.`],
        ['The station’s motors cancel gravity', 'No motor force is needed for orbit.'],
        ['Air pressure inside the station holds them up', 'Pressure acts equally on all sides.'],
      ], 'Orbit is free fall with sideways speed.', 'Free fall'),
      mc('interpretation', r`At some instant $\mathbf a\cdot\mathbf v=0$ with $\mathbf a\neq\mathbf 0$. What is happening to the speed at that instant?`, [
        ['It is not changing; only the direction is changing', r`Correct: $\frac{d}{dt}|\mathbf v|^2=2\mathbf a\cdot\mathbf v=0$.`],
        ['It is increasing', r`That needs $\mathbf a\cdot\mathbf v>0$.`],
        ['It is decreasing', r`That needs $\mathbf a\cdot\mathbf v<0$.`],
        ['The particle is at rest', 'Rest would make v = 0.'],
      ], 'The component of a along v changes the speed.', 'Tangential and normal acceleration', 3),
    ],
  },
  {
    id: 'cm-u1-1-2',
    title: 'Newton’s Laws',
    core: r`Newton’s laws hold in **inertial frames**, frames in which a free particle moves with constant velocity.
1. **First law**: with no net force, velocity is constant.
2. **Second law**: $\mathbf F_{\text{net}}=\dfrac{d\mathbf p}{dt}$, which is $m\mathbf a$ for constant mass.
3. **Third law**: forces come in pairs, $\mathbf F_{AB}=-\mathbf F_{BA}$, equal in size, opposite in direction, acting on **different** bodies.

Any frame moving at constant velocity relative to an inertial frame is also inertial (**Galilean relativity**): velocities differ by a constant, accelerations agree.

Method: isolate each body, list every force on it, and write $\sum\mathbf F=m\mathbf a$ component by component. Connected bodies share constraints (a taut string gives equal accelerations).`,
    terms: [
      ['Inertial frame', 'A frame in which free particles move with constant velocity.'],
      ['Momentum', r`$\mathbf p=m\mathbf v$.`],
      ['Third-law pair', 'Two forces of the same interaction, acting on different bodies.'],
    ],
    math: [[r`\mathbf F_{\text{net}}=\frac{d\mathbf p}{dt}`, 'Newton’s second law.']],
    example: {
      title: 'A scale in a lift',
      q: 'A 70 kg person stands on a scale in a lift accelerating upwards at 2 m/s². What does the scale read (N)?',
      a: r`$N-mg=ma$, so $N=m(g+a)=70\cdot11.8=826$ N. The person feels heavier; in free fall ($a=-g$) the scale would read 0.`,
    },
    pitfall: ['The normal force on a book is the third-law partner of its weight.', 'The weight’s partner is the book’s pull on the Earth. The normal force and the weight act on the same body; they balance only when the book does not accelerate vertically.'],
    extension: ['Newton’s second law as dp/dt', r`Written as $\mathbf F=d\mathbf p/dt$, the law covers bodies whose mass changes, such as rockets, provided the momentum of the mass that leaves or arrives is counted too.`],
    checks: [
      { p: 'A 20 N net force acts on a 5 kg crate. Acceleration (m/s²)?', hint: r`$a=F/m$.`, num: 4, tol: 0, why: r`$20/5=4$.` },
      { p: 'What does a bathroom scale read for a person in a lift falling freely (N)?', hint: r`$N=m(g+a)$ with $a=-g$.`, num: 0, tol: 0, why: 'Apparent weightlessness.' },
    ],
    qs: [
      nq('application', 'An Atwood machine has masses 3 kg and 5 kg over a light pulley. Acceleration (m/s²)?', 2.45, 0.005, r`$a=\dfrac{(m_2-m_1)g}{m_1+m_2}=\dfrac{2\cdot9.8}{8}=2.45$.`, 'Connected bodies'),
      nq('application', 'Same Atwood machine: string tension (N)?', 36.75, 0.01, r`$T=\dfrac{2m_1m_2g}{m_1+m_2}=\dfrac{30\cdot9.8}{8}=36.75$ N.`, 'Tension'),
      nq('application', 'A 30 N push acts on a 2 kg block that pushes a 4 kg block on a frictionless floor. Contact force between them (N)?', 20, 0.001, r`$a=30/6=5$ m/s²; the 4 kg block needs $4\cdot5=20$ N.`, 'Contact forces'),
      mc('concept', 'A horse pulls a cart forwards. By the third law the cart pulls the horse back equally. Why can they move?', [
        ['The two forces act on different bodies; the horse moves because the ground pushes it forwards harder than the cart pulls back', 'Correct.'],
        ['The horse’s force is slightly larger', 'Third-law forces are exactly equal.'],
        ['Third-law forces cancel, so they cannot move', 'Forces on different bodies cannot cancel.'],
        ['The cart has less mass', 'Mass does not change the third law.'],
      ], 'Third-law pairs act on different bodies.', 'Third law'),
      mc('transfer', 'How does a rocket accelerate in empty space, with nothing to push against?', [
        ['It pushes exhaust backwards; the exhaust pushes the rocket forwards', 'Correct: a third-law pair.'],
        ['It pushes against the vacuum', 'A vacuum exerts no force.'],
        ['It cannot accelerate in space', 'Rockets work best in space.'],
        ['Gravity of the exhaust pulls it forwards', 'Negligible and backwards.'],
      ], 'Momentum is thrown backwards.', 'Action and reaction'),
      mc('interpretation', 'A car drives at constant velocity on a level road. What is the net force on it?', [
        ['Zero: the drive force balances drag and rolling resistance', 'Correct.'],
        ['Forwards, equal to the engine force', 'Then it would accelerate.'],
        ['Backwards, because of friction', 'Then it would slow down.'],
        ['Equal to its weight', 'Weight is balanced by the road.'],
      ], 'Constant velocity means zero net force.', 'First law'),
    ],
  },
  {
    id: 'cm-u1-1-3',
    title: 'Forces and Free-Body Analysis',
    core: r`A **free-body diagram** shows one body and every force on it, nothing else. The common forces:
- **Weight** $m\mathbf g$, downwards.
- **Normal force** $N$, perpendicular to the contact surface; it takes whatever value prevents interpenetration.
- **Friction**, parallel to the surface. Kinetic: $f_k=\mu_kN$, opposing sliding. Static: $f_s\le\mu_sN$, whatever is needed to prevent sliding, up to that maximum.
- **Tension** along a string; for a light string over a frictionless pulley it is the same everywhere.
- **Spring force** $-kx$.

Choose axes along the motion. On an incline of angle $\theta$, the weight splits into $mg\sin\theta$ down the slope and $mg\cos\theta$ into it.

For circular motion the net inward force must equal $mv^2/r$. That “centripetal force” is not a new force: it is supplied by tension, gravity, friction or a normal force.`,
    terms: [
      ['Free-body diagram', 'A sketch of one body with all forces acting on it.'],
      ['Coefficient of friction', r`$\mu_s$ (static) or $\mu_k$ (kinetic), the ratio of friction to normal force.`],
      ['Centripetal force', r`The net inward force $mv^2/r$, supplied by real forces.`],
    ],
    math: [[r`a=g(\sin\theta-\mu_k\cos\theta)`, 'Block sliding down an incline with kinetic friction.']],
    example: {
      title: 'Sliding down a slope',
      q: r`A block slides down a $30^\circ$ incline with $\mu_k=0.2$. Find its acceleration.`,
      a: r`Along the slope: $ma=mg\sin30^\circ-\mu_kmg\cos30^\circ$. So $a=9.8(0.5-0.2\cdot0.866)\approx3.20$ m/s². The mass cancels.`,
    },
    pitfall: [r`Static friction always equals $\mu_sN$.`, r`$\mu_sN$ is only the maximum. A box at rest on a level floor with nobody pushing feels no friction at all.`],
    extension: ['Why anti-lock brakes help', r`For tyres, $\mu_s$ is larger than $\mu_k$. A rolling tyre grips with static friction; a locked, skidding tyre uses kinetic friction. ABS keeps the wheels rolling, giving more braking force and steering control.`],
    checks: [
      { p: r`A box starts to slide when the incline reaches $\theta$ with $\tan\theta=\mu_s=0.5$. What is $\theta$ in degrees?`, hint: r`$\arctan0.5$.`, num: 26.57, tol: 0.05, why: r`At the threshold $mg\sin\theta=\mu_smg\cos\theta$.` },
      { p: r`Normal force on a 2 kg block on a $30^\circ$ incline (N)?`, hint: r`$mg\cos\theta$.`, num: 16.97, tol: 0.02, why: r`$2\cdot9.8\cdot0.866\approx16.97$.` },
    ],
    qs: [
      nq('application', r`Block on a $30^\circ$ incline, $\mu_k=0.2$. Acceleration down the slope (m/s²)?`, 3.20, 0.01, r`$9.8(\sin30^\circ-0.2\cos30^\circ)\approx3.20$.`, 'Inclines'),
      nq('application', 'At what bank angle (degrees) can a car take a 50 m radius curve at 15 m/s with no friction needed?', 24.66, 0.05, r`$\tan\theta=v^2/(rg)=225/490$, $\theta\approx24.66^\circ$.`, 'Banked curves'),
      nq('application', 'A car goes over the top of a hill of radius 20 m. Above what speed (m/s) do its wheels leave the road?', 14.0, 0.02, r`$N=m(g-v^2/r)=0$ at $v=\sqrt{gr}=\sqrt{196}=14$ m/s.`, 'Circular motion'),
      mc('concept', 'A 10 kg crate rests on a floor with μₛ = 0.5. You push horizontally with 20 N and it does not move. What is the friction force?', [
        ['20 N, opposing your push', 'Correct: static friction matches the push.'],
        ['49 N', 'That is the maximum, μₛmg.'],
        ['0 N', 'Then the crate would accelerate.'],
        ['98 N', 'That is the weight.'],
      ], 'Static friction is only as large as needed.', 'Static friction'),
      mc('transfer', 'A bucket of water is swung in a vertical circle. At the top, why does the water stay in?', [
        ['If v² / r ≥ g, gravity alone is not enough to supply the centripetal force, so the bucket must push down too', 'Correct: the water needs the bottom to push it.'],
        ['A centrifugal force pushes it up', 'In the ground frame there is no such force.'],
        ['Water is too heavy to fall', 'It would fall at low speed.'],
        ['Air pressure holds it', 'Air pressure is not the reason.'],
      ], 'The normal force supplies what gravity cannot.', 'Vertical circles'),
      mc('interpretation', 'A free-body diagram for a box being dragged by a rope at an angle shows its weight, the rope tension, friction and the normal force. Why is N smaller than mg here?', [
        ['The upward component of the tension carries part of the weight', 'Correct.'],
        ['Friction lifts the box', 'Friction is horizontal.'],
        ['The box is accelerating downwards', 'It stays on the floor.'],
        ['N always equals mg', 'Only when nothing else acts vertically.'],
      ], 'N adjusts to the vertical balance.', 'Normal force'),
    ],
  },
  {
    id: 'cm-u1-1-4',
    title: 'Motion with Drag',
    core: r`A body moving through a fluid feels a **drag** force opposing its velocity.
- **Linear drag** $F=-bv$ dominates for small, slow objects (dust, droplets, cells): low Reynolds number.
- **Quadratic drag** $F=-cv^2$, with $c=\tfrac12\rho C_DA$, dominates for everyday objects (balls, cars, skydivers).

Falling from rest with **linear drag**, $m\dot v=mg-bv$. This is a first-order linear ODE with solution
$$v(t)=v_t\left(1-e^{-t/\tau}\right),\qquad v_t=\frac{mg}{b},\quad \tau=\frac mb.$$

With **quadratic drag**, $m\dot v=mg-cv^2$ is separable:
$$v(t)=v_t\tanh\frac{gt}{v_t},\qquad v_t=\sqrt{\frac{mg}{c}}.$$

At **terminal velocity** $v_t$ the drag balances the weight, so the net force and the acceleration are zero.`,
    terms: [
      ['Terminal velocity', 'The speed at which drag balances weight.'],
      ['Drag coefficient', r`$C_D$ in $F=\tfrac12\rho C_DAv^2$; depends on shape.`],
      ['Time constant', r`$\tau=m/b$ for linear drag.`],
    ],
    math: [
      [r`v(t)=\frac{mg}{b}\left(1-e^{-bt/m}\right)`, 'Linear drag from rest.'],
      [r`v(t)=v_t\tanh\frac{gt}{v_t},\quad v_t=\sqrt{mg/c}`, 'Quadratic drag from rest.'],
    ],
    example: {
      title: 'A skydiver',
      q: r`An 80 kg skydiver has $c=0.25$ kg/m. Find the terminal speed.`,
      a: r`$v_t=\sqrt{mg/c}=\sqrt{784/0.25}=56$ m/s (about 200 km/h). Spreading out raises $c$ and lowers $v_t$; a parachute raises $c$ about a hundredfold.`,
    },
    pitfall: ['At terminal velocity there is no force on the body.', 'Gravity and drag both still act; they are equal and opposite, so the net force is zero.'],
    extension: ['Small things fall slowly', r`For a small sphere in a viscous fluid, Stokes drag is $6\pi\eta Rv$ while the weight grows like $R^3$. So $v_t\propto R^2$: a droplet ten times smaller falls a hundred times slower. That is why clouds float.`],
    checks: [
      { p: r`Linear drag, $m=2$ kg, $b=0.5$ kg/s. Time constant $\tau$ (s)?`, hint: r`$m/b$.`, num: 4, tol: 0, why: r`$2/0.5=4$ s.` },
      { p: r`Same object: terminal velocity (m/s)?`, hint: r`$mg/b$.`, num: 39.2, tol: 0.01, why: r`$19.6/0.5=39.2$.` },
    ],
    qs: [
      nq('application', r`Same object ($m=2$, $b=0.5$) dropped from rest: speed after one time constant (m/s)?`, 24.78, 0.02, r`$39.2(1-e^{-1})\approx24.78$.`, 'Linear drag'),
      nq('application', r`The 80 kg skydiver ($c=0.25$) falls from rest. Speed after 5 s (m/s)?`, 39.42, 0.05, r`$56\tanh(49/56)\approx56\cdot0.7039\approx39.42$.`, 'Quadratic drag'),
      nq('application', r`If the skydiver doubles their area (so $c$ doubles), what is the new terminal speed (m/s)?`, 39.6, 0.05, r`$v_t\propto1/\sqrt c$: $56/\sqrt2\approx39.6$.`, 'Scaling'),
      mc('concept', 'A ball falls at its terminal velocity. Which statement is right?', [
        ['Drag equals weight, so the acceleration is zero', 'Correct.'],
        ['There is no force on the ball', 'Two forces act and cancel.'],
        ['Drag is larger than weight', 'Then the ball would slow down.'],
        ['The ball is still accelerating at g', 'Drag cancels gravity.'],
      ], 'Terminal velocity = force balance.', 'Terminal velocity'),
      mc('transfer', 'Why do cloud droplets stay aloft while raindrops fall fast?', [
        ['With linear (Stokes) drag, terminal speed grows like radius², so tiny droplets fall extremely slowly', 'Correct.'],
        ['Small droplets have no weight', 'Their weight is small, not zero.'],
        ['Clouds are lighter than air', 'Droplets are denser than air.'],
        ['Drag does not act on small droplets', 'It dominates for them.'],
      ], 'Scaling of drag and weight with size.', 'Stokes drag'),
      mc('interpretation', 'A graph of a falling object’s speed rises steeply and then levels off. What does the levelling off show?', [
        ['Drag grows with speed until it balances the weight', 'Correct.'],
        ['Gravity weakens with height', 'Not over everyday heights.'],
        ['The object has hit the ground', 'Then speed would drop to zero.'],
        ['Its mass decreases', 'Mass is constant.'],
      ], 'The approach to terminal velocity.', 'Reading v(t)'),
    ],
  },
  {
    id: 'cm-u1-1-5',
    title: 'Non-Inertial Frames',
    core: r`In a frame that accelerates or rotates, Newton’s second law holds only if we add **fictitious forces**, which have no physical source and no third-law partner.

**Linearly accelerating frame** with acceleration $\mathbf A$: add $-m\mathbf A$.

**Frame rotating** with constant angular velocity $\boldsymbol\Omega$:
$$m\ddot{\mathbf r}=\mathbf F-2m\,\boldsymbol\Omega\times\dot{\mathbf r}-m\,\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r).$$
- The **centrifugal** force $-m\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)$ points away from the axis with size $m\Omega^2\rho$, where $\rho$ is the distance from the axis.
- The **Coriolis** force $-2m\boldsymbol\Omega\times\dot{\mathbf r}$ acts only on moving bodies. It deflects them sideways: to the right in the northern hemisphere.

The Earth turns with $\Omega=2\pi/(23.93\text{ h})\approx7.29\times10^{-5}$ rad/s. A **Foucault pendulum** at latitude $\lambda$ has its swing plane turn once every $(23.93\text{ h})/\sin\lambda$.`,
    terms: [
      ['Fictitious force', 'An apparent force that appears only in a non-inertial frame.'],
      ['Centrifugal force', r`$m\Omega^2\rho$ outwards from the axis, in a rotating frame.`],
      ['Coriolis force', r`$-2m\boldsymbol\Omega\times\mathbf v$, on bodies moving in a rotating frame.`],
    ],
    math: [[r`m\ddot{\mathbf r}=\mathbf F-2m\boldsymbol\Omega\times\dot{\mathbf r}-m\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)`, 'Newton’s law in a rotating frame.']],
    example: {
      title: 'Foucault’s pendulum in Istanbul',
      q: r`Istanbul lies at about $41^\circ$ N. How long does a Foucault pendulum there take to turn its swing plane once around?`,
      a: r`$T=\dfrac{23.93\text{ h}}{\sin41^\circ}\approx\dfrac{23.93}{0.656}\approx36.5$ h. At the pole it would take one sidereal day; at the equator it would not turn at all.`,
    },
    pitfall: ['Centrifugal force pushes a car outwards on a curve.', 'In the ground frame there is no outward force: the car tends to go straight and friction pulls it inwards. The centrifugal force appears only when you describe the motion from the car’s rotating frame.'],
    extension: ['Weather and the Coriolis force', r`Air flowing towards a low-pressure centre is deflected to the right in the northern hemisphere, so it circulates anticlockwise. That is why hurricanes turn anticlockwise north of the equator and clockwise south of it. Bathtub drains are far too small for the effect to dominate.`],
    checks: [
      { p: 'A plumb line hangs in a car accelerating at 3 m/s². By how many degrees does it tilt from vertical?', hint: r`$\tan\theta=a/g$.`, num: 17.02, tol: 0.05, why: r`$\arctan(3/9.8)\approx17.0^\circ$.` },
      { p: r`Centrifugal acceleration at the equator, $\Omega^2R$ with $\Omega=7.292\times10^{-5}$ rad/s and $R=6.378\times10^6$ m (m/s²)?`, hint: 'Multiply.', num: 0.0339, tol: 0.0005, why: r`About $0.034$ m/s², roughly 0.3% of g.` },
    ],
    qs: [
      nq('application', 'How long (hours) does a Foucault pendulum at the North Pole take to turn its plane once? (Use a sidereal day of 23.93 h.)', 23.93, 0.01, r`$\sin90^\circ=1$.`, 'Foucault pendulum'),
      nq('application', r`A puck slides at 10 m/s on ice at the North Pole. Coriolis acceleration $2\Omega v$ in mm/s² ($\Omega=7.29\times10^{-5}$ rad/s)?`, 1.458, 0.005, r`$2\cdot7.29\times10^{-5}\cdot10\approx1.458\times10^{-3}$ m/s².`, 'Coriolis force'),
      nq('application', 'A space station of radius 100 m spins to give 1 g at its rim. How many revolutions per minute?', 2.99, 0.01, r`$\Omega=\sqrt{g/r}\approx0.313$ rad/s $\approx2.99$ rpm.`, 'Artificial gravity'),
      mc('concept', 'What distinguishes a fictitious force from a real one?', [
        ['It has no third-law partner and appears only in non-inertial frames', 'Correct.'],
        ['It is always smaller than real forces', 'Centrifugal forces can be huge.'],
        ['It cannot accelerate anything', 'In its frame it produces real-looking accelerations.'],
        ['It only acts on moving bodies', 'Only the Coriolis force needs motion.'],
      ], 'Fictitious forces come from the frame, not from another body.', 'Fictitious forces'),
      mc('transfer', 'In which direction do hurricanes rotate in the northern hemisphere, and why?', [
        ['Anticlockwise: inflowing air is deflected to the right by the Coriolis force', 'Correct.'],
        ['Clockwise: the centrifugal force throws air outwards', 'The Coriolis deflection decides the sense.'],
        ['Either way at random', 'The sense is set by the Earth’s rotation.'],
        ['They do not rotate', 'They do.'],
      ], 'Coriolis deflection organises large-scale flows.', 'Coriolis in weather'),
      mc('interpretation', 'Inside a freely falling lift, a dropped key floats beside you. How is this explained in the lift’s frame?', [
        ['The fictitious force −mA = +mg cancels gravity exactly', 'Correct: effective gravity is zero.'],
        ['Gravity stops acting inside the lift', 'Gravity still acts.'],
        ['Air holds the key up', 'Air plays no role.'],
        ['The key has no mass while falling', 'Mass is unchanged.'],
      ], 'Free-falling frames feel no gravity: the seed of Einstein’s equivalence principle.', 'Accelerating frames', 3),
    ],
  },
  {
    id: 'cm-u2-2-1',
    title: 'Momentum and Impulse',
    core: r`The **impulse** of a force is $\mathbf J=\int\mathbf F\,dt$, and it equals the change of momentum: $\mathbf J=\Delta\mathbf p$.

For a **system** of particles the internal forces cancel in third-law pairs, so
$$\frac{d\mathbf P}{dt}=\mathbf F_{\text{ext}},\qquad \mathbf P=\sum m_i\mathbf v_i=M\dot{\mathbf R},$$
where $\mathbf R=\frac1M\sum m_i\mathbf r_i$ is the **centre of mass**. The centre of mass moves like a single particle of mass $M$ under the external force. With no external force, total momentum is **conserved**.

**Rockets.** A rocket ejecting exhaust at speed $u$ relative to itself, with no external force, gains
$$\Delta v=u\ln\frac{m_0}{m_1}$$
(the Tsiolkovsky equation), where $m_0$ and $m_1$ are the initial and final masses.`,
    terms: [
      ['Impulse', r`$\int\mathbf F\,dt$, equal to the change in momentum.`],
      ['Centre of mass', r`$\mathbf R=\sum m_i\mathbf r_i/M$.`],
      ['Rocket equation', r`$\Delta v=u\ln(m_0/m_1)$.`],
    ],
    math: [[r`\mathbf J=\int_{t_1}^{t_2}\mathbf F\,dt=\Delta\mathbf p`, 'Impulse–momentum theorem.']],
    example: {
      title: 'Hitting a ball',
      q: 'A 0.15 kg ball arrives at 40 m/s and leaves the bat at 50 m/s in the opposite direction. Find the impulse and the average force if contact lasts 1 ms.',
      a: r`$J=0.15\,(50-(-40))=13.5$ N·s. Average force $13.5/0.001=13\,500$ N, about 9000 times the ball’s weight.`,
    },
    pitfall: ['Momentum is conserved only if nothing moves.', 'Momentum is conserved whenever the external force is zero, however violently the parts move or break up.'],
    extension: ['Staging rockets', r`Because $\Delta v$ depends on the logarithm of the mass ratio, a single stage struggles to reach orbit. Dropping empty tanks (staging) resets the mass ratio, which is why orbital rockets have two or three stages.`],
    checks: [
      { p: 'A 5 N force acts for 3 s. Impulse (N·s)?', hint: r`$F\Delta t$.`, num: 15, tol: 0, why: r`$5\cdot3=15$.` },
      { p: 'A 2 kg mass at x = 0 and a 3 kg mass at x = 5 m. Centre of mass x (m)?', hint: r`$\sum m_ix_i/M$.`, num: 3, tol: 0, why: r`$15/5=3$.` },
    ],
    qs: [
      nq('application', 'A rocket has exhaust speed 3000 m/s and burns until its mass is one quarter of the start. Δv (m/s)?', 4158.9, 1, r`$3000\ln4\approx4159$ m/s.`, 'Rocket equation'),
      nq('application', 'A 4 kg rifle fires a 10 g bullet at 400 m/s. Recoil speed (m/s)?', 1, 0.001, r`$0=4V-0.01\cdot400$, so $V=1$ m/s backwards.`, 'Recoil'),
      nq('application', 'A force rises linearly from 0 to 1000 N and back to 0 over 0.02 s, acting on a 0.5 kg ball at rest. Final speed (m/s)?', 20, 0.01, r`Area of the triangle: $\tfrac12\cdot0.02\cdot1000=10$ N·s; $v=10/0.5=20$ m/s.`, 'Impulse as area'),
      mc('concept', 'Two skaters push off each other on frictionless ice. What happens to their total momentum?', [
        ['It stays zero: the internal forces cancel', 'Correct.'],
        ['It increases, because they both move', 'Their momenta are equal and opposite.'],
        ['It depends on who pushes harder', 'Third-law forces are equal.'],
        ['It is not defined', 'It is the sum of their momenta.'],
      ], 'Internal forces cannot change total momentum.', 'Conservation'),
      mc('transfer', 'Why do airbags reduce injuries in a crash?', [
        ['They stretch the stopping time, so the same impulse needs a smaller force', 'Correct.'],
        ['They reduce the change in momentum', 'The passenger still stops.'],
        ['They make the car stop faster', 'They act on the passenger.'],
        ['They absorb the passenger’s momentum without force', 'Stopping always needs force.'],
      ], 'Same Δp, longer Δt, smaller F.', 'Impulse in safety'),
      mc('interpretation', 'A firework shell explodes at the top of its arc. Where does the centre of mass of the fragments go?', [
        ['It continues along the original parabola until fragments hit the ground', 'Correct: only gravity acts externally.'],
        ['It stops at the explosion point', 'Its momentum is unchanged.'],
        ['It moves straight up', 'Internal forces cannot change its motion.'],
        ['It follows the heaviest fragment', 'It is a weighted average.'],
      ], 'The centre of mass ignores internal forces.', 'Centre of mass'),
    ],
  },
  {
    id: 'cm-u2-2-2',
    title: 'Work and Kinetic Energy',
    core: r`The **work** done by a force along a path is
$$W=\int\mathbf F\cdot d\mathbf r.$$
For a constant force and straight displacement it is $\mathbf F\cdot\mathbf d=Fd\cos\theta$. Only the component of force along the motion does work.

The **work–energy theorem**: the net work equals the change in kinetic energy,
$$W_{\text{net}}=\Delta K,\qquad K=\tfrac12mv^2.$$
It follows from $\mathbf F=m\dot{\mathbf v}$ by integrating along the path.

**Power** is the rate of doing work: $P=dW/dt=\mathbf F\cdot\mathbf v$.

Consequences:
- A force perpendicular to the motion (the centripetal force, a magnetic force) does no work and cannot change the speed.
- Kinetic friction does negative work, turning kinetic energy into heat.`,
    terms: [
      ['Work', r`$\int\mathbf F\cdot d\mathbf r$.`],
      ['Kinetic energy', r`$\tfrac12mv^2$.`],
      ['Power', r`$\mathbf F\cdot\mathbf v$; units watts.`],
    ],
    math: [[r`W_{\text{net}}=\int\mathbf F_{\text{net}}\cdot d\mathbf r=\tfrac12mv_2^2-\tfrac12mv_1^2`, 'Work–energy theorem.']],
    example: {
      title: 'A spring launcher',
      q: 'A spring with k = 200 N/m is compressed 0.1 m and launches a 50 g ball on a level frictionless track. Launch speed?',
      a: r`The spring does work $\tfrac12kx^2=1$ J, so $\tfrac12(0.05)v^2=1$ and $v=\sqrt{40}\approx6.32$ m/s.`,
    },
    pitfall: ['Holding a heavy box still is hard work, so the force on it does work.', 'In the physics sense no work is done on the box: it does not move. Your muscles use energy internally, but the box’s energy does not change.'],
    extension: ['Work along curved paths', r`For a variable force, split the path into small pieces and add $\mathbf F\cdot d\mathbf r$: the line integral from vector calculus. Whether the answer depends on the path is the subject of the next topic.`],
    checks: [
      { p: r`Work by $\mathbf F=(3,4)$ N over $\mathbf d=(2,1)$ m (J)?`, hint: 'Dot product.', num: 10, tol: 0, why: r`$6+4=10$ J.` },
      { p: 'Kinetic energy of 2 kg at 3 m/s (J)?', hint: r`$\tfrac12mv^2$.`, num: 9, tol: 0, why: r`$\tfrac12\cdot2\cdot9=9$.` },
    ],
    qs: [
      nq('application', r`A force $F(x)=x^2$ N acts from $x=0$ to $x=3$ m. Work done (J)?`, 9, 0.001, r`$\int_0^3x^2dx=9$ J.`, 'Variable force'),
      nq('application', 'A 1200 kg car goes from rest to 20 m/s in 10 s. Average power delivered to its kinetic energy (kW)?', 24, 0.01, r`$\Delta K=\tfrac12\cdot1200\cdot400=240$ kJ over 10 s.`, 'Power'),
      nq('application', 'A 2 kg block slides 5 m on a floor with μₖ = 0.3, starting at 6 m/s. Final speed (m/s)?', 2.569, 0.005, r`$\tfrac12v^2=\tfrac12\cdot36-0.3\cdot9.8\cdot5$, so $v^2=6.6$, $v\approx2.57$.`, 'Friction work'),
      mc('concept', 'A stone whirls on a string in a horizontal circle at constant speed. How much work does the tension do per revolution?', [
        ['None: tension is perpendicular to the velocity', 'Correct.'],
        [r`$T\cdot2\pi r$`, 'Only the force component along the motion counts.'],
        ['Negative work', 'The speed does not drop.'],
        ['It depends on the mass', 'It is zero for any mass.'],
      ], 'Perpendicular forces do no work.', 'Work and direction'),
      mc('transfer', 'You lift a box to a shelf either straight up or by pushing it up a frictionless ramp. Compare the work you do.', [
        ['The same: the ramp needs less force over a longer distance', 'Correct.'],
        ['Less with the ramp', 'Force is less but distance is more.'],
        ['More with the ramp', 'Without friction it is the same.'],
        ['It depends on the ramp’s length', 'Only the height matters.'],
      ], 'Machines trade force for distance, not work.', 'Simple machines'),
      mc('interpretation', 'A sledge slows down while sliding on snow. What does the work–energy theorem say?', [
        ['Friction does negative work equal to the loss of kinetic energy', 'Correct.'],
        ['No work is done', 'The kinetic energy changes.'],
        ['Gravity does negative work', 'On level ground gravity does no work.'],
        ['Kinetic energy is created', 'It decreases.'],
      ], 'Net work equals the change in kinetic energy.', 'Work–energy theorem'),
    ],
  },
  {
    id: 'cm-u2-2-3',
    title: 'Potential Energy and Conservative Forces',
    core: r`A force is **conservative** if the work it does between two points does not depend on the path. Equivalent tests:
- the work around every closed loop is zero;
- $\nabla\times\mathbf F=\mathbf 0$ (on a simply connected region);
- $\mathbf F=-\nabla U$ for some **potential energy** $U$.

Then the **mechanical energy** $E=K+U$ is conserved. Gravity ($U=mgh$ near the Earth), springs ($U=\tfrac12kx^2$) and Newtonian gravity ($U=-GMm/r$) are conservative. Friction and drag are not.

**Energy diagrams** in one dimension:
- The motion is confined to where $U(x)\le E$. Points where $U=E$ are **turning points**.
- Equilibria are where $U'(x)=0$: **stable** at a minimum ($U''>0$), **unstable** at a maximum.
- Near a stable minimum, $U\approx U_0+\tfrac12U''(x_0)(x-x_0)^2$, so small oscillations have $\omega=\sqrt{U''(x_0)/m}$.`,
    terms: [
      ['Conservative force', 'A force whose work is path-independent.'],
      ['Potential energy', r`$U$ with $\mathbf F=-\nabla U$.`],
      ['Turning point', r`Where $U(x)=E$ and the velocity is zero.`],
    ],
    math: [[r`F(x)=-\frac{dU}{dx},\qquad \omega=\sqrt{U''(x_0)/m}`, 'Force from potential, and small oscillations near a minimum.']],
    example: {
      title: 'A double well',
      q: r`A particle of mass 1 moves in $U=\tfrac14x^4-\tfrac12x^2$. Find the equilibria and the small-oscillation frequency at the stable ones.`,
      a: r`$U'=x^3-x=0$ at $x=0,\pm1$. $U''=3x^2-1$: $-1$ at $0$ (unstable), $2$ at $\pm1$ (stable). So $\omega=\sqrt2\approx1.414$ rad/s.`,
    },
    pitfall: ['Potential energy belongs to a single object.', r`It belongs to an interaction between objects (the ball and the Earth, the two ends of a spring). Only differences in $U$ matter; the zero can be chosen freely.`],
    extension: ['Chemical bonds', r`The energy between two atoms has a minimum at the bond length. The curvature $U''$ at that minimum sets the vibration frequency of the molecule, which infrared spectroscopy measures.`],
    checks: [
      { p: r`$U=3x^2$ J. Force at $x=2$ m (N)?`, hint: r`$-U'$.`, num: -12, tol: 0, why: r`$F=-6x=-12$ N.` },
      { p: r`Compute $\partial F_y/\partial x-\partial F_x/\partial y$ for $\mathbf F=(y,x)$. (Zero means conservative in the plane.)`, hint: r`$1-1$.`, num: 0, tol: 0, why: r`$\mathbf F=\nabla(xy)$ up to sign.` },
    ],
    qs: [
      nq('application', 'A roller coaster starts at rest 20 m above the lowest point. Speed there, ignoring friction (m/s)?', 19.80, 0.01, r`$v=\sqrt{2gh}=\sqrt{392}\approx19.80$ m/s.`, 'Energy conservation'),
      nq('application', 'A car rolls without friction down a ramp into a loop of radius 5 m. Minimum release height (m) to stay on the track at the top?', 12.5, 0.01, r`At the top $v^2\ge gR$; energy gives $h=2R+\tfrac R2=2.5R$.`, 'Loop the loop'),
      nq('application', r`Period (s) of small oscillations about $x=1$ in $U=\tfrac14x^4-\tfrac12x^2$ ($m=1$)?`, 4.443, 0.005, r`$\omega=\sqrt2$, $T=2\pi/\sqrt2\approx4.443$ s.`, 'Small oscillations'),
      mc('concept', 'Which force is not conservative?', [
        ['Kinetic friction', 'Correct: its work depends on path length.'],
        ['Gravity', 'Path-independent.'],
        ['An ideal spring', r`$U=\tfrac12kx^2$.`],
        ['The electrostatic force', 'Coulomb’s law has a potential.'],
      ], 'Friction always does negative work, so loops cost energy.', 'Conservative forces'),
      mc('transfer', 'Two atoms have an interaction energy with a minimum at 0.1 nm. What happens if they are pushed slightly closer?', [
        ['They are pushed apart again: the minimum is a stable equilibrium', 'Correct.'],
        ['They fuse', 'The energy rises steeply at short range.'],
        ['They stay closer', 'The force is restoring.'],
        ['They fly apart', 'A small displacement only gives oscillation.'],
      ], 'Stable equilibria sit at energy minima.', 'Bonds as potential wells'),
      mc('interpretation', r`On an energy diagram, $E$ crosses $U(x)$ at $x=-2$ and $x=3$. What happens there?`, [
        ['The particle stops and turns back', 'Correct: K = 0 there.'],
        ['The particle moves fastest', 'Fastest where U is lowest.'],
        ['The force is zero', 'The force is −U′, usually not zero there.'],
        ['The particle escapes', 'It is trapped between them.'],
      ], 'Turning points are where E = U.', 'Energy diagrams'),
    ],
  },
  {
    id: 'cm-u2-2-4',
    title: 'Angular Momentum',
    core: r`The **angular momentum** of a particle about an origin is
$$\mathbf L=\mathbf r\times\mathbf p,$$
and the **torque** is $\boldsymbol\tau=\mathbf r\times\mathbf F$. Differentiating, $\dot{\mathbf L}=\dot{\mathbf r}\times\mathbf p+\mathbf r\times\dot{\mathbf p}=\boldsymbol\tau$, because $\dot{\mathbf r}\times\mathbf p=\mathbf v\times m\mathbf v=\mathbf 0$.

So **angular momentum is conserved when the torque is zero**. That happens for:
- a free particle, about any origin;
- a **central force** $\mathbf F\parallel\mathbf r$, about the centre.

For a system, internal forces that act along the lines joining particles give no net torque, so $\dot{\mathbf L}_{\text{total}}=\boldsymbol\tau_{\text{ext}}$.

For a rigid body rotating about a fixed axis, $L=I\omega$ with moment of inertia $I=\sum m_ir_i^2$. If $I$ changes with no external torque, $\omega$ changes to keep $I\omega$ fixed.`,
    terms: [
      ['Angular momentum', r`$\mathbf L=\mathbf r\times\mathbf p$.`],
      ['Torque', r`$\boldsymbol\tau=\mathbf r\times\mathbf F=\dot{\mathbf L}$.`],
      ['Moment of inertia', r`$I=\sum m_ir_i^2$ about an axis.`],
    ],
    math: [[r`\frac{d\mathbf L}{dt}=\boldsymbol\tau`, 'Rotational form of Newton’s second law.']],
    example: {
      title: 'A spinning skater',
      q: r`A skater spins at 2 rad/s with $I=4$ kg·m². Pulling in her arms reduces $I$ to $1.6$ kg·m². Find the new spin rate and the kinetic energies.`,
      a: r`$I\omega$ is conserved: $\omega=4\cdot2/1.6=5$ rad/s. Kinetic energy $\tfrac12I\omega^2$ rises from 8 J to 20 J; the extra comes from the work her muscles do pulling her arms in.`,
    },
    pitfall: ['A particle moving in a straight line has no angular momentum.', r`About any origin not on its line it does: $|\mathbf L|=mvd$, with $d$ the perpendicular distance. It is constant, because there is no torque.`],
    extension: ['Spinning up stars', r`When a star’s core collapses to a neutron star of radius about 10 km, its moment of inertia falls by a factor of billions. Conservation of angular momentum spins it up to many rotations per second: a pulsar.`],
    checks: [
      { p: r`A 2 kg particle at $\mathbf r=(3,0,0)$ m has $\mathbf v=(0,4,0)$ m/s. $L_z$ (kg·m²/s)?`, hint: r`$m(xv_y-yv_x)$.`, num: 24, tol: 0, why: r`$2(3\cdot4)=24$.` },
      { p: r`Torque $\tau_z$ of $\mathbf F=(0,5,0)$ N at $\mathbf r=(2,0,0)$ m (N·m)?`, hint: r`$xF_y-yF_x$.`, num: 10, tol: 0, why: r`$2\cdot5=10$.` },
    ],
    qs: [
      nq('application', r`In the skater example, what is the final spin rate (rad/s)?`, 5, 0.001, r`$4\cdot2/1.6=5$.`, 'Conservation of L'),
      nq('application', r`By what factor does the skater’s kinetic energy grow?`, 2.5, 0.001, r`$K\propto L^2/I$, so it grows by $4/1.6=2.5$.`, 'Energy in spinning'),
      nq('application', r`A 1 kg particle moves along the line $y=2$ m at 3 m/s in the $+x$ direction. Magnitude of its angular momentum about the origin?`, 6, 0.001, r`$|\mathbf L|=mvd=1\cdot3\cdot2=6$.`, 'Angular momentum of straight motion'),
      mc('concept', 'A planet orbits the Sun. Why is its angular momentum about the Sun conserved?', [
        ['Gravity points along r, so its torque r × F is zero', 'Correct.'],
        ['Its speed is constant', 'Its speed varies on an ellipse.'],
        ['Its distance is constant', 'Not on an ellipse.'],
        ['Because energy is conserved', 'Energy and angular momentum are separate laws.'],
      ], 'Central forces exert no torque about the centre.', 'Central forces'),
      mc('transfer', 'Why does a collapsing star’s core end up spinning very fast?', [
        ['Its moment of inertia shrinks enormously while L stays fixed', 'Correct.'],
        ['The explosion pushes it round', 'Explosions are roughly symmetric.'],
        ['Gravity exerts a torque on it', 'Self-gravity is central.'],
        ['Magnetic fields spin it up', 'They mostly slow pulsars down.'],
      ], 'Smaller I, larger ω.', 'Astrophysics'),
      mc('interpretation', 'A falling cat starts with zero angular momentum yet lands on its feet. How?', [
        ['It changes shape, rotating its front and back halves differently, so the total L stays zero', 'Correct.'],
        ['It pushes on the air', 'Air resistance is too small.'],
        ['It creates angular momentum with its muscles', 'Internal forces cannot change total L.'],
        ['Its tail acts as a propeller', 'The tail helps reshape the body, not push air.'],
      ], 'Zero total L still allows reorientation by changing shape.', 'Internal motion', 3),
    ],
  },
  {
    id: 'cm-u2-2-5',
    title: 'Collisions',
    core: r`In a short collision the external forces are negligible compared with the impact forces, so **momentum is conserved**:
$$m_1\mathbf v_1+m_2\mathbf v_2=m_1\mathbf v_1'+m_2\mathbf v_2'.$$

Kinetic energy may or may not be conserved:
- **Elastic**: kinetic energy conserved. In one dimension, with body 2 at rest,
$$v_1'=\frac{m_1-m_2}{m_1+m_2}v_1,\qquad v_2'=\frac{2m_1}{m_1+m_2}v_1.$$
- **Perfectly inelastic**: the bodies stick together; the most kinetic energy that momentum conservation allows is lost.
- In between, the **coefficient of restitution** $e$ is the ratio of the speed of separation to the speed of approach ($e=1$ elastic, $e=0$ sticking).

In the **centre-of-mass frame** the total momentum is zero; an elastic collision just reverses (or rotates) the velocities without changing their sizes.`,
    terms: [
      ['Elastic collision', 'Kinetic energy is conserved.'],
      ['Perfectly inelastic collision', 'The bodies move off together.'],
      ['Coefficient of restitution', r`$e=\dfrac{\text{separation speed}}{\text{approach speed}}$.`],
    ],
    math: [[r`v_1'=\frac{m_1-m_2}{m_1+m_2}v_1,\quad v_2'=\frac{2m_1}{m_1+m_2}v_1`, 'Elastic, one dimension, target at rest.']],
    example: {
      title: 'An elastic hit',
      q: 'A 2 kg ball at 3 m/s hits a 1 kg ball at rest, head-on and elastically. Find both final velocities.',
      a: r`$v_1'=\frac{1}{3}\cdot3=1$ m/s, $v_2'=\frac43\cdot3=4$ m/s. Check: momentum $2+4=6$ ✓, energy $1+8=9$ J ✓.`,
    },
    pitfall: ['In an inelastic collision momentum is lost.', 'Momentum is conserved in every collision (with negligible external force). Only kinetic energy can be lost, into heat, sound and deformation.'],
    extension: ['Gravitational slingshots', r`A probe passing a planet makes an “elastic collision” through gravity. In the planet’s frame its speed is unchanged; in the Sun’s frame it can gain up to twice the planet’s orbital speed. Voyager used this to reach the outer planets.`],
    checks: [
      { p: 'A 2 kg ball at 3 m/s sticks to a 1 kg ball at rest. Common final speed (m/s)?', hint: r`$6/3$.`, num: 2, tol: 0, why: r`$p=6$ kg·m/s shared by 3 kg.` },
      { p: 'Same collision: kinetic energy lost (J)?', hint: r`$9-\tfrac12\cdot3\cdot2^2$.`, num: 3, tol: 0, why: r`$9-6=3$ J.` },
    ],
    qs: [
      nq('application', 'A 10 g bullet at 300 m/s embeds in a 2 kg block hanging on a string. How high does the block swing (cm)?', 11.37, 0.02, r`$V=3/2.01\approx1.4925$ m/s; $h=V^2/2g\approx0.1137$ m.`, 'Ballistic pendulum'),
      nq('application', 'A ball dropped from 2 m bounces to 1.28 m. Coefficient of restitution?', 0.8, 0.001, r`$e=\sqrt{h'/h}=\sqrt{0.64}=0.8$.`, 'Restitution'),
      nq('application', 'Two equal masses collide elastically, one initially at rest, not head-on. Angle (degrees) between their final velocities?', 90, 0.01, r`$\mathbf v=\mathbf v_1'+\mathbf v_2'$ and $v^2=v_1'^2+v_2'^2$ force $\mathbf v_1'\cdot\mathbf v_2'=0$.`, 'Collisions in 2D'),
      mc('concept', 'Which quantity is conserved in every collision between two isolated bodies?', [
        ['Total momentum', 'Correct.'],
        ['Total kinetic energy', 'Only in elastic collisions.'],
        ['Each body’s speed', 'Speeds change.'],
        ['Each body’s momentum', 'Momentum is exchanged.'],
      ], 'Momentum always; kinetic energy only if elastic.', 'Conservation in collisions'),
      mc('transfer', 'In a Newton’s cradle, one ball hits a row of four at rest and one ball leaves the far end at the same speed. Why not two balls at half speed?', [
        ['Two at half speed would conserve momentum but not kinetic energy', 'Correct: the collisions are nearly elastic.'],
        ['Two balls would violate momentum conservation', r`$2m\cdot v/2=mv$ conserves it.`],
        ['The string length forces one ball', 'The strings play no role in the outcome.'],
        ['It is chance', 'Both laws together pick the outcome.'],
      ], 'Two conservation laws fix two unknowns.', 'Elastic collisions'),
      mc('interpretation', 'In the centre-of-mass frame, what does an elastic head-on collision do to each velocity?', [
        ['Reverses it, keeping its size', 'Correct.'],
        ['Stops both bodies', 'That is a perfectly inelastic collision.'],
        ['Swaps the two speeds', 'Only in the lab frame for equal masses.'],
        ['Doubles it', 'Energy would not be conserved.'],
      ], 'The CM frame makes elastic collisions simple.', 'Centre-of-mass frame'),
    ],
  },
];

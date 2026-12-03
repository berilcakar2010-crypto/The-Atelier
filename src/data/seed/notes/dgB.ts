import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Differential Geometry Unit 2: surfaces and the first fundamental form. */
export const dgB: NoteSpec[] = [
  {
    id: 'dg-u2-2-1',
    title: 'Parametrized Surfaces and Tangent Planes',
    core: r`A **parametrized surface** is a smooth map $\mathbf x(u,v)$ from a region of the plane into $\mathbb R^3$. Its partial derivatives $\mathbf x_u$ and $\mathbf x_v$ are tangent vectors, and the parametrization is **regular** when they are linearly independent, that is $\mathbf x_u\times\mathbf x_v\ne0$.

At a regular point:
- the **tangent plane** is spanned by $\mathbf x_u$ and $\mathbf x_v$;
- the **unit normal** is $\mathbf n=\dfrac{\mathbf x_u\times\mathbf x_v}{|\mathbf x_u\times\mathbf x_v|}$.

Standard examples:
- a graph $z=f(x,y)$, with $\mathbf x(u,v)=(u,v,f(u,v))$ and tangent plane $z=f+f_x(x-u)+f_y(y-v)$;
- the sphere $(\sin\varphi\cos\theta,\sin\varphi\sin\theta,\cos\varphi)$, where $|\mathbf x_\varphi\times\mathbf x_\theta|=\sin\varphi$, which vanishes at the poles: the parametrization fails there, though the sphere itself is perfectly smooth;
- the cylinder $(\cos u,\sin u,v)$;
- a surface of revolution $(f(v)\cos u,f(v)\sin u,g(v))$.

For a level set $F(x,y,z)=c$ with $\nabla F\ne0$, the gradient is normal to the surface. On the sphere $x^2+y^2+z^2=R^2$ the normal at $p$ points along $p$ itself.`,
    terms: [
      ['Parametrized surface', r`A smooth map $\mathbf x(u,v)$ into $\mathbb R^3$.`],
      ['Regular point', r`A point where $\mathbf x_u\times\mathbf x_v\ne0$.`],
      ['Tangent plane', r`The plane spanned by $\mathbf x_u$ and $\mathbf x_v$.`],
      ['Unit normal', r`$(\mathbf x_u\times\mathbf x_v)/|\mathbf x_u\times\mathbf x_v|$.`],
    ],
    math: [
      [r`\mathbf n=\frac{\mathbf x_u\times\mathbf x_v}{|\mathbf x_u\times\mathbf x_v|}`, 'The unit normal of a parametrized surface.'],
      [r`z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)`, 'The tangent plane to a graph.'],
    ],
    example: {
      title: 'Tangent plane to a paraboloid',
      q: r`Find the tangent plane to $z=x^2+y^2$ at $(1,1,2)$ and where it meets the $z$-axis.`,
      a: r`$f_x=f_y=2$, so $z=2+2(x-1)+2(y-1)$. At $x=y=0$ this gives $z=-2$.`,
    },
    pitfall: [r`“The sphere is not smooth at the poles because the formula breaks down there.”`, r`The failure belongs to the latitude–longitude parametrization, not to the sphere. Another chart covers the poles smoothly.`],
    extension: ['Implicit surfaces in graphics', 'Computer graphics often stores a surface as a level set F = 0 and shades it using the gradient ∇F as the normal, without ever writing down a parametrization.'],
    checks: [
      { p: r`On the sphere $x^2+y^2+z^2=9$, what is the $z$-component of the unit normal at $(1,2,2)$? (three decimals)`, hint: 'The normal points along the position vector.', num: 0.667, tol: 0.001, why: r`$(1,2,2)/3$, so $2/3$.` },
      { p: r`Where does the tangent plane to $z=x^2+y^2$ at $(1,1,2)$ meet the $z$-axis?`, hint: 'Put x = y = 0 in the plane.', num: -2, tol: 0, why: r`$2-2-2=-2$.` },
    ],
    qs: [
      nq('application', r`For the cylinder $(\cos u,\sin u,v)$, what is $|\mathbf x_u\times\mathbf x_v|$?`, 1, 0, r`$\mathbf x_u=(-\sin u,\cos u,0)$ and $\mathbf x_v=(0,0,1)$ are orthonormal.`, 'Area element of a cylinder'),
      nq('application', r`For the unit sphere in coordinates $(\varphi,\theta)$, what is $|\mathbf x_\varphi\times\mathbf x_\theta|$ at $\varphi=\pi/6$?`, 0.5, 0, r`$\sin(\pi/6)=0.5$.`, 'Area element of a sphere'),
      nq('application', r`The tangent plane to $z=xy$ at $(2,3,6)$ is extended to $x=y=0$. What is $z$ there?`, -6, 0, r`$z=6+3(x-2)+2(y-3)$ gives $6-6-6=-6$.`, 'Tangent plane to a graph'),
      mc('concept', r`What does $\mathbf x_u\times\mathbf x_v=0$ at a point mean?`, [
        ['The parametrization is not regular there: the two tangent vectors are parallel or zero', 'Correct: no tangent plane is defined by this parametrization.'],
        ['The surface has a hole there', 'The surface may be perfectly smooth, like the sphere at a pole.'],
        ['The surface is flat there', 'Flatness is about curvature.'],
        ['The normal is vertical', 'The normal is undefined, not vertical.'],
      ], 'Regularity requires independent tangent vectors.', 'Regular parametrizations'),
      mc('transfer', 'A 3D game shades a hill by computing the light hitting each point. Which vector does the lighting formula need at each point?', [
        ['The unit normal to the surface', 'Correct: brightness depends on the angle between the light and the normal.'],
        ['The position vector', 'Position alone does not give the slope.'],
        ['The tangent vector along the u-direction only', 'One tangent does not fix the orientation of the surface.'],
        ['The curvature', 'Curvature is not needed for basic shading.'],
      ], 'Shading uses n · (direction to light).', 'Normals in graphics'),
      mc('interpretation', 'The latitude–longitude parametrization of the sphere fails at the poles. What does that show?', [
        ['A single chart may not cover a surface regularly; several charts may be needed', 'Correct: this is why manifolds use atlases.'],
        ['The sphere has corners at the poles', 'The sphere is smooth everywhere.'],
        ['The poles are not on the sphere', 'They are, but this chart misses their tangent plane.'],
        ['Normals do not exist at the poles', 'The normal is (0, 0, ±1) there.'],
      ], 'Parametrizations, not surfaces, can be singular.', 'Coordinate singularities'),
    ],
  },
  {
    id: 'dg-u2-2-2',
    title: 'The First Fundamental Form',
    core: r`The **first fundamental form** records the dot products of the tangent vectors:
$$E=\mathbf x_u\cdot\mathbf x_u,\qquad F=\mathbf x_u\cdot\mathbf x_v,\qquad G=\mathbf x_v\cdot\mathbf x_v,$$
usually written $ds^2=E\,du^2+2F\,du\,dv+G\,dv^2$.

With it one measures everything **on** the surface without looking at the space around it:
- **length** of a curve $(u(t),v(t))$: $\int\sqrt{Eu'^2+2Fu'v'+Gv'^2}\,dt$;
- **angle** between the coordinate curves: $\cos\theta=F/\sqrt{EG}$, so they are perpendicular when $F=0$;
- **area**: $\iint\sqrt{EG-F^2}\,du\,dv$, since $|\mathbf x_u\times\mathbf x_v|^2=EG-F^2$.

Examples:
- the plane in polar coordinates: $ds^2=dr^2+r^2d\theta^2$;
- the sphere of radius $R$: $ds^2=R^2d\varphi^2+R^2\sin^2\varphi\,d\theta^2$, giving area $\int_0^{2\pi}\!\int_0^\pi R^2\sin\varphi\,d\varphi\,d\theta=4\pi R^2$;
- the torus with radii $R>r$: $ds^2=r^2du^2+(R+r\cos u)^2dv^2$, giving area $4\pi^2Rr$;
- the helicoid $(v\cos u,v\sin u,u)$: $ds^2=(1+v^2)du^2+dv^2$.`,
    terms: [
      ['First fundamental form', r`$E\,du^2+2F\,du\,dv+G\,dv^2$, the inner product on tangent vectors in coordinates.`],
      ['Metric coefficients', r`$E$, $F$, $G$.`],
      ['Area element', r`$\sqrt{EG-F^2}\,du\,dv$.`],
      ['Orthogonal parametrization', r`One with $F=0$, so the coordinate curves meet at right angles.`],
    ],
    math: [
      [r`ds^2=E\,du^2+2F\,du\,dv+G\,dv^2`, 'The first fundamental form.'],
      [r`A=\iint\sqrt{EG-F^2}\,du\,dv`, 'Area of a region of a surface.'],
    ],
    example: {
      title: 'The area of a torus',
      q: r`Find the area of the torus $\big((R+r\cos u)\cos v,(R+r\cos u)\sin v,r\sin u\big)$ with $R=3$, $r=1$.`,
      a: r`$E=r^2$, $F=0$, $G=(R+r\cos u)^2$, so $\sqrt{EG}=r(R+r\cos u)$. Integrating over $[0,2\pi]^2$ gives $4\pi^2Rr=12\pi^2\approx118.4$.`,
    },
    pitfall: [r`“Area is $\iint du\,dv$ in any coordinates.”`, r`Only if $EG-F^2=1$. On the sphere the factor $\sin\varphi$ shrinks the area near the poles.`],
    extension: ['Pappus’s theorem', 'A surface of revolution has area equal to the length of the profile curve times the distance travelled by its centroid. For the torus: 2πr × 2πR = 4π²Rr.'],
    checks: [
      { p: r`In polar coordinates on the plane, what is $G$ at $r=3$?`, hint: r`$ds^2=dr^2+r^2d\theta^2$.`, num: 9, tol: 0, why: r`$G=r^2=9$.` },
      { p: 'What is the area of a sphere of radius 2? (two decimals)', hint: r`Integrate $R^2\sin\varphi$.`, num: 50.27, tol: 0.01, why: r`$4\pi\cdot4=16\pi$.` },
    ],
    qs: [
      nq('application', 'What is the area of the torus with R = 3 and r = 1? (two decimals)', 118.44, 0.01, r`$4\pi^2\cdot3\cdot1$.`, 'Area of a torus'),
      nq('application', r`For the helicoid $(v\cos u,v\sin u,u)$, what is $E$ at $v=2$?`, 5, 0, r`$\mathbf x_u=(-v\sin u,v\cos u,1)$, so $E=v^2+1=5$.`, 'Computing E'),
      nq('application', 'If F = 0, at what angle (in degrees) do the coordinate curves meet?', 90, 0, r`$\cos\theta=F/\sqrt{EG}=0$.`, 'Angles from the first fundamental form'),
      mc('concept', 'Why is the first fundamental form called intrinsic?', [
        ['It can be measured by lengths and angles within the surface, without reference to the surrounding space', 'Correct.'],
        ['It depends on the normal vector', 'That is the second fundamental form.'],
        ['It is the same for every surface', 'Different surfaces have different E, F, G.'],
        ['It does not depend on the coordinates', 'Its coefficients change with coordinates; what it measures does not.'],
      ], 'Intrinsic means measurable from inside.', 'Intrinsic geometry'),
      mc('transfer', 'A surveyor measures distances along the ground of a hilly field and wants its true surface area. Which tool from this topic does the calculation?', [
        ['The area integral of √(EG − F²) over the map coordinates', 'Correct.'],
        ['The area of the flat map', 'A flat map underestimates a sloping field.'],
        ['The Gaussian curvature', 'Curvature does not give area directly.'],
        ['The length of the boundary only', 'The boundary does not fix the area of a curved surface.'],
      ], 'Area needs the area element.', 'Area element'),
      mc('interpretation', r`On the unit sphere $G=\sin^2\varphi$. What does $G\to0$ at the poles say?`, [
        ['The circles of latitude shrink to points, so a step in θ covers no distance there', 'Correct.'],
        ['The sphere is flat at the poles', 'The curvature is the same everywhere.'],
        ['Distances blow up at the poles', 'They shrink.'],
        ['The poles are not part of the sphere', 'They are; only the coordinates degenerate.'],
      ], 'G is the squared length of a unit step in θ.', 'Reading the metric'),
    ],
  },
  {
    id: 'dg-u2-2-3',
    title: 'Isometries and Map Projections',
    core: r`An **isometry** between surfaces is a map that preserves the lengths of all curves; equivalently, in matching coordinates the two surfaces have the same $E$, $F$, $G$. A piece of a cylinder is isometric to a piece of the plane (roll up a sheet of paper), and so is a cone.

A **map projection** is a map from the sphere to the plane. Weaker properties than isometry are possible:
- **conformal** maps preserve angles (Mercator, stereographic);
- **equal-area** maps preserve areas (Lambert’s cylindrical projection, Mollweide).

The **Mercator projection** sends latitude $\phi$ to height $y=\ln\tan(\pi/4+\phi/2)$, chosen so that north–south and east–west scales agree. Both are stretched by the factor $\sec\phi$, so areas are inflated by $\sec^2\phi$: at $60^\circ$ lengths double and areas quadruple.

**Archimedes’ theorem**: projecting the sphere horizontally onto a circumscribed cylinder preserves area. A zone of the unit sphere between heights $z_1$ and $z_2$ has area $2\pi(z_2-z_1)$, whatever its position.

No map of the sphere preserves both angles and areas, because a map doing both would be an isometry, and the sphere is curved while the plane is flat (the **Theorema Egregium**, topic 3.3).`,
    terms: [
      ['Isometry', 'A map preserving the lengths of curves.'],
      ['Conformal map', 'A map preserving angles.'],
      ['Equal-area map', 'A map preserving areas.'],
      ['Mercator projection', r`The conformal cylindrical map $y=\ln\tan(\pi/4+\phi/2)$.`],
    ],
    math: [
      [r`y=\ln\tan\left(\frac\pi4+\frac\phi2\right),\qquad\text{scale}=\sec\phi`, 'The Mercator projection.'],
      [r`A=2\pi(z_2-z_1)`, 'Archimedes’ zone area on the unit sphere.'],
    ],
    example: {
      title: 'Greenland on a Mercator map',
      q: 'By what factor does Mercator inflate areas at latitude 60°?',
      a: r`Lengths scale by $\sec60^\circ=2$ in both directions, so areas by $4$.`,
    },
    pitfall: [r`“Some clever projection gives a perfect flat map of the Earth.”`, r`A perfect map would be an isometry, which is impossible: the sphere has Gaussian curvature $1/R^2$ and the plane $0$.`],
    extension: ['Conformal maps and complex analysis', 'Conformal maps between surfaces are the same as holomorphic maps between pieces of the complex plane; stereographic projection makes the sphere into the Riemann sphere.'],
    checks: [
      { p: 'What is the Mercator length scale factor at latitude 60°?', hint: 'sec φ.', num: 2, tol: 0, why: r`$1/\cos60^\circ=2$.` },
      { p: 'What is the area of the zone of the unit sphere between z = 0 and z = 0.5? (three decimals)', hint: 'Archimedes.', num: 3.142, tol: 0.001, why: r`$2\pi\cdot0.5=\pi$.` },
    ],
    qs: [
      nq('application', 'What is the Mercator scale factor on the equator?', 1, 0, r`$\sec0=1$.`, 'Mercator scale'),
      nq('application', r`What fraction of the unit sphere’s area lies within $|z|\le0.5$?`, 0.5, 0, r`$2\pi\cdot1/(4\pi)$.`, 'Archimedes’ theorem'),
      nq('application', 'On a Mercator map of the unit sphere, at what height y is latitude 45° drawn? (three decimals)', 0.881, 0.001, r`$\ln\tan(67.5^\circ)\approx0.881$.`, 'Mercator formula'),
      mc('concept', 'Why can no flat map of the sphere be both conformal and equal-area?', [
        ['Together the two properties make it an isometry, and the sphere’s curvature differs from the plane’s', 'Correct: by the Theorema Egregium.'],
        ['Because the sphere is compact', 'Compactness is not the obstruction for a map of a region.'],
        ['Because angles and areas use different units', 'That is not the issue.'],
        ['It is possible with enough cleverness', 'Gauss proved it is not.'],
      ], 'Curvature is preserved by isometries.', 'Limits of map projections'),
      mc('transfer', 'A navigator wants to steer a constant compass bearing and draw it as a straight line on the chart. Which projection should the chart use?', [
        ['Mercator', 'Correct: it is conformal and cylindrical, so constant-bearing paths are straight lines.'],
        ['An equal-area projection', 'Equal-area maps distort angles.'],
        ['The gnomonic projection', 'It makes great circles straight, not constant bearings.'],
        ['Any projection', 'Only Mercator straightens constant bearings.'],
      ], 'Mercator was designed for navigation.', 'Choosing a projection'),
      mc('interpretation', 'On a Mercator map Greenland looks about as large as Africa, yet Africa is about fourteen times larger. What explains this?', [
        ['Mercator inflates areas by sec²(latitude), which is large near the poles', 'Correct.'],
        ['Greenland is closer to the map’s centre', 'The distortion grows away from the equator, not the centre.'],
        ['The map is equal-area', 'Mercator is conformal, not equal-area.'],
        ['The Earth is not round', 'The flattening is far too small to explain this.'],
      ], 'Conformal maps pay in area.', 'Area distortion'),
    ],
  },
];

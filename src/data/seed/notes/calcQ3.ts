/** Extra Calculus questions, units 8–10. */
import type { QSpec } from './build';
import { mcq, num, simpson, sum } from './calcKit';

const r = String.raw;
const { PI, E, sqrt, exp, log, sin, cos, abs } = Math;
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

export const calcQ3: Record<string, QSpec[]> = {
  'calc-u8-8-1': [
    num(r`Find the average value of $f(x)=x^2$ on $[0,3]$.`, simpson((x) => x * x, 0, 3) / 3, r`$\frac13\int_0^3x^2\,dx=\frac13\cdot9=3$.`, 'Average value'),
    num(r`Find the average value of $\sin x$ on $[0,\pi]$.`, 2 / PI, r`$\frac1\pi\int_0^\pi\sin x\,dx=\frac2\pi$.`, 'Average value', 4),
    mcq('interpretation', r`Over a 10-hour day, $\frac{1}{10}\displaystyle\int_0^{10}T(t)\,dt=18$ where $T$ is temperature in °C. What does 18 mean?`, [
      ['The average temperature over the day was 18 °C', 'Correct.'],
      ['The temperature rose by 18 °C', 'That would be $T(10)-T(0)$.'],
      ['The total heat was 18', 'The integral was divided by the time.'],
      ['The temperature was 18 °C at $t=10$', 'That is $T(10)$.'],
    ], 'Average value = integral ÷ interval length.', 'Average value in context'),
  ],
  'calc-u8-8-2': [
    num(r`$v(t)=t^2-4$ m/s on $[0,3]$. Find the total distance travelled (m).`, simpson((t) => abs(t * t - 4), 0, 2) + simpson((t) => abs(t * t - 4), 2, 3), r`Split at $t=2$: $\int_0^2(4-t^2)\,dt+\int_2^3(t^2-4)\,dt=\frac{16}{3}+\frac73=\frac{23}{3}$.`, 'Total distance', 3),
    mcq('interpretation', r`For the same motion, the displacement $\int_0^3 v\,dt$ is $-3$ m but the distance is about 7.67 m. Why do they differ?`, [
      ['The particle moved backward then forward; displacement lets the parts cancel', 'Correct.'],
      ['Distance is always twice displacement', 'No fixed ratio exists.'],
      ['One of them is calculated wrongly', 'Both are correct.'],
      ['Displacement uses speed', 'Distance uses speed $|v|$.'],
    ], 'Distance = $\\int|v|$; displacement = $\\int v$.', 'Displacement vs distance'),
  ],
  'calc-u8-8-3': [
    num(r`Water leaks at $r(t)=20e^{-0.1t}$ gallons/min. How much leaks in the first 10 minutes (gallons)?`, simpson((t) => 20 * exp(-0.1 * t), 0, 10), r`$200(1-e^{-1})$.`, 'Accumulation in context', 2),
    num(r`A tank holds 50 L at $t=0$. Water flows in at $3t$ L/min and out at 4 L/min. How much is in the tank at $t=4$ (L)?`, 50 + simpson((t) => 3 * t - 4, 0, 4), r`$50+\int_0^4(3t-4)\,dt=50+24-16$.`, 'Net change with in- and out-flow'),
    mcq('interpretation', r`$R(t)$ is the rate people enter a museum (people/hour). What does $\displaystyle\int_9^{12}R(t)\,dt$ represent?`, [
      ['The number of people who entered between 9 am and noon', 'Correct.'],
      ['The rate of entry at noon', 'That is $R(12)$.'],
      ['The number of people inside at noon', 'Nobody leaving is not assumed, and the starting count is missing.'],
      ['The average entry rate', 'That needs dividing by 3.'],
    ], 'Integral of a rate over time = amount accumulated.', 'Interpreting integrals in context'),
  ],
  'calc-u8-8-4': [
    num(r`Find the area between $y=x$ and $y=x^2$.`, simpson((x) => x - x * x, 0, 1), r`$\int_0^1(x-x^2)\,dx=\frac16$.`, 'Area between curves', 4),
    num(r`Find the area between $y=4-x^2$ and the $x$-axis.`, simpson((x) => 4 - x * x, -2, 2), r`$\int_{-2}^2(4-x^2)\,dx=\frac{32}{3}$.`, 'Area under a curve', 3),
    mcq('concept', 'When finding the area between two curves with vertical strips, what is each strip\'s height?', [
      ['Top curve minus bottom curve', 'Correct.'],
      ['Bottom minus top', 'That gives negative area.'],
      ['The sum of the two curves', 'That double counts.'],
      ['The larger $x$ minus the smaller $x$', 'That is for horizontal strips.'],
    ], 'Area = ∫(top − bottom) dx.', 'Setting up area integrals', 1),
  ],
  'calc-u8-8-5': [
    num(r`Find the area between $x=y^2$ and $x=y+2$.`, simpson((y) => y + 2 - y * y, -1, 2), r`They meet at $y=-1,2$: $\int_{-1}^{2}(y+2-y^2)\,dy=\frac92$.`, 'Area with respect to y', 1),
    num(r`Find the area between $x=y^2$ and $x=2y$.`, simpson((y) => 2 * y - y * y, 0, 2), r`$\int_0^2(2y-y^2)\,dy=\frac43$.`, 'Area with respect to y', 3),
    mcq('interpretation', r`Why is the region between $x=y^2$ and $x=y+2$ easier with horizontal strips?`, [
      ['With $x$ as functions of $y$, one right curve and one left curve bound it the whole way', 'Correct: with vertical strips you would need two integrals.'],
      ['Horizontal strips are always easier', 'Not always.'],
      ['Because the area is negative otherwise', 'Area is positive either way.'],
      ['Because $x=y^2$ is not a curve', 'It is a sideways parabola.'],
    ], 'Pick the direction with a single top/bottom (or right/left) pair.', 'Choosing dx or dy'),
  ],
  'calc-u8-8-6': [
    num(r`Find the total area enclosed between $y=x^3$ and $y=x$.`, simpson((x) => abs(x ** 3 - x), -1, 0) + simpson((x) => abs(x ** 3 - x), 0, 1), r`They cross at $-1,0,1$: $2\int_0^1(x-x^3)\,dx=\frac12$.`, 'Area with several intersections', 1),
    num(r`Find the area between $y=\sin x$ and $y=\cos x$ for $0\le x\le\pi$.`, simpson((x) => abs(sin(x) - cos(x)), 0, PI / 4) + simpson((x) => abs(sin(x) - cos(x)), PI / 4, PI), r`Split at $\frac\pi4$: total $2\sqrt2$.`, 'Area with a crossing', 3),
    mcq('interpretation', r`Why is $\displaystyle\int_{-1}^{1}(x^3-x)\,dx=0$ not the area between $y=x^3$ and $y=x$?`, [
      ['The curves swap places at 0, so the signed pieces cancel; area needs top − bottom on each piece', 'Correct.'],
      ['The region has no area', 'It has area 1/2.'],
      ['The integral should be from 0 to 2', 'The limits are right.'],
      ['Odd functions have no area', 'They have area; signed integrals cancel.'],
    ], 'Split at intersections or integrate the absolute difference.', 'Area vs signed integral'),
  ],
  'calc-u8-8-7': [
    num(r`The base is the region under $y=\sqrt x$ for $0\le x\le4$. Cross sections perpendicular to the $x$-axis are squares. Find the volume.`, simpson((x) => x, 0, 4), r`$\int_0^4(\sqrt x)^2\,dx=8$.`, 'Volumes with square cross sections'),
    num(r`The base lies between $y=x$ and $y=x^2$. Cross sections perpendicular to the $x$-axis are squares. Find the volume.`, simpson((x) => (x - x * x) ** 2, 0, 1), r`$\int_0^1(x-x^2)^2\,dx=\frac1{30}$.`, 'Volumes with square cross sections', 4),
    mcq('concept', 'For a solid with known cross sections, what goes inside the integral?', [
      ['The area of a cross section as a function of position', 'Correct: $V=\\int A(x)\\,dx$.'],
      ['The side length of the cross section', 'You need its area.'],
      ['The perimeter of the base', 'Not relevant.'],
      ['The height of the solid', 'Not enough information alone.'],
    ], 'Slice, find each slice’s area, add them up.', 'Volume by slicing', 1),
  ],
  'calc-u8-8-8': [
    num(r`The base is under $y=\sqrt x$, $0\le x\le4$. Cross sections perpendicular to the $x$-axis are semicircles whose diameter lies in the base. Find the volume.`, simpson((x) => (PI / 8) * x, 0, 4), r`$A=\frac\pi8 d^2=\frac\pi8x$; $\int_0^4\frac\pi8x\,dx=\pi$.`, 'Semicircular cross sections', 3),
    num(r`Same base; cross sections are equilateral triangles with a side in the base. Find the volume.`, simpson((x) => (sqrt(3) / 4) * x, 0, 4), r`$A=\frac{\sqrt3}{4}s^2$; $\int_0^4\frac{\sqrt3}{4}x\,dx=2\sqrt3$.`, 'Triangular cross sections', 3),
    mcq('interpretation', r`A student uses $\frac{\pi}{2}s^2$ for a semicircle whose diameter is $s$. What is wrong?`, [
      ['The radius is $s/2$, so the area is $\\frac{\\pi}{8}s^2$', 'Correct.'],
      ['Nothing', 'They used the diameter as the radius.'],
      ['The area should be $\\pi s^2$', 'That is a full circle of radius $s$.'],
      ['The area should be $\\frac{\\pi}{4}s^2$', 'That is a full circle of diameter $s$.'],
    ], 'Semicircle with diameter $d$: $\\frac12\\pi\\left(\\frac d2\\right)^2$.', 'Cross-section areas'),
  ],
  'calc-u8-8-9': [
    num(r`Revolve the region under $y=\sqrt x$, $0\le x\le4$, about the $x$-axis. Find the volume.`, PI * simpson((x) => x, 0, 4), r`$\pi\int_0^4x\,dx=8\pi$.`, 'Disc method', 2),
    num(r`Revolve the region under $y=x^2$, $0\le x\le1$, about the $x$-axis. Find the volume.`, PI * simpson((x) => x ** 4, 0, 1), r`$\pi\int_0^1x^4\,dx=\frac\pi5$.`, 'Disc method', 4),
    mcq('concept', 'In the disc method about the $x$-axis, what is the radius of each disc?', [
      ['The distance from the axis to the curve, $f(x)$', 'Correct.'],
      ['The width $dx$', 'That is the thickness.'],
      ['The $x$-value', 'That is the position, not the radius.'],
      ['The diameter $2f(x)$', 'Radius is half the diameter.'],
    ], 'Volume = $\\pi\\int R^2\\,dx$.', 'Disc method', 1),
  ],
  'calc-u8-8-10': [
    num(r`Revolve the region between $y=\sqrt x$ and $y=2$ for $0\le x\le4$ about the line $y=2$. Find the volume.`, PI * simpson((x) => (2 - sqrt(x)) ** 2, 0, 4), r`Radius $2-\sqrt x$: $\pi\int_0^4(2-\sqrt x)^2\,dx=\frac{8\pi}{3}$.`, 'Discs about a horizontal line', 3),
    num(r`Revolve the region between $y=x^2$ and $y=1$ about the line $y=1$. Find the volume.`, PI * simpson((x) => (1 - x * x) ** 2, -1, 1), r`Radius $1-x^2$: $\pi\int_{-1}^1(1-x^2)^2\,dx=\frac{16\pi}{15}$.`, 'Discs about a horizontal line', 3),
    mcq('interpretation', r`Revolving about $y=-3$, what is the radius to the curve $y=f(x)$ (with $f>-3$)?`, [
      ['$f(x)+3$', 'Correct: distance from $y=-3$ up to $y=f(x)$.'],
      ['$f(x)-3$', 'That is the distance to $y=3$.'],
      ['$3-f(x)$', 'Sign and direction are wrong.'],
      ['$f(x)$', 'That is the distance to the $x$-axis.'],
    ], 'Radius = distance from the axis of rotation.', 'Radius about another axis'),
  ],
  'calc-u8-8-11': [
    num(r`Revolve the region between $y=x$ and $y=x^2$ about the $x$-axis. Find the volume.`, PI * simpson((x) => x * x - x ** 4, 0, 1), r`$\pi\int_0^1(x^2-x^4)\,dx=\frac{2\pi}{15}$.`, 'Washer method', 4),
    num(r`Revolve the region between $y=\sqrt x$ and $y=x$ about the $x$-axis. Find the volume.`, PI * simpson((x) => x - x * x, 0, 1), r`$\pi\int_0^1(x-x^2)\,dx=\frac\pi6$.`, 'Washer method', 4),
    mcq('interpretation', r`A student computes washers with $\pi\int(R-r)^2\,dx$. What is the error?`, [
      ['Washer area is $\\pi(R^2-r^2)$, not $\\pi(R-r)^2$', 'Correct.'],
      ['There is no error', '$(R-r)^2\\neq R^2-r^2$.'],
      ['It should be $2\\pi\\int(R-r)$', 'That is not the washer area.'],
      ['It should be $\\pi\\int R^2$', 'That ignores the hole.'],
    ], 'Subtract the hole’s area from the outer disc’s area.', 'Washer area'),
  ],
  'calc-u8-8-12': [
    num(r`Revolve the region between $y=x$ and $y=x^2$ about $y=-1$. Find the volume.`, PI * simpson((x) => (x + 1) ** 2 - (x * x + 1) ** 2, 0, 1), r`$R=x+1$, $r=x^2+1$: $\pi\int_0^1\big[(x+1)^2-(x^2+1)^2\big]dx=\frac{7\pi}{15}$.`, 'Washers about another axis', 3),
    num(r`Revolve the region between $y=x$ and $y=x^2$ about $y=2$. Find the volume.`, PI * simpson((x) => (2 - x * x) ** 2 - (2 - x) ** 2, 0, 1), r`$R=2-x^2$, $r=2-x$: $\pi\int_0^1\big[(2-x^2)^2-(2-x)^2\big]dx=\frac{8\pi}{15}$.`, 'Washers about another axis', 3),
    mcq('interpretation', 'Revolving about a line above the region, which curve gives the outer radius?', [
      ['The lower curve, because it is farther from the axis', 'Correct.'],
      ['The upper curve, as always', 'Upper is closer to an axis above the region.'],
      ['Whichever has the larger formula', 'Distance to the axis decides.'],
      ['Neither; use the axis itself', 'The axis has radius 0.'],
    ], 'Outer radius = farthest boundary from the axis.', 'Outer vs inner radius'),
  ],
  'calc-u8-8-13': [
    num(r`Find the length of $y=x^{3/2}$ from $x=0$ to $x=4$.`, simpson((x) => sqrt(1 + 2.25 * x), 0, 4), r`$\int_0^4\sqrt{1+\frac94x}\,dx=\frac{8}{27}\left(10^{3/2}-1\right)$.`, 'Arc length', 3),
    num(r`Find the length of $y=\frac{x^2}{2}$ from $x=0$ to $x=1$.`, simpson((x) => sqrt(1 + x * x), 0, 1), r`$\int_0^1\sqrt{1+x^2}\,dx$.`, 'Arc length', 3),
    mcq('interpretation', r`Why does arc length use $\sqrt{1+(f')^2}$?`, [
      ['A tiny piece of curve is the hypotenuse of a triangle with legs $dx$ and $f\'\\,dx$', 'Correct.'],
      ['It is the area under the curve', 'That is $\\int f$.'],
      ['It measures the curve’s height', 'Height is $f$.'],
      ['It comes from the quotient rule', 'It comes from Pythagoras.'],
    ], 'Pythagoras on infinitesimal pieces.', 'Arc-length formula'),
  ],
  'calc-u9-param-9-1': [
    num(r`$x=t^2,\ y=t^3$. Find $\frac{dy}{dx}$ at $t=2$.`, (3 * 4) / (2 * 2), r`$\frac{3t^2}{2t}=3$.`, 'Parametric derivatives'),
    num(r`$x=\cos t,\ y=\sin t$. Find $\frac{dy}{dx}$ at $t=\frac\pi4$.`, cos(PI / 4) / -sin(PI / 4), r`$\frac{\cos t}{-\sin t}=-1$.`, 'Parametric derivatives'),
    mcq('interpretation', r`For a parametric curve, $\frac{dx}{dt}=0$ and $\frac{dy}{dt}=3$ at some $t$. What is the tangent like there?`, [
      ['Vertical', 'Correct: no horizontal motion at that instant.'],
      ['Horizontal', 'That needs $dy/dt=0$.'],
      ['Slope 3', '$dy/dx=3/0$ is undefined.'],
      ['Slope 0', 'Only if $dy/dt=0$.'],
    ], 'Zero $dx/dt$ with non-zero $dy/dt$ means a vertical tangent.', 'Tangent lines of parametric curves'),
  ],
  'calc-u9-param-9-2': [
    num(r`$x=t^2,\ y=t^3$. Find $\frac{d^2y}{dx^2}$ at $t=1$.`, 3 / 4, r`$\frac{dy}{dx}=\frac32t$; $\frac{d^2y}{dx^2}=\frac{3/2}{2t}=\frac34$.`, 'Second derivative of parametric curves', 2),
    num(r`$x=e^t,\ y=t$. Find $\frac{d^2y}{dx^2}$ at $t=0$.`, -1, r`$\frac{dy}{dx}=e^{-t}$; $\frac{d^2y}{dx^2}=\frac{-e^{-t}}{e^t}=-1$.`, 'Second derivative of parametric curves'),
    mcq('interpretation', r`A student finds $\frac{d^2y}{dx^2}$ by differentiating $\frac{dy}{dx}$ with respect to $t$ and stops. What is missing?`, [
      ['Dividing by $\\frac{dx}{dt}$', 'Correct: $\\frac{d^2y}{dx^2}=\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)\\Big/\\frac{dx}{dt}$.'],
      ['Multiplying by $\\frac{dy}{dt}$', 'Not part of the formula.'],
      ['Squaring $\\frac{dy}{dx}$', 'That is not the second derivative.'],
      ['Nothing', 'That gives a $t$-derivative, not an $x$-derivative.'],
    ], 'Convert every $t$-derivative back to an $x$-derivative.', 'Parametric second derivatives'),
  ],
  'calc-u9-param-9-3': [
    num(r`Find the length of $x=3\cos t,\ y=3\sin t$ for $0\le t\le\pi$.`, simpson(() => 3, 0, PI), r`Speed is 3, so length $3\pi$.`, 'Parametric arc length', 3),
    num(r`Find the length of $x=t^2,\ y=\frac23t^3$ for $0\le t\le1$.`, simpson((t) => sqrt(4 * t * t + 4 * t ** 4), 0, 1), r`$\int_0^1 2t\sqrt{1+t^2}\,dt=\frac23\left(2^{3/2}-1\right)$.`, 'Parametric arc length', 3),
    mcq('interpretation', r`A particle traces the unit circle twice for $0\le t\le4\pi$. What does $\int_0^{4\pi}\sqrt{x'^2+y'^2}\,dt$ give?`, [
      ['$4\\pi$: the distance travelled, counting both laps', 'Correct.'],
      ['$2\\pi$: the circumference', 'The curve is traced twice.'],
      ['0: it ends where it started', 'Speed is never negative.'],
      ['$\\pi$', 'The area of the disc, not a length.'],
    ], 'The integral of speed is distance travelled.', 'Arc length vs distance'),
  ],
  'calc-u9-vector-9-4': [
    num(r`$\mathbf r(t)=\langle t^2,\ \sin t\rangle$. Find the speed at $t=0$.`, sqrt(0 + 1), r`$\mathbf v=\langle 2t,\cos t\rangle=\langle0,1\rangle$.`, 'Velocity and speed'),
    num(r`$\mathbf r(t)=\langle t^3,\ 2t\rangle$. Find the speed at $t=1$.`, sqrt(9 + 4), r`$\mathbf v=\langle3,2\rangle$; $\sqrt{13}$.`, 'Speed', 3),
    mcq('interpretation', r`At some time a particle has $\mathbf v=\langle-2,0\rangle$. Describe its motion then.`, [
      ['Moving left at speed 2, neither up nor down', 'Correct.'],
      ['At rest', 'Speed is 2.'],
      ['Moving down', '$y$-velocity is 0.'],
      ['Moving right', '$x$-velocity is negative.'],
    ], 'Read components as horizontal and vertical motion.', 'Interpreting velocity vectors', 1),
  ],
  'calc-u9-vector-9-5': [
    num(r`$\mathbf v(t)=\langle2t,\ 3\rangle$ and $\mathbf r(0)=\langle1,0\rangle$. Find the $x$-coordinate at $t=2$.`, 1 + 4, r`$x=1+\int_0^2 2t\,dt=5$.`, 'Integrating velocity'),
    num(r`For the same particle, how far is it from the origin at $t=2$?`, sqrt(25 + 36), r`$\mathbf r(2)=\langle5,6\rangle$; $\sqrt{61}$.`, 'Position from velocity', 3),
    mcq('concept', r`Integrating $\mathbf v(t)$ to get $\mathbf r(t)$ gives a constant vector. What fixes it?`, [
      ['The initial position', 'Correct.'],
      ['The initial speed', 'Speed fixes velocity, not position.'],
      ['Nothing; it is always zero', 'Only if the particle starts at the origin.'],
      ['The acceleration', 'Acceleration fixes velocity up to a constant.'],
    ], 'Each integration needs one initial condition per component.', 'Initial conditions for vectors', 1),
  ],
  'calc-u9-vector-9-6': [
    num(r`$\mathbf v(t)=\langle\cos t,\ \sin t\rangle$. Find the distance travelled for $0\le t\le2$.`, 2, 'Speed is 1, so distance = 2.', 'Distance from speed'),
    num(r`$\mathbf v(t)=\langle 2t,\ t^2\rangle$. Find the distance travelled for $0\le t\le1$.`, simpson((t) => sqrt(4 * t * t + t ** 4), 0, 1), r`$\int_0^1t\sqrt{4+t^2}\,dt=\frac13\left(5^{3/2}-8\right)$.`, 'Distance travelled', 3),
    mcq('interpretation', r`What is the difference between $\int_a^b\mathbf v\,dt$ and $\int_a^b\lVert\mathbf v\rVert\,dt$?`, [
      ['The first is the displacement vector; the second is the distance travelled', 'Correct.'],
      ['They are equal', 'Only for straight-line motion in one direction.'],
      ['The first is speed, the second velocity', 'Integrals give position quantities.'],
      ['The first is acceleration', 'Acceleration is the derivative of velocity.'],
    ], 'Vector integral → displacement; speed integral → distance.', 'Displacement vs distance in the plane'),
  ],
  'calc-u9-polar-9-7': [
    num(r`A point has polar coordinates $r=2,\ \theta=\frac\pi3$. Find its $y$-coordinate.`, 2 * sin(PI / 3), r`$y=r\sin\theta=\sqrt3$.`, 'Polar to Cartesian', 3),
    num(r`For $r=2\sin\theta$, find $\frac{dy}{dx}$ at $\theta=\frac\pi6$.`, (() => {
      const t = PI / 6;
      const rr = 2 * sin(t);
      const dr = 2 * cos(t);
      return (dr * sin(t) + rr * cos(t)) / (dr * cos(t) - rr * sin(t));
    })(), r`$\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}=\tan2\theta=\sqrt3$.`, 'Polar derivatives', 3),
    mcq('concept', r`For a polar curve, what is $\frac{dr}{d\theta}$?`, [
      ['How fast the distance from the pole changes as the angle turns, not the slope of the tangent', 'Correct.'],
      ['The slope of the tangent line', 'Slope is $dy/dx$.'],
      ['The area swept out', 'Area uses $\\frac12r^2$.'],
      ['Always zero', 'Only for circles centred at the pole.'],
    ], 'Distinguish $dr/d\\theta$ from $dy/dx$.', 'Meaning of dr/dθ', 1),
  ],
  'calc-u9-polar-9-8': [
    num(r`Find the area enclosed by $r=2\cos\theta$.`, 0.5 * simpson((t) => (2 * cos(t)) ** 2, -PI / 2, PI / 2), r`$\frac12\int_{-\pi/2}^{\pi/2}4\cos^2\theta\,d\theta=\pi$.`, 'Polar area', 3),
    num(r`Find the area of one petal of $r=\sin2\theta$.`, 0.5 * simpson((t) => sin(2 * t) ** 2, 0, PI / 2), r`$\frac12\int_0^{\pi/2}\sin^22\theta\,d\theta=\frac\pi8$.`, 'Polar area', 4),
    mcq('interpretation', r`Why is polar area $\frac12\int r^2\,d\theta$ rather than $\int r\,d\theta$?`, [
      ['The region is made of thin sectors, each with area $\\frac12r^2\\,\\Delta\\theta$', 'Correct.'],
      ['Because polar coordinates double count', 'Not the reason.'],
      ['Because $r$ is always negative', 'It need not be.'],
      ['$\\int r\\,d\\theta$ is also correct', 'That has the wrong units.'],
    ], 'Sector area = ½ r² Δθ.', 'Polar area formula'),
  ],
  'calc-u9-polar-9-9': [
    num(r`Find the area inside $r=3\cos\theta$ and outside $r=1+\cos\theta$.`, 0.5 * simpson((t) => (3 * cos(t)) ** 2 - (1 + cos(t)) ** 2, -PI / 3, PI / 3), r`They meet at $\theta=\pm\frac\pi3$; $\frac12\int_{-\pi/3}^{\pi/3}\left[9\cos^2\theta-(1+\cos\theta)^2\right]d\theta=\pi$.`, 'Area between polar curves', 3),
    num(r`Find the area inside $r=1$ and outside $r=1-\cos\theta$.`, 0.5 * simpson((t) => 1 - (1 - cos(t)) ** 2, -PI / 2, PI / 2), r`They meet at $\pm\frac\pi2$; $\frac12\int_{-\pi/2}^{\pi/2}\left[1-(1-\cos\theta)^2\right]d\theta=2-\frac\pi4$.`, 'Area between polar curves', 3),
    mcq('concept', 'To find the area between two polar curves, what must you find first?', [
      ['The angles where they intersect, which become the limits', 'Correct.'],
      ['The Cartesian equations', 'Not needed.'],
      ['The arc lengths', 'Not needed.'],
      ['The slopes at the pole', 'Not needed.'],
    ], 'Area = ½∫(R² − r²) dθ between intersection angles.', 'Area between polar curves', 1),
  ],
  'calc-u10-10-1': [
    num(r`Find $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n(n+1)}$.`, 1, r`Telescoping: $S_N=1-\frac{1}{N+1}\to1$.`, 'Telescoping series'),
    num(r`Find the partial sum $S_5$ of $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n(n+1)}$.`, sum((n) => 1 / (n * (n + 1)), 1, 5), r`$1-\frac16=\frac56$.`, 'Partial sums', 4),
    mcq('concept', 'What does it mean for an infinite series to converge?', [
      ['Its sequence of partial sums approaches a finite limit', 'Correct.'],
      ['Its terms approach 0', 'Necessary but not sufficient.'],
      ['It has finitely many terms', 'It is infinite.'],
      ['Its terms are all positive', 'Not required.'],
    ], 'Convergence is about partial sums.', 'Definition of convergence', 1),
  ],
  'calc-u10-10-2': [
    num(r`Find $\displaystyle\sum_{n=0}^{\infty}3\left(\tfrac12\right)^n$.`, 3 / (1 - 0.5), r`$\frac{3}{1-1/2}=6$.`, 'Geometric series'),
    num(r`Find $\displaystyle\sum_{n=1}^{\infty}\left(\tfrac23\right)^n$.`, (2 / 3) / (1 - 2 / 3), r`First term $\frac23$, ratio $\frac23$: $\frac{2/3}{1/3}=2$.`, 'Geometric series'),
    mcq('transfer', 'A ball dropped from 10 m bounces back to half its previous height each time. What total distance does it travel?', [
      ['30 m', 'Correct: 10 down, then up and down $2(5+2.5+\\dots)=20$.'],
      ['20 m', 'That misses the bounces or the first drop.'],
      ['Infinite', 'The geometric series converges.'],
      ['15 m', 'Each bounce is counted twice (up and down).'],
    ], 'Model the bounces as a geometric series.', 'Geometric series in context'),
  ],
  'calc-u10-10-3': [
    num(r`Find $\displaystyle\lim_{n\to\infty}\frac{n}{2n+1}$, the limit of the terms of $\sum\frac{n}{2n+1}$.`, 0.5, 'Ratio of leading coefficients.', 'nth term test', 1),
    num(r`Find $\displaystyle\lim_{n\to\infty}\left(1+\frac1n\right)^n$.`, E, r`This limit is $e\neq0$, so $\sum\left(1+\frac1n\right)^n$ diverges.`, 'nth term test', 3),
    mcq('interpretation', r`The terms of $\sum\frac1n$ go to 0. What does the $n$th term test conclude?`, [
      ['Nothing: the test only proves divergence when terms do not go to 0', 'Correct: this series actually diverges.'],
      ['The series converges', 'Terms → 0 is not enough.'],
      ['The series diverges, by the nth term test', 'The test cannot show that here.'],
      ['The sum is 0', 'Not implied.'],
    ], 'The nth term test is one-way.', 'Limits of the nth term test'),
  ],
  'calc-u10-10-4': [
    num(r`Evaluate $\displaystyle\int_1^\infty\frac{dx}{x^3}$.`, 0.5, r`$\left[-\frac{1}{2x^2}\right]_1^\infty=\frac12$.`, 'Integral test', 1),
    num(r`Using the integral test, bound the remainder after 10 terms of $\sum\frac1{n^2}$: $\displaystyle\int_{10}^\infty\frac{dx}{x^2}$.`, 0.1, r`$\frac1{10}$.`, 'Integral test remainder', 1),
    mcq('concept', 'Which conditions must $f$ satisfy to use the integral test on $\\sum f(n)$?', [
      ['Positive, continuous and decreasing (eventually)', 'Correct.'],
      ['Alternating', 'That is a different test.'],
      ['Differentiable twice', 'Not required.'],
      ['Periodic', 'Not required.'],
    ], 'Check the hypotheses before using the test.', 'Hypotheses of the integral test', 1),
  ],
  'calc-u10-10-5': [
    num(r`Find $\displaystyle\sum_{n=1}^\infty\frac1{n^2}$ (a famous value).`, PI ** 2 / 6, r`$\frac{\pi^2}{6}$.`, 'p-series', 4),
    num(r`Find the partial sum $H_{10}=\displaystyle\sum_{n=1}^{10}\frac1n$.`, sum((n) => 1 / n, 1, 10), 'Add the first ten terms.', 'Harmonic series', 3),
    mcq('interpretation', r`The harmonic partial sums grow very slowly ($H_{10}\approx2.93$, $H_{1000}\approx7.49$). Does $\sum\frac1n$ converge?`, [
      ['No: it diverges, just slowly, like $\\ln n$', 'Correct.'],
      ['Yes, to about 7.5', 'The partial sums keep growing without bound.'],
      ['Yes, because the terms go to 0', 'Not sufficient.'],
      ['It cannot be decided', 'The p-series test with $p=1$ decides it.'],
    ], '$p$-series converge only for $p>1$.', 'Slow divergence'),
  ],
  'calc-u10-10-6': [
    num(r`Find $\displaystyle\lim_{n\to\infty}\frac{1/(n^2+n)}{1/n^2}$, the limit-comparison ratio.`, 1, r`$\frac{n^2}{n^2+n}\to1$.`, 'Limit comparison test'),
    num(r`$\sum\frac{1}{2^n+1}$ is compared with $\sum_{n=1}^\infty\frac1{2^n}$. What is the sum of the comparison series?`, 1, 'Geometric: $\\frac{1/2}{1-1/2}=1$.', 'Direct comparison test'),
    mcq('interpretation', r`$0\le a_n\le b_n$ and $\sum a_n$ diverges. What can you conclude about $\sum b_n$?`, [
      ['It diverges too', 'Correct: a bigger series of positive terms cannot converge.'],
      ['It converges', 'Backwards.'],
      ['Nothing', 'The comparison settles it.'],
      ['It converges to the same sum', 'No.'],
    ], 'Bigger than divergent → divergent; smaller than convergent → convergent.', 'Direct comparison logic'),
  ],
  'calc-u10-10-7': [
    num(r`Find $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}$.`, log(2), r`The alternating harmonic series sums to $\ln2$.`, 'Alternating series', 4),
    num(r`Find $\displaystyle\sum_{n=0}^\infty\frac{(-1)^n}{n!}$.`, exp(-1), r`It is the series for $e^{-1}$.`, 'Alternating series', 4),
    mcq('concept', 'Which conditions guarantee that $\\sum(-1)^n b_n$ converges?', [
      ['$b_n>0$, $b_n$ decreasing, and $b_n\\to0$', 'Correct.'],
      ['$b_n\\to0$ only', 'Decreasing is also needed.'],
      ['$b_n$ increasing', 'Then terms do not shrink.'],
      ['$\\sum b_n$ converges', 'Sufficient, but not what the alternating test checks.'],
    ], 'Alternating series test.', 'Alternating series test', 1),
  ],
  'calc-u10-10-8': [
    num(r`For $\sum\frac{n}{3^n}$, find $\displaystyle\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|$.`, 1 / 3, r`$\frac{n+1}{3n}\to\frac13$.`, 'Ratio test', 4),
    num(r`For $\sum\frac{n!}{n^n}$, find the ratio-test limit.`, exp(-1), r`$\left(\frac{n}{n+1}\right)^n\to\frac1e$.`, 'Ratio test', 4),
    mcq('interpretation', r`The ratio test gives a limit of 1 for both $\sum\frac1n$ and $\sum\frac1{n^2}$. What does that show?`, [
      ['A ratio of 1 is inconclusive: one diverges and the other converges', 'Correct.'],
      ['Both converge', '$\\sum\\frac1n$ diverges.'],
      ['Both diverge', '$\\sum\\frac1{n^2}$ converges.'],
      ['The ratio test is wrong', 'It just does not decide this case.'],
    ], 'Ratio limit < 1 converges, > 1 diverges, = 1 no conclusion.', 'Limits of the ratio test'),
  ],
  'calc-u10-10-9': [
    num(r`Find $\displaystyle\sum_{n=0}^\infty\left|\frac{(-1)^n}{2^n}\right|$.`, 2, 'Geometric with ratio 1/2: 2.', 'Absolute convergence'),
    num(r`Find $\displaystyle\sum_{n=0}^\infty\frac{(-1)^n}{2^n}$.`, 1 / (1 + 0.5), r`Ratio $-\frac12$: $\frac{1}{3/2}=\frac23$.`, 'Geometric series with negative ratio', 4),
    mcq('interpretation', r`Classify $\sum\frac{(-1)^n}{\sqrt n}$.`, [
      ['Conditionally convergent', 'Correct: it converges by the alternating test, but $\\sum\\frac1{\\sqrt n}$ diverges.'],
      ['Absolutely convergent', '$\\sum\\frac1{\\sqrt n}$ diverges.'],
      ['Divergent', 'The alternating test applies.'],
      ['Cannot be classified', 'It can.'],
    ], 'Test $\\sum|a_n|$ and $\\sum a_n$ separately.', 'Absolute vs conditional'),
  ],
  'calc-u10-10-10': [
    num(r`Bound the error after 9 terms of $\sum\frac{(-1)^{n+1}}{n}$.`, 0.1, 'The error is at most the first omitted term, 1/10.', 'Alternating series error bound', 1),
    num(r`How many terms of $\sum\frac{(-1)^{n+1}}{n^2}$ guarantee an error below 0.001?`, 31, r`Need $\frac{1}{(N+1)^2}<0.001$, so $N+1\ge32$.`, 'Alternating series error bound'),
    mcq('interpretation', r`Using 4 terms of an alternating series whose next term is negative, is the partial sum above or below the true sum?`, [
      ['Above: adding the negative next term would lower it toward the true sum', 'Correct.'],
      ['Below', 'The next correction is negative.'],
      ['Equal', 'Only if all remaining terms vanish.'],
      ['Cannot be determined', 'The sign of the next term decides it.'],
    ], 'The true sum lies between consecutive partial sums.', 'Direction of the error'),
  ],
  'calc-u10-10-11': [
    num(r`Use the degree-2 Maclaurin polynomial of $e^x$ to estimate $e^{0.5}$.`, 1 + 0.5 + 0.125, r`$1+0.5+\frac{0.25}{2}$.`, 'Taylor polynomials', 3),
    num(r`Use the degree-3 Maclaurin polynomial of $\sin x$ to estimate $\sin0.5$.`, 0.5 - 0.5 ** 3 / 6, r`$0.5-\frac{0.125}{6}$.`, 'Taylor polynomials', 4),
    mcq('interpretation', 'A Taylor polynomial centred at $a$ matches $f$ well near $a$ and poorly far away. Why?', [
      ['It is built to match $f$ and its derivatives at $a$ only', 'Correct.'],
      ['It is a polynomial, so it is always exact', 'Only for polynomial $f$ of lower degree.'],
      ['It matches $f$ everywhere equally', 'Accuracy decays with distance.'],
      ['Because $f$ is periodic', 'Not relevant.'],
    ], 'Local approximation by matching derivatives.', 'Meaning of Taylor polynomials'),
  ],
  'calc-u10-10-12': [
    num(r`Bound the error of the degree-2 Maclaurin estimate of $e^{0.5}$, using $M=2$ for $\lvert f'''\rvert$ on $[0,0.5]$.`, (2 * 0.5 ** 3) / 6, r`$\frac{M}{3!}(0.5)^3=\frac{2\cdot0.125}{6}$.`, 'Lagrange error bound', 4),
    num(r`Bound the error of the degree-2 Taylor estimate of $\ln1.1$ about 1, using $M=2$ for $\lvert f'''\rvert$ on $[1,1.1]$.`, (2 * 0.1 ** 3) / 6, r`$\frac{2}{6}(0.1)^3$.`, 'Lagrange error bound', 6),
    mcq('concept', 'In the Lagrange bound $\\frac{M}{(n+1)!}|x-a|^{n+1}$, what is $M$?', [
      ['A bound on $|f^{(n+1)}|$ between $a$ and $x$', 'Correct.'],
      ['The value of $f(a)$', 'Not used.'],
      ['The number of terms', 'That is $n+1$.'],
      ['The radius of convergence', 'Not used.'],
    ], 'Bound the next derivative on the interval.', 'Lagrange error bound', 1),
  ],
  'calc-u10-10-13': [
    num(r`Find the radius of convergence of $\displaystyle\sum\frac{x^n}{3^n}$.`, 3, r`Geometric with ratio $\frac x3$: need $|x|<3$.`, 'Radius of convergence'),
    num(r`$\displaystyle\sum\frac{(x-2)^n}{n}$ converges on $[1,3)$. What is the length of the interval of convergence?`, 2, 'From 1 to 3.', 'Interval of convergence'),
    mcq('interpretation', r`Why must the endpoints $x=1$ and $x=3$ of $\sum\frac{(x-2)^n}{n}$ be tested separately?`, [
      ['The ratio test gives 1 there, which is inconclusive', 'Correct: at 1 it is alternating harmonic (converges); at 3 harmonic (diverges).'],
      ['Endpoints always converge', 'Here one does not.'],
      ['Endpoints always diverge', 'Here one converges.'],
      ['They do not need testing', 'They decide the interval.'],
    ], 'Test endpoints with another test.', 'Endpoint behaviour'),
  ],
  'calc-u10-10-14': [
    num(r`Find the coefficient of $x^3$ in the Maclaurin series of $e^{2x}$.`, 2 ** 3 / fact(3), r`$\frac{(2x)^3}{3!}=\frac86x^3$.`, 'Maclaurin coefficients', 4),
    num(r`Find the coefficient of $x^4$ in the Maclaurin series of $\cos x$.`, 1 / fact(4), r`$\frac{x^4}{4!}$.`, 'Maclaurin coefficients', 5),
    mcq('transfer', r`$f(0)=2$, $f'(0)=-1$, $f''(0)=6$. What is the degree-2 Maclaurin polynomial?`, [
      ['$2-x+3x^2$', 'Correct: $\\frac{f\'\'(0)}{2!}=3$.'],
      ['$2-x+6x^2$', 'Divide by $2!$.'],
      ['$2+x+3x^2$', 'The linear coefficient is $-1$.'],
      ['$6x^2-x+2$ divided by 2', 'Only the $x^2$ term is divided.'],
    ], 'Coefficient of $x^k$ is $f^{(k)}(0)/k!$.', 'Building a Taylor polynomial'),
  ],
  'calc-u10-10-15': [
    num(r`Find the coefficient of $x^5$ in the power series of $\frac{x}{1+x^2}$.`, 1, r`$x\sum(-x^2)^n$; $x^5$ comes from $n=2$: $(+1)$.`, 'Power series from geometric series'),
    num(r`Find the radius of convergence of the power series for $\frac{1}{1+4x^2}$.`, 0.5, r`Need $|4x^2|<1$, so $|x|<\frac12$.`, 'Radius from a geometric series', 1),
    mcq('transfer', r`Starting from $\frac{1}{1-x}=\sum x^n$, how do you get a series for $\ln(1-x)$?`, [
      ['Integrate term by term and negate: $-\\sum\\frac{x^{n+1}}{n+1}$', 'Correct: $\\frac{d}{dx}\\ln(1-x)=-\\frac{1}{1-x}$.'],
      ['Differentiate term by term', 'That gives $\\frac{1}{(1-x)^2}$.'],
      ['Square the series', 'That gives $\\frac{1}{(1-x)^2}$ as well.'],
      ['Substitute $\\ln x$ for $x$', 'That is not valid here.'],
    ], 'Manipulate known series by substitution, differentiation and integration.', 'Building new power series'),
  ],
};

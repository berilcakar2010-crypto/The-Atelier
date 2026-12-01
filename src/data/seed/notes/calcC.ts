import type { NoteSpec } from './build';

const r = String.raw;

/** AP Calculus BC Units 8–10. */
export const calcC: NoteSpec[] = [
  /* ---------------- Unit 8: Applications of integration ---------------- */
  {
    id: 'calc-u8-8-1',
    title: 'Average Value of a Function',
    core: r`The average value of $f$ on $[a,b]$ is
$$f_{\text{avg}}=\frac{1}{b-a}\int_a^b f(x)\,dx.$$
It is the height of the rectangle on $[a,b]$ with the same area as under $f$. By the **Mean Value Theorem for integrals**, a continuous $f$ actually takes this value somewhere in $[a,b]$.

Do not confuse with the average **rate of change** $\frac{f(b)-f(a)}{b-a}$.`,
    checks: [{ p: r`Average value of $f(x)=x^2$ on $[0,3]$?`, hint: '(1/3)∫₀³x² dx', num: 3, tol: 0, why: '(1/3)(9) = 3.' }],
    qs: [
      {
        stem: r`Temperature is $T(t)=20+4\sin\left(\frac{\pi t}{12}\right)$ °C for $0\le t\le 12$ hours. What is the average temperature (2 d.p.)?`,
        skill: 'application',
        num: 22.55,
        tol: 0.02,
        unit: '°C',
        sol: '(1/12)∫₀¹² T dt = 20 + (1/12)(96/π) = 20 + 8/π ≈ 22.55 °C.',
        concept: 'Average value of a function',
        mis: 'Using (T(12) − T(0))/12, which is the average rate of change.',
      },
    ],
  },
  {
    id: 'calc-u8-8-2',
    title: 'Position, Velocity and Acceleration with Integrals',
    core: r`- **Displacement** on $[a,b]$: $\int_a^b v(t)\,dt$ (signed; can be negative).
- **Total distance**: $\int_a^b|v(t)|\,dt$. Split at the times $v$ changes sign.
- **Position**: $x(b)=x(a)+\int_a^b v(t)\,dt$.
- Similarly $v(b)=v(a)+\int_a^b a(t)\,dt$.`,
    checks: [{ p: r`$v(t)=t-2$ on $[0,4]$. Total distance travelled?`, hint: 'v < 0 on (0, 2), > 0 on (2, 4).', num: 4, tol: 0, why: 'Each piece has area 2; displacement is 0 but distance is 4.' }],
    qs: [
      {
        stem: r`$v(t)=3t^2-6t$ m/s and $x(0)=5$ m. Find $x(3)$.`,
        skill: 'application',
        num: 5,
        tol: 0,
        unit: 'm',
        sol: 'x(3) = 5 + ∫₀³(3t² − 6t) dt = 5 + [t³ − 3t²]₀³ = 5 + 0 = 5 m.',
        concept: 'Position from velocity',
      },
      {
        stem: 'Which integral gives the total distance travelled on [0, 5]?',
        opts: [[r`$\int_0^5|v(t)|\,dt$`, 'Correct.'], [r`$\int_0^5v(t)\,dt$`, 'That is displacement.'], [r`$\left|\int_0^5v(t)\,dt\right|$`, 'Absolute value of displacement, not distance.'], [r`$\int_0^5a(t)\,dt$`, 'That is change in velocity.']],
        sol: 'Distance integrates speed |v|.',
        concept: 'Distance versus displacement',
      },
    ],
  },
  {
    id: 'calc-u8-8-3',
    title: 'Accumulation in Applied Contexts',
    core: r`If $r(t)$ is a rate of change of a quantity $Q$, then $\int_a^b r(t)\,dt$ is the net change in $Q$, and
$$Q(b)=Q(a)+\int_a^b r(t)\,dt.$$
With an inflow $I(t)$ and an outflow $O(t)$: $Q(b)=Q(a)+\int_a^b[I(t)-O(t)]\,dt$, and $Q$ is maximised where $I-O$ changes from positive to negative (or at an endpoint).

Interpretations need units and the interval: "$\int_0^4 R(t)\,dt=120$ means 120 litres of water entered the tank during the first 4 minutes."`,
    checks: [{ p: 'A pool has 500 L. Water enters at 20 L/min and leaves at 12 L/min for 15 min. How much water then (L)?', hint: '500 + ∫(20 − 12)', num: 620, tol: 0, why: '500 + 8·15 = 620 L.' }],
    qs: [
      {
        stem: 'R(t) is the rate (cars/hour) cars enter a car park. Interpret ∫₂⁵ R(t) dt = 340.',
        opts: [['340 cars entered between t = 2 and t = 5 hours', 'Correct.'], ['At t = 5, 340 cars are in the car park', 'That needs the initial amount and outflow.'], ['Cars enter at 340 per hour', 'That is a rate.'], ['The rate increased by 340', 'That would be R(5) − R(2).']],
        sol: 'Integral of a rate = amount accumulated over the interval.',
        concept: 'Interpreting definite integrals',
      },
    ],
  },
  {
    id: 'calc-u8-8-4',
    title: 'Area Between Curves (functions of x)',
    core: r`If $f(x)\ge g(x)$ on $[a,b]$, the area between them is
$$\int_a^b[f(x)-g(x)]\,dx\quad(\text{top}-\text{bottom}).$$
Find $a$, $b$ by solving $f(x)=g(x)$ when the region is bounded by the curves alone.`,
    checks: [{ p: r`Area between $y=x$ and $y=x^2$?`, hint: 'They meet at 0 and 1; x is on top.', num: 0.1667, tol: 0.001, why: '∫₀¹(x − x²) dx = 1/2 − 1/3 = 1/6.' }],
    qs: [
      {
        stem: r`Area between $y=4-x^2$ and $y=0$?`,
        skill: 'application',
        num: 10.667,
        tol: 0.002,
        sol: '∫₋₂²(4 − x²) dx = 2(8 − 8/3) = 32/3 ≈ 10.667.',
        concept: 'Area between curves',
      },
    ],
  },
  {
    id: 'calc-u8-8-5',
    title: 'Area Between Curves (functions of y)',
    core: r`When the region is bounded on the left and right by curves $x=g(y)$ and $x=f(y)$, integrate in $y$:
$$\int_c^d[f(y)-g(y)]\,dy\quad(\text{right}-\text{left}).$$
This is easier when integrating in $x$ would need two integrals (the top or bottom boundary changes formula).`,
    checks: [{ p: r`Area between $x=y^2$ and $x=4$?`, hint: '∫₋₂²(4 − y²) dy', num: 10.667, tol: 0.002, why: '32/3.' }],
    qs: [
      {
        stem: 'When integrating with respect to y, the integrand is',
        opts: [['Right curve minus left curve', 'Correct.'], ['Top curve minus bottom curve', 'That is for dx.'], ['Left minus right', 'Gives a negative area.'], ['The larger y-value minus the smaller', 'The integrand is in x-values.']],
        sol: 'Horizontal strips have length x_right − x_left.',
        concept: 'Area with respect to y',
      },
    ],
  },
  {
    id: 'calc-u8-8-6',
    title: 'Curves Intersecting More Than Twice',
    core: r`When curves cross several times, which is on top changes. Either split the integral at every intersection, or integrate the absolute difference:
$$\text{Area}=\int_a^b|f(x)-g(x)|\,dx.$$
A plain $\int(f-g)$ across a crossing lets positive and negative parts cancel and underestimates the area.`,
    checks: [{ p: r`Area enclosed by $y=x^3$ and $y=x$?`, hint: 'Intersections −1, 0, 1; symmetric.', num: 0.5, tol: 0.001, why: '2∫₀¹(x − x³) dx = 2(1/4) = 1/2.' }],
    qs: [
      {
        stem: r`Why is $\int_{-1}^1(x^3-x)\,dx=0$ not the area between $y=x^3$ and $y=x$?`,
        opts: [['The curves swap order at 0, so positive and negative parts cancel', 'Correct.'], ['The region is unbounded', 'It is bounded.'], ['Area requires dy', 'Not required.'], ['The integrand should be x³ + x', 'No.']],
        sol: 'Use |x³ − x| or split at x = 0.',
        concept: 'Absolute value for area',
      },
    ],
  },
  {
    id: 'calc-u8-8-7',
    title: 'Volumes with Square and Rectangle Cross Sections',
    core: r`If every cross section perpendicular to the $x$-axis has area $A(x)$, the volume is
$$V=\int_a^b A(x)\,dx.$$
For squares whose side $s(x)$ spans the base region (top − bottom): $A=s^2$. For rectangles of height $h$ times base: $A=h\cdot s$.`,
    checks: [{ p: r`Base: region under $y=\sqrt x$ from 0 to 4. Cross sections ⊥ x-axis are squares. Volume?`, hint: 'A = (√x)² = x.', num: 8, tol: 0, why: '∫₀⁴x dx = 8.' }],
    qs: [
      {
        stem: r`Base between $y=2x$ and $y=x^2$; cross sections ⊥ x-axis are squares. Volume (3 d.p.)?`,
        skill: 'application',
        num: 1.067,
        tol: 0.002,
        sol: 'Side 2x − x² on [0, 2]. ∫₀²(2x − x²)² dx = ∫(4x² − 4x³ + x⁴) = 32/3 − 16 + 32/5 = 16/15 ≈ 1.067.',
        concept: 'Known cross sections',
      },
    ],
  },
  {
    id: 'calc-u8-8-8',
    title: 'Volumes with Triangle and Semicircle Cross Sections',
    core: r`Same method, different area formula, with side or diameter $s$:
- equilateral triangle: $A=\frac{\sqrt3}{4}s^2$;
- isosceles right triangle with leg $s$: $A=\frac12s^2$;
- semicircle with diameter $s$: $A=\frac12\pi\left(\frac s2\right)^2=\frac{\pi s^2}{8}$.`,
    checks: [{ p: r`Base: $0\le y\le 1-x$, $0\le x\le1$. Semicircle cross sections ⊥ x-axis. Volume (4 d.p.)?`, hint: 'A = π(1 − x)²/8.', num: 0.1309, tol: 0.0005, why: '(π/8)·(1/3) = π/24 ≈ 0.1309.' }],
    qs: [
      {
        stem: 'A cross section is a semicircle with diameter s. Its area is',
        opts: [[r`$\frac{\pi s^2}{8}$`, 'Correct.'], [r`$\frac{\pi s^2}{2}$`, 'Uses s as the radius.'], [r`$\frac{\pi s^2}{4}$`, 'That is a full circle with diameter s.'], [r`$\pi s^2$`, 'No.']],
        sol: 'Radius s/2: ½π(s/2)² = πs²/8.',
        concept: 'Cross-section area formulas',
        mis: 'Using the diameter as the radius.',
      },
    ],
  },
  {
    id: 'calc-u8-8-9',
    title: 'Disc Method about the x- or y-Axis',
    core: r`Revolving the region under $y=f(x)$ about the $x$-axis makes discs of radius $f(x)$:
$$V=\pi\int_a^b[f(x)]^2\,dx.$$
About the $y$-axis, write $x$ in terms of $y$: $V=\pi\int_c^d[g(y)]^2\,dy$.`,
    checks: [{ p: r`Revolve $y=\sqrt x$, $0\le x\le 2$, about the x-axis. Volume / π?`, hint: '∫₀² x dx', num: 2, tol: 0, why: 'V = π∫₀²x dx = 2π.' }],
    qs: [
      {
        stem: r`Revolve $y=x^2$, $0\le x\le1$, about the x-axis. Volume (3 d.p.)?`,
        skill: 'application',
        num: 0.628,
        tol: 0.002,
        sol: 'π∫₀¹x⁴ dx = π/5 ≈ 0.628.',
        concept: 'Disc method',
      },
    ],
  },
  {
    id: 'calc-u8-8-10',
    title: 'Disc Method about Other Axes',
    core: r`About a horizontal line $y=k$, the radius is the distance from the curve to the axis: $R(x)=|f(x)-k|$.
$$V=\pi\int_a^b[f(x)-k]^2\,dx.$$
About a vertical line $x=h$, use $R(y)=|g(y)-h|$ and integrate in $y$. Sketch the axis and a radius each time.`,
    checks: [{ p: r`Region between $y=x^2$ and $y=1$ revolved about $y=1$. Volume / π (4 d.p.)?`, hint: 'R = 1 − x², x from −1 to 1.', num: 1.0667, tol: 0.002, why: '∫₋₁¹(1 − x²)² dx = 16/15.' }],
    qs: [
      {
        stem: 'The region between y = f(x) and the line y = 3 (with f(x) ≤ 3) is revolved about y = 3. The radius of each disc is',
        opts: [['3 − f(x)', 'Correct: distance from curve up to the axis.'], ['f(x)', 'That is the distance to the x-axis.'], ['f(x) + 3', 'Distance subtracts.'], ['3', 'Constant only if f = 0.']],
        sol: 'Radius = axis − curve when the axis lies above the curve.',
        concept: 'Radius about a shifted axis',
      },
    ],
  },
  {
    id: 'calc-u8-8-11',
    title: 'Washer Method about the x- or y-Axis',
    core: r`When the region does not touch the axis, each slice is a washer with outer radius $R$ and inner radius $r$:
$$V=\pi\int_a^b\left(R(x)^2-r(x)^2\right)dx.$$
Square each radius separately: $(R^2-r^2)$, **not** $(R-r)^2$.`,
    checks: [{ p: r`Region between $y=x$ and $y=x^2$ revolved about the x-axis. Volume / π (4 d.p.)?`, hint: 'R = x, r = x².', num: 0.1333, tol: 0.001, why: '∫₀¹(x² − x⁴) = 1/3 − 1/5 = 2/15.' }],
    qs: [
      {
        stem: 'In the washer method, the integrand is',
        opts: [[r`$\pi(R^2-r^2)$`, 'Correct.'], [r`$\pi(R-r)^2$`, 'Common mistake: not the same.'], [r`$2\pi(R-r)$`, 'No.'], [r`$\pi R^2$`, 'That is a disc.']],
        sol: 'Area of a washer = πR² − πr².',
        concept: 'Washer method',
        mis: '(R − r)² ≠ R² − r².',
      },
    ],
  },
  {
    id: 'calc-u8-8-12',
    title: 'Washer Method about Other Axes',
    core: r`About $y=k$: $R$ and $r$ are distances from the axis to the far and near curves. E.g. revolving the region between $y=x$ and $y=x^2$ about $y=-1$: $R=x+1$, $r=x^2+1$.

About $x=h$: write the curves as $x=g(y)$ and use horizontal distances to $x=h$, integrating in $y$.`,
    checks: [{ p: r`Region between $y=x$ and $y=x^2$ about $y=-1$. Volume / π (4 d.p.)?`, hint: '∫₀¹[(x+1)² − (x²+1)²] dx', num: 0.4667, tol: 0.002, why: '∫(x² + 2x + 1 − x⁴ − 2x² − 1) = ∫(−x² + 2x − x⁴) = −1/3 + 1 − 1/5 = 7/15.' }],
    qs: [
      {
        stem: 'Region between y = √x and y = x is revolved about y = 2. Which are R and r?',
        opts: [['R = 2 − x, r = 2 − √x', 'Correct: the farther curve from y = 2 is the lower one, y = x.'], ['R = 2 − √x, r = 2 − x', 'Swapped: √x ≥ x on [0, 1], so √x is nearer to 2.'], ['R = √x, r = x', 'That is about the x-axis.'], ['R = √x + 2, r = x + 2', 'That is about y = −2.']],
        sol: 'On [0,1], √x ≥ x, so y = x is farther from the line y = 2.',
        concept: 'Radii about a horizontal line',
      },
    ],
  },
  {
    id: 'calc-u8-8-13',
    title: 'Arc Length and Distance Travelled',
    core: r`The length of $y=f(x)$ from $a$ to $b$ (with $f'$ continuous):
$$L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx.$$
It adds up tiny hypotenuses $\sqrt{dx^2+dy^2}$. Most arc-length integrals need a calculator.`,
    checks: [{ p: r`Length of $y=\frac23x^{3/2}$ from 0 to 3?`, hint: "1 + (f')² = 1 + x.", num: 4.6667, tol: 0.002, why: '∫₀³√(1+x) dx = (2/3)(8 − 1) = 14/3.' }],
    qs: [
      {
        stem: r`Which integral gives the length of $y=\sin x$ on $[0,\pi]$?`,
        opts: [[r`$\int_0^\pi\sqrt{1+\cos^2x}\,dx$`, 'Correct.'], [r`$\int_0^\pi\sqrt{1+\sin^2x}\,dx$`, 'Use the derivative.'], [r`$\int_0^\pi(1+\cos x)\,dx$`, 'Missing the square root and square.'], [r`$\int_0^\pi\sin x\,dx$`, 'That is area.']],
        sol: "f'(x) = cos x.",
        concept: 'Arc length formula',
      },
    ],
  },

  /* ---------------- Unit 9: Parametric, polar, vector ---------------- */
  {
    id: 'calc-u9-param-9-1',
    title: 'Parametric Equations and Their Derivatives',
    core: r`A **parametric curve** gives $x=x(t)$, $y=y(t)$. The slope is
$$\frac{dy}{dx}=\frac{dy/dt}{dx/dt}\quad(dx/dt\neq0).$$
Horizontal tangent: $dy/dt=0$, $dx/dt\ne0$. Vertical tangent: $dx/dt=0$, $dy/dt\ne0$.`,
    checks: [{ p: r`$x=t^2$, $y=t^3$. $\frac{dy}{dx}$ at $t=2$?`, hint: '3t²/(2t)', num: 3, tol: 0, why: '3t/2 = 3.' }],
    qs: [
      {
        stem: r`$x=\cos t$, $y=\sin t$. At $t=\pi/4$, $\frac{dy}{dx}$ = ?`,
        skill: 'application',
        num: -1,
        tol: 0.001,
        sol: 'dy/dx = cos t / (−sin t) = −cot(π/4) = −1.',
        concept: 'Parametric slope',
      },
    ],
  },
  {
    id: 'calc-u9-param-9-2',
    title: 'Second Derivatives of Parametric Equations',
    core: r`$$\frac{d^2y}{dx^2}=\frac{\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)}{dx/dt}.$$
Differentiate the slope with respect to $t$, then divide by $dx/dt$ again. It is **not** $\frac{y''(t)}{x''(t)}$.`,
    pitfall: [r`$\frac{d^2y}{dx^2}=\frac{d^2y/dt^2}{d^2x/dt^2}$`, 'Wrong. Differentiate dy/dx with respect to t, then divide by dx/dt.'],
    checks: [{ p: r`$x=t^2$, $y=t^3$. $\frac{d^2y}{dx^2}$ at $t=1$?`, hint: 'dy/dx = 3t/2; d/dt = 3/2; divide by 2t.', num: 0.75, tol: 0.001, why: '(3/2)/(2·1) = 3/4.' }],
    qs: [
      {
        stem: r`$x=t+1$, $y=t^2$. $\frac{d^2y}{dx^2}$ = ?`,
        skill: 'application',
        num: 2,
        tol: 0,
        sol: 'dy/dx = 2t; d/dt(2t) = 2; dx/dt = 1, so 2.',
        concept: 'Second derivative of a parametric curve',
      },
    ],
  },
  {
    id: 'calc-u9-param-9-3',
    title: 'Arc Length of Parametric Curves',
    core: r`$$L=\int_a^b\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt.$$
For a moving particle this is the **total distance travelled**, since the integrand is the speed.`,
    checks: [{ p: r`$x=3t$, $y=4t$ for $0\le t\le2$. Length?`, hint: 'Speed √(9 + 16) = 5.', num: 10, tol: 0, why: '5 × 2 = 10.' }],
    qs: [
      {
        stem: r`Length of $x=\cos t$, $y=\sin t$, $0\le t\le\pi$?`,
        opts: [[r`$\pi$`, 'Correct: half the unit circle.'], [r`$2\pi$`, 'That is the whole circle.'], ['2', 'That is the diameter.'], ['1', 'No.']],
        sol: '√(sin² + cos²) = 1, so L = ∫₀^π 1 dt = π.',
        concept: 'Parametric arc length',
      },
    ],
  },
  {
    id: 'calc-u9-vector-9-4',
    title: 'Vector-Valued Functions and Their Derivatives',
    core: r`A position vector $\vec r(t)=\langle x(t),y(t)\rangle$. Differentiate component-wise:
- velocity $\vec v(t)=\langle x'(t),y'(t)\rangle$;
- acceleration $\vec a(t)=\langle x''(t),y''(t)\rangle$;
- **speed** $=|\vec v(t)|=\sqrt{x'(t)^2+y'(t)^2}$.`,
    checks: [{ p: r`$\vec r(t)=\langle t^2,\,4t\rangle$. Speed at $t=2$ (3 d.p.)?`, hint: 'v = ⟨2t, 4⟩.', num: 5.657, tol: 0.002, why: '|⟨4, 4⟩| = 4√2 ≈ 5.657.' }],
    qs: [
      {
        stem: r`$\vec r(t)=\langle e^{t},\,\sin t\rangle$. The acceleration at $t=0$ is`,
        opts: [[r`$\langle1,0\rangle$`, 'Correct: ⟨eᵗ, −sin t⟩ at 0.'], [r`$\langle1,1\rangle$`, 'That is the velocity.'], [r`$\langle0,-1\rangle$`, 'No.'], [r`$\langle e,0\rangle$`, 'e⁰ = 1.']],
        sol: 'a(t) = ⟨eᵗ, −sin t⟩ = ⟨1, 0⟩.',
        concept: 'Vector derivatives',
      },
    ],
  },
  {
    id: 'calc-u9-vector-9-5',
    title: 'Integrating Vector-Valued Functions',
    core: r`Integrate component-wise, with a constant vector:
$$\int\vec v(t)\,dt=\left\langle\int x'(t)\,dt,\int y'(t)\,dt\right\rangle+\vec C.$$
Position from velocity: $\vec r(b)=\vec r(a)+\int_a^b\vec v(t)\,dt$.`,
    checks: [{ p: r`$\vec v(t)=\langle 2t,\,3\rangle$, $\vec r(0)=\langle1,1\rangle$. What is the x-coordinate at $t=2$?`, hint: '1 + ∫₀²2t dt', num: 5, tol: 0, why: '1 + 4 = 5 (and y = 1 + 6 = 7).' }],
    qs: [
      {
        stem: r`$\vec a(t)=\langle0,-10\rangle$, $\vec v(0)=\langle5,20\rangle$. When is the y-velocity zero?`,
        skill: 'application',
        num: 2,
        tol: 0,
        unit: 's',
        sol: 'y-velocity = 20 − 10t = 0 at t = 2.',
        concept: 'Integrating acceleration vectors',
      },
    ],
  },
  {
    id: 'calc-u9-vector-9-6',
    title: 'Motion with Parametric and Vector Functions',
    core: r`For a particle in the plane:
- position $\vec r(t)$, velocity $\vec r'(t)$, acceleration $\vec r''(t)$;
- speed $|\vec v|$; total distance $\int_a^b|\vec v(t)|\,dt$;
- displacement $\vec r(b)-\vec r(a)=\int_a^b\vec v(t)\,dt$;
- moving left when $x'(t)<0$, upward when $y'(t)>0$.`,
    checks: [{ p: r`$x'(t)=t-3$, $y'(t)=2$. For what $t$ is the particle moving straight up (only vertical)?`, hint: "x' = 0.", num: 3, tol: 0, why: "x'(3) = 0 and y' ≠ 0." }],
    qs: [
      {
        stem: 'Total distance travelled by a particle from t = 0 to t = 4 is',
        opts: [[r`$\int_0^4\sqrt{x'(t)^2+y'(t)^2}\,dt$`, 'Correct.'], [r`$|\vec r(4)-\vec r(0)|$`, 'That is the straight-line displacement.'], [r`$\int_0^4(x'(t)+y'(t))\,dt$`, 'No.'], [r`$\sqrt{x(4)^2+y(4)^2}$`, 'Distance from origin.']],
        sol: 'Integrate speed.',
        concept: 'Distance in the plane',
      },
    ],
  },
  {
    id: 'calc-u9-polar-9-7',
    title: 'Polar Coordinates and Polar Derivatives',
    core: r`A point $(r,\theta)$ has $x=r\cos\theta$, $y=r\sin\theta$. For $r=f(\theta)$, treat $\theta$ as a parameter:
$$\frac{dy}{dx}=\frac{dy/d\theta}{dx/d\theta}=\frac{f'(\theta)\sin\theta+f(\theta)\cos\theta}{f'(\theta)\cos\theta-f(\theta)\sin\theta}.$$
$\frac{dr}{d\theta}>0$ means the point is moving away from the origin (when $r>0$).`,
    checks: [{ p: r`Convert the polar point $(2,\pi/3)$ to Cartesian. Enter $x$.`, hint: '2 cos(π/3).', num: 1, tol: 0.001, why: 'x = 1, y = √3.' }],
    qs: [
      {
        stem: r`For $r=\theta$, at $\theta=\pi/2$, is the curve moving toward or away from the origin as θ increases?`,
        opts: [['Away: dr/dθ = 1 > 0 with r > 0', 'Correct.'], ['Toward', 'r is increasing.'], ['Neither', 'r changes.'], ['Cannot tell', 'dr/dθ tells you.']],
        sol: 'r = θ > 0 and dr/dθ = 1 > 0: distance from the origin increases.',
        concept: 'Meaning of dr/dθ',
      },
    ],
  },
  {
    id: 'calc-u9-polar-9-8',
    title: 'Area of a Polar Region',
    core: r`The area swept by $r=f(\theta)$ from $\alpha$ to $\beta$ is
$$A=\frac12\int_\alpha^\beta r^2\,d\theta.$$
It adds up thin circular sectors of area $\frac12r^2\,d\theta$. Choose limits that trace the region exactly once.`,
    checks: [{ p: r`Area inside $r=2$ (a circle), via the polar formula, divided by π?`, hint: '½∫₀^{2π}4 dθ', num: 4, tol: 0, why: '4π, as expected for radius 2.' }],
    qs: [
      {
        stem: r`Area inside one petal of $r=\sin(2\theta)$, $0\le\theta\le\pi/2$ (4 d.p.)?`,
        skill: 'application',
        num: 0.3927,
        tol: 0.001,
        sol: '½∫₀^{π/2}sin²2θ dθ = ½·(π/4) = π/8 ≈ 0.3927.',
        concept: 'Polar area',
      },
    ],
  },
  {
    id: 'calc-u9-polar-9-9',
    title: 'Area Between Two Polar Curves',
    core: r`For a region between an outer curve $R(\theta)$ and inner curve $r(\theta)$:
$$A=\frac12\int_\alpha^\beta\left(R^2-r^2\right)d\theta.$$
Find $\alpha,\beta$ by setting the curves equal. As with washers, square each radius separately.`,
    checks: [{ p: r`Area inside $r=2$ and outside $r=1$, divided by π?`, hint: '½∫₀^{2π}(4 − 1) dθ', num: 3, tol: 0, why: '3π.' }],
    qs: [
      {
        stem: r`Inside $r=3\cos\theta$ and outside $r=1+\cos\theta$: the curves meet where`,
        opts: [[r`$\cos\theta=\frac12$`, 'Correct: 3cos θ = 1 + cos θ.'], [r`$\cos\theta=1$`, 'Check the algebra.'], [r`$\theta=0$`, 'At θ = 0, r = 3 and 2.'], [r`$\cos\theta=\frac13$`, 'No.']],
        sol: '2cos θ = 1, so θ = ±π/3.',
        concept: 'Intersection of polar curves',
      },
    ],
  },

  /* ---------------- Unit 10: Series ---------------- */
  {
    id: 'calc-u10-10-1',
    title: 'Convergent and Divergent Series',
    core: r`A **series** $\sum_{n=1}^\infty a_n$ is the limit of its **partial sums** $S_N=a_1+\dots+a_N$. If $S_N\to S$ (finite), the series **converges** to $S$; otherwise it **diverges**.

Do not confuse the sequence of terms $a_n$ with the sequence of partial sums $S_N$. A series can diverge even when $a_n\to0$ (the harmonic series).`,
    checks: [{ p: r`If $S_N=\frac{2N}{N+1}$, what is $\sum a_n$?`, hint: 'Limit of S_N.', num: 2, tol: 0, why: 'S_N → 2.' }],
    qs: [
      {
        stem: 'A series converges when',
        opts: [['Its partial sums approach a finite limit', 'Correct.'], ['Its terms approach 0', 'Necessary but not sufficient.'], ['Its terms are decreasing', 'Not sufficient.'], ['It has a finite number of positive terms', 'No.']],
        sol: 'By definition, convergence is about partial sums.',
        concept: 'Definition of convergence',
      },
    ],
  },
  {
    id: 'calc-u10-10-2',
    title: 'Geometric Series',
    core: r`$$\sum_{n=0}^\infty ar^n=a+ar+ar^2+\dots=\frac{a}{1-r}\quad\text{if }|r|<1,$$
and diverges if $|r|\ge1$. Here $a$ is the **first term** and $r$ the common ratio. Re-index carefully: $\sum_{n=1}^\infty\frac{3}{2^n}$ has first term $\frac32$.`,
    checks: [{ p: r`$\sum_{n=1}^\infty 3\left(\frac12\right)^n$`, hint: 'First term 3/2, r = 1/2.', num: 3, tol: 0, why: '(3/2)/(1/2) = 3.' }],
    qs: [
      {
        stem: r`$\sum_{n=0}^\infty\dfrac{(-2)^n}{3^n}$ =`,
        skill: 'application',
        num: 0.6,
        tol: 0.001,
        sol: 'r = −2/3, a = 1: 1/(1 + 2/3) = 3/5.',
        concept: 'Geometric series sum',
      },
    ],
  },
  {
    id: 'calc-u10-10-3',
    title: 'The nth Term Test for Divergence',
    core: r`If $\lim_{n\to\infty}a_n\ne0$ (or does not exist), then $\sum a_n$ **diverges**.

The test can only prove divergence. If $a_n\to0$, the test says **nothing**: e.g. $\sum\frac1n$ diverges while $\sum\frac1{n^2}$ converges.`,
    pitfall: ['If aₙ → 0, the series converges.', 'False. The harmonic series is the counterexample.'],
    checks: [{
      p: r`What does the nth term test say about $\sum\frac{n}{2n+1}$?`,
      hint: 'Limit of the terms.',
      choices: ['It diverges, because terms → 1/2', 'It converges', 'Inconclusive', 'It converges to 1/2'],
      correct: 0,
      why: 'Terms approach 1/2 ≠ 0.',
    }],
    qs: [
      {
        stem: r`For $\sum\frac{1}{\sqrt n}$, the nth term test`,
        opts: [['Is inconclusive', 'Correct: terms → 0.'], ['Shows divergence', 'Terms do go to 0.'], ['Shows convergence', 'It never shows convergence.'], ['Gives the sum', 'No.']],
        sol: 'aₙ → 0, so the test gives no information (it is a divergent p-series with p = 1/2).',
        concept: 'Limits of the nth term test',
      },
    ],
  },
  {
    id: 'calc-u10-10-4',
    title: 'The Integral Test',
    core: r`If $f$ is **positive, continuous and decreasing** for $x\ge1$ and $a_n=f(n)$, then $\sum a_n$ and $\int_1^\infty f(x)\,dx$ both converge or both diverge. The value of the integral is not the sum of the series.`,
    checks: [{
      p: r`Use the integral test on $\sum\frac{1}{n\ln n}$ ($n\ge2$).`,
      hint: '∫ dx/(x ln x) = ln(ln x).',
      choices: ['Diverges', 'Converges', 'Test does not apply', 'Converges to 1'],
      correct: 0,
      why: 'ln(ln b) → ∞, so the series diverges.',
    }],
    qs: [
      {
        stem: 'Which condition is NOT required for the integral test?',
        opts: [['f(n) is a geometric sequence', 'Correct: not required.'], ['f is positive', 'Required.'], ['f is decreasing', 'Required.'], ['f is continuous', 'Required.']],
        sol: 'Requirements: positive, continuous, decreasing.',
        concept: 'Hypotheses of the integral test',
      },
    ],
  },
  {
    id: 'calc-u10-10-5',
    title: 'Harmonic Series and p-Series',
    core: r`$$\sum_{n=1}^\infty\frac{1}{n^p}\ \text{converges iff }p>1.$$
The **harmonic series** ($p=1$) diverges, though very slowly: the partial sums grow like $\ln N$. These series are the standard benchmarks for comparison tests.`,
    checks: [{
      p: r`$\sum\frac{1}{n^{1.01}}$`,
      hint: 'p = 1.01.',
      choices: ['Converges', 'Diverges', 'Inconclusive', 'Converges only for n > 100'],
      correct: 0,
      why: 'p > 1, however slightly.',
    }],
    qs: [
      {
        stem: r`Which series converges?`,
        opts: [[r`$\sum\frac{1}{n\sqrt n}$`, 'Correct: p = 3/2.'], [r`$\sum\frac1{\sqrt n}$`, 'p = 1/2.'], [r`$\sum\frac{1}{n}$`, 'Harmonic.'], [r`$\sum\frac{1}{n^{0.9}}$`, 'p < 1.']],
        sol: 'n√n = n^{3/2}, p = 3/2 > 1.',
        concept: 'p-series',
      },
    ],
  },
  {
    id: 'calc-u10-10-6',
    title: 'Comparison Tests',
    core: r`For positive-term series:
- **Direct comparison**: if $0\le a_n\le b_n$ and $\sum b_n$ converges, so does $\sum a_n$. If $a_n\ge b_n\ge0$ and $\sum b_n$ diverges, so does $\sum a_n$.
- **Limit comparison**: if $\lim\frac{a_n}{b_n}=c$ with $0<c<\infty$, both behave the same.

Pick $b_n$ by keeping the dominant terms: $\frac{n+1}{n^3+5}\approx\frac{1}{n^2}$.`,
    checks: [{
      p: r`Using limit comparison with $\frac1{n^2}$, $\sum\frac{n+1}{n^3+5}$`,
      hint: 'Ratio → 1.',
      choices: ['Converges', 'Diverges', 'Inconclusive', 'Sums to 1'],
      correct: 0,
      why: 'Ratio → 1, and Σ1/n² converges.',
    }],
    qs: [
      {
        stem: r`$\frac{1}{n^2+n}<\frac{1}{n^2}$. What can you conclude about $\sum\frac{1}{n^2+n}$?`,
        opts: [['Converges, by direct comparison', 'Correct: smaller than a convergent series.'], ['Diverges', 'No.'], ['Nothing', 'Comparison works here.'], ['It equals π²/6', 'That is Σ1/n².']],
        sol: 'Positive terms smaller than a convergent p-series (p = 2).',
        concept: 'Direct comparison',
      },
    ],
  },
  {
    id: 'calc-u10-10-7',
    title: 'The Alternating Series Test',
    core: r`$\sum(-1)^{n}b_n$ with $b_n>0$ converges if
1. $b_n$ is eventually **decreasing**, and
2. $\lim b_n=0$.

So the alternating harmonic series $1-\frac12+\frac13-\dots$ converges (to $\ln2$), though the harmonic series does not.`,
    checks: [{
      p: r`$\sum\frac{(-1)^n}{\sqrt n}$`,
      hint: 'b_n = 1/√n.',
      choices: ['Converges by the AST', 'Diverges', 'Converges absolutely', 'AST does not apply'],
      correct: 0,
      why: 'b_n decreases to 0. (It is not absolutely convergent.)',
    }],
    qs: [
      {
        stem: r`Why does $\sum(-1)^n\frac{n}{n+1}$ diverge?`,
        opts: [['Its terms do not approach 0', 'Correct: |aₙ| → 1.'], ['It is alternating', 'Alternating series can converge.'], ['The terms are not decreasing', 'The key failure is the limit.'], ['It is geometric with |r| ≥ 1', 'Not geometric.']],
        sol: 'nth term test: terms oscillate near ±1.',
        concept: 'AST conditions',
      },
    ],
  },
  {
    id: 'calc-u10-10-8',
    title: 'The Ratio Test',
    core: r`Let $L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|$.
- $L<1$: converges absolutely.
- $L>1$ (or $\infty$): diverges.
- $L=1$: inconclusive (try another test).

Best for factorials and exponentials. It is always inconclusive for p-series.`,
    checks: [{ p: r`Find $L$ for $\sum\frac{3^n}{n!}$.`, hint: '3/(n+1) → ?', num: 0, tol: 0, why: 'L = 0 < 1: converges.' }],
    qs: [
      {
        stem: r`Ratio test on $\sum\frac{n^2}{2^n}$ gives $L$ =`,
        skill: 'application',
        num: 0.5,
        tol: 0.001,
        sol: '((n+1)²/n²)(1/2) → 1/2 < 1: converges.',
        concept: 'Ratio test',
      },
    ],
  },
  {
    id: 'calc-u10-10-9',
    title: 'Absolute and Conditional Convergence',
    core: r`- **Absolutely convergent**: $\sum|a_n|$ converges. Then $\sum a_n$ converges too.
- **Conditionally convergent**: $\sum a_n$ converges but $\sum|a_n|$ diverges. E.g. the alternating harmonic series.

To classify: test $\sum|a_n|$ first; if that diverges, test $\sum a_n$ (often with the AST).`,
    checks: [{
      p: r`$\sum\frac{(-1)^n}{n}$ is`,
      hint: 'Check |aₙ| = 1/n.',
      choices: ['Conditionally convergent', 'Absolutely convergent', 'Divergent', 'Geometric'],
      correct: 0,
      why: 'Σ1/n diverges, but the AST shows convergence.',
    }],
    qs: [
      {
        stem: r`$\sum\frac{(-1)^n}{n^2}$ is`,
        opts: [['Absolutely convergent', 'Correct: Σ1/n² converges.'], ['Conditionally convergent', 'The absolute series converges.'], ['Divergent', 'No.'], ['Inconclusive', 'Determinable.']],
        sol: 'Σ|aₙ| = Σ1/n² converges (p = 2).',
        concept: 'Absolute convergence',
      },
    ],
  },
  {
    id: 'calc-u10-10-10',
    title: 'Alternating Series Error Bound',
    core: r`For a series satisfying the AST, the error from stopping at $S_N$ is at most the first omitted term:
$$|S-S_N|\le b_{N+1}.$$
The sign of the error is the sign of that next term.`,
    checks: [{ p: r`Error bound for $S_4$ of $\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^2}$?`, hint: 'First omitted term: 1/25.', num: 0.04, tol: 0.0001, why: 'b₅ = 1/25 = 0.04.' }],
    qs: [
      {
        stem: r`How many terms of $\sum\frac{(-1)^{n+1}}{n}$ guarantee error < 0.01?`,
        skill: 'application',
        num: 100,
        tol: 0,
        sol: 'Need 1/(N+1) < 0.01, so N + 1 > 100: N = 100 terms (error ≤ 1/101).',
        concept: 'Alternating error bound',
      },
    ],
  },
  {
    id: 'calc-u10-10-11',
    title: 'Taylor Polynomials',
    core: r`The **Taylor polynomial** of degree $n$ for $f$ centred at $a$ matches $f$ and its first $n$ derivatives at $a$:
$$P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k.$$
Centred at 0 it is a **Maclaurin** polynomial. The coefficient of $(x-a)^k$ is $\frac{f^{(k)}(a)}{k!}$; you can read derivatives back out of a given polynomial.`,
    checks: [{ p: r`$P_2$ for $e^x$ at 0, evaluated at $x=0.5$?`, hint: '1 + x + x²/2', num: 1.625, tol: 0.001, why: '1 + 0.5 + 0.125 (true e^{0.5} ≈ 1.6487).' }],
    qs: [
      {
        stem: r`The third-degree Taylor polynomial for $f$ about $x=2$ has the term $5(x-2)^3$. What is $f'''(2)$?`,
        skill: 'application',
        num: 30,
        tol: 0,
        sol: 'f\'\'\'(2)/3! = 5 ⟹ f\'\'\'(2) = 30.',
        concept: 'Taylor coefficients',
        mis: 'Forgetting to multiply by 3!.',
      },
    ],
  },
  {
    id: 'calc-u10-10-12',
    title: 'Lagrange Error Bound',
    core: r`If $|f^{(n+1)}(t)|\le M$ for all $t$ between $a$ and $x$, then
$$|f(x)-P_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}.$$
It bounds the error of any Taylor polynomial, not only alternating ones. $M$ is a bound on the **next** derivative after the polynomial's degree.`,
    checks: [{ p: r`Bound the error of $P_3$ for $\sin x$ at 0 when $x=0.5$ (use $M=1$, 5 d.p.).`, hint: '0.5⁴/4!', num: 0.0026, tol: 0.0001, why: '0.0625/24 ≈ 0.0026.' }],
    qs: [
      {
        stem: 'In the Lagrange error bound for Pₙ, M bounds',
        opts: [['The (n+1)th derivative on the interval', 'Correct.'], ['The nth derivative', 'One higher.'], ['f itself', 'No.'], ['The first omitted term', 'That is the alternating bound.']],
        sol: 'M ≥ |f^{(n+1)}| between a and x.',
        concept: 'Lagrange error bound',
      },
    ],
  },
  {
    id: 'calc-u10-10-13',
    title: 'Radius and Interval of Convergence',
    core: r`A power series $\sum c_n(x-a)^n$ converges on an interval centred at $a$ with **radius** $R$ (possibly 0 or ∞). Find $R$ with the ratio test: solve $L<1$ for $|x-a|$.

Then **test each endpoint separately** (substitute and use another test); the ratio test is inconclusive there. The interval may include neither, one, or both endpoints.`,
    checks: [{ p: r`Radius of convergence of $\sum\frac{(x-3)^n}{2^n}$?`, hint: 'Ratio: |x − 3|/2 < 1.', num: 2, tol: 0, why: '|x − 3| < 2.' }],
    qs: [
      {
        stem: r`Interval of convergence of $\sum\frac{x^n}{n}$?`,
        opts: [[r`$[-1,1)$`, 'Correct: alternating harmonic at −1, harmonic at 1.'], [r`$(-1,1)$`, 'x = −1 converges (AST).'], [r`$[-1,1]$`, 'x = 1 is the harmonic series.'], [r`$(-\infty,\infty)$`, 'R = 1.']],
        sol: 'R = 1. x = 1: Σ1/n diverges. x = −1: Σ(−1)ⁿ/n converges.',
        concept: 'Endpoints matter',
      },
    ],
  },
  {
    id: 'calc-u10-10-14',
    title: 'Taylor and Maclaurin Series',
    core: r`Memorise these Maclaurin series:

| $f$ | series | interval |
|---|---|---|
| $e^x$ | $\sum\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\dots$ | all $x$ |
| $\sin x$ | $x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots$ | all $x$ |
| $\cos x$ | $1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots$ | all $x$ |
| $\frac1{1-x}$ | $1+x+x^2+\dots$ | $\lvert x\rvert<1$ |

Build new series by substitution ($e^{-x^2}$: replace $x$ with $-x^2$), multiplication, differentiation and integration.`,
    checks: [{ p: r`Coefficient of $x^4$ in the Maclaurin series of $e^{-x^2}$?`, hint: 'Substitute −x² into eᵘ; the u² term.', num: 0.5, tol: 0.001, why: '(−x²)²/2! = x⁴/2.' }],
    qs: [
      {
        stem: r`The Maclaurin series for $x\cos x$ begins`,
        opts: [[r`$x-\frac{x^3}{2}+\frac{x^5}{24}-\dots$`, 'Correct.'], [r`$1-\frac{x^2}{2}+\dots$`, 'That is cos x.'], [r`$x-\frac{x^3}{6}+\dots$`, 'That is sin x.'], [r`$x+\frac{x^3}{2}+\dots$`, 'Sign error.']],
        sol: 'Multiply the cos series by x.',
        concept: 'Building series from known ones',
      },
    ],
  },
  {
    id: 'calc-u10-10-15',
    title: 'Representing Functions as Power Series',
    core: r`Start from the geometric series $\frac1{1-u}=\sum u^n$ ($|u|<1$) and manipulate:
- $\frac{1}{1+x^2}=\sum(-1)^nx^{2n}$ (put $u=-x^2$);
- integrate: $\arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1}$;
- differentiate: $\frac{1}{(1-x)^2}=\sum nx^{n-1}$;
- $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots$

Differentiating or integrating term by term keeps the radius of convergence (endpoints may change).`,
    checks: [{ p: r`Using $\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\dots$, estimate $\ln(1.1)$ with three terms (5 d.p.).`, hint: '0.1 − 0.005 + 0.000333', num: 0.09533, tol: 0.00002, why: '≈ 0.09533 (true 0.09531).' }],
    qs: [
      {
        stem: r`A power series for $\dfrac{1}{1-3x}$ is`,
        opts: [[r`$\sum3^nx^n$, for $|x|<\frac13$`, 'Correct.'], [r`$\sum3x^n$`, 'The 3 is inside the power.'], [r`$\sum3^nx^n$, for $|x|<3$`, 'Need |3x| < 1.'], [r`$\sum(-3)^nx^n$`, 'Sign.']],
        sol: 'Put u = 3x in Σuⁿ; converges when |3x| < 1.',
        concept: 'Geometric series substitution',
      },
    ],
  },
];

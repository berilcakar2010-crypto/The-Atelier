import type { Enrichment } from './kit';

const r = String.raw;

/** AP Calculus BC: Unit 8 (applications of integration) and Unit 9 (parametric, vector, polar). */
export const calcEnrichD: Record<string, Enrichment> = {
  'calc-u8-8-1': {
    terms: [['Average value', r`$f_{\text{avg}}=\frac{1}{b-a}\int_a^bf(x)\,dx$.`], ['Mean Value Theorem for integrals', r`A continuous $f$ equals its average value at some $c\in[a,b]$.`], ['Average rate vs average value', r`Average rate of $F$ is $\frac{F(b)-F(a)}{b-a}$; average value of $f$ is $\frac1{b-a}\int f$. They match when $F'=f$.`]],
    ex: ['Average temperature', r`$T(t)=15+5\sin\left(\frac{\pi t}{12}\right)$ °C over a day $0\le t\le24$. Find the average temperature.`, r`$\frac1{24}\int_0^{24}\left(15+5\sin\frac{\pi t}{12}\right)dt=\frac1{24}(360+0)=15$ °C. The sine part averages to zero over a full period.`],
    pf: [r`The average value of $f$ on $[a,b]$ is $\frac{f(a)+f(b)}2$.`, r`That only works for linear functions. For $x^2$ on $[0,2]$: $\frac{0+4}2=2$, but the true average is $\frac12\int_0^2x^2dx=\frac43$.`],
    x: ['Average value as a rectangle', r`$f_{\text{avg}}$ is the height of the rectangle on $[a,b]$ with the same area as the region under $f$. Imagine levelling sand in a tray: the flat height is the average value.`],
    steps: [
      [r`Average value of $f(x)=3x^2$ on $[0,2]$?`, r`$\frac12\int_0^23x^2dx=\frac12\cdot8$.`, 4, r`$4$.`],
      [r`For $f(x)=3x^2$ on $[0,2]$, at what $c$ does $f(c)$ equal the average? (3 d.p.)`, r`$3c^2=4$.`, 1.155, r`$c=\frac{2}{\sqrt3}\approx1.155$.`],
    ],
    qs: [
      { stem: r`Find the average value of $f(x)=\frac1x$ on $[1,e]$.`, skill: 'application', num: 0.5820, tol: 0.001, sol: r`$\frac{1}{e-1}\int_1^e\frac{dx}x=\frac1{e-1}\approx0.582$.`, concept: 'Average value' },
      { stem: r`A car's velocity $v(t)$ on $[0,10]$ satisfies $\int_0^{10}v\,dt=150$ m. What is its average velocity?`, skill: 'transfer', num: 15, tol: 0, unit: 'm/s', sol: r`$\frac{150}{10}=15$; equal to displacement over time.`, concept: 'Average value in context' },
    ],
  },
  'calc-u8-8-2': {
    terms: [['Displacement', r`$\int_a^bv(t)\,dt$: net change in position.`], ['Total distance', r`$\int_a^b|v(t)|\,dt$.`], ['Position from velocity', r`$s(t)=s(a)+\int_a^tv(u)\,du$.`]],
    ex: ['Distance vs displacement', r`$v(t)=t^2-4t+3$ m/s on $[0,4]$. Find displacement and distance.`, r`$v=(t-1)(t-3)$: positive, negative, positive. $\int_0^4v=\frac43$ m (displacement). Distance: $\int_0^1v-\int_1^3v+\int_3^4v=\frac43+\frac43+\frac43=4$ m.`],
    pf: [r`$\int_a^bv(t)\,dt$ is always the distance travelled.`, r`It is displacement. If the object reverses, backward motion cancels forward motion. Use $|v|$ for distance.`],
    x: ['Integrating acceleration', r`$v(t)=v(0)+\int_0^ta$. A sprinter accelerating at $a(t)=6-t$ m/s² from rest reaches $v(6)=\int_0^6(6-t)dt=18$ m/s. Then integrate $v$ for position. Each integration needs its own initial value.`],
    steps: [
      [r`$v(t)=2t-4$ on $[0,3]$. When does the particle turn around?`, r`$v=0$.`, 2, r`$t=2$.`],
      [r`Total distance for $v(t)=2t-4$ on $[0,3]$?`, r`$\left|\int_0^2\right|+\int_2^3$.`, 5, r`$4+1=5$ m.`],
    ],
    qs: [
      { stem: r`A particle has $v(t)=3\cos t$ and $x(0)=2$. Find $x\left(\frac\pi2\right)$.`, skill: 'application', num: 5, tol: 0, sol: r`$x=2+\int_0^{\pi/2}3\cos t\,dt=2+3=5$.`, concept: 'Position from velocity' },
      { stem: r`A runner's velocity is positive on $[0,20]$ and negative on $[20,30]$ min. Which expression gives how far from the start the runner is at $t=30$?`, skill: 'transfer', opts: [[r`$\left|\int_0^{30}v(t)\,dt\right|$`, 'Correct: displacement.'], [r`$\int_0^{30}|v(t)|\,dt$`, 'That is total distance run.'], [r`$v(30)$`, 'A velocity.'], [r`$\int_0^{20}v\,dt$`, 'Ignores the return.']], sol: 'Net change in position.', concept: 'Displacement vs distance' },
    ],
  },
  'calc-u8-8-3': {
    terms: [['Amount at time $t$', r`Initial amount + $\int$(rate in) − $\int$(rate out).`], ['Net rate', r`$R_{in}(t)-R_{out}(t)$; its sign tells whether the amount is rising or falling.`], ['Maximum amount', 'Occurs where the net rate changes from positive to negative, or at an endpoint.']],
    ex: ['A classic AP tank problem', r`A tank holds 100 L at $t=0$. Water enters at $E(t)=10+2t$ L/min and leaves at $L(t)=3t$ L/min for $0\le t\le20$. When is the amount greatest, and how much is there?`, r`Net rate $10-t$: positive until $t=10$, then negative. Max at $t=10$: $100+\int_0^{10}(10-t)dt=100+50=150$ L. Check endpoints: at $t=20$, $100+0=100$.`],
    pf: ['The amount is greatest when the inflow rate is greatest.', 'The amount keeps rising as long as inflow exceeds outflow. It peaks when they are equal and the net rate turns negative.'],
    x: ['Accumulation in epidemiology', r`If $I(t)$ is the rate of new infections and $R(t)$ the rate of recoveries, the number currently infected is $N_0+\int_0^t(I-R)$. "Flattening the curve" lowers the peak of this accumulated amount.`],
    steps: [
      [r`Rate in 8 L/min, rate out 5 L/min for 10 min, starting at 20 L. Final amount?`, r`$20+\int_0^{10}3\,dt$.`, 50, r`$20+30=50$ L.`],
      [r`$R_{in}(t)-R_{out}(t)$ is negative at $t=4$. At $t=4$, the amount is…`, 'Sign of net rate.', ['decreasing', 'increasing', 'at a maximum'], 'Net outflow.'],
    ],
    qs: [
      { stem: r`Snow falls at $S(t)=2t$ cm/h and melts at $M(t)=4$ cm/h for $0\le t\le6$, starting with 10 cm. How much snow is on the ground at $t=6$?`, skill: 'application', num: 22, tol: 0, unit: 'cm', sol: r`$10+\int_0^6(2t-4)dt=10+(36-24)=22$.`, concept: 'Amount from rates' },
      { stem: r`In the snow problem above, when is the snow depth smallest on $[0,6]$?`, skill: 'transfer', num: 2, tol: 0, unit: 'h', sol: r`Net rate $2t-4<0$ until $t=2$, then positive. Minimum at $t=2$: $10-4=6$ cm (compare endpoints 10 and 22).`, concept: 'Extrema of accumulated amounts' },
    ],
  },
  'calc-u8-8-4': {
    terms: [['Area between curves', r`$\int_a^b[\text{top}(x)-\text{bottom}(x)]\,dx$.`], ['Points of intersection', 'Where the curves meet; they usually give the limits.'], ['Vertical strip', r`A thin rectangle of height top − bottom and width $dx$.`]],
    ex: ['Parabola and line', r`Find the area between $y=x^2$ and $y=x+2$.`, r`Intersections: $x^2=x+2\Rightarrow x=-1,2$. On $[-1,2]$ the line is on top: $\int_{-1}^2(x+2-x^2)dx=\left[\frac{x^2}2+2x-\frac{x^3}3\right]_{-1}^2=\frac{10}3+\frac76=4.5$.`],
    pf: ['Area between curves is $\\int(f-g)\\,dx$ whichever is on top; a negative answer just means swap.', 'If the curves cross inside the interval, the parts cancel, and you get the wrong answer, not just the wrong sign. Split at crossings or use $|f-g|$.'],
    x: ['Lorenz curves and inequality', r`Economists plot the share of income held by the poorest $x$ fraction of people, $L(x)$. The Gini coefficient is $2\int_0^1(x-L(x))\,dx$: twice the area between the line of equality and the curve.`],
    steps: [
      [r`Where do $y=x^2$ and $y=2x$ intersect? Give the positive $x$.`, r`$x^2=2x$.`, 2, r`$x=0$ and $x=2$.`],
      [r`Area between $y=2x$ and $y=x^2$ on $[0,2]$?`, r`$\int_0^2(2x-x^2)dx$.`, 1.3333, r`$4-\frac83=\frac43$.`],
    ],
    qs: [
      { stem: r`Find the area between $y=\sqrt x$ and $y=x$.`, skill: 'application', num: 0.1667, tol: 0.001, sol: r`Intersect at 0, 1; $\int_0^1(\sqrt x-x)dx=\frac23-\frac12=\frac16$.`, concept: 'Area between curves' },
      { stem: r`Two companies' profit rates are $P_1(t)$ and $P_2(t)$, with $P_1>P_2$ on $[0,5]$. What does $\int_0^5(P_1-P_2)\,dt$ represent?`, skill: 'transfer', opts: [['How much more total profit company 1 made over 5 years', 'Correct.'], ['The difference in profit rates at year 5', 'That is a rate.'], ['The average profit', 'No.'], ['When they make equal profit', 'No.']], sol: 'The area between rate curves is the difference in accumulated amounts.', concept: 'Interpreting area between curves' },
    ],
  },
  'calc-u8-8-5': {
    terms: [['Horizontal strip', r`A thin rectangle of length right − left and width $dy$.`], ['Integrating in $y$', r`$\int_c^d[\text{right}(y)-\text{left}(y)]\,dy$.`], ['When to switch', 'When the region is bounded by curves easier to write as $x=g(y)$, or the top/bottom changes.']],
    ex: ['A sideways parabola', r`Find the area between $x=y^2$ and $x=y+2$.`, r`Intersections: $y^2=y+2\Rightarrow y=-1,2$. Right curve is the line: $\int_{-1}^2(y+2-y^2)dy=4.5$. In $x$ this would need two integrals.`],
    pf: [r`When integrating with respect to $y$, subtract top minus bottom.`, r`With horizontal strips, subtract right minus left: the larger $x$ value minus the smaller.`],
    x: ['Choosing the variable', r`Draw the region and imagine sliding a strip across it. If a vertical strip's top or bottom changes formula halfway, try horizontal strips. The best choice often turns two integrals into one.`],
    steps: [
      [r`For the region between $x=y^2$ and $x=4$, what are the $y$-limits?`, r`$y^2=4$.`, [r`$-2$ to $2$`, r`$0$ to $4$`, r`$0$ to $2$`], r`$y=\pm2$.`],
      [r`Area between $x=y^2$ and $x=4$?`, r`$\int_{-2}^2(4-y^2)dy$.`, 10.6667, r`$16-\frac{16}3=\frac{32}3$.`],
    ],
    qs: [
      { stem: r`Find the area bounded by $x=y^2-1$ and the $y$-axis.`, skill: 'application', num: 1.3333, tol: 0.001, sol: r`Right curve $x=0$, left $x=y^2-1$; $\int_{-1}^1(1-y^2)dy=\frac43$.`, concept: 'Area with respect to y' },
      { stem: r`A region is bounded by $y=\sqrt x$, $y=x-2$ and $y=0$. Why are horizontal strips easier?`, skill: 'transfer', opts: [['Its left and right boundaries are each a single curve in $y$', 'Correct: $x=y^2$ and $x=y+2$.'], ['Vertical strips are impossible', 'They work with two integrals.'], ['The area is negative in $x$', 'No.'], ['Horizontal strips always give the same answer faster', 'Not always.']], sol: r`In $y$: $\int_0^2(y+2-y^2)\,dy=\frac{10}3$ in one integral.`, concept: 'Choosing strips' },
    ],
  },
  'calc-u8-8-6': {
    terms: [['Multiple intersections', 'When curves cross more than twice, the top curve changes.'], ['Absolute value integral', r`$\int_a^b|f(x)-g(x)|\,dx$.`], ['Splitting', 'Integrating separately on each interval between crossings.']],
    ex: ['A cubic and a line', r`Find the area between $y=x^3$ and $y=x$.`, r`$x^3=x\Rightarrow x=-1,0,1$. On $[-1,0]$, $x^3\ge x$; on $[0,1]$, $x\ge x^3$. Area $=\int_{-1}^0(x^3-x)dx+\int_0^1(x-x^3)dx=\frac14+\frac14=\frac12$.`],
    pf: [r`$\int_{-1}^1(x-x^3)\,dx$ gives the area between $y=x$ and $y=x^3$.`, r`It gives 0: the two pieces cancel. Area needs the curves' order on each piece.`],
    x: ['Numerically with a calculator', r`For curves whose intersections cannot be found exactly (e.g. $\cos x$ and $x^2$), calculators find crossings numerically and integrate $|f-g|$ directly. On AP free-response, store intersection values to full precision.`],
    steps: [
      [r`How many times do $y=\sin x$ and $y=0$ cross on $(0,2\pi)$?`, 'Zeros of sine inside the interval.', 1, r`At $x=\pi$.`],
      [r`Area between $y=\sin x$ and the $x$-axis on $[0,2\pi]$?`, r`$2\int_0^\pi\sin x\,dx$.`, 4, r`$2+2=4$.`],
    ],
    qs: [
      { stem: r`Find the total area between $y=x^2-1$ and the $x$-axis on $[0,2]$.`, skill: 'application', num: 2, tol: 0, sol: r`$\int_0^1(1-x^2)+\int_1^2(x^2-1)=\frac23+\frac43=2$.`, concept: 'Splitting at crossings' },
      { stem: r`Two rival populations' sizes $A(t)$ and $B(t)$ cross three times. A student computes $\int(A-B)\,dt$ over the whole period to measure "how different" they were. What is wrong?`, skill: 'transfer', opts: [['Positive and negative differences cancel; use $|A-B|$', 'Correct.'], ['Nothing', 'Cancellation hides differences.'], ['They should use $A+B$', 'That is total size.'], ['They should differentiate', 'No.']], sol: 'Use the absolute difference for total separation.', concept: 'Absolute value in area' },
    ],
  },
  'calc-u8-8-7': {
    terms: [['Cross section', 'The shape you get by slicing a solid perpendicular to an axis.'], ['Volume by slicing', r`$V=\int_a^bA(x)\,dx$, where $A(x)$ is the area of the slice at $x$.`], ['Square cross section', r`$A=s^2$ where $s$ is the side across the base.`]],
    ex: ['Squares on a parabolic base', r`The base is the region between $y=\sqrt x$ and the $x$-axis for $0\le x\le4$. Cross sections perpendicular to the $x$-axis are squares. Find the volume.`, r`Side $s=\sqrt x$, so $A(x)=x$. $V=\int_0^4x\,dx=8$.`],
    pf: [r`The volume of a solid with square cross sections is $\int s\,dx$.`, r`You integrate the area of each slice, $s^2$, not the side length.`],
    x: ["Cavalieri's principle", r`If two solids have equal cross-sectional areas at every height, they have the same volume, however the slices are shifted. A tilted stack of coins has the same volume as a straight one.`],
    steps: [
      [r`Base: between $y=2$ and $y=0$ on $[0,3]$. Square cross sections. What is $A(x)$?`, 'Side is 2.', 4, r`$2^2=4$.`],
      [r`What is the volume?`, r`$\int_0^34\,dx$.`, 12, 'A 3 × 2 × 2 box.'],
    ],
    qs: [
      { stem: r`The base is the region between $y=x$ and $y=x^2$. Cross sections perpendicular to the $x$-axis are squares. Find the volume.`, skill: 'application', num: 0.0333, tol: 0.001, sol: r`$s=x-x^2$; $\int_0^1(x-x^2)^2dx=\frac13-\frac12+\frac15=\frac1{30}$.`, concept: 'Square cross sections' },
      { stem: r`Rectangular cross sections have width equal to the base and height equal to half the width. If the base side is $s(x)$, what is $A(x)$?`, skill: 'transfer', opts: [[r`$\frac12s(x)^2$`, 'Correct.'], [r`$s(x)^2$`, 'That is a square.'], [r`$\frac12s(x)$`, 'Area needs two lengths.'], [r`$2s(x)^2$`, 'Height is half, not double.']], sol: r`$s\cdot\frac s2$.`, concept: 'Rectangle cross sections' },
    ],
  },
  'calc-u8-8-8': {
    terms: [['Equilateral triangle', r`Side $s$: $A=\frac{\sqrt3}4s^2$.`], ['Isosceles right triangle (leg on base)', r`$A=\frac12s^2$.`], ['Semicircle (diameter on base)', r`$A=\frac\pi8s^2$.`]],
    ex: ['Semicircles on a disc', r`The base is the disc $x^2+y^2\le4$. Cross sections perpendicular to the $x$-axis are semicircles. Find the volume.`, r`Diameter $s=2\sqrt{4-x^2}$, so $A=\frac\pi8\cdot4(4-x^2)=\frac\pi2(4-x^2)$. $V=\frac\pi2\int_{-2}^2(4-x^2)dx=\frac\pi2\cdot\frac{32}3=\frac{16\pi}3$.`],
    pf: [r`A semicircle with diameter $s$ has area $\frac\pi2s^2$.`, r`The radius is $\frac s2$, so the area is $\frac12\pi\left(\frac s2\right)^2=\frac\pi8s^2$.`],
    x: ['Same base, different solids', r`Changing the cross-section shape scales the volume by a constant: squares give $\int s^2$, semicircles $\frac\pi8\int s^2$, equilateral triangles $\frac{\sqrt3}4\int s^2$. Compute $\int s^2$ once, then multiply.`],
    steps: [
      [r`An equilateral triangle has side 2. Area (3 d.p.)?`, r`$\frac{\sqrt3}4\cdot4$.`, 1.732, r`$\sqrt3$.`],
      [r`If $\int_0^1s(x)^2dx=6$, what is the volume with semicircle cross sections? (3 d.p.)`, r`$\frac\pi8\cdot6$.`, 2.356, r`$\frac{3\pi}4$.`],
    ],
    qs: [
      { stem: r`Base: between $y=4-x^2$ and the $x$-axis. Cross sections perpendicular to the $x$-axis are equilateral triangles. Find the volume (2 d.p.).`, skill: 'application', num: 14.78, tol: 0.05, sol: r`$\int_{-2}^2(4-x^2)^2dx=64-\frac{128}3+\frac{64}5=\frac{512}{15}$; times $\frac{\sqrt3}4$ gives $\approx14.78$.`, concept: 'Triangle cross sections' },
      { stem: r`Cross sections are isosceles right triangles with a leg on the base. Compared with squares on the same base, the volume is…`, skill: 'transfer', opts: [['half as large', 'Correct: $\\frac12s^2$ vs $s^2$.'], ['the same', 'Area differs.'], ['twice as large', 'Smaller.'], ['a quarter', 'Half.']], sol: r`$\frac12\int s^2$ vs $\int s^2$.`, concept: 'Comparing cross sections' },
    ],
  },
  'calc-u8-8-9': {
    terms: [['Solid of revolution', 'A solid made by rotating a region about a line.'], ['Disc method', r`$V=\pi\int_a^b[R(x)]^2dx$, where $R$ is the radius of each disc.`], ['Radius', 'Distance from the axis of rotation to the curve.']],
    ex: ['Volume of a cone', r`Rotate $y=\frac{r}{h}x$, $0\le x\le h$, about the $x$-axis.`, r`$V=\pi\int_0^h\frac{r^2}{h^2}x^2dx=\pi\frac{r^2}{h^2}\cdot\frac{h^3}3=\frac13\pi r^2h$. The familiar formula falls out of the disc method.`],
    pf: [r`For rotation about the $y$-axis, use $\pi\int[f(x)]^2dx$.`, r`About the $y$-axis the discs are horizontal, so the radius is an $x$-distance and you integrate with respect to $y$: $\pi\int[g(y)]^2dy$ with $x=g(y)$.`],
    x: ['Volume of a sphere', r`Rotate $y=\sqrt{r^2-x^2}$ about the $x$-axis: $\pi\int_{-r}^r(r^2-x^2)dx=\frac43\pi r^3$. Archimedes found this by a slicing argument almost 2000 years before calculus.`],
    steps: [
      [r`Rotate $y=\sqrt x$, $0\le x\le4$, about the $x$-axis. What is $[R(x)]^2$?`, r`$(\sqrt x)^2$.`, [r`$x$`, r`$\sqrt x$`, r`$x^2$`], 'Square the radius.'],
      [r`Volume? (2 d.p.)`, r`$\pi\int_0^4x\,dx=8\pi$.`, 25.13, r`$8\pi\approx25.13$.`],
    ],
    qs: [
      { stem: r`Rotate the region under $y=e^x$ on $[0,1]$ about the $x$-axis. Find the volume (3 d.p.).`, skill: 'application', num: 10.036, tol: 0.01, sol: r`$\pi\int_0^1e^{2x}dx=\frac\pi2(e^2-1)\approx10.036$.`, concept: 'Disc method' },
      { stem: r`A vase's inner profile is $x=g(y)$, $0\le y\le20$ cm, rotated about the $y$-axis. Which integral gives its capacity?`, skill: 'transfer', opts: [[r`$\pi\int_0^{20}[g(y)]^2dy$`, 'Correct.'], [r`$\int_0^{20}g(y)\,dy$`, 'That is an area.'], [r`$2\pi\int_0^{20}g(y)\,dy$`, 'Not the disc method.'], [r`$\pi\int_0^{20}g(y)\,dy$`, 'Radius must be squared.']], sol: 'Horizontal discs of radius $g(y)$.', concept: 'Disc method about the y-axis' },
    ],
  },
  'calc-u8-8-10': {
    terms: [['Axis $y=k$', r`Radius = $|f(x)-k|$.`], ['Axis $x=h$', r`Radius = $|g(y)-h|$.`], ['Shifted disc method', r`$V=\pi\int[R]^2$ with $R$ measured from the new axis.`]],
    ex: ['Rotating about y = 1', r`Rotate the region between $y=x^2$ and $y=1$ about the line $y=1$.`, r`The line $y=1$ is a boundary, so discs: radius $1-x^2$. $V=\pi\int_{-1}^1(1-x^2)^2dx=\pi\left(2-\frac43+\frac25\right)=\frac{16\pi}{15}$.`],
    pf: [r`When rotating about $y=1$, the radius is still $f(x)$.`, r`The radius is the distance from the curve to the axis: $|f(x)-1|$.`],
    x: ['Pappus’s theorem', r`The volume of a solid of revolution equals the region's area times the distance travelled by its centroid: $V=2\pi\bar rA$. Rotating a disc of radius $a$ around an axis $R$ away gives a torus of volume $2\pi^2Ra^2$.`],
    steps: [
      [r`Rotating $y=3$ (for $0\le x\le2$) about $y=1$. Radius?`, r`$3-1$.`, 2, 'Distance to the axis.'],
      [r`Volume? (2 d.p.)`, r`$\pi\int_0^22^2dx=8\pi$.`, 25.13, 'A cylinder of radius 2, length 2.'],
    ],
    qs: [
      { stem: r`Rotate the region under $y=\sqrt x$, $0\le x\le4$, about the line $y=2$ (the region between the curve and $y=2$). Find the volume (2 d.p.).`, skill: 'application', num: 8.38, tol: 0.05, sol: r`Radius $2-\sqrt x$; $\pi\int_0^4(4-4\sqrt x+x)dx=\pi(16-\frac{64}3+8)=\frac{8\pi}3\approx8.38$.`, concept: 'Discs about a horizontal line' },
      { stem: r`For rotation about $x=-1$, what is the radius of a horizontal disc reaching the curve $x=g(y)\ge0$?`, skill: 'transfer', opts: [[r`$g(y)+1$`, 'Correct.'], [r`$g(y)-1$`, 'The axis is to the left.'], [r`$g(y)$`, 'Measured from $x=0$.'], ['1', 'The radius varies.']], sol: r`Distance from $x=-1$ to $x=g(y)$.`, concept: 'Radius from a shifted axis' },
    ],
  },
  'calc-u8-8-11': {
    terms: [['Washer', 'A disc with a hole: outer radius $R$, inner radius $r$.'], ['Washer method', r`$V=\pi\int_a^b(R^2-r^2)\,dx$.`], ['Gap', 'Space between the region and the axis creates the hole.']],
    ex: ['Washers about the x-axis', r`Rotate the region between $y=x$ and $y=x^2$ about the $x$-axis.`, r`On $[0,1]$, $R=x$, $r=x^2$. $V=\pi\int_0^1(x^2-x^4)dx=\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}$.`],
    pf: [r`$V=\pi\int(R-r)^2dx$.`, r`Subtract the areas, not the radii: $\pi R^2-\pi r^2$. $(R-r)^2$ is not $R^2-r^2$.`],
    x: ['Shell method alternative', r`Rotating about the $y$-axis, cylindrical shells give $V=2\pi\int x\,h(x)\,dx$ (BC extension). For the region above, about the $y$-axis: $2\pi\int_0^1x(x-x^2)dx=\frac\pi6$, avoiding solving for $x$ in terms of $y$.`],
    steps: [
      [r`Region between $y=2$ and $y=1$ on $[0,3]$, about the $x$-axis. $R^2-r^2=$?`, r`$4-1$.`, 3, 'Outer 2, inner 1.'],
      [r`Volume? (2 d.p.)`, r`$\pi\int_0^33\,dx$.`, 28.27, r`$9\pi$.`],
    ],
    qs: [
      { stem: r`Rotate the region between $y=\sqrt x$ and $y=x$ about the $x$-axis. Find the volume (3 d.p.).`, skill: 'application', num: 0.5236, tol: 0.001, sol: r`$R=\sqrt x$, $r=x$: $\pi\int_0^1(x-x^2)dx=\frac\pi6$.`, concept: 'Washer method' },
      { stem: 'A pipe is modelled by rotating the region between two curves about an axis. What does the inner radius represent physically?', skill: 'transfer', opts: [['The hollow channel inside the pipe', 'Correct.'], ['The outer wall', 'That is $R$.'], ['The length of the pipe', 'Along the axis.'], ['Nothing', 'It forms the hole.']], sol: 'The gap between region and axis becomes the hole.', concept: 'Interpreting washers' },
    ],
  },
  'calc-u8-8-12': {
    terms: [['Outer radius about $y=k$', 'Distance from the axis to the farther curve.'], ['Inner radius about $y=k$', 'Distance from the axis to the nearer curve.'], ['Sketch first', 'Draw the axis, the region and a typical washer before writing radii.']],
    ex: ['Washers about y = −1', r`Rotate the region between $y=x$ and $y=x^2$ about $y=-1$.`, r`Distances to $y=-1$: $R=x+1$, $r=x^2+1$. $V=\pi\int_0^1[(x+1)^2-(x^2+1)^2]dx=\pi\int_0^1(2x-x^2-x^4)\,dx=\pi(1-\frac13-\frac15)=\frac{7\pi}{15}$.`],
    pf: [r`Rotating about $y=-1$ changes only the limits of integration.`, r`The limits stay the same; both radii change, because each is measured to the new axis.`],
    x: ['Above or below the axis', r`When the axis is above the region, the outer radius goes to the lower curve: about $y=2$, $R=2-x^2$ and $r=2-x$ for the same region. Distances, not heights, decide which is outer.`],
    steps: [
      [r`About $y=3$, for the region between $y=1$ and $y=2$: outer radius?`, 'Farther curve from $y=3$.', 2, r`$3-1=2$.`],
      [r`Inner radius?`, 'Nearer curve.', 1, r`$3-2=1$.`],
    ],
    qs: [
      { stem: r`Rotate the region between $y=x$ and $y=x^2$ about $y=1$. Find the volume (3 d.p.).`, skill: 'application', num: 0.6283, tol: 0.001, sol: r`$R=1-x^2$, $r=1-x$: $\pi\int_0^1[(1-x^2)^2-(1-x)^2]dx=\pi(\frac8{15}-\frac13)=\frac{\pi}{5}\approx0.628$.`, concept: 'Washers about a horizontal line' },
      { stem: r`Rotating about $x=3$, a region between $x=y^2$ and $x=1$ (for $-1\le y\le1$). Which is the outer radius?`, skill: 'transfer', opts: [[r`$3-y^2$`, 'Correct: farther from $x=3$.'], [r`$3-1=2$`, 'That is the inner radius.'], [r`$y^2-3$`, 'Negative.'], [r`$y^2$`, 'Measured from 0.']], sol: r`$x=y^2\le1$, so it is farther from 3.`, concept: 'Radii from a vertical axis' },
    ],
  },
  'calc-u8-8-13': {
    terms: [['Arc length', r`$L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$.`], ['Smooth curve', r`$f'$ is continuous, so the formula applies.`], ['Distance travelled', 'For motion along a path, the arc length of the path.']],
    ex: ['A curve with a neat answer', r`Find the length of $y=\frac23x^{3/2}$ from $x=0$ to $3$.`, r`$y'=x^{1/2}$, $1+y'^2=1+x$. $L=\int_0^3\sqrt{1+x}\,dx=\frac23\left[(1+x)^{3/2}\right]_0^3=\frac23(8-1)=\frac{14}3$.`],
    pf: [r`Arc length is $\int_a^b\sqrt{1+f(x)^2}\,dx$.`, r`It uses the derivative: each tiny piece is the hypotenuse of a triangle with legs $dx$ and $dy=f'(x)dx$.`],
    x: ['Most arc lengths need numerics', r`The square root usually prevents an antiderivative: the length of $y=x^2$ or of an ellipse has no simple formula. Calculators and Simpson's rule handle these, which is why AP problems often say "use your calculator".`],
    steps: [
      [r`Length of $y=2x+1$ from $x=0$ to $x=3$ (2 d.p.)?`, r`$\sqrt{1+4}\cdot3$.`, 6.71, r`$3\sqrt5$.`],
      [r`For $y=x^2$, the integrand of arc length is…`, r`$y'=2x$.`, [r`$\sqrt{1+4x^2}$`, r`$\sqrt{1+x^4}$`, r`$\sqrt{1+2x}$`], 'Square the derivative.'],
    ],
    qs: [
      { stem: r`Find the length of $y=\ln(\cos x)$ from $0$ to $\frac\pi4$ (3 d.p.).`, skill: 'application', num: 0.8814, tol: 0.001, sol: r`$y'=-\tan x$, $\sqrt{1+\tan^2x}=\sec x$. $\int_0^{\pi/4}\sec x\,dx=\ln(\sqrt2+1)\approx0.881$.`, concept: 'Arc length' },
      { stem: r`A cable hangs in the shape $y=\cosh x=\frac{e^x+e^{-x}}2$ for $-1\le x\le1$. Why is its arc length easy to compute?`, skill: 'transfer', opts: [[r`$1+\sinh^2x=\cosh^2x$, so the root simplifies to $\cosh x$`, 'Correct: length $2\\sinh1\\approx2.35$.'], ['The cable is straight', 'It sags.'], ['The derivative is zero', 'It is $\\sinh x$.'], ['It is not easy', 'It is.']], sol: r`$\int_{-1}^1\cosh x\,dx=2\sinh1$.`, concept: 'Arc length of a catenary' },
    ],
  },
  'calc-u9-param-9-1': {
    terms: [['Parametric equations', r`$x=f(t)$, $y=g(t)$: both coordinates given in terms of a parameter $t$.`], ['Slope of a parametric curve', r`$\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$ (when $\frac{dx}{dt}\ne0$).`], ['Orientation', 'The direction the curve is traced as $t$ increases.']],
    ex: ['Tangent line to a parametric curve', r`$x=t^2$, $y=t^3-3t$. Find the tangent line at $t=2$.`, r`Point $(4,2)$. $\frac{dy}{dx}=\frac{3t^2-3}{2t}=\frac94$ at $t=2$. Line: $y-2=\frac94(x-4)$.`],
    pf: [r`$\frac{dy}{dx}=\frac{dx/dt}{dy/dt}$.`, r`It is $y$ over $x$: rise over run, each per unit $t$.`],
    x: ['Curves that are not functions', r`A circle $x=\cos t$, $y=\sin t$ fails the vertical line test but is easy parametrically. Parametric curves can loop, cross themselves and retrace, which is why they describe motion so well.`],
    steps: [
      [r`$x=3t$, $y=t^2$. What is $\frac{dy}{dx}$ at $t=3$?`, r`$\frac{2t}{3}$.`, 2, '6/3.'],
      [r`Horizontal tangents occur where…`, 'Slope zero.', [r`$\frac{dy}{dt}=0$ and $\frac{dx}{dt}\ne0$`, r`$\frac{dx}{dt}=0$`, r`$t=0$`], 'The numerator is zero.'],
    ],
    qs: [
      { stem: r`For $x=t^2-4t$, $y=t^3$, find the value of $t$ where the tangent is vertical.`, skill: 'application', num: 2, tol: 0, sol: r`$\frac{dx}{dt}=2t-4=0$ at $t=2$, with $\frac{dy}{dt}=12\ne0$.`, concept: 'Vertical tangents' },
      { stem: r`A ball's flight is $x=20t$, $y=15t-4.9t^2$. What does $\frac{dy}{dx}=0$ correspond to?`, skill: 'transfer', opts: [['The top of the flight', 'Correct: vertical velocity is zero.'], ['Landing', 'At landing $y=0$.'], ['The launch', 'Slope is $\\frac34$ then.'], ['When the ball stops', 'Horizontal speed stays 20.']], sol: r`$\frac{dy}{dt}=0$ at $t\approx1.53$ s.`, concept: 'Parametric slopes in context' },
    ],
  },
  'calc-u9-param-9-2': {
    terms: [['Second derivative', r`$\frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}$.`], ['Concavity', r`Sign of $\frac{d^2y}{dx^2}$.`], ['Common error', r`$\frac{d^2y}{dx^2}$ is not $\frac{d^2y/dt^2}{d^2x/dt^2}$.`]],
    ex: ['Concavity of a parametric curve', r`$x=t^2$, $y=t^3$. Find $\frac{d^2y}{dx^2}$.`, r`$\frac{dy}{dx}=\frac{3t^2}{2t}=\frac32t$. Differentiate with respect to $t$: $\frac32$. Divide by $\frac{dx}{dt}=2t$: $\frac{d^2y}{dx^2}=\frac{3}{4t}$. Concave up for $t>0$, down for $t<0$.`],
    x: ['Curvature', r`How sharply a curve bends is its curvature $\kappa=\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}$. Road designers limit curvature so cars can take bends safely; a circle of radius $R$ has $\kappa=\frac1R$.`],
    steps: [
      [r`$x=2t$, $y=t^2$. $\frac{dy}{dx}=t$. What is $\frac{d^2y}{dx^2}$?`, r`$\frac{1}{2}$.`, 0.5, r`$\frac{d}{dt}(t)=1$, divided by 2.`],
      [r`If $\frac{d}{dt}\left(\frac{dy}{dx}\right)=6$ and $\frac{dx}{dt}=-3$, then $\frac{d^2y}{dx^2}=$`, 'Divide.', -2, 'Concave down.'],
    ],
    qs: [
      { stem: r`$x=\cos t$, $y=\sin t$. Find $\frac{d^2y}{dx^2}$ at $t=\frac\pi2$.`, skill: 'application', num: -1, tol: 0, sol: r`$\frac{dy}{dx}=-\cot t$; $\frac{d}{dt}=\csc^2t$; divide by $-\sin t$: $-\csc^3t=-1$.`, concept: 'Parametric second derivative' },
      { stem: r`A student computes $\frac{d^2y}{dx^2}$ as $\frac{y''(t)}{x''(t)}$. Test it on $x=t$, $y=t^2$. What happens?`, skill: 'transfer', opts: [['It fails: $x\'\'=0$ gives division by zero, but the true answer is 2', 'Correct.'], ['It gives 2 correctly', 'Division by zero.'], ['It gives 0', 'No.'], ['Both methods agree', 'They do not.']], sol: 'Differentiate $\\frac{dy}{dx}$ with respect to $t$, then divide by $\\frac{dx}{dt}$.', concept: 'Second derivative error' },
    ],
  },
  'calc-u9-param-9-3': {
    terms: [['Parametric arc length', r`$L=\int_a^b\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}dt$.`], ['Speed', r`$\sqrt{x'(t)^2+y'(t)^2}$.`], ['Retracing', 'If the curve is traced twice, the integral counts it twice.']],
    ex: ['Circumference of a circle', r`$x=r\cos t$, $y=r\sin t$, $0\le t\le2\pi$.`, r`$\sqrt{r^2\sin^2t+r^2\cos^2t}=r$. $L=\int_0^{2\pi}r\,dt=2\pi r$.`],
    pf: ['Arc length over $0\\le t\\le4\\pi$ for a circle is the circumference.', r`That traces the circle twice, giving $4\pi r$. The integral measures distance travelled, not the size of the shape.`],
    x: ['The cycloid', r`A point on a rolling wheel traces $x=r(t-\sin t)$, $y=r(1-\cos t)$. One arch has length exactly $8r$, a result found by Christopher Wren in 1658. The cycloid is also the fastest slide between two points (brachistochrone).`],
    steps: [
      [r`$x=3t$, $y=4t$, $0\le t\le2$. Speed?`, r`$\sqrt{9+16}$.`, 5, 'Constant speed 5.'],
      [r`Length of the path?`, r`$5\times2$.`, 10, '10 units.'],
    ],
    qs: [
      { stem: r`Find the length of $x=t^2$, $y=\frac23t^3$ for $0\le t\le1$ (3 d.p.).`, skill: 'application', num: 1.2190, tol: 0.001, sol: r`$\sqrt{4t^2+4t^4}=2t\sqrt{1+t^2}$; $\int_0^12t\sqrt{1+t^2}dt=\frac23(2^{3/2}-1)\approx1.219$.`, concept: 'Parametric arc length' },
      { stem: r`A drone flies $x=\cos t$, $y=\sin t$ for $0\le t\le3\pi$. How far does it fly?`, skill: 'transfer', num: 9.4248, tol: 0.001, sol: r`Speed 1, time $3\pi$: distance $3\pi\approx9.42$ (one and a half laps).`, concept: 'Distance vs shape' },
    ],
  },
  'calc-u9-vector-9-4': {
    terms: [['Vector-valued function', r`$\mathbf r(t)=\langle x(t),y(t)\rangle$.`], ['Velocity vector', r`$\mathbf v=\mathbf r'=\langle x',y'\rangle$, tangent to the path.`], ['Acceleration vector', r`$\mathbf a=\mathbf v'=\langle x'',y''\rangle$.`]],
    ex: ['Differentiating a position vector', r`$\mathbf r(t)=\langle t^2,\sin\pi t\rangle$. Find $\mathbf v(1)$ and $\mathbf a(1)$.`, r`$\mathbf v=\langle2t,\pi\cos\pi t\rangle$, so $\mathbf v(1)=\langle2,-\pi\rangle$. $\mathbf a=\langle2,-\pi^2\sin\pi t\rangle$, so $\mathbf a(1)=\langle2,0\rangle$.`],
    pf: ['The velocity vector points from the origin to the object.', 'That is the position vector. Velocity points along the direction of motion, tangent to the path.'],
    x: ['Circular motion', r`$\mathbf r=\langle R\cos\omega t,R\sin\omega t\rangle$ has $\mathbf a=-\omega^2\mathbf r$: acceleration points to the centre with size $R\omega^2$, even though speed is constant. This is centripetal acceleration.`],
    steps: [
      [r`$\mathbf r(t)=\langle3t,t^3\rangle$. What is the $y$-component of $\mathbf v(2)$?`, r`$3t^2$.`, 12, r`$\mathbf v(2)=\langle3,12\rangle$.`],
      [r`What is the speed at $t=2$? (2 d.p.)`, r`$\sqrt{9+144}$.`, 12.37, r`$\sqrt{153}$.`],
    ],
    qs: [
      { stem: r`$\mathbf r(t)=\langle e^t,e^{-t}\rangle$. Find the speed at $t=0$ (3 d.p.).`, skill: 'application', num: 1.4142, tol: 0.001, sol: r`$\mathbf v=\langle e^t,-e^{-t}\rangle=\langle1,-1\rangle$, speed $\sqrt2$.`, concept: 'Speed from a vector function' },
      { stem: r`A car on a circular track has constant speed. Which is true of its acceleration vector?`, skill: 'transfer', opts: [['It is nonzero and points towards the centre', 'Correct: direction is changing.'], ['It is zero', 'Velocity changes direction.'], ['It points along the track', 'That would change speed.'], ['It points away from the centre', 'Inwards.']], sol: 'Changing direction needs acceleration.', concept: 'Acceleration vectors' },
    ],
  },
  'calc-u9-vector-9-5': {
    terms: [['Integrating vectors', r`$\int\mathbf v\,dt=\left\langle\int x'\,dt,\int y'\,dt\right\rangle$, component by component.`], ['Vector constant', r`$\mathbf C=\langle C_1,C_2\rangle$, fixed by an initial position.`], ['Displacement vector', r`$\int_a^b\mathbf v\,dt=\mathbf r(b)-\mathbf r(a)$.`]],
    ex: ['Position from velocity', r`$\mathbf v(t)=\langle2t,3\rangle$ and $\mathbf r(0)=\langle1,-2\rangle$. Find $\mathbf r(t)$ and $\mathbf r(2)$.`, r`$\mathbf r=\langle t^2+C_1,3t+C_2\rangle$; $\mathbf r(0)$ gives $C_1=1$, $C_2=-2$. $\mathbf r(2)=\langle5,4\rangle$.`],
    pf: [r`One constant $+C$ is enough for a vector integral.`, r`Each component has its own constant. Write $+\langle C_1,C_2\rangle$ and use the initial position for both.`],
    x: ['Projectile motion', r`Starting from $\mathbf a=\langle0,-9.8\rangle$, integrate twice with $\mathbf v(0)=\langle v_0\cos\theta,v_0\sin\theta\rangle$ and $\mathbf r(0)=\mathbf 0$ to get the parabola $\mathbf r=\langle v_0t\cos\theta,v_0t\sin\theta-4.9t^2\rangle$. All of projectile physics follows from two integrations.`],
    steps: [
      [r`$\int_0^2\langle3t^2,4\rangle\,dt$ has first component…`, r`$[t^3]_0^2$.`, 8, 'Second component 8 too.'],
      [r`If $\mathbf r(0)=\langle2,1\rangle$ and displacement on $[0,2]$ is $\langle8,8\rangle$, what is the $x$-coordinate at $t=2$?`, 'Add.', 10, r`$\mathbf r(2)=\langle10,9\rangle$.`],
    ],
    qs: [
      { stem: r`$\mathbf a(t)=\langle6t,-2\rangle$, $\mathbf v(0)=\langle0,4\rangle$. Find the $y$-component of $\mathbf v(3)$.`, skill: 'application', num: -2, tol: 0, sol: r`$v_y=4-2t=-2$ at 3.`, concept: 'Integrating acceleration vectors' },
      { stem: r`A boat's velocity relative to the ground is $\langle3,-1\rangle$ km/h. How far from its start is it after 2 hours (3 d.p.)?`, skill: 'transfer', num: 6.3246, tol: 0.001, unit: 'km', sol: r`Displacement $\langle6,-2\rangle$, length $\sqrt{40}\approx6.325$.`, concept: 'Displacement vectors' },
    ],
  },
  'calc-u9-vector-9-6': {
    terms: [['Speed', r`$|\mathbf v(t)|=\sqrt{x'^2+y'^2}$.`], ['Total distance', r`$\int_a^b|\mathbf v(t)|\,dt$.`], ['At rest', r`$\mathbf v=\mathbf 0$: both components zero at once.`]],
    ex: ['A full motion analysis', r`$\mathbf r(t)=\langle t^2-4t,\,t^3-3t\rangle$. When is the particle moving vertically? When is it at rest?`, r`$\mathbf v=\langle2t-4,3t^2-3\rangle$. Moving vertically: $x'=0$, $y'\ne0$, so $t=2$. At rest: both zero, $t=2$ and $t=\pm1$ never match, so never at rest.`],
    pf: [r`The particle is at rest when $x'(t)=0$.`, r`If $x'=0$ but $y'\ne0$, it is moving straight up or down. Rest needs both components zero at the same time.`],
    x: ['Speeding up in 2D', r`Speed increases when $\mathbf v\cdot\mathbf a>0$ (acceleration has a component along the motion) and decreases when $\mathbf v\cdot\mathbf a<0$. If they are perpendicular, only the direction changes.`],
    steps: [
      [r`$\mathbf v(t)=\langle t-1,t^2-1\rangle$. At what $t>0$ is the particle at rest?`, 'Both components zero.', 1, r`$t=1$.`],
      [r`$\mathbf v=\langle2,1\rangle$, $\mathbf a=\langle1,-4\rangle$. Is the speed increasing?`, r`$\mathbf v\cdot\mathbf a=2-4$.`, ['No: the dot product is negative', 'Yes', 'It stays constant'], 'Negative dot product: slowing down.'],
    ],
    qs: [
      { stem: r`$\mathbf v(t)=\langle3,4t\rangle$. Find the total distance for $0\le t\le1$ (3 d.p.).`, skill: 'application', num: 3.7359, tol: 0.005, sol: r`$\int_0^1\sqrt{9+16t^2}\,dt\approx3.736$ (calculator).`, concept: 'Distance in the plane' },
      { stem: 'A robot vacuum has $\\mathbf v(t)$ and $\\mathbf a(t)$ perpendicular at every moment. What can you say about its speed?', skill: 'transfer', opts: [['It is constant', 'Correct: $\\frac{d}{dt}|\\mathbf v|^2=2\\mathbf v\\cdot\\mathbf a=0$.'], ['It increases', 'No component along motion.'], ['It is zero', 'Not necessarily.'], ['It decreases', 'No.']], sol: 'Perpendicular acceleration only turns the velocity.', concept: 'Speed and the dot product' },
    ],
  },
  'calc-u9-polar-9-7': {
    terms: [['Polar coordinates', r`$(r,\theta)$: distance $r$ from the origin at angle $\theta$.`], ['Conversion', r`$x=r\cos\theta$, $y=r\sin\theta$, $r^2=x^2+y^2$.`], ['Slope in polar', r`$\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}$.`]],
    ex: ['Slope of a cardioid', r`Find $\frac{dy}{dx}$ for $r=1+\cos\theta$ at $\theta=\frac\pi2$.`, r`$r=1$, $r'=-\sin\theta=-1$. Numerator: $-1\cdot1+1\cdot0=-1$. Denominator: $-1\cdot0-1\cdot1=-1$. Slope $=1$.`],
    pf: [r`$\frac{dr}{d\theta}$ is the slope of the polar curve.`, r`$\frac{dr}{d\theta}$ tells how fast the distance from the origin changes. The slope $\frac{dy}{dx}$ needs the conversion formula.`],
    x: ['Reading dr/dθ', r`If $\frac{dr}{d\theta}>0$ (with $r>0$), the curve is moving away from the origin as $\theta$ increases. AP questions often ask exactly this, without asking for $\frac{dy}{dx}$.`],
    steps: [
      [r`Convert $(r,\theta)=(4,\frac\pi3)$ to $x$.`, r`$4\cos\frac\pi3$.`, 2, r`$y=2\sqrt3$.`],
      [r`$r=2\sin\theta$ in Cartesian form is a circle with centre…`, r`Multiply by $r$: $x^2+y^2=2y$.`, [r`$(0,1)$`, r`$(1,0)$`, r`$(0,2)$`], r`$x^2+(y-1)^2=1$.`],
    ],
    qs: [
      { stem: r`For $r=3\theta$, find $\frac{dy}{dx}$ at $\theta=\frac\pi2$ (3 d.p.).`, skill: 'application', num: -0.6366, tol: 0.001, sol: r`$r=\frac{3\pi}2$, $r'=3$. Numerator $3\cdot1+0=3$; denominator $0-\frac{3\pi}2\cdot1$. Slope $-\frac{2}{\pi}\approx-0.637$.`, concept: 'Polar derivatives' },
      { stem: r`For $r=4-2\theta$ on $0<\theta<1$, is the curve getting closer to or farther from the origin?`, skill: 'transfer', opts: [['Closer: $r>0$ and $\\frac{dr}{d\\theta}=-2<0$', 'Correct.'], ['Farther', '$r$ is decreasing.'], ['Neither', '$r$ changes.'], ['Cannot tell', 'Sign of $r\'$ decides.']], sol: 'Positive $r$ decreasing means approaching the origin.', concept: 'Interpreting dr/dθ' },
    ],
  },
  'calc-u9-polar-9-8': {
    terms: [['Polar area', r`$A=\frac12\int_\alpha^\beta r^2\,d\theta$.`], ['Sector', r`Area of a circular sector: $\frac12r^2\Delta\theta$.`], ['Tracing once', 'Limits must cover the region exactly once.']],
    ex: ['One petal of a rose', r`Find the area of one petal of $r=\cos3\theta$.`, r`One petal runs from $-\frac\pi6$ to $\frac\pi6$ (where $r=0$). $A=\frac12\int_{-\pi/6}^{\pi/6}\cos^23\theta\,d\theta=\frac12\cdot\frac\pi6=\frac\pi{12}$.`],
    pf: [r`Polar area is $\int r\,d\theta$.`, r`Slices are thin sectors of area $\frac12r^2d\theta$, not rectangles. Forgetting the $\frac12$ or the square is the most common error.`],
    x: ['Why sectors?', r`In polar coordinates a small change $d\theta$ sweeps a thin wedge from the origin. Its area is approximately that of a circular sector of radius $r$: $\frac12r^2d\theta$. Summing wedges gives the integral, just as rectangles did for $\int y\,dx$.`],
    steps: [
      [r`Area inside $r=3$ for $0\le\theta\le2\pi$ (2 d.p.)?`, r`$\frac12\int9\,d\theta$.`, 28.27, r`$9\pi$.`],
      [r`Area of the cardioid $r=1+\cos\theta$? (3 d.p.)`, r`$\frac12\int_0^{2\pi}(1+\cos\theta)^2d\theta=\frac{3\pi}2$.`, 4.712, r`$\frac12(2\pi+0+\pi)$.`],
    ],
    qs: [
      { stem: r`Find the area enclosed by $r=2\sin\theta$ (3 d.p.).`, skill: 'application', num: 3.1416, tol: 0.001, sol: r`Traced once on $[0,\pi]$: $\frac12\int_0^\pi4\sin^2\theta\,d\theta=\pi$ (a circle of radius 1).`, concept: 'Polar area' },
      { stem: r`A student integrates $\frac12\int_0^{2\pi}(2\sin\theta)^2d\theta$ for the area inside $r=2\sin\theta$ and gets $2\pi$. What went wrong?`, skill: 'transfer', opts: [['The circle is traced twice on $[0,2\\pi]$', 'Correct.'], ['They forgot the $\\frac12$', 'It is there.'], ['Polar area cannot be computed', 'It can.'], ['Nothing', 'The area is $\\pi$.']], sol: r`$r=2\sin\theta$ completes the circle on $[0,\pi]$.`, concept: 'Tracing polar curves once' },
    ],
  },
  'calc-u9-polar-9-9': {
    terms: [['Region between polar curves', r`$A=\frac12\int_\alpha^\beta(R^2-r^2)\,d\theta$ with $R$ the outer curve.`], ['Intersection angles', 'Solve $r_1(\\theta)=r_2(\\theta)$; also check the pole separately.'], ['Inside one, outside another', 'Use the outer curve as $R$ and the inner as $r$ over the right angles.']],
    ex: ['Inside a circle, outside a cardioid', r`Find the area inside $r=3\cos\theta$ and outside $r=1+\cos\theta$.`, r`Intersect: $3\cos\theta=1+\cos\theta\Rightarrow\cos\theta=\frac12$, $\theta=\pm\frac\pi3$. $A=\frac12\int_{-\pi/3}^{\pi/3}(9\cos^2\theta-(1+\cos\theta)^2)d\theta=\pi$.`],
    pf: [r`Area between polar curves is $\frac12\int(R-r)^2\,d\theta$.`, r`Subtract the squared radii: $\frac12\int(R^2-r^2)\,d\theta$.`],
    x: ['Intersections at the pole', r`Two polar curves can meet at the origin at different angles (e.g. $r=\sin\theta$ at $\theta=0$ and $r=\cos\theta$ at $\theta=\frac\pi2$). Solving $r_1=r_2$ misses these, so always check whether both curves pass through the pole.`],
    steps: [
      [r`Where do $r=1$ and $r=2\cos\theta$ intersect in $(0,\frac\pi2)$? (3 d.p.)`, r`$\cos\theta=\frac12$.`, 1.047, r`$\frac\pi3$.`],
      [r`Inside $r=2$ and outside $r=1$: area? (3 d.p.)`, r`$\frac12\int_0^{2\pi}(4-1)\,d\theta$.`, 9.425, r`$3\pi$.`],
    ],
    qs: [
      { stem: r`Find the area inside $r=2$ and outside $r=2-2\cos\theta$, for $-\frac\pi2\le\theta\le\frac\pi2$ (3 d.p.).`, skill: 'application', num: 4.8584, tol: 0.005, sol: r`$\frac12\int_{-\pi/2}^{\pi/2}[4-(2-2\cos\theta)^2]d\theta=\frac12\int(8\cos\theta-4\cos^2\theta)\,d\theta=\frac12(16-2\pi)=8-\pi\approx4.858$.`, concept: 'Area between polar curves' },
      { stem: r`To find where $r=\sin\theta$ and $r=\cos\theta$ meet, a student solves $\tan\theta=1$ only. What is missed?`, skill: 'transfer', opts: [['The intersection at the pole', 'Correct: each curve passes through the origin at a different θ.'], ['Nothing', 'The origin is shared.'], ['A point at $\\theta=\\pi$', 'Same point as $\\frac\\pi4$ traced again.'], ['They never meet', 'They do.']], sol: 'Pole intersections need a separate check.', concept: 'Polar intersections' },
    ],
  },
};

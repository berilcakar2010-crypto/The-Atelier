import type { BenchSpec } from '../types';
import { fmt, match, order, pick, sort } from './helpers';
import { ellipse, lineThrough, planeDial, seg, unit, vfmt, type V2 } from './laKit';

const r = String.raw;
const { hypot, sqrt, sin, cos, log10, PI } = Math;
const sin2 = (d: number) => sin((2 * d * PI) / 180);

/**
 * A fixed, reproducible cloud of 60 centred points whose sample covariance is
 * exactly [[1, 0.8], [0.8, 1]]: pseudo-random normals, whitened, then coloured
 * with the Cholesky factor of the target.
 */
const CLOUD: V2[] = (() => {
  const u = (i: number) => {
    const x = sin(i * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x) || 0.5;
  };
  const raw: V2[] = Array.from({ length: 60 }, (_, i) => {
    const r1 = sqrt(-2 * Math.log(u(2 * i + 1)));
    const t = 2 * PI * u(2 * i + 2);
    return [r1 * cos(t), r1 * sin(t)];
  });
  const n = raw.length;
  const m = [raw.reduce((a, p) => a + p[0], 0) / n, raw.reduce((a, p) => a + p[1], 0) / n];
  const c = raw.map(([x, y]): V2 => [x - m[0], y - m[1]]);
  const sxx = c.reduce((a, p) => a + p[0] * p[0], 0) / (n - 1);
  const sxy = c.reduce((a, p) => a + p[0] * p[1], 0) / (n - 1);
  const syy = c.reduce((a, p) => a + p[1] * p[1], 0) / (n - 1);
  // Cholesky of the sample covariance: L = [[l11, 0], [l21, l22]].
  const l11 = sqrt(sxx);
  const l21 = sxy / l11;
  const l22 = sqrt(syy - l21 * l21);
  // Target Cholesky for [[1, 0.8], [0.8, 1]]: [[1, 0], [0.8, 0.6]].
  return c.map(([x, y]): V2 => {
    const w1 = x / l11;
    const w2 = (y - l21 * w1) / l22;
    return [w1, 0.8 * w1 + 0.6 * w2];
  });
})();

/** Linear Algebra benches, units 5–8. */
export const LA_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'la-u5-5-1',
    title: 'Superposition Test',
    intro: 'Decide which maps are linear.',
    rounds: [
      sort('Linear or not?', ['Linear', 'Not linear'], [
        [r`$T(x,y)=(3x-y,\ 2y)$`, 0],
        [r`$p\mapsto p'$ on polynomials`, 0],
        [r`$f\mapsto\int_0^1f(t)\,dt$`, 0],
        [r`$A\mapsto A^{\mathsf T}$`, 0],
        [r`$T(x,y)=(x+1,\ y)$`, 1],
        [r`$T(x,y)=(xy,\ x)$`, 1],
        [r`$T(\mathbf x)=\|\mathbf x\|$`, 1],
        [r`$F=1.8\,C+32$`, 1],
      ], 'Linear maps preserve sums and scalar multiples, so they send 0 to 0 and contain no constants, products or non-linear functions of the input.'),
      pick(r`$T$ is linear with $T(\mathbf u)=(1,2)$ and $T(\mathbf v)=(3,-1)$. Pick every correct value.`, [
        [r`$T(\mathbf u+\mathbf v)=(4,1)$`, true],
        [r`$T(2\mathbf u)=(2,4)$`, true],
        [r`$T(\mathbf 0)=(0,0)$`, true],
        [r`$T(\mathbf u-\mathbf v)=(4,1)$`, false],
        [r`$T(3\mathbf v)=(3,-1)$`, false],
      ], 'Linearity lets you compute T on any combination from its values on u and v.'),
    ],
  },
  {
    id: 'la-u5-5-2',
    title: 'Build the Rotation',
    intro: 'Read a matrix as “where the basis vectors go”.',
    rounds: [
      planeDial({
        prompt: r`Turn the rotation angle until $\mathbf e_1$ is carried onto $(0.6,0.8)$. The dashed arrow shows where $\mathbf e_2$ goes.`,
        label: 'θ', unit: '°', range: [0, 180], step: 1, start: 120,
        value: (t) => t, target: 53.13, tol: 3,
        readout: (t) => `Re₁ = ${vfmt(unit(t))}, Re₂ = ${vfmt(unit(t + 90))}`,
        reveal: (t) => `θ = ${t}°. The matrix with columns (0.6, 0.8) and (−0.8, 0.6) is rotation by arctan(4/3) ≈ 53.13°.`,
        draw: (t) => [seg(unit(t)), seg(unit(t + 90)), seg([0.6, 0.8])],
        dots: () => [[0.6, 0.8]],
        x: [-2.2, 2.2], y: [-1.1, 1.1],
        why: r`Column $j$ of the standard matrix is $T(\mathbf e_j)$. For a rotation those columns are $(\cos\theta,\sin\theta)$ and $(-\sin\theta,\cos\theta)$.`,
      }),
      match('Match each map of the plane with its standard matrix.', [
        ['Rotation by 90°', r`$\begin{bmatrix}0&-1\\1&0\end{bmatrix}$`],
        ['Reflection in the x-axis', r`$\begin{bmatrix}1&0\\0&-1\end{bmatrix}$`],
        ['Reflection in the line y = x', r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`],
        ['Horizontal shear by 2', r`$\begin{bmatrix}1&2\\0&1\end{bmatrix}$`],
        ['Projection onto the x-axis', r`$\begin{bmatrix}1&0\\0&0\end{bmatrix}$`],
      ], 'Ask where e₁ and e₂ go, and write those images as columns.'),
    ],
  },
  {
    id: 'la-u5-5-3',
    title: 'What Gets Lost',
    intro: 'Find kernels and images.',
    rounds: [
      sort(r`$T(x,y,z)=(x,y,0)$ (projection onto the $xy$-plane). Where does each vector belong?`, [r`In $\ker T$`, r`In $\operatorname{im}T$ only`, 'In both', 'In neither'], [
        [r`$(0,0,5)$`, 0],
        [r`$(3,1,0)$`, 1],
        [r`$(0,0,0)$`, 2],
        [r`$(1,1,1)$`, 3],
        [r`$(0,0,-2)$`, 0],
        [r`$(0,4,0)$`, 1],
      ], r`$\ker T$ is the $z$-axis, $\operatorname{im}T$ the $xy$-plane; they share only $\mathbf 0$.`),
      pick(r`Pick every statement that is true for a linear map $T:\mathbb R^n\to\mathbb R^m$.`, [
        [r`$T$ is one-to-one iff $\ker T=\{\mathbf 0\}$`, true],
        [r`$\ker T$ is a subspace of $\mathbb R^n$`, true],
        [r`$\operatorname{im}T$ is the span of the columns of its matrix`, true],
        [r`If $n>m$, $T$ can be one-to-one`, false],
        [r`$\operatorname{im}T$ is a subspace of $\mathbb R^n$`, false],
      ], r`The kernel lives in the domain, the image in the codomain. A map from a bigger space to a smaller one must lose something.`),
    ],
  },
  {
    id: 'la-u5-5-4',
    title: 'Dimension Bookkeeping',
    intro: 'Balance rank against nullity.',
    rounds: [
      match(r`Match each linear map with the dimension of its kernel.`, [
        [r`$\mathbb R^7\to\mathbb R^4$, onto`, '3'],
        [r`$\mathbb R^5\to\mathbb R^5$, invertible`, '0'],
        [r`$D:\mathbb P_4\to\mathbb P_4$, $p\mapsto p'$`, '1'],
        [r`$\mathbb R^6\to\mathbb R^3$, rank 2`, '4'],
        [r`$\mathbb P_3\to\mathbb R^2$, $p\mapsto(p(0),p(1))$`, '2'],
      ], r`dim ker T = dim(domain) − rank.`),
      sort('Possible or impossible?', ['Possible', 'Impossible'], [
        [r`A one-to-one map $\mathbb R^3\to\mathbb R^5$`, 0],
        [r`An onto map $\mathbb R^5\to\mathbb R^3$`, 0],
        [r`A map $\mathbb R^4\to\mathbb R^4$ that is onto but not one-to-one`, 1],
        [r`A one-to-one map $\mathbb R^5\to\mathbb R^3$`, 1],
        [r`An onto map $\mathbb R^3\to\mathbb R^5$`, 1],
        [r`A map $\mathbb R^6\to\mathbb R^2$ with a 4-dimensional kernel`, 0],
      ], 'Rank–nullity: kernel and image dimensions add up to the dimension of the domain.'),
    ],
  },
  {
    id: 'la-u5-5-5',
    title: 'Order of Operations',
    intro: 'Compose maps and spot what similarity preserves.',
    rounds: [
      order(r`To compute $(ABC)\mathbf x$, which matrix acts on $\mathbf x$ first? Order from first to last.`, [r`$C$ acts first`, r`then $B$`, r`then $A$`], r`$ABC\mathbf x=A(B(C\mathbf x))$: read products right to left.`),
      sort(r`$B=P^{-1}AP$. Is each quantity always the same for $A$ and $B$?`, ['Always equal', 'Can differ'], [
        ['Determinant', 0],
        ['Trace', 0],
        ['Eigenvalues', 0],
        ['Rank', 0],
        ['The (1,1) entry', 1],
        ['The eigenvectors', 1],
        ['Whether the matrix is symmetric', 1],
      ], 'Similar matrices describe one map in two bases: intrinsic quantities agree, coordinates (entries, eigenvector coordinates) change.'),
      pick('Rotate by 90°, then reflect in the x-axis. Pick every true statement.', [
        [r`The matrix is $\begin{bmatrix}1&0\\0&-1\end{bmatrix}\begin{bmatrix}0&-1\\1&0\end{bmatrix}$`, true],
        [r`$\mathbf e_1$ ends at $(0,-1)$`, true],
        [r`The result is a reflection (determinant −1)`, true],
        [r`Doing the two steps in the other order gives the same map`, false],
      ], r`Reflect∘rotate $=\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$; rotate∘reflect $=\begin{bmatrix}0&1\\1&0\end{bmatrix}$. Different reflections.`),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'la-u6-6-1',
    title: 'Eigen Hunt',
    intro: 'Turn a vector until the matrix only stretches it.',
    rounds: [
      planeDial({
        prompt: r`$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$. Turn the unit vector $\mathbf v$ (solid) until $A\mathbf v$ (dashed) points **along the same line**.`,
        label: 'angle of v', unit: '°', range: [0, 180], step: 0.5, start: 100,
        value: (p) => cos((2 * p * PI) / 180), target: 0, tol: 0.1,
        readout: (p) => {
          const [c, s] = unit(p);
          return `v = ${vfmt([c, s])}, Av = ${vfmt([2 * c + s, c + 2 * s])}`;
        },
        reveal: (p) => `Angle ${p}°. Eigenvectors point at 45° (λ = 3, Av = 3v) and 135° (λ = 1, Av = v).`,
        draw: (p) => {
          const [c, s] = unit(p);
          return [seg([c, s]), seg([2 * c + s, c + 2 * s])];
        },
        dots: (p) => {
          const [c, s] = unit(p);
          return [[2 * c + s, c + 2 * s]];
        },
        x: [-6, 6], y: [-2.95, 2.95],
        why: r`An eigenvector is a direction $A$ does not turn: $A\mathbf v=\lambda\mathbf v$. Here the turning is measured by $v_1(A\mathbf v)_2-v_2(A\mathbf v)_1=\cos2\varphi$.`,
      }),
      pick(r`Pick every true statement about eigenvalues of an $n\times n$ matrix $A$.`, [
        [r`$\lambda=0$ is an eigenvalue iff $A$ is singular`, true],
        [r`A triangular matrix has its diagonal entries as eigenvalues`, true],
        [r`Eigenvectors for distinct eigenvalues are independent`, true],
        [r`The zero vector is an eigenvector`, false],
        [r`Every real matrix has a real eigenvector`, false],
      ], 'Eigenvectors are non-zero by definition, and rotations show that real eigenvectors may not exist.'),
    ],
  },
  {
    id: 'la-u6-6-2',
    title: 'Polynomial Detective',
    intro: 'From matrices to characteristic polynomials and back.',
    rounds: [
      match(r`Match each matrix with its characteristic polynomial $\det(A-\lambda I)$.`, [
        [r`$\begin{bmatrix}4&1\\2&3\end{bmatrix}$`, r`$\lambda^2-7\lambda+10$`],
        [r`$\begin{bmatrix}1&2\\2&1\end{bmatrix}$`, r`$\lambda^2-2\lambda-3$`],
        [r`$\begin{bmatrix}0&-1\\1&0\end{bmatrix}$`, r`$\lambda^2+1$`],
        [r`$\begin{bmatrix}2&1\\0&2\end{bmatrix}$`, r`$(\lambda-2)^2$`],
      ], r`For $2\times2$: $\lambda^2-(\operatorname{tr}A)\lambda+\det A$.`),
      order('Find all eigenvectors of a 2 × 2 matrix. Order the steps.', [
        r`Write $A-\lambda I$`,
        r`Compute $\det(A-\lambda I)$ and set it to 0`,
        'Solve the characteristic equation for each λ',
        r`For each λ, row reduce $A-\lambda I$`,
        r`Write a basis of $\operatorname{Nul}(A-\lambda I)$: the eigenspace`,
      ], 'Eigenvalues first (from the polynomial), then eigenspaces (as null spaces).'),
      sort(r`For $A$ with eigenvalues 5, 5, 3, each quantity is…`, ['Determined by the eigenvalues', 'Not determined by them alone'], [
        ['det A = 75', 0],
        ['trace A = 13', 0],
        ['The characteristic polynomial', 0],
        [r`$\dim E_5$`, 1],
        ['Whether A is diagonalisable', 1],
      ], 'Eigenvalues fix trace, det and p(λ); geometric multiplicities need the matrix itself.'),
    ],
  },
  {
    id: 'la-u6-6-3',
    title: 'Diagonal Shortcut',
    intro: 'Decide when A = PDP⁻¹ is possible and use it.',
    rounds: [
      sort('Diagonalisable?', ['Diagonalisable', 'Not diagonalisable'], [
        [r`$\begin{bmatrix}3&1\\0&4\end{bmatrix}$`, 0],
        [r`$\begin{bmatrix}2&0\\0&2\end{bmatrix}$`, 0],
        [r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`, 0],
        [r`A $3\times3$ with eigenvalues 1, 2, 3`, 0],
        [r`$\begin{bmatrix}3&1\\0&3\end{bmatrix}$`, 1],
        [r`$\begin{bmatrix}0&1\\0&0\end{bmatrix}$`, 1],
      ], 'Need n independent eigenvectors: geometric multiplicity must match algebraic for every eigenvalue.'),
      order(r`Diagonalise $A$. Order the steps.`, [
        'Find the eigenvalues',
        'Find a basis for each eigenspace',
        'Check that there are n eigenvectors in total',
        'Put the eigenvectors as columns of P',
        'Put the matching eigenvalues, in the same order, on the diagonal of D',
      ], r`Then $A=PDP^{-1}$ and $A^k=PD^kP^{-1}$.`),
      match(r`$\mathbf x=\mathbf v_1+\mathbf v_2$, $A\mathbf v_1=2\mathbf v_1$, $A\mathbf v_2=-\mathbf v_2$. Match.`, [
        [r`$A\mathbf x$`, r`$2\mathbf v_1-\mathbf v_2$`],
        [r`$A^2\mathbf x$`, r`$4\mathbf v_1+\mathbf v_2$`],
        [r`$A^3\mathbf x$`, r`$8\mathbf v_1-\mathbf v_2$`],
        [r`$A^{10}\mathbf x$`, r`$1024\mathbf v_1+\mathbf v_2$`],
      ], 'In an eigenbasis each component is just multiplied by λ at every step.'),
    ],
  },
  {
    id: 'la-u6-6-4',
    title: 'Close the Spiral',
    intro: 'Complex eigenvalues rotate and scale.',
    rounds: [
      planeDial({
        prompt: r`$A=r\begin{bmatrix}\cos30^\circ&-\sin30^\circ\\\sin30^\circ&\cos30^\circ\end{bmatrix}$ has eigenvalues $r e^{\pm i\pi/6}$. Turn $r$ until twelve steps of $\mathbf x_{k+1}=A\mathbf x_k$ **return exactly to the start**.`,
        label: 'r = |λ|', range: [0.8, 1.2], step: 0.005, start: 0.9,
        value: (rr) => rr ** 12, target: 1, tol: 0.1,
        readout: (rr) => `after 12 steps the length is multiplied by ${fmt(rr ** 12, 3)}`,
        reveal: (rr) => `r = ${fmt(rr, 3)}. Only |λ| = 1 gives a closed orbit; |λ| < 1 spirals in, |λ| > 1 spirals out.`,
        draw: (rr) => {
          const pts: [number, number][] = [];
          for (let k = 0; k <= 24; k++) pts.push([1.8 * rr ** k * cos((k * PI) / 6), 1.8 * rr ** k * sin((k * PI) / 6)]);
          return [pts];
        },
        dots: () => [[1.8, 0]],
        why: r`For eigenvalues $a\pm bi$, $A$ rotates by $\arg\lambda$ and scales by $|\lambda|=\sqrt{a^2+b^2}$ each step.`,
      }),
      match('Match the eigenvalues of a 2 × 2 real matrix with the long-run motion of xₖ₊₁ = Axₖ.', [
        [r`$0.6\pm0.6i$ ($|\lambda|\approx0.85$)`, 'Spirals into the origin'],
        [r`$1.2\pm0.5i$ ($|\lambda|=1.3$)`, 'Spirals outward'],
        [r`$\pm i$`, 'Cycles with period 4'],
        [r`$0.5$ and $0.2$`, 'Slides straight into the origin'],
      ], 'Complex λ: rotation by arg λ, scaling by |λ|. Real λ: no rotation.'),
    ],
  },
  {
    id: 'la-u6-6-5',
    title: 'Save the Population',
    intro: 'The dominant eigenvalue decides growth or decline.',
    rounds: [
      planeDial({
        prompt: r`A two-stage population follows $\mathbf x_{k+1}=\begin{bmatrix}0&F\\0.5&0\end{bmatrix}\mathbf x_k$ (adults produce $F$ juveniles; half of juveniles survive). Set the fecundity $F$ so the population is **exactly stable** in the long run.`,
        label: 'F', range: [0.5, 4], step: 0.05, start: 3.2,
        value: (F) => sqrt(0.5 * F), target: 1, tol: 0.05,
        readout: (F) => `dominant eigenvalue λ₁ = ${fmt(sqrt(0.5 * F), 3)}`,
        reveal: (F) => `F = ${fmt(F, 2)}, λ₁ = √(F/2) = ${fmt(sqrt(0.5 * F), 3)}. F = 2 gives λ₁ = 1: no long-run growth or decline.`,
        draw: (F) => {
          let j = 10;
          let a = 10;
          const pts: [number, number][] = [[0, log10(j + a)]];
          for (let k = 1; k <= 12; k++) {
            [j, a] = [F * a, 0.5 * j];
            pts.push([k, log10(j + a)]);
          }
          return [pts, [[0, log10(20)], [12, log10(20)]]];
        },
        x: [0, 12], y: [-2.5, 3.5], xLabel: 'year k', yLabel: 'log₁₀ total',
        why: r`$\mathbf x_k\approx c_1\lambda_1^k\mathbf v_1$: the dominant eigenvalue is the long-run growth factor, and $\lambda_1=1$ is the threshold between decline and growth.`,
      }),
      sort('Classify the origin for a 2 × 2 system with these real eigenvalues.', ['Attractor', 'Repeller', 'Saddle'], [
        ['0.9 and 0.4', 0],
        ['−0.5 and 0.3', 0],
        ['1.2 and 1.5', 1],
        ['−2 and 3', 1],
        ['1.3 and 0.6', 2],
        ['0.5 and −1.4', 2],
      ], 'Compare each |λ| with 1: all below attracts, all above repels, mixed is a saddle.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'la-u7-7-1',
    title: 'Right Angle Finder',
    intro: 'Use the dot product to measure angles.',
    rounds: [
      planeDial({
        prompt: r`$\mathbf u=(1,2)$ is fixed. Turn $y$ so that $\mathbf w=(2,y)$ is **orthogonal** to $\mathbf u$.`,
        label: 'y', range: [-2, 2.4], step: 0.05, start: 1.5,
        value: (y) => 2 + 2 * y, target: 0, tol: 0.3,
        readout: (y) => `u · w = ${fmt(2 + 2 * y, 2)}`,
        reveal: (y) => `y = ${fmt(y, 2)}. At y = −1, u · w = 2 − 2 = 0: a right angle.`,
        draw: (y) => [seg([2, y]), seg([1, 2])],
        dots: (y) => [[2, y]],
        why: r`$\mathbf u\cdot\mathbf w=\|\mathbf u\|\|\mathbf w\|\cos\theta$, so a zero dot product means $\theta=90^\circ$.`,
      }),
      match('Match each quantity.', [
        [r`$\|(3,4)\|$`, '5'],
        [r`$(1,2,2)\cdot(2,0,-1)$`, '0'],
        [r`$\operatorname{dist}((1,2),(4,6))$`, '5 (again)'],
        [r`$\|(1,1,1,1)\|$`, '2'],
        [r`Angle between $(1,0)$ and $(1,1)$`, '45°'],
      ], 'Norm from the dot product with itself; distance is the norm of a difference.'),
    ],
  },
  {
    id: 'la-u7-7-2',
    title: 'Closest Point',
    intro: 'Find the shadow of a vector on a line.',
    rounds: [
      planeDial({
        prompt: r`Slide the point $t\mathbf u$ along the line through $\mathbf u=(2,1)$ until it is **as close as possible** to $\mathbf y=(1,2)$.`,
        label: 't', range: [-1.5, 2], step: 0.02, start: -1,
        value: (t) => hypot(1 - 2 * t, 2 - t) - 3 / sqrt(5), target: 0, tol: 0.05,
        readout: (t) => `distance from y = ${fmt(hypot(1 - 2 * t, 2 - t), 3)}`,
        reveal: (t) => `t = ${fmt(t, 2)}. The best is t = (y·u)/(u·u) = 4/5, giving ŷ = (1.6, 0.8) and distance 3/√5 ≈ 1.342.`,
        draw: (t) => [lineThrough([2, 1]), seg([1, 2], [2 * t, t]), seg([1, 2])],
        dots: (t) => [[2 * t, t], [1, 2]],
        why: r`The closest point is the orthogonal projection: $\mathbf y-\hat{\mathbf y}$ is perpendicular to the line (best approximation theorem).`,
      }),
      order(r`Find the orthogonal projection of $\mathbf y$ onto $W$. Order the steps.`, [
        'Find a basis of W',
        'Make it orthogonal (Gram–Schmidt) if it is not already',
        r`For each $\mathbf u_j$, compute $\frac{\mathbf y\cdot\mathbf u_j}{\mathbf u_j\cdot\mathbf u_j}$`,
        r`Add the terms to get $\hat{\mathbf y}$`,
        r`Check that $\mathbf y-\hat{\mathbf y}$ is orthogonal to each $\mathbf u_j$`,
      ], 'The sum-of-projections formula needs an orthogonal basis.'),
    ],
  },
  {
    id: 'la-u7-7-3',
    title: 'Straighten the Basis',
    intro: 'Run Gram–Schmidt by hand.',
    rounds: [
      order(r`Gram–Schmidt on $\mathbf x_1,\mathbf x_2,\mathbf x_3$. Order the steps.`, [
        r`$\mathbf v_1=\mathbf x_1$`,
        r`$\mathbf v_2=\mathbf x_2-\operatorname{proj}_{\mathbf v_1}\mathbf x_2$`,
        r`$\mathbf v_3=\mathbf x_3-\operatorname{proj}_{\mathbf v_1}\mathbf x_3-\operatorname{proj}_{\mathbf v_2}\mathbf x_3$`,
        r`Normalise: $\mathbf q_j=\mathbf v_j/\|\mathbf v_j\|$`,
        r`Collect $Q=[\mathbf q_1\ \mathbf q_2\ \mathbf q_3]$ and $R=Q^{\mathsf T}A$`,
      ], 'Each step removes the parts already accounted for; the spans never change.'),
      match(r`Gram–Schmidt on $\mathbf x_1=(1,1,0)$, $\mathbf x_2=(1,0,1)$. Match.`, [
        [r`$\mathbf x_2\cdot\mathbf x_1$`, '1'],
        [r`$\mathbf x_1\cdot\mathbf x_1$`, '2'],
        [r`$\mathbf v_2$`, r`$(\tfrac12,-\tfrac12,1)$`],
        [r`$\mathbf q_1$`, r`$\tfrac1{\sqrt2}(1,1,0)$`],
      ], r`$\mathbf v_2=\mathbf x_2-\tfrac12\mathbf x_1$; check $\mathbf v_2\cdot\mathbf x_1=0$.`),
      pick(r`Gram–Schmidt on $\mathbf x_1,\mathbf x_2,\mathbf x_3$ gives $\mathbf v_3=\mathbf 0$. Pick every correct conclusion.`, [
        [r`$\mathbf x_3$ is in $\operatorname{Span}\{\mathbf x_1,\mathbf x_2\}$`, true],
        ['The original vectors are linearly dependent', true],
        [r`$\mathbf x_3$ is orthogonal to $\mathbf x_1$ and $\mathbf x_2$`, false],
        [r`$\mathbf x_3=\mathbf 0$`, false],
      ], 'v₃ is the part of x₃ that is new; zero means nothing was new.'),
    ],
  },
  {
    id: 'la-u7-7-4',
    title: 'Best-Fit Line',
    intro: 'Minimise the squared errors by hand.',
    rounds: [
      planeDial({
        prompt: r`Fit $y=\beta x$ through the origin to the points $(1,2)$, $(2,3)$, $(3,5)$. Turn $\beta$ to make the **sum of squared residuals** as small as possible.`,
        label: 'β', range: [0, 3], step: 0.01, start: 0.5,
        value: (b) => (2 - b) ** 2 + (3 - 2 * b) ** 2 + (5 - 3 * b) ** 2 - (38 - 23 ** 2 / 14), target: 0, tol: 0.1,
        readout: (b) => `SSE = ${fmt((2 - b) ** 2 + (3 - 2 * b) ** 2 + (5 - 3 * b) ** 2, 3)}`,
        reveal: (b) => `β = ${fmt(b, 2)}. The normal equation gives β̂ = Σxy/Σx² = 23/14 ≈ 1.643, SSE ≈ ${fmt(38 - 23 ** 2 / 14, 3)}.`,
        draw: (b) => [[[0, 0], [4.2, 4.2 * b]], seg([1, b], [1, 2]), seg([2, 2 * b], [2, 3]), seg([3, 3 * b], [3, 5])],
        dots: () => [[1, 2], [2, 3], [3, 5]],
        x: [0, 4.2], y: [0, 7], xLabel: 'x', yLabel: 'y',
        why: r`Least squares solves $A^{\mathsf T}A\hat\beta=A^{\mathsf T}\mathbf y$; with one column $A=(1,2,3)^{\mathsf T}$ this is $14\hat\beta=23$.`,
      }),
      sort('Can the model be fitted by linear least squares?', ['Yes (linear in the parameters)', 'No (non-linear in a parameter)'], [
        [r`$y=a+bx+cx^2$`, 0],
        [r`$y=a\sin x+b\cos x$`, 0],
        [r`$y=a+b\ln x$`, 0],
        [r`$y=a\,e^{bx}$`, 1],
        [r`$y=a\sin(bx)$`, 1],
        [r`$y=a/(1+e^{-bx})$`, 1],
      ], r`The design matrix needs columns that do not depend on unknown parameters. ($ae^{bx}$ becomes linear after taking logs, at the cost of reweighting errors.)`),
    ],
  },
  {
    id: 'la-u7-7-5',
    title: 'Rigid Motions',
    intro: 'Recognise maps that preserve length and angle.',
    rounds: [
      sort('Orthogonal matrix or not?', ['Orthogonal', 'Not orthogonal'], [
        [r`$\tfrac15\begin{bmatrix}3&-4\\4&3\end{bmatrix}$`, 0],
        [r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`, 0],
        [r`$\tfrac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$`, 0],
        [r`$\begin{bmatrix}1&1\\1&-1\end{bmatrix}$`, 1],
        [r`$\begin{bmatrix}2&0\\0&3\end{bmatrix}$`, 1],
        [r`$\begin{bmatrix}1&1\\0&1\end{bmatrix}$`, 1],
      ], r`Columns must be orthonormal: perpendicular **and** of length 1, so $Q^{\mathsf T}Q=I$.`),
      match('Match the orthogonal matrix to what it does.', [
        [r`$\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ (det +1)`, 'Rotation by 90°'],
        [r`$\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$ (det −1)`, 'Reflection across y = −x'],
        [r`$\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$ (det +1)`, 'Rotation by 180°'],
        [r`$\begin{bmatrix}1&0\\0&-1\end{bmatrix}$ (det −1)`, 'Reflection across the x-axis'],
      ], 'det +1: rotation. det −1: a reflection.'),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'la-u8-8-1',
    title: 'Principal Axes',
    intro: 'Symmetric matrices have perpendicular eigenvectors.',
    rounds: [
      pick('Pick every statement guaranteed for a real symmetric matrix.', [
        ['All eigenvalues are real', true],
        ['Eigenvectors for different eigenvalues are orthogonal', true],
        [r`It can be written $PDP^{\mathsf T}$ with $P$ orthogonal`, true],
        ['It is invertible', false],
        ['All eigenvalues are positive', false],
        ['All entries are positive', false],
      ], 'The spectral theorem: real eigenvalues and an orthonormal eigenbasis. Nothing forces invertibility or positivity.'),
      order(r`Orthogonally diagonalise a symmetric $A$. Order the steps.`, [
        'Find the eigenvalues',
        'Find a basis of each eigenspace',
        'Use Gram–Schmidt within any eigenspace of dimension above 1',
        'Normalise all eigenvectors',
        r`Form $P$ from them and $D$ from the eigenvalues; then $A=PDP^{\mathsf T}$`,
      ], 'Different eigenspaces are already orthogonal; only within one eigenspace may you need to orthogonalise.'),
      match(r`$A=\begin{bmatrix}5&-2\\-2&2\end{bmatrix}$. Match.`, [
        ['Larger eigenvalue', '6'],
        ['Smaller eigenvalue', '1'],
        ['Eigenvector for the larger eigenvalue', '(2, −1)'],
        ['Eigenvector for the smaller eigenvalue', '(1, 2)'],
      ], r`$p(\lambda)=\lambda^2-7\lambda+6$. The eigenvectors are orthogonal: $2\cdot1+(-1)\cdot2=0$.`),
    ],
  },
  {
    id: 'la-u8-8-2',
    title: 'Climb the Quadratic Form',
    intro: 'Find the direction where a quadratic form is largest.',
    rounds: [
      planeDial({
        prompt: r`$Q(\mathbf x)=3x_1^2+2x_1x_2+3x_2^2$. Turn the unit vector $\mathbf x$ to make $Q(\mathbf x)$ as **large** as possible. The ellipse is the level curve $Q=1$.`,
        label: 'angle', unit: '°', range: [0, 180], step: 1, start: 150,
        value: (p) => 3 + sin2(p), target: 4, tol: 0.1,
        readout: (p) => `Q(x) = ${fmt(3 + sin2(p), 3)}`,
        reveal: (p) => `Angle ${p}°, Q = ${fmt(3 + sin2(p), 3)}. The maximum is λ_max = 4 at 45°, along the eigenvector (1, 1)/√2.`,
        draw: (p) => [seg(unit(p)), ellipse(1, 0, 0, 1), ellipse(0.5 / Math.SQRT2, 0.5, 0.5 / Math.SQRT2, -0.5)],
        dots: (p) => [unit(p)],
        x: [-2.2, 2.2], y: [-1.1, 1.1],
        why: r`On the unit circle, $\max\mathbf x^{\mathsf T}A\mathbf x=\lambda_{\max}$, reached at the corresponding eigenvector. Here $A=\begin{bmatrix}3&1\\1&3\end{bmatrix}$ has eigenvalues 4 and 2.`,
      }),
      sort('Classify the quadratic form by its symmetric matrix.', ['Positive definite', 'Indefinite', 'Negative definite'], [
        [r`$\begin{bmatrix}3&1\\1&3\end{bmatrix}$`, 0],
        [r`$\begin{bmatrix}2&0\\0&5\end{bmatrix}$`, 0],
        [r`$\begin{bmatrix}1&2\\2&1\end{bmatrix}$`, 1],
        [r`$\begin{bmatrix}1&-3\\-3&4\end{bmatrix}$`, 1],
        [r`$\begin{bmatrix}-2&0\\0&-1\end{bmatrix}$`, 2],
        [r`$\begin{bmatrix}-3&1\\1&-2\end{bmatrix}$`, 2],
      ], r`2 × 2 test: $\det>0$ and $a_{11}>0$ (positive definite) or $a_{11}<0$ (negative definite); $\det<0$ means indefinite.`),
    ],
  },
  {
    id: 'la-u8-8-3',
    title: 'Longest Stretch',
    intro: 'Find the first singular value by turning a vector.',
    rounds: [
      planeDial({
        prompt: r`$A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$ maps the unit circle to the ellipse. Turn the unit vector $\mathbf v$ to make $\|A\mathbf v\|$ as **large** as possible.`,
        label: 'angle of v', unit: '°', range: [0, 180], step: 1, start: 120,
        value: (p) => sqrt(25 + 20 * sin2(p)), target: sqrt(45), tol: 0.1,
        readout: (p) => `‖Av‖ = ${fmt(sqrt(25 + 20 * sin2(p)), 3)}`,
        reveal: (p) => `Angle ${p}°, ‖Av‖ = ${fmt(sqrt(25 + 20 * sin2(p)), 3)}. The maximum is σ₁ = √45 ≈ 6.708 at v₁ = (1, 1)/√2.`,
        draw: (p) => {
          const [c, s] = unit(p);
          return [seg([3 * c, 4 * c + 5 * s]), ellipse(3, 0, 4, 5), seg([c, s]), ellipse(1, 0, 0, 1)];
        },
        x: [-12.5, 12.5], y: [-7, 7],
        why: r`$\sigma_1^2$ is the largest eigenvalue of $A^{\mathsf T}A=\begin{bmatrix}25&20\\20&25\end{bmatrix}$, namely 45, and $\mathbf v_1$ is its eigenvector: the input direction stretched most.`,
      }),
      match(r`$A=U\Sigma V^{\mathsf T}$. Match each piece with what it tells you.`, [
        [r`Number of non-zero $\sigma_i$`, 'The rank of A'],
        [r`$\sigma_1$`, 'The largest stretch ‖Ax‖/‖x‖'],
        [r`$\sigma_1/\sigma_n$`, 'The condition number'],
        [r`$\mathbf u_1,\dots,\mathbf u_r$`, 'An orthonormal basis of Col A'],
        [r`$\mathbf v_{r+1},\dots,\mathbf v_n$`, 'An orthonormal basis of Nul A'],
      ], 'The SVD exposes rank, size, sensitivity and all four fundamental subspaces at once.'),
    ],
  },
  {
    id: 'la-u8-8-4',
    title: 'How Many to Keep',
    intro: 'Truncate the SVD and keep most of the energy.',
    rounds: [
      planeDial({
        prompt: r`A matrix has singular values $9,5,3,2,1,1,0.5,0.5$. Choose the **smallest** rank $k$ whose truncated SVD keeps at least 90% of $\|A\|_F^2=\sum\sigma_i^2$.`,
        label: 'k', range: [1, 8], step: 1, start: 1,
        value: (k) => k, target: 3, tol: 0.5,
        readout: (k) => {
          const s = [81, 25, 9, 4, 1, 1, 0.25, 0.25];
          const kept = s.slice(0, k).reduce((a, b) => a + b, 0);
          return `kept: ${fmt((100 * kept) / 121.5, 1)}% of the energy, storage for k(m + n + 1) numbers`;
        },
        reveal: (k) => `k = ${k}. Cumulative energy: 66.7%, 87.2%, 94.7%, … so k = 3 is the smallest rank above 90%.`,
        draw: (k) => {
          const s = [81, 25, 9, 4, 1, 1, 0.25, 0.25];
          let acc = 0;
          const cum: [number, number][] = s.map((v, i) => [i + 1, (100 * (acc += v)) / 121.5]);
          return [cum, [[k, 0], [k, 100]]];
        },
        dots: () => [[1, 66.7], [2, 87.2], [3, 94.7]],
        x: [0.5, 8.5], y: [50, 102], xLabel: 'rank k', yLabel: '% energy kept', guides: [90],
        why: r`By Eckart–Young, $A_k$ is the best rank-$k$ approximation and keeps $\sum_{i\le k}\sigma_i^2$ of the total $\sum\sigma_i^2$.`,
      }),
      sort('Keep or discard when compressing an image with the SVD?', ['Keep (large σ)', 'Discard (small σ)'], [
        ['The overall light and dark layout', 0],
        ['Main edges and shapes', 0],
        ['Fine sensor noise', 1],
        ['Faint, random speckle', 1],
      ], 'Large singular values carry broad structure; small ones mostly carry fine detail and noise.'),
    ],
  },
  {
    id: 'la-u8-8-5',
    title: 'Find the Main Direction',
    intro: 'Principal component analysis by eye.',
    rounds: [
      planeDial({
        prompt: r`The points are centred data with covariance $\begin{bmatrix}1&0.8\\0.8&1\end{bmatrix}$. Turn the line to the direction of **greatest variance** (the first principal component).`,
        label: 'angle', unit: '°', range: [0, 180], step: 1, start: 135,
        value: (p) => 1 + 0.8 * sin2(p), target: 1.8, tol: 0.05,
        readout: (p) => `variance along the line = ${fmt(1 + 0.8 * sin2(p), 3)}`,
        reveal: (p) => `Angle ${p}°, variance ${fmt(1 + 0.8 * sin2(p), 3)}. PC1 is at 45° with variance λ₁ = 1.8 (90% of the total 2.0).`,
        draw: (p) => [lineThrough(unit(p)), lineThrough(unit(p + 90))],
        dots: () => CLOUD,
        why: r`The variance of the projections onto unit $\mathbf w$ is $\mathbf w^{\mathsf T}S\mathbf w$, maximised by the top eigenvector of $S$. Here $S$ has eigenvalues 1.8 and 0.2.`,
      }),
      order('Run PCA on a data table. Order the steps.', [
        'Centre each variable (subtract its mean)',
        'Standardise if the variables are in different units',
        'Compute the covariance matrix (or the SVD of the data matrix)',
        'Find its eigenvalues and eigenvectors, largest first',
        'Keep the first k components that explain enough variance',
        'Project the data onto them to get scores',
      ], 'Centring is essential; standardising matters when units differ.'),
    ],
  },
];

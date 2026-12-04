import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Numerical Analysis Units 5–7: numerical linear algebra, ODEs and optimisation algorithms. */
export const naC: NoteSpec[] = [
  {
    id: 'na-u5-5-1',
    title: 'Gaussian Elimination and Pivoting',
    core: r`**Gaussian elimination** solves $Ax=b$ by subtracting multiples of rows to make $A$ upper triangular, then **back substitution**. Recording the multipliers $\ell_{ij}=a_{ij}/a_{jj}$ gives the **LU factorisation** $A=LU$, with $L$ unit lower triangular.

**Example.** For $A=\begin{pmatrix}2&1\\4&5\end{pmatrix}$ the multiplier is $\ell_{21}=2$, and $u_{22}=5-2\cdot1=3$:
$$A=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}2&1\\0&3\end{pmatrix}.$$
The determinant is the product of the pivots, $2\cdot3=6$.

**Cost.** Factoring costs about $\tfrac23n^3$ flops; each later right-hand side costs only $2n^2$ (two triangular solves). So factor once and reuse $L$ and $U$.

**Pivoting.** A zero pivot stops elimination ($\begin{pmatrix}0&1\\1&1\end{pmatrix}$ cannot start), and a tiny pivot creates huge multipliers that swamp the other entries with round-off. For
$$\begin{pmatrix}\varepsilon&1\\1&1\end{pmatrix}x=\begin{pmatrix}1\\2\end{pmatrix},\quad\varepsilon=10^{-20},$$
elimination without pivoting computes $x_1=0$, although $x_1\approx1$. **Partial pivoting** swaps rows so that the largest entry in the column is the pivot, keeping every multiplier at most 1 in size. It gives $PA=LU$ and is backward stable in practice.

**Structure helps.** Symmetric positive definite matrices use the **Cholesky** factorisation $A=R^{\mathsf T}R$ at half the cost without pivoting; banded matrices cost $O(n)$ per band width.`,
    terms: [
      ['Gaussian elimination', 'Row reduction to upper-triangular form, followed by back substitution.'],
      ['LU factorisation', 'A = LU with L unit lower triangular (multipliers) and U upper triangular.'],
      ['Pivot', 'The diagonal entry used to eliminate below it.'],
      ['Partial pivoting', 'Swapping rows so the largest entry in the column becomes the pivot; PA = LU.'],
      ['Cholesky factorisation', 'A = RᵀR for symmetric positive definite A.'],
    ],
    math: [
      [r`PA=LU`, 'LU with partial pivoting.'],
      [r`\text{cost}\approx\tfrac23n^3\ \text{flops}`, 'Cost of the factorisation.'],
    ],
    example: {
      title: 'A 3 × 3 determinant',
      q: r`Find $\det\begin{pmatrix}2&1&1\\4&3&3\\8&7&9\end{pmatrix}$ by elimination.`,
      a: r`Subtract $2R_1$ and $4R_1$: rows $(0,1,1)$ and $(0,3,5)$. Subtract $3R_2$: $(0,0,2)$. Pivots $2,1,2$; determinant $4$.`,
    },
    pitfall: ['“Pivoting changes the solution.”', 'Swapping equations does not change x; it changes only the order of the arithmetic, and so the round-off.'],
    extension: ['Growth factor', 'Partial pivoting can in theory let entries grow by 2ⁿ⁻¹ (Wilkinson’s example), but such matrices almost never arise, which is why it is trusted in practice.'],
    checks: [
      { p: 'Eliminate in A = [[2, 1], [4, 5]]. What is the pivot u₂₂?', hint: 'The multiplier is 2.', num: 3, tol: 0, why: '5 − 2·1 = 3.' },
      { p: 'About how many million flops does LU of a 300 × 300 matrix take (2n³/3)?', hint: r`$\tfrac23\cdot2.7\times10^7$.`, num: 18, tol: 0.01, why: r`$\tfrac23\cdot300^3=1.8\times10^7$.` },
    ],
    qs: [
      nq('application', 'Solve [[2, 1], [4, 5]] x = (5, 13). What is x₁?', 2, 0.0001, r`Elimination: $13-2\cdot5=3=3x_2$, so $x_2=1$ and $x_1=(5-1)/2=2$.`, 'Solving systems'),
      nq('application', 'What is det [[2, 1, 1], [4, 3, 3], [8, 7, 9]], the product of the pivots?', 4, 0, '2 · 1 · 2.', 'Determinants'),
      nq('application', 'With partial pivoting, solve [[ε, 1], [1, 1]] x = (1, 2) for ε = 10⁻²⁰. What is x₁ (four decimals)?', 1, 0.0001, r`Exactly $x_1=1/(1-\varepsilon)\approx1$; pivoting computes it accurately.`, 'Pivoting'),
      mc('concept', 'Why does partial pivoting improve accuracy?', [
        ['It keeps all multipliers at most 1 in size, limiting round-off growth', 'Correct.'],
        ['It reduces the number of operations', 'The count is about the same.'],
        ['It changes the solution to a better one', 'The solution is the same.'],
        ['It makes the matrix symmetric', 'It does not.'],
      ], 'Small multipliers prevent large intermediate entries.', 'Pivoting'),
      mc('transfer', 'An engineer solves the same stiffness matrix with 1,000 different load vectors. What is the efficient approach?', [
        ['Factor A = LU once and do two triangular solves per load', 'Correct.'],
        ['Run full elimination 1,000 times', '1,000 × 2n³/3 flops.'],
        ['Compute A⁻¹ explicitly and multiply', 'Costlier and less accurate than reusing LU.'],
        ['Use Cramer’s rule', 'Exponentially expensive.'],
      ], 'Factor once, solve many times at 2n² each.', 'Reusing factorisations'),
      mc('interpretation', 'Doubling n makes an LU solve take about 8 times as long. What does that confirm?', [
        ['The O(n³) cost of elimination', 'Correct: 2³ = 8.'],
        ['An O(n²) cost', 'That would give 4.'],
        ['A slow computer', 'The ratio is about the algorithm.'],
        ['Pivoting doubles the cost', 'Pivoting adds O(n²).'],
      ], 'Cubic cost scales by 8 when n doubles.', 'Complexity'),
    ],
  },
  {
    id: 'na-u5-5-2',
    title: 'Iterative Methods',
    core: r`For large sparse systems, elimination fills in zeros and costs too much. **Iterative methods** improve a guess $x^{(k)}$ using only products with $A$.

**Splitting.** Write $A=D+L+U$ (diagonal, strictly lower, strictly upper).
- **Jacobi:** $x^{(k+1)}=D^{-1}\big(b-(L+U)x^{(k)}\big)$: every component from the old vector.
- **Gauss–Seidel:** $(D+L)x^{(k+1)}=b-Ux^{(k)}$: each component uses the newest values.

**Example.** For $\begin{pmatrix}4&1\\1&3\end{pmatrix}x=\begin{pmatrix}1\\2\end{pmatrix}$ from $x^{(0)}=0$: Jacobi gives $x^{(1)}=(0.25,\ 0.6667)$; Gauss–Seidel gives $x_1=0.25$, then $x_2=(2-0.25)/3=0.5833$.

**Convergence.** Each method is $x^{(k+1)}=Gx^{(k)}+c$, and it converges from every start if and only if the **spectral radius** $\rho(G)<1$; the error shrinks by about $\rho(G)$ per step. Strict **diagonal dominance** of $A$ guarantees convergence of both. Here $G_J=\begin{pmatrix}0&-1/4\\-1/3&0\end{pmatrix}$ has $\rho=\sqrt{1/12}\approx0.289$, and for this kind of matrix Gauss–Seidel’s radius is the square, $1/12\approx0.083$: twice as fast.

**Beyond.** Successive over-relaxation (SOR) weights the Gauss–Seidel update; Krylov methods such as **conjugate gradients** (for symmetric positive definite $A$) and GMRES converge much faster, especially with a good **preconditioner**.`,
    terms: [
      ['Iterative method', 'A method that improves an approximate solution step by step.'],
      ['Jacobi iteration', 'Update every component from the previous iterate.'],
      ['Gauss–Seidel iteration', 'Update components in turn, using new values at once.'],
      ['Spectral radius', 'ρ(G) = max |λ| over eigenvalues of G; convergence iff ρ < 1.'],
      ['Diagonal dominance', '|a_ii| > Σ_{j≠i} |a_ij| in every row; sufficient for Jacobi and Gauss–Seidel.'],
    ],
    math: [
      [r`x^{(k+1)}=D^{-1}\big(b-(L+U)x^{(k)}\big)`, 'Jacobi.'],
      [r`\|e^{(k)}\|\approx\rho(G)^k\|e^{(0)}\|`, 'Error decay.'],
    ],
    example: {
      title: 'How many steps?',
      q: r`An iteration has $\rho(G)=0.5$. How many steps reduce the error by $10^{-6}$?`,
      a: r`$0.5^k\le10^{-6}$ needs $k\ge6/\log_{10}2=19.9$: 20 steps.`,
    },
    pitfall: ['“Diagonal dominance is necessary for convergence.”', 'It is sufficient, not necessary: many systems without it still have ρ(G) < 1.'],
    extension: ['Multigrid', 'Jacobi and Gauss–Seidel remove high-frequency error fast but low-frequency error slowly; multigrid fixes the slow part on coarser grids, reaching O(n) total cost.'],
    checks: [
      { p: 'Jacobi on [[4, 1], [1, 3]] x = (1, 2) from 0. What is the first component of x⁽¹⁾?', hint: '1/4.', num: 0.25, tol: 0.0001, why: r`$x_1=(1-0)/4$.` },
      { p: 'Gauss–Seidel on the same system from 0. What is the second component of x⁽¹⁾?', hint: 'Use x₁ = 0.25.', num: 0.5833, tol: 0.0001, why: r`$(2-0.25)/3=0.5833$.` },
    ],
    qs: [
      nq('application', 'What is the spectral radius of the Jacobi matrix for [[4, 1], [1, 3]]?', 0.2887, 0.0005, r`$\sqrt{\tfrac14\cdot\tfrac13}=0.2887$.`, 'Spectral radius'),
      nq('application', 'What is the spectral radius of the Gauss–Seidel matrix for [[4, 1], [1, 3]]?', 0.0833, 0.0005, r`$1/12$.`, 'Spectral radius'),
      nq('application', 'An iteration has spectral radius 0.5. How many steps reduce the error by a factor 10⁻⁶?', 20, 0, r`$0.5^{20}<10^{-6}<0.5^{19}$.`, 'Iteration counts'),
      mc('concept', 'What decides whether a stationary iteration x ← Gx + c converges from every start?', [
        ['Whether the spectral radius of G is below 1', 'Correct.'],
        ['Whether A is symmetric', 'Not the criterion.'],
        ['Whether the starting guess is good', 'Convergence from every start is about G.'],
        ['Whether A is invertible', 'Necessary but not sufficient.'],
      ], 'The error obeys e⁽ᵏ⁾ = Gᵏ e⁽⁰⁾.', 'Convergence'),
      mc('transfer', 'A heat-flow simulation leads to a sparse system with a million unknowns. Why prefer an iterative method?', [
        ['It needs only sparse matrix–vector products and little memory', 'Correct.'],
        ['It is always more accurate', 'Accuracy depends on how long it runs.'],
        ['Elimination cannot solve sparse systems', 'It can, but fill-in costs memory and time.'],
        ['It needs no matrix', 'It needs products with A.'],
      ], 'Sparse products cost O(nonzeros).', 'Choosing methods'),
      mc('interpretation', 'A Jacobi run stalls with residual reductions of 0.999 per step. What does that say?', [
        ['ρ(G) ≈ 0.999: convergence is very slow and a better method or preconditioner is needed', 'Correct.'],
        ['It has converged', 'The residual is still shrinking slowly.'],
        ['It diverges', 'The residual shrinks.'],
        ['The system has no solution', 'Slow convergence says nothing of that.'],
      ], 'About 2,300 steps per factor of 10.', 'Diagnosing'),
    ],
  },
  {
    id: 'na-u5-5-3',
    title: 'Eigenvalue Algorithms',
    core: r`Eigenvalues are roots of the characteristic polynomial, but computing them that way is badly conditioned. Instead they are found by iteration.

**Power iteration.** Repeat $v\leftarrow Av/\|Av\|$. If $|\lambda_1|>|\lambda_2|\ge\dots$, then $v$ turns towards the dominant eigenvector, with error shrinking like $|\lambda_2/\lambda_1|^k$. The **Rayleigh quotient**
$$r(v)=\frac{v^{\mathsf T}Av}{v^{\mathsf T}v}$$
estimates $\lambda_1$.

**Example.** $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ has eigenvalues 3 and 1. From $(1,0)$: $Av=(2,1)$ with $r=14/5=2.8$; then $(5,4)$ with $r=122/41=2.9756$. The ratio $|\lambda_2/\lambda_1|=\tfrac13$ sets the speed.

**Inverse iteration with a shift.** Power iteration on $(A-\sigma I)^{-1}$ converges to the eigenvalue **closest to** $\sigma$, at rate $|\lambda-\sigma|/|\lambda'-\sigma|$ (with $\lambda'$ the next closest). With $\sigma=0.9$ above, the rate is $0.1/2.1\approx0.048$. Each step solves a linear system, so factor $A-\sigma I$ once. Updating $\sigma$ to the Rayleigh quotient each step (**Rayleigh quotient iteration**) converges cubically for symmetric matrices.

**The QR algorithm.** To get all eigenvalues, factor $A_k=Q_kR_k$ and set $A_{k+1}=R_kQ_k$, a similar matrix. With shifts and a preliminary reduction to Hessenberg form, $A_k$ becomes (block) triangular, revealing the eigenvalues. This is what library routines do.`,
    terms: [
      ['Power iteration', 'Repeated multiplication by A, normalised, converging to the dominant eigenvector.'],
      ['Rayleigh quotient', 'vᵀAv / vᵀv, an eigenvalue estimate.'],
      ['Inverse iteration', 'Power iteration with (A − σI)⁻¹, converging to the eigenvalue nearest σ.'],
      ['Shift', 'The number σ subtracted from A to target an eigenvalue.'],
      ['QR algorithm', 'Repeated QR factorisation and reverse multiplication, converging to triangular form.'],
    ],
    math: [
      [r`\text{error}\sim\left|\frac{\lambda_2}{\lambda_1}\right|^k`, 'Rate of power iteration.'],
      [r`\text{rate}=\frac{|\lambda-\sigma|}{|\lambda'-\sigma|}`, 'Rate of shifted inverse iteration.'],
    ],
    example: {
      title: 'A non-symmetric matrix',
      q: r`$A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. What are its eigenvalues, and how fast does power iteration converge?`,
      a: r`$\lambda^2-7\lambda+10=0$ gives 5 and 2. The error shrinks by about $2/5=0.4$ per step.`,
    },
    pitfall: ['“Compute eigenvalues as roots of det(A − λI).”', 'Polynomial roots can be extremely sensitive to the coefficients; iterative methods on the matrix are stable.'],
    extension: ['PageRank', 'Google’s PageRank vector is the dominant eigenvector of a huge web-link matrix, computed by power iteration.'],
    checks: [
      { p: 'Power iteration on [[2, 1], [1, 2]] from (1, 0): what is the Rayleigh quotient of Av = (2, 1)?', hint: r`$(2,1)\cdot A(2,1)/5$.`, num: 2.8, tol: 0.0001, why: r`$A(2,1)=(5,4)$; $(10+4)/5=2.8$.` },
      { p: 'At what rate |λ₂/λ₁| does power iteration converge for this matrix?', hint: 'Eigenvalues 3 and 1.', num: 0.3333, tol: 0.0001, why: '1/3.' },
    ],
    qs: [
      nq('application', 'Next step: the Rayleigh quotient of (5, 4) for [[2, 1], [1, 2]]?', 2.9756, 0.0001, r`$A(5,4)=(14,13)$; $(70+52)/41=2.9756$.`, 'Rayleigh quotient'),
      nq('application', 'Inverse iteration with shift σ = 0.9 on [[2, 1], [1, 2]]. What is the convergence rate?', 0.0476, 0.0005, r`$|1-0.9|/|3-0.9|=0.1/2.1$.`, 'Shifted inverse iteration'),
      nq('application', 'Power iteration on [[4, 1], [2, 3]]. What is the rate |λ₂/λ₁|?', 0.4, 0.0001, 'Eigenvalues 5 and 2.', 'Power iteration'),
      mc('concept', 'Why does power iteration find the dominant eigenvector?', [
        ['Each multiplication scales each eigencomponent by its eigenvalue, so the largest one wins', 'Correct.'],
        ['Because A is symmetric', 'It works for diagonalisable A with a dominant eigenvalue.'],
        ['Because the start is an eigenvector', 'Any start with a component along it works.'],
        ['It finds the smallest eigenvalue', 'That is inverse iteration.'],
      ], 'Aᵏv = Σ c_i λ_iᵏ x_i is dominated by λ₁ᵏ.', 'Power iteration'),
      mc('transfer', 'A structural engineer needs the vibration mode closest to 50 Hz in a model with thousands of modes. What should be used?', [
        ['Shifted inverse iteration with σ near the matching eigenvalue', 'Correct.'],
        ['Plain power iteration', 'It finds the largest eigenvalue.'],
        ['The characteristic polynomial', 'Unstable and costly.'],
        ['Jacobi iteration for linear systems', 'It solves Ax = b, not eigenproblems.'],
      ], 'Shifts target an eigenvalue anywhere in the spectrum.', 'Choosing methods'),
      mc('interpretation', 'Power iteration’s Rayleigh quotients creep 4.90, 4.95, 4.975, … What does the halving gap suggest?', [
        ['The eigenvalue error halves each step: linear convergence with ratio about ½', 'Correct.'],
        ['The dominant eigenvalue is 4.975', 'It is approaching about 5.'],
        ['The method has stalled', 'It is converging steadily.'],
        ['There is no dominant eigenvalue', 'Then it would not settle.'],
      ], 'The ratio of successive errors is |λ₂/λ₁| in general and its square for symmetric A.', 'Reading convergence'),
    ],
  },
  {
    id: 'na-u6-6-1',
    title: 'Euler’s Method',
    core: r`For the initial-value problem $y'=f(t,y)$, $y(t_0)=y_0$, **Euler’s method** follows the tangent line for a step $h$:
$$y_{n+1}=y_n+h\,f(t_n,y_n),\qquad t_{n+1}=t_n+h.$$

**Example.** For $y'=y$, $y(0)=1$, each step multiplies by $1+h$. With $h=0.5$, two steps give $y(1)\approx1.5^2=2.25$ against $e=2.71828$: an error of $0.468$. With $h=0.1$, $1.1^{10}=2.5937$.

**Errors.** The **local truncation error**, the error made in one step from exact data, is $\tfrac{h^2}{2}y''(\xi)=O(h^2)$. Over $(T-t_0)/h$ steps these accumulate to a **global error** $O(h)$: Euler is **first order**, and halving $h$ roughly halves the error at a fixed time.

**Stability.** For the test equation $y'=\lambda y$ with $\lambda<0$, Euler gives $y_{n+1}=(1+h\lambda)y_n$. The numerical solution decays only if $|1+h\lambda|\le1$, that is $h\le2/|\lambda|$. For $y'=-10y$ that means $h\le0.2$; larger steps make the numerical solution oscillate and grow although the true one decays.

**Systems.** The same formula applies to vector equations $\mathbf y'=\mathbf f(t,\mathbf y)$, and a higher-order equation becomes a first-order system: $y''=-y$ is $(y,v)'=(v,-y)$.

Euler’s method is rarely used for accuracy, but it is the template for every other method and the base of implicit methods for stiff problems.`,
    terms: [
      ['Initial-value problem', 'An ODE y′ = f(t, y) with a given starting value y(t₀).'],
      ['Euler’s method', 'y_{n+1} = y_n + h f(t_n, y_n).'],
      ['Local truncation error', 'The error committed in one step from exact data; O(h²) for Euler.'],
      ['Global error', 'The accumulated error at a fixed time; O(h) for Euler.'],
      ['Absolute stability', 'For y′ = λy, the requirement |1 + hλ| ≤ 1 for Euler.'],
    ],
    math: [
      [r`y_{n+1}=y_n+hf(t_n,y_n)`, 'Euler’s method.'],
      [r`|1+h\lambda|\le1`, 'Stability for y′ = λy.'],
    ],
    example: {
      title: 'A non-autonomous equation',
      q: r`Use Euler with $h=0.1$ on $y'=t+y$, $y(0)=1$ to estimate $y(0.2)$.`,
      a: r`$y_1=1+0.1(0+1)=1.1$; $y_2=1.1+0.1(0.1+1.1)=1.22$. (The exact value is $2e^{0.2}-1.2=1.2428$.)`,
    },
    pitfall: ['“Euler’s error per step is O(h), so the total is O(h²).”', 'It is the other way round: local error O(h²) per step, accumulated over about 1/h steps, gives global error O(h).'],
    extension: ['Symplectic Euler', 'Updating velocity first and then position with the new velocity keeps planetary orbits from spiralling outward, unlike plain Euler.'],
    checks: [
      { p: 'Euler with h = 0.5 on y′ = y, y(0) = 1. What is the estimate of y(1)?', hint: 'Two steps, each × 1.5.', num: 2.25, tol: 0.0001, why: r`$1.5^2=2.25$.` },
      { p: 'What is the global error e − 2.25?', hint: 'e = 2.71828.', num: 0.4683, tol: 0.0001, why: r`$2.71828-2.25=0.4683$.` },
    ],
    qs: [
      nq('application', 'Euler with h = 0.1 on y′ = −2y, y(0) = 1. What is the estimate of y(0.3)?', 0.512, 0.0001, r`$0.8^3=0.512$.`, 'Euler steps'),
      nq('application', 'Euler with h = 0.1 on y′ = t + y, y(0) = 1. What is the estimate of y(0.2)?', 1.22, 0.0001, r`$1.1$, then $1.1+0.1\cdot1.2$.`, 'Euler steps'),
      nq('application', 'Euler with h = 0.1 on y′ = y, y(0) = 1. What is the estimate of y(1)?', 2.5937, 0.0001, r`$1.1^{10}=2.5937$.`, 'Global error'),
      mc('concept', 'Why is Euler’s global error O(h) when each step’s error is O(h²)?', [
        ['About 1/h steps each add an O(h²) error', 'Correct.'],
        ['Round-off dominates', 'This is truncation error.'],
        ['The first step is O(h)', 'Each step is O(h²).'],
        ['It is O(h²) globally', 'It is first order.'],
      ], 'Summing local errors over (T − t₀)/h steps loses one power of h.', 'Order'),
      mc('transfer', 'A game engine steps a falling object with Euler at 60 frames per second. Doubling the frame rate does what to the position error after one second?', [
        ['Roughly halves it', 'Correct: first order.'],
        ['Quarters it', 'That would be second order.'],
        ['Leaves it unchanged', 'The error depends on h.'],
        ['Doubles it', 'Smaller steps reduce error.'],
      ], 'Global error ∝ h for Euler.', 'Applications'),
      mc('interpretation', 'Euler on y′ = −10y with h = 0.3 gives values 1, −2, 4, −8. What is happening?', [
        ['The step violates |1 + hλ| ≤ 1, so the method is unstable', 'Correct: 1 − 3 = −2.'],
        ['The true solution oscillates', 'It decays monotonically.'],
        ['Round-off error', 'This is exact arithmetic behaviour.'],
        ['The equation is wrong', 'The method is the problem.'],
      ], 'Each step multiplies by 1 + hλ = −2.', 'Stability'),
    ],
  },
  {
    id: 'na-u6-6-2',
    title: 'Runge–Kutta Methods',
    core: r`**Runge–Kutta methods** sample the slope at several points inside a step and combine them, gaining order without derivatives of $f$.

**Second order.** Heun’s method (improved Euler) averages the slopes at both ends:
$$k_1=f(t_n,y_n),\quad k_2=f(t_n+h,\ y_n+hk_1),\quad y_{n+1}=y_n+\tfrac h2(k_1+k_2).$$
The midpoint method uses $k_2=f(t_n+\tfrac h2,\ y_n+\tfrac h2k_1)$ and $y_{n+1}=y_n+hk_2$. Both are second order.

**The classical RK4.**
$$\begin{aligned}k_1&=f(t_n,y_n),&k_2&=f(t_n+\tfrac h2,y_n+\tfrac h2k_1),\\k_3&=f(t_n+\tfrac h2,y_n+\tfrac h2k_2),&k_4&=f(t_n+h,y_n+hk_3),\end{aligned}$$
$$y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4).$$
It is fourth order: halving $h$ cuts the global error about 16-fold.

**Example.** For $y'=y$, one RK4 step multiplies by $1+h+\tfrac{h^2}2+\tfrac{h^3}6+\tfrac{h^4}{24}$, the Taylor polynomial of $e^h$. One step with $h=1$ gives $2.70833$; two steps with $h=0.5$ give $2.71735$, against $e=2.71828$. Heun with $h=0.5$ gives $1.625$ for $y(0.5)$.

**Cost and order.** An $s$-stage method uses $s$ evaluations per step. Up to order 4 one needs only $s=p$ stages; order 5 needs 6 stages. RK4’s balance of cost and accuracy made it the default for decades.`,
    terms: [
      ['Runge–Kutta method', 'A one-step method combining several slope evaluations within each step.'],
      ['Stage', 'One evaluation of f inside a step.'],
      ['Heun’s method', 'Second-order RK averaging the slopes at both ends.'],
      ['Midpoint method', 'Second-order RK using the slope at the half step.'],
      ['RK4', 'The classical four-stage, fourth-order Runge–Kutta method.'],
    ],
    math: [
      [r`y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4)`, 'Classical RK4.'],
      [r`R(z)=1+z+\tfrac{z^2}{2}+\tfrac{z^3}{6}+\tfrac{z^4}{24}`, 'RK4 on y′ = λy, with z = hλ.'],
    ],
    example: {
      title: 'Heun by hand',
      q: r`One step of Heun’s method on $y'=y$, $y(0)=1$, with $h=0.5$.`,
      a: r`$k_1=1$, $k_2=f(1.5)=1.5$, so $y_1=1+0.25(1+1.5)=1.625$; the exact $e^{0.5}=1.6487$.`,
    },
    pitfall: ['“Fourth order means the error after one step is h⁴.”', 'The local error is O(h⁵) and the global error O(h⁴); constants matter too.'],
    extension: ['Butcher tableaux', 'Every Runge–Kutta method is a table of coefficients; John Butcher’s theory of rooted trees gives the order conditions any table must satisfy.'],
    checks: [
      { p: 'One Heun step on y′ = y, y(0) = 1, h = 0.5?', hint: 'k₁ = 1, k₂ = 1.5.', num: 1.625, tol: 0.0001, why: r`$1+0.25\cdot2.5$.` },
      { p: 'One RK4 step on y′ = y, y(0) = 1, h = 1?', hint: '1 + 1 + ½ + 1/6 + 1/24.', num: 2.70833, tol: 0.0001, why: r`$65/24=2.70833$.` },
    ],
    qs: [
      nq('application', 'One midpoint-method step on y′ = −2y, y(0) = 1, h = 0.1?', 0.82, 0.0001, r`$k_2=-2(1-0.1)=-1.8$; $1-0.18=0.82$.`, 'Midpoint method'),
      nq('application', 'RK4 is fourth order. By what factor does its global error shrink when h is halved?', 16, 0, r`$2^4$.`, 'Order'),
      nq('application', 'Two RK4 steps of h = 0.5 on y′ = y, y(0) = 1. What is the estimate of y(1)?', 2.71735, 0.0001, r`$(1.6484375)^2=2.71735$.`, 'RK4 steps'),
      mc('concept', 'How do Runge–Kutta methods reach high order without derivatives of f?', [
        ['By combining slope samples inside the step so the Taylor series matches to high order', 'Correct.'],
        ['By using previous steps', 'That is multistep methods.'],
        ['By solving an equation each step', 'That is implicit methods.'],
        ['By using smaller steps', 'Order is about how error scales with h.'],
      ], 'The weights cancel error terms up to h^p.', 'Runge–Kutta idea'),
      mc('transfer', 'A simulation needs error below 10⁻⁸ over a long time with smooth dynamics. Euler would need 10⁸ steps. Why is RK4 attractive?', [
        ['Its error scales as h⁴, so far fewer steps reach the same accuracy despite 4 evaluations each', 'Correct.'],
        ['It is unconditionally stable', 'It is explicit with a bounded stability region.'],
        ['It uses only one evaluation', 'It uses four.'],
        ['It has no truncation error', 'It does.'],
      ], 'High order pays off at tight tolerances.', 'Choosing methods'),
      mc('interpretation', 'A solver’s errors at t = 1 are 3.2 × 10⁻⁵, 2.0 × 10⁻⁶, 1.25 × 10⁻⁷ as h halves twice. What order is it?', [
        ['4', 'Correct: 16-fold drops.'],
        ['2', 'That gives 4-fold drops.'],
        ['1', '2-fold.'],
        ['16', 'The factor is 2⁴; the order is 4.'],
      ], 'log₂(ratio) is the order.', 'Empirical order'),
    ],
  },
  {
    id: 'na-u6-6-3',
    title: 'Stiffness',
    core: r`A problem is **stiff** when it contains components that decay much faster than the solution you care about. Explicit methods must then take tiny steps for **stability**, even where the solution is smooth and accuracy would allow large ones.

**Example.** $y'=-50(y-\cos t)$ quickly settles onto a slow curve near $\cos t$. Explicit Euler multiplies the fast component by $1-50h$ each step, so it is stable only for $h\le2/50=0.04$. With $h=0.05$ the factor is $-1.5$, and after 20 steps the error has grown by $1.5^{20}\approx3300$.

**Stability regions.** Applying a method to $y'=\lambda y$ gives $y_{n+1}=R(h\lambda)y_n$. The method is stable where $|R(z)|\le1$.
- Explicit Euler: $R=1+z$, a disc of radius 1 centred at $-1$.
- RK4: $R=1+z+\dots+z^4/24$; on the negative real axis it is stable for $z\ge-2.785$.
- Implicit (backward) Euler: $y_{n+1}=y_n+hf(t_{n+1},y_{n+1})$, $R=1/(1-z)$, stable for **every** $z$ with negative real part: **A-stable**.
- Trapezoidal rule (Crank–Nicolson): $R=\frac{1+z/2}{1-z/2}$, also A-stable.

**The price.** Implicit methods solve an equation each step (Newton’s method for nonlinear $f$, a linear solve for systems), but they can step at the scale of the slow dynamics. For $y'=-50y$, implicit Euler with $h=0.1$ gives $y_1=1/6$, decaying as it should, while explicit Euler gives $1-5=-4$.

**Stiffness ratio.** For a linear system, the ratio of the largest to smallest decay rates (e.g. eigenvalues $-1$ and $-1000$ give 1000) measures stiffness.`,
    terms: [
      ['Stiff problem', 'One where stability, not accuracy, forces explicit methods to use tiny steps.'],
      ['Stability function', 'R(z) with y_{n+1} = R(hλ) y_n on the test equation.'],
      ['Stability region', 'The set of z = hλ with |R(z)| ≤ 1.'],
      ['Implicit Euler', 'y_{n+1} = y_n + h f(t_{n+1}, y_{n+1}); R = 1/(1 − z).'],
      ['A-stable', 'Stable for every z in the left half-plane.'],
    ],
    math: [
      [r`h\le\frac{2}{|\lambda|}`, 'Explicit Euler on y′ = λy, λ < 0.'],
      [r`y_{n+1}=\frac{y_n}{1-h\lambda}`, 'Implicit Euler on y′ = λy.'],
    ],
    example: {
      title: 'Two Euler methods',
      q: r`One step of each Euler method on $y'=-50y$, $y(0)=1$, $h=0.1$.`,
      a: r`Explicit: $1+0.1(-50)=-4$, wrong in sign and size. Implicit: $1/(1+5)=0.1667$, decaying like $e^{-5}$ (though not accurately).`,
    },
    pitfall: ['“Stiff means the solution changes rapidly.”', 'Stiff problems are hard exactly where the solution is smooth: the fast components have died out but still limit an explicit method’s step.'],
    extension: ['BDF methods', 'Backward differentiation formulas (used in solvers such as ode15s and CVODE) are the workhorses for stiff chemistry and circuit problems.'],
    checks: [
      { p: 'What is the largest stable step for explicit Euler on y′ = −50y?', hint: r`$2/|\lambda|$.`, num: 0.04, tol: 0.0001, why: '2/50.' },
      { p: 'Implicit Euler on y′ = −50y, y(0) = 1, h = 0.1. What is y₁?', hint: r`$1/(1+50h)$.`, num: 0.16667, tol: 0.0001, why: '1/6.' },
    ],
    qs: [
      nq('application', 'Explicit Euler on y′ = −50y, y(0) = 1, h = 0.1. What is y₁?', -4, 0.0001, r`$1-5=-4$.`, 'Instability'),
      nq('application', 'RK4 is stable on the negative real axis for hλ ≥ −2.785. What is the largest stable h for λ = −100?', 0.02785, 0.0001, r`$2.785/100$.`, 'Stability regions'),
      nq('application', 'A linear system has decay rates (eigenvalues) −1 and −1000. What is its stiffness ratio?', 1000, 0, '1000/1.', 'Stiffness ratio'),
      mc('concept', 'Why do implicit methods suit stiff problems?', [
        ['Their stability regions include the whole left half-plane, so the step is limited only by accuracy', 'Correct.'],
        ['They need fewer function evaluations', 'They need equation solves.'],
        ['They are higher order', 'Implicit Euler is first order.'],
        ['They avoid round-off', 'Not the reason.'],
      ], 'A-stability removes the stability limit on h.', 'Implicit methods'),
      mc('transfer', 'A chemical reaction network has rates from 10⁻² to 10⁶ per second and must be simulated for an hour. Which solver?', [
        ['An implicit stiff solver (BDF or implicit Runge–Kutta)', 'Correct.'],
        ['Explicit RK4', 'Would need steps near 10⁻⁶ s for stability.'],
        ['Explicit Euler with h = 1 s', 'Violently unstable.'],
        ['Bisection', 'Not an ODE solver.'],
      ], 'Rates spanning 10⁸ make the system stiff.', 'Choosing solvers'),
      mc('interpretation', 'An explicit solver takes millions of tiny steps while the computed solution is nearly constant. What is the likely cause?', [
        ['Stiffness: stability, not accuracy, is limiting the step', 'Correct.'],
        ['The tolerance is too loose', 'Loosening it would not help.'],
        ['The solution is oscillating', 'It is nearly constant.'],
        ['A bug in f', 'This is the classic sign of stiffness.'],
      ], 'Switch to an implicit method.', 'Diagnosing stiffness'),
    ],
  },
  {
    id: 'na-u6-6-4',
    title: 'Adaptive Step Size',
    core: r`A fixed step wastes effort where the solution is smooth and loses accuracy where it changes quickly. **Adaptive** solvers estimate the local error each step and adjust $h$.

**Estimating the error.** Take the step with two methods of orders $p$ and $p+1$ that share most of their stages (an **embedded pair**). Their difference estimates the local error of the lower-order one. Example: Euler ($p=1$) and Heun ($p=2$) on $y'=y$ from $y=1$ with $h=0.5$ give $1.5$ and $1.625$, so the estimate is $0.125$; in general here it is $h^2/2$.

**Choosing the next step.** The local error of an order-$p$ method scales like $h^{p+1}$, so to hit a tolerance $\tau$,
$$h_{\text{new}}=h\left(\frac{\tau}{\text{err}}\right)^{1/(p+1)},$$
usually multiplied by a safety factor such as $0.9$. With $\text{err}=0.125$, $\tau=0.01$, $p=1$: $h_{\text{new}}=0.5\sqrt{0.08}=0.1414$ (or $0.1273$ with the safety factor). If $\text{err}>\tau$, the step is **rejected** and retried with the smaller $h$.

**In practice.** The Dormand–Prince 5(4) pair (MATLAB’s ode45, SciPy’s RK45) uses 6 stages per step plus one reused, and continues with the fifth-order value (**local extrapolation**). For a fourth-order error estimate, $\tau/\text{err}=10^{-2}$ gives a factor $(10^{-2})^{1/5}=0.398$.

**Result.** The steps shrink automatically near sharp features and grow in quiet stretches; the user supplies a tolerance rather than a step.`,
    terms: [
      ['Adaptive step size', 'Changing h during the solve to meet an error tolerance.'],
      ['Embedded pair', 'Two RK methods of adjacent orders sharing stages, used to estimate the error.'],
      ['Local error estimate', 'The difference between the two methods’ results for the same step.'],
      ['Step rejection', 'Discarding a step whose error estimate exceeds the tolerance.'],
      ['Safety factor', 'A factor below 1 applied to the new step to reduce rejections.'],
    ],
    math: [
      [r`h_{\text{new}}=0.9\,h\left(\frac{\tau}{\text{err}}\right)^{1/(p+1)}`, 'Step-size update.'],
      [r`\text{err}\approx|y^{[p+1]}_{n+1}-y^{[p]}_{n+1}|`, 'Embedded error estimate.'],
    ],
    example: {
      title: 'A fifth-order controller',
      q: r`A pair with error estimate of order 4 ($p=4$) reports $\text{err}=10^{-6}$ with $h=0.1$ and $\tau=10^{-8}$. What is the next $h$ (no safety factor)?`,
      a: r`$0.1\cdot(10^{-2})^{1/5}=0.1\cdot0.398=0.0398$, and the step is rejected and retried.`,
    },
    pitfall: ['“The tolerance bounds the global error.”', 'Adaptive codes control the local error per step; the global error can be larger, especially over long times or for unstable problems.'],
    extension: ['Dense output', 'Modern pairs also give a polynomial interpolant inside each step, so output at any time costs nothing extra and events (like a ball hitting the floor) can be located.'],
    checks: [
      { p: 'Euler and Heun on y′ = y, y(0) = 1, h = 0.5. What is the error estimate |Heun − Euler|?', hint: '1.625 − 1.5.', num: 0.125, tol: 0.0001, why: r`$h^2/2=0.125$.` },
      { p: 'With err = 0.125, τ = 0.01 and p = 1, what is h_new = 0.5(τ/err)^(1/2) (no safety factor)?', hint: r`$0.5\sqrt{0.08}$.`, num: 0.1414, tol: 0.0001, why: r`$0.5\cdot0.28284=0.14142$.` },
    ],
    qs: [
      nq('application', 'The same update with a safety factor 0.9. What is h_new?', 0.1273, 0.0001, r`$0.9\cdot0.14142=0.12728$.`, 'Safety factor'),
      nq('application', 'An order-4 error estimate gives err = 10⁻⁶ at h = 0.1 with τ = 10⁻⁸. What is h_new = h(τ/err)^(1/5)?', 0.0398, 0.0001, r`$0.1\cdot0.3981$.`, 'Step control'),
      nq('application', 'For Euler (local error ∝ h²) the estimate is 4 times the tolerance. By what factor (τ/err)^(1/2) should h be multiplied?', 0.5, 0.0001, r`$(1/4)^{1/2}=0.5$.`, 'Step control'),
      mc('concept', 'How does an embedded pair estimate the error without knowing the true solution?', [
        ['The higher-order result is far more accurate, so the difference approximates the lower-order error', 'Correct.'],
        ['By solving the ODE exactly', 'Not possible in general.'],
        ['By halving the step and comparing', 'That is step doubling, another approach.'],
        ['By checking conservation of energy', 'Not general.'],
      ], 'The two results differ by about the lower-order error.', 'Error estimation'),
      mc('transfer', 'A spacecraft trajectory includes a close planetary flyby lasting hours within a year-long cruise. Why use an adaptive solver?', [
        ['It takes small steps near the planet and large ones in cruise automatically', 'Correct.'],
        ['It is always more accurate than RK4', 'Accuracy depends on the tolerance.'],
        ['Fixed steps cannot integrate orbits', 'They can, wastefully.'],
        ['It removes round-off', 'No.'],
      ], 'Step sizes follow the dynamics.', 'Applications'),
      mc('interpretation', 'An adaptive solver’s step size falls to 10⁻¹² near t = 2 and it stops with a warning. What does that suggest?', [
        ['The solution probably blows up (a singularity) near t = 2', 'Correct.'],
        ['The tolerance is too large', 'A smaller tolerance would make it worse.'],
        ['The problem is linear', 'Linear problems do not blow up in finite time.'],
        ['The solver is converging', 'It is stuck.'],
      ], 'Collapsing steps signal a singularity or an extremely stiff region.', 'Diagnosing'),
    ],
  },
  {
    id: 'na-u7-7-1',
    title: 'Gradient Descent',
    core: r`To minimise a differentiable $f:\mathbb R^n\to\mathbb R$, move against the gradient, the direction of steepest descent:
$$x_{k+1}=x_k-\alpha\nabla f(x_k),$$
with **step size** (learning rate) $\alpha>0$.

**A quadratic model.** For $f(x)=\tfrac12x^{\mathsf T}Ax$ with $A$ symmetric positive definite, $\nabla f=Ax$ and
$$x_{k+1}=(I-\alpha A)x_k.$$
Each eigencomponent is multiplied by $1-\alpha\lambda_i$, so:
- it converges if and only if $0<\alpha<2/\lambda_{\max}$;
- the best fixed step is $\alpha^*=\frac{2}{\lambda_{\min}+\lambda_{\max}}$, giving the rate
$$\frac{\lambda_{\max}-\lambda_{\min}}{\lambda_{\max}+\lambda_{\min}}=\frac{\kappa-1}{\kappa+1},\qquad\kappa=\frac{\lambda_{\max}}{\lambda_{\min}}.$$

**Example.** $f=\tfrac12(x^2+10y^2)$ has $\lambda=1,10$ and $\kappa=10$. From $(1,1)$ with $\alpha=0.1$: $x\to0.9$, $y\to1-0.1\cdot10=0$. The step must be below $0.2$; the best fixed step is $2/11=0.1818$ with rate $9/11=0.818$.

**Zig-zag.** When $\kappa$ is large the level sets are long narrow ellipses, the gradient points across the valley rather than along it, and the iterates zig-zag slowly. Scaling the variables, momentum, or Newton-type methods fix this.

**Gradients in practice** come from formulas, automatic differentiation or finite differences; each step needs only the gradient, which makes gradient descent the basis of large-scale machine learning.`,
    terms: [
      ['Gradient descent', 'x_{k+1} = x_k − α∇f(x_k).'],
      ['Step size (learning rate)', 'The multiplier α of the negative gradient.'],
      ['Steepest descent direction', '−∇f, the direction of fastest local decrease.'],
      ['Condition number κ', 'λ_max/λ_min of the Hessian; large κ means slow convergence.'],
      ['Zig-zagging', 'Oscillation across a narrow valley when κ is large.'],
    ],
    math: [
      [r`0<\alpha<\frac{2}{\lambda_{\max}}`, 'Convergence on a quadratic.'],
      [r`\text{rate}=\frac{\kappa-1}{\kappa+1}`, 'With the best fixed step.'],
    ],
    example: {
      title: 'One dimension',
      q: r`Gradient descent on $f(x)=(x-3)^2$ with $\alpha=0.25$ from $x_0=0$. Find $x_2$.`,
      a: r`$f'=2(x-3)$. $x_1=0-0.25(-6)=1.5$; $x_2=1.5-0.25(-3)=2.25$. Each step halves the distance to 3.`,
    },
    pitfall: ['“A larger step size always converges faster.”', 'Beyond 2/λ_max the iterates grow; even below it, too large a step makes the stiff direction oscillate.'],
    extension: ['Momentum and acceleration', 'Heavy-ball momentum and Nesterov’s acceleration improve the rate to about (√κ − 1)/(√κ + 1), a big gain when κ is large.'],
    checks: [
      { p: 'f = ½(x² + 10y²), from (1, 1) with α = 0.1. What is x after one step?', hint: r`$x-\alpha x$.`, num: 0.9, tol: 0.0001, why: r`$1-0.1\cdot1=0.9$.` },
      { p: 'What is the largest step size 2/λ_max for which gradient descent converges on this f?', hint: r`$\lambda_{\max}=10$.`, num: 0.2, tol: 0.0001, why: '2/10.' },
    ],
    qs: [
      nq('application', 'What is the best fixed step 2/(λ_min + λ_max) for f = ½(x² + 10y²)?', 0.1818, 0.0001, '2/11.', 'Best step'),
      nq('application', 'What is the convergence rate (κ − 1)/(κ + 1) with that step?', 0.8182, 0.0001, '9/11.', 'Rate'),
      nq('application', 'Gradient descent on (x − 3)² with α = 0.25 from x₀ = 0. What is x₂?', 2.25, 0.0001, '1.5, then 2.25.', 'Gradient steps'),
      mc('concept', 'Why does a large condition number slow gradient descent?', [
        ['The step must suit the steepest direction, so progress along the flattest direction is tiny', 'Correct.'],
        ['Large κ makes the gradient zero', 'It does not.'],
        ['Large κ means many local minima', 'A quadratic has one.'],
        ['It does not affect the speed', 'The rate is (κ − 1)/(κ + 1).'],
      ], 'α ≤ 2/λ_max limits progress along λ_min.', 'Conditioning'),
      mc('transfer', 'A model’s features are measured in metres and in millimetres, giving a badly conditioned loss. What simple step helps gradient descent?', [
        ['Rescale the features to similar ranges', 'Correct: it reduces κ.'],
        ['Use a larger learning rate', 'The steep direction would diverge.'],
        ['Add more data', 'Does not change the conditioning.'],
        ['Stop earlier', 'Gives a worse answer.'],
      ], 'Feature scaling is a cheap preconditioner.', 'Preconditioning'),
      mc('interpretation', 'Training loss shoots up to infinity after a few steps. What is the most likely cause?', [
        ['The step size exceeds 2/λ_max in some direction', 'Correct.'],
        ['The model has converged', 'Loss would settle.'],
        ['The gradient is too small', 'Small gradients do not cause blow-up.'],
        ['The step is too small', 'That gives slow progress, not blow-up.'],
      ], 'Divergence is the signature of too large a step.', 'Diagnosing'),
    ],
  },
  {
    id: 'na-u7-7-2',
    title: 'Newton’s Method for Optimisation',
    core: r`At a minimiser, $\nabla f=0$. Applying Newton’s root-finding method to $\nabla f$ uses the **Hessian** $H=\nabla^2f$:
$$x_{k+1}=x_k-H(x_k)^{-1}\nabla f(x_k).$$
Equivalently, $x_{k+1}$ minimises the quadratic Taylor model of $f$ at $x_k$.

**Properties.**
- On a quadratic $f=\tfrac12x^{\mathsf T}Ax-b^{\mathsf T}x$ it reaches the minimiser in **one** step, whatever the conditioning.
- Near a minimiser with positive definite Hessian it converges **quadratically**.
- It is invariant under linear changes of variables, so poor scaling does not hurt it.

**Example (one variable).** For $f(x)=x-\ln x$ (minimum at $x=1$): $f'=1-1/x$, $f''=1/x^2$, so the step is $x_{k+1}=2x_k-x_k^2$, i.e. $1-x_{k+1}=(1-x_k)^2$. From $0.5$: $0.75,\ 0.9375,\ 0.99609$: the error is squared each time.

**Example (two variables).** $f=x^2+xy+y^2-3x$ has $\nabla f=(2x+y-3,\ x+2y)$ and constant Hessian $\begin{pmatrix}2&1\\1&2\end{pmatrix}$; one Newton step from anywhere lands on $(2,-1)$.

**Costs and cautions.** Each step forms and solves with an $n\times n$ Hessian, $O(n^3)$ for dense problems. If $H$ is not positive definite, the step can head to a saddle or a maximum, so practical codes modify $H$ or use a line search or trust region. **Quasi-Newton** methods such as BFGS build a Hessian approximation from gradients and converge superlinearly.`,
    terms: [
      ['Hessian', 'The matrix of second derivatives ∇²f.'],
      ['Newton step', '−H⁻¹∇f, the minimiser of the local quadratic model.'],
      ['Quadratic model', 'f(x) + ∇fᵀs + ½sᵀHs, the second-order Taylor expansion.'],
      ['Affine invariance', 'Newton’s iterates do not change under linear changes of variables.'],
      ['Quasi-Newton method', 'A method that approximates the Hessian from gradient changes, such as BFGS.'],
    ],
    math: [
      [r`x_{k+1}=x_k-H(x_k)^{-1}\nabla f(x_k)`, 'Newton’s method for minimisation.'],
      [r`\|e_{k+1}\|\le C\|e_k\|^2`, 'Quadratic convergence near a minimiser.'],
    ],
    example: {
      title: 'A quartic',
      q: r`One Newton step for minimising $f(x)=x^4/4-x$ from $x_0=2$.`,
      a: r`$f'=x^3-1=7$, $f''=3x^2=12$: $x_1=2-7/12=1.41667$. The minimiser is $1$.`,
    },
    pitfall: ['“Newton’s method always goes downhill.”', 'Only if the Hessian is positive definite; otherwise the step can increase f or head towards a saddle point.'],
    extension: ['Trust regions', 'Trust-region methods minimise the quadratic model only within a radius where it is trusted, enlarging or shrinking it according to how well the model predicted the actual decrease.'],
    checks: [
      { p: 'Newton for f(x) = x − ln x from x₀ = 0.5. What is x₁?', hint: r`$x_{k+1}=2x_k-x_k^2$.`, num: 0.75, tol: 0.0001, why: '1 − 0.25.' },
      { p: 'And x₂?', hint: 'From 0.75.', num: 0.9375, tol: 0.0001, why: r`$1-0.25^2$.` },
    ],
    qs: [
      nq('application', 'One Newton step minimises f = x² + xy + y² − 3x exactly. What is the x-coordinate of the minimiser?', 2, 0.0001, r`$2x+y=3$, $x+2y=0$ give $(2,-1)$.`, 'Quadratics'),
      nq('application', 'One Newton step for minimising x⁴/4 − x from x₀ = 2?', 1.41667, 0.0001, r`$2-7/12$.`, 'Newton steps'),
      nq('application', 'Newton for x − ln x from 0.5: what is x₃?', 0.99609, 0.00001, r`$1-(0.5)^8=0.99609$.`, 'Quadratic convergence'),
      mc('concept', 'Why does Newton’s method minimise a quadratic in one step?', [
        ['Its quadratic model is the function itself, so the model’s minimiser is the true one', 'Correct.'],
        ['Because the gradient is zero at the start', 'It need not be.'],
        ['Because the Hessian is the identity', 'Any positive definite Hessian works.'],
        ['It takes two steps', 'One suffices.'],
      ], 'The second-order Taylor expansion of a quadratic is exact.', 'Quadratic models'),
      mc('transfer', 'A logistic regression with 20 parameters converges slowly with gradient descent. Why might Newton’s method be a good choice?', [
        ['The 20 × 20 Hessian is cheap, and Newton converges quadratically regardless of scaling', 'Correct.'],
        ['Newton needs no derivatives', 'It needs the Hessian.'],
        ['Newton works best for millions of parameters', 'Then the Hessian is too costly.'],
        ['Gradient descent cannot fit logistic regression', 'It can, slowly.'],
      ], 'For small n, the Hessian cost is negligible.', 'Choosing methods'),
      mc('interpretation', 'A Newton iteration on a non-convex function converges quickly to a point where the Hessian has a negative eigenvalue. What has it found?', [
        ['A saddle point, not a minimum', 'Correct.'],
        ['The global minimum', 'A minimum has a positive semidefinite Hessian.'],
        ['A local minimum', 'Not with a negative eigenvalue.'],
        ['Nothing: it diverged', 'It converged, to a stationary point.'],
      ], 'Newton seeks ∇f = 0, which includes saddles.', 'Stationary points'),
    ],
  },
  {
    id: 'na-u7-7-3',
    title: 'Line Search',
    core: r`Instead of a fixed step, choose $\alpha_k$ along a **descent direction** $p_k$ (one with $\nabla f^{\mathsf T}p_k<0$, such as $-\nabla f$ or the Newton step).

**Exact line search** minimises $\phi(\alpha)=f(x_k+\alpha p_k)$. For a quadratic $f=\tfrac12x^{\mathsf T}Ax$ along $p=-g$ with $g=Ax$:
$$\alpha=\frac{g^{\mathsf T}g}{g^{\mathsf T}Ag}.$$
For $f=\tfrac12(x^2+10y^2)$ at $(1,1)$: $g=(1,10)$, $\alpha=101/1001=0.1009$, and $f$ drops from $5.5$ to $0.4046$. Successive exact-search directions are orthogonal, which produces the zig-zag.

**Inexact (backtracking) line search.** Exact minimisation is wasteful; it is enough to decrease $f$ **sufficiently**. Start with $\alpha=1$ and halve until the **Armijo condition**
$$f(x_k+\alpha p_k)\le f(x_k)+c\,\alpha\,\nabla f(x_k)^{\mathsf T}p_k$$
holds, with a small $c$ such as $10^{-4}$.

**Example.** $f(x)=x^4$ at $x=1$ with $p=-f'(1)=-4$ and $c=10^{-4}$: $\alpha=1$ gives $f(-3)=81$, rejected; $\alpha=\tfrac12$ gives $f(-1)=1>0.9992$, rejected; $\alpha=\tfrac14$ gives $f(0)=0$, accepted.

**Why it matters.** A line search makes gradient and Newton methods **globally** convergent under mild conditions: they decrease $f$ at every step, and Newton’s full step $\alpha=1$ is accepted once close to the minimiser, keeping quadratic convergence. Adding a curvature condition gives the **Wolfe conditions** used by quasi-Newton methods.`,
    terms: [
      ['Descent direction', 'A direction p with ∇fᵀp < 0.'],
      ['Exact line search', 'Choosing α to minimise f(x + αp).'],
      ['Backtracking', 'Shrinking a trial step until a decrease condition holds.'],
      ['Armijo condition', 'f(x + αp) ≤ f(x) + cα∇fᵀp: sufficient decrease.'],
      ['Wolfe conditions', 'The Armijo condition plus a curvature condition on the new slope.'],
    ],
    math: [
      [r`f(x+\alpha p)\le f(x)+c\,\alpha\,\nabla f^{\mathsf T}p`, 'Armijo sufficient decrease.'],
      [r`\alpha=\frac{g^{\mathsf T}g}{g^{\mathsf T}Ag}`, 'Exact step along −g for a quadratic.'],
    ],
    example: {
      title: 'A one-dimensional search',
      q: r`From $x=0$ along $p=1$, find the exact line-search step for $f(x)=(x-3)^2$.`,
      a: r`$\phi(\alpha)=(\alpha-3)^2$ is minimised at $\alpha=3$, landing on the minimiser.`,
    },
    pitfall: ['“Any decrease in f is good enough.”', 'Tiny decreases can stall far from the minimum; the Armijo condition demands a decrease proportional to the step and slope.'],
    extension: ['Trust regions versus line searches', 'A line search fixes the direction and picks the length; a trust region fixes the length and picks the direction. Both make local methods globally reliable.'],
    checks: [
      { p: 'Exact line-search step for f = ½(x² + 10y²) at (1, 1) along −∇f?', hint: r`$g=(1,10)$; $g^{\mathsf T}g/g^{\mathsf T}Ag$.`, num: 0.1009, tol: 0.0001, why: '101/1001.' },
      { p: 'Backtracking from α = 1 (halving) for f = x² at x = 1, p = −2, c = 0.1. Which α is accepted?', hint: 'Test α = 1, then ½.', num: 0.5, tol: 0.0001, why: r`$\alpha=1$: $f(-1)=1>0.6$; $\alpha=\tfrac12$: $f(0)=0\le0.8$.` },
    ],
    qs: [
      nq('application', 'Backtracking from α = 1 (halving) for f = x⁴ at x = 1 with p = −4 and c = 10⁻⁴. Which α is accepted?', 0.25, 0.0001, r`$\alpha=1$ and $\tfrac12$ fail; $\tfrac14$ reaches $f(0)=0$.`, 'Backtracking'),
      nq('application', 'Exact line search for f = (x − 3)² from x = 0 along p = 1. What is α?', 3, 0.0001, 'Minimise (α − 3)².', 'Exact search'),
      nq('application', 'After the exact step from (1, 1) on f = ½(x² + 10y²), what is f?', 0.4046, 0.0005, r`At $(1,1)-\tfrac{101}{1001}(1,10)$, $f=0.4046$.`, 'Exact search'),
      mc('concept', 'What does the Armijo condition guarantee?', [
        ['A decrease in f proportional to the step length and the directional derivative', 'Correct.'],
        ['That α minimises f along p', 'That is exact line search.'],
        ['That the step is small', 'It rules out steps that decrease f too little.'],
        ['Convergence in one step', 'No.'],
      ], 'It prevents negligible decreases.', 'Sufficient decrease'),
      mc('transfer', 'A Newton optimiser sometimes increases f far from the minimum. What standard fix keeps its fast local convergence?', [
        ['Add a backtracking line search starting from α = 1', 'Correct.'],
        ['Always use α = 0.01', 'That destroys quadratic convergence.'],
        ['Replace it by bisection', 'Bisection is for one-dimensional roots.'],
        ['Use more Newton steps', 'They can keep increasing f.'],
      ], 'Near the minimiser α = 1 passes the test, so quadratic convergence is kept.', 'Globalisation'),
      mc('interpretation', 'With exact line search on a narrow quadratic valley, successive steps are at right angles. What does that explain?', [
        ['The zig-zag path of steepest descent', 'Correct.'],
        ['Why Newton converges in one step', 'Unrelated.'],
        ['That the method diverges', 'It converges, slowly.'],
        ['That the gradient is zero', 'It is not yet zero.'],
      ], 'At the exact minimiser along p, the new gradient is orthogonal to p.', 'Zig-zag'),
    ],
  },
  {
    id: 'na-u7-7-4',
    title: 'Convergence',
    core: r`Optimisation algorithms are compared by how fast $f(x_k)-f^*$ or $\|x_k-x^*\|$ falls.

**Rates.**
- **Sublinear:** errors like $1/k$; gradient descent on convex functions that are not strongly convex (for example $x^4$ near 0).
- **Linear:** a fixed factor $\rho<1$ per step; gradient descent on strongly convex functions, with $\rho=\frac{\kappa-1}{\kappa+1}$ for a quadratic with the best fixed step.
- **Superlinear:** the factor tends to 0; quasi-Newton methods such as BFGS.
- **Quadratic:** $e_{k+1}\le Ce_k^2$; Newton near a minimiser.

**Counting iterations.** With linear rate $\rho$, reducing the error by $10^{-6}$ takes $\ln10^{6}/\ln(1/\rho)$ steps. For $\kappa=10$ ($\rho=9/11$) that is 69; for $\kappa=100$ ($\rho=99/101$) it is 691; for $\kappa=50$, 346. The count grows roughly like $\tfrac{\kappa}{2}\ln\frac1\varepsilon$: linear in $\kappa$. Accelerated methods need about $\sqrt\kappa$ instead.

**Newton’s count.** With $e_0=0.1$ and $C=1$, errors go $10^{-2},10^{-4},10^{-8},10^{-16}$: four steps reach machine precision.

**Stopping tests.** Codes stop when $\|\nabla f(x_k)\|$ falls below a tolerance (relative to $\|\nabla f(x_0)\|$), when steps become tiny, or after a budget. A small gradient means a small error only if $f$ is not too flat: for a strongly convex $f$ with smallest Hessian eigenvalue $\mu$, $\|x-x^*\|\le\|\nabla f(x)\|/\mu$.

**Local versus global.** These rates describe behaviour near a minimiser. For non-convex functions, algorithms find stationary points, and which one depends on the start.`,
    terms: [
      ['Sublinear convergence', 'Errors decreasing slower than any geometric sequence, such as 1/k.'],
      ['Linear convergence', 'A fixed contraction factor ρ < 1 per iteration.'],
      ['Superlinear convergence', 'The ratio of successive errors tends to zero.'],
      ['Strong convexity', 'A lower bound μ > 0 on the Hessian’s eigenvalues.'],
      ['Iteration complexity', 'The number of iterations to reach accuracy ε.'],
    ],
    math: [
      [r`k\approx\frac{\ln(1/\varepsilon)}{\ln\frac{\kappa+1}{\kappa-1}}\approx\frac{\kappa}{2}\ln\frac1\varepsilon`, 'Gradient-descent iterations on a quadratic.'],
      [r`\|x-x^*\|\le\frac{\|\nabla f(x)\|}{\mu}`, 'Gradient bound for μ-strongly convex f.'],
    ],
    example: {
      title: 'Halving the condition number',
      q: r`How many gradient-descent steps reduce the error by $10^{-6}$ for $\kappa=50$?`,
      a: r`$\rho=49/51$; $\ln10^6/\ln(51/49)=13.82/0.0400=345.3$, so 346: about half the 691 needed for $\kappa=100$.`,
    },
    pitfall: ['“A small gradient means the iterate is close to the minimiser.”', 'For a nearly flat function a tiny gradient can sit far from x*; the distance bound is ‖∇f‖/μ, which is large when μ is small.'],
    extension: ['Lower bounds', 'Nesterov showed that no first-order method can beat about √κ ln(1/ε) iterations on all smooth strongly convex problems, and his accelerated method attains it.'],
    checks: [
      { p: 'What is the gradient-descent rate (κ − 1)/(κ + 1) for κ = 100?', hint: '99/101.', num: 0.9802, tol: 0.0001, why: '0.980198.' },
      { p: 'How many steps at rate 99/101 reduce the error by 10⁻⁶ (rounded up)?', hint: r`$\ln10^6/\ln(101/99)$.`, num: 691, tol: 0, why: r`$13.8155/0.0200=690.8$.` },
    ],
    qs: [
      nq('application', 'How many steps at rate 9/11 (κ = 10) reduce the error by 10⁻⁶ (rounded up)?', 69, 0, r`$13.8155/0.2007=68.85$.`, 'Iteration counts'),
      nq('application', 'Newton’s errors satisfy e_{k+1} = e_k² with e₀ = 0.1. How many steps until e_k = 10⁻¹⁶?', 4, 0, r`$10^{-2},10^{-4},10^{-8},10^{-16}$.`, 'Quadratic convergence'),
      nq('application', 'How many gradient-descent steps reduce the error by 10⁻⁶ for κ = 50 (rounded up)?', 346, 0, r`$13.8155/\ln(51/49)=345.3$.`, 'Iteration counts'),
      mc('concept', 'How does the iteration count of gradient descent scale with κ on quadratics?', [
        ['Roughly linearly in κ', 'Correct: about (κ/2) ln(1/ε).'],
        ['Like log κ', 'Much faster growth.'],
        ['Independent of κ', 'That is Newton on quadratics.'],
        ['Like κ²', 'Linear, not quadratic.'],
      ], 'ln((κ + 1)/(κ − 1)) ≈ 2/κ for large κ.', 'Complexity'),
      mc('transfer', 'Two loss functions have κ = 10⁴ and κ = 10². Plain gradient descent takes 100 times as many steps on the first. What would an accelerated method need?', [
        ['About 10 times as many, since it scales with √κ', 'Correct.'],
        ['100 times as many', 'That is plain gradient descent.'],
        ['The same number', 'κ still matters.'],
        ['10,000 times as many', 'No.'],
      ], '√(10⁴/10²) = 10.', 'Acceleration'),
      mc('interpretation', 'An optimiser’s log shows the error ratio e_{k+1}/e_k falling steadily: 0.5, 0.2, 0.05, 0.01. What kind of convergence is this?', [
        ['Superlinear', 'Correct: the ratio tends to zero.'],
        ['Linear', 'The ratio would be constant.'],
        ['Sublinear', 'The ratio would tend to 1.'],
        ['Divergence', 'Errors shrink.'],
      ], 'Ratios tending to 0 define superlinear convergence.', 'Rates'),
    ],
  },
];

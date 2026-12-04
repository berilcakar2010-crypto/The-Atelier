import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Optimization & OR Unit 5: nonlinear and stochastic optimisation. */
export const orC: NoteSpec[] = [
  {
    id: 'or-u5-5-1',
    title: 'Gradient Methods',
    core: r`**Gradient descent** minimises a differentiable $f$ by stepping against the gradient:
$$x_{k+1}=x_k-\alpha\nabla f(x_k),$$
with **step size** (learning rate) $\alpha>0$. The negative gradient is the direction of steepest descent.

**A quadratic model.** Take $f(x,y)=x^2+4y^2$, with gradient $(2x,8y)$ and Hessian eigenvalues 2 and 8. From $(1,1)$ with $\alpha=0.1$: $(1,1)-0.1(2,8)=(0.8,0.2)$.

Each coordinate is multiplied by $1-\alpha\lambda$ per step: $1-2\alpha$ for $x$ and $1-8\alpha$ for $y$.
- **Stability** needs $|1-8\alpha|<1$, that is $\alpha<2/8=0.25$. At $\alpha=0.25$ the $y$-coordinate flips sign forever; beyond, it diverges.
- **Best fixed step.** The rate is $\max(|1-2\alpha|,|1-8\alpha|)$, smallest when the two are equal: $\alpha^*=2/(2+8)=0.2$, rate $(8-2)/(8+2)=0.6$.
- In general $\alpha^*=2/(m+L)$ and rate $(\kappa-1)/(\kappa+1)$ with $\kappa=L/m$ the **condition number**. After 10 steps at rate 0.6 the error has shrunk by $0.6^{10}\approx0.006$.

**Ill-conditioning.** When $\kappa$ is large the level sets are long thin ellipses and the iterates zig-zag across the valley. Remedies: rescaling variables (preconditioning), **momentum** (heavy-ball or Nesterov), or Newton’s method, which uses the Hessian.

**Line search.** Instead of a fixed $\alpha$, choose it each step, for example by backtracking until the decrease is sufficient (Armijo’s condition).

**Stopping.** Stop when $\|\nabla f\|$ is small; for convex $f$ this certifies near-optimality.`,
    terms: [
      ['Gradient descent', 'Repeated steps against the gradient.'],
      ['Step size', 'The multiplier α of the gradient in each step.'],
      ['Condition number', 'κ = L/m, the ratio of largest to smallest curvature.'],
      ['Rate of convergence', 'The factor by which the error shrinks per step.'],
      ['Momentum', 'Adding a multiple of the previous step to damp zig-zagging.'],
    ],
    math: [
      [r`x_{k+1}=x_k-\alpha\nabla f(x_k)`, 'The gradient-descent step.'],
      [r`\alpha^*=\frac{2}{m+L},\qquad\rho=\frac{\kappa-1}{\kappa+1}`, 'Best fixed step and rate on a quadratic.'],
    ],
    example: {
      title: 'One step',
      q: r`Take one step from $(1,1)$ on $x^2+4y^2$ with $\alpha=0.1$.`,
      a: r`$\nabla f=(2,8)$, so the new point is $(1-0.2,\ 1-0.8)=(0.8,0.2)$; $f$ falls from 5 to 0.8.`,
    },
    pitfall: ['“A larger step always makes faster progress.”', 'Past α = 2/L the steepest direction overshoots and the iteration diverges.'],
    extension: ['Accelerated methods', 'Nesterov’s method improves the rate from about 1 − 1/κ to about 1 − 1/√κ, a large saving when κ is in the thousands.'],
    checks: [
      { p: 'One step from (1, 1) on f = x² + 4y² with α = 0.1. What is the new y?', hint: r`$y-\alpha\cdot8y$.`, num: 0.2, tol: 0, why: '1 − 0.8 = 0.2.' },
      { p: 'What is the largest step size for which gradient descent on x² + 4y² converges (the stability limit)?', hint: r`Need $|1-8\alpha|<1$.`, num: 0.25, tol: 0, why: '2/8 = 0.25.' },
    ],
    qs: [
      nq('application', 'What is the best fixed step size for x² + 4y²?', 0.2, 0, r`$2/(2+8)=0.2$.`, 'Optimal step'),
      nq('application', 'At that step, by what factor does the error shrink per step?', 0.6, 0, r`$(8-2)/(8+2)=0.6$.`, 'Rate of convergence'),
      nq('application', 'After 10 steps at rate 0.6, the error is multiplied by 0.6¹⁰. Give it × 1000, two decimals.', 6.05, 0.01, r`$0.6^{10}\approx0.006047$.`, 'Iteration counts'),
      mc('concept', 'Why is the negative gradient used as the search direction?', [
        ['It is the direction in which f decreases fastest locally', 'Correct.'],
        ['It always points at the minimiser', 'Only for well-conditioned problems.'],
        ['It has unit length', 'Its length varies.'],
        ['It is orthogonal to the minimiser', 'It is orthogonal to the level set.'],
      ], 'Among unit directions, −∇f/‖∇f‖ minimises the directional derivative.', 'Steepest descent'),
      mc('transfer', 'Gradient descent zig-zags slowly down a long narrow valley. What is most likely to help?', [
        ['Rescaling the variables or adding momentum', 'Correct.'],
        ['Doubling the step size', 'That may cause divergence.'],
        ['Stopping earlier', 'That gives a worse answer.'],
        ['Using a random direction', 'That ignores the gradient’s information.'],
      ], 'Ill-conditioning is cured by preconditioning or momentum.', 'Ill-conditioning'),
      mc('interpretation', 'With α = 0.25 on x² + 4y², the y-coordinate goes 1, −1, 1, −1, … What does that show?', [
        ['The step is exactly at the stability limit 2/L', 'Correct: 1 − 8 · 0.25 = −1.'],
        ['The method has converged', 'It is oscillating.'],
        ['The function is not convex', 'It is convex.'],
        ['The gradient is computed wrongly', 'It is correct; the step is too large.'],
      ], 'A multiplier of −1 neither grows nor shrinks.', 'Step-size limits'),
    ],
  },
  {
    id: 'or-u5-5-2',
    title: 'Stochastic Gradient Descent',
    core: r`Many objectives are **averages** over data: $F(\theta)=\frac1N\sum_{i=1}^Nf_i(\theta)$. The full gradient costs $N$ evaluations. **Stochastic gradient descent (SGD)** uses one sample, or a small **minibatch**, at a time:
$$\theta_{k+1}=\theta_k-\eta_k\nabla f_{i_k}(\theta_k),\qquad i_k\ \text{random}.$$

**Unbiased but noisy.** If $i$ is uniform, $\mathbb E[\nabla f_i(\theta)]=\nabla F(\theta)$. Take $f_i(\theta)=(\theta-a_i)^2$ with data $a=1,2,3,6$. Then $F$ is minimised at the mean, $\theta^*=3$, and the full gradient at 0 is $-6$. At $\theta^*$ the sample gradients $2(3-a_i)$ are $4,2,0,-6$: mean 0, variance $(16+4+0+36)/4=14$. So even at the optimum SGD keeps moving.

**Minibatches.** Averaging $b$ samples drawn with replacement divides the variance by $b$: $14/7=2$ for $b=7$. Larger batches give smoother steps at $b$ times the cost per step.

**Step sizes.** With a constant $\eta$, SGD settles into a noisy neighbourhood of $\theta^*$ whose size shrinks with $\eta$ and with $1/b$. For convergence to $\theta^*$ itself the steps must shrink, with the **Robbins–Monro conditions**
$$\sum_k\eta_k=\infty,\qquad\sum_k\eta_k^2<\infty,$$
satisfied by $\eta_k=c/k$ but not by $c/\sqrt k$ or a constant.

**One step.** From $\theta=0$ with $\eta=0.1$ on the sample $a=6$: $\theta=0-0.1\cdot2(0-6)=1.2$.

SGD and its variants (momentum, Adam) train most machine-learning models, where $N$ is in the millions.`,
    terms: [
      ['Stochastic gradient', 'The gradient of one randomly chosen term, an unbiased estimate of the full gradient.'],
      ['Minibatch', 'A small random set of terms whose gradients are averaged.'],
      ['Learning rate', 'The step size ηₖ of SGD.'],
      ['Robbins–Monro conditions', 'Σηₖ = ∞ and Σηₖ² < ∞, which make SGD converge.'],
      ['Epoch', 'One pass’s worth of samples, N gradient evaluations.'],
    ],
    math: [
      [r`\theta_{k+1}=\theta_k-\eta_k\,\frac1b\sum_{i\in B_k}\nabla f_i(\theta_k)`, 'Minibatch SGD.'],
      [r`\operatorname{Var}\Big[\tfrac1b\sum_{i\in B}\nabla f_i\Big]=\frac{\sigma^2}{b}`, 'Variance of a batch drawn with replacement.'],
    ],
    example: {
      title: 'A stochastic step',
      q: r`From $\theta=0$, with $\eta=0.1$, the sample $a=6$ is drawn. Where does SGD move?`,
      a: r`The sample gradient is $2(0-6)=-12$, so $\theta=0+1.2=1.2$. The full gradient, $-6$, would have moved it to 0.6.`,
    },
    pitfall: ['“SGD with a constant step converges to the minimiser.”', 'It hovers around it, because the sample gradients do not vanish there; only shrinking steps or growing batches remove the noise.'],
    extension: ['Variance reduction', 'Methods such as SVRG correct each stochastic gradient with a stored full gradient, giving linear convergence with a constant step on strongly convex sums.'],
    checks: [
      { p: 'With data a = 1, 2, 3, 6 and fᵢ(θ) = (θ − aᵢ)², what is the full gradient at θ = 0?', hint: r`Average $2(0-a_i)$.`, num: -6, tol: 0, why: '2 · (−12)/4 = −6.' },
      { p: 'One SGD step from θ = 0 with η = 0.1 on the sample a = 6. What is the new θ?', hint: r`$\theta-\eta\cdot2(\theta-6)$.`, num: 1.2, tol: 0, why: '0 + 0.1 · 12 = 1.2.' },
    ],
    qs: [
      nq('application', 'What θ minimises the average of (θ − aᵢ)² for a = 1, 2, 3, 6?', 3, 0, 'The mean, 12/4 = 3.', 'Minimisers of averages'),
      nq('application', 'At θ = 3, what is the variance of the single-sample gradient 2(θ − aᵢ)?', 14, 0, r`Gradients $4,2,0,-6$ have mean 0 and variance $56/4=14$.`, 'Gradient noise'),
      nq('application', 'A minibatch of 7 is drawn with replacement. What is the variance of its averaged gradient at θ = 3?', 2, 0, r`$14/7=2$.`, 'Minibatches'),
      mc('concept', 'Why is a single-sample gradient useful even though it is noisy?', [
        ['It is unbiased, costs one evaluation, and the noise averages out over many steps', 'Correct.'],
        ['It equals the full gradient', 'Only in expectation.'],
        ['It has zero variance at the optimum', 'Here its variance there is 14.'],
        ['It needs no step size', 'It does.'],
      ], 'Cheap unbiased steps beat expensive exact ones when N is large.', 'Unbiased gradients'),
      mc('transfer', 'Which step-size schedule makes SGD converge to the minimiser on a strongly convex problem?', [
        ['ηₖ = c/k', 'Correct: Σ1/k diverges and Σ1/k² converges.'],
        ['ηₖ = 0.01 for all k', 'A constant leaves a noise floor.'],
        ['ηₖ = c/k²', 'The steps sum to a finite distance and may stop short.'],
        ['ηₖ = c/√k', 'Σηₖ² diverges, so the noise does not die out under Robbins–Monro.'],
      ], 'The Robbins–Monro conditions balance travelling far enough with damping noise.', 'Step-size schedules'),
      mc('interpretation', 'A training loss falls quickly and then jitters around a plateau. What is the likely cause, and the remedy?', [
        ['Gradient noise at a constant step; lower the step or enlarge the batch', 'Correct.'],
        ['The model is at a saddle point; increase the step', 'Jitter at a plateau is the noise floor.'],
        ['The data are wrong', 'Noise is expected with SGD.'],
        ['The full gradient is nonzero; use more epochs only', 'More epochs at the same step keep the same floor.'],
      ], 'The plateau’s size scales with η/b.', 'Noise floors'),
    ],
  },
  {
    id: 'or-u5-5-3',
    title: 'Queueing and Simulation',
    core: r`**Queues.** Customers arrive, wait and are served. In the **M/M/1** queue, arrivals are Poisson at rate $\lambda$, service times exponential with rate $\mu$, one server. The **utilisation** $\rho=\lambda/\mu$ must be below 1 for the queue to be stable. Then
$$L=\frac{\rho}{1-\rho},\quad W=\frac1{\mu-\lambda},\quad L_q=\frac{\rho^2}{1-\rho},\quad W_q=\frac{\rho}{\mu-\lambda},\quad P(\text{empty})=1-\rho,$$
where $L$ is the mean number in the system and $W$ the mean time spent there; $L_q,W_q$ count only the waiting line.

With $\lambda=4$ per hour and $\mu=5$: $\rho=0.8$, $L=4$, $W=1$ hour = 60 minutes. With $\lambda=2$, $\mu=5$: $\rho=0.4$, $L\approx0.667$, $W=\tfrac13$ h, $L_q\approx0.267$, $W_q\approx0.133$ h.

**Little’s law.** In any stable system, $L=\lambda W$. A café with 12 arrivals per hour and a mean stay of 0.25 h holds 3 customers on average, whatever the service distribution.

**Congestion.** As $\rho\to1$, $L$ and $W$ blow up: going from 80 % to 90 % utilisation more than doubles $L$, from 4 to 9. Spare capacity buys short queues.

**Simulation.** When formulas fail (several servers, priorities, real data) we **simulate**: generate random arrivals and services, run the system, and average. A Monte Carlo average of $n$ independent runs with standard deviation $\sigma$ has **standard error** $\sigma/\sqrt n$: $10/\sqrt{400}=0.5$. Halving the error needs four times the runs. **Common random numbers** (the same random draws for each design) sharpen comparisons between designs.`,
    terms: [
      ['Utilisation', 'ρ = λ/μ, the fraction of time the server is busy.'],
      ['M/M/1 queue', 'Poisson arrivals, exponential service, one server.'],
      ['Little’s law', 'L = λW for any stable system.'],
      ['Monte Carlo simulation', 'Estimating a quantity by averaging random runs.'],
      ['Standard error', 'σ/√n, the typical error of an average of n runs.'],
    ],
    math: [
      [r`L=\frac{\rho}{1-\rho},\qquad W=\frac{1}{\mu-\lambda}`, 'M/M/1 mean number and time in the system.'],
      [r`L=\lambda W`, 'Little’s law.'],
    ],
    example: {
      title: 'A help desk',
      q: r`Calls arrive at 4 per hour and each takes on average 12 minutes. How long does a caller spend in the system on average?`,
      a: r`$\mu=5$ per hour, $\rho=0.8$, $W=1/(5-4)=1$ hour, of which $W_q=0.8$ h is waiting; on average $L=4$ callers are in the system, and $L=\lambda W=4\cdot1$ checks Little’s law.`,
    },
    pitfall: ['“A server busy 90 % of the time has short queues.”', 'At ρ = 0.9 an M/M/1 queue holds 9 customers on average; queues explode near full utilisation.'],
    extension: ['Discrete-event simulation', 'A simulation clock jumps from event to event (arrival, service end), updating the state; it is how factories, hospitals and networks are modelled when formulas are not available.'],
    checks: [
      { p: 'An M/M/1 queue has λ = 4 and μ = 5 per hour. What is L?', hint: r`$\rho/(1-\rho)$ with $\rho=0.8$.`, num: 4, tol: 0, why: '0.8/0.2 = 4.' },
      { p: 'What is W, in minutes?', hint: r`$1/(\mu-\lambda)$ hours.`, num: 60, tol: 0, why: '1/(5 − 4) = 1 hour.' },
    ],
    qs: [
      nq('application', 'Customers arrive at 12 per hour and stay 0.25 h on average. How many are present on average?', 3, 0, r`$L=\lambda W=12\cdot0.25=3$.`, 'Little’s law'),
      nq('application', 'An M/M/1 server has utilisation 0.75. What fraction of the time is it empty?', 0.25, 0, r`$1-\rho=0.25$.`, 'Utilisation'),
      nq('application', 'Simulation runs have standard deviation 10. What is the standard error of the average of 400 runs?', 0.5, 0, r`$10/\sqrt{400}=0.5$.`, 'Standard error'),
      mc('concept', 'Why is Little’s law so widely useful?', [
        ['It holds for any stable system, whatever the arrival and service distributions', 'Correct.'],
        ['It only holds for M/M/1 queues', 'It is far more general.'],
        ['It gives the variance of waiting times', 'It relates means only.'],
        ['It needs exponential service', 'It does not.'],
      ], 'Little’s law is an accounting identity of long-run averages.', 'Little’s law'),
      mc('transfer', 'Demand on a server rises so that ρ goes from 0.8 to 0.9. What happens to the mean number in an M/M/1 system?', [
        ['It rises from 4 to 9', 'Correct: ρ/(1 − ρ).'],
        ['It rises by about 12 %, like the load', 'Queues grow nonlinearly.'],
        ['It stays the same', 'It grows.'],
        ['It falls', 'More load cannot shorten the queue.'],
      ], 'Near full utilisation small load increases cause large queues.', 'Congestion'),
      mc('interpretation', 'A simulation estimate has a 95 % interval of ±2 from 100 runs. How many runs give about ±1?', [
        ['About 400', 'Correct: the error scales as 1/√n.'],
        ['About 200', 'Doubling runs shrinks the error by only √2.'],
        ['About 1000', 'More than needed.'],
        ['About 50', 'Fewer runs widen the interval.'],
      ], 'Halving the error needs four times as many runs.', 'Simulation accuracy'),
    ],
  },
];

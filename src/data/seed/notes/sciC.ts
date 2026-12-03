import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Scientific Computing Units 5–6: simulation and Monte Carlo; data handling.
 * Every code block and numeric answer is executed by
 * docs/verification/scientific_computing_check.py.
 */
export const sciC: NoteSpec[] = [
  /* ---------------- Unit 5: Simulation and Monte Carlo ---------------- */
  {
    id: 'sci-u5-5-1',
    title: 'Random Numbers and Seeds',
    core: r`Computers generate **pseudo-random** numbers: a deterministic algorithm produces a sequence that passes statistical tests for randomness. The sequence is fixed by a starting value, the **seed**. The same seed gives the same numbers, which is what makes a simulation reproducible.

**Use a Generator.** Modern NumPy code creates a generator object and draws from it:

${py`
import numpy as np

rng = np.random.default_rng(2024)
a = rng.random(3)
rng2 = np.random.default_rng(2024)
b = rng2.random(3)
print(np.array_equal(a, b), a.shape)
print(rng.integers(1, 7, size=10).min() >= 1, rng.normal(10, 2, 100000).std().round(1))
# Output:
# True (3,)
# True 2.0
`}

\`default_rng\` uses the PCG64 algorithm (O’Neill, 2014), with a period of $2^{128}$. The older global functions (\`np.random.seed\`, \`np.random.rand\`) use the Mersenne Twister (Matsumoto and Nishimura, 1998) and shared global state; they still work, but a generator passed to functions is clearer and safer.

**Distributions.** \`rng.random\` (uniform on [0, 1)), \`rng.integers(lo, hi)\` (hi excluded), \`rng.normal(mu, sigma)\`, \`rng.exponential(scale)\`, \`rng.poisson(lam)\`, \`rng.binomial(n, p)\`, \`rng.choice(items, size, replace=False)\`, \`rng.permutation\`, \`rng.shuffle\`. Note that \`exponential\` takes the **scale** (mean $1/\lambda$), not the rate.

**Good practice.**
- Create **one** generator at the start of the program, from a seed recorded in your results, and pass it to the functions that need randomness.
- **Never reseed inside a loop**: reseeding with the same value gives the same “random” numbers every time round.
- For parallel runs, give each worker an **independent stream**: \`np.random.SeedSequence(seed).spawn(n)\`. Seeds 1, 2, 3… are not guaranteed to give independent streams for every generator.
- Report results from several seeds, or from enough samples that the seed does not matter. A conclusion that changes with the seed is a fluctuation, not a finding.

**Inverse transform sampling.** If U is uniform on (0, 1) and F is a distribution function, $F^{-1}(U)$ has distribution F. For the exponential distribution, $-\ln(1-U)/\lambda$ does the job.`,
    terms: [
      ['Pseudo-random number generator', 'A deterministic algorithm whose output sequence behaves statistically like random numbers.'],
      ['Seed', 'The starting value that fixes a generator’s whole sequence.'],
      ['Generator', 'NumPy’s object (from default_rng) that holds its own state and draws random numbers.'],
      ['Inverse transform sampling', 'Drawing from a distribution F by applying F⁻¹ to uniform random numbers.'],
    ],
    math: [
      [r`X=F^{-1}(U),\ U\sim\mathcal U(0,1)\;\Rightarrow\;X\sim F`, 'Inverse transform sampling.'],
      [r`X=-\frac{\ln(1-U)}{\lambda}\sim\text{Exp}(\lambda),\quad E[X]=\frac1\lambda`, 'Exponential waiting times.'],
    ],
    example: {
      title: 'Why does every run give the same answer?',
      q: 'A student’s Monte Carlo loop calls `np.random.default_rng(1)` at the top of every iteration, and all 1,000 iterations produce the same number. Explain and fix.',
      a: r`Each iteration creates a fresh generator with the same seed, so it starts the same sequence and returns the same first value. Create the generator once, before the loop, and draw from it inside: \`rng = np.random.default_rng(1)\`, then \`for i in range(1000): x = rng.random()\`.`,
    },
    pitfall: ['Seeding makes results trustworthy.', 'A seed makes a run repeatable, not representative. A result that holds only for seed 42 is a fluke; check several seeds and report the spread.'],
    extension: ['Testing randomness', 'Generators are tested with batteries such as TestU01 (L’Ecuyer and Simard, 2007), which run hundreds of statistical tests. Early generators such as IBM’s RANDU failed badly: its consecutive triples fall on just 15 planes in the unit cube, which silently biased simulations for years.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
same = 0
for _ in range(5):
    rng = np.random.default_rng(7)
    same += rng.integers(0, 1000) == np.random.default_rng(7).integers(0, 1000)
print(same)
`}`, hint: 'Each fresh generator with seed 7 starts the same sequence.', num: 5, tol: 0, why: 'All five comparisons are equal: reseeding repeats the numbers.' },
      { p: `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
u = rng.random(200000)
x = -np.log(1 - u) / 4.0
print(round(x.mean(), 2))
`}`, hint: 'Exponential with rate 4.', num: 0.25, tol: 0.005, why: 'Mean 1/λ = 0.25 (the sample mean is within about 0.001).' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
ss = np.random.SeedSequence(123)
gens = [np.random.default_rng(s) for s in ss.spawn(4)]
firsts = {g.integers(0, 10 ** 9) for g in gens}
print(len(gens) * 10 + len(firsts))
`}`, 44, 0, 'Four spawned generators with independent streams give four different first draws: 40 + 4.', 'Independent streams'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(5)
d = rng.integers(1, 7, size=600000)
print(round((d == 6).mean() * 6, 2))
`}`, 1, 0.01, 'Each face has probability 1/6, so six times the fraction of sixes is close to 1.', 'Uniform integers'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(3)
deck = np.arange(52)
hand = rng.choice(deck, size=5, replace=False)
print(len(set(hand.tolist())) + int(hand.max() < 52))
`}`, 6, 0, 'Sampling without replacement gives five distinct cards (5), all valid indices (1).', 'Sampling without replacement'),
      mc('concept', 'Why do computer simulations use pseudo-random rather than truly random numbers?', [
        ['They are fast, statistically well-behaved and exactly reproducible from a seed', 'Correct.'],
        ['Truly random numbers do not exist', 'Physical sources exist; they are not reproducible.'],
        ['Pseudo-random numbers are more random', 'They are deterministic.'],
        ['Python cannot read hardware sources', 'It can (os.urandom, secrets).'],
      ], 'Reproducibility is the point.', 'Pseudo-randomness'),
      mc('transfer', 'You run 100 simulations in parallel on a cluster, each needing its own random numbers. What is the safest set-up?', [
        ['Spawn 100 child seeds from one SeedSequence and build one generator per job', 'Correct: independent, reproducible streams.'],
        ['Give every job seed 42', 'All jobs get identical numbers.'],
        ['Seed each job with the current time', 'Not reproducible, and jobs started together may collide.'],
        ['Use the global np.random functions in every job', 'Same seed problem, plus hidden state.'],
      ], 'Spawn independent streams.', 'Parallel randomness'),
      mc('interpretation', 'A colleague’s simulation shows a significant effect with seed 0 but not with seeds 1–9. What is the most reasonable reading?', [
        ['The effect is probably a chance fluctuation; summarise over many seeds and report the spread', 'Correct.'],
        ['Seed 0 is the correct seed', 'No seed is privileged.'],
        ['Seeds 1–9 are broken', 'Unlikely and untestable.'],
        ['Report seed 0 because it is significant', 'That is seed-hacking.'],
      ], 'Conclusions must survive the seed.', 'Robustness', 3),
    ],
  },
  {
    id: 'sci-u5-5-2',
    title: 'Monte Carlo Integration',
    core: r`**Monte Carlo** methods estimate a number by averaging over random samples (Metropolis and Ulam, 1949). To estimate an integral, write it as an expected value:

$$\int_a^b f(x)\,dx=(b-a)\,E[f(U)],\quad U\sim\mathcal U(a,b),$$

and average f over N random points. The error behaves like $\sigma/\sqrt N$, where σ is the standard deviation of the values averaged, **whatever the dimension**. Grid methods in d dimensions need $n^d$ points, so beyond about four dimensions Monte Carlo usually wins.

**Estimating π.** Throw points uniformly into the unit square; the fraction inside the quarter circle $x^2+y^2\le1$ estimates π/4.

${py`
import numpy as np

rng = np.random.default_rng(1)
for n in (100, 10_000, 1_000_000):
    x, y = rng.random((2, n))
    hits = (x ** 2 + y ** 2 <= 1)
    est = 4 * hits.mean()
    se = 4 * hits.std(ddof=1) / np.sqrt(n)
    print(n, abs(est - np.pi) < 3 * se, f"{se:.4f}")
# Output:
# 100 True 0.1665
# 10000 True 0.0165
# 1000000 True 0.0016
`}

Each hundredfold increase in N gives one more correct digit: the $1/\sqrt N$ law. The **standard error** $s/\sqrt N$ (s is the sample standard deviation) comes with every Monte Carlo estimate; always report it.

**Integrals in higher dimensions.** The volume of the unit ball in 6 dimensions is $\pi^3/6\approx5.168$:

${py`
import numpy as np
rng = np.random.default_rng(0)
n, d = 2_000_000, 6
pts = rng.uniform(-1, 1, (n, d))
inside = (pts ** 2).sum(axis=1) <= 1
vol = 2 ** d * inside.mean()
se = 2 ** d * inside.std(ddof=1) / np.sqrt(n)
print(abs(vol - np.pi ** 3 / 6) < 3 * se, round(se, 3))
# Output:
# True 0.012
`}

A grid with only 20 points per axis would need $20^6=6.4\times10^7$ evaluations.

**Variance reduction** makes σ smaller instead of N larger.
- **Importance sampling**: sample more where $|f|$ is large, and reweight.
- **Antithetic variables**: pair each U with $1-U$, so errors partly cancel.
- **Control variates**: subtract a correlated quantity whose mean you know exactly.

**Quasi-Monte Carlo** replaces random points by low-discrepancy sequences (Sobol, Halton: \`scipy.stats.qmc\`), whose error falls close to $1/N$ for smooth integrands.`,
    terms: [
      ['Monte Carlo method', 'Estimating a quantity by averaging over random samples.'],
      ['Standard error', 's/√N: the standard deviation of a sample mean, the error bar of a Monte Carlo estimate.'],
      ['Importance sampling', 'Sampling from a distribution concentrated where the integrand matters, then reweighting.'],
      ['Curse of dimensionality', 'The exponential growth of grid size with the number of dimensions.'],
    ],
    math: [
      [r`\hat I_N=\frac{b-a}{N}\sum_{i=1}^N f(U_i),\qquad \text{SE}=\frac{(b-a)\,s}{\sqrt N}`, 'The estimator and its standard error.'],
      [r`N_{\text{needed}}=\left(\frac{\sigma}{\text{target SE}}\right)^2`, 'Samples needed for a target precision.'],
    ],
    example: {
      title: 'How many samples?',
      q: 'A pilot run of 10,000 samples gives an estimate with standard error 0.02. How many samples are needed for a standard error of 0.001?',
      a: r`The SE scales as $1/\sqrt N$. To shrink it by a factor 20 you need $20^2=400$ times as many samples: 4,000,000. This is why variance reduction, which lowers σ, is often worth more than raw computing power.`,
    },
    pitfall: ['Ten times as many samples gives ten times the accuracy.', 'The error falls like 1/√N: ten times the samples gives about 3.2 times the accuracy, and one more digit costs a hundredfold more samples.'],
    extension: ['From Los Alamos to everywhere', 'Monte Carlo was named by Metropolis and Ulam (1949) for its use of chance; it was developed for neutron transport in the 1940s. Metropolis et al. (1953) then introduced Markov chain Monte Carlo, which samples from distributions known only up to a constant and now underlies Bayesian statistics and statistical physics.'],
    checks: [
      { p: `What does this print?

${py`
print(10_000 * (0.02 / 0.001) ** 2)
`}`, hint: 'SE ∝ 1/√N.', num: 4000000, tol: 0, why: '(0.02/0.001)² = 400, times 10,000.' },
      { p: `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(2)
u = rng.random(400000)
est = (np.exp(u)).mean()
print(round(est, 2))
`}`, hint: 'The mean of e^U over (0, 1) is the integral of e^x from 0 to 1.', num: 1.72, tol: 0.01, why: 'e − 1 = 1.718; the SE is about 0.0008.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(11)
u = rng.random(500000)
plain = np.exp(u)
anti = 0.5 * (np.exp(u) + np.exp(1 - u))
print(round(plain.var() / anti.var()))
`}`, 62, 3, 'Antithetic pairs cut the variance about 62-fold here. Each pair costs two evaluations, so for equal work the gain is still about 31-fold.', 'Antithetic variables'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.stats import qmc
f = lambda x: np.exp(x).mean()
sob = qmc.Sobol(d=1, scramble=True, seed=4).random(2 ** 14)[:, 0]
print(int(abs(f(sob) - (np.e - 1)) < 1e-5))
`}`, 1, 0, 'With 16,384 Sobol points the error is far below 10⁻⁵, much smaller than plain Monte Carlo’s 0.004.', 'Quasi-Monte Carlo'),
      nq('application', 'A Monte Carlo estimate of a probability p = 0.2 uses N = 10,000 independent samples. What is its standard error, √(p(1 − p)/N)?', 0.004, 1e-9, '√(0.16/10,000) = 0.004.', 'Standard error'),
      mc('concept', 'Why does Monte Carlo integration beat grid methods in high dimensions?', [
        ['Its error falls like 1/√N regardless of dimension, while a grid’s cost grows like n^d', 'Correct.'],
        ['Random points are more accurate than grid points', 'Not individually.'],
        ['Monte Carlo has no error', 'It has a statistical error.'],
        ['Grids cannot be used above three dimensions', 'They can, at exponential cost.'],
      ], 'Dimension-independent convergence.', 'Curse of dimensionality'),
      mc('transfer', 'You estimate the probability of a rare failure (about 10⁻⁶) by plain Monte Carlo and see zero failures in 10⁵ runs. What is the best next step?', [
        ['Use importance sampling (sample the failure region more often and reweight), or far more runs', 'Correct.'],
        ['Report the probability as exactly zero', 'Zero events in 10⁵ runs is not evidence of zero probability.'],
        ['Use a smaller seed', 'Seeds do not change rarity.'],
        ['Use a grid instead', 'Does not solve rarity in many dimensions.'],
      ], 'Rare events need variance reduction.', 'Importance sampling'),
      mc('interpretation', 'Three Monte Carlo estimates are 0.512 ± 0.004, 0.498 ± 0.004 and 0.505 ± 0.004 (± one SE) with different seeds. What do they suggest?', [
        ['The spread (about 0.007) is larger than one SE but within about 3 SE: consistent with chance; combine them', 'Correct: pooled, 0.505 ± 0.0023.'],
        ['The code has a bug because the estimates differ', 'Differences of a few SE are expected.'],
        ['Only the first estimate is valid', 'All are equally valid.'],
        ['The SE must be wrong by a factor of 10', 'The spread is consistent with it.'],
      ], 'Read differences in units of SE.', 'Interpreting estimates', 3),
    ],
  },
  {
    id: 'sci-u5-5-3',
    title: 'Stochastic Simulation',
    core: r`When chance is part of the system itself (molecules colliding, individuals reproducing, prices moving) we simulate many random **realisations** and study their distribution.

**Random walks.** A walker takes n steps of ±1. Its mean position stays 0, but the **mean squared displacement** grows like n: the typical distance is $\sqrt n$. This is diffusion.

${py`
import numpy as np
rng = np.random.default_rng(8)
walks = rng.choice([-1, 1], size=(20000, 400)).cumsum(axis=1)
msd = (walks ** 2).mean(axis=0)
print(round(walks[:, -1].mean(), 1) == 0.0 or abs(walks[:, -1].mean()) < 0.5)
print(round(msd[99] / 100, 1), round(msd[399] / 400, 1))
# Output:
# True
# 1.0 1.0
`}

**Branching processes.** Each individual leaves a random number of offspring (Galton–Watson). Even when the mean number of offspring is above 1, a lineage can die out by chance. With Poisson offspring of mean 1.5, the extinction probability q solves $q=e^{1.5(q-1)}$:

${py`
import numpy as np
from scipy.optimize import brentq

q = brentq(lambda q: np.exp(1.5 * (q - 1)) - q, 0, 0.99)
rng = np.random.default_rng(3)
dead = 0
for _ in range(4000):
    n = 1
    for gen in range(60):
        if n == 0 or n > 500:
            break
        n = rng.poisson(1.5, n).sum()
    dead += n == 0
print(round(q, 3), abs(dead / 4000 - q) < 0.03)
# Output:
# 0.417 True
`}

**The Gillespie algorithm** simulates chemical reactions molecule by molecule (Gillespie, 1977). In a state with total reaction rate $a_0$, the waiting time to the next reaction is exponential with rate $a_0$, and reaction j occurs with probability $a_j/a_0$. Repeat.

${py`
import numpy as np

def birth_death(k, g, n0, t_end, rng):
    t, n = 0.0, n0
    while True:
        a_birth, a_death = k, g * n
        a0 = a_birth + a_death
        t += rng.exponential(1 / a0)
        if t > t_end:
            return n
        n += 1 if rng.random() < a_birth / a0 else -1

rng = np.random.default_rng(12)
final = np.array([birth_death(10.0, 1.0, 0, 20.0, rng) for _ in range(3000)])
print(round(final.mean()), round(final.var() / final.mean(), 1))
# Output:
# 10 1.0
`}

Molecules made at rate k = 10 and degraded at rate γ = 1 per molecule settle to a **Poisson** distribution with mean k/γ = 10, so variance/mean = 1 (the Fano factor). The deterministic rate equation gives only the mean; the simulation gives the **noise**, which matters when counts are small, as for many proteins in a cell.

**Design**: decide which output statistics you need, run enough realisations for a standard error you can accept, and keep the random generator explicit so every run can be reproduced.`,
    terms: [
      ['Realisation', 'One run of a stochastic simulation with one sequence of random numbers.'],
      ['Mean squared displacement', 'The average of the squared distance travelled; proportional to time for diffusion.'],
      ['Branching process', 'A model in which each individual independently produces a random number of offspring.'],
      ['Gillespie algorithm', 'An exact stochastic simulation of reacting molecules: exponential waiting times and rate-weighted choices.'],
    ],
    math: [
      [r`\langle X_n^2\rangle=n\quad(\pm1\ \text{steps})`, 'Diffusive growth of the mean squared displacement.'],
      [r`\tau\sim\text{Exp}(a_0),\quad P(\text{reaction } j)=\frac{a_j}{a_0}`, 'One Gillespie step.'],
    ],
    example: {
      title: 'Deterministic or stochastic?',
      q: 'A gene is expressed at about 5 mRNA molecules per cell. A rate equation predicts a steady 5. Why might a Gillespie simulation be more informative?',
      a: r`At such low copy numbers the Poisson fluctuations are large: the standard deviation is $\sqrt5\approx2.2$, nearly half the mean, and some cells will have 0 or 1 molecules at a given moment. Cell-to-cell variation (noise) is a measurable biological property that the deterministic model cannot show.`,
    },
    pitfall: ['A population with more than one offspring per individual on average cannot go extinct.', 'It can, by early bad luck: with Poisson(1.5) offspring a single founder’s line dies out about 42% of the time. Only the expected size grows.'],
    extension: ['Tau-leaping', 'When molecule counts are large, simulating every reaction is slow. Tau-leaping (Gillespie, 2001) advances by a fixed interval τ and fires a Poisson number of each reaction in that interval. It trades exactness for speed, and becomes the chemical Langevin equation and then the deterministic rate equation as counts grow.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(1)
steps = rng.choice([-1, 1], size=(50000, 100))
print(round((steps.sum(axis=1) ** 2).mean() / 100))
`}`, hint: 'Mean squared displacement after n steps is n.', num: 1, tol: 0, why: '⟨X²⟩ / n ≈ 1.' },
      { p: `What does this print?

${py`
k, g = 20.0, 0.5
print(k / g)
`}`, hint: 'Steady-state mean of a birth–death process.', num: 40, tol: 0, why: 'k/γ = 40 molecules.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.optimize import brentq
q = brentq(lambda q: np.exp(2.0 * (q - 1)) - q, 0, 0.99)
print(round(q, 3))
`}`, 0.203, 0.0005, r`For Poisson offspring with mean 2, $q=e^{2(q-1)}$ gives q = 0.203.`, 'Extinction probability'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(6)
waits = rng.exponential(1 / 4.0, 100000)
print(round(waits.mean(), 2))
`}`, 0.25, 0.005, 'With total rate a₀ = 4 per second, the mean waiting time is 1/4 s.', 'Waiting times'),
      nq('application', 'A random walker takes 10,000 steps of ±1 metre. What is the root-mean-square distance from the start, in metres?', 100, 0, '√10,000 = 100 m.', 'Diffusion'),
      mc('concept', 'Why is the waiting time between reactions in the Gillespie algorithm exponentially distributed?', [
        ['Reactions occur as a Poisson process with constant total rate a₀ while the state is unchanged', 'Correct.'],
        ['It is a convenient approximation', 'It is exact for well-mixed systems.'],
        ['Molecules wait a fixed time', 'Waiting times are random.'],
        ['The exponential distribution has the largest mean', 'Not the reason.'],
      ], 'Memoryless events give exponential gaps.', 'Gillespie algorithm'),
      mc('transfer', 'A conservation team wants the probability that 20 reintroduced animals die out within 50 years, given yearly survival and breeding rates. Which approach fits?', [
        ['Simulate many stochastic population trajectories and count the fraction that hit zero', 'Correct.'],
        ['Solve the deterministic growth equation once', 'Gives no extinction probability.'],
        ['Fit a straight line to the expected population', 'Ignores chance.'],
        ['Run one simulation with seed 0', 'One realisation is not a probability.'],
      ], 'Probabilities of rare outcomes need many realisations.', 'Stochastic population models'),
      mc('interpretation', 'Gillespie simulations of a protein give mean 50 and variance 250. What does a Fano factor of 5 suggest?', [
        ['Super-Poisson noise, for example production in bursts rather than one molecule at a time', 'Correct.'],
        ['The simulation is wrong because the variance must equal the mean', 'Only simple birth–death gives Fano factor 1.'],
        ['The protein is not degraded', 'Then there would be no steady state.'],
        ['There are too few realisations', 'A factor of 5 is far beyond sampling error with many runs.'],
      ], 'The Fano factor characterises noise.', 'Interpreting noise', 3),
    ],
  },
  /* ---------------- Unit 6: Data Handling ---------------- */
  {
    id: 'sci-u6-6-1',
    title: 'pandas DataFrames',
    core: r`**pandas** (McKinney, 2010) provides the **DataFrame**: a table whose columns have names and types, with an **index** labelling the rows. It is the standard tool for tabular data in Python.

${py`
import pandas as pd

df = pd.DataFrame({
    "site": ["A", "A", "B", "B", "C", "C"],
    "year": [2022, 2023, 2022, 2023, 2022, 2023],
    "species": [14, 17, 9, 8, 21, 25],
    "area_ha": [2.0, 2.0, 1.5, 1.5, 3.0, 3.0],
})
print(df.shape, list(df.columns))
print(df["species"].mean(), df.loc[df["site"] == "B", "species"].sum())
# Output:
# (6, 4) ['site', 'year', 'species', 'area_ha']
# 15.666666666666666 17
`}

**Selecting.**
- A column: \`df["species"]\` (a Series); several: \`df[["site", "species"]]\`.
- Rows by condition: \`df[df["year"] == 2023]\`; combine with \`&\`, \`|\` and parentheses.
- \`df.loc[rows, cols]\` selects by **label**, \`df.iloc[i, j]\` by **position**.

**New columns** are vectorised: \`df["density"] = df["species"] / df["area_ha"]\`.

**Split–apply–combine.** \`groupby\` splits the rows by a key, applies a summary to each group and combines the results (Wickham, 2011):

${py`
import pandas as pd
df = pd.DataFrame({"site": ["A", "A", "B", "B", "C", "C"],
                   "year": [2022, 2023, 2022, 2023, 2022, 2023],
                   "species": [14, 17, 9, 8, 21, 25]})
g = df.groupby("site")["species"].agg(["mean", "max"])
print(g.loc["C", "mean"], g["max"].idxmax())
change = df.pivot(index="site", columns="year", values="species")
print((change[2023] - change[2022]).to_dict())
# Output:
# 23.0 C
# {'A': 3, 'B': -1, 'C': 4}
`}

**Look before you analyse**: \`df.head()\`, \`df.info()\` (column types and missing counts), \`df.describe()\` (summary statistics) and \`df["col"].value_counts()\`.

**Sorting and ranking**: \`df.sort_values("species", ascending=False)\`, \`nlargest\`, \`rank\`.

**Columns are NumPy arrays underneath**: \`df["species"].to_numpy()\`. Use pandas for labelled, mixed-type tables and NumPy for large numeric arrays and linear algebra.`,
    terms: [
      ['DataFrame', 'A pandas table of named, typed columns with a row index.'],
      ['Series', 'One labelled column of a DataFrame.'],
      ['loc and iloc', 'Selection by label (loc) and by integer position (iloc).'],
      ['Group-by', 'Split–apply–combine: summarising each group of rows that share a key.'],
    ],
    math: [
      [r`\bar y_g=\frac{1}{n_g}\sum_{i\in g}y_i`, 'A group mean, as computed by groupby(...).mean().'],
      [r`\text{density}=\frac{\text{species}}{\text{area}}`, 'A vectorised derived column.'],
    ],
    example: {
      title: 'Answering a question with group-by',
      q: 'A table of bird counts has columns `observer`, `site`, `count`. How do you find which observer recorded the highest average count, and how many records each observer made?',
      a: r`\`s = df.groupby("observer")["count"].agg(["mean", "size"])\`, then \`s["mean"].idxmax()\` names the observer and \`s["size"]\` gives the number of records. Report the counts alongside the means: an observer with two records can easily have the highest mean by chance.`,
    },
    pitfall: ['df[df.year == 2023]["species"] = 0 changes the original table.', 'Chained indexing may act on a temporary copy. Use one .loc call: df.loc[df["year"] == 2023, "species"] = 0.'],
    extension: ['Tidy data', 'Wickham (2014) defined tidy data: each variable a column, each observation a row, each type of observational unit a table. Group-by, plotting and model fitting become one-liners on tidy data; topic 6.2 shows how to reshape untidy tables into this form.'],
    checks: [
      { p: `What does this print?

${py`
import pandas as pd
df = pd.DataFrame({"g": ["x", "y", "x", "y", "x"], "v": [1, 2, 3, 4, 5]})
print(df.groupby("g")["v"].sum()["x"] + len(df[df["v"] > 2]))
`}`, hint: 'Sum the x group, then count values above 2.', num: 12, tol: 0, why: 'x: 1 + 3 + 5 = 9; three values exceed 2. 9 + 3 = 12.' },
      { p: `What does this print?

${py`
import pandas as pd
df = pd.DataFrame({"a": [10, 20, 30]}, index=[2, 0, 1])
print(df.loc[0, "a"] + df.iloc[0, 0])
`}`, hint: 'loc uses the label 0; iloc uses position 0.', num: 30, tol: 0, why: 'Label 0 is the row with 20; position 0 is the row with 10. 20 + 10 = 30.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import pandas as pd
df = pd.DataFrame({"site": list("AABBC"), "n": [3, 5, 2, 8, 4], "area": [1, 1, 2, 2, 4]})
df["dens"] = df["n"] / df["area"]
print(df.groupby("site")["dens"].mean().max())
`}`, 4, 1e-9, 'Densities: A 3 and 5 (mean 4), B 1 and 4 (mean 2.5), C 1. The largest mean is 4.', 'Derived columns and groups'),
      nq('application', `What does this print?

${py`
import pandas as pd
df = pd.DataFrame({"t": [1, 2, 3, 4, 5, 6], "temp": [12.0, 15.5, 14.0, 19.5, 18.0, 21.0]})
hot = df[(df["temp"] > 14) & (df["t"] % 2 == 0)]
print(len(hot) * 100 + hot["temp"].sum())
`}`, 356, 1e-9, 'Even t with temp above 14: 15.5, 19.5 and 21.0 (sum 56); three rows: 300 + 56.', 'Boolean filtering'),
      nq('application', `What does this print?

${py`
import pandas as pd
s = pd.Series(["oak", "ash", "oak", "elm", "oak", "ash"])
vc = s.value_counts()
print(vc.iloc[0] * 10 + len(vc))
`}`, 33, 0, 'oak appears 3 times (the most) and there are 3 distinct species: 30 + 3.', 'value_counts'),
      mc('concept', 'What does `df.groupby("site")["species"].mean()` return?', [
        ['A Series indexed by site, holding each site’s mean species count', 'Correct.'],
        ['The overall mean of species', 'That would be df["species"].mean().'],
        ['A DataFrame sorted by species', 'Group-by does not sort by values.'],
        ['The first row of each site', 'That is .first().'],
      ], 'Split, apply, combine.', 'Group-by'),
      mc('transfer', 'You need each measurement expressed as a difference from its own site’s mean. Which pandas operation does this in one step?', [
        ['df["y"] - df.groupby("site")["y"].transform("mean")', 'Correct: transform returns a value per row, aligned with df.'],
        ['df["y"] - df["y"].mean()', 'Uses the overall mean.'],
        ['df.groupby("site")["y"].mean() - df["y"]', 'Shapes do not align row by row.'],
        ['df.sort_values("site")', 'Only reorders.'],
      ], 'transform broadcasts group results back to rows.', 'Group-wise centring'),
      mc('interpretation', 'df.info() shows a column “mass_g” with dtype object. What does this most likely mean?', [
        ['Some entries are not numbers (such as "n/a" or "12,5"), so pandas kept the column as strings', 'Correct: clean it before computing.'],
        ['The masses are very large', 'Size does not change dtype.'],
        ['The column is fully numeric', 'Then it would be int64 or float64.'],
        ['pandas always stores masses as objects', 'No such rule.'],
      ], 'Check dtypes before analysing.', 'Inspecting data', 3),
    ],
  },
  {
    id: 'sci-u6-6-2',
    title: 'Cleaning and Reshaping Data',
    core: r`Real data sets arrive with missing values, inconsistent labels, wrong types, duplicates and awkward layouts. Cleaning them **in code**, never by hand in the raw file, keeps every change visible and repeatable (Broman and Woo, 2018).

**Missing values.** pandas marks them as NaN (or \`pd.NA\`). \`isna()\` finds them, \`dropna()\` removes rows, \`fillna(value)\` replaces them. Most summaries skip NaN by default (\`mean\`, \`sum\`), which can hide how much is missing: always count first.

${py`
import numpy as np
import pandas as pd

raw = pd.DataFrame({
    "id": [1, 2, 2, 3, 4, 5],
    "site": ["north", "North ", "North ", "south", "SOUTH", "south"],
    "mass": ["12.5", "13.1", "13.1", "n/a", "11.9", "-999"],
})
df = raw.drop_duplicates().copy()
df["site"] = df["site"].str.strip().str.lower()
df["mass"] = pd.to_numeric(df["mass"], errors="coerce").replace(-999, np.nan)
print(len(df), df["site"].unique().tolist(), int(df["mass"].isna().sum()))
print(df.groupby("site")["mass"].mean().round(2).to_dict())
# Output:
# 5 ['north', 'south'] 2
# {'north': 12.8, 'south': 11.9}
`}

Each step solves one problem: an exact duplicate row, labels that differ by case and spaces, a text column with “n/a”, and a **sentinel value** (−999) meaning “missing”. Note that the south mean rests on one value: report n with every summary.

**Reshaping.** A **wide** table has one column per time point or condition; a **long** (tidy) table has one row per observation.
- \`melt\` turns wide into long; \`pivot\` (or \`pivot_table\` with an aggregation) turns long into wide.

${py`
import pandas as pd
wide = pd.DataFrame({"site": ["A", "B"], "2022": [14, 9], "2023": [17, 8]})
long = wide.melt(id_vars="site", var_name="year", value_name="species")
long["year"] = long["year"].astype(int)
print(long.shape, long.loc[long["year"] == 2023, "species"].sum())
back = long.pivot(index="site", columns="year", values="species")
print(back.loc["B", 2022])
# Output:
# (4, 3) 25
# 9
`}

**Combining tables.** \`pd.merge(left, right, on="key", how=...)\` joins like a database: \`"inner"\` keeps matching keys only, \`"left"\` keeps every row of the left table. Check row counts before and after a merge: duplicated keys multiply rows silently. \`pd.concat\` stacks tables with the same columns.

**Keep the raw data raw.** Read the raw file, clean in a script, write the cleaned file to a separate folder, and never edit the raw file.`,
    terms: [
      ['Missing value', 'An absent measurement, represented as NaN or pd.NA in pandas.'],
      ['Sentinel value', 'A special number such as −999 used in a file to mean “missing”.'],
      ['Wide and long format', 'One column per condition (wide) or one row per observation (long, tidy).'],
      ['Merge', 'Joining two tables on shared key columns.'],
    ],
    math: [
      [r`n_{\text{long}}=n_{\text{ids}}\times n_{\text{measured columns}}`, 'Rows after melting a complete wide table.'],
      [r`n_{\text{inner}}=\sum_k n_L(k)\,n_R(k)`, 'Rows after an inner merge: duplicated keys multiply.'],
    ],
    example: {
      title: 'A merge that grows',
      q: 'A table of 100 samples is merged with a site table on `site`. The result has 130 rows. What happened, and how do you check?',
      a: r`Some site appears more than once in the site table, so each matching sample row is repeated. Check with \`sites["site"].duplicated().sum()\` before merging, or pass \`validate="many_to_one"\` to merge, which raises an error if the right-hand keys are not unique.`,
    },
    pitfall: ['dropna() is a safe default for missing values.', 'Dropping rows can bias results when values are missing for a reason (for example, the heaviest animals broke the scale). Count what is missing, ask why, and report what you did.'],
    extension: ['Data organisation in spreadsheets', 'Broman and Woo (2018) give rules for spreadsheets that are later analysed in code: be consistent, write dates as YYYY-MM-DD, put one thing in each cell, make a rectangle, do not use colour or font as data, keep a data dictionary, and save as plain text. Following them removes most of the cleaning in this topic.'],
    checks: [
      { p: `What does this print?

${py`
import pandas as pd
s = pd.Series([4.0, None, 6.0, None, 8.0])
print(s.isna().sum() * 10 + s.mean() + s.fillna(0).mean())
`}`, hint: 'mean skips NaN; after fillna(0) the zeros count.', num: 29.6, tol: 1e-9, why: 'Two missing (20); mean of 4, 6, 8 is 6; with zeros, 18/5 = 3.6. 20 + 6 + 3.6 = 29.6.' },
      { p: `What does this print?

${py`
import pandas as pd
wide = pd.DataFrame({"id": [1, 2, 3], "t0": [5, 6, 7], "t1": [8, 9, 10], "t2": [1, 2, 3]})
long = wide.melt(id_vars="id", var_name="time", value_name="y")
print(len(long))
`}`, hint: '3 ids × 3 time columns.', num: 9, tol: 0, why: 'Nine rows, one per (id, time).' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import pandas as pd
samples = pd.DataFrame({"sid": [1, 2, 3, 4], "site": ["A", "B", "B", "C"]})
sites = pd.DataFrame({"site": ["A", "B", "B"], "habitat": ["wood", "field", "meadow"]})
inner = pd.merge(samples, sites, on="site", how="inner")
left = pd.merge(samples, sites, on="site", how="left")
print(len(inner) * 10 + len(left))
`}`, 56, 0, 'B appears twice in sites, so each B sample doubles: inner has 1 + 4 = 5 rows; left keeps C too: 6. 50 + 6 = 56.', 'Merges'),
      nq('application', `What does this print?

${py`
import pandas as pd
import numpy as np
v = pd.to_numeric(pd.Series(["3.5", "4,0", "x", "5", "-99"]), errors="coerce")
v = v.replace(-99, np.nan)
print(v.notna().sum() * 10 + v.sum())
`}`, 28.5, 1e-9, '"4,0" (comma decimal) and "x" fail to parse; −99 becomes NaN. Valid: 3.5 and 5 (2 values, sum 8.5): 20 + 8.5.', 'Type coercion'),
      nq('application', `What does this print?

${py`
import pandas as pd
long = pd.DataFrame({"site": ["A", "A", "A", "B"], "year": [1, 1, 2, 1], "n": [3, 5, 4, 7]})
t = long.pivot_table(index="site", columns="year", values="n", aggfunc="mean")
print(t.loc["A", 1] + t.isna().sum().sum())
`}`, 5, 1e-9, 'Site A, year 1 has two values (mean 4); B has no year-2 value, giving one NaN: 4 + 1 = 5.', 'Pivot tables'),
      mc('concept', 'Why should cleaning be done in a script rather than by editing the raw data file?', [
        ['Every change is recorded and can be rerun when new raw data arrive or a mistake is found', 'Correct.'],
        ['Scripts are faster than spreadsheets', 'Speed is not the main reason.'],
        ['Raw files cannot be opened in editors', 'They can.'],
        ['pandas cannot read edited files', 'It can.'],
      ], 'Cleaning is part of the analysis.', 'Reproducible cleaning'),
      mc('transfer', 'A temperature logger writes 9999 when its sensor fails. A colleague’s mean temperature for July is 412 °C. What should the cleaning step have done?', [
        ['Convert 9999 to NaN before summarising, and report how many readings were missing', 'Correct.'],
        ['Delete July', 'Loses all valid data.'],
        ['Replace 9999 with 0', 'Zero is a real temperature and biases the mean.'],
        ['Take the median instead and say nothing', 'Hides the problem.'],
      ], 'Sentinels are missing values in disguise.', 'Sentinel values'),
      mc('interpretation', 'After cleaning, 40% of the body masses are missing, mostly from one field season with a broken scale. What is the most defensible next step?', [
        ['Report the missingness and its cause, analyse with and without that season, and avoid imputing as if values were missing at random', 'Correct.'],
        ['Fill the missing masses with the overall mean and continue', 'Shrinks variance and may bias results.'],
        ['Drop the variable from the study silently', 'Hides a limitation.'],
        ['Generate plausible masses at random', 'That is fabrication.'],
      ], 'Missingness is information.', 'Handling missing data', 3),
    ],
  },
  {
    id: 'sci-u6-6-3',
    title: 'Reading Scientific Data Formats',
    core: r`Scientific data come in two broad kinds of file.

**Text formats** (CSV, TSV, JSON) are readable by people and by every tool, and survive decades. They are larger and slower, and numbers must be written with enough digits.
- \`pd.read_csv\` handles most text tables. Key options: \`sep\` (\`";"\`, \`"\t"\`), \`decimal=","\` for European files, \`comment="#"\`, \`skiprows\`, \`na_values=["n/a", -999]\`, \`parse_dates\`, \`dtype\`, \`usecols\`.
- \`json\` (standard library) or \`pd.read_json\` for nested records and metadata.

${py`
import pandas as pd

with open("probe.csv", "w", encoding="utf-8") as f:
    f.write("# station 7, units: degC\n")
    f.write("time;temp;flag\n")
    f.write("2024-05-01 00:00;12,5;ok\n")
    f.write("2024-05-01 01:00;n/a;fail\n")
    f.write("2024-05-01 02:00;11,8;ok\n")

df = pd.read_csv("probe.csv", sep=";", decimal=",", comment="#",
                 na_values=["n/a"], parse_dates=["time"])
print(df.dtypes["temp"], df["temp"].mean(), df["time"].dt.hour.max())
# Output:
# float64 12.15 2
`}

**Binary formats** store numbers exactly as in memory: smaller, faster and with no loss of precision, but they need the right library.
- NumPy’s \`.npy\` (one array) and \`.npz\` (several named arrays): \`np.save\`, \`np.savez_compressed\`, \`np.load\`.
- **HDF5** (\`h5py\`, \`pandas.HDFStore\`): large hierarchical data sets with metadata, read in slices without loading everything.
- **netCDF** (\`netCDF4\`, \`xarray\`): the standard for gridded climate and ocean data, with dimensions, units and coordinates built in (Rew and Davis, 1990).
- **Parquet** (\`df.to_parquet\`, needs \`pyarrow\`): compressed columnar tables, fast for large data frames.

${py`
import numpy as np

x = np.linspace(0, 1, 7) / 3
np.savez_compressed("run.npz", x=x, label=np.array("trial 4"))
d = np.load("run.npz")
print(sorted(d.files), np.array_equal(d["x"], x), str(d["label"]))
np.savetxt("run.txt", x, fmt="%.6f")
print(np.array_equal(np.loadtxt("run.txt"), x))
# Output:
# ['label', 'x'] True trial 4
# False
`}

Writing six decimals to text lost information; the binary round trip is exact. To keep full precision in text use \`fmt="%.17g"\` (or \`repr\`).

${py`
# not run
# (needs h5py and xarray)
import h5py
import xarray as xr
with h5py.File("big.h5", "r") as f:
    chunk = f["voltage"][0:1000]
ds = xr.open_dataset("sst.nc")
july = ds["sst"].sel(time="2020-07").mean("time")
`}

**Metadata travel with data.** Record units, the instrument, the date, processing steps and the meaning of each column, either inside the file (HDF5 attributes, netCDF attributes, a JSON header) or in a README next to it. A column called \`t\` without units is a puzzle a year later.`,
    terms: [
      ['Text format', 'A file of human-readable characters, such as CSV or JSON.'],
      ['Binary format', 'A file storing numbers in machine form, such as .npy, HDF5, netCDF or Parquet.'],
      ['Metadata', 'Data about the data: units, provenance, instrument, column meanings.'],
      ['Round trip', 'Writing data and reading them back; exact for binary formats, lossy for text written with too few digits.'],
    ],
    math: [
      [r`\text{float64}\approx 15\text{–}17\ \text{significant digits}`, 'Digits needed to write a double exactly in text (17 guarantees a round trip).'],
      [r`\text{bytes}=n\times8\ \ (\text{float64, binary})`, 'Binary size; text usually takes two to three times more.'],
    ],
    example: {
      title: 'A European CSV',
      q: 'A file opens with every number as text, such as “3,14”, and columns separated by semicolons. What options make pandas read it correctly?',
      a: r`\`pd.read_csv(path, sep=";", decimal=",")\`. Many European instruments write comma decimals and so use semicolons between fields. Check with \`df.dtypes\` afterwards: numeric columns should be float64, not object.`,
    },
    pitfall: ['Saving results as CSV with default formatting keeps them exactly.', 'Formatting with few decimals throws information away, and a column of large integers can be rounded if it passes through a float. Use binary formats for intermediate results, or write text with enough digits.'],
    extension: ['FAIR data', 'Wilkinson et al. (2016) proposed that research data be Findable, Accessible, Interoperable and Reusable: persistent identifiers, open protocols, community formats such as netCDF with standard metadata conventions, and clear licences. Choosing a documented format is the first step toward data others can reuse.'],
    checks: [
      { p: `What does this print?

${py`
import json
with open("meta.json", "w", encoding="utf-8") as f:
    json.dump({"units": "mV", "rate_hz": 20000, "channels": [1, 2, 3]}, f)
with open("meta.json", encoding="utf-8") as f:
    m = json.load(f)
print(m["rate_hz"] // 1000 + len(m["channels"]))
`}`, hint: 'JSON round-trips numbers and lists.', num: 23, tol: 0, why: '20 + 3 = 23.' },
      { p: `What does this print?

${py`
import numpy as np
a = np.arange(1_000_000, dtype=np.float64)
np.save("a.npy", a)
import os
print(round(os.path.getsize("a.npy") / 1e6))
`}`, hint: '8 bytes per float64.', num: 8, tol: 0, why: '10⁶ × 8 bytes = 8 MB, plus a small header.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import pandas as pd
with open("tab.tsv", "w", encoding="utf-8") as f:
    f.write("id\tmass\n1\t3.5\n2\t-999\n3\t4.5\n")
df = pd.read_csv("tab.tsv", sep="\t", na_values=[-999])
print(df["mass"].mean() + df["mass"].isna().sum())
`}`, 5, 1e-9, 'The tab-separated file is read with −999 as missing: mean of 3.5 and 4.5 is 4, plus 1 missing value.', 'Reading options'),
      nq('application', `What does this print?

${py`
import numpy as np
x = np.array([0.1 + 0.2, 1 / 3])
np.savetxt("full.txt", x, fmt="%.17g")
np.savetxt("short.txt", x, fmt="%.8f")
print(int(np.array_equal(np.loadtxt("full.txt"), x)) * 10 + int(np.array_equal(np.loadtxt("short.txt"), x)))
`}`, 10, 0, '17 significant digits round-trip exactly (1); 8 decimals do not (0).', 'Precision in text'),
      nq('application', 'An experiment saves 500 million float64 samples. Roughly how many gigabytes (10⁹ bytes) does the raw binary file take?', 4, 0, '5 × 10⁸ × 8 bytes = 4 × 10⁹ bytes = 4 GB.', 'File sizes'),
      mc('concept', 'Why are binary formats preferred for large intermediate numerical results?', [
        ['They store exact machine values compactly and load fast, with no parsing or rounding', 'Correct.'],
        ['They are easier for people to read', 'Text is easier to read.'],
        ['They never need a library', 'They do.'],
        ['They are the only formats journals accept', 'Journals accept many formats.'],
      ], 'Binary is exact and fast.', 'Binary formats'),
      mc('transfer', 'A climate study needs daily sea-surface temperature on a 0.25° global grid for 40 years, with coordinates and units. Which format suits it best?', [
        ['netCDF (read with xarray), the community standard for labelled gridded data', 'Correct.'],
        ['One CSV per day', 'Over 14,000 files without coordinate metadata.'],
        ['A pickle file', 'Python-specific and unsafe to load from untrusted sources.'],
        ['A spreadsheet', 'Far too large.'],
      ], 'Use the community format.', 'Choosing a format'),
      mc('interpretation', 'Re-running an analysis from saved CSV results gives slightly different final numbers than the original in-memory run. What is a likely cause?', [
        ['The CSV was written with too few digits, so the reloaded numbers differ in their last digits', 'Correct.'],
        ['CSV files change over time', 'They do not.'],
        ['pandas reads numbers randomly', 'It is deterministic.'],
        ['The computer’s arithmetic changed', 'Very unlikely.'],
      ], 'Text precision affects reproducibility.', 'Round trips', 3),
    ],
  },
];

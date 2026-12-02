import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { sqrt, exp } = Math;

/** Exact logistic solution. */
export const logisticExact = (t: number, N0 = 10, rr = 0.5, K = 1000) => K / (1 + ((K - N0) / N0) * exp(-rr * t));
/** Euler logistic trajectory as [t, N] points (N0 10, r 0.5, K 1000). */
export function logisticEuler(dt: number, tEnd = 20, N0 = 10, rr = 0.5, K = 1000): [number, number][] {
  const n = Math.round(tEnd / dt);
  let N = N0;
  const out: [number, number][] = [[0, N]];
  for (let k = 0; k < n; k++) {
    N = N + dt * rr * N * (1 - N / K);
    out.push([(k + 1) * dt, N]);
  }
  return out;
}
/** Largest |Euler − exact| over the run. */
export const eulerMaxErr = (dt: number) => Math.max(...logisticEuler(dt).map(([t, N]) => Math.abs(N - logisticExact(t))));
/** n choose 2. */
export const pairs = (n: number) => (n * (n - 1)) / 2;
/** Sum of range(1, s) divided by 10: the buggy mean of 1..10. */
export const buggyMean = (s: number) => ((s - 1) * s) / 2 / 10;

/** Programming Fundamentals benches, units 5–8. */
export const PROG_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'prog-u5-5-1',
    title: 'Choosing a File Mode',
    intro: 'Pick the right mode for each job, and order the steps of reading a file safely.',
    rounds: [
      sort('Which mode should open() use?', ['"r"', '"w"', '"a"', '"x"'], [
        ['Read yesterday’s results', 0],
        ['Write a fresh summary, replacing the old one', 1],
        ['Add one line to a running lab log', 2],
        ['Create a results file, but never overwrite an existing one', 3],
        ['Load a configuration file', 0],
        ['Record each new run at the end of history.txt', 2],
      ], 'r reads, w empties and writes, a appends, x refuses to overwrite.'),
      order('Order the steps of summing numbers stored one per line in data.txt.', [
        'with open("data.txt", encoding="utf-8") as f:',
        'for line in f:',
        'total += float(line)',
        'the with block ends and the file is closed',
        'print(total)',
      ], 'Iterate line by line inside a with block; the file closes automatically when the block ends.'),
      pick('Which statements are true?', [
        ['Opening a file with "w" empties it immediately', true],
        ['f.write(s) adds a newline automatically', false],
        ['Relative paths are resolved from the working directory', true],
        ['print(x, file=f) writes x and a newline', true],
      ], 'write writes exactly what you give it; print adds the newline.'),
    ],
  },
  {
    id: 'prog-u5-5-2',
    title: 'Tidying a Table',
    intro: 'Split a quoted CSV line correctly, and reshape a wide table into tidy rows.',
    rounds: [
      dial({
        prompt: r`A tidy table has one row per (site, year). A wide table has 4 sites and one column for each year. Set the number of years so that the tidy version has **20** rows.`,
        label: 'years', unit: '', range: [1, 12], step: 1, start: 1,
        value: (y) => 4 * y, target: 20, tol: 1,
        readout: (y) => `${4 * y} tidy rows`,
        reveal: (y) => `You chose ${y}. Tidy rows = sites × years = 4 × 5 = 20.`,
        why: 'Reshaping wide to long multiplies the rows and removes the year columns: one observation per row.',
      }),
      match('Match each CSV line with the number of fields csv.reader finds.', [
        ['a,b,c', '3 fields'],
        ['"Curie, Marie",1867', '2 fields'],
        ['x', '1 field'],
        ['1,,3,', '4 fields'],
      ], 'Quotes protect commas inside a field; empty fields still count.'),
      pick('Which statements about the csv module are true?', [
        ['It returns every field as a string', true],
        ['It converts numbers to floats automatically', false],
        ['It handles commas inside quoted fields', true],
        ['Files should be opened with newline=""', true],
      ], 'Convert types yourself, and let csv handle quoting and line endings.'),
    ],
  },
  {
    id: 'prog-u5-5-3',
    title: 'Naming the Exception',
    intro: 'Sort errors by type, order the parts of a try statement, and decide what to catch.',
    rounds: [
      sort('Which exception does each line raise?', ['TypeError', 'ValueError', 'KeyError', 'IndexError', 'ZeroDivisionError'], [
        ['"3" + 4', 0],
        ['int("abc")', 1],
        ['{"a": 1}["b"]', 2],
        ['[1, 2][5]', 3],
        ['1 / 0', 4],
        ['len(5)', 0],
        ['float("n/a")', 1],
      ], 'TypeError: wrong type; ValueError: right type, bad value; the others name what was missing.'),
      order('Order the parts of a full try statement as they appear in code.', ['try:', 'except ValueError:', 'else:', 'finally:'], 'else runs only if no exception occurred; finally always runs.'),
      pick('Which are good practice?', [
        ['Catch only the exception you can handle', true],
        ['Use a bare except: to keep the program running', false],
        ['Raise ValueError with a message when an argument is invalid', true],
        ['Keep the try block as small as possible', true],
        ['Silently return 0 on any error', false],
      ], 'Narrow handlers keep real bugs visible.'),
    ],
  },
  {
    id: 'prog-u5-5-4',
    title: 'Off by One',
    intro: 'Find the loop bound that fixes an off-by-one bug, then order a debugging session.',
    rounds: [
      dial({
        prompt: r`The mean of 1 to 10 should be **5.5**. The code computes \`sum(range(1, s)) / 10\`. Set the stop value s that makes it correct.`,
        label: 's', unit: '', range: [1, 20], step: 1, start: 10,
        value: buggyMean, target: 5.5, tol: 0.2,
        readout: (s) => `result = ${fmt(buggyMean(s), 2)}`,
        reveal: (s) => `You chose s = ${s}. range(1, 11) includes 10; range(1, 10) stops at 9 and gives 4.5.`,
        plot: { x: [1, 20], y: [0, 20], xLabel: 'stop value s', yLabel: 'computed mean', series: () => [Array.from({ length: 20 }, (_, i) => [i + 1, buggyMean(i + 1)] as [number, number])], dots: (s) => [[s, buggyMean(s)]], guides: [5.5] },
        why: 'A known answer, (n + 1)/2, exposes the bug immediately; the stop value of range is excluded.',
      }),
      order('Order a disciplined debugging session.', [
        'Reproduce the bug with the smallest input',
        'Read the traceback from the bottom',
        'Form a hypothesis about the cause',
        'Test it by printing or a breakpoint',
        'Fix the cause',
        'Add a test that would have caught it',
      ], 'Reproduce, read, hypothesise, test, fix, protect.'),
      pick('Which are classic causes of bugs?', [
        ['range(1, n) where range(1, n + 1) was meant', true],
        ['Two names for the same list', true],
        ['Comparing floats with ==', true],
        ['Using descriptive variable names', false],
      ], 'Off-by-one, aliasing and float equality are the usual suspects.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'prog-u6-6-1',
    title: 'Stepping Particles',
    intro: 'Choose a time step so a particle object moves to a target, then sort class vocabulary.',
    rounds: [
      dial({
        prompt: r`\`p = Particle(x=0, v=1)\` and \`p.step(dt)\` adds \`v * dt\` to x. After **three** calls, x should be **1.5**. Set dt.`,
        label: 'dt', unit: '', range: [0, 2], step: 0.01, start: 1,
        value: (dt) => 3 * dt, target: 1.5, tol: 0.05,
        readout: (dt) => `x = ${fmt(3 * dt, 2)}`,
        reveal: (dt) => `You chose dt = ${fmt(dt, 2)}. Three steps of 0.5 move the particle 1.5.`,
        plot: { x: [0, 3], y: [0, 6], xLabel: 'step', yLabel: 'x', series: (dt) => [Array.from({ length: 4 }, (_, k) => [k, k * dt] as [number, number])], dots: (dt) => [[3, 3 * dt]], guides: [1.5] },
        why: 'Each method call updates the object’s own state; other particles are unaffected.',
      }),
      match('Match each term with its role in class Sample.', [
        ['class Sample:', 'creates the type'],
        ['def __init__(self, conc):', 'sets up a new instance'],
        ['self.conc = conc', 'stores an instance attribute'],
        ['s = Sample(5.0)', 'creates an instance'],
        ['s.dilute(10)', 'calls a method'],
      ], 'The class is the blueprint; each instance has its own attributes.'),
      pick('Which are true?', [
        ['self is passed automatically when you call s.method()', true],
        ['Two instances share their instance attributes', false],
        ['Without __eq__, == compares identity', true],
        ['A dataclass generates __init__ and __eq__', true],
      ], 'Instances are independent; dataclasses write the boilerplate for you.'),
    ],
  },
  {
    id: 'prog-u6-6-2',
    title: 'Adding Vectors',
    intro: 'Use a Vector class with special methods to hit a target length, then match operators to methods.',
    rounds: [
      dial({
        prompt: r`\`abs(Vector(5, 0) + Vector(1, y))\` uses \`__add__\` and \`__abs__\`. Set y so the result is **10**.`,
        label: 'y', unit: '', range: [0, 15], step: 0.01, start: 1,
        value: (y) => sqrt(36 + y * y), target: 10, tol: 0.1,
        readout: (y) => `abs = ${fmt(sqrt(36 + y * y), 3)}`,
        reveal: (y) => `You chose y = ${fmt(y, 2)}. The sum is Vector(6, y), whose length is 10 when y = 8.`,
        plot: { x: [-1, 10], y: [-1, 10], xLabel: 'x', yLabel: 'y', series: (y) => [[[0, 0], [5, 0]], [[5, 0], [6, y]], [[0, 0], [6, y]]], dots: (y) => [[6, y]] },
        why: 'Special methods let your objects use Python’s operators: + calls __add__, abs calls __abs__.',
      }),
      match('Match the syntax with the special method it calls.', [
        ['a + b', '__add__'],
        ['len(obj)', '__len__'],
        ['print(obj)', '__str__'],
        ['a == b', '__eq__'],
        ['for x in obj', '__iter__'],
      ], 'The data model connects syntax to methods.'),
      sort('Inheritance (is a) or composition (has a)?', ['Inheritance', 'Composition'], [
        ['Neuron and Cell', 0],
        ['Car and Engine', 1],
        ['Experiment and Instrument', 1],
        ['SavingsAccount and Account', 0],
        ['Figure and Axes', 1],
      ], 'Inherit only for true “is a” relationships; otherwise store the other object as an attribute.'),
    ],
  },
  {
    id: 'prog-u6-6-3',
    title: 'Import Detective',
    intro: 'Trace how Python finds a module and fix the classic shadowing bug.',
    rounds: [
      order('Order what happens on the first `import stats_tools`.', [
        'Look in the folder of the running script',
        'Then search the folders in sys.path',
        'Run the module’s top-level code once',
        'Bind the name stats_tools to the module object',
      ], 'Later imports reuse the cached module and do not rerun it.'),
      pick('Your script random.py says “module random has no attribute randint”. Which are true?', [
        ['Python imported your own random.py instead of the standard module', true],
        ['Renaming the file fixes it', true],
        ['The standard library is broken', false],
        ['import * would fix it', false],
      ], 'A local file shadows a standard module of the same name.'),
      sort('What runs when other code imports this module?', ['Runs on import', 'Runs only as a script'], [
        ['def main(): ... (the definition)', 0],
        ['A print at the top level', 0],
        ['Code inside if __name__ == "__main__":', 1],
        ['import math at the top', 0],
        ['main() called inside the __main__ guard', 1],
      ], 'The guard separates library code from script behaviour.'),
    ],
  },
  {
    id: 'prog-u6-6-4',
    title: 'Counting Pairs',
    intro: 'Find how many treatments give 66 pairwise comparisons, then match tasks with standard modules.',
    rounds: [
      dial({
        prompt: r`\`math.comb(n, 2)\` counts the pairs among n treatments. Set n so there are **66** comparisons.`,
        label: 'n', unit: '', range: [2, 30], step: 1, start: 5,
        value: pairs, target: 66, tol: 2,
        readout: (n) => `comb(${n}, 2) = ${pairs(n)}`,
        reveal: (n) => `You chose n = ${n}. n(n − 1)/2 = 66 gives n = 12.`,
        plot: { x: [2, 30], y: [0, 440], xLabel: 'n', yLabel: 'pairs', series: () => [curve(pairs, 2, 30)], dots: (n) => [[n, pairs(n)]], guides: [66] },
        why: 'Pairs grow like n²/2; itertools.combinations lists them without double counting.',
      }),
      match('Match each task with a standard-library module.', [
        ['Count word frequencies', 'collections'],
        ['Days between two dates', 'datetime'],
        ['Find all sample IDs like S12 in text', 're'],
        ['A secure reset token', 'secrets'],
        ['Sample standard deviation', 'statistics'],
      ], 'Search the standard library before writing your own.'),
      pick('Which are true about random.seed(42)?', [
        ['It makes the sequence of random numbers repeatable', true],
        ['It makes the numbers safe for passwords', false],
        ['Two runs with the same seed give identical results', true],
        ['It must be called before every random number', false],
      ], 'Seeds give reproducibility, not security.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'prog-u7-7-1',
    title: 'Hunting Edge Cases',
    intro: 'Decide which tests a buggy median function fails, and pick the edge cases worth testing.',
    rounds: [
      sort('median(xs) returns sorted(xs)[len(xs) // 2]. Does each test pass or fail?', ['Passes', 'Fails'], [
        ['median([3, 1, 2]) == 2', 0],
        ['median([5]) == 5', 0],
        ['median([1, 2, 3, 4]) == 2.5', 1],
        ['median([]) raises ValueError', 1],
        ['median([7, 7, 7]) == 7', 0],
        ['median([10, 20]) == 15', 1],
      ], 'Even lengths need the average of the two middle values, and an empty list gives IndexError, not ValueError.'),
      pick('Which are edge cases for a function that averages a list?', [
        ['An empty list', true],
        ['A list with one item', true],
        ['A list of ten ordinary numbers', false],
        ['Very large and very small values together', true],
        ['Negative numbers', true],
      ], 'Edge cases sit at the boundaries of what the function must handle.'),
      order('Order the steps of test-driven development.', ['Write a test that fails', 'Write the simplest code that passes it', 'Run all the tests', 'Tidy up the code, keeping tests green'], 'Red, green, refactor.'),
    ],
  },
  {
    id: 'prog-u7-7-2',
    title: 'When Euler Overshoots',
    intro: 'Find the largest step for which a logistic update never overshoots, the invariant an assertion would guard.',
    rounds: [
      dial({
        prompt: r`With \`N = N + r * N * (1 - N / K) * dt\` (r = 0.5), the update never overshoots K as long as $r\Delta t\le1$. Set the **largest** safe dt. The plot shows N over 30 steps.`,
        label: 'dt', unit: '', range: [0.1, 7], step: 0.01, start: 6,
        value: (dt) => 0.5 * dt, target: 1, tol: 0.05,
        readout: (dt) => `r·dt = ${fmt(0.5 * dt, 2)}`,
        reveal: (dt) => `You chose dt = ${fmt(dt, 2)}. r·dt = 1 at dt = 2. Beyond that, N overshoots K, oscillates and, above r·dt = 3, can go negative: the moment an assert N >= 0 would stop the run.`,
        plot: {
          x: [0, 30], y: [-200, 1500], xLabel: 'step', yLabel: 'N',
          series: (dt) => {
            let N = 10;
            const pts: [number, number][] = [[0, N]];
            for (let k = 1; k <= 30; k++) {
              N = N + 0.5 * N * (1 - N / 1000) * dt;
              pts.push([k, Math.max(-200, Math.min(1500, N))]);
            }
            return [pts];
          },
          guides: [1000, 0],
        },
        why: 'Assertions on invariants such as N ≥ 0 catch numerical trouble at the step where it starts.',
      }),
      sort('Assert, or raise an exception?', ['assert (internal assumption)', 'raise ValueError (bad input)'], [
        ['A user typed a negative volume', 1],
        ['Probabilities computed by your code sum to 1', 0],
        ['A file contains a date in the wrong format', 1],
        ['The population in your loop stays ≥ 0', 0],
        ['A list you built is sorted before binary search', 0],
      ], 'Assert what correct code guarantees; validate what the outside world sends.'),
      pick('Which assertions are written correctly?', [
        ['assert x > 0, "x must be positive"', true],
        ['assert (x > 0, "x must be positive")', false],
        ['assert abs(sum(p) - 1) < 1e-9', true],
        ['assert sum(p) == 1.0 for floats', false],
      ], 'A tuple is always truthy, and float sums need a tolerance.'),
    ],
  },
  {
    id: 'prog-u7-7-3',
    title: 'Style Inspector',
    intro: 'Sort names by PEP 8 convention, and match style rules with their purpose.',
    rounds: [
      sort('What kind of name does PEP 8 suggest each one is?', ['function or variable', 'class', 'constant'], [
        ['compute_mean', 0],
        ['SampleTracker', 1],
        ['MAX_ITERATIONS', 2],
        ['total_mass_kg', 0],
        ['PlotStyle', 1],
        ['SPEED_OF_LIGHT', 2],
      ], 'snake_case, CapWords and UPPER_CASE.'),
      match('Match each PEP 8 rule with its section.', [
        ['4 spaces per indentation level', 'Code Lay-out'],
        ['No spaces inside brackets', 'Whitespace in Expressions and Statements'],
        ['Explain why, and keep comments up to date', 'Comments'],
        ['Use is None, not == None', 'Programming Recommendations'],
      ], 'PEP 8’s sections organise the conventions by topic.'),
      pick('Which comments add value?', [
        ['# Skip the header row', true],
        ['# Increment i by 1', false],
        ['# Concentrations are in mM, converted from µM above', true],
        ['# Loop', false],
      ], 'Comments explain intent, assumptions and units; the code says what it does.'),
    ],
  },
  {
    id: 'prog-u7-7-4',
    title: 'A Day with Git',
    intro: 'Order the everyday Git cycle, and match commands with what they do.',
    rounds: [
      order('Order the steps for recording a change.', ['Edit analysis.py', 'git status (see what changed)', 'git add analysis.py', 'git commit -m "Fix baseline window"', 'git push'], 'Edit, inspect, stage, commit, share.'),
      match('Match each command with its effect.', [
        ['git diff', 'show the changed lines'],
        ['git log', 'list earlier commits'],
        ['git switch -c new-plot', 'start a branch'],
        ['git merge new-plot', 'combine a branch into the current one'],
        ['git bisect', 'halve the history to find a bad commit'],
      ], 'A handful of commands cover most daily work.'),
      pick('Which belong in a .gitignore file?', [
        ['__pycache__/', true],
        ['analysis.py', false],
        ['api_keys.env', true],
        ['README.md', false],
        ['huge_generated_output.csv', true],
      ], 'Ignore generated files, large outputs and secrets; commit source code and documentation.'),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'prog-u8-8-1',
    title: 'Building Arrays',
    intro: 'Choose how many points np.linspace needs for a given spacing, then match array operations.',
    rounds: [
      dial({
        prompt: r`\`np.linspace(0, 1, num)\` spaces num points evenly from 0 to 1 inclusive. Set num so the spacing is **0.05**.`,
        label: 'num', unit: '', range: [2, 50], step: 1, start: 5,
        value: (n) => 1 / (n - 1), target: 0.05, tol: 0.002,
        readout: (n) => `spacing = ${fmt(1 / (n - 1), 4)}`,
        reveal: (n) => `You chose num = ${n}. Spacing = 1/(num − 1), so 21 points give 0.05: both ends are included.`,
        plot: { x: [2, 50], y: [0, 0.5], xLabel: 'num', yLabel: 'spacing', series: () => [curve((n) => 1 / (n - 1), 2, 50)], dots: (n) => [[n, 1 / (n - 1)]], guides: [0.05] },
        why: 'linspace counts points and includes the end; arange counts steps and excludes it. Off-by-one again!',
      }),
      match('For m = np.arange(6).reshape(2, 3), match each expression with its value.', [
        ['m.shape', '(2, 3)'],
        ['m[1, 2]', '5'],
        ['m.sum(axis=0)', '[3, 5, 7]'],
        ['m.sum(axis=1)', '[3, 12]'],
        ['(m > 2).sum()', '3'],
      ], 'axis=0 goes down the columns; axis=1 along the rows.'),
      pick('Which statements are true?', [
        ['An array slice is a view of the same data', true],
        ['np.array([1, 2]) * 2 gives [2, 4]', true],
        ['[1, 2] * 2 gives [2, 4]', false],
        ['np.nanmean ignores NaN values', true],
      ], 'Arrays compute elementwise; lists repeat. Slices share memory.'),
    ],
  },
  {
    id: 'prog-u8-8-2',
    title: 'Saving a Figure',
    intro: 'Set the resolution of a saved figure, then choose the right plot for each question.',
    rounds: [
      dial({
        prompt: r`A figure is 6 inches wide. \`fig.savefig("fig.png", dpi=d)\` makes it 6 × d pixels wide. Set d so the image is **900 pixels** wide.`,
        label: 'dpi', unit: '', range: [50, 400], step: 1, start: 72,
        value: (d) => 6 * d, target: 900, tol: 10,
        readout: (d) => `${6 * d} px wide`,
        reveal: (d) => `You chose ${d} dpi. 900 / 6 = 150 dpi.`,
        why: 'Pixels = inches × dpi. For print, prefer vector PDF, which has no fixed resolution.',
      }),
      sort('Which plot fits the question?', ['Line plot', 'Scatter plot', 'Histogram', 'Strip plot of points'], [
        ['How does the temperature change over a day?', 0],
        ['Is body mass related to metabolic rate?', 1],
        ['What is the distribution of 1000 reaction times?', 2],
        ['Do two groups of 6 mice differ?', 3],
        ['How does a population grow in a simulation?', 0],
        ['Are leaf length and width correlated?', 1],
      ], 'Match the plot to the data and the question; show every point when samples are small.'),
      pick('Which belong on every scientific figure?', [
        ['Axis labels with units', true],
        ['A legend or direct labels for multiple series', true],
        ['3D shading on bar charts', false],
        ['A statement of what error bars show', true],
      ], 'Clarity and honesty first; decoration last.'),
    ],
  },
  {
    id: 'prog-u8-8-3',
    title: 'Simulating Logistic Growth',
    intro: 'Choose a time step so Euler’s method matches the exact logistic curve to a given accuracy.',
    rounds: [
      dial({
        prompt: r`Euler’s method simulates $dN/dt=rN(1-N/K)$ (N₀ = 10, r = 0.5, K = 1000) to t = 20. Set the **largest** Δt whose maximum error against the exact solution is **10** individuals.`,
        label: 'Δt', unit: '', range: [0.01, 1], step: 0.001, start: 0.5,
        value: eulerMaxErr, target: 10, tol: 1,
        readout: (dt) => `max error = ${fmt(eulerMaxErr(dt), 1)}`,
        reveal: (dt) => `You chose Δt = ${fmt(dt, 3)}. The error is about 200·Δt, so Δt ≈ 0.05 gives 10. Halving Δt halves the error: Euler’s method is first order.`,
        plot: { x: [0, 20], y: [0, 1100], xLabel: 't', yLabel: 'N', series: (dt) => [curve((t) => logisticExact(t), 0, 20), logisticEuler(dt)], guides: [1000] },
        why: 'Checking a simulation against an exact solution, and checking that the error shrinks with the step, is how you verify code.',
      }),
      order('Order the steps of building a trustworthy simulation.', [
        'Write the model equation',
        'Discretise it (choose a step rule)',
        'Code it as a function with parameters',
        'Verify against an exact or limiting case',
        'Check that the error shrinks as Δt shrinks',
        'Explore new parameters',
      ], 'Verification comes before exploration.'),
      pick('Which are true of the logistic map x → ρx(1 − x)?', [
        ['For ρ = 2.8 it settles to a single value', true],
        ['For ρ = 3.2 it alternates between two values', true],
        ['Its behaviour never depends on ρ', false],
        ['Near ρ = 3.57 it becomes chaotic', true],
      ], 'May (1976) showed that this simple map can be periodic or chaotic depending on ρ.'),
    ],
  },
  {
    id: 'prog-u8-8-4',
    title: 'How Many Runs?',
    intro: 'Plan the number of simulation runs needed for a target precision, then order a reproducible report.',
    rounds: [
      dial({
        prompt: r`A simulated proportion near 0.5 has standard error $\sqrt{0.25/n}$. Set the number of runs n that gives a standard error of **0.01**.`,
        label: 'n', unit: ' runs', range: [100, 10000], step: 50, start: 400,
        value: (n) => sqrt(0.25 / n), target: 0.01, tol: 0.0004,
        readout: (n) => `SE = ${fmt(sqrt(0.25 / n), 4)}`,
        reveal: (n) => `You chose ${n} runs. 0.25/n = 10⁻⁴ gives n = 2500: four times the runs halve the error.`,
        plot: { x: [100, 10000], y: [0, 0.05], xLabel: 'runs n', yLabel: 'standard error', series: () => [curve((n) => sqrt(0.25 / n), 100, 10000)], dots: (n) => [[n, sqrt(0.25 / n)]], guides: [0.01] },
        why: 'Precision improves only as 1/√n, so plan the number of runs before you start.',
      }),
      order('Order the sections of a short computational report.', ['Question', 'Model and parameters (with units and seed)', 'Software and versions', 'Results with uncertainty', 'Checks and verification', 'Limitations'], 'A reader should be able to rerun and judge the work from the report alone.'),
      pick('Which practices make results reproducible?', [
        ['Recording the random seed', true],
        ['Editing the raw data by hand before analysis', false],
        ['Keeping code under version control', true],
        ['Generating figures from scripts', true],
        ['Reporting 6 decimal places from 200 runs', false],
      ], 'Sandve et al. (2013): track how every result was produced and avoid manual steps.'),
    ],
  },
];


import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { log2, sqrt, pow, floor } = Math;

/** Fibonacci pair after n updates a, b = b, a + b from (1, 1): returns b. */
export const fibB = (n: number) => {
  let a = 1;
  let b = 1;
  for (let k = 0; k < n; k++) [a, b] = [b, a + b];
  return b;
};
/** Number of calls made by naive recursive fib(n). */
export const fibCalls = (n: number): number => {
  const c = [1, 1];
  for (let k = 2; k <= n; k++) c.push(c[k - 1] + c[k - 2] + 1);
  return c[n];
};
/** len(range(start, stop, step)) for a positive step. */
export const rangeLen = (start: number, stop: number, step: number) => Math.max(0, Math.ceil((stop - start) / step));
/** Sum of the multiples of k in range(1, 20). */
export const multSum = (k: number) => {
  let s = 0;
  for (let x = 1; x < 20; x++) if (x % k === 0) s += x;
  return s;
};

/** Programming Fundamentals benches, units 1–4. */
export const PROG_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'prog-u1-1-1',
    title: 'How Many Guesses?',
    intro: 'Size a search space for a halving algorithm, then sort instructions into the five kinds every program uses.',
    rounds: [
      dial({
        prompt: r`A halving search needs $\log_2 n$ guesses to pin down one of n possibilities. Set n so that it needs **exactly 10** guesses.`,
        label: 'n', unit: '', range: [2, 4096], step: 1, start: 100,
        value: (n) => log2(n), target: 10, tol: 0.05,
        readout: (n) => `log₂ n = ${fmt(log2(n), 3)}`,
        reveal: (n) => `You chose n = ${n}. The answer is n = 2¹⁰ = 1024: each guess halves the range, so 10 guesses cover 1024 possibilities.`,
        plot: { x: [2, 4096], y: [0, 13], xLabel: 'possibilities n', yLabel: 'guesses log₂ n', series: () => [curve(log2, 2, 4096)], dots: (n) => [[n, log2(n)]], guides: [10] },
        why: 'Doubling the possibilities adds only one guess. This logarithmic growth is why binary search is fast on huge sorted data.',
      }),
      sort('Which kind of instruction is each step?', ['Input', 'Output', 'Arithmetic', 'Conditional', 'Repetition'], [
        ['Read the temperature from a sensor', 0],
        ['Show the result on screen', 1],
        ['Multiply the dose by the mass', 2],
        ['If the value is negative, warn', 3],
        ['Do this for every file in the folder', 4],
        ['Save the table to disk', 1],
        ['Ask the user for a name', 0],
      ], 'Every program is assembled from these five building blocks.'),
      pick('Which are semantic errors (the program runs but gives a wrong answer)?', [
        ['Averaging the wrong column', true],
        ['Forgetting a closing bracket', false],
        ['Using < where <= was meant', true],
        ['Dividing by zero', false],
      ], 'A missing bracket is a syntax error and division by zero a runtime error; both stop the program. Semantic errors run silently.'),
    ],
  },
  {
    id: 'prog-u1-1-2',
    title: 'Three Ways to Run Python',
    intro: 'Make a script print the right value, then sort features of the REPL, scripts and notebooks.',
    rounds: [
      dial({
        prompt: r`The script prints \`c * 9 / 5 + 32\`. Set the Celsius value c so that it prints **100 °F** (a hot summer day).`,
        label: 'c', unit: ' °C', range: [-50, 100], step: 0.01, start: 0,
        value: (c) => (c * 9) / 5 + 32, target: 100, tol: 0.5,
        readout: (c) => `prints ${fmt((c * 9) / 5 + 32, 2)}`,
        reveal: (c) => `You chose ${fmt(c, 2)} °C. 100 °F is (100 − 32) × 5/9 = 37.78 °C.`,
        plot: { x: [-50, 100], y: [-60, 220], xLabel: '°C', yLabel: '°F', series: () => [curve((c) => (c * 9) / 5 + 32, -50, 100)], dots: (c) => [[c, (c * 9) / 5 + 32]], guides: [100] },
        why: 'Inverting a formula by hand and checking it by running the code is the habit of every careful programmer.',
      }),
      sort('Where does each statement hold?', ['REPL', 'Script', 'Notebook'], [
        ['Shows the value of a bare expression after each line', 0],
        ['Runs top to bottom and stops', 1],
        ['Cells can be run in any order', 2],
        ['Shows only what you print', 1],
        ['Mixes code, text and plots in one document', 2],
        ['Ideal for trying one quick idea', 0],
      ], 'All three run the same interpreter; they differ in how code is entered and shown.'),
      order('Put the steps for sharing a notebook safely in order.', [
        'Restart the kernel',
        'Run all cells from the top',
        'Check every output and fix errors',
        'Record package versions at the top',
        'Share the notebook',
      ], 'Restart and Run All removes hidden state, so the shared notebook runs for others.'),
    ],
  },
  {
    id: 'prog-u1-1-3',
    title: 'Minutes and Seconds',
    intro: 'Find the divisor that splits 1000 seconds correctly, then classify values by type.',
    rounds: [
      dial({
        prompt: r`The display shows \`(1000 // b) * 100 + 1000 % b\`: quotient, then remainder. Find the divisor b that turns 1000 seconds into **16 minutes 40 seconds** (shown as 1640).`,
        label: 'b', unit: '', range: [1, 200], step: 1, start: 10,
        value: (b) => floor(1000 / b) * 100 + (1000 % b), target: 1640, tol: 5,
        readout: (b) => `display ${floor(1000 / b) * 100 + (1000 % b)}`,
        reveal: (b) => `You chose b = ${b}. Seconds per minute: b = 60 gives 1000 // 60 = 16 and 1000 % 60 = 40.`,
        why: 'Floor division and remainder always fit together: a = (a // b)·b + a % b.',
      }),
      sort('What type is each value?', ['int', 'float', 'str', 'bool'], [
        ['7 // 2', 0],
        ['7 / 7', 1],
        ['"42"', 2],
        ['3 < 5', 3],
        ['2 ** 100', 0],
        ['1e-3', 1],
        ['str(4)', 2],
      ], '/ always gives a float; // of ints gives an int; quotes make a string.'),
      pick('Which expressions evaluate to True?', [
        ['abs((0.1 + 0.2) - 0.3) < 1e-9', true],
        ['0.1 + 0.2 == 0.3', false],
        ['-7 // 2 == -4', true],
        ['2 ** 3 ** 2 == 64', false],
        ['int(3.9) == 3', true],
      ], 'Floats need tolerances, // rounds down, ** associates to the right, and int truncates.'),
    ],
  },
  {
    id: 'prog-u1-1-4',
    title: 'Tracing Swaps',
    intro: 'Run the Fibonacci swap until it reaches a target, then trace assignments by hand.',
    rounds: [
      dial({
        prompt: r`Starting from \`a, b = 1, 1\`, the update \`a, b = b, a + b\` runs n times. Set n so that **b = 89**.`,
        label: 'n', unit: '', range: [0, 15], step: 1, start: 2,
        value: fibB, target: 89, tol: 4,
        readout: (n) => `b = ${fibB(n)}`,
        reveal: (n) => `You chose n = ${n}. b goes 2, 3, 5, 8, 13, 21, 34, 55, 89, so n = 9.`,
        plot: { x: [0, 15], y: [0, 1000], xLabel: 'updates n', yLabel: 'b', series: () => [Array.from({ length: 16 }, (_, k) => [k, fibB(k)] as [number, number])], dots: (n) => [[n, fibB(n)]], guides: [89] },
        why: 'Simultaneous assignment evaluates the whole right side first, so no temporary variable is needed.',
      }),
      order('Order the lines so that x ends up as 12 and y as 4. Start: x = 3.', [
        'y = x + 1',
        'x = x * y',
        'x = x - y + 4',
      ], 'x = 3; y = 4; x = 12; then x = 12 − 4 + 4 = 12. Tracing line by line confirms it.'),
      pick('Which are valid Python names?', [
        ['speed_m_per_s', true],
        ['2nd_try', false],
        ['_cache', true],
        ['class', false],
        ['totalMass', true],
      ], 'Letters, digits and underscores, not starting with a digit, and not a keyword. totalMass is valid, though PEP 8 prefers total_mass.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'prog-u2-2-1',
    title: 'Setting a Pass Mark',
    intro: 'Choose a pass mark by counting True values, then simplify conditions with De Morgan’s laws.',
    rounds: [
      dial({
        prompt: r`For scores [55, 72, 90, 48, 81], \`sum(s >= t for s in scores)\` counts the passes. Set a whole-number pass mark t for which **exactly 3** students pass.`,
        label: 't', unit: '', range: [40, 100], step: 1, start: 40,
        value: (t) => [55, 72, 90, 48, 81].filter((s) => s >= t).length, target: 3, tol: 0.4,
        readout: (t) => `${[55, 72, 90, 48, 81].filter((s) => s >= t).length} pass`,
        reveal: (t) => `You chose t = ${t}. Any t from 56 to 72 passes exactly 72, 81 and 90. At 72 the student with 72 still passes, because the comparison is >=; at 73 only two pass.`,
        why: 'True counts as 1, so summing comparisons counts how many hold. The boundary belongs to whichever side the operator includes.',
      }),
      match('Match each expression with an equivalent one.', [
        ['not (a and b)', 'not a or not b'],
        ['not (a or b)', 'not a and not b'],
        ['0 <= x < 10', '0 <= x and x < 10'],
        ['x == 1 or x == 2', 'x in (1, 2)'],
      ], 'De Morgan’s laws swap and/or when negating; chained comparisons expand into and.'),
      sort('Is each value truthy or falsy?', ['Truthy', 'Falsy'], [
        ['[0]', 0],
        ['0.0', 1],
        ['"False"', 0],
        ['None', 1],
        ['""', 1],
        ['-1', 0],
      ], 'Zero, empty containers and None are falsy; a non-empty list or string is truthy whatever it contains.'),
    ],
  },
  {
    id: 'prog-u2-2-2',
    title: 'Grading Machine',
    intro: 'Put the tests of a grading chain in the right order and route marks to grades.',
    rounds: [
      order('Order the tests of an if/elif chain so every mark gets the right grade (A ≥ 90, B ≥ 75, C ≥ 60, else F).', [
        'if m >= 90: grade = "A"',
        'elif m >= 75: grade = "B"',
        'elif m >= 60: grade = "C"',
        'else: grade = "F"',
      ], 'Testing from the highest bound down means each test needs only a lower bound, and the first true one wins.'),
      sort('Which grade does the chain give?', ['A', 'B', 'C', 'F'], [
        ['90', 0],
        ['89.9', 1],
        ['75', 1],
        ['74.5', 2],
        ['60', 2],
        ['59', 3],
        ['100', 0],
      ], 'A boundary value belongs to the higher grade, because the tests use >=.'),
      pick('Which statements about if/elif/else are true?', [
        ['Exactly one branch of an if/elif/else chain runs', true],
        ['Separate if statements can all run', true],
        ['elif conditions are checked even after a true one', false],
        ['Indentation decides which lines belong to a branch', true],
        ['else needs a condition', false],
      ], 'A chain stops at its first true condition; else catches the rest.'),
    ],
  },
  {
    id: 'prog-u2-2-3',
    title: 'Doubling Your Money',
    intro: 'Tune an interest rate so a while loop doubles a balance in ten years, then repair loops that never end.',
    rounds: [
      dial({
        prompt: r`\`while years < 10: balance *= 1 + rate / 100\`. Starting from 1000, set the **rate** so the balance reaches **2000** after 10 years.`,
        label: 'rate', unit: ' %', range: [0, 15], step: 0.01, start: 3,
        value: (p) => 1000 * pow(1 + p / 100, 10), target: 2000, tol: 10,
        readout: (p) => `balance = ${fmt(1000 * pow(1 + p / 100, 10), 1)}`,
        reveal: (p) => `You chose ${fmt(p, 2)}%. Doubling in 10 years needs 2^(1/10) − 1 = 7.18% per year (the “rule of 72” says about 7.2).`,
        plot: { x: [0, 10], y: [0, 4100], xLabel: 'year', yLabel: 'balance', series: (p) => [curve((t) => 1000 * pow(1 + p / 100, t), 0, 10)], dots: (p) => [[10, 1000 * pow(1 + p / 100, 10)]], guides: [2000] },
        why: 'A while loop repeats a multiplication; the result is exponential growth.',
      }),
      sort('Does the loop terminate?', ['Terminates', 'Runs forever'], [
        ['n = 10; while n > 0: n -= 1', 0],
        ['n = 10; while n > 0: n += 1', 1],
        ['n = 1; while n < 100: n *= 2', 0],
        ['x = 0.0; while x != 1.0: x += 0.1', 1],
        ['while True: if done(): break', 0],
        ['i = 0; while i < 5: print(i)', 1],
      ], 'Something the condition depends on must move toward the exit. Floats stepping by 0.1 skip exactly 1.0.'),
      pick('Which are good stopping rules for an iterative calculation?', [
        ['Stop when the change is below a tolerance', true],
        ['Stop after a maximum number of passes', true],
        ['Stop when x == the exact answer as a float', false],
        ['Never stop; the answer gets better', false],
      ], 'Combine a tolerance with a safety limit on the number of passes.'),
    ],
  },
  {
    id: 'prog-u2-2-4',
    title: 'Counting Passes',
    intro: 'Choose a range step that gives an exact number of loop passes, then count nested loops.',
    rounds: [
      dial({
        prompt: r`\`for k in range(0, 100, s):\` runs once per number in the range. Set the step s so the loop runs **exactly 15** times.`,
        label: 's', unit: '', range: [1, 30], step: 1, start: 1,
        value: (s) => rangeLen(0, 100, s), target: 15, tol: 0.4,
        readout: (s) => `${rangeLen(0, 100, s)} passes`,
        reveal: (s) => `You chose s = ${s}. range(0, 100, 7) is 0, 7, …, 98: ⌈100/7⌉ = 15 numbers.`,
        plot: { x: [1, 30], y: [0, 100], xLabel: 'step s', yLabel: 'passes', series: () => [Array.from({ length: 30 }, (_, i) => [i + 1, rangeLen(0, 100, i + 1)] as [number, number])], dots: (s) => [[s, rangeLen(0, 100, s)]], guides: [15] },
        why: 'range(a, b, s) has ⌈(b − a)/s⌉ numbers; the stop value is never included.',
      }),
      match('Match each range with its contents.', [
        ['range(5)', '0, 1, 2, 3, 4'],
        ['range(2, 6)', '2, 3, 4, 5'],
        ['range(10, 0, -3)', '10, 7, 4, 1'],
        ['range(1, 10, 4)', '1, 5, 9'],
      ], 'Start included, stop excluded, step added each time.'),
      sort('How many times does the innermost body run?', ['10', '16', '25'], [
        ['for i in range(5): for j in range(i): ...', 0],
        ['for i in range(4): for j in range(4): ...', 1],
        ['for i in range(5): for j in range(5): ...', 2],
        ['for i in range(10): ... (one loop)', 0],
        ['for i in range(2): for j in range(8): ...', 1],
      ], 'Nested loops multiply; triangular loops give n(n − 1)/2.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'prog-u3-3-1',
    title: 'A Function for BMI',
    intro: 'Call a function with different arguments to hit a target, then separate defining from calling.',
    rounds: [
      dial({
        prompt: r`\`def bmi(mass_kg, height_m): return mass_kg / height_m ** 2\`. For a 70 kg person, set the height at which \`bmi(70, h)\` returns **22**.`,
        label: 'h', unit: ' m', range: [1.4, 2.1], step: 0.001, start: 1.6,
        value: (h) => 70 / (h * h), target: 22, tol: 0.1,
        readout: (h) => `bmi = ${fmt(70 / (h * h), 2)}`,
        reveal: (h) => `You chose ${fmt(h, 3)} m. Solving 70/h² = 22 gives h = √(70/22) = 1.784 m.`,
        plot: { x: [1.4, 2.1], y: [10, 40], xLabel: 'height (m)', yLabel: 'bmi(70, h)', series: () => [curve((h) => 70 / (h * h), 1.4, 2.1)], dots: (h) => [[h, 70 / (h * h)]], guides: [22] },
        why: 'A function is a reusable rule: the same definition answers every call.',
      }),
      sort('Does the line define the function or call it?', ['Defines', 'Calls'], [
        ['def area(w, h):', 0],
        ['area(3, 4)', 1],
        ['x = area(2, 5) + 1', 1],
        ['def greet():', 0],
        ['print(area(1, 1))', 1],
      ], 'def only creates the function; its body runs on each call.'),
      pick('Which are good reasons to write a function?', [
        ['The same calculation appears in several places', true],
        ['You want to test a piece of logic on known cases', true],
        ['You want to hide inputs in global variables', false],
        ['A long block does one nameable job', true],
      ], 'Name, reuse, test and abstract; never rely on hidden globals.'),
    ],
  },
  {
    id: 'prog-u3-3-2',
    title: 'Powers and Defaults',
    intro: 'Pass an exponent argument to reach a target, then match calls to the values they bind.',
    rounds: [
      dial({
        prompt: r`\`def power(base, exp=2): return base ** exp\`. Call \`power(2, exp=e)\` and set e so the result is **1000**.`,
        label: 'e', unit: '', range: [0, 12], step: 0.001, start: 2,
        value: (e) => pow(2, e), target: 1000, tol: 5,
        readout: (e) => `power(2, exp=${fmt(e, 3)}) = ${fmt(pow(2, e), 1)}`,
        reveal: (e) => `You chose e = ${fmt(e, 3)}. 2^e = 1000 needs e = log₂ 1000 = 9.966.`,
        plot: { x: [0, 12], y: [0, 4100], xLabel: 'exp', yLabel: '2 ** exp', series: () => [curve((e) => pow(2, e), 0, 12)], dots: (e) => [[e, pow(2, e)]], guides: [1000] },
        why: 'Keyword arguments name what they set; defaults fill in the rest.',
      }),
      match('For def f(a, b=3, c=5), match each call with the values of (a, b, c).', [
        ['f(1)', '(1, 3, 5)'],
        ['f(1, c=9)', '(1, 3, 9)'],
        ['f(1, 2)', '(1, 2, 5)'],
        ['f(c=0, a=4)', '(4, 3, 0)'],
      ], 'Positional by order, keywords by name, defaults for the rest.'),
      pick('Which are true about def add(x, items=[])?', [
        ['The default list is created once, when the function is defined', true],
        ['Each call gets a fresh empty list', false],
        ['Using items=None and creating the list inside fixes it', true],
        ['Calls that pass their own list are unaffected', true],
      ], 'Mutable defaults are shared between calls that rely on them.'),
    ],
  },
  {
    id: 'prog-u3-3-3',
    title: 'Where Does Python Look?',
    intro: 'Put the scope lookup in order and decide which value each name refers to.',
    rounds: [
      order('Order the places Python searches for a name.', ['Local (the current function)', 'Enclosing (outer functions)', 'Global (the module)', 'Built-in (len, print, …)'], 'The LEGB rule: the first match wins.'),
      sort('x = "G" at module level; def outer(): x = "E"; def inner(): ... Which value does inner see?', ['"E"', '"G"', 'Error'], [
        ['inner just returns x', 0],
        ['inner declares global x and returns it', 1],
        ['inner does x = x + "!" without declarations', 2],
        ['inner declares nonlocal x and returns it', 0],
        ['outer is defined without its own x; inner returns x', 1],
      ], 'Assignment makes a name local to the whole function, so reading it first raises UnboundLocalError.'),
      pick('Which statements are true?', [
        ['A closure remembers the variables of the function it was defined in', true],
        ['Each call of a function gets fresh local variables', true],
        ['list = [1, 2] at module level hides the built-in list', true],
        ['global variables make functions easier to test', false],
      ], 'Pass values in and return results; keep globals rare.'),
    ],
  },
  {
    id: 'prog-u3-3-4',
    title: 'The Cost of Naive Recursion',
    intro: 'Watch how many calls naive Fibonacci makes, then put a recursive call’s life cycle in order.',
    rounds: [
      dial({
        prompt: r`Naive \`fib(n)\` calls itself twice per call. Set n so that it makes **21,891** calls in total.`,
        label: 'n', unit: '', range: [1, 30], step: 1, start: 10,
        value: fibCalls, target: 21891, tol: 100,
        readout: (n) => `${fibCalls(n).toLocaleString('en-GB')} calls`,
        reveal: (n) => `You chose n = ${n}. fib(20) makes 21,891 calls; each step up multiplies the count by about 1.6.`,
        plot: { x: [1, 30], y: [0, 7], xLabel: 'n', yLabel: 'log₁₀ calls', series: () => [Array.from({ length: 30 }, (_, i) => [i + 1, Math.log10(fibCalls(i + 1))] as [number, number])], dots: (n) => [[n, Math.log10(fibCalls(n))]], guides: [Math.log10(21891)] },
        why: 'The calls grow exponentially because the same values are recomputed; lru_cache reduces the work to one call per value.',
      }),
      order('Order what happens when factorial(2) runs (base case n == 0).', [
        'factorial(2) calls factorial(1)',
        'factorial(1) calls factorial(0)',
        'factorial(0) returns 1',
        'factorial(1) returns 1 × 1',
        'factorial(2) returns 2 × 1',
      ], 'Calls stack up until the base case, then results return in reverse order.'),
      pick('Which recursive functions are guaranteed to stop for n ≥ 0?', [
        ['if n == 0: return 0; return f(n - 1)', true],
        ['if n == 0: return 0; return f(n + 1)', false],
        ['if n < 2: return n; return f(n - 1) + f(n - 2)', true],
        ['return f(n // 2)', false],
      ], 'A base case must exist and every call must move toward it.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'prog-u4-4-1',
    title: 'Slicing a Word',
    intro: 'Choose a slice end that cuts out exactly “synth”, then match string operations with their results.',
    rounds: [
      dial({
        prompt: r`\`s = "photosynthesis"\`. Set the end index b so that \`s[5:b]\` is **"synth"**, 5 characters long.`,
        label: 'b', unit: '', range: [5, 14], step: 1, start: 14,
        value: (b) => Math.min(b, 14) - 5, target: 5, tol: 0.4,
        readout: (b) => `s[5:${b}] = "${'photosynthesis'.slice(5, b)}"`,
        reveal: (b) => `You chose b = ${b}. s[5:10] is "synth": the slice stops before index 10, so its length is 10 − 5.`,
        why: 'A slice s[a:b] has b − a characters; the end is excluded.',
      }),
      match('Match each expression with its value.', [
        ['"banana".count("a")', '3'],
        ['"banana".find("n")', '2'],
        ['"banana"[::-1]', '"ananab"'],
        ['"a,b,c".split(",")', '["a", "b", "c"]'],
        ['"-".join(["x", "y"])', '"x-y"'],
      ], 'Methods return new values; the original string never changes.'),
      pick('Which format specifications print 0.4 as “40%”?', [
        ['f"{0.4:.0%}"', true],
        ['f"{0.4:.1f}%"', false],
        ['f"{0.4 * 100:.0f}%"', true],
        ['str(0.4) + "%"', false],
      ], ':.0% multiplies by 100 and adds the sign; the other two print “0.4%”.'),
    ],
  },
  {
    id: 'prog-u4-4-2',
    title: 'Stacks and Aliases',
    intro: 'Evaluate an expression with a stack, then sort list operations by cost and spot aliasing.',
    rounds: [
      order('Order the stack operations that evaluate (3 + 4) × 2 written as 3 4 + 2 *.', [
        'push 3',
        'push 4',
        'pop 4 and 3, push 7',
        'push 2',
        'pop 2 and 7, push 14',
      ], 'Reverse Polish notation needs no brackets: a list used as a stack does the work.'),
      sort('How does the cost grow with the list length n?', ['Constant time', 'Grows with n'], [
        ['lst.append(x)', 0],
        ['lst.pop()', 0],
        ['lst.pop(0)', 1],
        ['lst.insert(0, x)', 1],
        ['x in lst', 1],
        ['lst[i]', 0],
      ], 'Working at the end is cheap; working at the front shifts everything, and membership searches every item.'),
      pick('After a = [1, 2]; b = a; c = a[:]; b.append(3), which are true?', [
        ['a is [1, 2, 3]', true],
        ['c is [1, 2, 3]', false],
        ['a is b', true],
        ['a == c', false],
      ], 'b is an alias of a; c is a separate copy taken before the append.'),
    ],
  },
  {
    id: 'prog-u4-4-3',
    title: 'Points and Records',
    intro: 'Place a point with tuple unpacking at a given distance, then rank records by several keys.',
    rounds: [
      dial({
        prompt: r`\`a, b = (0, 0), (6, y)\` and \`math.dist(a, b)\`. Set y so the distance is **10**.`,
        label: 'y', unit: '', range: [0, 15], step: 0.01, start: 2,
        value: (y) => sqrt(36 + y * y), target: 10, tol: 0.1,
        readout: (y) => `dist = ${fmt(sqrt(36 + y * y), 3)}`,
        reveal: (y) => `You chose y = ${fmt(y, 2)}. √(6² + 8²) = 10, the 6-8-10 right triangle.`,
        plot: { x: [0, 15], y: [0, 17], xLabel: 'y', yLabel: 'distance', series: () => [curve((y) => sqrt(36 + y * y), 0, 15)], dots: (y) => [[y, sqrt(36 + y * y)]], guides: [10] },
        why: 'Tuples are natural records for coordinates; unpacking names their parts.',
      }),
      order('Rank the results (score, time) with higher scores first and, for ties, shorter times first.', ['(95, 61)', '(90, 47)', '(90, 52)', '(85, 40)'], 'Sorting by the key (−score, time) uses tuple comparison for the tie-break.'),
      pick('Which can be dictionary keys?', [
        ['("Ankara", "İzmir")', true],
        ['["Ankara", "İzmir"]', false],
        ['(1, (2, 3))', true],
        ['(1, [2, 3])', false],
        ['"Ankara"', true],
      ], 'Keys must be hashable: tuples qualify only if everything inside them is immutable.'),
    ],
  },
  {
    id: 'prog-u4-4-4',
    title: 'Overlapping Classes',
    intro: 'Use inclusion–exclusion to find an overlap, then choose the right container for each job.',
    rounds: [
      dial({
        prompt: r`Course A has 4 students and course B has 3. Set the overlap \`len(A & B)\` so that \`len(A | B)\` is **5**.`,
        label: '|A ∩ B|', unit: '', range: [0, 3], step: 1, start: 0,
        value: (k) => 4 + 3 - k, target: 5, tol: 0.4,
        readout: (k) => `|A ∪ B| = ${7 - k}`,
        reveal: (k) => `You chose ${k}. |A ∪ B| = |A| + |B| − |A ∩ B| = 7 − 2 = 5.`,
        why: 'Inclusion–exclusion: counting both sets counts the shared students twice.',
      }),
      sort('Which structure fits best?', ['list', 'dict', 'set'], [
        ['Readings in the order they were taken', 0],
        ['Look up a protein’s mass by its name', 1],
        ['Remove duplicate sample IDs', 2],
        ['Count how often each word occurs', 1],
        ['Test quickly whether an ID is known', 2],
        ['A queue of steps to run in order', 0],
      ], 'Order → list; lookup by key → dict; uniqueness and membership → set.'),
      match('Match each set operation with its result for A = {1, 2, 3}, B = {2, 3, 4}.', [
        ['A | B', '{1, 2, 3, 4}'],
        ['A & B', '{2, 3}'],
        ['A - B', '{1}'],
        ['A ^ B', '{1, 4}'],
      ], 'Union, intersection, difference and symmetric difference.'),
    ],
  },
  {
    id: 'prog-u4-4-5',
    title: 'Filtering with Comprehensions',
    intro: 'Choose a filter that gives a target sum, then match comprehensions with their results.',
    rounds: [
      dial({
        prompt: r`\`sum([x for x in range(1, 20) if x % k == 0])\`. Set k so the sum is **63**.`,
        label: 'k', unit: '', range: [1, 19], step: 1, start: 1,
        value: multSum, target: 63, tol: 1,
        readout: (k) => `sum = ${multSum(k)}`,
        reveal: (k) => `You chose k = ${k}. The multiples of 3 below 20 sum to 3 + 6 + … + 18 = 63.`,
        plot: { x: [1, 19], y: [0, 200], xLabel: 'k', yLabel: 'sum', series: () => [Array.from({ length: 19 }, (_, i) => [i + 1, multSum(i + 1)] as [number, number])], dots: (k) => [[k, multSum(k)]], guides: [63] },
        why: 'The if clause filters; the expression in front transforms.',
      }),
      match('Match each comprehension with its result.', [
        ['[k * k for k in range(4)]', '[0, 1, 4, 9]'],
        ['[k for k in range(10) if k % 4 == 0]', '[0, 4, 8]'],
        ['{w.lower() for w in ["A", "a", "B"]}', '{"a", "b"}'],
        ['[x if x > 0 else 0 for x in [3, -1, 2]]', '[3, 0, 2]'],
      ], 'Filters drop items; conditional expressions replace them.'),
      pick('Which are good uses of a generator expression?', [
        ['sum(x * x for x in data)', true],
        ['any(x < 0 for x in data)', true],
        ['Printing every item as a side effect', false],
        ['max(len(w) for w in words)', true],
      ], 'Feed generators to functions that consume sequences; use plain loops for side effects.'),
    ],
  },
];

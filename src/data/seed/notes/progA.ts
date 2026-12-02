import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Programming Fundamentals Units 1–2: getting started and control flow.
 * Every code block and every "what does this print" answer is executed by
 * docs/verification/programming_fundamentals_check.py (Python 3.10+).
 */
export const progA: NoteSpec[] = [
  /* ---------------- Unit 1: Getting Started ---------------- */
  {
    id: 'prog-u1-1-1',
    title: 'What a Program Is',
    core: r`A **program** is a sequence of instructions that tells a computer how to carry out a computation. The computation may be mathematical (solve an equation), textual (find a word in a document) or practical (resize every photo in a folder).

**Five kinds of instruction** turn up in almost every language:
- **input**: get data from the keyboard, a file, a sensor or the network;
- **output**: show data on the screen, save it to a file, send it somewhere;
- **arithmetic**: add, multiply and compare;
- **conditional execution**: check a condition and run the right code;
- **repetition**: do something again, usually with some variation.

Every program, however large, is built from these pieces. Programming is the craft of breaking a big task into smaller tasks until each one can be done with these instructions.

**Languages and interpreters.** Python is a **high-level language**: it is written for people and must be translated before the processor can run it. Python is usually run by an **interpreter**, a program that reads your code and carries it out statement by statement. Languages such as C are usually **compiled**: translated as a whole into machine code first.

**Algorithms.** An **algorithm** is a precise, finite procedure that solves a class of problems. A program is an algorithm written in a particular language. The same algorithm (for example, “keep halving the search range”) can be written in Python, C or plain English.

**Your first program** prints a message:

${py`
print("Hello, world!")
# Output:
# Hello, world!
`}

\`print\` is a **function**; the text in quotes is a **string**. Code is read top to bottom, one statement after another.

**Errors are normal.** A **syntax error** means the code breaks the language’s grammar and cannot run at all. A **runtime error** (an *exception*) happens while the program runs, for example dividing by zero. A **semantic error** is worse: the program runs and gives the wrong answer, because it does what you wrote, not what you meant. Most of programming is finding and fixing these.`,
    terms: [
      ['Program', 'A sequence of instructions that specifies a computation.'],
      ['Interpreter', 'A program that reads source code and runs it statement by statement.'],
      ['Algorithm', 'A precise, finite procedure that solves a class of problems.'],
      ['Semantic error', 'A mistake that lets the program run but makes it compute the wrong thing.'],
    ],
    math: [
      [r`\text{program} = \text{input} + \text{output} + \text{arithmetic} + \text{conditionals} + \text{repetition}`, 'The five building blocks.'],
      [r`\lceil \log_2 n \rceil`, 'The most guesses a halving search needs for n possibilities.'],
    ],
    example: {
      title: 'An algorithm in plain steps',
      q: 'Write an algorithm that finds a secret whole number between 1 and 100 by asking only “is it higher or lower?”. At most how many guesses does it need?',
      a: r`Guess the middle of the remaining range; if the answer is “higher”, discard the lower half, otherwise the upper half; repeat. Each guess halves the range: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1. So at most 7 guesses, which is $\lceil\log_2 100\rceil=7$.`,
    },
    pitfall: ['If the program runs without an error message, it is correct.', 'Semantic errors produce no message. A program that averages the wrong column runs perfectly and reports a wrong number. Check results against cases where you know the answer.'],
    extension: ['What can be computed?', 'Alan Turing (1936) described a simple abstract machine and argued that it can carry out any algorithm. Every general-purpose language, Python included, can compute exactly the same functions as a Turing machine; they differ in convenience and speed, not in power. Turing also proved that some questions (such as whether an arbitrary program halts) cannot be decided by any program.'],
    checks: [
      { p: 'A halving search narrows down a number between 1 and 1000. At most how many guesses?', hint: r`$2^{10}=1024$.`, num: 10, tol: 0, why: r`$\lceil\log_2 1000\rceil=10$, since $2^9=512<1000\le1024$.` },
      { p: 'How many of the five basic kinds of instruction (input, output, arithmetic, conditional, repetition) does `print("Hi")` use?', hint: 'It only shows something.', num: 1, tol: 0, why: 'It is output only.' },
    ],
    qs: [
      nq('application', 'A halving search must find one item among 1,000,000. At most how many guesses does it need?', 20, 0, r`$2^{20}=1{,}048{,}576\ge10^6>2^{19}$, so 20.`, 'Halving search'),
      nq('application', 'A recipe program asks for the number of guests, scales four ingredient amounts and prints a shopping list. If each scaling is one multiplication, how many multiplications run for one list?', 4, 0, 'One per ingredient.', 'Arithmetic instructions'),
      nq('application', `How many lines does this program print?

${py`
print("Line one")
print("Line two")
print("Line three")
print(3)
`}`, 4, 0, 'Each call to print writes one line.', 'Sequential execution'),
      mc('concept', 'A program to average exam scores runs without any error message but prints 112 for scores that are all below 100. What kind of error is this?', [
        ['A semantic error: the program does something other than what was meant', 'Correct.'],
        ['A syntax error', 'Syntax errors stop the program from running at all.'],
        ['A runtime error', 'A runtime error would raise an exception and stop.'],
        ['No error: the computer is always right', 'The computer did what was written; the writing was wrong.'],
      ], 'Programs that run can still be wrong.', 'Kinds of error'),
      mc('transfer', 'A lab protocol says: “Repeat the wash until the solution is clear; if it turns blue, add buffer.” Which programming ideas does it use?', [
        ['Repetition and conditional execution', 'Correct: a loop with a stopping condition, and a branch.'],
        ['Only arithmetic', 'Nothing is calculated.'],
        ['Only output', 'It also decides and repeats.'],
        ['None: protocols are not algorithms', 'A precise protocol is an algorithm carried out by a person.'],
      ], 'Algorithms are not limited to computers.', 'Algorithms'),
      mc('interpretation', 'Two students write programs that sort 1000 names. One finishes in 0.01 s and the other in 3 s. Both outputs are correct. What can you conclude?', [
        ['Both are correct for this input, but they probably use different algorithms with different costs', 'Correct.'],
        ['The slower one has a bug', 'Slow is not wrong.'],
        ['The faster one must skip names', 'Its output was checked and is correct.'],
        ['Python made a mistake', 'The language runs what it is given.'],
      ], 'Correctness and efficiency are separate questions.', 'Algorithms and cost', 3),
    ],
  },
  {
    id: 'prog-u1-1-2',
    title: 'Running Python and Notebooks',
    core: r`There are three common ways to run Python code. They all use the same interpreter.

**1. The interactive prompt (REPL).** Type \`python3\` (or \`python\` on Windows) in a terminal. The prompt \`>>>\` waits for a statement, runs it and shows the result. The name REPL stands for **read–evaluate–print loop**. At the prompt, typing an expression shows its value without \`print\`:
- \`>>> 2 + 3\` shows \`5\`;
- \`>>> "ab" * 3\` shows \`'ababab'\`.

Exit with \`exit()\` or Ctrl-D (Ctrl-Z then Enter on Windows). The REPL is ideal for trying one idea quickly.

**2. A script.** Save code in a file such as \`growth.py\` and run \`python3 growth.py\`. A script runs from top to bottom and then stops. Values are shown only if you \`print\` them. Scripts are how you keep, share and rerun work.

**3. A notebook.** Jupyter notebooks mix **cells** of code with text, equations and plots in one document. Each cell runs when you press Shift-Enter, and the value of its last line is displayed. Notebooks are excellent for exploring data and explaining an analysis.

**The danger of notebooks: hidden state.** All cells share one running interpreter, and cells can be run in any order. A variable can keep a value from a cell you have since edited or deleted. A notebook that works for you may fail for someone who runs it top to bottom. Before sharing, use **Restart and Run All**.

**Comments** start with \`#\` and run to the end of the line. The interpreter ignores them; people do not.

${py`
# Convert a temperature from Celsius to Fahrenheit.
celsius = 37
print(celsius * 9 / 5 + 32)
# Output:
# 98.6
`}

**Which version?** This course uses Python 3 (3.10 or later). Python 2 reached its end of life in 2020; code written for it (for example \`print "hi"\` without brackets) does not run in Python 3.`,
    terms: [
      ['REPL', 'Read–evaluate–print loop: the interactive prompt that runs one statement at a time.'],
      ['Script', 'A file of Python code run from top to bottom with python3 file.py.'],
      ['Notebook', 'A document of code cells, text and output that share one running interpreter.'],
      ['Hidden state', 'Values left in a notebook’s memory by cells that were run earlier, edited or deleted.'],
    ],
    math: [
      [r`F = \tfrac{9}{5}C + 32`, 'Celsius to Fahrenheit, the formula in the example script.'],
      [r`\text{REPL: } \texttt{>>> expr} \;\Rightarrow\; \text{value shown}`, 'At the prompt an expression’s value is echoed.'],
    ],
    example: {
      title: 'A notebook that lies',
      q: 'Cell 1 sets `x = 10`. Cell 2 prints `x * 2`. You then edit Cell 1 to `y = 10`, run it, and run Cell 2 again. What is printed, and what happens after Restart and Run All?',
      a: r`Cell 2 still prints 20, because \`x\` is still 10 in memory from the first run of the old Cell 1. After Restart and Run All, Cell 1 defines only \`y\`, so Cell 2 raises a \`NameError\`: \`x\` is not defined. The restart reveals the bug that hidden state was hiding.`,
    },
    pitfall: ['A notebook that ran once will run again.', 'Only if its cells are run in order from a fresh start. Always Restart and Run All before trusting or sharing a notebook.'],
    extension: ['Literate programming', 'Donald Knuth (1984) proposed writing programs as essays for people, with code embedded in explanation. Notebooks are a modern form of this idea, and the PLOS “ten simple rules” for Jupyter notebooks (Rule et al., 2019) turn it into practice: tell a story, keep cells short, record dependencies and make the notebook rerunnable.'],
    checks: [
      { p: r`At the \`>>>\` prompt you type \`7 // 2\`. What is shown?`, hint: '// is floor division.', num: 3, tol: 0, why: '7 divided by 2 is 3.5; floor division keeps 3.' },
      { p: `What does this script print?

${py`
celsius = 100
print(celsius * 9 / 5 + 32)
`}`, hint: 'Boiling point of water.', num: 212, tol: 0, why: r`$100\times9/5+32=212.0$.` },
    ],
    qs: [
      nq('application', `What does this print?

${py`
celsius = -40
print(celsius * 9 / 5 + 32)
`}`, -40, 0, r`$-40\times1.8+32=-40$: the one temperature where the scales agree.`, 'Running a script'),
      nq('application', `A notebook has these cells, run in the order 1, 2, 1, 3. What does cell 3 print?

${py`
# not run
# Cell 1
count = count + 1
# Cell 2
count = 0
# Cell 3
print(count)
`}`, 1, 0, 'Cell 1 first fails (count is not yet defined). Cell 2 sets 0. Cell 1 again makes it 1. Cell 3 prints 1.', 'Hidden state'),
      nq('application', `How many lines of output does this script produce?

${py`
x = 5
x * 2
print(x)
x + 1
`}`, 1, 0, 'In a script, bare expressions are evaluated and discarded; only print shows output.', 'Scripts versus the REPL'),
      mc('concept', 'Why does typing `2 + 3` show 5 at the `>>>` prompt but nothing when the same line is in a script?', [
        ['The REPL echoes the value of each expression; a script shows only what is printed', 'Correct.'],
        ['Scripts cannot do arithmetic', 'They can; the value is just not displayed.'],
        ['The script has a syntax error', 'The line is valid.'],
        ['Scripts run in Python 2', 'The version is the same.'],
      ], 'Echoing is a convenience of the interactive prompt.', 'REPL'),
      mc('transfer', 'You must send an analysis to a colleague who will rerun it next year. What is the most reliable form?', [
        ['A script or notebook that runs from a fresh start, top to bottom, with its data files and the versions it needs listed', 'Correct.'],
        ['A copy of your REPL history', 'It is incomplete and order-dependent.'],
        ['A notebook whose cells were run out of order', 'It may depend on hidden state.'],
        ['Screenshots of the output', 'They cannot be rerun.'],
      ], 'Reproducible means rerunnable from scratch.', 'Reproducibility'),
      mc('interpretation', 'A shared notebook gives a different mean on your machine than in the paper. The paper’s notebook shows cells numbered [1], [2], [7], [3]. What is the most likely explanation?', [
        ['The cells were run out of order, so the published output may depend on state that the visible code no longer produces', 'Correct: the execution counts reveal it.'],
        ['Your computer computes means differently', 'Arithmetic is the same.'],
        ['Notebooks are random', 'They are deterministic unless the code uses randomness.'],
        ['The paper must be fraudulent', 'An honest workflow mistake is far more likely.'],
      ], 'Execution counts show the order cells were run in.', 'Hidden state', 3),
    ],
  },
  {
    id: 'prog-u1-1-3',
    title: 'Expressions, Values and Types',
    core: r`An **expression** is a combination of values, names and operators that Python evaluates to a single **value**. Every value has a **type**, which decides what you can do with it. \`type(x)\` reports it.

**The basic types:**
- \`int\`: whole numbers of any size, such as \`42\` or \`-7\` or \`2**100\`;
- \`float\`: numbers with a fractional part, such as \`3.14\` or \`1e-3\`;
- \`str\`: text, in single or double quotes;
- \`bool\`: \`True\` or \`False\`.

**Arithmetic operators:**
- \`+ - *\` as usual;
- \`/\` true division, always a float: \`7 / 2\` is \`3.5\`;
- \`//\` floor division (round down): \`7 // 2\` is \`3\`, and \`-7 // 2\` is \`-4\`;
- \`%\` remainder (modulo): \`7 % 2\` is \`1\`; with floor division, \`a == (a // b) * b + a % b\`;
- \`**\` power: \`2 ** 10\` is \`1024\`.

**Precedence** follows mathematics: \`**\` first, then \`*\`, \`/\`, \`//\` and \`%\`, then \`+\` and \`-\`. Operators of equal precedence go left to right, except \`**\`, which goes right to left: \`2 ** 3 ** 2\` is \`2 ** 9 = 512\`. Note that \`-2 ** 2\` is \`-4\`, because \`**\` binds tighter than the minus sign. When in doubt, use brackets.

**Mixing types.** An \`int\` and a \`float\` combine to a \`float\`. A \`str\` and a number do not: \`"3" + 4\` raises a \`TypeError\`. Convert explicitly with \`int("3")\`, \`float("2.5")\` or \`str(4)\`. \`int(3.9)\` truncates to 3; \`round(3.9)\` gives 4.

**Floats are approximations.** A float stores a binary fraction with about 16 significant digits. Most decimal fractions, such as 0.1, have no exact binary form:

${py`
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
# Output:
# 0.30000000000000004
# False
`}

Compare floats with a tolerance, for example \`abs(a - b) < 1e-9\` or \`math.isclose(a, b)\`. Integers, by contrast, are exact at any size.`,
    terms: [
      ['Expression', 'A combination of values, names and operators that evaluates to one value.'],
      ['Type', 'The kind of a value (int, float, str, bool), which decides the operations allowed on it.'],
      ['Floor division', 'Division rounded down to the nearest integer: // in Python.'],
      ['Floating-point number', 'A binary approximation of a real number with about 16 significant digits.'],
    ],
    math: [
      [r`a = (a\,/\!/\,b)\cdot b + a \bmod b`, 'How // and % fit together in Python.'],
      [r`2^{3^2} = 2^9 = 512`, 'Powers associate to the right.'],
    ],
    example: {
      title: 'Minutes and seconds',
      q: 'A run lasted 1000 seconds. Use // and % to express it in minutes and seconds.',
      a: r`\`1000 // 60\` is 16 and \`1000 % 60\` is 40, so 16 minutes 40 seconds. Check: $16\times60+40=1000$.`,
    },
    pitfall: ['`0.1 + 0.2 == 0.3` should be True.', 'Neither 0.1 nor 0.2 is stored exactly in binary, and the rounding errors do not cancel. Compare floats with a tolerance, never with ==.'],
    extension: ['Why 16 digits?', 'Python floats are IEEE 754 double precision: 53 binary digits of mantissa, which is $53\log_{10}2\approx15.95$ decimal digits. The gap between 1.0 and the next float is $2^{-52}\approx2.2\times10^{-16}$ (sys.float_info.epsilon). Goldberg’s classic 1991 survey explains the consequences for every numerical program.'],
    checks: [
      { p: r`What is \`17 % 5\`?`, hint: '17 = 3 × 5 + ?', num: 2, tol: 0, why: r`$17=3\times5+2$.` },
      { p: `What does this print?

${py`
print(2 + 3 * 4 ** 2 // 5)
`}`, hint: 'Power, then * and // left to right, then +.', num: 11, tol: 0, why: r`$4^2=16$, $3\times16=48$, $48/\!/5=9$, $2+9=11$.` },
    ],
    qs: [
      nq('application', `What does this print?

${py`
print(-7 // 2)
`}`, -4, 0, r`Floor division rounds down: $-3.5$ becomes $-4$.`, 'Floor division'),
      nq('application', `What does this print?

${py`
print(-2 ** 2 + 2 ** 3 ** 2)
`}`, 508, 0, r`$-(2^2)=-4$ and $2^{(3^2)}=512$; the sum is 508.`, 'Precedence'),
      nq('application', `What does this print?

${py`
seconds = 4000
print(seconds // 3600 * 100 + seconds % 3600 // 60)
`}`, 106, 0, r`4000 s is 1 h (3600 s) and 400 s, which is 6 min 40 s, so $1\times100+6=106$ (the display “1:06”).`, 'Integer arithmetic'),
      mc('concept', 'What is the type of `7 / 7`?', [
        ['float: / always gives a float, here 1.0', 'Correct.'],
        ['int, because the result is whole', 'True division returns a float even when the result is whole.'],
        ['bool', 'It is a number.'],
        ['str', 'No text is involved.'],
      ], 'Use // for an int result.', 'Types'),
      mc('transfer', 'A banking program stores euros as floats and adds 0.10 a thousand times, expecting exactly 100.00. What should it do instead?', [
        ['Store whole cents as ints (or use the decimal module), so sums are exact', 'Correct.'],
        ['Use more decimal places in print', 'Printing does not change the stored error.'],
        ['Compare with == after rounding once at the start', 'Errors accumulate during the sum.'],
        ['Use bool values', 'Booleans cannot hold amounts.'],
      ], 'Money needs exact arithmetic.', 'Float error'),
      mc('interpretation', 'A test checks `result == 0.3` and fails, printing `0.30000000000000004`. What does this show?', [
        ['The computation is correct to floating-point precision; the test should compare with a tolerance', 'Correct.'],
        ['The algorithm is wrong by 4%', 'The error is 4 × 10⁻¹⁷, not 4%.'],
        ['Python cannot add', 'It adds binary approximations correctly.'],
        ['The test should use is instead of ==', 'is checks identity, which is worse.'],
      ], 'Read the size of the difference.', 'Comparing floats', 3),
    ],
  },
  {
    id: 'prog-u1-1-4',
    title: 'Variables and Assignment',
    core: r`A **variable** is a name that refers to a value. An **assignment statement** creates or updates the reference:

${py`
radius = 2.5
area = 3.14159 * radius ** 2
print(area)
# Output:
# 19.6349375
`}

Read \`=\` as “now refers to”, not as mathematical equality. \`x = x + 1\` is nonsense in algebra but perfectly good code: evaluate the right side using the current \`x\`, then make \`x\` refer to the new value.

**Order matters.** Python evaluates the whole right side first, then binds the name. A name must be assigned before it is used, or you get a \`NameError\`.

**Names are references, not boxes.** After \`a = [1, 2]\` and \`b = a\`, both names refer to the **same** list. This matters for mutable values (Unit 4). For numbers and strings, which cannot be changed in place, \`a = a + 1\` simply makes \`a\` refer to a new value; \`b\` is unaffected.

**Augmented assignment** is shorthand: \`n += 1\` means \`n = n + 1\`; also \`-=\`, \`*=\`, \`/=\`, \`//=\`, \`%=\` and \`**=\`.

**Multiple assignment.** \`a, b = 1, 2\` assigns both at once. Because the right side is evaluated first, \`a, b = b, a\` **swaps** two values without a temporary variable.

**Naming rules and conventions.**
- Names contain letters, digits and underscores, and must not start with a digit.
- Names are case-sensitive: \`Mass\` and \`mass\` differ.
- Keywords such as \`if\`, \`for\`, \`class\` and \`lambda\` cannot be names.
- PEP 8 recommends \`lowercase_with_underscores\` for variables, and meaningful names: \`speed_m_per_s\` beats \`s\`.

**Tracing.** To predict what code does, keep a table with one column per variable and update it line by line. This is the single most useful skill in the course.`,
    terms: [
      ['Variable', 'A name that refers to a value.'],
      ['Assignment', 'A statement name = expression that evaluates the right side and binds the name to the result.'],
      ['Augmented assignment', 'Shorthand such as n += 1 for n = n + 1.'],
      ['Trace table', 'A table of each variable’s value after each line, used to predict a program’s behaviour.'],
    ],
    math: [
      [r`x \leftarrow x + 1`, 'Assignment written as an arrow, to avoid confusion with equality.'],
      [r`(a, b) \leftarrow (b, a)`, 'Simultaneous assignment swaps two values.'],
    ],
    example: {
      title: 'Tracing a swap',
      q: 'Trace `a = 3`, `b = 8`, `a = a + b`, `b = a - b`, `a = a - b`. What are a and b at the end?',
      a: r`After line 3, a = 11, b = 8. Line 4: b = 11 − 8 = 3. Line 5: a = 11 − 3 = 8. The values are swapped: a = 8, b = 3. In Python, \`a, b = b, a\` does the same thing more clearly.`,
    },
    pitfall: ['`=` tests whether two things are equal.', '`=` assigns; `==` compares. `if x = 3:` is a syntax error in Python, which protects you from the classic C bug.'],
    extension: ['Everything is an object', 'In Python every value is an object with an identity (`id(x)`), a type and a value. Assignment never copies an object; it adds another name for it. `x is y` asks whether two names refer to the same object, while `x == y` asks whether their values are equal.'],
    checks: [
      { p: `What does this print?

${py`
n = 10
n += 5
n *= 2
n -= 3
print(n)
`}`, hint: 'Apply each update in turn.', num: 27, tol: 0, why: r`10 → 15 → 30 → 27.` },
      { p: `What does this print?

${py`
a = 4
b = a
a = a * 3
print(a + b)
`}`, hint: 'b got the value of a before a changed.', num: 16, tol: 0, why: 'b refers to 4; a becomes 12; 12 + 4 = 16.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
x = 2
y = x + 3
x = y * x
y = x - y
print(x * 10 + y)
`}`, 105, 0, r`x = 2, y = 5, then x = 10, then y = 5. So $10\times10+5=105$.`, 'Tracing'),
      nq('application', `What does this print?

${py`
a, b = 1, 1
a, b = b, a + b
a, b = b, a + b
a, b = b, a + b
print(b)
`}`, 5, 0, r`The pairs go (1, 1) → (1, 2) → (2, 3) → (3, 5): Fibonacci numbers.`, 'Simultaneous assignment'),
      nq('application', `What does this print?

${py`
total = 0
total += 7
total //= 2
total **= 3
print(total)
`}`, 27, 0, r`0 → 7 → 3 → 27.`, 'Augmented assignment'),
      mc('concept', 'Which is a valid Python variable name?', [
        ['growth_rate_2', 'Correct: letters, digits and underscores, not starting with a digit.'],
        ['2nd_rate', 'Names cannot start with a digit.'],
        ['growth-rate', 'The hyphen is the minus operator.'],
        ['class', 'class is a keyword.'],
      ], 'Letters, digits, underscores; no leading digit; no keywords.', 'Names'),
      mc('transfer', 'A spreadsheet cell contains “=A1+1” and A1 later changes. Python has `b = a + 1` and then `a` changes. What happens to b?', [
        ['b keeps its old value: assignment computed it once, unlike a spreadsheet formula that recalculates', 'Correct.'],
        ['b updates automatically like the spreadsheet', 'Python does not track formulas.'],
        ['Python raises an error', 'Reassigning a is fine.'],
        ['b becomes undefined', 'It still refers to its value.'],
      ], 'Assignment is a one-time computation.', 'Assignment semantics'),
      mc('interpretation', 'A student’s trace table shows x = 6 after `x = x * 2` when x was 3, but the program prints 12 at that point. What is the likely mistake?', [
        ['The statement ran twice (for example inside a loop or a re-run notebook cell), which the trace missed', 'Correct: 3 → 6 → 12.'],
        ['Python multiplied wrongly', 'Arithmetic is reliable.'],
        ['x = x * 2 means x squared', 'It means doubling.'],
        ['Trace tables cannot be used for multiplication', 'They work for any statement.'],
      ], 'When a trace and a run disagree, find the step the trace missed.', 'Tracing', 3),
    ],
  },

  /* ---------------- Unit 2: Control Flow ---------------- */
  {
    id: 'prog-u2-2-1',
    title: 'Booleans and Comparisons',
    core: r`A **Boolean** value is \`True\` or \`False\`. Booleans come from **comparisons** and are combined with **logical operators**.

**Comparison operators:** \`==\` equal, \`!=\` not equal, \`<\`, \`<=\`, \`>\`, \`>=\`. Comparisons can be **chained** as in mathematics: \`0 <= x < 10\` means \`0 <= x and x < 10\`.

**Logical operators:**
- \`a and b\` is true only when both are true;
- \`a or b\` is true when at least one is true;
- \`not a\` flips the value.

Precedence: \`not\` binds tighter than \`and\`, which binds tighter than \`or\`. So \`not a or b and c\` means \`(not a) or (b and c)\`.

**Short-circuit evaluation.** \`and\` stops at the first false operand and \`or\` at the first true one; the rest is **not evaluated**. This makes guards safe: \`n != 0 and total / n > 5\` never divides by zero.

**Truthiness.** In a condition, any value counts as true or false. False, \`0\`, \`0.0\`, \`""\`, \`[]\`, \`{}\` and \`None\` are **falsy**; almost everything else is **truthy**. \`and\` and \`or\` return one of their operands, not necessarily a bool: \`"" or "default"\` is \`"default"\`.

**Booleans are numbers.** \`True == 1\` and \`False == 0\`, so \`sum\` of a list of comparisons counts how many are true:

${py`
scores = [55, 72, 90, 48, 81]
print(sum(s >= 60 for s in scores))
# Output:
# 3
`}

**De Morgan’s laws** let you rewrite negations: \`not (a and b)\` equals \`(not a) or (not b)\`, and \`not (a or b)\` equals \`(not a) and (not b)\`.`,
    terms: [
      ['Boolean', 'A value that is True or False.'],
      ['Short-circuit evaluation', 'and/or stop evaluating as soon as the result is known.'],
      ['Truthy / falsy', 'How a non-Boolean value behaves in a condition; 0, empty containers and None are falsy.'],
      ['De Morgan’s laws', 'not (a and b) = not a or not b; not (a or b) = not a and not b.'],
    ],
    math: [
      [r`\neg(a\wedge b)=\neg a\vee\neg b`, 'De Morgan’s first law.'],
      [r`\neg(a\vee b)=\neg a\wedge\neg b`, 'De Morgan’s second law.'],
    ],
    example: {
      title: 'A leap-year test',
      q: 'A year is a leap year if it is divisible by 4, except century years, which must be divisible by 400. Write the condition and test 1900, 2000 and 2024.',
      a: r`\`(y % 4 == 0 and y % 100 != 0) or y % 400 == 0\`. 1900: divisible by 4 and by 100, not by 400, so False. 2000: divisible by 400, so True. 2024: divisible by 4 and not by 100, so True.`,
    },
    pitfall: ['`x == 1 or 2` checks whether x is 1 or 2.', 'It means `(x == 1) or 2`, and 2 is truthy, so it is always true. Write `x == 1 or x == 2`, or `x in (1, 2)`.'],
    extension: ['George Boole', 'Boole’s 1854 algebra of logic treated true and false as 1 and 0 with rules for combining them. Claude Shannon showed in 1938 that relay circuits implement Boolean algebra, which is why every processor is built from AND, OR and NOT gates.'],
    checks: [
      { p: `What does this print? (True counts as 1.)

${py`
print((3 < 5) + (5 < 3) + (2 == 2.0) + (not 0))
`}`, hint: 'Evaluate each comparison.', num: 3, tol: 0, why: 'True + False + True + True = 3.' },
      { p: `How many of these years are leap years: 1900, 1996, 2000, 2023, 2100?

${py`
years = [1900, 1996, 2000, 2023, 2100]
print(sum((y % 4 == 0 and y % 100 != 0) or y % 400 == 0 for y in years))
`}`, hint: 'Century years need 400.', num: 2, tol: 0, why: '1996 and 2000.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
x = 7
print(int(0 < x <= 7) + int(x != 7 or x > 5) + int(not x % 2))
`}`, 2, 0, r`$0<7\le7$ is True (1); \`x != 7 or x > 5\` is True (1); \`x % 2\` is 1, so \`not 1\` is False (0). Total 2.`, 'Comparisons'),
      nq('application', `What does this print?

${py`
calls = 0
def check(v):
    global calls
    calls += 1
    return v
result = check(False) and check(True) and check(True)
result = check(True) or check(False)
print(calls)
`}`, 2, 0, 'The first and stops after the first False (1 call); the or stops after the first True (1 call).', 'Short-circuiting'),
      nq('application', `What does this print?

${py`
values = [0, 3, "", "a", [], [0], None, 0.0]
print(sum(1 for v in values if v))
`}`, 3, 0, r`Truthy: 3, "a" and [0] (a non-empty list, even though its element is 0).`, 'Truthiness'),
      mc('concept', 'Which is equivalent to `not (age >= 18 and has_id)`?', [
        ['age < 18 or not has_id', 'Correct, by De Morgan’s law.'],
        ['age < 18 and not has_id', 'and must become or.'],
        ['age <= 18 or not has_id', 'The negation of >= 18 is < 18.'],
        ['not age >= 18 and has_id', 'The not only applies to the first part here.'],
      ], 'Negate each part and swap and/or.', 'De Morgan’s laws'),
      mc('transfer', 'A sensor log may be empty. Which condition safely tests whether the mean reading exceeds 5?', [
        ['len(log) > 0 and sum(log) / len(log) > 5', 'Correct: short-circuiting skips the division when the log is empty.'],
        ['sum(log) / len(log) > 5 and len(log) > 0', 'The division runs first and fails on an empty log.'],
        ['sum(log) / len(log) > 5 or len(log) > 0', 'Same problem, and the logic is wrong.'],
        ['log > 5', 'Lists cannot be compared with numbers.'],
      ], 'Put the guard first.', 'Guards'),
      mc('interpretation', 'A filter `if colour == "red" or "blue":` lets every item through, including green ones. What does that tell you?', [
        ['The second operand is the non-empty string "blue", which is always truthy, so the condition is always true', 'Correct.'],
        ['Python compares strings by length', 'It compares by content.'],
        ['The data must be mislabelled', 'The code is at fault.'],
        ['or only works with numbers', 'It works with any values.'],
      ], 'Each side of or is a separate condition.', 'Truthiness', 3),
    ],
  },
  {
    id: 'prog-u2-2-2',
    title: 'Conditionals',
    core: r`A **conditional statement** runs code only when a condition is true:

${py`
temperature = 39.2
if temperature >= 38.0:
    print("fever")
elif temperature >= 37.5:
    print("slightly raised")
else:
    print("normal")
# Output:
# fever
`}

**Structure.**
- The header line ends with a colon.
- The body is **indented**, conventionally by 4 spaces. Indentation is part of Python’s grammar: it decides which statements belong to the branch.
- \`elif\` (“else if”) branches are tested **in order**; the **first** true one runs and the rest are skipped.
- \`else\` runs when no condition was true. It is optional.

**Order your conditions from most specific to least.** In the example, testing \`>= 37.5\` first would label a 39.2 °C fever as “slightly raised”.

**Nested conditionals** put an \`if\` inside another. They are sometimes necessary, but often a chain or a combined condition (\`and\`) is clearer. Deep nesting is a sign the code should be split into functions.

**Cover every case.** Ask: what happens on the boundary (exactly 38.0)? What happens for impossible input (a negative age)? Writing the boundaries as a table before coding prevents most bugs.

**Conditional expressions** pick between two values in one line: \`label = "even" if n % 2 == 0 else "odd"\`.

**\`match\` (Python 3.10+)** compares one value against several patterns, which can be clearer than a long \`elif\` chain for fixed cases:

${py`
command = "stop"
match command:
    case "go":
        print(1)
    case "stop" | "halt":
        print(0)
    case _:
        print(-1)
# Output:
# 0
`}

\`case _\` is the wildcard that matches anything.`,
    terms: [
      ['Conditional statement', 'An if statement, possibly with elif and else branches, that runs code depending on conditions.'],
      ['Branch', 'One of the alternative blocks of a conditional.'],
      ['Indentation', 'Leading whitespace that marks which statements form a block; part of Python’s grammar.'],
      ['Conditional expression', 'value_if_true if condition else value_if_false.'],
    ],
    math: [
      [r`f(x)=\begin{cases}a & x\ge t_1\\ b & t_2\le x<t_1\\ c & \text{otherwise}\end{cases}`, 'An if/elif/else chain is a piecewise definition.'],
      [r`\text{branches run} = 1`, 'In an if/elif/else chain exactly one branch runs.'],
    ],
    example: {
      title: 'Grading with boundaries',
      q: 'Marks of 90 or more get A, 75–89 get B, 60–74 get C, below 60 get F. Write the chain and say what 75, 74.5 and 90 receive.',
      a: r`\`if m >= 90: A\`, \`elif m >= 75: B\`, \`elif m >= 60: C\`, \`else: F\`. 75 → B (the boundary belongs to the higher grade); 74.5 → C; 90 → A. Because the conditions are tested in descending order, each one only needs a lower bound.`,
    },
    pitfall: ['Several separate `if` statements behave like an if/elif chain.', 'Separate ifs are all tested, so more than one can run. A score of 95 with three separate `if m >= ...` lines would be labelled A, then B, then C. Use elif when the cases exclude each other.'],
    extension: ['Structured programming', 'Early programs jumped around with goto statements. Dijkstra’s 1968 letter “Go To Statement Considered Harmful” argued that code should be built only from sequence, selection (if) and repetition (loops), so that its meaning can be read from its shape. Python has no goto at all.'],
    checks: [
      { p: `What does this print?

${py`
n = 15
if n % 3 == 0 and n % 5 == 0:
    print(15)
elif n % 3 == 0:
    print(3)
elif n % 5 == 0:
    print(5)
else:
    print(n)
`}`, hint: 'Which test is checked first?', num: 15, tol: 0, why: '15 is divisible by both, and that branch is tested first.' },
      { p: `How many lines does this print?

${py`
m = 95
if m >= 90:
    print("A")
if m >= 75:
    print("B")
if m >= 60:
    print("C")
`}`, hint: 'These are separate ifs.', num: 3, tol: 0, why: 'All three conditions are true and all three are tested.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
x = -3
if x > 0:
    y = 1
elif x == 0:
    y = 0
else:
    y = -1
print(y * x)
`}`, 3, 0, r`x is negative, so y = −1, and $(-1)(-3)=3$ (the absolute value).`, 'If/elif/else'),
      nq('application', `What does this print?

${py`
a, b, c = 4, 9, 2
if a > b:
    big = a if a > c else c
else:
    big = b if b > c else c
print(big)
`}`, 9, 0, 'a > b is false, so big is the larger of b and c: 9.', 'Nested conditionals'),
      nq('application', `What does this print?

${py`
total = 0
for year in range(1890, 1911):
    if year % 400 == 0:
        total += 1
    elif year % 100 == 0:
        total += 0
    elif year % 4 == 0:
        total += 1
print(total)
`}`, 4, 0, r`The multiples of 4 from 1890 to 1910 are 1892, 1896, 1900, 1904 and 1908. 1900 is a century year not divisible by 400, so the elif for 100 catches it first and adds 0. Total 4.`, 'Order of tests'),
      mc('concept', 'In an if/elif/elif/else chain, how many branches can run for one value?', [
        ['Exactly one', 'Correct: the first true condition, or else.'],
        ['All whose conditions are true', 'That is the behaviour of separate ifs.'],
        ['At most one, possibly none', 'With an else branch, exactly one runs.'],
        ['Two: the if and the else', 'They exclude each other.'],
      ], 'A chain picks one.', 'Chains'),
      mc('transfer', 'A dosing calculator for a teaching example classifies body mass into bands. Which design avoids gaps and overlaps at the boundaries?', [
        ['Test bands in order with one comparison each (>= 70, then >= 50, then else), so every value falls in exactly one band', 'Correct.'],
        ['Test 50–70 with < 70 and 70+ with > 70', 'Exactly 70 falls in no band.'],
        ['Use separate ifs for each band', 'Values could match several bands.'],
        ['Round the mass first so boundaries never occur', 'Rounded values still hit boundaries.'],
      ], 'Ordered chains with one bound each have no gaps.', 'Boundaries'),
      mc('interpretation', 'A classifier labels every fever case as “slightly raised”. The first test in its chain is `if t >= 37.5`. What is wrong?', [
        ['The broader condition is tested first, so the specific one (t >= 38) is never reached', 'Correct: reorder from most to least specific.'],
        ['Floating-point error', 'The values are far from the boundary.'],
        ['elif is evaluated before if', 'if is always first.'],
        ['The data contain no fevers', 'The symptom points at the order of tests.'],
      ], 'In a chain, order decides.', 'Order of tests', 3),
    ],
  },
  {
    id: 'prog-u2-2-3',
    title: 'While Loops',
    core: r`A **while loop** repeats its body as long as a condition is true:

${py`
n = 1
while n < 100:
    n = n * 2
print(n)
# Output:
# 128
`}

**How it runs.** Test the condition; if true, run the body, then test again. When the condition is false the loop ends and the program continues after it. If the condition is false at the start, the body never runs.

**Every while loop needs progress.** Something in the body must eventually make the condition false. If nothing does, you have an **infinite loop** (stop it with Ctrl-C). Before writing a loop, name the variable that changes and check that it moves toward the exit.

**Use while when you do not know the number of repetitions in advance**: until a value converges, until a user types “quit”, until a population exceeds a threshold.

**break and continue.**
- \`break\` leaves the loop immediately.
- \`continue\` skips the rest of this pass and goes back to the condition.

A common pattern is \`while True:\` with a \`break\` when a goal is reached.

**Loop else.** A \`while\` (or \`for\`) loop may have an \`else\` block that runs only if the loop ended **without** \`break\`. It suits searches: “break when found, else report not found”.

**Example: the Collatz sequence.** If n is even, halve it; if odd, use 3n + 1. Repeat until n is 1. Nobody has proved this always stops, yet computers have checked every starting value up to beyond $10^{20}$:

${py`
n = 6
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print(steps)
# Output:
# 8
`}

**Loop invariants.** A statement that is true before and after every pass (for example “\`total\` is the sum of the items seen so far”) is a powerful way to argue that a loop is correct.`,
    terms: [
      ['While loop', 'A loop that repeats its body as long as a condition is true.'],
      ['Infinite loop', 'A loop whose condition never becomes false.'],
      ['break / continue', 'Leave the loop now / skip to the next pass.'],
      ['Loop invariant', 'A property that holds before and after every pass of a loop.'],
    ],
    math: [
      [r`n_{k+1}=\begin{cases}n_k/2 & n_k\text{ even}\\ 3n_k+1 & n_k\text{ odd}\end{cases}`, 'The Collatz rule.'],
      [r`x_{k+1}=\tfrac12\big(x_k+\tfrac{a}{x_k}\big)`, 'Newton’s (Heron’s) iteration for the square root of a.'],
    ],
    example: {
      title: 'A square root by repetition',
      q: 'Heron’s method improves a guess x for √a with x ← (x + a/x)/2. Starting at x = 1 for a = 2, how many updates until |x² − 2| < 10⁻⁶?',
      a: r`x goes 1 → 1.5 → 1.41667 → 1.4142157 → 1.41421356. After 3 updates, $x^2-2\approx6\times10^{-6}$, still too big; after 4 it is about $4.5\times10^{-12}$. So 4 updates. A while loop is the natural form: \`while abs(x*x - a) >= 1e-6: x = (x + a/x)/2\`.`,
    },
    pitfall: ['`while x != 1.0:` is a safe stopping test for a float that should reach 1.', 'Rounding may make x step over 1.0 forever. Stop floating-point loops with a tolerance (`abs(x - 1) > 1e-9`) or a maximum number of passes.'],
    extension: ['The halting problem', 'Could a program check whether any given loop terminates? Turing proved in 1936 that no program can do this for all programs. In practice we prove termination for our own loops by finding a quantity that strictly decreases (a “variant”) and cannot decrease forever.'],
    checks: [
      { p: `What does this print?

${py`
n = 0
total = 0
while total < 20:
    n += 1
    total += n
print(n)
`}`, hint: 'Add 1, 2, 3 … until the total reaches 20.', num: 6, tol: 0, why: r`$1+2+3+4+5=15<20$; adding 6 gives 21.` },
      { p: `What does this print?

${py`
n = 7
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print(steps)
`}`, hint: '7 → 22 → 11 → 34 → …', num: 16, tol: 0, why: '7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1: 16 steps.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
balance = 1000.0
years = 0
while balance < 2000:
    balance *= 1.05
    years += 1
print(years)
`}`, 15, 0, r`$1.05^{14}=1.98$ and $1.05^{15}=2.08$, so 15 years.`, 'While with an unknown count'),
      nq('application', `What does this print?

${py`
i = 0
found = -1
data = [4, 8, 15, 16, 23, 42]
while i < len(data):
    if data[i] > 15:
        found = i
        break
    i += 1
print(found)
`}`, 3, 0, 'The first value above 15 is 16, at index 3.', 'break'),
      nq('application', `What does this print?

${py`
x, a = 1.0, 2.0
updates = 0
while abs(x * x - a) >= 1e-6:
    x = (x + a / x) / 2
    updates += 1
print(updates)
`}`, 4, 0, r`$|x^2-2|$ is about $6\times10^{-6}$ after 3 updates and $4.5\times10^{-12}$ after 4.`, 'Convergence loops'),
      mc('concept', 'What must the body of every terminating while loop do?', [
        ['Change something the condition depends on, so it eventually becomes false (or break)', 'Correct.'],
        ['Print something', 'Output is irrelevant to termination.'],
        ['Contain an if statement', 'Not required.'],
        ['Run at least once', 'A while body may run zero times.'],
      ], 'No progress, no exit.', 'Termination'),
      mc('transfer', 'A cell culture doubles every 20 minutes from 1000 cells. You want the time at which it first exceeds 10⁶ cells. Which loop fits?', [
        ['A while loop that doubles the count and adds 20 minutes until the count exceeds 10⁶', 'Correct: the number of passes is not known in advance.'],
        ['A for loop over range(1000000)', 'That repeats a million times regardless.'],
        ['An if statement', 'One test cannot repeat.'],
        ['A while loop whose condition is count == 1000000', 'The count may never equal exactly 10⁶.'],
      ], 'Stop on a threshold with >, not ==.', 'Choosing a loop'),
      mc('interpretation', 'A program never finishes. Its loop is `while error > 1e-12: x = update(x)`, and printing shows error stuck at 3.1e-12. What is the most likely cause?', [
        ['The tolerance is below what floating-point rounding allows for this computation, so error stops decreasing', 'Correct: add a maximum number of passes or loosen the tolerance.'],
        ['The update function is never called', 'Then error would not change at all; it did reach 3.1e-12.'],
        ['while loops cannot use floats', 'They can.'],
        ['The computer is too slow', 'It is stuck, not slow.'],
      ], 'Floating-point accuracy has a floor.', 'Stopping criteria', 3),
    ],
  },
  {
    id: 'prog-u2-2-4',
    title: 'For Loops and range',
    core: r`A **for loop** runs its body once for each item of a sequence (or any **iterable**):

${py`
for name in ["Ada", "Alan", "Grace"]:
    print(name)
# Output:
# Ada
# Alan
# Grace
`}

The **loop variable** (\`name\`) takes each value in turn. Use \`for\` when you know what to go through; use \`while\` when you only know when to stop.

**range** produces arithmetic sequences of integers without building a list:
- \`range(5)\` gives 0, 1, 2, 3, 4 (five numbers; the stop value is **excluded**);
- \`range(2, 6)\` gives 2, 3, 4, 5;
- \`range(10, 0, -3)\` gives 10, 7, 4, 1.

\`range(start, stop, step)\` contains $\lceil(\text{stop}-\text{start})/\text{step}\rceil$ numbers when that is positive, otherwise none. Counting loop passes exactly is a core skill: \`range(a, b)\` has \`b - a\` numbers.

**The accumulator pattern** builds a result across the loop:

${py`
total = 0
for k in range(1, 101):
    total += k
print(total)
# Output:
# 5050
`}

This is Gauss’s sum $1+2+\dots+100=100\cdot101/2$.

**Useful helpers.**
- \`enumerate(items)\` gives (index, item) pairs: \`for i, x in enumerate(data):\`.
- \`zip(a, b)\` pairs up items of two sequences.
- \`reversed(seq)\` and \`sorted(seq)\` iterate in other orders.

**Nested loops.** A loop inside a loop runs the inner body (outer count) × (inner count) times. Two nested loops over n items do $n^2$ passes; this is why some algorithms slow down sharply as data grow.

**Do not change a list while looping over it.** Removing items during the loop makes the loop skip elements. Build a new list instead.`,
    terms: [
      ['For loop', 'A loop that runs its body once for each item of an iterable.'],
      ['Iterable', 'Anything a for loop can go through: lists, strings, ranges, files, dictionaries.'],
      ['range', 'An arithmetic sequence of integers, range(start, stop, step), with stop excluded.'],
      ['Accumulator', 'A variable updated on every pass to build a result, such as a running total.'],
    ],
    math: [
      [r`|\text{range}(a,b,s)| = \max\!\Big(0,\Big\lceil \tfrac{b-a}{s}\Big\rceil\Big)`, 'How many numbers a range contains.'],
      [r`\sum_{k=1}^{n}k=\frac{n(n+1)}{2}`, 'Gauss’s sum, the classic accumulator check.'],
    ],
    example: {
      title: 'Counting passes',
      q: 'How many times does the inner body run in `for i in range(4): for j in range(i, 6): ...`?',
      a: r`For i = 0, 1, 2, 3 the inner loop runs 6, 5, 4, 3 times. Total $6+5+4+3=18$. Counting by cases like this is how you estimate a loop’s cost.`,
    },
    pitfall: ['`range(1, 10)` includes 10.', 'The stop value is always excluded: range(1, 10) is 1 to 9, nine numbers. To include 10, write range(1, 11).'],
    extension: ['Iterators', 'A for loop calls iter() on the object and then next() repeatedly until a StopIteration signal. Ranges, files and generators produce values one at a time, so a loop over range(10**9) uses almost no memory. You can write your own iterables with generator functions (yield), covered in the Python Tutorial’s chapter on classes.'],
    checks: [
      { p: 'How many numbers are in `range(3, 20, 4)`?', hint: 'List them.', num: 5, tol: 0, why: '3, 7, 11, 15, 19.' },
      { p: `What does this print?

${py`
total = 0
for k in range(1, 11):
    if k % 3 == 0:
        continue
    total += k
print(total)
`}`, hint: 'Skip 3, 6 and 9.', num: 37, tol: 0, why: r`$55-(3+6+9)=37$.` },
    ],
    qs: [
      nq('application', `What does this print?

${py`
count = 0
for i in range(5):
    for j in range(i):
        count += 1
print(count)
`}`, 10, 0, r`$0+1+2+3+4=10$.`, 'Nested loops'),
      nq('application', `What does this print?

${py`
print(len(range(100, 0, -7)))
`}`, 15, 0, r`$\lceil(0-100)/(-7)\rceil=\lceil14.29\rceil=15$: 100, 93, …, 2.`, 'range with a negative step'),
      nq('application', `What does this print?

${py`
data = [3, 1, 4, 1, 5, 9, 2, 6]
best_i = 0
for i, x in enumerate(data):
    if x > data[best_i]:
        best_i = i
print(best_i)
`}`, 5, 0, 'The largest value, 9, is at index 5.', 'enumerate'),
      mc('concept', 'Which loop sums the numbers from 1 to n inclusive?', [
        ['for k in range(1, n + 1): total += k', 'Correct.'],
        ['for k in range(1, n): total += k', 'Stops at n − 1.'],
        ['for k in range(n): total += k', 'Goes from 0 to n − 1.'],
        ['for k in n: total += k', 'An int is not iterable.'],
      ], 'The stop value is excluded.', 'range'),
      mc('transfer', 'You have lists of sample IDs and their concentrations of the same length. How should you loop to print each pair?', [
        ['for sid, c in zip(ids, conc):', 'Correct: zip pairs items in step.'],
        ['for sid in ids: for c in conc:', 'Nested loops print every combination, n² lines.'],
        ['for i in range(len(ids) + 1):', 'The last index is out of range.'],
        ['while ids == conc:', 'That compares the lists.'],
      ], 'Parallel sequences call for zip.', 'zip'),
      mc('interpretation', 'Code that removes negative numbers from [−1, −2, 3] by looping over the list and calling remove leaves [−2, 3]. Why?', [
        ['Removing an item shifts later items left, so the loop skips the element after each removal', 'Correct: build a new list instead.'],
        ['remove only works on positive numbers', 'It removes any value.'],
        ['The loop ran backwards', 'It ran forwards and skipped.'],
        ['−2 is not negative in Python', 'It is.'],
      ], 'Do not modify a list while iterating over it.', 'Modifying while iterating', 3),
    ],
  },
];

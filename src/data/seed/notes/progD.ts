import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r, sh } from './progKit';

/**
 * Programming Fundamentals Units 7–8: testing and style; a first scientific
 * program. Every Python block is executed and every Git session is replayed
 * in a scratch repository by docs/verification/programming_fundamentals_check.py.
 */
export const progD: NoteSpec[] = [
  /* ---------------- Unit 7: Testing and Style ---------------- */
  {
    id: 'prog-u7-7-1',
    title: 'Writing Tests',
    core: r`A **test** is code that runs your code on an input whose correct output you know, and checks the result. Tests turn “I think it works” into evidence, and they warn you when a later change breaks something (a **regression**).

**Unit tests with pytest.** Put tests in files named \`test_*.py\`, write functions whose names start with \`test_\`, and use plain \`assert\` statements. Running \`pytest\` finds and runs them all and reports each failure with the values involved.

${py`
# pytest
def mean(xs):
    if not xs:
        raise ValueError("mean of empty list")
    return sum(xs) / len(xs)

def test_mean_simple():
    assert mean([2, 4, 6]) == 4

def test_mean_single():
    assert mean([7]) == 7

def test_mean_float():
    assert abs(mean([0.1, 0.2]) - 0.15) < 1e-12

def test_mean_empty():
    import pytest
    with pytest.raises(ValueError):
        mean([])
`}

**What to test.**
- **Typical cases** with answers you can work out by hand.
- **Edge cases**: empty input, one item, zero, negative numbers, very large values, the exact boundary of a condition.
- **Error cases**: invalid input should raise the documented exception (\`pytest.raises\`).
- **Known results**: a simulation of a coin should give about 0.5; an integral of a known function should match its formula.
- **Properties**: sorting twice equals sorting once; reversing a list twice gives it back.

**Floating-point results** should be compared with a tolerance: \`pytest.approx(0.15)\` or \`math.isclose\`.

**Good tests are** fast, independent (no test depends on another’s leftovers), deterministic (fixed random seeds) and specific (one idea per test, with a name that says what it checks).

**Test-driven development** writes a failing test first, then the simplest code that passes it, then tidies up (“red, green, refactor”). Even if you do not always work that way, writing a test before fixing a bug proves that the fix fixes it.

**What tests cannot do.** Tests show the presence of bugs, never their absence (Dijkstra). A passing suite means the cases you thought of work. That is why edge cases and independent checks matter.`,
    terms: [
      ['Unit test', 'A small automated check of one function or behaviour on a known case.'],
      ['Edge case', 'An input at the boundary of what a function handles, such as empty or zero.'],
      ['Regression', 'A bug that reappears or appears in something that used to work.'],
      ['pytest', 'A tool that discovers test_ functions and reports assertion failures in detail.'],
    ],
    math: [
      [r`|x_{\text{computed}}-x_{\text{expected}}|\le \varepsilon`, 'A tolerance check for floats.'],
      [r`\operatorname{sort}(\operatorname{sort}(x))=\operatorname{sort}(x)`, 'A property test: sorting is idempotent.'],
    ],
    example: {
      title: 'Finding the edge cases',
      q: 'List edge cases for a function `median(xs)`.',
      a: r`Empty list (should raise), one item, two items (average of the middle pair), odd and even lengths, unsorted input, repeated values, negative numbers and floats. A test with an even length catches the common bug of returning one middle value instead of the average of two.`,
    },
    pitfall: ['If all tests pass, the code is correct.', 'It is correct on the tested cases. Untested inputs, such as an empty list or an even-length list, may still fail. Add a test for every bug you find.'],
    extension: ['How much to test?', 'Coverage tools (coverage.py) report which lines your tests run. 100% line coverage is not proof of correctness, but untested lines are untested. The “Best Practices for Scientific Computing” paper (Wilson et al., 2014) recommends automated tests and turning bugs into test cases.'],
    checks: [
      { p: `How many of these tests fail? The code runs them and counts.

${py`
def median(xs):
    s = sorted(xs)
    return s[len(s) // 2]

tests = [([3, 1, 2], 2), ([5], 5), ([1, 2, 3, 4], 2.5), ([4, 4, 1, 9], 4)]
print(sum(median(xs) != expected for xs, expected in tests))
`}`, hint: 'Try the even-length lists by hand.', num: 1, tol: 0, why: 'For [1, 2, 3, 4] it returns 3, not 2.5. ([4, 4, 1, 9] sorts to [1, 4, 4, 9]; it returns 4, which happens to equal the correct median of 4.)' },
      { p: `How many test functions does pytest collect from this file? The code counts them the way pytest names them.

${py`
src = '''
def helper(x): return x
def test_one(): assert helper(1) == 1
def test_two(): assert helper(2) == 2
def check_three(): assert True
def testfour(): assert True
'''
ns = {}
exec(src, ns)
print(sum(1 for k in ns if k.startswith("test") and callable(ns[k])))
`}`, hint: 'pytest collects functions whose names start with “test”.', num: 3, tol: 0, why: 'test_one, test_two and testfour; helper and check_three are not collected.' },
    ],
    qs: [
      nq('application', `How many of the four tests pass? The code runs them.

${py`
def is_leap(y):
    return y % 4 == 0 and y % 100 != 0

cases = {2024: True, 1900: False, 2000: True, 2023: False}
print(sum(is_leap(y) == ok for y, ok in cases.items()))
`}`, 3, 0, 'The function forgets the 400 rule, so the 2000 test fails.', 'Edge cases'),
      nq('application', `What does this print?

${py`
import math
def area(r):
    return math.pi * r * r

checks = [math.isclose(area(1), 3.14159, rel_tol=1e-5),
          area(0) == 0,
          math.isclose(area(2), 4 * area(1)),
          area(1) == 3.14159]
print(sum(checks))
`}`, 3, 0, 'The last check compares a float with ==; the others use a tolerance or exact zero.', 'Testing floats'),
      nq('application', `What does this print?

${py`
import random
random.seed(0)
for _ in range(100):
    xs = [random.randint(-50, 50) for _ in range(random.randint(0, 10))]
    assert sorted(sorted(xs)) == sorted(xs)
    assert len(sorted(xs)) == len(xs)
print(200)
`}`, 200, 0, 'All 100 random cases satisfy both properties (200 assertions), so the program reaches the print.', 'Property tests'),
      mc('concept', 'Why should tests use a fixed random seed when the code involves randomness?', [
        ['So a failure can be reproduced exactly and the suite gives the same result every run', 'Correct.'],
        ['To make the code faster', 'Speed is unchanged.'],
        ['Because random is not allowed in tests', 'It is allowed with care.'],
        ['To hide rare failures', 'The aim is the opposite: make them repeatable.'],
      ], 'Deterministic tests.', 'Test design'),
      mc('transfer', 'A user reports that your unit converter gives a wrong answer for 0 °C. What should you do first?', [
        ['Write a test for 0 °C that fails, then fix the code until it passes and keep the test', 'Correct.'],
        ['Fix the code and tell the user', 'Without a test, the bug may return.'],
        ['Add a special case only for 0', 'Fixes a symptom.'],
        ['Remove 0 from the allowed inputs', 'Avoids the problem.'],
      ], 'Turn each bug into a test.', 'Regression tests'),
      mc('interpretation', 'A function passes 50 tests, all with lists of length 3 to 10. In use, it crashes on an empty list. What does this tell you?', [
        ['The tests never covered the edge case of empty input; passing tests only cover the cases they contain', 'Correct.'],
        ['pytest is broken', 'It ran what it was given.'],
        ['Empty lists are invalid Python', 'They are valid.'],
        ['50 tests are always enough', 'Number matters less than coverage of cases.'],
      ], 'Tests show the presence of bugs, never their absence.', 'Limits of testing', 3),
    ],
  },
  {
    id: 'prog-u7-7-2',
    title: 'Assertions',
    core: r`An **assertion** states something that must be true at a point in the program. If it is false, Python raises \`AssertionError\` immediately:

${py`
# raises AssertionError
def fraction_alive(alive, total):
    assert 0 <= alive <= total, f"bad counts: {alive=} {total=}"
    return alive / total

print(fraction_alive(30, 40))
fraction_alive(50, 40)
`}

**Why assert?** A wrong value usually causes trouble far from where it was created. An assertion stops the program **at the first moment** the assumption breaks, with a message, so the bug is found where it is born. This is **defensive programming**.

**Kinds of assertion.**
- **Preconditions** check inputs: “the volume is positive”, “the matrix is square”.
- **Postconditions** check results: “probabilities sum to 1”, “the output is sorted”.
- **Invariants** hold throughout: “the population is never negative”, “total equals the sum of the parts”.

${py`
def normalise(weights):
    total = sum(weights)
    out = [w / total for w in weights]
    assert abs(sum(out) - 1) < 1e-9          # postcondition
    return out

print(normalise([1, 1, 2]))
# Output:
# [0.25, 0.25, 0.5]
`}

**Assertions are not input validation.** Assertions can be switched off (\`python -O\` removes them). Use them for things that should **never** happen if the code is correct. For bad data from users or files, which **can** happen, raise a proper exception such as \`ValueError\`.

**Assertions are executable documentation.** \`assert len(row) == n_columns\` tells the reader an assumption that a comment might state but never checks.

**In tests**, assert is the core tool (Unit 7.1). In programs, sprinkle assertions where an assumption is subtle or a mistake would be costly.

**Don’t assert a tuple.** \`assert (x > 0, "x must be positive")\` asserts a non-empty tuple, which is always true. Python warns about it. Write \`assert x > 0, "x must be positive"\`.

**Programming by contract.** Assertions are a lightweight form of the logical reasoning about programs introduced by Hoare (1969): a precondition, a statement, and a postcondition that the statement guarantees.`,
    terms: [
      ['Assertion', 'A statement assert condition, message that raises AssertionError if the condition is false.'],
      ['Precondition / postcondition', 'What must hold before a function runs / what it guarantees afterwards.'],
      ['Invariant', 'A condition that stays true throughout a loop or the life of an object.'],
      ['Defensive programming', 'Checking assumptions so that errors are caught close to their cause.'],
    ],
    math: [
      [r`\{P\}\ S\ \{Q\}`, 'A Hoare triple: if P holds before S, Q holds after.'],
      [r`\sum_i p_i = 1,\ p_i\ge0`, 'A typical postcondition for a probability vector.'],
    ],
    example: {
      title: 'Catching a sign error early',
      q: 'A population model computes `N = N + r * N * (1 - N / K) * dt` in a loop. Where would an assertion help, and what should it check?',
      a: r`After each update: \`assert N >= 0, f"negative population at step {k}"\`. If a too-large dt makes N overshoot and go negative, the program stops at the exact step instead of producing a plot of nonsense later. A comment saying “N should stay positive” would never notice.`,
    },
    pitfall: ['Assertions are a good way to validate user input.', 'They disappear when Python runs with -O, and AssertionError tells the user nothing useful. Validate input with if and raise ValueError (or similar); keep asserts for internal assumptions.'],
    extension: ['Contracts and proofs', 'Hoare’s 1969 paper “An axiomatic basis for computer programming” showed how to prove programs correct with preconditions and postconditions. Languages such as Eiffel build contracts in; Python has assert, type hints checked by tools such as mypy, and libraries for property-based testing such as Hypothesis.'],
    checks: [
      { p: `How many of the calls raise AssertionError? The code counts.

${py`
def safe_sqrt(x):
    assert x >= 0, "negative input"
    return x ** 0.5

failures = 0
for x in [4, -1, 0, 2.25, -0.0001]:
    try:
        safe_sqrt(x)
    except AssertionError:
        failures += 1
print(failures)
`}`, hint: 'Which inputs are negative? (−0.0 is not.)', num: 2, tol: 0, why: '−1 and −0.0001.' },
      { p: `What does this print?

${py`
def normalise(ws):
    t = sum(ws)
    out = [w / t for w in ws]
    assert abs(sum(out) - 1) < 1e-9
    return out

print(normalise([3, 1, 4, 2])[2])
`}`, hint: '4 / 10.', num: 0.4, tol: 0, why: 'The weights sum to 10.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
N, r, K, dt = 10.0, 0.5, 100.0, 1.0
for step in range(30):
    N = N + r * N * (1 - N / K) * dt
    assert N >= 0
print(round(N))
`}`, 100, 0, 'With a small enough step the population approaches the carrying capacity K = 100 and the invariant holds.', 'Invariants'),
      nq('application', `What does this print?

${py`
N, r, K, dt = 10.0, 0.5, 100.0, 7.0
bad_step = None
for step in range(30):
    N = N + r * N * (1 - N / K) * dt
    if N < 0:
        bad_step = step
        break
print(bad_step)
`}`, 12, 0, 'With rΔt = 3.5 the update overshoots K and then bounces around it chaotically; at step 12 a large overshoot carries N below zero. An assertion would stop the run at that step instead of letting negative populations into the results.', 'Catching errors early'),
      nq('application', `How many of these statements would raise AssertionError? The code counts.

${py`
import warnings
warnings.simplefilter("ignore")
x = -5
count = 0
for check in ["assert x > 0", "assert (x > 0, 'msg')", "assert x != 0", "assert x > 0, 'msg'"]:
    try:
        exec(check)
    except AssertionError:
        count += 1
print(count)
`}`, 2, 0, 'The tuple form is always true (a non-empty tuple), so only the two plain assertions of x > 0 fail.', 'Assertion pitfalls'),
      mc('concept', 'When are assertions the right tool?', [
        ['To check internal assumptions that should never fail if the code is correct', 'Correct.'],
        ['To validate data typed by users', 'Use exceptions such as ValueError.'],
        ['To replace all tests', 'They complement tests.'],
        ['To speed up programs', 'They add a check.'],
      ], 'Assert the impossible; validate the possible.', 'Using assertions'),
      mc('transfer', 'A function computes a probability vector for a classifier. Which assertion is most useful at its end?', [
        ['assert all(p >= 0 for p in probs) and abs(sum(probs) - 1) < 1e-9', 'Correct: the defining properties.'],
        ['assert probs', 'Only checks it is non-empty.'],
        ['assert len(probs) == 3', 'Only valid for one case and misses the key properties.'],
        ['assert sum(probs) == 1', 'Exact float equality will fail spuriously.'],
      ], 'Postconditions state what the result must satisfy.', 'Postconditions'),
      mc('interpretation', 'A program with assertions works in development but, run with `python -O`, produces negative concentrations without complaint. Why?', [
        ['-O removes assert statements, so the checks that used to stop bad values no longer run', 'Correct: input validation must not rely on assert.'],
        ['-O changes arithmetic', 'It does not.'],
        ['The data changed', 'The behaviour points at the missing checks.'],
        ['Assertions only work in notebooks', 'They work everywhere unless optimised away.'],
      ], 'Assertions can be switched off.', 'Assertions and -O', 3),
    ],
  },
  {
    id: 'prog-u7-7-3',
    title: 'Code Style and Documentation',
    core: r`Code is read far more often than it is written, by colleagues and by your future self. **Style** is about making it easy to read. Python’s style guide is **PEP 8**.

**PEP 8 essentials.**
- **Indentation**: 4 spaces per level, never tabs mixed with spaces.
- **Line length**: at most 79 characters (many projects allow up to 99); wrap inside brackets.
- **Blank lines**: two around top-level functions and classes, one between methods.
- **Spaces**: around \`=\` in assignments and around binary operators; none inside brackets; none around \`=\` in keyword arguments (\`f(x, n=3)\`).
- **Imports**: at the top, one per line, standard library first, then third-party, then your own.
- **Naming**: \`snake_case\` for functions and variables, \`CapWords\` for classes, \`UPPER_CASE\` for constants. Avoid single-letter names except for short loop counters and mathematical symbols.
- **Comparisons**: \`if x is None\`, not \`== None\`; \`if not items\` for an empty sequence.

PEP 8 itself warns that “a foolish consistency is the hobgoblin of little minds”: readability is the goal, and local consistency within a project matters most.

**Docstrings** (PEP 257) describe what a function, class or module does: a one-line summary, then, if needed, the parameters, return value, exceptions and an example. \`help()\` shows them.

${py`
def dilution_volume(c1, c2, v2):
    """Return the stock volume needed for a dilution, from C1·V1 = C2·V2.

    c1: stock concentration; c2: target concentration (same units);
    v2: final volume. Raises ValueError if c2 > c1.
    """
    if c2 > c1:
        raise ValueError("target is more concentrated than stock")
    return c2 * v2 / c1

print(dilution_volume(10, 2, 50))
# Output:
# 10.0
`}

**Comments** explain **why**, not what. \`x += 1  # increment x\` adds nothing; \`# skip the header row\` does.

**Tools** do the routine work: a **formatter** (black, ruff format) rewrites layout automatically; a **linter** (ruff, flake8, pylint) flags unused variables, undefined names and style issues; **type hints** (\`def mean(xs: list[float]) -> float:\`) document types and can be checked with mypy.

**The Zen of Python** (\`import this\`, PEP 20) sums up the spirit: “Beautiful is better than ugly. Explicit is better than implicit. Simple is better than complex. Readability counts.”`,
    terms: [
      ['PEP 8', 'Python’s official style guide for code layout and naming.'],
      ['Docstring', 'A string literal at the start of a module, class or function that documents it (PEP 257).'],
      ['Linter', 'A tool that flags likely bugs and style problems without running the code.'],
      ['Type hint', 'An annotation such as x: float or -> list[int] describing expected types.'],
    ],
    math: [
      [r`C_1V_1=C_2V_2 \Rightarrow V_1=\tfrac{C_2V_2}{C_1}`, 'The dilution formula documented in the example.'],
      [r`\text{line length} \le 79`, 'PEP 8’s limit for code lines.'],
    ],
    example: {
      title: 'Restyling a function',
      q: 'Restyle: `def F(a,b):return a*b/2 #compute`.',
      a: r`\`def triangle_area(base, height):\` on its own line, a docstring “Return the area of a triangle.”, and \`return base * height / 2\` indented by four spaces. The name now says what it computes, the spaces follow PEP 8, and the useless comment is replaced by documentation.`,
    },
    pitfall: ['Comments should describe each line.', 'Comments that repeat the code go stale and add noise. Explain intent, assumptions, units and reasons; let clear names say what the code does.'],
    extension: ['Documenting scientific software', 'Lee’s “Ten simple rules for documenting scientific software” (2018) recommends a README that says what the code does, how to install and run it, an example, and how to cite it. Taschuk and Wilson’s rules for robust research software (2017) add: use version control, check inputs, and give the code a test suite.'],
    checks: [
      { p: 'Which name follows PEP 8 for a constant: `MaxIter`, `max_iter`, `MAX_ITER` or `maxIter`? Answer with its position (1–4).', hint: 'Constants are upper case.', num: 3, tol: 0, why: 'MAX_ITER.' },
      { p: `Count the lines of this file that are longer than PEP 8’s 79 characters. The code measures them.

${py`
code = """def f(x):
    return x
# a comment that goes on and on and on and on and on and on and on and on and on and on and on
result = [value_one_with_a_long_name * value_two_with_another_long_name for value_one_with_a_long_name in range(10)]
"""
print(sum(len(line) > 79 for line in code.splitlines()))
`}`, hint: 'Count characters per line.', num: 2, tol: 0, why: 'The comment line and the long comprehension both exceed 79.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
def dilution_volume(c1, c2, v2):
    """Return V1 from C1·V1 = C2·V2."""
    return c2 * v2 / c1

print(dilution_volume(c1=250, c2=5, v2=100) + len(dilution_volume.__doc__.split()))
`}`, 8, 0, 'V1 = 5 × 100 / 250 = 2 mL, and split() finds 6 words in the docstring (“=” counts as one): 2 + 6 = 8.', 'Docstrings'),
      nq('application', `How many PEP 8 naming violations are in this list? The code applies the conventions.

${py`
import re
names = {"compute_mean": "function", "ComputeMean": "function", "Sample": "class",
         "sample_data": "class", "MAX_SIZE": "constant", "maxSize": "constant"}
rules = {"function": r"[a-z_][a-z0-9_]*", "class": r"[A-Z][A-Za-z0-9]*", "constant": r"[A-Z][A-Z0-9_]*"}
print(sum(not re.fullmatch(rules[kind], n) for n, kind in names.items()))
`}`, 3, 0, 'ComputeMean (a function), sample_data (a class) and maxSize (a constant) break the conventions.', 'Naming'),
      nq('application', `What does this print?

${py`
def mean(xs: list[float]) -> float:
    return sum(xs) / len(xs)

print(len(mean.__annotations__) * 10 + mean([1.0, 2.0, 6.0]))
`}`, 23, 0, 'Two annotations (xs and return) and a mean of 3.0.', 'Type hints'),
      mc('concept', 'What should a good comment explain?', [
        ['Why the code does something: intent, assumptions, units or a non-obvious reason', 'Correct.'],
        ['What each line does in words', 'Clear code shows that itself.'],
        ['The history of every change', 'Version control records history.'],
        ['Nothing: good code needs no comments', 'Some reasons can only be stated in words.'],
      ], 'Comments for why, names for what.', 'Comments'),
      mc('transfer', 'A team argues about spacing and line breaks in every code review. What helps most?', [
        ['Adopt an automatic formatter and linter so layout is settled by a tool, not by debate', 'Correct.'],
        ['Let each person use their own style', 'Inconsistent and noisy diffs.'],
        ['Ban comments', 'Unrelated.'],
        ['Use shorter variable names', 'Unrelated and worse.'],
      ], 'Automate what can be automated.', 'Tooling'),
      mc('interpretation', 'Code with names a, b2, tmp and xx works, but a reviewer needs an hour to understand ten lines. What is the main problem?', [
        ['The names carry no meaning, so the reader must reconstruct the intent from the arithmetic', 'Correct: rename to say what each value is.'],
        ['The code is too fast', 'Speed is not the issue.'],
        ['The reviewer lacks experience', 'Readable code helps every reader.'],
        ['Python needs more comments than other languages', 'Good names reduce the need.'],
      ], 'Readability counts.', 'Naming', 3),
    ],
  },
  {
    id: 'prog-u7-7-4',
    title: 'Version Control Basics',
    core: r`**Version control** records the history of your files, so you can see what changed, when and why, go back to any earlier state, and work with others without overwriting each other. **Git** is the standard tool.

**Core ideas.**
- A **repository** is a project folder whose history Git tracks (in a hidden \`.git\` folder).
- A **commit** is a snapshot of the tracked files, with an author, a date and a **message** explaining the change. Each commit has an ID (a hash) and points to its parent.
- The **staging area** collects the changes that will go into the next commit, so one commit can contain a coherent piece of work.

**The everyday cycle:**

${sh`
git init -q lab
cd lab
echo "print('hello')" > analysis.py
git add analysis.py
git commit -q -m "Add first analysis script"
echo "print('mean = 4.2')" >> analysis.py
git status --short
git add analysis.py
git commit -q -m "Print the mean"
git log --format=%s
# Output:
#  M analysis.py
# Print the mean
# Add first analysis script
`}

- \`git status\` shows what has changed (\` M\` means modified but not yet staged).
- \`git diff\` shows the exact lines changed.
- \`git log\` lists commits, newest first.

**Good commits** are small and focused, with messages that say **why** (“Fix off-by-one in baseline window”), not just “update”.

**Branches** let you develop a feature or try an idea in parallel: \`git switch -c new-plot\`, commit there, then **merge** it back. If two branches change the same lines, Git asks you to resolve the **conflict** by hand.

**Remotes** such as GitHub or GitLab hold a shared copy: \`git push\` uploads your commits and \`git pull\` downloads others’. A remote is also an off-site backup.

**What not to commit:** large generated data, passwords and API keys, and temporary files. List patterns in a \`.gitignore\` file.

**Why scientists use it.** Version control records exactly which code produced which result, which is the basis of reproducibility. Tag the commit used for a paper (\`git tag paper-v1\`) so it can always be found.`,
    terms: [
      ['Repository', 'A folder whose files Git tracks, with their whole history.'],
      ['Commit', 'A recorded snapshot of the tracked files with a message, author and parent.'],
      ['Staging area', 'Where changes are collected (git add) before being committed.'],
      ['Branch', 'A movable pointer to a line of commits, used to develop work in parallel.'],
    ],
    math: [
      [r`C_0 \leftarrow C_1 \leftarrow C_2`, 'Each commit points to its parent, forming the history.'],
      [r`\lceil\log_2 n\rceil`, 'Steps for git bisect to find the commit that introduced a bug among n.'],
    ],
    example: {
      title: 'Recovering a deleted function',
      q: 'You deleted a function a week ago and now need it back. How does Git help?',
      a: r`\`git log -S "def baseline"\` finds the commits that added or removed that text; \`git show <commit>\` shows the old version, and you can copy the function back or restore the whole file from that commit with \`git restore --source <commit> file.py\`. Without version control, it would be gone.`,
    },
    pitfall: ['Committing rarely, in big batches, keeps the history clean.', 'Large mixed commits make it hard to see what changed, to find a bug with bisect and to undo one change without others. Commit small, coherent steps often.'],
    extension: ['Git for reproducible science', 'Ram (2013) argued that Git makes scientific work more transparent and reproducible; Perez-Riverol et al. (2016) give ten rules for using Git and GitHub in research, from committing often to using issues for tracking problems. Software Carpentry’s “Version Control with Git” lesson is a free, hands-on introduction.'],
    checks: [
      { p: `How many commits does this history have? The code replays it in a scratch repository and counts.

${sh`
git init -q demo
cd demo
for i in 1 2 3; do echo "step $i" >> log.txt; git add log.txt; git commit -q -m "Step $i"; done
echo "notes" > notes.txt
git status --short
git rev-list --count HEAD
# Output:
# ?? notes.txt
# 3
`}`, hint: 'The untracked file was never committed.', num: 3, tol: 0, why: 'Three commits; notes.txt is untracked (??).' },
      { p: 'A bug appeared somewhere in the last 64 commits. How many tests does `git bisect` need at most?', hint: r`$2^6=64$.`, num: 6, tol: 0, why: r`$\log_2 64=6$.` },
    ],
    qs: [
      nq('application', `How many files are in the second commit? The code replays the history and counts.

${sh`
git init -q proj
cd proj
echo a > a.py
echo b > b.py
git add a.py b.py
git commit -q -m "Add a and b"
echo c > c.py
echo more >> a.py
git add c.py a.py
git commit -q -m "Add c, extend a"
git show --name-only --format= HEAD | wc -l
# Output:
# 2
`}`, 2, 0, 'The second commit changed a.py and added c.py.', 'Commits'),
      nq('application', `How many commits are on main after the merge? The code replays the history.

${sh`
git init -q branchy
cd branchy
echo base > f.txt
git add f.txt
git commit -q -m "Base"
git switch -q -c feature
echo feature > g.txt
git add g.txt
git commit -q -m "Feature"
git switch -q main
git merge -q feature
git rev-list --count HEAD
# Output:
# 2
`}`, 2, 0, 'main had not moved, so the merge is a fast-forward: Base and Feature.', 'Branches'),
      nq('application', `How many files does git status report as untracked once .gitignore is in place? The code checks.

${sh`
git init -q ignored
cd ignored
printf "*.csv\n__pycache__/\n" > .gitignore
echo x > data.csv
echo y > big.csv
echo z > run.py
mkdir __pycache__
echo w > __pycache__/run.pyc
git status --short --untracked-files=all | grep -c '??'
# Output:
# 2
`}`, 2, 0, 'Only .gitignore and run.py; the CSV files and __pycache__ are ignored.', '.gitignore'),
      mc('concept', 'What does `git add` do?', [
        ['Stages changes so they will be included in the next commit', 'Correct.'],
        ['Creates a commit', 'git commit does that.'],
        ['Uploads to GitHub', 'git push does that.'],
        ['Adds a new branch', 'git switch -c does that.'],
      ], 'add stages; commit records; push shares.', 'The Git cycle'),
      mc('transfer', 'A collaborator asks which version of your code produced Figure 3 of a paper submitted last year. What makes this easy?', [
        ['Having tagged (or noted the hash of) the commit used for the paper', 'Correct.'],
        ['Searching your email for attachments', 'Unreliable.'],
        ['Rerunning the latest code', 'It may have changed since.'],
        ['Remembering roughly what changed', 'Not reproducible.'],
      ], 'Tie results to commits.', 'Reproducibility'),
      mc('interpretation', 'A repository’s history has 3 commits in two years, each called “update” and touching 40 files. What is the practical cost?', [
        ['It is nearly impossible to find when a change or bug was introduced, or to undo one change without the others', 'Correct.'],
        ['None: Git compresses history', 'Storage is not the problem.'],
        ['Git will refuse to work', 'It works, but helps little.'],
        ['The code must be wrong', 'History quality says nothing about correctness.'],
      ], 'Small, described commits make history useful.', 'Commit practice', 3),
    ],
  },

  /* ---------------- Unit 8: A First Scientific Program ---------------- */
  {
    id: 'prog-u8-8-1',
    title: 'NumPy Arrays',
    core: r`**NumPy** provides the **array**: a grid of numbers of one type, stored compactly and processed by fast compiled code. It is the foundation of scientific Python (Harris et al., 2020).

${py`
import numpy as np
a = np.array([1.0, 2.0, 3.0, 4.0])
print(a * 2, a.sum(), a.mean())
print(np.arange(0, 1, 0.25), np.linspace(0, 1, 5))
# Output:
# [2. 4. 6. 8.] 10.0 2.5
# [0.   0.25 0.5  0.75] [0.   0.25 0.5  0.75 1.  ]
`}

**Vectorisation.** Arithmetic applies **elementwise** to whole arrays, with no Python loop: \`a * 2\`, \`a + b\`, \`np.sqrt(a)\`, \`np.exp(-t / tau)\`. This is both shorter and typically 10 to 100 times faster than a loop over a list.

**Shape and dimensions.** \`a.shape\` gives the size along each axis: \`(4,)\` for a vector, \`(3, 4)\` for a 3 × 4 table. \`reshape\` changes the shape without changing the data.

**Indexing.**
- \`m[i, j]\` is one element; \`m[i]\` or \`m[i, :]\` row i; \`m[:, j]\` column j.
- Slices work as for lists. A slice of an array is a **view** of the same data: changing it changes the original. Use \`.copy()\` for an independent copy.
- **Boolean masks** select by condition: \`a[a > 2]\` gives the values above 2, and \`(a > 2).sum()\` counts them.

**Reductions along axes.** \`m.sum(axis=0)\` sums down each column; \`axis=1\` along each row. \`mean\`, \`std\`, \`min\`, \`max\` and \`argmax\` work the same way.

**Broadcasting.** Arrays of different shapes combine when their trailing dimensions match or are 1: a (3, 4) table minus a (4,) row of column means subtracts the means from every row.

${py`
import numpy as np
m = np.array([[1, 2, 3], [4, 5, 6]])
centred = m - m.mean(axis=0)
print(m.shape, m.sum(axis=1), centred[0])
# Output:
# (2, 3) [ 6 15] [-1.5 -1.5 -1.5]
`}

**Types matter.** An array has one dtype. Integer arrays use fixed-size integers that can overflow (unlike Python ints), and \`np.array([1, 2]) / 2\` gives floats. NaN (\`np.nan\`) marks missing values; \`np.nanmean\` ignores them.`,
    terms: [
      ['Array', 'A NumPy grid of values of one type with a fixed shape.'],
      ['Vectorisation', 'Expressing a computation on whole arrays instead of element-by-element loops.'],
      ['Broadcasting', 'NumPy’s rule for combining arrays of different but compatible shapes.'],
      ['Boolean mask', 'An array of True/False used to select elements.'],
    ],
    math: [
      [r`(\mathbf a+\mathbf b)_i=a_i+b_i`, 'Elementwise arithmetic.'],
      [r`\tilde m_{ij}=m_{ij}-\bar m_{\cdot j}`, 'Centring columns by broadcasting.'],
    ],
    example: {
      title: 'Loop versus array',
      q: 'Compute $y=e^{-t/2}$ for 1,000,000 values of t from 0 to 10, with a list and a loop, and with NumPy. How do they compare?',
      a: r`The loop is \`[math.exp(-x / 2) for x in t_list]\`; the array version is \`np.exp(-t / 2)\`. Both give the same numbers, but the array version runs in compiled code without creating a million Python float objects, typically tens of times faster, and reads like the formula.`,
    },
    pitfall: ['Slicing an array makes a copy, like slicing a list.', 'An array slice is a view of the same memory. `b = a[:3]; b[0] = 99` changes a too. Use a[:3].copy() when you need independence.'],
    extension: ['Why arrays are fast', 'A Python list holds pointers to separate objects scattered in memory; an array holds raw numbers side by side, so compiled loops can stream through them and use the processor’s vector instructions. van der Walt, Colbert and Varoquaux (2011) describe the design: a data buffer plus shape, strides and dtype.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
a = np.arange(1, 11)
print(a[a % 3 == 0].sum() + (a > 7).sum())
`}`, hint: 'Multiples of 3 up to 10, plus a count.', num: 21, tol: 0, why: '3 + 6 + 9 = 18; three values exceed 7.' },
      { p: `What does this print?

${py`
import numpy as np
a = np.array([10, 20, 30, 40])
b = a[1:3]
b[0] = 99
print(a.sum())
`}`, hint: 'b is a view.', num: 179, tol: 0, why: 'a becomes [10, 99, 30, 40].' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
m = np.arange(12).reshape(3, 4)
print(m[2, 1] + m[:, 3].sum() + m.shape[0] * m.shape[1])
`}`, 42, 0, r`m[2, 1] = 9; column 3 is 3, 7, 11 (sum 21); 3 × 4 = 12: 9 + 21 + 12 = 42.`, 'Indexing'),
      nq('application', `What does this print?

${py`
import numpy as np
scores = np.array([[70, 80], [90, 60], [50, 100]])
z = scores - scores.mean(axis=0)
print(z[2, 1] + scores.mean(axis=1).max())
`}`, 95, 0, r`Column means are 70 and 80, so z[2, 1] = 100 − 80 = 20. Every row mean is 75, so the maximum is 75: 20 + 75 = 95.`, 'Broadcasting'),
      nq('application', `What does this print?

${py`
import numpy as np
x = np.array([2.0, np.nan, 4.0, 6.0])
print(np.isnan(np.mean(x)) + np.nanmean(x))
`}`, 5, 0, 'The plain mean is NaN (True = 1); nanmean ignores the NaN: 4.0. 1 + 4 = 5.', 'Missing values'),
      mc('concept', 'Why is `np.sqrt(a)` usually much faster than `[math.sqrt(x) for x in a]` for a large array?', [
        ['It runs one compiled loop over contiguous numbers instead of a Python-level loop over objects', 'Correct.'],
        ['NumPy uses a different square-root formula', 'The results agree.'],
        ['NumPy skips some elements', 'It processes all of them.'],
        ['math.sqrt is inaccurate', 'It is accurate.'],
      ], 'Vectorise to move loops into compiled code.', 'Vectorisation'),
      mc('transfer', 'A (1000, 5) array holds 1000 samples of 5 measurements. How do you standardise each measurement (column) to mean 0 and standard deviation 1?', [
        ['(X - X.mean(axis=0)) / X.std(axis=0), using broadcasting', 'Correct.'],
        ['(X - X.mean()) / X.std(), over the whole array', 'Mixes the five measurements.'],
        ['A double for loop over every element computing the mean each time', 'Slow and error-prone.'],
        ['X.mean(axis=1)', 'That averages each sample across measurements.'],
      ], 'Choose the axis deliberately.', 'Axes and broadcasting'),
      mc('interpretation', 'After `sub = data[:100]; sub -= sub.mean()`, the full data set’s first 100 values are centred too. Why?', [
        ['sub is a view of data, and -= modifies it in place', 'Correct: use data[:100].copy() for an independent subset.'],
        ['NumPy centres everything automatically', 'It does not.'],
        ['mean modifies the array', 'mean only reads.'],
        ['The slice copied the data', 'It did not, which is the point.'],
      ], 'Array slices are views.', 'Views', 3),
    ],
  },
  {
    id: 'prog-u8-8-2',
    title: 'Plotting with Matplotlib',
    core: r`**Matplotlib** (Hunter, 2007) is Python’s standard plotting library. The usual pattern creates a **figure** and one or more **axes**, then draws on the axes:

${py`
import numpy as np
import matplotlib.pyplot as plt

t = np.linspace(0, 10, 200)
fig, ax = plt.subplots(figsize=(6, 4))
ax.plot(t, np.exp(-t / 3), label="τ = 3 s")
ax.plot(t, np.exp(-t / 1), label="τ = 1 s", linestyle="--")
ax.set_xlabel("time (s)")
ax.set_ylabel("fraction remaining")
ax.set_title("Exponential decay")
ax.legend()
fig.savefig("decay.png", dpi=200)
print(len(ax.lines))
# Output:
# 2
`}

**Choose the plot for the question.**
- **Line plot** (\`ax.plot\`): a quantity changing along a continuous axis, such as time.
- **Scatter plot** (\`ax.scatter\`): the relationship between two measured variables.
- **Histogram** (\`ax.hist\`): the distribution of one variable.
- **Bar chart** (\`ax.bar\`): counts or totals for categories. For continuous data from small samples, show the individual points (a strip or dot plot), not just bars of means: bars hide the spread and the sample size (Weissgerber et al., 2015).
- **Error bars** (\`ax.errorbar\`): always say whether they are standard deviations, standard errors or confidence intervals.

**Every figure needs:**
- axis labels **with units**;
- a legend when there is more than one series (or direct labels);
- readable font sizes at the size it will be shown;
- honest scales: start bar charts at zero; say when an axis is logarithmic (\`ax.set_yscale("log")\`).

**Several panels.** \`fig, axes = plt.subplots(2, 2)\` gives a 2 × 2 grid; \`axes[0, 1]\` is the top-right panel. Use \`sharex=True\` when panels share an axis.

**Save, don’t screenshot.** \`fig.savefig("fig.pdf")\` gives a vector file that stays sharp at any size; PNG at 200–300 dpi suits slides and the web. Generate every figure from a script, so it can be regenerated when the data change.

**Colour.** Use perceptually uniform colour maps such as \`viridis\` for continuous values, avoid red–green contrasts that many readers cannot distinguish, and do not rely on colour alone: vary line style or marker too.`,
    terms: [
      ['Figure / axes', 'The whole image / one plotting area within it, with its own x and y axes.'],
      ['Legend', 'A key that names each plotted series.'],
      ['Histogram', 'A plot of how many values fall in each bin of a variable’s range.'],
      ['Vector graphics', 'Images stored as shapes (PDF, SVG) that stay sharp when scaled.'],
    ],
    math: [
      [r`N(t)=N_0e^{-t/\tau}`, 'The decay curves in the example.'],
      [r`\text{pixels} = \text{inches} \times \text{dpi}`, 'Size of a saved raster image.'],
    ],
    example: {
      title: 'A bar chart that hides the data',
      q: 'Two groups of 5 have means 10 and 12. A bar chart of the means looks like a clear difference. What could the raw data look like, and what should you plot?',
      a: r`Group A might be 9, 10, 10, 10, 11 and group B 2, 4, 14, 20, 20: the same means, but B is so spread that the difference is not convincing. Plot every point (a strip plot) with the means marked, and state the sample size.`,
    },
    pitfall: ['A plot with good data needs no labels.', 'Without axis labels and units a reader cannot tell what is shown or how big the effect is. Label everything, as if the figure will be seen on its own.'],
    extension: ['Ten simple rules for better figures', 'Rougier, Droettboom and Bourne (2014) give rules such as: know your audience, identify your message, adapt the figure to the medium, avoid chartjunk, use colour effectively and do not trust the defaults. Matplotlib’s own gallery shows code for hundreds of plot types.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
import matplotlib.pyplot as plt
fig, axes = plt.subplots(2, 3, figsize=(9, 5))
axes[1, 2].hist(np.arange(100), bins=10)
print(axes.size + len(axes[1, 2].patches))
`}`, hint: 'Count panels and histogram bars.', num: 16, tol: 0, why: '6 panels and 10 bars.' },
      { p: `How many pixels wide is the saved image? The code saves and measures it.

${py`
import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(6, 4))
ax.plot([0, 1], [0, 1])
fig.savefig("line.png", dpi=150)
img = plt.imread("line.png")
print(img.shape[1])
`}`, hint: 'inches × dpi.', num: 900, tol: 0, why: r`$6\times150=900$ pixels.` },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(1)
data = rng.normal(0, 1, 1000)
fig, ax = plt.subplots()
counts, edges, bars = ax.hist(data, bins=20)
print(int(counts.sum()) + len(edges))
`}`, 1021, 0, 'All 1000 values fall in some bin, and 20 bins have 21 edges.', 'Histograms'),
      nq('application', `What does this print?

${py`
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
for tau in [1, 2, 3]:
    ax.plot([0, 1], [1, tau], label=f"tau={tau}")
ax.set_yscale("log")
leg = ax.legend()
print(len(leg.get_texts()) * 10 + int(ax.get_yscale() == "log"))
`}`, 31, 0, 'Three labelled series and a logarithmic y axis.', 'Legends and scales'),
      nq('application', `What does this print?

${py`
import numpy as np
a = np.array([9, 10, 10, 10, 11])
b = np.array([2, 4, 14, 20, 20])
print(b.mean() - a.mean() + round(b.std(ddof=1) / a.std(ddof=1)))
`}`, 14, 0, r`The means differ by 2. B’s standard deviation (8.6) is about 12 times A’s (0.71): 2 + 12 = 14. The bars of the means would hide this completely.`, 'Showing spread'),
      mc('concept', 'Which plot best shows the relationship between body mass and metabolic rate across 200 animals?', [
        ['A scatter plot (often on log–log axes)', 'Correct.'],
        ['A pie chart', 'Shows shares of a whole.'],
        ['A bar chart of the two means', 'Loses the relationship.'],
        ['A single histogram of mass', 'Shows one variable only.'],
      ], 'Two continuous variables: scatter.', 'Choosing plots'),
      mc('transfer', 'A figure will be printed in a journal at full page width and reused in slides. What is the best way to produce it?', [
        ['A script that builds it from the data and saves a vector PDF (and a high-dpi PNG for slides)', 'Correct.'],
        ['A screenshot of the plot window', 'Blurry and not reproducible.'],
        ['Editing the image by hand after export', 'Cannot be regenerated.'],
        ['A 72 dpi PNG', 'Too low for print.'],
      ], 'Figures should be regenerated from code.', 'Saving figures'),
      mc('interpretation', 'A bar chart’s y axis starts at 95, and a 2% difference between bars looks like a factor of three. What is wrong?', [
        ['Bar length encodes value, so a truncated axis exaggerates the difference; bars should start at zero', 'Correct.'],
        ['Nothing; it emphasises the effect', 'It misleads.'],
        ['The data are wrong', 'The display is.'],
        ['It should use a log scale', 'Bars still need a zero baseline.'],
      ], 'Honest scales.', 'Graphical integrity', 3),
    ],
  },
  {
    id: 'prog-u8-8-3',
    title: 'Simulating a Simple Model',
    core: r`A **simulation** follows a model forward in time, step by step. This topic builds a complete one: **logistic population growth**,

$$\frac{dN}{dt}=rN\Big(1-\frac{N}{K}\Big),$$

where r is the growth rate and K the carrying capacity. It has an exact solution, so we can **check** the simulation against it.

**Step 1: discretise.** Replace the derivative by a small step Δt (Euler’s method):
$$N_{k+1}=N_k+\Delta t\, rN_k\Big(1-\frac{N_k}{K}\Big).$$

**Step 2: code it as a function** with parameters, not hard-coded numbers:

${py`
import numpy as np

def logistic_euler(N0, r, K, dt, t_end):
    n_steps = int(round(t_end / dt))
    t = np.linspace(0, n_steps * dt, n_steps + 1)
    N = np.empty(n_steps + 1)
    N[0] = N0
    for k in range(n_steps):
        N[k + 1] = N[k] + dt * r * N[k] * (1 - N[k] / K)
    return t, N

def logistic_exact(t, N0, r, K):
    return K / (1 + (K - N0) / N0 * np.exp(-r * t))

t, N = logistic_euler(N0=10, r=0.5, K=1000, dt=0.1, t_end=20)
err = np.max(np.abs(N - logistic_exact(t, 10, 0.5, 1000)))
print(round(N[-1], 1), round(err, 1))
# Output:
# 995.6 20.1
`}

**Step 3: verify.** Compare with the exact solution. The largest error is about 20 individuals out of 1000. Halving Δt should roughly halve the error, because Euler’s method is **first order**; checking this convergence is a standard test that the code is right.

**Step 4: explore.** Run the model for different parameters, plot the results, and ask what changes.

**Stochastic models.** Real small populations fluctuate by chance. A simple stochastic version draws births and deaths at random each step (with a seeded generator: \`rng = np.random.default_rng(42)\`), runs many replicates and reports the mean and spread, for example the fraction of runs that go extinct.

**Discrete-time surprises.** The discrete logistic map $x_{k+1}=\rho x_k(1-x_k)$ settles to a fixed point for small ρ, oscillates between two values for ρ just above 3, and becomes chaotic near ρ = 3.57 (May, 1976). The same equation can behave completely differently depending on its step size and parameters, which is one more reason to check simulations against known cases.`,
    terms: [
      ['Simulation', 'Computing how a model evolves by repeatedly applying its update rule.'],
      ['Euler’s method', 'Advancing an ODE by N ← N + Δt·f(N); first-order accurate.'],
      ['Verification', 'Checking that code solves the model correctly, for example against an exact solution.'],
      ['Replicate', 'One run of a stochastic simulation; many replicates estimate the distribution of outcomes.'],
    ],
    math: [
      [r`N(t)=\frac{K}{1+\frac{K-N_0}{N_0}e^{-rt}}`, 'The exact logistic solution, used to verify the code.'],
      [r`\text{error}\propto\Delta t`, 'Euler’s method is first order: halving Δt halves the error.'],
    ],
    example: {
      title: 'A convergence check',
      q: 'The maximum error is 20.1 at Δt = 0.1. What do you expect at Δt = 0.05 and 0.025, and what would it mean if the error did not shrink?',
      a: r`About 10 and 5: each halving of Δt halves a first-order error. If the error stayed the same, the bug would be in the model equation (or the exact solution), not in the step size, because a correct Euler scheme must converge.`,
    },
    pitfall: ['If the simulated curve looks reasonable, it is correct.', 'A wrong sign or a misplaced bracket can still give a smooth S-shaped curve. Compare with an exact solution or a limiting case, and check that the error shrinks as Δt shrinks.'],
    extension: ['Beyond Euler', 'Higher-order methods such as Runge–Kutta (scipy.integrate.solve_ivp, the RK45 method by default) reach the same accuracy with far fewer steps and choose the step size automatically. The next course, Scientific Computing, covers them and the SciPy library (Virtanen et al., 2020).'],
    checks: [
      { p: `What does this print? (It measures how the error changes when Δt is halved.)

${py`
import numpy as np

def run(dt):
    n = int(round(20 / dt))
    N = 10.0
    for k in range(n):
        N = N + dt * 0.5 * N * (1 - N / 1000)
    return N

exact = 1000 / (1 + 99 * np.exp(-0.5 * 20))
print(round(abs(run(0.1) - exact) / abs(run(0.05) - exact)))
`}`, hint: 'First-order method.', num: 2, tol: 0, why: 'The final-time error roughly halves.' },
      { p: `What does this print? (The logistic map at ρ = 3.2 settles into a cycle.)

${py`
x = 0.2
for _ in range(1000):
    x = 3.2 * x * (1 - x)
values = set()
for _ in range(16):
    x = 3.2 * x * (1 - x)
    values.add(round(x, 6))
print(len(values))
`}`, hint: 'Just above ρ = 3 the fixed point splits.', num: 2, tol: 0, why: 'A period-2 cycle between about 0.513 and 0.799.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
K, r, N0 = 1000, 0.5, 10
t_half = np.log((K - N0) / N0) / r
N = K / (1 + (K - N0) / N0 * np.exp(-r * t_half))
print(round(N))
`}`, 500, 0, r`At $t=\ln(99)/r\approx9.19$ the population is exactly K/2: the inflection point of the S-curve.`, 'Exact solution'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(42)
extinct = 0
for rep in range(2000):
    n = 5
    for step in range(50):
        births = rng.binomial(n, 0.1)
        deaths = rng.binomial(n, 0.1)
        n = n + births - deaths
        if n == 0:
            extinct += 1
            break
print(round(extinct / 2000, 1))
`}`, 0.3, 0.1, 'Even with equal birth and death probabilities, a small population often goes extinct by chance within 50 steps; about 30% of runs do. The seed makes this exact result repeatable.', 'Stochastic simulation'),
      nq('application', `What does this print? (Euler with a step that is too large.)

${py`
N, r, K, dt = 900.0, 0.5, 1000.0, 5.0
for _ in range(20):
    N = N + dt * r * N * (1 - N / K)
print(int(N > K * 1.2 or N < K * 0.8))
`}`, 1, 0, r`With $r\Delta t=2.5$ the discrete update oscillates (or worse) around K instead of settling: the step is unstable. Stability of Euler here needs $r\Delta t<2$.`, 'Step-size stability'),
      mc('concept', 'Why compare the simulation with the exact logistic solution?', [
        ['To verify that the code solves the equation correctly before trusting it where no exact solution exists', 'Correct.'],
        ['Because simulations are always wrong', 'They are approximate, and the comparison measures how much.'],
        ['To make the plot prettier', 'Not the purpose.'],
        ['Because the exact solution is faster to compute than to look up', 'Irrelevant.'],
      ], 'Verify on a case with a known answer.', 'Verification'),
      mc('transfer', 'You add predators to the model, and no exact solution exists. How can you still check your code?', [
        ['Test limiting cases (no predators should reproduce the logistic result), check conservation or equilibrium values, and confirm the error shrinks as Δt shrinks', 'Correct.'],
        ['Trust it because the logistic version worked', 'New code can have new bugs.'],
        ['Run it once with a large Δt', 'Gives no check.'],
        ['Ask whether the plot looks plausible', 'Plausible is not verified.'],
      ], 'Limiting cases and convergence tests.', 'Checking models'),
      mc('interpretation', 'Halving Δt in your Euler simulation does not change the error at all. What does this suggest?', [
        ['The error does not come from the time step: there is probably a mistake in the model equation, a parameter or the reference solution', 'Correct.'],
        ['Euler’s method has reached perfect accuracy', 'Then the error would be near zero.'],
        ['Δt does not matter in Euler’s method', 'It controls the error.'],
        ['The computer ran out of precision', 'Not at these sizes.'],
      ], 'A correct scheme converges.', 'Convergence', 3),
    ],
  },
  {
    id: 'prog-u8-8-4',
    title: 'Writing Up Results',
    core: r`A computational result is only useful if others (and you, later) can understand it, trust it and reproduce it. Writing up is part of the work, not an afterthought.

**A short report or notebook should state:**
1. **The question**: what you set out to find.
2. **The model or method**: equations, parameters with units, the algorithm, the step size and the random seed.
3. **The software**: language and package versions (\`np.__version__\`), and where the code is (a repository and commit).
4. **The results**: figures and tables with labels, units and sample sizes; numbers with sensible precision and uncertainty.
5. **The checks**: how you verified the code (exact solutions, convergence, tests).
6. **Limitations**: what the model leaves out and where its answers should not be trusted.

**Reproducibility in practice** (Sandve et al., 2013; Wilson et al., 2017):
- keep the raw data unchanged; derive everything else by code;
- record every step in scripts, not by hand in a spreadsheet;
- fix and report random seeds;
- record software versions;
- put code and text under version control;
- produce figures directly from code;
- make it possible to rerun everything with one command.

**Reporting numbers honestly.**
- Round for display, not during computation.
- Give the precision the method supports: a Monte Carlo estimate from 1000 runs, \`p = 0.312\`, has a standard error of about $\sqrt{p(1-p)/n}=0.015$, so “0.31 ± 0.015” is honest and “0.3124” is not.
- Report what did not work, and every analysis you tried, not just the one that gave the nicest answer.

${py`
import math
p, n = 0.312, 1000
se = math.sqrt(p * (1 - p) / n)
print(f"extinction probability {p:.2f} ± {se:.3f} (n = {n})")
# Output:
# extinction probability 0.31 ± 0.015 (n = 1000)
`}

**Notebooks as reports** combine code, output and narrative. Before sharing: Restart and Run All, delete dead cells, add headings and explanations, and record versions at the top.

**A README** in the project folder should say what the project does, how to install and run it, what each folder contains, and how to cite it.`,
    terms: [
      ['Reproducibility', 'The ability to obtain the same results from the same data and code.'],
      ['Provenance', 'The record of where data and results came from and how they were produced.'],
      ['Standard error', 'The standard deviation of an estimate; for a proportion, √(p(1−p)/n).'],
      ['README', 'A file at the top of a project that explains what it is and how to use it.'],
    ],
    math: [
      [r`\mathrm{SE}(\hat p)=\sqrt{\hat p(1-\hat p)/n}`, 'The uncertainty of a simulated proportion.'],
      [r`\mathrm{SE}\propto 1/\sqrt n`, 'Four times the runs halve the uncertainty.'],
    ],
    example: {
      title: 'Reporting a simulation',
      q: 'Write the key sentence of a methods section for the stochastic population model of 8.3.',
      a: r`“We simulated 2000 replicate populations (initial size 5) for 50 steps, with per-individual birth and death probabilities of 0.1 per step, using NumPy 2.x’s default_rng with seed 42. Code and data: repository X, commit abc1234.” Every number a reader needs to rerun it is there.`,
    },
    pitfall: ['More decimal places make a result more precise.', 'Digits beyond the uncertainty are noise. Report a value with the precision its standard error supports, and give the error.'],
    extension: ['Ten simple rules', 'Sandve et al. (2013) give ten rules for reproducible computational research, starting with “For every result, keep track of how it was produced” and “Avoid manual data manipulation steps”. The Atelier’s own verification reports follow the same idea: every number is recomputed by a script anyone can run.'],
    checks: [
      { p: `What does this print? (The standard error of a simulated proportion.)

${py`
import math
print(round(math.sqrt(0.5 * 0.5 / 2500), 3))
`}`, hint: r`$\sqrt{0.25/2500}$.`, num: 0.01, tol: 0, why: r`$\sqrt{10^{-4}}=0.01$.` },
      { p: 'A Monte Carlo estimate has standard error 0.02 from 400 runs. How many runs are needed to reach 0.005?', hint: r`SE ∝ $1/\sqrt n$.`, num: 6400, tol: 0, why: r`Halving the error twice needs $4^2=16$ times the runs: 6400.` },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
p_hat, n = 0.27, 1000
se = math.sqrt(p_hat * (1 - p_hat) / n)
lo, hi = p_hat - 1.96 * se, p_hat + 1.96 * se
print(round(hi - lo, 3))
`}`, 0.055, 0.001, r`SE = 0.0140, and a 95% interval is ±1.96 SE, width 0.055.`, 'Uncertainty'),
      nq('application', `What does this print?

${py`
import numpy as np
runs = []
for seed in [1, 2, 3]:
    rng = np.random.default_rng(seed)
    runs.append(rng.random(5).sum())
again = np.random.default_rng(2).random(5).sum()
print(int(again == runs[1]) + len(set(runs)))
`}`, 4, 0, 'The same seed reproduces the same numbers exactly (1), and three different seeds give three different sums (3).', 'Seeds and reproducibility'),
      nq('application', 'An estimate from 250 simulation runs has standard error 0.03. About how many runs give a standard error of 0.01?', 2250, 0, r`SE ∝ $1/\sqrt n$: a 3-fold reduction needs $3^2=9$ times the runs, $9\times250=2250$.`, 'Planning precision'),
      mc('concept', 'Which detail is essential for someone to reproduce a stochastic simulation exactly?', [
        ['The random seed and the software versions, together with the code and parameters', 'Correct.'],
        ['The colour scheme of the figures', 'Not needed for the numbers.'],
        ['The computer’s brand', 'Usually irrelevant.'],
        ['How long the run took', 'Useful, but not for reproduction.'],
      ], 'Seeds, versions, code, parameters.', 'Reproducibility'),
      mc('transfer', 'Your results came from editing a spreadsheet by hand before running the script. What should you change for the write-up?', [
        ['Replace the manual edits with code that does them, so the whole path from raw data to result can be rerun', 'Correct.'],
        ['Describe the edits vaguely as “cleaning”', 'Not reproducible.'],
        ['Delete the raw data and keep the edited version', 'Loses provenance.'],
        ['Nothing; manual edits are standard', 'They are a common source of irreproducible errors.'],
      ], 'Avoid manual data manipulation steps.', 'Provenance'),
      mc('interpretation', 'A report gives an extinction probability of 0.31247 from 200 runs. What is the problem?', [
        ['The standard error is about 0.03, so digits after the second decimal place are meaningless; report 0.31 ± 0.03', 'Correct.'],
        ['200 runs are always too few', 'Enough for ±0.03, which may suffice.'],
        ['Probabilities must be fractions', 'Decimals are fine.'],
        ['Nothing; more digits are more precise', 'They are not.'],
      ], 'Precision follows uncertainty.', 'Reporting numbers', 3),
    ],
  },
];

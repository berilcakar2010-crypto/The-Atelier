import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Programming Fundamentals Units 3–4: functions and data structures.
 * Every code block is executed by docs/verification/programming_fundamentals_check.py.
 */
export const progB: NoteSpec[] = [
  /* ---------------- Unit 3: Functions ---------------- */
  {
    id: 'prog-u3-3-1',
    title: 'Defining Functions',
    core: r`A **function** is a named block of code that performs one task. You **define** it once and **call** it as often as you like:

${py`
def bmi(mass_kg, height_m):
    """Return the body-mass index for a mass in kg and a height in m."""
    return mass_kg / height_m ** 2

print(round(bmi(70, 1.75), 1))
# Output:
# 22.9
`}

**Anatomy of a definition.**
- \`def\`, the function’s name, the **parameters** in brackets and a colon.
- An indented body. Its first statement may be a **docstring**: a string that says what the function does, shown by \`help(bmi)\`.
- \`return\` sends a value back to the caller and ends the function.

**Defining is not running.** The \`def\` statement only creates the function object. Its body runs each time the function is **called**, with the **arguments** in the call bound to the parameters.

**Why functions?**
- **Naming**: \`bmi(m, h)\` says what is happening; the formula alone does not.
- **Reuse**: write once, call everywhere; fix a bug in one place.
- **Testing**: a function with inputs and an output can be checked on known cases.
- **Abstraction**: callers need only the interface (name, parameters, result), not the body.

**Functions without return** return \`None\`. A function that only prints is hard to reuse, because its result cannot be used in further calculations. Prefer functions that **return** values and leave printing to the caller.

**Good function design.**
- Do one thing, and name it with a verb or a noun for its result (\`mean\`, \`load_data\`).
- Keep it short enough to read at a glance.
- Avoid depending on variables defined outside it: pass what it needs as parameters.

**Functions are values.** A function can be stored in a variable, passed to another function or put in a list: \`sorted(words, key=len)\` passes the function \`len\` to \`sorted\`.`,
    terms: [
      ['Function', 'A named block of code that takes inputs (arguments) and may return a result.'],
      ['Parameter / argument', 'The name in the definition / the value supplied in the call.'],
      ['Docstring', 'A string at the start of a function body that documents it.'],
      ['Abstraction', 'Using something through its interface without needing to know how it works inside.'],
    ],
    math: [
      [r`f: (m, h) \mapsto m/h^2`, 'A function maps inputs to an output, like a mathematical function.'],
      [r`\text{calls} \ge 0,\quad \text{definitions} = 1`, 'Define once, call many times.'],
    ],
    example: {
      title: 'From formula to function',
      q: 'Write a function `celsius_to_f(c)` and use it to convert 0, 37 and 100 °C.',
      a: r`\`def celsius_to_f(c): return c * 9 / 5 + 32\`. The calls give 32.0, 98.6 and 212.0. The conversion rule now lives in one place: if a bug were found, one fix would repair every use.`,
    },
    pitfall: ['A function that prints its result has returned it.', 'print shows a value on the screen and the function still returns None. `x = f()` then makes x None, and `x + 1` raises a TypeError. Return the value; print it outside if needed.'],
    extension: ['Functions as abstraction', 'Every large program is a tower of functions, each built from simpler ones. Think Python devotes two chapters to this (“Functions” and “Functions and Interfaces”): design the interface first, then implement, and refactor when a function grows a second job.'],
    checks: [
      { p: `What does this print?

${py`
def area(w, h):
    return w * h

print(area(3, 4) + area(2, 5))
`}`, hint: 'Each call returns a product.', num: 22, tol: 0, why: '12 + 10 = 22.' },
      { p: `How many lines does this print?

${py`
def greet():
    print("hello")

greet
greet()
greet()
`}`, hint: 'Naming a function is not calling it.', num: 2, tol: 0, why: 'The bare name `greet` does nothing; the two calls print two lines.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
def square(x):
    return x * x

def sum_of_squares(a, b):
    return square(a) + square(b)

print(sum_of_squares(3, square(2)))
`}`, 25, 0, r`square(2) is 4, so $3^2+4^2=25$.`, 'Composing functions'),
      nq('application', `What does this print?

${py`
def show(x):
    print(x * 2)

result = show(5)
print(result is None)
print(int(result is None) * 7)
`}`, 7, 0, 'show prints 10 and returns None, so result is None is True, and int(True) × 7 = 7.', 'Return versus print'),
      nq('application', `What does this print?

${py`
def apply_twice(f, x):
    return f(f(x))

def add3(n):
    return n + 3

print(apply_twice(add3, 10) + len(apply_twice(str.upper, "hi")))
`}`, 18, 0, r`apply_twice(add3, 10) is add3(add3(10)) = 16. Upper-casing "hi" twice gives "HI", of length 2. 16 + 2 = 18. Functions such as add3 and str.upper are values that can be passed in.`, 'Functions as values'),
      mc('concept', 'What does a function with no return statement return?', [
        ['None', 'Correct.'],
        ['0', 'Python does not default to 0.'],
        ['The value of its last line', 'That is true of some languages, not Python.'],
        ['Nothing at all; the call is an error', 'The call is fine and gives None.'],
      ], 'Falling off the end returns None.', 'Return values'),
      mc('transfer', 'Your analysis computes the same normalisation in six places, and you find a bug in it. What is the best fix?', [
        ['Move the normalisation into one function, fix it there, and call it in all six places', 'Correct.'],
        ['Fix the six copies one by one', 'Possible, but the next bug will need six fixes again.'],
        ['Add a comment warning about the bug', 'The bug remains.'],
        ['Copy the fixed version into a seventh place', 'More duplication.'],
      ], 'Don’t repeat yourself: one rule, one place.', 'Reuse'),
      mc('interpretation', 'A function `mean(xs)` gives correct results in your tests but wrong ones inside your program. It uses a variable `n` that it never receives as a parameter. What is the likely problem?', [
        ['It reads a global n that has a different value in the program than in the tests; pass n (or compute len(xs)) inside the function', 'Correct.'],
        ['Functions are unreliable', 'They are deterministic.'],
        ['The tests must be wrong', 'The hidden dependency explains both results.'],
        ['mean is a reserved word', 'It is not.'],
      ], 'Hidden inputs break functions.', 'Function design', 3),
    ],
  },
  {
    id: 'prog-u3-3-2',
    title: 'Parameters and Return Values',
    core: r`Python matches **arguments** to **parameters** in several ways.

**Positional arguments** are matched by order: \`power(2, 10)\` binds \`base=2\`, \`exp=10\`.

**Keyword arguments** are matched by name and can come in any order: \`power(exp=10, base=2)\`. They make calls self-explanatory: \`plot(x, y, colour="red")\`.

**Default values** make parameters optional:

${py`
def power(base, exp=2):
    return base ** exp

print(power(5), power(2, 10), power(exp=3, base=2))
# Output:
# 25 1024 8
`}

**Rules.** Positional arguments come before keyword arguments, and each parameter receives exactly one value.

**Variable numbers of arguments.** \`def total(*values)\` collects extra positional arguments into a tuple; \`def config(**options)\` collects extra keyword arguments into a dictionary. \`print\` itself works this way.

**Returning several values.** \`return lo, hi\` returns a tuple; the caller can unpack it: \`lo, hi = bounds(data)\`.

**return ends the function** at once. Code after it in the same branch never runs. A function can have several returns, one per case:

${py`
def sign(x):
    if x > 0:
        return 1
    if x < 0:
        return -1
    return 0

print(sign(-4) + sign(0) + sign(9))
# Output:
# 0
`}

**The mutable default trap.** Default values are evaluated **once**, when the function is defined. A default list is therefore shared between calls:

${py`
def append_to(item, bucket=[]):
    bucket.append(item)
    return bucket

append_to(1)
print(append_to(2))
# Output:
# [1, 2]
`}

Use \`bucket=None\` and create a new list inside the function when it is None.

**Arguments are passed by assignment.** The parameter becomes another name for the caller’s object. Rebinding the parameter (\`x = 5\`) does not affect the caller, but mutating a mutable argument (\`lst.append(5)\`) does.`,
    terms: [
      ['Positional argument', 'An argument matched to a parameter by its position.'],
      ['Keyword argument', 'An argument matched by parameter name, written name=value.'],
      ['Default value', 'A value used for a parameter when the call does not supply one.'],
      ['*args / **kwargs', 'Parameters that collect extra positional arguments into a tuple and extra keyword arguments into a dict.'],
    ],
    math: [
      [r`f(x, y=y_0)`, 'A default: f(x) means f(x, y₀).'],
      [r`(lo, hi) = g(\text{data})`, 'Several results come back as a tuple and can be unpacked.'],
    ],
    example: {
      title: 'A flexible summary function',
      q: 'Write `summary(data, digits=2)` that returns the minimum, mean and maximum rounded to `digits`. Call it on [2, 4, 9] with the default and with digits=0.',
      a: r`\`return round(min(data), digits), round(sum(data)/len(data), digits), round(max(data), digits)\`. With the default: (2, 5.0, 9). With digits=0: (2, 5.0, 9) as well, since the mean is exactly 5. The caller unpacks: \`lo, mean, hi = summary(data)\`.`,
    },
    pitfall: ['A default list starts empty on every call.', 'Defaults are created once, at definition. A mutable default (list, dict) remembers changes across calls. Use None as the default and build the list inside.'],
    extension: ['Keyword-only and positional-only parameters', 'Parameters after a bare `*` must be given by keyword (`def f(x, *, verbose=False)`), and parameters before a `/` must be given by position. The Python Tutorial covers them under “Special parameters” (4.9.3); libraries use them to keep interfaces clear and changeable.'],
    checks: [
      { p: `What does this print?

${py`
def f(a, b=3, c=5):
    return a * 100 + b * 10 + c

print(f(1, c=9))
`}`, hint: 'b keeps its default.', num: 139, tol: 0, why: 'a = 1, b = 3, c = 9.' },
      { p: `What does this print?

${py`
def total(*values):
    return sum(values) / len(values)

print(total(2, 4, 6, 8))
`}`, hint: 'values is a tuple of all arguments.', num: 5, tol: 0, why: '20 / 4 = 5.0.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
def bounds(data):
    return min(data), max(data)

lo, hi = bounds([7, 3, 9, 1, 4])
print(hi - lo)
`}`, 8, 0, '9 − 1 = 8.', 'Returning tuples'),
      nq('application', `What does this print?

${py`
def add_item(x, items=[]):
    items.append(x)
    return len(items)

add_item("a")
add_item("b")
print(add_item("c"))
`}`, 3, 0, 'The default list is shared, so it grows to three items.', 'Mutable defaults'),
      nq('application', `What does this print?

${py`
def change(n, lst):
    n = n + 1
    lst.append(n)

a = 10
b = [1]
change(a, b)
print(a + len(b) + b[-1])
`}`, 23, 0, 'Rebinding n does not change a (10). Appending changes b to [1, 11]: 10 + 2 + 11 = 23.', 'Passing by assignment'),
      mc('concept', 'Which call is invalid for `def f(a, b=2)`?', [
        ['f(b=3, 1)', 'Correct: a positional argument cannot follow a keyword argument.'],
        ['f(1)', 'Valid; b defaults to 2.'],
        ['f(1, 3)', 'Valid.'],
        ['f(b=3, a=1)', 'Valid; keywords can come in any order.'],
      ], 'Positional first, then keywords.', 'Argument rules'),
      mc('transfer', 'A plotting function has 12 optional settings. How should most callers set the line colour?', [
        ['By keyword, colour="red", so the call is readable and independent of parameter order', 'Correct.'],
        ['By passing all 12 settings positionally', 'Error-prone and unreadable.'],
        ['By editing the function’s default', 'That changes it for everyone.'],
        ['By setting a global variable', 'Hidden inputs make functions fragile.'],
      ], 'Keywords document the call.', 'Keyword arguments'),
      mc('interpretation', 'A function that logs messages into a default list `log=[]` shows messages from earlier, unrelated runs in its output. What explains it?', [
        ['The default list was created once and is shared by every call that does not pass its own list', 'Correct.'],
        ['Python caches function outputs', 'It does not.'],
        ['The messages came from another program', 'They came from earlier calls.'],
        ['append copies the list', 'append mutates it in place.'],
      ], 'Shared mutable defaults accumulate state.', 'Mutable defaults', 3),
    ],
  },
  {
    id: 'prog-u3-3-3',
    title: 'Scope',
    core: r`The **scope** of a name is the part of the program where that name can be used. Python looks a name up in four places, in this order (the **LEGB rule**):

1. **Local**: names assigned inside the current function (including its parameters);
2. **Enclosing**: names in any function that contains this one;
3. **Global**: names assigned at the top level of the module;
4. **Built-in**: names Python provides, such as \`len\`, \`print\` and \`sum\`.

${py`
x = "global"

def outer():
    x = "enclosing"
    def inner():
        return x
    return inner()

print(outer())
print(x)
# Output:
# enclosing
# global
`}

**Assignment makes a name local.** If a function assigns to \`x\` anywhere in its body, \`x\` is local throughout that function, even on lines before the assignment. Reading it before it is assigned raises \`UnboundLocalError\`:

${py`
# raises UnboundLocalError
count = 0

def bump():
    count = count + 1
    return count

bump()
`}

**global and nonlocal.** \`global count\` inside a function makes assignments go to the module-level name; \`nonlocal x\` does the same for an enclosing function’s name. Both are occasionally useful, but a function that changes globals is harder to test and reason about. Usually it is better to **pass values in and return results**.

**Each call gets a fresh local scope.** Local variables are created when the function is called and disappear when it returns. Two calls never share locals (unless through mutable defaults or closures).

**Shadowing.** A local name hides a global or built-in one with the same name. \`list = [1, 2]\` at the top level hides the built-in \`list\` for the rest of the module, a common source of confusing errors.

**Closures.** An inner function remembers the enclosing variables it uses, even after the outer function has returned:

${py`
def make_multiplier(k):
    def multiply(x):
        return k * x
    return multiply

triple = make_multiplier(3)
print(triple(14))
# Output:
# 42
`}`,
    terms: [
      ['Scope', 'The region of a program where a name is visible.'],
      ['LEGB rule', 'Python looks names up in Local, Enclosing, Global, then Built-in scope.'],
      ['Shadowing', 'A name in an inner scope hiding the same name in an outer scope.'],
      ['Closure', 'A function that remembers variables from the scope where it was defined.'],
    ],
    math: [
      [r`\text{L} \to \text{E} \to \text{G} \to \text{B}`, 'Lookup order for a name.'],
      [r`\text{assigned in } f \Rightarrow \text{local to } f`, 'The rule that decides whether a name is local.'],
    ],
    example: {
      title: 'Counting calls without a global',
      q: 'Write a counter that records how many times it has been called, without a global variable.',
      a: r`Use a closure: \`def make_counter(): n = 0; def tick(): nonlocal n; n += 1; return n; return tick\`. Each counter made by \`make_counter()\` has its own n, so two counters do not interfere, which a single global could not provide.`,
    },
    pitfall: ['A function can read a global, so it can also update it with `x = x + 1`.', 'Assigning makes x local to the whole function, so reading it first raises UnboundLocalError. Either declare `global x` or, better, return the new value.'],
    extension: ['Namespaces are dictionaries', 'Each scope is a namespace, a mapping from names to objects. `globals()` and `locals()` show them as dictionaries. The Python Tutorial’s section 9.2, “Python Scopes and Namespaces”, explains how modules, classes and functions each create their own.'],
    checks: [
      { p: `What does this print?

${py`
n = 5

def f(n):
    n = n * 2
    return n

print(f(n) + n)
`}`, hint: 'The parameter n is local.', num: 15, tol: 0, why: 'f returns 10; the global n is still 5.' },
      { p: `What does this print?

${py`
total = 0

def add(x):
    global total
    total += x

for k in range(4):
    add(k)
print(total)
`}`, hint: 'global makes the assignment reach the module-level name.', num: 6, tol: 0, why: '0 + 1 + 2 + 3 = 6.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
x = 1

def a():
    x = 2
    def b():
        return x * 10
    return b() + x

print(a() + x)
`}`, 23, 0, 'b sees the enclosing x = 2, giving 20; a returns 22; plus the global 1 gives 23.', 'LEGB'),
      nq('application', `What does this print?

${py`
def make_adder(k):
    def add(x):
        return x + k
    return add

add5 = make_adder(5)
add10 = make_adder(10)
print(add5(1) + add10(1))
`}`, 17, 0, 'Each closure keeps its own k: 6 + 11 = 17.', 'Closures'),
      nq('application', `What does this print?

${py`
def counter():
    n = 0
    def tick():
        nonlocal n
        n += 1
        return n
    return tick

t = counter()
t()
t()
u = counter()
print(t() * 10 + u())
`}`, 31, 0, 't has been called three times (3); u is a fresh counter (1): 30 + 1.', 'nonlocal'),
      mc('concept', 'Why does `def f(): print(y); y = 3` fail when a global y exists?', [
        ['y is assigned in f, so it is local throughout f, and it is read before assignment', 'Correct: UnboundLocalError.'],
        ['Globals can never be read inside functions', 'They can be read if not assigned locally.'],
        ['print cannot show globals', 'It can.'],
        ['y must be declared at the top of the file', 'It was defined globally.'],
      ], 'Python decides scope when it compiles the function.', 'Local scope'),
      mc('transfer', 'Several analysis functions all read and change a global `settings` dictionary, and results depend on the order they are called. What is the cleanest repair?', [
        ['Pass the settings each function needs as parameters and return results instead of changing globals', 'Correct.'],
        ['Add more global variables', 'More hidden coupling.'],
        ['Call the functions in alphabetical order', 'The coupling remains.'],
        ['Copy the dictionary into every module', 'Copies drift apart.'],
      ], 'Make data flow explicit.', 'Avoiding globals'),
      mc('interpretation', 'After `list = ["a", "b"]` earlier in a notebook, a later cell `list(range(3))` raises “TypeError: \'list\' object is not callable”. What happened?', [
        ['The global name list now refers to a list and shadows the built-in list type', 'Correct: rename the variable and restart.'],
        ['range is broken', 'range works.'],
        ['list cannot take a range', 'The built-in can.'],
        ['The notebook needs more memory', 'Unrelated.'],
      ], 'Global names shadow built-ins.', 'Shadowing', 3),
    ],
  },
  {
    id: 'prog-u3-3-4',
    title: 'Recursion',
    core: r`A **recursive** function calls itself. It solves a problem by reducing it to a **smaller instance of the same problem**:

${py`
def factorial(n):
    if n == 0:          # base case
        return 1
    return n * factorial(n - 1)   # recursive case

print(factorial(5))
# Output:
# 120
`}

**Two essential parts.**
- A **base case** that is answered directly, without recursion.
- A **recursive case** that moves strictly **toward** the base case.

Without a reachable base case the calls never stop; Python gives up with \`RecursionError\` after about 1000 nested calls.

**How it runs.** Each call gets its own frame with its own local variables, stacked on the **call stack**. \`factorial(3)\` waits for \`factorial(2)\`, which waits for \`factorial(1)\`, which waits for \`factorial(0)\`. Then the results come back: 1, 1, 2, 6.

**Recursion fits recursive structures**: nested lists, folders inside folders, family trees, and mathematical definitions such as $n! = n\cdot(n-1)!$.

**Beware repeated work.** The naive Fibonacci function

${py`
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(20))
# Output:
# 6765
`}

makes an exponential number of calls, because it recomputes the same values again and again: \`fib(20)\` makes 21,891 calls. **Memoisation** stores each result the first time, which cuts the work to one computation per value. \`functools.lru_cache\` does this with one line:

${py`
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_fast(n):
    return n if n < 2 else fib_fast(n - 1) + fib_fast(n - 2)

print(fib_fast(90))
# Output:
# 2880067194370816120
`}

**Recursion versus loops.** Anything recursive can be written with a loop (and a stack, if needed), and vice versa. Python does not optimise deep recursion, so for simple counting a loop is usually better; for tree-shaped problems recursion is often far clearer.`,
    terms: [
      ['Recursion', 'A function calling itself on a smaller version of the problem.'],
      ['Base case', 'The case a recursive function answers directly, which stops the recursion.'],
      ['Call stack', 'The stack of active function calls, each with its own local variables.'],
      ['Memoisation', 'Storing results of earlier calls so each input is computed only once.'],
    ],
    math: [
      [r`n! = \begin{cases}1 & n=0\\ n\,(n-1)! & n>0\end{cases}`, 'A recursive definition.'],
      [r`C(n)=C(n-1)+C(n-2)+1,\ C(0)=C(1)=1`, 'The number of calls made by naive fib(n).'],
    ],
    example: {
      title: 'Summing a nested list',
      q: 'Write `deep_sum(x)` that adds every number in a list that may contain lists, such as [1, [2, [3, 4]], 5].',
      a: r`Base case: a number returns itself. Recursive case: a list returns the sum of \`deep_sum\` over its items. \`def deep_sum(x): return sum(deep_sum(i) for i in x) if isinstance(x, list) else x\`. For the example: 1 + (2 + (3 + 4)) + 5 = 15. A loop version would need an explicit stack.`,
    },
    pitfall: ['A recursive function only needs a base case somewhere.', 'Every recursive call must move toward the base case. `f(n)` calling `f(n + 1)` with base case n == 0 never reaches it for positive n.'],
    extension: ['Recursion and computation', 'John McCarthy’s 1960 paper on recursive functions of symbolic expressions founded Lisp, the first language built around recursion. Divide-and-conquer algorithms such as Hoare’s Quicksort (1961) and merge sort split a problem in half recursively and need about $n\log_2 n$ steps instead of $n^2$.'],
    checks: [
      { p: `What does this print?

${py`
def power(b, e):
    if e == 0:
        return 1
    return b * power(b, e - 1)

print(power(3, 4))
`}`, hint: '3 × 3 × 3 × 3.', num: 81, tol: 0, why: r`$3^4=81$.` },
      { p: `How many times is fib called in total for fib(5)? The code counts them.

${py`
calls = 0

def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib(5)
print(calls)
`}`, hint: r`$C(n)=C(n-1)+C(n-2)+1$ with $C(0)=C(1)=1$.`, num: 15, tol: 0, why: 'C: 1, 1, 3, 5, 9, 15.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
def digits(n):
    if n < 10:
        return 1
    return 1 + digits(n // 10)

print(digits(907315))
`}`, 6, 0, 'Each call strips one digit; 907315 has 6 digits.', 'Recursive counting'),
      nq('application', `What does this print?

${py`
def deep_sum(x):
    if isinstance(x, list):
        return sum(deep_sum(i) for i in x)
    return x

print(deep_sum([1, [2, [3, [4]]], [5, 6]]))
`}`, 21, 0, '1 + 2 + 3 + 4 + 5 + 6 = 21.', 'Recursive structures'),
      nq('application', `How many calls does naive fib(20) make? The code counts them.

${py`
calls = 0

def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib(20)
print(calls)
`}`, 21891, 0, r`$C(20)=2F(21)-1=2\times10946-1=21891$.`, 'Cost of recursion'),
      mc('concept', 'What happens if a recursive function’s base case can never be reached?', [
        ['The calls nest until Python raises RecursionError', 'Correct.'],
        ['Python finds the base case automatically', 'It cannot.'],
        ['The function returns None', 'It never returns.'],
        ['It runs forever without error', 'Python limits recursion depth (about 1000 by default).'],
      ], 'Base case plus progress toward it.', 'Base cases'),
      mc('transfer', 'You must list every file inside a folder, including files in subfolders at any depth. Which approach fits best?', [
        ['A recursive function: list the folder’s files, and call itself on each subfolder', 'Correct: the structure is recursive.'],
        ['A single for loop over the top folder', 'It misses nested folders.'],
        ['A fixed number of nested loops', 'The depth is unknown.'],
        ['A while loop with no stack', 'You need to remember which folders remain.'],
      ], 'Recursive data suggest recursive code.', 'Recursion'),
      mc('interpretation', 'fib(30) takes seconds and fib(40) takes minutes, while a version with lru_cache returns instantly. What does this show?', [
        ['Naive recursion recomputes the same subproblems exponentially often; caching each result makes it linear', 'Correct.'],
        ['Recursion is always slow', 'With memoisation it is fast.'],
        ['The computer slowed down', 'The growth is in the number of calls.'],
        ['lru_cache uses a faster processor', 'It stores results.'],
      ], 'Count the calls, not just the code.', 'Memoisation', 3),
    ],
  },

  /* ---------------- Unit 4: Data Structures ---------------- */
  {
    id: 'prog-u4-4-1',
    title: 'Strings',
    core: r`A **string** is an immutable sequence of characters. Python 3 strings are Unicode, so they hold any script: \`"Merhaba"\`, \`"Ελληνικά"\`, \`"日本語"\`.

**Indexing and slicing.** Positions start at 0. Negative indices count from the end.
- \`s[0]\` is the first character; \`s[-1]\` the last.
- \`s[a:b]\` is the slice from index a up to, **not including**, b; \`len(s[a:b]) == b - a\` when both are in range.
- \`s[::k]\` takes every k-th character; \`s[::-1]\` reverses.

${py`
s = "photosynthesis"
print(s[0], s[-1], s[5:10], s[::-1][:4])
# Output:
# p s synth sise
`}

**Immutability.** \`s[0] = "P"\` is an error. String methods return **new** strings: \`s.upper()\`, \`s.replace("a", "b")\`, \`s.strip()\`. To change a variable, reassign it: \`s = s.upper()\`.

**Useful methods.**
- \`split()\` breaks a string into a list of words; \`",".join(parts)\` glues a list back together.
- \`find(sub)\` gives the index of the first match or −1; \`count(sub)\` counts non-overlapping matches.
- \`startswith\`, \`endswith\`, \`isdigit\`, \`lower\`, \`strip\`.
- \`in\` tests for a substring: \`"syn" in s\` is True.

**Formatting with f-strings.** Put expressions in braces inside an \`f"..."\` string, with an optional format after a colon:

${py`
name, mass, frac = "glucose", 180.156, 0.4
print(f"{name}: {mass:.1f} g/mol, {frac:.0%}")
# Output:
# glucose: 180.2 g/mol, 40%
`}

\`:.2f\` gives two decimals, \`:>8\` right-aligns in 8 characters, \`:,\` adds thousands separators, \`:e\` gives scientific notation.

**Escape sequences.** \`\n\` is a newline and \`\t\` a tab inside ordinary strings. A **raw string** \`r"C:\temp"\` keeps backslashes as written, which is handy for Windows paths and regular expressions.

**Strings and numbers do not mix.** \`"Age: " + 30\` is a TypeError; use \`str(30)\` or an f-string.`,
    terms: [
      ['String', 'An immutable sequence of Unicode characters.'],
      ['Index / slice', 's[i] is one character; s[a:b] is the substring from a up to but not including b.'],
      ['Immutable', 'Cannot be changed in place; operations return new objects.'],
      ['f-string', 'A string literal prefixed with f whose {expressions} are evaluated and formatted.'],
    ],
    math: [
      [r`|s[a{:}b]| = b-a \quad (0\le a\le b\le |s|)`, 'Length of a slice.'],
      [r`s[-k] = s[|s|-k]`, 'Negative indices count from the end.'],
    ],
    example: {
      title: 'GC content of a DNA sequence',
      q: 'For seq = "ATGCGCGATTACG", compute the fraction of G and C bases and print it as a percentage with one decimal.',
      a: r`\`gc = (seq.count("G") + seq.count("C")) / len(seq)\`. There are 4 G and 3 C among 13 bases, so 7/13 = 0.538. \`f"{gc:.1%}"\` prints 53.8%.`,
    },
    pitfall: ['`s.upper()` changes s.', 'Strings are immutable: the method returns a new string and s is unchanged unless you write `s = s.upper()`.'],
    extension: ['Unicode and encodings', 'A Python string is a sequence of Unicode code points (ord("ğ") is 287). On disk or the network, text is stored as bytes in an encoding, almost always UTF-8, where ASCII characters take 1 byte and others 2 to 4. Always say encoding="utf-8" when opening text files (Unit 5).'],
    checks: [
      { p: `What does this print?

${py`
s = "mitochondria"
print(len(s[2:9]) + s.count("o") + s.find("ch"))
`}`, hint: 'Slice length is 9 − 2; count from 0 for find.', num: 13, tol: 0, why: 'The slice has 7 characters, o appears twice, and "ch" starts at index 4: 7 + 2 + 4 = 13.' },
      { p: `What does this print?

${py`
seq = "ATGCGCGATTACG"
gc = (seq.count("G") + seq.count("C")) / len(seq)
print(round(100 * gc, 1))
`}`, hint: 'Count G and C.', num: 53.8, tol: 0, why: r`$7/13=53.8\%$.` },
    ],
    qs: [
      nq('application', `What does this print?

${py`
s = "abcdefghij"
print(len(s[::3]) * 10 + len(s[-4:]))
`}`, 44, 0, r`\`s[::3]\` is "adgj" (4 characters); \`s[-4:]\` is "ghij" (4): 40 + 4.`, 'Slicing'),
      nq('application', `What does this print?

${py`
words = "the cell is the basic unit of life".split()
print(len(words) * 10 + words.count("the"))
`}`, 82, 0, '8 words, of which 2 are "the": 80 + 2.', 'split and count'),
      nq('application', `What does this print?

${py`
s = "Level"
t = s.lower()
print(int(t == t[::-1]) + int(s == s[::-1]))
`}`, 1, 0, '"level" is a palindrome; "Level" reversed is "leveL", which differs.', 'Reversing strings'),
      mc('concept', 'What does `"banana".replace("a", "o")` do to the original string?', [
        ['Nothing: it returns a new string "bonono" and the original is unchanged', 'Correct.'],
        ['Changes it to "bonono" in place', 'Strings are immutable.'],
        ['Raises an error because strings are immutable', 'Methods that return new strings are fine.'],
        ['Replaces only the first a', 'replace replaces all occurrences unless a count is given.'],
      ], 'String methods return new strings.', 'Immutability'),
      mc('transfer', 'A file name "sample_042_control.csv" encodes the sample number and the group. How do you extract both?', [
        ['parts = name[:-4].split("_"), then int(parts[1]) and parts[2]', 'Correct.'],
        ['name[7:10] only', 'Gets the number only, and breaks if the format shifts.'],
        ['int(name)', 'The whole name is not a number.'],
        ['name.find("_")', 'Gives one position, not the fields.'],
      ], 'split turns structured text into fields.', 'Parsing strings'),
      mc('interpretation', 'A report prints “Mean: 3.3333333333333335 mg”. The reader wants two decimals. What is the best change?', [
        ['Format at output: f"Mean: {m:.2f} mg", keeping full precision in the stored value', 'Correct.'],
        ['Round m to 2 decimals as soon as it is computed', 'Later calculations would lose precision.'],
        ['Convert m to an int', 'Loses the fraction.'],
        ['Print str(m)[:4]', 'Cutting text does not round and breaks for other sizes.'],
      ], 'Round for display, not for storage.', 'Formatting', 3),
    ],
  },
  {
    id: 'prog-u4-4-2',
    title: 'Lists',
    core: r`A **list** is an ordered, **mutable** sequence of values of any type: \`[3, "a", 2.5, [1, 2]]\`. Indexing and slicing work as for strings.

**Changing lists in place.**
- \`append(x)\` adds to the end; \`extend(other)\` adds all items of another sequence;
- \`insert(i, x)\` inserts before index i;
- \`pop()\` removes and returns the last item (\`pop(i)\` the item at i);
- \`remove(x)\` removes the first item equal to x;
- \`sort()\` sorts in place; \`reverse()\` reverses in place;
- \`lst[i] = x\` replaces one item; \`del lst[i]\` deletes it.

Note that \`sort()\` returns \`None\`. Use \`sorted(lst)\` to get a new sorted list and leave the original alone.

**Aliasing.** Assignment does not copy a list. Two names can refer to the same list, and a change through one is visible through the other:

${py`
a = [1, 2, 3]
b = a
b.append(4)
print(a)
c = a.copy()
c.append(5)
print(a, c)
# Output:
# [1, 2, 3, 4]
# [1, 2, 3, 4] [1, 2, 3, 4, 5]
`}

\`a.copy()\`, \`list(a)\` and \`a[:]\` make **shallow** copies: a new outer list holding the same inner objects. For lists of lists, use \`copy.deepcopy\`.

**Lists as stacks.** \`append\` and \`pop()\` work at the end in constant time, so a list is an efficient stack. Removing from the front (\`pop(0)\`) shifts every item; for queues use \`collections.deque\`.

**Nested lists** represent tables: \`grid[row][col]\`. Beware \`[[0] * 3] * 3\`: it makes three references to the **same** inner list. Use \`[[0] * 3 for _ in range(3)]\`.

**Common operations.** \`len\`, \`sum\`, \`min\`, \`max\`, \`x in lst\` (a linear search), \`lst.index(x)\`, \`lst + other\` (a new list), \`lst * 3\` (repetition).`,
    terms: [
      ['List', 'An ordered, mutable sequence of values.'],
      ['Mutable', 'Can be changed in place after creation.'],
      ['Alias', 'A second name for the same object; changes through either are seen by both.'],
      ['Shallow copy', 'A new outer container that shares the inner objects of the original.'],
    ],
    math: [
      [r`\text{append, pop()}: O(1);\quad \text{pop(0), insert(0,x), x in lst}: O(n)`, 'Costs of common list operations.'],
      [r`|a + b| = |a| + |b|`, 'Concatenation makes a new list.'],
    ],
    example: {
      title: 'A grid that changes too much',
      q: 'Why does `grid = [[0] * 3] * 3; grid[0][0] = 1` set the first element of every row to 1?',
      a: r`\`[[0] * 3] * 3\` repeats the **reference** to one inner list three times, so all rows are the same object. Build independent rows with \`[[0] * 3 for _ in range(3)]\`; then only grid[0][0] changes.`,
    },
    pitfall: ['`b = a` makes a copy of the list.', 'It makes a second name for the same list. Use a.copy() (or copy.deepcopy for nested lists) when you need an independent copy.'],
    extension: ['How lists are stored', 'A Python list is a dynamic array of references. When it fills up, it is reallocated with spare room (about 12% extra in CPython), so appending is cheap on average (“amortised O(1)”). This is why appending a million items is fast while inserting at the front a million times is slow.'],
    checks: [
      { p: `What does this print?

${py`
lst = [5, 3, 8]
lst.append(1)
lst.insert(1, 9)
lst.pop()
print(sum(lst) * 10 + lst.index(8))
`}`, hint: 'Trace the list after each call.', num: 253, tol: 0, why: '[5, 9, 3, 8] sums to 25 and 8 is at index 3.' },
      { p: `What does this print?

${py`
grid = [[0] * 3] * 3
grid[0][0] = 1
print(sum(row[0] for row in grid))
`}`, hint: 'How many distinct inner lists are there?', num: 3, tol: 0, why: 'All three rows are the same list, so each row[0] is 1.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
c.append(5)
print(len(a) * 100 + len(b) * 10 + len(c))
`}`, 444, 0, 'a and b are the same list (4 items); c is a copy that also grew to 4.', 'Aliasing'),
      nq('application', `What does this print?

${py`
data = [4, 1, 3]
result = data.sort()
print(int(result is None) + data[0] * 10)
`}`, 11, 0, 'sort sorts in place and returns None; data[0] is 1: 1 + 10.', 'sort versus sorted'),
      nq('application', `What does this print?

${py`
stack = []
for token in [3, 4, "+", 2, "*"]:
    if token == "+":
        stack.append(stack.pop() + stack.pop())
    elif token == "*":
        stack.append(stack.pop() * stack.pop())
    else:
        stack.append(token)
print(stack[0])
`}`, 14, 0, 'Reverse Polish notation: (3 + 4) × 2 = 14.', 'Lists as stacks'),
      mc('concept', 'After `x = [1, 2]; y = x; y += [3]`, what is x?', [
        ['[1, 2, 3]: += extends the same list that x refers to', 'Correct.'],
        ['[1, 2]: y is a copy', 'y is an alias.'],
        ['An error', 'It is valid.'],
        ['[1, 2, [3]]', 'extend adds the items, not the list.'],
      ], 'Mutation through any alias is seen by all.', 'Aliasing'),
      mc('transfer', 'You process a queue of 100,000 lab samples first-in, first-out. Which structure should hold the queue?', [
        ['collections.deque, which removes from the front in constant time', 'Correct.'],
        ['A list with pop(0)', 'Each pop(0) shifts every remaining item.'],
        ['A string', 'Immutable and not meant for this.'],
        ['A tuple', 'Immutable.'],
      ], 'Choose the structure for the operations you need.', 'Stacks and queues'),
      mc('interpretation', 'A function that “normalises” a list returns the right values, but afterwards the caller’s original list has also changed. What happened?', [
        ['The function modified the list it received in place; it should work on a copy or build a new list', 'Correct.'],
        ['Python copies lists into functions', 'It passes a reference.'],
        ['The caller’s list was never assigned', 'It was assigned and then mutated.'],
        ['Normalisation is always destructive', 'It need not be.'],
      ], 'Lists are passed by reference.', 'Side effects', 3),
    ],
  },
  {
    id: 'prog-u4-4-3',
    title: 'Tuples',
    core: r`A **tuple** is an ordered, **immutable** sequence: \`point = (3, 4)\`. The commas make the tuple; the brackets are often optional. A one-element tuple needs a trailing comma: \`(5,)\`.

**Why have an immutable list?**
- **Fixed records**: a coordinate, an RGB colour or a date has a fixed number of parts with fixed meanings.
- **Safety**: a tuple passed to a function cannot be changed by it.
- **Hashability**: tuples of immutable values can be dictionary keys and set members; lists cannot. \`distances[("Ankara", "İzmir")] = 590\` works.

**Packing and unpacking.**

${py`
record = ("Curie", 1867, "Warsaw")
name, born, city = record
print(name, 2026 - born)
# Output:
# Curie 159
`}

Unpacking needs the same number of names as items, unless you use a **starred** name to collect the rest: \`first, *rest = [1, 2, 3, 4]\` gives \`rest = [2, 3, 4]\`.

**Tuples in loops.** \`enumerate\`, \`zip\` and \`dict.items()\` all produce tuples, which you unpack in the loop header: \`for name, score in zip(names, scores):\`.

**Returning several values** from a function is really returning one tuple.

**Comparing tuples** is lexicographic: compare first items; if equal, compare second items, and so on. This makes sorting by several keys easy: \`sorted(people, key=lambda p: (p.age, p.name))\`.

**Immutable, but not always frozen.** A tuple’s slots cannot be reassigned, but if a slot holds a list, that list can still change: \`t = ([1], 2); t[0].append(3)\` is allowed.

**Named tuples** give fields names: \`from collections import namedtuple\`; \`Point = namedtuple("Point", "x y")\`; then \`p = Point(3, 4)\` and \`p.x\` is 3.`,
    terms: [
      ['Tuple', 'An ordered, immutable sequence, written with commas.'],
      ['Unpacking', 'Assigning the items of a sequence to several names at once.'],
      ['Hashable', 'Usable as a dictionary key or set member; immutable built-ins are hashable.'],
      ['Lexicographic order', 'Comparing item by item, as in a dictionary of words.'],
    ],
    math: [
      [r`(a_1,a_2)<(b_1,b_2)\iff a_1<b_1\ \lor\ (a_1=b_1\land a_2<b_2)`, 'Lexicographic comparison.'],
      [r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`, 'Distance between two point tuples.'],
    ],
    example: {
      title: 'Ranking with tie-breaks',
      q: 'Sort the (score, time) results (90, 52), (95, 61), (90, 47) so that higher scores come first and, for equal scores, shorter times come first.',
      a: r`Sort by the key \`(-score, time)\`: (−95, 61), (−90, 47), (−90, 52). So the order is (95, 61), (90, 47), (90, 52). Negating the score turns “higher first” into ascending order, and tuple comparison handles the tie-break.`,
    },
    pitfall: ['`(5)` is a one-element tuple.', 'Brackets alone just group an expression: (5) is the int 5. Write (5,) for a one-element tuple.'],
    extension: ['Records in other languages', 'Tuples are Python’s lightweight records. For records with many fields, dataclasses (`from dataclasses import dataclass`) give named fields, defaults and a readable printout, and can be made immutable with frozen=True. They are the bridge to classes in Unit 6.'],
    checks: [
      { p: `What does this print?

${py`
first, *middle, last = [10, 20, 30, 40, 50]
print(sum(middle) + first * last)
`}`, hint: 'middle collects everything between.', num: 590, tol: 0, why: '20 + 30 + 40 = 90; 10 × 50 = 500.' },
      { p: `What does this print?

${py`
results = [(90, 52), (95, 61), (90, 47)]
ranked = sorted(results, key=lambda r: (-r[0], r[1]))
print(ranked[1][1])
`}`, hint: 'Second place is the faster of the two 90s.', num: 47, tol: 0, why: 'The order is (95, 61), (90, 47), (90, 52).' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
t = (3, 1, 4, 1, 5)
print(t.count(1) * 10 + t.index(4))
`}`, 22, 0, '1 occurs twice; 4 is at index 2.', 'Tuple methods'),
      nq('application', `What does this print?

${py`
pairs = [(2, "b"), (1, "z"), (2, "a")]
print(sorted(pairs)[1][0] * 10 + len(sorted(pairs)[2][1]))
`}`, 21, 0, r`Sorted: (1, "z"), (2, "a"), (2, "b"). The second item’s number is 2; the third item’s string has length 1.`, 'Lexicographic order'),
      nq('application', `What does this print?

${py`
from math import dist
a, b = (0, 0), (6, 8)
x, y = b
print(dist(a, b) + x - y)
`}`, 8, 0, 'The distance is 10; 10 + 6 − 8 = 8.0.', 'Unpacking'),
      mc('concept', 'Why can a tuple be a dictionary key while a list cannot?', [
        ['A tuple of immutable values is hashable, because it cannot change after it is stored', 'Correct.'],
        ['Tuples are shorter', 'Length is irrelevant.'],
        ['Lists are slower', 'Speed is not the reason.'],
        ['Dictionaries only accept tuples', 'They accept any hashable key.'],
      ], 'Keys must not change.', 'Hashability'),
      mc('transfer', 'You store distances between pairs of cities. Which data structure fits best?', [
        ['A dictionary with (city_a, city_b) tuple keys', 'Correct.'],
        ['A list of lists of strings', 'Lookups would need searches.'],
        ['A dictionary with [city_a, city_b] list keys', 'Lists are not hashable.'],
        ['One long string', 'Hard to read and update.'],
      ], 'Tuples make compound keys.', 'Tuples as keys'),
      mc('interpretation', 'A function returns `(mean, sd, n)`. A caller writes `mean, n = stats(data)` and gets “ValueError: too many values to unpack”. What does this say?', [
        ['The returned tuple has three items and the caller named only two; unpack all three or use a starred name', 'Correct.'],
        ['The data contain too many values', 'The error is about the result tuple.'],
        ['Functions cannot return tuples', 'They can.'],
        ['mean is a reserved word', 'It is not.'],
      ], 'Unpacking must match the shape.', 'Unpacking', 3),
    ],
  },
  {
    id: 'prog-u4-4-4',
    title: 'Dictionaries and Sets',
    core: r`A **dictionary** maps **keys** to **values**: \`ages = {"Ada": 36, "Alan": 41}\`. Looking a key up is fast (on average constant time, however big the dictionary), because dictionaries are **hash tables**.

**Basic operations.**
- \`d[key]\` reads a value (KeyError if the key is missing); \`d.get(key, default)\` returns the default instead.
- \`d[key] = value\` adds or replaces; \`del d[key]\` removes.
- \`key in d\` tests for a **key** (not a value).
- \`d.keys()\`, \`d.values()\` and \`d.items()\` give views; \`for k, v in d.items():\` loops over pairs.
- Since Python 3.7, dictionaries keep **insertion order**.

**Counting** is the classic use:

${py`
text = "to be or not to be"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)
# Output:
# {'to': 2, 'be': 2, 'or': 1, 'not': 1}
`}

\`collections.Counter(text.split())\` does the same in one call and adds \`most_common\`.

**Keys must be hashable** (immutable): strings, numbers, tuples. Values can be anything, including lists and other dictionaries, so dictionaries can represent nested records such as JSON data.

**Sets** are unordered collections of **unique** hashable items: \`{3, 1, 3}\` is \`{1, 3}\`. Use them to remove duplicates and to test membership quickly.
- \`a | b\` union, \`a & b\` intersection, \`a - b\` difference, \`a ^ b\` symmetric difference.
- \`set()\` is the empty set; \`{}\` is an empty **dictionary**.

${py`
course_a = {"Ada", "Alan", "Grace", "Linus"}
course_b = {"Grace", "Linus", "Barbara"}
print(len(course_a & course_b), len(course_a | course_b), sorted(course_a - course_b))
# Output:
# 2 5 ['Ada', 'Alan']
`}

**Choosing a structure.** Use a list for ordered items you go through; a dict when you look things up by a key; a set when only membership and uniqueness matter. \`x in lst\` checks every item, while \`x in s\` for a set jumps straight to it.`,
    terms: [
      ['Dictionary', 'A mutable mapping from hashable keys to values, implemented as a hash table.'],
      ['Key error', 'The exception raised when d[key] is read for a key that is not present.'],
      ['Set', 'An unordered collection of unique hashable items.'],
      ['Hash table', 'A structure that finds an item from its key’s hash in about constant time.'],
    ],
    math: [
      [r`A\cup B,\ A\cap B,\ A\setminus B,\ A\,\triangle\,B`, 'Union, intersection, difference, symmetric difference: | & - ^.'],
      [r`|A\cup B|=|A|+|B|-|A\cap B|`, 'Inclusion–exclusion.'],
    ],
    example: {
      title: 'Codon lookup',
      q: 'Store a small codon table {"ATG": "M", "TGG": "W", "TAA": "*"} and translate "ATGTGGTAA" three letters at a time.',
      a: r`\`"".join(table[seq[i:i+3]] for i in range(0, len(seq), 3))\` gives "MW*". Each lookup is a dictionary access, so translating a long sequence scales linearly with its length. For a codon not in the table, \`table.get(codon, "?")\` avoids a KeyError.`,
    },
    pitfall: ['`{}` is an empty set.', '`{}` is an empty dictionary. Use set() for an empty set.'],
    extension: ['How hashing works', 'hash(key) turns a key into an integer, which picks a slot in an internal array. Equal keys must have equal hashes, which is why mutable objects such as lists cannot be keys: if a list changed after being stored, its hash would change and it could never be found again.'],
    checks: [
      { p: `What does this print?

${py`
d = {"a": 1, "b": 2}
d["c"] = 3
d["a"] = 10
print(sum(d.values()) + len(d) + d.get("z", 100))
`}`, hint: 'The value of "a" was replaced.', num: 118, tol: 0, why: '10 + 2 + 3 = 15; 3 keys; get returns 100.' },
      { p: `What does this print?

${py`
a = {1, 2, 3, 4, 5}
b = {4, 5, 6, 7}
print(len(a ^ b) * 10 + len(a - b))
`}`, hint: 'Symmetric difference: in one set but not both.', num: 53, tol: 0, why: '{1, 2, 3, 6, 7} has 5; {1, 2, 3} has 3.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from collections import Counter
c = Counter("mississippi")
print(c["s"] * 10 + len(c))
`}`, 44, 0, 's appears 4 times; there are 4 distinct letters (m, i, s, p).', 'Counting'),
      nq('application', `What does this print?

${py`
grades = {"Ada": [90, 80], "Alan": [70]}
grades.setdefault("Grace", []).append(100)
grades["Ada"].append(70)
print(sum(len(v) for v in grades.values()) * 100 + sum(grades["Ada"]) // 3)
`}`, 580, 0, 'Ada has 3 grades, Alan 1 and Grace 1, so 5 in all (500); Ada’s sum is 240 and 240 // 3 = 80.', 'Nested values'),
      nq('application', `What does this print?

${py`
ids = [7, 3, 7, 1, 3, 9, 7]
print(len(set(ids)) * 10 + len(ids) - len(set(ids)))
`}`, 43, 0, '4 unique IDs; 3 duplicates: 40 + 3.', 'Removing duplicates'),
      mc('concept', 'What does `"Ada" in ages` test when ages is a dictionary?', [
        ['Whether "Ada" is a key', 'Correct.'],
        ['Whether "Ada" is a value', 'in on a dict checks keys; use in ages.values() for values.'],
        ['Whether any key contains "Ada" as a substring', 'It tests exact keys.'],
        ['Nothing; it is an error', 'It is valid.'],
      ], 'Membership on a dict means keys.', 'Dictionaries'),
      mc('transfer', 'You must check, for each of 1,000,000 reads, whether its ID is in a list of 50,000 known IDs. What change speeds this up most?', [
        ['Convert the known IDs to a set once, so each membership test is about constant time', 'Correct.'],
        ['Sort the reads', 'The lookups are still linear searches.'],
        ['Use a tuple instead of a list', 'Membership is still linear.'],
        ['Print progress more often', 'Output adds time.'],
      ], 'Sets and dicts make lookups fast.', 'Choosing structures'),
      mc('interpretation', 'Word counts from two runs on the same text differ only in the order in which words are listed. What does this suggest?', [
        ['Probably nothing is wrong: the counts are equal and only the listing order differs (for example from a set or from sorting by count with ties)', 'Correct: compare the mappings, not their printed order.'],
        ['The counting is random', 'Counts are identical.'],
        ['One run lost words', 'The counts are the same.'],
        ['Dictionaries are unreliable', 'They are deterministic.'],
      ], 'Compare contents, not presentation.', 'Comparing results', 3),
    ],
  },
  {
    id: 'prog-u4-4-5',
    title: 'Comprehensions',
    core: r`A **comprehension** builds a collection from an iterable in one readable expression.

**List comprehension:** \`[expression for item in iterable if condition]\`.

${py`
squares = [k * k for k in range(1, 6)]
evens = [k for k in range(20) if k % 2 == 0]
print(squares, len(evens))
# Output:
# [1, 4, 9, 16, 25] 10
`}

It is equivalent to the loop:

${py`
squares = []
for k in range(1, 6):
    squares.append(k * k)
print(squares)
# Output:
# [1, 4, 9, 16, 25]
`}

**Dictionary and set comprehensions** use braces:
- \`{name: len(name) for name in names}\` maps each name to its length;
- \`{w.lower() for w in words}\` collects unique lower-case words.

**Conditional values** use a conditional expression **before** the \`for\`: \`["even" if k % 2 == 0 else "odd" for k in range(4)]\`. A filter goes **after**: \`[k for k in data if k > 0]\`.

**Nested comprehensions** read left to right like nested loops:

${py`
pairs = [(i, j) for i in range(3) for j in range(3) if i < j]
print(pairs)
# Output:
# [(0, 1), (0, 2), (1, 2)]
`}

Flattening a list of lists: \`[x for row in grid for x in row]\`.

**Generator expressions** use round brackets and produce values lazily, one at a time, without building a list. They are ideal inside functions that consume a sequence: \`sum(x * x for x in data)\`, \`max(len(w) for w in words)\`, \`any(x < 0 for x in data)\`.

**When not to use one.** If the expression needs several statements, has side effects (printing, appending elsewhere) or is nested more than two levels deep, a plain loop is clearer. Comprehensions are for **building** collections.`,
    terms: [
      ['List comprehension', 'An expression [f(x) for x in it if cond] that builds a list.'],
      ['Filter', 'The if clause at the end of a comprehension that keeps only some items.'],
      ['Generator expression', 'A lazy comprehension in round brackets that yields one value at a time.'],
      ['Flattening', 'Turning a list of lists into one list.'],
    ],
    math: [
      [r`\{\,x^2 : x\in S,\ x>0\,\}`, 'Set-builder notation, which comprehensions imitate.'],
      [r`\sum_{x\in S} x^2 \;\leftrightarrow\; \texttt{sum(x*x for x in S)}`, 'A generator expression inside sum.'],
    ],
    example: {
      title: 'Cleaning measurements',
      q: 'Readings arrive as strings, some empty: ["3.2", "", "4.8", "x", "5.0"]. Keep only valid numbers, as floats.',
      a: r`\`[float(s) for s in raw if s.replace(".", "", 1).isdigit()]\` gives [3.2, 4.8, 5.0]. The filter removes "" and "x" before float() is called, so no exception is raised. For messier data (negatives, exponents), a loop with try/except (Unit 5) is safer.`,
    },
    pitfall: ['`[x for x in data if x > 0 else 0]` replaces negatives by 0.', 'That is a syntax error. A filter cannot have else; to transform every item, put the conditional expression first: `[x if x > 0 else 0 for x in data]`.'],
    extension: ['From mathematics to code', 'Comprehensions come from set-builder notation by way of the functional language Haskell. The Python Tutorial treats them in 5.1.3 and 5.1.4 (“List Comprehensions” and “Nested List Comprehensions”), including transposing a matrix with `[[row[i] for row in m] for i in range(len(m[0]))]`.'],
    checks: [
      { p: `What does this print?

${py`
print(sum([k for k in range(1, 20) if k % 3 == 0]))
`}`, hint: '3 + 6 + … + 18.', num: 63, tol: 0, why: r`$3(1+2+\dots+6)=63$.` },
      { p: `What does this print?

${py`
grid = [[1, 2, 3], [4, 5, 6]]
flat = [x for row in grid for x in row]
t = [[row[i] for row in grid] for i in range(3)]
print(len(flat) * 10 + t[2][1])
`}`, hint: 't is the transpose.', num: 66, tol: 0, why: 'flat has 6 items; t[2] is [3, 6], so t[2][1] = 6.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
words = ["Cell", "cell", "DNA", "dna", "Gene"]
print(len({w.lower() for w in words}))
`}`, 3, 0, 'cell, dna and gene.', 'Set comprehensions'),
      nq('application', `What does this print?

${py`
lengths = {w: len(w) for w in ["ab", "abcd", "abc"]}
print(sum(lengths.values()) * 10 + max(lengths, key=lengths.get).count("c"))
`}`, 91, 0, 'Lengths 2 + 4 + 3 = 9; the longest key "abcd" contains one c.', 'Dictionary comprehensions'),
      nq('application', `What does this print?

${py`
data = [3, -1, 4, -1, 5]
clipped = [x if x > 0 else 0 for x in data]
positives = [x for x in data if x > 0]
print(len(clipped) * 10 + len(positives))
`}`, 53, 0, 'Transforming keeps all 5 items; filtering keeps 3.', 'Transform versus filter'),
      mc('concept', 'What is the difference between `[f(x) for x in data]` and `(f(x) for x in data)`?', [
        ['The first builds a whole list now; the second is a generator that produces values one at a time when asked', 'Correct.'],
        ['There is none', 'One is eager, one is lazy.'],
        ['The second makes a tuple', 'It makes a generator; use tuple(...) for a tuple.'],
        ['The first cannot contain if', 'Both can filter.'],
      ], 'Square brackets: list. Round brackets: generator.', 'Generators'),
      mc('transfer', 'You need the total mass of 10 million particles whose masses come from a function. Which is most memory-efficient?', [
        ['sum(mass(i) for i in range(10_000_000))', 'Correct: no list of 10 million floats is built.'],
        ['sum([mass(i) for i in range(10_000_000)])', 'Builds the whole list first.'],
        ['A list of masses written out by hand', 'Impossible at this size.'],
        ['A set comprehension', 'Would also drop equal masses.'],
      ], 'Feed generators to consumers.', 'Lazy evaluation'),
      mc('interpretation', 'A colleague’s one-line comprehension is nested three levels deep with two conditions, and nobody can tell what it does. What is the best advice?', [
        ['Rewrite it as explicit loops or split it into named steps; comprehensions are for simple building, not for puzzles', 'Correct.'],
        ['Add a fourth level to make it complete', 'Less readable still.'],
        ['Comprehensions are always faster, so keep it', 'Readability matters more here, and the speed gain is small.'],
        ['Replace it with recursion', 'Not clearer.'],
      ], 'Readability counts (PEP 20).', 'Style', 3),
    ],
  },
];

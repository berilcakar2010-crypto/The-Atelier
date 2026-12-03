import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Scientific Computing Units 1–2: the scientific Python stack and visualisation.
 * Every code block and every "what does this print" answer is executed by
 * docs/verification/scientific_computing_check.py (Python 3.10+, NumPy 2,
 * SciPy, Matplotlib, pandas).
 */
export const sciA: NoteSpec[] = [
  /* ---------------- Unit 1: The Scientific Python Stack ---------------- */
  {
    id: 'sci-u1-1-1',
    title: 'Notebooks and Scripts',
    core: r`Scientific Python code lives in two kinds of file, and good projects use both.

**Notebooks** (Jupyter, \`.ipynb\`) mix code cells, their output (numbers, tables, figures) and prose in one document. They are ideal for **exploring**: load data, look at it, try a fit, plot, think. Kluyver et al. (2016) describe the design; Rule et al. (2019) give ten rules for using notebooks well.

**Scripts** (\`.py\` files) run top to bottom, the same way every time, from a terminal or a scheduler. They are ideal for anything you will **rerun**: cleaning the raw data, the final analysis, every figure in a paper.

**The hidden-state problem.** A notebook keeps every variable alive between cells, and cells can be run in any order. A notebook that works in your session may fail, or give a different answer, when run from the top. Before you trust or share a notebook, use **Restart kernel and run all**.

**From notebook to script.** Once an exploration works, move the reusable parts into functions in a module, and keep the notebook as a thin layer that imports them. A script guards its entry point so that importing it does not run the analysis:

${py`
import subprocess
import sys

with open("growth.py", "w", encoding="utf-8") as f:
    f.write('''import sys

def grow(n0, rate, years):
    return n0 * (1 + rate) ** years

if __name__ == "__main__":
    print(round(grow(float(sys.argv[1]), 0.1, 3), 1))
''')

run = subprocess.run([sys.executable, "growth.py", "100"], capture_output=True, text=True)
print(run.stdout.strip())

import growth
print(growth.grow(200, 0.5, 2))
# Output:
# 133.1
# 450.0
`}

When \`growth.py\` is run as a program, \`__name__\` is \`"__main__"\` and the guarded block runs. When it is imported, \`__name__\` is \`"growth"\`, so only the function definitions run and \`grow\` can be reused.

**Command-line arguments** (\`sys.argv\`, or the \`argparse\` module for anything larger) let one script handle many inputs, so you never edit code just to change a file name or a parameter.

**A working rule:** explore in notebooks, compute in scripts and modules, and make every figure and number in a report come from code that runs from a clean start.`,
    terms: [
      ['Notebook', 'A document of code cells, their outputs and prose, run interactively by a kernel.'],
      ['Kernel', 'The process that runs a notebook’s code and keeps its variables in memory.'],
      ['Script', 'A .py file run top to bottom as a program.'],
      ['Entry-point guard', 'The test if __name__ == "__main__": that runs code only when a file is executed, not when it is imported.'],
    ],
    math: [
      [r`\text{trustworthy notebook} \Rightarrow \text{restart} + \text{run all succeeds}`, 'The test every shared notebook must pass.'],
      [r`N(t)=N_0(1+r)^t`, 'The growth model in the example: 100 × 1.1³ = 133.1.'],
    ],
    example: {
      title: 'A notebook that only works out of order',
      q: 'Cell 1 defines `x = data.mean()`. Cell 2 loads `data`. You ran cell 2, then cell 1, and everything worked. A colleague runs the notebook from the top. What happens, and how should it be fixed?',
      a: r`Cell 1 runs first and raises \`NameError\`, because \`data\` does not exist yet. Your session only worked because of hidden state. Reorder the cells so that loading comes first, then confirm with **Restart kernel and run all**.`,
    },
    pitfall: ['If the notebook shows the right output, it will reproduce.', 'Stored outputs show what happened in one session, in whatever order the cells were run. Only a clean restart and run-all shows what the code does now.'],
    extension: ['Literate programming', 'Notebooks descend from Knuth’s idea of literate programming (1984): a program written as an essay for people, with the code embedded in the explanation. Tools such as Jupytext keep a notebook as a plain .py or .md file, so it can be diffed and reviewed in version control like any other code.'],
    checks: [
      { p: `What does this print?

${py`
with open("tool.py", "w", encoding="utf-8") as f:
    f.write("print(1)\nif __name__ == '__main__':\n    print(2)\n")
import tool
print(tool.__name__ == "tool")
print(3)
`}`, hint: 'Importing runs the top level but skips the guarded block.', num: 3, tol: 0, why: 'The import prints 1 (not 2); then True; then 3. The last line is 3.' },
      { p: `How many lines does this print?

${py`
import subprocess
import sys
with open("tool2.py", "w", encoding="utf-8") as f:
    f.write("print('a')\nif __name__ == '__main__':\n    print('b')\n    print('c')\n")
out = subprocess.run([sys.executable, "tool2.py"], capture_output=True, text=True).stdout
print(out, end="")
`}`, hint: 'Run as a program, the guarded block runs too.', num: 3, tol: 0, why: 'a, b and c: three lines.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import sys
args = ["analyse.py", "--n", "40", "data.csv"]
sys.argv = args
print(len(sys.argv) + int(sys.argv[2]))
`}`, 44, 0, 'sys.argv has 4 items (the script name first); int("40") = 40.', 'Command-line arguments'),
      nq('application', `What does this print?

${py`
import argparse
p = argparse.ArgumentParser()
p.add_argument("--steps", type=int, default=100)
p.add_argument("--dt", type=float, default=0.01)
a = p.parse_args(["--dt", "0.05"])
print(a.steps * a.dt)
`}`, 5, 1e-9, 'steps keeps its default 100; dt is 0.05; 100 × 0.05 = 5.', 'argparse'),
      nq('application', `Cells are run in the order shown. What does the last cell print?

${py`
# cell A
total = 0
# cell B
total = total + 5
# cell B, run again
total = total + 5
# cell C
print(total * 2)
`}`, 20, 0, 'After A, B, B the total is 10; doubled, 20. Run from the top once, the answer would be 10: the notebook depends on execution order.', 'Hidden state'),
      mc('concept', 'Why should the final analysis of a paper be a script (or a notebook that passes restart-and-run-all) rather than a notebook run interactively?', [
        ['Because it then runs the same way, from a clean start, every time', 'Correct.'],
        ['Because scripts run faster than notebooks', 'Speed is the same; the code is the same.'],
        ['Because notebooks cannot make figures', 'They can.'],
        ['Because journals forbid notebooks', 'Many journals accept them.'],
      ], 'Reproducibility needs a clean, ordered run.', 'Scripts and reproducibility'),
      mc('transfer', 'You keep copying the same 40 lines of cleaning code between five notebooks. What is the best change?', [
        ['Move it into a function in a module and import it from each notebook', 'Correct: one tested copy.'],
        ['Keep copying, but add a comment saying where it came from', 'Five copies will drift apart.'],
        ['Merge the five notebooks into one huge notebook', 'Harder to read and still hidden state.'],
        ['Run the cleaning once and never again', 'You will need to rerun it when the raw data change.'],
      ], 'Reuse code through functions and modules.', 'From notebook to module'),
      mc('interpretation', 'A shared notebook gives a correlation of 0.82 in your session but 0.31 after Restart and run all. Which conclusion is justified?', [
        ['The 0.82 came from hidden state (out-of-order cells or a stale variable); 0.31 is what the code actually computes', 'Correct.'],
        ['Restarting the kernel corrupts the data', 'It only clears memory.'],
        ['Both values are equally valid', 'Only the clean run is reproducible.'],
        ['The random seed must have changed, so average them', 'Without a cause identified, averaging hides the bug.'],
      ], 'Trust the clean run, then find the stale state.', 'Hidden state', 3),
    ],
  },
  {
    id: 'sci-u1-1-2',
    title: 'NumPy Arrays and Vectorisation',
    core: r`The **ndarray** is NumPy’s n-dimensional array: a block of memory holding numbers of one **dtype**, plus a **shape** that says how to read it (Harris et al., 2020).

${py`
import numpy as np
a = np.arange(12).reshape(3, 4)
print(a.shape, a.ndim, a.size, a.dtype)
print(a[1], a[:, 2], a[1:, ::2].tolist())
# Output:
# (3, 4) 2 12 int64
# [4 5 6 7] [ 2  6 10] [[4, 6], [8, 10]]
`}

**Creating arrays.** \`np.zeros\`, \`np.ones\`, \`np.full\`, \`np.arange(start, stop, step)\` (stop excluded), \`np.linspace(a, b, n)\` (n points, both ends included), \`np.eye\`, and \`np.array\` from lists.

**Vectorisation** means writing the computation for the whole array at once. **Universal functions** (ufuncs) such as \`np.sin\`, \`np.exp\` and \`+\` act elementwise in compiled code; **reductions** such as \`sum\`, \`mean\`, \`max\` and \`argmax\` collapse an axis.

A loop becomes an array expression. Finite differences, running totals and conditional choices all have vectorised forms:

${py`
import numpy as np
t = np.linspace(0, 2, 5)
x = t ** 2
v = np.diff(x) / np.diff(t)
print(v)
print(np.cumsum([1, 2, 3, 4]), np.where(x > 1, 1, 0))
# Output:
# [0.5 1.5 2.5 3.5]
# [ 1  3  6 10] [0 0 0 1 1]
`}

**Masks and fancy indexing.** A comparison gives a Boolean array; \`a[mask]\` selects, \`mask.sum()\` counts, \`mask.mean()\` gives a fraction. An integer array as an index (\`a[[0, 2, 2]]\`) picks elements in any order, with repeats. Masks and integer indices return **copies**; basic slices return **views**.

**dtype matters.** Integer arrays have a fixed width: \`np.int64\` wraps around past about 9.2 × 10¹⁸, and \`np.int8\` past 127, silently. Mixing ints and floats gives floats. \`a.astype(float)\` converts.

**Why it is fast.** The loop over elements runs in C over contiguous memory, without creating a Python object per number. A good rule: if you write \`for i in range(len(a))\` over array elements, look for the array expression first.`,
    terms: [
      ['ndarray', 'NumPy’s n-dimensional array of one dtype with a fixed shape.'],
      ['dtype', 'The type of every element, such as int64, float64 or bool.'],
      ['ufunc', 'A universal function that acts elementwise on arrays in compiled code.'],
      ['Reduction', 'An operation such as sum or max that collapses one or more axes.'],
    ],
    math: [
      [r`v_i \approx \frac{x_{i+1}-x_i}{t_{i+1}-t_i}`, 'The forward difference computed by np.diff(x) / np.diff(t).'],
      [r`S_k=\sum_{i\le k} a_i`, 'The running total computed by np.cumsum.'],
    ],
    example: {
      title: 'Vectorising a threshold count',
      q: 'A recording `v` holds 100,000 voltage samples. Count how many samples exceed −50 mV and find the index of the first one, without a Python loop.',
      a: r`\`above = v > -50\` is a Boolean array. \`above.sum()\` counts the True values; \`np.argmax(above)\` gives the first True index (argmax returns the first maximum). Check \`above.any()\` first, because argmax of an all-False array is 0, which would be misleading.`,
    },
    pitfall: ['np.arange(0, 1, 0.1) gives 0.0 to 1.0, eleven values.', 'arange excludes the stop value, and with a float step the number of points is subject to rounding. Use np.linspace(0, 1, 11) when you want both ends and an exact count.'],
    extension: ['Strides', 'An array’s strides say how many bytes to jump to reach the next element along each axis. A transpose or a slice with a step only changes the strides and the shape, not the data, which is why these operations are instant and return views (van der Walt, Colbert and Varoquaux, 2011).'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
a = np.array([3, -1, 4, -1, 5, -9, 2, 6])
print((a < 0).sum() * 10 + int(np.argmax(a)))
`}`, hint: 'Count negatives; argmax returns an index.', num: 37, tol: 0, why: 'Three negatives give 30; the largest value, 6, is at index 7.' },
      { p: `What does this print?

${py`
import numpy as np
x = np.linspace(0, 10, 6)
print(x[1] + len(np.arange(0, 10, 2.5)))
`}`, hint: 'linspace includes both ends; arange excludes the stop.', num: 6, tol: 1e-9, why: 'x = 0, 2, 4, 6, 8, 10 so x[1] = 2; arange gives 0, 2.5, 5, 7.5 (4 values).' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
a = np.arange(1, 7).reshape(2, 3)
print(a.sum(axis=0).max() + a.sum(axis=1).min())
`}`, 15, 0, 'Column sums 5, 7, 9 (max 9); row sums 6 and 15 (min 6). 9 + 6 = 15.', 'Reductions along axes'),
      nq('application', `What does this print?

${py`
import numpy as np
x = np.array([2, 5, 1, 8, 3])
print(np.cumsum(x)[-1] - np.diff(x).sum() + x[[0, 3, 3]].sum())
`}`, 36, 0, 'cumsum ends at the total, 19; the differences telescope to last − first = 3 − 2 = 1; the fancy index picks 2, 8 and 8 (sum 18). 19 − 1 + 18 = 36.', 'Vectorised operations'),
      nq('application', `What does this print?

${py`
import numpy as np
a = np.array([100, 120], dtype=np.int8)
print(int((a + a)[0]) + int(a.astype(np.int64).sum()))
`}`, 164, 0, 'int8 wraps silently: 100 + 100 = 200 becomes 200 − 256 = −56. After conversion to int64 the sum is 220. −56 + 220 = 164.', 'Fixed-width integers'),
      mc('concept', 'Why does `b = a[a > 0]` followed by `b[:] = 0` leave `a` unchanged, while `c = a[2:5]` followed by `c[:] = 0` changes `a`?', [
        ['Boolean (and integer) indexing returns a copy; basic slicing returns a view', 'Correct.'],
        ['Slicing always copies', 'Basic slicing gives a view.'],
        ['Masks only work on 1-D arrays', 'They work in any dimension.'],
        ['b[:] = 0 is a syntax error', 'It is valid.'],
      ], 'Views from slices, copies from masks and index arrays.', 'Views and copies'),
      mc('transfer', 'A loop computes `y[i] = 0.5 * (x[i - 1] + x[i + 1])` for every interior point of a 1-D array. What is the vectorised equivalent?', [
        ['y[1:-1] = 0.5 * (x[:-2] + x[2:])', 'Correct: shifted slices line up the neighbours.'],
        ['y = 0.5 * (x + x)', 'That is just x.'],
        ['y = np.mean(x)', 'That is one number.'],
        ['y[1:-1] = 0.5 * np.diff(x)', 'diff subtracts neighbours and has the wrong length.'],
      ], 'Shifted slices replace index arithmetic.', 'Vectorising stencils'),
      mc('interpretation', 'Counting particles with `np.zeros(n, dtype=np.int8)` gives some negative counts after a long run. What is the most likely cause?', [
        ['The counts exceeded 127 and wrapped around: use a wider integer type', 'Correct.'],
        ['NumPy has a bug in addition', 'Fixed-width integers wrap by design.'],
        ['Particles were removed', 'Counts never go below zero in the model.'],
        ['The random seed was negative', 'Seeds do not set counts.'],
      ], 'Choose dtypes wide enough for the data.', 'dtype overflow', 3),
    ],
  },
  {
    id: 'sci-u1-1-3',
    title: 'Broadcasting',
    core: r`**Broadcasting** lets NumPy combine arrays of different shapes without copying data. The rule compares shapes from the **right**:

1. If the arrays have different numbers of dimensions, pad the shorter shape with 1s on the left.
2. Two sizes are compatible if they are equal or one of them is 1.
3. A size-1 axis is stretched to match the other.

If any pair of sizes is incompatible, NumPy raises \`ValueError\`.

| shapes | result |
|---|---|
| (3, 4) and (4,) | (3, 4) |
| (3, 1) and (1, 4) | (3, 4) |
| (5, 3, 1) and (3, 2) | (5, 3, 2) |
| (3, 4) and (3,) | error |

${py`
import numpy as np
rows = np.arange(3)[:, np.newaxis]
cols = np.arange(4)
grid = 10 * rows + cols
print(grid.shape)
print(grid)
# Output:
# (3, 4)
# [[ 0  1  2  3]
#  [10 11 12 13]
#  [20 21 22 23]]
`}

\`np.newaxis\` (or \`None\`) inserts a size-1 axis, turning a vector into a column. That one move gives **outer products**, **tables of a function of two variables** and **pairwise differences**:

${py`
import numpy as np
pts = np.array([[0.0, 0.0], [3.0, 4.0], [6.0, 8.0]])
diff = pts[:, None, :] - pts[None, :, :]
dist = np.sqrt((diff ** 2).sum(axis=-1))
print(diff.shape, dist[0, 1], dist[0, 2], dist.max())
# Output:
# (3, 3, 2) 5.0 10.0 10.0
`}

**Typical uses in science.**
- Subtract each column’s mean: \`X - X.mean(axis=0)\` (shape (n, p) minus (p,)).
- Subtract each row’s mean: \`X - X.mean(axis=1, keepdims=True)\`. Without \`keepdims\` the means have shape (n,), which aligns with the *columns*, and the result is wrong or an error.
- Evaluate $f(x, y)$ on a grid: \`x[None, :]\` and \`y[:, None]\`, or \`np.meshgrid\`.

**Memory.** Broadcasting never copies the small array, but the *result* has the full shape. Pairwise distances between 100,000 points would need a 100,000 × 100,000 result: 80 GB in float64. Then use a loop over blocks or a spatial index instead.`,
    terms: [
      ['Broadcasting', 'NumPy’s rule for combining arrays whose shapes differ but are compatible.'],
      ['np.newaxis', 'An index that inserts a new axis of size 1.'],
      ['keepdims', 'An option to reductions that keeps the reduced axis with size 1, so the result broadcasts back.'],
      ['Outer product', 'The table of all products a_i b_j, made by broadcasting a column against a row.'],
    ],
    math: [
      [r`(a_i)\,\square\,(b_j) \to c_{ij}=a_i\,\square\,b_j`, 'A column against a row gives a full table.'],
      [r`d_{ij}=\lVert \mathbf p_i-\mathbf p_j\rVert`, 'Pairwise distances by broadcasting.'],
    ],
    example: {
      title: 'Row-centring the wrong way',
      q: 'X has shape (3, 3). You write `X - X.mean(axis=1)` to subtract each row’s mean. NumPy raises no error. Is the result right?',
      a: r`No. \`X.mean(axis=1)\` has shape (3,), which broadcasts as a **row**: element j is subtracted from column j. Because the array is square the shapes happen to fit, so the mistake is silent. Use \`X - X.mean(axis=1, keepdims=True)\`, whose shape (3, 1) is a column.`,
    },
    pitfall: ['If broadcasting does not raise an error, the shapes must mean what I intended.', 'Square arrays, and axes that happen to have equal sizes, let wrong alignments pass silently. Check shapes with print(a.shape) and use keepdims.'],
    extension: ['Einstein summation', 'np.einsum writes broadcasting and summation in index notation: np.einsum("ij,jk->ik", A, B) is a matrix product, and np.einsum("ij,ij->i", X, X) gives the squared length of each row. It makes the intended alignment explicit.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
a = np.ones((4, 1, 3))
b = np.ones((5, 1))
print((a + b).size)
`}`, hint: 'Pad b to (1, 5, 1), then stretch.', num: 60, tol: 0, why: 'The result has shape (4, 5, 3): 60 elements.' },
      { p: `What does this print?

${py`
import numpy as np
X = np.array([[1.0, 2.0, 3.0], [4.0, 8.0, 12.0]])
R = X - X.mean(axis=1, keepdims=True)
print(R[1, 2] + R.shape[0])
`}`, hint: 'Row 2 has mean 8.', num: 6, tol: 1e-9, why: '12 − 8 = 4; plus 2 rows gives 6.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
x = np.arange(1, 4)
table = x[:, None] * x[None, :]
print(table.sum() + table[2, 1])
`}`, 42, 0, r`The multiplication table sums to $(1+2+3)^2=36$; table[2, 1] = 3 × 2 = 6.`, 'Outer products'),
      nq('application', `What does this print?

${py`
import numpy as np
try:
    np.zeros((3, 4)) + np.zeros(3)
    print(0)
except ValueError:
    print(np.zeros((3, 4)).T.shape[0] + (np.zeros((3, 4)).T + np.zeros(3)).size)
`}`, 16, 0, 'Shapes (3, 4) and (3,) clash (4 against 3). The transpose has shape (4, 3), which does broadcast with (3,): 4 + 12 = 16.', 'Broadcasting errors'),
      nq('application', `What does this print?

${py`
import numpy as np
x = np.linspace(-1, 1, 5)
y = np.linspace(0, 2, 3)
F = x[None, :] ** 2 + y[:, None]
print(F.shape[0] * 10 + F.shape[1] + F.max())
`}`, 38, 1e-9, 'F has shape (3, 5); its maximum is 1 + 2 = 3. 30 + 5 + 3 = 38.', 'Functions on grids'),
      mc('concept', 'Which pair of shapes broadcasts?', [
        ['(8, 1, 6) and (7, 1)', 'Correct: (8, 7, 6).'],
        ['(4, 3) and (4,)', 'Trailing sizes 3 and 4 clash.'],
        ['(2, 3) and (3, 2)', 'Neither pair matches or is 1.'],
        ['(5,) and (6,)', 'Different sizes, neither 1.'],
      ], 'Compare from the right; equal or 1.', 'Broadcasting rule'),
      mc('transfer', 'You need the concentration $c(x, t)=e^{-x/t}$ on 200 positions x and 50 times t, as a table with times as rows. Which expression builds it?', [
        ['np.exp(-x[None, :] / t[:, None])', 'Correct: shape (50, 200).'],
        ['np.exp(-x / t)', 'Shapes (200,) and (50,) do not broadcast.'],
        ['np.exp(-x[:, None] / t[:, None])', 'Both are columns of different lengths: error.'],
        ['[np.exp(-xi / ti) for xi in x for ti in t]', 'A flat list of 10,000 numbers, slowly built.'],
      ], 'Column against row gives the table.', 'Grids'),
      mc('interpretation', 'Computing all pairwise distances for 200,000 points with broadcasting crashes with a MemoryError. What does this tell you?', [
        ['The (200000, 200000) result needs hundreds of GB; process in blocks or use a spatial index', 'Correct.'],
        ['Broadcasting copies the input 200,000 times, so avoid it always', 'The inputs are not copied; the result is the problem.'],
        ['The points must contain NaN', 'NaN does not change memory use.'],
        ['NumPy cannot handle more than 100,000 elements', 'It can handle billions if memory allows.'],
      ], 'Broadcast results take full size.', 'Memory cost', 3),
    ],
  },
  {
    id: 'sci-u1-1-4',
    title: 'Performance Basics',
    core: r`**First make it correct, then measure, then speed up only the part that matters.** Knuth (1974) warned that “premature optimization is the root of all evil”: most of a program’s time is usually spent in a small part of it.

**Measure.**
- \`time.perf_counter()\` before and after a block gives wall-clock seconds.
- \`timeit\` (or \`%timeit\` in a notebook) repeats a short statement many times and reports a stable time.
- \`cProfile\` (\`python -m cProfile -s cumtime script.py\`) lists how long each function took and how often it was called.

**Complexity first.** How the cost grows with the input size n matters more than constant factors. Checking a list for each of n items costs n² comparisons in total; a set lookup is on average constant time, so the same job costs n.

${py`
calls = 0

def is_new(x, seen):
    global calls
    for y in seen:
        calls += 1
        if x == y:
            return False
    return True

seen = []
for x in range(100):
    if is_new(x, seen):
        seen.append(x)
print(calls)
# Output:
# 4950
`}

Each new number is compared with all the earlier ones: $0+1+\dots+99=4950$ comparisons. With \`seen = set()\` and \`x in seen\`, it is 100 lookups.

**The usual speed-ups, in order of payoff.**
1. A better algorithm or data structure (a set or dict, sorting once, binary search).
2. **Vectorise**: move loops into NumPy.
3. **Preallocate**: \`out = np.empty(n)\` and fill it, instead of \`np.append\` in a loop (which copies the whole array each time, giving n² work).
4. Avoid repeated work: compute constants outside the loop, cache results (\`functools.lru_cache\`).
5. Compile the hot loop (Numba, Cython) only when the above are exhausted.

**Memory is time too.** float64 takes 8 bytes: an array of 10⁸ values is 800 MB. float32 halves this when 7 significant digits are enough.`,
    terms: [
      ['Profiling', 'Measuring where a program spends its time, function by function.'],
      ['Time complexity', 'How the running time grows with the input size n, such as O(n) or O(n²).'],
      ['Preallocation', 'Creating an output array of the final size once, then filling it.'],
      ['Hot spot', 'The small part of a program that takes most of its run time.'],
    ],
    math: [
      [r`\sum_{k=0}^{n-1} k=\frac{n(n-1)}{2}`, 'Comparisons when each item is checked against all earlier ones.'],
      [r`\text{memory}=n\times\text{bytes per element}`, '8 bytes for float64, 4 for float32.'],
    ],
    example: {
      title: 'Where is the time going?',
      q: 'A profile shows `load_data` 2 s, `fit_model` 3 s and `make_plots` 55 s out of 60 s. You could speed up `fit_model` tenfold or `make_plots` twofold. Which saves more?',
      a: r`Tenfold on \`fit_model\` saves 2.7 s (3 → 0.3). Twofold on \`make_plots\` saves 27.5 s. Always optimise the hot spot that the profile shows, not the code that looks slow. (This is Amdahl’s law: the overall speed-up is limited by the part you do not improve.)`,
    },
    pitfall: ['Appending to a NumPy array in a loop is as cheap as appending to a list.', 'np.append creates a new array and copies everything each time, so n appends cost about n²/2 copies. Append to a Python list and convert once, or preallocate.'],
    extension: ['Amdahl’s law', 'If a fraction p of the run time is sped up by a factor s, the overall speed-up is 1 / ((1 − p) + p / s). Even an infinite speed-up of half the program can at most double the overall speed. The same law limits parallel computing.'],
    checks: [
      { p: `What does this print?

${py`
n = 1000
pairs = n * (n - 1) // 2
print(pairs // 1000)
`}`, hint: 'All pairs of 1000 items.', num: 499, tol: 0, why: '1000 × 999 / 2 = 499,500; integer-divided by 1000 gives 499.' },
      { p: `What does this print?

${py`
def amdahl(p, s):
    return 1 / ((1 - p) + p / s)
print(round(amdahl(0.9, 10), 2))
`}`, hint: '10% stays slow.', num: 5.26, tol: 0.005, why: '1 / (0.1 + 0.09) = 5.26.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
copies = 0
a = np.empty(0)
for i in range(200):
    copies += a.size
    a = np.append(a, i)
print(copies)
`}`, 19900, 0, r`Each append copies the existing array: $0+1+\dots+199=19{,}900$ element copies.`, 'Preallocation'),
      nq('application', `What does this print?

${py`
from functools import lru_cache
calls = 0

@lru_cache(maxsize=None)
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib(30)
print(calls)
`}`, 31, 0, 'With caching, each of fib(0) to fib(30) is computed once: 31 calls.', 'Caching'),
      nq('application', 'An array of 50 million float64 values is converted to float32. How many megabytes (10⁶ bytes) of memory are saved?', 200, 0, '50 × 10⁶ × (8 − 4) bytes = 200 MB.', 'Memory'),
      mc('concept', 'Why should you profile before optimising?', [
        ['Because run time usually concentrates in a few hot spots that are hard to guess', 'Correct.'],
        ['Because profiling makes code faster by itself', 'It only measures.'],
        ['Because optimised code cannot be profiled', 'It can.'],
        ['Because Python has no way to time code', 'It has timeit and perf_counter.'],
      ], 'Measure, then optimise the hot spot.', 'Profiling'),
      mc('transfer', 'A script checks, for each of 10⁶ sample IDs, whether it appears in a list of 10⁵ excluded IDs. It takes hours. What is the most effective fix?', [
        ['Store the excluded IDs in a set, so each check is a hash lookup', 'Correct: from about 10¹¹ comparisons to 10⁶ lookups.'],
        ['Rewrite the same loop in C', 'Still about 10¹¹ comparisons.'],
        ['Run it on a faster computer', 'A constant factor against a quadratic cost.'],
        ['Sort the IDs and keep using list membership', 'in on a list ignores sorting.'],
      ], 'Fix the algorithm before the constant.', 'Complexity'),
      mc('interpretation', 'A colleague reports that vectorising a function made it 3% faster, while a profile shows the function takes 1% of the total time. What do you conclude?', [
        ['The overall gain is negligible (about 0.03%); the effort belonged in the hot spot', 'Correct.'],
        ['The whole program is now 3% faster', 'Only that 1% part got faster.'],
        ['Vectorisation never helps', 'It helps a lot in hot loops.'],
        ['The profile must be wrong', 'No reason to think so.'],
      ], 'Speed-ups are weighted by time share.', 'Amdahl’s law', 3),
    ],
  },
  /* ---------------- Unit 2: Visualisation ---------------- */
  {
    id: 'sci-u2-2-1',
    title: 'Matplotlib Figures',
    core: r`Matplotlib (Hunter, 2007) draws everything on a **Figure**, the whole canvas, which holds one or more **Axes**, each a plotting region with its own x and y axis. The recommended, explicit style creates both and then calls methods on the axes:

${py`
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

fig, axes = plt.subplots(2, 3, figsize=(9, 5), sharex=True)
x = np.linspace(0, 2 * np.pi, 100)
for k, ax in enumerate(axes.flat):
    ax.plot(x, np.sin((k + 1) * x))
    ax.set_title(f"sin({k + 1}x)")
fig.tight_layout()
fig.savefig("panel.png", dpi=100)
print(axes.shape, len(fig.axes), fig.get_size_inches().tolist())
# Output:
# (2, 3) 6 [9.0, 5.0]
`}

**The anatomy of a figure.** Each Axes has a title, x and y labels, ticks and tick labels, a legend and the plotted **artists** (lines, markers, patches, text). Everything you see is an object you can change: \`ax.set_xlim\`, \`ax.set_xlabel\`, \`ax.tick_params\`, \`ax.legend\`.

**Two interfaces.**
- The **object-oriented** interface (\`fig, ax = plt.subplots()\`, then \`ax.plot\`) says which axes every call affects. Use it in scripts and functions.
- The **pyplot** interface (\`plt.plot\`, \`plt.xlabel\`) acts on the “current” axes. It is quick at the prompt but becomes confusing with several panels.

**Layouts.** \`plt.subplots(nrows, ncols)\` gives a grid; \`sharex\`/\`sharey\` link axes; \`fig.tight_layout()\` or \`layout="constrained"\` stops labels overlapping; \`fig.subplot_mosaic\` makes irregular layouts. A twin axis (\`ax.twinx()\`) puts a second y-scale on the right, but two scales on one plot are easy to misread.

**Saving.** \`fig.savefig("name.png", dpi=300)\` for raster images, \`.pdf\` or \`.svg\` for vector graphics. The pixel size of a raster image is the figure size in inches times the dpi. In scripts, call \`plt.close(fig)\` after saving, or hundreds of open figures will fill memory.

**Write plotting functions** that take an \`ax\` argument and draw on it. Then the same function makes a single figure or one panel of a larger one.`,
    terms: [
      ['Figure', 'The whole Matplotlib canvas, which contains one or more axes.'],
      ['Axes', 'One plotting region with its own coordinate system, ticks, labels and artists.'],
      ['Artist', 'Any object drawn on a figure: a line, marker, patch, text or the axes themselves.'],
      ['dpi', 'Dots per inch: how many pixels a raster image has per inch of figure size.'],
    ],
    math: [
      [r`\text{pixels}=\text{inches}\times\text{dpi}`, 'Raster image size.'],
      [r`\text{panels}=\text{nrows}\times\text{ncols}`, 'A subplot grid.'],
    ],
    example: {
      title: 'A reusable panel function',
      q: 'Write the signature and body outline of a function that draws a decay curve on any axes, so it can be used for a single figure and for a 2 × 2 panel.',
      a: r`\`def plot_decay(ax, t, y, label): ax.plot(t, y, label=label); ax.set_xlabel("time (s)"); ax.set_ylabel("signal"); return ax\`. For one figure: \`fig, ax = plt.subplots(); plot_decay(ax, ...)\`. For panels: \`for ax, (t, y) in zip(axes.flat, runs): plot_decay(ax, t, y, ...)\`.`,
    },
    pitfall: ['plt.xlabel changes the panel I just made.', 'pyplot functions act on the current axes, which after a loop over subplots is the last one. Call ax.set_xlabel on the axes you mean.'],
    extension: ['Backends', 'Matplotlib separates drawing from output. Backends such as Agg (PNG, no window), PDF, SVG, and interactive ones (Qt, Tk, the notebook) receive the same artists. Servers and verification scripts select Agg so that no window is needed.'],
    checks: [
      { p: `What does this print?

${py`
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, axes = plt.subplots(3, 2, figsize=(4, 6))
print(len(fig.axes) * 100 + int(fig.get_size_inches()[1] * 50))
`}`, hint: 'Number of panels, then height in inches.', num: 900, tol: 0, why: '6 axes give 600; height 6 in × 50 = 300.' },
      { p: `A figure of 7 by 3.5 inches is saved at 300 dpi. How many pixels wide is the image?

${py`
print(7 * 300)
`}`, hint: 'Inches times dpi.', num: 2100, tol: 0, why: '7 × 300 = 2100 pixels.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.plot([0, 1, 2], [0, 1, 4])
ax.plot([0, 1, 2], [4, 1, 0])
ax.set_xlim(-1, 5)
print(len(ax.lines) + ax.get_xlim()[1])
`}`, 7, 1e-9, 'Two lines plus an upper x-limit of 5.', 'Axes objects'),
      nq('application', `What does this print?

${py`
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, axd = plt.subplot_mosaic([["a", "a", "b"], ["c", "d", "b"]])
print(len(axd) * 10 + len(fig.axes))
`}`, 44, 0, 'The mosaic has four named panels a, b, c and d: 40 + 4.', 'Layouts'),
      nq('application', 'A journal wants a figure 85 mm wide at 600 dpi. Using 25.4 mm per inch, how many pixels wide must the image be (nearest whole number)?', 2008, 1, '85 / 25.4 = 3.346 in; × 600 = 2008 pixels.', 'Resolution'),
      mc('concept', 'Why is `ax.set_title("A")` safer than `plt.title("A")` in a script that draws several panels?', [
        ['It names the axes explicitly instead of relying on the “current” axes', 'Correct.'],
        ['plt.title is deprecated', 'It still works.'],
        ['ax.set_title draws faster', 'Speed is the same.'],
        ['plt.title only works in notebooks', 'It works everywhere.'],
      ], 'Explicit axes avoid surprises.', 'Object-oriented interface'),
      mc('transfer', 'A script makes 2,000 figures in a loop and slowly runs out of memory. What is the fix?', [
        ['Call plt.close(fig) after each savefig', 'Correct: pyplot keeps every figure open otherwise.'],
        ['Lower the dpi', 'Smaller images, but figures still pile up.'],
        ['Use plt.show()', 'show does not free figures in a script.'],
        ['Save as PDF instead of PNG', 'The open figures are the problem.'],
      ], 'Close figures you have saved.', 'Figure lifetime'),
      mc('interpretation', 'A twin-axis plot shows temperature (left axis) and enzyme activity (right axis) rising together, and a reader concludes that the two are tightly correlated. What caution is warranted?', [
        ['Each axis range was chosen independently, so the visual overlap can be produced by scaling alone', 'Correct: compute the correlation, or plot one against the other.'],
        ['Twin axes always show the correlation exactly', 'Rescaling either axis changes the picture.'],
        ['Matplotlib aligns twin axes statistically', 'It does not.'],
        ['The left axis is always the cause', 'Axis side says nothing about causation.'],
      ], 'Two y-scales invite false visual matches.', 'Reading twin axes', 3),
    ],
  },
  {
    id: 'sci-u2-2-2',
    title: 'Plotting Functions and Data',
    core: r`**Choose the plot from the question.**
- **Line plot** (\`ax.plot\`): a quantity along a continuous variable, such as time. Use enough points that the curve is smooth (\`np.linspace(a, b, 500)\`).
- **Scatter** (\`ax.scatter\` or \`ax.plot(x, y, "o")\`): the relation between two measured quantities.
- **Error bars** (\`ax.errorbar(x, y, yerr=se)\`): means with their uncertainty. Say in the caption what the bars are (SD, SE or 95% CI).
- **Histogram** (\`ax.hist\`): the distribution of one quantity. The bin width changes the picture; try several.
- **Image or heat map** (\`ax.imshow\`, \`ax.pcolormesh\`): a quantity over two dimensions, with a colour bar.

**Logarithmic axes reveal laws.**
- An exponential $y=Ae^{kx}$ is a straight line on a **semilog** plot (\`ax.set_yscale("log")\`), with slope k (per natural-log unit).
- A power law $y=Ax^{b}$ is a straight line on a **log–log** plot, with slope b.

${py`
import numpy as np
x = np.array([1, 2, 4, 8, 16, 32], dtype=float)
y = 3.0 * x ** 1.5
slope, intercept = np.polyfit(np.log10(x), np.log10(y), 1)
print(round(slope, 3), round(10 ** intercept, 3))
# Output:
# 1.5 3.0
`}

**Histograms by numbers.** \`np.histogram\` returns the counts and the bin edges that \`ax.hist\` would draw; with n bins there are n + 1 edges.

${py`
import numpy as np
data = np.array([0.5, 1.2, 1.9, 2.2, 2.8, 3.1, 3.3, 3.9])
counts, edges = np.histogram(data, bins=4, range=(0, 4))
print(counts, edges)
# Output:
# [1 2 2 3] [0. 1. 2. 3. 4.]
`}

**Show the data.** With few points, plot each one, not just a bar for the mean: bar charts of means hide the distribution, and very different data sets can share the same mean and standard deviation (Weissgerber et al., 2015).

**Label everything**: axis names with units (“time (s)”), a legend when there is more than one series, and a caption that says what each mark means.`,
    terms: [
      ['Semilog plot', 'A plot with one logarithmic axis; exponentials appear straight.'],
      ['Log–log plot', 'A plot with both axes logarithmic; power laws appear straight, with slope equal to the exponent.'],
      ['Error bar', 'A mark showing uncertainty; it must say whether it is SD, SE or a confidence interval.'],
      ['Bin', 'One interval of a histogram; the counts depend on the bin width and edges.'],
    ],
    math: [
      [r`y=Ax^b\;\Rightarrow\;\log y=\log A+b\log x`, 'A power law is linear on log–log axes.'],
      [r`y=Ae^{kx}\;\Rightarrow\;\ln y=\ln A+kx`, 'An exponential is linear on semilog axes.'],
    ],
    example: {
      title: 'Which axes make it straight?',
      q: r`Metabolic rate B of mammals is measured against body mass M over five orders of magnitude, and you suspect $B\propto M^{3/4}$. How should you plot it, and what would confirm the suspicion?`,
      a: r`Plot on log–log axes. A power law appears as a straight line; fitting \`np.polyfit(np.log10(M), np.log10(B), 1)\` gives the slope, which should be close to 0.75. On linear axes the small animals would be crushed into one corner.`,
    },
    pitfall: ['A straight line on a log–log plot proves a power law.', 'Many curves look roughly straight over a short range on log axes. Check the range covered (ideally several decades), the residuals, and alternative models.'],
    extension: ['Anscombe’s quartet', 'Anscombe (1973) built four small data sets with the same means, variances, correlation and regression line, yet utterly different pictures: a line, a curve, a line with an outlier, and a vertical cluster with one far point. Plot before you summarise.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
t = np.array([0.0, 1.0, 2.0, 3.0])
y = 5 * np.exp(-0.4 * t)
k, c = np.polyfit(t, np.log(y), 1)
print(round(-k, 3))
`}`, hint: 'The slope of ln y against t.', num: 0.4, tol: 1e-9, why: 'ln y = ln 5 − 0.4 t: the slope is −0.4.' },
      { p: `What does this print?

${py`
import numpy as np
counts, edges = np.histogram([1, 2, 2, 3, 3, 3, 9], bins=3, range=(0, 9))
print(counts.max() * 10 + len(edges))
`}`, hint: 'Bins [0, 3), [3, 6) and [6, 9]; the last bin includes 9.', num: 34, tol: 0, why: 'Counts are 3, 3, 1 (max 3); 4 edges. 30 + 4 = 34.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
x = np.array([10, 100, 1000, 10000], dtype=float)
y = 0.5 * x ** -2
b, a = np.polyfit(np.log10(x), np.log10(y), 1)
print(round(b, 6))
`}`, -2, 1e-6, 'On log–log axes the slope is the exponent, −2.', 'Log–log slope'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(1)
data = rng.normal(0, 1, 1000)
counts, edges = np.histogram(data, bins=20)
print(counts.sum() + len(edges))
`}`, 1021, 0, 'All 1000 values are counted; 20 bins have 21 edges.', 'Histograms'),
      nq('application', 'A quantity doubles every 3 hours. On a semilog plot of ln y against time in hours, what is the slope (3 decimal places)?', 0.231, 0.0005, 'ln 2 / 3 = 0.231 per hour.', 'Semilog slope'),
      mc('concept', 'Why does an exponential decay look straight on a plot with a logarithmic y-axis?', [
        ['Because ln y is a linear function of x when y = A e^{kx}', 'Correct.'],
        ['Because log axes make every curve straight', 'Only exponentials become straight on semilog axes.'],
        ['Because the decay is slow', 'Speed changes the slope, not the shape.'],
        ['Because Matplotlib fits a line automatically', 'It does not.'],
      ], 'Taking logs linearises exponentials.', 'Semilog axes'),
      mc('transfer', 'You compare reaction times in two groups of 8 people. Which figure shows the data most honestly?', [
        ['Every individual value as a point, with the group means and 95% CIs marked', 'Correct.'],
        ['Two bars for the means', 'Hides the spread and any outliers.'],
        ['A pie chart of the totals', 'Totals are not the question.'],
        ['A line joining the two group means', 'Implies a continuous variable between groups.'],
      ], 'Show the data, not only the summary.', 'Plot choice'),
      mc('interpretation', 'Two histograms of the same 60 measurements, one with 5 bins and one with 30, look like one peak and like two peaks. What should you conclude?', [
        ['Bin choice changes the picture; check with several widths or a density estimate before claiming two modes', 'Correct.'],
        ['The data must have changed between plots', 'Same data.'],
        ['The 30-bin version is always correct', 'With 60 values, many bins are mostly noise.'],
        ['Histograms cannot show distributions', 'They can, with care.'],
      ], 'Histograms depend on binning.', 'Reading histograms', 3),
    ],
  },
  {
    id: 'sci-u2-2-3',
    title: 'Publication-Quality Figures',
    core: r`A publication figure must be **correct, readable at its printed size and honest**. Rougier, Droettboom and Bourne (2014) give ten simple rules; the main ones turn into Matplotlib settings.

**Size first.** Make the figure at its final printed size (a journal column is about 85–90 mm, 3.3–3.5 in; a full page about 170–180 mm). Then fonts set in points are the size readers see: 1 point is 1/72 inch, and 7–9 pt is typical for axis labels.

${py`
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

plt.rcParams.update({"font.size": 8, "axes.spines.top": False, "axes.spines.right": False})
fig, ax = plt.subplots(figsize=(3.4, 2.4), layout="constrained")
t = np.linspace(0, 5, 200)
ax.plot(t, np.exp(-t), color="#0072B2", label="control")
ax.plot(t, np.exp(-0.5 * t), color="#D55E00", linestyle="--", label="treated")
ax.set_xlabel("time (h)")
ax.set_ylabel("fraction remaining")
ax.legend(frameon=False)
fig.savefig("figure1.pdf")
fig.savefig("figure1.png", dpi=300)
w, h = fig.get_size_inches() * 300
print(round(w), round(h))
# Output:
# 1020 720
`}

**Vector or raster.** Line art (plots, diagrams) should be saved as **vector** graphics (PDF, SVG, EPS): they stay sharp at any zoom. Use raster (PNG, TIFF) at 300–600 dpi for images and for plots with millions of points. JPEG blurs lines and text.

**Colour.**
- Use colour-blind-safe palettes (about 1 in 12 men has some colour-vision deficiency). The Okabe–Ito colours above are one choice.
- Do not rely on colour alone: also vary line style or marker.
- For continuous data use a **perceptually uniform** colormap such as viridis or cividis. Rainbow maps (jet) create false boundaries and hide real ones, and read badly in greyscale (Crameri, Shephard and Heron, 2020). Use a diverging map (such as RdBu) centred on a meaningful zero.

**Honesty.**
- Bar charts must start at zero, because bar length encodes value; line and point plots need not.
- Keep axes the same across panels that readers will compare (\`sharey=True\`).
- Say what error bars are, and what n is.
- Never stretch an aspect ratio or crop an axis to exaggerate an effect.

**Make it reproducible**: one script per figure, run from the raw or processed data, with the style in one place (an \`rcParams\` dictionary or a style file).`,
    terms: [
      ['Vector graphics', 'An image stored as shapes and text, sharp at any size (PDF, SVG).'],
      ['Raster graphics', 'An image stored as pixels, whose sharpness depends on the resolution (PNG, TIFF).'],
      ['Perceptually uniform colormap', 'A colormap in which equal steps in data look like equal steps in colour, such as viridis.'],
      ['rcParams', 'Matplotlib’s dictionary of default style settings.'],
    ],
    math: [
      [r`1\ \text{pt}=\tfrac{1}{72}\ \text{in},\quad 1\ \text{in}=25.4\ \text{mm}`, 'Typographic units.'],
      [r`\text{pixels}=\frac{\text{width (mm)}}{25.4}\times\text{dpi}`, 'Raster size from a journal width.'],
    ],
    example: {
      title: 'Fixing a figure',
      q: 'A figure is drawn at 12 × 8 inches with default 10 pt labels, coloured red and green only, uses the jet colormap for a temperature field, and is saved as a JPEG. It will print 85 mm wide. List the fixes.',
      a: r`Draw it at 3.35 × 2.4 in so the fonts print at their set size (at 12 in wide, 10 pt text would shrink to about 2.8 pt). Replace red/green with a colour-blind-safe pair and add line styles. Replace jet with viridis (or a diverging map if the field has a meaningful zero). Save as PDF; if a raster is required, PNG or TIFF at 300 dpi or more, never JPEG.`,
    },
    pitfall: ['Making the figure big and letting the journal shrink it gives a sharper result.', 'Shrinking scales the text and lines too: 10 pt labels on a 12-inch figure become under 3 pt at column width. Draw at final size.'],
    extension: ['Cleveland and McGill’s ranking', 'Cleveland and McGill (1984) measured how accurately people read quantities from different encodings. Position along a common scale was read best, then length, angle, area, and colour saturation last. Prefer dot and line plots to pie charts and area-scaled symbols when values must be compared.'],
    checks: [
      { p: `What does this print?

${py`
width_mm = 170
dpi = 300
print(round(width_mm / 25.4 * dpi))
`}`, hint: 'Convert to inches first.', num: 2008, tol: 0, why: '170 / 25.4 = 6.69 in; × 300 = 2008 pixels.' },
      { p: `A figure 12 in wide with 10 pt labels is printed 3 in wide. What size, in points, do the labels become?

${py`
print(10 * 3 / 12)
`}`, hint: 'Everything scales by the same factor.', num: 2.5, tol: 1e-9, why: 'The scale factor is 3/12 = 0.25, so 10 pt becomes 2.5 pt: unreadable.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(3.5, 2.5))
fig.savefig("small.png", dpi=200)
from matplotlib.image import imread
img = imread("small.png")
print(img.shape[0] + img.shape[1])
`}`, 1200, 0, '3.5 × 200 = 700 pixels wide, 2.5 × 200 = 500 high: 1200.', 'Raster size'),
      nq('application', 'A label is set in 8 pt type. How tall is that, in millimetres, to two decimals? (1 pt = 1/72 in; 1 in = 25.4 mm.)', 2.82, 0.005, '8 / 72 × 25.4 = 2.82 mm.', 'Typographic units'),
      nq('application', `What does this print?

${py`
import matplotlib
from matplotlib import colormaps
cmap = colormaps["viridis"]
lo = cmap(0.0)
hi = cmap(1.0)
lum = lambda c: 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
print(int(lum(hi) > lum(lo)) + cmap.N)
`}`, 257, 0, 'viridis runs from dark to light, so luminance increases (1); it has 256 colours. 1 + 256 = 257.', 'Colormaps'),
      mc('concept', 'Why is the jet (rainbow) colormap discouraged for continuous data?', [
        ['Its brightness changes unevenly, creating false bands and hiding real gradients, and it fails in greyscale and for colour-blind readers', 'Correct.'],
        ['It has too few colours', 'It has many; the problem is how they are ordered.'],
        ['It is not available in Matplotlib', 'It is, but no longer the default.'],
        ['It only works for negative values', 'It is not specific to sign.'],
      ], 'Use perceptually uniform maps.', 'Colormaps'),
      mc('transfer', 'A figure has a scatter plot of 5 million points next to line plots. Saved as PDF it is 400 MB and crashes viewers. What is a good fix?', [
        ['Rasterise only the scatter (rasterized=True) while keeping axes and text as vectors, or save at 300–600 dpi PNG', 'Correct.'],
        ['Save as JPEG at 72 dpi', 'Blurry text and lines.'],
        ['Delete most of the points without saying so', 'That misrepresents the data.'],
        ['Make the figure physically larger', 'The file only grows.'],
      ], 'Vector for line art, raster for huge point clouds.', 'Vector and raster'),
      mc('interpretation', 'A bar chart of two means, 96 and 98, has a y-axis starting at 95, so one bar looks three times as tall as the other. What is wrong?', [
        ['Bar length encodes the value, so a truncated baseline exaggerates a 2% difference to look threefold', 'Correct: start bars at zero, or use points.'],
        ['Nothing: the numbers are labelled', 'Readers judge bar length first.'],
        ['The means must be wrong', 'The means can be right and the picture misleading.'],
        ['Bars should never be used for means', 'They can be, with a zero baseline.'],
      ], 'Bars start at zero.', 'Honest axes', 3),
    ],
  },
];

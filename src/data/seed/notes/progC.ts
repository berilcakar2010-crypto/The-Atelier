import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Programming Fundamentals Units 5–6: files and errors; objects and modules.
 * Every code block is executed (in a scratch folder) by
 * docs/verification/programming_fundamentals_check.py.
 */
export const progC: NoteSpec[] = [
  /* ---------------- Unit 5: Files and Errors ---------------- */
  {
    id: 'prog-u5-5-1',
    title: 'Reading and Writing Files',
    core: r`Programs keep data between runs by writing **files**. A text file is a sequence of characters stored as bytes in an **encoding**; use UTF-8 unless you have a reason not to.

**Open files with a \`with\` block.** It closes the file automatically, even if an error occurs:

${py`
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("first line\n")
    f.write("second line\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.rstrip("\n"))
# Output:
# first line
# second line
`}

**Modes.**
- \`"r"\` read (the default). The file must exist.
- \`"w"\` write: creates the file, or **empties** it if it exists.
- \`"a"\` append: adds to the end.
- \`"x"\` create: fails if the file already exists, which protects existing data.
- Add \`"b"\` for binary data (images, compressed files).

**Reading.**
- \`for line in f:\` reads one line at a time, so even huge files use little memory.
- \`f.read()\` reads everything into one string; \`f.readlines()\` into a list of lines.
- Each line keeps its newline character; strip it with \`line.rstrip("\n")\` or \`line.strip()\`.

**Writing.** \`f.write(s)\` writes a string and does **not** add a newline. \`print(x, file=f)\` writes x and a newline.

**Paths.** \`pathlib.Path\` handles file paths portably across Windows, macOS and Linux:

${py`
from pathlib import Path
folder = Path("results")
folder.mkdir(exist_ok=True)
out = folder / "summary.txt"
out.write_text("n = 3\n", encoding="utf-8")
print(out.exists(), out.name, out.suffix)
# Output:
# True summary.txt .txt
`}

**Relative paths** are resolved from the **current working directory**, which is where the program was started, not necessarily where the script lives. Many “file not found” errors come from this.

**Structured data.** For nested data (dictionaries and lists), the \`json\` module writes and reads a standard text format: \`json.dump(data, f)\` and \`data = json.load(f)\`.`,
    terms: [
      ['File mode', 'How a file is opened: r read, w write (truncate), a append, x exclusive create, b binary.'],
      ['Context manager', 'An object used in a with block that sets something up and always cleans up; open closes the file.'],
      ['Encoding', 'The rule that turns characters into bytes; UTF-8 is the standard.'],
      ['Working directory', 'The folder from which relative paths are resolved.'],
    ],
    math: [
      [r`\text{"w"}: \text{size} \to 0 \text{ on open}`, 'Write mode empties an existing file immediately.'],
      [r`\text{lines} = \text{number of } \backslash n \text{ (if the file ends with one)}`, 'Counting lines in a text file.'],
    ],
    example: {
      title: 'Appending a lab log',
      q: 'Each run of an experiment script should add one line “run N: value” to log.txt without destroying earlier lines. Which mode, and what happens after three runs?',
      a: r`Open with \`"a"\`. Each run appends one line, so after three runs the file has three lines. With \`"w"\` it would only ever contain the last run, because write mode empties the file when it opens it.`,
    },
    pitfall: ['Opening a file with "w" just to check it is harmless.', 'Write mode empties the file the moment it is opened, before you write anything. Use "r" to read, "a" to add, and "x" to create a file only if it does not already exist.'],
    extension: ['Why with?', 'Without with, an exception between open and close leaves the file open, and buffered data may never reach the disk. The with statement calls the file’s __exit__ method on every path out of the block. The same pattern manages locks, database connections and temporary directories (Python Tutorial 8.8, “Predefined Clean-up Actions”).'],
    checks: [
      { p: `What does this print?

${py`
with open("data.txt", "w", encoding="utf-8") as f:
    for k in range(1, 6):
        f.write(f"{k * k}\n")

with open("data.txt", encoding="utf-8") as f:
    total = sum(int(line) for line in f)
print(total)
`}`, hint: '1 + 4 + 9 + 16 + 25.', num: 55, tol: 0, why: 'The file holds the first five squares.' },
      { p: `What does this print?

${py`
for run in range(3):
    with open("log.txt", "a", encoding="utf-8") as f:
        f.write(f"run {run}\n")
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("reset\n")
with open("log.txt", encoding="utf-8") as f:
    print(len(f.readlines()))
`}`, hint: 'What does "w" do to the three lines?', num: 1, tol: 0, why: 'Write mode emptied the file before writing "reset".' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
with open("words.txt", "w", encoding="utf-8") as f:
    print("alpha beta", file=f)
    print("gamma", file=f)
    f.write("delta epsilon zeta")

with open("words.txt", encoding="utf-8") as f:
    text = f.read()
print(len(text.split()) * 10 + len(text.splitlines()))
`}`, 63, 0, 'Six words on three lines: print adds newlines, write does not.', 'Writing text'),
      nq('application', `What does this print?

${py`
import json
data = {"samples": [{"id": 1, "ok": True}, {"id": 2, "ok": False}], "unit": "mM"}
with open("data.json", "w", encoding="utf-8") as f:
    json.dump(data, f)
with open("data.json", encoding="utf-8") as f:
    back = json.load(f)
print(int(back == data) + len(back["samples"]))
`}`, 3, 0, 'JSON round-trips these types exactly (1), and there are 2 samples.', 'JSON'),
      nq('application', `What does this print?

${py`
from pathlib import Path
for name in ["a.csv", "b.csv", "c.txt"]:
    Path(name).write_text("x\n", encoding="utf-8")
print(len(sorted(Path(".").glob("*.csv"))))
`}`, 2, 0, 'Two files match *.csv.', 'Paths and wildcards'),
      mc('concept', 'What does `with open(path) as f:` guarantee?', [
        ['The file is closed when the block ends, whether normally or because of an exception', 'Correct.'],
        ['The file exists', 'open still raises FileNotFoundError.'],
        ['The file is read completely', 'Nothing is read until you ask.'],
        ['The file is locked against other programs', 'Not guaranteed.'],
      ], 'with means clean-up always happens.', 'Context managers'),
      mc('transfer', 'Your script works when run from its own folder but says FileNotFoundError when a colleague runs it from their home folder. What is the most robust fix?', [
        ['Build paths from the script’s location, e.g. Path(__file__).parent / "data.csv"', 'Correct: independent of the working directory.'],
        ['Tell everyone to run it from one folder', 'Fragile.'],
        ['Hard-code your own absolute path', 'Breaks on every other machine.'],
        ['Catch the error and ignore it', 'The data would still be missing.'],
      ], 'Relative paths depend on where the program starts.', 'Working directory'),
      mc('interpretation', 'A results file contains only the last of 50 experiments although the code “writes each result”. The write is inside the loop, opened with "w". What happened?', [
        ['Each pass reopened the file in write mode and emptied it, so only the last write survived', 'Correct: open once outside the loop, or use "a".'],
        ['The disk was full', 'Then an error would appear.'],
        ['write only works once per file', 'It works any number of times.'],
        ['The loop ran only once', 'The last result is the 50th.'],
      ], 'Write mode truncates on every open.', 'File modes', 3),
    ],
  },
  {
    id: 'prog-u5-5-2',
    title: 'CSV Data',
    core: r`**CSV** (comma-separated values) is the most common format for tables of data: one record per line, fields separated by commas, usually a header row first.

${py`
with open("plants.csv", "w", encoding="utf-8") as f:
    f.write("species,height_cm,site\n")
    f.write("oak,410,north\n")
    f.write("fern,35,south\n")
    f.write("birch,290,north\n")
`}

**Do not split on commas by hand.** A field may itself contain a comma inside quotes (\`"Smith, J."\`), and \`line.split(",")\` would break it. The \`csv\` module handles quoting, escaped quotes and different separators correctly.

**Reading rows as dictionaries** with \`csv.DictReader\` makes code readable, because each field is accessed by its column name:

${py`
import csv
with open("plants.csv", "w", encoding="utf-8") as f:
    f.write("species,height_cm,site\noak,410,north\nfern,35,south\nbirch,290,north\n")

with open("plants.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

north = [float(r["height_cm"]) for r in rows if r["site"] == "north"]
print(len(rows), sum(north) / len(north))
# Output:
# 3 350.0
`}

**Everything is a string.** The csv module does not guess types: \`"410"\` must be converted with \`int\` or \`float\`. Empty cells are empty strings; decide explicitly what they mean (missing value, zero, error).

**Writing** uses \`csv.writer\` (lists) or \`csv.DictWriter\` (dictionaries). Open the file with \`newline=""\`, as the csv documentation requires, so that line endings are not doubled on Windows.

**Other separators.** European spreadsheets often use semicolons, because the comma is the decimal mark: \`csv.reader(f, delimiter=";")\`. Tab-separated files use \`delimiter="\t"\`.

**Tidy data.** Analyses are easiest when each **row is one observation**, each **column is one variable**, and each table holds one kind of observation. A table with one column per year (“2021, 2022, 2023”) is wide; reshaping it into rows of (site, year, value) makes grouping and plotting straightforward.

**Beyond csv.** For large tables and real analysis, the pandas library (\`pandas.read_csv\`) adds typed columns, missing-value handling and grouping. The csv module is still worth knowing: it has no dependencies and shows exactly what is happening.`,
    terms: [
      ['CSV', 'A plain-text table: one record per line, fields separated by commas (or another delimiter).'],
      ['Header row', 'The first line of a CSV file, naming the columns.'],
      ['DictReader', 'A csv reader that returns each row as a dictionary keyed by the header names.'],
      ['Tidy data', 'One observation per row, one variable per column, one kind of observation per table.'],
    ],
    math: [
      [r`\bar h_{\text{north}} = \frac{1}{n_{\text{north}}}\sum_{i:\,\text{site}_i=\text{north}} h_i`, 'A group mean, the example computation.'],
      [r`\text{cells} = \text{rows} \times \text{columns}`, 'The size of a rectangular table.'],
    ],
    example: {
      title: 'Why not split on commas',
      q: 'A row reads `"Curie, Marie",1867,Warsaw`. What do `line.split(",")` and `csv.reader` give?',
      a: r`\`split\` gives four pieces: \`'"Curie'\`, \`' Marie"'\`, \`'1867'\`, \`'Warsaw'\`, which shifts every later column. \`csv.reader\` respects the quotes and gives three fields: \`Curie, Marie\`, \`1867\`, \`Warsaw\`.`,
    },
    pitfall: ['Numbers read from a CSV file are numbers.', 'The csv module returns strings. "410" + "35" is "41035". Convert with int() or float(), and decide how to treat empty cells.'],
    extension: ['Tidy data', 'Hadley Wickham’s 2014 paper “Tidy Data” (Journal of Statistical Software) set out the one-observation-per-row rule that most data tools now assume. Broman and Woo’s “Data Organization in Spreadsheets” (2018) gives practical rules for recording data so that programs can read it.'],
    checks: [
      { p: `What does this print?

${py`
import csv, io
text = 'name,born,city\n"Curie, Marie",1867,Warsaw\nTuring,1912,London\n'
rows = list(csv.reader(io.StringIO(text)))
print(len(rows[1]) * 10 + len(text.splitlines()[1].split(",")))
`}`, hint: 'The csv reader respects quotes; split does not.', num: 34, tol: 0, why: 'csv finds 3 fields; split finds 4.' },
      { p: `What does this print?

${py`
import csv, io
text = "site;year;count\nA;2021;12\nA;2022;15\nB;2021;7\n"
rows = list(csv.DictReader(io.StringIO(text), delimiter=";"))
print(sum(int(r["count"]) for r in rows if r["site"] == "A"))
`}`, hint: 'Semicolon-separated; convert counts to int.', num: 27, tol: 0, why: '12 + 15 = 27.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import csv
with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["student", "score"])
    w.writerows([["Ada", 91], ["Alan", 78], ["Grace", 85]])

with open("scores.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
print(max(int(r["score"]) for r in rows) - min(int(r["score"]) for r in rows))
`}`, 13, 0, '91 − 78 = 13.', 'Writing and reading CSV'),
      nq('application', `What does this print?

${py`
import csv, io
text = "id,mass\n1,2.5\n2,\n3,4.0\n4,\n"
rows = list(csv.DictReader(io.StringIO(text)))
masses = [float(r["mass"]) for r in rows if r["mass"] != ""]
print(len(rows) - len(masses) + sum(masses))
`}`, 8.5, 0, '2 missing values; the present masses sum to 6.5.', 'Missing values'),
      nq('application', `What does this print?

${py`
wide = {"north": [3, 5, 4], "south": [6, 2, 7]}
years = [2021, 2022, 2023]
tidy = [(site, y, v) for site, vals in wide.items() for y, v in zip(years, vals)]
print(len(tidy) * 10 + sum(v for s, y, v in tidy if y == 2023) // 11)
`}`, 61, 0, '2 sites × 3 years = 6 rows; the 2023 values sum to 11, and 11 // 11 = 1.', 'Tidy data'),
      mc('concept', 'Why should CSV files be opened with `newline=""` when using the csv module?', [
        ['So the csv module, not the file layer, handles line endings, avoiding doubled blank lines on Windows and errors with newlines inside quoted fields', 'Correct.'],
        ['It removes all newlines from the data', 'It changes how they are translated.'],
        ['It is required for UTF-8', 'Encoding is separate.'],
        ['It speeds up reading', 'Not the purpose.'],
      ], 'Let csv see the raw line endings.', 'Writing CSV'),
      mc('transfer', 'A spreadsheet stores one column per patient visit (visit1, visit2, …). You want the mean value per visit number across patients. What is the best first step?', [
        ['Reshape to tidy rows of (patient, visit, value), then group by visit', 'Correct.'],
        ['Add another column for each new visit', 'Makes it wider.'],
        ['Split each line on commas by hand', 'Fragile and unrelated to the shape.'],
        ['Delete patients with missing visits', 'Loses data without need.'],
      ], 'Tidy tables make grouping easy.', 'Tidy data'),
      mc('interpretation', 'After loading a CSV, the “total” of a mass column prints as "2.54.03.1". What does this tell you?', [
        ['The values were concatenated as strings; they must be converted to float before summing', 'Correct.'],
        ['The file is corrupted', 'The values are fine; they were never converted.'],
        ['Python cannot add decimals', 'It adds floats.'],
        ['The delimiter is wrong', 'The fields were split correctly.'],
      ], 'csv gives strings.', 'Types in CSV', 3),
    ],
  },
  {
    id: 'prog-u5-5-3',
    title: 'Exceptions and Error Messages',
    core: r`When Python cannot carry out an operation it **raises an exception**. Unless something handles it, the program stops and prints a **traceback**.

**Reading a traceback.** Read from the **bottom**:
- the last line names the exception type and gives a message, such as \`ZeroDivisionError: division by zero\`;
- the lines above show the chain of calls, ending at the line where the error happened (the most recent call is last).

**Common exceptions.**
- \`SyntaxError\`: the code is not valid Python (found before anything runs).
- \`NameError\`: a name is not defined (often a typo).
- \`TypeError\`: an operation on the wrong type, such as \`"3" + 4\`.
- \`ValueError\`: the right type but a bad value, such as \`int("abc")\`.
- \`IndexError\` and \`KeyError\`: a missing position or key.
- \`FileNotFoundError\`, \`ZeroDivisionError\`, \`AttributeError\`.

**Handling exceptions** with \`try\` and \`except\`:

${py`
def parse(text):
    try:
        return float(text)
    except ValueError:
        return None

print([parse(s) for s in ["3.5", "n/a", "-2"]])
# Output:
# [3.5, None, -2.0]
`}

**Full form.** \`try\` / \`except\` (one or more) / \`else\` (runs if no exception) / \`finally\` (always runs, for clean-up).

**Catch narrowly.** Name the exception you expect and keep the \`try\` block small. A bare \`except:\` also catches typos (\`NameError\`), Ctrl-C and bugs you need to see. Swallowing errors silently turns crashes into wrong answers.

**Raising exceptions** signals that a function cannot do its job. Fail early, with a message that says what was wrong:

${py`
# raises ValueError
def concentration(moles, litres):
    if litres <= 0:
        raise ValueError(f"volume must be positive, got {litres}")
    return moles / litres

concentration(0.5, 0)
`}

**EAFP and LBYL.** Python style often prefers “easier to ask forgiveness than permission” (try the operation, handle the failure) over “look before you leap” (check every condition first), especially for files, where the situation can change between the check and the use.

**Custom exceptions** subclass \`Exception\`: \`class CalibrationError(Exception): pass\`, so callers can catch exactly your error.`,
    terms: [
      ['Exception', 'An object signalling that an operation failed; it stops the program unless handled.'],
      ['Traceback', 'The report of the calls active when an exception was raised; read it from the bottom.'],
      ['try/except', 'A statement that runs code and handles named exceptions if they occur.'],
      ['raise', 'A statement that signals an exception deliberately.'],
    ],
    math: [
      [r`\texttt{try} \to (\texttt{except} \mid \texttt{else}) \to \texttt{finally}`, 'The order in which the parts of a try statement run.'],
      [r`c = n/V,\ V>0`, 'A precondition that the function checks and enforces with raise.'],
    ],
    example: {
      title: 'Reading a traceback',
      q: 'A traceback ends with `File "analysis.py", line 42, in mean` followed by `ZeroDivisionError: division by zero`. Where do you look, and what is the likely cause?',
      a: r`Line 42 of analysis.py, inside the function mean. A division by zero in a mean almost always means the input list was empty, so len(data) was 0. Next, look one frame up the traceback to see which caller passed an empty list.`,
    },
    pitfall: ['`except:` with no type makes a program robust.', 'It hides every failure, including typos and Ctrl-C, and lets the program carry on with wrong data. Catch only the exceptions you know how to handle.'],
    extension: ['Errors as part of the interface', 'An exception is part of what a function promises: “raises ValueError if the volume is not positive”. The Python Tutorial’s chapter 8 covers chaining (raise … from …), user-defined exceptions and, since 3.11, grouping several unrelated exceptions and adding notes to them.'],
    checks: [
      { p: `What does this print?

${py`
values = ["4", "x", "2.5", "", "1e2"]
good = 0
for v in values:
    try:
        float(v)
        good += 1
    except ValueError:
        pass
print(good)
`}`, hint: 'float accepts scientific notation.', num: 3, tol: 0, why: '"4", "2.5" and "1e2" convert; "x" and "" do not.' },
      { p: `What does this print?

${py`
log = []
def f(x):
    try:
        log.append("try")
        return 10 / x
    except ZeroDivisionError:
        log.append("except")
        return 0
    finally:
        log.append("finally")

f(2)
f(0)
print(len(log))
`}`, hint: 'finally runs even after return.', num: 5, tol: 0, why: 'f(2): try, finally. f(0): try, except, finally.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
def safe_mean(xs):
    try:
        return sum(xs) / len(xs)
    except ZeroDivisionError:
        return float("nan")
    except TypeError:
        return -1

r = [safe_mean([2, 4]), safe_mean([]), safe_mean([1, "a"])]
print(r[0] + r[2] + int(r[1] != r[1]))
`}`, 3, 0, 'The mean of [2, 4] is 3; [1, "a"] gives −1; NaN is not equal to itself, which adds 1: 3 − 1 + 1 = 3.', 'Handling several exceptions'),
      nq('application', `What does this print?

${py`
d = {"a": 1}
caught = []
for action in [lambda: d["b"], lambda: [1, 2][5], lambda: int("7"), lambda: "x" + 1]:
    try:
        action()
    except (KeyError, IndexError) as e:
        caught.append(type(e).__name__)
    except TypeError:
        caught.append("TypeError")
print(len(caught))
`}`, 3, 0, 'KeyError, IndexError and TypeError are caught; int("7") succeeds.', 'Exception types'),
      nq('application', `What does this print?

${py`
def check_volume(v):
    if v <= 0:
        raise ValueError("volume must be positive")
    return v

ok = 0
for v in [1.0, 0, -2, 0.5]:
    try:
        check_volume(v)
        ok += 1
    except ValueError as e:
        msg = str(e)
print(ok * 100 + len(msg.split()))
`}`, 204, 0, '2 valid volumes; the message has 4 words.', 'Raising exceptions'),
      mc('concept', 'Where in a traceback is the type of the error?', [
        ['On the last line, with its message', 'Correct; the frames above show how the program got there.'],
        ['On the first line', 'The first line says “Traceback (most recent call last)”.'],
        ['In the middle', 'The frames are in the middle.'],
        ['It is not shown', 'It always is.'],
      ], 'Read tracebacks from the bottom up.', 'Tracebacks'),
      mc('transfer', 'A data pipeline reads 10,000 files; a few are corrupted. What is the best handling?', [
        ['Catch the specific parsing error per file, record which file failed and why, and continue; report the failures at the end', 'Correct.'],
        ['Wrap the whole program in except: pass', 'Failures vanish without trace.'],
        ['Let the first bad file stop everything with no record', 'Possible, but wastes the good files.'],
        ['Delete files that raise errors', 'Destroys evidence.'],
      ], 'Handle what you expect, record it, and never hide it.', 'Robust handling'),
      mc('interpretation', 'A function returns 0 for every input after someone wrapped its body in `try: ... except: return 0`. Tests pass, but results are nonsense. What is going on?', [
        ['A bug (perhaps a typo raising NameError) is being caught and hidden, so every call falls through to return 0', 'Correct: remove the bare except and read the traceback.'],
        ['The inputs are all zero', 'Unlikely for every input.'],
        ['Python returns 0 by default', 'It returns None.'],
        ['try blocks slow functions down', 'Speed is not the issue.'],
      ], 'Bare excepts turn crashes into silent wrong answers.', 'Catching narrowly', 3),
    ],
  },
  {
    id: 'prog-u5-5-4',
    title: 'Debugging Strategies',
    core: r`**Debugging** is finding out why a program does something other than what you expect. It is a skill with a method, not a matter of luck.

**1. Reproduce.** Find the smallest input and the exact steps that show the bug every time. A bug you cannot reproduce cannot be fixed with confidence.

**2. Read the message.** Start at the bottom of the traceback. Look at the line it names and the values involved.

**3. Form a hypothesis and test it.** “The list is empty at line 42.” Then check: add a \`print\` (with labels: \`print(f"{len(data)=}")\`), use an \`assert\`, or stop in a **debugger** (\`breakpoint()\` starts pdb; most editors have a graphical debugger with breakpoints and variable views).

**4. Narrow it down.** Halve the search space: check the values in the middle of the computation. If they are right, the bug is later; if wrong, earlier. Like the halving search in Unit 1, this finds a bug among 1000 lines in about 10 checks. \`git bisect\` applies the same idea to the history of commits.

**5. Fix the cause, not the symptom.** Adding \`if x < 0: x = 0\` to hide a negative value is not a fix if x should never be negative.

**6. Add a test** that fails on the bug and passes after the fix, so it never returns unnoticed (Unit 7).

**Rubber-duck debugging.** Explaining your code line by line, to a colleague or to a rubber duck, often reveals the gap between what you think it does and what it does.

**Classic bugs to suspect first.**
- **Off-by-one**: \`range(1, n)\` instead of \`range(1, n + 1)\`; \`<\` instead of \`<=\`.
- **Aliasing**: two names for one list.
- **Integer versus float division**, and float comparison with \`==\`.
- **Wrong indentation**: a statement inside a loop that should be after it, or the reverse.
- **Stale state** in a notebook.
- **Shadowed names** such as \`list\` or \`sum\`.

${py`
# Off by one: the mean of 1..n should be (n + 1) / 2.
def mean_to(n):
    total = 0
    for k in range(1, n):      # bug: stops at n - 1
        total += k
    return total / n

print(mean_to(10), (10 + 1) / 2)
# Output:
# 4.5 5.5
`}

Comparing the output with a known answer, here $(n+1)/2$, is what exposes the bug.`,
    terms: [
      ['Debugging', 'Finding and removing the cause of a program’s unexpected behaviour.'],
      ['Minimal reproducible example', 'The smallest input and code that still show the bug.'],
      ['Breakpoint', 'A place where a debugger pauses the program so you can inspect values.'],
      ['Off-by-one error', 'A loop or index that goes one step too far or not far enough.'],
    ],
    math: [
      [r`\lceil\log_2 L\rceil \text{ checks}`, 'Halving search finds a fault among L lines or commits.'],
      [r`\bar k_{1..n} = \tfrac{n+1}{2}`, 'A known answer that exposes the off-by-one bug.'],
    ],
    example: {
      title: 'Bisecting a pipeline',
      q: 'A 6-step data pipeline gives a wrong final mean. The output of step 3 is correct, and the output of step 5 is wrong. How many more checks are needed, at most, to find the faulty step?',
      a: r`The fault is in step 4 or step 5. Checking the output of step 4 settles it: if it is right, step 5 is faulty; if wrong, step 4. So one more check. In general $\lceil\log_2 k\rceil$ checks suffice for k candidate steps.`,
    },
    pitfall: ['If a print statement makes the bug disappear, the bug is fixed.', 'The bug is hidden, not fixed. Timing-dependent or state-dependent bugs can change when the code changes. Find the cause and add a test.'],
    extension: ['Scientific method for code', 'Debugging is the scientific method in miniature: observe, hypothesise, predict, test. Andreas Zeller’s book Why Programs Fail calls it “scientific debugging”, and suggests keeping a written log of hypotheses so that you do not test the same idea twice.'],
    checks: [
      { p: 'A bug was introduced somewhere in 200 commits. With `git bisect` (halving), at most how many commits must you test?', hint: r`$2^7=128$, $2^8=256$.`, num: 8, tol: 0, why: r`$\lceil\log_2 200\rceil=8$.` },
      { p: `This function should return the sum of 1..n. What does the buggy version print for n = 100?

${py`
def sum_to(n):
    total = 0
    for k in range(1, n):
        total += k
    return total

print(sum_to(100))
`}`, hint: 'It stops at 99.', num: 4950, tol: 0, why: r`$5050-100=4950$: exactly n is missing, the signature of an off-by-one error.` },
    ],
    qs: [
      nq('application', `This code should count the values above the threshold. What does it actually print?

${py`
data = [5, 12, 7, 15, 9, 20]
count = 0
for x in data:
    if x > 10:
        count += 1
        print_count = count
    count = count
print(count)
`}`, 3, 0, '12, 15 and 20: the extra lines are harmless noise, and the count is right. Debugging includes confirming what works.', 'Tracing'),
      nq('application', `A loop is meant to average the list, but one line is indented wrongly. What does it print?

${py`
data = [2, 4, 6, 8]
total = 0
for x in data:
    total += x
    mean = total / len(data)
print(mean)
`}`, 5, 0, r`The division runs on every pass, but its last value uses the full total: 20/4 = 5.0. Here the misplaced line is wasteful, not wrong, which is why bugs from indentation can hide.`, 'Indentation'),
      nq('application', `What does this buggy normalisation print? (It is meant to leave the input unchanged.)

${py`
def normalise(xs):
    m = max(xs)
    for i in range(len(xs)):
        xs[i] = xs[i] / m
    return xs

raw = [2, 4, 8]
scaled = normalise(raw)
print(raw[0] * 8)
`}`, 2, 0, r`The function changed raw in place, so raw[0] is 0.25 and 0.25 × 8 = 2.0, not 16.`, 'Aliasing bugs'),
      mc('concept', 'What is the first step when a bug is reported?', [
        ['Reproduce it reliably with the smallest input you can find', 'Correct.'],
        ['Rewrite the module', 'You don’t yet know where the bug is.'],
        ['Add try/except around everything', 'Hides it.'],
        ['Change random lines until it works', 'You won’t know why it works.'],
      ], 'No reproduction, no reliable fix.', 'Reproducing'),
      mc('transfer', 'A simulation gives a different answer on Tuesday than on Monday, and 40 commits were made in between. What is an efficient strategy?', [
        ['Bisect the commit history: test the middle commit, then keep halving the range (git bisect)', 'Correct: about 6 tests.'],
        ['Read all 40 diffs line by line', 'Possible, but slow.'],
        ['Revert everything', 'Throws away good work.'],
        ['Blame the random seed', 'Check, don’t assume.'],
      ], 'Halving works on history too.', 'Bisection'),
      mc('interpretation', 'After a fix, a function passes the case that failed but now fails two other tests. What does this suggest?', [
        ['The fix treated a symptom or changed behaviour that other cases relied on; revisit the cause', 'Correct.'],
        ['The other tests are wrong', 'Possible, but check the fix first.'],
        ['Tests are unreliable', 'They just did their job.'],
        ['Delete the failing tests', 'That hides the problem.'],
      ], 'Tests protect against fixes that break things.', 'Regression', 3),
    ],
  },

  /* ---------------- Unit 6: Objects and Modules ---------------- */
  {
    id: 'prog-u6-6-1',
    title: 'Classes and Objects',
    core: r`A **class** defines a new type: a bundle of **data** (attributes) and **behaviour** (methods). An **object** (or **instance**) is one value of that type.

${py`
class Sample:
    """A lab sample with an ID and a measured concentration (mM)."""

    def __init__(self, sample_id, conc):
        self.sample_id = sample_id
        self.conc = conc

    def dilute(self, factor):
        self.conc = self.conc / factor

s = Sample("S1", 50.0)
s.dilute(10)
print(s.sample_id, s.conc)
# Output:
# S1 5.0
`}

**The pieces.**
- \`class Sample:\` creates the class. Class names use **CapWords** (PEP 8).
- \`__init__\` is the **initialiser**. It runs when you call \`Sample(...)\` and sets up the new object’s attributes.
- \`self\` is the object being worked on. Python passes it automatically: \`s.dilute(10)\` is \`Sample.dilute(s, 10)\`.
- **Attributes** are accessed with a dot: \`s.conc\`.

**Each instance has its own attributes.** Two samples made from the same class have separate \`conc\` values. Calling a method on one does not affect the other.

**Why classes?**
- They keep data and the operations that belong to it together.
- They let you create many similar objects (thousands of particles, cells or accounts).
- They give a clear interface: callers use methods without touching the internals.

**Objects are everywhere in Python.** Strings, lists and files are instances of built-in classes, which is why you write \`s.upper()\` and \`lst.append(x)\`.

**Identity and equality.** Two different \`Sample("S1", 5.0)\` objects are not \`==\` by default: without a custom \`__eq__\` method, equality means identity. **Dataclasses** generate \`__init__\`, \`__eq__\` and a readable printout from field declarations:

${py`
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

print(Point(1, 2) == Point(1, 2), Point(1, 2))
# Output:
# True Point(x=1, y=2)
`}`,
    terms: [
      ['Class', 'A user-defined type that bundles attributes and methods.'],
      ['Instance', 'One object created from a class.'],
      ['__init__', 'The initialiser method that sets up a new instance’s attributes.'],
      ['self', 'The conventional name of the first parameter of a method: the instance itself.'],
    ],
    math: [
      [r`\texttt{obj.m(a)} \equiv \texttt{Class.m(obj, a)}`, 'How a method call passes self.'],
      [r`c' = c / f`, 'The state change made by dilute.'],
    ],
    example: {
      title: 'A bank account',
      q: 'Design an Account class with an owner, a balance starting at 0, and deposit and withdraw methods. What should withdraw do if the balance is too low?',
      a: r`\`__init__(self, owner)\` sets \`self.owner\` and \`self.balance = 0\`. \`deposit(self, amount)\` adds. \`withdraw(self, amount)\` should **raise a ValueError** if amount > balance, rather than silently allow a negative balance or print a message. The class then guarantees its own rule: the balance never goes below zero.`,
    },
    pitfall: ['`self` is a keyword that must be passed in calls.', 'self is just the first parameter’s conventional name. You do not pass it: s.dilute(10) supplies s automatically. Forgetting self in the definition gives “takes 1 positional argument but 2 were given”.'],
    extension: ['Object-oriented design', 'Classes came to prominence with Simula (1967) and Smalltalk. Think Python spends three chapters on them (“Classes and Functions”, “Classes and Methods”, “Classes and Objects”) and a fourth on inheritance. A common rule of thumb: start with functions and plain data, and introduce a class when several functions keep passing the same group of values around.'],
    checks: [
      { p: `What does this print?

${py`
class Counter:
    def __init__(self):
        self.n = 0
    def tick(self, by=1):
        self.n += by

a = Counter()
b = Counter()
a.tick()
a.tick(5)
b.tick()
print(a.n * 10 + b.n)
`}`, hint: 'Each instance has its own n.', num: 61, tol: 0, why: 'a.n is 6, b.n is 1.' },
      { p: `What does this print?

${py`
class Sample:
    def __init__(self, conc):
        self.conc = conc

s1 = Sample(5.0)
s2 = Sample(5.0)
s3 = s1
print(int(s1 == s2) * 10 + int(s1 == s3))
`}`, hint: 'Without __eq__, == compares identity.', num: 1, tol: 0, why: 's1 == s2 is False (different objects); s1 == s3 is True (same object).' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0
    def deposit(self, amount):
        self.balance += amount
    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("insufficient funds")
        self.balance -= amount

acc = Account("Ada")
acc.deposit(100)
acc.withdraw(30)
try:
    acc.withdraw(500)
except ValueError:
    acc.deposit(1)
print(acc.balance)
`}`, 71, 0, '100 − 30 = 70; the failed withdrawal leaves 70, then 1 is deposited.', 'Methods and state'),
      nq('application', `What does this print?

${py`
from dataclasses import dataclass

@dataclass
class Cell:
    kind: str
    diameter_um: float = 10.0

cells = [Cell("neuron", 20.0), Cell("RBC", 7.5), Cell("generic")]
print(sum(c.diameter_um for c in cells) + int(Cell("x") == Cell("x")))
`}`, 38.5, 0, '20 + 7.5 + 10 = 37.5, and dataclass instances with equal fields compare equal (+1).', 'Dataclasses'),
      nq('application', `What does this print?

${py`
class Particle:
    def __init__(self, x, v):
        self.x = x
        self.v = v
    def step(self, dt):
        self.x += self.v * dt

ps = [Particle(0, 1), Particle(10, -2), Particle(5, 0)]
for _ in range(3):
    for p in ps:
        p.step(0.5)
print(sum(p.x for p in ps))
`}`, 13.5, 0, r`Three steps of 0.5 move each particle by 1.5v: 1.5 + 7 + 5 = 13.5.`, 'Many objects'),
      mc('concept', 'What does `__init__` do?', [
        ['It runs when an instance is created and sets up its attributes', 'Correct.'],
        ['It creates the class', 'The class statement does that.'],
        ['It deletes the object', 'That is not its job.'],
        ['It must be called by hand after creating an object', 'Python calls it automatically.'],
      ], 'Class(...) calls __init__.', 'Initialisers'),
      mc('transfer', 'A simulation passes the same six values (position, velocity, mass, charge, radius, colour) to a dozen functions. What change would help most?', [
        ['Bundle them in a class (or dataclass) and give the functions that act on one particle as methods', 'Correct.'],
        ['Make all six global', 'Hidden coupling.'],
        ['Add a seventh parameter', 'More of the same.'],
        ['Combine them into one string', 'Loses structure and types.'],
      ], 'Data that travel together belong together.', 'When to use classes'),
      mc('interpretation', 'Calling `s.dilute(10)` raises “TypeError: dilute() takes 1 positional argument but 2 were given”. What does it reveal?', [
        ['The method was defined without self, so Python’s automatic first argument and the 10 are one too many', 'Correct.'],
        ['dilute cannot take numbers', 'It can.'],
        ['The object was not created', 'Then the error would differ.'],
        ['Methods take only one argument', 'They take any number.'],
      ], 'Methods need self as their first parameter.', 'self', 3),
    ],
  },
  {
    id: 'prog-u6-6-2',
    title: 'Methods and Attributes',
    core: r`**Methods** are functions defined inside a class. **Attributes** hold an object’s data. Together they form the object’s **interface**.

**Instance and class attributes.** An attribute set on \`self\` belongs to one instance. An attribute assigned in the class body is shared by all instances:

${py`
class Dog:
    species = "Canis familiaris"     # class attribute, shared
    def __init__(self, name):
        self.name = name             # instance attribute

a, b = Dog("Rex"), Dog("Fido")
print(a.species == b.species, a.name, b.name)
# Output:
# True Rex Fido
`}

Never use a mutable class attribute (such as \`tricks = []\`) for per-instance data: every instance would share one list.

**Special methods** (“dunder” methods, with double underscores) let objects work with Python’s syntax:
- \`__str__\` and \`__repr__\`: how \`print(obj)\` and the REPL show it;
- \`__eq__\`: \`==\`; \`__lt__\`: \`<\` (and so sorting);
- \`__add__\`: \`+\`; \`__len__\`: \`len(obj)\`; \`__iter__\`: \`for x in obj\`.

${py`
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)
    def __abs__(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v = Vector(1, 2) + Vector(2, 2)
print(v, abs(v))
# Output:
# Vector(3, 4) 5.0
`}

**Encapsulation.** Python does not enforce privacy. By convention a leading underscore (\`self._cache\`) marks an attribute as internal: use it at your own risk. **Properties** (\`@property\`) let a method look like an attribute, so you can compute a value or check assignments without changing the interface.

**Inheritance.** A class can extend another: \`class Neuron(Cell):\`. It inherits the parent’s methods and can **override** some of them; \`super().__init__(...)\` calls the parent’s version. Use inheritance for true “is a” relationships; when one object merely **uses** another, store it as an attribute instead (**composition**).`,
    terms: [
      ['Method', 'A function defined in a class and called on its instances.'],
      ['Class attribute', 'An attribute defined in the class body and shared by all instances.'],
      ['Special (dunder) method', 'A method such as __add__ or __repr__ that Python calls for built-in syntax.'],
      ['Inheritance', 'Defining a class as an extension of another, reusing and overriding its methods.'],
    ],
    math: [
      [r`\mathbf u+\mathbf v=(u_x+v_x,\ u_y+v_y),\quad |\mathbf v|=\sqrt{v_x^2+v_y^2}`, 'What __add__ and __abs__ implement for Vector.'],
      [r`\texttt{a + b} \equiv \texttt{a.\_\_add\_\_(b)}`, 'Operators call special methods.'],
    ],
    example: {
      title: 'Sorting custom objects',
      q: 'You have a list of Sample objects and want sorted(samples) to order them by concentration. What must the class provide?',
      a: r`A \`__lt__(self, other)\` method returning \`self.conc < other.conc\`. sorted uses < to compare. Alternatively, leave the class alone and write \`sorted(samples, key=lambda s: s.conc)\`, which is often clearer when there are several sensible orders.`,
    },
    pitfall: ['A list assigned in the class body gives each instance its own list.', 'Class attributes are shared. `class Dog: tricks = []` makes every dog share one list of tricks. Create per-instance lists in __init__.'],
    extension: ['The data model', 'The Python Language Reference’s “Data model” chapter lists every special method. Implementing a few of them (__len__, __getitem__, __iter__) makes your class work with for loops, len, slicing and many standard functions, which is why Python is called duck-typed: if it behaves like a sequence, it is used like one.'],
    checks: [
      { p: `What does this print?

${py`
class Dog:
    tricks = []
    def __init__(self, name):
        self.name = name
    def learn(self, trick):
        self.tricks.append(trick)

a, b = Dog("Rex"), Dog("Fido")
a.learn("sit")
b.learn("roll")
print(len(a.tricks))
`}`, hint: 'Where does tricks live?', num: 2, tol: 0, why: 'tricks is a class attribute, shared by both dogs.' },
      { p: `What does this print?

${py`
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, o):
        return Vector(self.x + o.x, self.y + o.y)
    def __abs__(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

print(abs(Vector(5, 0) + Vector(1, 8)))
`}`, hint: '(6, 8).', num: 10, tol: 0, why: r`$\sqrt{36+64}=10$.` },
    ],
    qs: [
      nq('application', `What does this print?

${py`
class Cell:
    def __init__(self, diameter):
        self.diameter = diameter
    def describe(self):
        return 1

class Neuron(Cell):
    def __init__(self, diameter, axon_mm):
        super().__init__(diameter)
        self.axon_mm = axon_mm
    def describe(self):
        return 2

cells = [Cell(10), Neuron(20, 3), Cell(5)]
print(sum(c.describe() for c in cells) * 100 + sum(c.diameter for c in cells))
`}`, 435, 0, 'describe gives 1 + 2 + 1 = 4 (the Neuron overrides it); diameters sum to 35.', 'Inheritance'),
      nq('application', `What does this print?

${py`
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius
    @property
    def kelvin(self):
        return self.celsius + 273.15

t = Temperature(25)
t.celsius = 30
print(t.kelvin)
`}`, 303.15, 0, 'The property is computed from the current celsius value.', 'Properties'),
      nq('application', `What does this print?

${py`
class Polygon:
    def __init__(self, sides):
        self.sides = sides
    def __len__(self):
        return len(self.sides)
    def __iter__(self):
        return iter(self.sides)

p = Polygon([3, 4, 5])
print(len(p) * 100 + sum(p))
`}`, 312, 0, '__len__ gives 3 and __iter__ lets sum go through the sides: 12.', 'Special methods'),
      mc('concept', 'What does `print(obj)` use to produce its text?', [
        ['obj.__str__(), falling back to __repr__ if __str__ is not defined', 'Correct.'],
        ['obj.__init__', 'That sets up the object.'],
        ['The variable’s name', 'print does not know names.'],
        ['Always the memory address', 'Only the default __repr__ shows that.'],
      ], 'Define __repr__ for useful printouts.', 'Special methods'),
      mc('transfer', 'A Car needs an Engine. Should Car inherit from Engine?', [
        ['No: a car has an engine (composition), so store an Engine as an attribute of Car', 'Correct.'],
        ['Yes: inheritance shares code', 'A car is not a kind of engine.'],
        ['Yes, and Engine should also inherit from Car', 'Circular.'],
        ['Neither; use globals', 'Hidden coupling.'],
      ], '“Is a” → inheritance; “has a” → composition.', 'Design'),
      mc('interpretation', 'Adding a trick to one Dog object makes it appear on every Dog. What is the likely cause?', [
        ['The tricks list is a class attribute shared by all instances instead of being created in __init__', 'Correct.'],
        ['Python copies attributes between instances', 'It does not.'],
        ['All dogs are the same object', 'They are different instances sharing one list.'],
        ['append is broken', 'It works as designed.'],
      ], 'Shared mutable class attributes leak between instances.', 'Class attributes', 3),
    ],
  },
  {
    id: 'prog-u6-6-3',
    title: 'Modules and Packages',
    core: r`A **module** is a file of Python code. Splitting a program into modules keeps each file focused and lets you reuse code across programs.

**Importing.**
- \`import math\` then \`math.sqrt(2)\`: the module’s name keeps the origin of every function clear.
- \`from math import sqrt, pi\`: imports chosen names directly.
- \`import numpy as np\`: an alias, by convention for long names.
- Avoid \`from module import *\`: it fills your namespace with unknown names and can silently shadow your own.

**Your own modules.** Any \`.py\` file is a module. If \`stats_tools.py\` contains \`def mean(xs): ...\`, another file in the same folder can write \`from stats_tools import mean\`:

${py`
with open("stats_tools.py", "w", encoding="utf-8") as f:
    f.write("def mean(xs):\n    return sum(xs) / len(xs)\n")

from stats_tools import mean
print(mean([2, 4, 9]))
# Output:
# 5.0
`}

**Where Python looks.** \`import\` searches the folder of the script being run, then the folders in \`sys.path\` (including installed packages). A file of your own named \`random.py\` or \`math.py\` will **shadow** the standard module of the same name: a classic and confusing bug.

**Running versus importing.** A module’s top-level code runs when it is first imported. To have code run only when the file is executed as a script, guard it:

${py`
# not run
def main():
    print("running analysis")

if __name__ == "__main__":
    main()
`}

When run as a script, \`__name__\` is \`"__main__"\`; when imported, it is the module’s name.

**Packages** are folders of modules, imported with dots: \`from analysis.io import load\`. A package folder usually contains an \`__init__.py\`.

**Installing packages.** Third-party packages come from the Python Package Index with \`pip install numpy\`. Use a **virtual environment** (\`python -m venv .venv\`) per project, so that projects with different version needs do not interfere, and record the versions in a \`requirements.txt\` file.

**A module is imported once.** Later imports reuse the loaded module. If you edit a module during a notebook session, restart the kernel (or use \`importlib.reload\`) to see the change.`,
    terms: [
      ['Module', 'A file of Python code that can be imported.'],
      ['Package', 'A folder of modules imported with dotted names.'],
      ['__name__ == "__main__"', 'The guard that runs code only when a file is executed as a script.'],
      ['Virtual environment', 'An isolated set of installed packages for one project.'],
    ],
    math: [
      [r`\texttt{import m} \Rightarrow \text{m's top level runs once}`, 'Modules are cached after the first import.'],
      [r`\text{search order: script folder} \to \texttt{sys.path}`, 'Where import looks.'],
    ],
    example: {
      title: 'The shadowing trap',
      q: 'A student saves an experiment as random.py. In it, `import random; random.randint(1, 6)` fails with AttributeError: module "random" has no attribute "randint". Why?',
      a: r`Python finds the student’s own random.py in the script’s folder before the standard library, so \`import random\` imports the file itself, which has no randint. Rename the file (for example dice_experiment.py) and delete any cached random.pyc.`,
    },
    pitfall: ['`from module import *` is a convenient shortcut with no downside.', 'It hides where names come from and can overwrite your own names (or built-ins) without warning. Import explicitly.'],
    extension: ['Reproducible environments', 'A requirements.txt with pinned versions (numpy==2.1.3), or a lock file from a tool such as uv or conda, lets someone else rebuild your environment exactly. The “Good enough practices in scientific computing” paper (Wilson et al., 2017) recommends recording dependencies as one of the basic habits.'],
    checks: [
      { p: `What does this print?

${py`
with open("geometry.py", "w", encoding="utf-8") as f:
    f.write("PI = 3.14159\ndef circle_area(r):\n    return PI * r * r\nprint_count = 0\n")

import geometry
from geometry import circle_area
print(round(circle_area(2) + geometry.PI, 3))
`}`, hint: '4π + π = 5π.', num: 15.708, tol: 0.001, why: r`$5\times3.14159=15.708$.` },
      { p: `How many times does the module’s top-level code run? The module counts its own runs.

${py`
with open("noisy.py", "w", encoding="utf-8") as f:
    f.write("import builtins\nbuiltins.loads = getattr(builtins, 'loads', 0) + 1\n")

import noisy
import noisy
import builtins
print(builtins.loads)
`}`, hint: 'Modules are cached.', num: 1, tol: 0, why: 'The top level runs on the first import only.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
with open("unitconv.py", "w", encoding="utf-8") as f:
    f.write("def c_to_k(c):\n    return c + 273.15\n\nif __name__ == '__main__':\n    print('script mode')\n")

import unitconv
print(unitconv.c_to_k(-273.15) + len(unitconv.__name__))
`}`, 8, 0, 'Absolute zero is 0 K, and __name__ is "unitconv" (8 characters); the guarded print did not run.', '__name__'),
      nq('application', `What does this print?

${py`
import math as m
from math import sqrt
print(m.floor(sqrt(50)) + m.factorial(4))
`}`, 31, 0, r`$\lfloor\sqrt{50}\rfloor=7$ and $4!=24$.`, 'Import forms'),
      nq('application', `What does this print?

${py`
import os
os.makedirs("toolkit", exist_ok=True)
with open("toolkit/__init__.py", "w", encoding="utf-8") as f:
    f.write("")
with open("toolkit/series.py", "w", encoding="utf-8") as f:
    f.write("def triangular(n):\n    return n * (n + 1) // 2\n")

from toolkit.series import triangular
print(triangular(10))
`}`, 55, 0, 'A package folder with a module inside, imported with a dotted name.', 'Packages'),
      mc('concept', 'What is the purpose of `if __name__ == "__main__":`?', [
        ['To run code only when the file is executed as a script, not when it is imported', 'Correct.'],
        ['To speed up the program', 'Speed is unaffected.'],
        ['To make the module private', 'It still can be imported.'],
        ['It is required in every file', 'Optional.'],
      ], 'Script mode versus import mode.', 'Running modules'),
      mc('transfer', 'Two projects need different versions of the same package. What should you do?', [
        ['Give each project its own virtual environment with its own pinned versions', 'Correct.'],
        ['Install both versions globally', 'Only one can be active.'],
        ['Copy the package source into each project by hand', 'Fragile and hard to update.'],
        ['Use the older version for both', 'May break the newer project.'],
      ], 'One environment per project.', 'Environments'),
      mc('interpretation', 'After editing helpers.py, a notebook keeps behaving as if the old version were loaded. What is the explanation?', [
        ['The module was imported earlier in the session and is cached; restart the kernel or reload it', 'Correct.'],
        ['The file did not save', 'Possible, but the cache is the usual cause.'],
        ['Notebooks cannot import files', 'They can.'],
        ['Python reads files only once a day', 'No such rule.'],
      ], 'Imports are cached for the session.', 'Module caching', 3),
    ],
  },
  {
    id: 'prog-u6-6-4',
    title: 'The Standard Library',
    core: r`Python ships with a large **standard library**, so many tasks need no installation at all (“batteries included”). Knowing what exists saves you from rewriting it, often with bugs.

**Mathematics and numbers.**
- \`math\`: \`sqrt\`, \`log\`, \`exp\`, trigonometry, \`isclose\`, \`comb\`, \`factorial\`, constants \`pi\` and \`e\`.
- \`statistics\`: \`mean\`, \`median\`, \`stdev\` (sample, divisor n − 1), \`pstdev\` (population).
- \`random\`: pseudo-random numbers. Set a **seed** with \`random.seed(42)\` to make a run repeatable.
- \`fractions\` and \`decimal\` for exact rational and decimal arithmetic.

${py`
import statistics, math
data = [2, 4, 4, 4, 5, 5, 7, 9]
print(statistics.mean(data), statistics.median(data), statistics.pstdev(data))
print(math.comb(5, 2), math.isclose(0.1 + 0.2, 0.3))
# Output:
# 5 4.5 2.0
# 10 True
`}

**Collections and tools.**
- \`collections\`: \`Counter\`, \`defaultdict\`, \`deque\`, \`namedtuple\`.
- \`itertools\`: combinations, permutations, products and infinite counters.
- \`functools\`: \`lru_cache\`, \`partial\`, \`reduce\`.

**Files, text and the system.**
- \`pathlib\` and \`os\`: paths and folders; \`glob\` for wildcards; \`shutil\` to copy and move.
- \`csv\` and \`json\`: tabular and structured data.
- \`re\`: regular expressions for text patterns.
- \`datetime\`: dates, times and durations.
- \`sys\` and \`argparse\`: command-line arguments.
- \`time\` and \`timeit\`: timing code.
- \`logging\`: messages with levels, instead of scattered prints.

**Pseudo-randomness.** \`random\` uses the Mersenne Twister generator (Matsumoto and Nishimura, 1998). It is excellent for simulations but **predictable**, so never use it for passwords or security tokens: use \`secrets\` instead.

${py`
import random
random.seed(1)
a = [random.randint(1, 6) for _ in range(5)]
random.seed(1)
b = [random.randint(1, 6) for _ in range(5)]
print(a == b)
# Output:
# True
`}

**Finding things.** \`help(module)\` and \`dir(module)\` list what a module offers, and the library reference at docs.python.org describes every module. Before writing a utility, search the standard library first.`,
    terms: [
      ['Standard library', 'The modules distributed with Python itself.'],
      ['Seed', 'The starting value of a pseudo-random generator; the same seed gives the same sequence.'],
      ['Counter / defaultdict', 'Dictionaries specialised for counting and for default values.'],
      ['Regular expression', 'A pattern language for searching and matching text (module re).'],
    ],
    math: [
      [r`s=\sqrt{\tfrac{1}{n-1}\sum(x_i-\bar x)^2},\quad \sigma=\sqrt{\tfrac1n\sum(x_i-\bar x)^2}`, 'statistics.stdev versus pstdev.'],
      [r`\binom{n}{k}=\frac{n!}{k!(n-k)!}`, 'math.comb.'],
    ],
    example: {
      title: 'How many pairs?',
      q: 'A study compares every pair of 12 treatments. How many comparisons is that, and how do you list them?',
      a: r`\`math.comb(12, 2)\` is 66. \`itertools.combinations(treatments, 2)\` yields each pair exactly once, without writing nested loops or worrying about counting (a, b) and (b, a) twice.`,
    },
    pitfall: ['random is fine for generating passwords.', 'Mersenne Twister output can be predicted from enough earlier outputs. Use the secrets module for anything security-related.'],
    extension: ['Timing code fairly', 'timeit runs a statement many times and reports the best, which removes much of the noise from other programs. The Python Tutorial’s “Brief Tour of the Standard Library” (chapter 10) and its second part (chapter 11) show timeit, logging, decimal and more.'],
    checks: [
      { p: `What does this print?

${py`
import statistics
data = [2, 4, 4, 4, 5, 5, 7, 9]
print(round(statistics.stdev(data), 3))
`}`, hint: 'Sample standard deviation: divide by n − 1 = 7.', num: 2.138, tol: 0.001, why: r`The squared deviations sum to 32; $\sqrt{32/7}=2.138$.` },
      { p: `What does this print?

${py`
import itertools
teams = ["A", "B", "C", "D", "E"]
print(len(list(itertools.combinations(teams, 2))) + len(list(itertools.permutations(teams, 2))))
`}`, hint: 'Unordered pairs and ordered pairs.', num: 30, tol: 0, why: '10 combinations and 20 permutations.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from collections import defaultdict
groups = defaultdict(list)
for name, site in [("oak", "N"), ("fern", "S"), ("birch", "N"), ("moss", "N")]:
    groups[site].append(name)
print(len(groups["N"]) * 10 + len(groups))
`}`, 32, 0, 'Three plants at N and two sites.', 'defaultdict'),
      nq('application', `What does this print?

${py`
from datetime import date
start = date(2026, 2, 20)
end = date(2026, 3, 6)
print((end - start).days)
`}`, 14, 0, '2026 is not a leap year: 8 days left in February plus 6 in March.', 'datetime'),
      nq('application', `What does this print?

${py`
import re
text = "Samples S12, S7 and S105 passed; S3 failed."
ids = [int(m) for m in re.findall(r"S(\d+)", text)]
print(sum(ids))
`}`, 127, 0, '12 + 7 + 105 + 3 = 127.', 'Regular expressions'),
      mc('concept', 'Why does setting `random.seed(42)` matter in a simulation?', [
        ['It makes the pseudo-random sequence, and so the results, exactly repeatable', 'Correct.'],
        ['It makes the numbers more random', 'It makes them reproducible.'],
        ['It is required before calling random', 'Without it, a seed is chosen from the system.'],
        ['It encrypts the output', 'No.'],
      ], 'Same seed, same numbers.', 'Seeds'),
      mc('transfer', 'You need to generate a reset token for a web login. Which module?', [
        ['secrets', 'Correct: designed for cryptographic use.'],
        ['random with a fixed seed', 'Predictable: anyone with the seed knows the token.'],
        ['statistics', 'Not a generator.'],
        ['itertools', 'Not random.'],
      ], 'Security needs unpredictability.', 'Choosing modules'),
      mc('interpretation', 'Your standard deviation is 2.000 and a colleague’s, from the same data, is 2.138. Both used the statistics module. What explains it?', [
        ['One used pstdev (population, divide by n) and the other stdev (sample, divide by n − 1)', 'Correct.'],
        ['One of them has a bug in Python', 'Both functions are correct for their definitions.'],
        ['Floating-point error', 'Far too large.'],
        ['The data must differ', 'The formulas differ.'],
      ], 'Know which definition a function uses.', 'Statistics functions', 3),
    ],
  },
];

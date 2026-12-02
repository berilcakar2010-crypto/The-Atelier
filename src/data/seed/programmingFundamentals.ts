import type { CourseSpec } from '../build';

/**
 * Programming Fundamentals (Python): a first programming course, from values
 * and control flow to a small scientific program. Brought to the full
 * standard (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows the official Python Tutorial, Think Python (3rd ed.), PEP 8
 * and the Software Carpentry novice lessons; wording and code are original.
 * Every code example is run by docs/verification/programming_fundamentals_check.py.
 * Verification: docs/verification/programming-fundamentals.md.
 */
export const programmingFundamentals: CourseSpec = {
  subject: {
    id: 'prog',
    name: 'Programming Fundamentals (Python)',
    shortName: 'Programming',
    description: 'Learning to program in Python: values and control flow, functions, data structures, files and errors, objects and modules, testing and style, and a first scientific program.',
    level: 'AP / first-year university',
    category: 'Computing',
    objectives: [
      'Read and predict what short Python programs do, step by step.',
      'Write programs with conditionals, loops and functions.',
      'Choose between strings, lists, tuples, dictionaries and sets.',
      'Read and write files and CSV data, and handle errors deliberately.',
      'Define classes and organise code into modules.',
      'Test code, follow PEP 8 and keep work under version control.',
      'Use NumPy and Matplotlib to simulate a simple model and report the results.',
    ],
    scope: 'Eight units: getting started; control flow; functions; data structures; files and errors; objects and modules; testing and style; a first scientific program.',
    priorKnowledge: 'None beyond school arithmetic. Python 3.10 or later is assumed; everything runs in a terminal or a notebook.',
    targetProficiency: 'A full first programming course, preparing for Scientific Computing, Data Structures and Machine Learning.',
    weeklyHours: 5,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'comp', departmentId: 'comp-prog', courseId: 'programming-fundamentals', levels: ['foundation', 'intermediate', 'undergraduate'] },
    references: [
      { id: 'prog-ref-tutorial', title: 'The Python Tutorial', author: 'Python Software Foundation (docs.python.org)', url: 'https://docs.python.org/3.12/tutorial/index.html', note: 'The official tutorial; topics cite its section numbers and titles.' },
      { id: 'prog-ref-think', title: 'Think Python (3rd ed.)', author: 'A. B. Downey (O’Reilly, 2024; free online edition)', url: 'https://allendowney.github.io/ThinkPython', note: 'Cited by chapter title only.' },
      { id: 'prog-ref-pep8', title: 'PEP 8: Style Guide for Python Code', author: 'G. van Rossum, B. Warsaw and A. Coghlan', url: 'https://peps.python.org/pep-0008/' },
      { id: 'prog-ref-swc', title: 'Software Carpentry: Programming with Python and Version Control with Git', author: 'The Carpentries (CC BY 4.0)', url: 'https://swcarpentry.github.io/python-novice-inflammation/' },
    ],
  },
  courseId: 'prog-c',
  courseTitle: 'Programming Fundamentals (Python)',
  courseSummary: 'Eight units from a first expression to a first scientific program.',
  units: [
    {
      id: 'prog-u1', code: '1', title: 'Getting Started',
      summary: 'What a program is, how Python runs it, and the values, types and names every program uses.',
      rationale: 'Everything later is built from expressions, values and names.',
      objectives: ['Explain what a program and an interpreter are.', 'Run Python in a terminal, a script and a notebook.', 'Evaluate expressions with the right types and precedence.', 'Trace assignments and explain names as references.'],
      terms: ['program', 'interpreter', 'expression', 'type', 'variable', 'assignment'],
      topics: [
        { t: '1.1|What a Program Is', minutes: 45 },
        { t: '1.2|Running Python and Notebooks', minutes: 45 },
        { t: '1.3|Expressions, Values and Types', minutes: 55 },
        { t: '1.4|Variables and Assignment', minutes: 50 },
      ],
    },
    {
      id: 'prog-u2', code: '2', title: 'Control Flow', prereqs: ['prog-u1'],
      summary: 'Booleans, comparisons, branches and loops.',
      rationale: 'Control flow turns a list of statements into a program that decides and repeats.',
      objectives: ['Evaluate Boolean expressions, including short-circuiting.', 'Write if/elif/else chains that cover every case.', 'Write while loops that terminate.', 'Use for loops with range, and count iterations exactly.'],
      terms: ['Boolean', 'comparison', 'conditional', 'loop', 'iteration', 'range'],
      topics: [
        { t: '2.1|Booleans and Comparisons', minutes: 45 },
        { t: '2.2|Conditionals', minutes: 50 },
        { t: '2.3|While Loops', minutes: 55 },
        { t: '2.4|For Loops and range', minutes: 55 },
      ],
    },
    {
      id: 'prog-u3', code: '3', title: 'Functions', prereqs: ['prog-u2'],
      summary: 'Defining functions, passing arguments, returning values, scope and recursion.',
      rationale: 'Functions are how programs are split into parts that can be named, tested and reused.',
      objectives: ['Define and call functions with docstrings.', 'Use positional, keyword and default arguments.', 'Predict which name a statement refers to (LEGB).', 'Write recursive functions with a base case and count their calls.'],
      terms: ['function', 'parameter', 'argument', 'return value', 'scope', 'recursion'],
      topics: [
        { t: '3.1|Defining Functions', minutes: 50 },
        { t: '3.2|Parameters and Return Values', minutes: 55 },
        { t: '3.3|Scope', minutes: 50 },
        { t: '3.4|Recursion', minutes: 60 },
      ],
    },
    {
      id: 'prog-u4', code: '4', title: 'Data Structures', prereqs: ['prog-u3'],
      summary: 'Strings, lists, tuples, dictionaries, sets and comprehensions.',
      rationale: 'Choosing the right container makes programs shorter, clearer and faster.',
      objectives: ['Index, slice and format strings.', 'Use list methods and understand aliasing.', 'Use tuples for fixed records and unpacking.', 'Count and look up with dictionaries and sets.', 'Write and read comprehensions.'],
      terms: ['sequence', 'slice', 'mutable', 'alias', 'dictionary', 'comprehension'],
      topics: [
        { t: '4.1|Strings', minutes: 55 },
        { t: '4.2|Lists', minutes: 55 },
        { t: '4.3|Tuples', minutes: 45 },
        { t: '4.4|Dictionaries and Sets', minutes: 60 },
        { t: '4.5|Comprehensions', minutes: 50 },
      ],
    },
    {
      id: 'prog-u5', code: '5', title: 'Files and Errors', prereqs: ['prog-u4'],
      summary: 'Reading and writing files, CSV data, exceptions and debugging.',
      rationale: 'Real programs read data from files and must fail clearly when something goes wrong.',
      objectives: ['Read and write text files with with-blocks.', 'Parse CSV data with the csv module.', 'Read tracebacks and handle exceptions precisely.', 'Debug systematically: reproduce, isolate, fix, test.'],
      terms: ['file', 'encoding', 'CSV', 'exception', 'traceback', 'debugging'],
      topics: [
        { t: '5.1|Reading and Writing Files', minutes: 50 },
        { t: '5.2|CSV Data', minutes: 50 },
        { t: '5.3|Exceptions and Error Messages', minutes: 55 },
        { t: '5.4|Debugging Strategies', minutes: 50 },
      ],
    },
    {
      id: 'prog-u6', code: '6', title: 'Objects and Modules', prereqs: ['prog-u5'],
      summary: 'Classes, objects, methods, attributes, modules and the standard library.',
      rationale: 'Objects bundle data with behaviour, and modules let programs grow without becoming tangled.',
      objectives: ['Define a class with __init__ and create instances.', 'Write methods, including special methods.', 'Import modules and organise a package.', 'Find and use standard-library modules.'],
      terms: ['class', 'instance', 'method', 'attribute', 'module', 'package'],
      topics: [
        { t: '6.1|Classes and Objects', minutes: 55 },
        { t: '6.2|Methods and Attributes', minutes: 55 },
        { t: '6.3|Modules and Packages', minutes: 45 },
        { t: '6.4|The Standard Library', minutes: 50 },
      ],
    },
    {
      id: 'prog-u7', code: '7', title: 'Testing and Style', prereqs: ['prog-u6'],
      summary: 'Writing tests, assertions, PEP 8 style, documentation and version control with Git.',
      rationale: 'Code that is tested, readable and versioned can be trusted, shared and changed.',
      objectives: ['Write unit tests with pytest, including edge cases.', 'Use assertions to state assumptions.', 'Follow PEP 8 and write docstrings.', 'Record work with Git: add, commit, log, diff and branch.'],
      terms: ['unit test', 'edge case', 'assertion', 'PEP 8', 'docstring', 'commit'],
      topics: [
        { t: '7.1|Writing Tests', minutes: 55 },
        { t: '7.2|Assertions', minutes: 45 },
        { t: '7.3|Code Style and Documentation', minutes: 45 },
        { t: '7.4|Version Control Basics', minutes: 55 },
      ],
    },
    {
      id: 'prog-u8', code: '8', title: 'A First Scientific Program', prereqs: ['prog-u7'],
      summary: 'NumPy arrays, Matplotlib plots, simulating a simple model and writing up the results.',
      rationale: 'The course ends where scientific computing begins: data in arrays, a model in code, and an honest report.',
      objectives: ['Create, index and compute with NumPy arrays.', 'Make labelled plots with Matplotlib.', 'Simulate logistic growth with a time-stepping loop.', 'Write up a computational result reproducibly.'],
      terms: ['array', 'vectorisation', 'broadcasting', 'figure', 'simulation', 'reproducibility'],
      topics: [
        { t: '8.1|NumPy Arrays', minutes: 60 },
        { t: '8.2|Plotting with Matplotlib', minutes: 50 },
        { t: '8.3|Simulating a Simple Model', minutes: 60 },
        { t: '8.4|Writing Up Results', minutes: 45 },
      ],
    },
  ],
};

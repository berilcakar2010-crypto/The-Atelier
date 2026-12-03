#!/usr/bin/env python3
"""Authoring helper: fills in printed outputs by running the code.

While a course is written, a block may end with
    # Output:
    # ?
and a numeric answer whose value is not yet known may be written as 424242.
This script runs each such block (with the same runner as the checkers) and
writes the real printed output, or the last printed number, into the
TypeScript source. It never invents a value: anything it cannot run is
reported and left alone. The course checker then verifies everything.

Run: python3 docs/verification/fill_outputs.py <dump_script.ts> <source.ts>...
"""
import json
import os
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import programming_fundamentals_check as pf  # noqa: E402

SENTINEL = '424242'


def run(code):
    with tempfile.TemporaryDirectory() as wd:
        return pf.run_python(code, wd)


def main():
    dump, files = sys.argv[1], sys.argv[2:]
    specs = json.loads(subprocess.run(['npx', 'vite-node', dump], cwd=pf.ROOT, capture_output=True, text=True, check=True).stdout)
    src = {f: open(f, encoding='utf-8').read() for f in files}

    def texts(spec):
        yield spec.get('core', '')
        ex = spec.get('example') or {}
        yield ex.get('q', '')
        yield ex.get('a', '')
        yield ' '.join(spec.get('pitfall') or [])
        yield ' '.join(spec.get('extension') or [])
        for c in spec.get('checks', []):
            yield c['p']
        for q in spec.get('qs', []):
            yield q['stem']

    n_out = n_num = 0
    for spec in specs:
        for text in texts(spec):
            for lang, code in pf.FENCE.findall(text):
                if lang != 'python' or '# Output:\n# ?' not in code:
                    continue
                head = code.split('# Output:\n# ?')[0]
                out, err = run(head)
                if err is not None:
                    print(f'ERROR {spec["id"]}: {err!r}\n{head}')
                    continue
                lines = out.rstrip('\n').split('\n') if out else []
                new = head + '# Output:\n' + '\n'.join('# ' + l if l else '#' for l in lines)
                if '`' in new or '${' in new:
                    print(f'SKIP {spec["id"]}: output needs escaping')
                    continue
                old = head + '# Output:\n# ?'
                hit = [f for f in files if old in src[f]]
                if len(hit) != 1 or src[hit[0]].count(old) != 1:
                    print(f'NOT UNIQUE {spec["id"]}: {head[:60]!r}')
                    continue
                src[hit[0]] = src[hit[0]].replace(old, new)
                n_out += 1
        for where, value, tol, text in pf.numeric_answers(spec):
            if value != int(SENTINEL):
                continue
            blocks = pf.FENCE.findall(text)
            if not blocks:
                print(f'NO CODE {spec["id"]} {where}')
                continue
            code = blocks[-1][1]
            out, err = run(code)
            lines = [l for l in out.strip().split('\n') if l.strip()]
            if err is not None or not lines:
                print(f'ERROR {spec["id"]} {where}: {err!r}')
                continue
            val = lines[-1].strip()
            try:
                float(val)
            except ValueError:
                print(f'NOT A NUMBER {spec["id"]} {where}: {val!r}')
                continue
            hit = [f for f in files if code in src[f]]
            if len(hit) != 1:
                print(f'NOT FOUND {spec["id"]} {where}')
                continue
            s = src[hit[0]]
            i = s.index(code) + len(code)
            j = s.index(SENTINEL, i)
            src[hit[0]] = s[:j] + val + s[j + len(SENTINEL):]
            n_num += 1
    for f in files:
        open(f, 'w', encoding='utf-8').write(src[f])
    print(f'filled {n_out} outputs and {n_num} numeric answers')


if __name__ == '__main__':
    main()

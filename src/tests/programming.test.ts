import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Markdown } from '../components/Markdown';
import { createSeedState } from '../data/seed';
import { PROG_NOTES } from '../data/seed/notes/progAll';
import { py, r } from '../data/seed/notes/progKit';
import { progTopicRefs } from '../data/seed/notes/progRefs';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'prog' && n.childIds.length === 0);

describe('the Programming Fundamentals subject', () => {
  it('has 33 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(33);
    expect(PROG_NOTES.length).toBe(33);
    expect(seed.curriculum.subjects.prog).toBeDefined();
  });

  it('gives every topic an official-documentation or textbook section, and only https links', () => {
    for (const t of topics) {
      const refs = progTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) if (ref.url) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
    const withPapers = topics.filter((t) => progTopicRefs(t.id).some((ref) => ref.url?.startsWith('https://doi.org/')));
    expect(withPapers.length).toBeGreaterThanOrEqual(15);
  });

  it('writes code as fenced Python blocks that keep backslashes and blank lines', () => {
    const block = py`
print("a\nb")

x = 1
`;
    expect(block).toBe('```python\nprint("a\\nb")\n\nx = 1\n```');
    expect(r`use \`len\` here`).toBe('use `len` here');
    const html = renderToStaticMarkup(createElement(Markdown, { md: `Before\n\n${block}\n\nAfter with \`code\`.` }));
    expect(html).toContain('<pre class="code-block"><code>print(&quot;a\\nb&quot;)\n\nx = 1</code></pre>');
    expect(html).toContain('<p>Before</p>');
    expect(html).toContain('<code>code</code>');
  });

  it('puts at least one runnable code example in most topics', () => {
    const withCode = PROG_NOTES.filter((n) => n.core.includes('```python') || n.core.includes('```sh'));
    expect(withCode.length).toBeGreaterThanOrEqual(25);
  });
});

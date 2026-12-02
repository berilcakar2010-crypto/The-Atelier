/**
 * A deliberately small markdown renderer: paragraphs, "- " and "1. " lists,
 * simple | pipe | tables, ``` fenced code blocks ```, **bold**,
 * *italic*, `code`, $inline$ and $$display$$ KaTeX. It builds React nodes,
 * so user-authored lesson text can never inject HTML.
 */
import katex from 'katex';
import { Fragment, useMemo, type ReactNode } from 'react';

const cache = new Map<string, string>();

function renderTex(tex: string, display: boolean): string {
  const key = (display ? 'D' : 'I') + tex;
  let html = cache.get(key);
  if (html === undefined) {
    html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' });
    cache.set(key, html);
  }
  return html;
}

export function TeX({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = useMemo(() => renderTex(tex, display), [tex, display]);
  // KaTeX output is generated from the TeX string and escapes its own text.
  return display ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function inlineFormat(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const k = `${keyBase}-${i++}`;
    if (tok.startsWith('**')) out.push(<strong key={k}>{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith('`')) out.push(<code key={k}>{tok.slice(1, -1)}</code>);
    else out.push(<em key={k}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Inline({ text }: { text: string }) {
  // Split on $...$ (not $$) first so emphasis markers inside math are left alone.
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.length > 2 && p.startsWith('$') && p.endsWith('$') ? (
          <TeX key={i} tex={p.slice(1, -1)} />
        ) : (
          <Fragment key={i}>{inlineFormat(p, String(i))}</Fragment>
        ),
      )}
    </>
  );
}

export function Markdown({ md, className }: { md: string; className?: string }) {
  const blocks = useMemo(() => {
    // Pull out display math so blank lines inside it don't split paragraphs.
    // Fenced code blocks are pulled out first so their blank lines and
    // symbols stay verbatim.
    const segments = md.split(/(```[^\n]*\n[\s\S]*?\n```|\$\$[\s\S]+?\$\$)/g);
    const out: { kind: 'p' | 'ul' | 'ol' | 'table' | 'math' | 'code'; content: string | string[] }[] = [];
    for (const seg of segments) {
      if (seg.startsWith('```')) {
        out.push({ kind: 'code', content: seg.slice(seg.indexOf('\n') + 1, -4) });
        continue;
      }
      if (seg.startsWith('$$')) {
        out.push({ kind: 'math', content: seg.slice(2, -2) });
        continue;
      }
      for (const para of seg.split(/\n\s*\n/)) {
        const lines = para.split('\n').filter((l) => l.trim() !== '');
        if (!lines.length) continue;
        let buf: string[] = [];
        let list: string[] = [];
        let olist: string[] = [];
        let table: string[] = [];
        const flushO = () => {
          if (olist.length) out.push({ kind: 'ol', content: olist });
          olist = [];
        };
        const flushT = () => {
          if (table.length) out.push({ kind: 'table', content: table });
          table = [];
        };
        const flushP = () => {
          if (buf.length) out.push({ kind: 'p', content: buf.join(' ') });
          buf = [];
        };
        const flushL = () => {
          if (list.length) out.push({ kind: 'ul', content: list });
          list = [];
        };
        for (const l of lines) {
          if (/^\s*\|/.test(l)) {
            flushP();
            flushL();
            flushO();
            if (!/^\s*\|[\s|:-]+\|\s*$/.test(l)) table.push(l.trim());
          } else if (/^\s*[-•]\s+/.test(l)) {
            flushP();
            flushO();
            flushT();
            list.push(l.replace(/^\s*[-•]\s+/, ''));
          } else if (/^\s*\d+\.\s+/.test(l)) {
            flushP();
            flushL();
            flushT();
            olist.push(l.replace(/^\s*\d+\.\s+/, ''));
          } else {
            flushL();
            flushO();
            flushT();
            buf.push(l.trim());
          }
        }
        flushP();
        flushL();
        flushO();
        flushT();
      }
    }
    return out;
  }, [md]);

  return (
    <div className={className}>
      {blocks.map((b, i) =>
        b.kind === 'code' ? (
          <pre key={i} className="code-block">
            <code>{b.content as string}</code>
          </pre>
        ) : b.kind === 'math' ? (
          <TeX key={i} tex={b.content as string} display />
        ) : b.kind === 'table' ? (
          <div key={i} className="table-scroll md-table-wrap">
            <table className="data md-table">
              <tbody>
                {(b.content as string[]).map((row, j) => {
                  const cells = row.replace(/^\||\|$/g, '').split('|');
                  return (
                    <tr key={j}>
                      {cells.map((c, k) =>
                        j === 0 ? (
                          <th key={k}>
                            <Inline text={c.trim()} />
                          </th>
                        ) : (
                          <td key={k}>
                            <Inline text={c.trim()} />
                          </td>
                        ),
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : b.kind === 'ol' ? (
          <ol key={i}>
            {(b.content as string[]).map((li, j) => (
              <li key={j}>
                <Inline text={li} />
              </li>
            ))}
          </ol>
        ) : b.kind === 'ul' ? (
          <ul key={i}>
            {(b.content as string[]).map((li, j) => (
              <li key={j}>
                <Inline text={li} />
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Inline text={b.content as string} />
          </p>
        ),
      )}
    </div>
  );
}

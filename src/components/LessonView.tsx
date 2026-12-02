import type { Lesson, LessonBlock } from '../domain/types';
import { nodeLabel } from '../engine/curriculum';
import { href } from '../lib/router';
import { useStore } from '../store/store';
import { Figure } from './illustrations/Figures';
import { Inline, Markdown, TeX } from './Markdown';

export function LessonView({ lesson }: { lesson: Lesson }) {
  const { state } = useStore();
  const subject = state.curriculum.subjects[state.curriculum.nodes[lesson.nodeId]?.subjectId ?? ''];
  // Extensions go beyond the course: “Beyond AP” only makes sense on AP courses.
  const beyond = !subject || /^AP\b/.test(subject.name) ? 'Beyond AP' : 'Going further';
  return (
    <article className="prose">
      {lesson.provenance === 'authored' && (
        <p className="tiny muted" style={{ fontStyle: 'italic' }}>
          Written for The Atelier and checked for accuracy, but not reviewed by an independent expert. Cross-check against the references listed with this topic.
        </p>
      )}
      {lesson.blocks.map((b, i) => (
        <Block key={i} b={b} beyond={beyond} />
      ))}
    </article>
  );
}

export function Block({ b, beyond = 'Beyond AP' }: { b: LessonBlock; beyond?: string }) {
  const { state } = useStore();
  switch (b.type) {
    case 'heading':
      return <h2>{b.text}</h2>;
    case 'text':
      return <Markdown md={b.md} className="block" />;
    case 'math':
      return (
        <figure className="block block-math" style={{ margin: '1.2rem 0' }}>
          <TeX tex={b.tex} display />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'definition':
      return (
        <div className="block block-definition">
          <div className="block-label">Definition</div>
          <div className="block-term"><Inline text={b.term} /></div>
          <Markdown md={b.md} />
        </div>
      );
    case 'derivation':
      return (
        <div className="block block-derivation">
          <div className="block-label">Derivation</div>
          <div className="block-term"><Inline text={b.title} /></div>
          {b.steps.map((s, i) => (
            <div className="derivation-step" key={i}>
              <span className="n">{i + 1}</span>
              <div>
                <div className="tex">
                  <TeX tex={s.tex} display />
                </div>
                <div className="note">{s.note}</div>
              </div>
            </div>
          ))}
        </div>
      );
    case 'example':
      return (
        <div className="block block-example">
          <div className="block-label">Worked example</div>
          <div className="block-term"><Inline text={b.title} /></div>
          <Markdown md={b.md} />
          <details className="reveal">
            <summary>Try it first, then reveal the solution</summary>
            <div style={{ marginTop: '0.5rem' }}>
              <Markdown md={b.solution} />
            </div>
          </details>
        </div>
      );
    case 'misconception':
      return (
        <div className="block block-misconception">
          <div className="block-label">Common misconception</div>
          <div className="claim">“<Inline text={b.claim} />”</div>
          <Markdown md={b.md} />
        </div>
      );
    case 'assumption':
      return (
        <div className="block block-assumption">
          <div className="block-label" style={{ color: '#5d624f' }}>
            Model assumptions
          </div>
          <Markdown md={b.md} />
        </div>
      );
    case 'safety':
      return (
        <div className="block block-safety" role="note">
          <div className="block-label">Safety note</div>
          <Markdown md={b.md} />
        </div>
      );
    case 'advanced':
      return (
        <details className="block block-advanced">
          <summary>
            <span className="block-label" style={{ display: 'inline', marginRight: 8 }}>
              {beyond}
            </span>
            <Inline text={b.title} />
          </summary>
          <Markdown md={b.md} />
        </details>
      );
    case 'figure':
      return (
        <figure className="block-figure">
          <Figure figure={b.figure} />
          <figcaption>{b.caption}</figcaption>
        </figure>
      );
    case 'connection':
      return (
        <div className="block block-connection">
          <div className="block-label">Connections</div>
          <Markdown md={b.md} />
          <div className="row">
            {b.nodeIds
              .map((id) => state.curriculum.nodes[id])
              .filter(Boolean)
              .map((n) => (
                <a key={n.id} className="btn small" href={href('study', n.id)}>
                  {nodeLabel(n)}
                </a>
              ))}
          </div>
        </div>
      );
  }
}

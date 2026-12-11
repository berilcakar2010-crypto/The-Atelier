import { Emblem, Flasks } from '../components/illustrations/Emblems';
import { SimulationBench } from '../components/SimulationBench';
import { PageHeader } from '../components/ui';
import { isStudyNode, nodeLabel, subjectNodesInOrder } from '../engine/curriculum';
import { benchMedal } from '../bench/TopicBench';
import { href, type Route } from '../lib/router';
import { SIM_BY_ID, SIMULATIONS } from '../sims/registry';
import type { Discipline } from '../sims/types';
import { useStore } from '../store/store';
import { bestMedal } from '../practicals/PracticalLab';
import { useState } from 'react';

const STARS = { gold: '★★★', silver: '★★☆', bronze: '★☆☆', none: '☆☆☆' } as const;
const MEDAL_LABEL = { gold: '★★★ best run', silver: '★★☆ best run', bronze: '★☆☆ best run', none: '☆☆☆ best run' };

/** Planned laboratories, shown honestly as not yet built. */
const PLANNED: Record<Discipline, string[]> = {
  Biology: ['Population dynamics (predator–prey)', 'Signal transduction cascade', 'Full Hodgkin–Huxley action-potential simulator'],
  Botany: ['Phloem girdling model', 'Virtual herbarium sheets'],
  Chemistry: ['A structure drawer that names what you draw', 'A spectrum simulator you can tune and then assign'],
  Mathematics: ['Function plotter with custom input', 'Series convergence explorer', 'Parametric and polar curve explorer'],
  Philosophy: ['Argument-map builder for your own essays', 'Truth tables for your own formulas', 'Debate simulator: defend a view against objections'],
  Statistics: ['Distribution explorer', 'Power and Type II error explorer'],
  Physics: ['Orbit sandbox with your own initial conditions', 'Three-dimensional tumbling rigid body', 'Wave-packet explorer with your own potential'],
  Computing: ['A Python sandbox that runs your own code in the browser', 'Sorting-algorithm race with your own input data'],
  Research: ['A study planner that checks your own design against a reporting guideline'],
  History: ['A source workbench that compares several accounts of one event'],
};

function isUnder(nodes: Record<string, { parentId: string | null }>, id: string, ancestor: string): boolean {
  let cur = nodes[id]?.parentId ?? null;
  while (cur) {
    if (cur === ancestor) return true;
    cur = nodes[cur]?.parentId ?? null;
  }
  return false;
}

export function Laboratory({ route }: { route: Route }) {
  const { state } = useStore();
  const [only, setOnly] = useState<Discipline | 'All'>('All');
  const id = route.path[1];
  const sim = id ? SIM_BY_ID[id] : undefined;

  if (sim) {
    const linked = Object.values(state.curriculum.nodes).filter((n) => n.simulationIds.includes(sim.id));
    return (
      <div className="stack">
        <div className="crumbs">
          <a href={href('lab')}>Laboratory</a> / {sim.discipline}
        </div>
        <PageHeader eyebrow={`${sim.discipline} laboratory`} title={sim.title} lede={sim.summary} plate={<Emblem kind={sim.emblem} size={130} />} />
        {linked.length > 0 && (
          <div className="row small">
            <span className="muted">Linked topics:</span>
            {linked.map((n) => (
              <a key={n.id} className="btn small wrap" href={href('study', n.id) + '?tab=explore'}>
                {state.curriculum.subjects[n.subjectId]?.shortName}: {nodeLabel(n)}
              </a>
            ))}
          </div>
        )}
        <SimulationBench sim={sim} />
      </div>
    );
  }

  const disciplines: Discipline[] = ['Biology', 'Botany', 'Chemistry', 'Mathematics', 'Statistics', 'Philosophy', 'Physics', 'Computing', 'Research', 'History'];
  const card = (s: (typeof SIMULATIONS)[number]) => {
    const medal = s.handsOn ? bestMedal(s.id) : null;
    return (
      <a key={s.id} href={href('lab', s.id)} className="panel framed lab-card">
        <Emblem kind={s.emblem} size={92} />
        <div>
          <h3 style={{ marginBottom: '0.25rem' }}>{s.title}</h3>
          <div style={{ marginBottom: '0.3rem' }}>
            {s.handsOn && <span className="pk-badge">Hands-on</span>}
            <span className="tiny muted">{s.discipline === 'Mathematics' ? 'Calculus' : s.discipline}</span>
            {medal && <span className="tiny" style={{ marginLeft: '0.5rem', color: 'var(--burgundy)' }}>{MEDAL_LABEL[medal]}</span>}
          </div>
          <p className="small" style={{ margin: 0 }}>
            {s.summary}
          </p>
        </div>
      </a>
    );
  };
  return (
    <div className="stack">
      <PageHeader
        eyebrow="Laboratory"
        title="The experimental laboratory"
        lede="Do the experiment with your own hands: pour, heat, grind, time and measure. Every action is scored, and your technique shapes your data. Then record the run in your research notebook. Each bench states its model's assumptions."
        plate={<Flasks size={160} />}
      />
      <section className="stack">
        <h2 style={{ marginBottom: 0 }}>Hands-on experiments</h2>
        <p className="small muted" style={{ margin: 0 }}>
          Step-by-step bench games that work with touch. Aim for three stars: careless technique gives careless data.
        </p>
        <div className="pk-filter" role="group" aria-label="Filter by subject">
          {(['All', ...disciplines] as const).map((d) => {
            const n = SIMULATIONS.filter((s) => s.handsOn && (d === 'All' || s.discipline === d)).length;
            return (
              <button key={d} type="button" className={`pk-cond ${only === d ? 'active' : ''}`} onClick={() => setOnly(d)}>
                {d === 'Mathematics' ? 'Calculus' : d} <span className="tiny">({n})</span>
              </button>
            );
          })}
        </div>
        <div className="grid cols-2">{SIMULATIONS.filter((s) => s.handsOn && (only === 'All' || s.discipline === only)).map(card)}</div>
      </section>
      <section className="stack">
        <h2 style={{ marginBottom: 0 }}>Topic benches</h2>
        <p className="small muted" style={{ margin: 0 }}>
          Every topic has its own short bench game: sort, sequence, match, spot and tune. Open a unit to find a topic.
        </p>
        {state.curriculum.subjectOrder.map((sid) => {
          const subject = state.curriculum.subjects[sid];
          const ordered = subjectNodesInOrder(state.curriculum, sid);
          const units = ordered.filter((n) => n.kind === 'unit');
          return (
            <div key={sid} className="panel">
              <h3 style={{ marginTop: 0 }}>{subject?.name}</h3>
              {units.map((u) => {
                const topics = ordered.filter((n) => isStudyNode(n) && isUnder(state.curriculum.nodes, n.id, u.id) && n.simulationIds.some((x) => x.startsWith('bench-')));
                if (!topics.length) return null;
                return (
                  <details key={u.id} className="tb-unit">
                    <summary>
                      {nodeLabel(u)} <span className="tiny muted">({topics.length})</span>
                    </summary>
                    <ul className="tb-index">
                      {topics.map((t) => {
                        const bid = t.simulationIds.find((x) => x.startsWith('bench-'))!;
                        const m = benchMedal(t.id);
                        return (
                          <li key={t.id}>
                            <a href={href('lab', bid)}>{nodeLabel(t)}</a> {m && <span className="tiny" style={{ color: 'var(--burgundy)' }}>{STARS[m]}</span>}
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                );
              })}
            </div>
          );
        })}
      </section>
      {disciplines.map((d) => (
        <section key={d} className="stack">
          <h2 style={{ marginBottom: 0 }}>{d === 'Mathematics' ? 'Calculus' : d} explorers</h2>
          <div className="grid cols-2">
            {SIMULATIONS.filter((s) => s.discipline === d && !s.handsOn).map(card)}
            <div className="panel quiet">
              <h4 style={{ marginTop: 0 }}>Planned benches</h4>
              <p className="tiny muted" style={{ marginTop: 0 }}>
                Not built yet. Listed so the roadmap is visible.
              </p>
              <ul className="small" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                {PLANNED[d].map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

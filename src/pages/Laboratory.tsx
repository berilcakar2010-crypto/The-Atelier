import { Emblem, Flasks } from '../components/illustrations/Emblems';
import { SimulationBench } from '../components/SimulationBench';
import { PageHeader } from '../components/ui';
import { nodeLabel } from '../engine/curriculum';
import { href, type Route } from '../lib/router';
import { SIM_BY_ID, SIMULATIONS } from '../sims/registry';
import type { Discipline } from '../sims/types';
import { useStore } from '../store/store';
import { bestMedal } from '../practicals/PracticalLab';

const MEDAL_LABEL = { gold: '★★★ best run', silver: '★★☆ best run', bronze: '★☆☆ best run', none: '☆☆☆ best run' };

/** Planned laboratories, shown honestly as not yet built. */
const PLANNED: Record<Discipline, string[]> = {
  Biology: ['Virtual microscope', 'Photosynthesis (light & CO₂)', 'Cellular respiration', 'Genetics crosses & chi-square', 'Population dynamics'],
  Mathematics: ['Function plotter with custom input', 'Series convergence explorer', 'Parametric curve explorer', 'Polar coordinate explorer', 'Slope fields & Euler’s method'],
  Statistics: ['Probability experiments', 'Distribution explorer', 'Hypothesis-testing environment', 'Regression & residual analysis'],
};

export function Laboratory({ route }: { route: Route }) {
  const { state } = useStore();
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
              <a key={n.id} className="btn small" href={href('study', n.id) + '?tab=explore'}>
                {state.curriculum.subjects[n.subjectId]?.shortName}: {nodeLabel(n)}
              </a>
            ))}
          </div>
        )}
        <SimulationBench sim={sim} />
      </div>
    );
  }

  const disciplines: Discipline[] = ['Biology', 'Mathematics', 'Statistics'];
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
        <div className="grid cols-2">{SIMULATIONS.filter((s) => s.handsOn).map(card)}</div>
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

import { Emblem, Flasks } from '../components/illustrations/Emblems';
import { SimulationBench } from '../components/SimulationBench';
import { PageHeader } from '../components/ui';
import { nodeLabel } from '../engine/curriculum';
import { href, type Route } from '../lib/router';
import { SIM_BY_ID, SIMULATIONS } from '../sims/registry';
import type { Discipline } from '../sims/types';
import { useStore } from '../store/store';

/** Planned laboratories, shown honestly as not yet built. */
const PLANNED: Record<Discipline, string[]> = {
  Biology: ['Virtual microscope', 'Diffusion & osmosis', 'Photosynthesis (light & CO₂)', 'Cellular respiration', 'Genetics crosses & chi-square', 'Population dynamics'],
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
  return (
    <div className="stack">
      <PageHeader
        eyebrow="Laboratory"
        title="The experimental laboratory"
        lede="Manipulate variables, collect (simulated) data, compare observation with theory and record every run in your research notebook. Each bench states its model's assumptions."
        plate={<Flasks size={160} />}
      />
      {disciplines.map((d) => (
        <section key={d} className="stack">
          <h2 style={{ marginBottom: 0 }}>{d === 'Mathematics' ? 'Calculus' : d} laboratory</h2>
          <div className="grid cols-2">
            {SIMULATIONS.filter((s) => s.discipline === d).map((s) => (
              <a key={s.id} href={href('lab', s.id)} className="panel framed lab-card">
                <Emblem kind={s.emblem} size={92} />
                <div>
                  <h3 style={{ marginBottom: '0.25rem' }}>{s.title}</h3>
                  <p className="small" style={{ margin: 0 }}>
                    {s.summary}
                  </p>
                  <p className="tiny muted" style={{ margin: '0.4rem 0 0' }}>
                    Varies: {s.independent}
                  </p>
                </div>
              </a>
            ))}
            <div className="panel quiet">
              <h4 style={{ marginTop: 0 }}>Planned benches</h4>
              <p className="tiny muted" style={{ marginTop: 0 }}>
                Not built yet. Listed so the roadmap is visible; they will use the same bench framework and notebook.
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

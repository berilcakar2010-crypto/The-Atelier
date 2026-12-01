import { useCallback } from 'react';
import type { ID, NotebookEntry } from '../domain/types';
import { uid } from '../lib/id';
import { href, navigate } from '../lib/router';
import type { SimRecord, SimulationMeta } from '../sims/types';
import { useStore } from '../store/store';

export function blankEntry(partial: Partial<NotebookEntry> = {}): NotebookEntry {
  const now = new Date().toISOString();
  return {
    id: uid('nb'),
    title: 'Untitled experiment',
    researchQuestion: '',
    hypothesis: '',
    background: '',
    design: '',
    independentVars: '',
    dependentVars: '',
    controlledVars: '',
    procedure: '',
    rawData: '',
    calculations: '',
    observations: '',
    results: '',
    discussion: '',
    limitations: '',
    uncertainty: '',
    conclusion: '',
    reflections: '',
    createdAt: now,
    updatedAt: now,
    ...partial,
  };
}

/**
 * Wraps a simulation with its experimental framing (question, variables,
 * procedure, assumptions) and wires it to progress tracking and the notebook.
 */
export function SimulationBench({ sim, nodeId, compact }: { sim: SimulationMeta; nodeId?: ID; compact?: boolean }) {
  const { mutate, touchProgress, log, notify } = useStore();
  const Comp = sim.component;

  const onInteract = useCallback(() => {
    if (nodeId) touchProgress(nodeId, (p) => void (p.exploredAt ??= new Date().toISOString()));
    log(nodeId ? 'explore' : 'lab', `Experimented with ${sim.title}`, nodeId);
  }, [nodeId, sim.title, touchProgress, log]);

  const onRecord = useCallback(
    (r: SimRecord) => {
      const entry = blankEntry({
        title: r.title,
        simulationId: sim.id,
        nodeId,
        researchQuestion: sim.researchQuestion,
        independentVars: sim.independent,
        dependentVars: sim.dependent,
        controlledVars: sim.controlled + '\n\nSettings for this run:\n' + Object.entries(r.params).map(([k, v]) => `- ${k}: ${v}`).join('\n'),
        procedure: sim.procedure.map((p, i) => `${i + 1}. ${p}`).join('\n'),
        design: `Virtual experiment in The Atelier's “${sim.title}”.`,
        rawData: r.csv,
        calculations: r.calculations,
        observations: r.observations,
        limitations: sim.assumptions.map((a) => `- ${a}`).join('\n'),
      });
      mutate((s) => void s.notes.notebook.unshift(entry));
      log('notebook', `Recorded a run of ${sim.title}`, nodeId);
      notify('Run saved to the research notebook. Opening it…');
      navigate(href('notebook', entry.id));
    },
    [sim, nodeId, mutate, log, notify],
  );

  const framing = (
      <div className="panel framed">
        <div className="panel-title">
          <h3>{sim.title}</h3>
          <span className="chip tag">{sim.discipline} laboratory</span>
        </div>
        <div className={compact ? 'small' : ''}>
          <p style={{ marginTop: 0 }}>
            <strong>Research question.</strong> {sim.researchQuestion}
          </p>
          <div className="grid cols-3 small">
            <div>
              <div className="block-label">Independent variable</div>
              {sim.independent}
            </div>
            <div>
              <div className="block-label">Dependent variable</div>
              {sim.dependent}
            </div>
            <div>
              <div className="block-label">Controlled variables</div>
              {sim.controlled}
            </div>
          </div>
          {!compact && (
            <>
              <div className="block-label" style={{ marginTop: '0.8rem' }}>
                Procedure
              </div>
              <ol style={{ marginTop: 0 }}>
                {sim.procedure.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ol>
              <p className="small muted">
                <strong>Hypothesis.</strong> Write yours before running anything. {sim.hypothesisPrompt}
              </p>
            </>
          )}
          <details style={{ marginTop: '0.4rem' }}>
            <summary className="small" style={{ cursor: 'pointer', color: '#5d624f', fontWeight: 600 }}>
              Model assumptions and simplifications
            </summary>
            <ul className="small">
              {sim.assumptions.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>
  );
  return (
    <section className="stack">
      {sim.handsOn ? (
        <>
          <Comp onInteract={onInteract} onRecord={onRecord} />
          <details className="panel quiet">
            <summary style={{ cursor: 'pointer', fontWeight: 600 }}>About this experiment: research question, variables, procedure, model assumptions</summary>
            {framing}
          </details>
        </>
      ) : (
        <>
          {framing}
          <Comp onInteract={onInteract} onRecord={onRecord} />
        </>
      )}
    </section>
  );
}

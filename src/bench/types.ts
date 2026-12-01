/**
 * Topic benches: a short hands-on game for every topic.
 *
 * A bench is a few rounds, each one a small physical task played with touch:
 * sort cards into bins, put steps in order, match pairs, pick every correct
 * card, or tune a slider until a measured quantity hits a target. Benches are
 * pure data, so a topic gets one by adding a spec, not a component.
 */

export interface RoundBase {
  /** What to do, shown above the round. Markdown with $maths$. */
  prompt: string;
  /** The science behind the answer, revealed after checking. */
  why: string;
}

export type Round = RoundBase &
  (
    | { kind: 'sort'; bins: string[]; items: [text: string, bin: number][] }
    | { kind: 'order'; steps: string[] }
    | { kind: 'match'; pairs: [left: string, right: string][] }
    | { kind: 'pick'; options: [text: string, correct: boolean][] }
    | {
        kind: 'tune';
        /** The control the learner moves. */
        control: { label: string; min: number; max: number; step: number; start: number; unit?: string };
        /** The measured quantity, scored against `target`. */
        value: (v: number) => number;
        target: number;
        tolerance: number;
        /** Live readout under the slider (omit to make the learner judge from the plot). */
        readout?: (v: number) => string;
        /** What the measurement was, shown after checking. */
        reveal: (v: number) => string;
        plot?: {
          x: [number, number];
          y: [number, number];
          xLabel: string;
          yLabel: string;
          /** Curves to draw for the current control value. */
          series: (v: number) => [number, number][][];
          /** Points to mark (e.g. the current state). */
          dots?: (v: number) => [number, number][];
          /** Horizontal guide lines, e.g. the target level. */
          guides?: number[];
        };
      }
  );

export interface BenchSpec {
  /** The curriculum node the bench belongs to. */
  id: string;
  title: string;
  /** One or two sentences: what the learner is about to do. */
  intro: string;
  rounds: Round[];
}

/**
 * Round builders for linear-algebra benches: turn a dial and watch vectors,
 * lines and parallelograms move in the plane. Targets are computed from the
 * same functions that are drawn.
 */
import type { Round } from '../types';
import { fmt, tune } from './helpers';

export type V2 = [number, number];
type Pts = [number, number][];

/** A segment from `from` to `to`, as a plot series. */
export const seg = (to: V2, from: V2 = [0, 0]): Pts => [from, to];

/** The closed outline of the parallelogram spanned by u and v. */
export const parallelogram = (u: V2, v: V2): Pts => [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v, [0, 0]];

/** Points on the unit circle mapped by a 2×2 matrix [[a, b], [c, d]]. */
export function ellipse(a: number, b: number, c: number, d: number, n = 96): Pts {
  const out: Pts = [];
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n;
    out.push([a * Math.cos(t) + b * Math.sin(t), c * Math.cos(t) + d * Math.sin(t)]);
  }
  return out;
}

/** A line through the origin in direction d, clipped to a box of half-width w. */
export const lineThrough = (d: V2, w = 12): Pts => [[-w * d[0], -w * d[1]], [w * d[0], w * d[1]]];

export const deg = (r: number) => (r * 180) / Math.PI;
export const rad = (d: number) => (d * Math.PI) / 180;
export const unit = (phiDeg: number): V2 => [Math.cos(rad(phiDeg)), Math.sin(rad(phiDeg))];
export const vfmt = (v: V2, d = 2) => `(${fmt(v[0], d)}, ${fmt(v[1], d)})`;

interface PlaneDial {
  prompt: string;
  why: string;
  label: string;
  range: [number, number];
  step: number;
  start: number;
  unit?: string;
  value: (v: number) => number;
  target: number;
  tol: number;
  readout?: (v: number) => string;
  reveal: (v: number) => string;
  /** Segments, outlines and curves to draw; the first is drawn solid. */
  draw: (v: number) => Pts[];
  dots?: (v: number) => Pts;
  /** Plot window; defaults to a 2:1 box (the plot's own shape) so that angles look right. */
  x?: [number, number];
  y?: [number, number];
  xLabel?: string;
  yLabel?: string;
  guides?: number[];
}

/** A dial that moves vectors in the plane. */
export function planeDial(o: PlaneDial): Round {
  return tune({
    prompt: o.prompt,
    control: { label: o.label, min: o.range[0], max: o.range[1], step: o.step, start: o.start, unit: o.unit },
    value: o.value,
    target: o.target,
    tolerance: o.tol,
    readout: o.readout,
    reveal: o.reveal,
    plot: {
      x: o.x ?? [-4.8, 4.8],
      y: o.y ?? [-2.35, 2.35],
      xLabel: o.xLabel ?? 'x₁',
      yLabel: o.yLabel ?? 'x₂',
      series: o.draw,
      dots: o.dots,
      guides: o.guides,
    },
    why: o.why,
  });
}

/**
 * Round builders for maths benches: slide a point along a graph, tilt a line
 * until it is tangent, or drag an endpoint until the area hits a target.
 * Targets are computed from the same function that is drawn.
 */
import type { Round } from '../types';
import { curve, fmt, tune } from './helpers';

type F = (x: number) => number;
type Pts = [number, number][];

export function simpson(f: F, a: number, b: number, n = 400): number {
  if (a === b) return 0;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

export const deriv = (f: F, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

interface Frame {
  prompt: string;
  why: string;
  f: F;
  x: [number, number];
  y: [number, number];
  xLabel?: string;
  yLabel?: string;
}

/** Slide a point along the graph of f to the x-value that answers the prompt. */
export function slideX(o: Frame & { target: number; tol: number; step: number; start: number; label?: string; readout?: (v: number) => string; extra?: (v: number) => Pts[]; guides?: number[]; note?: string }): Round {
  return tune({
    prompt: o.prompt,
    control: { label: o.label ?? 'x', min: o.x[0], max: o.x[1], step: o.step, start: o.start },
    value: (v) => v,
    target: o.target,
    tolerance: o.tol,
    readout: o.readout,
    reveal: (v) => `You chose x = ${fmt(v, 3)}; the answer is x = ${fmt(o.target, 3)}.${o.note ? ` ${o.note}` : ''}`,
    plot: {
      x: o.x,
      y: o.y,
      xLabel: o.xLabel ?? 'x',
      yLabel: o.yLabel ?? 'y',
      series: (v) => [curve(o.f, o.x[0], o.x[1], 240), ...(o.extra?.(v) ?? [])],
      dots: (v) => [[v, o.f(v)]],
      guides: o.guides,
    },
    why: o.why,
  });
}

/** Tilt a line through (x0, f(x0)) until it is tangent to the curve. */
export function tiltTangent(o: Frame & { x0: number; m: [number, number]; step: number; start: number; tol?: number; showSlope?: boolean }): Round {
  const y0 = o.f(o.x0);
  const target = deriv(o.f, o.x0);
  return tune({
    prompt: o.prompt,
    control: { label: 'Slope of your line', min: o.m[0], max: o.m[1], step: o.step, start: o.start },
    value: (m) => m,
    target,
    tolerance: o.tol ?? 0.2,
    readout: o.showSlope === false ? undefined : (m) => `slope = ${fmt(m, 2)}`,
    reveal: (m) => `Your line had slope ${fmt(m, 2)}; the tangent slope is ${fmt(target, 3)}.`,
    plot: {
      x: o.x,
      y: o.y,
      xLabel: o.xLabel ?? 'x',
      yLabel: o.yLabel ?? 'y',
      series: (m) => [
        curve(o.f, o.x[0], o.x[1], 240),
        [
          [o.x[0], y0 + m * (o.x[0] - o.x0)],
          [o.x[1], y0 + m * (o.x[1] - o.x0)],
        ],
      ],
      dots: () => [[o.x0, y0]],
    },
    why: o.why,
  });
}

/** Drag the right endpoint b until the signed area from a to b reaches the target. */
export function fillArea(o: Frame & { a: number; target: number; tol: number; step: number; start: number; label?: string; showArea?: boolean; unit?: string }): Round {
  const area = (b: number) => simpson(o.f, o.a, b);
  return tune({
    prompt: o.prompt,
    control: { label: o.label ?? 'Right endpoint b', min: o.x[0], max: o.x[1], step: o.step, start: o.start },
    value: area,
    target: o.target,
    tolerance: o.tol,
    readout: o.showArea === false ? undefined : (b) => `area so far = ${fmt(area(b), 3)}${o.unit ? ` ${o.unit}` : ''}`,
    reveal: (b) => `With b = ${fmt(b, 3)} the area is ${fmt(area(b), 3)}; the target was ${fmt(o.target, 3)}.`,
    plot: {
      x: o.x,
      y: o.y,
      xLabel: o.xLabel ?? 'x',
      yLabel: o.yLabel ?? 'y',
      series: (b) => [
        curve(o.f, o.x[0], o.x[1], 240),
        [[o.a, 0], ...curve(o.f, o.a, b, 60), [b, 0], [o.a, 0]],
      ],
      dots: (b) => [[b, o.f(b)]],
    },
    why: o.why,
  });
}

/** A slider whose value is fed into a formula, with an optional live curve. */
export function dial(o: {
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
  plot?: { x: [number, number]; y: [number, number]; xLabel: string; yLabel: string; series: (v: number) => Pts[]; dots?: (v: number) => Pts; guides?: number[] };
}): Round {
  return tune({
    prompt: o.prompt,
    control: { label: o.label, min: o.range[0], max: o.range[1], step: o.step, start: o.start, unit: o.unit },
    value: o.value,
    target: o.target,
    tolerance: o.tol,
    readout: o.readout,
    reveal: o.reveal,
    plot: o.plot,
    why: o.why,
  });
}

export { curve, fmt };

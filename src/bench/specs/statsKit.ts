/**
 * Round builders for statistics benches: shade a normal curve, dial a sample
 * size, or fit a line by hand. Targets are computed from the same model that
 * is drawn.
 */
import { normalCdf, normalPdf } from '../../lib/stats';
import type { Round } from '../types';
import { curve, fmt, tune } from './helpers';

type Pts = [number, number][];

/** Drag a cut-off along a normal curve until the shaded tail holds the target area. */
export function shadeNormal(o: { prompt: string; why: string; mu: number; sigma: number; side: 'left' | 'right'; target: number; start: number; tol?: number; xLabel?: string; showArea?: boolean }): Round {
  const { mu, sigma } = o;
  const lo = mu - 4 * sigma;
  const hi = mu + 4 * sigma;
  const area = (b: number) => (o.side === 'left' ? normalCdf((b - mu) / sigma) : 1 - normalCdf((b - mu) / sigma));
  const f = (x: number) => normalPdf(x, mu, sigma);
  return tune({
    prompt: o.prompt,
    control: { label: 'Cut-off', min: lo, max: hi, step: sigma / 100, start: o.start },
    value: area,
    target: o.target,
    tolerance: o.tol ?? 0.01,
    readout: (b) => `cut-off = ${fmt(b, 2)}, z = ${fmt((b - mu) / sigma, 2)}${o.showArea === false ? '' : `, shaded area = ${fmt(area(b), 4)}`}`,
    reveal: (b) => `Your cut-off ${fmt(b, 2)} shades ${fmt(area(b), 4)}; the target was ${fmt(o.target, 4)}.`,
    plot: {
      x: [lo, hi],
      y: [0, f(mu) * 1.15],
      xLabel: o.xLabel ?? 'value',
      yLabel: 'density',
      series: (b) => [curve(f, lo, hi, 200), o.side === 'left' ? [[lo, 0], ...curve(f, lo, b, 60), [b, 0]] : [[b, 0], ...curve(f, b, hi, 60), [hi, 0]]],
      dots: (b) => [[b, f(b)]],
    },
    why: o.why,
  });
}

/** Turn a dial (usually a sample size) until a computed quantity hits the target. */
export function dialTo(o: { prompt: string; why: string; label: string; range: [number, number]; step: number; start: number; value: (v: number) => number; target: number; tol: number; show: (v: number) => string; plot?: Extract<Round, { kind: 'tune' }>['plot'] }): Round {
  return tune({
    prompt: o.prompt,
    control: { label: o.label, min: o.range[0], max: o.range[1], step: o.step, start: o.start },
    value: o.value,
    target: o.target,
    tolerance: o.tol,
    readout: o.show,
    reveal: (v) => `${o.label} = ${fmt(v, 3)} gives ${fmt(o.value(v), 4)}; the target was ${fmt(o.target, 4)}.`,
    plot: o.plot,
    why: o.why,
  });
}

/** Tilt a line through (x̄, ȳ) until the sum of squared residuals is smallest. */
export function fitLine(o: { prompt: string; why: string; xs: number[]; ys: number[]; range: [number, number]; step: number; start: number; tol: number; x: [number, number]; y: [number, number]; xLabel: string; yLabel: string }): Round {
  const n = o.xs.length;
  const mx = o.xs.reduce((a, b) => a + b, 0) / n;
  const my = o.ys.reduce((a, b) => a + b, 0) / n;
  const b = o.xs.reduce((a, x, i) => a + (x - mx) * (o.ys[i] - my), 0) / o.xs.reduce((a, x) => a + (x - mx) ** 2, 0);
  const sse = (m: number) => o.xs.reduce((a, x, i) => a + (o.ys[i] - (my + m * (x - mx))) ** 2, 0);
  return tune({
    prompt: o.prompt,
    control: { label: 'Slope of your line', min: o.range[0], max: o.range[1], step: o.step, start: o.start },
    value: (m) => m,
    target: b,
    tolerance: o.tol,
    readout: (m) => `slope = ${fmt(m, 2)}, sum of squared residuals = ${fmt(sse(m), 2)}`,
    reveal: (m) => `Your slope ${fmt(m, 2)} left SSR = ${fmt(sse(m), 2)}; the least-squares slope is ${fmt(b, 3)} with SSR = ${fmt(sse(b), 2)}.`,
    plot: {
      x: o.x,
      y: o.y,
      xLabel: o.xLabel,
      yLabel: o.yLabel,
      series: (m) => [curve((x) => my + m * (x - mx), o.x[0], o.x[1], 2)],
      dots: () => o.xs.map((x, i) => [x, o.ys[i]] as [number, number]),
    },
    why: o.why,
  });
}

/** A bar chart outline, for probability distributions. */
export function bars(ps: number[], start = 0): Pts {
  const out: Pts = [[start - 0.5, 0]];
  ps.forEach((p, i) => {
    const k = start + i;
    out.push([k - 0.4, 0], [k - 0.4, p], [k + 0.4, p], [k + 0.4, 0]);
  });
  out.push([start + ps.length - 0.5, 0]);
  return out;
}

export { curve, fmt };

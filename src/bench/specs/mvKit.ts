/** Small drawing helpers for the Multivariable Calculus benches. */
import type { V2 } from './laKit';

type Pts = [number, number][];

/** A circle (or arc from a0 to a1 radians) of radius R about (cx, cy). */
export function circle(R: number, cx = 0, cy = 0, a0 = 0, a1 = 2 * Math.PI, n = 96): Pts {
  const out: Pts = [];
  for (let i = 0; i <= n; i++) {
    const t = a0 + ((a1 - a0) * i) / n;
    out.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]);
  }
  return out;
}

/** An axis-aligned ellipse with semi-axes a, b. */
export const ellipseAB = (a: number, b: number, n = 96): Pts => circle(1, 0, 0, 0, 2 * Math.PI, n).map(([x, y]) => [a * x, b * y]);

/** A short arrow from p in direction d (scaled), with a small head. */
export function arrow(p: V2, d: V2, s = 1): Pts {
  const q: V2 = [p[0] + s * d[0], p[1] + s * d[1]];
  const L = Math.hypot(d[0], d[1]) * s || 1;
  const ux = (q[0] - p[0]) / L;
  const uy = (q[1] - p[1]) / L;
  const h = Math.min(0.18, 0.35 * L);
  const left: V2 = [q[0] - h * (ux - 0.5 * uy), q[1] - h * (uy + 0.5 * ux)];
  const right: V2 = [q[0] - h * (ux + 0.5 * uy), q[1] - h * (uy - 0.5 * ux)];
  return [p, q, left, q, right];
}

/** Arrows of a planar field on a grid. */
export function field(F: (x: number, y: number) => V2, xs: number[], ys: number[], s = 0.35): Pts[] {
  const out: Pts[] = [];
  for (const x of xs) for (const y of ys) out.push(arrow([x, y], F(x, y), s));
  return out;
}

export const square = (s: number, x0 = 0, y0 = 0): Pts => [[x0, y0], [x0 + s, y0], [x0 + s, y0 + s], [x0, y0 + s], [x0, y0]];
export const deg2rad = (d: number) => (d * Math.PI) / 180;

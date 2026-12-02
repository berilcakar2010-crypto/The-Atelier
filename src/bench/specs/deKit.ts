/** Small numerical helpers for the Differential Equations benches. */
import type { V2 } from './laKit';

type Pts = [number, number][];

/** Classical Runge–Kutta path of a planar system x′ = F(x) from p0 over [0, T]. */
export function traj(F: (p: V2, t: number) => V2, p0: V2, T: number, n = 400, clip = 50): Pts {
  const out: Pts = [[p0[0], p0[1]]];
  let p: V2 = [p0[0], p0[1]];
  const h = T / n;
  for (let i = 0; i < n; i++) {
    const t = i * h;
    const k1 = F(p, t);
    const k2 = F([p[0] + (h / 2) * k1[0], p[1] + (h / 2) * k1[1]], t + h / 2);
    const k3 = F([p[0] + (h / 2) * k2[0], p[1] + (h / 2) * k2[1]], t + h / 2);
    const k4 = F([p[0] + h * k3[0], p[1] + h * k3[1]], t + h);
    p = [p[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), p[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
    if (!Number.isFinite(p[0]) || !Number.isFinite(p[1]) || Math.abs(p[0]) > clip || Math.abs(p[1]) > clip) break;
    out.push([p[0], p[1]]);
  }
  return out;
}

/** The solution y(t) of y″ = G(t, y, y′) as points (t, y), by Runge–Kutta on the system. */
export function solve2(G: (t: number, y: number, v: number) => number, y0: number, v0: number, T: number, n = 400): Pts {
  const path = traj(([y, v], t) => [v, G(t, y, v)], [y0, v0], T, n);
  return path.map(([y], i) => [(i * T) / n, y]);
}

/** Polyline through (x, f(x)) where f is finite and within ±clip. */
export function graph(f: (x: number) => number, a: number, b: number, n = 160, clip = 1e3): Pts {
  const out: Pts = [];
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    const y = f(x);
    if (Number.isFinite(y) && Math.abs(y) <= clip) out.push([x, y]);
  }
  return out;
}

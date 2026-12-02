/** Small numerical helpers for the Classical Mechanics benches. */
type Pts = [number, number][];

/** Classical Runge–Kutta for y′ = f(y, t) in any dimension; returns every state from 0 to T. */
export function rk(f: (y: number[], t: number) => number[], y0: number[], T: number, n = 600): number[][] {
  const out = [y0.slice()];
  let y = y0.slice();
  const h = T / n;
  const add = (a: number[], b: number[], s: number) => a.map((v, i) => v + s * b[i]);
  for (let i = 0; i < n; i++) {
    const t = i * h;
    const k1 = f(y, t);
    const k2 = f(add(y, k1, h / 2), t + h / 2);
    const k3 = f(add(y, k2, h / 2), t + h / 2);
    const k4 = f(add(y, k3, h), t + h);
    y = y.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    out.push(y);
  }
  return out;
}

/** Path (x, y) of a particle with acceleration a(x, y), from position p0 and velocity v0. */
export function orbit(a: (x: number, y: number) => [number, number], p0: [number, number], v0: [number, number], T: number, n = 800): Pts {
  return rk(([x, y, u, v]) => {
    const [ax, ay] = a(x, y);
    return [u, v, ax, ay];
  }, [p0[0], p0[1], v0[0], v0[1]], T, n).map(([x, y]) => [x, y]);
}

/** Closed polygon through the given corners. */
export const poly = (...p: Pts): Pts => [...p, p[0]];

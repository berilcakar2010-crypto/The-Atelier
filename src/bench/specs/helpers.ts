import type { Round } from '../types';

type R<K extends Round['kind']> = Extract<Round, { kind: K }>;

export const sort = (prompt: string, bins: string[], items: R<'sort'>['items'], why: string): Round => ({ kind: 'sort', prompt, bins, items, why });
export const order = (prompt: string, steps: string[], why: string): Round => ({ kind: 'order', prompt, steps, why });
export const match = (prompt: string, pairs: R<'match'>['pairs'], why: string): Round => ({ kind: 'match', prompt, pairs, why });
export const pick = (prompt: string, options: R<'pick'>['options'], why: string): Round => ({ kind: 'pick', prompt, options, why });
export const tune = (spec: Omit<R<'tune'>, 'kind'>): Round => ({ kind: 'tune', ...spec });

/** Samples f on [a, b] for plotting. */
export function curve(f: (x: number) => number, a: number, b: number, n = 120): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    const y = f(x);
    out.push([x, Number.isFinite(y) ? y : NaN]);
  }
  return out;
}

export const fmt = (v: number, d = 2) => Number(v.toFixed(d)).toString();

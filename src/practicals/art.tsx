/**
 * Shared drawing and randomness helpers for the practicals: a seeded random
 * generator (so one run keeps the same specimen across steps), a scatter of
 * non-overlapping points for counting steps, and plate-style instruments.
 */
import type { ReactNode } from 'react';
import { Plot } from '../components/Plot';
import type { RunRecord } from './PracticalLab';

export const INK = '#292723';
export const WINE = '#74313d';
export const ROSE = '#96565a';
export const CAMEL = '#c4a47c';
export const BEIGE = '#d8c5a7';
export const PAPER = '#f7f2e8';
export const SAGE = '#858b72';

/** Mulberry32: small, fast, good enough for teaching randomness. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Standard normal from a uniform generator (Box–Muller). */
export function gauss(r: () => number) {
  const u = Math.max(1e-12, r());
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

/** Poisson-ish count: a normal approximation rounded and floored at zero (fine for teaching counts). */
export function noisyCount(r: () => number, mean: number) {
  return Math.max(0, Math.round(mean + Math.sqrt(Math.max(mean, 0)) * gauss(r)));
}

/** n points in a w×h box (or a circle when `round`), kept at least `gap` apart where possible. */
export function scatter(r: () => number, n: number, w: number, h: number, gap: number, round = false) {
  const pts: { x: number; y: number }[] = [];
  let tries = 0;
  while (pts.length < n && tries < n * 200) {
    tries++;
    const x = gap + r() * (w - 2 * gap);
    const y = gap + r() * (h - 2 * gap);
    if (round && Math.hypot(x - w / 2, y - h / 2) > Math.min(w, h) / 2 - gap) continue;
    if (pts.every((p) => Math.hypot(p.x - x, p.y - y) >= gap) || tries > n * 150) pts.push({ x, y });
  }
  return pts;
}

/** Circular microscope field of view. `blur` in SVG units: 0 is perfectly focused. */
export function ScopeField({ blur = 0, size = 300, children, label, id }: { blur?: number; size?: number; children: ReactNode; label: string; id: string }) {
  return (
    <svg viewBox="0 0 300 300" width="100%" style={{ maxWidth: size }} aria-label={label}>
      <defs>
        <clipPath id={`fov-${id}`}>
          <circle cx="150" cy="150" r="140" />
        </clipPath>
        <filter id={`blur-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={Math.max(0, blur)} />
        </filter>
      </defs>
      <circle cx="150" cy="150" r="146" fill={INK} />
      <g clipPath={`url(#fov-${id})`}>
        <rect width="300" height="300" fill="#fbf6ea" />
        <g filter={blur > 0.05 ? `url(#blur-${id})` : undefined}>{children}</g>
      </g>
      <circle cx="150" cy="150" r="140" fill="none" stroke={INK} strokeWidth="3" />
    </svg>
  );
}

/** Liquid-in-glass thermometer, °C. */
export function Thermometer({ c, min = 0, max = 100, height = 220 }: { c: number; min?: number; max?: number; height?: number }) {
  const top = 16;
  const bottom = 190;
  const y = (v: number) => bottom - ((Math.min(max, Math.max(min, v)) - min) / (max - min)) * (bottom - top);
  const ticks = [];
  for (let v = min; v <= max; v += (max - min) / 10) ticks.push(v);
  return (
    <svg viewBox="0 0 90 220" height={height} aria-label={`Thermometer reading ${c.toFixed(1)} °C`}>
      <rect x="34" y="8" width="16" height="190" rx="8" fill={PAPER} stroke={INK} strokeWidth="1.4" />
      <circle cx="42" cy="200" r="12" fill={WINE} stroke={INK} strokeWidth="1.4" />
      <rect x="39" y={y(c)} width="6" height={200 - y(c)} fill={WINE} />
      {ticks.map((v, i) => (
        <g key={i}>
          <line x1="50" x2="58" y1={y(v)} y2={y(v)} stroke={INK} />
          <text x="60" y={y(v) + 3} fontSize="8" fontFamily="var(--font-mono)" fill={INK}>
            {Math.round(v)}
          </text>
        </g>
      ))}
      {ticks.slice(0, -1).map((v, i) => {
        const step = (max - min) / 50;
        return [1, 2, 3, 4].map((k) => <line key={`${i}-${k}`} x1="50" x2="54" y1={y(v + k * step)} y2={y(v + k * step)} stroke={INK} strokeWidth="0.6" />);
      })}
      <text x="20" y="214" fontSize="8" fontStyle="italic" fill={INK}>
        °C
      </text>
    </svg>
  );
}

/** Petri dish outline with optional agar tint. */
export function Dish({ children, label, tint = '#efe3c4' }: { children?: ReactNode; label: string; tint?: string }) {
  return (
    <svg viewBox="0 0 300 300" width="100%" style={{ maxWidth: 320 }} aria-label={label}>
      <circle cx="150" cy="150" r="138" fill={tint} stroke={INK} strokeWidth="2" />
      <circle cx="150" cy="150" r="130" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.6" />
      <circle cx="150" cy="150" r="138" fill="url(#stipple)" opacity="0.25" />
      {children}
    </svg>
  );
}

/** Horizontal millimetre scale for reading lengths. */
export function HRuler({ x, y, mm, px }: { x: number; y: number; mm: number; px: number }) {
  return (
    <g>
      <rect x={x - 6} y={y} width={mm * px + 12} height="22" fill="#efe5cf" stroke={INK} />
      {Array.from({ length: mm + 1 }, (_, i) => (
        <g key={i}>
          <line x1={x + i * px} x2={x + i * px} y1={y} y2={y + (i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4)} stroke={INK} strokeWidth={i % 10 === 0 ? 1 : 0.5} />
          {i % 10 === 0 && (
            <text x={x + i * px} y={y + 20} fontSize="7" textAnchor="middle" fontFamily="var(--font-mono)" fill={INK}>
              {i / 10}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

/** Ordinary least squares on (x, y) pairs. */
export function linFit(pts: [number, number][]) {
  const n = pts.length;
  if (n < 2) return null;
  const mx = pts.reduce((a, p) => a + p[0], 0) / n;
  const my = pts.reduce((a, p) => a + p[1], 0) / n;
  const sxx = pts.reduce((a, p) => a + (p[0] - mx) ** 2, 0);
  if (sxx === 0) return null;
  const sxy = pts.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0);
  const syy = pts.reduce((a, p) => a + (p[1] - my) ** 2, 0);
  const m = sxy / sxx;
  return { m, b: my - m * mx, r: syy === 0 ? 1 : sxy / Math.sqrt(sxx * syy) };
}

/** Standard scatter chart of one numeric column against the condition, with the condition means joined. */
export function condChart(runs: RunRecord[], key: string, o: { xDomain: [number, number]; yDomain: [number, number]; xLabel: string; yLabel: string; x?: (cond: number) => number; curve?: [number, number][] }) {
  const played = runs.filter((r) => Number.isFinite(Number(r.row[key])));
  const xOf = o.x ?? ((c: number) => c);
  const byCond = new Map<number, number[]>();
  for (const r of played) byCond.set(r.cond, [...(byCond.get(r.cond) ?? []), Number(r.row[key])]);
  const means = [...byCond.entries()].map(([c, v]) => [xOf(c), v.reduce((a, b) => a + b, 0) / v.length] as [number, number]).sort((a, b) => a[0] - b[0]);
  return (
    <Plot xDomain={o.xDomain} yDomain={o.yDomain} width={560} height={280} xLabel={o.xLabel} yLabel={o.yLabel} ariaLabel={`${o.yLabel} against ${o.xLabel}`}>
      {(s) => (
        <g>
          {o.curve && <path d={o.curve.map((p, i) => `${i ? 'L' : 'M'}${s.x(p[0])} ${s.y(p[1])}`).join(' ')} fill="none" stroke={SAGE} strokeWidth="1.6" strokeDasharray="6 4" />}
          {means.length > 1 && <path d={means.map((p, i) => `${i ? 'L' : 'M'}${s.x(p[0])} ${s.y(p[1])}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1.4" opacity="0.6" />}
          {played.map((r, i) => (
            <circle key={i} cx={s.x(xOf(r.cond))} cy={s.y(Number(r.row[key]))} r="5" fill={r.simulated ? CAMEL : WINE} stroke={INK} />
          ))}
        </g>
      )}
    </Plot>
  );
}

/** Pick evenly spaced items for drawing an animated count (e.g. bubbles). */
export const range = (n: number) => Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => i);

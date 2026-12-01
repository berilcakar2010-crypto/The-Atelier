/**
 * Minimal SVG plotting frame in the plate style: ink axes, fine ticks,
 * italic axis titles. Children receive scale functions.
 */
import type { ReactNode } from 'react';
import { niceTicks } from '../lib/stats';

export interface Scales {
  x: (v: number) => number;
  y: (v: number) => number;
  invX: (px: number) => number;
  invY: (py: number) => number;
  w: number;
  h: number;
  pad: { l: number; r: number; t: number; b: number };
}

interface Props {
  xDomain: [number, number];
  yDomain: [number, number];
  width?: number;
  height?: number;
  xLabel?: string;
  yLabel?: string;
  xTicks?: number[];
  yTicks?: number[];
  tickFormat?: (v: number) => string;
  /** Overrides tickFormat for the y axis only. */
  yTickFormat?: (v: number) => string;
  grid?: boolean;
  children: (s: Scales) => ReactNode;
  svgProps?: React.SVGProps<SVGSVGElement>;
  ariaLabel: string;
}

export function Plot({ xDomain, yDomain, width = 640, height = 360, xLabel, yLabel, xTicks, yTicks, tickFormat, yTickFormat, grid = true, children, svgProps, ariaLabel }: Props) {
  const pad = { l: 52, r: 16, t: 14, b: 44 };
  const [x0, x1] = xDomain;
  const [y0, y1] = yDomain;
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const x = (v: number) => pad.l + ((v - x0) / (x1 - x0)) * iw;
  const y = (v: number) => pad.t + ih - ((v - y0) / (y1 - y0)) * ih;
  const invX = (px: number) => x0 + ((px - pad.l) / iw) * (x1 - x0);
  const invY = (py: number) => y0 + ((pad.t + ih - py) / ih) * (y1 - y0);
  const xt = xTicks ?? niceTicks(x0, x1, 8);
  const yt = yTicks ?? niceTicks(y0, y1, 6);
  const f = tickFormat ?? ((v: number) => String(Number(v.toFixed(4))));
  const s: Scales = { x, y, invX, invY, w: width, h: height, pad };
  const zeroX = x0 < 0 && x1 > 0 ? x(0) : null;
  const zeroY = y0 < 0 && y1 > 0 ? y(0) : null;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="chart" role="img" aria-label={ariaLabel} {...svgProps}>
      <defs>
        <clipPath id={`plot-clip-${width}-${height}`}>
          <rect x={pad.l} y={pad.t} width={iw} height={ih} />
        </clipPath>
      </defs>
      {grid && (
        <g stroke="rgba(41,39,35,0.09)" strokeWidth="1">
          {xt.map((t) => (
            <line key={`gx${t}`} x1={x(t)} x2={x(t)} y1={pad.t} y2={pad.t + ih} />
          ))}
          {yt.map((t) => (
            <line key={`gy${t}`} x1={pad.l} x2={pad.l + iw} y1={y(t)} y2={y(t)} />
          ))}
        </g>
      )}
      {zeroX !== null && <line x1={zeroX} x2={zeroX} y1={pad.t} y2={pad.t + ih} stroke="rgba(41,39,35,0.45)" />}
      {zeroY !== null && <line x1={pad.l} x2={pad.l + iw} y1={zeroY} y2={zeroY} stroke="rgba(41,39,35,0.45)" />}
      <g clipPath={`url(#plot-clip-${width}-${height})`}>{children(s)}</g>
      <g stroke="#292723" strokeWidth="1.3" fill="none">
        <line x1={pad.l} x2={pad.l + iw} y1={pad.t + ih} y2={pad.t + ih} />
        <line x1={pad.l} x2={pad.l} y1={pad.t} y2={pad.t + ih} />
        {xt.map((t) => (
          <line key={`tx${t}`} x1={x(t)} x2={x(t)} y1={pad.t + ih} y2={pad.t + ih + 5} />
        ))}
        {yt.map((t) => (
          <line key={`ty${t}`} x1={pad.l - 5} x2={pad.l} y1={y(t)} y2={y(t)} />
        ))}
      </g>
      {xt.map((t) => (
        <text key={`lx${t}`} x={x(t)} y={pad.t + ih + 18} textAnchor="middle">
          {f(t)}
        </text>
      ))}
      {yt.map((t) => (
        <text key={`ly${t}`} x={pad.l - 8} y={y(t) + 4} textAnchor="end">
          {(yTickFormat ?? f)(t)}
        </text>
      ))}
      {xLabel && (
        <text className="axis-title" x={pad.l + iw / 2} y={height - 6} textAnchor="middle">
          {xLabel}
        </text>
      )}
      {yLabel && (
        <text className="axis-title" transform={`translate(13 ${pad.t + ih / 2}) rotate(-90)`} textAnchor="middle">
          {yLabel}
        </text>
      )}
    </svg>
  );
}

export function pathFrom(points: [number, number][], s: Scales): string {
  let d = '';
  let pen = false;
  for (const [a, b] of points) {
    if (!Number.isFinite(b) || !Number.isFinite(a)) {
      pen = false;
      continue;
    }
    d += `${pen ? 'L' : 'M'}${s.x(a).toFixed(2)} ${s.y(b).toFixed(2)}`;
    pen = true;
  }
  return d;
}

export function sample(f: (x: number) => number, lo: number, hi: number, n = 240): [number, number][] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = lo + ((hi - lo) * i) / n;
    return [x, f(x)];
  });
}

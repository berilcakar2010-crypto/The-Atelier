/**
 * Hands-on practical kit: a step-by-step bench game.
 *
 * An experiment is a sequence of short physical actions (pour to a line, keep
 * a water bath in range, grind, drag, time, read an instrument, count). Each
 * action is scored for technique, and the measured result is computed from
 * what the learner actually did, so sloppy technique produces sloppy data,
 * just as at a real bench. Everything is touch-friendly for tablets.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Plot, pathFrom } from '../components/Plot';
import { niceTicks } from '../lib/stats';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface StepResult {
  /** Technique score, 0..1. */
  score: number;
  /** The quantity the action produced (volume poured, time stopped, reading typed…). */
  value: number;
  /** Secondary quantity, e.g. how far from the target a drop landed (in target radii). */
  aux?: number;
  note?: string;
}

export interface RunCtx {
  cond: number;
  condLabel: string;
  results: Record<string, StepResult>;
  /** Random seed fixed for one run, so later steps and the outcome see the same specimen. */
  seed: number;
}

interface StepBase {
  id: string;
  title: string;
  instruction: ReactNode;
  /** The science behind the action, revealed after it is done. */
  why: ReactNode;
}

export type VesselKind = 'tube' | 'cylinder' | 'beaker' | 'tray';

export type Step = StepBase &
  (
    | { kind: 'pour'; vessel: VesselKind; max: number; target: number; tolerance: number; unit: string; rate: number; liquid?: string; label?: string }
    | { kind: 'band'; label: string; unit: string; min: number; max: number; target: number; band: number; seconds: number; start: number; drift: number; tau?: number; control: string }
    | { kind: 'timer'; target: number; tolerance: number; speed: number; unit: string; max: number; render?: (v: number) => ReactNode; startLabel?: string; /** A free stop (e.g. spinning a wheel): always full marks. */ free?: boolean }
    | {
        kind: 'drag';
        width: number;
        height: number;
        scene: ReactNode;
        item: ReactNode;
        start: { x: number; y: number };
        targets: { x: number; y: number; r: number; value?: number }[];
        showTarget?: boolean;
        axis?: 'x' | 'y';
        measure?: (x: number, y: number) => number;
      }
    | { kind: 'scrub'; strokes: number; seconds: number; width: number; height: number; art: (progress: number, p: { x: number; y: number } | null) => ReactNode; axis?: 'x' | 'y' }
    | { kind: 'read'; art: ReactNode; truth: number; tolerance: number; unit: string }
    | { kind: 'choice'; options: { text: string; score: number; why: string }[] }
    | { kind: 'tap'; width: number; height: number; items: { x: number; y: number; r: number; fill: string; isTarget: boolean; art?: ReactNode }[]; background?: ReactNode; targetName: string; blur?: number }
    | { kind: 'react'; length: number; minDelay?: number; maxDelay?: number; distractor?: boolean }
    | {
        kind: 'mark';
        xDomain: [number, number];
        yDomain: [number, number];
        series: [number, number][][];
        xLabel: string;
        yLabel: string;
        scoreAt: (x: number) => number;
        describe: (x: number) => string;
      }
    | {
        kind: 'tune';
        /** Slider: set freely and confirm. Drops: add increments that cannot be taken back (titration, dosing). */
        mode?: 'slider' | 'drops';
        min: number;
        max: number;
        step: number;
        start?: number;
        increments?: number[];
        unit: string;
        control: string;
        art: (v: number) => ReactNode;
        truth: number;
        tolerance: number;
        /** Hide the numeric value so the learner must judge by eye (focus, colour change). */
        hideValue?: boolean;
        describe?: (v: number) => string;
      }
    | { kind: 'sort'; bins: string[]; items: { label: ReactNode; answer: number; why?: string }[] }
  );

export type StepFactory = (ctx: RunCtx) => Step;

/* ------------------------------------------------------------------ */
/* Scoring                                                             */
/* ------------------------------------------------------------------ */

/** 1 at zero error, 0.6 at the tolerance, 0 at three tolerances. */
export function scoreByError(err: number, tol: number): number {
  const e = Math.abs(err) / Math.max(tol, 1e-9);
  if (e <= 1) return 1 - 0.4 * e;
  return Math.max(0, 0.6 * (1 - (e - 1) / 2));
}

export function grade(score: number): { label: string; cls: string } {
  if (score >= 0.9) return { label: 'Perfect!', cls: 'perfect' };
  if (score >= 0.7) return { label: 'Great', cls: 'great' };
  if (score >= 0.45) return { label: 'Good', cls: 'good' };
  return { label: 'Oops…', cls: 'oops' };
}

export type Medal = 'gold' | 'silver' | 'bronze' | 'none';
export function medalFor(avg: number): Medal {
  if (avg >= 0.85) return 'gold';
  if (avg >= 0.65) return 'silver';
  if (avg >= 0.4) return 'bronze';
  return 'none';
}
export const MEDAL_TEXT: Record<Medal, string> = {
  gold: 'Gold: master experimenter',
  silver: 'Silver: steady hands',
  bronze: 'Bronze: data collected',
  none: 'Messy bench: try again',
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Prevents the long-press menu and text selection that would interrupt touch play. */
const holdProps = {
  onContextMenu: (e: React.SyntheticEvent) => e.preventDefault(),
  style: { touchAction: 'none' as const, userSelect: 'none' as const, WebkitUserSelect: 'none' as const },
};

function svgPoint(svg: SVGSVGElement, clientX: number, clientY: number) {
  const m = svg.getScreenCTM();
  if (!m) return { x: 0, y: 0 };
  const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
  return { x: p.x, y: p.y };
}

/* ------------------------------------------------------------------ */
/* Shared art                                                          */
/* ------------------------------------------------------------------ */

const INK = '#292723';

/** A graduated vessel drawn in the plate style. `level` is 0..1 of capacity. */
export function Vessel({ kind, level, max, unit, liquid = 'rgba(133,139,114,0.45)', foam = 0, width = 120, height = 220, label }: { kind: VesselKind; level: number; max: number; unit: string; liquid?: string; foam?: number; width?: number; height?: number; label?: string }) {
  const geo = {
    tube: { x: 40, w: 40, top: 20, bottom: 200, round: true, ticks: 10 },
    cylinder: { x: 36, w: 48, top: 20, bottom: 196, round: false, ticks: 10 },
    beaker: { x: 14, w: 92, top: 50, bottom: 196, round: false, ticks: 5 },
    tray: { x: 6, w: 108, top: 150, bottom: 196, round: false, ticks: 2 },
  }[kind];
  const innerH = geo.bottom - geo.top;
  const fillH = clamp(level, 0, 1.05) * innerH;
  const foamH = clamp(foam, 0, 1.2) * innerH;
  const yFill = geo.bottom - fillH;
  const id = `clip-${kind}-${width}`;
  const tickEvery = max / geo.ticks;
  return (
    <svg viewBox="0 0 120 220" width={width} height={height} aria-label={label ?? `${kind} holding ${(level * max).toFixed(1)} ${unit}`}>
      <defs>
        <clipPath id={id}>
          {geo.round ? (
            <path d={`M${geo.x} ${geo.top} V${geo.bottom - geo.w / 2} a${geo.w / 2} ${geo.w / 2} 0 0 0 ${geo.w} 0 V${geo.top} Z`} />
          ) : (
            <rect x={geo.x} y={geo.top} width={geo.w} height={innerH} />
          )}
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={geo.x} y={yFill} width={geo.w} height={fillH + 30} fill={liquid} />
        <rect x={geo.x} y={yFill} width={geo.w} height={fillH + 30} fill="url(#hatch-light)" opacity="0.6" />
        {foamH > 0 && (
          <g>
            <rect x={geo.x} y={yFill - foamH} width={geo.w} height={foamH} fill="#f7f2e8" />
            <rect x={geo.x} y={yFill - foamH} width={geo.w} height={foamH} fill="url(#stipple)" opacity="0.55" />
          </g>
        )}
        {fillH > 0 && <line x1={geo.x} x2={geo.x + geo.w} y1={yFill} y2={yFill} stroke={INK} strokeWidth="1" opacity="0.7" />}
      </g>
      {/* glass */}
      <g fill="none" stroke={INK} strokeWidth="1.6">
        {geo.round ? (
          <path d={`M${geo.x} ${geo.top - 6} V${geo.bottom - geo.w / 2} a${geo.w / 2} ${geo.w / 2} 0 0 0 ${geo.w} 0 V${geo.top - 6}`} />
        ) : (
          <path d={`M${geo.x} ${geo.top - 8} V${geo.bottom} H${geo.x + geo.w} V${geo.top - 8}`} />
        )}
        {kind === 'cylinder' && <path d={`M${geo.x - 12} ${geo.bottom + 10} H${geo.x + geo.w + 12} M${geo.x} ${geo.bottom} L${geo.x - 6} ${geo.bottom + 10} M${geo.x + geo.w} ${geo.bottom} L${geo.x + geo.w + 6} ${geo.bottom + 10}`} />}
      </g>
      {/* graduations */}
      <g stroke={INK} strokeWidth="0.8" fontSize="8" fontFamily="var(--font-mono)">
        {Array.from({ length: geo.ticks * 2 + 1 }, (_, i) => {
          const v = (i / 2) * tickEvery;
          const y = geo.bottom - (v / max) * innerH;
          const major = i % 2 === 0;
          if (kind === 'tube' && y > geo.bottom - geo.w / 2) return null;
          return (
            <g key={i}>
              <line x1={geo.x + geo.w} x2={geo.x + geo.w - (major ? 10 : 5)} y1={y} y2={y} />
              {major && i > 0 && (
                <text x={geo.x + geo.w + 3} y={y + 3} stroke="none" fill={INK}>
                  {Number(v.toFixed(2))}
                </text>
              )}
            </g>
          );
        })}
      </g>
      <text x="60" y="216" textAnchor="middle" fontSize="9" fill={INK} fontStyle="italic">
        {unit}
      </text>
    </svg>
  );
}

/** A vertical millimetre ruler. `px` is how many SVG units one mm occupies. */
export function Ruler({ x, y, mm, px, flip }: { x: number; y: number; mm: number; px: number; flip?: boolean }) {
  return (
    <g>
      <rect x={x} y={y - mm * px - 4} width={22} height={mm * px + 8} fill="#efe5cf" stroke={INK} strokeWidth="1" />
      {Array.from({ length: mm + 1 }, (_, i) => {
        const yy = y - i * px;
        const len = i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4;
        return (
          <g key={i}>
            <line x1={flip ? x + 22 - len : x} x2={flip ? x + 22 : x + len} y1={yy} y2={yy} stroke={INK} strokeWidth={i % 10 === 0 ? 1 : 0.6} />
            {i % 10 === 0 && (
              <text x={flip ? x + 2 : x + 13} y={yy + 3} fontSize="6.5" fontFamily="var(--font-mono)" fill={INK}>
                {i / 10}
              </text>
            )}
          </g>
        );
      })}
      <text x={x + 11} y={y + 12} fontSize="6.5" textAnchor="middle" fill={INK} fontStyle="italic">
        cm
      </text>
    </g>
  );
}

/** Digital balance showing a mass. */
export function Balance({ grams, item }: { grams: number; item?: ReactNode }) {
  return (
    <svg viewBox="0 0 220 150" width="100%" style={{ maxWidth: 300 }} aria-label="Electronic balance">
      <rect x="20" y="70" width="180" height="62" rx="6" fill="#ebe2d0" stroke={INK} strokeWidth="1.6" />
      <rect x="20" y="70" width="180" height="62" rx="6" fill="url(#hatch-light)" opacity="0.4" />
      <ellipse cx="110" cy="66" rx="62" ry="8" fill="#f7f2e8" stroke={INK} strokeWidth="1.4" />
      {item && <g transform="translate(110 58)">{item}</g>}
      <rect x="58" y="88" width="104" height="30" fill="#292723" stroke={INK} />
      <text x="152" y="110" textAnchor="end" fontFamily="var(--font-mono)" fontSize="18" fill="#d8c5a7">
        {grams.toFixed(2)}
      </text>
      <text x="158" y="110" fontFamily="var(--font-mono)" fontSize="9" fill="#d8c5a7">
        g
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Widgets                                                             */
/* ------------------------------------------------------------------ */

type Done = (r: StepResult) => void;

function PourWidget({ s, onDone }: { s: Extract<Step, { kind: 'pour' }>; onDone: Done }) {
  const [vol, setVol] = useState(0);
  const [pouring, setPouring] = useState(false);
  const volRef = useRef(0);
  const raf = useRef(0);
  const held = useRef(0);
  const last = useRef(0);

  const stop = () => {
    cancelAnimationFrame(raf.current);
    setPouring(false);
  };
  const tick = (t: number) => {
    const dt = Math.min(0.05, (t - last.current) / 1000);
    last.current = t;
    const h = (t - held.current) / 1000;
    // The bottle tips further the longer you hold, so flow speeds up.
    const rate = s.rate * (0.2 + Math.min(1.4, h * 0.8));
    volRef.current = Math.min(s.max * 1.05, volRef.current + rate * dt);
    setVol(volRef.current);
    if (volRef.current >= s.max * 1.05) return stop();
    raf.current = requestAnimationFrame(tick);
  };
  const start = (e: React.PointerEvent) => {
    e.preventDefault();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    held.current = last.current = performance.now();
    setPouring(true);
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const finish = () => {
    stop();
    const v = volRef.current;
    if (v > s.max) return onDone({ score: 0, value: s.max, note: `It overflowed! The ${s.vessel} holds only ${s.max} ${s.unit}.` });
    onDone({ score: scoreByError(v - s.target, s.tolerance), value: v, note: `You poured ${v.toFixed(s.max >= 20 ? 1 : 2)} ${s.unit} (target ${s.target} ${s.unit}).` });
  };

  return (
    <div className="pk-pour">
      <div className="pk-pour-art">
        <svg viewBox="0 0 120 60" width="120" height="60" aria-hidden="true">
          <g transform={`rotate(${pouring ? 62 : 15} 80 40)`} style={{ transition: 'transform 0.25s' }}>
            <path d="M66 6 h28 v8 l8 10 v30 h-44 v-30 l8 -10z" fill="#f7f2e8" stroke={INK} strokeWidth="1.5" />
            <rect x="58" y="34" width="44" height="20" fill={s.liquid ?? 'rgba(133,139,114,0.45)'} />
            <text x="80" y="30" fontSize="7" textAnchor="middle" fill={INK} fontStyle="italic">
              {s.label ?? ''}
            </text>
          </g>
          {pouring && <path d="M60 56 Q58 58 60 60" stroke={s.liquid ?? '#858b72'} strokeWidth="4" fill="none" />}
        </svg>
        <div style={{ position: 'relative' }}>
          {pouring && <div className="pk-stream" style={{ background: s.liquid ?? 'rgba(133,139,114,0.7)' }} />}
          <Vessel kind={s.vessel} level={vol / s.max} max={s.max} unit={s.unit} liquid={s.liquid} />
        </div>
      </div>
      <div className="pk-controls">
        <button type="button" className={`pk-hold ${pouring ? 'active' : ''}`} onPointerDown={start} onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop} {...holdProps}>
          {pouring ? 'Pouring…' : 'Hold to pour'}
        </button>
        <button type="button" className="btn primary" disabled={vol === 0 || pouring} onClick={finish}>
          That’s the line, done
        </button>
        <p className="tiny muted" style={{ margin: 0 }}>
          The longer you hold, the faster it flows. Short taps give fine control. Read the bottom of the meniscus against the scale.
        </p>
      </div>
    </div>
  );
}

function BandWidget({ s, onDone }: { s: Extract<Step, { kind: 'band' }>; onDone: Done }) {
  const [control, setControl] = useState(s.start);
  const [v, setV] = useState(s.start);
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);
  const ctl = useRef(s.start);
  const val = useRef(s.start);
  const inBand = useRef(0);
  const raf = useRef(0);
  const last = useRef(0);
  const t0 = useRef(0);
  const phase = useRef(Math.random() * 6);
  const tau = s.tau ?? 0.7;

  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last.current) / 1000);
    last.current = now;
    const el = (now - t0.current) / 1000;
    const drift = s.drift * (Math.sin(el * 1.1 + phase.current) + 0.6 * Math.sin(el * 2.7 + 2 * phase.current));
    val.current += (ctl.current + drift - val.current) * (dt / tau);
    if (Math.abs(val.current - s.target) <= s.band) inBand.current += dt;
    setV(val.current);
    setT(el);
    if (el >= s.seconds) {
      setRunning(false);
      const frac = inBand.current / s.seconds;
      onDone({ score: clamp(frac / 0.85, 0, 1), value: val.current, aux: frac, note: `In range for ${(frac * 100).toFixed(0)}% of the time.` });
      return;
    }
    raf.current = requestAnimationFrame(loop);
  };
  const begin = () => {
    setRunning(true);
    last.current = t0.current = performance.now();
    raf.current = requestAnimationFrame(loop);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const span = s.max - s.min;
  const yOf = (x: number) => 190 - ((x - s.min) / span) * 170;
  const ok = Math.abs(v - s.target) <= s.band;
  return (
    <div className="pk-band">
      <svg viewBox="0 0 140 210" width="140" height="210" aria-label={`${s.label}: ${v.toFixed(1)} ${s.unit}`}>
        <rect x="52" y="14" width="28" height="182" rx="14" fill="#f7f2e8" stroke={INK} strokeWidth="1.5" />
        <rect x="52" y={yOf(s.target + s.band)} width="28" height={yOf(s.target - s.band) - yOf(s.target + s.band)} fill="rgba(133,139,114,0.35)" />
        <rect x="52" y={yOf(s.target + s.band)} width="28" height={yOf(s.target - s.band) - yOf(s.target + s.band)} fill="url(#hatch-sage)" opacity="0.6" />
        <rect x="62" y={yOf(clamp(v, s.min, s.max))} width="8" height={196 - yOf(clamp(v, s.min, s.max))} fill="#74313d" />
        {niceTicks(s.min, s.max, 9).filter((x) => x >= s.min && x <= s.max).map((x, i) => {
          return (
            <g key={i}>
              <line x1="80" x2="88" y1={yOf(x)} y2={yOf(x)} stroke={INK} />
              <text x="91" y={yOf(x) + 3} fontSize="8" fontFamily="var(--font-mono)" fill={INK}>
                {Number(x.toFixed(1))}
              </text>
            </g>
          );
        })}
        <text x="66" y="208" textAnchor="middle" fontSize="8" fill={INK} fontStyle="italic">
          {s.unit}
        </text>
      </svg>
      <div className="pk-controls">
        <div className={`pk-readout ${ok ? 'ok' : ''}`}>
          {s.label}: <strong>{v.toFixed(1)}</strong> {s.unit} {running && <span className="muted">· {Math.max(0, s.seconds - t).toFixed(1)} s left</span>}
        </div>
        <label className="slider" {...holdProps}>
          <span className="slider-label">{s.control}</span>
          <span className="slider-value">{control.toFixed(0)}</span>
          <input
            type="range"
            min={s.min}
            max={s.max}
            step="any"
            value={control}
            disabled={!running}
            onChange={(e) => {
              ctl.current = Number(e.target.value);
              setControl(ctl.current);
            }}
          />
        </label>
        {!running && t === 0 && (
          <button type="button" className="btn primary" onClick={begin}>
            Start ({s.seconds} s)
          </button>
        )}
        <p className="tiny muted" style={{ margin: 0 }}>
          Keep the reading inside the shaded band ({s.target - s.band}–{s.target + s.band} {s.unit}). The reading lags behind your control and drifts, so correct early.
        </p>
      </div>
    </div>
  );
}

function Stopwatch({ v, max, unit }: { v: number; max: number; unit: string }) {
  const a = ((v % max) / max) * 2 * Math.PI;
  return (
    <svg viewBox="0 0 160 170" width="170" height="180" aria-label="Stopwatch">
      <rect x="72" y="2" width="16" height="12" fill="#ebe2d0" stroke={INK} />
      <circle cx="80" cy="92" r="70" fill="#f7f2e8" stroke={INK} strokeWidth="2" />
      <circle cx="80" cy="92" r="64" fill="none" stroke={INK} strokeWidth="0.6" />
      {Array.from({ length: 60 }, (_, i) => {
        const ang = (i / 60) * 2 * Math.PI;
        const r1 = i % 5 === 0 ? 52 : 58;
        return <line key={i} x1={80 + Math.sin(ang) * r1} y1={92 - Math.cos(ang) * r1} x2={80 + Math.sin(ang) * 64} y2={92 - Math.cos(ang) * 64} stroke={INK} strokeWidth={i % 5 === 0 ? 1.4 : 0.6} />;
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const ang = (i / 12) * 2 * Math.PI;
        return (
          <text key={i} x={80 + Math.sin(ang) * 42} y={95 - Math.cos(ang) * 42} fontSize="9" textAnchor="middle" fontFamily="var(--font-mono)" fill={INK}>
            {Math.round((i / 12) * max)}
          </text>
        );
      })}
      <line x1="80" y1="92" x2={80 + Math.sin(a) * 60} y2={92 - Math.cos(a) * 60} stroke="#74313d" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="80" cy="92" r="4" fill={INK} />
      <text x="80" y="128" textAnchor="middle" fontSize="8" fontStyle="italic" fill={INK}>
        {unit}
      </text>
    </svg>
  );
}

function TimerWidget({ s, onDone }: { s: Extract<Step, { kind: 'timer' }>; onDone: Done }) {
  const [v, setV] = useState(0);
  const [running, setRunning] = useState(false);
  const val = useRef(0);
  const raf = useRef(0);
  const last = useRef(0);
  const stopAt = (x: number) => {
    cancelAnimationFrame(raf.current);
    setRunning(false);
    if (s.free) return onDone({ score: 1, value: x, note: 'Stopped.' });
    onDone({ score: scoreByError(x - s.target, s.tolerance), value: x, note: `Stopped at ${x.toFixed(s.target < 20 ? 2 : 1)} ${s.unit} (target ${Number(s.target.toFixed(2))} ${s.unit}).` });
  };
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last.current) / 1000);
    last.current = now;
    val.current += s.speed * dt;
    setV(val.current);
    if (val.current >= s.max) return stopAt(s.max);
    raf.current = requestAnimationFrame(loop);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return (
    <div className="pk-timer">
      {s.render ? s.render(v) : <Stopwatch v={v} max={s.max} unit={s.unit} />}
      <div className="pk-controls">
        {!running && v === 0 ? (
          <button
            type="button"
            className="pk-hold"
            onClick={() => {
              setRunning(true);
              last.current = performance.now();
              raf.current = requestAnimationFrame(loop);
            }}
          >
            {s.startLabel ?? 'Start'}
          </button>
        ) : (
          <button type="button" className="pk-hold active" disabled={!running} onClick={() => stopAt(val.current)}>
            Stop!
          </button>
        )}
        <p className="tiny muted" style={{ margin: 0 }}>
          {s.free ? 'Stop whenever you like.' : <>Time runs {s.speed > 1 ? `${Number(s.speed.toFixed(1))}× faster than real time` : s.speed === 1 ? 'in real time' : `at ${Number(s.speed.toFixed(2))} ${s.unit} per second`}. Stop as close to the moment as you can.</>}
        </p>
      </div>
    </div>
  );
}

function DragWidget({ s, onDone }: { s: Extract<Step, { kind: 'drag' }>; onDone: Done }) {
  const svg = useRef<SVGSVGElement>(null);
  const [pos, setPos] = useState(s.start);
  const [dragging, setDragging] = useState(false);
  const off = useRef({ x: 0, y: 0 });
  const [hint, setHint] = useState('');

  const down = (e: React.PointerEvent) => {
    if (!svg.current) return;
    e.preventDefault();
    svg.current.setPointerCapture(e.pointerId);
    const p = svgPoint(svg.current, e.clientX, e.clientY);
    off.current = { x: p.x - pos.x, y: p.y - pos.y };
    setDragging(true);
  };
  const move = (e: React.PointerEvent) => {
    if (!dragging || !svg.current) return;
    const p = svgPoint(svg.current, e.clientX, e.clientY);
    setPos({
      x: s.axis === 'y' ? s.start.x : clamp(p.x - off.current.x, 0, s.width),
      y: s.axis === 'x' ? s.start.y : clamp(p.y - off.current.y, 0, s.height),
    });
  };
  const up = () => {
    if (!dragging) return;
    setDragging(false);
    let best = -1;
    let bestD = Infinity;
    s.targets.forEach((t, i) => {
      const d = Math.hypot(pos.x - t.x, pos.y - t.y);
      if (d < t.r * 3 && d < bestD) {
        best = i;
        bestD = d;
      }
    });
    if (best < 0) {
      setHint('Not quite there. Drag it onto the target.');
      setPos(s.start);
      return;
    }
    const t = s.targets[best];
    const value = s.measure ? s.measure(pos.x, pos.y) : t.value ?? best;
    onDone({ score: best === 0 ? scoreByError(bestD, t.r) : 0, value, aux: bestD / t.r });
  };

  return (
    <div className="pk-drag">
      <svg ref={svg} viewBox={`0 0 ${s.width} ${s.height}`} className="pk-stage" onPointerMove={move} onPointerUp={up} onPointerCancel={up} {...holdProps}>
        {s.scene}
        {s.showTarget !== false &&
          s.targets.slice(0, 1).map((t, i) => <circle key={i} cx={t.x} cy={t.y} r={t.r} fill="none" stroke="#74313d" strokeDasharray="4 3" strokeWidth="1.4" className="pk-target" />)}
        <g transform={`translate(${pos.x} ${pos.y})`} onPointerDown={down} style={{ cursor: dragging ? 'grabbing' : 'grab' }}>
          <circle r="34" fill="transparent" />
          {s.item}
        </g>
      </svg>
      <p className="tiny muted" style={{ margin: 0 }}>{hint || 'Drag with your finger or mouse and let go on the spot.'}</p>
    </div>
  );
}

function ScrubWidget({ s, onDone }: { s: Extract<Step, { kind: 'scrub' }>; onDone: Done }) {
  const svg = useRef<SVGSVGElement>(null);
  const [strokes, setStrokes] = useState(0);
  const [p, setP] = useState<{ x: number; y: number } | null>(null);
  const [left, setLeft] = useState(s.seconds);
  const [finished, setFinished] = useState(false);
  const active = useRef(false);
  const lastC = useRef(0);
  const dir = useRef(0);
  const travel = useRef(0);
  const count = useRef(0);
  const started = useRef(0);
  const timer = useRef<number>();
  const axis = s.axis ?? 'x';

  const end = (n: number) => {
    if (finished) return;
    window.clearInterval(timer.current);
    setFinished(true);
    const progress = clamp(n / s.strokes, 0, 1);
    onDone({ score: progress, value: progress, note: `${n} of ${s.strokes} strokes.` });
  };
  useEffect(() => () => window.clearInterval(timer.current), []);

  const down = (e: React.PointerEvent) => {
    if (!svg.current || finished) return;
    e.preventDefault();
    svg.current.setPointerCapture(e.pointerId);
    active.current = true;
    const q = svgPoint(svg.current, e.clientX, e.clientY);
    lastC.current = axis === 'x' ? q.x : q.y;
    setP(q);
    if (!started.current) {
      started.current = performance.now();
      timer.current = window.setInterval(() => {
        const rem = s.seconds - (performance.now() - started.current) / 1000;
        setLeft(Math.max(0, rem));
        if (rem <= 0) end(count.current);
      }, 100);
    }
  };
  const move = (e: React.PointerEvent) => {
    if (!active.current || !svg.current || finished) return;
    const q = svgPoint(svg.current, e.clientX, e.clientY);
    setP(q);
    const c = axis === 'x' ? q.x : q.y;
    const d = c - lastC.current;
    lastC.current = c;
    if (Math.abs(d) < 0.5) return;
    const sd = Math.sign(d);
    if (sd !== dir.current) {
      if (travel.current >= 28) {
        count.current += 1;
        setStrokes(count.current);
        if (count.current >= s.strokes) end(count.current);
      }
      dir.current = sd;
      travel.current = 0;
    }
    travel.current += Math.abs(d);
  };
  const up = () => {
    active.current = false;
  };
  const progress = clamp(strokes / s.strokes, 0, 1);
  return (
    <div className="pk-scrub">
      <svg ref={svg} viewBox={`0 0 ${s.width} ${s.height}`} className="pk-stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} {...holdProps}>
        {s.art(progress, p)}
      </svg>
      <div className="pk-meter" aria-label={`Progress ${Math.round(progress * 100)}%`}>
        <div style={{ width: `${progress * 100}%` }} />
      </div>
      <p className="tiny muted" style={{ margin: 0 }}>
        {strokes}/{s.strokes} strokes · {left.toFixed(1)} s left. Rub {axis === 'x' ? 'side to side' : 'up and down'} quickly with your finger.
      </p>
    </div>
  );
}

function ReadWidget({ s, onDone }: { s: Extract<Step, { kind: 'read' }>; onDone: Done }) {
  const [text, setText] = useState('');
  const n = Number(text.replace(',', '.'));
  const valid = text.trim() !== '' && Number.isFinite(n);
  return (
    <div className="pk-read">
      <div className="pk-read-art">{s.art}</div>
      <form
        className="pk-controls"
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          onDone({ score: scoreByError(n - s.truth, s.tolerance), value: n, note: `You recorded ${n} ${s.unit}; the true value was ${Number(s.truth.toFixed(4))} ${s.unit}.` });
        }}
      >
        <label className="field">
          <span>Your reading ({s.unit})</span>
          <input inputMode="decimal" value={text} onChange={(e) => setText(e.target.value)} autoFocus style={{ fontSize: '1.2rem', maxWidth: 180 }} />
        </label>
        <button className="btn primary" disabled={!valid}>
          Record it
        </button>
      </form>
    </div>
  );
}

function ChoiceWidget({ s, onDone }: { s: Extract<Step, { kind: 'choice' }>; onDone: Done }) {
  return (
    <div className="pk-choice">
      {s.options.map((o, i) => (
        <button key={i} type="button" className="btn pk-option" onClick={() => onDone({ score: o.score, value: i, note: o.why })}>
          {o.text}
        </button>
      ))}
    </div>
  );
}

function TapWidget({ s, onDone }: { s: Extract<Step, { kind: 'tap' }>; onDone: Done }) {
  const [marked, setMarked] = useState<Set<number>>(new Set());
  const targets = s.items.filter((i) => i.isTarget).length;
  const finish = () => {
    let tp = 0;
    let fp = 0;
    marked.forEach((i) => (s.items[i].isTarget ? tp++ : fp++));
    const score = targets === 0 ? (fp === 0 ? 1 : 0) : clamp((tp - fp) / targets, 0, 1);
    onDone({ score, value: marked.size, note: `You counted ${marked.size}; there were ${targets} ${s.targetName}${fp ? ` (${fp} marked by mistake)` : ''}${targets - tp ? ` and ${targets - tp} missed` : ''}.` });
  };
  return (
    <div className="pk-tap">
      <svg viewBox={`0 0 ${s.width} ${s.height}`} className="pk-stage" {...holdProps}>
        {s.blur ? (
          <defs>
            <filter id="tap-blur" x="-5%" y="-5%" width="110%" height="110%">
              <feGaussianBlur stdDeviation={s.blur} />
            </filter>
          </defs>
        ) : null}
        <g filter={s.blur ? 'url(#tap-blur)' : undefined}>
          {s.background}
          {s.items.map((it, i) => (it.art ? <g key={i} transform={`translate(${it.x} ${it.y})`}>{it.art}</g> : null))}
        </g>
        {s.items.map((it, i) => (
          <g
            key={i}
            onClick={() =>
              setMarked((m) => {
                const n = new Set(m);
                if (n.has(i)) n.delete(i);
                else n.add(i);
                return n;
              })
            }
            style={{ cursor: 'pointer' }}
          >
            <circle cx={it.x} cy={it.y} r={it.r + 4} fill="transparent" />
            {!it.art && <circle cx={it.x} cy={it.y} r={it.r} fill={it.fill} stroke={INK} strokeWidth="0.9" />}
            {!it.art && <circle cx={it.x - it.r * 0.35} cy={it.y - it.r * 0.35} r={it.r * 0.25} fill="#fff" opacity="0.5" />}
            {it.art && marked.has(i) && <circle cx={it.x} cy={it.y} r={it.r} fill="none" stroke="#74313d" strokeWidth="2.4" />}
            {marked.has(i) && <path d={`M${it.x - 5} ${it.y} l4 4 l7 -8`} stroke={it.art ? '#74313d' : '#f7f2e8'} strokeWidth="2.6" fill="none" />}
          </g>
        ))}
      </svg>
      <div className="row">
        <span className="pk-readout">Marked: {marked.size}</span>
        <button type="button" className="btn primary" onClick={finish}>
          Done counting
        </button>
      </div>
    </div>
  );
}

function MarkWidget({ s, onDone }: { s: Extract<Step, { kind: 'mark' }>; onDone: Done }) {
  const [x, setX] = useState<number | null>(null);
  const inv = useRef<((px: number) => number) | null>(null);
  const svgRef = useRef<HTMLDivElement>(null);
  const pick = (e: React.PointerEvent) => {
    const svg = svgRef.current?.querySelector('svg');
    if (!svg || !inv.current) return;
    const p = svgPoint(svg, e.clientX, e.clientY);
    setX(clamp(inv.current(p.x), s.xDomain[0], s.xDomain[1]));
  };
  return (
    <div className="pk-mark">
      <div ref={svgRef} onPointerDown={pick} {...holdProps}>
        <Plot xDomain={s.xDomain} yDomain={s.yDomain} width={560} height={300} xLabel={s.xLabel} yLabel={s.yLabel} ariaLabel="Tap the graph to mark a moment">
          {(sc) => {
            inv.current = sc.invX;
            return (
              <g>
                {s.series.map((pts, i) => (
                  <path key={i} d={pathFrom(pts, sc)} fill="none" stroke={i === 0 ? '#74313d' : '#858b72'} strokeWidth="2.2" />
                ))}
                {x !== null && <line x1={sc.x(x)} x2={sc.x(x)} y1={sc.pad.t} y2={sc.h - sc.pad.b} stroke="#292723" strokeDasharray="5 4" strokeWidth="1.5" />}
              </g>
            );
          }}
        </Plot>
      </div>
      <div className="row">
        <span className="pk-readout">{x === null ? 'Tap on the graph.' : s.describe(x)}</span>
        <button type="button" className="btn primary" disabled={x === null} onClick={() => x !== null && onDone({ score: s.scoreAt(x), value: x })}>
          Confirm
        </button>
      </div>
    </div>
  );
}

function TuneWidget({ s, onDone }: { s: Extract<Step, { kind: 'tune' }>; onDone: Done }) {
  const [v, setV] = useState(s.start ?? s.min);
  const drops = s.mode === 'drops';
  const digits = s.step >= 1 ? 0 : s.step >= 0.1 ? 1 : 2;
  const finish = () => {
    const err = v - s.truth;
    onDone({
      score: scoreByError(err, s.tolerance),
      value: v,
      note: s.describe ? s.describe(v) : `You set ${v.toFixed(digits)} ${s.unit}; the best value was ${Number(s.truth.toFixed(3))} ${s.unit}.`,
    });
  };
  return (
    <div className="pk-tune">
      <div className="pk-read-art">{s.art(v)}</div>
      <div className="pk-controls">
        {!s.hideValue && (
          <div className="pk-readout">
            {s.control}: <strong>{v.toFixed(digits)}</strong> {s.unit}
          </div>
        )}
        {drops ? (
          <div className="row">
            {(s.increments ?? [s.step]).map((inc) => (
              <button key={inc} type="button" className="btn" disabled={v >= s.max} onClick={() => setV((x) => Math.min(s.max, +(x + inc).toFixed(6)))}>
                + {inc} {s.unit}
              </button>
            ))}
          </div>
        ) : (
          <label className="slider" {...holdProps}>
            <span className="slider-label">{s.control}</span>
            <span className="slider-value">{s.hideValue ? '' : v.toFixed(digits)}</span>
            <input type="range" min={s.min} max={s.max} step={s.step} value={v} onChange={(e) => setV(Number(e.target.value))} />
          </label>
        )}
        <button type="button" className="btn primary" onClick={finish} disabled={drops && v === (s.start ?? s.min)}>
          {drops ? 'Stop here, that’s the end point' : 'Set, confirm'}
        </button>
      </div>
    </div>
  );
}

function SortWidget({ s, onDone }: { s: Extract<Step, { kind: 'sort' }>; onDone: Done }) {
  const [picks, setPicks] = useState<(number | null)[]>(() => s.items.map(() => null));
  const all = picks.every((p) => p !== null);
  const finish = () => {
    const wrong = s.items.map((it, i) => ({ it, i })).filter(({ it, i }) => picks[i] !== it.answer);
    const right = s.items.length - wrong.length;
    onDone({
      score: right / s.items.length,
      value: right,
      note: wrong.length
        ? `${right} of ${s.items.length} sorted correctly. ` + wrong.map(({ it }) => it.why ?? '').filter(Boolean).join(' ')
        : `All ${s.items.length} sorted correctly.`,
    });
  };
  return (
    <div className="pk-sort">
      {s.items.map((it, i) => (
        <div key={i} className="pk-sort-row">
          <div className="pk-sort-item small">{it.label}</div>
          <div className="pk-sort-bins">
            {s.bins.map((b, j) => (
              <button key={b} type="button" className={`pk-cond ${picks[i] === j ? 'active' : ''}`} onClick={() => setPicks((p) => p.map((x, k) => (k === i ? j : x)))}>
                {b}
              </button>
            ))}
          </div>
        </div>
      ))}
      <button type="button" className="btn primary" disabled={!all} onClick={finish}>
        {all ? 'Check my sorting' : `Sort all ${s.items.length} items`}
      </button>
    </div>
  );
}

const G = 981; // cm/s²

function ReactWidget({ s, onDone }: { s: Extract<Step, { kind: 'react' }>; onDone: Done }) {
  const [phase, setPhase] = useState<'idle' | 'wait' | 'fall' | 'done'>('idle');
  const [drop, setDrop] = useState(0);
  const t0 = useRef(0);
  const raf = useRef(0);
  const timer = useRef<number>();
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      window.clearTimeout(timer.current);
    },
    [],
  );
  const loop = (now: number) => {
    const t = (now - t0.current) / 1000;
    const d = 0.5 * G * t * t;
    setDrop(d);
    if (d >= s.length) {
      setPhase('done');
      onDone({ score: 0.3, value: s.length, aux: Math.sqrt((2 * s.length) / G), note: `Missed! The ruler fell its full ${s.length} cm. Your reaction time was more than ${Math.sqrt((2 * s.length) / G).toFixed(3)} s.` });
      return;
    }
    raf.current = requestAnimationFrame(loop);
  };
  const ready = () => {
    setPhase('wait');
    setDrop(0);
    const lo = s.minDelay ?? 1.2;
    const hi = s.maxDelay ?? 3.5;
    timer.current = window.setTimeout(() => {
      setPhase('fall');
      t0.current = performance.now();
      raf.current = requestAnimationFrame(loop);
    }, (lo + Math.random() * (hi - lo)) * 1000);
  };
  const grab = () => {
    if (phaseRef.current === 'wait') {
      window.clearTimeout(timer.current);
      setPhase('done');
      onDone({ score: 0, value: NaN, note: 'False start: you grabbed before the ruler was released. Redo the step and wait for it to move.' });
      return;
    }
    if (phaseRef.current !== 'fall') return;
    cancelAnimationFrame(raf.current);
    const t = (performance.now() - t0.current) / 1000;
    const d = Math.min(s.length, 0.5 * G * t * t);
    setDrop(d);
    setPhase('done');
    onDone({ score: 1, value: d, aux: t, note: `Caught at ${d.toFixed(1)} cm. The clock says ${t.toFixed(3)} s.` });
  };
  const scale = 190 / s.length;
  const FY = 212;
  return (
    <div className="pk-timer">
      <svg viewBox="0 0 200 250" width="200" height="250" aria-label="Falling ruler between finger and thumb" onPointerDown={grab} {...holdProps}>
        <defs>
          <clipPath id="react-clip">
            <rect x="0" y="0" width="200" height="250" />
          </clipPath>
        </defs>
        <g clipPath="url(#react-clip)">
          <g transform={`translate(0 ${drop * scale})`}>
            <rect x="85" y={FY - s.length * scale - 6} width="30" height={s.length * scale + 12} fill="#efe5cf" stroke={INK} />
            {Array.from({ length: s.length + 1 }, (_, m) => {
              const y = FY - m * scale;
              const major = m % 5 === 0;
              return (
                <g key={m}>
                  <line x1="85" x2={major ? 96 : 90} y1={y} y2={y} stroke={INK} strokeWidth={major ? 0.9 : 0.4} />
                  {m % 10 === 0 && (
                    <text x="98" y={y + 3} fontSize="7" fontFamily="var(--font-mono)" fill={INK}>
                      {m}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </g>
        <path d="M40 215 q30 -14 44 0 M156 215 q-30 -14 -44 0" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.8" />
        <line x1="70" x2="130" y1="212" y2="212" stroke="#74313d" strokeDasharray="3 3" />
        {s.distractor && phase !== 'idle' && (
          <g>
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx="30" cy={40 + k * 30} r="6" fill="#c4a47c" stroke={INK}>
                <animate attributeName="cx" values="20;180;20" dur={`${1.3 + k * 0.4}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </g>
        )}
      </svg>
      <div className="pk-controls">
        {phase === 'idle' && (
          <button type="button" className="pk-hold" onClick={ready}>
            I’m ready
          </button>
        )}
        {(phase === 'wait' || phase === 'fall') && (
          <button type="button" className="pk-hold active" onPointerDown={grab} {...holdProps}>
            Catch!
          </button>
        )}
        <p className="tiny muted" style={{ margin: 0 }}>
          Your fingers wait at the zero mark. After a random pause the ruler drops: tap Catch (or the ruler) the instant it moves. This measures your real reaction time.
        </p>
      </div>
    </div>
  );
}

function StepWidget({ step, onDone }: { step: Step; onDone: Done }) {
  switch (step.kind) {
    case 'pour':
      return <PourWidget s={step} onDone={onDone} />;
    case 'band':
      return <BandWidget s={step} onDone={onDone} />;
    case 'timer':
      return <TimerWidget s={step} onDone={onDone} />;
    case 'drag':
      return <DragWidget s={step} onDone={onDone} />;
    case 'scrub':
      return <ScrubWidget s={step} onDone={onDone} />;
    case 'read':
      return <ReadWidget s={step} onDone={onDone} />;
    case 'choice':
      return <ChoiceWidget s={step} onDone={onDone} />;
    case 'tap':
      return <TapWidget s={step} onDone={onDone} />;
    case 'mark':
      return <MarkWidget s={step} onDone={onDone} />;
    case 'tune':
      return <TuneWidget s={step} onDone={onDone} />;
    case 'sort':
      return <SortWidget s={step} onDone={onDone} />;
    case 'react':
      return <ReactWidget s={step} onDone={onDone} />;
  }
}

/* ------------------------------------------------------------------ */
/* Runner                                                              */
/* ------------------------------------------------------------------ */

export function PracticalRunner({ factories, cond, condLabel, onFinish, onAbort }: { factories: StepFactory[]; cond: number; condLabel: string; onFinish: (ctx: RunCtx) => void; onAbort: () => void }) {
  const [i, setI] = useState(0);
  const [results, setResults] = useState<Record<string, StepResult>>({});
  const [last, setLast] = useState<StepResult | null>(null);
  const [titles, setTitles] = useState<string[]>([]);
  const [seed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  // Build each step when it is reached, so it can depend on earlier results.
  const step = useMemo(() => factories[i]({ cond, condLabel, results, seed }), [i]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    setTitles((t) => {
      const n = [...t];
      n[i] = step.title;
      return n;
    });
  }, [i, step.title]);

  const cardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [i]);
  const [retried, setRetried] = useState<Set<number>>(new Set());
  const [attempt, setAttempt] = useState(0);
  const done = (r: StepResult) => {
    setLast(r);
    setResults((o) => ({ ...o, [step.id]: r }));
    try {
      navigator.vibrate?.(r.score >= 0.9 ? [18, 40, 18] : r.score < 0.45 ? 60 : 18);
    } catch {
      /* no haptics */
    }
  };
  const retry = () => {
    setRetried((s) => new Set(s).add(i));
    setLast(null);
    setResults((o) => {
      const n = { ...o };
      delete n[step.id];
      return n;
    });
    setAttempt((a) => a + 1);
  };
  const next = () => {
    if (i + 1 >= factories.length) onFinish({ cond, condLabel, results, seed });
    else {
      setI(i + 1);
      setLast(null);
    }
  };
  const g = last ? grade(last.score) : null;
  const ids = Object.keys(results);

  return (
    <div className="pk-runner" ref={cardRef} style={{ scrollMarginTop: 12 }}>
      <ol className="pk-steps" aria-label="Steps">
        {factories.map((_, k) => {
          const r = k < i || (k === i && last) ? Object.values(results)[k] : undefined;
          return (
            <li key={k} className={k === i ? 'current' : k < i ? 'done' : ''} title={titles[k]}>
              <span>{k + 1}</span>
              {r && <i className={`pk-dot ${grade(r.score).cls}`} />}
            </li>
          );
        })}
      </ol>
      <div className="pk-card">
        <div className="pk-card-head">
          <span className="eyebrow">
            Step {i + 1} of {factories.length} · {condLabel}
          </span>
          <h3>{step.title}</h3>
          <div className="small">{step.instruction}</div>
        </div>
        <div className={`pk-stage-wrap ${last ? 'locked' : ''}`}>
          <StepWidget key={`${i}-${attempt}`} step={step} onDone={done} />
          {g && (
            <div className={`pk-stamp ${g.cls}`} role="status">
              {g.label}
            </div>
          )}
        </div>
        {last && (
          <div className="pk-after">
            {last.note && <p className="small" style={{ margin: 0 }}>{last.note}</p>}
            <div className="pk-why small">
              <strong>Why it matters.</strong> {step.why}
            </div>
            <div className="row">
              <button className="btn primary" onClick={next} autoFocus>
                {i + 1 >= factories.length ? 'See the results' : 'Next step →'}
              </button>
              {last.score < 0.9 && !retried.has(i) && (
                <button className="btn ghost" onClick={retry} title="Each step can be redone once per run">
                  Redo this step (once)
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="row tiny muted">
        <span>{ids.length} of {factories.length} steps done.</span>
        <button className="btn ghost small" onClick={onAbort}>
          Abandon this run
        </button>
      </div>
    </div>
  );
}

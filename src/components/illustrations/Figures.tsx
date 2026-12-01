/**
 * Lesson plates: scientifically meaningful diagrams in the engraving style.
 * Each is drawn from the model it depicts (e.g. the secant plate uses y = x²)
 * rather than from arbitrary decoration.
 */
import type { FigureKey } from '../../domain/types';
import { PlantFigure, PLANT_FIGURE_KEYS } from './PlantFigures';
import { PhilFigure } from './PhilFigures';

const INK = '#292723';
const BURG = '#74313D';
const SAGE = '#858B72';

const label = { fontFamily: "'Cormorant Garamond', serif", fontSize: 15, fill: INK, fontStyle: 'italic' as const };
const small = { fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, fill: INK };

function SecantTangent() {
  // y = x² on [0, 3], mapped to a 360×240 plate.
  const X = (x: number) => 40 + x * 100;
  const Y = (y: number) => 220 - y * 22;
  const curve = Array.from({ length: 61 }, (_, i) => {
    const x = i * 0.05;
    return `${i ? 'L' : 'M'}${X(x)} ${Y(x * x)}`;
  }).join(' ');
  const a = 1;
  const line = (m: number, c: string, w: number, dash?: string) => {
    const x1 = 0.1;
    const x2 = 3;
    return <path d={`M${X(x1)} ${Y(a * a + m * (x1 - a))} L${X(x2)} ${Y(a * a + m * (x2 - a))}`} stroke={c} strokeWidth={w} strokeDasharray={dash} />;
  };
  const hs = [1.6, 0.9, 0.4];
  return (
    <svg viewBox="0 0 380 240" width="520" role="img" aria-label="Secant lines approaching the tangent line of y = x squared at x = 1">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M30 220 H370 M40 230 V10" strokeWidth="1.4" />
        <path d={curve} strokeWidth="2.6" />
        {hs.map((h) => line(2 + h, INK, 1, '4 3'))}
        {line(2, BURG, 2.2)}
        {hs.map((h) => (
          <circle key={h} cx={X(a + h)} cy={Y((a + h) ** 2)} r="3.5" fill="url(#hatch-fine)" strokeWidth="1.3" />
        ))}
        <circle cx={X(a)} cy={Y(1)} r="5" fill={BURG} strokeWidth="1.4" />
      </g>
      <text x={X(a) - 6} y={Y(1) + 22} {...label}>
        (a, f(a))
      </text>
      <text x={X(2.6) - 50} y={Y(2.6 ** 2) + 10} {...label}>
        (a+h, f(a+h))
      </text>
      <text x={X(2.55)} y={Y(1 + 2 * 1.55) + 26} {...label} fill={BURG}>
        tangent
      </text>
      <text x={X(1.85)} y={Y(5.5)} {...small}>
        secants as h → 0
      </text>
    </svg>
  );
}

function RiemannPlate() {
  const X = (x: number) => 40 + x * 150;
  const Y = (y: number) => 210 - y * 42;
  const f = (x: number) => x * x;
  const n = 6;
  const dx = 2 / n;
  const curve = Array.from({ length: 81 }, (_, i) => {
    const x = (i / 80) * 2;
    return `${i ? 'L' : 'M'}${X(x)} ${Y(f(x))}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 380 230" width="520" role="img" aria-label="Left Riemann sum rectangles under y = x squared">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        {Array.from({ length: n }, (_, i) => {
          const x = i * dx;
          return <rect key={i} x={X(x)} y={Y(f(x))} width={X(dx) - X(0)} height={Y(0) - Y(f(x))} fill={i % 2 ? 'url(#hatch-light)' : 'url(#hatch)'} strokeWidth="1.3" />;
        })}
        <path d={`${curve} L${X(2)} ${Y(0)} L${X(0)} ${Y(0)}`} fill="url(#stipple)" opacity="0.35" stroke="none" />
        <path d={curve} strokeWidth="2.6" />
        <path d="M30 210 H370 M40 220 V10" strokeWidth="1.4" />
      </g>
      <text x={X(2) + 6} y={Y(4) + 4} {...label}>
        y = x²
      </text>
      <text x={X(0.5)} y={Y(0) + 18} {...small}>
        Δx = (b − a)/n
      </text>
      <text x={X(1.1)} y={Y(3)} {...small} fill={BURG}>
        uncovered slivers → error
      </text>
    </svg>
  );
}

function EnergyProfile() {
  const path = (peak: number) => `M30 120 C80 120 90 ${peak} 150 ${peak} C210 ${peak} 220 170 300 170 L350 170`;
  return (
    <svg viewBox="0 0 380 220" width="520" role="img" aria-label="Free energy profile with and without an enzyme">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M20 200 H370 M20 200 V10" strokeWidth="1.4" />
        <path d={path(30)} strokeWidth="2" strokeDasharray="6 4" />
        <path d={path(80)} strokeWidth="2.6" stroke={BURG} />
        <path d="M150 120 V36" strokeWidth="1.2" markerEnd="url(#arrow)" />
        <path d="M168 120 V86" strokeWidth="1.4" stroke={BURG} markerEnd="url(#arrow-burgundy)" />
        <path d="M335 120 V166" strokeWidth="1.2" markerEnd="url(#arrow)" />
        <path d="M30 120 H345" strokeWidth="0.8" strokeDasharray="2 3" />
      </g>
      <text x="96" y="74" {...small}>
        Eₐ uncatalysed
      </text>
      <text x="174" y="108" {...small} fill={BURG}>
        Eₐ with enzyme
      </text>
      <text x="300" y="148" {...label}>
        ΔG
      </text>
      <text x="34" y="112" {...label}>
        reactants
      </text>
      <text x="262" y="190" {...label}>
        products
      </text>
      <text x="200" y="215" {...small}>
        reaction progress →
      </text>
      <text x="26" y="20" {...small}>
        free energy G
      </text>
    </svg>
  );
}

function ActiveSite() {
  return (
    <svg viewBox="0 0 380 200" width="500" role="img" aria-label="Substrate binding in the active site of an enzyme">
      <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round" filter="url(#rough)">
        <path
          d="M60 150 C30 110 40 50 100 40 C140 34 160 60 170 70 L190 70 L200 56 L222 56 L232 70 C250 50 300 40 330 70 C360 100 350 160 300 172 C230 190 120 190 60 150 Z"
          fill="url(#hatch-light)"
          strokeWidth="2.6"
        />
        <path d="M80 140 C70 110 80 70 110 60" strokeWidth="1" opacity="0.6" />
        <path d="M188 70 L198 56 L224 56 L234 70" strokeWidth="2" stroke={BURG} />
        <path d="M192 26 L200 50 L222 50 L230 26 Z" fill="url(#hatch-burgundy)" strokeWidth="2.2" />
        <path d="M211 16 V0" strokeWidth="1" />
        <path d="M250 30 Q270 18 290 28" strokeWidth="1.2" markerEnd="url(#arrow)" />
      </g>
      <text x="236" y="22" {...label} fill={BURG}>
        substrate
      </text>
      <text x="236" y="94" {...small}>
        active site
      </text>
      <text x="150" y="140" {...label}>
        enzyme (folded polypeptide)
      </text>
    </svg>
  );
}

function SamplingPlate() {
  // Exponential-like population (top) and sample-mean distribution (bottom).
  const pop = [0.36, 0.23, 0.15, 0.1, 0.06, 0.04, 0.025, 0.015, 0.01];
  const means = [0.01, 0.04, 0.13, 0.25, 0.27, 0.18, 0.08, 0.03, 0.01];
  const hist = (vals: number[], y0: number, scale: number, fill: string) =>
    vals.map((v, i) => <rect key={i} x={40 + i * 34} y={y0 - v * scale} width="34" height={v * scale} fill={fill} strokeWidth="1.3" />);
  return (
    <svg viewBox="0 0 380 260" width="500" role="img" aria-label="A right-skewed population and the narrower, near-normal sampling distribution of the mean">
      <g fill="none" stroke={INK} filter="url(#rough)">
        {hist(pop, 110, 240, 'url(#hatch-light)')}
        <path d="M30 110 H360" strokeWidth="1.4" />
        {hist(means, 240, 240, 'url(#hatch-burgundy)')}
        <path d="M30 240 H360" strokeWidth="1.4" />
        <path d="M108 110 V24" strokeWidth="1" strokeDasharray="3 3" stroke={SAGE} />
        <path d="M108 240 V160" strokeWidth="1" strokeDasharray="3 3" stroke={SAGE} />
        <path d="M190 128 v18" strokeWidth="1.2" markerEnd="url(#arrow)" />
      </g>
      <text x="200" y="40" {...label}>
        population (skewed)
      </text>
      <text x="230" y="170" {...label} fill={BURG}>
        distribution of x̄
      </text>
      <text x="114" y="22" {...small} fill={SAGE}>
        μ
      </text>
      <text x="200" y="142" {...small}>
        many samples of size n
      </text>
    </svg>
  );
}

function Membrane() {
  return (
    <svg viewBox="0 0 380 160" width="500" role="img" aria-label="Phospholipid bilayer with a channel protein">
      <g fill="none" stroke={INK} filter="url(#rough)">
        {Array.from({ length: 18 }, (_, i) => {
          const x = 20 + i * 20;
          if (i === 8 || i === 9) return null;
          return (
            <g key={i}>
              <circle cx={x} cy="40" r="7" fill="url(#hatch-fine)" strokeWidth="1.4" />
              <path d={`M${x - 2} 47 q-2 15 0 28 M${x + 2} 47 q2 15 0 28`} strokeWidth="1.1" />
              <circle cx={x} cy="120" r="7" fill="url(#hatch-fine)" strokeWidth="1.4" />
              <path d={`M${x - 2} 113 q-2 -15 0 -24 M${x + 2} 113 q2 -15 0 -24`} strokeWidth="1.1" />
            </g>
          );
        })}
        <path d="M172 26 C160 60 160 100 172 134 L208 134 C220 100 220 60 208 26 Z" fill="url(#hatch-burgundy)" strokeWidth="2.2" />
        <path d="M190 30 V130" strokeWidth="1" stroke="#F2EBDD" strokeDasharray="4 4" />
      </g>
      <text x="226" y="20" {...label} fill={BURG}>
        channel protein
      </text>
    </svg>
  );
}

export function Figure({ figure }: { figure: FigureKey }) {
  switch (figure) {
    case 'secant-tangent':
      return <SecantTangent />;
    case 'riemann-plate':
      return <RiemannPlate />;
    case 'energy-profile':
      return <EnergyProfile />;
    case 'enzyme-active-site':
      return <ActiveSite />;
    case 'sampling-plate':
      return <SamplingPlate />;
    case 'membrane':
      return <Membrane />;
    default:
      return PLANT_FIGURE_KEYS.includes(figure) ? <PlantFigure figure={figure} /> : <PhilFigure figure={figure} />;
  }
}
